"use client";

import { useMemo, useState } from "react";

import { ProblemHeader } from "@/components/problems/problem-header";
import { ProblemList } from "@/components/problems/problem-list";
import { ProblemToolbar } from "@/components/problems/problem-toolbar";
import { useProblems } from "@/hooks/use-problems";

export default function ProblemsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [platform, setPlatform] = useState("All");
  const [status, setStatus] = useState("All");

  const filters = useMemo(
    () => ({
      search: searchQuery,
      difficulty,
      platform,
      status,
    }),
    [searchQuery, difficulty, platform, status],
  );

  const { problems, loading, error, addProblem } = useProblems(filters);

  if (loading) {
    return (
      <section className="space-y-6">
        <ProblemHeader problems={[]} />
        <p className="text-muted-foreground">Loading problems...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="space-y-6">
        <ProblemHeader problems={[]} />
        <p className="text-destructive">{error}</p>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <ProblemHeader problems={problems} />

      <ProblemToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        difficulty={difficulty}
        onDifficultyChange={(value) => setDifficulty(value ?? "All")}
        platform={platform}
        onPlatformChange={(value) => setPlatform(value ?? "All")}
        status={status}
        onStatusChange={(value) => setStatus(value ?? "All")}
        onAddProblem={addProblem}
      />

      <ProblemList problems={problems} />
    </section>
  );
}
