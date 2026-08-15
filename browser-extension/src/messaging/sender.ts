import type { AnyMessage } from "./protocol";

/**
 * Send a message from content script to service worker
 */
export function sendToServiceWorker(message: AnyMessage): Promise<any> {
  return new Promise((resolve, reject) => {
    if (!chrome.runtime?.id) {
      reject(
        new Error(
          "Extension context invalidated: stale content script after extension reload or rebuild.",
        ),
      );
      return;
    }

    chrome.runtime.sendMessage(message, (response) => {
      if (chrome.runtime.lastError) {
        const runtimeError =
          chrome.runtime.lastError.message ?? "Unknown runtime error";
        reject(
          new Error(
            runtimeError.includes("Extension context invalidated")
              ? "Extension context invalidated: stale content script after extension reload or rebuild."
              : runtimeError,
          ),
        );
      } else {
        resolve(response);
      }
    });
  });
}

/**
 * Send a message from service worker to content script in a specific tab
 */
export function sendToContentScript(
  tabId: number,
  message: AnyMessage,
): Promise<any> {
  return new Promise((resolve, reject) => {
    if (!chrome.runtime?.id) {
      reject(
        new Error(
          "Extension context invalidated: stale service worker or content script after extension reload or rebuild.",
        ),
      );
      return;
    }

    chrome.tabs.sendMessage(tabId, message, (response) => {
      if (chrome.runtime.lastError) {
        const runtimeError =
          chrome.runtime.lastError.message ?? "Unknown runtime error";
        reject(
          new Error(
            runtimeError.includes("Extension context invalidated")
              ? "Extension context invalidated: stale service worker or content script after extension reload or rebuild."
              : runtimeError,
          ),
        );
      } else {
        resolve(response);
      }
    });
  });
}

/**
 * Broadcast a message to all tabs
 */
export async function broadcastToAllTabs(message: AnyMessage): Promise<void> {
  const tabs = await chrome.tabs.query({});
  await Promise.all(
    tabs.map(async (tab) => {
      if (!tab.id) {
        return;
      }

      try {
        await sendToContentScript(tab.id, message);
      } catch {
        // Ignore errors for tabs that don't have content script
      }
    }),
  );
}
