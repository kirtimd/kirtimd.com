# Build brief: kirtimd.com v1

For Claude Code. This is the one-time brief to build v1; `DESIGN.md` is the
living spec you follow afterwards. Read both before starting.

## What we're building

A static personal site and digital garden at kirtimd.com. It's minimal: a name,
three places (garden, projects, readme), lists and notes. The design is
settled; see `DESIGN.md` and the clickable prototype in `design/Site.dc.html`.

## Stack

- **Astro**, static output (`output: 'static'`), TypeScript, no UI framework.
- **Content collections** for notes and projects (Markdown); a single entry for the readme.
- **No CSS framework.** Plain CSS with the custom properties in `src/styles/tokens.css`.
- **Page transitions:** Astro's `<ClientRouter />` with `transition:name` for the
  shared elements (the breadcrumb, and each title in its list and on its page).
  Browsers without support get normal page loads, which is fine.
- **Fonts:** Space Mono (400, 700, 400 italic, 700 italic), self-hosted with
  `font-display: swap`. Keep Geist Mono and Fragment Mono out of the bundle
  until a redesign uses them.
- **RSS** via `@astrojs/rss`.

## Getting started

1. Scaffold Astro in this repo, keeping the existing files.
2. Move `seed/tokens.css` to `src/styles/tokens.css`.
3. Move `seed/content/*` into `src/content/`, define the collections (schemas
   below), and delete `seed/`.

## Content model

`src/content/garden/*.md`, one file per note; the file name is the slug:

```yaml
title: hello, garden
planted: 2026-12-26     # first published, never changes; sorts the garden (newest first)
tended: 2026-12-26      # last meaningful edit
type: note              # note | log | exp | dead
project: intercropping  # motif | tributary | intercropping
draft: false            # true = left out of the build
```

`src/content/projects/*.md`: `title`, `summary` (the one-liner), `started`
(YYYY-MM), `order`; the body is the description. A project's notes are the
garden notes whose `project` matches its slug.

`src/content/readme.md`: frontmatter `links` (label, href, text) and four
paragraphs of body.

## Routes

| route | page |
|---|---|
| `/` | home: the name with the three paths |
| `/garden` | big breadcrumb + note rows + key line (or the empty-state line) |
| `/garden/[slug]` | small crumb + note |
| `/projects` | big breadcrumb + project rows |
| `/projects/[slug]` | small crumb + project title, description, meta, its notes |
| `/readme` | big breadcrumb + readme |
| `/rss.xml` | one item per planted note (tending doesn't add an item) |
| `/404` | small crumb `kirtimd`, a short line, links to garden and home |

Redirect the old site's `/blog` and `/blog/*` to `/garden` (301).

## Page details

Match the prototype; `DESIGN.md` has the rules.

- `<title>` follows the path: `kirtimd`, `kirtimd/garden`, `hello, garden · kirtimd`.
- Each list page has a visually hidden `<h1>` (the breadcrumb is the visible heading).
  Detail pages use the title as the `<h1>`.
- The meta line on a note: `planted 2026-12-26 · tended 2026-12-26 · [note] · intercropping`,
  with the tag coloured by type.
- Notes support headings (h2), lists, block quotes, links (olive and underlined),
  inline code, code blocks and footnotes. Style them from the tokens.
- Head: description, canonical URL, an RSS `<link>`, Open Graph tags (a plain
  card with the page title in Space Mono on paper is enough for v1), favicon
  (`k/` in Space Mono bold, umber ink on clay).
- Light and dark follow the system setting.

## Motion

Implement the transitions in `DESIGN.md` § Motion. The prototype's script shows
the exact choreography and timings; treat it as reference, not code to copy.

- Shared-element morphs (breadcrumb grow and shrink, a title flying from its row
  to its page) use view transitions with matching `transition:name`s.
- Staggered arrivals: CSS animations with `animation-delay: calc(var(--i) * var(--stagger-rows))`,
  where `--i` is set per item (capped at 10 rows or 8 blocks).
- Space Mono's switch to bold happens on click (add a class before navigating),
  so the morph runs bold to bold.
- Everything respects `prefers-reduced-motion` through the tokens.
- The back button must play the reverse naturally.

## Accessibility and quality bar

- Touch targets ≥ 44px, visible focus rings, real links (no click-only divs), and
  contrast passing WCAG AA in both themes.
- No layout shift when fonts load (size-adjust fallback or preload).
- Lighthouse ≥ 95 across the board on a note page.
- It works with JavaScript off: every page is plain HTML, and only the
  transitions need JS.

## Deploy (AWS Amplify)

- Connect the GitHub repo in Amplify Hosting. Build command `npm run build`,
  output directory `dist`, current Node LTS.
- Custom domain: kirtimd.com is in Route 53, so add it in Amplify, which sets up
  DNS and HTTPS. Redirect `www` to the bare domain.
- Branch previews: turn on previews for pull requests.
- Add the `/blog` redirects as Amplify rewrites if the static redirect doesn't cover them.

## v1 scope

- **In v1:** home, garden (empty state), projects (motif, tributary, intercropping),
  readme, the 404 page, RSS, transitions, light and dark.
- **Second deploy:** `hello-garden.md`, Kirti's first note.
- **Before launch:** check the three projects' `started` dates; they are
  placeholders carried over from the mock-up.
- **Not in v1:** search, tags pages, comments, analytics, and a theme toggle
  (the system setting decides).

## Repo hygiene

- The repo is public, so keep drafts and unfinished notes outside it.
- No secrets in the repo; a static site shouldn't need any.
- `design/` holds the design canvas boards. Don't edit them by hand; they're
  replaced from the canvas.
