# Graph Report - ju-it-website  (2026-12-14)

## Corpus Check
- 216 files · ~78,443 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 1138 nodes · 2784 edges · 65 communities (60 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0567ea29`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- AppError
- lib/api/index.ts
- curriculum.service.ts
- ref_vitest
- backend/package.json
- placements/page.tsx
- compilerOptions
- compilerOptions
- production.yaml
- notice.service.ts
- notice.routes.ts
- video.routes.ts
- event.service.ts
- drive-setup.ts
- extramural/page.tsx
- cn
- devDependencies
- alumni.service.ts
- scripts
- dependencies
- alumniCsv.ts
- scripts
- react
- theme.ts
- ManageEvents.tsx
- dependencies
- departmental/page.tsx
- lucide-react
- auth.service.ts
- mongoose
- MagazineReader.tsx
- AlumniBrowser.tsx
- NoticeBoard.tsx
- NoticeCard.tsx
- SiteNav.tsx
- faculty.routes.ts
- app.ts
- vercel.json
- ProgramPage.tsx
- connectDB
- SiteNav
- Reveal.tsx
- routes.test.ts
- SiteFooter.tsx
- Reveal
- AlumniContent
- drive-migrate.ts
- createUploadSession
- admins/page.tsx
- CurrentCurriculum.tsx
- login/page.tsx
- clubs/page.tsx
- InternshipsExplorer.tsx
- eslint.config.mjs
- setup/page.tsx
- ManageMessages.tsx
- frontend/package.json
- admin/faculty/page.tsx
- CurriculumMenu.tsx
- app/layout.tsx
- ManageNotices
- @vitejs/plugin-react
- jsdom@^31.3.0

## God Nodes (most connected - your core abstractions)
1. `AppError` - 60 edges
2. `cn()` - 47 edges
3. `lucide-react` - 46 edges
4. `next` - 45 edges
5. `react` - 45 edges
6. `Reveal()` - 28 edges
7. `AdminSidebar()` - 20 edges
8. `SectionHeader()` - 20 edges
9. `mongoose` - 19 edges
10. `AuthGuard()` - 19 edges

## Surprising Connections (you probably didn't know these)
- `onSubmit()` --calls--> `uploadImage()`  [EXTRACTED]
  frontend/app/admin/faculty/page.tsx → frontend/lib/api/images.ts
- `Home()` --calls--> `Announcements()`  [EXTRACTED]
  frontend/app/(public)/page.tsx → frontend/components/features/home/Announcements.tsx
- `ProgramContent` --references--> `Program`  [EXTRACTED]
  frontend/content/programs.ts → frontend/lib/api/curriculum.ts
- `AuthGuardProps` --references--> `AdminRole`  [EXTRACTED]
  frontend/components/admin/AuthGuard.tsx → frontend/lib/api/admins.ts
- `LoadedAlumni` --references--> `Alumni`  [EXTRACTED]
  frontend/components/features/alumni/AlumniBrowser.tsx → frontend/lib/api/alumni.ts

## Import Cycles
- None detected.

## Communities (65 total, 5 thin omitted)

### Community 1 - "AppError"
Cohesion: 0.16
Nodes (21): AppError, Admin, adminSchema, AdminStatus, IAdmin, toPublicAdmin(), router, approveAdmin() (+13 more)

### Community 2 - "lib/api/index.ts"
Cohesion: 0.10
Nodes (36): dateFormatter, Result, TABS, AdminRole, adminsApi, AdminStatus, authApi, AlumniApiResponse (+28 more)

### Community 3 - "curriculum.service.ts"
Cohesion: 0.15
Nodes (21): Curriculum, curriculumSchema, ICurriculum, Program, PROGRAMS, FILE_KEYS, router, assertDifferent() (+13 more)

### Community 4 - "ref_vitest"
Cohesion: 0.15
Nodes (12): AlumniAdminPage(), admin, renderPage(), rows, batches, flipNextMock, flipPrevMock, turnToPageMock (+4 more)

### Community 5 - "backend/package.json"
Cohesion: 0.09
Nodes (30): author, description, devDependencies, supertest@^7.3.2, tsx@^4.23.15, @types/bcryptjs@^2.4.6, @types/cors@^2.8.19, @types/dotenv@^6.1.1 (+22 more)

### Community 6 - "placements/page.tsx"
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
Cohesion: 0.14
Nodes (27): viewUrl(), ATTACHMENT_BASE_URL, buildPagination(), computeExpiresAt(), createNotice(), deleteNotice(), getPublishedById(), listArchived() (+19 more)

### Community 11 - "notice.routes.ts"
Cohesion: 0.18
Nodes (13): router, ATTACHMENT_TYPES, DRIVE_ID_PATTERN, CreateNoticeInput, createNoticeSchema, driveFileId, ManageQueryInput, manageQuerySchema (+5 more)

### Community 12 - "video.routes.ts"
Cohesion: 0.15
Nodes (18): IVideoLecture, VideoLecture, videoLectureSchema, router, createVideo(), deleteVideo(), listVideos(), toPublicVideo() (+10 more)

### Community 13 - "event.service.ts"
Cohesion: 0.12
Nodes (26): Event, EVENT_CATEGORIES, EVENT_STATUSES, EventCategory, eventSchema, EventStatus, IEvent, router (+18 more)

### Community 14 - "drive-setup.ts"
Cohesion: 0.21
Nodes (7): dotenv@^18.0.10, createFolder(), main(), openBrowser(), saveToEnv(), waitForCode(), dotenv

### Community 15 - "extramural/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, EventCard(), ExtramuralEventsPage(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 16 - "cn"
Cohesion: 0.19
Nodes (17): metadata, ResearchPage(), PatentCard(), ProjectCard(), PublicationCard(), ResearchTabs(), Tab, TABS (+9 more)

### Community 17 - "devDependencies"
Cohesion: 0.14
Nodes (14): devDependencies, @tailwindcss/turbopack@4.3.3, @testing-library/dom@^10.4.2, @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @types/node@^22.20.8, @types/react-dom@^19, typescript@^5 (+6 more)

### Community 18 - "alumni.service.ts"
Cohesion: 0.11
Nodes (30): Alumni, alumniSchema, IAlumni, MIN_ALUMNI_BATCH, router, AlumniImportResult, AlumniLike, AlumniListResult (+22 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, bcryptjs@^3.0.3, cors@^2.8.6, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, multer@^2.5.0, nodemailer@^10.6.6 (+10 more)

### Community 21 - "alumniCsv.ts"
Cohesion: 0.24
Nodes (10): MAX_ALUMNI_IMPORT_ROWS, MIN_ALUMNI_BATCH, AlumniCsvOptions, CsvParseResult, MAX_IMPORT_ROWS, parseAlumniCsv(), parseBatch(), parseCsvMatrix() (+2 more)

### Community 22 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, curriculum:init, dev, drive:check, drive:migrate, drive:setup, fix-status (+4 more)

### Community 24 - "react"
Cohesion: 0.07
Nodes (47): AdminCurriculumPage(), AdminVideosPage(), AdminNoticeForm(), save(), dateFormatter, AdminPage(), ACCEPT, AttachmentInput() (+39 more)

### Community 25 - "theme.ts"
Cohesion: 0.17
Nodes (22): AdminLayout(), metadata, ThemeToggle(), toggle(), applyTheme(), getCurrentTheme(), getServerThemeSnapshot(), getStoredTheme() (+14 more)

### Community 26 - "ManageEvents.tsx"
Cohesion: 0.14
Nodes (16): API_BASE, ContactPage(), AdminEventForm(), save(), EVENT_STATUSES, CATEGORY_FILTERS, CategoryFilter, dateFormatter (+8 more)

### Community 27 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, embla-carousel-autoplay@^8.6.0, embla-carousel-react@^8.6.0, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-dom@19.3.0 (+8 more)

### Community 28 - "departmental/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 29 - "lucide-react"
Cohesion: 0.15
Nodes (20): DashboardContent(), DashboardPage(), Detail(), StatCard(), AdminEventsPage(), EventsContent(), AdminMessagesPage(), MessagesContent() (+12 more)

### Community 30 - "auth.service.ts"
Cohesion: 0.15
Nodes (19): authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin(), AdminRole, router, AuthPayload (+11 more)

### Community 31 - "mongoose"
Cohesion: 0.16
Nodes (19): formatZodError(), validateBody(), validateObjectId(), validateQuery(), ContactMessage, contactMessageSchema, IContactMessage, router (+11 more)

### Community 32 - "MagazineReader.tsx"
Cohesion: 0.20
Nodes (14): MagazinePage(), metadata, FlipBookHandle, MagazinePage, MagazinePageProps, MagazineReader(), PageFlipController, buildMagazinePagePaths() (+6 more)

### Community 33 - "AlumniBrowser.tsx"
Cohesion: 0.23
Nodes (9): AlumniFallback(), AlumniPage(), metadata, AlumniBrowser(), LoadedAlumni, LoadingSkeleton(), parseBatch(), nav (+1 more)

### Community 34 - "NoticeBoard.tsx"
Cohesion: 0.33
Nodes (6): metadata, NoticesPage(), LoadingSkeleton(), NoticeBoard(), stagger, NoticeFilters()

### Community 35 - "NoticeCard.tsx"
Cohesion: 0.21
Nodes (13): Announcements(), dateFormatter, isNew(), AttachmentModal(), dateFormatter, downloadFile(), fmt(), NoticeCard() (+5 more)

### Community 36 - "SiteNav.tsx"
Cohesion: 0.18
Nodes (9): eventsLinks, facultyLink, navItems, researchLink, studentsCornerLinks, ButtonVariant, variantClasses, Logo() (+1 more)

### Community 37 - "faculty.routes.ts"
Cohesion: 0.13
Nodes (27): Faculty, FACULTY_CATEGORIES, FacultyCategory, facultySchema, IFaculty, router, deleteImage(), isBlobUrl() (+19 more)

### Community 38 - "app.ts"
Cohesion: 0.21
Nodes (14): createApp(), env, envSchema, parsed, errorHandler(), notFoundHandler(), router, upload (+6 more)

### Community 39 - "vercel.json"
Cohesion: 0.50
Nodes (3): builds, routes, version

### Community 40 - "ProgramPage.tsx"
Cohesion: 0.10
Nodes (25): InfrastructurePage(), metadata, CoursesPage(), metadata, metadata, PgProgramPage(), metadata, UgProgramPage() (+17 more)

### Community 41 - "connectDB"
Cohesion: 0.27
Nodes (10): app, handler(), main(), ROWS, main(), main(), connectDB(), disconnectDB() (+2 more)

### Community 42 - "SiteNav"
Cohesion: 0.18
Nodes (11): PublicLayout(), SiteNav(), renderNav(), SmoothScroll(), SmoothScrollInstance, renderSmoothScroll(), state, UIContext (+3 more)

### Community 43 - "Reveal.tsx"
Cohesion: 0.15
Nodes (13): stagger, delayClasses, RevealDelay, Announcement, announcements, GalleryImage, galleryImages, hodMessage (+5 more)

### Community 44 - "routes.test.ts"
Cohesion: 0.22
Nodes (10): DriveFile, add(), AlumniRow, auth(), createAlum(), drive, login(), postNotice() (+2 more)

### Community 45 - "SiteFooter.tsx"
Cohesion: 0.29
Nodes (9): quickLinks, SiteFooter(), socialHoverClasses, icons, SocialIcon(), SocialIconName, SITE_CONTACTS, SITE_EMAIL (+1 more)

### Community 46 - "Reveal"
Cohesion: 0.20
Nodes (16): Home(), AboutDepartment(), paragraphs, specs, Gallery(), displayLines, Hero(), HodVisionMission() (+8 more)

### Community 47 - "AlumniContent"
Cohesion: 0.20
Nodes (8): AlumniContent(), handleDelete(), refresh(), AlumniModal(), Field(), ImportModal(), Radio(), Th()

### Community 48 - "drive-migrate.ts"
Cohesion: 0.25
Nodes (6): INotice, Notice, NOTICE_STATUSES, noticeSchema, NoticeStatus, UPLOADS_DIR

### Community 49 - "createUploadSession"
Cohesion: 0.29
Nodes (11): main(), copy(), url(), accessToken(), call(), createUploadSession(), downloadUrl(), expectOk() (+3 more)

### Community 50 - "admins/page.tsx"
Cohesion: 0.27
Nodes (7): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th()

### Community 51 - "CurrentCurriculum.tsx"
Cohesion: 0.29
Nodes (7): DownloadButton(), GROUPS, YearTable(), curriculumApi, CurriculumEntry, CurriculumInput, Program

### Community 52 - "login/page.tsx"
Cohesion: 0.83
Nodes (3): AdminLoginPage(), onSubmit(), setToken()

### Community 53 - "clubs/page.tsx"
Cohesion: 0.40
Nodes (6): ClubsPage(), metadata, ClubCard(), getInitials(), Club, CLUBS

### Community 54 - "InternshipsExplorer.tsx"
Cohesion: 0.32
Nodes (7): InternshipsPage(), metadata, InternshipBatchSection(), InternshipsExplorer(), INTERNSHIP_BATCHES, InternshipBatch, InternshipRecord

### Community 55 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 57 - "ManageMessages.tsx"
Cohesion: 0.27
Nodes (7): dateFormatter, fmt(), ManageMessages(), del(), reload(), Result, ContactMessage

### Community 58 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): tailwindcss@4.3.3, @types/react@^19, vitest@^5.1.2, vitest, name, private, version, tailwindcss (+1 more)

### Community 59 - "admin/faculty/page.tsx"
Cohesion: 0.13
Nodes (16): CATEGORIES, CategoryBadge(), FacultyContent(), FacultyModal(), onSubmit(), FacultyPage(), Field(), Th() (+8 more)

### Community 60 - "CurriculumMenu.tsx"
Cohesion: 0.36
Nodes (5): COURSE_MENU_LINKS, CurriculumMenu(), MobileCurriculumMenu(), expectedLabels, COURSE_LINKS

### Community 61 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): body, heading, metadata

### Community 62 - "ManageNotices"
Cohesion: 0.60
Nodes (5): fmt(), ManageNotices(), act(), reload(), togglePin()

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `lib/api/index.ts`, `ref_vitest`, `extramural/page.tsx`, `cn`, `theme.ts`, `ManageEvents.tsx`, `dependencies`, `departmental/page.tsx`, `lucide-react`, `MagazineReader.tsx`, `AlumniBrowser.tsx`, `NoticeBoard.tsx`, `NoticeCard.tsx`, `SiteNav.tsx`, `ProgramPage.tsx`, `SiteNav`, `Reveal.tsx`, `Reveal`, `admins/page.tsx`, `login/page.tsx`, `InternshipsExplorer.tsx`, `setup/page.tsx`, `ManageMessages.tsx`, `frontend/package.json`, `admin/faculty/page.tsx`, `CurriculumMenu.tsx`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **Should `lib/api/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09929078014184398 - nodes in this community are weakly interconnected._
- **Why does `next` connect `lucide-react` to `placements/page.tsx`, `cn`, `theme.ts`, `dependencies`, `MagazineReader.tsx`, `AlumniBrowser.tsx`, `NoticeBoard.tsx`, `NoticeCard.tsx`, `SiteNav.tsx`, `ProgramPage.tsx`, `SiteNav`, `Reveal.tsx`, `SiteFooter.tsx`, `Reveal`, `CurrentCurriculum.tsx`, `login/page.tsx`, `clubs/page.tsx`, `InternshipsExplorer.tsx`, `setup/page.tsx`, `frontend/package.json`, `CurriculumMenu.tsx`, `app/layout.tsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `backend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08817204301075268 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `lib/api/index.ts`, `placements/page.tsx`, `extramural/page.tsx`, `cn`, `react`, `theme.ts`, `ManageEvents.tsx`, `dependencies`, `departmental/page.tsx`, `MagazineReader.tsx`, `AlumniBrowser.tsx`, `NoticeBoard.tsx`, `NoticeCard.tsx`, `SiteNav.tsx`, `ProgramPage.tsx`, `admins/page.tsx`, `CurrentCurriculum.tsx`, `login/page.tsx`, `InternshipsExplorer.tsx`, `setup/page.tsx`, `ManageMessages.tsx`, `frontend/package.json`, `admin/faculty/page.tsx`, `CurriculumMenu.tsx`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._