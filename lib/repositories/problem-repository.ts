import type { ProblemFilters } from "@/hooks/use-problems";
import type { CreateProblemInput, Problem } from "@/lib/types";

export interface ProblemRepository {
  getAll(filters: ProblemFilters): Promise<Problem[]>;
  getById(id: string): Promise<Problem | null>;
  create(input: CreateProblemInput): Promise<Problem>;
  update(id: string, updates: Partial<Omit<Problem, "id">>): Promise<Problem | null>;
}
