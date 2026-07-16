import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ProblemToolbarProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
};

export function ProblemToolbar({
  searchQuery,
  onSearchChange,
}: ProblemToolbarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border bg-card p-4 md:flex-row md:items-center md:justify-between">
      <div className="relative w-full md:max-w-md">
        <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />

        <Input
          value={searchQuery}
          placeholder="Search by title, platform, or topic..."
          onChange={(event) => onSearchChange(event.target.value)}
          className="pl-10"
        />
      </div>

      <Button disabled>
        <Plus className="mr-2 h-4 w-4" />
        Add Problem
      </Button>
    </div>
  );
}
