import type { ReactNode } from 'react';
import { DICTS, type Lang } from '@/lib/i18n';
import { SectionIndex } from './SectionIndex';
import type { IndexItem } from './SectionList';

type Section = { id: string; title: string };

/**
 * A page's own part of the column, which its @column route renders into
 * the frame (components/fancy/PageFrame.tsx): the hero (#content, where the
 * skip link lands; plain shows it at the top of the page), then the index.
 *
 * `sections` are the page's own <section> ids, in order: the index lists
 * them and follows the scroll. A demo page brings its own `index` instead.
 */
export function PageColumn({
  lang,
  hero,
  sections = [],
  index,
}: {
  lang: Lang;
  hero: ReactNode;
  sections?: readonly Section[];
  index?: { label: string; items: readonly IndexItem[]; current: number };
}) {
  const dict = DICTS[lang];
  const items = index?.items ?? sections.map((s) => ({ href: `#${s.id}`, title: s.title }));

  return (
    <>
      <div id="content" className="fc-stage-mid">
        {hero}
      </div>
      {items.length > 0 && (
        <SectionIndex
          label={index?.label ?? dict.nav.index}
          menuLabel={index?.label ?? dict.nav.onThisPage}
          items={items}
          current={index?.current}
        />
      )}
    </>
  );
}
