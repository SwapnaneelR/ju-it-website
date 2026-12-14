# Graph Report - ju-it-website  (2026-12-14)

## Corpus Check
- 187 files · ~61,616 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 1016 nodes · 2455 edges · 41 communities (39 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 19 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a79fb83e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- SiteNav.tsx
- index.ts
- frontend/package.json
- @testing-library/react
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
- ProgramPage.tsx
- frontend/package.json
- extramural/page.tsx
- scripts
- zod
- lucide-react
- event.service.ts
- AdminNoticeForm.tsx
- theme.ts
- ManageEvents.tsx
- InternshipsExplorer.tsx
- departmental/page.tsx
- admin/alumni/page.tsx
- AppError
- contact.routes.ts
- MagazineReader.tsx
- InfrastructureTables.tsx
- NoticeBoard.tsx
- ManageNotices.tsx
- Announcements.tsx
- cn
- lucide-react
- env.ts
- Achievements.tsx

## God Nodes (most connected - your core abstractions)
1. `AppError` - 55 edges
2. `lucide-react` - 43 edges
3. `cn()` - 42 edges
4. `react` - 41 edges
5. `next` - 39 edges
6. `Reveal()` - 20 edges
7. `AdminSidebar()` - 18 edges
8. `SectionHeader()` - 18 edges
9. `AuthGuard()` - 17 edges
10. `mongoose` - 17 edges

## Surprising Connections (you probably didn't know these)
- `InternshipsPage()` --calls--> `InternshipsExplorer()`  [EXTRACTED]
  frontend/app/(public)/internships/page.tsx → frontend/components/features/internships/InternshipsExplorer.tsx
- `PlacementsPage()` --calls--> `Reveal()`  [EXTRACTED]
  frontend/app/(public)/placements/page.tsx → frontend/components/ui/Reveal.tsx
- `InternshipBatchSection()` --calls--> `SectionHeader()`  [EXTRACTED]
  frontend/components/features/internships/InternshipBatchSection.tsx → frontend/components/ui/SectionHeader.tsx
- `SiteNav()` --calls--> `Logo()`  [EXTRACTED]
  frontend/components/layout/SiteNav.tsx → frontend/components/ui/Logo.tsx
- `SiteNav()` --calls--> `ThemeToggle()`  [EXTRACTED]
  frontend/components/layout/SiteNav.tsx → frontend/components/ui/ThemeToggle.tsx

## Import Cycles
- None detected.

## Communities (41 total, 2 thin omitted)

### Community 1 - "SiteNav.tsx"
Cohesion: 0.09
Nodes (28): ClubsPage(), metadata, PublicLayout(), ClubCard(), getInitials(), CurriculumMenu(), MobileCurriculumMenu(), SiteFooter() (+20 more)

### Community 2 - "index.ts"
Cohesion: 0.07
Nodes (49): AlumniFallback(), AlumniPage(), metadata, dateFormatter, fmt(), ManageMessages(), del(), reload() (+41 more)

### Community 3 - "frontend/package.json"
Cohesion: 0.17
Nodes (12): dependencies, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, react-icons@^5.7.0, react-pageflip@^2.0.3 (+4 more)

### Community 4 - "@testing-library/react"
Cohesion: 0.22
Nodes (7): batches, @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.15, @testing-library/jest-dom, @testing-library/react, @testing-library/user-event

### Community 5 - "backend/package.json"
Cohesion: 0.09
Nodes (30): author, description, devDependencies, supertest@^7.3.2, tsx@^4.23.15, @types/bcryptjs@^2.4.6, @types/cors@^2.8.19, @types/dotenv@^6.1.1 (+22 more)

### Community 6 - "SectionHeader"
Cohesion: 0.24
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
Cohesion: 0.05
Nodes (77): main(), copy(), Curriculum, curriculumSchema, ICurriculum, Program, PROGRAMS, INotice (+69 more)

### Community 11 - "routes.test.ts"
Cohesion: 0.22
Nodes (10): DriveFile, add(), AlumniRow, auth(), createAlum(), drive, login(), postNotice() (+2 more)

### Community 12 - "departmental/page.tsx"
Cohesion: 0.15
Nodes (18): IVideoLecture, VideoLecture, videoLectureSchema, createVideo(), deleteVideo(), listVideos(), toPublicVideo(), updateVideo() (+10 more)

### Community 13 - "theme.ts"
Cohesion: 0.12
Nodes (25): Event, EVENT_CATEGORIES, EVENT_STATUSES, EventCategory, eventSchema, EventStatus, IEvent, buildPagination() (+17 more)

### Community 14 - "AdminNoticeForm.tsx"
Cohesion: 0.29
Nodes (5): createFolder(), main(), openBrowser(), saveToEnv(), waitForCode()

### Community 15 - "extramural/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, EventCard(), ExtramuralEventsPage(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 16 - "ProgramPage.tsx"
Cohesion: 0.25
Nodes (10): metadata, PgProgramPage(), metadata, UgProgramPage(), ProgramPage(), Statements(), Accordion(), PG_PROGRAM (+2 more)

### Community 17 - "frontend/package.json"
Cohesion: 0.11
Nodes (24): devDependencies, jsdom@^31.3.0, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @testing-library/dom@^10.4.2, @types/node@^22.20.8, @types/react@^19, @types/react-dom@^19 (+16 more)

### Community 18 - "extramural/page.tsx"
Cohesion: 0.09
Nodes (34): formatZodError(), validateBody(), validateObjectId(), validateQuery(), Alumni, alumniSchema, IAlumni, MIN_ALUMNI_BATCH (+26 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "zod"
Cohesion: 0.13
Nodes (14): dependencies, bcryptjs@^3.0.3, cors@^2.8.6, dotenv@^18.0.10, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.13.1, nodemailer@^10.6.6 (+6 more)

### Community 21 - "lucide-react"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 22 - "event.service.ts"
Cohesion: 0.17
Nodes (12): scripts, build, curriculum:init, dev, drive:check, drive:migrate, drive:setup, fix-status (+4 more)

### Community 24 - "AdminNoticeForm.tsx"
Cohesion: 0.14
Nodes (21): AdminNoticeForm(), save(), dateFormatter, ACCEPT, AttachmentInput(), Preview(), save(), upload() (+13 more)

### Community 25 - "theme.ts"
Cohesion: 0.17
Nodes (22): AdminLayout(), metadata, ThemeToggle(), toggle(), applyTheme(), getCurrentTheme(), getServerThemeSnapshot(), getStoredTheme() (+14 more)

### Community 26 - "ManageEvents.tsx"
Cohesion: 0.21
Nodes (11): AdminEventForm(), EVENT_STATUSES, CATEGORY_FILTERS, CategoryFilter, dateFormatter, fmt(), ManageEvents(), del() (+3 more)

### Community 27 - "InternshipsExplorer.tsx"
Cohesion: 0.32
Nodes (7): InternshipsPage(), metadata, InternshipBatchSection(), InternshipsExplorer(), INTERNSHIP_BATCHES, InternshipBatch, InternshipRecord

### Community 28 - "departmental/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 29 - "admin/alumni/page.tsx"
Cohesion: 0.06
Nodes (50): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th(), AlumniAdminPage() (+42 more)

### Community 30 - "AppError"
Cohesion: 0.10
Nodes (38): authenticate(), Express, Request, getAuthPayload(), requireSuperAdmin(), AppError, Admin, AdminRole (+30 more)

### Community 31 - "contact.routes.ts"
Cohesion: 0.23
Nodes (13): ContactMessage, contactMessageSchema, IContactMessage, ContactDoc, createMessage(), deleteMessage(), listMessages(), markRead() (+5 more)

### Community 32 - "MagazineReader.tsx"
Cohesion: 0.07
Nodes (22): body, heading, metadata, MagazinePage(), metadata, FlipBookHandle, MagazinePage, MagazinePageProps (+14 more)

### Community 33 - "InfrastructureTables.tsx"
Cohesion: 0.33
Nodes (7): InfrastructurePage(), metadata, EquipmentTable(), InfrastructureTables(), Equipment, LABS, SUMMARY

### Community 34 - "NoticeBoard.tsx"
Cohesion: 0.33
Nodes (6): metadata, NoticesPage(), LoadingSkeleton(), NoticeBoard(), stagger, NoticeFilters()

### Community 35 - "ManageNotices.tsx"
Cohesion: 0.18
Nodes (16): dateFormatter, fmt(), ManageNotices(), act(), reload(), togglePin(), TABS, AttachmentModal() (+8 more)

### Community 36 - "Announcements.tsx"
Cohesion: 0.21
Nodes (12): Home(), AboutDepartment(), Achievements(), Announcements(), dateFormatter, isNew(), displayLines, Hero() (+4 more)

### Community 39 - "cn"
Cohesion: 0.35
Nodes (7): Timeline(), Logo(), delayClasses, Reveal(), RevealDelay, ClassValue, cn()

### Community 40 - "lucide-react"
Cohesion: 0.06
Nodes (47): AdminCurriculumPage(), AdminSetupPage(), Field(), AdminVideosPage(), API_BASE, ContactPage(), CoursesPage(), metadata (+39 more)

### Community 41 - "env.ts"
Cohesion: 0.13
Nodes (23): main(), ROWS, main(), main(), createApp(), connectDB(), disconnectDB(), env (+15 more)

### Community 42 - "Achievements.tsx"
Cohesion: 0.24
Nodes (9): stagger, AchievementHighlight, achievementHighlights, AchievementStat, achievementStats, Announcement, announcements, Recruiter (+1 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `lucide-react` to `MagazineReader.tsx`, `SiteNav.tsx`, `index.ts`, `ManageNotices.tsx`, `Announcements.tsx`, `NoticeBoard.tsx`, `frontend/package.json`, `cn`, `extramural/page.tsx`, `ProgramPage.tsx`, `frontend/package.json`, `AdminNoticeForm.tsx`, `theme.ts`, `ManageEvents.tsx`, `InternshipsExplorer.tsx`, `departmental/page.tsx`, `admin/alumni/page.tsx`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Should `SiteNav.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08585858585858586 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `env.ts`, `notice.service.ts`, `departmental/page.tsx`, `theme.ts`, `extramural/page.tsx`, `contact.routes.ts`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06573426573426573 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `MagazineReader.tsx`, `SiteNav.tsx`, `index.ts`, `ManageNotices.tsx`, `NoticeBoard.tsx`, `frontend/package.json`, `SectionHeader`, `extramural/page.tsx`, `ProgramPage.tsx`, `frontend/package.json`, `AdminNoticeForm.tsx`, `theme.ts`, `ManageEvents.tsx`, `InternshipsExplorer.tsx`, `departmental/page.tsx`, `admin/alumni/page.tsx`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `backend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08817204301075268 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._