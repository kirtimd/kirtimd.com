/*
  Build-time images: the Open Graph cards and the favicon.
  Satori turns Space Mono into vector paths, sharp rasterises them.
  Colours and tracking come from src/styles/tokens.css (light theme), so the
  cards follow the site when a token changes.
*/
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

const root = process.cwd();
const tokens = readFileSync(join(root, 'src/styles/tokens.css'), 'utf8');

/** the first (light-theme) value of a token in tokens.css */
function token(name: string): string {
  const m = tokens.match(new RegExp(`--${name}:\\s*([^;]+);`));
  if (!m) throw new Error(`token --${name} not found in tokens.css`);
  return m[1].trim();
}

const paper = token('paper');
const ink = token('ink');
const ink2 = token('ink-2');
const trackTitle = parseFloat(token('track-title')); // em
const trackName = parseFloat(token('track-name'));

const fonts = [
  { name: 'Space Mono', weight: 400 as const, style: 'normal' as const,
    data: readFileSync(join(root, 'src/og/fonts/SpaceMono-Regular.ttf')) },
  { name: 'Space Mono', weight: 700 as const, style: 'normal' as const,
    data: readFileSync(join(root, 'src/og/fonts/SpaceMono-Bold.ttf')) },
];

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node =>
  ({ type, props: { style, children } });

// satori's types expect React elements; these plain objects are the same shape.
const svg = (node: Node, width: number, height: number) =>
  satori(node as never, { width, height, fonts });

const png = async (s: string, width?: number): Promise<Uint8Array<ArrayBuffer>> => {
  const img = sharp(Buffer.from(s));
  return new Uint8Array(await (width ? img.resize(width) : img).png().toBuffer());
};

/* ---------- Open Graph card: 1200 × 630 ---------- */

export type Card =
  /** a list page: the breadcrumb big, as on the page (kirtimd in ink-2) */
  | { kind: 'crumb'; here?: string }
  /** a note or project: the small breadcrumb above, the title below */
  | { kind: 'title'; parent: string; title: string };

const W = 1200, H = 630, PAD = 80;
const NAME = 72, TITLE = 64, SMALL = 32;

function name(here?: string): Node {
  const style = { fontSize: NAME, letterSpacing: NAME * trackName, lineHeight: 1.2 };
  return h('div', { display: 'flex', ...style }, [
    h('span', { color: here ? ink2 : ink }, 'kirtimd'),
    ...(here ? [h('span', { color: ink }, `/${here}`)] : []),
  ]);
}

export async function card(c: Card): Promise<Uint8Array<ArrayBuffer>> {
  const body =
    c.kind === 'crumb'
      ? [h('div', { display: 'flex' }, ' '), name(c.here)]
      : [
          h('div', { display: 'flex', fontSize: SMALL, color: ink2 }, `kirtimd/${c.parent}`),
          h('div', {
            display: 'block', fontSize: TITLE, fontWeight: 700, color: ink,
            letterSpacing: TITLE * trackTitle, lineHeight: 1.15, lineClamp: 4,
          }, c.title),
        ];
  const node = h('div', {
    width: W, height: H, boxSizing: 'border-box', display: 'flex', flexDirection: 'column',
    justifyContent: 'space-between', padding: PAD, background: paper,
    fontFamily: 'Space Mono',
  }, body);
  return png(await svg(node, W, H));
}

/* ---------- favicon: k/ in Space Mono bold, umber on clay ---------- */

/** radius 0 for the apple-touch icon: iOS rounds the corners itself */
export async function faviconSvg(radius = 12): Promise<string> {
  const S = 64;
  const node = h('div', {
    width: '100%', height: '100%', display: 'flex', alignItems: 'center',
    justifyContent: 'center', background: paper, borderRadius: radius,
    fontFamily: 'Space Mono', fontWeight: 700, fontSize: 40, color: ink,
    letterSpacing: -6, paddingBottom: 4,
  }, 'k/');
  return svg(node, S, S);
}

export const faviconPng = async (size: number, radius?: number) =>
  png(await faviconSvg(radius), size);

/** a .ico holding one PNG (every browser since IE has read these) */
export async function faviconIco(): Promise<Uint8Array<ArrayBuffer>> {
  const p = await faviconPng(32);
  const head = new Uint8Array(22);
  const v = new DataView(head.buffer);
  v.setUint16(2, 1, true);            // type: icon
  v.setUint16(4, 1, true);            // one image
  head[6] = 32; head[7] = 32;         // 32 × 32
  v.setUint16(10, 1, true);           // colour planes
  v.setUint16(12, 32, true);          // bits per pixel
  v.setUint32(14, p.length, true);    // image size
  v.setUint32(18, 22, true);          // image offset
  const out = new Uint8Array(22 + p.length);
  out.set(head); out.set(p, 22);
  return out;
}
