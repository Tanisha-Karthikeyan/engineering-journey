import { mockProblemRepository } from "@/lib/repositories";

class ProblemService {
  async getProblems() {
    return mockProblemRepository.getAll();
  }

  async getProblemById(id: string) {
    return mockProblemRepository.getById(id);
  }

  async searchProblems(query: string) {
    return mockProblemRepository.search(query);
  }
}

export const problemService = new ProblemService();
