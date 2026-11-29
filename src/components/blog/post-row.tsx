import Link from 'next/link';
import type { Post } from '@/lib/posts';
import { postHref } from '@/lib/post-href';
import { ArrowRight } from '@/components/common/icons';
import { cn } from '@/lib/cn';

export function PostRow({
  post,
  date,
  detailed = false,
}: {
  post: Post;
  date: string;
  detailed?: boolean;
}) {
  // Only the title is the link, so the heading reads as just the title; its ::after is
  // stretched over the row to keep all of it clickable. Anything that shifts on hover
  // (`.row-body`) sits inside the link or beside it, never around it: a transformed
  // ancestor would become the overlay's containing block and shrink it mid-hover.
  // The row's own ::after is the signal line (globals.css), so it lets clicks through,
  // and with the link focused the row shows its hover end state at once, as
  // `.row:focus-visible` did.
  return (
    <div
      className={cn(
        'row flex flex-col gap-1 border-t border-soft py-3.5 md:grid md:grid-cols-[120px_minmax(0,1fr)] md:items-baseline md:gap-4 md:py-4',
        'after:pointer-events-none [&:has(a:focus-visible)]:after:duration-0 [&:has(a:focus-visible)]:after:[transform:scaleX(1)]',
        '[&:has(a:focus-visible)_.row-arrow]:opacity-100 [&:has(a:focus-visible)_.row-arrow]:duration-0 [&:has(a:focus-visible)_.row-arrow]:[translate:none]'
      )}
    >
      <span className="label md:text-[15px] md:normal-case md:tracking-normal">{date}</span>
      <div className="flex flex-col gap-1.5 pr-6">
        <h3 className="text-[17px] font-semibold leading-[1.3] md:text-[19px]">
          <Link
            href={postHref(post)}
            className="block after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-signal"
          >
            <span className="row-body block">{post.title}</span>
          </Link>
        </h3>
        {detailed && post.description ? (
          <span className="row-body row-sub text-[15px] leading-normal text-sub">
            {post.description}
          </span>
        ) : null}
        {detailed ? (
          <span className="row-body row-sub text-[13px] font-medium text-sub">
            {[post.tag, `${post.minutes} min`].filter(Boolean).join(' · ')}
          </span>
        ) : null}
      </div>
      <ArrowRight className="row-arrow pointer-events-none absolute right-0 top-1/2 -translate-y-1/2" />
    </div>
  );
}
