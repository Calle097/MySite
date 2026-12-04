'use client';

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { twoDigits } from '@/lib/format';
import { COLUMN_HEADER_HEIGHT, ITEM_HEIGHT, TimePickerColumn, VISIBLE_ITEMS } from './TimePickerColumn';

/**
 * Scrollable hour/minute picker. Built for a client project after every free
 * time-picker library misbehaved somewhere (mobile scrolling, controlled
 * values, popover clipping) — writing one was faster. Selection is staged
 * until OK; "now" applies immediately; hours/minutes can be disabled per slot.
 * The demo page only uses value, onChange and labels: the placeholder and the
 * two shouldDisable* props are the component's API, kept working for anyone
 * who lifts it.
 */

export interface TimePickerLabels {
  hours: string;
  minutes: string;
  now: string;
  ok: string;
}

export interface TimePickerProps {
  /** Time value in "HH:mm" format */
  value?: string | null;
  onChange?: (time: string) => void;
  placeholder?: string;
  labels: TimePickerLabels;
  shouldDisableHour?: (hour: number) => boolean;
  shouldDisableMinute?: (minute: number) => boolean;
}

const HOURS = Array.from({ length: 24 }, (_, i) => i);
const MINUTES = Array.from({ length: 12 }, (_, i) => i * 5); // 0,5,10 … 55
const POPOVER_WIDTH = 168;
/** The padding above the columns (pt-1.5). */
const COLUMNS_PADDING = 6;
/** The columns' row, border-box: its padding, the headers, the lists. */
const COLUMNS_HEIGHT = COLUMNS_PADDING + COLUMN_HEADER_HEIGHT + ITEM_HEIGHT * VISIBLE_ITEMS;
/** The "now" / OK row under the columns. Deliberately a touch generous: it
    only feeds the "is there room below?" test, and over-estimating flips the
    popover above the trigger slightly early, which is harmless. Under-
    estimating would let it overlap the trigger, which is not. */
const FOOTER_HEIGHT = 40;
const POPOVER_HEIGHT = COLUMNS_HEIGHT + FOOTER_HEIGHT;
/** Where the columns start when there is no value yet. */
const NO_VALUE = { h: 12, m: 0 };
/** Least space kept between the popover and the window's edge. */
const VIEWPORT_MARGIN = 8;
/** Space between the trigger and the popover. */
const TRIGGER_GAP = 4;

/** Parses "HH:mm"; anything else, or out of range, is null. (isFinite, since
    "12" with no colon gives an undefined minute, which isNaN lets through.) */
function parseHHmm(v?: string | null): { h: number; m: number } | null {
  if (!v) return null;
  const parts = v.split(':');
  if (parts.length !== 2) return null;
  const [h, m] = parts.map((x) => Number(x.trim()));
  if (!Number.isInteger(h) || !Number.isInteger(m)) return null;
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return { h, m };
}

export function TimePicker({
  value,
  onChange,
  placeholder = 'HH:mm',
  labels,
  shouldDisableHour,
  shouldDisableMinute,
}: TimePickerProps) {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const position = usePopoverPosition(open, triggerRef);

  const [localHour, setLocalHour] = useState(NO_VALUE.h);
  const [localMinute, setLocalMinute] = useState(NO_VALUE.m);

  // The staged hour and minute start from the value (or noon, without one):
  // on mount and whenever the value changes from outside, and again on
  // every opening, so a pick left without OK is dropped before the columns
  // show.
  const stageValue = useCallback(() => {
    const { h, m } = parseHHmm(value) ?? NO_VALUE;
    setLocalHour(h);
    setLocalMinute(m);
  }, [value]);
  useEffect(stageValue, [stageValue]);

  const openPicker = () => {
    stageValue();
    setOpen(true);
  };

  const close = useCallback(() => {
    setOpen(false);
    // Focus goes back to the trigger. preventScroll: this also runs on an
    // outside click, when the trigger may be scrolled out of view.
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  useDismiss(open, close, triggerRef, popoverRef);

  // A dialog: Tab and Shift+Tab go round its own stops (the two columns,
  // "now", OK) instead of leaving it open behind the focus.
  const keepTabInside = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || !popoverRef.current) return;
    const stops = [...popoverRef.current.querySelectorAll<HTMLElement>('[tabindex="0"], button:not([tabindex="-1"]):not(:disabled)')];
    if (stops.length === 0) return;
    // An option clicked with the mouse holds the focus: it counts as its column.
    const at = stops.findIndex((stop) => stop.contains(document.activeElement));
    const next = e.shiftKey ? (at <= 0 ? stops.length - 1 : at - 1) : at === stops.length - 1 ? 0 : at + 1;
    e.preventDefault();
    stops[next].focus();
  };

  // Focus the popover once per opening, so Tab moves into the columns.
  // Latched: `position` changes on every scroll and resize, and must not
  // pull focus back from a column.
  const focusedThisOpen = useRef(false);
  useEffect(() => {
    if (!open) {
      focusedThisOpen.current = false;
      return;
    }
    if (focusedThisOpen.current || !popoverRef.current) return;
    popoverRef.current.focus({ preventScroll: true });
    focusedThisOpen.current = true;
  }, [open, position]);

  /** A disabled slot can be scrolled to, so OK and "now" check it too. */
  const isBlocked = (h: number, m: number) => !!shouldDisableHour?.(h) || !!shouldDisableMinute?.(m);
  const okBlocked = isBlocked(localHour, localMinute);

  const handleOk = () => {
    if (okBlocked) return;
    onChange?.(`${twoDigits(localHour)}:${twoDigits(localMinute)}`);
    close();
  };

  const handleNow = () => {
    const now = new Date();
    // Round to the 5-minute grid; 58 rounds to 60, which carries to the next
    // hour.
    const rounded = Math.round(now.getMinutes() / 5) * 5;
    const h = (now.getHours() + Math.floor(rounded / 60)) % 24;
    const m = rounded % 60;
    // If now lands on a blocked slot, stage it so the user can see which part
    // is unavailable rather than silently committing it.
    if (isBlocked(h, m)) {
      setLocalHour(h);
      setLocalMinute(m);
      return;
    }
    onChange?.(`${twoDigits(h)}:${twoDigits(m)}`);
    close();
  };

  return (
    <>
      <div className="relative inline-block w-40">
        <button
          ref={triggerRef}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label={`${labels.hours} / ${labels.minutes}${value ? `: ${value}` : ''}`}
          onClick={() => (open ? close() : openPicker())}
          className="field-surface w-full border py-2 pl-3 pr-9 text-left text-sm transition-colors"
          style={{ color: value ? 'var(--color-foreground)' : 'var(--color-muted-foreground)' }}
        >
          <span className={value ? 'tabular-nums' : ''}>{value || placeholder}</span>
        </button>
        <svg
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      </div>

      {open &&
        position &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            aria-label={`${labels.hours} / ${labels.minutes}`}
            onKeyDown={keepTabInside}
            className="fixed z-50 flex flex-col border shadow-2xl border-secondary-darker bg-background"
            style={{
              top: position.top,
              left: position.left,
              width: POPOVER_WIDTH,
            }}
          >
            <div className="flex px-1.5 pt-1.5" style={{ height: COLUMNS_HEIGHT }}>
              <TimePickerColumn
                label={labels.hours}
                items={HOURS}
                selected={localHour}
                onSelect={setLocalHour}
                isDisabled={shouldDisableHour}
                idPrefix={`${uid}-h`}
              />
              <div className="w-px shrink-0 bg-secondary-darker" />
              <TimePickerColumn
                label={labels.minutes}
                items={MINUTES}
                selected={localMinute}
                onSelect={setLocalMinute}
                isDisabled={shouldDisableMinute}
                idPrefix={`${uid}-m`}
              />
            </div>
            <div className="flex items-center justify-between border-t border-secondary-darker px-2 py-1.5">
              <button
                type="button"
                onClick={handleNow}
                className="font-mono text-xs underline underline-offset-4 text-brand-accent"
              >
                {labels.now}
              </button>
              <button
                type="button"
                onClick={handleOk}
                disabled={okBlocked}
                className="px-3 py-1 font-mono text-xs font-semibold bg-brand-accent text-background disabled:cursor-not-allowed disabled:opacity-40"
              >
                {labels.ok}
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

/** Where the fixed popover goes while it is open: centred under the trigger
    and kept on screen, following scrolls and resizes. Null until measured;
    measured before paint, so a reopening never shows it where it was. */
function usePopoverPosition(open: boolean, triggerRef: React.RefObject<HTMLElement | null>) {
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const update = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      // Centered under the trigger, clamped to the viewport
      let left = rect.left + rect.width / 2 - POPOVER_WIDTH / 2;
      left = Math.min(left, window.innerWidth - VIEWPORT_MARGIN - POPOVER_WIDTH);
      left = Math.max(left, VIEWPORT_MARGIN);

      // Flip above the trigger when there isn't room below: the popover is
      // fixed, so an overflowing one could never be scrolled into view.
      const below = rect.bottom + TRIGGER_GAP;
      const fitsBelow = below + POPOVER_HEIGHT + VIEWPORT_MARGIN <= window.innerHeight;
      const top = fitsBelow ? below : Math.max(VIEWPORT_MARGIN, rect.top - TRIGGER_GAP - POPOVER_HEIGHT);

      setPosition((prev) => (prev && prev.top === top && prev.left === left ? prev : { top, left }));
    };
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [open, triggerRef]);

  return position;
}

/** Closes the popover on a press outside it and on Escape. A pointer event,
    not mousedown: iOS sends no mouse events for taps on plain page areas. */
function useDismiss(
  open: boolean,
  close: () => void,
  triggerRef: React.RefObject<HTMLElement | null>,
  popoverRef: React.RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!popoverRef.current?.contains(e.target as Node) && !triggerRef.current?.contains(e.target as Node)) {
        close();
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close, triggerRef, popoverRef]);
}
