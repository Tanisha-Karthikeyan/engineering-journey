export type ProblemDifficulty = "Easy" | "Medium" | "Hard";

export interface Problem {
  id: string;
  title: string;
  platform: string;
  difficulty: ProblemDifficulty;
  topic: string;
  completed: boolean;
  notes?: string;
  solutionUrl?: string;
}
