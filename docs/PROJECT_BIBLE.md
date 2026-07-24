# Engineering Journey

> A developer productivity platform that automatically captures, organizes, and improves a developer's coding journey.

Version: 1.0

Status: Active Development

Owner: Tanisha Karthikeyan

---

# Table of Contents

1. Vision
2. Problem Statement
3. Product Mission
4. Product Pillars
5. User Journey
6. Product Scope
7. Architecture
8. Folder Structure
9. Data Model
10. Engineering Principles
11. Development Workflow
12. Roadmap
13. Browser Extension Vision
14. AI Vision
15. Technical Debt
16. Current Progress
17. Future Ideas
18. Rules for Future Development

---

# 1. Vision

Engineering Journey is a developer productivity platform.

The goal is simple:

Developers should spend their time solving problems—not managing spreadsheets, notes, GitHub folders, or progress trackers.

The platform automatically captures coding activity and transforms it into meaningful insights that improve learning, consistency, and interview preparation.

---

# 2. Problem Statement

Today's workflow looks like this:

Solve Problem

↓

Remember to update spreadsheet

↓

Push code to GitHub

↓

Write notes

↓

Track revision schedule

↓

Remember weak topics

↓

Prepare for interviews

Everything is manual.

Engineering Journey automates this process.

---

# 3. Product Mission

A developer should only need to solve coding problems.

Everything else should happen automatically.

The platform should become a personal coding companion throughout a developer's learning journey.

---

# 4. Product Pillars

## Capture

Automatically detect solved coding problems.

Examples

- LeetCode
- Codeforces
- HackerRank
- GeeksforGeeks

---

## Organize

Store submissions in a searchable workspace.

Support

- Search
- Filters
- Sorting
- Notes
- Metadata

---

## Learn

Transform solved problems into long-term knowledge.

Future features

- Revision
- Weak topic detection
- AI recommendations
- Interview readiness

---

## Showcase

Demonstrate coding growth.

Examples

- GitHub
- Analytics
- Portfolio
- Resume metrics

---

# 5. User Journey

```text
Solve Problem

↓

Browser Extension detects Accepted Submission

↓

Extract Metadata

↓

Normalize Submission

↓

Save Submission

↓

Sync Dashboard

↓

GitHub

↓

Analytics

↓

AI Coach

↓

Revision
```

Every future feature must support this journey.

---

# 6. Product Scope

Primary Product

✅ Browser Extension

Companion Product

✅ Dashboard

The dashboard exists because of the extension.

Not the other way around.

---

# 7. Architecture

Frontend Flow

```text
UI

↓

Hook

↓

Service

↓

Repository

↓

Database/API
```

Future Backend

```text
Extension

↓

Repository

↓

Backend API

↓

Database
```

The UI should never know whether data comes from a mock database or a real backend.

---

# 8. Folder Structure

```text
app/

components/

hooks/

lib/
    database/
    repositories/
    services/
    types/

providers/

docs/
```

Future

```text
extension/

backend/

shared/
```

---

# 9. Data Model

Core Entity

Submission

Important Fields

- title
- platform
- difficulty
- topics
- solvedAt
- language
- sourceCode
- runtime
- memory
- githubCommit
- notes
- revisionStatus

The data model must remain platform-independent.

---

# 10. Engineering Principles

1. Extension First
2. Automation Over Manual Work
3. Repository Pattern
4. Service Layer
5. Separation of Concerns
6. Reusable Components
7. Build for Scale
8. Product Before Polish
9. Keep UI Dumb
10. No Direct Database Access

---

# 11. Development Workflow

Every story follows the same workflow.

1. Explain the story.

2. Explain why it exists.

3. Explain any new concepts.

4. List files.

5. Wait for approval.

6. One file at a time.

7. Complete ready-to-paste files.

8. Verify after every step.

9. Commit after every completed story.

10. Push after every completed epic.

---

# 12. Roadmap

## Phase 0

Architecture

✅ Complete

---

## Phase 1

Foundation

✅ Complete

---

## Phase 2

Core Data Layer

✅ Complete

---

## Phase 3

Dashboard

✅ Version 1 Complete

---

## Phase 4

Submission Workspace

Current Phase

Epics

- Submission List
- Submission Workspace
- Notes
- Developer Utilities

---

## Phase 5

Browser Extension Foundation

- Manifest V3
- Background Worker
- Messaging
- Popup
- Local Storage

---

## Phase 6

Platform Detection

- LeetCode
- Codeforces
- HackerRank
- GeeksforGeeks

---

## Phase 7

Synchronization

Mock Repository

↓

Backend API

↓

Database

---

## Phase 8

GitHub Integration

Automatic commits

Repository organization

GitHub links

---

## Phase 9

Learning Engine

Revision

Weak topics

Mastery

Consistency

---

## Phase 10

AI Coach

Recommendations

Interview readiness

Study plans

---

## Phase 11

Production

Authentication

Testing

CI/CD

Deployment

Monitoring

---

# 13. Browser Extension Vision

The extension is the core product.

Responsibilities

- Detect accepted submissions
- Read metadata
- Capture source code
- Normalize data
- Synchronize dashboard

Users should rarely need manual data entry.

---

# 14. AI Vision

Future AI features

- Weak topic detection
- Revision scheduling
- Interview readiness
- Personalized recommendations
- Study planning

The AI should assist learning, not replace it.

---

# 15. Technical Debt

Known Improvements

- DashboardService
- Skeleton loading
- Better empty states
- Folder organization (future)
- Repository dependency injection

These are intentionally deferred.

---

# 16. Current Progress

Architecture

✅

Foundation

✅

Dashboard

✅

Submission List

🟡 Mostly Complete

Submission Workspace

🚧 Starting

Browser Extension

⏳ Planned

Backend

⏳ Planned

AI

⏳ Planned

---

# 17. Future Ideas

Possible features

- Public developer profile
- Team dashboards
- Contest tracking
- Coding calendar
- Mobile companion app
- Research paper
- Open-source community edition

These ideas should not distract from the roadmap.

---

# 18. Rules for Future Development

Before implementing any feature ask:

1. Does this align with the product vision?

2. Will developers actually use it?

3. Does it still make sense after the browser extension exists?

If the answer is "No" to any question, reconsider the feature before building it.

Engineering Journey should always remain focused on solving real developer problems through automation.
