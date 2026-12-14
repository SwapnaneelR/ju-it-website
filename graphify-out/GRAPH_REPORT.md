# Graph Report - ju-it-website  (2026-12-14)

## Corpus Check
- 208 files · ~69,467 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 1130 nodes · 2760 edges · 64 communities (60 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cf20815f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- SiteNav
- lib/api/index.ts
- cn
- @testing-library/react
- backend/package.json
- SectionHeader
- compilerOptions
- compilerOptions
- production.yaml
- notice.service.ts
- auth.service.ts
- departmental/page.tsx
- theme.ts
- AdminNoticeForm.tsx
- extramural/page.tsx
- upload.service.ts
- devDependencies
- alumni.service.ts
- scripts
- zod
- app.ts
- event.service.ts
- AdminNoticeForm.tsx
- theme.ts
- ManageEvents.tsx
- InternshipsExplorer.tsx
- departmental/page.tsx
- lucide-react
- AppError
- contact.routes.ts
- MagazineReader.tsx
- AlumniBrowser.tsx
- NoticeBoard.tsx
- admin/alumni/page.tsx
- cn
- faculty.routes.ts
- VideoLectures.tsx
- SiteNav.tsx
- CoursePage
- drive.service.ts
- home.ts
- (public)/faculty/page.tsx
- drive.service.ts
- next
- Reveal
- drive-migrate.ts
- notice.routes.ts
- admins/page.tsx
- admin/faculty/page.tsx
- lucide-react
- lucide-react
- ManageCurriculum.tsx
- SiteFooter.tsx
- eslint.config.mjs
- dependencies
- CurriculumMenu.tsx
- clubs/page.tsx
- CurriculumDownloads.tsx
- frontend/package.json
- vercel.json
- @vitejs/plugin-react
- @testing-library/user-event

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
- `toPublicNotice()` --calls--> `viewUrl()`  [EXTRACTED]
  backend/src/services/notice.service.ts → backend/src/services/drive.service.ts
- `LoadedAlumni` --references--> `Alumni`  [EXTRACTED]
  frontend/components/features/alumni/AlumniBrowser.tsx → frontend/lib/api/alumni.ts
- `createApp()` --indirect_call--> `errorHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `createApp()` --indirect_call--> `notFoundHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `start()` --calls--> `createApp()`  [EXTRACTED]
  backend/src/server.ts → backend/src/app.ts

## Import Cycles
- None detected.

## Communities (64 total, 4 thin omitted)

### Community 1 - "SiteNav"
Cohesion: 0.20
Nodes (9): PublicLayout(), SiteNav(), renderNav(), SmoothScroll(), SmoothScrollInstance, UIContext, UIContextValue, UIProvider() (+1 more)

### Community 2 - "lib/api/index.ts"
Cohesion: 0.10
Nodes (35): Result, Result, adminsApi, AdminStatus, authApi, AlumniApiResponse, AlumniImportItem, AlumniImportMode (+27 more)

### Community 3 - "cn"
Cohesion: 0.21
Nodes (12): metadata, PgProgramPage(), metadata, UgProgramPage(), ProgramPage(), Statements(), Timeline(), Accordion() (+4 more)

### Community 4 - "@testing-library/react"
Cohesion: 0.40
Nodes (4): @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @testing-library/jest-dom, @testing-library/react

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
Cohesion: 0.17
Nodes (24): ATTACHMENT_BASE_URL, buildPagination(), computeExpiresAt(), createNotice(), deleteNotice(), getPublishedById(), listArchived(), listForAdmin() (+16 more)

### Community 11 - "auth.service.ts"
Cohesion: 0.17
Nodes (17): authenticate(), Express, Request, AdminRole, AuthPayload, getAdminProfile(), isAuthPayload(), isSetupRequired() (+9 more)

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

### Community 16 - "upload.service.ts"
Cohesion: 0.13
Nodes (25): Curriculum, curriculumSchema, ICurriculum, Program, PROGRAMS, FILE_KEYS, assertDifferent(), assertFree() (+17 more)

### Community 17 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, jsdom@^31.3.0, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @testing-library/dom@^10.4.2, @types/react@^19, @types/react-dom@^19, jsdom (+5 more)

### Community 18 - "alumni.service.ts"
Cohesion: 0.11
Nodes (29): Alumni, alumniSchema, IAlumni, MIN_ALUMNI_BATCH, AlumniImportResult, AlumniLike, AlumniListResult, createAlumni() (+21 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "zod"
Cohesion: 0.11
Nodes (18): dependencies, bcryptjs@^3.0.3, cors@^2.8.6, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, multer@^2.5.0, nodemailer@^10.6.6 (+10 more)

### Community 21 - "app.ts"
Cohesion: 0.16
Nodes (17): createApp(), errorHandler(), notFoundHandler(), router, router, router, router, router (+9 more)

### Community 22 - "event.service.ts"
Cohesion: 0.15
Nodes (13): scripts, build, curriculum:init, dev, drive:check, drive:migrate, drive:setup, faculty:import (+5 more)

### Community 24 - "AdminNoticeForm.tsx"
Cohesion: 0.08
Nodes (36): AdminNoticeForm(), save(), dateFormatter, ACCEPT, AttachmentInput(), Preview(), save(), upload() (+28 more)

### Community 25 - "theme.ts"
Cohesion: 0.10
Nodes (32): DriveFile, add(), AlumniRow, auth(), createAlum(), drive, login(), postNotice() (+24 more)

### Community 26 - "ManageEvents.tsx"
Cohesion: 0.18
Nodes (14): onSubmit(), AdminEventForm(), save(), EVENT_STATUSES, CATEGORY_FILTERS, CategoryFilter, dateFormatter, fmt() (+6 more)

### Community 27 - "InternshipsExplorer.tsx"
Cohesion: 0.23
Nodes (9): InternshipsPage(), metadata, InternshipBatchSection(), InternshipsExplorer(), batches, SectionHeader(), INTERNSHIP_BATCHES, InternshipBatch (+1 more)

### Community 28 - "departmental/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 29 - "lucide-react"
Cohesion: 0.15
Nodes (22): DashboardContent(), DashboardPage(), Detail(), StatCard(), AdminEventsPage(), EventsContent(), AdminMessagesPage(), MessagesContent() (+14 more)

### Community 30 - "AppError"
Cohesion: 0.16
Nodes (22): getAuthPayload(), requireSuperAdmin(), AppError, validateObjectId(), Admin, adminSchema, AdminStatus, IAdmin (+14 more)

### Community 31 - "contact.routes.ts"
Cohesion: 0.17
Nodes (18): formatZodError(), validateBody(), validateQuery(), ContactMessage, contactMessageSchema, IContactMessage, ContactDoc, createMessage() (+10 more)

### Community 32 - "MagazineReader.tsx"
Cohesion: 0.16
Nodes (17): MagazinePage(), metadata, FlipBookHandle, MagazinePage, MagazinePageProps, MagazineReader(), PageFlipController, flipNextMock (+9 more)

### Community 33 - "AlumniBrowser.tsx"
Cohesion: 0.12
Nodes (18): AlumniFallback(), AlumniPage(), metadata, AlumniBrowser(), LoadedAlumni, LoadingSkeleton(), parseBatch(), nav (+10 more)

### Community 34 - "NoticeBoard.tsx"
Cohesion: 0.33
Nodes (6): metadata, NoticesPage(), LoadingSkeleton(), NoticeBoard(), stagger, NoticeFilters()

### Community 35 - "admin/alumni/page.tsx"
Cohesion: 0.15
Nodes (14): AlumniAdminPage(), AlumniContent(), handleDelete(), refresh(), AlumniModal(), Field(), ImportModal(), Radio() (+6 more)

### Community 36 - "cn"
Cohesion: 0.19
Nodes (17): metadata, ResearchPage(), PatentCard(), ProjectCard(), PublicationCard(), ResearchTabs(), Tab, TABS (+9 more)

### Community 37 - "faculty.routes.ts"
Cohesion: 0.14
Nodes (26): Faculty, FACULTY_CATEGORIES, FacultyCategory, facultySchema, IFaculty, deleteImage(), isBlobUrl(), createFaculty() (+18 more)

### Community 38 - "VideoLectures.tsx"
Cohesion: 0.23
Nodes (11): VideoPlayer(), Thumbnail(), VideoRail(), VIDEO_SUBJECTS, VideoInput, VideoLecture, videosApi, dateFormatter (+3 more)

### Community 39 - "SiteNav.tsx"
Cohesion: 0.24
Nodes (7): eventsLinks, facultyLink, navItems, researchLink, studentsCornerLinks, Logo(), ClassValue

### Community 40 - "CoursePage"
Cohesion: 0.20
Nodes (12): InfrastructurePage(), metadata, CoursesPage(), metadata, VideoLecturesPage(), CoursePage(), EquipmentTable(), InfrastructureTables() (+4 more)

### Community 41 - "drive.service.ts"
Cohesion: 0.20
Nodes (14): app, handler(), main(), ROWS, main(), main(), main(), connectDB() (+6 more)

### Community 42 - "home.ts"
Cohesion: 0.17
Nodes (13): ImportantLinkButton(), ImportantLinks(), stagger, Announcement, announcements, hodMessage, HodMessageContent, ImportantLink (+5 more)

### Community 43 - "(public)/faculty/page.tsx"
Cohesion: 0.60
Nodes (4): FacultyCard(), FacultyPage(), SkeletonCard(), TABS

### Community 44 - "drive.service.ts"
Cohesion: 0.31
Nodes (12): main(), copy(), copyToDrive(), accessToken(), call(), createUploadSession(), downloadUrl(), expectOk() (+4 more)

### Community 45 - "next"
Cohesion: 0.11
Nodes (7): body, heading, metadata, ButtonVariant, variantClasses, nextConfig, next

### Community 46 - "Reveal"
Cohesion: 0.17
Nodes (17): Home(), AboutDepartment(), paragraphs, specs, Announcements(), dateFormatter, isNew(), displayLines (+9 more)

### Community 47 - "drive-migrate.ts"
Cohesion: 0.25
Nodes (6): INotice, Notice, NOTICE_STATUSES, noticeSchema, NoticeStatus, UPLOADS_DIR

### Community 48 - "notice.routes.ts"
Cohesion: 0.24
Nodes (10): CreateNoticeInput, createNoticeSchema, driveFileId, ManageQueryInput, manageQuerySchema, NoticeQueryInput, noticeQuerySchema, UpdateNoticeInput (+2 more)

### Community 49 - "admins/page.tsx"
Cohesion: 0.27
Nodes (7): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th()

### Community 50 - "admin/faculty/page.tsx"
Cohesion: 0.17
Nodes (11): CATEGORIES, CategoryBadge(), FacultyContent(), FacultyModal(), FacultyPage(), Field(), Th(), Faculty (+3 more)

### Community 51 - "lucide-react"
Cohesion: 0.23
Nodes (7): AdminCurriculumPage(), AdminVideosPage(), AdminPage(), ManageCurriculum(), ManageVideos(), VideoForm(), lucide-react

### Community 52 - "lucide-react"
Cohesion: 0.14
Nodes (9): AdminLoginPage(), onSubmit(), AdminSetupPage(), Field(), API_BASE, ContactPage(), dateFormatter, setToken() (+1 more)

### Community 53 - "ManageCurriculum.tsx"
Cohesion: 0.35
Nodes (9): DeleteButton(), ALLOWED, CurriculumForm(), FileField(), actionClass, inputClass, labelClass, primaryClass (+1 more)

### Community 54 - "SiteFooter.tsx"
Cohesion: 0.29
Nodes (9): quickLinks, SiteFooter(), socialHoverClasses, icons, SocialIcon(), SocialIconName, SITE_CONTACTS, SITE_EMAIL (+1 more)

### Community 55 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 56 - "dependencies"
Cohesion: 0.17
Nodes (12): dependencies, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, react-icons@^5.7.0, react-pageflip@^2.0.3 (+4 more)

### Community 57 - "CurriculumMenu.tsx"
Cohesion: 0.29
Nodes (6): metadata, COURSE_MENU_LINKS, CurriculumMenu(), MobileCurriculumMenu(), expectedLabels, COURSE_LINKS

### Community 58 - "clubs/page.tsx"
Cohesion: 0.40
Nodes (6): ClubsPage(), metadata, ClubCard(), getInitials(), Club, CLUBS

### Community 59 - "CurriculumDownloads.tsx"
Cohesion: 0.42
Nodes (7): CurrentCurriculum(), CurriculumDownloads(), DownloadButton(), GROUPS, YearTable(), curriculumApi, useList()

### Community 60 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): @types/node@^22.20.8, typescript@^5, vitest@^5.1.2, @types/node, typescript, vitest, name, private (+1 more)

### Community 61 - "vercel.json"
Cohesion: 0.50
Nodes (3): builds, routes, version

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `lucide-react` to `SiteNav`, `cn`, `extramural/page.tsx`, `AdminNoticeForm.tsx`, `theme.ts`, `ManageEvents.tsx`, `InternshipsExplorer.tsx`, `departmental/page.tsx`, `lucide-react`, `MagazineReader.tsx`, `AlumniBrowser.tsx`, `NoticeBoard.tsx`, `admin/alumni/page.tsx`, `cn`, `VideoLectures.tsx`, `SiteNav.tsx`, `(public)/faculty/page.tsx`, `Reveal`, `admins/page.tsx`, `admin/faculty/page.tsx`, `ManageCurriculum.tsx`, `dependencies`, `CurriculumMenu.tsx`, `CurriculumDownloads.tsx`, `frontend/package.json`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `lib/api/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10338164251207729 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `faculty.routes.ts`, `notice.service.ts`, `auth.service.ts`, `drive.service.ts`, `theme.ts`, `departmental/page.tsx`, `notice.routes.ts`, `upload.service.ts`, `alumni.service.ts`, `app.ts`, `contact.routes.ts`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `backend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08817204301075268 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `contact.routes.ts` to `backend/package.json`, `faculty.routes.ts`, `drive.service.ts`, `notice.service.ts`, `departmental/page.tsx`, `theme.ts`, `drive-migrate.ts`, `upload.service.ts`, `alumni.service.ts`, `zod`, `app.ts`, `theme.ts`, `AppError`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._