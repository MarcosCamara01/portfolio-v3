import type { Metadata } from 'next';
import { getPosts } from '@/lib/posts';
import { PostList } from '@/components/blog/post-list';
import { PageHeading } from '@/components/common/page-heading';
import { JsonLd } from '@/components/common/json-ld';
import { SITE_URL } from '@/lib/site';

const TITLE = 'AI Agents & Next.js Engineering Blog';
const DESCRIPTION =
  'Technical engineering articles checking AI launches against their docs and benchmarks, plus practical guides on Next.js performance and workflows.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              '@id': `${SITE_URL}/blog#webpage`,
              url: `${SITE_URL}/blog`,
              name: TITLE,
              description: DESCRIPTION,
              isPartOf: { '@id': `${SITE_URL}/#website` },
              inLanguage: 'en',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
              ],
            },
          ],
        }}
      />
      <PageHeading title="Writing" />

      <PostList posts={posts} />
    </section>
  );
}
