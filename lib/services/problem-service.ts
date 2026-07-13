import { mockProblemRepository } from "@/lib/repositories";

class ProblemService {
  async getProblems() {
    return mockProblemRepository.getAll();
  }

  async getProblemById(id: string) {
    return mockProblemRepository.getById(id);
  }
}

export const problemService = new ProblemService();
