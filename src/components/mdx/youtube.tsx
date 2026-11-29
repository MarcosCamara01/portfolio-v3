'use client';

import { useState } from 'react';

// Click-to-load: the page ships a poster and a button, and YouTube's player (scripts,
// styles and cookies) loads only when the reader asks for the video. The privacy-enhanced
// host sets no cookies until playback.
export function YouTube({ videoId, title = 'YouTube video' }: { videoId: string; title?: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <span className="relative my-5 block aspect-video overflow-hidden bg-inv">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 flex size-full items-center justify-center"
        >
          {/* A remote thumbnail at a fixed size: next/image would only re-encode it. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover"
          />
          <span
            aria-hidden
            className="label relative flex h-12 items-center gap-2.5 bg-inv px-5 text-inv-ink transition-[background-color,color,transform] duration-150 group-hover:bg-signal group-hover:text-signal-on group-focus-visible:bg-signal group-focus-visible:text-signal-on group-active:scale-[0.97]"
          >
            <svg viewBox="0 0 12 14" className="size-3 fill-current">
              <path d="M0 0 12 7 0 14Z" />
            </svg>
            Play
          </span>
        </button>
      )}
    </span>
  );
}
