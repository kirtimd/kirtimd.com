# kirtimd design

The living record of how the site looks, reads and moves. If code and this file
disagree, fix one of them. All values live in `src/styles/tokens.css`; nothing
else names a font, colour or duration.

The clickable prototype is `design/Site.dc.html`, and `design/Decisions.dc.html`
summarises the same decisions. Both come from the design canvas.

## Type

- **v1: Space Mono everywhere.** name 400 · titles 700 · headings 700 · list
  titles 400 · text 400 · italics for emphasis and quotes.
- **Kept for a later redesign: Geist Mono.** It's elegant where Space Mono makes a
  statement. Titles thin 200, headings 600, text 400, light 300 for intros and
  dates. It has no italics, so emphasis uses weight 500. It also pairs with
  Space Mono either way round: Space titles with Geist text, or Geist titles
  with Space text.
- **Also kept, and the safest fallback: Fragment Mono.** It has one weight plus
  italics, so bold leans on colour.
- Two roles: **titles** (the name and breadcrumb, list titles, page titles and
  headings) and **text** (paragraphs, dates, tags and meta lines). List titles
  always use the titles font, so a title can fly from its list to its page
  without changing font.
- Everything is lowercase, in Kirti's voice. Dates are ISO (2026-12-26).

## Colour

- **v1: clay & umber.** clay paper #F5EAE3, umber ink #3A2925, warm greys #5F4842
  (secondary) and #7A615A (tertiary), rules #E8D8CE.
- **Dark (follows the system setting):** the neutral dark background #121311 with
  clay-cream ink #F1E4DC and warm greys #CDB8AD and #A08A80.
- **Olive #566B33 (dark #A9BD7E) has exactly three jobs:** links inside writing
  (olive and underlined, footnote markers included), the `[exp]` tag, and the
  line beside a block quote. **Rust #9A4232 (dark #E59A82)** is only
  for `[dead]`.
- Everything else you can click gets a thin dark underline on hover, never olive.
- Text selection is inverse video: ink background, paper text.
- Kept as options on the design board: paper (the original off-white #F8F7F4 with
  #1B1B19 ink), oat & walnut, sage & forest, heather & aubergine, linen & indigo,
  straw & bark. All pass contrast for the faintest text.

## Structure

- **home** (`/`): the name `kirtimd`, with `/garden`, `/projects` and `/readme`
  stacked off it and lined up on the slash. Nothing else.
- **list pages** (`/garden`, `/projects`, `/readme`): the name becomes a big
  breadcrumb, `kirtimd/garden`, at the name's size. The list or text sits below.
  - garden rows: `date · title · [tag]`, with a key line under the list:
    `[exp] experiment · [note] note · [log] running log · [dead] didn’t work, kept anyway`.
  - project rows: name, then its one-line summary in grey.
  - readme: four paragraphs (the first a little larger), then github,
    linkedin and rss.
- **detail pages** (`/garden/<slug>`, `/projects/<slug>`): a small breadcrumb,
  `kirtimd / garden` at text size, then a big title.
  - note: title, then a meta line (`planted · tended · [tag] · project`), then the body.
  - project: title, then its description as a lede, then `N notes · started YYYY-MM`,
    then its notes in garden rows.
- The breadcrumb never goes deeper than one level. The title carries the rest.
- One centred column, 640px max, 24px side gutters on phones.
- An empty garden shows one quiet line: *nothing planted yet. the first note is on its way.*

## Motion

One vocabulary everywhere:

1. **Leaving is quick and together:** 160ms fade, no stagger.
2. **Moving glides:** one curve, `cubic-bezier(.2,.7,.2,1)`. 320ms for a path
   sliding, 420ms for a title flying.
3. **Arriving is one after another:** 280ms fade plus a 6px rise. Rows are 45ms
   apart (first 10 only), note blocks 70ms apart (first 8 only), home paths
   80ms apart.

Each transition:

- **home → a list page:** the other two paths fade; the chosen path slides up
  beside the name and becomes the breadcrumb. Then the rows arrive one by one.
- **list page → home:** the reverse. The current path slides back down into its
  place in the stack while the other two fade in around it.
- **list → note or project (the flight):**
  1. On click, the hover underline clears (120ms). In Space Mono the title turns
     bold at once, still at list size; Space Mono's regular and bold are the
     same width, so nothing shifts. Variable fonts (Geist Mono) blend the
     weight during the flight instead.
  2. The other rows fade (160ms).
  3. After 60ms, the big breadcrumb shrinks to the small crumb while the title
     grows and moves into the title position. Its letter spacing and line
     height ease to the title's values, so it lands exactly where the real
     title sits.
  4. The meta line and body then arrive one block at a time.
- **detail → its list:** the detail page fades out (160ms), the small crumb grows
  back into the big breadcrumb, and the rows arrive.
- **project page → one of its notes:** the note's title flies up to replace the
  project name, and the crumb fades `projects` out and `garden` in.
- **Reduced motion:** every change is instant.

In the code: `src/styles/motion.css` holds the choreography (view transitions plus
staggered arrivals) and `src/scripts/motion.ts` labels each navigation so the CSS
knows which one is running. Browsers without view transitions get plain page loads.

## Changing the design later

1. Change it on the design canvas first.
2. Save the changed board into `design/` under the same file name.
3. Ask Claude Code to compare the old and new versions of the board and carry
   over only what changed. Token-level changes (fonts, colours, timings) go in
   `src/styles/tokens.css`.
4. Push a branch. Amplify builds a preview link before anything goes live.
