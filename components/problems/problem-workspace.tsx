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
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">← Back to Problems</p>

        <div>
          <h1 className="text-3xl font-bold tracking-tight">{problem.title}</h1>

          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="secondary">{problem.platform}</Badge>

            <Badge>{problem.difficulty}</Badge>

            <Badge variant={problem.completed ? "default" : "outline"}>
              {problem.completed ? "Completed" : "In Progress"}
            </Badge>
          </div>
        </div>
      </div>

      {/* Problem Information */}
      <Card>
        <CardHeader>
          <CardTitle>Problem Information</CardTitle>
          <CardDescription>
            Basic information about this problem.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-3">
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
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Notes</CardTitle>
          <CardDescription>
            Personal learning notes for this problem.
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

      {/* Solution */}
      <Card>
        <CardHeader>
          <CardTitle>Solution</CardTitle>
          <CardDescription>Your solution and implementation.</CardDescription>
        </CardHeader>

        <CardContent>
          <p className="text-muted-foreground">Solution will appear here.</p>
        </CardContent>
      </Card>

      {/* GitHub */}
      <Card>
        <CardHeader>
          <CardTitle>GitHub</CardTitle>
          <CardDescription>Repository and commit information.</CardDescription>
        </CardHeader>

        <CardContent>
          <p className="text-muted-foreground">
            GitHub integration will appear here.
          </p>
        </CardContent>
      </Card>

      {/* Revision */}
      <Card>
        <CardHeader>
          <CardTitle>Revision</CardTitle>
          <CardDescription>
            Track future revisions for this problem.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <p className="text-muted-foreground">
            Revision tracking will appear here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
