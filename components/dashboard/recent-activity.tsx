import type { Problem } from "@/lib/types";

import { DashboardSection } from "@/components/dashboard/dashboard-section";

type RecentActivityProps = {
  problems: Problem[];
};

export function RecentActivity({ problems }: RecentActivityProps) {
  const completedProblems = problems.filter((problem) => problem.completed);

  return (
    <DashboardSection
      title="Recent Activity"
      description="Your latest completed coding problems."
    >
      {completedProblems.length === 0 ? (
        <p className="text-muted-foreground">No completed problems yet.</p>
      ) : (
        <div className="space-y-4">
          {completedProblems.map((problem) => (
            <div
              key={problem.id}
              className="rounded-lg border bg-background p-4 transition-colors hover:bg-muted/40"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{problem.title}</h3>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-900/40 dark:text-green-300">
                  Solved
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2 text-sm text-muted-foreground">
                <span>{problem.platform}</span>
                <span>•</span>
                <span>{problem.difficulty}</span>
                <span>•</span>
                <span>{problem.topic}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardSection>
  );
}
