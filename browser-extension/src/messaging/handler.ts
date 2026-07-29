import { createLogger } from "@/utils/logger";
import type { AnyMessage } from "./protocol";

const logger = createLogger("MessageHandler");

/**
 * Register a message handler with type safety
 */
export function onMessage(
  callback: (
    message: AnyMessage,
    sender: chrome.runtime.MessageSender,
    sendResponse: (response?: any) => void,
  ) => void | Promise<any>,
): void {
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    const result = callback(message as AnyMessage, sender, sendResponse);

    // If callback returns a promise, use it
    if (result instanceof Promise) {
      result
        .then((response) => sendResponse(response))
        .catch((error) => {
          logger.error("Message handler error", error);
          sendResponse({ error: error.message });
        });
      return true;
    }

    return false;
  });
}

/**
 * Send a response to a message
 */
export function respond(
  sendResponse: (response?: any) => void,
  data: any,
): void {
  sendResponse(data);
}
