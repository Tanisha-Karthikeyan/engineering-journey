"use client";

import { useState } from "react";
import { Pencil, StickyNote } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { problemService } from "@/lib/services";

type NotesCardProps = {
  problemId: string;
  initialNotes?: string;
};

export function NotesCard({ problemId, initialNotes }: NotesCardProps) {
  const [notes, setNotes] = useState(initialNotes ?? "");
  const [draft, setDraft] = useState(initialNotes ?? "");
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);

    try {
      const trimmed = draft.trim();

      await problemService.updateProblem(problemId, {
        notes: trimmed || undefined,
      });

      setNotes(trimmed);
      setIsEditing(false);
    } finally {
      setSaving(false);
    }
  }

  function handleCancel() {
    setDraft(notes);
    setIsEditing(false);
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Notes</CardTitle>

        {!isEditing && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setIsEditing(true)}
            aria-label="Edit notes"
          >
            <Pencil className="h-4 w-4" />
          </Button>
        )}
      </CardHeader>

      <CardContent>
        {isEditing ? (
          <div className="space-y-3">
            <Textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Approach, complexity, gotchas..."
              className="min-h-32"
              autoFocus
            />

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCancel}
                disabled={saving}
              >
                Cancel
              </Button>

              <Button type="button" size="sm" onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : "Save"}
              </Button>
            </div>
          </div>
        ) : notes ? (
          <p className="text-sm leading-relaxed whitespace-pre-line">{notes}</p>
        ) : (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <StickyNote className="h-4 w-4" />
            No notes have been added for this problem yet.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
