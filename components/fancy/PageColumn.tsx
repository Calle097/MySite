import type { ReactNode } from 'react';
import { DICTS, type Lang } from '@/lib/i18n';
import { SectionIndex } from './SectionIndex';

type Section = { id: string; title: string };

/**
 * A page's own part of the column, which its @column route renders into
 * the frame (components/fancy/PageFrame.tsx): the hero (#content, where the
 * skip link lands; plain shows it at the top of the page), then the index
 * of `sections`, the page's own <section> ids in order, which follows the
 * scroll.
 */
export function PageColumn({ lang, hero, sections = [] }: { lang: Lang; hero: ReactNode; sections?: readonly Section[] }) {
  const dict = DICTS[lang];

  return (
    <>
      <div id="content" className="fc-stage-mid">
        {hero}
      </div>
      {sections.length > 0 && (
        <SectionIndex
          label={dict.nav.index}
          menuLabel={dict.nav.onThisPage}
          items={sections.map((s) => ({ href: `#${s.id}`, title: s.title }))}
        />
      )}
    </>
  );
}
