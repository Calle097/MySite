import { DICTS, type Lang } from '@/lib/i18n';
import { sectionId } from '@/lib/format';
import { PageHero } from '@/components/PageHero';
import { SectionHeader } from '@/components/SectionHeader';
import { PageColumn } from '@/components/fancy/PageColumn';

/** One section per part, its anchor from the English title. */
const sections = (lang: Lang) =>
  DICTS[lang].about.parts.map((part, i) => ({ id: sectionId(DICTS.en.about.parts[i].title), title: part.title }));

export function AboutColumn({ lang }: { lang: Lang }) {
  const [place, wish] = DICTS[lang].hero.metaRow;
  const hero = <PageHero title={DICTS[lang].about.title} place={`${place} · ${wish}`} />;
  return <PageColumn lang={lang} hero={hero} sections={sections(lang)} />;
}

/**
 * Plain: the title and the text as one block. The fancier version gives
 * each part its own section under its title (fancier only), so the page has
 * an index like the others.
 */
export function AboutPage({ lang }: { lang: Lang }) {
  const ids = sections(lang).map((s) => s.id);

  return (
    <div data-part="about-text" className="gutter rise mt-8 max-w-[58ch] space-y-5 leading-relaxed text-muted-foreground">
      {DICTS[lang].about.parts.map((part, i) => (
        <section key={part.title} id={ids[i]} data-section>
          <SectionHeader index={i + 1} title={part.title} className="only-fancy" />
          <p data-reveal="rise" className="fc-lead">
            {part.text}
          </p>
        </section>
      ))}
    </div>
  );
}
