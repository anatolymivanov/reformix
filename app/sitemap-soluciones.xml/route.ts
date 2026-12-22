import { listLiveSitemapPaths } from '@/lib/product-landings/registry';
import { getSiteUrl } from '@/lib/site-url';
import {
  buildUrlsetXml,
  SITEMAP_XML_HEADERS,
  type SitemapUrlEntry,
} from '@/lib/sitemap-xml';

export async function GET() {
  const baseUrl = getSiteUrl();
  const now = new Date();
  const urls: SitemapUrlEntry[] = listLiveSitemapPaths().map((path) => ({
    loc: `${baseUrl}${path}`,
    lastmod: now,
    changefreq: 'weekly',
    priority: path.split('/').filter(Boolean).length === 1 &&
      ['soluciones', 'actuaciones', 'problemas', 'situaciones'].includes(
        path.slice(1),
      )
      ? 0.8
      : 0.7,
  }));

  return new Response(buildUrlsetXml(urls), { headers: SITEMAP_XML_HEADERS });
}
