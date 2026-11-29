import Link from 'next/link';
import type { Post } from '@/lib/posts';
import { postHref } from '@/lib/post-href';
import { ArrowRight } from '@/components/common/icons';
import { formatMonth } from '@/lib/dates';
import { cn } from '@/lib/cn';

export function LatestPost({
  post,
  withDescription = false,
}: {
  post: Post;
  withDescription?: boolean;
}) {
  // Only the title is the link, so the heading reads as just the title; its ::after is
  // stretched over the whole block to keep all of it clickable. The block's own ::after
  // is the signal bar (globals.css), so it lets clicks through, and it fills at once when
  // the link has keyboard focus, as `.latest:focus-visible` did.
  return (
    <div
      className={cn(
        'latest press flex flex-col gap-2.5 bg-inv p-4 text-inv-ink md:p-[22px]',
        'after:pointer-events-none [&:has(a:focus-visible)]:after:duration-0 [&:has(a:focus-visible)]:after:[transform:scaleX(1)]'
      )}
    >
      <span className="label flex items-center gap-2 text-inv-signal">
        Latest · {formatMonth(post.date)} · {post.minutes} min
        <ArrowRight size={13} className="latest-arrow" />
      </span>
      <h3 className="display latest-title text-[30px] leading-[0.98] md:text-[40px]">
        <Link
          href={postHref(post)}
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-signal"
        >
          {post.title}
        </Link>
      </h3>
      {withDescription && post.description ? (
        <p className="text-base leading-normal opacity-85">{post.description}</p>
      ) : null}
    </div>
  );
}
