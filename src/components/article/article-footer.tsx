'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/lib/posts';
import { postHref } from '@/lib/post-href';
import { X_URL } from '@/lib/site';
import { ArrowLeft, ArrowRight } from '@/components/common/icons';
import { A } from '@/components/mdx/a';
import { cn } from '@/lib/cn';
import { useCurrentPost } from './use-current-post';

export function ArticleFooter({ posts }: { posts: Post[] }) {
  const { post, newer, older } = useCurrentPost(posts);
  if (post == null) return null;

  // Oldest first, left to right: the previous (older) post, then the next (newer) one.
  const neighbours = [
    older && { post: older, label: 'Previous post' },
    newer && { post: newer, label: 'Next post' },
  ].filter((item): item is { post: Post; label: string } => item != null);

  return (
    <aside>
      <div className="mt-16 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <Image
            src="/images/personal/marcos.webp"
            width={64}
            height={64}
            alt=""
            className="size-16 shrink-0 object-cover object-top"
          />
          <div className="flex flex-col gap-2">
            <span className="label">Written by</span>
            <Link
              href="/about"
              rel="author"
              className="display press text-[32px] leading-none hover:text-signal md:text-[40px]"
            >
              Marcos Cámara<span className="text-signal">.</span>
            </Link>
          </div>
        </div>
        <p className="text-[15px] leading-[1.55] text-sub">
          Full-stack developer at Togga, a workspace for law firms, where I build the product end to
          end, from the legal AI chat to payments. I also maintain an open-source Next.js
          storefront, and here I check AI launches against their docs and benchmarks. If something
          in this post is wrong or out of date, tell me on <A href={X_URL}>X</A> and I&apos;ll fix
          it. More <A href="/about">about me</A>, or other ways to{' '}
          <A href="/contact">get in touch</A>.
        </p>
      </div>

      <nav
        aria-label="More posts"
        className={cn(
          'mt-7 flex flex-col bg-surface',
          neighbours.length === 1 && 'md:grid md:grid-cols-2',
          neighbours.length === 2 && 'md:grid md:grid-cols-3'
        )}
      >
        <Link href="/blog" className="back press flex flex-col gap-1.5 p-4">
          <span className="label inline-flex items-center gap-2">
            <ArrowLeft className="back-arrow" />
            All writing
          </span>
          <span className="text-base font-semibold">
            {posts.length} posts since {posts.at(-1)?.year}
          </span>
        </Link>
        {neighbours.map(({ post: neighbour, label }, i) => {
          // One inverted block, always last, so two never sit side by side; an earlier
          // cell stays on the surface, split from "All writing" by a soft line.
          const inverted = i === neighbours.length - 1;
          return (
            <Link
              key={label}
              href={postHref(neighbour)}
              className={cn(
                'latest press flex flex-col gap-1.5 p-4',
                inverted
                  ? 'bg-inv text-inv-ink'
                  : 'border-t border-soft after:bg-signal md:border-l md:border-t-0'
              )}
            >
              <span
                className={cn(
                  'label inline-flex items-center gap-2',
                  inverted ? 'text-inv-signal' : 'text-signal'
                )}
              >
                {label}
                <ArrowRight className="latest-arrow" />
              </span>
              <span className="text-base font-semibold leading-[1.3]">{neighbour.title}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
