import type { ReactNode } from 'react';
import { DEMOS, type DemoSlug } from '@/lib/demos';
import { DICTS, type Lang } from '@/lib/i18n';
import { EmbedMarker } from './EmbedMarker';

/**
 * Every demo page, in both looks: the demo alone, with the whole width its
 * own layout expects and the page gutter. It has no column part, so the demo
 * is #content (where the skip link lands). In the playground's frames
 * (#embed) only the demo shows. `center` puts a small demo in the middle of
 * the window.
 */
export function DemoLayout({
  lang,
  slug,
  center = false,
  children,
}: {
  lang: Lang;
  slug: DemoSlug;
  center?: boolean;
  children: ReactNode;
}) {
  const dict = DICTS[lang];
  const { needsJs } = DEMOS[slug];

  return (
    <>
      <EmbedMarker />
      {/* No visible title: the page's heading is for screen readers. */}
      <h1 className="sr-only">{dict.playground.items[slug].title}</h1>
      <div id="content" data-part="demo" className="px-6">
        {needsJs && (
          <noscript>
            <p className="mx-auto max-w-md pt-10 text-center text-sm leading-relaxed text-muted-foreground">
              {dict.demos.noscript}
            </p>
          </noscript>
        )}
        {center ? <div className="flex min-h-dvh items-center justify-center">{children}</div> : children}
      </div>
    </>
  );
}
