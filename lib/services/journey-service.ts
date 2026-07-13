import { mockJourneyRepository } from "@/lib/repositories";

class JourneyService {
  async getJourneys() {
    return mockJourneyRepository.getAll();
  }

  async getJourneyById(id: string) {
    return mockJourneyRepository.getById(id);
  }
}

export const journeyService = new JourneyService();
