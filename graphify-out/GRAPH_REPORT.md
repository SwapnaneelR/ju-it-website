# Graph Report - ju-it-website  (2026-12-13)

## Corpus Check
- 90 files · ~32,500 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 569 nodes · 1226 edges · 29 communities (24 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `94581860`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cn
- next
- index.ts
- frontend/package.json
- Achievements.tsx
- devDependencies
- AppError
- compilerOptions
- compilerOptions
- production.yaml
- notice.service.ts
- upload.middleware.ts
- ManageNotices
- event.service.ts
- AdminNoticeForm.tsx
- Announcements.tsx
- ManageNotices.tsx
- departmental/page.tsx
- extramural/page.tsx
- backend/package.json
- dependencies
- NoticeBoard.tsx
- scripts
- vitest
- @types/jsonwebtoken@^9.0.10
- @types/multer@^2.3.0
- @types/node@^26.6.11
- @types/supertest@^7.2.1

## God Nodes (most connected - your core abstractions)
1. `AppError` - 37 edges
2. `cn()` - 25 edges
3. `next` - 21 edges
4. `react` - 19 edges
5. `lucide-react` - 17 edges
6. `compilerOptions` - 16 edges
7. `compilerOptions` - 14 edges
8. `express` - 11 edges
9. `mongoose` - 11 edges
10. `ManageNotices()` - 11 edges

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

## Communities (29 total, 5 thin omitted)

### Community 0 - "cn"
Cohesion: 0.20
Nodes (9): BadgeTone, toneClasses, ButtonVariant, variantClasses, Logo(), delayClasses, RevealDelay, ClassValue (+1 more)

### Community 1 - "next"
Cohesion: 0.06
Nodes (25): metadata, body, heading, metadata, PublicLayout(), SiteFooter(), socialHoverClasses, academicsLinks (+17 more)

### Community 2 - "index.ts"
Cohesion: 0.08
Nodes (47): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th(), DashboardContent() (+39 more)

### Community 3 - "frontend/package.json"
Cohesion: 0.07
Nodes (36): eslintConfig, dependencies, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, react-icons@^5.7.0 (+28 more)

### Community 4 - "Achievements.tsx"
Cohesion: 0.24
Nodes (9): stagger, AchievementHighlight, achievementHighlights, AchievementStat, achievementStats, Announcement, announcements, Recruiter (+1 more)

### Community 5 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, supertest@^7.3.2, tsx@^4.23.15, @types/bcryptjs@^2.4.6, @types/cors@^2.8.19, @types/express@^5.0.6, typescript@^7.0.2, typescript (+5 more)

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
Nodes (29): main(), createApp(), connectDB(), disconnectDB(), env, envSchema, parsed, errorHandler() (+21 more)

### Community 12 - "ManageNotices"
Cohesion: 0.60
Nodes (5): fmt(), ManageNotices(), act(), reload(), togglePin()

### Community 13 - "event.service.ts"
Cohesion: 0.12
Nodes (25): Event, EVENT_CATEGORIES, EVENT_STATUSES, EventCategory, eventSchema, EventStatus, IEvent, buildPagination() (+17 more)

### Community 14 - "AdminNoticeForm.tsx"
Cohesion: 0.15
Nodes (14): AdminNoticeForm(), save(), dateFormatter, ALLOWED_TYPES, AttachmentInput(), Preview(), NoticeCategory, computeExpiresAt() (+6 more)

### Community 15 - "Announcements.tsx"
Cohesion: 0.22
Nodes (14): Home(), AboutDepartment(), paragraphs, specs, Achievements(), Announcements(), dateFormatter, isNew() (+6 more)

### Community 16 - "ManageNotices.tsx"
Cohesion: 0.17
Nodes (12): AdminSetupPage(), Field(), dateFormatter, TABS, AttachmentModal(), dateFormatter, downloadFile(), fmt() (+4 more)

### Community 17 - "departmental/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 18 - "extramural/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, EventCard(), ExtramuralEventsPage(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 19 - "backend/package.json"
Cohesion: 0.20
Nodes (9): author, description, @types/dotenv@^6.1.1, keywords, license, main, name, version (+1 more)

### Community 20 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, bcryptjs@^3.0.3, cors@^2.8.6, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, multer@^2.5.0, zod@^4.6.7 (+2 more)

### Community 21 - "NoticeBoard.tsx"
Cohesion: 0.31
Nodes (7): metadata, NoticesPage(), LoadingSkeleton(), NoticeBoard(), stagger, NoticeFilters(), fetchNotices()

### Community 22 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, fix-status, start, test, test:watch, typecheck

### Community 24 - "vitest"
Cohesion: 0.40
Nodes (4): dotenv@^18.0.10, vitest@^5.1.2, dotenv, vitest

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `ManageNotices.tsx` to `cn`, `next`, `index.ts`, `frontend/package.json`, `AdminNoticeForm.tsx`, `Announcements.tsx`, `departmental/page.tsx`, `extramural/page.tsx`, `NoticeBoard.tsx`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.0636734693877551 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `cn`, `index.ts`, `frontend/package.json`, `Achievements.tsx`, `Announcements.tsx`, `ManageNotices.tsx`, `NoticeBoard.tsx`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07731694828469023 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `ManageNotices.tsx` to `next`, `index.ts`, `frontend/package.json`, `AdminNoticeForm.tsx`, `departmental/page.tsx`, `extramural/page.tsx`, `NoticeBoard.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `frontend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06970128022759602 - nodes in this community are weakly interconnected._
- **Should `AppError` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._