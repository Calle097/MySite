import { DICTS, type Lang } from '@/lib/i18n';
import { stagger } from '@/lib/motion';
import { OPEN_SOURCE, OPEN_SOURCE_SLUGS } from '@/lib/open-source';
import { GITHUB_URL } from '@/lib/site';
import { NewTabMark } from '@/components/NewTabMark';
import { SiteLink } from '@/components/SiteLink';
import { PageHero } from '@/components/PageHero';
import { SectionHeader } from '@/components/SectionHeader';
import { PageColumn } from '@/components/fancy/PageColumn';

/** One section per project, its anchor the project's slug. */
function sections(lang: Lang) {
  const { items } = DICTS[lang].code.openSource;
  return OPEN_SOURCE_SLUGS.map((slug) => ({ id: slug, title: items[slug].title }));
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
 * One section per project: its parts (a paragraph each, under its title if
 * it has one), then what it is built with and the link to its code. Plain
 * runs all of it gutter to gutter and ends the page with how it was built,
 * which the fancier version shows in its column; there each part is an
 * entry. A part's `versions` end it with one text per version.
 */
export function CodePage({ lang }: { lang: Lang }) {
  const dict = DICTS[lang];
  const { openSource } = dict.code;

  return (
    <>
      {OPEN_SOURCE_SLUGS.map((slug, i) => {
        const { title, parts } = openSource.items[slug];
        const { repo, stack } = OPEN_SOURCE[slug];
        return (
          <section key={slug} id={slug} data-section data-part="project" className="mt-14 sm:mt-16">
            <SectionHeader index={i + 1} title={title} />
            <div data-part="project-body" className="gutter pt-7 sm:pt-8">
              <div className="space-y-6">
                {parts.map((part, j) => (
                  <div key={j} data-entry data-reveal="rise" style={stagger(j)}>
                    {part.title && (
                      <h3 data-part="title" className="mb-2 font-semibold">
                        {part.title}
                      </h3>
                    )}
                    <p data-part="text" className="leading-relaxed text-muted-foreground">
                      {part.text}
                      {part.versions && (
                        <>
                          {' '}
                          <span className="only-plain">{part.versions.plain}</span>
                          <span className="only-fancy">{part.versions.fancier}</span>
                        </>
                      )}
                    </p>
                  </div>
                ))}
              </div>
              <p data-part="stack" className="mt-6 font-mono text-xs leading-relaxed text-muted-foreground">
                {stack}
              </p>
              <p data-links className="label fc-mono mt-4 flex gap-6 text-muted-foreground">
                <SiteLink href={repo} className="underline underline-offset-4 transition-colors hover:text-brand-accent">
                  {openSource.link}
                  <NewTabMark label={dict.nav.newTab} />
                </SiteLink>
              </p>
            </div>
          </section>
        );
      })}

      <p className="only-plain gutter mt-16 label text-muted-foreground">{dict.code.aiLine}</p>
    </>
  );
}
