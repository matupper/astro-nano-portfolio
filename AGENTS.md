# AGENTS.md

Guidance for agents working in this repo — Matías Tupper's personal portfolio and dev blog, built on
the [Astro Nano](https://github.com/markhorn-dev/astro-nano) theme (Astro + Tailwind, no UI framework).

## What this site is for

Personal site, professional portfolio, and dev journal for a software engineer (Oregon State '26)
who builds with AI tools; graphics and game dev are for-fun interests, not the headline.

**Authorship (updated Dec 2026):** agents may *draft* journal posts and site copy (for example from
a project status update), but always as `draft: true` or in a PR for Matías to edit before it goes
live. Never publish agent-written prose without his edit. When Matías hands over finished content,
post it as given: correct collection, frontmatter, placement and images, no unrequested rewrites.

**Copy style:** headers are plain and minimal ("About", "Journal"), never slogans or taglines.
Personality goes in body text. Mention AI as a fact about how he works, not as a claim.

## Repo structure

- `src/content/{blog,work,projects,play,reviews}/` — Astro content collections, schema in `src/content/config.ts`.
- `src/consts.ts` also holds page copy that isn't a collection: `TAGLINE`, `INTRO` (home), `NOW`
  (home "Now" card), and `ABOUT` (About intro and "Off the clock" lines). Empty values are hidden.
- `src/assets/about/` — About-page portrait photos; every image there cycles, in file-name order.
- Nav label "journal" points at the `/blog` route (kept so old links still work).
- `src/pages/` — route files (blog index/post, work, projects, RSS, robots.txt).
- `src/components/` — Astro components (Header, Footer, ArrowCard, Container, etc.).
- `src/layouts/PageLayout.astro` — shared page shell (head, header, footer).
- `src/consts.ts` — site-wide metadata: name, email, socials, per-section titles/descriptions,
  and homepage item counts (`NUM_POSTS_ON_HOMEPAGE`, etc.).
- `src/styles/global.css`, `tailwind.config.mjs` — design tokens (see Design below).
- `scripts/sync-demos.mjs` — copies `src/content/projects/JS-3D-renderer/demo` into
  `public/demos/js-3d-renderer` at `predev`/`prebuild` time so it can be served as a static asset.
  If a future interactive project demo needs the same treatment, add it to the `syncDemo` calls
  at the bottom of that script.

## Content-authorship workflow

Each collection is loaded via `astro/loaders/glob` (`src/content/config.ts`) with a zod schema.
Matching frontmatter + file placement is everything — get this right and the post "just works."

**Blog / journal** (`src/content/blog/<NN>-<slug>/index.md(x)` — scaffold with
`npm run new-post -- "Title" tag1,tag2`, which creates the next numbered folder as a draft):
```yaml
title: "Post Title"
description: "One-sentence description"
date: "MM/DD/YYYY"   # z.coerce.date() — MM/DD/YYYY or "Mon D YYYY" both parse
tags: ["ai", "mobile"]                  # optional, shown as #tags
builtWith: "Expo · TypeScript · Claude Code"  # optional "built with" line
project: "guitar-journal"               # optional, a folder name in src/content/projects
draft: false          # optional; omit or false to publish
```
Existing posts live in numbered folders (`01-first-post`, `02-happy-new-years`, ...) — follow that
numbering convention for ordering/discoverability, though the date field controls actual sort order.
Images referenced from the post body live alongside `index.md` in the same folder and are referenced
with relative paths, e.g. `![alt text](./Char1Walk.gif)`.

**Projects** (`src/content/projects/<slug>/index.md(x)` — see `pulsar-map-visualization/`):
```yaml
title: "Project Title"
description: "One-sentence description"
date: "Jun 30 2026"
demoURL: ""            # optional — live demo link
repoURL: "https://..." # optional — source repo link
status: "in progress"  # optional — shows instead of the date and sorts first
stack: "Unity"         # optional — short label on cards
thumbnail: "./preview.gif" # optional — card image, relative to index.md (gifs stay animated)
draft: false           # optional
```
The loader pattern is `**/index.{md,mdx}` specifically so a project folder can hold extra files
(demo code, gifs, a README) without Astro trying to parse them as separate entries — only
`index.md`/`index.mdx` is treated as the collection entry. Project images work the same as blog
images: relative paths from the project's own folder.

**Play** (`src/content/play/<slug>/index.md`) — game dev and graphics side projects. The "play"
nav link and home section only appear once at least one entry has `draft: false`:
```yaml
title: "Hunter Hunted"
description: "Optional one-liner"
cover: "./cover.png"   # screenshot in the same folder
date: "Dec 20 2026"
link: "https://..."    # optional
draft: false
```

**Reviews** (`src/content/reviews/<kind>-<slug>.md` — scaffold with
`npm run new-review -- movie "Title" 4.5`). The newest movie and book show on the About page as
"last watched" / "last read"; all of them list on `/reviews`. The first paragraph is the quote:
```yaml
kind: movie            # or book
title: "Title"
creator: "Director"    # or author
year: 1971             # optional
rating: 4.5            # 0.5–5, half steps
date: "2026-12-18"
cover: "./poster.jpg"  # optional
```

**Work** (`src/content/work/<slug>.md` — flat files, e.g. `fiveguys.md`):
```yaml
company: "Company Name"
role: "Job Title"
dateStart: "2023-01-01"
dateEnd: "2024-01-01"   # or a string like "Present"
```

When posting new content: create the file(s) in the right place with this exact frontmatter shape,
place any images the content references alongside it, and leave the prose exactly as given. If
something Matías hands over is missing a required field (e.g. no `date`), ask rather than inventing
a value.

## Design consistency

The site's look is an intentionally simple gray/blue scheme, defined as Tailwind theme tokens in
`tailwind.config.mjs` under `theme.extend.colors.theme` (backed by CSS custom properties wired up in
`src/styles/global.css`):

- Backgrounds: `bg-light` (`#DDDDDD`, Alabaster Grey) / `bg-dark` (`#3D3D3D`, Gunmetal)
- Text: `text-heading-*` (Gunmetal/Alabaster) and softened `text-primary-*` variants
- Accent: `text-accent` / `text-accent-muted` — Royal Blue (`rgba(54, 101, 211, ...)` / `#3556AC`)
- Borders and hover states derive from the same grey/blue pair at varying opacity

**Brand mark:** `public/MATCube.svg`, Matías's RGB cube with "MAT" (XYZ axes + his initials), is
his personal branding. It sits next to his name in the header and is the favicon. Keep it.

Dec 2026 facelift additions (same palette): JetBrains Mono for labels and dates (`font-mono`,
`.label`, `.meta`), `text-link-*` (royal blue tuned for 4.5:1 contrast), `text-muted-*`, and solid
`accent` (#3665D3) for buttons and dots. Shared utility classes live at the end of `global.css`.

**Preserve this palette** — it is the established look and should not be redesigned wholesale. If a
future task calls for a *new* accent/decorative element (not a palette change), Matías's interest is
computer graphics and the standard 3D-axis color convention (X=red, Y=green, Z=blue) is fair game as
a thematic accent language for that specific new element — not a basis for re-theming the whole site.

## Mobile responsiveness

The site's responsiveness comes from restraint, not breakpoint utilities: `Container.astro` wraps
page content in a single `mx-auto max-w-screen-sm px-5` div, and the rest of the layout is simple
stacked block/flex content with no fixed-width or multi-column layouts to break on narrow screens.
There are effectively no `sm:`/`md:`/`lg:` breakpoint classes in use. Keep new UI within this
pattern (narrow max-width column, fluid stacking) rather than introducing grid/flex layouts that
need explicit breakpoints to behave on mobile.

## Local dev / build

Package manager: repo has both `package-lock.json` and `pnpm-lock.yaml` present; either works, but
check which one is actually in use before adding dependencies (avoid updating both lockfiles).

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `localhost:4321` (runs `sync-demos.mjs` first) |
| `npm run build` | `astro check` + `astro build` → `./dist/` (runs `sync-demos.mjs` first) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` / `lint:fix` | ESLint |

`astro.config.mjs` has no deployment adapter configured (static output, no Vercel/Netlify adapter
despite the leftover theme deploy buttons in `README.md` — those are unused boilerplate from the
upstream Astro Nano template, not a live deploy path). `site:` is `https://matiastupper.com`.
`package-lock.json` (npm) is the lockfile in use; `pnpm-lock.yaml` is stale template leftover.

**Deploy target**: the live site is matiastupper.com, deployed via AWS Route53. No deploy
automation (CI workflow, adapter, hosting config) for this exists in the repo — there is no
`.github/workflows/`. Treat the actual deploy mechanism as external to this repo unless/until
infra config shows up here; don't invent a pipeline that isn't present.

## Planned, not built yet

- Spotify "listening now" card on the About page (needs a small server function or a scheduled
  "recently played" refresh, since the site is static).

## Maintaining this file

Keep this file for knowledge useful to almost every future agent session in this project.
Prefer a pointer to the authoritative file, command, or doc over duplicating details that live
in the code. Update it when you learn something that would have saved you time if you'd known it
at the start of a session, and prune anything that no longer matches the repo.
