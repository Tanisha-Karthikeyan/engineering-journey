"use client";

import { useId, useState, type FormEvent } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PROBLEM_DIFFICULTIES, PROBLEM_PLATFORMS } from "@/lib/constants/problem";
import type { CreateProblemInput, ProblemDifficulty } from "@/lib/types";

type AddProblemDialogProps = {
  onAddProblem: (input: CreateProblemInput) => Promise<unknown>;
};

const EMPTY_FORM: CreateProblemInput = {
  title: "",
  platform: PROBLEM_PLATFORMS[0],
  difficulty: "Easy",
  topic: "",
  solutionUrl: "",
  notes: "",
};

export function AddProblemDialog({ onAddProblem }: AddProblemDialogProps) {
  const formId = useId();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<CreateProblemInput>(EMPTY_FORM);

  const isValid = form.title.trim().length > 0 && form.topic.trim().length > 0;

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);

    if (!nextOpen) {
      setForm(EMPTY_FORM);
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!isValid || submitting) return;

    try {
      setSubmitting(true);

      await onAddProblem({
        ...form,
        title: form.title.trim(),
        topic: form.topic.trim(),
        solutionUrl: form.solutionUrl?.trim() || undefined,
        notes: form.notes?.trim() || undefined,
      });

      handleOpenChange(false);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={<Button className="lg:w-auto" />}>
        <Plus className="mr-2 h-4 w-4" />
        Add Problem
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a Problem</DialogTitle>
          <DialogDescription>
            Manually log a problem you&apos;ve solved. This will happen
            automatically once the browser extension is connected.
          </DialogDescription>
        </DialogHeader>

        <form id={formId} onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor={`${formId}-title`}>Title</Label>
            <Input
              id={`${formId}-title`}
              value={form.title}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, title: event.target.value }))
              }
              placeholder="e.g. Two Sum"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Platform</Label>
              <Select
                value={form.platform}
                onValueChange={(value) =>
                  value && setForm((prev) => ({ ...prev, platform: value }))
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PROBLEM_PLATFORMS.map((platform) => (
                    <SelectItem key={platform} value={platform}>
                      {platform}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Difficulty</Label>
              <Select
                value={form.difficulty}
                onValueChange={(value) =>
                  value &&
                  setForm((prev) => ({
                    ...prev,
                    difficulty: value as ProblemDifficulty,
                  }))
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PROBLEM_DIFFICULTIES.map((difficulty) => (
                    <SelectItem key={difficulty} value={difficulty}>
                      {difficulty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor={`${formId}-topic`}>Topic</Label>
            <Input
              id={`${formId}-topic`}
              value={form.topic}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, topic: event.target.value }))
              }
              placeholder="e.g. Arrays, Dynamic Programming"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor={`${formId}-url`}>Solution URL (optional)</Label>
            <Input
              id={`${formId}-url`}
              type="url"
              value={form.solutionUrl}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, solutionUrl: event.target.value }))
              }
              placeholder="https://github.com/you/repo/solution.ts"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor={`${formId}-notes`}>Notes (optional)</Label>
            <Textarea
              id={`${formId}-notes`}
              value={form.notes}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, notes: event.target.value }))
              }
              placeholder="Approach, complexity, gotchas..."
            />
          </div>
        </form>

        <DialogFooter>
          <DialogClose render={<Button type="button" variant="outline" />}>
            Cancel
          </DialogClose>

          <Button type="submit" form={formId} disabled={!isValid || submitting}>
            {submitting ? "Adding..." : "Add Problem"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
