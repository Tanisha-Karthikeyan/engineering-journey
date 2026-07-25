import { DEFAULT_SETTINGS, type UserSettings } from "@/lib/types";

import type { SettingsRepository } from "./settings-repository";

const STORAGE_KEY = "engineering-journey:settings";

function readFromStorage(): UserSettings {
  if (typeof window === "undefined") {
    return DEFAULT_SETTINGS;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) return DEFAULT_SETTINGS;

    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function writeToStorage(settings: UserSettings) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

class MockSettingsRepository implements SettingsRepository {
  async get(): Promise<UserSettings> {
    return readFromStorage();
  }

  async update(updates: Partial<UserSettings>): Promise<UserSettings> {
    const current = readFromStorage();
    const next = { ...current, ...updates };

    writeToStorage(next);

    return next;
  }
}

export const mockSettingsRepository = new MockSettingsRepository();
