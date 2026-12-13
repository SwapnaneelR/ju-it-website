# Graph Report - ju-it-website  (2026-12-14)

## Corpus Check
- 173 files · ~59,080 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .ico 1)

## Summary
- 981 nodes · 2365 edges · 47 communities (40 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 19 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e7083611`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/logger.ts
- next
- index.ts
- frontend/package.json
- ref_vitest
- backend/package.json
- AppError
- compilerOptions
- compilerOptions
- production.yaml
- notice.service.ts
- routes.test.ts
- departmental/page.tsx
- theme.ts
- AdminNoticeForm.tsx
- extramural/page.tsx
- react
- frontend/package.json
- extramural/page.tsx
- scripts
- zod
- lucide-react
- event.service.ts
- AdminNoticeForm.tsx
- theme.ts
- ManageEvents.tsx
- lucide-react
- departmental/page.tsx
- AlumniBrowser.tsx
- auth.service.ts
- contact.routes.ts
- MagazineReader.tsx
- backend/package.json
- notice.routes.ts
- Announcements.tsx
- SectionHeader
- tsx@^4.23.15
- NoticeBoard.tsx
- cn
- vitest@^5.1.2
- env.ts
- Achievements.tsx
- Admin.ts
- dotenv
- @types/bcryptjs@^2.4.6
- @types/jsonwebtoken@^9.0.10

## God Nodes (most connected - your core abstractions)
1. `AppError` - 55 edges
2. `cn()` - 42 edges
3. `lucide-react` - 40 edges
4. `react` - 40 edges
5. `next` - 35 edges
6. `AdminSidebar()` - 18 edges
7. `mongoose` - 17 edges
8. `AuthGuard()` - 17 edges
9. `Reveal()` - 16 edges
10. `compilerOptions` - 16 edges

## Surprising Connections (you probably didn't know these)
- `renderPage()` --calls--> `AlumniAdminPage()`  [EXTRACTED]
  frontend/app/admin/alumni/page.test.tsx → frontend/app/admin/alumni/page.tsx
- `createApp()` --indirect_call--> `errorHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `createApp()` --indirect_call--> `notFoundHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middleware/error.middleware.ts
- `start()` --calls--> `createApp()`  [EXTRACTED]
  backend/src/server.ts → backend/src/app.ts
- `shutdown()` --calls--> `disconnectDB()`  [EXTRACTED]
  backend/src/server.ts → backend/src/config/db.ts

## Import Cycles
- None detected.

## Communities (47 total, 7 thin omitted)

### Community 1 - "next"
Cohesion: 0.11
Nodes (22): PublicLayout(), CurriculumMenu(), MobileCurriculumMenu(), SiteFooter(), socialHoverClasses, academicsLinks, eventsLinks, navItems (+14 more)

### Community 2 - "index.ts"
Cohesion: 0.06
Nodes (54): Result, dateFormatter, fmt(), ManageMessages(), del(), reload(), Result, dateFormatter (+46 more)

### Community 3 - "frontend/package.json"
Cohesion: 0.17
Nodes (12): dependencies, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, react-icons@^5.7.0, react-pageflip@^2.0.3 (+4 more)

### Community 4 - "ref_vitest"
Cohesion: 0.13
Nodes (12): admin, renderPage(), rows, flipNextMock, flipPrevMock, turnToPageMock, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.15 (+4 more)

### Community 5 - "backend/package.json"
Cohesion: 0.15
Nodes (13): devDependencies, supertest@^7.3.2, @types/cors@^2.8.19, @types/dotenv@^6.1.1, @types/express@^5.0.6, @types/supertest@^7.2.1, typescript@^7.0.2, typescript (+5 more)

### Community 6 - "AppError"
Cohesion: 0.20
Nodes (19): getAuthPayload(), requireSuperAdmin(), AppError, toPublicAdmin(), approveAdmin(), createAdmin(), deleteAdmin(), listAdmins() (+11 more)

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
Nodes (75): main(), copy(), Curriculum, curriculumSchema, ICurriculum, Program, PROGRAMS, INotice (+67 more)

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
Cohesion: 0.29
Nodes (5): createFolder(), main(), openBrowser(), saveToEnv(), waitForCode()

### Community 15 - "extramural/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, EventCard(), ExtramuralEventsPage(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 16 - "react"
Cohesion: 0.05
Nodes (56): AdminSetupPage(), Field(), API_BASE, ContactPage(), InfrastructurePage(), metadata, CoursesPage(), metadata (+48 more)

### Community 17 - "frontend/package.json"
Cohesion: 0.11
Nodes (24): devDependencies, jsdom@^31.3.0, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @testing-library/dom@^10.4.2, @testing-library/jest-dom@^8.0.0, @types/node@^22.20.8, @types/react@^19 (+16 more)

### Community 18 - "extramural/page.tsx"
Cohesion: 0.11
Nodes (30): Alumni, alumniSchema, IAlumni, MIN_ALUMNI_BATCH, router, AlumniImportResult, AlumniLike, AlumniListResult (+22 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "zod"
Cohesion: 0.22
Nodes (9): dependencies, cors@^2.8.6, express@^5.3.0, mongoose@^9.13.1, winston@^3.19.0, zod@^4.6.7, cors, winston (+1 more)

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
Cohesion: 0.23
Nodes (9): AdminEventForm(), EVENT_STATUSES, CATEGORY_FILTERS, CategoryFilter, dateFormatter, fmt(), ManageEvents(), del() (+1 more)

### Community 27 - "lucide-react"
Cohesion: 0.06
Nodes (47): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th(), AlumniAdminPage() (+39 more)

### Community 28 - "departmental/page.tsx"
Cohesion: 0.20
Nodes (16): API_BASE, DepartmentalEventsPage(), EventCard(), formatDate(), formatDuration(), groupByYear(), SidePanel(), STATUS_FILTERS (+8 more)

### Community 29 - "AlumniBrowser.tsx"
Cohesion: 0.12
Nodes (20): AlumniFallback(), AlumniPage(), metadata, AlumniBrowser(), LoadedAlumni, LoadingSkeleton(), parseBatch(), nav (+12 more)

### Community 30 - "auth.service.ts"
Cohesion: 0.14
Nodes (20): bcryptjs@^3.0.3, jsonwebtoken@^9.0.3, authenticate(), Express, Request, AdminRole, router, AuthPayload (+12 more)

### Community 31 - "contact.routes.ts"
Cohesion: 0.20
Nodes (15): ContactMessage, contactMessageSchema, IContactMessage, router, ContactDoc, createMessage(), deleteMessage(), listMessages() (+7 more)

### Community 32 - "MagazineReader.tsx"
Cohesion: 0.20
Nodes (14): MagazinePage(), metadata, FlipBookHandle, MagazinePage, MagazinePageProps, MagazineReader(), PageFlipController, buildMagazinePagePaths() (+6 more)

### Community 33 - "backend/package.json"
Cohesion: 0.17
Nodes (11): author, nodemailer@^10.6.6, description, @types/node@^26.6.11, @types/node, keywords, license, main (+3 more)

### Community 34 - "notice.routes.ts"
Cohesion: 0.27
Nodes (10): createApp(), errorHandler(), notFoundHandler(), formatZodError(), validateBody(), validateObjectId(), validateQuery(), router (+2 more)

### Community 35 - "Announcements.tsx"
Cohesion: 0.23
Nodes (10): Announcements(), dateFormatter, isNew(), Badge(), BadgeTone, toneClasses, Button(), ButtonVariant (+2 more)

### Community 36 - "SectionHeader"
Cohesion: 0.29
Nodes (8): Home(), AboutDepartment(), paragraphs, specs, Achievements(), displayLines, Hero(), SectionHeader()

### Community 38 - "NoticeBoard.tsx"
Cohesion: 0.27
Nodes (8): metadata, NoticesPage(), LoadingSkeleton(), NoticeBoard(), stagger, fmt(), NoticeCard(), NoticeFilters()

### Community 39 - "cn"
Cohesion: 0.35
Nodes (7): Timeline(), Logo(), delayClasses, Reveal(), RevealDelay, ClassValue, cn()

### Community 41 - "env.ts"
Cohesion: 0.24
Nodes (12): main(), ROWS, main(), main(), connectDB(), disconnectDB(), env, envSchema (+4 more)

### Community 42 - "Achievements.tsx"
Cohesion: 0.24
Nodes (9): stagger, AchievementHighlight, achievementHighlights, AchievementStat, achievementStats, Announcement, announcements, Recruiter (+1 more)

### Community 43 - "Admin.ts"
Cohesion: 0.40
Nodes (4): Admin, adminSchema, AdminStatus, IAdmin

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `MagazineReader.tsx`, `next`, `index.ts`, `frontend/package.json`, `ref_vitest`, `SectionHeader`, `NoticeBoard.tsx`, `cn`, `extramural/page.tsx`, `frontend/package.json`, `AdminNoticeForm.tsx`, `theme.ts`, `ManageEvents.tsx`, `lucide-react`, `departmental/page.tsx`, `AlumniBrowser.tsx`?**
  _High betweenness centrality (0.179) - this node is a cross-community bridge._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.11092436974789915 - nodes in this community are weakly interconnected._
- **Why does `next` connect `lucide-react` to `MagazineReader.tsx`, `next`, `Announcements.tsx`, `frontend/package.json`, `NoticeBoard.tsx`, `cn`, `Achievements.tsx`, `react`, `frontend/package.json`, `theme.ts`, `AlumniBrowser.tsx`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06351236146632566 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `notice.routes.ts`, `notice.service.ts`, `departmental/page.tsx`, `theme.ts`, `extramural/page.tsx`, `auth.service.ts`, `contact.routes.ts`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `ref_vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.13071895424836602 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._