import type { Problem } from "@/lib/types";

type ProgressOverviewProps = {
  problems: Problem[];
};

export function ProgressOverview({ problems }: ProgressOverviewProps) {
  const total = problems.length;

  const solved = problems.filter((problem) => problem.completed).length;

  const percentage = total === 0 ? 0 : Math.round((solved / total) * 100);

  const easy = problems.filter((problem) => problem.difficulty === "Easy");

  const medium = problems.filter((problem) => problem.difficulty === "Medium");

  const hard = problems.filter((problem) => problem.difficulty === "Hard");

  const solvedEasy = easy.filter((p) => p.completed).length;
  const solvedMedium = medium.filter((p) => p.completed).length;
  const solvedHard = hard.filter((p) => p.completed).length;

  return (
    <section className="rounded-lg border p-6 space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Progress Overview</h2>

        <p className="text-sm text-muted-foreground">
          Track your overall coding progress.
        </p>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="font-medium">Overall Progress</span>
          <span>{percentage}%</span>
        </div>

        <div className="h-3 w-full rounded-full bg-muted">
          <div
            className="h-3 rounded-full bg-primary"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <p>
          Easy: {solvedEasy} / {easy.length}
        </p>
        <p>
          Medium: {solvedMedium} / {medium.length}
        </p>
        <p>
          Hard: {solvedHard} / {hard.length}
        </p>
      </div>
    </section>
  );
}
