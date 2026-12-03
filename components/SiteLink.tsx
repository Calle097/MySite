import Link from 'next/link';
import type { ComponentProps } from 'react';

/**
 * Every link inside the site, in both versions. A page is a Next <Link>:
 * the layout stays and only the page changes (a page in the other language
 * has its own root layout, so Next loads it whole). A file (the CV, any
 * path ending in an extension) or a place on this page (#id) is a plain
 * <a>: a <Link> would fetch a file as page data, and a jump needs no router.
 */
export function SiteLink({ href, ...props }: ComponentProps<'a'> & { href: string }) {
  const plain = href.startsWith('#') || /\.\w+$/.test(href);
  return plain ? <a href={href} {...props} /> : <Link href={href} {...props} />;
}
