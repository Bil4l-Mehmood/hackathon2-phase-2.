---
id: 008
title: phase-2-auth-backend
stage: implementation
date: 2026-01-25
surface: agent
model: gemini-2.0-flash-exp
feature: phase-2-todo
branch: phase-2-todo
user: LEnovo
command: /sp.tasks
labels: [implementation, backend, auth]
links:
  spec: specs/phase-2-todo/spec.md
  plan: specs/phase-2-todo/plan.md
  tasks: specs/phase-2-todo/tasks.md
  ticket: null
  adr: null
  pr: null
files:
  - phase-2/backend/src/db/models.py
  - phase-2/backend/src/api/deps.py
tests: []
---

# Prompt

Task 5, 6: Auth Integration
- Add `Session` model.
- Implement `get_current_user` dependency to validate session token against DB.

# Response

Updated `phase-2/backend/src/db/models.py` to include `Session` model.
Created `phase-2/backend/src/api/deps.py` with `get_current_user` logic that validates cookie/header against `session` table and expiry.
