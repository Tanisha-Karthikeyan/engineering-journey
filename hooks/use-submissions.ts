"use client";

import { useState } from "react";

import { submissionService } from "@/lib/services";
import type { ConfidenceLevel, RevisionStatus, Submission } from "@/lib/types";

export type UpdateRevisionInput = {
  confidenceLevel: ConfidenceLevel;
  revisionStatus?: RevisionStatus;
};

export function useSubmissions() {
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function updateRevision(
    submissionId: string,
    currentSubmission: Submission,
    input: UpdateRevisionInput,
  ) {
    try {
      setUpdating(true);
      setError(null);

      const daysOffset =
        input.confidenceLevel === "Low"
          ? 3
          : input.confidenceLevel === "Medium"
            ? 7
            : 14;

      const now = Date.now();
      const nextReviewDate = now + daysOffset * 86400 * 1000;
      const reviewCount = (currentSubmission.reviewCount ?? 0) + 1;
      const revisionStatus = input.revisionStatus ?? "Scheduled";

      const updated = await submissionService.updateSubmissionRevision(
        submissionId,
        {
          confidenceLevel: input.confidenceLevel,
          revisionStatus,
          lastReviewedAt: now,
          nextReviewDate,
          reviewCount,
        },
      );

      return updated;
    } catch (err) {
      console.error(err);
      setError("Failed to update revision.");
      throw err;
    } finally {
      setUpdating(false);
    }
  }

  return {
    updating,
    error,
    updateRevision,
  };
}
