'use client';

import type { MouseEvent } from 'react';
import { twoDigits } from '@/lib/format';
import { stagger } from '@/lib/motion';
import { SiteLink } from '../SiteLink';

/** A section of this page: `href` is its #id. */
export type IndexItem = { href: string; title: string };

/**
 * A numbered list of the page's sections, the current one marked. Used by
 * the column's index and the phone menu, so both look and number the same.
 * `reveal`: the rows rise in one after another when the list arrives (the
 * column's, which comes with its page; the menu has its own entrance).
 */
export function SectionList({
  items,
  current,
  reveal,
  onGo,
}: {
  items: readonly IndexItem[];
  current: number;
  reveal?: boolean;
  onGo?: (i: number, e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <ol className="fc-sections">
      {items.map((item, i) => (
        <li key={item.href} data-reveal={reveal ? 'rise' : undefined} style={stagger(i)}>
          <SiteLink
            href={item.href}
            aria-current={i === current ? 'true' : undefined}
            data-focus
            onClick={onGo ? (e) => onGo(i, e) : undefined}
          >
            <span className="fc-mono">{twoDigits(i + 1)}</span>
            <span className="fc-sections-title">{item.title}</span>
          </SiteLink>
        </li>
      ))}
    </ol>
  );
}
