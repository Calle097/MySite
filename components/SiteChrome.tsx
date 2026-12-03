import { DICTS, type Lang } from '@/lib/i18n';
import { PAGES, isFile, pageHref } from '@/lib/pages';
import { EMAIL, GITHUB_URL, NAME, SOURCE_URL } from '@/lib/site';
import { LangSwitcher } from './LangSwitcher';
import { MobileMenu } from './MobileMenu';
import { PlainVersionSwitch } from './PlainVersionSwitch';
import { RevealObserver } from './RevealObserver';
import { ScrollToTop } from './ScrollToTop';
import { SiteLink } from './SiteLink';
import { SkipLink } from './SkipLink';
import { LiquidBackground } from './fancy/LiquidBackground';
import { PageFrame } from './fancy/PageFrame';

/**
 * Around every page, drawn by the layout so it stays while pages change:
 * the skip link, plain's header and footer, and the fancier version's frame
 * (components/fancy/PageFrame.tsx). `column` is the page's own part of that
 * column, from its @column route.
 */
export function SiteChrome({
  lang,
  column,
  children,
}: {
  lang: Lang;
  column: React.ReactNode;
  children: React.ReactNode;
}) {
  const dict = DICTS[lang];

  // Plain labels its pages as paths. The name is the way home.
  const pageLinks = PAGES.filter((page) => page !== 'home').map((page) => (
    <SiteLink key={page} href={pageHref(lang, page)} className="transition-colors hover:text-brand-accent">
      {`/${page}${isFile(page) ? ' ↓' : ''}`}
    </SiteLink>
  ));
  const settings = (
    <>
      <LangSwitcher lang={lang} />
      <PlainVersionSwitch label={dict.mode.version} plain={dict.mode.plain} fancier={dict.mode.fancier} />
    </>
  );

  return (
    <div className="flex min-h-dvh flex-col">
      <LiquidBackground />
      <SkipLink label={dict.skipToContent} />

      <header className="site-chrome site-header only-plain gutter sticky top-0 z-40 flex items-baseline justify-between gap-x-6 border-b py-5 backdrop-blur-md">
        <SiteLink href={pageHref(lang, 'home')} className="font-display text-lg font-semibold tracking-tight">
          {NAME}
        </SiteLink>

        {/* Where to go, a divider, then how to see it: language and version. */}
        <nav className="hidden items-baseline gap-6 font-mono text-sm nav:flex text-muted-foreground">
          {pageLinks}
          <span aria-hidden className="h-[0.9em] w-px self-center bg-secondary-darker" />
          {settings}
        </nav>

        <MobileMenu label="menu ▾" navLabel={dict.nav.pages}>
          {pageLinks}
          {settings}
        </MobileMenu>
      </header>

      <main className="flex-1">
        <PageFrame lang={lang} column={column}>
          {children}
        </PageFrame>
      </main>

      <footer className="site-chrome only-plain gutter mt-28 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t py-6 label border-secondary-darker text-muted-foreground">
        <span>{dict.footer.location}</span>
        <span className="flex gap-6">
          <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-brand-accent">
            {dict.footer.email}
          </a>
          <a href={GITHUB_URL} className="transition-colors hover:text-brand-accent">
            {dict.footer.github}
          </a>
          <a href={SOURCE_URL} className="transition-colors hover:text-brand-accent">
            {dict.footer.source}
          </a>
        </span>
      </footer>

      <RevealObserver />
      <ScrollToTop />
    </div>
  );
}
