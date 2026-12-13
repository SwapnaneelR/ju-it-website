<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Deployment: Vercel serverless + MongoDB Atlas

The frontend deploys to Vercel. The backend is a separate Vercel serverless
API backed by MongoDB Atlas (dev and prod). Env values are set per
environment in Vercel; never commit secrets.

- **API base URL.** `lib/api.ts` reads `NEXT_PUBLIC_API_URL` (defaults to
  `http://localhost:5000`). Set it to the deployed backend URL for each
  environment. Only `NEXT_PUBLIC_*` vars are exposed to the browser.
- **No persistent filesystem.** Do not write files to disk or rely on local
  storage at runtime. Uploads are handled by the backend and stored in
  object storage; the frontend only consumes public URLs.
- **Secrets stay server-side.** Keep secret env vars out of client
  components and `NEXT_PUBLIC_*`; use server components or route handlers
  when a secret is needed.
- **Remote images.** If `next/image` loads object-storage/CDN URLs, add the
  host(s) to `images.remotePatterns` in `next.config.ts`.
- **No long-running work.** No in-process cron or background jobs; use
  Vercel Cron or the backend.
- **CORS.** The backend must allow this app's deployed origin.
