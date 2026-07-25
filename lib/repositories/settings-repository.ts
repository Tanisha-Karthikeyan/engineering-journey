import type { UserSettings } from "@/lib/types";

export interface SettingsRepository {
  get(): Promise<UserSettings>;
  update(updates: Partial<UserSettings>): Promise<UserSettings>;
}
