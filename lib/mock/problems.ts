import type { Problem } from "@/lib/types";

export const MOCK_PROBLEMS: Problem[] = [
  {
    id: "1",
    title: "Two Sum",
    platform: "LeetCode",
    difficulty: "Easy",
    topic: "Arrays",
    completed: true,
    notes: "Solved using a HashMap in O(n) time.",
    solutionUrl: "https://leetcode.com/problems/two-sum/",
  },
  {
    id: "2",
    title: "Longest Substring Without Repeating Characters",
    platform: "LeetCode",
    difficulty: "Medium",
    topic: "Sliding Window",
    completed: false,
  },
  {
    id: "3",
    title: "Merge Intervals",
    platform: "LeetCode",
    difficulty: "Medium",
    topic: "Intervals",
    completed: false,
  },
  {
    id: "4",
    title: "Maximum Subarray",
    platform: "GeeksforGeeks",
    difficulty: "Easy",
    topic: "Dynamic Programming",
    completed: true,
  },
  {
    id: "5",
    title: "Dijkstra Shortest Path",
    platform: "HackerRank",
    difficulty: "Hard",
    topic: "Graphs",
    completed: false,
  },
  {
    id: "6",
    title: "Binary Search",
    platform: "Codeforces",
    difficulty: "Easy",
    topic: "Binary Search",
    completed: true,
  },
];
