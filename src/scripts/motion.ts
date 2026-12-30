// labels each client-side navigation so motion.css can choose its choreography (DESIGN.md § Motion)
import type { TransitionBeforePreparationEvent, TransitionBeforeSwapEvent } from 'astro:transitions/client';

type Kind = 'home' | 'list' | 'detail' | 'other';

function kind(url: URL): Kind {
  const parts = url.pathname.split('/').filter(Boolean);
  if (parts.length === 0) return 'home';
  if (parts.length === 1 && ['garden', 'projects', 'readme'].includes(parts[0])) return 'list';
  if (parts.length === 2 && ['garden', 'projects'].includes(parts[0])) return 'detail';
  return 'other';
}

/** the row whose title should fly, if this navigation is a click on a row */
function flyingRow(event: TransitionBeforePreparationEvent | TransitionBeforeSwapEvent) {
  if (event.direction === 'back' || kind(event.to) !== 'detail') return null;
  return event.sourceElement?.closest<HTMLElement>('.row') ?? null;
}

function label(root: HTMLElement, event: TransitionBeforePreparationEvent | TransitionBeforeSwapEvent) {
  root.dataset.nav = `${kind(event.from)}-${kind(event.to)}`;
  root.toggleAttribute('data-flight', flyingRow(event) !== null);
}

// the old page: label it, and turn the clicked title bold before anything is captured
document.addEventListener('astro:before-preparation', (event) => {
  label(document.documentElement, event);
  flyingRow(event)?.classList.add('flying');
});

// the new page: the same label, plus data-arrive so its parts come in one after another
document.addEventListener('astro:before-swap', (event) => {
  const root = event.newDocument.documentElement;
  label(root, event);
  root.toggleAttribute('data-arrive', true);
});
