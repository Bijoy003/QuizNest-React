# QuizNest: React + Next.js API Integration

Last updated: 2026-12-08
Status: implemented. Remaining work is verification and deployment setup.

This document describes how the Vite SPA in this repository talks to the
Next.js API in `D:\Practice\Projects\NextJs\QuizNest-Next-API`, how to switch
between the mock flow and the API, and what still needs checking.

---

## 1. Architecture

```text
QuizNest-React (:3200)                    QuizNest-Next-API (:3100)
React 19 + Vite                           Next.js 16 App Router
  hooks -> *Service.ts                     app/api/**/route.ts
       -> fetch /api/*    --proxy-->         -> server/services/*
                                                 -> Prisma -> SQL Server 2019
```

- Dev: Vite proxies `/api` to `http://localhost:3100`, so the httpOnly session
  cookie is same-origin and no CORS is involved.
- Production: deploy both behind one domain with an `/api` rewrite (recommended),
  or set `AUTH_COOKIE_SAMESITE=none` + HTTPS and add credentialed CORS.

Repos:

| | Path |
|---|---|
| Frontend | `D:\Practice\Projects\ReactJs\QuizNest-React` |
| Backend | `D:\Practice\Projects\NextJs\QuizNest-Next-API` |
| Backend living plan | `QuizNest-Next-API\quiznest-api-build-plan.md` |

---

## 2. Data-source switch

The app supports two data sources from the same code:

| Mode | Data | Auth | Notifications |
|---|---|---|---|
| `mock` | `localStorage` repositories | persisted Zustand session, email-only demo login | in-browser scheduler every 30s |
| `api` | SQL Server via Next API | httpOnly JWT cookie, `/auth/me` bootstrap | server cron + 60s client polling |

Selection order:

1. `?dataSource=api` or `?dataSource=mock` in the URL (development only)
2. `quiznest.dataSource` in `localStorage` (development only, set by the dev badge)
3. `VITE_DATA_SOURCE` from the Vite mode file

Production builds ignore 1 and 2, so a crafted URL cannot repoint a deployed
app. Switching at runtime reloads the page; services read the mode at call time
but mounted queries would otherwise keep stale data.

### Mode files

| File | Used by | `VITE_DATA_SOURCE` |
|---|---|---|
| `.env.development` | `npm run dev` | `api` |
| `.env.api` | `npm run dev:api` | `api` |
| `.env.production` | `npm run build` | `api` |
| `.env.mock` | `npm run dev:mock`, `npm run build:mock` | `mock` |

### Scripts

```powershell
npm run dev          # API mode (default), requires QuizNest-Next-API on :3100
npm run dev:api      # API mode (explicit alias)
npm run dev:mock     # mock mode, no backend required
npm run build        # production build, API mode
npm run build:mock   # standalone mock build for demos/offline
```

A missing `VITE_DATA_SOURCE` also falls back to `api`; mock is always opt-in.

A floating `MOCK`/`API` badge appears in development (bottom-right) and switches
the mode with one click.

---

## 3. HTTP layer

`src/lib/api/client.ts`:

- `BASE_URL = VITE_API_BASE_URL ?? "/api"`
- `credentials: "include"` so the session cookie is sent
- returns `undefined` for `204`
- throws `ApiError { message, status, code }` parsed from
  `{ "error": { "code", "message", "details?" } }`
- maps `fetch` network failures to `ApiError(..., 0, "NETWORK_ERROR")`

`src/lib/query/queryClient.ts` is a singleton used by `QueryProvider`:

- 4xx responses are not retried; network/5xx retry once
- `queryClient.clear()` runs on login and logout so the next user never sees
  cached data from the previous account

---

## 4. Auth flow (API mode)

1. `AuthBootstrap` runs once on mount.
2. It clears any persisted mock session, then calls `GET /api/auth/me`.
3. `200` hydrates the store; `401` leaves the app anonymous without an error UI.
4. `ProtectedRoute`, `LoginPage` and `RegisterPage` wait for `isInitialized`.
5. Login/register set the `quiznest_session` cookie returned by the API.
6. Logout clears the store, clears the query cache, and fires
   `POST /api/auth/logout` (fire-and-forget).

Cookie: `quiznest_session`, `HttpOnly`, `SameSite=Lax`, `Secure` in production,
7-day lifetime, HS256 JWT signed with `AUTH_SECRET`.

Demo accounts (seeded by the backend, password `Password123!`):

| Email | Roles |
|---|---|
| `instructor@quiznest.demo` | INSTRUCTOR |
| `student@quiznest.demo` | STUDENT |
| `mentor@quiznest.demo` | INSTRUCTOR + STUDENT |

---

## 5. Endpoint map

All paths are prefixed with `/api`. Full request/response rules live in the
backend services and Zod schemas.

| Area | Endpoints |
|---|---|
| Auth | `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me` |
| Courses | `GET /courses`, `GET /instructor/courses`, `GET /courses/:id`, `POST /courses`, `PATCH /courses/:id`, `DELETE /courses/:id` |
| Questions | `GET /courses/:id/questions`, `POST /courses/:id/questions`, `GET /questions/:id`, `PATCH /questions/:id`, `DELETE /questions/:id` |
| Enrollments | `GET /student/enrollments`, `GET /student/courses`, `GET /courses/:id/enrollment-status`, `POST /courses/:id/enroll`, `DELETE /courses/:id/enroll`, `GET /courses/:id/enrollments` |
| Sessions | `GET /sessions`, `GET /sessions/:id`, `GET /courses/:id/sessions`, `GET /instructor/sessions`, `GET /student/sessions`, `GET /courses/:id/unused-question-count`, `POST /sessions`, `POST /sessions/:id/cancel` |
| Submissions | `POST /sessions/:id/submissions`, `GET /sessions/:id/submissions`, `GET /sessions/:id/submissions/me`, `GET /student/submissions`, `GET /submissions/:id` |
| Notifications | `GET /notifications`, `PATCH /notifications/:id/read`, `POST /notifications/read-all`, `DELETE /notifications/:id`, `DELETE /notifications` |
| Announcements | `POST /courses/:id/announcements` (instructor owner; notifies every enrolled student) |
| Ops | `GET /health`, `GET/POST /cron/notifications` (Bearer `CRON_SECRET`) |

Service methods keep their old signatures (`instructorId`, `studentId`,
`courseIds`). API implementations ignore those arguments; the server derives
identity and scope from the cookie.

Business rules enforced server-side: course/question ownership, active-course
enrollment, one enrollment per course, future scheduling, one-hour sessions,
unused-question selection, duplicate-time rejection, derived status, cancel
only when scheduled, submission window and enrollment checks, one submission
per session, and ownership-scoped notifications.

---

## 6. Running the stack

```powershell
# 1. Backend
cd D:\Practice\Projects\NextJs\QuizNest-Next-API
npm install
npx prisma migrate deploy      # or: npm run db:migrate
npm run db:seed                # demo accounts, courses, questions, sessions
npm run dev                    # http://localhost:3100

# 2. Health check
Invoke-RestMethod http://localhost:3100/api/health

# 3. Frontend (new terminal)
cd D:\Practice\Projects\ReactJs\QuizNest-React
npm install
npm run dev                    # http://localhost:3200 (API by default)
```

Use `npm run dev:mock` instead if you want the localStorage flow without the API.

Optional, for reminder/started/completed notifications:

```powershell
cd D:\Practice\Projects\NextJs\QuizNest-Next-API
npm run cron:dev               # every 60s; Ctrl+C to stop
npm run cron:once              # single run
```

Production uses the same route from Vercel Cron or any external scheduler:
`POST /api/cron/notifications` with `Authorization: Bearer $CRON_SECRET`.

---

## 7. Verification checklist

Auth

- [ ] `instructor@quiznest.demo` / `Password123!` signs in and reload keeps session.
- [ ] Wrong password returns `401` and shows the server message.
- [ ] Register creates an account, sets the cookie, and routes to the dashboard.
- [ ] Logout clears the cookie; reload stays signed out.
- [ ] Student cannot open instructor routes; mentor can switch roles.
- [ ] Clearing `localStorage` in API mode still restores the session from the cookie.

Mock mode

- [ ] `npm run dev:mock` (or the dev badge) uses localStorage and needs no backend.
- [ ] Switching modes never shows an authenticated session from the other mode.

Courses and questions

- [ ] Instructor CRUD works; a second instructor gets `403`.
- [ ] Student sees only active courses and can read questions for enrolled courses.
- [ ] Deleting a course with sessions returns `409`.

Enrollments and sessions

- [ ] Enroll/unenroll work; duplicate enrollment returns `409`.
- [ ] Scheduling a future session picks an unused question.
- [ ] Duplicate time, no questions, all questions used, and inactive course are rejected.
- [ ] Cancel works only while `SCHEDULED`.
- [ ] Student sessions cover only enrolled courses.

Submissions

- [ ] Submit before start, after end, duplicate, and not-enrolled are rejected.
- [ ] Instructor sees submissions for own sessions only.
- [ ] Students see only their own submissions.

Notifications

- [ ] Scheduling creates `SESSION_SCHEDULED` for enrolled students.
- [ ] Submitting creates `SUBMISSION_RECEIVED` for the instructor.
- [ ] Cron creates reminder/started/completed exactly once.
- [ ] Users only see their own notifications.

Builds

- [ ] `npm run lint`, `npm run build` in the frontend.
- [ ] `npm run lint`, `npm run typecheck`, `npm run build` in the backend.

---

## 8. Operational notes

- **SQL Server uses a dynamic TCP port.** If the API suddenly cannot connect
  after a SQL service restart, re-read the port and update `DATABASE_URL`:
  ```powershell
  (Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Microsoft SQL Server\MSSQL15.MSSQLSERVER2019\MSSQLServer\SuperSocketNetLib\Tcp\IPAll').TcpDynamicPorts
  ```
- **`.env` is git-ignored** and holds real credentials. Never commit it.
- Backend route handlers must run on the Node runtime (`mssql` needs Node APIs).
- Run `prisma migrate deploy` (not `migrate dev`) in production.
- Required backend variables: `DATABASE_URL`, `AUTH_SECRET`, `CRON_SECRET`.
  Optional: `AUTH_COOKIE_SAMESITE`, `AUTH_COOKIE_SECURE`, `API_URL`,
  `CRON_INTERVAL_MS`.
- Auth has no refresh tokens or server-side revocation; a stolen cookie stays
  valid until it expires (7 days).

---

## 9. Remaining optional work

- Automated tests (Vitest for pure rules, integration tests for ownership and
  concurrency).
- Rate limiting on the auth endpoints.
- Password reset / email verification.
- Removing the mock layer after it is no longer needed for demos.
- Shared DTO package if the frontend and backend types start to drift.