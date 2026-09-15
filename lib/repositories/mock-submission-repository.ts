import { mockDatabase } from "@/lib/database/mock-database";
import type { ExtensionSubmissionPayload, Submission } from "@/lib/types";
import type {
  CreateSubmissionResult,
  SubmissionRepository,
} from "./submission-repository";

class MockSubmissionRepository implements SubmissionRepository {
  async getByExternalId(externalId: string): Promise<Submission | null> {
    return (
      mockDatabase.submissions.find(
        (submission) => submission.externalId === externalId,
      ) ?? null
    );
  }

  async getByTitle(title: string): Promise<Submission | null> {
    const matches = mockDatabase.submissions.filter(
      (submission) =>
        submission.title.trim().toLowerCase() === title.trim().toLowerCase(),
    );
    if (matches.length === 0) {
      return null;
    }
    return matches.slice().sort((a, b) => b.detectedAt - a.detectedAt)[0];
  }

  async create(
    payload: ExtensionSubmissionPayload,
  ): Promise<CreateSubmissionResult> {
    const existing = await this.getByExternalId(payload.id);
    if (existing) {
      return { submission: existing, isDuplicate: true };
    }

    const newSubmission: Submission = {
      id: `sub_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      externalId: payload.id,
      title: payload.title,
      platform: payload.platform,
      url: payload.url,
      status: payload.status,
      language: payload.language,
      sourceCode: payload.sourceCode,
      detectedAt: payload.detectedAt,
      createdAt: Date.now(),
    };

    mockDatabase.submissions.unshift(newSubmission);

    return { submission: newSubmission, isDuplicate: false };
  }

  async getAll(): Promise<Submission[]> {
    return mockDatabase.submissions;
  }

  async updateRevision(
    id: string,
    updates: Partial<Submission>,
  ): Promise<Submission> {
    const index = mockDatabase.submissions.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new Error(`Submission with id ${id} not found`);
    }

    const updated = {
      ...mockDatabase.submissions[index],
      ...updates,
    };

    mockDatabase.submissions[index] = updated;
    return updated;
  }
}

export const mockSubmissionRepository = new MockSubmissionRepository();
