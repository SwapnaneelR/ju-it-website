# Graph Report - ju-it-website  (2026-12-12)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 353 nodes · 616 edges · 13 communities (12 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `76ed43e8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 11

## God Nodes (most connected - your core abstractions)
1. `cn()` - 23 edges
2. `next` - 18 edges
3. `react` - 16 edges
4. `compilerOptions` - 16 edges
5. `lucide-react` - 14 edges
6. `compilerOptions` - 14 edges
7. `AdminsContent()` - 10 edges
8. `Reveal()` - 10 edges
9. `SectionHeader()` - 10 edges
10. `NoticeBoard()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `typescript@^5` --declares--> `typescript`  [EXTRACTED]
  frontend/package.json → backend/package.json
- `@types/node@^20` --declares--> `@types/node`  [EXTRACTED]
  frontend/package.json → backend/package.json
- `AdminNoticeForm()` --calls--> `cn()`  [EXTRACTED]
  frontend/components/admin/AdminNoticeForm.tsx → frontend/lib/cn.ts
- `AdminSidebar()` --calls--> `cn()`  [EXTRACTED]
  frontend/components/admin/AdminSidebar.tsx → frontend/lib/cn.ts
- `AddNoticeForm()` --calls--> `cn()`  [EXTRACTED]
  frontend/components/pages/addnotice/AddNoticeForm.tsx → frontend/lib/cn.ts

## Import Cycles
- None detected.

## Communities (13 total, 1 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.05
Nodes (44): app, authenticate(), AuthPayload, Express, Request, requireSuperAdmin(), signToken(), ALLOWED_EXTENSIONS (+36 more)

### Community 1 - "Community 1"
Cohesion: 0.06
Nodes (30): metadata, body, heading, metadata, RootLayout(), SiteLayout(), navItems, contacts (+22 more)

### Community 2 - "Community 2"
Cohesion: 0.08
Nodes (30): AdminModal(), AdminsContent(), handleApprove(), refresh(), AdminsPage(), RoleBadge(), Th(), DashboardContent() (+22 more)

### Community 3 - "Community 3"
Cohesion: 0.07
Nodes (35): typescript@^7.0.2, typescript, eslintConfig, dependencies, lenis@^1.3.29, lucide-react@^1.84.0, next@16.4.6, react@19.3.0 (+27 more)

### Community 4 - "Community 4"
Cohesion: 0.12
Nodes (25): Home(), AboutDepartment(), paragraphs, specs, tags, Achievements(), stagger, Announcements() (+17 more)

### Community 5 - "Community 5"
Cohesion: 0.09
Nodes (29): author, description, devDependencies, tsx@^4.23.15, @types/bcryptjs@^2.4.6, @types/cors@^2.8.19, @types/dotenv@^6.1.1, @types/express@^5.0.6 (+21 more)

### Community 6 - "Community 6"
Cohesion: 0.14
Nodes (17): metadata, NoticesPage(), LoadingSkeleton(), NoticeBoard(), stagger, AttachmentModal(), dateFormatter, fmt() (+9 more)

### Community 7 - "Community 7"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "Community 8"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, esModuleInterop, isolatedModules, module, noUncheckedIndexedAccess, outDir, resolveJsonModule (+7 more)

### Community 9 - "Community 9"
Cohesion: 0.13
Nodes (14): runs-on, steps, env, VERCEL_ORG_ID, VERCEL_PROJECT_ID, jobs, Deploy-Production, name (+6 more)

### Community 10 - "Community 10"
Cohesion: 0.24
Nodes (8): AdminNoticeForm(), clearFile(), handleSubmit(), API_BASE, CATEGORIES, computeExpiresAt(), EXPIRY_OPTIONS, SubmitState

### Community 11 - "Community 11"
Cohesion: 0.24
Nodes (8): AddNoticeForm(), clearFile(), handleSubmit(), API_BASE, CATEGORIES, computeExpiresAt(), EXPIRY_OPTIONS, SubmitState

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Community 1` to `Community 2`, `Community 3`, `Community 4`, `Community 6`?**
  _High betweenness centrality (0.180) - this node is a cross-community bridge._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.05446853516657853 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 2` to `Community 1`, `Community 3`, `Community 4`, `Community 6`, `Community 10`, `Community 11`?**
  _High betweenness centrality (0.170) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.0641025641025641 - nodes in this community are weakly interconnected._
- **Why does `typescript` connect `Community 3` to `Community 5`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.08484848484848485 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.07057057057057058 - nodes in this community are weakly interconnected._