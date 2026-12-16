import { langs, pages } from '../site.mjs';

export const GET = ({ site }) => {
  const urls = pages
    .flatMap((p) => langs.map((l) => p[l.code][0]))
    .map((path) => `<url><loc>${new URL(path, site).href}</loc></url>`)
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
