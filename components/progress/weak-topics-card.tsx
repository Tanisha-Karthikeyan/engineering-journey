import { AlertTriangle, CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { WeakTopicSummary } from "@/lib/types";

type WeakTopicsCardProps = {
  weakTopics: WeakTopicSummary[];
};

export function WeakTopicsCard({ weakTopics }: WeakTopicsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          Weak Topics
        </CardTitle>
        <CardDescription>
          Topics with low confidence submissions or overdue revisions needing attention.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {weakTopics.length === 0 ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground py-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            <span>All practiced topics are on track with no overdue revisions.</span>
          </div>
        ) : (
          <div className="space-y-4">
            {weakTopics.map((topic) => (
              <div
                key={topic.topic}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg border bg-muted/40"
              >
                <div>
                  <div className="font-medium text-sm">{topic.topic}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {topic.totalProblems} total {topic.totalProblems === 1 ? "problem" : "problems"}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {topic.lowConfidenceCount > 0 && (
                    <Badge variant="outline" className="border-red-300 text-red-600 bg-red-50 dark:bg-red-950/40 text-xs">
                      {topic.lowConfidenceCount} low confidence
                    </Badge>
                  )}
                  {topic.overdueCount > 0 && (
                    <Badge variant="outline" className="border-amber-300 text-amber-600 bg-amber-50 dark:bg-amber-950/40 text-xs">
                      {topic.overdueCount} overdue review{topic.overdueCount > 1 ? "s" : ""}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

