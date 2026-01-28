# Implementation Tasks: Evolution of Todo - Phase II

**Branch**: `phase-2-todo` | **Date**: 2026-01-25 | **Spec**: [specs/phase-2-todo/spec.md](specs/phase-2-todo/spec.md) | **Plan**: [specs/phase-2-todo/plan.md](specs/phase-2-todo/plan.md)

## Backend Tasks

- [ ] **Task 1: Backend Project Initialization** <!-- id: 1 -->
  - **Description**: Initialize Python FastAPI project structure, install dependencies (FastAPI, Uvicorn, SQLModel, Psycopg2), and configure environment variables (`.env`).
  - **Preconditions**: Python installed.
  - **Outcome**: Runnable "Hello World" FastAPI app at `http://localhost:8000`.
  - **Artifacts**: `phase-2/backend/pyproject.toml`, `phase-2/backend/src/main.py`.

- [ ] **Task 2: Neon PostgreSQL Connection Setup** <!-- id: 2 -->
  - **Description**: Configure SQLModel database connection to Neon Serverless PostgreSQL.
  - **Preconditions**: Task 1, Neon connection string available.
  - **Outcome**: Application successfully connects to database on startup.
  - **Artifacts**: `phase-2/backend/src/db/session.py`.

- [ ] **Task 3: Persistent User Data Model** <!-- id: 3 -->
  - **Description**: Define `User` model in SQLModel to reflect Better Auth's schema (or just use `user_id` string reference if loose coupling preferred, but plan says reflect).
  - **Preconditions**: Task 2.
  - **Outcome**: `User` model defined (read-only reflection or shared definition).
  - **Artifacts**: `phase-2/backend/src/db/models.py`.

- [ ] **Task 4: Persistent Todo Data Model** <!-- id: 4 -->
  - **Description**: Define `Todo` model with fields: `id`, `title`, `is_complete`, `user_id`, `created_at`.
  - **Preconditions**: Task 2.
  - **Outcome**: `Todo` table created in DB (via script or auto-create).
  - **Artifacts**: `phase-2/backend/src/db/models.py`.

- [ ] **Task 5: Better Auth Integration (Backend)** <!-- id: 5 -->
  - **Description**: Implement function to validate Better Auth session cookies by querying the shared database `session` table.
  - **Preconditions**: Task 2, Better Auth tables exist (will be created by Frontend setup, but code can be written).
  - **Outcome**: `get_current_user` dependency that returns `user_id` or raises 401.
  - **Artifacts**: `phase-2/backend/src/api/deps.py`.

- [ ] **Task 6: Auth Middleware/Dependency** <!-- id: 6 -->
  - **Description**: Secure API routes using the `get_current_user` dependency.
  - **Preconditions**: Task 5.
  - **Outcome**: Protected routes reject unauthenticated requests.
  - **Artifacts**: `phase-2/backend/src/api/deps.py`.

- [ ] **Task 7: CRUD API Endpoints for Todos** <!-- id: 7 -->
  - **Description**: Implement endpoints: `GET /api/todos`, `POST /api/todos`, `PATCH /api/todos/{id}`, `DELETE /api/todos/{id}`.
  - **Preconditions**: Task 4, Task 6.
  - **Outcome**: Functional API endpoints accessible via Swagger UI.
  - **Artifacts**: `phase-2/backend/src/api/routes/todos.py`.

- [ ] **Task 8: User-Scoped Data Access Enforcement** <!-- id: 8 -->
  - **Description**: Ensure all DB queries filter by `user_id` from the auth token.
  - **Preconditions**: Task 7.
  - **Outcome**: Users can only CRUD their own todos.
  - **Artifacts**: `phase-2/backend/src/api/routes/todos.py`.

- [ ] **Task 9: Backend Error Handling** <!-- id: 9 -->
  - **Description**: Implement global exception handlers for Validation Errors, Not Found, and Auth errors.
  - **Preconditions**: Task 7.
  - **Outcome**: API returns clean JSON error responses (400, 401, 403, 404).
  - **Artifacts**: `phase-2/backend/src/main.py`.

## Frontend Tasks

- [ ] **Task 10: Next.js Project Setup** <!-- id: 10 -->
  - **Description**: Initialize Next.js app (`phase-2/frontend`), install `better-auth`, tailwindcss, axios. Configure proxy to backend.
  - **Preconditions**: Node.js installed.
  - **Outcome**: Running Next.js app at `http://localhost:3000`.
  - **Artifacts**: `phase-2/frontend/package.json`, `phase-2/frontend/next.config.js`.

- [ ] **Task 11: Authentication Pages** <!-- id: 11 -->
  - **Description**: Create `/signin` and `/signup` pages using Better Auth client.
  - **Preconditions**: Task 10.
  - **Outcome**: Functional Signin/Signup forms that create users in Neon DB.
  - **Artifacts**: `phase-2/frontend/src/app/(auth)/signin/page.tsx`, `phase-2/frontend/src/app/(auth)/signup/page.tsx`.

- [ ] **Task 12: Auth State Handling** <!-- id: 12 -->
  - **Description**: Implement auth context/hooks to track login state and protect the `/todos` route.
  - **Preconditions**: Task 11.
  - **Outcome**: Redirect to `/signin` if accessing `/todos` while logged out.
  - **Artifacts**: `phase-2/frontend/src/middleware.ts` (or layout protection).

- [ ] **Task 13: Todo List Page** <!-- id: 13 -->
  - **Description**: Fetch and display todos from `GET /api/todos`.
  - **Preconditions**: Task 7 (Backend API), Task 12.
  - **Outcome**: List of todos visible on `/todos`.
  - **Artifacts**: `phase-2/frontend/src/app/(dashboard)/todos/page.tsx`.

- [ ] **Task 14: Add Todo UI** <!-- id: 14 -->
  - **Description**: Input field to create items via `POST /api/todos`.
  - **Preconditions**: Task 13.
  - **Outcome**: New items appear in the list.
  - **Artifacts**: `phase-2/frontend/src/components/add-todo.tsx`.

- [ ] **Task 15: Edit Todo UI** <!-- id: 15 -->
  - **Description**: Inline editing or modal to update todo title via `PATCH /api/todos/{id}`.
  - **Preconditions**: Task 13.
  - **Outcome**: Renaming todos persists.
  - **Artifacts**: `phase-2/frontend/src/components/todo-item.tsx`.

- [ ] **Task 16: Delete Todo UI** <!-- id: 16 -->
  - **Description**: Button to delete item via `DELETE /api/todos/{id}`.
  - **Preconditions**: Task 13.
  - **Outcome**: Items removed from list.
  - **Artifacts**: `phase-2/frontend/src/components/todo-item.tsx`.

- [ ] **Task 17: Toggle Todo Completion** <!-- id: 17 -->
  - **Description**: Checkbox to toggle status via `PATCH /api/todos/{id}`.
  - **Preconditions**: Task 15.
  - **Outcome**: Status updates persist.
  - **Artifacts**: `phase-2/frontend/src/components/todo-item.tsx`.

- [ ] **Task 18: Responsive Layout Handling** <!-- id: 18 -->
  - **Description**: Ensure UI looks good on mobile and desktop using Tailwind.
  - **Preconditions**: Task 13.
  - **Outcome**: Responsive design.
  - **Artifacts**: `phase-2/frontend/src/web/globals.css`.

- [ ] **Task 19: Frontend Error and Empty States** <!-- id: 19 -->
  - **Description**: Handle API errors (toast) and show "No todos" message.
  - **Preconditions**: Task 13.
  - **Outcome**: Robust UI feedback.
  - **Artifacts**: `phase-2/frontend/src/app/(dashboard)/todos/page.tsx`.

## Integration Tasks

- [ ] **Task 20: Frontend ↔ Backend API Integration** <!-- id: 20 -->
  - **Description**: Verify proxy setup and cookie passing. Ensure Next.js can talk to FastAPI.
  - **Preconditions**: Task 7, Task 10.
  - **Outcome**: End-to-end data flow working.
  - **Artifacts**: `phase-2/frontend/next.config.js`.

- [ ] **Task 21: Auth Flow Integration** <!-- id: 21 -->
  - **Description**: Verify that logging in on Frontend allows access to Backend.
  - **Preconditions**: Task 5, Task 11.
  - **Outcome**: Shared session validation working.

- [ ] **Task 22: Local Development Configuration** <!-- id: 22 -->
  - **Description**: Create `README.md` or `package.json` scripts to run both servers.
  - **Preconditions**: All tasks.
  - **Outcome**: `npm run dev` (or similar) runs full stack.
  - **Artifacts**: `phase-2/README.md`.
