import sizeOf from 'image-size';
import { join } from 'path';
import { readFile } from 'fs/promises';
import NextImage from 'next/image';

async function fetchImage(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Could not fetch ${url}: ${res.status}`);
  return Buffer.from(new Uint8Array(await res.arrayBuffer()));
}

// Read from /public on disk first (always present at build time and in dev). On Vercel
// request-time renders where /public is absent, fall back to fetching from VERCEL_URL.
async function readImage(src: string) {
  if (src.startsWith('http')) return fetchImage(src);
  try {
    return await readFile(join(process.cwd(), 'public', src));
  } catch (error) {
    if (!process.env.CI && process.env.VERCEL_URL && process.env.NODE_ENV === 'production') {
      const host = process.env.VERCEL_URL.replace(/^https?:\/\//, '');
      return fetchImage(`https://${host}${src}`);
    }
    throw error;
  }
}

async function measure(src: string) {
  const { width, height } = sizeOf(await readImage(src));
  if (width === undefined || height === undefined) {
    throw new Error('Could not compute image size');
  }
  return { width, height };
}

function Caption({ children }: { children: string }) {
  return (
    <span className="my-3 block w-full text-center font-mono text-xs leading-normal text-sub [text-wrap:balance]">
      {children}
    </span>
  );
}

export async function Image({ src, alt = '' }: { src: string; alt?: string }) {
  let size: { width: number; height: number };
  try {
    size = await measure(src);
  } catch (error) {
    console.error('Error in Image component:', error);
    return <span>Error loading image</span>;
  }

  return (
    <span className="mt-8 flex flex-col items-center">
      {/* The article column is 672px wide from 704px up; full width below that. */}
      <NextImage
        width={size.width}
        height={size.height}
        alt={alt}
        src={src}
        sizes="(min-width: 704px) 672px, 100vw"
      />

      {alt ? <Caption>{alt}</Caption> : null}
    </span>
  );
}
