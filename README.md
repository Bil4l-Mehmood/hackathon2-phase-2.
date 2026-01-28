# Evolution of Todo - Phase II

## Project Structure
- `backend/`: Python FastAPI Backend
- `client/`: Next.js Frontend (Web Application)

## Prerequisites
- Node.js 18+
- Python 3.12+
- PostgreSQL (Neon)

## Setup

### Backend
1. Navigate to `backend`: `cd backend`
2. Install dependencies: `pip install -r requirements.txt` (or manually)
3. Set `.env` with `DATABASE_URL`.
4. Run: `uvicorn src.main:app --reload --port 8000`

### Frontend
1. Navigate to `client`: `cd client`
2. Install dependencies: `npm install`
3. Set `.env` with `DATABASE_URL`, `BETTER_AUTH_SECRET`.
4. Run: `npm run dev` (Runs on port 3000)

## Features
- Signup/Signin (Better Auth)
- Todo CRUD (FastAPI)
- Shared Database Authentication
