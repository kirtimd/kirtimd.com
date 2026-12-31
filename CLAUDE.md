# kirtimd.com

Static Astro site: a digital garden. Content is Markdown; the design is fixed and
documented.

- Read `DESIGN.md` before changing anything visual or any motion. It's the spec.
- Fonts, colours, sizes and timings live only in `src/styles/tokens.css`. Never
  hard-code them elsewhere.
- Notes are `src/content/garden/*.md`, projects are `src/content/projects/*.md`,
  and the readme is `src/content/readme.md`. Frontmatter schemas are in `src/content.config.ts`.
- `design/*.dc.html` are boards from the design canvas, there for reference.
  Don't edit them. When one is replaced, compare it with the previous version
  and carry over only what changed.
- The copy is lowercase and in Kirti's voice. Don't rewrite it unasked.
- The repo is public: no secrets, no drafts.
- Node 24 (`.nvmrc`, which Amplify reads too). `npm run build` runs `astro check` first, so type errors fail the build.
- Deploys: Amplify builds `main` to kirtimd.com and gives every pull request a preview link.
