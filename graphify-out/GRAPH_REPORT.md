# Graph Report - ju-it-website  (2026-12-14)

## Corpus Check
- 196 files · ~65,480 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 1073 nodes · 2618 edges · 55 communities (53 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `17989191`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- SiteFooter.tsx
- index.ts
- frontend/package.json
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
- upload.service.ts
- frontend/package.json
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
- ManageNotices.tsx
- Announcements.tsx
- faculty.routes.ts
- admin/alumni/page.tsx
- react
- lucide-react
- drive.service.ts
- home.ts
- admin/faculty/page.tsx
- SiteNav
- next
- Reveal
- alumni.validator.ts
- admin.validator.ts
- admins/page.tsx
- event.validator.ts
- ManageMessages.tsx
- api
- app/layout.tsx
- Alumni.ts

## God Nodes (most connected - your core abstractions)
1. `AppError` - 59 edges
2. `lucide-react` - 45 edges
3. `react` - 43 edges
4. `cn()` - 42 edges
5. `next` - 40 edges
6. `Reveal()` - 24 edges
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

## Communities (55 total, 2 thin omitted)

### Community 1 - "SiteFooter.tsx"
Cohesion: 0.19
Nodes (13): ClubsPage(), metadata, ClubCard(), getInitials(), socialHoverClasses, icons, SocialIcon(), SocialIconName (+5 more)

### Community 2 - "index.ts"
Cohesion: 0.11
Nodes (32): adminsApi, AdminStatus, authApi, AlumniApiResponse, AlumniImportItem, AlumniImportMode, AlumniImportPayload, AlumniImportResult (+24 more)

### Community 3 - "frontend/package.json"
Cohesion: 0.17
Nodes (12): dependencies, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, react-icons@^5.7.0, react-pageflip@^2.0.3 (+4 more)

### Community 4 - "MagazineReader.test.tsx"
Cohesion: 0.33
Nodes (5): flipNextMock, flipPrevMock, turnToPageMock, @testing-library/user-event@^14.6.15, @testing-library/user-event

### Community 5 - "backend/package.json"
Cohesion: 0.09
Nodes (30): author, description, devDependencies, supertest@^7.3.2, tsx@^4.23.15, @types/bcryptjs@^2.4.6, @types/cors@^2.8.19, @types/dotenv@^6.1.1 (+22 more)

### Community 6 - "SectionHeader"
Cohesion: 0.43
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
Cohesion: 0.11
Nodes (35): INotice, Notice, NOTICE_STATUSES, noticeSchema, NoticeStatus, ATTACHMENT_BASE_URL, buildPagination(), computeExpiresAt() (+27 more)

### Community 11 - "routes.test.ts"
Cohesion: 0.22
Nodes (10): DriveFile, add(), AlumniRow, auth(), createAlum(), drive, login(), postNotice() (+2 more)

### Community 12 - "departmental/page.tsx"
Cohesion: 0.15
Nodes (18): IVideoLecture, VideoLecture, videoLectureSchema, router, createVideo(), deleteVideo(), listVideos(), toPublicVideo() (+10 more)

### Community 13 - "theme.ts"
Cohesion: 0.16
Nodes (16): Event, EVENT_CATEGORIES, EVENT_STATUSES, EventCategory, eventSchema, EventStatus, IEvent, buildPagination() (+8 more)

### Community 14 - "AdminNoticeForm.tsx"
Cohesion: 0.29
Nodes (5): createFolder(), main(), openBrowser(), saveToEnv(), waitForCode()

### Community 15 - "extramural/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, EventCard(), ExtramuralEventsPage(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 16 - "upload.service.ts"
Cohesion: 0.14
Nodes (27): Curriculum, curriculumSchema, ICurriculum, Program, PROGRAMS, FILE_KEYS, assertDifferent(), assertFree() (+19 more)

### Community 17 - "frontend/package.json"
Cohesion: 0.09
Nodes (29): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, jsdom@^31.3.0, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @testing-library/dom@^10.4.2 (+21 more)

### Community 18 - "alumni.service.ts"
Cohesion: 0.19
Nodes (14): AlumniImportResult, AlumniLike, AlumniListResult, createAlumni(), deleteAlumni(), importAlumni(), ImportRow, listAlumni() (+6 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "zod"
Cohesion: 0.13
Nodes (14): dependencies, bcryptjs@^3.0.3, cors@^2.8.6, dotenv@^18.0.10, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, nodemailer@^10.6.6 (+6 more)

### Community 21 - "app.ts"
Cohesion: 0.17
Nodes (21): createApp(), authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin(), errorHandler(), notFoundHandler() (+13 more)

### Community 22 - "event.service.ts"
Cohesion: 0.17
Nodes (12): scripts, build, curriculum:init, dev, drive:check, drive:migrate, drive:setup, fix-status (+4 more)

### Community 24 - "AdminNoticeForm.tsx"
Cohesion: 0.11
Nodes (24): FacultyModal(), onSubmit(), Field(), AdminNoticeForm(), save(), dateFormatter, ACCEPT, AttachmentInput() (+16 more)

### Community 25 - "theme.ts"
Cohesion: 0.17
Nodes (22): AdminLayout(), metadata, ThemeToggle(), toggle(), applyTheme(), getCurrentTheme(), getServerThemeSnapshot(), getStoredTheme() (+14 more)

### Community 26 - "ManageEvents.tsx"
Cohesion: 0.21
Nodes (11): AdminEventForm(), EVENT_STATUSES, CATEGORY_FILTERS, CategoryFilter, dateFormatter, fmt(), ManageEvents(), del() (+3 more)

### Community 27 - "InternshipsExplorer.tsx"
Cohesion: 0.17
Nodes (12): InternshipsPage(), metadata, InternshipBatchSection(), InternshipsExplorer(), batches, INTERNSHIP_BATCHES, InternshipBatch, InternshipRecord (+4 more)

### Community 28 - "departmental/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 29 - "lucide-react"
Cohesion: 0.18
Nodes (22): AdminCurriculumPage(), DashboardContent(), DashboardPage(), Detail(), StatCard(), AdminEventsPage(), EventsContent(), AdminMessagesPage() (+14 more)

### Community 30 - "AppError"
Cohesion: 0.16
Nodes (24): AppError, Admin, AdminRole, adminSchema, AdminStatus, IAdmin, toPublicAdmin(), approveAdmin() (+16 more)

### Community 31 - "contact.routes.ts"
Cohesion: 0.16
Nodes (15): ContactMessage, contactMessageSchema, IContactMessage, ContactDoc, createMessage(), deleteMessage(), listMessages(), markRead() (+7 more)

### Community 32 - "MagazineReader.tsx"
Cohesion: 0.20
Nodes (14): MagazinePage(), metadata, FlipBookHandle, MagazinePage, MagazinePageProps, MagazineReader(), PageFlipController, buildMagazinePagePaths() (+6 more)

### Community 33 - "AlumniBrowser.tsx"
Cohesion: 0.12
Nodes (18): AlumniFallback(), AlumniPage(), metadata, AlumniBrowser(), LoadedAlumni, LoadingSkeleton(), parseBatch(), nav (+10 more)

### Community 34 - "NoticeBoard.tsx"
Cohesion: 0.33
Nodes (6): metadata, NoticesPage(), LoadingSkeleton(), NoticeBoard(), stagger, NoticeFilters()

### Community 35 - "ManageNotices.tsx"
Cohesion: 0.17
Nodes (18): dateFormatter, fmt(), ManageNotices(), act(), reload(), togglePin(), Result, TABS (+10 more)

### Community 36 - "Announcements.tsx"
Cohesion: 0.29
Nodes (8): Announcements(), dateFormatter, isNew(), Button(), ButtonVariant, variantClasses, SectionHeader(), fetchNotices()

### Community 37 - "faculty.routes.ts"
Cohesion: 0.15
Nodes (22): Faculty, FACULTY_CATEGORIES, FacultyCategory, facultySchema, IFaculty, createFaculty(), deleteFaculty(), FacultyLike (+14 more)

### Community 38 - "admin/alumni/page.tsx"
Cohesion: 0.15
Nodes (14): AlumniAdminPage(), AlumniContent(), handleDelete(), refresh(), AlumniModal(), Field(), ImportModal(), Radio() (+6 more)

### Community 39 - "react"
Cohesion: 0.17
Nodes (12): CurriculumMenu(), MobileCurriculumMenu(), academicsLinks, eventsLinks, navItems, placementsLinks, Logo(), delayClasses (+4 more)

### Community 40 - "lucide-react"
Cohesion: 0.06
Nodes (53): InfrastructurePage(), metadata, CoursesPage(), metadata, metadata, PgProgramPage(), metadata, UgProgramPage() (+45 more)

### Community 41 - "drive.service.ts"
Cohesion: 0.13
Nodes (25): main(), ROWS, main(), copy(), main(), main(), connectDB(), disconnectDB() (+17 more)

### Community 42 - "home.ts"
Cohesion: 0.17
Nodes (12): ImportantLinkButton(), stagger, Announcement, announcements, hodMessage, HodMessageContent, ImportantLink, importantLinks (+4 more)

### Community 43 - "admin/faculty/page.tsx"
Cohesion: 0.16
Nodes (13): CATEGORIES, CategoryBadge(), FacultyContent(), FacultyPage(), Th(), FacultyCard(), FacultyPage(), SkeletonCard() (+5 more)

### Community 44 - "SiteNav"
Cohesion: 0.19
Nodes (9): PublicLayout(), SiteFooter(), SiteNav(), SmoothScroll(), SmoothScrollInstance, UIContext, UIContextValue, UIProvider() (+1 more)

### Community 45 - "next"
Cohesion: 0.15
Nodes (5): AdminLoginPage(), onSubmit(), setToken(), nextConfig, next

### Community 46 - "Reveal"
Cohesion: 0.26
Nodes (11): Home(), AboutDepartment(), paragraphs, specs, displayLines, Hero(), HodVisionMission(), ImportantLinks() (+3 more)

### Community 47 - "alumni.validator.ts"
Cohesion: 0.19
Nodes (12): AlumniQueryInput, alumniQuerySchema, batchField, companyField, CreateAlumniInput, createAlumniSchema, ImportAlumniInput, importAlumniSchema (+4 more)

### Community 48 - "admin.validator.ts"
Cohesion: 0.21
Nodes (9): CreateAdminInput, createAdminSchema, roleSchema, UpdateAdminInput, updateAdminSchema, LoginInput, loginSchema, RegisterInput (+1 more)

### Community 49 - "admins/page.tsx"
Cohesion: 0.27
Nodes (7): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th()

### Community 50 - "event.validator.ts"
Cohesion: 0.20
Nodes (9): CreateEventInput, createEventSchema, dateField, departmentalSchema, EventQueryInput, eventQuerySchema, extramuralSchema, UpdateEventInput (+1 more)

### Community 51 - "ManageMessages.tsx"
Cohesion: 0.27
Nodes (7): dateFormatter, fmt(), ManageMessages(), del(), reload(), Result, ContactMessage

### Community 52 - "api"
Cohesion: 0.25
Nodes (5): AdminSetupPage(), Field(), API_BASE, ContactPage(), api

### Community 53 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): body, heading, metadata

### Community 54 - "Alumni.ts"
Cohesion: 0.40
Nodes (4): Alumni, alumniSchema, IAlumni, MIN_ALUMNI_BATCH

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `frontend/package.json`, `MagazineReader.test.tsx`, `extramural/page.tsx`, `frontend/package.json`, `AdminNoticeForm.tsx`, `theme.ts`, `ManageEvents.tsx`, `InternshipsExplorer.tsx`, `departmental/page.tsx`, `lucide-react`, `MagazineReader.tsx`, `AlumniBrowser.tsx`, `NoticeBoard.tsx`, `ManageNotices.tsx`, `admin/alumni/page.tsx`, `lucide-react`, `admin/faculty/page.tsx`, `SiteNav`, `next`, `Reveal`, `admins/page.tsx`, `ManageMessages.tsx`, `api`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11265969802555169 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `contact.routes.ts` to `backend/package.json`, `faculty.routes.ts`, `drive.service.ts`, `notice.service.ts`, `routes.test.ts`, `departmental/page.tsx`, `theme.ts`, `upload.service.ts`, `alumni.service.ts`, `zod`, `app.ts`, `Alumni.ts`, `AppError`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `backend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08817204301075268 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `MagazineReader.tsx`, `AlumniBrowser.tsx`, `SiteFooter.tsx`, `NoticeBoard.tsx`, `Announcements.tsx`, `frontend/package.json`, `SectionHeader`, `react`, `lucide-react`, `home.ts`, `Reveal`, `frontend/package.json`, `api`, `app/layout.tsx`, `theme.ts`, `InternshipsExplorer.tsx`, `lucide-react`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._