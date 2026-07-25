"use client";

import { CheckCircle2, ListTodo, TrendingUp } from "lucide-react";

import { BreakdownBars } from "@/components/progress/breakdown-bars";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StatisticCard } from "@/components/dashboard/statistic-card";
import { PROBLEM_DIFFICULTIES, PROBLEM_PLATFORMS } from "@/lib/constants/problem";
import { useProblems } from "@/hooks";

export function ProgressPage() {
  const { problems, loading, error } = useProblems();

  if (loading) {
    return <p className="text-muted-foreground">Loading progress...</p>;
  }

  if (error) {
    return <p className="text-destructive">{error}</p>;
  }

  const total = problems.length;
  const solved = problems.filter((problem) => problem.completed).length;
  const inProgress = total - solved;
  const percentage = total === 0 ? 0 : Math.round((solved / total) * 100);

  const difficultyRows = PROBLEM_DIFFICULTIES.map((difficulty) => {
    const inDifficulty = problems.filter((p) => p.difficulty === difficulty);

    return {
      label: difficulty,
      value: inDifficulty.filter((p) => p.completed).length,
      total: inDifficulty.length,
    };
  }).filter((row) => row.total > 0);

  const platformRows = PROBLEM_PLATFORMS.map((platform) => {
    const onPlatform = problems.filter((p) => p.platform === platform);

    return {
      label: platform,
      value: onPlatform.filter((p) => p.completed).length,
      total: onPlatform.length,
    };
  }).filter((row) => row.total > 0);

  const topicTotals = new Map<string, { solved: number; total: number }>();

  for (const problem of problems) {
    const entry = topicTotals.get(problem.topic) ?? { solved: 0, total: 0 };

    entry.total += 1;
    if (problem.completed) entry.solved += 1;

    topicTotals.set(problem.topic, entry);
  }

  const topicRows = Array.from(topicTotals.entries())
    .map(([label, { solved, total }]) => ({ label, value: solved, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 6);

  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Progress</h1>
        <p className="mt-2 text-muted-foreground">
          Your coding progress and performance, broken down by difficulty,
          platform, and topic.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatisticCard
          title="Overall Completion"
          value={`${percentage}%`}
          description={`${solved} of ${total} problems solved`}
          icon={TrendingUp}
        />

        <StatisticCard
          title="Solved"
          value={solved}
          description="Problems completed"
          icon={CheckCircle2}
        />

        <StatisticCard
          title="In Progress"
          value={inProgress}
          description="Problems still open"
          icon={ListTodo}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>By Difficulty</CardTitle>
            <CardDescription>Solved vs. total, per difficulty.</CardDescription>
          </CardHeader>
          <CardContent>
            <BreakdownBars rows={difficultyRows} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>By Platform</CardTitle>
            <CardDescription>Solved vs. total, per platform.</CardDescription>
          </CardHeader>
          <CardContent>
            <BreakdownBars rows={platformRows} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Topics</CardTitle>
          <CardDescription>
            Your most-practiced topics, solved vs. total.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BreakdownBars rows={topicRows} barClassName="h-2 rounded-full bg-chart-2" />
        </CardContent>
      </Card>
    </section>
  );
}
