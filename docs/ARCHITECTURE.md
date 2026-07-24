# Engineering Journey - Architecture

## Overview

Engineering Journey follows a layered architecture that separates presentation, business logic, and data access.

This ensures the application remains scalable, testable, and maintainable as new features and data sources are introduced.

---

# High-Level Architecture

```text
                        Browser Extension
                               │
                               ▼
                     Submission Normalizer
                               │
                               ▼
                     Repository Layer
                               │
                    ┌──────────┴──────────┐
                    ▼                     ▼
             Mock Repository       API Repository
                    │                     │
                    ▼                     ▼
             Mock Database         Backend Database
```

The web application interacts only with repositories and never communicates directly with a database.

---

# Frontend Flow

Every feature follows the same architecture.

```text
UI Component
      │
      ▼
Custom Hook
      │
      ▼
Service
      │
      ▼
Repository
      │
      ▼
Database / API
```

---

# Layer Responsibilities

## UI Components

Responsibilities

- Render data
- Handle user interaction
- Stay as presentational as possible

Should NOT

- Fetch data directly
- Contain business logic
- Access repositories

---

## Custom Hooks

Responsibilities

- Coordinate UI state
- Call services
- Expose reusable functionality

Should NOT

- Access databases
- Perform heavy business logic

---

## Services

Responsibilities

- Business logic
- Validation
- Data transformation
- Workflow coordination

Should NOT

- Know how data is stored

---

## Repositories

Responsibilities

- Retrieve data
- Save data
- Hide implementation details

Repositories make it possible to replace mock data with a real backend without changing the UI.

---

## Database

Current

- Mock Database

Future

- API
- PostgreSQL / Supabase (or equivalent)

---

# Product Architecture

Engineering Journey consists of two major applications.

## Browser Extension

Responsibilities

- Detect accepted submissions
- Extract metadata
- Capture source code
- Synchronize data

The extension is the primary product.

---

## Web Dashboard

Responsibilities

- Organize submissions
- Review progress
- Display analytics
- Manage notes
- Prepare for interviews

The dashboard is the companion application.

---

# Data Ownership

The browser extension owns submission capture.

The dashboard owns visualization, organization, and learning.

---

# Engineering Principles

- Repository Pattern
- Service Layer
- Single Responsibility Principle
- Separation of Concerns
- Reusable Components
- Automation First
- Extension First
- Scalable by Design

---

# Future Evolution

Current

```text
UI
↓
Hook
↓
Service
↓
Mock Repository
↓
Mock Database
```

Future

```text
UI
↓
Hook
↓
Service
↓
Repository Interface
      │
      ├── Mock Repository
      └── API Repository
              │
              ▼
          Backend
```

The UI should remain unchanged when transitioning from mock data to the backend.
