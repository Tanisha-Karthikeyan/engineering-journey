# Engineering Journey - Product Roadmap

This roadmap defines the planned evolution of Engineering Journey.

Each phase builds on the previous one.

The browser extension remains the core product, while the web application serves as the developer dashboard.

---

# Phase 0 — Architecture ✅

Status: Complete

## Goal

Design a scalable architecture before writing features.

### Completed

- Application architecture
- Layered design
- Repository pattern
- Service layer
- Project structure
- Domain models

---

# Phase 1 — Web Foundation ✅

Status: Complete

## Goal

Build a modern frontend foundation.

### Completed

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- App Router
- Application shell
- Sidebar
- Navigation
- Theme

---

# Phase 2 — Core Data Layer ✅

Status: Complete

## Goal

Separate business logic from the UI.

### Completed

- Mock database
- Repository layer
- Service layer
- Custom hooks
- Shared types
- Clean architecture

---

# Phase 3 — Dashboard ✅

Status: Complete (Version 1)

## Goal

Visualize coding progress.

### Completed

- Statistics cards
- Progress overview
- Recent activity
- Quick actions

### Future Improvements

- Heatmap
- Weekly activity
- Goal tracking
- Skeleton loading
- Dashboard service

---

# Phase 4 — Submission Workspace 🚧

Status: In Progress

## Goal

Provide a central place to review coding submissions.

### Epic 4.1 — Submission List

- Search
- Filters
- Sorting
- Responsive cards

### Epic 4.2 — Submission Workspace

- Submission details
- Metadata
- Notes
- Solution preview
- GitHub link
- Revision status

### Epic 4.3 — Notes

- Rich notes
- Markdown support (future)
- Auto-save (future)

### Epic 4.4 — Manual Import

Developer utility for manually creating submissions during testing.

This is **not** the primary workflow.

---

# Phase 5 — Browser Extension Foundation

## Goal

Build the core Chrome extension.

### Planned Features

- Manifest V3
- Background Service Worker
- Content Scripts
- Messaging
- Local Storage
- Popup
- Mock detection pipeline

---

# Phase 6 — Platform Detection

## Goal

Automatically detect accepted submissions.

### Supported Platforms

- LeetCode
- Codeforces
- HackerRank
- GeeksforGeeks

Design a common parser interface that makes adding new platforms simple.

---

# Phase 7 — Synchronization

## Goal

Replace the mock repository with a real backend.

### Planned

- API integration
- Database
- Synchronization
- Offline support
- Conflict handling

---

# Phase 8 — GitHub Integration

## Goal

Automatically organize solutions inside GitHub.

### Planned

- Automatic commits
- Repository structure
- Commit metadata
- GitHub links

---

# Phase 9 — Learning Engine ✅

Status: Complete

## Goal

Turn solved problems into long-term learning.

### Completed

- Revision tracking
- Topic mastery
- Weakness detection
- Consistency metrics

---

# Phase 10 — AI Coach

## Goal

Help developers improve intelligently.

### Planned

- Problem recommendations
- Study plans
- Interview readiness
- Personalized insights

---

# Phase 11 — Production

## Goal

Prepare Engineering Journey for real users.

### Planned

- Authentication
- Testing
- CI/CD
- Deployment
- Monitoring
- Performance optimization
