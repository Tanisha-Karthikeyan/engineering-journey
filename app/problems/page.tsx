"use client";

import { useMemo, useState } from "react";

import { ProblemHeader } from "@/components/problems/problem-header";
import { ProblemList } from "@/components/problems/problem-list";
import { ProblemToolbar } from "@/components/problems/problem-toolbar";
import { useProblems } from "@/hooks/use-problems";

export default function ProblemsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filters = useMemo(
    () => ({
      search: searchQuery,
    }),
    [searchQuery],
  );

  const { problems, loading, error } = useProblems(filters);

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
      />

      <ProblemList problems={problems} />
    </section>
  );
}
