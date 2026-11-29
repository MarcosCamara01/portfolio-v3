import type { MetadataRoute } from 'next';
import { getPosts } from '@/lib/posts';
import { postHref } from '@/lib/post-href';
import { isoDate } from '@/lib/dates';
import { SITE_URL } from '@/lib/site';

// Google ignores changeFrequency and priority, so only lastModified is set.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  // ISO dates parse as UTC, so the output never depends on the build machine's zone.
  const modified = (post: (typeof posts)[number]) => new Date(isoDate(post.updated ?? post.date));
  const latest = posts.map(modified).sort((a, b) => b.getTime() - a.getTime())[0];

  return [
    { url: SITE_URL, lastModified: latest },
    { url: `${SITE_URL}/blog`, lastModified: latest },
    { url: `${SITE_URL}/about`, lastModified: latest },
    { url: `${SITE_URL}/contact`, lastModified: latest },
    ...posts.map((post) => ({
      url: `${SITE_URL}${postHref(post)}`,
      lastModified: modified(post),
    })),
  ];
}
