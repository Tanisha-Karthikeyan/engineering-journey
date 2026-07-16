import type { ProblemFilters } from "@/hooks/use-problems";
import type { Problem } from "@/lib/types";

export interface ProblemRepository {
  getAll(filters: ProblemFilters): Promise<Problem[]>;
  getById(id: string): Promise<Problem | null>;
}
