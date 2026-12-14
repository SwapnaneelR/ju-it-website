# Graph Report - ju-it-website  (2026-12-14)

## Corpus Check
- 207 files · ~68,921 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 1126 nodes · 2751 edges · 61 communities (58 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0e7d5e3a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- SiteNav.tsx
- lib/api/index.ts
- curriculum.service.ts
- MagazineReader.test.tsx
- backend/package.json
- SectionHeader
- compilerOptions
- compilerOptions
- production.yaml
- notice.service.ts
- routes.test.ts
- departmental/page.tsx
- theme.ts
- AdminNoticeForm.tsx
- extramural/page.tsx
- ResearchTabs.tsx
- frontend/package.json
- alumni.service.ts
- scripts
- zod
- admin.routes.ts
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
- cn
- faculty.routes.ts
- app.ts
- vercel.json
- react
- drive.service.ts
- SiteNav
- home.ts
- courses/page.tsx
- next
- Reveal
- upload.service.ts
- lucide-react
- drive.service.ts
- admin/faculty/page.tsx
- ManageMessages.tsx
- api
- app/layout.tsx
- InternshipsExplorer.tsx
- eslint.config.mjs
- ManageCurriculum.tsx
- CurriculumDownloads.tsx
- CurriculumMenu.tsx
- (public)/faculty/page.tsx
- @vitejs/plugin-react

## God Nodes (most connected - your core abstractions)
1. `AppError` - 60 edges
2. `cn()` - 47 edges
3. `lucide-react` - 46 edges
4. `react` - 44 edges
5. `next` - 41 edges
6. `Reveal()` - 26 edges
7. `AdminSidebar()` - 20 edges
8. `AuthGuard()` - 19 edges
9. `mongoose` - 19 edges
10. `SectionHeader()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `onSubmit()` --calls--> `uploadImage()`  [EXTRACTED]
  frontend/app/admin/faculty/page.tsx → frontend/lib/api/images.ts
- `Home()` --calls--> `ImportantLinks()`  [EXTRACTED]
  frontend/app/(public)/page.tsx → frontend/components/features/home/ImportantLinks.tsx
- `EventsApiResponse` --references--> `PaginationMeta`  [EXTRACTED]
  frontend/lib/api/events.ts → frontend/lib/api/notices.ts
- `Result` --references--> `PaginationMeta`  [EXTRACTED]
  frontend/components/admin/ManageEvents.tsx → frontend/lib/api/notices.ts
- `Result` --references--> `PaginationMeta`  [EXTRACTED]
  frontend/components/admin/ManageNotices.tsx → frontend/lib/api/notices.ts

## Import Cycles
- None detected.

## Communities (61 total, 3 thin omitted)

### Community 1 - "SiteNav.tsx"
Cohesion: 0.19
Nodes (14): quickLinks, SiteFooter(), socialHoverClasses, eventsLinks, facultyLink, navItems, researchLink, studentsCornerLinks (+6 more)

### Community 2 - "lib/api/index.ts"
Cohesion: 0.10
Nodes (32): adminsApi, AdminStatus, authApi, alumniApi, AlumniApiResponse, AlumniImportItem, AlumniImportMode, AlumniImportPayload (+24 more)

### Community 3 - "curriculum.service.ts"
Cohesion: 0.14
Nodes (23): Curriculum, curriculumSchema, ICurriculum, Program, PROGRAMS, FILE_KEYS, router, assertDifferent() (+15 more)

### Community 4 - "MagazineReader.test.tsx"
Cohesion: 0.22
Nodes (7): batches, @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.15, @testing-library/jest-dom, @testing-library/react, @testing-library/user-event

### Community 5 - "backend/package.json"
Cohesion: 0.09
Nodes (30): author, description, devDependencies, supertest@^7.3.2, tsx@^4.23.15, @types/bcryptjs@^2.4.6, @types/cors@^2.8.19, @types/dotenv@^6.1.1 (+22 more)

### Community 6 - "SectionHeader"
Cohesion: 0.33
Nodes (6): metadata, PlacementsPage(), PlacementBatchSection(), SectionHeader(), PLACEMENT_BATCHES, PlacementBatch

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
Nodes (32): viewUrl(), ATTACHMENT_BASE_URL, buildPagination(), computeExpiresAt(), createNotice(), deleteNotice(), getPublishedById(), listArchived() (+24 more)

### Community 11 - "routes.test.ts"
Cohesion: 0.22
Nodes (10): DriveFile, add(), AlumniRow, auth(), createAlum(), drive, login(), postNotice() (+2 more)

### Community 12 - "departmental/page.tsx"
Cohesion: 0.15
Nodes (18): IVideoLecture, VideoLecture, videoLectureSchema, router, createVideo(), deleteVideo(), listVideos(), toPublicVideo() (+10 more)

### Community 13 - "theme.ts"
Cohesion: 0.12
Nodes (26): Event, EVENT_CATEGORIES, EVENT_STATUSES, EventCategory, eventSchema, EventStatus, IEvent, router (+18 more)

### Community 14 - "AdminNoticeForm.tsx"
Cohesion: 0.21
Nodes (7): dotenv@^18.0.10, createFolder(), main(), openBrowser(), saveToEnv(), waitForCode(), dotenv

### Community 15 - "extramural/page.tsx"
Cohesion: 0.18
Nodes (17): API_BASE, EventCard(), ExtramuralEventsPage(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+9 more)

### Community 16 - "ResearchTabs.tsx"
Cohesion: 0.18
Nodes (16): metadata, ResearchPage(), PatentCard(), ProjectCard(), PublicationCard(), ResearchTabs(), Tab, TABS (+8 more)

### Community 17 - "frontend/package.json"
Cohesion: 0.12
Nodes (22): devDependencies, jsdom@^31.3.0, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @testing-library/dom@^10.4.2, @types/node@^22.20.8, @types/react@^19, @types/react-dom@^19 (+14 more)

### Community 18 - "alumni.service.ts"
Cohesion: 0.11
Nodes (29): Alumni, alumniSchema, IAlumni, MIN_ALUMNI_BATCH, AlumniImportResult, AlumniLike, AlumniListResult, createAlumni() (+21 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "zod"
Cohesion: 0.11
Nodes (18): dependencies, bcryptjs@^3.0.3, cors@^2.8.6, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, multer@^2.5.0, nodemailer@^10.6.6 (+10 more)

### Community 21 - "admin.routes.ts"
Cohesion: 0.19
Nodes (17): Admin, adminSchema, AdminStatus, IAdmin, toPublicAdmin(), approveAdmin(), createAdmin(), deleteAdmin() (+9 more)

### Community 22 - "event.service.ts"
Cohesion: 0.17
Nodes (12): scripts, build, curriculum:init, dev, drive:check, drive:migrate, drive:setup, fix-status (+4 more)

### Community 24 - "AdminNoticeForm.tsx"
Cohesion: 0.14
Nodes (21): AdminNoticeForm(), save(), dateFormatter, ACCEPT, AttachmentInput(), Preview(), save(), upload() (+13 more)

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
Cohesion: 0.14
Nodes (25): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th(), DashboardContent() (+17 more)

### Community 30 - "AppError"
Cohesion: 0.16
Nodes (21): authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin(), AppError, AdminRole, AuthPayload (+13 more)

### Community 31 - "contact.routes.ts"
Cohesion: 0.17
Nodes (18): formatZodError(), validateBody(), validateObjectId(), validateQuery(), ContactMessage, contactMessageSchema, IContactMessage, ContactDoc (+10 more)

### Community 32 - "MagazineReader.tsx"
Cohesion: 0.16
Nodes (17): MagazinePage(), metadata, FlipBookHandle, MagazinePage, MagazinePageProps, MagazineReader(), PageFlipController, flipNextMock (+9 more)

### Community 33 - "AlumniBrowser.tsx"
Cohesion: 0.07
Nodes (31): AlumniAdminPage(), AlumniContent(), handleDelete(), refresh(), AlumniModal(), Field(), ImportModal(), Radio() (+23 more)

### Community 34 - "NoticeBoard.tsx"
Cohesion: 0.33
Nodes (6): metadata, NoticesPage(), LoadingSkeleton(), NoticeBoard(), stagger, NoticeFilters()

### Community 35 - "ManageNotices.tsx"
Cohesion: 0.16
Nodes (19): dateFormatter, fmt(), ManageNotices(), act(), reload(), togglePin(), Result, TABS (+11 more)

### Community 36 - "cn"
Cohesion: 0.15
Nodes (17): metadata, PgProgramPage(), metadata, UgProgramPage(), ProgramPage(), Statements(), Timeline(), Accordion() (+9 more)

### Community 37 - "faculty.routes.ts"
Cohesion: 0.15
Nodes (24): Faculty, FACULTY_CATEGORIES, FacultyCategory, facultySchema, IFaculty, router, deleteImage(), isBlobUrl() (+16 more)

### Community 38 - "app.ts"
Cohesion: 0.18
Nodes (14): createApp(), errorHandler(), notFoundHandler(), router, router, router, router, router (+6 more)

### Community 39 - "vercel.json"
Cohesion: 0.50
Nodes (3): builds, routes, version

### Community 40 - "react"
Cohesion: 0.19
Nodes (13): metadata, VideoLecturesPage(), VideoLectures(), VideoPlayer(), Thumbnail(), VideoRail(), VIDEO_SUBJECTS, VideoLecture (+5 more)

### Community 41 - "drive.service.ts"
Cohesion: 0.17
Nodes (15): app, handler(), main(), ROWS, main(), main(), connectDB(), disconnectDB() (+7 more)

### Community 42 - "SiteNav"
Cohesion: 0.17
Nodes (11): PublicLayout(), SiteNav(), renderNav(), SmoothScroll(), SmoothScrollInstance, renderSmoothScroll(), state, UIContext (+3 more)

### Community 43 - "home.ts"
Cohesion: 0.17
Nodes (13): ImportantLinkButton(), ImportantLinks(), stagger, Announcement, announcements, hodMessage, HodMessageContent, ImportantLink (+5 more)

### Community 44 - "courses/page.tsx"
Cohesion: 0.23
Nodes (10): InfrastructurePage(), metadata, CoursesPage(), metadata, CoursePage(), EquipmentTable(), InfrastructureTables(), Equipment (+2 more)

### Community 45 - "next"
Cohesion: 0.16
Nodes (8): ClubsPage(), metadata, ClubCard(), getInitials(), Club, CLUBS, nextConfig, next

### Community 46 - "Reveal"
Cohesion: 0.17
Nodes (17): Home(), AboutDepartment(), paragraphs, specs, Announcements(), dateFormatter, isNew(), displayLines (+9 more)

### Community 47 - "upload.service.ts"
Cohesion: 0.20
Nodes (11): INotice, Notice, NOTICE_STATUSES, noticeSchema, NoticeStatus, discardUpload(), isInUse(), parseOrDiscard() (+3 more)

### Community 48 - "lucide-react"
Cohesion: 0.23
Nodes (7): AdminCurriculumPage(), AdminVideosPage(), AdminPage(), ManageCurriculum(), ManageVideos(), VideoForm(), lucide-react

### Community 49 - "drive.service.ts"
Cohesion: 0.35
Nodes (11): main(), copy(), accessToken(), call(), createUploadSession(), downloadUrl(), expectOk(), getFile() (+3 more)

### Community 50 - "admin/faculty/page.tsx"
Cohesion: 0.24
Nodes (8): CATEGORIES, CategoryBadge(), FacultyContent(), FacultyModal(), onSubmit(), FacultyPage(), Field(), Th()

### Community 51 - "ManageMessages.tsx"
Cohesion: 0.21
Nodes (10): dateFormatter, fmt(), ManageMessages(), del(), reload(), Result, contactApi, ContactApiResponse (+2 more)

### Community 52 - "api"
Cohesion: 0.19
Nodes (8): AdminLoginPage(), onSubmit(), AdminSetupPage(), Field(), API_BASE, ContactPage(), api, setToken()

### Community 53 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): body, heading, metadata

### Community 54 - "InternshipsExplorer.tsx"
Cohesion: 0.32
Nodes (7): InternshipsPage(), metadata, InternshipBatchSection(), InternshipsExplorer(), INTERNSHIP_BATCHES, InternshipBatch, InternshipRecord

### Community 55 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 56 - "ManageCurriculum.tsx"
Cohesion: 0.38
Nodes (8): DeleteButton(), ALLOWED, CurriculumForm(), FileField(), actionClass, inputClass, labelClass, primaryClass

### Community 57 - "CurriculumDownloads.tsx"
Cohesion: 0.42
Nodes (7): CurrentCurriculum(), CurriculumDownloads(), DownloadButton(), GROUPS, YearTable(), curriculumApi, useList()

### Community 58 - "CurriculumMenu.tsx"
Cohesion: 0.36
Nodes (5): COURSE_MENU_LINKS, CurriculumMenu(), MobileCurriculumMenu(), expectedLabels, COURSE_LINKS

### Community 59 - "(public)/faculty/page.tsx"
Cohesion: 0.60
Nodes (4): FacultyCard(), FacultyPage(), SkeletonCard(), TABS

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `SiteNav.tsx`, `extramural/page.tsx`, `ResearchTabs.tsx`, `frontend/package.json`, `AdminNoticeForm.tsx`, `theme.ts`, `cn`, `dependencies`, `departmental/page.tsx`, `lucide-react`, `MagazineReader.tsx`, `AlumniBrowser.tsx`, `NoticeBoard.tsx`, `ManageNotices.tsx`, `cn`, `SiteNav`, `Reveal`, `admin/faculty/page.tsx`, `ManageMessages.tsx`, `api`, `InternshipsExplorer.tsx`, `ManageCurriculum.tsx`, `CurriculumDownloads.tsx`, `CurriculumMenu.tsx`, `(public)/faculty/page.tsx`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `lib/api/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10359408033826638 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `SiteNav.tsx`, `SectionHeader`, `ResearchTabs.tsx`, `frontend/package.json`, `theme.ts`, `dependencies`, `lucide-react`, `MagazineReader.tsx`, `AlumniBrowser.tsx`, `NoticeBoard.tsx`, `cn`, `react`, `SiteNav`, `home.ts`, `courses/page.tsx`, `Reveal`, `lucide-react`, `api`, `app/layout.tsx`, `InternshipsExplorer.tsx`, `CurriculumDownloads.tsx`, `CurriculumMenu.tsx`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `curriculum.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1396011396011396 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `curriculum.service.ts`, `faculty.routes.ts`, `app.ts`, `notice.service.ts`, `departmental/page.tsx`, `theme.ts`, `upload.service.ts`, `drive.service.ts`, `alumni.service.ts`, `admin.routes.ts`, `contact.routes.ts`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `backend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08817204301075268 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._