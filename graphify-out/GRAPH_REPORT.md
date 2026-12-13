# Graph Report - ju-it-website  (2026-12-13)

## Corpus Check
- 136 files · ~49,213 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 827 nodes · 1907 edges · 42 communities (33 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4e2aa0e8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- next
- index.ts
- frontend/package.json
- admin/alumni/page.tsx
- devDependencies
- AppError
- compilerOptions
- compilerOptions
- production.yaml
- notice.service.ts
- routes.test.ts
- devDependencies
- event.service.ts
- drive-setup.ts
- extramural/page.tsx
- next
- frontend/package.json
- alumni.service.ts
- scripts
- app.ts
- lucide-react
- event.service.ts
- @testing-library/react
- AppError
- admin.routes.ts
- ManageNotices.tsx
- contact.routes.ts
- NoticeBoard.tsx
- devDependencies
- Achievements.tsx
- cn
- dependencies
- validate.middleware.ts
- ManageMessages
- eslint.config.mjs
- scripts
- ref_vitest
- theme.ts
- lucide-react
- AuthGuard.tsx
- departmental/page.tsx
- alumniCsv.ts
- admins/page.tsx
- ManageMessages.tsx
- next
- backend/package.json
- login/page.tsx
- app/layout.tsx
- @vitejs/plugin-react
- tsx@^4.23.15
- @types/dotenv@^6.1.1
- @types/jsonwebtoken@^9.0.10
- vitest@^5.1.2
- @testing-library/user-event

## God Nodes (most connected - your core abstractions)
1. `AppError` - 46 edges
2. `cn()` - 36 edges
3. `next` - 31 edges
4. `lucide-react` - 29 edges
5. `react` - 29 edges
6. `AdminSidebar()` - 16 edges
7. `compilerOptions` - 16 edges
8. `mongoose` - 15 edges
9. `AuthGuard()` - 15 edges
10. `compilerOptions` - 14 edges

## Surprising Connections (you probably didn't know these)
- `createApp()` --indirect_call--> `errorHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `createApp()` --indirect_call--> `notFoundHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `shutdown()` --calls--> `disconnectDB()`  [EXTRACTED]
  backend/src/server.ts → backend/src/config/db.ts
- `parseBody()` --calls--> `AppError`  [EXTRACTED]
  backend/src/routes/notice.routes.ts → backend/src/middleware/error.middleware.ts
- `deleteAlumni()` --calls--> `AppError`  [EXTRACTED]
  backend/src/services/alumni.service.ts → backend/src/middleware/error.middleware.ts

## Import Cycles
- None detected.

## Communities (42 total, 9 thin omitted)

### Community 1 - "next"
Cohesion: 0.05
Nodes (27): body, heading, metadata, metadata, metadata, PublicLayout(), SiteFooter(), socialHoverClasses (+19 more)

### Community 2 - "index.ts"
Cohesion: 0.08
Nodes (44): AlumniFallback(), AlumniPage(), metadata, Result, dateFormatter, Result, TABS, AlumniBrowser() (+36 more)

### Community 3 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): @tailwindcss/turbopack@4.3.3, @types/node@^22.20.8, typescript@^5, @types/node, typescript, name, private, version (+1 more)

### Community 4 - "admin/alumni/page.tsx"
Cohesion: 0.16
Nodes (12): AlumniAdminPage(), AlumniContent(), handleDelete(), refresh(), AlumniModal(), Field(), ImportModal(), Radio() (+4 more)

### Community 5 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, supertest@^7.3.2, @types/bcryptjs@^2.4.6, @types/cors@^2.8.19, @types/express@^5.0.6, @types/node@^26.6.11, @types/supertest@^7.2.1, @types/node (+5 more)

### Community 6 - "AppError"
Cohesion: 0.07
Nodes (57): authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin(), AppError, formatZodError(), validateBody() (+49 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, declaration, esModuleInterop, isolatedModules, module, noUncheckedIndexedAccess, outDir, resolveJsonModule (+8 more)

### Community 9 - "production.yaml"
Cohesion: 0.12
Nodes (15): runs-on, steps, env, VERCEL_ORG_ID, VERCEL_PROJECT_ID, jobs, Deploy-Production, name (+7 more)

### Community 10 - "notice.service.ts"
Cohesion: 0.06
Nodes (69): main(), copy(), main(), main(), createApp(), connectDB(), disconnectDB(), env (+61 more)

### Community 11 - "routes.test.ts"
Cohesion: 0.22
Nodes (10): DriveFile, add(), AlumniRow, auth(), createAlum(), drive, login(), postNotice() (+2 more)

### Community 12 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, jsdom@^31.3.0, tailwindcss@4.3.3, @testing-library/dom@^10.4.2, @types/react@^19, @types/react-dom@^19, vitest@^5.1.2, vitest (+5 more)

### Community 13 - "event.service.ts"
Cohesion: 0.11
Nodes (28): Event, EVENT_CATEGORIES, EVENT_STATUSES, EventCategory, eventSchema, EventStatus, IEvent, buildPagination() (+20 more)

### Community 14 - "AdminNoticeForm.tsx"
Cohesion: 0.19
Nodes (15): AdminNoticeForm(), save(), dateFormatter, ACCEPT, AttachmentInput(), Preview(), ATTACHMENT_MAX_MB, ATTACHMENT_TYPES (+7 more)

### Community 15 - "extramural/page.tsx"
Cohesion: 0.05
Nodes (60): API_BASE, EventCard(), ExtramuralEventsPage(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+52 more)

### Community 16 - "next"
Cohesion: 0.16
Nodes (17): InfrastructurePage(), metadata, CoursesPage(), metadata, metadata, PgProgramPage(), metadata, UgProgramPage() (+9 more)

### Community 17 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): @tailwindcss/turbopack@4.3.3, @types/node@^22.20.8, typescript@^5, @types/node, typescript, name, private, version (+1 more)

### Community 18 - "alumni.service.ts"
Cohesion: 0.11
Nodes (30): Alumni, alumniSchema, IAlumni, MIN_ALUMNI_BATCH, router, AlumniImportResult, AlumniLike, AlumniListResult (+22 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "dependencies"
Cohesion: 0.13
Nodes (14): dependencies, bcryptjs@^3.0.3, cors@^2.8.6, dotenv@^18.0.10, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, nodemailer@^10.6.6 (+6 more)

### Community 21 - "lucide-react"
Cohesion: 0.10
Nodes (22): AdminSetupPage(), Field(), API_BASE, ContactPage(), AdminEventForm(), EVENT_STATUSES, CATEGORY_FILTERS, CategoryFilter (+14 more)

### Community 22 - "event.service.ts"
Cohesion: 0.12
Nodes (26): Event, EVENT_CATEGORIES, EVENT_STATUSES, EventCategory, eventSchema, EventStatus, IEvent, buildPagination() (+18 more)

### Community 24 - "@testing-library/react"
Cohesion: 0.40
Nodes (4): @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @testing-library/jest-dom, @testing-library/react

### Community 25 - "AppError"
Cohesion: 0.15
Nodes (22): bcryptjs@^3.0.3, jsonwebtoken@^9.0.3, authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin(), AppError (+14 more)

### Community 26 - "admin.routes.ts"
Cohesion: 0.18
Nodes (18): Admin, adminSchema, AdminStatus, IAdmin, toPublicAdmin(), approveAdmin(), createAdmin(), deleteAdmin() (+10 more)

### Community 27 - "ManageNotices.tsx"
Cohesion: 0.17
Nodes (18): dateFormatter, fmt(), ManageNotices(), act(), reload(), togglePin(), Result, TABS (+10 more)

### Community 24 - "ref_vitest"
Cohesion: 0.40
Nodes (4): @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @testing-library/jest-dom, @testing-library/react

### Community 25 - "theme.ts"
Cohesion: 0.17
Nodes (22): AdminLayout(), metadata, ThemeToggle(), toggle(), applyTheme(), getCurrentTheme(), getServerThemeSnapshot(), getStoredTheme() (+14 more)

### Community 26 - "lucide-react"
Cohesion: 0.11
Nodes (18): AdminSetupPage(), Field(), API_BASE, ContactPage(), AdminEventForm(), EVENT_STATUSES, CATEGORY_FILTERS, CategoryFilter (+10 more)

### Community 27 - "AuthGuard.tsx"
Cohesion: 0.23
Nodes (16): DashboardContent(), DashboardPage(), Detail(), StatCard(), AdminEventsPage(), EventsContent(), AdminNoticesPage(), NoticesContent() (+8 more)

### Community 28 - "departmental/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 29 - "alumniCsv.ts"
Cohesion: 0.24
Nodes (10): MAX_ALUMNI_IMPORT_ROWS, MIN_ALUMNI_BATCH, AlumniCsvOptions, CsvParseResult, MAX_IMPORT_ROWS, parseAlumniCsv(), parseBatch(), parseCsvMatrix() (+2 more)

### Community 30 - "admins/page.tsx"
Cohesion: 0.27
Nodes (7): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th()

### Community 31 - "ManageMessages.tsx"
Cohesion: 0.27
Nodes (7): AdminMessagesPage(), MessagesContent(), dateFormatter, fmt(), ManageMessages(), del(), reload()

### Community 33 - "backend/package.json"
Cohesion: 0.20
Nodes (9): author, description, typescript@^7.0.2, typescript, keywords, license, main, name (+1 more)

### Community 34 - "login/page.tsx"
Cohesion: 0.53
Nodes (4): AdminLoginPage(), onSubmit(), getToken(), setToken()

### Community 35 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): body, heading, metadata

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `lucide-react` to `cn`, `login/page.tsx`, `index.ts`, `admin/alumni/page.tsx`, `dependencies`, `extramural/page.tsx`, `frontend/package.json`, `theme.ts`, `AuthGuard.tsx`, `departmental/page.tsx`, `admins/page.tsx`, `ManageMessages.tsx`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.06340326340326341 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `cn`, `login/page.tsx`, `app/layout.tsx`, `index.ts`, `dependencies`, `extramural/page.tsx`, `next`, `frontend/package.json`, `theme.ts`, `lucide-react`, `AuthGuard.tsx`, `ManageMessages.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07743496672716274 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `AppError` to `backend/package.json`, `notice.service.ts`, `routes.test.ts`, `event.service.ts`, `alumni.service.ts`, `dependencies`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `AppError` be split into smaller, more focused modules?**
  _Cohesion score 0.07256571640133284 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
