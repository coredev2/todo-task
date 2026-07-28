# Task Manager — MERN Stack

A full-stack task management app with JWT authentication, per-user task scoping, search/filter/pagination

Built with MongoDB, Express, React, Node.js — all in TypeScript.

## Tech Stack

**Backend:** Node.js, Express, TypeScript, MongoDB (Mongoose), JWT, bcrypt, Zod (validation), Jest + Supertest (testing)

**Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, React Query (TanStack), Axios

**Infra:** Docker, Docker Compose

## Prerequisites

- Node.js 20+
- npm
- MongoDB (local instance or MongoDB Atlas) — not needed if running via Docker
- Docker + Docker Compose (optional, for containerized setup)

## Setup

### Option A: Run with Docker (recommended, fastest)

```bash
git clone <repo-url>
cd task-manager
cp .env.example .env
# edit .env and set a real JWT_SECRET

docker compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- MongoDB runs in its own container, no local install needed

### Option B: Run locally without Docker

**Backend**
```bash
cd backend
cp .env.example .env
# edit .env with your MongoDB URI and a JWT secret
npm install
npm run dev
```
Runs on http://localhost:5000

**Frontend** (in a separate terminal)
```bash
cd frontend
cp .env.example .env
# defaults to http://localhost:5000/api, adjust if needed
npm install
npm run dev
```
Runs on http://localhost:5173

### Running tests (backend)

```bash
cd backend
npm test
```

Covers auth (register/login/duplicate email), task CRUD, search/filter/pagination, and cross-user access prevention (a user cannot read, edit, or delete another user's tasks).

## Environment Variables

**backend/.env**
| Variable | Description |
|---|---|
| `PORT` | Port the API server runs on |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWTs |
| `JWT_EXPIRES_IN` | Token expiry, e.g. `7d` |

**frontend/.env**
| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL of the backend API |

**root/.env** (Docker only)
| Variable | Description |
|---|---|
| `JWT_SECRET` | Passed into the backend container |

No real secrets are committed anywhere in this repo — see `.env.example` files in each directory.

## Project Structure

```
task-manager/
├── backend/
│   ├── src/
│   │   ├── config/        # DB connection
│   │   ├── models/        # Mongoose schemas (User, Task)
│   │   ├── controllers/   # Route handler logic
│   │   ├── routes/        # Express route definitions
│   │   ├── middleware/    # Auth guard, validation, error handler
│   │   ├── validators/    # Zod schemas for request validation
│   │   ├── utils/         # ApiError, asyncHandler
│   │   ├── types/         # Shared TS interfaces
│   │   └── tests/         # Jest + Supertest integration/unit tests
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── api/           # Axios client + endpoint wrappers
│   │   ├── components/    # common/, tasks/, layout/
│   │   ├── pages/         # Login, Register, Dashboard
│   │   ├── context/       # AuthContext
│   │   ├── hooks/         # useTasks (React Query)
│   │   ├── types/         # Shared TS interfaces
│   │   └── App.tsx
│   └── Dockerfile
└── docker-compose.yml
```

**Backend layering:** routes define endpoints and attach middleware → middleware validates/authenticates → controllers hold business logic → models define schema and DB rules. Every task query is scoped with `{ user: req.userId }`, which is how per-user task isolation is enforced at the data layer, not just the UI.

**Frontend layering:** `api/` isolates all HTTP calls, `hooks/useTasks.ts` wraps React Query for consistent loading/error/empty states, `context/AuthContext.tsx` holds auth state and token, `components/tasks/` holds the presentational pieces.

## Main API Endpoints

All `/api/tasks/*` routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create a new user account |
| POST | `/api/auth/login` | Log in, returns JWT + user |
| GET | `/api/tasks` | List tasks (supports `search`, `status`, `priority`, `page`, `limit`) |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update a task (must be owned by requester) |
| DELETE | `/api/tasks/:id` | Delete a task (must be owned by requester) |

## Implemented Features

**Core**
- User registration and login with hashed passwords (bcrypt)
- JWT-based auth, protected API routes
- Per-user task scoping, enforced at the query level
- Create, update, delete tasks
- Title, description, status, priority, due date fields
- Status: To Do / In Progress / Done · Priority: Low / Medium / High
- Search by title, filter by status and priority
- Backend request validation with Zod, clear field-level error messages
- Loading, error, empty-state, and validation feedback throughout the UI
- Responsive layout (tested down to mobile widths)

**Bonus**
- TypeScript across backend and frontend
- Jest + Supertest backend test suite, including cross-user access tests
- Pagination (List view)
- Docker + Docker Compose for full stack (frontend, backend, MongoDB)

## Known Issues / Incomplete Items

- Frontend has no automated test suite (backend is covered; time was prioritized toward core requirements and Docker).
- No refresh-token flow — JWT simply expires and the user is redirected to login (acceptable for this assignment's scope, but worth noting for production).
- No task attachments (listed as optional bonus, not implemented).

## Libraries Disclosure

Third-party libraries used are listed in `package.json` for both `backend/` and `frontend/`.