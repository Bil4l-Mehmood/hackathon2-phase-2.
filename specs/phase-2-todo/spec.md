# Feature Specification: Evolution of Todo - Phase II

**Feature Branch**: `phase-2-todo`
**Created**: 2026-01-25
**Status**: Draft
**Input**: User description: "Implement all 5 Basic Level Todo features as a full-stack web application."

## User Scenarios & Testing

### User Story 1 - User Authentication (Priority: P1)

Users must be able to sign up and sign in to access their own todo list.

**Why this priority**: Core security requirement. Todos are private to the user.

**Independent Test**: Can be tested by signing up a new user, signing in, and verifying a session is created.

**Acceptance Scenarios**:

1. **Given** a new user, **When** they submit valid signup details, **Then** a new account is created and they are logged in.
2. **Given** an existing user, **When** they submit valid credentials, **Then** they are logged in.
3. **Given** an unauthenticated user, **When** they try to access the todo list, **Then** they are redirected to the signin page.
4. **Given** an authenticated user, **When** they sign out, **Then** their session is destroyed.

---

### User Story 2 - Create Todo (Priority: P1)

Authenticated users can add new tasks to their list.

**Why this priority**: Basic functionality of a todo app.

**Independent Test**: Can be tested by adding a task and verifying it appears in the list.

**Acceptance Scenarios**:

1. **Given** an authenticated user, **When** they submit a new todo description, **Then** the todo is saved to the database and appears in the list.
2. **Given** a user, **When** they try to add an empty todo, **Then** an error is displayed.

---

### User Story 3 - View Todos (Priority: P1)

Authenticated users can see a list of their own todos.

**Why this priority**: Essential to see what needs to be done.

**Independent Test**: Create todos for User A and User B. User A should only see their own.

**Acceptance Scenarios**:

1. **Given** an authenticated user with existing todos, **When** they view the main page, **Then** they see their todos.
2. **Given** User A and User B both have todos, **When** User A logs in, **Then** they see only User A's todos.

---

### User Story 4 - Update Todo (Priority: P2)

Authenticated users can edit the text of an existing todo.

**Why this priority**: Allows correcting mistakes or updating details.

**Independent Test**: Update a todo and verify the change persists.

**Acceptance Scenarios**:

1. **Given** a todo, **When** the user edits the description and saves, **Then** the new description is updated in the database.

---

### User Story 5 - Toggle Completion (Priority: P2)

Authenticated users can mark a todo as complete or incomplete.

**Why this priority**: Tracks progress.

**Independent Test**: Toggle a todo and verify state change.

**Acceptance Scenarios**:

1. **Given** an incomplete todo, **When** the user marks it as complete, **Then** the status updates to complete visually and in the database.
2. **Given** a complete todo, **When** the user marks it as incomplete, **Then** the status updates to incomplete.

---

### User Story 6 - Delete Todo (Priority: P2)

Authenticated users can remove a todo.

**Why this priority**: Removes clutter.

**Independent Test**: Delete a todo and verify it is gone.

**Acceptance Scenarios**:

1. **Given** a todo, **When** the user deletes it, **Then** it is removed from the list and database.

---

### Edge Cases

- **Unauthorized Access**: Users trying to access resources they don't own receive 403 Forbidden.
- **Unauthenticated Access**: API calls without valid session cookies receive 401 Unauthorized.
- **Invalid Input**: Creating a todo with empty title receives 400 Bad Request.
- **Empty State**: Dashboard displays a friendly "No todos yet" message when list is empty.
- **Network Failure**: Frontend displays a toast notification "Failed to save changes" on API errors.

## Requirements

### Functional Requirements

- **FR-001**: Backend MUST provide RESTful endpoints for CRUD operations.
- **FR-002**: Backend MUST persist data in Neon Serverless PostgreSQL using SQLModel.
- **FR-003**: System MUST support User Signup and Signin using Better Auth.
- **FR-004**: Backend MUST enforce data isolation (users only access their own data).
- **FR-005**: Frontend MUST be built with Next.js (React, TypeScript).
- **FR-006**: Frontend MUST be responsive (mobile and desktop).
- **FR-007**: API MUST use JSON for request and response.

### Persistent Data Models

**User**
- `id` (String, Primary Key)
- `email` (String, Unique)
- `hashed_password` (String)
- `created_at` (DateTime)

**Todo**
- `id` (Integer, Primary Key, Auto-increment)
- `title` (String, Not Null)
- `is_complete` (Boolean, Default: False)
- `user_id` (String, Foreign Key -> User.id)
- `created_at` (DateTime)
- `updated_at` (DateTime)

### API Endpoint Definitions

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| **POST** | `/api/auth/signup` | Register a new user account |
| **POST** | `/api/auth/signin` | Authenticate user and create session |
| **POST** | `/api/auth/signout` | Destroy current session |
| **GET** | `/api/todos` | Retrieve all todos for current user |
| **POST** | `/api/todos` | Create a new todo |
| **PUT/PATCH** | `/api/todos/{id}` | Update existing todo (title or status) |
| **DELETE** | `/api/todos/{id}` | Delete a todo |

### Frontend Interaction Flows

1.  **Signup/Login Flow**:
    - User lands on `/signin`.
    - Enters credentials -> calls `/api/auth/signin`.
    - If success -> Redirect to `/todos`.
    - If failure -> Show error message.
    - User clicks "Sign Up" -> Navigates to `/signup`.
    - Enters details -> calls `/api/auth/signup`.
    - If success -> Auto-login and redirect to `/todos`.

2.  **Todo Management Flow**:
    - User lands on `/todos` (Dashboard).
    - `useEffect` calls `GET /api/todos`.
    - List renders.
    - **Add**: User types in input, hits Enter -> `POST /api/todos` -> Optimistic update or refresh list.
    - **Toggle**: User clicks checkbox -> `PATCH /api/todos/{id}` -> UI updates state.
    - **Delete**: User clicks trash icon -> `DELETE /api/todos/{id}` -> Item removed from UI.

## Success Criteria

### Measurable Outcomes

- **SC-001**: User can complete the signup flow in under 1 minute.
- **SC-002**: A new todo appears in the list within 200ms of creation.
- **SC-003**: All 5 Basic Features (Create, Read, Update, Delete, Toggle) function correctly without error.

