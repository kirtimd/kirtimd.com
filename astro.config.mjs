// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kirtimd.com',
  output: 'static',
  // pages are folders (garden/index.html), and Amplify redirects /garden to /garden/,
  // so every link carries the slash and no click pays for a redirect
  trailingSlash: 'always',
  // fetch a page when its link is hovered, so a transition doesn't wait on the network
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap()],
  markdown: {
    // code is plain ink on the soft background; highlighter themes would fight the palette
    syntaxHighlight: false,
  },
  // Space Mono, self-hosted at build time. tokens.css points at --font-space-mono.
  // Geist Mono and Fragment Mono stay out of the bundle until a redesign uses them.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Space Mono',
      cssVariable: '--font-space-mono',
      weights: [400, 700],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      display: 'swap',
      fallbacks: ['ui-monospace', 'Menlo', 'monospace'],
      optimizedFallbacks: true,
    },
  ],
});
