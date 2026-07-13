import { mockDatabase } from "@/lib/database/mock-database";
import type { Journey } from "@/lib/types";
import type { JourneyRepository } from "./journey-repository";

class MockJourneyRepository implements JourneyRepository {
  async getAll(): Promise<Journey[]> {
    return mockDatabase.journeys;
  }

  async getById(id: string): Promise<Journey | null> {
    return mockDatabase.journeys.find((journey) => journey.id === id) ?? null;
  }
}

export const mockJourneyRepository = new MockJourneyRepository();
