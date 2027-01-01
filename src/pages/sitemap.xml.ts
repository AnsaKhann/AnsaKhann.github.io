import type { APIRoute } from 'astro';
import { pricingPlans } from '../content/services';
import { brandPages } from '../content/brand-pages';
import { routes } from '../content/pages';
import { getPublishedPosts } from '../lib/blog';
import { blogIndexURL, postURL, siteUrl } from '../lib/blog-posts';
import { firstCommitted, lastChanged } from '../lib/git-dates.mjs';

const isoDate = (date: Date) => date.toISOString().slice(0, 10);
const blogFolder = 'src/content/blog';

// Google ignores <priority> and <changefreq>, and only trusts <lastmod> when it is accurate, so each
// page lists the files that hold its content and takes its date from git.
export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const added = firstCommitted(blogFolder);

  // A post cannot have changed before it was added to the site, whatever date it shows.
  const postPages = posts.map((post) => ({
    loc: postURL(post),
    lastmod: [isoDate(post.data.updatedDate ?? post.data.pubDate), added.get(`${blogFolder}/${post.id}.md`) ?? '']
      .sort()
      .at(-1)
  }));

  const pages: { loc: string; lastmod?: string }[] = [
    {
      loc: '/',
      lastmod: lastChanged(
        'src/pages/index.astro',
        'src/content/home.ts',
        'src/content/services.ts',
        'src/content/service-areas.ts'
      )
    },
    ...pricingPlans.map((plan) => ({
      loc: plan.pageHref,
      lastmod: lastChanged(
        plan.pageHref === routes.ovenRepair ? 'src/content/oven-repair.ts' : 'src/content/repair-pages.ts',
        'src/content/services.ts',
        'src/content/service-areas.ts'
      )
    })),
    ...brandPages.map((brand) => ({
      loc: brand.pageHref,
      lastmod: lastChanged('src/content/brand-pages.ts', 'src/content/service-areas.ts')
    })),
    { loc: blogIndexURL, lastmod: postPages.map((page) => page.lastmod ?? '').sort().at(-1) },
    ...postPages,
    { loc: '/privacy/', lastmod: lastChanged('src/pages/privacy.astro') },
    { loc: '/terms/', lastmod: lastChanged('src/pages/terms.astro') }
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    ({ loc, lastmod }) => `  <url>
    <loc>${siteUrl}${loc}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(sitemapXml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
};
