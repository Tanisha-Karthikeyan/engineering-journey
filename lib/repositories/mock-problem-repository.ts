import { mockDatabase } from "@/lib/database/mock-database";
import type { ProblemFilters } from "@/hooks/use-problems";
import type { Problem } from "@/lib/types";

import type { ProblemRepository } from "./problem-repository";

class MockProblemRepository implements ProblemRepository {
  async getAll(filters: ProblemFilters): Promise<Problem[]> {
    return mockDatabase.problems.filter((problem) => {
      const matchesSearch =
        !filters.search ||
        problem.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        problem.platform.toLowerCase().includes(filters.search.toLowerCase()) ||
        problem.topic.toLowerCase().includes(filters.search.toLowerCase());

      const matchesDifficulty =
        filters.difficulty === "All" ||
        problem.difficulty === filters.difficulty;

      const matchesPlatform =
        filters.platform === "All" || problem.platform === filters.platform;

      const matchesStatus =
        filters.status === "All" ||
        (filters.status === "Completed" && problem.completed) ||
        (filters.status === "In Progress" && !problem.completed);

      return (
        matchesSearch && matchesDifficulty && matchesPlatform && matchesStatus
      );
    });
  }

  async getById(id: string): Promise<Problem | null> {
    return mockDatabase.problems.find((problem) => problem.id === id) ?? null;
  }
}

export const mockProblemRepository = new MockProblemRepository();
