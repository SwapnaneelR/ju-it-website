# Graph Report - ju-it-website  (2026-12-13)

## Corpus Check
- 121 files · ~43,508 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 745 nodes · 1662 edges · 26 communities (23 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `995fd1cd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- cn
- index.ts
- dependencies
- admin/alumni/page.tsx
- backend/package.json
- AppError
- compilerOptions
- compilerOptions
- production.yaml
- notice.service.ts
- routes.test.ts
- devDependencies
- event.service.ts
- drive-setup.ts
- departmental/page.tsx
- next
- frontend/package.json
- extramural/page.tsx
- scripts
- dependencies
- eslint.config.mjs
- scripts
- ref_vitest
- @types/react-dom@^19

## God Nodes (most connected - your core abstractions)
1. `AppError` - 43 edges
2. `next` - 29 edges
3. `cn()` - 28 edges
4. `react` - 24 edges
5. `lucide-react` - 22 edges
6. `compilerOptions` - 16 edges
7. `compilerOptions` - 14 edges
8. `Reveal()` - 14 edges
9. `SectionHeader()` - 14 edges
10. `mongoose` - 13 edges

## Surprising Connections (you probably didn't know these)
- `createApp()` --indirect_call--> `errorHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `createApp()` --indirect_call--> `notFoundHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `start()` --calls--> `createApp()`  [EXTRACTED]
  backend/src/server.ts → backend/src/app.ts
- `shutdown()` --calls--> `disconnectDB()`  [EXTRACTED]
  backend/src/server.ts → backend/src/config/db.ts
- `parseBody()` --calls--> `AppError`  [EXTRACTED]
  backend/src/routes/notice.routes.ts → backend/src/middleware/error.middleware.ts

## Import Cycles
- None detected.

## Communities (26 total, 3 thin omitted)

### Community 1 - "cn"
Cohesion: 0.06
Nodes (44): PublicLayout(), AdminNoticeForm(), save(), dateFormatter, ACCEPT, AttachmentInput(), Preview(), NoticeCategory (+36 more)

### Community 2 - "index.ts"
Cohesion: 0.06
Nodes (65): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th(), DashboardContent() (+57 more)

### Community 3 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, react-icons@^5.7.0, lenis (+2 more)

### Community 4 - "admin/alumni/page.tsx"
Cohesion: 0.08
Nodes (32): AlumniAdminPage(), AlumniContent(), handleDelete(), refresh(), AlumniModal(), Field(), ImportModal(), Radio() (+24 more)

### Community 5 - "backend/package.json"
Cohesion: 0.09
Nodes (30): author, description, devDependencies, supertest@^7.3.2, tsx@^4.23.15, @types/bcryptjs@^2.4.6, @types/cors@^2.8.19, @types/dotenv@^6.1.1 (+22 more)

### Community 6 - "AppError"
Cohesion: 0.05
Nodes (80): createApp(), authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin(), AppError, errorHandler() (+72 more)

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
Nodes (64): main(), copy(), main(), main(), connectDB(), disconnectDB(), env, envSchema (+56 more)

### Community 11 - "routes.test.ts"
Cohesion: 0.23
Nodes (9): DriveFile, AlumniRow, auth(), createAlum(), drive, login(), postNotice(), registerSuperAdmin() (+1 more)

### Community 12 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, jsdom@^31.3.0, @tailwindcss/turbopack@4.3.3, @testing-library/dom@^10.4.2, @testing-library/user-event@^14.6.15, @types/node@^22.20.8, @types/react@^19, @types/node (+5 more)

### Community 13 - "event.service.ts"
Cohesion: 0.12
Nodes (26): Event, EVENT_CATEGORIES, EVENT_STATUSES, EventCategory, eventSchema, EventStatus, IEvent, router (+18 more)

### Community 14 - "drive-setup.ts"
Cohesion: 0.29
Nodes (5): createFolder(), main(), openBrowser(), saveToEnv(), waitForCode()

### Community 15 - "departmental/page.tsx"
Cohesion: 0.06
Nodes (55): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+47 more)

### Community 16 - "next"
Cohesion: 0.07
Nodes (23): metadata, body, heading, metadata, InfrastructurePage(), metadata, CoursesPage(), metadata (+15 more)

### Community 17 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): tailwindcss@4.3.3, typescript@^5, vitest@^5.1.2, typescript, vitest, name, private, version (+1 more)

### Community 18 - "extramural/page.tsx"
Cohesion: 0.18
Nodes (17): API_BASE, EventCard(), ExtramuralEventsPage(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+9 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "dependencies"
Cohesion: 0.15
Nodes (12): dependencies, bcryptjs@^3.0.3, cors@^2.8.6, dotenv@^18.0.10, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, winston@^3.19.0 (+4 more)

### Community 21 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 22 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, dev, drive:check, drive:migrate, drive:setup, fix-status, start (+3 more)

### Community 24 - "ref_vitest"
Cohesion: 0.22
Nodes (6): @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @vitejs/plugin-react@^6.3.1, @testing-library/jest-dom, @testing-library/react, @vitejs/plugin-react

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `index.ts` to `cn`, `dependencies`, `admin/alumni/page.tsx`, `departmental/page.tsx`, `frontend/package.json`, `extramural/page.tsx`?**
  _High betweenness centrality (0.165) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.06340326340326341 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `cn`, `index.ts`, `dependencies`, `admin/alumni/page.tsx`, `departmental/page.tsx`, `frontend/package.json`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05586741512964448 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `notice.service.ts`, `event.service.ts`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `admin/alumni/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07535460992907801 - nodes in this community are weakly interconnected._
- **Should `backend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08817204301075268 - nodes in this community are weakly interconnected._