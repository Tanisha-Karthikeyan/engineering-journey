import { detectMock } from "./mock";
import { detectLeetCode } from "./leetcode";
import { PLATFORMS } from "@/constants";
import type { DetectedSubmission } from "@/types";

export type PlatformDetector = {
  detect: (platform: string, url: string) => Promise<DetectedSubmission | null>;
};

const detectors: Record<string, PlatformDetector> = {
  // Phase 6B: Real LeetCode detection
  [PLATFORMS.LEETCODE]: { detect: detectLeetCode },
  // Phase 6A: Mock detectors for other platforms (to be replaced in future phases)
  [PLATFORMS.CODEFORCES]: { detect: detectMock },
  [PLATFORMS.HACKERRANK]: { detect: detectMock },
  [PLATFORMS.GEEKSFORGEEKS]: { detect: detectMock },
};

export function getDetectorForPlatform(
  platform: string,
): PlatformDetector | null {
  return detectors[platform] ?? null;
}
