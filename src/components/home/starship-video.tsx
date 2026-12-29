'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './starship-video.module.css';

function timestamp(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

const control =
  'press grid size-11 shrink-0 place-items-center hover:text-white hover:bg-white/10 focus-visible:-outline-offset-2';

export function StarshipVideo() {
  const player = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [duration, setDuration] = useState(0);
  const [time, setTime] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const video = ref.current!;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function syncDuration() {
      if (Number.isFinite(video.duration)) setDuration(video.duration);
    }

    function syncMotion() {
      video.autoplay = !motion.matches;
      if (motion.matches) video.pause();
      else video.play().catch(() => setPlaying(false));
    }

    function syncFullscreen() {
      setFullscreen(document.fullscreenElement === player.current);
    }

    syncDuration();
    video.addEventListener('durationchange', syncDuration);
    syncMotion();
    motion.addEventListener('change', syncMotion);
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => {
      video.removeEventListener('durationchange', syncDuration);
      motion.removeEventListener('change', syncMotion);
      document.removeEventListener('fullscreenchange', syncFullscreen);
    };
  }, []);

  function togglePlayback() {
    const video = ref.current!;
    if (video.paused) video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (document.fullscreenEnabled) {
      void player.current?.requestFullscreen();
    } else {
      const video = ref.current as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
      video.webkitEnterFullscreen?.();
    }
  }

  return (
    <div ref={player} className={styles.player} data-reveal="media">
      <video
        ref={ref}
        aria-label="Starship V3 cutaway and hot-staging simulation"
        className="aspect-[3/2] h-auto w-full cursor-pointer"
        width={1344}
        height={896}
        src="/videos/starship-3d.mp4"
        poster="/videos/starship-3d-poster.webp"
        muted={muted}
        loop
        playsInline
        preload="metadata"
        onClick={togglePlayback}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
      />
      <div className="flex items-center bg-code px-1 text-code-ink">
        <button
          type="button"
          className={control}
          aria-label={playing ? 'Pause video' : 'Play video'}
          onClick={togglePlayback}
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d={playing ? 'M5 3h5v18H5zm9 0h5v18h-5z' : 'M5 2l16 10L5 22z'} />
          </svg>
        </button>
        <span className="font-mono text-xs tabular-nums">{timestamp(time)}</span>
        <input
          type="range"
          aria-label="Seek video"
          aria-valuetext={`${timestamp(time)} of ${timestamp(duration)}`}
          className={styles.seek}
          min={0}
          max={duration}
          step="0.1"
          value={time}
          disabled={!duration}
          style={{ backgroundSize: `${duration ? (time / duration) * 100 : 0}% 3px, 100% 3px` }}
          onChange={(event) => {
            const seconds = event.currentTarget.valueAsNumber;
            ref.current!.currentTime = seconds;
            setTime(seconds);
          }}
        />
        <span className="font-mono text-xs tabular-nums">{timestamp(duration)}</span>
        <span className="ml-5 hidden font-mono text-xs sm:block">Moderat · A New Error</span>
        <button
          type="button"
          className={control}
          aria-label={muted ? 'Unmute video' : 'Mute video'}
          title={muted ? 'Unmute · Moderat · A New Error' : 'Mute'}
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
          className={control}
          aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          onClick={toggleFullscreen}
        >
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="square"
          >
            <path
              d={
                fullscreen
                  ? 'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6'
                  : 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6'
              }
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
