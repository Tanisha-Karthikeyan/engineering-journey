import { mockProblemRepository } from "@/lib/repositories";
import type { ProblemFilters } from "@/hooks/use-problems";
import type { CreateProblemInput, Problem } from "@/lib/types";

class ProblemService {
  async getProblems(filters: ProblemFilters) {
    return mockProblemRepository.getAll(filters);
  }

  async getProblemById(id: string) {
    return mockProblemRepository.getById(id);
  }

  async createProblem(input: CreateProblemInput) {
    return mockProblemRepository.create(input);
  }

  async updateProblem(id: string, updates: Partial<Omit<Problem, "id">>) {
    return mockProblemRepository.update(id, updates);
  }
}

export const problemService = new ProblemService();
