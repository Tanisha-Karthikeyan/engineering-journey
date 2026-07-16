import type { Problem } from "@/lib/types";

export interface ProblemRepository {
  getAll(): Promise<Problem[]>;
  getById(id: string): Promise<Problem | null>;
  search(query: string): Promise<Problem[]>;
}
