'use client';

import { usePathname } from 'next/navigation';
import type { CSSProperties, ReactNode } from 'react';
import { SiteLink } from '../SiteLink';

const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`);

/** Whether `href` is the page at `pathname`, with or without the trailing slash. */
export const isCurrentPage = (pathname: string, href: string) => withSlash(pathname) === withSlash(href);

/**
 * A link in the fancier version's page lists (the header, the phone menu).
 * The current page marks itself (aria-current), which the lists draw in the
 * full text colour.
 */
export function NavLink({
  href,
  style,
  onClick,
  children,
}: {
  href: string;
  style?: CSSProperties;
  onClick?: () => void;
  children: ReactNode;
}) {
  const pathname = usePathname() ?? '/';

  return (
    <SiteLink
      href={href}
      aria-current={isCurrentPage(pathname, href) ? 'page' : undefined}
      style={style}
      onClick={onClick}
    >
      {children}
    </SiteLink>
  );
}
