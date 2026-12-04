'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { setCurrentSection, setPageIndex, useCurrentSection, type IndexItem } from '@/lib/fancy/page-index';
import { twoDigits } from '@/lib/format';
import { reducedMotion } from '@/lib/motion';
import { SectionList } from './SectionList';

/**
 * The index at the bottom of the column: its label, a counter that rolls to
 * the current section, and the list, whose rows rise in with their page.
 *
 * It comes and goes with its page, and hands the phone menu the same index
 * under `menuLabel` (lib/fancy/page-index.ts). In a short window its list
 * scrolls (app/fancy/index.css): the current row is kept in view.
 */
export function SectionIndex({ label, menuLabel, items }: { label: string; menuLabel: string; items: readonly IndexItem[] }) {
  const nav = useRef<HTMLElement>(null);
  const current = useCurrentSection();
  useSectionSpy(items);

  useEffect(() => {
    const list = nav.current?.querySelector('ol');
    const row = list?.children[current];
    if (!list || !row || list.scrollHeight <= list.clientHeight) return;
    const shown = list.getBoundingClientRect();
    const { top, bottom } = row.getBoundingClientRect();
    const by = top < shown.top ? top - shown.top : bottom > shown.bottom ? bottom - shown.bottom : 0;
    if (by) list.scrollBy({ top: by, behavior: reducedMotion() ? 'auto' : 'smooth' });
  }, [current]);

  useEffect(() => {
    setPageIndex({ label: menuLabel, items });
    return () => setPageIndex(null);
  }, [menuLabel, items]);

  return (
    <nav ref={nav} className="fc-index only-fancy" aria-label={label}>
      <div className="fc-index-head">
        <span className="fc-mono">{label}</span>
        <span className="fc-count" aria-hidden>
          <span className="fc-roll">
            <span className="fc-roll-inner" style={{ '--n': current } as CSSProperties}>
              {items.map((item, i) => (
                <span key={item.href}>{twoDigits(i + 1)}</span>
              ))}
            </span>
          </span>
          <span className="fc-mono">/ {twoDigits(items.length)}</span>
        </span>
      </div>
      <SectionList items={items} current={current} reveal />
    </nav>
  );
}

/**
 * Follows which section crosses a thin band just above the middle of the
 * view. The last section may never reach it on a short page end, so at the
 * very bottom (within 4px) it is the current one. A section is found by its
 * row's anchor; one that isn't on the page is skipped, and the others keep
 * their own rows.
 */
function useSectionSpy(items: readonly IndexItem[]) {
  useEffect(() => {
    const sections = items.map((item) => document.getElementById(item.href.slice(1)));
    const last = sections.findLastIndex((el) => el !== null);
    if (last === -1) return;

    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrentSection(sections.indexOf(entry.target as HTMLElement));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => s && spy.observe(s));

    const atEnd = () => {
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) setCurrentSection(last);
    };
    addEventListener('scroll', atEnd, { passive: true });

    return () => {
      spy.disconnect();
      removeEventListener('scroll', atEnd);
      setCurrentSection(0);
    };
  }, [items]);
}
