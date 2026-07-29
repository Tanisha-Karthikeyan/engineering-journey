import { MESSAGE_TYPES, PLATFORM_URLS } from "@/constants";
import { detector } from "./detector";
import { createLogger } from "@/utils/logger";
import type { SettingsUpdatedMessage } from "@/messaging/protocol";
import { sendToServiceWorker } from "@/messaging/sender";
import { onMessage } from "@/messaging/handler";

const logger = createLogger("ContentScript");

let captureEnabled = true;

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
  if (!platform) {
    logger.log("Not on a supported platform");
    return;
  }

  logger.log("Checking for submission on platform", platform);

  const detection = await detector.detect(platform, window.location.href);

  if (detection) {
    logger.log("Submission detected!", detection);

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
function setupPageMonitoring(): void {
  // Check on page load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", checkForSubmission);
  } else {
    checkForSubmission();
  }

  // Monitor for DOM changes (in case submission status changes after page load)
  const observer = new MutationObserver(() => {
    checkForSubmission();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class", "data-testid", "aria-label"],
  });

  logger.log("Page monitoring setup complete");
}

/**
 * Setup message listeners for service worker commands
 */
function setupMessageListeners(): void {
  onMessage((message: any, _sender, sendResponse) => {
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
  if (!platform) {
    logger.log("Content script loaded but not on a supported platform");
    return;
  }

  setupPageMonitoring();
  setupMessageListeners();

  logger.log("Content script initialized successfully");
}

// Initialize on load
initialize();
