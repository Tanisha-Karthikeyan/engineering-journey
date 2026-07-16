"use client";

import { useEffect, useState } from "react";

import { problemService } from "@/lib/services";
import type { Problem } from "@/lib/types";

export type ProblemFilters = {
  search: string;
};

export function useProblems(filters: ProblemFilters) {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProblems() {
      try {
        setLoading(true);
        setError(null);

        const data = filters.search
          ? await problemService.searchProblems(filters.search)
          : await problemService.getProblems();

        setProblems(data);
      } catch {
        setError("Failed to load problems.");
      } finally {
        setLoading(false);
      }
    }

    loadProblems();
  }, [filters]);

  return {
    problems,
    loading,
    error,
  };
}
