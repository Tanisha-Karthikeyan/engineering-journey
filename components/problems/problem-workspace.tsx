import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Problem } from "@/lib/types";

type ProblemWorkspaceProps = {
  problem: Problem;
};

export function ProblemWorkspace({ problem }: ProblemWorkspaceProps) {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header */}
      <div className="space-y-6">
        <Link
          href="/problems"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Problems
        </Link>

        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">{problem.title}</h1>

          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{problem.platform}</Badge>

            <Badge>{problem.difficulty}</Badge>

            <Badge variant={problem.completed ? "default" : "outline"}>
              {problem.completed ? "Completed" : "In Progress"}
            </Badge>
          </div>
        </div>
      </div>

      {/* Layout */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Learning Notes</CardTitle>
              <CardDescription>
                Capture your approach, mistakes and key learnings.
              </CardDescription>
            </CardHeader>

            <CardContent>
              {problem.notes ? (
                <p>{problem.notes}</p>
              ) : (
                <p className="text-muted-foreground">No notes added yet.</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Solution</CardTitle>
              <CardDescription>
                Your implementation will appear here.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <p className="text-muted-foreground">
                Solution viewer coming in the next milestone.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Overview</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Platform</p>
                <p className="font-medium">{problem.platform}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Difficulty</p>
                <p className="font-medium">{problem.difficulty}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Topic</p>
                <p className="font-medium">{problem.topic}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <p className="font-medium">
                  {problem.completed ? "Completed" : "In Progress"}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Source Code</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-muted-foreground">
                GitHub integration will appear here.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Learning Progress</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-muted-foreground">
                Revision tracking will appear here.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
