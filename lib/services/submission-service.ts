import { mockSubmissionRepository } from "@/lib/repositories";
import type { ExtensionSubmissionPayload } from "@/lib/types";

class SubmissionService {
  async createSubmission(payload: ExtensionSubmissionPayload) {
    return mockSubmissionRepository.create(payload);
  }

  async getSubmissions() {
    return mockSubmissionRepository.getAll();
  }

  async getSubmissionByExternalId(externalId: string) {
    return mockSubmissionRepository.getByExternalId(externalId);
  }

  async getSubmissionByTitle(title: string) {
    return mockSubmissionRepository.getByTitle(title);
  }

  async updateSubmissionRevision(
    id: string,
    updates: Parameters<typeof mockSubmissionRepository.updateRevision>[1],
  ) {
    return mockSubmissionRepository.updateRevision(id, updates);
  }
}

export const submissionService = new SubmissionService();
