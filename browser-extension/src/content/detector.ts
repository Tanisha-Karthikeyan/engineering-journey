import { createLogger } from "@/utils/logger";
import type { DetectedSubmission } from "@/types";

const logger = createLogger("Detector");

/**
 * Mock detector for Sprint 1
 *
 * In Phase 6 (Platform Detection), this will be replaced with real
 * platform-specific parsers for LeetCode, Codeforces, etc.
 *
 * For now, we detect hardcoded "accepted" indicators for testing.
 */
class Detector {
  /**
   * Detect if a submission was accepted on the current page
   */
  async detect(
    platform: string,
    url: string,
  ): Promise<DetectedSubmission | null> {
    logger.log("Detecting submission", { platform, url });

    // Mock detection: look for accepted indicators in the DOM
    const detection = this.mockDetectAccepted(platform);

    if (detection) {
      return {
        platform,
        url,
        rawTitle: detection.title,
        status: "accepted",
        timestamp: Date.now(),
      };
    }

    logger.log("No accepted submission detected");
    return null;
  }

  /**
   * Mock detection logic - looks for test indicators in the page
   *
   * This is for testing purposes. In a real scenario, each platform
   * would have its own detector that parses platform-specific HTML.
   */
  private mockDetectAccepted(_platform: string): { title: string } | null {
    // Look for test data attributes
    const testIndicator = document.querySelector('[data-test-accepted="true"]');
    if (testIndicator) {
      const title =
        testIndicator.getAttribute("data-problem-title") || "Test Problem";
      logger.log("Mock detection found accepted submission", title);
      return { title };
    }

    // Also check for a specific test class (for manual testing)
    const acceptedElement = document.querySelector(
      ".engineering-journey-accepted",
    );
    if (acceptedElement) {
      const title =
        acceptedElement.getAttribute("data-title") || "Manual Test Problem";
      logger.log("Mock detection found accepted element", title);
      return { title };
    }

    return null;
  }
}

export const detector = new Detector();
