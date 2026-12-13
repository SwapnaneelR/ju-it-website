# Graph Report - ju-it-website  (2026-12-13)

## Corpus Check
- 136 files · ~49,456 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 856 nodes · 1906 edges · 39 communities (35 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8ece633a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- next
- index.ts
- frontend/package.json
- admin/alumni/page.tsx
- backend/package.json
- alumni.service.ts
- compilerOptions
- compilerOptions
- production.yaml
- notice.service.ts
- routes.test.ts
- departmental/page.tsx
- theme.ts
- AdminNoticeForm.tsx
- Announcements.tsx
- CurriculumDownloads.tsx
- drive-setup.ts
- extramural/page.tsx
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
- @vitejs/plugin-react
- @testing-library/user-event

## God Nodes (most connected - your core abstractions)
1. `AppError` - 44 edges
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
- `start()` --calls--> `createApp()`  [EXTRACTED]
  backend/src/server.ts → backend/src/app.ts
- `shutdown()` --calls--> `disconnectDB()`  [EXTRACTED]
  backend/src/server.ts → backend/src/config/db.ts
- `validateBody()` --calls--> `AppError`  [EXTRACTED]
  backend/src/middleware/validate.middleware.ts → backend/src/middleware/error.middleware.ts

## Import Cycles
- None detected.

## Communities (39 total, 4 thin omitted)

### Community 1 - "next"
Cohesion: 0.05
Nodes (27): body, heading, metadata, metadata, metadata, PublicLayout(), SiteFooter(), socialHoverClasses (+19 more)

### Community 2 - "index.ts"
Cohesion: 0.06
Nodes (54): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th(), DashboardContent() (+46 more)

### Community 3 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): @tailwindcss/turbopack@4.3.3, @types/node@^22.20.8, typescript@^5, @types/node, typescript, name, private, version (+1 more)

### Community 4 - "admin/alumni/page.tsx"
Cohesion: 0.08
Nodes (32): AlumniAdminPage(), AlumniContent(), handleDelete(), refresh(), AlumniModal(), Field(), ImportModal(), Radio() (+24 more)

### Community 5 - "backend/package.json"
Cohesion: 0.05
Nodes (46): author, nodemailer@^10.6.6, winston@^3.19.0, description, devDependencies, supertest@^7.3.2, tsx@^4.23.15, @types/bcryptjs@^2.4.6 (+38 more)

### Community 6 - "alumni.service.ts"
Cohesion: 0.11
Nodes (30): Alumni, alumniSchema, IAlumni, MIN_ALUMNI_BATCH, router, AlumniImportResult, AlumniLike, AlumniListResult (+22 more)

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
Nodes (58): main(), copy(), main(), main(), connectDB(), disconnectDB(), env, envSchema (+50 more)

### Community 11 - "routes.test.ts"
Cohesion: 0.22
Nodes (10): DriveFile, add(), AlumniRow, auth(), createAlum(), drive, login(), postNotice() (+2 more)

### Community 12 - "departmental/page.tsx"
Cohesion: 0.18
Nodes (17): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+9 more)

### Community 13 - "theme.ts"
Cohesion: 0.17
Nodes (22): AdminLayout(), metadata, ThemeToggle(), toggle(), applyTheme(), getCurrentTheme(), getServerThemeSnapshot(), getStoredTheme() (+14 more)

### Community 14 - "AdminNoticeForm.tsx"
Cohesion: 0.19
Nodes (15): AdminNoticeForm(), save(), dateFormatter, ACCEPT, AttachmentInput(), Preview(), ATTACHMENT_MAX_MB, ATTACHMENT_TYPES (+7 more)

### Community 15 - "Announcements.tsx"
Cohesion: 0.19
Nodes (16): Home(), AboutDepartment(), paragraphs, specs, Achievements(), Announcements(), dateFormatter, isNew() (+8 more)

### Community 16 - "CurriculumDownloads.tsx"
Cohesion: 0.10
Nodes (13): InfrastructurePage(), metadata, CoursesPage(), metadata, metadata, VideoLecturesPage(), CoursePage(), CurriculumDownloads() (+5 more)

### Community 17 - "drive-setup.ts"
Cohesion: 0.21
Nodes (7): dotenv@^18.0.10, createFolder(), main(), openBrowser(), saveToEnv(), waitForCode(), dotenv

### Community 18 - "extramural/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, EventCard(), ExtramuralEventsPage(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "app.ts"
Cohesion: 0.15
Nodes (14): dependencies, cors@^2.8.6, express@^5.3.0, mongoose@^9.13.1, createApp(), errorHandler(), notFoundHandler(), router (+6 more)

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

### Community 28 - "contact.routes.ts"
Cohesion: 0.19
Nodes (15): ContactMessage, contactMessageSchema, IContactMessage, ContactDoc, createMessage(), deleteMessage(), listMessages(), markRead() (+7 more)

### Community 29 - "NoticeBoard.tsx"
Cohesion: 0.22
Nodes (9): metadata, NoticesPage(), LoadingSkeleton(), NoticeBoard(), stagger, NoticeCategory, NoticeFilters(), FILTER_CATEGORIES (+1 more)

### Community 30 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, jsdom@^31.3.0, tailwindcss@4.3.3, @testing-library/dom@^10.4.2, @types/react@^19, @types/react-dom@^19, vitest@^5.1.2, vitest (+5 more)

### Community 31 - "Achievements.tsx"
Cohesion: 0.24
Nodes (9): stagger, AchievementHighlight, achievementHighlights, AchievementStat, achievementStats, Announcement, announcements, Recruiter (+1 more)

### Community 32 - "cn"
Cohesion: 0.27
Nodes (6): CurriculumMenu(), MobileCurriculumMenu(), ButtonVariant, variantClasses, ClassValue, cn()

### Community 33 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, react-icons@^5.7.0, lenis (+2 more)

### Community 34 - "validate.middleware.ts"
Cohesion: 0.38
Nodes (6): zod@^4.6.7, formatZodError(), validateBody(), validateObjectId(), validateQuery(), zod

### Community 35 - "ManageMessages"
Cohesion: 0.40
Nodes (4): fmt(), ManageMessages(), del(), reload()

### Community 36 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `lucide-react` to `cn`, `next`, `index.ts`, `frontend/package.json`, `admin/alumni/page.tsx`, `dependencies`, `departmental/page.tsx`, `theme.ts`, `AdminNoticeForm.tsx`, `Announcements.tsx`, `extramural/page.tsx`, `ManageNotices.tsx`, `NoticeBoard.tsx`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.05310734463276836 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `cn`, `dependencies`, `index.ts`, `frontend/package.json`, `admin/alumni/page.tsx`, `theme.ts`, `Announcements.tsx`, `CurriculumDownloads.tsx`, `lucide-react`, `NoticeBoard.tsx`, `Achievements.tsx`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05642080517190714 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `event.service.ts` to `validate.middleware.ts`, `backend/package.json`, `alumni.service.ts`, `notice.service.ts`, `routes.test.ts`, `app.ts`, `admin.routes.ts`, `contact.routes.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `admin/alumni/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07535460992907801 - nodes in this community are weakly interconnected._
- **Should `backend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05272895467160037 - nodes in this community are weakly interconnected._