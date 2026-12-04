'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef } from 'react';

/**
 * A link to another page opens it at its top. Next does that itself only
 * when the new page's first element is out of view, and in the fancier
 * version that element is the page's title in the still column, always in
 * view: the new page would open where the old one was scrolled to.
 *
 * Back and forward leave the scroll to the browser, which puts it back where
 * it was; a link with a #hash goes to its target (Next scrolls to that).
 * Before paint (a layout effect), so the new page never shows mid-scroll.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const arrived = useRef(false);
  const traversedTo = useRef<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      traversedTo.current = location.pathname;
    };
    addEventListener('popstate', onPopState);
    return () => removeEventListener('popstate', onPopState);
  }, []);

  useLayoutEffect(() => {
    // Read once, whatever this change is: a Back that only changed the
    // #hash leaves its note behind, and it must not pass for this one.
    const traversed = traversedTo.current === location.pathname;
    traversedTo.current = null;
    // The first page is the browser's: it restores or jumps to a #hash.
    if (!arrived.current) {
      arrived.current = true;
      return;
    }
    if (!traversed && !location.hash) scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
