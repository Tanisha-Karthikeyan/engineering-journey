# Engineering Journey - Data Model

## Overview

The browser extension is the primary source of submission data.

The dashboard displays, organizes, and analyzes that data.

This document defines the core domain model of the application.

---

# Submission

A Submission represents a successfully solved coding problem.

Unlike a traditional CRUD "Problem", a Submission contains everything needed to review, learn from, and showcase the solution.

## Fields

| Field           | Description                                      |
| --------------- | ------------------------------------------------ |
| id              | Unique identifier                                |
| title           | Problem title                                    |
| platform        | LeetCode, Codeforces, etc.                       |
| problemUrl      | Original problem URL                             |
| difficulty      | Easy / Medium / Hard                             |
| topics          | Array of topics                                  |
| language        | Programming language                             |
| sourceCode      | User's submitted solution                        |
| solvedAt        | Date and time of accepted submission             |
| runtime         | Runtime reported by the platform (optional)      |
| memory          | Memory usage reported by the platform (optional) |
| notes           | Personal notes                                   |
| githubCommitUrl | Link to GitHub commit                            |
| revisionStatus  | Not Started / Scheduled / Completed              |
| syncStatus      | Local / Synced / Failed                          |
| createdAt       | Record creation time                             |
| updatedAt       | Last update time                                 |

---

# Platform

Represents the coding platform.

Examples

- LeetCode
- Codeforces
- HackerRank
- GeeksforGeeks

Future platforms should be supported without changing the Submission model.

---

# Revision

Tracks learning after solving a problem.

Fields

- nextReviewDate
- reviewCount
- lastReviewedAt
- confidenceLevel

Future versions may support spaced repetition algorithms.

---

# Analytics

Analytics are generated from Submission data.

Examples

- Total solved
- Difficulty distribution
- Topic mastery
- Platform distribution
- Coding streak
- Weekly activity
- Monthly activity

Analytics should never store duplicated data that can be calculated from submissions.

---

# GitHub

A Submission may be linked to a GitHub commit.

Future metadata may include

- Repository
- Branch
- Commit SHA
- Pull Request

---

# Future AI Fields

These fields are intentionally deferred until the AI Coach phase.

Potential fields

- masteryScore
- interviewReadiness
- recommendedProblems
- weakTopics
- estimatedRevisionDate

These values should be computed rather than manually stored whenever possible.

---

# Design Principles

- The browser extension owns submission creation.
- The dashboard owns visualization and learning.
- Manual creation exists only as a developer/testing utility.
- The data model should remain platform-agnostic.
- Prefer extensible fields over platform-specific fields.
