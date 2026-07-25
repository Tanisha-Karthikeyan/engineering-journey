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

export type CreateProblemInput = {
  title: string;
  platform: string;
  difficulty: ProblemDifficulty;
  topic: string;
  notes?: string;
  solutionUrl?: string;
};
