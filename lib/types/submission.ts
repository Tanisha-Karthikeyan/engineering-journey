export type RevisionStatus = "Not Started" | "Scheduled" | "Completed";
export type ConfidenceLevel = "Low" | "Medium" | "High";

export interface Submission {
  id: string;
  externalId: string;
  title: string;
  platform: string;
  url: string;
  status: "accepted" | "rejected" | "pending";
  language?: string;
  sourceCode?: string;
  detectedAt: number;
  createdAt: number;
  githubCommitUrl?: string;
  revisionStatus?: RevisionStatus;
  nextReviewDate?: number;
  lastReviewedAt?: number;
  confidenceLevel?: ConfidenceLevel;
  reviewCount?: number;
}

export type ExtensionSubmissionPayload = {
  id: string;
  title: string;
  platform: string;
  url: string;
  status: "accepted" | "rejected" | "pending";
  language?: string;
  sourceCode?: string;
  detectedAt: number;
};
