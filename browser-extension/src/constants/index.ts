// Message type constants
export const MESSAGE_TYPES = {
  // Content script → Service Worker
  SUBMISSION_DETECTED: "SUBMISSION_DETECTED",

  // Popup → Service Worker
  REQUEST_STATUS: "REQUEST_STATUS",
  TOGGLE_CAPTURE: "TOGGLE_CAPTURE",
  CLEAR_SUBMISSIONS: "CLEAR_SUBMISSIONS",

  // Service Worker → Popup
  STATUS_RESPONSE: "STATUS_RESPONSE",
  CAPTURE_TOGGLED: "CAPTURE_TOGGLED",
  SUBMISSIONS_CLEARED: "SUBMISSIONS_CLEARED",

  // Service Worker → Content Script
  SETTINGS_UPDATED: "SETTINGS_UPDATED",
} as const;

// Platforms
export const PLATFORMS = {
  LEETCODE: "LeetCode",
  CODEFORCES: "Codeforces",
  HACKERRANK: "HackerRank",
  GEEKSFORGEEKS: "GeeksforGeeks",
} as const;

// Storage keys
export const STORAGE_KEYS = {
  SUBMISSIONS: "submissions",
  SETTINGS: "settings",
  SYNC_STATUS: "syncStatus",
  LAST_SYNC: "lastSync",
} as const;

// Platform URLs
export const PLATFORM_URLS = {
  [PLATFORMS.LEETCODE]: ["leetcode.com", "www.leetcode.com"],
  [PLATFORMS.CODEFORCES]: ["codeforces.com", "www.codeforces.com"],
  [PLATFORMS.HACKERRANK]: ["www.hackerrank.com"],
  [PLATFORMS.GEEKSFORGEEKS]: ["www.geeksforgeeks.org"],
} as const;

// Default settings
export const DEFAULT_SETTINGS = {
  captureEnabled: true,
  notificationsEnabled: true,
  autoSync: true,
};
