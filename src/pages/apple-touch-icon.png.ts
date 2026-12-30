import type { APIRoute } from 'astro';
import { faviconPng } from '../og/render';

export const GET: APIRoute = async () =>
  new Response(await faviconPng(180, 0), { headers: { 'Content-Type': 'image/png' } });
