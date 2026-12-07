import { DICTS, type Lang } from '@/lib/i18n';
import { sectionId } from '@/lib/format';
import { OPEN_SOURCE, OPEN_SOURCE_SLUGS } from '@/lib/open-source';
import { GITHUB_URL } from '@/lib/site';
import { ProjectEntry } from '@/components/Entry';
import { NewTabMark } from '@/components/NewTabMark';
import { SiteLink } from '@/components/SiteLink';
import { PageHero } from '@/components/PageHero';
import { SectionHeader } from '@/components/SectionHeader';
import { PageColumn } from '@/components/fancy/PageColumn';

/** The sections, their anchors from the English titles: the open source
    projects, then the ones about this site. */
function sections(lang: Lang) {
  const { code } = DICTS[lang];
  const en = DICTS.en.code;
  return [
    { id: sectionId(en.openSource.title), title: code.openSource.title },
    ...code.sections.map((s, i) => ({ id: sectionId(en.sections[i].title), title: s.title })),
  ];
}

/** The title and the link to GitHub; the fancier version adds how it was
    built under them, where plain has it at the end of the page. */
export function CodeColumn({ lang }: { lang: Lang }) {
  const dict = DICTS[lang];
  const hero = (
    <PageHero
      title={dict.code.title}
      blurb={
        <>
          {dict.code.sourcePre}{' '}
          <SiteLink href={GITHUB_URL} className="underline underline-offset-4 transition-colors hover:text-brand-accent">
            {dict.code.sourceLabel}
            <NewTabMark label={dict.nav.newTab} />
          </SiteLink>
          .
        </>
      }
      place={dict.code.aiLine}
    />
  );
  return <PageColumn lang={lang} hero={hero} sections={sections(lang)} />;
}

/**
 * Plain: the title and the link to GitHub, the open source projects as
 * rows (as home's projects, with a link to each one's code), then each
 * section about this site as a list, the line about how it was built at the
 * end. The fancier version puts that line in the column under the title and
 * shows the lists as rows (data-part="fact"). One item differs between the
 * versions (the JavaScript line): it carries one text per version.
 */
export function CodePage({ lang }: { lang: Lang }) {
  const dict = DICTS[lang];
  const { openSource } = dict.code;
  const [projects, ...site] = sections(lang);

  return (
    <>
      <section id={projects.id} data-section data-part="open-source" className="mt-14 sm:mt-16">
        <SectionHeader index={1} title={projects.title} />
        <ul>
          {OPEN_SOURCE_SLUGS.map((slug, i) => {
            const { title, text } = openSource.items[slug];
            const { repo, stack } = OPEN_SOURCE[slug];
            return (
              <ProjectEntry key={slug} title={title} text={text} stack={stack} index={i}>
                <p data-links className="label fc-mono mt-4 flex gap-6 text-muted-foreground">
                  <SiteLink href={repo} className="underline underline-offset-4 transition-colors hover:text-brand-accent">
                    {openSource.link}
                    <NewTabMark label={dict.nav.newTab} />
                  </SiteLink>
                </p>
              </ProjectEntry>
            );
          })}
        </ul>
      </section>

      {dict.code.sections.map((s, i) => (
        <section key={s.title} id={site[i].id} data-section className="mt-14 sm:mt-16">
          <SectionHeader index={i + 2} title={s.title} />
          <ul className="gutter max-w-3xl space-y-2.5 pt-5 leading-relaxed">
            {s.items.map((item) => (
              <li
                key={typeof item === 'string' ? item : item.plain}
                data-entry
                data-part="fact"
                data-reveal="rise"
                className="flex gap-4"
              >
                <span aria-hidden className="text-brand-accent">
                  —
                </span>
                {typeof item === 'string' ? (
                  <span>{item}</span>
                ) : (
                  <>
                    <span className="only-plain">{item.plain}</span>
                    <span className="only-fancy">{item.fancier}</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="only-plain gutter mt-16 label text-muted-foreground">{dict.code.aiLine}</p>
    </>
  );
}
