import { langs, pages } from '../site.mjs';

export const GET = ({ site }) => {
  const abs = (path) => new URL(path, site).href;
  const urls = pages
    .flatMap((p) => {
      const alternates = [
        ...langs.map((l) => `<xhtml:link rel="alternate" hreflang="${l.code}" href="${abs(p[l.code][0])}"/>`),
        `<xhtml:link rel="alternate" hreflang="x-default" href="${abs(p.en[0])}"/>`,
      ].join('');
      return langs.map((l) => `<url><loc>${abs(p[l.code][0])}</loc>${alternates}</url>`);
    })
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
