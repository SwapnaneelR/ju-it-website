# Graph Report - ju-it-website  (2026-12-13)

## Corpus Check
- 74 files · ~23,878 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .example 1, .ico 1)

## Summary
- 447 nodes · 890 edges · 17 communities (16 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e5547609`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dependencies
- cn
- api.ts
- frontend/package.json
- NoticeBoard.tsx
- devDependencies
- AppError
- compilerOptions
- compilerOptions
- production.yaml
- notice.service.ts
- upload.middleware.ts
- backend/package.json
- routes.test.ts
- scripts
- vitest
- @types/supertest@^7.2.1

## God Nodes (most connected - your core abstractions)
1. `AppError` - 29 edges
2. `cn()` - 23 edges
3. `next` - 18 edges
4. `react` - 16 edges
5. `compilerOptions` - 16 edges
6. `compilerOptions` - 14 edges
7. `lucide-react` - 14 edges
8. `express` - 10 edges
9. `toPublicAdmin()` - 10 edges
10. `AdminsContent()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `fileFilter()` --calls--> `AppError`  [EXTRACTED]
  backend/src/middleware/upload.middleware.ts → backend/src/middleware/error.middleware.ts
- `createApp()` --indirect_call--> `errorHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `createApp()` --indirect_call--> `notFoundHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `start()` --calls--> `createApp()`  [EXTRACTED]
  backend/src/server.ts → backend/src/app.ts
- `shutdown()` --calls--> `disconnectDB()`  [EXTRACTED]
  backend/src/server.ts → backend/src/config/db.ts

## Import Cycles
- None detected.

## Communities (17 total, 1 thin omitted)

### Community 0 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, cors@^2.8.6, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, multer@^2.5.0, cors, jsonwebtoken (+2 more)

### Community 1 - "cn"
Cohesion: 0.07
Nodes (32): body, heading, metadata, RootLayout(), SiteLayout(), AddNoticeForm(), clearFile(), handleSubmit() (+24 more)

### Community 2 - "api.ts"
Cohesion: 0.05
Nodes (42): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th(), DashboardContent() (+34 more)

### Community 3 - "frontend/package.json"
Cohesion: 0.07
Nodes (36): eslintConfig, dependencies, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, react-icons@^5.7.0 (+28 more)

### Community 4 - "NoticeBoard.tsx"
Cohesion: 0.06
Nodes (44): metadata, NoticesPage(), Home(), AboutDepartment(), paragraphs, specs, tags, Achievements() (+36 more)

### Community 5 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, tsx@^4.23.15, @types/bcryptjs@^2.4.6, @types/dotenv@^6.1.1, @types/express@^5.0.6, @types/jsonwebtoken@^9.0.10, @types/node@^26.6.11, typescript@^7.0.2 (+7 more)

### Community 6 - "AppError"
Cohesion: 0.08
Nodes (50): bcryptjs@^3.0.3, zod@^4.6.7, createApp(), authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin() (+42 more)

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
Cohesion: 0.12
Nodes (26): INotice, Notice, NOTICE_STATUSES, noticeSchema, NoticeStatus, router, ATTACHMENT_BASE_URL, buildPagination() (+18 more)

### Community 11 - "upload.middleware.ts"
Cohesion: 0.14
Nodes (17): main(), connectDB(), disconnectDB(), env, envSchema, parsed, ALLOWED_EXTENSIONS, ALLOWED_MIME_TYPES (+9 more)

### Community 12 - "backend/package.json"
Cohesion: 0.17
Nodes (11): author, description, @types/cors@^2.8.19, @types/multer@^2.3.0, keywords, license, main, name (+3 more)

### Community 13 - "routes.test.ts"
Cohesion: 0.32
Nodes (5): supertest@^7.3.2, login(), registerSuperAdmin(), superToken(), supertest

### Community 14 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, fix-status, start, test, test:watch, typecheck

### Community 15 - "vitest"
Cohesion: 0.40
Nodes (4): dotenv@^18.0.10, vitest@^5.1.2, dotenv, vitest

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `api.ts` to `cn`, `frontend/package.json`, `NoticeBoard.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07439613526570048 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api.ts` to `cn`, `frontend/package.json`, `NoticeBoard.tsx`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05413469735720375 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `api.ts` to `cn`, `frontend/package.json`, `NoticeBoard.tsx`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `frontend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06970128022759602 - nodes in this community are weakly interconnected._
- **Should `NoticeBoard.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06412583182093164 - nodes in this community are weakly interconnected._