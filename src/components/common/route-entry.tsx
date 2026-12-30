'use client';

import { useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

// Marks <html data-entered> after the first client-side route change so page-entry
// animations (globals.css) run only on the first page of a visit, not every navigation.
export function RouteEntry() {
  const pathname = usePathname();
  const first = useRef(pathname);

  // Runs before the new route paints, so no frame of a replayed entrance shows.
  useLayoutEffect(() => {
    if (pathname !== first.current) document.documentElement.dataset.entered = '';
  }, [pathname]);

  return null;
}
