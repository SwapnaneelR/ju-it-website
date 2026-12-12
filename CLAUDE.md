# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Structure

Monorepo with two independent packages — each has its own `node_modules` and `package.json`:

- `frontend/` — Next.js 16 app (React 19, Tailwind CSS 4, TypeScript 5)
- `backend/` — Express 5 API server (TypeScript 7, tsx)

## Deployment (Vercel serverless + MongoDB Atlas)

Both `frontend/` and `backend/` deploy to Vercel as serverless. MongoDB
Atlas hosts both dev and prod databases; the owner supplies `MONGODB_URI`
per environment. Treat these as hard constraints for all future changes.

- **No persistent local filesystem.** Serverless functions are read-only
  except ephemeral `/tmp`. Never write or serve files from disk. Store
  uploads in object storage (Vercel Blob, S3, Cloudinary, etc.) and save the
  public URL in MongoDB.
- **No long-lived server process in production.** `backend/src/server.ts`
  (`app.listen`) is local-development only. Production must call
  `createApp()` through a Vercel serverless handler.
- **Reuse the DB connection** across invocations (cached global promise) so
  cold starts do not exhaust Atlas connections.
- **Function limits.** Vercel caps request/response body size (~4.5 MB by
  default) and execution time. Reject or stream oversized uploads; avoid
  heavy synchronous work.
- **No in-process background jobs or cron.** Use Vercel Cron or a separate
  worker.
- **Secrets via Vercel env vars**, scoped per environment. Never commit
  `.env`; only `NEXT_PUBLIC_*` values reach the browser.
- **CORS** must allow the deployed frontend origin.

## Commands

All commands run from their respective subdirectory.

### Frontend (`cd frontend`)

```bash
npm run dev      # Next.js dev server on :3000 (Turbopack)
npm run build    # Production build
npm run lint     # ESLint (next/core-web-vitals + next/typescript)
```

### Backend (`cd backend`)

```bash
npm run dev        # tsx watch src/server.ts — hot-reload (PORT, default 5000)
npm run build      # tsc → dist/
npm start          # node dist/server.js
npm run typecheck  # tsc --noEmit
```

See `backend/CLAUDE.md` for the full backend architecture guide.

## Architecture

### Frontend

Next.js App Router. All routes live under `app/`. Root layout at `app/layout.tsx` wraps every page with Geist fonts and a flex column body.

Path alias `@/*` resolves to `frontend/` root (e.g. `@/app/...`, `@/components/...`).

Tailwind CSS 4 is wired through the Turbopack loader in `next.config.ts` — do **not** add a `tailwind.config.*` file; configuration goes via CSS `@theme` directives instead.

`next.config.ts` has `cacheComponents` and `partialPrefetching` enabled (Next.js 16 features).

### Backend

Source lives under `backend/src/`: `app.ts` exports `createApp()` (no DB/listen) and `server.ts` bootstraps env, DB, and HTTP. Layered as `routes/` (HTTP) + `services/` (business/data) + `models/`, `validators/`, `middleware/`, `utils/`. `tsconfig.json` sets `rootDir: "src"` and only compiles `src/`.

See `backend/CLAUDE.md` for folder structure, conventions, and decisions.

No shared code or types between frontend and backend yet.
