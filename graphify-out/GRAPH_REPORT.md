# Graph Report - ju-it-website  (2026-12-13)

## Corpus Check
- 101 files · ~33,923 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 606 nodes · 1324 edges · 25 communities (19 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `37b2a42e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- next
- index.ts
- frontend/package.json
- tsx@^4.23.15
- devDependencies
- AppError
- compilerOptions
- compilerOptions
- production.yaml
- notice.service.ts
- upload.middleware.ts
- @types/bcryptjs@^2.4.6
- event.service.ts
- cn
- departmental/page.tsx
- next
- @types/dotenv@^6.1.1
- extramural/page.tsx
- backend/package.json
- dependencies
- @types/express@^5.0.6
- scripts
- vitest

## God Nodes (most connected - your core abstractions)
1. `AppError` - 37 edges
2. `cn()` - 28 edges
3. `next` - 27 edges
4. `lucide-react` - 20 edges
5. `react` - 20 edges
6. `compilerOptions` - 16 edges
7. `compilerOptions` - 14 edges
8. `Reveal()` - 14 edges
9. `SectionHeader()` - 14 edges
10. `SiteNav()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `fileFilter()` --calls--> `AppError`  [EXTRACTED]
  backend/src/middleware/upload.middleware.ts → backend/src/middleware/error.middleware.ts
- `createApp()` --indirect_call--> `errorHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `createApp()` --indirect_call--> `notFoundHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `shutdown()` --calls--> `disconnectDB()`  [EXTRACTED]
  backend/src/server.ts → backend/src/config/db.ts
- `uploadNoticeAttachment()` --calls--> `AppError`  [EXTRACTED]
  backend/src/middleware/upload.middleware.ts → backend/src/middleware/error.middleware.ts

## Import Cycles
- None detected.

## Communities (25 total, 6 thin omitted)

### Community 1 - "next"
Cohesion: 0.11
Nodes (22): PublicLayout(), CurriculumMenu(), MobileCurriculumMenu(), SiteFooter(), socialHoverClasses, academicsLinks, eventsLinks, navItems (+14 more)

### Community 2 - "index.ts"
Cohesion: 0.07
Nodes (50): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th(), DashboardContent() (+42 more)

### Community 3 - "frontend/package.json"
Cohesion: 0.07
Nodes (36): eslintConfig, dependencies, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, react-icons@^5.7.0 (+28 more)

### Community 5 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, supertest@^7.3.2, @types/cors@^2.8.19, @types/multer@^2.3.0, @types/node@^26.6.11, @types/supertest@^7.2.1, typescript@^7.0.2, @types/node (+5 more)

### Community 6 - "AppError"
Cohesion: 0.10
Nodes (44): authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin(), AppError, formatZodError(), validateBody() (+36 more)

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
Cohesion: 0.10
Nodes (37): INotice, Notice, NOTICE_STATUSES, noticeSchema, NoticeStatus, parseUpload(), ATTACHMENT_BASE_URL, buildPagination() (+29 more)

### Community 11 - "upload.middleware.ts"
Cohesion: 0.09
Nodes (30): main(), createApp(), connectDB(), disconnectDB(), env, envSchema, parsed, errorHandler() (+22 more)

### Community 13 - "event.service.ts"
Cohesion: 0.12
Nodes (25): Event, EVENT_CATEGORIES, EVENT_STATUSES, EventCategory, eventSchema, EventStatus, IEvent, buildPagination() (+17 more)

### Community 14 - "cn"
Cohesion: 0.09
Nodes (34): AdminNoticeForm(), save(), dateFormatter, ALLOWED_TYPES, AttachmentInput(), Preview(), dateFormatter, fmt() (+26 more)

### Community 15 - "departmental/page.tsx"
Cohesion: 0.07
Nodes (47): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+39 more)

### Community 16 - "next"
Cohesion: 0.07
Nodes (24): metadata, body, heading, metadata, InfrastructurePage(), metadata, CoursesPage(), metadata (+16 more)

### Community 18 - "extramural/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, EventCard(), ExtramuralEventsPage(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 19 - "backend/package.json"
Cohesion: 0.20
Nodes (9): author, description, @types/jsonwebtoken@^9.0.10, keywords, license, main, name, version (+1 more)

### Community 20 - "dependencies"
Cohesion: 0.17
Nodes (12): dependencies, bcryptjs@^3.0.3, cors@^2.8.6, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, multer@^2.5.0, winston@^3.19.0 (+4 more)

### Community 22 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, fix-status, start, test, test:watch, typecheck

### Community 24 - "vitest"
Cohesion: 0.40
Nodes (4): dotenv@^18.0.10, vitest@^5.1.2, dotenv, vitest

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `next`, `index.ts`, `frontend/package.json`, `cn`, `departmental/page.tsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.10634920634920635 - nodes in this community are weakly interconnected._
- **Why does `react` connect `next` to `index.ts`, `frontend/package.json`, `cn`, `departmental/page.tsx`, `next`, `extramural/page.tsx`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07067603160667252 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `next` to `next`, `index.ts`, `frontend/package.json`, `cn`, `departmental/page.tsx`, `extramural/page.tsx`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `frontend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06970128022759602 - nodes in this community are weakly interconnected._
- **Should `AppError` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._