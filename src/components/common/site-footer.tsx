import Link from 'next/link';
import { GITHUB_URL, LINKEDIN_URL, X_URL } from '@/lib/site';

const PAGES = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
];

const SOCIAL = [
  { label: 'GitHub', href: GITHUB_URL },
  { label: 'LinkedIn', href: LINKEDIN_URL },
  { label: 'X', href: X_URL },
];

// The pseudo-element widens each link's tap target without moving the text.
const LINK =
  "relative py-2 before:absolute before:-inset-x-[9px] before:-inset-y-1 before:content-[''] last:before:-right-[26px] hover:text-signal active:text-signal";

export function SiteFooter() {
  return (
    <footer className="label mt-20 flex flex-col-reverse gap-1.5 pb-10 pt-5 md:mt-[104px] md:flex-row md:items-center md:justify-between md:pb-12">
      <span className="text-sub">© {new Date().getFullYear()} Marcos Cámara</span>
      {/* Wraps on narrow phones instead of overflowing. */}
      <nav className="flex flex-wrap gap-x-[18px] gap-y-1">
        {PAGES.map((page) => (
          <Link key={page.href} href={page.href} className={LINK}>
            {page.label}
          </Link>
        ))}
        {SOCIAL.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
