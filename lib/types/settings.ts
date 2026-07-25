export interface UserSettings {
  displayName: string;
  dailyGoal: number;
  theme: "dark" | "light";
  emailNotifications: boolean;
  revisionReminders: boolean;
}

export const DEFAULT_SETTINGS: UserSettings = {
  displayName: "",
  dailyGoal: 2,
  theme: "dark",
  emailNotifications: true,
  revisionReminders: true,
};
