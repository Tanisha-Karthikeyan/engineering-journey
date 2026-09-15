import Link from "next/link";
import { ArrowLeft, ExternalLink, GitBranch, RotateCcw } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { NotesCard } from "@/components/problems/notes-card";
import type { Problem, Submission } from "@/lib/types";

type ProblemWorkspaceProps = {
  problem: Problem;
  submission?: Submission | null;
};

function getDifficultyClasses(difficulty: Problem["difficulty"]) {
  switch (difficulty) {
    case "Easy":
      return "bg-green-100 text-green-700 border-green-300 hover:bg-green-100";

    case "Medium":
      return "bg-yellow-100 text-yellow-700 border-yellow-300 hover:bg-yellow-100";

    case "Hard":
      return "bg-red-100 text-red-700 border-red-300 hover:bg-red-100";
  }
}

export function ProblemWorkspace({
  problem,
  submission,
}: ProblemWorkspaceProps) {
  return (
    <div className="space-y-6">
      <Button
        variant="ghost"
        size="sm"
        className="text-muted-foreground"
        nativeButton={false}
        render={<Link href="/problems" />}
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Problems
      </Button>

      <div className="space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <h1 className="text-3xl font-bold tracking-tight">
            {problem.title}
          </h1>

          <Badge variant={problem.completed ? "default" : "secondary"}>
            {problem.completed ? "Completed" : "In Progress"}
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">{problem.platform}</Badge>

          <Badge
            variant="outline"
            className={getDifficultyClasses(problem.difficulty)}
          >
            {problem.difficulty}
          </Badge>

          <Badge variant="secondary">{problem.topic}</Badge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <NotesCard problemId={problem.id} initialNotes={problem.notes} />

          <Card>
            <CardHeader>
              <CardTitle>Solution</CardTitle>
            </CardHeader>

            <CardContent>
              {problem.solutionUrl ? (
                <a
                  href={problem.solutionUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  View Solution
                </a>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Source code will appear here automatically once the browser
                  extension is connected.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Problem Information</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Platform</span>
                <span className="font-medium">{problem.platform}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Difficulty</span>
                <span className="font-medium">{problem.difficulty}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Topic</span>
                <span className="font-medium">{problem.topic}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className="font-medium">
                  {problem.completed ? "Completed" : "In Progress"}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="h-4 w-4" />
                GitHub
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-2">
              {submission?.githubCommitUrl ? (
                <div className="space-y-1">
                  <a
                    href={submission.githubCommitUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                  >
                    <ExternalLink className="h-4 w-4" />
                    View Commit
                  </a>
                  {submission.detectedAt ? (
                    <p className="text-xs text-muted-foreground">
                      Captured on{" "}
                      {new Date(submission.detectedAt).toLocaleDateString()}
                    </p>
                  ) : null}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No GitHub commit linked yet.
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RotateCcw className="h-4 w-4" />
                Revision
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-muted-foreground">
                Revision scheduling arrives with the Learning Engine.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
