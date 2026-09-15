import { MESSAGE_TYPES } from "@/constants";
import { extensionStorage } from "@/storage/extension-storage";
import { syncService } from "@/services/sync-service";
import type { StoredSubmission, DetectedSubmission } from "@/types";
import type {
  AnyMessage,
  SubmissionDetectedMessage,
  StatusResponseMessage,
  ToggleCaptureMessage,
} from "@/messaging/protocol";
import { onMessage } from "@/messaging/handler";
import { broadcastToAllTabs } from "@/messaging/sender";
import { createLogger } from "@/utils/logger";
import { normalize } from "@/shared/normalizer";

const logger = createLogger("ServiceWorker");

function getLeetCodeSubmissionId(url: string): string | null {
  try {
    const pathname = new URL(url).pathname;
    const match = pathname.match(/^\/problems\/[^/]+\/submissions\/(\d+)\/?$/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

function getSubmissionFingerprint(
  submission: Pick<
    { platform: string; url: string; title: string },
    "platform" | "url" | "title"
  >,
): string {
  const platform = submission.platform.toLowerCase();

  if (platform === "leetcode") {
    const leetcodeSubmissionId = getLeetCodeSubmissionId(submission.url);
    if (leetcodeSubmissionId) {
      return `leetcode|submission:${leetcodeSubmissionId}`;
    }
  }

  return `${submission.platform}|${submission.url}|${submission.title}`;
}

// Keep service worker alive by responding to keep-alive messages
function setupKeepAlive() {
  setInterval(() => {
    logger.log("Keep-alive ping");
  }, 20000); // Ping every 20 seconds
}

/**
 * Handle submission detected event from content script
 */
async function handleSubmissionDetected(
  messagePayload: SubmissionDetectedMessage["payload"],
): Promise<void> {
  logger.log("Submission detected from content script", messagePayload);

  try {
    const settings = await extensionStorage.getSettings();

    if (!settings.captureEnabled) {
      logger.log("Capture is disabled, ignoring submission");
      return;
    }

    // Normalize detection
    const detection: DetectedSubmission = {
      platform: messagePayload.platform,
      url: messagePayload.url,
      rawTitle: messagePayload.rawTitle,
      status: messagePayload.status,
      timestamp: messagePayload.timestamp,
      idempotencyKey: messagePayload.idempotencyKey,
    };

    const normalized = normalize(detection);

    // Use a stable fingerprint for LeetCode submission URLs so the same real submission
    // cannot be saved twice even after 30 seconds or after restarting the extension.
    // Keep the existing platform|url|title check as the fallback for other platforms.
    const fingerprint = getSubmissionFingerprint(normalized);

    // Check recent submissions for duplicates
    const submissions = await extensionStorage.getSubmissions();
    const now = Date.now();
    const DUP_WINDOW_MS = 30_000; // 30s

    const isDuplicate = submissions.some((s) => {
      const sFingerprint = getSubmissionFingerprint(s);
      const sameFingerprint = sFingerprint === fingerprint;

      if (normalized.platform.toLowerCase() === "leetcode") {
        const stableId = getLeetCodeSubmissionId(normalized.url);
        if (stableId) {
          return sameFingerprint;
        }
      }

      const withinWindow = Math.abs(now - (s.detectedAt ?? 0)) < DUP_WINDOW_MS;
      return sameFingerprint && withinWindow;
    });

    if (isDuplicate) {
      logger.log("Duplicate submission detected; skipping save", fingerprint);
      notifyPopupOfUpdate();
      return;
    }

    const submission: StoredSubmission = {
      ...normalized,
      syncStatus: "local",
      language: normalized.language,
      sourceCode: normalized.sourceCode,
    };

    // Save to storage
    await extensionStorage.saveSubmission(submission);

    // Sync to backend if autoSync is enabled
    if (settings.autoSync) {
      syncService.syncSubmissions().catch((err) => {
        logger.error("Auto-sync failed after submission detection", err);
      });
    }

    // Notify popup (if open) of new submission
    notifyPopupOfUpdate();
  } catch (error) {
    logger.error("Failed to handle submission detection", error);
  }
}

/**
 * Handle status request from popup
 */
async function handleStatusRequest(): Promise<
  StatusResponseMessage["payload"]
> {
  logger.log("Status requested from popup");

  try {
    const submissions = await extensionStorage.getSubmissions();
    const settings = await extensionStorage.getSettings();
    const syncStatus = await extensionStorage.getSyncStatus();

    const lastSubmission = submissions[0]
      ? {
          title: submissions[0].title,
          platform: submissions[0].platform,
          timestamp: submissions[0].detectedAt,
        }
      : undefined;

    return {
      isCapturing: settings.captureEnabled,
      submissionCount: submissions.length,
      lastSubmission,
      syncStatus,
    };
  } catch (error) {
    logger.error("Failed to get status", error);
    return {
      isCapturing: false,
      submissionCount: 0,
      syncStatus: "failed",
    };
  }
}

/**
 * Handle toggle capture request from popup
 */
async function handleToggleCapture(enabled: boolean): Promise<void> {
  logger.log("Toggle capture requested", enabled);

  try {
    await extensionStorage.updateSettings({ captureEnabled: enabled });

    // Broadcast to all content scripts
    await broadcastToAllTabs({
      type: MESSAGE_TYPES.SETTINGS_UPDATED,
      payload: { captureEnabled: enabled },
    });

    // Notify popup of update
    notifyPopupOfUpdate();
  } catch (error) {
    logger.error("Failed to toggle capture", error);
  }
}

/**
 * Handle clear submissions request from popup
 */
async function handleClearSubmissions(): Promise<void> {
  logger.log("Clear submissions requested");

  try {
    await extensionStorage.clearSubmissions();
    notifyPopupOfUpdate();
  } catch (error) {
    logger.error("Failed to clear submissions", error);
  }
}

/**
 * Notify popup of updates by sending message to all tabs
 */
async function notifyPopupOfUpdate(): Promise<void> {
  // In a real scenario, we could maintain a list of popup message ports
  // For now, just log it - the popup will poll on focus
  logger.log("Update notification would be sent to popup");
}

/**
 * Setup message listeners
 */
function setupMessageListeners() {
  onMessage(async (message: AnyMessage, sender, sendResponse) => {
    logger.log("Message received", { type: message.type, sender: sender.url });

    try {
      switch (message.type) {
        case MESSAGE_TYPES.SUBMISSION_DETECTED:
          await handleSubmissionDetected(
            (message as SubmissionDetectedMessage).payload,
          );
          sendResponse({ success: true });
          break;

        case MESSAGE_TYPES.REQUEST_STATUS:
          const status = await handleStatusRequest();
          sendResponse(status);
          break;

        case MESSAGE_TYPES.TOGGLE_CAPTURE:
          await handleToggleCapture(
            (message as ToggleCaptureMessage).payload.enabled,
          );
          sendResponse({ success: true });
          break;

        case MESSAGE_TYPES.CLEAR_SUBMISSIONS:
          await handleClearSubmissions();
          sendResponse({ success: true });
          break;

        default:
          logger.warn("Unknown message type", message.type);
          sendResponse({ error: "Unknown message type" });
      }
    } catch (error) {
      logger.error("Message handler error", error);
      sendResponse({ error: (error as Error).message });
    }
  });
}

/**
 * Initialize service worker
 */
async function initialize() {
  logger.log("Initializing service worker");

  try {
    // Register the message listener immediately so popup requests can be handled
    // as soon as the service worker starts, even before storage initialization completes.
    setupMessageListeners();
    setupKeepAlive();

    await extensionStorage.initialize();
    logger.log("Service worker initialized successfully");

    // Trigger sync for any pending submissions on service worker startup
    const settings = await extensionStorage.getSettings();
    if (settings.autoSync) {
      syncService.syncSubmissions().catch((err) => {
        logger.error("Startup sync failed", err);
      });
    }
  } catch (error) {
    logger.error("Failed to initialize service worker", error);
  }
}

// Initialize on startup
initialize();
