import { Search } from "lucide-react";

import { AddProblemDialog } from "@/components/problems/add-problem-dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CreateProblemInput } from "@/lib/types";

type ProblemToolbarProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  difficulty: string;
  onDifficultyChange: (value: string | null) => void;
  platform: string;
  onPlatformChange: (value: string | null) => void;
  status: string;
  onStatusChange: (value: string | null) => void;
  onAddProblem: (input: CreateProblemInput) => Promise<unknown>;
};

export function ProblemToolbar({
  searchQuery,
  onSearchChange,
  difficulty,
  onDifficultyChange,
  platform,
  onPlatformChange,
  status,
  onStatusChange,
  onAddProblem,
}: ProblemToolbarProps) {
  return (
    <div className="rounded-xl border bg-card p-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={searchQuery}
              placeholder="Search problems..."
              onChange={(event) => onSearchChange(event.target.value)}
              className="pl-10"
            />
          </div>

          <AddProblemDialog onAddProblem={onAddProblem} />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              Difficulty
            </p>

            <Select value={difficulty} onValueChange={onDifficultyChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="Easy">Easy</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Hard">Hard</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              Platform
            </p>

            <Select value={platform} onValueChange={onPlatformChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="LeetCode">LeetCode</SelectItem>
                <SelectItem value="Codeforces">Codeforces</SelectItem>
                <SelectItem value="GeeksforGeeks">GeeksforGeeks</SelectItem>
                <SelectItem value="HackerRank">HackerRank</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Status</p>

            <Select value={status} onValueChange={onStatusChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}
