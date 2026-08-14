import { createLogger } from "@/utils/logger";
import type { DetectedSubmission } from "@/types";

const logger = createLogger("MockDetector");

export async function detectMock(
  platform: string,
  url: string,
): Promise<DetectedSubmission | null> {
  logger.log("Mock detecting submission", { platform, url });

  // Keep the existing mock detection behaviour: look for test attributes/classes
  const testIndicator = document.querySelector('[data-test-accepted="true"]');
  if (testIndicator) {
    const title =
      testIndicator.getAttribute("data-problem-title") || "Test Problem";
    logger.log("Mock detection found accepted submission", title);
    return {
      platform,
      url,
      rawTitle: title,
      status: "accepted",
      timestamp: Date.now(),
    };
  }

  const acceptedElement = document.querySelector(
    ".engineering-journey-accepted",
  );
  if (acceptedElement) {
    const title =
      acceptedElement.getAttribute("data-title") || "Manual Test Problem";
    logger.log("Mock detection found accepted element", title);
    return {
      platform,
      url,
      rawTitle: title,
      status: "accepted",
      timestamp: Date.now(),
    };
  }

  return null;
}
