import { MOCK_JOURNEYS, MOCK_PROBLEMS } from "@/lib/mock";
import type { Submission } from "@/lib/types";

export const mockDatabase = {
  journeys: MOCK_JOURNEYS,
  problems: MOCK_PROBLEMS,
  submissions: [] as Submission[],
};
