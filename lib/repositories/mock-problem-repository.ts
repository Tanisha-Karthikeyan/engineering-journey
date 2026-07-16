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

  async search(query: string): Promise<Problem[]> {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return mockDatabase.problems;
    }

    return mockDatabase.problems.filter((problem) => {
      return (
        problem.title.toLowerCase().includes(normalizedQuery) ||
        problem.platform.toLowerCase().includes(normalizedQuery) ||
        problem.topic.toLowerCase().includes(normalizedQuery)
      );
    });
  }
}

export const mockProblemRepository = new MockProblemRepository();
