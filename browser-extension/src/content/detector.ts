import { createLogger } from "@/utils/logger";
import type { DetectedSubmission } from "@/types";
import { getDetectorForPlatform } from "./detectors";

const logger = createLogger("Detector");

class Detector {
  async detect(
    platform: string,
    url: string,
  ): Promise<DetectedSubmission | null> {
    logger.log("Dispatching detection for platform", { platform, url });

    const detector = getDetectorForPlatform(platform);
    if (!detector) {
      logger.log("No detector registered for platform", platform);
      return null;
    }

    try {
      const result = await detector.detect(platform, url);
      if (result) {
        logger.log("Detector returned a result", result.rawTitle);
      } else {
        logger.log("Detector found nothing");
      }
      return result;
    } catch (error) {
      logger.error("Detector error", error);
      return null;
    }
  }
}

export const detector = new Detector();
