import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { TopicMastery } from "@/lib/types";

type TopicMasteryCardProps = {
  topics: TopicMastery[];
};

export function TopicMasteryCard({ topics }: TopicMasteryCardProps) {
  if (topics.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Topic Mastery</CardTitle>
          <CardDescription>
            Project-defined mastery scores based on completion and confidence levels.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No topic data available yet.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Topic Mastery</CardTitle>
        <CardDescription>
          Project-defined score calculated from problem completion and review confidence ratings.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {topics.map((topic) => (
          <div key={topic.topic} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="font-medium">{topic.topic}</span>
                <span className="text-xs text-muted-foreground">
                  ({topic.solvedProblems}/{topic.totalProblems} solved)
                </span>
              </div>

              <span className="font-semibold text-sm">
                {topic.masteryScore}%
              </span>
            </div>

            <div className="h-2 w-full rounded-full bg-muted">
              <div
                className="h-2 rounded-full bg-chart-1 transition-all"
                style={{ width: `${Math.min(100, Math.max(0, topic.masteryScore))}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              {topic.confidenceBreakdown.high > 0 && (
                <span className="text-emerald-600 dark:text-emerald-400">
                  {topic.confidenceBreakdown.high} High
                </span>
              )}
              {topic.confidenceBreakdown.medium > 0 && (
                <span className="text-amber-600 dark:text-amber-400">
                  {topic.confidenceBreakdown.medium} Medium
                </span>
              )}
              {topic.confidenceBreakdown.low > 0 && (
                <span className="text-red-600 dark:text-red-400">
                  {topic.confidenceBreakdown.low} Low
                </span>
              )}
              {topic.confidenceBreakdown.unreviewed > 0 && (
                <span>
                  {topic.confidenceBreakdown.unreviewed} Unreviewed
                </span>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

