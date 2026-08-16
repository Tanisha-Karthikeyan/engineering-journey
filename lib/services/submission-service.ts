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
}

export const submissionService = new SubmissionService();
