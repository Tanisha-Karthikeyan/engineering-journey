import { mockProblemRepository } from "@/lib/repositories";
import type { ProblemFilters } from "@/hooks/use-problems";

class ProblemService {
  async getProblems(filters: ProblemFilters) {
    return mockProblemRepository.getAll(filters);
  }

  async getProblemById(id: string) {
    return mockProblemRepository.getById(id);
  }
}

export const problemService = new ProblemService();
