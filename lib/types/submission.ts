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
