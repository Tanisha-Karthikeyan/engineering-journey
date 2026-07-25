"use client";

import { useEffect, useState } from "react";

import { settingsService } from "@/lib/services";
import { DEFAULT_SETTINGS, type UserSettings } from "@/lib/types";

export function useSettings() {
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      try {
        setLoading(true);

        const data = await settingsService.getSettings();

        setSettings(data);
        applyTheme(data.theme);
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  async function updateSettings(updates: Partial<UserSettings>) {
    setSaving(true);

    try {
      const next = await settingsService.updateSettings(updates);

      setSettings(next);

      if (updates.theme) {
        applyTheme(updates.theme);
      }

      return next;
    } finally {
      setSaving(false);
    }
  }

  return {
    settings,
    loading,
    saving,
    updateSettings,
  };
}

function applyTheme(theme: UserSettings["theme"]) {
  if (typeof document === "undefined") return;

  document.documentElement.classList.toggle("dark", theme === "dark");
}
