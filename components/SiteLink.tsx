import Link from 'next/link';
import type { ComponentProps } from 'react';

/** Another site, or a file of this one (the CV, any path ending in an
    extension): it opens in a new tab, so the site stays where it was. */
export const opensNewTab = (href: string) => /^https?:/.test(href) || /^\/.*\.\w+$/.test(href);

/**
 * Every link in the site, in both versions. A page of ours is a Next <Link>:
 * the layout stays and only the page changes (a page in the other language
 * has its own root layout, so Next loads it whole). The rest is a plain <a>:
 * a place on this page (#id), an email, and whatever opens in a new tab,
 * which is another site, a file (a <Link> would fetch it as page data) or a
 * page of ours asked to with target="_blank". A link that opens a new tab
 * carries a NewTabMark after its name.
 */
export function SiteLink({ href, ...props }: ComponentProps<'a'> & { href: string }) {
  if (opensNewTab(href)) return <a href={href} target="_blank" {...props} />;
  if (href.startsWith('#') || href.startsWith('mailto:') || props.target === '_blank') return <a href={href} {...props} />;
  return <Link href={href} {...props} />;
}
