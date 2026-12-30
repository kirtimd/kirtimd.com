import type { APIRoute, GetStaticPaths } from 'astro';
import { card, type Card } from '../../og/render';
import { getNotes, getProjects } from '../../lib/content';

// one card per page: /og/index.png, /og/garden.png, /og/garden/<note>.png …
// Base.astro points og:image at the card matching the page's path.
export const getStaticPaths = (async () => {
  const pages: { path: string; card: Card }[] = [
    { path: 'index', card: { kind: 'crumb' } },
    { path: 'garden', card: { kind: 'crumb', here: 'garden' } },
    { path: 'projects', card: { kind: 'crumb', here: 'projects' } },
    { path: 'readme', card: { kind: 'crumb', here: 'readme' } },
    ...(await getNotes()).map((n) => ({
      path: `garden/${n.id}`,
      card: { kind: 'title', parent: 'garden', title: n.data.title } as Card,
    })),
    ...(await getProjects()).map((p) => ({
      path: `projects/${p.id}`,
      card: { kind: 'title', parent: 'projects', title: p.data.title } as Card,
    })),
  ];
  return pages.map(({ path, card }) => ({ params: { path }, props: { card } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(await card(props.card as Card), { headers: { 'Content-Type': 'image/png' } });
