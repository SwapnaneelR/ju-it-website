# DESIGN.md — JU IT Department Website

> Design system for the official website of the JU IT department.
> Visual language is derived from **elannvision.org** (Elan & nVision, IIT Hyderabad): a cinematic, monochrome, editorial dark theme with huge light-weight type, hairline borders, and restrained motion.
> **Stack:** Next.js + TypeScript + Tailwind CSS. **Fonts:** Hanken Grotesk (headings/subheadings/labels), Poppins (body text).
> **Logo:** the department adds its own logo file at `public/logo.svg` (see §12). Never invent or redraw the logo.

This file is the source of truth for coding agents. Where this document and an agent's habits disagree, this document wins. Rules marked **MUST** / **NEVER** are non-negotiable; **SHOULD** is a strong default.

---

## 1. Design principles

1. **Black canvas, white ink.** Pure `#000` background, white type, grey for hierarchy. Color is almost absent and therefore meaningful (§3.3).
2. **Light type, huge scale.** Headings are *light* (300) and large, often UPPERCASE with tight tracking. Hierarchy comes from size and grey-level, not from bold weight.
3. **Hairlines, not boxes.** Structure is made with 1px borders (`#1a1a1a`) and generous whitespace. Cards are flat, dark, bordered; shadows are only for hover lift.
4. **Editorial rhythm.** Small uppercase tracked "eyebrow" labels above large light titles; thin divider rules between sections; big vertical padding.
5. **Cinematic imagery.** Photos are darkened/desaturated and sit under gradients so white type always reads.
6. **Quiet, confident motion.** Slow fades, upward reveals, line draw-ins, subtle hover lift. One easing family (§8). Respect `prefers-reduced-motion`.
7. **One white moment.** The footer (and the optional right-edge marquee rail) flip to white — the only light surfaces on the site.

---

## 2. Setup (Next.js + TS + Tailwind)

### 2.1 Fonts — `app/layout.tsx` (App Router assumed; adapt for Pages Router)

```tsx
import { Hanken_Grotesk, Poppins } from "next/font/google";

const heading = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});
const body = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="bg-bg text-fg font-body antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
```

**Usage rule:** `font-heading` (Hanken Grotesk) for all headings, subheadings, nav, buttons, eyebrow/labels, stats, badges. `font-body` (Poppins) for paragraphs, descriptions, form inputs, long-form text. Body default is Poppins.

### 2.2 Design tokens — `app/globals.css`

```css
:root {
  /* Surfaces */
  --bg: #000000;
  --surface-1: #0a0a0a;   /* panels, sidebars, big containers */
  --surface-2: #0f0f0f;   /* cards, tabs (active) */
  --surface-3: #111111;   /* chips, prize/info boxes, hover on tabs */
  --surface-4: #141414;   /* active tab, badges */
  --surface-5: #191919;   /* inputs, hover on chips */
  --surface-card-alt: #0d0d11;  /* rounded "feature" cards (slight blue-black) */
  --surface-white: #ffffff;     /* footer, marquee rail, primary buttons */

  /* Lines */
  --line-faint: #141414;
  --line: #1a1a1a;                       /* default hairline */
  --line-strong: #2a2a2a;
  --line-hover: #3a3a3a;
  --line-glass: rgba(255,255,255,0.10);  /* borders on glass/rounded cards */
  --line-glass-hover: rgba(255,255,255,0.28);
  --line-section: rgba(255,255,255,0.45); /* full-width section dividers on photo/black */

  /* Text (on dark) */
  --fg: #ffffff;
  --fg-1: #eaeaea;     /* values, strong secondary */
  --fg-2: #d4d4d4;     /* lead paragraphs */
  --fg-3: #c2c2c2;     /* body paragraphs */
  --fg-muted: #8a8a8a; /* MINIMUM for any readable small text */
  --fg-dim: #717171;   /* large/decorative text only */
  --fg-ghost: #4a4a4a; /* decorative only (index numbers, disabled) — never for content */

  /* Text (on white) */
  --ink: #000000;
  --ink-muted: #6b6b6b;  /* original used #a1a1a1 (fails contrast) — use this */
  --ink-soft: #585858;

  /* Accents — use sparingly (§3.3) */
  --accent-cyan: #00e5ff;
  --accent-red: #ff0000;
  --accent-red-soft: #ff3333;
  --accent-green: #4ade80;
  --selection: #353535;

  /* Motion */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out-soft: cubic-bezier(0.22, 1, 0.36, 1);

  /* Layout */
  --gutter: clamp(1.25rem, 4vw, 4rem);
  --nav-h: 5rem;
  --rail-w: 0px; /* set to 8vw at >=992px if the marquee rail is used */
}
@media (min-width: 992px) { :root { --rail-w: 0px; } }

*,*::before,*::after { box-sizing: border-box; }
html { background: var(--bg); scroll-behavior: auto; }
body { margin: 0; }
::selection { background: var(--selection); color: #fff; }
a { color: inherit; text-decoration: none; transition: color .2s ease-in-out; }

/* Accessibility: original site hid focus outlines and scrollbars — we do NOT */
:focus-visible { outline: 2px solid var(--accent-cyan); outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
  *,*::before,*::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
}
```

### 2.3 Tailwind config (v3 — `tailwind.config.ts`)

> Tailwind v4: put the same keys under `@theme { --color-bg: …; --font-heading: …; }` in CSS.

```ts
import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: { 1: "var(--surface-1)", 2: "var(--surface-2)", 3: "var(--surface-3)", 4: "var(--surface-4)", 5: "var(--surface-5)", alt: "var(--surface-card-alt)" },
        line: { DEFAULT: "var(--line)", faint: "var(--line-faint)", strong: "var(--line-strong)", hover: "var(--line-hover)", glass: "var(--line-glass)", section: "var(--line-section)" },
        fg: { DEFAULT: "var(--fg)", 1: "var(--fg-1)", 2: "var(--fg-2)", 3: "var(--fg-3)", muted: "var(--fg-muted)", dim: "var(--fg-dim)", ghost: "var(--fg-ghost)" },
        ink: { DEFAULT: "var(--ink)", muted: "var(--ink-muted)", soft: "var(--ink-soft)" },
        accent: { cyan: "var(--accent-cyan)", red: "var(--accent-red)", "red-soft": "var(--accent-red-soft)", green: "var(--accent-green)" },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // [size, {lineHeight, letterSpacing}]
        display: ["clamp(3.5rem, 13vw, 12rem)", { lineHeight: "0.82", letterSpacing: "-0.03em" }],
        h1: ["clamp(2.5rem, 5vw, 4.2rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        h2: ["clamp(1.8rem, 3.2vw, 2.8rem)", { lineHeight: "1.12", letterSpacing: "-0.01em" }],
        h3: ["clamp(1.25rem, 1.6vw, 1.65rem)", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
        lead: ["clamp(1rem, 1.25vw, 1.2rem)", { lineHeight: "1.75" }],
        body: ["0.95rem", { lineHeight: "1.65" }],
        small: ["0.86rem", { lineHeight: "1.5" }],
        eyebrow: ["0.72rem", { lineHeight: "1.2", letterSpacing: "0.2em" }],
        caption: ["0.68rem", { lineHeight: "1.2", letterSpacing: "0.12em" }],
        mega: ["clamp(2rem, 6vw, 6rem)", { lineHeight: "1", letterSpacing: "-0.02em" }], // "Gallery"-style section words, footer email
      },
      borderRadius: { card: "20px", panel: "16px", tile: "12px", pill: "9999px" },
      transitionTimingFunction: { "out-expo": "var(--ease-out-expo)", "out-soft": "var(--ease-out-soft)" },
      maxWidth: { page: "1760px", prose: "760px" },
      keyframes: {
        marqueeY: { "0%": { transform: "translateY(0)" }, "100%": { transform: "translateY(-50%)" } },
        marqueeX: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        pulseDot: { "0%,100%": { transform: "scale(.95)", opacity: ".8" }, "50%": { transform: "scale(1.3)", opacity: "1" } },
        sheen: { from: { transform: "translateX(-120%)" }, to: { transform: "translateX(120%)" } },
        kenburns: { from: { transform: "scale(1)" }, to: { transform: "scale(1.055) translate3d(-.6%,-.4%,0)" } },
      },
      animation: {
        "marquee-y": "marqueeY 30s linear infinite",
        "marquee-x": "marqueeX 30s linear infinite",
        "fade-in": "fadeIn .3s ease-in-out both",
        "pulse-dot": "pulseDot 1.8s infinite",
        sheen: "sheen 1.25s var(--ease-out-soft) .3s forwards",
        kenburns: "kenburns 14s ease-in-out infinite alternate",
      },
    },
  },
} satisfies Config;
```

---

## 3. Color

### 3.1 Dark surfaces ladder (darkest → lightest)

| Token | Hex | Use |
|---|---|---|
| `bg` | `#000` | Page background, hero, most sections |
| `surface-1` | `#0a0a0a` | Large panels, sidebars, contact/artist-style blocks |
| `surface-2` | `#0f0f0f` | Cards, active pills, scroll buttons |
| `surface-3` | `#111` | Chips, info boxes, tab hover |
| `surface-4` | `#141414` | Active tab, badges |
| `surface-5` | `#191919` | Form inputs, chip hover |
| `surface-alt` | `#0d0d11` | Rounded feature cards (blue-black tint) |

### 3.2 Text ladder on dark

`fg #fff` (titles, active) → `fg-1 #eaeaea` (values) → `fg-2 #d4d4d4` (lead) → `fg-3 #c2c2c2` (body) → `fg-muted #8a8a8a` (labels, **minimum for readable small text**) → `fg-dim #717171` (large/decorative only) → `fg-ghost #4a4a4a` (decorative only).

**Contrast rule (MUST):** the reference site uses `#4a4a4a`/`#555` for small labels on black (~2–3:1 — fails WCAG AA). Do **not** copy that. All text a user needs to read MUST be `fg-muted` (≈5.9:1) or lighter. Use `fg-dim`/`fg-ghost` only for decorative index numbers, disabled states, and ≥24px text.

### 3.3 Accent usage (strict)

| Accent | Where | Never |
|---|---|---|
| **White** | Primary CTA fill, active tab fill, active underline/left-bar, focus of attention | — |
| **Red `#f00`** | *Hover* fill of primary CTA buttons (white → red), link hover on key CTAs (`#f33` for phone/email links) | Backgrounds, body text, large areas |
| **Cyan `#00e5ff`** | Small icons in meta pills, eyebrow tags on feature cards, bullets, hover on card titles, focus ring | Large fills, body text |
| **Green `#4ade80`** | "Live / open / ongoing" status dot + label only | Anything else |

Brand multicolor (from the logo rays) appears **only** in the logo. Don't spread it into UI.

### 3.4 White surfaces

Footer and right rail: `bg #fff`, text `ink #000`, labels `ink-muted #6b6b6b`, socials `ink-soft #585858`, hover bg `#f0f0f0`.

### 3.5 Imagery treatment

- Hero/background photos: `filter: brightness(.5)` (full-bleed) or `brightness(.23)` for text-heavy sections. Fixed background on desktop.
- Card photos at rest: `brightness(.75) contrast(1.1) saturate(.9)`; hover: `brightness(.85) contrast(1.15) saturate(1)` + `scale(1.02)`; active: `brightness(1) contrast(1.2) saturate(1.1)`.
- Always overlay a gradient (e.g. `linear-gradient(180deg, transparent 60%, rgba(0,0,0,.5))`) where text sits on a photo.
- Faculty/people photos: square crop, `object-cover`.

---

## 4. Typography

| Role | Font | Size | Weight | Tracking | Case | Color |
|---|---|---|---|---|---|---|
| Hero display | Hanken Grotesk | `text-display` | **800** | −0.03em | UPPER | `fg` |
| Page title (H1) | Hanken | `text-h1` | **300** | −0.02em | UPPER | `fg` |
| Section title (H2) | Hanken | `text-h2` | 300 | −0.01em | Title/UPPER | `fg` |
| Card title (H3) | Hanken | `text-h3` | 600 | −0.01em | Sentence | `fg` |
| Mega section word ("Gallery", footer email) | Hanken | `text-mega` | 300 | −0.02em | Title | `fg` |
| Eyebrow / label | Hanken | `text-eyebrow` | 600 | 0.2em (`tracking-[0.2em]`) | UPPER | `fg-muted` |
| Nav links | Hanken | 0.85–0.95rem | 500 | 0.02em | UPPER | `fg` (inactive `#9c9c9c` ok large) |
| Buttons | Hanken | 0.82rem | 600 | 0.08–0.12em | UPPER | per variant |
| Lead paragraph | Poppins | `text-lead` | 300 | — | — | `fg-2` |
| Body | Poppins | `text-body` | 400 | — | — | `fg-3` |
| Small / meta | Poppins | `text-small` | 400–500 | 0.01em | — | `fg-muted`/`fg-1` |
| Stat number | Hanken | clamp(1.6rem,2.2vw,2.2rem) | 300 | −0.02em, `tabular-nums` | — | `fg` |

**Rules**
- MUST use `clamp()`/rem scales. NEVER size text in `vw`/`vh` only (the reference does; it breaks zoom and accessibility).
- Headings are light: weight **300**. Only the hero display (800) and H3 card titles (600) are heavy.
- Page/section titles on content pages are UPPERCASE; marketing words ("Gallery") are Title case.
- Max reading width for paragraphs: `max-w-prose` (760px). Body line-height 1.65–1.8.
- Hero display is an extended, wide-set face on the reference (custom font). We substitute **Hanken Grotesk 800 UPPERCASE**, tight leading (0.8–0.85), tight tracking. Don't load additional display fonts unless the department supplies one.
- Active menu link: *italic*, white.

---

## 5. Layout, spacing, grid

### 5.1 Page frame

- **Container:** full-bleed sections; inner content `mx-auto max-w-page px-[var(--gutter)]`.
- **Section vertical padding:** `py-[clamp(5rem,12vh,10rem)]` (hero/feature) · `py-[clamp(3rem,8vh,6rem)]` (compact).
- **Navbar offset:** pages begin with `pt-[calc(var(--nav-h)+4vh)]` because nav is fixed and transparent.
- **Section separators:** `border-b border-line-section` (45% white hairline) between hero → about → gallery on photo/black; `border-line` (#1a1a1a) for header underlines and list dividers.
- **Optional signature element — right rail:** at ≥992px a fixed, full-height, `8vw`-wide **white** vertical rail on the right edge with rotated, slowly scrolling text (e.g. "Department of Information Technology ✦ Jadavpur University ✦ …"). Content width becomes `calc(100vw − 8vw)`. Hidden below 992px. Text in Hanken 500, `writing-mode: vertical-rl`, animated with `animate-marquee-y`. Make the rail text a constant (`RAIL_TEXT`) and `aria-hidden="true"`.

### 5.2 Spacing scale (Tailwind default 4px base) — preferred values

`gap-2 (8)`, `gap-3 (12)`, `gap-4 (16)`, `gap-6 (24)`, `gap-8 (32)`, `gap-12 (48)`, `gap-16 (64)`. Card inner padding: `p-5`–`p-8` (1.4–2.2rem). Section header block: `pb-6 mb-12 border-b border-line`.

### 5.3 Grids

| Pattern | Spec |
|---|---|
| Two-up cards (workshop-style) | `grid md:grid-cols-2 gap-[2.8vw]` → 1 col under 992px |
| People grid | `grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6` |
| Overview split | `grid lg:grid-cols-[1.2fr_.8fr] gap-[4vw]`; right column has `border-l border-line pl-[3vw]` |
| Intro split | `lg:grid-cols-[1.7fr_1.1fr]` |
| Sidebar + content (About) | `lg:grid-cols-[290px_1fr] gap-[4vw]`; sidebar `sticky top-[14vh]` |
| Contact 3-up | `lg:grid-cols-3 gap-[2.5vw]` |
| Gallery (desktop) | 9 cols × 7 rows, `gap-[.4vh]`, hero tiles span 2–4 cols/rows (mosaic); mobile: 2 cols |
| Stats strip | `flex justify-between` with 1px×36px dividers; mobile 2×2 grid |

### 5.4 Breakpoints

`sm 600` · `md 768` · `lg 992` (primary desktop/mobile switch — **use `lg:` = 992px**; set `screens: { lg: "992px" }` if you need exact parity) · `xl 1100` · `2xl 1600` (bump padding + title size). Below 992: nav collapses, right rail hidden, sticky layouts become stacked, grids go 1-col (gallery 2-col), horizontal swipe carousels replace vertical ones. The custom cursor is not used at any width; keep the native cursor.

### 5.5 Radius & borders

Two shape languages — don't mix within one component:
- **Sharp (0 radius):** editorial/content surfaces — people cards, filter tabs, list/detail panels, info boxes, sidebar tabs, banners, modals, rectangular buttons. *Default.*
- **Rounded:** "feature" cards `rounded-card (20px)`, glass panels `rounded-panel (16px)`, inner boxes `rounded-tile (12px)`, pills/chips/badges/pill-buttons `rounded-pill`. Used for course/workshop-style marketing cards.
- Inputs: `rounded-[20px]` (hero forms) or `rounded` 3–5px (compact forms).
- Border width always 1px (1.5px for banners). Color per §2.2.

---

## 6. Components

All snippets are Tailwind class recipes. Build typed UI primitives in `components/ui/`, page-specific sections in `components/pages/<route>/` (e.g. `components/pages/home/Hero.tsx`, `AboutDepartment.tsx`, `Announcements.tsx`, `Achievements.tsx`), and shared/global sections in `components/sections/` (`SiteNav.tsx`, `SiteFooter.tsx`).

### 6.1 Navbar (`<SiteNav />` — `components/sections/SiteNav.tsx`)

- `fixed top-0 inset-x-0 z-40 h-[var(--nav-h)] flex items-center justify-between px-[var(--gutter)]`, **transparent** background, `pointer-events-none` on wrapper and `pointer-events-auto` on logo + links.
- **Left:** logo (`public/logo.svg`), height ≈ `h-[8.8vh] min-h-10 max-h-14`, keep intrinsic aspect ratio.
- **Center/right links (desktop):** `font-heading text-[0.9rem] font-medium uppercase tracking-wide text-white`, spaced with `gap-[clamp(2rem,7vw,7rem)]`. Items: Home/Events, Faculty, Courses, Research, Notices, About, **Menu**.
- If content scrolls under the nav, add a subtle `bg-gradient-to-b from-black/70 to-transparent` — never a solid bar.
- **Menu overlay:** `fixed inset-0 bg-black`, fade in; links `font-heading font-light text-[clamp(2rem,3vw,3.2rem)]` stacked, `h-[8vh]`; hover `#efefef`; **active link = white + italic**; bottom row: email (underlined) + social links in Poppins `text-sm`. Mobile menu links `text-[11vw]` (cap with `clamp`). Close button top-right ("CLOSE", uppercase 500). Trap focus, `Esc` closes, `aria-expanded` on the toggle.
- Mobile: only logo + "MENU" visible.

### 6.2 Hero (`<Hero />` — `components/pages/home/Hero.tsx`)

- `relative min-h-[100svh]` (reference 104vh), full-bleed background photo with bottom gradient. Current home hero uses `/smcc.jpeg` with `bg-cover bg-center` and `linear-gradient(rgba(0,0,0,.5),rgba(0,0,0,.95))`; keep the image dark enough for white type.
- **Title:** two stacked lines, `font-heading font-extrabold uppercase`, bottom-left, masked reveal via `overflow-hidden` wrappers. Current responsive sizes: `text-[clamp(2.35rem,10vw,5rem)]` and `lg:text-[clamp(3.25rem,6vw,7rem)]`, with `leading-[0.82] tracking-[-0.03em]`. The `bg-black/60` box and offset ghost line remain optional flourishes, not defaults.
- **Institution row:** keep `JADAVPUR UNIVERSITY` on the right. Mobile: full-width and right-aligned below the title. Desktop: `lg:flex-row lg:items-end lg:justify-between` with the title in a flexible column and the institution on its own line. Responsive sizes: `text-[clamp(1.25rem,5vw,2.25rem)]`, `lg:text-[clamp(1.5rem,2.4vw,2.25rem)]`, `xl:text-4xl`. Use `border-b border-line-section` under the hero.
- **Clock / CTA:** optional hero sub-row only. The current home hero omits the live clock and skew CTA; if reintroduced, left = clock (`HH:MM:SS AM IST`, Hanken 400, ~1rem, `tabular-nums`) and right = skewed white CTA (§6.3), mid-right on desktop and below the title on mobile.

### 6.3 Buttons (`<Button variant=… />`)

| Variant | Recipe |
|---|---|
| **primary** (rect) | `inline-flex items-center gap-2.5 bg-white text-black border border-white font-heading text-[0.82rem] font-semibold uppercase tracking-[0.12em] px-6 py-3.5 transition-all duration-300 ease-out-expo hover:bg-accent-red hover:border-accent-red hover:text-white hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(255,0,0,.35)]` |
| **primary-pill** | same as primary but `rounded-pill`, `normal-case tracking-wide text-[0.92rem] font-semibold shadow-[0_4px_14px_rgba(255,255,255,.1)]`, hover → `bg-accent-cyan text-black shadow-[0_8px_24px_rgba(0,229,255,.35)]` (use pill+cyan for course/workshop-style cards) |
| **secondary** | `bg-surface-3 text-white border border-[#333] … hover:bg-white hover:text-black hover:border-white hover:-translate-y-0.5 hover:shadow-[0_4px_16px_rgba(255,255,255,.15)]` |
| **ghost-pill** | `bg-white/[.04] border border-white/20 rounded-pill px-5 py-3 text-[0.88rem] font-medium` hover → solid white/black + `-translate-y-0.5` |
| **skew (hero)** | `bg-white text-black font-heading font-bold uppercase tracking-[0.1em] text-[clamp(1rem,2vw,1.75rem)] px-[clamp(2rem,4vw,4rem)] py-4 -skew-x-[15deg] shadow-[0_4px_8px_rgba(255,255,255,.2)] transition hover:bg-[#f0f0f0] hover:scale-105 hover:shadow-[0_6px_12px_rgba(255,255,255,.4)]`. If the label must be unskewed, wrap it in `skew-x-[15deg]`. Use **once per page**. |
| **text-link** | `inline-flex items-center gap-1.5 text-white underline underline-offset-4 decoration-1`; trailing `↗` arrow translates `(2px,-2px)` on hover; hover color `#ccc`. |

All buttons: ≥44px tall hit area, `focus-visible` ring (§2.2), arrow icons shift `translate(2px,-2px)` on hover, disabled = `opacity-30 cursor-not-allowed`.

### 6.4 Eyebrow + section header (`<SectionHeader />`)

```
<header class="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6 mb-12">
  <div>
    <p class="font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-fg-muted mb-3">Faculty</p>
    <h2 class="font-heading font-light text-h2 uppercase">Our people</h2>
  </div>
  <!-- right slot: filter tabs, badge, or meta -->
</header>
```

Page headers (H1) use the same pattern with `text-h1`. Optional right-side meta in `text-eyebrow` uppercase `fg-dim`.

### 6.5 Badges, pills, chips

- **Badge (sharp):** `bg-surface-4 border border-[#222] text-[#aaa] font-heading text-[0.72rem] font-semibold uppercase tracking-[0.1em] px-3 py-1.5`.
- **Date chip:** `bg-surface-3 border border-[#2b2b2b] text-white font-semibold tracking-[0.1em] px-3 py-1.5 uppercase text-[0.82rem]`.
- **Highlight badge (prize/important):** `bg-white text-black font-bold px-3.5 py-1.5 shadow-[0_0_20px_rgba(255,255,255,.25)]`.
- **Meta pill (rounded):** `inline-flex items-center gap-2 bg-white/[.04] border border-line-glass rounded-pill px-3 py-1.5 text-[0.78rem] font-medium text-[#d0d0d8]`, icon `text-accent-cyan`.
- **Floating domain/tag on photo:** absolute `top-3.5 right-3.5`, `bg-black/80 backdrop-blur-[10px] border border-white/20 rounded-pill px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em]`.
- **Status:** green dot 6px with `animate-pulse-dot` + `text-accent-green text-[0.65rem] font-semibold uppercase tracking-[0.1em]`.
- **Chip (marquee tags):** `bg-surface-3 border border-[#1f1f1f] text-[#ddd] text-[0.85rem] px-5 py-2.5`, hover → `border-[#666] bg-surface-5 -translate-y-0.5`.

### 6.6 Cards

**A. Person / faculty card (sharp, editorial) — `<PersonCard />`**
```
group relative flex flex-col overflow-hidden border border-line bg-[#080808]
transition duration-300 hover:-translate-y-1 hover:border-[#333] hover:shadow-[0_12px_32px_rgba(0,0,0,.7)]
```
- Photo: `aspect-square bg-black border-b border-line`, `object-cover`, hover `scale-[1.04]` (350ms). No photo → centered 52px user icon in `#1a1a1a` → `#2e2e2e` on hover.
- Role pill: absolute top-right `bg-black/85 border border-[#222] text-[#888] text-[0.65rem] uppercase tracking-[0.08em] px-2.5 py-1 backdrop-blur-sm`.
- Meta: `p-5`; name `font-heading font-light text-[1.35rem] tracking-[0.02em]`; role `text-[0.78rem] uppercase tracking-wide text-fg-muted mt-1.5 mb-4`; social row `pt-3 border-t border-line-faint flex gap-2.5` with 34×34 square icon buttons (`border border-[#222] bg-black text-fg-dim`, hover invert to white/black + `-translate-y-0.5`; disabled `opacity-25`).

**B. Feature card (rounded) — `<FeatureCard />`** (courses, programs, labs)
```
rounded-card overflow-hidden flex flex-col bg-surface-alt border border-line-glass
shadow-[0_10px_30px_rgba(0,0,0,.5)]
transition duration-[350ms] ease-out-expo
hover:-translate-y-1.5 hover:border-white/30 hover:shadow-[0_20px_45px_rgba(0,0,0,.7),0_0_35px_rgba(0,229,255,.08)]
```
Media on top (`border-b border-white/[.08]`, image zoom 1.02 on hover), content `p-8`, meta pills row, `text-h3` title (hover → cyan), subtitle `text-[0.86rem] text-[#828290]`, description `text-[0.94rem] text-[#b0b0bc] leading-[1.65]`, inset "highlights" box (`bg-white/[.02] border border-white/[.07] rounded-tile p-5` with 0.68rem uppercase label and cyan bullets), footer pinned with `mt-auto pt-5 border-t border-white/[.08]` and a full-width primary-pill button.

**C. Glass panel** — `rounded-panel border border-line-glass bg-gradient-to-br from-white/[.04] to-white/[.01] backdrop-blur-[10px] p-7`, hover `border-white/20`. Cyan eyebrow tag inside.

**D. Photo card (carousel)** — sharp, `bg-surface-2 border border-line`, `h-[50vh]`, image with brightness filters (§3.5) and bottom gradient overlay; hover `border-line-strong`; active `border-[#3a3a3a] ring-2 ring-white/10`.

**E. Info/prize box** — `bg-surface-3 border border-[#1f1f1f] px-5 py-4 w-fit`, label `0.68rem uppercase tracking-[0.2em] text-fg-muted`, value Hanken 400 `1.6rem`.

**F. Banner** — `border-[1.5px] border-[#2a2a2a] bg-gradient-to-br from-[#0e0e0e] via-[#171717] to-[#0a0a0a] p-8 relative overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,.8),inset_0_1px_rgba(255,255,255,.1)]`, a 4px white left bar (`before:`), a cursor-following radial glow (CSS vars `--mx/--my`, `radial-gradient(620px circle at var(--mx) var(--my), rgba(255,255,255,.075), transparent 55%)`), and a one-time diagonal sheen sweep (`animate-sheen`) when it enters the viewport.

### 6.7 Filter tabs / category pills — `<FilterTabs />`

Segmented control, **sharp**, horizontally scrollable:
```
container: inline-flex border border-line bg-surface-1 overflow-x-auto max-w-full
tab:       px-5 py-3 font-heading text-[0.75rem] font-medium uppercase tracking-[0.12em] text-[#555→use #8a8a8a] border-r border-line whitespace-nowrap transition-colors
hover:     bg-surface-3 text-[#999]
active:    bg-white text-black font-semibold        (events/zonals style)
 alt active (underline style): bg-surface-2 text-white + 1px white line 3vh below
```
Use `role="tablist"`/`role="tab"` + `aria-selected`, arrow-key navigation.

### 6.8 Vertical sidebar tabs (About / Domains) — `<SideTabs />`

`bg-surface-1 border border-line lg:sticky lg:top-[14vh]`; label row `px-5 py-4 border-b border-line text-eyebrow text-fg-muted`; each tab `flex items-center gap-3.5 px-5 py-3.5 border-b border-line-faint text-[0.9rem] text-fg-dim`, with a monospace index (`01`, `02`) in `fg-ghost`; hover `bg-[#111] text-white`; **active** `bg-surface-4 text-white font-medium border-l-2 border-white`. On <992px becomes a horizontal scroll row; active uses bottom border instead.

### 6.9 List + detail split (Events page) — `<EventExplorer />`

Desktop: `flex gap-[5vw] h-[76vh]`.
- **Left (40%)**: vertical scroll-snap list of photo cards (§6.6-D) `snap-y snap-mandatory`, hidden scrollbar *visually only if keyboard scrolling still works*, plus a column of square 45px prev/next arrow buttons (`bg-surface-2 border border-line-strong text-[#5a5a5a]`, hover `bg-[#1a1a1a] border-[#4a4a4a] text-white`, disabled `opacity-20`).
- **Right (60%)**: details panel with content fade-in (`animate-fade-in`, 300ms) on selection: uppercase light title (`clamp(2.5rem,4.5vw,4.2rem)`), 2-col info grid (label = eyebrow `#6a6a6a`→use `fg-muted`, value = `fg` 500 1rem), description (`text-[1.05rem] leading-[1.8] text-fg-3 max-w-[95%]`), register text-link, and a "Navigate" box (`bg-surface-2 border border-line rounded-lg p-7`) containing a scrollable link list (`border-l-2 border-transparent`; hover `border-[#4a4a4a] pl-4`; active `border-white text-white font-medium`).
- Mobile: horizontal scroll-snap carousel of full-width cards (`min-w-[90vw] snap-start`), centered text, bottom prev/next buttons (`border border-white px-8 py-4`, hover invert) and a counter "2 / 8".

### 6.10 Sticky-scroll showcase (optional, for featured events)

Tall scroll track (`h-[340vh]`) containing a `sticky top-[max(10vh,88px)]` full-bleed panel with background-image crossfade (opacity .65s, Ken-Burns 14s alternate, saturate .78 / contrast 1.06 / brightness .82, dual gradient overlay left→right and bottom→top), text details staggered in (title 85ms, desc 130ms, meta 220ms, actions 260ms; `translateY(10px)→0`), and an off-canvas rotating **wheel** of event cards on the right with a fixed center indicator line and a thin progress bar + step buttons (28×28 square). Mobile: panel splits into image on top (≈43%) and details below. **Only implement when asked**; fall back to §6.9 otherwise.

### 6.11 Spec rows & stats

- **Spec row (definition list):** `py-4`, label `text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-fg-muted`, value `text-[0.95rem] text-[#ddd] leading-normal`; separators are 1px `#141414` lines that **draw in left→right** (`scaleX 0→1`, 650ms, staggered 70ms per row) on entry.
- **Stats strip:** `border-y border-line py-9 flex flex-wrap items-center justify-between gap-6`; each stat: number (Hanken 300, tabular-nums) over `text-caption uppercase tracking-[0.12em] text-fg-muted`; 1px×36px vertical dividers between.
- **Format strip / callout:** left 2px white bar that grows in (`scaleY 0→1`), label eyebrow + `text-[0.92rem] text-[#888]` text.

### 6.12 Gallery

`<section>` with title "Gallery" (`text-mega` Poppins/Hanken 300, `py-[6vh]`), then the 9×7 mosaic grid (tiles are `background-size: cover; background-position: center`, 0.4vh gaps, no radius, no borders). Define tile spans in a typed config array (`{ src, col, row }`) — don't hardcode in CSS. Use `next/image` with `fill` + `sizes`. Mobile: `grid-cols-2`, auto rows. Optional lightbox with black/90 backdrop + blur(12px).

### 6.13 Partner / recruiter grid

Square tiles `h-[30vh] w-[30vh] border border-[#676767] bg-black flex items-center justify-center`, logos `object-contain`, wrapped with `gap-[1vw]`. Title "Recruiters"/"Partners" in `text-mega`. Mobile tiles `10vh` squares. Prefer greyscale logos; color on hover.

### 6.14 Marquee tag rows

Two rows scrolling opposite directions (28s left / 32s right), `mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)`, pause on hover, content duplicated for seamless loop. Under reduced motion: hide marquee, show static wrapped tag cloud.

### 6.15 Forms & inputs

Dark inputs: `bg-surface-5 text-white border-2 border-[#ccc]→ use border-[#444]` , `p-4`, `rounded-[20px]` (hero forms) or `rounded` (compact), Poppins 0.95rem, placeholder `#777`.
- Hover: `scale-[1.02]`. Focus: `border-[#ccc]` + `ring-[5px] ring-[#ccc]/30` (visible, no outline removal). Error: `border-accent-red-soft` + message `text-[#ff6b6b] text-sm`. Disabled: `bg-[#e0e0e0] text-[#888]`.
- Selects: same as inputs, `appearance-none` + custom chevron.
- Number inputs hide spinners.
- Submit: **primary** button, centered, 15–20% width desktop / full width mobile.
- Every input has a visible `<label>` (eyebrow style) — the reference omits them; we do not.

### 6.16 Modal

`fixed inset-0 z-[9999] bg-black/85 backdrop-blur-[12px] flex items-center justify-center p-6 animate-fade-in`; panel `bg-surface-1 border border-line-strong max-w-[440px] w-full p-9 shadow-[0_24px_64px_rgba(0,0,0,.85)]` with slide-up (`translateY(16px) scale(.96)` → none, 280ms ease-out-expo); close icon top-right rotates 90° on hover. `role="dialog" aria-modal="true"`, focus trap, `Esc` to close, restore focus.

### 6.17 Footer (white) — `<SiteFooter />` (`components/sections/SiteFooter.tsx`)

`bg-white text-black font-heading font-light` · padding `pt-[10vh] pb-[6vh] px-[var(--gutter)]`.
- Eyebrow "SEND US A MAIL" (`text-[#6b6b6b]`, `text-eyebrow`/~1rem, uppercase).
- **Giant email:** `text-[clamp(2rem,5.5vw,5.5rem)] font-light border-b border-black w-fit`; hover grows slightly (`font-size ×1.025` transition .4s — implement with `scale` + `origin-left`, not font-size, to avoid reflow).
- Row of contacts (POC): name 400, role 300, `text-[0.9rem]`, columns with `gap-[3vw]`.
- "SOCIALS" eyebrow, then icon row (Instagram, Facebook, X, LinkedIn, `size-8`, `text-[#585858]`, hover → brand color: IG pink / FB `#1877f2` / LinkedIn `#0a66c2` / X black).
- Mobile: single column, email `text-[8vw]`.
- Sits directly under a black section (hard edge, no transition).

### 6.18 Smooth scroll

Use **Lenis** (`lenis` package) at the root for inertial scrolling on desktop; disable on reduced motion and when a modal/menu is open (`lenis.stop()`). Keep native scrollbar behavior accessible — do **not** hide scrollbars globally (the reference does `::-webkit-scrollbar{width:0}`; we only hide them inside carousels/marquees).

---

## 7. Page templates for the department site

Each route owns its page-specific sections in `components/pages/<route>/`; shared chrome (navbar/footer) stays in `components/sections/`.

| Route | Composition (top → bottom) |
|---|---|
| `/` Home (`components/pages/home/`) | Hero (display title + institution row; no clock/CTA in the current build) → About blurb (`text-lead`, 80% width, section hairline) → Stats strip → Featured events (sticky list or 3 cards) → Gallery mosaic → Recruiters/partners → Footer. |
| `/about` | H1 header + sidebar tabs (Vision, History, Labs, Alumni…) + domain blocks (`text-h1` title, tagline `fg-dim`, desc ≤760px) |
| `/faculty` (and `/staff`, `/students/committee`) | Header + filter tabs (Professors / Associate / Assistant / Visiting / Staff) + PersonCard grid |
| `/courses` | Header + filter tabs (UG / PG / PhD) + FeatureCard 2-up grid; syllabus as spec rows |
| `/research` | Header + lead paragraph + overview split (text / spec column) + FeatureCards for labs/groups + publications list (spec rows) |
| `/events` | Header (title left, FilterTabs right) → EventExplorer (§6.9) → optional banner for the flagship event → contact card |
| `/notices` | Header + filter tabs + list of spec-row style entries: date chip, title (Hanken 500), badge, "download ↗" text-link |
| `/placements` | Stats strip → recruiters grid → testimonials (large light quotes, `fg-2`) |
| `/contact` | Header + 3-up contact blocks (labels eyebrow; names `fg`; phones `fg-muted`, hover white; email hover `#f33`) + map; then footer |

Each page: H1 header with entry animation (§8), `main` landmark, one skewed CTA at most.

---

## 8. Motion

**Easing:** `--ease-out-expo cubic-bezier(.16,1,.3,1)` for UI hover/transform; `--ease-out-soft cubic-bezier(.22,1,.36,1)` for reveals. Durations: micro `200–250ms`, hover lift `300–350ms`, reveals `750–1050ms`, ambient loops `14–32s`.

| Pattern | Spec |
|---|---|
| Page-load hero reveal | Current hero uses the **title masked reveal** only (`overflow-hidden` wrapper, inner `translateY(105%→0)`, 1050ms, delays 140ms/240ms). The full reference pattern is: eyebrow `opacity 0→1, translateY(18px→0)` 750ms; title masked reveal; meta `translateX(18px→0)` delay 320ms; divider line `scaleX 0→1` (origin left) 950ms delay 420ms; next block delay 520ms. |
| Scroll reveal | `opacity 0→1, translateY(24px→0)` 750ms; stagger classes at 80/160/240/320/400ms. Trigger once with IntersectionObserver (`threshold .15`). |
| Hover lift | cards `-translate-y-1` (people) / `-1.5` (feature), border brightens, shadow deepens. Buttons `-translate-y-0.5`. |
| Link arrow | `↗` shifts `translate(2px,-2px)`. |
| Underline links | `underline-offset-4`. |
| Tab/detail swap | opacity fade 300ms; inner items stagger 40–260ms. |
| Ambient | marquees, pulse dot, orbit ring (dashed ring spinning 28s with a 5px glowing marker), Ken-Burns on active showcase image. |

**Reduced motion (MUST):** all animation/transition off, elements at final state, marquees replaced by static content (see CSS in §2.2).
Implement reveals with a small `useReveal()` hook or `framer-motion`'s `whileInView` (`viewport={{ once: true, amount: 0.15 }}`) — pick one library and use it everywhere.

---

## 9. Iconography & imagery

- Icons: `lucide-react` (stroke 1.5–2, `size-4`/`size-5`), plus brand icons for socials via `react-icons/fa6` or `simple-icons`. Meta icons `text-accent-cyan`; otherwise inherit text color.
- Glyph accents: `✦` as separator in marquee text, `★` for perks, `↗` for external/register links, `→` for next.
- Photography: real department photos only (labs, events, students, faculty). Dark, high-contrast, candid. No stock gradients/illustrations/3D blobs. Provide `alt` text for all images; decorative = `alt=""`.
- Image config: `next/image`, `priority` on hero only, `sizes` set for grids, `placeholder="blur"` where possible.

---

## 10. Accessibility (MUST)

1. Contrast: body/label text ≥ 4.5:1 (use `fg-muted` or lighter on black; `ink-muted #6b6b6b` or darker on white). Large (≥24px) text ≥ 3:1.
2. Visible `:focus-visible` ring on **every** interactive element (cyan, 2px, offset 3px).
3. Keyboard: menu, tabs, carousels, modals fully operable; `Esc` closes overlays; focus trap + restore.
4. Semantic landmarks: `header`, `nav`, `main`, `footer`; one `h1` per page; headings in order (uppercase is CSS only — don't type in ALL CAPS in markup).
5. Don't convey state by color alone (active tab also changes fill/underline; status has a text label).
6. Respect `prefers-reduced-motion` and `(hover: none)`.
7. Never rely on hover for essential info. Touch targets ≥ 44×44.
8. Don't hide global scrollbars; don't disable text selection except on draggable carousels.
9. Provide `aria-hidden` for decorative marquees/rail and an accessible alternative.
10. Document `lang="en"`, meaningful `<title>` and meta description per page.

---

## 11. Engineering conventions

- **File layout:** `app/(routes)/…`, `components/ui/*` (primitives: Button, Badge, Pill, Card, SectionHeader, FilterTabs, SideTabs, Modal, Input), `components/pages/<route>/*` (page-specific sections; home: Hero, Announcements, AboutDepartment, Achievements), `components/sections/*` (shared/global sections: SiteNav, SiteFooter), `lib/tokens.ts` only if JS needs token access, `content/*.ts` (typed data only). Keep page-level copy — headings, hero, about, footer — directly in the relevant page/section TSX. Use content files only for real/repeatable data such as faculty, courses, events, notices, and recruiters.
- **Typed content:** define `interface Faculty { name; role; photo?; email?; links?: {linkedin?; scholar?; web?} }` etc. Components receive typed props.
- **Server Components by default**; mark `"use client"` only for interactive pieces (nav menu, tabs, carousels, Lenis, reveals). Do not add a custom-cursor client component.
- **Tailwind-first:** use token classes (`bg-surface-2`, `text-fg-muted`). Arbitrary values only for one-off measurements listed in this doc. No hex literals in components if a token exists. No inline `style` except CSS variables (`--mx`, `--my`, `--row-idx`).
- **Responsive:** mobile-first classes; the reference uses `vw/vh` for almost all sizing — convert to `clamp()`/rem/`svh`. Use `svh`/`dvh`, not `vh`, for full-height sections on mobile.
- **No layout shift:** reserve aspect ratios for all images (`aspect-square`, `aspect-[16/10]`, logo `aspect-[757/460]`).
- **Performance:** lazy-load below-the-fold imagery, compress hero (≤ 300KB webp/avif), avoid autoplaying video unless muted/looped with poster; defer Lenis.
- **Clock:** when enabled, the hero clock component renders client-side only (avoid hydration mismatch), updates every second, timezone `Asia/Kolkata`. It is currently omitted from the home hero.

---

## 12. Do / Don't (quick reference for agents)

**Do**
- Default every page to `bg-black text-white`; use grey ladders for hierarchy.
- Use weight 300 headings, uppercase H1s, tracked eyebrow labels.
- Separate sections with hairlines (`border-line`, `border-line-section`).
- Use white as the primary CTA, red on hover; cyan only as a tiny accent.
- Darken and gradient-overlay all photos behind text.
- Animate with the two defined easings; reveal once on scroll.
- Keep one skewed hero CTA per page; everything else rectangular/pill.
- Convert reference `vw` sizing into `clamp()`; keep ≥ AA contrast.

**Don't**
- Don't add colors, gradients, glassmorphism, neon glows or emojis beyond what's specified.
- Don't use bold (≥600) for headings other than H3 card titles and the hero display.
- Don't round sharp editorial components or sharpen rounded feature cards.
- Don't use `#4a4a4a`/`#555` for text people must read.
- Don't remove focus outlines, hide global scrollbars, or hijack scroll without a reduced-motion fallback.
- Don't use drop shadows on resting cards other than the specified feature-card shadow.
- Don't use more than two typefaces: Hanken Grotesk + Poppins.
- Don't use the Elan & nVision name, branding, imagery, or copy — only its visual language.

---

## 13. Acceptance checklist (run before finishing any page)

- [ ] Fonts: headings Hanken Grotesk, body Poppins; no other families.
- [ ] Only tokens from §2.2/§3 used; no stray hex values.
- [ ] H1 is light + uppercase; eyebrow + hairline header present.
- [ ] Contrast ≥ AA (check muted text), focus ring visible on all controls.
- [ ] Mobile (≤ 992px): nav collapsed, grids stacked, rail hidden, tap targets ≥ 44px; native cursor remains visible (no custom cursor).
- [ ] Images darkened, have `alt`, reserved aspect ratios, `next/image`.
- [ ] Reveal/hover motion uses the two easings; reduced-motion verified.
- [ ] Keyboard path works for menu, tabs, carousel, modal.
- [ ] Logo uses `public/logo.svg` (or flagged fallback).
- [ ] Page-specific sections live in `components/pages/<route>/`; shared `SiteNav`/`SiteFooter` live in `components/sections/`.

---

*Source reference: visual language of elannvision.org (stylesheet + screenshots provided by the department team). Hanken Grotesk and Poppins replace the reference's custom display faces by design decision.*