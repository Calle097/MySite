import type { ReactNode } from 'react';
import { DICTS, LANGUAGES, type Lang } from '@/lib/i18n';
import { PAGES, isFile, pageHref } from '@/lib/pages';
import { elsewhere } from '@/lib/site';
import { NewTabMark } from '../NewTabMark';
import { SiteLink, opensNewTab } from '../SiteLink';
import { FancyHeader } from './FancyHeader';
import { PhoneMenu } from './PhoneMenu';
import type { ChromeLabels } from './types';
import { VersionSwitch } from './VersionSwitch';

/**
 * Around every page: plain leaves its wrappers unstyled, so a page reads as
 * its column part (its title), then its content; the fancier version makes
 * them the split.
 *
 * The layout draws it (components/SiteChrome.tsx), so the column's header,
 * the version switch and the phone menu stay while pages change. `column` is
 * the page's own part of the column, from its @column route
 * (components/fancy/PageColumn.tsx).
 */
export function PageFrame({ lang, column, children }: { lang: Lang; column: ReactNode; children: ReactNode }) {
  const dict = DICTS[lang];
  const pages = PAGES.map((page) => ({ href: pageHref(lang, page), label: dict.nav[page], file: isFile(page) }));
  const homeHref = pageHref(lang, 'home');
  const labels: ChromeLabels = {
    home: dict.nav.home,
    menu: dict.nav.menu,
    close: dict.nav.close,
    pages: dict.nav.pages,
    language: dict.nav.language,
    languageName: LANGUAGES.find((l) => l.lang === lang)?.name ?? lang,
    version: dict.mode.version,
    plain: dict.mode.plain,
    fancier: dict.mode.fancier,
    newTab: dict.nav.newTab,
  };

  return (
    <div className="fc-page">
      <PhoneMenu lang={lang} homeHref={homeHref} pages={pages} labels={labels} />
      <div className="fc-stage">
        <FancyHeader lang={lang} homeHref={homeHref} links={pages.filter((p) => p.href !== homeHref)} labels={labels} />
        {column}
        <div className="fc-stage-foot only-fancy">
          <span className="fc-mono">{dict.mode.version}</span>
          <VersionSwitch labels={labels} />
        </div>
      </div>

      <div className="fc-flow">
        {children}
        <footer className="fc-foot only-fancy">
          <span className="fc-mono">{dict.footer.location}</span>
          <nav className="fc-foot-links" aria-label={dict.footer.elsewhere}>
            {elsewhere(dict).map(({ href, label }) => (
              <SiteLink key={href} href={href}>
                {label}
                {opensNewTab(href) && <NewTabMark label={dict.nav.newTab} />}
              </SiteLink>
            ))}
          </nav>
        </footer>
      </div>
    </div>
  );
}
