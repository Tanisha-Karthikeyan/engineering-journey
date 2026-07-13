"use client";

import { useEffect, useState } from "react";

import { problemService } from "@/lib/services";
import type { Problem } from "@/lib/types";

export function useProblems() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProblems() {
      try {
        const data = await problemService.getProblems();
        setProblems(data);
      } catch {
        setError("Failed to load problems.");
      } finally {
        setLoading(false);
      }
    }

    loadProblems();
  }, []);

  return {
    problems,
    loading,
    error,
  };
}
