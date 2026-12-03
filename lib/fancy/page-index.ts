import { useSyncExternalStore } from 'react';
import type { IndexItem } from '@/components/fancy/SectionList';

/**
 * The page's index, for the phone menu, which stays while pages change: the
 * column's index (components/fancy/SectionIndex.tsx) puts it here when its
 * page arrives and takes it away when the page goes.
 *
 * `current`: a fixed current item (a demo page lists every demo). Without
 * it the items are the page's own sections, and the current one is the
 * section in the middle of the view, written by the column's index as you
 * scroll and read by both, so they always agree.
 */
export type PageIndex = { label: string; items: readonly IndexItem[]; current?: number };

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
