// Raw detection result from content script
export interface DetectedSubmission {
  platform: string;
  url: string;
  rawTitle: string;
  status: "accepted" | "rejected" | "pending";
  timestamp: number;
  // Optional idempotency key provided by detectors to aid deduplication
  idempotencyKey?: string;
}

// Normalized submission ready for storage
export interface NormalizedSubmission {
  id: string;
  title: string;
  platform: string;
  url: string;
  status: "accepted" | "rejected" | "pending";
  language?: string;
  sourceCode?: string;
  detectedAt: number;
}

// Submission as stored in extension storage
export interface StoredSubmission extends NormalizedSubmission {
  syncStatus: "local" | "syncing" | "synced" | "failed";
  lastSyncAttempt?: number;
  syncError?: string;
}

// Extension settings
export interface ExtensionSettings {
  captureEnabled: boolean;
  notificationsEnabled: boolean;
  autoSync: boolean;
}

// Extension status
export interface ExtensionStatus {
  isCapturing: boolean;
  submissionCount: number;
  lastSubmission?: {
    title: string;
    platform: string;
    timestamp: number;
  };
  syncStatus: "local" | "syncing" | "synced" | "failed";
}
