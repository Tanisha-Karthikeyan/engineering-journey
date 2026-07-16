import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type ProblemToolbarProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  difficulty: string;
  onDifficultyChange: (value: string | null) => void;
};

export function ProblemToolbar({
  searchQuery,
  onSearchChange,
  difficulty,
  onDifficultyChange,
}: ProblemToolbarProps) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={searchQuery}
              placeholder="Search by title, platform, or topic..."
              onChange={(event) => onSearchChange(event.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={difficulty} onValueChange={onDifficultyChange}>
            <SelectTrigger className="w-full md:w-44">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All">All Difficulties</SelectItem>
              <SelectItem value="Easy">Easy</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Hard">Hard</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button disabled>
          <Plus className="mr-2 h-4 w-4" />
          Add Problem
        </Button>
      </div>
    </div>
  );
}
