# Graph Report - ju-it-website  (2026-12-14)

## Corpus Check
- 197 files · ~65,778 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 1077 nodes · 2637 edges · 56 communities (54 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1fdda5ec`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- SiteFooter.tsx
- index.ts
- cn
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
- events.ts
- SiteNav.tsx
- lucide-react
- drive.service.ts
- home.ts
- admin/faculty/page.tsx
- drive.service.ts
- next
- Reveal
- upload.service.ts
- notice.routes.ts
- admins/page.tsx
- admin/faculty/page.tsx
- ManageMessages.tsx
- lucide-react
- app/layout.tsx
- api/notices.ts
- eslint.config.mjs

## God Nodes (most connected - your core abstractions)
1. `AppError` - 59 edges
2. `lucide-react` - 45 edges
3. `react` - 43 edges
4. `cn()` - 42 edges
5. `next` - 39 edges
6. `Reveal()` - 24 edges
7. `AdminSidebar()` - 20 edges
8. `AuthGuard()` - 19 edges
9. `mongoose` - 19 edges
10. `SectionHeader()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `toPublicNotice()` --calls--> `viewUrl()`  [EXTRACTED]
  backend/src/services/notice.service.ts → backend/src/services/drive.service.ts
- `ImportantLinks()` --calls--> `SectionHeader()`  [EXTRACTED]
  frontend/components/features/home/ImportantLinks.tsx → frontend/components/ui/SectionHeader.tsx
- `CurriculumMenu()` --calls--> `cn()`  [EXTRACTED]
  frontend/components/layout/CurriculumMenu.tsx → frontend/lib/cn.ts
- `MobileCurriculumMenu()` --calls--> `cn()`  [EXTRACTED]
  frontend/components/layout/CurriculumMenu.tsx → frontend/lib/cn.ts
- `renderNav()` --calls--> `SiteNav()`  [EXTRACTED]
  frontend/components/layout/SiteNav.test.tsx → frontend/components/layout/SiteNav.tsx

## Import Cycles
- None detected.

## Communities (56 total, 2 thin omitted)

### Community 1 - "SiteFooter.tsx"
Cohesion: 0.09
Nodes (26): ClubsPage(), metadata, PublicLayout(), ClubCard(), getInitials(), SiteFooter(), socialHoverClasses, renderNav() (+18 more)

### Community 2 - "index.ts"
Cohesion: 0.16
Nodes (18): adminsApi, AdminStatus, authApi, alumniApi, AlumniApiResponse, AlumniImportItem, AlumniImportMode, AlumniImportPayload (+10 more)

### Community 3 - "cn"
Cohesion: 0.17
Nodes (15): metadata, PgProgramPage(), metadata, UgProgramPage(), ProgramPage(), Statements(), Timeline(), Accordion() (+7 more)

### Community 4 - "MagazineReader.test.tsx"
Cohesion: 0.18
Nodes (9): flipNextMock, flipPrevMock, turnToPageMock, @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.15, @testing-library/jest-dom, @testing-library/react (+1 more)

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
Cohesion: 0.18
Nodes (22): ATTACHMENT_BASE_URL, buildPagination(), computeExpiresAt(), createNotice(), deleteNotice(), getPublishedById(), listArchived(), listForAdmin() (+14 more)

### Community 11 - "routes.test.ts"
Cohesion: 0.22
Nodes (10): DriveFile, add(), AlumniRow, auth(), createAlum(), drive, login(), postNotice() (+2 more)

### Community 12 - "departmental/page.tsx"
Cohesion: 0.16
Nodes (17): IVideoLecture, VideoLecture, videoLectureSchema, createVideo(), deleteVideo(), listVideos(), toPublicVideo(), updateVideo() (+9 more)

### Community 13 - "theme.ts"
Cohesion: 0.12
Nodes (25): Event, EVENT_CATEGORIES, EVENT_STATUSES, EventCategory, eventSchema, EventStatus, IEvent, buildPagination() (+17 more)

### Community 14 - "AdminNoticeForm.tsx"
Cohesion: 0.29
Nodes (5): createFolder(), main(), openBrowser(), saveToEnv(), waitForCode()

### Community 15 - "extramural/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, EventCard(), ExtramuralEventsPage(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 16 - "upload.service.ts"
Cohesion: 0.15
Nodes (22): Curriculum, curriculumSchema, ICurriculum, Program, PROGRAMS, FILE_KEYS, assertDifferent(), assertFree() (+14 more)

### Community 17 - "frontend/package.json"
Cohesion: 0.10
Nodes (26): react-pageflip@^2.0.3, devDependencies, jsdom@^31.3.0, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @testing-library/dom@^10.4.2, @types/node@^22.20.8, @types/react@^19 (+18 more)

### Community 18 - "alumni.service.ts"
Cohesion: 0.11
Nodes (29): Alumni, alumniSchema, IAlumni, MIN_ALUMNI_BATCH, AlumniImportResult, AlumniLike, AlumniListResult, createAlumni() (+21 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "zod"
Cohesion: 0.13
Nodes (14): dependencies, bcryptjs@^3.0.3, cors@^2.8.6, dotenv@^18.0.10, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, nodemailer@^10.6.6 (+6 more)

### Community 21 - "app.ts"
Cohesion: 0.16
Nodes (11): router, router, router, router, router, router, router, router (+3 more)

### Community 22 - "event.service.ts"
Cohesion: 0.17
Nodes (12): scripts, build, curriculum:init, dev, drive:check, drive:migrate, drive:setup, fix-status (+4 more)

### Community 24 - "AdminNoticeForm.tsx"
Cohesion: 0.14
Nodes (20): AdminNoticeForm(), save(), dateFormatter, ACCEPT, AttachmentInput(), Preview(), save(), upload() (+12 more)

### Community 25 - "theme.ts"
Cohesion: 0.17
Nodes (22): AdminLayout(), metadata, ThemeToggle(), toggle(), applyTheme(), getCurrentTheme(), getServerThemeSnapshot(), getStoredTheme() (+14 more)

### Community 26 - "ManageEvents.tsx"
Cohesion: 0.27
Nodes (8): AdminEventForm(), CATEGORY_FILTERS, CategoryFilter, dateFormatter, fmt(), ManageEvents(), del(), reload()

### Community 27 - "InternshipsExplorer.tsx"
Cohesion: 0.23
Nodes (9): InternshipsPage(), metadata, InternshipBatchSection(), InternshipsExplorer(), batches, SectionHeader(), INTERNSHIP_BATCHES, InternshipBatch (+1 more)

### Community 28 - "departmental/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 29 - "lucide-react"
Cohesion: 0.28
Nodes (13): DashboardContent(), DashboardPage(), Detail(), StatCard(), AdminEventsPage(), EventsContent(), AdminSidebar(), logout() (+5 more)

### Community 30 - "AppError"
Cohesion: 0.10
Nodes (38): authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin(), AppError, Admin, AdminRole (+30 more)

### Community 31 - "contact.routes.ts"
Cohesion: 0.18
Nodes (17): formatZodError(), validateBody(), validateObjectId(), validateQuery(), ContactMessage, contactMessageSchema, IContactMessage, ContactDoc (+9 more)

### Community 32 - "MagazineReader.tsx"
Cohesion: 0.20
Nodes (14): MagazinePage(), metadata, FlipBookHandle, MagazinePage, MagazinePageProps, MagazineReader(), PageFlipController, buildMagazinePagePaths() (+6 more)

### Community 33 - "AlumniBrowser.tsx"
Cohesion: 0.07
Nodes (31): AlumniAdminPage(), AlumniContent(), handleDelete(), refresh(), AlumniModal(), Field(), ImportModal(), Radio() (+23 more)

### Community 34 - "NoticeBoard.tsx"
Cohesion: 0.33
Nodes (6): metadata, NoticesPage(), LoadingSkeleton(), NoticeBoard(), stagger, NoticeFilters()

### Community 35 - "ManageNotices.tsx"
Cohesion: 0.17
Nodes (17): AdminNoticesPage(), NoticesContent(), dateFormatter, fmt(), ManageNotices(), act(), reload(), togglePin() (+9 more)

### Community 36 - "Announcements.tsx"
Cohesion: 0.53
Nodes (5): Announcements(), dateFormatter, isNew(), Button(), fetchNotices()

### Community 37 - "faculty.routes.ts"
Cohesion: 0.15
Nodes (23): Faculty, FACULTY_CATEGORIES, FacultyCategory, facultySchema, IFaculty, createFaculty(), deleteFaculty(), FacultyLike (+15 more)

### Community 38 - "events.ts"
Cohesion: 0.17
Nodes (14): Result, Result, ContactApiResponse, ContactMessage, AnyEvent, DepartmentalEvent, EventBase, eventsApi (+6 more)

### Community 39 - "SiteNav.tsx"
Cohesion: 0.15
Nodes (11): COURSE_MENU_LINKS, CurriculumMenu(), MobileCurriculumMenu(), eventsLinks, facultyLink, navItems, researchLink, SiteNav() (+3 more)

### Community 40 - "lucide-react"
Cohesion: 0.06
Nodes (45): AdminCurriculumPage(), AdminVideosPage(), InfrastructurePage(), metadata, CoursesPage(), metadata, metadata, VideoLecturesPage() (+37 more)

### Community 41 - "drive.service.ts"
Cohesion: 0.16
Nodes (16): main(), ROWS, main(), main(), createApp(), connectDB(), disconnectDB(), env (+8 more)

### Community 42 - "home.ts"
Cohesion: 0.19
Nodes (11): ImportantLinkButton(), stagger, Announcement, announcements, hodMessage, HodMessageContent, ImportantLink, importantLinks (+3 more)

### Community 43 - "admin/faculty/page.tsx"
Cohesion: 0.27
Nodes (8): FacultyCard(), FacultyPage(), SkeletonCard(), TABS, Faculty, facultyApi, FacultyCategory, FacultyInput

### Community 44 - "drive.service.ts"
Cohesion: 0.33
Nodes (11): main(), copy(), accessToken(), call(), createUploadSession(), downloadUrl(), expectOk(), getFile() (+3 more)

### Community 45 - "next"
Cohesion: 0.10
Nodes (11): navItems, ButtonVariant, variantClasses, nextConfig, dependencies, lucide-react@^1.84.0, next@16.4.6, react@19.3.0 (+3 more)

### Community 46 - "Reveal"
Cohesion: 0.23
Nodes (12): Home(), AboutDepartment(), paragraphs, specs, displayLines, Hero(), HodVisionMission(), ImportantLinks() (+4 more)

### Community 47 - "upload.service.ts"
Cohesion: 0.22
Nodes (10): INotice, Notice, NOTICE_STATUSES, noticeSchema, NoticeStatus, discardUpload(), isInUse(), parseOrDiscard() (+2 more)

### Community 48 - "notice.routes.ts"
Cohesion: 0.24
Nodes (10): CreateNoticeInput, createNoticeSchema, driveFileId, ManageQueryInput, manageQuerySchema, NoticeQueryInput, noticeQuerySchema, UpdateNoticeInput (+2 more)

### Community 49 - "admins/page.tsx"
Cohesion: 0.27
Nodes (7): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th()

### Community 50 - "admin/faculty/page.tsx"
Cohesion: 0.24
Nodes (9): CATEGORIES, CategoryBadge(), FacultyContent(), FacultyModal(), onSubmit(), FacultyPage(), Field(), Th() (+1 more)

### Community 51 - "ManageMessages.tsx"
Cohesion: 0.27
Nodes (7): AdminMessagesPage(), MessagesContent(), dateFormatter, fmt(), ManageMessages(), del(), reload()

### Community 52 - "lucide-react"
Cohesion: 0.16
Nodes (11): AdminLoginPage(), onSubmit(), AdminSetupPage(), Field(), API_BASE, ContactPage(), EVENT_STATUSES, api (+3 more)

### Community 53 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): body, heading, metadata

### Community 54 - "api/notices.ts"
Cohesion: 0.25
Nodes (8): Result, API_BASE, AdminNotice, ManageTab, Notice, NoticeInput, noticesApi, NoticesApiResponse

### Community 55 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `lucide-react` to `SiteFooter.tsx`, `cn`, `MagazineReader.test.tsx`, `extramural/page.tsx`, `frontend/package.json`, `AdminNoticeForm.tsx`, `theme.ts`, `ManageEvents.tsx`, `InternshipsExplorer.tsx`, `departmental/page.tsx`, `lucide-react`, `MagazineReader.tsx`, `AlumniBrowser.tsx`, `NoticeBoard.tsx`, `ManageNotices.tsx`, `SiteNav.tsx`, `lucide-react`, `admin/faculty/page.tsx`, `next`, `Reveal`, `admins/page.tsx`, `admin/faculty/page.tsx`, `ManageMessages.tsx`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **Should `SiteFooter.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09176788124156546 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `faculty.routes.ts`, `notice.service.ts`, `drive.service.ts`, `theme.ts`, `departmental/page.tsx`, `upload.service.ts`, `notice.routes.ts`, `upload.service.ts`, `alumni.service.ts`, `app.ts`, `contact.routes.ts`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `backend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08817204301075268 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `cn`, `SectionHeader`, `extramural/page.tsx`, `frontend/package.json`, `AdminNoticeForm.tsx`, `theme.ts`, `ManageEvents.tsx`, `InternshipsExplorer.tsx`, `departmental/page.tsx`, `lucide-react`, `MagazineReader.tsx`, `AlumniBrowser.tsx`, `NoticeBoard.tsx`, `ManageNotices.tsx`, `SiteNav.tsx`, `lucide-react`, `admin/faculty/page.tsx`, `next`, `admins/page.tsx`, `admin/faculty/page.tsx`, `ManageMessages.tsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._