'use client';

import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import type { Post } from '@/lib/posts';
import { cn } from '@/lib/cn';
import { formatDay } from '@/lib/dates';
import { PostRow } from './post-row';
import { LatestPost } from './latest-post';

const ALL = 'All';

// A view-transition-name, read by globals.css only during a filter transition.
function vt(name: string) {
  return {
    'data-vt': '',
    style: { '--vt': name.replace(/[^\w-]/g, '-') } as CSSProperties,
  };
}

// Filtering runs as a typed view transition (styles in globals.css), so blocks slide to
// their new place without a layout-animation library. Typed transitions are newer than
// view transitions themselves; without them, or with reduced motion, the list swaps at once.
function withTransition(update: () => void) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || typeof ViewTransition === 'undefined' || !('types' in ViewTransition.prototype)) {
    update();
    return;
  }
  const transition = document.startViewTransition({
    update: () => flushSync(update),
    types: ['post-filter'],
  });
  // `ready` rejects when the browser skips the animation (e.g. a hidden tab); the list
  // still updates.
  transition.ready.catch(() => {});
}

export function PostList({ posts }: { posts: Post[] }) {
  const [active, setActive] = useState(ALL);
  const tags = [ALL, ...new Set(posts.map((post) => post.tag).filter((t): t is string => !!t))];
  const visible = active === ALL ? posts : posts.filter((post) => post.tag === active);

  const [latest, ...older] = visible;
  const years = older.reduce<Record<string, Post[]>>((acc, post) => {
    (acc[post.year] ??= []).push(post);
    return acc;
  }, {});
  const ordered = Object.entries(years).sort(([a], [b]) => Number(b) - Number(a));

  const groupRef = useRef<HTMLDivElement>(null);
  // The active block is an inverted copy of the chip row, clipped to the active chip.
  // Undefined until measured, so the server HTML and first paint mark the chip statically.
  // Only a click slides it; a resize or a late font swap moves it in place.
  const [clip, setClip] = useState<{ value: string; animate: boolean }>();
  const clicked = useRef(false);

  useLayoutEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    const update = (animate: boolean) => {
      const chip = group.querySelector<HTMLElement>('button[aria-pressed="true"]');
      if (!chip) return;
      const { offsetTop: top, offsetLeft: left, offsetWidth: width, offsetHeight: height } = chip;
      const right = group.offsetWidth - left - width;
      const bottom = group.offsetHeight - top - height;
      const value = `inset(${top}px ${right}px ${bottom}px ${left}px)`;
      // Keep the previous state when nothing moved, so the observer's first callback
      // doesn't cancel a slide that a click just started.
      setClip((prev) => (prev?.value === value ? prev : { value, animate }));
    };
    update(clicked.current);
    clicked.current = false;
    const settle = () => update(false);
    document.fonts.ready.then(settle);
    const observer = new ResizeObserver(settle);
    observer.observe(group);
    return () => observer.disconnect();
  }, [active]);

  return (
    <>
      <div className="pb-7 pt-5">
        <div
          ref={groupRef}
          role="group"
          aria-label="Filter posts by topic"
          className="relative flex flex-wrap gap-2"
        >
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={tag === active}
              onClick={() => {
                if (tag === active) return;
                clicked.current = true;
                withTransition(() => setActive(tag));
              }}
              className={cn(
                'chip label press h-11 whitespace-nowrap px-4',
                !clip && tag === active && 'bg-inv text-inv-ink'
              )}
            >
              {tag}
            </button>
          ))}
          {clip ? (
            <div
              aria-hidden
              className="chip-overlay pointer-events-none absolute inset-0 flex flex-wrap gap-2 bg-inv text-inv-ink"
              style={{ clipPath: clip.value, transition: clip.animate ? undefined : 'none' }}
            >
              {tags.map((tag) => (
                <span key={tag} className="label flex h-11 items-center whitespace-nowrap px-4">
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {latest ? (
        <section key={`latest-${latest.id}`} {...vt(`latest-${latest.id}`)}>
          <h2 className="sr-only">Latest post</h2>
          <LatestPost post={latest} withDescription />
        </section>
      ) : null}
      {ordered.map(([year, list]) => (
        <section key={year} {...vt(`year-${year}`)}>
          <div className="flex items-baseline justify-between pb-2.5 pt-11 md:pt-[72px]">
            <h2 className="display text-4xl leading-none md:text-5xl">{year}</h2>
            <span className="label">
              {list.length} {list.length === 1 ? 'post' : 'posts'}
            </span>
          </div>
          {list.map((post) => (
            <div key={post.id} {...vt(`post-${post.id}`)}>
              <PostRow post={post} date={formatDay(post.date)} detailed />
            </div>
          ))}
        </section>
      ))}
    </>
  );
}
