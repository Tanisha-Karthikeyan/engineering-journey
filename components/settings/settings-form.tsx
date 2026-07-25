"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { Bell, Palette, Target, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSettings } from "@/hooks";

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 py-1">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      <span className="relative inline-flex h-5 w-9 shrink-0 items-center">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            onChange(event.target.checked)
          }
        />
        <span className="pointer-events-none absolute inset-0 rounded-full bg-input transition-colors peer-checked:bg-primary" />
        <span className="pointer-events-none absolute left-0.5 size-4 translate-x-0 rounded-full bg-background shadow-sm transition-transform peer-checked:translate-x-4" />
      </span>
    </label>
  );
}

export function SettingsForm() {
  const { settings, loading, saving, updateSettings } = useSettings();
  const [displayName, setDisplayName] = useState("");
  const [dailyGoal, setDailyGoal] = useState("2");

  useEffect(() => {
    if (!loading) {
      setDisplayName(settings.displayName);
      setDailyGoal(String(settings.dailyGoal));
    }
    // Only re-sync when the initial load completes, not on every settings change,
    // so we don't clobber the user's in-progress edits.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  if (loading) {
    return <p className="text-muted-foreground">Loading settings...</p>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Profile
          </CardTitle>
          <CardDescription>
            How you&apos;re identified across your coding journey.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="display-name">Display name</Label>
            <div className="flex gap-2">
              <Input
                id="display-name"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="Your name"
                className="max-w-sm"
              />
              <Button
                variant="outline"
                size="sm"
                disabled={saving || displayName === settings.displayName}
                onClick={() => updateSettings({ displayName })}
              >
                Save
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            Daily Goal
          </CardTitle>
          <CardDescription>
            How many problems you aim to solve per day.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex gap-2">
            <Input
              type="number"
              min={1}
              max={20}
              value={dailyGoal}
              onChange={(event) => setDailyGoal(event.target.value)}
              className="max-w-24"
            />
            <Button
              variant="outline"
              size="sm"
              disabled={
                saving ||
                !Number(dailyGoal) ||
                Number(dailyGoal) === settings.dailyGoal
              }
              onClick={() =>
                updateSettings({ dailyGoal: Number(dailyGoal) || 1 })
              }
            >
              Save
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            Appearance
          </CardTitle>
          <CardDescription>Engineering Journey is designed dark-first.</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex gap-2">
            <Button
              variant={settings.theme === "dark" ? "default" : "outline"}
              size="sm"
              onClick={() => updateSettings({ theme: "dark" })}
              disabled={saving}
            >
              Dark
            </Button>
            <Button
              variant={settings.theme === "light" ? "default" : "outline"}
              size="sm"
              onClick={() => updateSettings({ theme: "light" })}
              disabled={saving}
            >
              Light
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </CardTitle>
          <CardDescription>
            Reminders to help you stay consistent.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-3">
          <ToggleRow
            label="Email summaries"
            description="Weekly recap of what you solved and what's due for revision."
            checked={settings.emailNotifications}
            onChange={(checked) =>
              updateSettings({ emailNotifications: checked })
            }
          />

          <ToggleRow
            label="Revision reminders"
            description="Nudge me when a problem is due for revision."
            checked={settings.revisionReminders}
            onChange={(checked) =>
              updateSettings({ revisionReminders: checked })
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
