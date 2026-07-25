import { mockDatabase } from "@/lib/database/mock-database";
import type { ProblemFilters } from "@/hooks/use-problems";
import type { CreateProblemInput, Problem } from "@/lib/types";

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

  async create(input: CreateProblemInput): Promise<Problem> {
    const newProblem: Problem = {
      id: crypto.randomUUID(),
      title: input.title,
      platform: input.platform,
      difficulty: input.difficulty,
      topic: input.topic,
      completed: false,
      notes: input.notes,
      solutionUrl: input.solutionUrl,
    };

    mockDatabase.problems.unshift(newProblem);

    return newProblem;
  }

  async update(
    id: string,
    updates: Partial<Omit<Problem, "id">>,
  ): Promise<Problem | null> {
    const index = mockDatabase.problems.findIndex((problem) => problem.id === id);

    if (index === -1) return null;

    const updated: Problem = { ...mockDatabase.problems[index], ...updates };

    mockDatabase.problems[index] = updated;

    return updated;
  }
}

export const mockProblemRepository = new MockProblemRepository();
