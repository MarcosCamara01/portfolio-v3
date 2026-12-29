'use client';

import { useEffect, useRef, useState } from 'react';

export function StarshipVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [autoPlay, setAutoPlay] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (motion.matches || video.played.length) return;
      setAutoPlay(true);
      video.play().catch(() => setAutoPlay(false));
    });
    observer.observe(video);

    function onMotionChange() {
      if (motion.matches) {
        setAutoPlay(false);
        video?.pause();
      }
    }

    motion.addEventListener('change', onMotionChange);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', onMotionChange);
    };
  }, []);

  function togglePlayback() {
    const video = ref.current;
    if (!video) return;
    setAutoPlay(false);
    if (video.paused) video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  return (
    <div data-reveal="media">
      <video
        ref={ref}
        aria-label="Starship V3 cutaway and hot-staging simulation"
        className="aspect-[3/2] h-auto w-full"
        width={1344}
        height={896}
        src="/videos/starship-3d.mp4"
        poster="/videos/starship-3d-poster.webp"
        autoPlay={autoPlay}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
      />
      <div className="flex items-center divide-x border-y">
        <span className="flex-1 font-mono text-xs text-sub">Moderat · A New Error</span>
        <button
          type="button"
          className="press grid size-11 shrink-0 place-items-center hover:text-signal focus-visible:-outline-offset-2"
          aria-label={muted ? 'Unmute video' : 'Mute video'}
          onClick={() => setMuted(!muted)}
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M1 8h5l6-5v18l-6-5H1z" />
            <path
              d={muted ? 'M16 9l6 6m-6 0 6-6' : 'M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14'}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="square"
            />
          </svg>
        </button>
        <button
          type="button"
          className="press grid size-11 shrink-0 place-items-center hover:text-signal focus-visible:-outline-offset-2"
          aria-label={playing ? 'Pause video' : 'Play video'}
          onClick={togglePlayback}
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d={playing ? 'M5 3h5v18H5zm9 0h5v18h-5z' : 'M5 2l16 10L5 22z'} />
          </svg>
        </button>
      </div>
    </div>
  );
}
