# Graph Report - ju-it-website  (2026-12-13)

## Corpus Check
- 168 files · ~57,399 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 956 nodes · 2311 edges · 50 communities (45 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 19 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `06884854`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- (public)/layout.tsx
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
- video.routes.ts
- theme.ts
- AdminNoticeForm.tsx
- departmental/page.tsx
- CurriculumDownloads.tsx
- drive-setup.ts
- react
- scripts
- app.ts
- ManageEvents.tsx
- event.service.ts
- @testing-library/react
- AppError
- admin.routes.ts
- ManageNotices.tsx
- contact.routes.ts
- CoursePage
- devDependencies
- drive.service.ts
- cn
- dependencies
- curriculum.service.ts
- notice.routes.ts
- eslint.config.mjs
- @vitejs/plugin-react
- @testing-library/user-event
- ProgramPage.tsx
- dependencies
- db.ts
- lucide-react
- next
- VideoLectures.tsx
- scripts
- drive-migrate.ts
- SiteFooter.tsx
- app/layout.tsx
- setup/page.tsx

## God Nodes (most connected - your core abstractions)
1. `AppError` - 55 edges
2. `cn()` - 42 edges
3. `lucide-react` - 39 edges
4. `react` - 38 edges
5. `next` - 33 edges
6. `AdminSidebar()` - 18 edges
7. `mongoose` - 17 edges
8. `AuthGuard()` - 17 edges
9. `Reveal()` - 16 edges
10. `compilerOptions` - 16 edges

## Surprising Connections (you probably didn't know these)
- `createApp()` --indirect_call--> `errorHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `createApp()` --indirect_call--> `notFoundHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `start()` --calls--> `createApp()`  [EXTRACTED]
  backend/src/server.ts → backend/src/app.ts
- `assertFree()` --calls--> `AppError`  [EXTRACTED]
  backend/src/services/curriculum.service.ts → backend/src/middleware/error.middleware.ts
- `assertDifferent()` --calls--> `AppError`  [EXTRACTED]
  backend/src/services/curriculum.service.ts → backend/src/middleware/error.middleware.ts

## Import Cycles
- None detected.

## Communities (50 total, 5 thin omitted)

### Community 1 - "(public)/layout.tsx"
Cohesion: 0.29
Nodes (8): PublicLayout(), SiteFooter(), SmoothScroll(), SmoothScrollInstance, UIContext, UIContextValue, UIProvider(), useUI()

### Community 2 - "index.ts"
Cohesion: 0.05
Nodes (70): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th(), DashboardContent() (+62 more)

### Community 3 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): @tailwindcss/turbopack@4.3.3, @types/node@^22.20.8, typescript@^5, @types/node, typescript, name, private, version (+1 more)

### Community 4 - "admin/alumni/page.tsx"
Cohesion: 0.08
Nodes (32): AlumniAdminPage(), AlumniContent(), handleDelete(), refresh(), AlumniModal(), Field(), ImportModal(), Radio() (+24 more)

### Community 5 - "backend/package.json"
Cohesion: 0.09
Nodes (30): author, description, devDependencies, supertest@^7.3.2, tsx@^4.23.15, @types/bcryptjs@^2.4.6, @types/cors@^2.8.19, @types/dotenv@^6.1.1 (+22 more)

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
Cohesion: 0.17
Nodes (22): viewUrl(), ATTACHMENT_BASE_URL, buildPagination(), computeExpiresAt(), createNotice(), deleteNotice(), getPublishedById(), listArchived() (+14 more)

### Community 11 - "routes.test.ts"
Cohesion: 0.22
Nodes (10): DriveFile, add(), AlumniRow, auth(), createAlum(), drive, login(), postNotice() (+2 more)

### Community 12 - "video.routes.ts"
Cohesion: 0.16
Nodes (17): IVideoLecture, VideoLecture, videoLectureSchema, createVideo(), deleteVideo(), listVideos(), toPublicVideo(), updateVideo() (+9 more)

### Community 13 - "theme.ts"
Cohesion: 0.17
Nodes (22): AdminLayout(), metadata, ThemeToggle(), toggle(), applyTheme(), getCurrentTheme(), getServerThemeSnapshot(), getStoredTheme() (+14 more)

### Community 14 - "AdminNoticeForm.tsx"
Cohesion: 0.14
Nodes (21): AdminNoticeForm(), save(), dateFormatter, ACCEPT, AttachmentInput(), Preview(), save(), upload() (+13 more)

### Community 15 - "departmental/page.tsx"
Cohesion: 0.05
Nodes (64): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+56 more)

### Community 16 - "CurriculumDownloads.tsx"
Cohesion: 0.27
Nodes (9): CoursesPage(), metadata, CurrentCurriculum(), CurriculumDownloads(), DownloadButton(), GROUPS, YearTable(), COURSE_LINKS (+1 more)

### Community 17 - "drive-setup.ts"
Cohesion: 0.29
Nodes (5): createFolder(), main(), openBrowser(), saveToEnv(), waitForCode()

### Community 18 - "react"
Cohesion: 0.19
Nodes (12): API_BASE, ContactPage(), DeleteButton(), ALLOWED, CurriculumForm(), FileField(), actionClass, inputClass (+4 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "app.ts"
Cohesion: 0.24
Nodes (10): createApp(), errorHandler(), notFoundHandler(), router, router, router, router, router (+2 more)

### Community 21 - "ManageEvents.tsx"
Cohesion: 0.21
Nodes (11): AdminEventForm(), EVENT_STATUSES, CATEGORY_FILTERS, CategoryFilter, dateFormatter, fmt(), ManageEvents(), del() (+3 more)

### Community 22 - "event.service.ts"
Cohesion: 0.12
Nodes (26): Event, EVENT_CATEGORIES, EVENT_STATUSES, EventCategory, eventSchema, EventStatus, IEvent, router (+18 more)

### Community 24 - "@testing-library/react"
Cohesion: 0.40
Nodes (4): @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @testing-library/jest-dom, @testing-library/react

### Community 25 - "AppError"
Cohesion: 0.17
Nodes (19): authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin(), AppError, AdminRole, AuthPayload (+11 more)

### Community 26 - "admin.routes.ts"
Cohesion: 0.17
Nodes (19): Admin, adminSchema, AdminStatus, IAdmin, toPublicAdmin(), approveAdmin(), createAdmin(), deleteAdmin() (+11 more)

### Community 27 - "ManageNotices.tsx"
Cohesion: 0.20
Nodes (15): dateFormatter, fmt(), ManageNotices(), act(), reload(), togglePin(), TABS, AttachmentModal() (+7 more)

### Community 28 - "contact.routes.ts"
Cohesion: 0.17
Nodes (18): formatZodError(), validateBody(), validateObjectId(), validateQuery(), ContactMessage, contactMessageSchema, IContactMessage, ContactDoc (+10 more)

### Community 29 - "CoursePage"
Cohesion: 0.20
Nodes (12): InfrastructurePage(), metadata, metadata, VideoLecturesPage(), CoursePage(), EquipmentTable(), InfrastructureTables(), VideoLectures() (+4 more)

### Community 30 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, jsdom@^31.3.0, tailwindcss@4.3.3, @testing-library/dom@^10.4.2, @types/react@^19, @types/react-dom@^19, vitest@^5.1.2, vitest (+5 more)

### Community 31 - "drive.service.ts"
Cohesion: 0.24
Nodes (14): main(), copy(), env, envSchema, parsed, url(), accessToken(), call() (+6 more)

### Community 32 - "cn"
Cohesion: 0.23
Nodes (9): CurriculumMenu(), MobileCurriculumMenu(), academicsLinks, eventsLinks, navItems, SiteNav(), Logo(), ClassValue (+1 more)

### Community 33 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, react-icons@^5.7.0, lenis (+2 more)

### Community 34 - "curriculum.service.ts"
Cohesion: 0.15
Nodes (26): Curriculum, curriculumSchema, ICurriculum, Program, PROGRAMS, FILE_KEYS, assertDifferent(), assertFree() (+18 more)

### Community 35 - "notice.routes.ts"
Cohesion: 0.20
Nodes (12): ATTACHMENT_TYPES, DRIVE_ID_PATTERN, CreateNoticeInput, createNoticeSchema, driveFileId, ManageQueryInput, manageQuerySchema, NoticeQueryInput (+4 more)

### Community 36 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 39 - "ProgramPage.tsx"
Cohesion: 0.23
Nodes (11): metadata, PgProgramPage(), metadata, UgProgramPage(), ProgramPage(), Statements(), Timeline(), PG_PROGRAM (+3 more)

### Community 40 - "dependencies"
Cohesion: 0.13
Nodes (14): dependencies, bcryptjs@^3.0.3, cors@^2.8.6, dotenv@^18.0.10, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, nodemailer@^10.6.6 (+6 more)

### Community 41 - "db.ts"
Cohesion: 0.32
Nodes (9): main(), ROWS, main(), main(), connectDB(), disconnectDB(), start(), shutdown() (+1 more)

### Community 42 - "lucide-react"
Cohesion: 0.23
Nodes (7): AdminCurriculumPage(), AdminVideosPage(), AdminPage(), ManageCurriculum(), ManageVideos(), VideoForm(), lucide-react

### Community 43 - "next"
Cohesion: 0.14
Nodes (4): ButtonVariant, variantClasses, nextConfig, next

### Community 44 - "VideoLectures.tsx"
Cohesion: 0.30
Nodes (9): VideoPlayer(), Thumbnail(), VideoRail(), VIDEO_SUBJECTS, VideoLecture, dateFormatter, formatLectureDate(), VideoSource (+1 more)

### Community 45 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, curriculum:init, dev, drive:check, drive:migrate, drive:setup, fix-status (+4 more)

### Community 46 - "drive-migrate.ts"
Cohesion: 0.25
Nodes (6): INotice, Notice, NOTICE_STATUSES, noticeSchema, NoticeStatus, UPLOADS_DIR

### Community 47 - "SiteFooter.tsx"
Cohesion: 0.36
Nodes (7): socialHoverClasses, icons, SocialIcon(), SocialIconName, SITE_CONTACTS, SITE_EMAIL, SITE_SOCIALS

### Community 48 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): body, heading, metadata

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `cn`, `(public)/layout.tsx`, `index.ts`, `frontend/package.json`, `admin/alumni/page.tsx`, `dependencies`, `ProgramPage.tsx`, `VideoLectures.tsx`, `theme.ts`, `AdminNoticeForm.tsx`, `departmental/page.tsx`, `CurriculumDownloads.tsx`, `setup/page.tsx`, `ManageEvents.tsx`, `ManageNotices.tsx`, `CoursePage`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05195968645016797 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `curriculum.service.ts`, `notice.routes.ts`, `alumni.service.ts`, `notice.service.ts`, `video.routes.ts`, `app.ts`, `event.service.ts`, `admin.routes.ts`, `contact.routes.ts`, `drive.service.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `admin/alumni/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07535460992907801 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `cn`, `dependencies`, `index.ts`, `frontend/package.json`, `admin/alumni/page.tsx`, `ProgramPage.tsx`, `lucide-react`, `theme.ts`, `departmental/page.tsx`, `app/layout.tsx`, `setup/page.tsx`, `CurriculumDownloads.tsx`, `SiteFooter.tsx`, `CoursePage`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `backend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08817204301075268 - nodes in this community are weakly interconnected._
- **Should `alumni.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10588235294117647 - nodes in this community are weakly interconnected._