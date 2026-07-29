import type { AnyMessage } from "./protocol";

/**
 * Send a message from content script to service worker
 */
export function sendToServiceWorker(message: AnyMessage): Promise<any> {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage(message, (response) => {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message));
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
    chrome.tabs.sendMessage(tabId, message, (response) => {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message));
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
