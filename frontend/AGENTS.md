# Frontend Architecture, Folder Structure & Coding Standards Review

This document outlines concrete improvements for `frontend/` based on a review of the current Next.js (App Router) + TypeScript + Tailwind CSS v4 codebase.

---

## 1. Shared Config, Constants & Content (Single Source of Truth)

### 1.1 Social Links, Contact Email & Navigation Data
Currently, site-wide metadata is duplicated and out of sync across components:
- `components/sections/SiteNav.tsx` hardcodes `email = "hodit@jadavpuruniversity.in"` and `socials` (2 items: Facebook, LinkedIn with live URLs).
- `components/sections/SiteFooter.tsx` hardcodes `email = "department@example.edu"`, placeholder `contacts`, and `socials` (4 items: Instagram, Facebook, X, LinkedIn, all with `href: "#"`).
- `SiteNav.tsx` also hardcodes `academicsLinks` and `navItems` inline.

**Recommendation:** Move shared site configuration into a local JSON/TS data layer (e.g., `data/site.json` or `config/site.ts`) and import it in both `SiteNav` and `SiteFooter`:

```json
// data/site.json
{
  "email": "hodit@jadavpuruniversity.in",
  "socials": [
    { "label": "Facebook", "href": "https://www.facebook.com/infotechju/", "icon": "facebook" },
    { "label": "LinkedIn", "href": "https://www.linkedin.com/in/ju-it/", "icon": "linkedin" }
  ]
}
```

> With `resolveJsonModule: true` already enabled in `tsconfig.json`, JSON files can be imported directly with full TypeScript inference, or wrapped with a typed helper in `config/site.ts` (e.g. typing `icon` as `SocialIconName`).

### 1.2 Notice Categories & Form Options
Notice categories are defined independently in three places:
- `components/pages/notices/NoticeFilters.tsx` (`CATEGORIES` including `"All"`)
- `components/admin/AdminNoticeForm.tsx` (`CATEGORIES` without `"All"`, plus `EXPIRY_OPTIONS` and `computeExpiresAt`)
- `components/pages/addnotice/AddNoticeForm.tsx` (duplicate of `AdminNoticeForm`)

**Recommendation:** Extract `NOTICE_CATEGORIES` and `NOTICE_EXPIRY_OPTIONS` into `config/notices.ts` (or `lib/constants/notices.ts`), and derive filter categories as `["All", ...NOTICE_CATEGORIES]`.

### 1.3 Content Separation
- `content/home.ts` stores `achievementStats`, `achievementHighlights`, `recruiters`, and a now-unused `announcements` array (since `Announcements.tsx` fetches live data via `fetchNotices`).
- Meanwhile, `components/pages/home/AboutDepartment.tsx` and `components/pages/home/Hero.tsx` hardcode all copy (`lead`, `paragraphs`, `specs`, `displayLines`) inside component files.

**Recommendation:** Remove dead `announcements` mock data from `content/home.ts`, and move `Hero` and `AboutDepartment` copy into `content/home.ts` (or `data/home.json`) so all editorial content lives in one place.

---

## 2. Folder Structure & Routing Architecture

### 2.1 Route Groups for Public vs. Admin Layouts
Root `app/layout.tsx` unconditionally renders `<SmoothScroll />`, `<SiteNav />`, and `<SiteFooter />`. As a result, `/admin/*` routes (`app/admin/login`, `app/admin/dashboard`, `app/admin/notices`, etc.) inherit the public navbar, footer, and Lenis smooth-scroll wrapper even though admin uses `AdminSidebar` and `min-h-screen`.

**Recommendation:** Use Next.js App Router route groups to isolate layouts cleanly:
```text
app/
├── layout.tsx              # Fonts, globals.css, <html>/<body> only
├── (public)/
│   ├── layout.tsx          # UIProvider, SmoothScroll, SiteNav, SiteFooter
│   ├── page.tsx
│   └── notices/page.tsx
└── (admin)/
    └── admin/
        ├── layout.tsx      # Admin metadata & shell (no public nav/footer)
        ├── login/page.tsx
        ├── dashboard/page.tsx
        └── ...
```

### 2.2 Reorganize `components/` by Responsibility
Currently `components/` mixes `sections/` (`SiteNav`, `SiteFooter`), `pages/` (`home/`, `notices/`, `addnotice/`), `admin/`, and `ui/`.

**Recommendation:**
- Rename `components/sections/` → `components/layout/` (global chrome: `SiteNav`, `SiteFooter`).
- Rename `components/pages/` → `components/features/` (domain-grouped UI: `home/`, `notices/`).
- Keep `components/ui/` strictly for reusable, domain-agnostic design primitives (`Badge`, `Button`, `Reveal`, `SectionHeader`, `SocialIcon`, `Logo`).

### 2.3 Clean Up Dead Code, Unused Assets & Broken Nav Links
- **Orphaned form:** `app/addnotice/page.tsx` only calls `redirect("/notices")`, making `components/pages/addnotice/AddNoticeForm.tsx` dead code. Remove `AddNoticeForm.tsx` (and the redirect route once no external links rely on it).
- **Starter assets:** `public/` still contains unused Next.js template SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) and `smcc.jpeg` alongside `smcc-2.jpg`. Audit and remove unused files.
- **Unimplemented nav routes:** `SiteNav.tsx` links to `/faculty`, `/courses`, `/research`, and `/placements`, none of which exist under `app/` yet. Either scaffold placeholder pages or hide/feature-flag unfinished links until routes exist.

---

## 3. API Layer & Auth Architecture (`lib/api.ts`)

### 3.1 Unify Base URL & HTTP Client
In `lib/api.ts`:
- Line 2 defines `API_BASE` (with `.replace(/\/$/, "")`) for `fetchNotices`.
- Line 62 defines a second `BASE` (without stripping trailing slash) for `api.auth` and `api.admins`.
- `AdminNoticeForm.tsx` (line 7) redefines `API_BASE` again and calls `fetch()` directly for `POST /addnotice`.

**Recommendation:** Split `lib/api.ts` into a modular `lib/api/` directory:
```text
lib/
├── api/
│   ├── client.ts     # Single API_BASE, request(), FormData handling, typed ApiError
│   ├── notices.ts    # fetchNotices, createNotice (FormData), etc.
│   └── admins.ts     # auth & admin CRUD endpoints
├── auth.ts           # Token get/set/clear helpers
├── cn.ts
└── format.ts         # Shared date/string formatters
```

### 3.2 Safer `request()` Error Handling & `FormData` Support
- `request<T>` in `lib/api.ts` currently calls `await res.json()` unconditionally. If the backend returns an empty `204` or an HTML `502`/`504` error page, `res.json()` throws a `SyntaxError` instead of a clean HTTP error. Parse JSON safely (checking `content-type` or wrapping `res.json()` in `try/catch`).
- `request<T>` forces `"Content-Type": "application/json"`, which prevents reusing it for `FormData` uploads (`POST /addnotice`). Omit `Content-Type` automatically when `options.body instanceof FormData` so the browser sets the multipart boundary.

### 3.3 Centralize Auth Token Handling
`"admin_token"` in `localStorage` is currently accessed directly in `lib/api.ts`, `AuthGuard.tsx`, `AdminSidebar.tsx`, `AdminNoticeForm.tsx`, and `app/admin/login/page.tsx`.
- **Short term:** Centralize token read/write/clear in `lib/auth.ts` (using a single `TOKEN_KEY` constant).
- **Long term:** Prefer `HttpOnly`, `Secure`, `SameSite` cookies set by the backend (or Next.js Route Handlers) so admin JWTs are not exposed to JavaScript / XSS.

---

## 4. Coding Standards, Styling & Accessibility

### 4.1 Deduplicate Utilities
- `dateFormatter` (`Intl.DateTimeFormat("en-GB", ...)`) is duplicated identically in `components/pages/home/Announcements.tsx` and `components/pages/notices/NoticeCard.tsx`. Move it to `lib/format.ts` (`formatNoticeDate`).
- `stagger` delay arrays (`[0, 80, 160, ...]`) are duplicated in `Achievements.tsx` and `NoticeBoard.tsx`. Extract a shared constant or helper (`getStaggerDelay(index)`).

### 4.2 Tailwind v4 Token & Class Consistency
`app/globals.css` maps tokens via `@theme inline`, but components mix arbitrary values and utility forms:
- **Inconsistent syntax:** `px-(--gutter)` (`SiteNav.tsx`) vs `px-[var(--gutter)]` (`SiteFooter.tsx`, `AboutDepartment.tsx`); `rounded-panel` (`SiteNav.tsx`) vs `rounded-[var(--radius-panel)]` (`AdminNoticesPage`, `DashboardPage`, `AdminLoginPage`). Standardize on Tailwind v4 shorthand (`px-(--gutter)`, `rounded-panel`, `rounded-tile`).
- **Hardcoded colors:** Replace ad-hoc hex values like `hover:text-[#efefef]` (`SiteNav.tsx`), `border-[#676767]` (`Achievements.tsx`), and `hover:bg-[#f0f0f0]` (`SiteFooter.tsx`) with semantic tokens in `globals.css`.
- **Design system alignment:** `DESIGN.md` specifies light headings (`font-light`) and `font-heading` for UI labels, whereas admin pages use `font-bold` and `Hero.tsx` uses `font-extrabold`. Decide whether admin intentionally diverges or should align with `DESIGN.md`.

### 4.3 Accessibility & Semantic HTML
- **Heading hierarchy (`Hero.tsx`):** Jumps from `<h1>` ("Information Technology") directly to `<h3>` ("Jadavpur University"), skipping `<h2>`. Change the subtitle to `<p>` or `<h2>`.
- **Modal accessibility (`NoticeCard.tsx`):** `AttachmentModal` handles `Escape` and body scroll lock, but lacks `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, and focus trapping/restoration (unlike `SiteNav.tsx`, which implements them properly). Extract a reusable `Modal` primitive in `components/ui/`.
- **Form label association (`AdminLoginPage`, `AdminNoticeForm`):** `<label>` elements are not linked to their inputs via `htmlFor`/`id` or wrapping, hurting screen-reader usability.
- **Remote images (`NoticeCard.tsx` & `next.config.ts`):** `AttachmentModal` uses a raw `<img>` tag. If switching to `next/image` for attachment previews, configure `images.remotePatterns` in `next.config.ts` as noted in `AGENTS.md`.

### 4.4 Tooling & Formatting
- Add Prettier (with `prettier-plugin-tailwindcss`) and a `format` script in `package.json` to eliminate formatting inconsistencies (e.g., multi-statement lines like `setTitle(""); setDesc("");` and aligned `=` spacing in `AdminNoticeForm.tsx`).
- Extend `eslint.config.mjs` with `@typescript-eslint/consistent-type-imports` and `no-console` (warn/error) to keep imports and client logs clean.

---

## 5. Testing Strategy & Quality Assurance

Introduce a lightweight testing setup to catch common regressions in critical parts of the application without requiring exhaustive test coverage across every component or feature.

### 5.1 Testing Setup

**Recommendation:** Use **Vitest + React Testing Library** for a simple and maintainable testing setup.

- **Vitest:** Fast test runner with native TypeScript support.
- **React Testing Library:** Test React components from a user's perspective.
- **jsdom:** Simulate a browser environment for component tests.
- **@testing-library/jest-dom:** Provide additional DOM assertions.

Add the following development dependencies:

```bash
npm install -D vitest @vitejs/plugin-react jsdom \
  @testing-library/react @testing-library/jest-dom \
  @testing-library/user-event
```

Configure Vitest with a basic `vitest.config.ts` and a shared test setup file.

### 5.2 Initial Test Coverage

Start with a small number of high-value tests instead of testing every component.

**A. Utility & Configuration Tests**
- Test `formatNoticeDate()` with valid dates, invalid dates, and edge cases.
- Test `computeExpiresAt()` for different expiry options.
- Verify shared notice categories and expiry configurations.

**B. API Layer Tests**
- Test `fetchNotices()` for successful responses.
- Test API error handling for non-2xx responses and invalid JSON.
- Test `createNotice()` with `FormData` to ensure multipart requests are handled correctly.

**C. Component Tests**
- Test `NoticeFilters` to verify category selection and filtering behavior.
- Test `NoticeCard` to ensure notice titles, descriptions, and attachments render correctly.
- Test the admin login form for basic validation and submission behavior.

**D. Authentication Tests**
- Test centralized token helpers (`getToken`, `setToken`, `clearToken`).
- Verify that unauthenticated users are redirected appropriately by `AuthGuard`.

### 5.3 Test Organization

Keep tests close to the modules they cover using a simple co-located structure:

```text
frontend/
├── lib/
│   ├── api/
│   └── format.ts
│   └── format.test.ts
├── components/
│   ├── pages/
│   │   └── notices/
│   │       ├── NoticeCard.tsx
│   │       └── NoticeCard.test.tsx
│   └── admin/
│       └── AuthGuard.test.tsx
├── vitest.config.ts
└── vitest.setup.ts
```

### 5.4 Scripts & Testing Standards

Add the following scripts to `package.json`:

```json
{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

- Tests should cover critical business logic and common failure scenarios.
- Mock external API calls and browser-dependent functionality where necessary.
- Avoid testing implementation details, animations, styling, or every UI component.
- Ensure all initial tests pass before merging significant changes.
- Run tests alongside ESLint and the production build during final verification.

**Initial Goal:** Establish a basic testing foundation with approximately 8–12 meaningful tests covering utilities, API handling, authentication, and a few important UI components. Expand coverage gradually as the application grows.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
