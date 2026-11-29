'use client';

import Link from 'next/link';
import type { Post } from '@/lib/posts';
import { postHref } from '@/lib/post-href';
import { ArrowLeft } from '@/components/common/icons';
import { formatFull, isoDate } from '@/lib/dates';
import { JsonLd } from '@/components/common/json-ld';
import { AUTHOR, SITE_URL } from '@/lib/site';
import { splitNumber } from '@/components/mdx/headings';
import { useCurrentPost } from './use-current-post';

export function ArticleHeader({ posts }: { posts: Post[] }) {
  const { post } = useCurrentPost(posts);
  if (post == null) return null;

  const url = `${SITE_URL}${postHref(post)}`;

  return (
    <header>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BlogPosting',
              '@id': `${url}#article`,
              headline: post.title,
              description: post.description ?? undefined,
              image: `${SITE_URL}/opengraph-image`,
              datePublished: isoDate(post.date),
              dateModified: isoDate(post.updated ?? post.date),
              url,
              mainEntityOfPage: { '@type': 'WebPage', '@id': url },
              author: AUTHOR,
              publisher: { '@id': `${SITE_URL}/#person` },
              keywords: post.tag ?? undefined,
              inLanguage: 'en',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
                { '@type': 'ListItem', position: 3, name: post.title, item: url },
              ],
            },
          ],
        }}
      />
      <Link href="/blog" className="back label press inline-flex items-center gap-2 pb-2 pt-[18px]">
        <ArrowLeft className="back-arrow" />
        All writing
      </Link>

      {/* Each separator travels with the item after it, so a wrap never strands a "·". */}
      <p className="label flex flex-wrap gap-x-2 gap-y-1 pt-2">
        <span>
          By{' '}
          <Link
            href="/about"
            rel="author"
            className="underline decoration-signal decoration-2 underline-offset-4 hover:text-signal"
          >
            Marcos Cámara
          </Link>
        </span>
        <span className="flex gap-2">
          <span aria-hidden>·</span>
          <span>{formatFull(post.date)}</span>
        </span>
        <span className="flex gap-2">
          <span aria-hidden>·</span>
          <span>{post.minutes} min read</span>
        </span>
        {post.updated ? (
          <span className="flex gap-2">
            <span aria-hidden>·</span>
            <span>Updated {formatFull(post.updated)}</span>
          </span>
        ) : null}
        {post.tag ? (
          <span className="flex gap-2">
            <span aria-hidden>·</span>
            <span className="bg-signal px-1.5 text-signal-on">{post.tag}</span>
          </span>
        ) : null}
      </p>

      <h1 className="display mt-3.5 text-[50px] leading-[0.92] md:text-[80px]">{post.title}</h1>

      {post.description ? (
        <p className="mt-[18px] text-lg font-medium leading-[1.45] text-sub md:text-xl">
          {post.description}
        </p>
      ) : null}

      {post.headings.length > 2 ? (
        <nav aria-label="On this page" className="mt-8 bg-surface px-[18px] py-4">
          <div className="label pb-1.5">On this page</div>
          <ol>
            {post.headings.map((heading) => {
              const { number, text } = splitNumber(heading.title);
              return (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    className="group grid grid-cols-[28px_minmax(0,1fr)] gap-2 py-1.5 text-[15px] font-medium"
                  >
                    <span className="font-bold text-signal">{number}</span>
                    <span className="decoration-signal decoration-2 underline-offset-4 group-hover:underline group-active:underline">
                      {text}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      ) : null}
    </header>
  );
}
