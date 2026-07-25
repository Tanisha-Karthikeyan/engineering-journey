import { mockSettingsRepository } from "@/lib/repositories";
import type { UserSettings } from "@/lib/types";

class SettingsService {
  async getSettings() {
    return mockSettingsRepository.get();
  }

  async updateSettings(updates: Partial<UserSettings>) {
    return mockSettingsRepository.update(updates);
  }
}

export const settingsService = new SettingsService();
