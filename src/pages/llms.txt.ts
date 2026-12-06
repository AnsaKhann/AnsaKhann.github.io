import type { APIRoute } from 'astro';
import { generateLlmsText } from '../content/seo';
import { brandPages } from '../content/brand-pages';
import { getPublishedPosts } from '../lib/blog';
import { postURL, siteUrl } from '../lib/blog-posts';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const articles = posts.length
    ? `\n## Articles\n${posts
        .map((post) => `- [${post.data.title}](${siteUrl}${postURL(post)}): ${post.data.description}`)
        .join('\n')}\n`
    : '';
  const brands = `\n## Appliance Brands We Repair\nIndependent repairer, not affiliated with or authorised by any manufacturer.\n${brandPages
    .map((brand) => `- [${brand.name} Appliance Repair](${siteUrl}${brand.pageHref}): ${brand.description}`)
    .join('\n')}\n`;
  const content = generateLlmsText() + brands + articles;
  return new Response(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
