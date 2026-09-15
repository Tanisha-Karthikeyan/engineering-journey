import type { Submission } from "@/lib/types";

export const MOCK_SUBMISSIONS: Submission[] = [
  {
    id: "sub_1",
    externalId: "lc_1001",
    title: "Two Sum",
    platform: "LeetCode",
    url: "https://leetcode.com/problems/two-sum/submissions/1001/",
    status: "accepted",
    language: "typescript",
    sourceCode: `function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (map.has(diff)) {
      return [map.get(diff)!, i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
    detectedAt: 1773550000000,
    createdAt: 1773550000000,
    githubCommitUrl:
      "https://github.com/example-user/leetcode-solutions/commit/a1b2c3d4e5f6",
    revisionStatus: "Scheduled",
    nextReviewDate: 1773600000000,
    lastReviewedAt: 1773550000000,
    confidenceLevel: "Medium",
    reviewCount: 1,
  },
  {
    id: "sub_2",
    externalId: "gfg_2001",
    title: "Maximum Subarray",
    platform: "GeeksforGeeks",
    url: "https://www.geeksforgeeks.org/problems/maximum-subarray/",
    status: "accepted",
    language: "java",
    sourceCode: `class Solution {
    int maxSubArray(int[] nums) {
        int max = nums[0], current = nums[0];
        for (int i = 1; i < nums.length; i++) {
            current = Math.max(nums[i], current + nums[i]);
            max = Math.max(max, current);
        }
        return max;
    }
}`,
    detectedAt: 1773500000000,
    createdAt: 1773500000000,
    githubCommitUrl:
      "https://github.com/example-user/dsa-archive/commit/7f8e9d0a1b2c",
    revisionStatus: "Completed",
    nextReviewDate: 1774000000000,
    lastReviewedAt: 1773500000000,
    confidenceLevel: "High",
    reviewCount: 3,
  },
  {
    id: "sub_3",
    externalId: "cf_3001",
    title: "Binary Search",
    platform: "Codeforces",
    url: "https://codeforces.com/problemset/problem/704/A",
    status: "accepted",
    language: "cpp",
    sourceCode: `int binarySearch(vector<int>& arr, int target) {
    int l = 0, r = arr.size() - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return -1;
}`,
    detectedAt: 1773400000000,
    createdAt: 1773400000000,
    revisionStatus: "Not Started",
    reviewCount: 0,
  },
];
