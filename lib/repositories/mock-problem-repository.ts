import { mockDatabase } from "@/lib/database/mock-database";
import type { Problem } from "@/lib/types";
import type { ProblemRepository } from "./problem-repository";

class MockProblemRepository implements ProblemRepository {
  async getAll(): Promise<Problem[]> {
    return mockDatabase.problems;
  }

  async getById(id: string): Promise<Problem | null> {
    return mockDatabase.problems.find((problem) => problem.id === id) ?? null;
  }
}

export const mockProblemRepository = new MockProblemRepository();
