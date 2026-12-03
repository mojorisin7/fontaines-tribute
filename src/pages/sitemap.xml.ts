// sitemap.xml: every page in the menu, so search engines find them all. Submit it in Google Search Console.
import type { APIRoute } from 'astro';
import { nav } from '../config';

export const GET: APIRoute = ({ site }) => {
  const urls = nav.map((item) => new URL(item.href === '/' ? '/' : `${item.href}/`, site).href);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
