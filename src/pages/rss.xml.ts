import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getNotes } from '../lib/content';

// one item per planted note. tending a note doesn't add an item.
export async function GET(context: APIContext) {
  const notes = await getNotes();
  return rss({
    title: 'kirtimd',
    description: 'kirtimd: digital garden, experiments and notes',
    site: context.site!,
    items: notes.map((note) => ({
      title: note.data.title,
      pubDate: note.data.planted,
      link: `/garden/${note.id}/`,
      categories: [note.data.type, note.data.project.id],
    })),
    customData: '<language>en</language>',
  });
}
