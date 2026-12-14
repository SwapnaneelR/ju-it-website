# Graph Report - ju-it-website  (2026-12-14)

## Corpus Check
- 207 files · ~69,079 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 1128 nodes · 2751 edges · 54 communities (52 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f276536a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- alumniCsv.ts
- lib/api/index.ts
- curriculum.service.ts
- admins/page.tsx
- backend/package.json
- SectionHeader
- compilerOptions
- compilerOptions
- production.yaml
- notice.service.ts
- departmental/page.tsx
- theme.ts
- AdminNoticeForm.tsx
- extramural/page.tsx
- ResearchTabs.tsx
- frontend/package.json
- alumni.service.ts
- scripts
- zod
- event.service.ts
- AdminNoticeForm.tsx
- theme.ts
- cn
- dependencies
- departmental/page.tsx
- lucide-react
- AppError
- contact.routes.ts
- MagazineReader.tsx
- admin/alumni/page.tsx
- NoticeBoard.tsx
- ManageNotices.tsx
- react
- faculty.routes.ts
- app.ts
- vercel.json
- VideoLectures.tsx
- AppError
- SiteNav.tsx
- home.ts
- MagazineReader.test.tsx
- next
- Announcements.tsx
- lucide-react
- admin/faculty/page.tsx
- ManageMessages.tsx
- api
- InternshipsExplorer.tsx
- eslint.config.mjs
- ManageCurriculum.tsx

## God Nodes (most connected - your core abstractions)
1. `AppError` - 60 edges
2. `cn()` - 47 edges
3. `lucide-react` - 46 edges
4. `react` - 44 edges
5. `next` - 42 edges
6. `Reveal()` - 26 edges
7. `AdminSidebar()` - 20 edges
8. `mongoose` - 19 edges
9. `AuthGuard()` - 19 edges
10. `SectionHeader()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `toPublicNotice()` --calls--> `viewUrl()`  [EXTRACTED]
  backend/src/services/notice.service.ts → backend/src/services/drive.service.ts
- `onSubmit()` --calls--> `uploadImage()`  [EXTRACTED]
  frontend/app/admin/faculty/page.tsx → frontend/lib/api/images.ts
- `PgProgramPage()` --calls--> `ProgramPage()`  [EXTRACTED]
  frontend/app/(public)/courses/pg/page.tsx → frontend/components/features/courses/ProgramPage.tsx
- `UgProgramPage()` --calls--> `ProgramPage()`  [EXTRACTED]
  frontend/app/(public)/courses/ug/page.tsx → frontend/components/features/courses/ProgramPage.tsx
- `ContactApiResponse` --references--> `PaginationMeta`  [EXTRACTED]
  frontend/lib/api/contact.ts → frontend/lib/api/notices.ts
- `EventsApiResponse` --references--> `PaginationMeta`  [EXTRACTED]
  frontend/lib/api/events.ts → frontend/lib/api/notices.ts

## Import Cycles
- None detected.

## Communities (54 total, 2 thin omitted)

### Community 1 - "alumniCsv.ts"
Cohesion: 0.27
Nodes (9): MAX_ALUMNI_IMPORT_ROWS, MIN_ALUMNI_BATCH, AlumniCsvOptions, CsvParseResult, MAX_IMPORT_ROWS, parseAlumniCsv(), parseBatch(), parseCsvMatrix() (+1 more)

### Community 2 - "lib/api/index.ts"
Cohesion: 0.06
Nodes (56): AdminLoginPage(), onSubmit(), AlumniFallback(), AlumniPage(), metadata, FacultyCard(), FacultyPage(), SkeletonCard() (+48 more)

### Community 3 - "curriculum.service.ts"
Cohesion: 0.16
Nodes (20): Curriculum, curriculumSchema, ICurriculum, Program, PROGRAMS, FILE_KEYS, assertDifferent(), assertFree() (+12 more)

### Community 4 - "admins/page.tsx"
Cohesion: 0.27
Nodes (7): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th()

### Community 5 - "backend/package.json"
Cohesion: 0.09
Nodes (30): author, description, devDependencies, supertest@^7.3.2, tsx@^4.23.15, @types/bcryptjs@^2.4.6, @types/cors@^2.8.19, @types/dotenv@^6.1.1 (+22 more)

### Community 6 - "SectionHeader"
Cohesion: 0.26
Nodes (8): metadata, PlacementsPage(), paragraphs, specs, PlacementBatchSection(), SectionHeader(), PLACEMENT_BATCHES, PlacementBatch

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
Nodes (69): app, handler(), main(), ROWS, main(), copy(), main(), main() (+61 more)

### Community 11 - "routes.test.ts"
Cohesion: 0.22
Nodes (10): DriveFile, add(), AlumniRow, auth(), createAlum(), drive, login(), postNotice() (+2 more)

### Community 12 - "departmental/page.tsx"
Cohesion: 0.16
Nodes (17): IVideoLecture, VideoLecture, videoLectureSchema, createVideo(), deleteVideo(), listVideos(), toPublicVideo(), updateVideo() (+9 more)

### Community 13 - "theme.ts"
Cohesion: 0.12
Nodes (26): Event, EVENT_CATEGORIES, EVENT_STATUSES, EventCategory, eventSchema, EventStatus, IEvent, router (+18 more)

### Community 14 - "AdminNoticeForm.tsx"
Cohesion: 0.21
Nodes (7): dotenv@^18.0.10, createFolder(), main(), openBrowser(), saveToEnv(), waitForCode(), dotenv

### Community 15 - "extramural/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, EventCard(), ExtramuralEventsPage(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 16 - "ResearchTabs.tsx"
Cohesion: 0.18
Nodes (16): metadata, ResearchPage(), PatentCard(), ProjectCard(), PublicationCard(), ResearchTabs(), Tab, TABS (+8 more)

### Community 17 - "frontend/package.json"
Cohesion: 0.09
Nodes (28): devDependencies, jsdom@^31.3.0, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @testing-library/dom@^10.4.2, @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.15 (+20 more)

### Community 18 - "alumni.service.ts"
Cohesion: 0.10
Nodes (27): Alumni, alumniSchema, IAlumni, MIN_ALUMNI_BATCH, AlumniImportResult, AlumniLike, AlumniListResult, createAlumni() (+19 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "zod"
Cohesion: 0.11
Nodes (18): dependencies, bcryptjs@^3.0.3, cors@^2.8.6, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, multer@^2.5.0, nodemailer@^10.6.6 (+10 more)

### Community 21 - "admin.routes.ts"
Cohesion: 0.18
Nodes (18): Admin, adminSchema, AdminStatus, IAdmin, toPublicAdmin(), approveAdmin(), createAdmin(), deleteAdmin() (+10 more)

### Community 22 - "event.service.ts"
Cohesion: 0.17
Nodes (12): scripts, build, curriculum:init, dev, drive:check, drive:migrate, drive:setup, fix-status (+4 more)

### Community 24 - "AdminNoticeForm.tsx"
Cohesion: 0.19
Nodes (16): AdminNoticeForm(), save(), dateFormatter, ACCEPT, AttachmentInput(), Preview(), upload(), ATTACHMENT_MAX_MB (+8 more)

### Community 25 - "theme.ts"
Cohesion: 0.19
Nodes (22): AdminLayout(), metadata, ThemeToggle(), toggle(), applyTheme(), getCurrentTheme(), getServerThemeSnapshot(), getStoredTheme() (+14 more)

### Community 26 - "cn"
Cohesion: 0.17
Nodes (17): AdminEventForm(), save(), EVENT_STATUSES, CATEGORY_FILTERS, CategoryFilter, dateFormatter, fmt(), ManageEvents() (+9 more)

### Community 27 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-icons@^5.7.0, react-pageflip@^2.0.3, lenis (+2 more)

### Community 28 - "departmental/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 29 - "lucide-react"
Cohesion: 0.21
Nodes (18): DashboardContent(), DashboardPage(), Detail(), StatCard(), AdminEventsPage(), EventsContent(), AdminMessagesPage(), MessagesContent() (+10 more)

### Community 30 - "AppError"
Cohesion: 0.14
Nodes (21): authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin(), AdminRole, router, AuthPayload (+13 more)

### Community 31 - "contact.routes.ts"
Cohesion: 0.22
Nodes (14): ContactMessage, contactMessageSchema, IContactMessage, ContactDoc, createMessage(), deleteMessage(), listMessages(), markRead() (+6 more)

### Community 32 - "MagazineReader.tsx"
Cohesion: 0.20
Nodes (14): MagazinePage(), metadata, FlipBookHandle, MagazinePage, MagazinePageProps, MagazineReader(), PageFlipController, buildMagazinePagePaths() (+6 more)

### Community 33 - "admin/alumni/page.tsx"
Cohesion: 0.15
Nodes (13): AlumniAdminPage(), AlumniContent(), handleDelete(), refresh(), AlumniModal(), Field(), ImportModal(), Radio() (+5 more)

### Community 34 - "NoticeBoard.tsx"
Cohesion: 0.22
Nodes (9): metadata, NoticesPage(), LoadingSkeleton(), NoticeBoard(), stagger, NoticeCategory, NoticeFilters(), FILTER_CATEGORIES (+1 more)

### Community 35 - "ManageNotices.tsx"
Cohesion: 0.20
Nodes (14): dateFormatter, fmt(), ManageNotices(), act(), reload(), togglePin(), Result, TABS (+6 more)

### Community 36 - "react"
Cohesion: 0.27
Nodes (4): delayClasses, RevealDelay, ClassValue, react

### Community 37 - "faculty.routes.ts"
Cohesion: 0.16
Nodes (23): Faculty, FACULTY_CATEGORIES, FacultyCategory, facultySchema, IFaculty, deleteImage(), isBlobUrl(), createFaculty() (+15 more)

### Community 38 - "app.ts"
Cohesion: 0.16
Nodes (17): createApp(), errorHandler(), notFoundHandler(), router, router, router, router, router (+9 more)

### Community 39 - "vercel.json"
Cohesion: 0.50
Nodes (3): builds, routes, version

### Community 40 - "VideoLectures.tsx"
Cohesion: 0.07
Nodes (40): InfrastructurePage(), metadata, CoursesPage(), metadata, metadata, PgProgramPage(), metadata, UgProgramPage() (+32 more)

### Community 41 - "AppError"
Cohesion: 0.42
Nodes (7): AppError, formatZodError(), validateBody(), validateObjectId(), validateQuery(), deleteAlumni(), updateAlumni()

### Community 42 - "SiteNav.tsx"
Cohesion: 0.06
Nodes (40): ClubsPage(), metadata, PublicLayout(), ClubCard(), getInitials(), batches, COURSE_MENU_LINKS, CurriculumMenu() (+32 more)

### Community 43 - "home.ts"
Cohesion: 0.14
Nodes (21): Home(), AboutDepartment(), displayLines, Hero(), HodVisionMission(), ImportantLinkButton(), ImportantLinks(), stagger (+13 more)

### Community 44 - "MagazineReader.test.tsx"
Cohesion: 0.50
Nodes (3): flipNextMock, flipPrevMock, turnToPageMock

### Community 45 - "next"
Cohesion: 0.11
Nodes (7): AdminSetupPage(), Field(), body, heading, metadata, nextConfig, next

### Community 46 - "Announcements.tsx"
Cohesion: 0.33
Nodes (7): Announcements(), dateFormatter, isNew(), Button(), ButtonVariant, variantClasses, fetchNotices()

### Community 48 - "lucide-react"
Cohesion: 0.57
Nodes (4): AdminCurriculumPage(), AdminVideosPage(), AdminPage(), lucide-react

### Community 50 - "admin/faculty/page.tsx"
Cohesion: 0.24
Nodes (8): CATEGORIES, CategoryBadge(), FacultyContent(), FacultyModal(), onSubmit(), FacultyPage(), Field(), Th()

### Community 51 - "ManageMessages.tsx"
Cohesion: 0.25
Nodes (8): dateFormatter, fmt(), ManageMessages(), del(), reload(), Result, ContactMessage, PaginationMeta

### Community 52 - "api"
Cohesion: 0.40
Nodes (3): API_BASE, ContactPage(), api

### Community 54 - "InternshipsExplorer.tsx"
Cohesion: 0.32
Nodes (7): InternshipsPage(), metadata, InternshipBatchSection(), InternshipsExplorer(), INTERNSHIP_BATCHES, InternshipBatch, InternshipRecord

### Community 55 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 56 - "ManageCurriculum.tsx"
Cohesion: 0.19
Nodes (13): DeleteButton(), ALLOWED, CurriculumForm(), save(), FileField(), fileProblem(), ManageCurriculum(), ManageVideos() (+5 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `lib/api/index.ts`, `admins/page.tsx`, `extramural/page.tsx`, `ResearchTabs.tsx`, `frontend/package.json`, `AdminNoticeForm.tsx`, `theme.ts`, `cn`, `dependencies`, `departmental/page.tsx`, `lucide-react`, `MagazineReader.tsx`, `admin/alumni/page.tsx`, `NoticeBoard.tsx`, `ManageNotices.tsx`, `VideoLectures.tsx`, `SiteNav.tsx`, `home.ts`, `MagazineReader.test.tsx`, `next`, `admin/faculty/page.tsx`, `ManageMessages.tsx`, `api`, `InternshipsExplorer.tsx`, `ManageCurriculum.tsx`?**
  _High betweenness centrality (0.169) - this node is a cross-community bridge._
- **Should `lib/api/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.056842105263157895 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `curriculum.service.ts`, `faculty.routes.ts`, `app.ts`, `notice.service.ts`, `departmental/page.tsx`, `theme.ts`, `alumni.service.ts`, `admin.routes.ts`, `AppError`, `contact.routes.ts`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `backend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08817204301075268 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `contact.routes.ts` to `curriculum.service.ts`, `backend/package.json`, `app.ts`, `faculty.routes.ts`, `AppError`, `notice.service.ts`, `routes.test.ts`, `departmental/page.tsx`, `theme.ts`, `alumni.service.ts`, `zod`, `admin.routes.ts`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
