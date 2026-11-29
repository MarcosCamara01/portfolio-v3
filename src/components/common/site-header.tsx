'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './theme-toggle';
import { cn } from '@/lib/cn';

export function SiteHeader() {
  const pathname = usePathname();
  // Posts live at /{year}/{slug}.
  const onBlog = pathname === '/blog' || /^\/\d{4}\//.test(pathname);

  return (
    <header className="flex items-center justify-between pb-2.5">
      <Link href="/" className="display press py-2 text-[22px] tracking-[0.02em] md:text-2xl">
        <span aria-hidden>MPC</span>
        <span className="sr-only">Marcos Cámara</span>
      </Link>

      <nav className="label flex items-center gap-1.5">
        <Link
          href="/blog"
          className={cn(
            'press px-2.5 py-3 underline-offset-[6px] decoration-signal decoration-[3px]',
            onBlog ? 'underline' : 'hover:underline'
          )}
        >
          Blog
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
