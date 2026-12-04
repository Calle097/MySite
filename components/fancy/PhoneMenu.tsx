'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import type { Lang } from '@/lib/i18n';
import { useCurrentSection, usePageIndex } from '@/lib/fancy/page-index';
import { MODE_EVENT } from '@/lib/mode';
import { EASE, circleFrames, reducedMotion, stagger } from '@/lib/motion';
import { NAME } from '@/lib/site';
import { NewTabMark } from '../NewTabMark';
import { SiteLink, opensNewTab } from '../SiteLink';
import { LanguageList, LanguageToggle } from './LanguageList';
import { NavLink, isCurrentPage } from './NavLink';
import { SectionList } from './SectionList';
import type { ChromeLabels, PageLink } from './types';
import { VersionSwitch } from './VersionSwitch';

/** How long the circle takes to open or close the menu, in ms. */
const CIRCLE_MS = 650;

/**
 * Narrow screens, and demo pages: one bar (name · Menu) and a full-screen
 * menu, a modal dialog that opens as a circle from its button. Inside: the
 * pages, one slot holding the index or (while EN is open) the languages, so
 * the menu never grows, then EN and the version switch. Escape closes the
 * languages first, then the menu.
 *
 * It stays while pages change (the layout draws it); the index is the one
 * the page's column hands over (lib/fancy/page-index.ts).
 */
export function PhoneMenu({
  lang,
  homeHref,
  pages,
  labels,
}: {
  lang: Lang;
  homeHref: string;
  pages: readonly PageLink[];
  labels: ChromeLabels;
}) {
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const sectionList = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const langButton = useRef<HTMLButtonElement>(null);
  const langList = useRef<HTMLElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const closing = useRef(false);
  const held = useRef<HTMLElement[]>([]);
  const [open, setOpen] = useState(false);
  // Counts openings: each one runs the opening below, even a reopening
  // while the menu is still closing (and so still open).
  const [openings, setOpenings] = useState(0);
  const [shown, setShown] = useState(false);
  const [langsOpen, setLangsOpen] = useState(false);
  const pathname = usePathname() ?? '/';
  const index = usePageIndex();
  const current = useCurrentSection();

  // The circle, from (and back into) the button that opened the menu. It
  // also puts the menu's glow (--ox, --oy) at that button, motion or not.
  const circle = (opening: boolean) => {
    const el = menu.current;
    const from = opener.current;
    if (!el || !from) return null;
    const r = from.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    el.style.setProperty('--ox', `${x}px`);
    el.style.setProperty('--oy', `${y}px`);
    if (reducedMotion()) return null;
    const frames = circleFrames(x, y);
    return el.animate(
      { clipPath: opening ? frames : [...frames].reverse() },
      // Closing holds its last frame (nothing) until the menu is hidden;
      // otherwise the whole menu shows again for one frame in between.
      { duration: CIRCLE_MS, easing: EASE, fill: opening ? 'auto' : 'forwards' },
    );
  };

  // The page under the open menu: overflow locked on <html> (the
  // scrollbar's width put back as padding, so nothing shifts sideways), and
  // everything around the menu inert. Only what this made inert is released.
  const holdPage = (on: boolean) => {
    const html = document.documentElement;
    if (on) html.style.setProperty('--scrollbar-w', `${innerWidth - html.clientWidth}px`);
    html.classList.toggle('fc-menu-open', on);
    held.current.forEach((el) => (el.inert = false));
    held.current = [];
    if (!on) return;
    for (let el: HTMLElement | null = menu.current; el && el !== document.body; el = el.parentElement) {
      for (const sibling of el.parentElement?.children ?? []) {
        if (sibling !== el && sibling instanceof HTMLElement && !sibling.inert) {
          sibling.inert = true;
          held.current.push(sibling);
        }
      }
    }
  };

  const openMenu = (button: HTMLButtonElement) => {
    // Reopened before the circle shut: that close is dropped (see done).
    closing.current = false;
    opener.current = button;
    holdPage(true);
    setOpen(true);
    setOpenings((n) => n + 1);
  };

  const closeMenu = () => {
    if (closing.current) return;
    closing.current = true;
    // Release first: a section link can start scrolling the page right
    // away, while the circle is still closing over it.
    holdPage(false);
    setShown(false);
    const done = () => {
      if (!closing.current) return;
      closing.current = false;
      setOpen(false);
      setLangsOpen(false);
      opener.current?.focus({ preventScroll: true });
    };
    const anim = circle(false);
    if (anim) anim.finished.then(done, done);
    else done();
  };

  // Opening: once the menu is in the page, drop the last closing's circle
  // (still running, or holding its last frame), grow the circle, start the
  // items' entrance, and bring the current section into view.
  useEffect(() => {
    if (!openings) return;
    menu.current?.getAnimations().forEach((a) => a.cancel());
    circle(true);
    closeButton.current?.focus({ preventScroll: true });
    const list = sectionList.current?.querySelector('ol');
    const currentItem = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (list && currentItem) {
      list.scrollTop = currentItem.offsetTop - list.offsetTop - (list.clientHeight - currentItem.offsetHeight) / 2;
    }
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    return () => cancelAnimationFrame(frame);
  }, [openings]);

  // The languages come before EN ▾ in the menu, so opening them takes the
  // focus there (to the current one), and closing them gives it back to EN:
  // a focused link that turns inert would drop the focus to the page.
  useEffect(() => {
    if (langsOpen) langList.current?.querySelector<HTMLElement>('[aria-current]')?.focus({ preventScroll: true });
  }, [langsOpen]);
  const closeLangs = () => {
    langButton.current?.focus({ preventScroll: true });
    setLangsOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (langsOpen) closeLangs();
      else closeMenu();
    };
    // The bar gone (wide enough for the column's header): so is its menu.
    const onResize = () => {
      if (bar.current && getComputedStyle(bar.current).display === 'none') closeMenu();
    };
    // Switching to plain closes it at once, without the circle (plain never
    // shows the menu), so switching back finds it closed.
    const onModeChange = () => {
      holdPage(false);
      setShown(false);
      setOpen(false);
      setLangsOpen(false);
    };
    addEventListener('keydown', onKeyDown);
    addEventListener('resize', onResize);
    addEventListener(MODE_EVENT, onModeChange);
    return () => {
      removeEventListener('keydown', onKeyDown);
      removeEventListener('resize', onResize);
      removeEventListener(MODE_EVENT, onModeChange);
    };
  }, [open, langsOpen]);

  // A new page closes the menu: the circle shrinks over it.
  useEffect(() => {
    if (open) closeMenu();
  }, [pathname]);

  // Going away must not leave the page held.
  useEffect(() => () => holdPage(false), []);

  // A link that leaves this page as it is closes the menu itself: one to this
  // page, or one that opens in a new tab (the CV). Any other link changes the
  // page, and that closes it (above).
  const closeIfStaying = (href: string) => (isCurrentPage(pathname, href) || opensNewTab(href) ? closeMenu : undefined);

  const goToSection = (i: number, e: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(index.items[i].href.slice(1));
    if (!target) return;
    e.preventDefault();
    closeMenu();
    target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${target.id}`);
  };

  return (
    <>
      <header ref={bar} className="fc-phone-bar only-fancy">
        <SiteLink href={homeHref} className="fc-name">
          {NAME}
        </SiteLink>
        <button
          type="button"
          className="fc-mono"
          aria-controls="fc-menu"
          aria-expanded={open}
          onClick={(e) => openMenu(e.currentTarget)}
        >
          {labels.menu}
        </button>
      </header>

      <div
        ref={menu}
        id="fc-menu"
        role="dialog"
        aria-modal="true"
        aria-label={labels.menu}
        className={['fc-menu', 'only-fancy', shown && 'is-open'].filter(Boolean).join(' ')}
        hidden={!open}
      >
        <div className="fc-menu-top">
          <SiteLink href={homeHref} className="fc-name" onClick={closeIfStaying(homeHref)}>
            {NAME}
          </SiteLink>
          <button ref={closeButton} type="button" className="fc-mono" onClick={closeMenu}>
            {labels.close}
          </button>
        </div>

        <nav className="fc-menu-group" aria-label={labels.pages}>
          <span className="fc-mono">{labels.pages}</span>
          <ul className="fc-menu-pages">
            {pages.map((page, i) => {
              const text = (
                <span className="fc-mask">
                  <span style={stagger(i)}>
                    {page.label}
                    {opensNewTab(page.href) && <NewTabMark label={labels.newTab} />}
                  </span>
                </span>
              );
              return (
                <li key={page.href}>
                  <NavLink href={page.href} onClick={closeIfStaying(page.href)}>
                    {text}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* One slot: the index, or the languages while EN is open. */}
        <div className={['fc-menu-slot', langsOpen && 'is-langs-open'].filter(Boolean).join(' ')}>
          {index.items.length > 0 && (
            <nav ref={sectionList} className="fc-menu-group fc-menu-index" aria-label={index.label} inert={langsOpen}>
              <span className="fc-mono">{index.label}</span>
              <SectionList items={index.items} current={current} onGo={goToSection} />
            </nav>
          )}
          <nav
            ref={langList}
            id="fc-menu-langs"
            className="fc-menu-group fc-menu-langs"
            aria-label={labels.language}
            inert={!langsOpen}
          >
            <span className="fc-mono">{labels.language}</span>
            <LanguageList lang={lang} onPick={closeLangs} />
          </nav>
        </div>

        {/* Enters a beat after the last page. */}
        <div className="fc-menu-foot" style={stagger(pages.length + 1)}>
          <LanguageToggle
            ref={langButton}
            lang={lang}
            controls="fc-menu-langs"
            open={langsOpen}
            labels={labels}
            onToggle={() => setLangsOpen((o) => !o)}
          />
          <VersionSwitch labels={labels} />
        </div>
      </div>
    </>
  );
}
