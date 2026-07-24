"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Pencil, Save, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import type { Problem } from "@/lib/types";

type ProblemWorkspaceProps = {
  problem: Problem;
};

export function ProblemWorkspace({ problem }: ProblemWorkspaceProps) {
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [notes, setNotes] = useState(problem.notes ?? "");

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header */}
      <div className="space-y-6">
        <Link
          href="/problems"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Problems
        </Link>

        <div className="space-y-4 border-b pb-6">
          <h1 className="text-4xl font-bold tracking-tight">{problem.title}</h1>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{problem.platform}</Badge>

            <Badge>{problem.difficulty}</Badge>

            <Badge variant={problem.completed ? "default" : "outline"}>
              {problem.completed ? "Completed" : "In Progress"}
            </Badge>
          </div>
        </div>
      </div>

      {/* Workspace */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-start justify-between">
              <div>
                <CardTitle>Learning Notes</CardTitle>

                <CardDescription>
                  Capture your approach, mistakes, optimizations and important
                  learnings for future revisions.
                </CardDescription>
              </div>

              {!isEditingNotes ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditingNotes(true)}
                >
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => setIsEditingNotes(false)}>
                    <Save className="mr-2 h-4 w-4" />
                    Save
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setNotes(problem.notes ?? "");
                      setIsEditingNotes(false);
                    }}
                  >
                    <X className="mr-2 h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              )}
            </CardHeader>

            <CardContent>
              {isEditingNotes ? (
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Write your learning notes..."
                  className="min-h-[250px]"
                />
              ) : notes ? (
                <div className="rounded-lg border bg-muted/30 p-4">
                  <p className="whitespace-pre-wrap leading-7">{notes}</p>
                </div>
              ) : (
                <div className="rounded-lg border border-dashed p-8 text-center">
                  <h3 className="text-lg font-semibold">No notes yet</h3>

                  <p className="mt-2 text-sm text-muted-foreground">
                    Capture your thought process, mistakes, optimizations and
                    revision tips for this problem.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Solution</CardTitle>

              <CardDescription>
                Your implementation and explanation will appear here.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="rounded-lg border border-dashed p-8 text-center">
                <h3 className="text-lg font-semibold">No solution available</h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  Your code and explanations will appear here once solution
                  management is implemented.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Overview</CardTitle>

              <CardDescription>
                Quick information about this problem.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Platform</span>

                <span className="font-medium">{problem.platform}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Difficulty
                </span>

                <span className="font-medium">{problem.difficulty}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Topic</span>

                <span className="font-medium">{problem.topic}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>

                <span className="font-medium">
                  {problem.completed ? "Completed" : "In Progress"}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Source Code</CardTitle>

              <CardDescription>
                Link your GitHub solution for quick access.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="rounded-lg border border-dashed p-6 text-center">
                <p className="text-sm text-muted-foreground">
                  GitHub integration coming soon.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Learning Progress</CardTitle>

              <CardDescription>
                Track how well you've mastered this problem.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="rounded-lg border border-dashed p-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Your revision history and learning progress will appear here.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
