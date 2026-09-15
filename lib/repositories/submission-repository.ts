import type { ExtensionSubmissionPayload, Submission } from "@/lib/types";

export interface CreateSubmissionResult {
  submission: Submission;
  isDuplicate: boolean;
}

export interface SubmissionRepository {
  getByExternalId(externalId: string): Promise<Submission | null>;
  getByTitle(title: string): Promise<Submission | null>;
  create(payload: ExtensionSubmissionPayload): Promise<CreateSubmissionResult>;
  getAll(): Promise<Submission[]>;
  updateRevision(id: string, updates: Partial<Submission>): Promise<Submission>;
}
