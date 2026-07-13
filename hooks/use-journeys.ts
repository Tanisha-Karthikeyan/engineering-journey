"use client";

import { useEffect, useState } from "react";

import { journeyService } from "@/lib/services";
import type { Journey } from "@/lib/types";

export function useJourneys() {
  const [journeys, setJourneys] = useState<Journey[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadJourneys() {
      try {
        const data = await journeyService.getJourneys();
        setJourneys(data);
      } catch {
        setError("Failed to load journeys.");
      } finally {
        setLoading(false);
      }
    }

    loadJourneys();
  }, []);

  return {
    journeys,
    loading,
    error,
  };
}
