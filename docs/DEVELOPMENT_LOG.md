# Development Log

This file is updated after each completed milestone with what shipped, what changed, key decisions, and what's next. Newest entry first.

---

## Milestone: Phase 9.2 — Learning Engine Analytics & Weak Topic Detection

**Status:** Complete

### Features completed
- **Weak Topics Detection**: Dynamically identifies topics requiring attention based on completed problems with Low confidence or overdue revisions (`revisionStatus === "Scheduled"` and `nextReviewDate <= now`).
- **Topic Mastery**: Computes project-defined mastery scores (0–100%) weighting problem completion and user review confidence ratings without duplicate counting (strict composite `${normalizedTitle}::${normalizedPlatform}` matching).
- **Revision Queue**: Surfaces overdue and upcoming scheduled reviews in priority order, with status badges and links to problem workspaces.
- **Activity & Streak Engine**: Computes local calendar streaks and 14-day activity histories utilizing verified `detectedAt` submission timestamps and `lastReviewedAt` revision timestamps.
- **Progress Page Integration**: Enriched `/progress` with top statistic cards (Completion, Mastery Score, Active Streak, Due Revisions), `WeakTopicsCard`, `RevisionQueueCard`, and `TopicMasteryCard`.
- **Concurrency & Lifecycle Safe Hook**: `useAnalytics()` incorporates `isMountedRef` and `requestIdRef` protections against unmounted component updates and out-of-order responses.

### Files changed
- `lib/types/analytics.ts` — new (`LearningAnalytics`, `TopicMastery`, `WeakTopicSummary`, `RevisionQueueItem`, `DailyActivity`)
- `lib/types/index.ts` — re-export analytics types
- `lib/services/analytics-service.ts` — new (`analyticsService` on-demand computation engine)
- `lib/services/index.ts` — re-export `analyticsService`
- `hooks/use-analytics.ts` — new (`useAnalytics` hook)
- `hooks/index.ts` — re-export `useAnalytics`
- `components/progress/weak-topics-card.tsx` — new
- `components/progress/revision-queue-card.tsx` — new
- `components/progress/topic-mastery-card.tsx` — new
- `components/progress/progress-page.tsx` — integrated analytics cards

### Architectural decisions
- **On-Demand Computation**: No analytics state or duplicated tables are persisted. Everything is calculated in-memory on demand from underlying problems and submissions.
- **Strict Canonical Joins**: Problems connect to submissions strictly by normalized title and platform, taking the latest valid timestamp (`detectedAt`).
- **Project-Defined Metric**: Topic and overall mastery scores are explicitly documented and rendered as project-defined heuristics rather than cognitive retention claims.

---

## Milestone: Editable Notes, Progress Analytics, Settings (Phase 4 close-out + Phase 3 follow-ups)

**Status:** Complete

### Features completed
- **Editable Notes** (closes Epic 4.3): the Notes card on the Problem Workspace is now a live editor (`NotesCard`) — edit, save, cancel — backed by a new `update()` method on the problem repository/service.
- **Progress page**: replaced the placeholder with real analytics computed from problem data — overall completion, solved vs. in-progress counts, and breakdowns by difficulty, platform, and top topics, rendered as hand-built bar charts (no charting library is installed and this sandbox has no network access to add one).
- **Settings page**: replaced the placeholder with a working settings domain — display name, daily goal, theme (dark/light, applied live to `<html>`), and notification toggles. New `Settings` type + repository/service/hook, same layered pattern as Problems and Journeys. Persisted to `localStorage` as a stand-in for the real backend Phase 7 will bring.

### Files changed
- `lib/repositories/problem-repository.ts`, `mock-problem-repository.ts`, `lib/services/problem-service.ts` — added `update`/`updateProblem`
- `components/problems/notes-card.tsx` — new
- `components/problems/problem-workspace.tsx` — uses `NotesCard`
- `lib/types/settings.ts` — new (`UserSettings`, `DEFAULT_SETTINGS`)
- `lib/repositories/settings-repository.ts`, `mock-settings-repository.ts` — new
- `lib/services/settings-service.ts` — new
- `hooks/use-settings.ts` — new
- `components/settings/settings-form.tsx` — new
- `app/settings/page.tsx` — wired up
- `components/progress/breakdown-bars.tsx`, `progress-page.tsx` — new
- `app/progress/page.tsx` — wired up
- `lib/types/index.ts`, `lib/repositories/index.ts`, `lib/services/index.ts`, `hooks/index.ts` — barrel exports updated

### Architectural decisions
- Settings gets its own full repository/service/hook stack rather than living in `AppContext`, since it's user domain data (persisted), not transient UI state like `sidebarOpen`.
- `mock-settings-repository` persists to `localStorage` instead of the in-memory `mockDatabase` object, since settings need to survive a page reload with no backend yet — this mirrors exactly the seam Phase 7 (Synchronization) will replace with real API calls.
- No charting library was added — this environment has no network access to install packages, so analytics are rendered as hand-built CSS bar charts. Swappable for Recharts/Visx later without touching the data layer.

### Remaining work — and why it's out of scope for this sandbox
Everything below needs real infrastructure (OAuth apps, a deployed backend, a published browser extension, an AI provider, hosting) that this chat environment cannot provide. The mock-repository seam is designed so each becomes a drop-in swap later:
- **Phase 5-6 — Browser Extension + Platform Detection**: a separate Manifest V3 extension project; not buildable inside this Next.js app.
- **Phase 7 — Synchronization**: needs a real database and API.
- **Phase 8 — GitHub Integration**: needs a GitHub OAuth app and server-side commit access.
- **Phase 9 — Learning Engine**: revision scheduling needs a `solvedAt` timestamp on `Problem`, which isn't in the schema yet — a good next mock-data milestone.
- **Phase 10 — AI Coach**: needs a real LLM API call from a server route.
- **Phase 11 — Production**: auth, CI/CD, deployment, monitoring.

### Recommended next milestone
Add `solvedAt` to the `Problem` schema and build a mock **Revision Tracker** (spaced-repetition due dates computed client-side) — the last major piece of the frontend/mock-data layer that's fully achievable here before the remaining roadmap items require real infrastructure.

---

## Milestone: Manual Add Problem (Phase 4, Epic 4.4)

**Status:** Complete

### Features completed
- Users can manually log a problem via an "Add Problem" dialog on `/problems` (title, platform, difficulty, topic, optional solution URL, optional notes).
- New problems appear at the top of the list immediately, no page reload.
- Added reusable `Dialog`, `Label`, and `Textarea` primitives to the design system, matching the existing `@base-ui/react` + Tailwind conventions used by `select.tsx` / `input.tsx`.

### Files changed
- `lib/types/problem.ts` — added `CreateProblemInput`
- `lib/repositories/problem-repository.ts` — added `create()` to the interface
- `lib/repositories/mock-problem-repository.ts` — implemented `create()`
- `lib/services/problem-service.ts` — added `createProblem()`
- `hooks/use-problems.ts` — added `addProblem()` action, returned from the hook
- `components/ui/dialog.tsx` — new
- `components/ui/label.tsx` — new
- `components/ui/textarea.tsx` — new
- `components/problems/add-problem-dialog.tsx` — new
- `components/problems/problem-toolbar.tsx` — swapped the disabled "Add Problem" button for `AddProblemDialog`
- `app/problems/page.tsx` — wired `addProblem` from the hook into the toolbar

### Architectural decisions
- Manual entry writes through the same repository/service/hook stack as reads — no shortcuts. This keeps the manual-import path swappable with the browser-extension sync path later without touching the UI layer.
- The mock repository mutates `mockDatabase.problems` in place (`unshift`) rather than reassigning it, since the containing object is `as const` (its keys are readonly references, but the array values themselves stay mutable).
- Form state lives in the dialog component itself, not the hook — the hook only exposes the `addProblem` action, keeping it a thin data layer rather than a form manager.

### Remaining work
- `components/problems/problem-metadata.tsx` is still an unused empty stub — the "Problem Information" card currently lives inline in `problem-workspace.tsx`.
- Notes are still read-only in the Problem Workspace (no in-place editing yet).
- GitHub Integration and Revision Engine sections in the workspace are still placeholders, as scoped in `SUBMISSION_WORKSPACE.md` v1.
- Dashboard, Progress, and Settings pages have not been iterated on beyond their initial scaffolds.

### Recommended next milestone
Editable notes on the Problem Workspace (turn the read-only Notes card into an inline editor backed by a new `updateProblem` repository/service/hook method) — it's the natural next step after manual creation and reuses the same layered pattern just established.

---

## Milestone: Submission Workspace (Phase 4, Epic 4.2)

**Status:** Complete

### Features completed
- `/problems/[id]` renders a full problem detail view: back navigation, title/status header, platform/difficulty/topic badges, a Notes card, a Solution card, and placeholder GitHub/Revision cards.
- Enabled dark mode by default (`<html class="dark">`) to match the product's premium-SaaS design direction.

### Files changed
- `components/problems/problem-workspace.tsx` — implemented (was an empty stub)
- `app/layout.tsx` — default to dark theme

### Bugs fixed post-ship
- Swapped the `Github` lucide icon (not exported in the installed `lucide-react` version) for `GitBranch`.
- Set `nativeButton={false}` on the back-button `Button` since it renders as a `Link` (`<a>`), not a native `<button>`.

### Remaining work
See Manual Add Problem milestone above — it was the recommended next step and has since been completed.
