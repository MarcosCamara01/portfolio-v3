'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './theme-toggle';
import { cn } from '@/lib/cn';

// Posts live at /{year}/{slug}, so they count as the blog.
const LINKS = [
  {
    label: 'Blog',
    href: '/blog',
    active: (path: string) => path === '/blog' || /^\/\d{4}\//.test(path),
  },
  { label: 'About', href: '/about', active: (path: string) => path === '/about' },
  { label: 'Contact', href: '/contact', active: (path: string) => path === '/contact' },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between pb-2.5">
      <Link href="/" className="display press py-2 text-[22px] tracking-[0.02em] md:text-2xl">
        <span aria-hidden>MPC</span>
        <span className="sr-only">Marcos Cámara</span>
      </Link>

      {/* Tighter padding below md keeps all three links and the toggle on one line at 360px. */}
      <nav className="label flex items-center gap-0.5 md:gap-1.5">
        {LINKS.map((link) => {
          const active = link.active(pathname);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'press px-2 py-3 underline-offset-[6px] decoration-signal decoration-[3px] md:px-2.5',
                active ? 'underline' : 'hover:underline'
              )}
            >
              {link.label}
            </Link>
          );
        })}
        <ThemeToggle />
      </nav>
    </header>
  );
}
