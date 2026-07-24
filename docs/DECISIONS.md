# Engineering Journey - Architecture Decision Record (ADR)

This document records important product and engineering decisions.

Recording decisions helps maintain consistency as the project grows.

---

## ADR-001

### Title

Browser Extension is the Primary Product

### Status

Accepted

### Date

July 2026

### Decision

The browser extension is the primary way coding submissions enter the system.

The web application is a companion dashboard used to organize, review, and analyze submissions.

### Reason

Developers should focus on solving problems rather than manually tracking them.

Automation is the core value proposition of Engineering Journey.

### Impact

Future features should prioritize extension-driven workflows over manual data entry.

---

## ADR-002

### Title

Layered Architecture

### Status

Accepted

### Decision

Every feature follows the architecture:

UI

↓

Hook

↓

Service

↓

Repository

↓

Database / API

### Reason

This separation improves maintainability, scalability, and testability.

### Impact

Business logic remains independent from the UI.

---

## ADR-003

### Title

Repository Pattern

### Status

Accepted

### Decision

Repositories abstract data access from the rest of the application.

### Reason

The application should be able to replace the mock database with a real backend without changing the UI or services.

### Impact

Future backend integration requires minimal frontend changes.

---

## ADR-004

### Title

Submission-Centric Product

### Status

Accepted

### Decision

Engineering Journey models coding submissions rather than manually managed problem records.

### Reason

The browser extension captures submissions automatically.

Manual CRUD is only a secondary workflow.

### Impact

Future features will focus on reviewing and learning from submissions instead of managing records.

---

## ADR-005

### Title

Automation Before Manual Work

### Status

Accepted

### Decision

Whenever a feature can be automated by the browser extension, automation is preferred over manual user actions.

### Reason

Reducing repetitive work improves the developer experience.

### Impact

Manual forms remain available mainly for testing and exceptional cases.
