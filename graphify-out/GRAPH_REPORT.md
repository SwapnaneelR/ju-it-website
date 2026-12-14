# Graph Report - ju-it-website  (2026-12-14)

## Corpus Check
- 207 files · ~69,079 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 1129 nodes · 2756 edges · 48 communities (46 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a22ac7a3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- lib/api/index.ts
- curriculum.service.ts
- MagazineReader.test.tsx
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
- AlumniBrowser.tsx
- NoticeBoard.tsx
- ManageNotices.tsx
- SectionHeader
- faculty.routes.ts
- app.ts
- vercel.json
- VideoLectures.tsx
- drive.service.ts
- next
- home.ts
- Reveal
- drive.service.ts
- login/page.tsx
- InternshipsExplorer.tsx
- eslint.config.mjs
- ManageCurriculum.tsx
- (public)/faculty/page.tsx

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
- `createApp()` --indirect_call--> `errorHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `createApp()` --indirect_call--> `notFoundHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `start()` --calls--> `createApp()`  [EXTRACTED]
  backend/src/server.ts → backend/src/app.ts

## Import Cycles
- None detected.

## Communities (48 total, 2 thin omitted)

### Community 2 - "lib/api/index.ts"
Cohesion: 0.10
Nodes (37): dateFormatter, Result, Result, adminsApi, AdminStatus, authApi, AlumniApiResponse, AlumniImportItem (+29 more)

### Community 3 - "curriculum.service.ts"
Cohesion: 0.14
Nodes (27): Curriculum, curriculumSchema, ICurriculum, Program, PROGRAMS, FILE_KEYS, assertDifferent(), assertFree() (+19 more)

### Community 4 - "MagazineReader.test.tsx"
Cohesion: 0.14
Nodes (12): batches, flipNextMock, flipPrevMock, turnToPageMock, @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.15, @vitejs/plugin-react@^6.3.1 (+4 more)

### Community 5 - "backend/package.json"
Cohesion: 0.09
Nodes (30): author, description, devDependencies, supertest@^7.3.2, tsx@^4.23.15, @types/bcryptjs@^2.4.6, @types/cors@^2.8.19, @types/dotenv@^6.1.1 (+22 more)

### Community 6 - "SectionHeader"
Cohesion: 0.39
Nodes (5): metadata, PlacementsPage(), PlacementBatchSection(), PLACEMENT_BATCHES, PlacementBatch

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
Nodes (36): INotice, Notice, NOTICE_STATUSES, noticeSchema, NoticeStatus, ATTACHMENT_BASE_URL, buildPagination(), computeExpiresAt() (+28 more)

### Community 12 - "departmental/page.tsx"
Cohesion: 0.08
Nodes (29): IVideoLecture, VideoLecture, videoLectureSchema, router, DriveFile, createVideo(), deleteVideo(), listVideos() (+21 more)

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
Cohesion: 0.12
Nodes (22): devDependencies, jsdom@^31.3.0, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @testing-library/dom@^10.4.2, @types/node@^22.20.8, @types/react@^19, @types/react-dom@^19 (+14 more)

### Community 18 - "alumni.service.ts"
Cohesion: 0.11
Nodes (30): Alumni, alumniSchema, IAlumni, MIN_ALUMNI_BATCH, router, AlumniImportResult, AlumniLike, AlumniListResult (+22 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "zod"
Cohesion: 0.11
Nodes (18): dependencies, bcryptjs@^3.0.3, cors@^2.8.6, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, multer@^2.5.0, nodemailer@^10.6.6 (+10 more)

### Community 22 - "event.service.ts"
Cohesion: 0.17
Nodes (12): scripts, build, curriculum:init, dev, drive:check, drive:migrate, drive:setup, fix-status (+4 more)

### Community 24 - "AdminNoticeForm.tsx"
Cohesion: 0.17
Nodes (18): AdminNoticeForm(), save(), dateFormatter, ACCEPT, AttachmentInput(), Preview(), save(), upload() (+10 more)

### Community 25 - "theme.ts"
Cohesion: 0.17
Nodes (22): AdminLayout(), metadata, ThemeToggle(), toggle(), applyTheme(), getCurrentTheme(), getServerThemeSnapshot(), getStoredTheme() (+14 more)

### Community 26 - "cn"
Cohesion: 0.19
Nodes (13): AdminEventForm(), save(), EVENT_STATUSES, CATEGORY_FILTERS, CategoryFilter, dateFormatter, fmt(), ManageEvents() (+5 more)

### Community 27 - "dependencies"
Cohesion: 0.17
Nodes (12): dependencies, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, react-icons@^5.7.0, react-pageflip@^2.0.3 (+4 more)

### Community 28 - "departmental/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 29 - "lucide-react"
Cohesion: 0.07
Nodes (42): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th(), AdminCurriculumPage() (+34 more)

### Community 30 - "AppError"
Cohesion: 0.09
Nodes (39): authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin(), Admin, AdminRole, adminSchema (+31 more)

### Community 31 - "contact.routes.ts"
Cohesion: 0.17
Nodes (19): AppError, formatZodError(), validateBody(), validateObjectId(), validateQuery(), ContactMessage, contactMessageSchema, IContactMessage (+11 more)

### Community 32 - "MagazineReader.tsx"
Cohesion: 0.20
Nodes (14): MagazinePage(), metadata, FlipBookHandle, MagazinePage, MagazinePageProps, MagazineReader(), PageFlipController, buildMagazinePagePaths() (+6 more)

### Community 33 - "AlumniBrowser.tsx"
Cohesion: 0.08
Nodes (32): AlumniAdminPage(), AlumniContent(), handleDelete(), refresh(), AlumniModal(), Field(), ImportModal(), Radio() (+24 more)

### Community 34 - "NoticeBoard.tsx"
Cohesion: 0.21
Nodes (10): metadata, NoticesPage(), LoadingSkeleton(), NoticeBoard(), stagger, NoticeCategory, NoticeFilters(), FILTER_CATEGORIES (+2 more)

### Community 35 - "ManageNotices.tsx"
Cohesion: 0.13
Nodes (21): dateFormatter, fmt(), ManageNotices(), act(), reload(), togglePin(), TABS, AttachmentModal() (+13 more)

### Community 36 - "SectionHeader"
Cohesion: 0.31
Nodes (7): Announcements(), dateFormatter, isNew(), Button(), ButtonVariant, variantClasses, SectionHeader()

### Community 37 - "faculty.routes.ts"
Cohesion: 0.13
Nodes (27): Faculty, FACULTY_CATEGORIES, FacultyCategory, facultySchema, IFaculty, router, deleteImage(), isBlobUrl() (+19 more)

### Community 38 - "app.ts"
Cohesion: 0.21
Nodes (13): createApp(), errorHandler(), notFoundHandler(), router, router, router, upload, router (+5 more)

### Community 39 - "vercel.json"
Cohesion: 0.50
Nodes (3): builds, routes, version

### Community 40 - "VideoLectures.tsx"
Cohesion: 0.07
Nodes (43): InfrastructurePage(), metadata, CoursesPage(), metadata, metadata, PgProgramPage(), metadata, UgProgramPage() (+35 more)

### Community 41 - "drive.service.ts"
Cohesion: 0.18
Nodes (14): app, handler(), main(), ROWS, main(), main(), connectDB(), disconnectDB() (+6 more)

### Community 42 - "next"
Cohesion: 0.05
Nodes (41): body, heading, metadata, ClubsPage(), metadata, PublicLayout(), ClubCard(), getInitials() (+33 more)

### Community 43 - "home.ts"
Cohesion: 0.19
Nodes (11): ImportantLinkButton(), stagger, Announcement, announcements, hodMessage, HodMessageContent, ImportantLink, importantLinks (+3 more)

### Community 46 - "Reveal"
Cohesion: 0.23
Nodes (12): Home(), AboutDepartment(), paragraphs, specs, displayLines, Hero(), HodVisionMission(), ImportantLinks() (+4 more)

### Community 49 - "drive.service.ts"
Cohesion: 0.30
Nodes (12): main(), copy(), url(), accessToken(), call(), createUploadSession(), downloadUrl(), expectOk() (+4 more)

### Community 52 - "login/page.tsx"
Cohesion: 0.83
Nodes (3): AdminLoginPage(), onSubmit(), setToken()

### Community 54 - "InternshipsExplorer.tsx"
Cohesion: 0.32
Nodes (7): InternshipsPage(), metadata, InternshipBatchSection(), InternshipsExplorer(), INTERNSHIP_BATCHES, InternshipBatch, InternshipRecord

### Community 55 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 56 - "ManageCurriculum.tsx"
Cohesion: 0.18
Nodes (14): AdminSetupPage(), Field(), API_BASE, ContactPage(), DeleteButton(), ALLOWED, CurriculumForm(), FileField() (+6 more)

### Community 59 - "(public)/faculty/page.tsx"
Cohesion: 0.27
Nodes (8): FacultyCard(), FacultyPage(), SkeletonCard(), TABS, Faculty, facultyApi, FacultyCategory, FacultyInput

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `ManageNotices.tsx` to `lib/api/index.ts`, `MagazineReader.test.tsx`, `extramural/page.tsx`, `ResearchTabs.tsx`, `frontend/package.json`, `AdminNoticeForm.tsx`, `theme.ts`, `cn`, `dependencies`, `departmental/page.tsx`, `lucide-react`, `MagazineReader.tsx`, `AlumniBrowser.tsx`, `NoticeBoard.tsx`, `VideoLectures.tsx`, `next`, `Reveal`, `login/page.tsx`, `InternshipsExplorer.tsx`, `ManageCurriculum.tsx`, `(public)/faculty/page.tsx`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **Should `lib/api/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09608843537414966 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `MagazineReader.tsx`, `AlumniBrowser.tsx`, `NoticeBoard.tsx`, `ManageNotices.tsx`, `SectionHeader`, `SectionHeader`, `VideoLectures.tsx`, `home.ts`, `Reveal`, `ResearchTabs.tsx`, `frontend/package.json`, `login/page.tsx`, `InternshipsExplorer.tsx`, `ManageCurriculum.tsx`, `theme.ts`, `dependencies`, `lucide-react`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Should `curriculum.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13825757575757575 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `contact.routes.ts` to `curriculum.service.ts`, `faculty.routes.ts`, `app.ts`, `notice.service.ts`, `departmental/page.tsx`, `theme.ts`, `drive.service.ts`, `alumni.service.ts`, `AppError`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `MagazineReader.test.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13970588235294118 - nodes in this community are weakly interconnected._
- **Should `backend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08817204301075268 - nodes in this community are weakly interconnected._