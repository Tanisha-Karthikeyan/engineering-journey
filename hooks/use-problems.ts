"use client";

import { useEffect, useState } from "react";

import { problemService } from "@/lib/services";
import type { CreateProblemInput, Problem } from "@/lib/types";

export type ProblemFilters = {
  search: string;
  difficulty: string;
  platform: string;
  status: string;
};

const DEFAULT_FILTERS: ProblemFilters = {
  search: "",
  difficulty: "All",
  platform: "All",
  status: "All",
};

export function useProblems(filters: ProblemFilters = DEFAULT_FILTERS) {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProblems() {
      try {
        setLoading(true);
        setError(null);

        const data = await problemService.getProblems(filters);

        setProblems(data);
      } catch (error) {
        console.error(error);
        setError("Failed to load problems.");
      } finally {
        setLoading(false);
      }
    }

    loadProblems();
  }, [filters.search, filters.difficulty, filters.platform, filters.status]);

  async function addProblem(input: CreateProblemInput) {
    const newProblem = await problemService.createProblem(input);

    setProblems((prev) => [newProblem, ...prev]);

    return newProblem;
  }

  return {
    problems,
    loading,
    error,
    addProblem,
  };
}
