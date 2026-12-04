import type { Dict } from '@/lib/i18n';
import { GITHUB_URL, MAILTO, SOURCE_URL } from '@/lib/site';
import { NewTabMark } from './NewTabMark';
import { SiteLink, opensNewTab } from './SiteLink';

/** The footer's ways on, in both versions: write, GitHub, this site's code. */
export function ElsewhereLinks({ dict, className }: { dict: Dict; className?: string }) {
  const links = [
    { href: MAILTO, label: dict.footer.email },
    { href: GITHUB_URL, label: dict.footer.github },
    { href: SOURCE_URL, label: dict.footer.source },
  ];
  return (
    <>
      {links.map(({ href, label }) => (
        <SiteLink key={href} href={href} className={className}>
          {label}
          {opensNewTab(href) && <NewTabMark label={dict.nav.newTab} />}
        </SiteLink>
      ))}
    </>
  );
}
