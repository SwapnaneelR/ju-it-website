# Graph Report - ju-it-website  (2026-12-14)

## Corpus Check
- 206 files · ~68,477 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 1122 nodes · 2739 edges · 50 communities (48 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `baf18215`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- SiteFooter.tsx
- lib/api/index.ts
- admin/alumni/page.tsx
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
- auth.routes.ts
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
- Announcements.tsx
- faculty.routes.ts
- alumni.routes.ts
- vercel.json
- lucide-react
- drive.service.ts
- next
- Reveal
- admins/page.tsx
- admin/faculty/page.tsx
- ManageMessages.tsx
- api
- app/layout.tsx
- eslint.config.mjs

## God Nodes (most connected - your core abstractions)
1. `AppError` - 60 edges
2. `cn()` - 47 edges
3. `lucide-react` - 46 edges
4. `react` - 44 edges
5. `next` - 40 edges
6. `Reveal()` - 26 edges
7. `AdminSidebar()` - 20 edges
8. `mongoose` - 19 edges
9. `AuthGuard()` - 19 edges
10. `SectionHeader()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `onSubmit()` --calls--> `uploadImage()`  [EXTRACTED]
  frontend/app/admin/faculty/page.tsx → frontend/lib/api/images.ts
- `LoadedAlumni` --references--> `Alumni`  [EXTRACTED]
  frontend/components/features/alumni/AlumniBrowser.tsx → frontend/lib/api/alumni.ts
- `createApp()` --indirect_call--> `errorHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `createApp()` --indirect_call--> `notFoundHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `shutdown()` --calls--> `disconnectDB()`  [EXTRACTED]
  backend/src/server.ts → backend/src/config/db.ts

## Import Cycles
- None detected.

## Communities (50 total, 2 thin omitted)

### Community 1 - "SiteFooter.tsx"
Cohesion: 0.07
Nodes (34): ClubsPage(), metadata, PublicLayout(), ClubCard(), getInitials(), COURSE_MENU_LINKS, CurriculumMenu(), MobileCurriculumMenu() (+26 more)

### Community 2 - "lib/api/index.ts"
Cohesion: 0.11
Nodes (32): adminsApi, AdminStatus, authApi, AlumniApiResponse, AlumniImportItem, AlumniImportMode, AlumniImportPayload, AlumniImportResult (+24 more)

### Community 3 - "admin/alumni/page.tsx"
Cohesion: 0.15
Nodes (14): AlumniAdminPage(), AlumniContent(), handleDelete(), refresh(), AlumniModal(), Field(), ImportModal(), Radio() (+6 more)

### Community 4 - "MagazineReader.test.tsx"
Cohesion: 0.18
Nodes (9): flipNextMock, flipPrevMock, turnToPageMock, @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.15, @testing-library/jest-dom, @testing-library/react (+1 more)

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
Cohesion: 0.05
Nodes (79): main(), copy(), Curriculum, curriculumSchema, ICurriculum, Program, PROGRAMS, INotice (+71 more)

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
Cohesion: 0.20
Nodes (16): API_BASE, EventCard(), ExtramuralEventsPage(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 16 - "ResearchTabs.tsx"
Cohesion: 0.18
Nodes (16): metadata, ResearchPage(), PatentCard(), ProjectCard(), PublicationCard(), ResearchTabs(), Tab, TABS (+8 more)

### Community 17 - "frontend/package.json"
Cohesion: 0.11
Nodes (24): devDependencies, jsdom@^31.3.0, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @testing-library/dom@^10.4.2, @types/node@^22.20.8, @types/react@^19, @types/react-dom@^19 (+16 more)

### Community 18 - "alumni.service.ts"
Cohesion: 0.10
Nodes (27): Alumni, alumniSchema, IAlumni, MIN_ALUMNI_BATCH, AlumniImportResult, AlumniLike, AlumniListResult, createAlumni() (+19 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "zod"
Cohesion: 0.11
Nodes (18): dependencies, bcryptjs@^3.0.3, cors@^2.8.6, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, multer@^2.5.0, nodemailer@^10.6.6 (+10 more)

### Community 21 - "auth.routes.ts"
Cohesion: 0.18
Nodes (11): router, isSetupRequired(), CreateAdminInput, createAdminSchema, roleSchema, UpdateAdminInput, updateAdminSchema, LoginInput (+3 more)

### Community 22 - "event.service.ts"
Cohesion: 0.17
Nodes (12): scripts, build, curriculum:init, dev, drive:check, drive:migrate, drive:setup, fix-status (+4 more)

### Community 24 - "AdminNoticeForm.tsx"
Cohesion: 0.15
Nodes (20): AdminNoticeForm(), save(), dateFormatter, ACCEPT, AttachmentInput(), Preview(), save(), upload() (+12 more)

### Community 25 - "theme.ts"
Cohesion: 0.10
Nodes (30): AdminLayout(), metadata, InternshipsPage(), metadata, InternshipBatchSection(), InternshipsExplorer(), batches, ThemeToggle() (+22 more)

### Community 26 - "cn"
Cohesion: 0.13
Nodes (18): AdminEventForm(), save(), EVENT_STATUSES, CATEGORY_FILTERS, CategoryFilter, dateFormatter, fmt(), ManageEvents() (+10 more)

### Community 27 - "dependencies"
Cohesion: 0.17
Nodes (12): dependencies, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, react-icons@^5.7.0, react-pageflip@^2.0.3 (+4 more)

### Community 28 - "departmental/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 29 - "lucide-react"
Cohesion: 0.18
Nodes (22): AdminCurriculumPage(), DashboardContent(), DashboardPage(), Detail(), StatCard(), AdminEventsPage(), EventsContent(), AdminMessagesPage() (+14 more)

### Community 30 - "AppError"
Cohesion: 0.15
Nodes (28): authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin(), AppError, Admin, AdminRole (+20 more)

### Community 31 - "contact.routes.ts"
Cohesion: 0.20
Nodes (15): ContactMessage, contactMessageSchema, IContactMessage, router, ContactDoc, createMessage(), deleteMessage(), listMessages() (+7 more)

### Community 32 - "MagazineReader.tsx"
Cohesion: 0.20
Nodes (14): MagazinePage(), metadata, FlipBookHandle, MagazinePage, MagazinePageProps, MagazineReader(), PageFlipController, buildMagazinePagePaths() (+6 more)

### Community 33 - "AlumniBrowser.tsx"
Cohesion: 0.12
Nodes (18): AlumniFallback(), AlumniPage(), metadata, AlumniBrowser(), LoadedAlumni, LoadingSkeleton(), parseBatch(), nav (+10 more)

### Community 34 - "NoticeBoard.tsx"
Cohesion: 0.27
Nodes (7): metadata, NoticesPage(), LoadingSkeleton(), NoticeBoard(), stagger, NoticeCategory, NoticeFilters()

### Community 35 - "ManageNotices.tsx"
Cohesion: 0.17
Nodes (18): dateFormatter, fmt(), ManageNotices(), act(), reload(), togglePin(), Result, TABS (+10 more)

### Community 36 - "Announcements.tsx"
Cohesion: 0.33
Nodes (7): Announcements(), dateFormatter, isNew(), Button(), ButtonVariant, variantClasses, fetchNotices()

### Community 37 - "faculty.routes.ts"
Cohesion: 0.16
Nodes (23): Faculty, FACULTY_CATEGORIES, FacultyCategory, facultySchema, IFaculty, deleteImage(), isBlobUrl(), createFaculty() (+15 more)

### Community 38 - "alumni.routes.ts"
Cohesion: 0.36
Nodes (7): formatZodError(), validateBody(), validateObjectId(), validateQuery(), router, deleteAlumni(), updateAlumni()

### Community 39 - "vercel.json"
Cohesion: 0.50
Nodes (3): builds, routes, version

### Community 40 - "lucide-react"
Cohesion: 0.06
Nodes (55): InfrastructurePage(), metadata, CoursesPage(), metadata, metadata, PgProgramPage(), metadata, UgProgramPage() (+47 more)

### Community 41 - "drive.service.ts"
Cohesion: 0.13
Nodes (25): app, handler(), main(), ROWS, main(), main(), createApp(), connectDB() (+17 more)

### Community 45 - "next"
Cohesion: 0.18
Nodes (5): AdminLoginPage(), onSubmit(), setToken(), nextConfig, next

### Community 46 - "Reveal"
Cohesion: 0.12
Nodes (25): Home(), AboutDepartment(), paragraphs, specs, displayLines, Hero(), HodVisionMission(), ImportantLinkButton() (+17 more)

### Community 49 - "admins/page.tsx"
Cohesion: 0.27
Nodes (7): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th()

### Community 50 - "admin/faculty/page.tsx"
Cohesion: 0.24
Nodes (8): CATEGORIES, CategoryBadge(), FacultyContent(), FacultyModal(), onSubmit(), FacultyPage(), Field(), Th()

### Community 51 - "ManageMessages.tsx"
Cohesion: 0.27
Nodes (7): dateFormatter, fmt(), ManageMessages(), del(), reload(), Result, ContactMessage

### Community 52 - "api"
Cohesion: 0.18
Nodes (9): AdminSetupPage(), Field(), API_BASE, ContactPage(), FacultyCard(), FacultyPage(), SkeletonCard(), TABS (+1 more)

### Community 53 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): body, heading, metadata

### Community 55 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `cn` to `SiteFooter.tsx`, `admin/alumni/page.tsx`, `MagazineReader.test.tsx`, `extramural/page.tsx`, `ResearchTabs.tsx`, `frontend/package.json`, `AdminNoticeForm.tsx`, `theme.ts`, `dependencies`, `departmental/page.tsx`, `lucide-react`, `MagazineReader.tsx`, `AlumniBrowser.tsx`, `NoticeBoard.tsx`, `ManageNotices.tsx`, `lucide-react`, `next`, `Reveal`, `admins/page.tsx`, `admin/faculty/page.tsx`, `ManageMessages.tsx`, `api`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `SiteFooter.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07207792207792207 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `contact.routes.ts` to `backend/package.json`, `alumni.routes.ts`, `faculty.routes.ts`, `drive.service.ts`, `notice.service.ts`, `routes.test.ts`, `departmental/page.tsx`, `theme.ts`, `alumni.service.ts`, `zod`, `AppError`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `lib/api/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11074197120708748 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `faculty.routes.ts`, `alumni.routes.ts`, `drive.service.ts`, `notice.service.ts`, `departmental/page.tsx`, `theme.ts`, `alumni.service.ts`, `contact.routes.ts`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `backend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08817204301075268 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._