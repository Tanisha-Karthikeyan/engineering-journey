import { MESSAGE_TYPES, PLATFORM_URLS, PLATFORMS } from "@/constants";
import { detector } from "./detector";
import { createLogger } from "@/utils/logger";
import type { SettingsUpdatedMessage } from "@/messaging/protocol";
import { sendToServiceWorker } from "@/messaging/sender";
import { onMessage } from "@/messaging/handler";
import type { AnyMessage } from "@/messaging/protocol";

const logger = createLogger("ContentScript");

let captureEnabled = true;

// Debounce timer handle
let detectTimer: ReturnType<typeof setTimeout> | null = null;
const DEBOUNCE_MS = 500;

// In-memory recent detection guard: map fingerprint -> timestamp
const recentDetections = new Map<string, number>();
const RECENT_DETECTION_WINDOW_MS = 10000; // 10s

let lastSeenUrl = window.location.href;
// Test-only platform override when running mock pages locally
let testPlatformOverride: string | null = null;

/**
 * Detect if current page is a supported platform
 */
function getCurrentPlatform(): string | null {
  for (const [platform, urls] of Object.entries(PLATFORM_URLS)) {
    for (const url of urls) {
      if (window.location.hostname.includes(url)) {
        return platform;
      }
    }
  }
  return null;
}

/**
 * Check for submission on page load or DOM changes
 */
async function checkForSubmission(): Promise<void> {
  if (!captureEnabled) {
    logger.log("Capture is disabled");
    return;
  }

  const platform = getCurrentPlatform();
  const effectivePlatform = platform ?? testPlatformOverride;
  if (!effectivePlatform) {
    logger.log("Not on a supported platform");
    return;
  }

  logger.log("Checking for submission on platform", effectivePlatform);

  const detection = await detector.detect(
    effectivePlatform,
    window.location.href,
  );

  if (detection) {
    logger.log("Submission detected!", detection);

    // Build an in-memory fingerprint to avoid re-sending identical detections
    const fingerprint = `${detection.platform}|${detection.url}|${detection.rawTitle}`;
    const now = Date.now();
    const last = recentDetections.get(fingerprint) ?? 0;
    if (now - last < RECENT_DETECTION_WINDOW_MS) {
      logger.log("Duplicate detection suppressed (in-memory)", fingerprint);
      return;
    }
    recentDetections.set(fingerprint, now);

    // Periodically clean up old keys
    setTimeout(() => {
      const t = recentDetections.get(fingerprint);
      if (t && Date.now() - t > RECENT_DETECTION_WINDOW_MS) {
        recentDetections.delete(fingerprint);
      }
    }, RECENT_DETECTION_WINDOW_MS + 1000);

    // Send to service worker
    try {
      await sendToServiceWorker({
        type: MESSAGE_TYPES.SUBMISSION_DETECTED,
        payload: detection,
      });
      logger.log("Submission sent to service worker");
    } catch (error) {
      logger.error("Failed to send submission to service worker", error);
    }
  }
}

/**
 * Setup page monitoring
 */
let monitoringInitialized = false;

function setupPageMonitoring(): void {
  if (monitoringInitialized) {
    logger.log("Page monitoring already initialized");
    return;
  }
  monitoringInitialized = true;
  // Check on page load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => debounceCheck());
  } else {
    debounceCheck();
  }

  // Monitor for DOM changes (in case submission status changes after page load)
  const observer = new MutationObserver(() => {
    debounceCheck();
  });

  const observeTarget = document.body ?? document.documentElement;
  if (observeTarget) {
    observer.observe(observeTarget, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "data-testid", "aria-label"],
    });
  } else {
    // If body isn't available yet, start observing once DOM is ready
    document.addEventListener(
      "DOMContentLoaded",
      () => {
        const target = document.body ?? document.documentElement;
        if (target) {
          observer.observe(target, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["class", "data-testid", "aria-label"],
          });
        }
      },
      { once: true },
    );
  }

  // Hook into SPA navigation (history changes)
  type PushReplace = (
    ...args: Parameters<History["pushState"]>
  ) => ReturnType<History["pushState"]>;
  const origPush: PushReplace = history.pushState.bind(history);
  const origReplace: PushReplace = history.replaceState.bind(history);

  function urlChangeDetected() {
    const current = window.location.href;
    if (current === lastSeenUrl) return;
    lastSeenUrl = current;
    logger.log("URL change detected", current);
    debounceCheck();
  }

  history.pushState = function (...args: Parameters<History["pushState"]>) {
    origPush.apply(this, args as unknown as Parameters<History["pushState"]>);
    urlChangeDetected();
  };

  history.replaceState = function (
    ...args: Parameters<History["replaceState"]>
  ) {
    origReplace.apply(
      this,
      args as unknown as Parameters<History["replaceState"]>,
    );
    urlChangeDetected();
  };
  logger.log("Page monitoring setup complete");
}

function debounceCheck() {
  if (detectTimer) {
    clearTimeout(detectTimer);
  }
  detectTimer = setTimeout(() => {
    detectTimer = null;
    void checkForSubmission();
  }, DEBOUNCE_MS);
}

/**
 * Setup message listeners for service worker commands
 */
function setupMessageListeners(): void {
  onMessage((message: AnyMessage, _sender, sendResponse) => {
    if (message.type === MESSAGE_TYPES.SETTINGS_UPDATED) {
      const msg = message as SettingsUpdatedMessage;
      captureEnabled = msg.payload.captureEnabled;
      logger.log("Settings updated from service worker", msg.payload);
      sendResponse({ success: true });
    }
  });
}

/**
 * Initialize content script
 */
function initialize(): void {
  logger.log("Initializing content script on", window.location.href);

  const platform = getCurrentPlatform();
  // Allow test mock pages (file URLs) to enable monitoring
  if (!platform) {
    if (
      window.location.protocol === "file:" &&
      window.location.pathname.includes("mock-leetcode.html")
    ) {
      testPlatformOverride = PLATFORMS.LEETCODE;
      logger.log("Test mock page detected; enabling test platform override");
    } else {
      logger.log("Content script loaded but not on a supported platform");
      return;
    }
  }

  setupPageMonitoring();
  setupMessageListeners();

  logger.log("Content script initialized successfully");
}

// Initialize on load
initialize();
