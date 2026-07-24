import { notFound } from "next/navigation";

import { ProblemWorkspace } from "@/components/problems/problem-workspace";
import { problemService } from "@/lib/services";

type ProblemWorkspacePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProblemWorkspacePage({
  params,
}: ProblemWorkspacePageProps) {
  const { id } = await params;

  const problem = await problemService.getProblemById(id);

  if (!problem) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <ProblemWorkspace problem={problem} />
    </section>
  );
}
