# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Structure

Monorepo with two independent packages — each has its own `node_modules` and `package.json`:

- `frontend/` — Next.js 16 app (React 19, Tailwind CSS 4, TypeScript 5)
- `backend/` — Express 5 API server (TypeScript 7, tsx)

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
npm run dev      # tsx watch main.ts — hot-reload on :3001
npm run build    # tsc → dist/
npm start        # node dist/main.js
```

## Architecture

### Frontend

Next.js App Router. All routes live under `app/`. Root layout at `app/layout.tsx` wraps every page with Geist fonts and a flex column body.

Path alias `@/*` resolves to `frontend/` root (e.g. `@/app/...`, `@/components/...`).

Tailwind CSS 4 is wired through the Turbopack loader in `next.config.ts` — do **not** add a `tailwind.config.*` file; configuration goes via CSS `@theme` directives instead.

`next.config.ts` has `cacheComponents` and `partialPrefetching` enabled (Next.js 16 features).

### Backend

Single entrypoint: `backend/main.ts`. Express app, JSON body parsing enabled by default.

`tsconfig.json` sets `rootDir: "src"` (for `tsc` builds) but `tsx` runs `main.ts` directly from the root — dev works fine; production build would require moving sources into `src/` or adjusting `rootDir`.

No shared code or types between frontend and backend yet.
