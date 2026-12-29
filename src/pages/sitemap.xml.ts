import type { APIRoute } from 'astro';
import { sections } from '../content';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://svaduka.com');
  const articles = Object.keys(import.meta.glob('./publications/*.{astro,md,mdx}'))
    .filter(path => !/\/index\.(astro|md|mdx)$/.test(path))
    .map(path => '/publications/' + path.split('/').pop()!.replace(/\.(astro|md|mdx)$/, '') + '/');
  const routes = [...new Set(['/', ...sections.map(([slug]) => '/' + slug + '/'), ...articles])].sort();
  const escapeXml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const urls = routes.map(route => '  <url><loc>' + escapeXml(new URL(route, origin).href) + '</loc></url>').join('\n');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n', { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
