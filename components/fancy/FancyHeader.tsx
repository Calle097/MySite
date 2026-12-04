'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/i18n';
import { NAME } from '@/lib/site';
import { MODE_EVENT } from '@/lib/mode';
import { stagger } from '@/lib/motion';
import { NewTabMark } from '../NewTabMark';
import { SiteLink, opensNewTab } from '../SiteLink';
import { LanguageList, LanguageToggle } from './LanguageList';
import { NavLink } from './NavLink';
import type { ChromeLabels, PageLink } from './types';

/**
 * The header at the top of the column: the name (home), the pages, the
 * language and, when the column is too narrow for the pages, Menu.
 *
 * Menu grows the header sideways across the whole window (app/fancy.css),
 * with the pages in the middle; EN opens the language list under the line.
 * Both close on Escape (the list first), on a click outside, when the
 * window changes width (the measurements no longer hold), when the version
 * changes, and when the page does: the header stays while pages change (the
 * layout draws it). A link in it closes them at once.
 */
export function FancyHeader({
  lang,
  homeHref,
  links,
  labels,
}: {
  lang: Lang;
  homeHref: string;
  /** The pages but home: the name is the way there. */
  links: readonly PageLink[];
  labels: ChromeLabels;
}) {
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const langButton = useRef<HTMLButtonElement>(null);
  const langList = useRef<HTMLElement>(null);
  const [extended, setExtended] = useState(false);
  const [langsOpen, setLangsOpen] = useState(false);
  const pathname = usePathname();
  const closeBoth = () => {
    setExtended(false);
    setLangsOpen(false);
  };

  useEffect(closeBoth, [pathname]);

  // The list's links turn inert as it closes: a focused one would drop the
  // focus to the page, so it goes back to EN first.
  const closeLangs = () => {
    langButton.current?.focus({ preventScroll: true });
    setLangsOpen(false);
  };

  // What the CSS needs to grow the header out of its column: the window's
  // width, and how far the column's edge is from the window's.
  const measure = () => {
    const el = header.current;
    const column = el?.parentElement;
    if (!el || !column) return;
    const width = document.documentElement.clientWidth;
    el.style.setProperty('--full', `${width}px`);
    el.style.setProperty('--reach', `${width - column.getBoundingClientRect().right}px`);
  };

  useEffect(() => {
    if (!extended && !langsOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target instanceof Node)) return;
      if (langsOpen && !langList.current?.contains(e.target) && !langButton.current?.contains(e.target)) setLangsOpen(false);
      if (extended && !header.current?.contains(e.target)) setExtended(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (langsOpen) {
        closeLangs();
      } else {
        setExtended(false);
        menuButton.current?.focus({ preventScroll: true });
      }
    };
    // Only a new width moves the column's edge: a phone's or tablet's bars
    // sliding away on scroll change the height alone, and must not close
    // what is open under the finger.
    const width = innerWidth;
    const onResize = () => {
      if (innerWidth !== width) closeBoth();
    };
    document.addEventListener('pointerdown', onPointerDown);
    addEventListener('keydown', onKeyDown);
    addEventListener('resize', onResize);
    addEventListener(MODE_EVENT, closeBoth);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      removeEventListener('keydown', onKeyDown);
      removeEventListener('resize', onResize);
      removeEventListener(MODE_EVENT, closeBoth);
    };
  }, [extended, langsOpen]);

  const pageLinks = (staggered: boolean) =>
    links.map((l, i) => (
      <NavLink key={l.href} href={l.href} style={staggered ? stagger(i) : undefined} onClick={closeBoth}>
        {l.label}
        {opensNewTab(l.href) && <NewTabMark label={labels.newTab} />}
      </NavLink>
    ));

  return (
    <header
      ref={header}
      className={['fc-header', 'only-fancy', extended && 'is-extended', langsOpen && 'is-langs-open'].filter(Boolean).join(' ')}
    >
      <SiteLink href={homeHref} className="fc-name" aria-label={`${NAME}, ${labels.home}`} onClick={closeBoth}>
        {NAME}
      </SiteLink>
      <nav className="fc-header-nav" aria-label={labels.pages}>
        {pageLinks(false)}
      </nav>
      <div className="fc-header-tools">
        <LanguageToggle
          ref={langButton}
          lang={lang}
          controls="fc-header-langs"
          open={langsOpen}
          labels={labels}
          onToggle={() => setLangsOpen((open) => !open)}
        />
        <button
          ref={menuButton}
          type="button"
          className="fc-mono fc-menu-button"
          aria-controls="fc-header-more"
          aria-expanded={extended}
          onClick={() => {
            if (!extended) measure();
            setExtended(!extended);
          }}
        >
          {extended ? labels.close : labels.menu}
        </button>
      </div>
      <nav id="fc-header-more" className="fc-header-more" aria-label={labels.pages} inert={!extended}>
        {pageLinks(true)}
      </nav>
      <nav id="fc-header-langs" ref={langList} className="fc-header-langs" aria-label={labels.language} inert={!langsOpen}>
        <LanguageList lang={lang} onPick={closeLangs} />
      </nav>
    </header>
  );
}
