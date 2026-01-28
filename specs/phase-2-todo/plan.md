# Implementation Plan: Evolution of Todo - Phase II

**Branch**: `phase-2-todo` | **Date**: 2026-01-25 | **Spec**: [specs/phase-2-todo/spec.md](specs/phase-2-todo/spec.md)
**Input**: Feature specification from `specs/phase-2-todo/spec.md`

## Summary

Implement a full-stack Todo application with strict phase isolation.
- **Frontend**: Next.js (React/TS) with `better-auth` for authentication.
- **Backend**: Python (FastAPI) for Todo CRUD operations.
- **Database**: Shared Neon PostgreSQL instance. `better-auth` manages User/Session tables; Python manages Todo tables.
- **Integration**: Python backend validates `better-auth` sessions by direct database inspection (Shared Database pattern).

## Technical Context

**Language/Version**: Python 3.12 (Backend), TypeScript 5.0+ (Frontend)
**Primary Dependencies**:
- **Backend**: FastAPI, SQLModel, Pydantic, Uvicorn, psycopg2-binary
- **Frontend**: Next.js 14, better-auth, tailwindcss, lucide-react, axios/fetch
**Storage**: Neon Serverless PostgreSQL
**Testing**:
- **Backend**: pytest
- **Frontend**: Jest / React Testing Library
**Project Type**: Full-stack Web Application (Monorepo-style structure in `phase-2` folder)
**Performance Goals**: Standard web app latency (<200ms API response).
**Constraints**: No internal auth implementation (must use Better Auth). strict separation of concerns.

## Constitution Check

*GATE: Passed. Phase II allows Web Frontend, Python Backend, and External Auth.*

## Project Structure

### Documentation (this feature)

```text
specs/phase-2-todo/
├── plan.md              # This file
├── spec.md              # Feature specification
└── tasks.md             # To be created
```

### Source Code

```text
phase-2/
├── backend/                 # Python FastAPI Backend
│   ├── src/
│   │   ├── api/
│   │   │   ├── routes/      # Todo endpoints
│   │   │   └── deps.py      # Auth dependency (Session validation)
│   │   ├── db/
│   │   │   ├── session.py   # DB Connection
│   │   │   └── models.py    # SQLModel definitions (Todo + User reflection)
│   │   └── main.py          # App entrypoint
│   └── tests/
│
├── frontend/                # Next.js Frontend
│   ├── src/
│   │   ├── app/             # App Router
│   │   │   ├── (auth)/      # Signin/Signup pages
│   │   │   ├── (dashboard)/ # Todo pages
│   │   │   └── api/         # Next.js API Routes (Auth handler)
│   │   ├── lib/
│   │   │   ├── auth.ts      # Better Auth client config
│   │   │   └── client.ts    # API Client for Python Backend
│   │   └── components/
│   └── public/
```

**Structure Decision**: Split `backend` and `frontend` directories at the root of `phase-2` to maintain clear separation of technologies while keeping them in the same context.

## Backend Plan

1.  **Framework**: FastAPI (chosen for performance and ease of use with SQLModel).
2.  **API Structure**:
    -   `GET /api/todos`: List user items.
    -   `POST /api/todos`: Create item.
    -   `PATCH /api/todos/{id}`: Update item.
    -   `DELETE /api/todos/{id}`: Delete item.
3.  **Auth Integration**:
    -   **Strategy**: "Shared Database".
    -   The Next.js frontend (via `better-auth`) writes sessions to the `session` table.
    -   The Python backend accepts the session cookie.
    -   A FastAPI dependency `get_current_user` queries the `session` and `user` tables to validate the cookie and retrieve the `user_id`.
4.  **Data Persistence**:
    -   **SQLModel**: Define `Todo` model.
    -   Reflect (read-only) the `User` table managed by `better-auth` to ensure Foreign Key integrity if needed, or just store `user_id` as a string.

## Frontend Plan

1.  **Framework**: Next.js 14 (App Router).
2.  **Auth Implementation**:
    -   Install `better-auth`
    -   Configure `api/auth/[...all]/route.ts` to handle auth flow.
    -   Build `signin` and `signup` pages using `better-auth` client hooks.
3.  **App Structure**:
    -   `/signin`, `/signup`: Public routes.
    -   `/todos`: Protected route (Middleware redirect if no session).
4.  **API Communication**:
    -   Frontend acts as the Orchestrator.
    -   Auth requests -> Next.js API (Internal).
    -   Data requests -> Python API (External URL, proxied or CORS).
    -   **Proxy**: Configure Next.js `next.config.js` rewrites to forward `/api/todos` to the Python backend to avoid CORS issues and share cookies easily.

## Database Plan

1.  **Schema Management**:
    -   `better-auth` manages its own migrations/tables (`user`, `session`, `account`, etc.).
    -   Python backend manages `todo` table using SQLModel (creation on startup or Alembic).
2.  **Models**:
    -   `User`: Managed by Better Auth.
    -   `Todo`: `id`, `title`, `is_complete`, `user_id`, `created_at`.
3.  **Relationships**:
    -   `Todo.user_id` refers to `User.id`.

## Integration Plan

1.  **Development Setup**:
    -   Run Postgres (Neon).
    -   Run Python Backend (`uvicorn main:app --port 8000`).
    -   Run Next.js Frontend (`npm run dev --port 3000`).
    -   **Rewrite Rule**: Next.js maps `/api/todos` -> `http://127.0.0.1:8000/api/todos`.
2.  **Auth Flow**:
    -   User logs in on Next.js (sets `better-auth-session-token` cookie).
    -   Frontend calls `/api/todos`.
    -   Next.js proxies request + cookie to Python.
    -   Python reads cookie, queries DB, authenticates user.
