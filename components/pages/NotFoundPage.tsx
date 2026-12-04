import { DICTS, type Lang } from '@/lib/i18n';
import { PAGES, pageHref } from '@/lib/pages';
import { SiteLink, opensNewTab } from '@/components/SiteLink';
import { NewTabMark } from '@/components/NewTabMark';
import { SkipLink } from '@/components/SkipLink';
import { LiquidBackground } from '@/components/fancy/LiquidBackground';
import { PageColumn } from '@/components/fancy/PageColumn';
import { PageFrame } from '@/components/fancy/PageFrame';

/**
 * The 404: real routes at /not-found/ and /it/not-found/, which Caddy serves
 * for any unmatched path. Not Next's not-found.tsx, which renders unstyled
 * with one root layout per language.
 *
 * It has no SiteChrome: it draws the frame itself. Plain shows "404." and a
 * link home; the fancier version keeps its column and lists where to go.
 * Every link is absolute, so it works under whatever path was mistyped.
 */
export function NotFoundPage({ lang }: { lang: Lang }) {
  const dict = DICTS[lang];
  const destinations = PAGES.map((page) => {
    const href = pageHref(lang, page);
    const name = (
      <>
        {dict.nav[page]}
        {opensNewTab(href) && <NewTabMark label={dict.nav.newTab} />}
      </>
    );
    return { href, name, hint: dict.notFound.hints[page] };
  });

  const hero = (
    <div data-part="hero" className="gutter flex min-h-dvh flex-col justify-center">
      <h1 className="notfound-title font-semibold leading-[0.98] tracking-tight">
        404
        <span data-part="dot" className="text-brand-accent">
          .
        </span>
      </h1>
      <p className="only-plain mt-6 label text-muted-foreground">
        {dict.notFound.text}{' '}
        <SiteLink href={pageHref(lang, 'home')} className="underline underline-offset-4 transition-colors hover:text-brand-accent">
          {dict.notFound.back}
        </SiteLink>
      </p>
      <p data-part="blurb" className="only-fancy">
        {dict.notFound.title}
      </p>
    </div>
  );

  return (
    <>
      <LiquidBackground />
      {/* SiteChrome holds these on every other page. */}
      <SkipLink label={dict.skipToContent} />
      <main>
        <PageFrame lang={lang} column={<PageColumn lang={lang} hero={hero} />}>
          <section data-part="where" className="only-fancy" aria-labelledby="where-to-go">
            <h2 id="where-to-go" className="fc-mono">
              {dict.notFound.where}
            </h2>
            <ul className="fc-where">
              {destinations.map(({ href, name, hint }) => (
                <li key={href}>
                  <SiteLink href={href}>
                    <span className="fc-where-name">{name}</span>
                    <span className="fc-where-hint">{hint}</span>
                  </SiteLink>
                </li>
              ))}
            </ul>
          </section>
        </PageFrame>
      </main>
    </>
  );
}
