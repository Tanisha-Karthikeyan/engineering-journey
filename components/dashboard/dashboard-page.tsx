"use client";

import { BookOpen, CheckCircle2, Flame, FolderOpen } from "lucide-react";

import { ProgressOverview } from "@/components/dashboard/progress-overview";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { StatisticCard } from "@/components/dashboard/statistic-card";
import { useProblems } from "@/hooks";

export function DashboardPage() {
  const { problems, loading, error } = useProblems();

  if (loading) {
    return <p className="text-muted-foreground">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="text-destructive">{error}</p>;
  }

  const totalProblems = problems.length;

  const solvedProblems = problems.filter((problem) => problem.completed).length;

  return (
    <main className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Engineering Journey
        </h1>

        <p className="mt-2 text-muted-foreground">
          Track your coding progress and stay consistent every day.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatisticCard
          title="Total Problems"
          value={totalProblems}
          description="Problems in your tracker"
          icon={BookOpen}
        />

        <StatisticCard
          title="Solved Problems"
          value={solvedProblems}
          description="Problems completed"
          icon={CheckCircle2}
        />

        <StatisticCard
          title="Current Streak"
          value="Coming Soon"
          description="Daily coding streak"
          icon={Flame}
        />

        <StatisticCard
          title="Sheets"
          value="Coming Soon"
          description="Learning sheets"
          icon={FolderOpen}
        />
      </section>

      <ProgressOverview problems={problems} />

      <RecentActivity problems={problems} />

      <QuickActions />
    </main>
  );
}
