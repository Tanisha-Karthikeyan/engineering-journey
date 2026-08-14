import { createLogger } from "@/utils/logger";
import type { DetectedSubmission, NormalizedSubmission } from "@/types";

const logger = createLogger("Normalizer");

/**
 * Shared normalizer used by both content and service worker
 * Converts a DetectedSubmission into a NormalizedSubmission
 */
export function normalize(detection: DetectedSubmission): NormalizedSubmission {
  logger.log("Normalizing submission", detection.rawTitle);

  const normalized: NormalizedSubmission = {
    id: `${detection.platform}-${detection.timestamp}-${Math.random()
      .toString(36)
      .substr(2, 9)}`,
    title: detection.rawTitle,
    platform: detection.platform,
    url: detection.url,
    status: detection.status,
    language: undefined,
    sourceCode: undefined,
    detectedAt: detection.timestamp,
  };

  logger.log("Submission normalized", normalized.id);

  return normalized;
}
