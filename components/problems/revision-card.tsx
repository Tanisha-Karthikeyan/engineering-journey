"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, RotateCcw } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useSubmissions } from "@/hooks/use-submissions";
import type { ConfidenceLevel, Submission } from "@/lib/types";

type RevisionCardProps = {
  submission?: Submission | null;
};

export function RevisionCard({ submission }: RevisionCardProps) {
  const router = useRouter();
  const { updateRevision, updating } = useSubmissions();
  const [selectedConfidence, setSelectedConfidence] =
    useState<ConfidenceLevel>(submission?.confidenceLevel ?? "Medium");

  if (!submission) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RotateCcw className="h-4 w-4" />
            Revision
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Connect a submission to start tracking revision.
          </p>
        </CardContent>
      </Card>
    );
  }

  const status = submission.revisionStatus ?? "Not Started";
  const reviewCount = submission.reviewCount ?? 0;

  async function handleMarkReviewed() {
    if (!submission) return;

    await updateRevision(submission.id, submission, {
      confidenceLevel: selectedConfidence,
      revisionStatus: "Scheduled",
    });

    router.refresh();
  }

  const confidenceColorMap: Record<ConfidenceLevel, string> = {
    Low: "bg-red-100 text-red-700 border-red-300",
    Medium: "bg-yellow-100 text-yellow-700 border-yellow-300",
    High: "bg-green-100 text-green-700 border-green-300",
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <RotateCcw className="h-4 w-4" />
            Revision Tracker
          </span>
          <Badge
            variant={
              status === "Completed"
                ? "default"
                : status === "Scheduled"
                  ? "secondary"
                  : "outline"
            }
          >
            {status}
          </Badge>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Reviews Completed</span>
          <span className="font-medium">{reviewCount}</span>
        </div>

        {submission.confidenceLevel && (
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Current Confidence</span>
            <Badge
              variant="outline"
              className={confidenceColorMap[submission.confidenceLevel]}
            >
              {submission.confidenceLevel}
            </Badge>
          </div>
        )}

        {submission.nextReviewDate && (
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Next Review Due</span>
            <span className="font-medium">
              {new Date(submission.nextReviewDate).toLocaleDateString()}
            </span>
          </div>
        )}

        {submission.lastReviewedAt && (
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Last Reviewed</span>
            <span className="font-medium">
              {new Date(submission.lastReviewedAt).toLocaleDateString()}
            </span>
          </div>
        )}

        <div className="space-y-2 pt-2 border-t">
          <label className="text-xs font-medium text-muted-foreground block">
            Rate Confidence for Next Review
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(["Low", "Medium", "High"] as ConfidenceLevel[]).map((level) => (
              <Button
                key={level}
                type="button"
                variant={selectedConfidence === level ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedConfidence(level)}
                disabled={updating}
              >
                {level}
              </Button>
            ))}
          </div>

          <Button
            type="button"
            className="w-full mt-2"
            onClick={handleMarkReviewed}
            disabled={updating}
          >
            <CheckCircle2 className="h-4 w-4 mr-2" />
            {updating ? "Saving..." : "Mark as Reviewed"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
