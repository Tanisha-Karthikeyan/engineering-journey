import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ProblemCardProps = {
  title: string;
  platform: string;
  difficulty: "Easy" | "Medium" | "Hard";
  topic: string;
  completed: boolean;
};

export function ProblemCard({
  title,
  platform,
  difficulty,
  topic,
  completed,
}: ProblemCardProps) {
  return (
    <Card>
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">{title}</CardTitle>

          <Badge variant={completed ? "default" : "secondary"}>
            {completed ? "Completed" : "In Progress"}
          </Badge>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>{platform}</span>

          <span>•</span>

          <span>{difficulty}</span>
        </div>
      </CardHeader>

      <CardContent>
        <Badge variant="outline">{topic}</Badge>
      </CardContent>
    </Card>
  );
}
