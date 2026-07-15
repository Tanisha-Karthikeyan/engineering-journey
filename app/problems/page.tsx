"use client";

import { ProblemCard } from "@/components/problems/problem-card";
import { useProblems } from "@/hooks/use-problems";

export default function ProblemsPage() {
  const { problems, loading, error } = useProblems();

  if (loading) {
    return (
      <section className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Problems</h1>

          <p className="mt-2 text-muted-foreground">
            Manage all your coding problems in one place.
          </p>
        </div>

        <p className="text-muted-foreground">Loading problems...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Problems</h1>

          <p className="mt-2 text-muted-foreground">
            Manage all your coding problems in one place.
          </p>
        </div>

        <p className="text-destructive">{error}</p>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Problems</h1>

        <p className="mt-2 text-muted-foreground">
          Manage all your coding problems in one place.
        </p>
      </div>

      {problems.length === 0 ? (
        <p className="text-muted-foreground">
          No problems found. Start by adding your first coding problem.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {problems.map((problem) => (
            <ProblemCard
              key={problem.id}
              title={problem.title}
              platform={problem.platform}
              difficulty={problem.difficulty}
              topic={problem.topic}
              completed={problem.completed}
            />
          ))}
        </div>
      )}
    </section>
  );
}
