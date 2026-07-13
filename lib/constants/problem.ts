import type { ProblemDifficulty } from "@/lib/types";

export const PROBLEM_PLATFORMS = [
  "LeetCode",
  "Codeforces",
  "HackerRank",
  "GeeksforGeeks",
] as const;

export const PROBLEM_DIFFICULTIES: readonly ProblemDifficulty[] = [
  "Easy",
  "Medium",
  "Hard",
] as const;
