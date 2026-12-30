# kirtimd.com

a digital garden. static [Astro](https://astro.build), plain CSS, Markdown content.

```sh
nvm use          # node 26 (.nvmrc)
npm install
npm run dev      # http://localhost:4321
npm run dev:fixtures   # the same, plus sample notes from src/fixtures/ (never built for real)
npm run build    # astro check + static build into dist/
```

- notes: `src/content/garden/*.md` (frontmatter: `docs/garden-notes.md`)
- projects: `src/content/projects/*.md`
- readme: `src/content/readme.md`
- design: `DESIGN.md` is the spec; tokens live in `src/styles/tokens.css`
