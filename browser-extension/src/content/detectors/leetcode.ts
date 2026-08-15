import { createLogger } from "@/utils/logger";
import type { DetectedSubmission } from "@/types";

const logger = createLogger("LeetCodeDetector");

/**
 * LeetCode Problem Title Extraction
 *
 * LeetCode uses various DOM structures across different page layouts.
 * We try multiple extraction strategies in order of confidence:
 * 1. DOM-based selectors (most reliable when present)
 * 2. document.title parsing
 * 3. URL slug conversion (/problems/{slug}/ -> Readable Title)
 * 4. Only abort if all methods fail
 */
function extractProblemTitle(): string | null {
  // Strategy 1: Look for title in problem-specific containers
  // LeetCode often wraps the problem title in elements with class patterns like:
  // - [class*="problem"][class*="title"], [class*="question-title"], etc.

  let titleEl = document.querySelector(
    'h1[class*="title"], h1[class*="question"], [class*="problem-title"] h1',
  );
  if (titleEl?.textContent?.trim()) {
    const title = titleEl.textContent.trim();
    logger.log("Title found via problem-title selector", title);
    return title;
  }

  // Strategy 2: Look in the problem description area
  // The title is often in the first h1 within the description/problem panel
  const problemPanel = document.querySelector(
    '[class*="description"], [class*="problem"], [class*="question"]',
  );
  if (problemPanel) {
    titleEl = problemPanel.querySelector("h1");
    if (titleEl?.textContent?.trim()) {
      const title = titleEl.textContent.trim();
      logger.log("Title found via problem panel selector", title);
      return title;
    }
  }

  // Strategy 3: Look for title in the page header
  // Sometimes the title is in a header section or top-level container
  titleEl = document.querySelector("header h1, [class*='header'] h1");
  if (titleEl?.textContent?.trim()) {
    const title = titleEl.textContent.trim();
    logger.log("Title found via header selector", title);
    return title;
  }

  // Strategy 4: Fallback to any prominent h1 that's likely the problem title
  // Filter out navigation/UI headings by checking text length and context
  const allH1s = document.querySelectorAll("h1");
  for (const h1 of allH1s) {
    const text = h1.textContent?.trim() ?? "";
    // Problem titles are typically 5-100 characters, meaningful content
    if (text.length > 2 && text.length < 150) {
      // Skip common UI headings
      if (
        !text.toLowerCase().includes("discuss") &&
        !text.toLowerCase().includes("solution") &&
        !text.toLowerCase().includes("editorial")
      ) {
        logger.log("Title found via fallback h1 selector", text);
        return text;
      }
    }
  }

  // Strategy 5: Extract from document.title
  // LeetCode page title often follows format: "{Problem Title} - LeetCode" or "{Problem Title} | LeetCode"
  const pageTitle = document.title ?? "";
  if (pageTitle) {
    // Remove common LeetCode suffixes
    let cleanTitle = pageTitle
      .replace(/\s*[-|]\s*leetcode/i, "") // Remove "- LeetCode" or "| LeetCode"
      .replace(/\s*\(\d+\)\s*/, "") // Remove problem numbers like "(1234)"
      .trim();

    if (cleanTitle && cleanTitle.length > 2 && cleanTitle.length < 150) {
      logger.log("Title found via document.title", cleanTitle);
      return cleanTitle;
    }
  }

  // Strategy 6: Extract problem slug from URL and convert to readable format
  // URL pattern: /problems/{slug}/ or /problems/{slug}/submissions/{id}/
  // Example: "two-sum" -> "Two Sum", "jump-game-ii" -> "Jump Game II"
  const currentUrl = window.location.pathname;
  const problemMatch = currentUrl.match(/\/problems\/([^/]+)/);
  if (problemMatch && problemMatch[1]) {
    const slug = problemMatch[1];
    // Convert slug to readable title
    // Split by hyphens and capitalize each word
    const readableTitle = slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    if (readableTitle && readableTitle.length > 0) {
      logger.log("Title found via URL slug conversion", readableTitle);
      return readableTitle;
    }
  }

  logger.log("Could not extract problem title from DOM");
  return null;
}

/**
 * LeetCode Accepted Status Detection
 *
 * After a submission, LeetCode displays a result card with "Accepted" status.
 * We search for the visible "Accepted" text in the page DOM, validate it's in
 * a result context (not in discussion/solutions), and confirm it's not in disabled areas.
 *
 * Key strategies:
 * 1. Search for elements containing "Accepted" text
 * 2. Validate context to avoid false positives from discussions/solutions
 * 3. Prefer result-like containers but fall back to broader text search
 */
function isAcceptedSubmission(): boolean {
  // Strategy 1: Look in known result containers first
  // LeetCode uses various container patterns for submission results
  const resultContainers = document.querySelectorAll(
    '[class*="result"], [class*="verdict"], [class*="submission"], [class*="output"], [role="alert"], [role="status"]',
  );

  for (const container of resultContainers) {
    const text = container.textContent ?? "";
    // Look for exact "Accepted" word (case-insensitive)
    if (/\bAccepted\b/i.test(text)) {
      // Validate context: ensure this is not in a Discussion/Solutions/Editorial tab
      if (!isInDisabledContext(container)) {
        logger.log("Accepted status detected in result container", {
          className: container.className,
          containerPreview: text.substring(0, 80),
        });
        return true;
      }
    }
  }

  // Strategy 2: Broad DOM scan for "Accepted" text
  // Search the smallest meaningful descendant element that contains the visible result,
  // and never treat the root HTML/BODY element as a valid match.
  const directTextMatches: Array<{ element: Element; text: string }> = [];
  for (const el of document.querySelectorAll("*")) {
    if (el.tagName === "HTML" || el.tagName === "BODY") {
      continue;
    }

    const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
    if (!text || !/\bAccepted\b/i.test(text)) {
      continue;
    }

    // Additional validation: check that this element is not a link or navigation item
    if (el.tagName === "A" || el.tagName === "BUTTON" || el.tagName === "NAV") {
      continue;
    }

    // Validate context: ensure not in disabled areas
    if (isInDisabledContext(el)) {
      continue;
    }

    const parentText = (el.parentElement?.textContent ?? "")
      .replace(/\s+/g, " ")
      .trim();
    if (
      !/\d+\s*\/\s*\d+\s*test/i.test(parentText) &&
      !/accepted|success|passed/i.test(parentText)
    ) {
      continue;
    }

    directTextMatches.push({ element: el, text });
  }

  if (directTextMatches.length > 0) {
    // Prefer the smallest meaningful element containing the visible accepted status.
    directTextMatches.sort((a, b) => a.text.length - b.text.length);
    const match = directTextMatches[0];
    logger.log("Accepted status detected via direct text match", {
      tagName: match.element.tagName,
      elementPreview: match.text.substring(0, 80),
    });
    return true;
  }

  // Strategy 3: Look for success indicators (checkmark, green styling)
  // LeetCode uses visual indicators like:
  // - Icon classes with "check", "success", "accepted"
  // - Elements with green color indicators
  const successIcons = document.querySelectorAll(
    '[class*="check"], [class*="success"], [class*="accepted"], [class*="pass"]',
  );
  for (const icon of successIcons) {
    const parentText = icon.parentElement?.textContent ?? "";
    if (/\bAccepted\b/i.test(parentText)) {
      if (!isInDisabledContext(icon)) {
        logger.log("Accepted status detected via success icon");
        return true;
      }
    }
  }

  logger.log("No accepted submission status detected");
  return false;
}

/**
 * Context Validation: Ensure we're not in Discussion, Solutions, Editorial, or viewing another user's submission
 *
 * Returns true if the element is in a "disabled" context where we should ignore it.
 */
function isInDisabledContext(element: Element): boolean {
  // Check if element is within a Discussion, Solutions, or Editorial tab/section
  let current: Element | null = element;
  while (current) {
    const classStr = current.className ?? "";
    const idStr = current.id ?? "";
    const ariaLabel = current.getAttribute("aria-label") ?? "";

    // Check for tab indicators
    if (
      classStr.includes("discussion") ||
      classStr.includes("solution") ||
      classStr.includes("editorial") ||
      idStr.includes("discussion") ||
      idStr.includes("solution") ||
      idStr.includes("editorial") ||
      ariaLabel.toLowerCase().includes("discussion") ||
      ariaLabel.toLowerCase().includes("solution") ||
      ariaLabel.toLowerCase().includes("editorial")
    ) {
      logger.log(
        "Element is in disabled context (discussion/solution/editorial)",
      );
      return true;
    }

    // Check if in a "view solutions" or "other user's submission" panel
    const dataAttr = current.getAttribute("data-view") ?? "";
    if (
      dataAttr.includes("solution") ||
      dataAttr.includes("discussion") ||
      classStr.includes("other-") ||
      classStr.includes("user-solution")
    ) {
      logger.log("Element is in other user's submission or solutions view");
      return true;
    }

    current = current.parentElement;
  }

  return false;
}

/**
 * Main LeetCode Detector
 *
 * Orchestrates title extraction and acceptance status verification.
 * Returns null if uncertain; only returns a detection if we're confident.
 */
export async function detectLeetCode(
  platform: string,
  url: string,
): Promise<DetectedSubmission | null> {
  logger.log("LeetCode detection started", { platform, url });

  // Quick URL validation: should be on a LeetCode problem or submission page
  // Not on discussions, solutions, profile, or other non-problem pages
  if (!isValidLeetCodeUrl(url)) {
    logger.log("URL does not appear to be a problem or submission page", url);
    return null;
  }

  // Explicit submission-result gate: non-submission pages (description, problem overview,
  // solutions, etc.) must never be treated as a submission result even if they include
  // a visible "Accepted" nav/tab label.
  if (!isSubmissionResultUrl(url)) {
    logger.log("Not a submission result page; skipping detection");
    return null;
  }

  // Step 1: Extract problem title
  const title = extractProblemTitle();
  if (!title) {
    logger.log("Could not extract problem title; aborting detection");
    return null;
  }

  // Step 2: Verify accepted submission status
  const accepted = isAcceptedSubmission();
  if (!accepted) {
    logger.log("No accepted submission detected");
    return null;
  }

  // Step 3: Success - return detection
  logger.log("LeetCode submission detected successfully", {
    title,
    url,
    platform,
  });
  return {
    platform,
    url,
    rawTitle: title,
    status: "accepted",
    timestamp: Date.now(),
  };
}

/**
 * URL Validation Helper
 *
 * Checks that the current URL is likely a problem page or submission page,
 * not a discussion, solutions, or other irrelevant page.
 */
function isValidLeetCodeUrl(url: string): boolean {
  // Should contain /problems/ or /submissions/
  // Should NOT contain discussion, solution, editorial in the path (usually /problems/{slug}/discuss)
  const urlLower = url.toLowerCase();

  // Accept problem pages and submission pages
  const isProblems = urlLower.includes("/problems/");
  const isSubmissions = urlLower.includes("/submissions/");

  if (!isProblems && !isSubmissions) {
    return false;
  }

  // Reject discussion/solution/editorial pages
  if (
    urlLower.includes("/discuss") ||
    urlLower.includes("/solution") ||
    urlLower.includes("/editorial")
  ) {
    return false;
  }

  return true;
}

/**
 * Only actual submission result pages should trigger detection.
 * We require a URL of the form /problems/<slug>/submissions/<numeric-submission-id>/.
 * This excludes /description/, /solutions/, /problems/<slug>/ and other question pages.
 */
function isSubmissionResultUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    const pathname = parsed.pathname;

    // Preserve support for the local mock page in tests
    if (
      parsed.protocol === "file:" &&
      pathname.includes("mock-leetcode.html")
    ) {
      return true;
    }

    // Numeric-only submission IDs only. Reject placeholders like "%3Csubmission-id%3E",
    // empty IDs, and non-numeric values such as "foo".
    return /^\/problems\/[^/]+\/submissions\/\d+\/?$/.test(pathname);
  } catch {
    return false;
  }
}
