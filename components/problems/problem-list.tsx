import { ProblemCard } from "@/components/problems/problem-card";
import type { Problem } from "@/lib/types";

type ProblemListProps = {
  problems: Problem[];
};

export function ProblemList({ problems }: ProblemListProps) {
  if (problems.length === 0) {
    return <p className="text-muted-foreground">No problems found.</p>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {problems.map((problem) => (
        <ProblemCard key={problem.id} problem={problem} />
      ))}
    </div>
  );
}
