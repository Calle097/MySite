import { useSyncExternalStore } from 'react';

/**
 * The page's index, for the phone menu, which stays while pages change: the
 * column's index (components/fancy/SectionIndex.tsx) puts it here when its
 * page arrives and takes it away when the page goes.
 *
 * And the current section, the one in the middle of the view: written by
 * the column's index as you scroll, read by both, so they always agree.
 */
/** A section of this page: `href` is its #id. */
export type IndexItem = { href: string; title: string };

export type PageIndex = { label: string; items: readonly IndexItem[] };

const NONE: PageIndex = { label: '', items: [] };
let index = NONE;
let section = 0;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setPageIndex(next: PageIndex | null) {
  index = next ?? NONE;
  notify();
}

export function setCurrentSection(i: number) {
  if (i === section) return;
  section = i;
  notify();
}

export function usePageIndex() {
  return useSyncExternalStore(
    subscribe,
    () => index,
    () => NONE,
  );
}

export function useCurrentSection() {
  return useSyncExternalStore(
    subscribe,
    () => section,
    () => 0,
  );
}
