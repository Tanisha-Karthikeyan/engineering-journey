// Message type definitions for type-safe communication

export interface Message<T = unknown> {
  type: string;
  payload?: T;
}

// Content Script → Service Worker: Submission detected
export interface SubmissionDetectedMessage {
  type: "SUBMISSION_DETECTED";
  payload: {
    platform: string;
    url: string;
    rawTitle: string;
    status: "accepted" | "rejected" | "pending";
    timestamp: number;
    idempotencyKey?: string;
  };
}

// Popup → Service Worker: Request status
export interface RequestStatusMessage {
  type: "REQUEST_STATUS";
}

// Popup → Service Worker: Toggle capture
export interface ToggleCaptureMessage {
  type: "TOGGLE_CAPTURE";
  payload: {
    enabled: boolean;
  };
}

// Popup → Service Worker: Clear submissions
export interface ClearSubmissionsMessage {
  type: "CLEAR_SUBMISSIONS";
}

// Service Worker → Popup: Status response
export interface StatusResponseMessage {
  type: "STATUS_RESPONSE";
  payload: {
    isCapturing: boolean;
    submissionCount: number;
    lastSubmission?: {
      title: string;
      platform: string;
      timestamp: number;
    };
    syncStatus: "local" | "syncing" | "synced" | "failed";
  };
}

// Service Worker → Popup: Capture toggled
export interface CaptureToggledMessage {
  type: "CAPTURE_TOGGLED";
  payload: {
    enabled: boolean;
  };
}

// Service Worker → Popup: Submissions cleared
export interface SubmissionsClearedMessage {
  type: "SUBMISSIONS_CLEARED";
}

// Service Worker → Content Script: Settings updated
export interface SettingsUpdatedMessage {
  type: "SETTINGS_UPDATED";
  payload: {
    captureEnabled: boolean;
  };
}

// Union type for all messages
export type AnyMessage =
  | SubmissionDetectedMessage
  | RequestStatusMessage
  | ToggleCaptureMessage
  | ClearSubmissionsMessage
  | StatusResponseMessage
  | CaptureToggledMessage
  | SubmissionsClearedMessage
  | SettingsUpdatedMessage;
