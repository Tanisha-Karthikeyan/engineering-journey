import type { Problem } from "@/lib/types";

type ProblemHeaderProps = {
  problems: Problem[];
};

export function ProblemHeader({ problems }: ProblemHeaderProps) {
  const totalProblems = problems.length;
  const completedProblems = problems.filter(
    (problem) => problem.completed,
  ).length;
  const inProgressProblems = totalProblems - completedProblems;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Problems</h1>

          <p className="mt-2 text-muted-foreground">
            Manage all your coding problems in one place.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg border bg-card px-5 py-3 text-center">
            <p className="text-2xl font-bold">{totalProblems}</p>

            <p className="text-muted-foreground text-sm">Total</p>
          </div>

          <div className="rounded-lg border bg-card px-5 py-3 text-center">
            <p className="text-2xl font-bold text-green-600">
              {completedProblems}
            </p>

            <p className="text-muted-foreground text-sm">Completed</p>
          </div>

          <div className="rounded-lg border bg-card px-5 py-3 text-center">
            <p className="text-2xl font-bold text-yellow-600">
              {inProgressProblems}
            </p>

            <p className="text-muted-foreground text-sm">In Progress</p>
          </div>
        </div>
      </div>
    </div>
  );
}
