import type { ReactNode } from 'react';
import { DEMOS, DEMO_SLUGS, type DemoSlug } from '@/lib/demos';
import { DICTS, type Lang } from '@/lib/i18n';
import { demoHref, pageHref } from '@/lib/pages';
import { EmbedMarker } from '../EmbedMarker';
import { SiteLink } from '../SiteLink';
import { PageColumn } from './PageColumn';

/**
 * A demo page's part of the column (its @column route): back to the
 * playground, title, caption, what it's built with, and an index of every
 * demo. Fancier only: plain shows the demo alone.
 */
export function DemoColumn({ lang, slug }: { lang: Lang; slug: DemoSlug }) {
  const dict = DICTS[lang];
  const { title, caption } = dict.playground.items[slug];
  const { tech, source } = DEMOS[slug];

  const hero = (
    <div data-part="hero" className="only-fancy">
      <SiteLink href={`${pageHref(lang, 'playground')}#${slug}`} className="fc-mono fc-back">
        ← {dict.nav.playground}
      </SiteLink>
      <h1 className="page-title">{title}</h1>
      <p data-part="blurb">{caption}</p>
      <p data-part="demo-meta">
        <span className="fc-mono">{tech}</span>
        <a href={source} className="fc-mono">
          {dict.playground.sourceLabel}
        </a>
      </p>
    </div>
  );

  return (
    <PageColumn
      lang={lang}
      hero={hero}
      index={{
        label: dict.nav.demos,
        items: DEMO_SLUGS.map((s) => ({ href: demoHref(lang, s), title: dict.playground.items[s].title })),
        current: DEMO_SLUGS.indexOf(slug),
      }}
    />
  );
}

/**
 * Every demo page's content: the demo, which the fancier version frames
 * with crop marks. In the playground's frames (#embed) only the demo shows.
 */
export function DemoLayout({ lang, slug, children }: { lang: Lang; slug: DemoSlug; children: ReactNode }) {
  const dict = DICTS[lang];
  const { title } = dict.playground.items[slug];
  const { needsJs } = DEMOS[slug];

  return (
    <>
      <EmbedMarker />
      {/* Plain shows no column, so the page's heading is for screen readers. */}
      <h1 className="only-plain sr-only">{title}</h1>
      <div data-frame data-reveal="frame" data-part="demo">
        <div data-frame-view>
          {needsJs && (
            <noscript>
              <p className="mx-auto max-w-md px-6 pt-10 text-center text-sm leading-relaxed text-muted-foreground">
                {dict.demos.noscript}
              </p>
            </noscript>
          )}
          {children}
        </div>
      </div>
    </>
  );
}
