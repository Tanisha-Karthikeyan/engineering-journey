"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { analyticsService } from "@/lib/services";
import type { LearningAnalytics } from "@/lib/types";

export function useAnalytics() {
  const [analytics, setAnalytics] = useState<LearningAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isMountedRef = useRef(false);
  const requestIdRef = useRef(0);

  const fetchAnalytics = useCallback(async () => {
    const currentRequestId = ++requestIdRef.current;

    try {
      setLoading(true);
      setError(null);

      const data = await analyticsService.getLearningAnalytics();

      if (isMountedRef.current && currentRequestId === requestIdRef.current) {
        setAnalytics(data);
      }
    } catch (err) {
      if (isMountedRef.current && currentRequestId === requestIdRef.current) {
        console.error(err);
        setError("Failed to load learning analytics.");
      }
    } finally {
      if (isMountedRef.current && currentRequestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    fetchAnalytics();

    return () => {
      isMountedRef.current = false;
      requestIdRef.current += 1;
    };
  }, [fetchAnalytics]);

  return {
    analytics,
    loading,
    error,
    refreshAnalytics: fetchAnalytics,
  };
}
