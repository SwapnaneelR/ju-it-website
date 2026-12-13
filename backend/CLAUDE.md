# Backend Agent Guide

Express 5 + Mongoose 9 API for the JU IT website. This file documents the
architectural decisions behind the backend layout so future changes stay
consistent.

## Commands

Create `backend/.env` from `backend/.env.example` before running. `env.ts`
exits at startup if required variables are missing.

Run from `backend/`:

```bash
npm run dev        # tsx watch src/server.ts on PORT (default 5000)
npm run build      # tsc -> dist/
npm run start      # node dist/server.js
npm run typecheck  # tsc --noEmit
npm test           # vitest run (unit + integration)
npm run test:watch # vitest in watch mode
npm run fix-status # tsx scripts/fix-status.ts (one-off data repair)
```

## Folder Structure

```text
backend/
├── src/
│   ├── config/
│   │   ├── env.ts              # Zod-validated environment, fail-fast at startup
│   │   └── db.ts               # connectDB / disconnectDB
│   ├── models/
│   │   ├── Admin.ts            # Admin schema/model + toPublicAdmin mapper
│   │   └── Notice.ts           # Notice schema/model + NOTICE_STATUSES
│   ├── services/               # Business + data layer (no req/res)
│   │   ├── auth.service.ts     # hashing, JWT sign/verify, register/login
│   │   ├── admin.service.ts    # admin CRUD, approval/rejection
│   │   ├── notice.service.ts   # queries, pagination, expiry, DTO mapping
│   │   └── drive.service.ts    # Google Drive REST calls
│   ├── routes/                 # HTTP layer only
│   │   ├── auth.routes.ts
│   │   ├── admin.routes.ts
│   │   └── notice.routes.ts
│   ├── validators/             # Zod request schemas + inferred types
│   ├── middleware/
│   │   ├── auth.middleware.ts      # authenticate, requireSuperAdmin
│   │   ├── validate.middleware.ts  # validateBody/validateQuery/ObjectId
│   │   └── error.middleware.ts     # AppError + global JSON error handler
│   ├── utils/
│   │   ├── pagination.ts
│   │   ├── file.ts             # files from before Drive (read and delete only)
│   │   ├── attachment.ts       # allowed types, Drive id pattern
│   │   └── regex.ts            # escapeRegex
│   ├── app.ts                  # createApp() factory, no DB/listen
│   └── server.ts               # bootstrap: env, dirs, DB, HTTP, shutdown
├── scripts/                    # fix-status, drive-setup, drive-check, drive-migrate
├── tests/
│   ├── unit/                   # validators, utils, auth service
│   └── integration/            # supertest against <db>_test from MONGODB_URI
├── vitest.config.mts           # sets test env vars, node environment
├── package.json
└── tsconfig.json
```

## Key Decisions

### Two layers: routes + services (no controllers)

`routes/*.routes.ts` are thin HTTP handlers: attach middleware, read
`req.body`/`params`/`query`, call a service, send JSON. All business rules,
validation-independent logic, and Mongoose queries live in
`services/*.service.ts`. Services never touch `req`/`res`, so they are
testable without a live Express server. A separate controller layer would
add indirection without value at this size.

### `app.ts` vs `server.ts`

`createApp()` builds and returns the Express app only. `server.ts` owns
side effects: env validation, DB connection,
`listen`, and graceful shutdown on `SIGINT`/`SIGTERM`. Integration tests can
import `createApp()` directly (as the integration tests do with `supertest`)
without binding a port.

### Centralized, fail-fast config

`src/config/env.ts` validates `process.env` with Zod and calls
`process.exit(1)` on invalid/missing values. `JWT_SECRET` and `MONGODB_URI`
are required; there are no silent fallbacks. Always import `env` instead of
reading `process.env` in application code. `dotenv/config` is imported by
`env.ts`, so any entrypoint that imports it loads `.env` automatically.

### Errors and responses

- Throw `AppError(statusCode, message)` from services/routes.
- `error.middleware.ts` exposes `errorHandler` (registered last in
  `app.ts`) and `notFoundHandler` (registered after all routes).
- Express 5 forwards rejected async handlers to the error middleware, so
  handlers may throw directly.
- Error responses are `{ success: false, error }`. Success shapes are
  preserved per-existing endpoints for frontend compatibility:
  - notices: `{ success: true, data, pagination }`
  - auth: `{ required }`, `{ token, admin }`, `{ admin, message }`
  - admins: `{ admins }`, `{ admin }`, `{ message }`

### Route prefixes are unchanged

Notices stay mounted at `/` (`/notices`, `/addnotice`, `/notices/archive`,
`/notices/:id`); auth at `/api/auth`; admins at `/api/admins`. The refactor
deliberately did **not** move notices under `/api/notices` because that is a
breaking change for the frontend. Coordinate both packages before changing
URLs or response shapes.

### Notice management

`GET /notices/manage?tab=live|drafts|expired`, `PUT /notices/:id` and
`DELETE /notices/:id` need a login. Any approved admin may change any notice;
there is deliberately no ownership or super-admin check. `PUT` changes only
the fields sent (send `driveFileId` to replace the file). An attachment is
required to create a notice. Publishing a draft resets `createdAt`, so it
counts as posted that day. A date-only `expiresAt` lasts until the end of
that day in India.

### Curriculum and video lectures

`GET /api/curriculum` and `GET /api/videos` are public; `POST`, `PUT /:id` and
`DELETE /:id` need a login. Curriculum files (PDF or Word) use the same Drive
upload flow as notices, through `services/upload.service.ts`, which treats a
file as in use if a notice or a curriculum row holds it. Videos store only a
YouTube or Drive link. `npm run curriculum:init` adds the empty year rows once
per database.

### Auth

JWT signing/verification lives in `auth.service.ts`; the middleware only
handles HTTP auth. `signToken` issues an 8h token with `{ id, role }`;
`verifyToken` validates the decoded payload shape before trusting it. Use
`getAuthPayload(req)` instead of `req.admin!` to narrow the authenticated
payload without non-null assertions.

### Models

- `Admin.passwordHash` uses `select: false`; select it explicitly with
  `.select("+passwordHash")` only during login. Use `toPublicAdmin()` (and
  the `toJSON` transform) to strip it — never serialize a raw admin doc.
- `Notice.status` and `NoticeStatus` come from `NOTICE_STATUSES` in
  `models/Notice.ts`; validators and services import that single source.
- `Notice.created_by` is an `ObjectId` with `ref: "Admin"`.
- `createdAt`/`updatedAt` are typed on the interfaces (timestamps enabled).

### Validation

Request validation uses Zod schemas in `validators/`. Use
`validateBody(schema)` and `validateQuery(schema)` middleware; query results
are available via `res.locals.query`. Notice writes are JSON, with
`isPinned` and `expiresAt` as strings that the service parses. When
`POST /addnotice` or `PUT /notices/:id` is rejected, the file it referred to
is trashed to avoid orphans.

### Uploads (Google Drive)

The browser uploads straight to Drive, so file size is not bound by the
request limit of the host:

1. `POST /attachments/upload-link` (login) returns a one-off resumable upload
   URL. Google ties it to `CORS_ORIGIN`.
2. The browser `PUT`s the file there and gets a Drive file id.
3. The notice is posted with `driveFileId`. The service checks that the file
   is in our folder, unused, of an allowed type and within
   `MAX_FILE_SIZE_MB`, then shares it as "anyone with the link: reader".

Replacing or deleting a notice moves its file to Drive's trash. Drafts and
expired notices keep a working link for anyone who has it.

The app signs in as one Google account with the `drive.file` scope. To connect
or switch accounts: set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`, run
`npm run drive:setup`, then `npm run drive:check`. The OAuth app must be
published ("In production"), or the sign-in expires after 7 days. After
switching accounts, older files stay in the old account: their links keep
working, but the app can no longer trash them.

Notices from before Drive have only `attachment_url` (a local file name),
served from `/uploads`. `npm run drive:migrate` copies them to Drive. Once
every environment has run it, the `/uploads` route, `utils/file.ts` and
`ATTACHMENT_BASE_URL` can go.

### Security fixes applied

- `POST /addnotice` and the upload link require `authenticate`.
- Notice search escapes regex metacharacters via `escapeRegex`.
- Admin `:id` routes validate ObjectId via `validateObjectId` (400, not 500).
- Duplicate-key errors map to 409 in the global handler.

### Known trade-off: first-user race

`registerAdmin` checks `countDocuments() === 0` to decide the first
super_admin. Two simultaneous registrations on an empty DB could both pass;
the duplicate unique index on email/username guards the common case, and
duplicate-key errors surface as 409. A unique partial index on
`role: "super_admin"` was intentionally avoided because it would prevent
promoting additional super admins via `PUT /api/admins/:id`.

## Deployment: Vercel serverless + MongoDB Atlas

The backend deploys to Vercel as serverless functions; MongoDB Atlas hosts
both dev and prod. `MONGODB_URI` and `JWT_SECRET` are provided per
environment via Vercel env vars (never commit them).

### Hard constraints

- **Read-only filesystem.** Only ephemeral `/tmp` is writable and it is not
  shared between invocations. Do not persist files to disk.
- **No `app.listen` in production.** `src/server.ts` is local dev only.
  Production must export the Express app (`createApp()`) through a Vercel
  serverless entrypoint. This is why `app.ts` is side-effect free.
- **Reuse the Mongo connection.** Cold starts must not open a new Atlas
  connection each time; cache a global connection promise in
  `src/config/db.ts` before relying on this in production.
- **Body/time limits.** Vercel limits request bodies (~4.5 MB) and function
  duration. Keep handlers fast and stream or reject large uploads.
- **No background work.** No in-process cron, timers, or long jobs; use
  Vercel Cron or a separate worker.

### Serverless status

Uploads no longer write to disk. Still to do before deploying: a serverless
entrypoint and a cached database connection.

## Tests

- `tests/unit/` covers validators, utils, and JWT/password helpers. No DB.
- `tests/integration/routes.test.ts` boots `createApp()` and exercises the
  HTTP layer with `supertest`, including auth, admin, and notice flows.
- Integration tests use the `MONGODB_URI` from `.env` (e.g. Atlas), but
  connect with `dbName: "<original>_test"`, so they never touch your dev
  data. They are skipped when no `MONGODB_URI` is set.
- The test suite drops and recreates the `<db>_test` database, not the
  source database. Do not point `MONGODB_URI` at production.
- Drive is mocked, and `vitest.config.mts` sets fake Google credentials.
- `vitest.config.mts` injects test env vars (`JWT_SECRET`, etc.) so
  `src/config/env.ts` validates. To run integration tests, set
  `MONGODB_URI` in `.env` (or the shell) before `npm test`.

## Adding a New Endpoint

1. Add/extend the Mongoose model in `models/`.
2. Add a Zod schema + inferred type in `validators/`.
3. Add business logic to the matching `services/*.service.ts` (throw
   `AppError` for expected failures).
4. Add a thin handler in `routes/*.routes.ts` using the appropriate
   middleware.
5. Run `npm run typecheck` and `npm run build`.
