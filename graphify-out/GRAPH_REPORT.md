# Graph Report - ju-it-website  (2026-12-13)

## Corpus Check
- 74 files · ~26,065 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 464 nodes · 976 edges · 18 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6a4da076`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cn
- app/layout.tsx
- admins/page.tsx
- frontend/package.json
- NoticeBoard.tsx
- backend/package.json
- AppError
- compilerOptions
- compilerOptions
- production.yaml
- notice.service.ts
- upload.middleware.ts
- NoticeCard.tsx
- api.ts
- AdminNoticeForm.tsx
- next
- react
- SiteFooter.tsx

## God Nodes (most connected - your core abstractions)
1. `AppError` - 33 edges
2. `cn()` - 25 edges
3. `next` - 20 edges
4. `react` - 17 edges
5. `compilerOptions` - 16 edges
6. `lucide-react` - 15 edges
7. `compilerOptions` - 14 edges
8. `ManageNotices()` - 11 edges
9. `express` - 10 edges
10. `toPublicAdmin()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `fileFilter()` --calls--> `AppError`  [EXTRACTED]
  backend/src/middleware/upload.middleware.ts → backend/src/middleware/error.middleware.ts
- `createApp()` --indirect_call--> `errorHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `createApp()` --indirect_call--> `notFoundHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `shutdown()` --calls--> `disconnectDB()`  [EXTRACTED]
  backend/src/server.ts → backend/src/config/db.ts
- `getAuthPayload()` --calls--> `AppError`  [EXTRACTED]
  backend/src/middleware/auth.middleware.ts → backend/src/middleware/error.middleware.ts

## Import Cycles
- None detected.

## Communities (18 total, 0 thin omitted)

### Community 0 - "cn"
Cohesion: 0.14
Nodes (15): navItems, CATEGORIES, NoticeCategory, academicsLinks, navItems, SiteNav(), socials, ButtonVariant (+7 more)

### Community 1 - "app/layout.tsx"
Cohesion: 0.16
Nodes (12): body, heading, metadata, RootLayout(), SiteFooter(), SmoothScroll(), SmoothScrollInstance, UIContext (+4 more)

### Community 2 - "admins/page.tsx"
Cohesion: 0.16
Nodes (18): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th(), DashboardContent() (+10 more)

### Community 3 - "frontend/package.json"
Cohesion: 0.07
Nodes (34): eslintConfig, dependencies, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, react-icons@^5.7.0, devDependencies (+26 more)

### Community 4 - "NoticeBoard.tsx"
Cohesion: 0.10
Nodes (31): metadata, NoticesPage(), Home(), AboutDepartment(), paragraphs, specs, Achievements(), stagger (+23 more)

### Community 5 - "backend/package.json"
Cohesion: 0.05
Nodes (50): author, dependencies, bcryptjs@^3.0.3, cors@^2.8.6, dotenv@^18.0.10, express@^5.3.0, jsonwebtoken@^9.0.3, multer@^2.5.0 (+42 more)

### Community 6 - "AppError"
Cohesion: 0.09
Nodes (38): authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin(), Admin, AdminRole, adminSchema (+30 more)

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
Cohesion: 0.09
Nodes (43): zod@^4.6.7, AppError, formatZodError(), validateBody(), validateObjectId(), validateQuery(), INotice, Notice (+35 more)

### Community 11 - "upload.middleware.ts"
Cohesion: 0.09
Nodes (30): mongoose@^9.13.1, main(), createApp(), connectDB(), disconnectDB(), env, envSchema, parsed (+22 more)

### Community 12 - "NoticeCard.tsx"
Cohesion: 0.21
Nodes (13): fmt(), ManageNotices(), act(), reload(), togglePin(), AttachmentModal(), dateFormatter, downloadFile() (+5 more)

### Community 13 - "api.ts"
Cohesion: 0.22
Nodes (12): dateFormatter, Result, TABS, AdminNotice, AdminStatus, API_BASE, getToken(), ManageTab (+4 more)

### Community 14 - "AdminNoticeForm.tsx"
Cohesion: 0.21
Nodes (9): AdminNoticeForm(), save(), CATEGORIES, computeExpiresAt(), dateFormatter, EXPIRY_OPTIONS, ALLOWED_TYPES, AttachmentInput() (+1 more)

### Community 15 - "next"
Cohesion: 0.17
Nodes (3): metadata, nextConfig, next

### Community 16 - "react"
Cohesion: 0.22
Nodes (5): AdminLoginPage(), AdminSetupPage(), Field(), api, react

### Community 17 - "SiteFooter.tsx"
Cohesion: 0.33
Nodes (5): contacts, socialHoverClasses, socials, icons, SocialIconName

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `cn`, `app/layout.tsx`, `admins/page.tsx`, `frontend/package.json`, `NoticeBoard.tsx`, `react`, `SiteFooter.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.1422924901185771 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `cn`, `app/layout.tsx`, `admins/page.tsx`, `frontend/package.json`, `NoticeBoard.tsx`, `NoticeCard.tsx`, `api.ts`, `AdminNoticeForm.tsx`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `frontend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07301587301587302 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `admins/page.tsx`, `NoticeBoard.tsx`, `NoticeCard.tsx`, `api.ts`, `AdminNoticeForm.tsx`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `NoticeBoard.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `backend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05052790346907994 - nodes in this community are weakly interconnected._