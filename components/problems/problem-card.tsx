import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Problem } from "@/lib/types";

type ProblemCardProps = {
  problem: Problem;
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

export function ProblemCard({ problem }: ProblemCardProps) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-lg leading-6">{problem.title}</CardTitle>

          <Badge variant={problem.completed ? "default" : "secondary"}>
            {problem.completed ? "Completed" : "In Progress"}
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{problem.platform}</Badge>

          <Badge
            variant="outline"
            className={getDifficultyClasses(problem.difficulty)}
          >
            {problem.difficulty}
          </Badge>

          <Badge variant="secondary">{problem.topic}</Badge>
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-muted-foreground">
          {problem.completed
            ? "This problem has been completed."
            : "This problem is still in progress."}
        </p>
      </CardContent>
    </Card>
  );
}
