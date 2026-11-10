import Link from "next/link";
import { Clock, RotateCcw, ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { RevisionQueueItem } from "@/lib/types";

type RevisionQueueCardProps = {
  queue: RevisionQueueItem[];
  overdueCount: number;
  scheduledCount: number;
  completedCount: number;
};

export function RevisionQueueCard({
  queue,
  overdueCount,
  scheduledCount,
  completedCount,
}: RevisionQueueCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4" />
              Revision Queue
            </CardTitle>
            <CardDescription>
              Spaced-repetition schedule for problems based on your review confidence.
            </CardDescription>
          </div>

          <div className="flex items-center gap-2 text-xs">
            {overdueCount > 0 && (
              <Badge variant="destructive" className="text-xs">
                {overdueCount} Overdue
              </Badge>
            )}
            <Badge variant="secondary" className="text-xs">
              {scheduledCount} Scheduled
            </Badge>
            <Badge variant="outline" className="text-xs text-muted-foreground">
              {completedCount} Completed
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {queue.length === 0 ? (
          <p className="text-sm text-muted-foreground py-2">
            No active revisions scheduled or overdue. Solve problems and set revision confidence to track them here.
          </p>
        ) : (
          <div className="divide-y">
            {queue.map((item) => {
              const reviewDate = new Date(item.nextReviewDate).toLocaleDateString();

              return (
                <div
                  key={item.problemId}
                  className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <Link
                      href={`/problems/${item.problemId}`}
                      className="group font-medium text-sm hover:underline inline-flex items-center gap-1.5"
                    >
                      {item.problemTitle}
                      <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span>{item.platform}</span>
                      <span>•</span>
                      <span>{item.topic}</span>
                      <span>•</span>
                      <span>{item.difficulty}</span>
                      {item.confidenceLevel && (
                        <>
                          <span>•</span>
                          <span>Confidence: {item.confidenceLevel}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {reviewDate}
                    </span>

                    {item.isOverdue ? (
                      <Badge variant="destructive" className="text-xs">
                        Overdue
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="text-xs">
                        Upcoming
                      </Badge>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

