import { createLogger } from "@/utils/logger";
import type { DetectedSubmission, NormalizedSubmission } from "@/types";

const logger = createLogger("Normalizer");

/**
 * Normalize detected submission from content script into storable format
 *
 * In Phase 6, this will extract language, source code, etc. from platform pages.
 * For now, we normalize the basic detection structure.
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
    language: undefined, // To be filled in Phase 6
    sourceCode: undefined, // To be filled in Phase 6
    detectedAt: detection.timestamp,
  };

  logger.log("Submission normalized", normalized);

  return normalized;
}
