# Frontend Agent Rules

Rules for work in `frontend/`. This file is the source of truth for structure and
conventions. `DESIGN.md` is the source of truth for visual design. If advice
conflicts with either file, these files win.

Use MUST, MUST NOT, SHOULD, and SHOULD NOT literally. Do not weaken them.

## Commands

Run from `frontend/`.

```bash
npm run dev      # Next.js dev server on :3000 (Turbopack)
npm run lint     # ESLint
npm test         # Vitest, once configured
npm run build    # Production build
```

Before finishing any code change, run `npm run lint`, `npm test`, and
`npm run build`. Fix failures before reporting completion. If a command cannot
run, state the exact failure.

## App Router And Layouts

- Root `app/layout.tsx` MUST contain only document shell concerns: fonts,
  `globals.css`, `<html>`, and `<body>`. Do not add public nav, footer, smooth
  scroll, or providers here.
- Public site chrome MUST live in `app/(public)/layout.tsx`. That layout owns
  `UIProvider`, `SmoothScroll`, `SiteNav`, `SiteFooter`, and the skip link.
- Public pages MUST live under `app/(public)/`.
- Admin pages MUST live under `app/admin/`. Admin routes MUST NOT inherit the
  public navbar, footer, or Lenis smooth-scroll wrapper.
- Keep route metadata in the nearest layout that owns the route group.
- Use Next.js App Router conventions. This Next.js version may differ from
  training data; read the relevant guide in `node_modules/next/dist/docs/`
  before using unfamiliar APIs.

## Folder Structure

```text
app/
├── layout.tsx              # fonts, globals.css, <html>/<body>
├── (public)/               # public layout, nav, footer
│   └── <route>/
└── admin/                  # admin layout and pages

components/
├── layout/                 # global chrome: SiteNav, SiteFooter, CurriculumMenu
├── features/<domain>/      # domain UI: home, notices, courses
├── admin/                  # admin-only components
└── ui/                     # reusable, domain-agnostic primitives

config/                     # shared constants and site data
content/                    # editorial content
lib/                        # api, auth, cn, logger, shared helpers
```

- `components/ui/` MUST stay domain-agnostic. Do not put page-specific logic
  there.
- `components/features/<domain>/` MUST own domain-specific UI.
- `components/layout/` MUST own global chrome only.
- `components/admin/` MUST own admin-only UI.
- Delete dead code and unused assets when touching a feature. Do not leave
  orphaned components, starter assets, or placeholder routes.

## Shared Data And Content

Use one source of truth. Do not duplicate values across components.

- Site-wide contact and social data MUST come from `config/site.ts`.
- Notice categories, filter categories, expiry options, and
  `computeExpiresAt` MUST come from `config/notices.ts`.
- Course links and curriculum data MUST come from `config/courses.ts`.
- Editorial copy for the home page SHOULD come from `content/home.ts`.
- Derive filter options from canonical constants. Example:
  `["All", ...NOTICE_CATEGORIES]`.
- Do not hardcode emails, social URLs, categories, expiry options, or nav data
  in components when a shared config exists.
- Do not add mock content that duplicates live API data.

## API, Auth, And Logging

- All backend requests MUST go through `lib/api/`. Do not call `fetch()`
  directly from pages or components.
- Use `API_BASE` and `request()` from `lib/api/client.ts`. Do not redefine the
  API base URL anywhere else.
- Add new endpoints in a domain module under `lib/api/` and export them from
  `lib/api/index.ts`.
- `request()` MUST handle JSON and text responses safely. Do not call
  `res.json()` unconditionally.
- `request()` MUST omit `Content-Type` for `FormData` bodies so the browser sets
  the multipart boundary.
- Throw `ApiError` for non-2xx responses. Preserve the backend error message
  when present.
- Auth token reads, writes, and clears MUST go through `lib/auth.ts`. Do not
  access `localStorage` token keys directly in components.
- Use `lib/logger.ts` for application logging. Do not leave ad-hoc `console.*`
  calls in shipped code.
- Never expose secrets in client code. Only `NEXT_PUBLIC_*` values may reach the
  browser.

## Styling

- Tailwind CSS 4 is configured through CSS `@theme` directives in
  `app/globals.css`. Do not add a `tailwind.config.*` file.
- Use Tailwind v4 shorthand for CSS variables:
  `px-(--gutter)`, `h-(--nav-h)`, `bg-(--surface-1)`.
- Use semantic design tokens for colors, borders, radii, and typography. Do not
  add arbitrary hex colors or one-off color values.
- Use named radius utilities such as `rounded-panel` and `rounded-tile` instead
  of `rounded-[var(--radius-panel)]`.
- Follow `DESIGN.md` for type scale, color, spacing, motion, and hierarchy.
- Headings and UI labels use `font-heading`; body text and long-form copy use
  `font-body`, unless `DESIGN.md` says otherwise.
- Respect `prefers-reduced-motion`. Do not add animation that ignores it.
- Use `next/image` for content images. Configure `images.remotePatterns` before
  rendering remote images. Raw `<img>` is acceptable only for local previews
  where `next/image` cannot be used.

## Accessibility

- Pages MUST have one `<h1>`. Do not skip heading levels.
- Every form control MUST have an associated label using `htmlFor`/`id` or a
  wrapping `<label>`.
- Interactive controls MUST have an accessible name.
- Modals MUST include `role="dialog"`, `aria-modal="true"`, and
  `aria-labelledby`.
- Modals MUST trap focus, restore focus on close, close on `Escape`, and lock
  background scroll.
- Images MUST have meaningful `alt` text. Decorative images use `alt=""`.
- Focus states MUST remain visible. Do not remove focus outlines without a
  visible replacement.
- Use semantic landmarks and elements (`header`, `nav`, `main`, `footer`,
  `button`, `a`) for their intended purpose.

## Testing

Testing is mandatory. Every feature or behavior change MUST include tests in
the same change. Do not mark work complete until the tests pass.

- Use Vitest, React Testing Library, jsdom, and `@testing-library/jest-dom`.
- If the test runner is not configured yet, add the configuration as part of the
  same change before adding tests.
- Tests MUST be co-located with the code they cover:
  `format.ts` -> `format.test.ts`,
  `NoticeCard.tsx` -> `NoticeCard.test.tsx`.
- Test behavior and public interfaces. Do not test implementation details,
  animations, or styling.
- Cover success paths and failure paths. Include invalid input, non-2xx
  responses, malformed responses, and empty states where relevant.
- Mock network calls and browser-only APIs. Tests MUST NOT depend on a running
  backend or a real network.
- Component tests MUST query by role, label, or visible text. Avoid CSS selectors
  and test IDs unless no accessible query is possible.
- Auth tests MUST cover token helpers and redirect behavior for unauthenticated
  users.
- API tests MUST cover `FormData`, error handling, and safe response parsing.
- Utility tests MUST cover valid input, invalid input, and edge cases.
- Add tests for every bug fix that reproduces the bug.
- When changing shared config, add or update tests for derived values and edge
  cases.
- Do not lower coverage by deleting tests. Update tests together with behavior.

Required verification for code changes:

```bash
npm run lint
npm test
npm run build
```

## General Coding Rules

- TypeScript is strict. Do not use `any` to silence errors.
- Prefer shared helpers in `lib/` over duplicated logic.
- Keep components focused. Move shared formatting and date logic into `lib/`.
- Use the `@/*` path alias. Do not use long relative paths.
- Do not add comments unless they explain non-obvious intent. Do not delete
  existing comments unless the code they describe is removed.
- Follow existing file and naming conventions before introducing a new pattern.
- Do not commit secrets, `.env` files, or generated output.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
