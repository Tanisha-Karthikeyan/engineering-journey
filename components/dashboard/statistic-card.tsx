import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

type StatisticCardProps = {
  title: string;
  value: number | string;
  description: string;
  icon: LucideIcon;
};

export function StatisticCard({
  title,
  value,
  description,
  icon: Icon,
}: StatisticCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="flex h-full flex-col justify-between p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>

          <Icon className="h-5 w-5 text-muted-foreground" />
        </div>

        <div className="mt-6">
          <p className="text-3xl font-bold tracking-tight">{value}</p>

          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
