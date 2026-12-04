'use client';

import { useEffect, useRef } from 'react';
import { twoDigits } from '@/lib/format';
import { reducedMotion } from '@/lib/motion';

export const ITEM_HEIGHT = 32;
/** Rows shown per column. */
export const VISIBLE_ITEMS = 7;
/** The column's header with its rule: py-1.5, a 10px label's line, 1px. */
export const COLUMN_HEADER_HEIGHT = 28;

/** Stable option ids for aria-activedescendant; the caller's useId prefix
    keeps two pickers on the same page from colliding. */
const optionId = (prefix: string, value: number) => `${prefix}-${value}`;

/** One scrollable listbox of numbers: the hours or the minutes. */
export function TimePickerColumn({
  items,
  selected,
  onSelect,
  isDisabled,
  label,
  idPrefix,
}: {
  items: number[];
  selected: number;
  onSelect: (v: number) => void;
  isDisabled?: (v: number) => boolean;
  label: string;
  idPrefix: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Arrow / Home / End move the selection, so reaching hour 23 costs a held
  // key rather than 23 Tab presses. Focus stays on the listbox itself and
  // aria-activedescendant reports which option is current.
  const onColumnKeyDown = (e: React.KeyboardEvent) => {
    // -1 when a controlled value sits off the 5-minute grid, which reads as
    // "before the first row", so ArrowDown still enters the list.
    const from = items.indexOf(selected);

    // Each key is "start here, then step this way until a row is selectable".
    const move = {
      ArrowDown: { start: from, step: 1 },
      ArrowUp: { start: from, step: -1 },
      Home: { start: -1, step: 1 },
      End: { start: items.length, step: -1 },
    }[e.key];
    if (!move) return;
    e.preventDefault();
    const { start, step } = move;

    // Walk past disabled rows, so the arrows never stop on a blocked slot.
    for (let i = start + step; i >= 0 && i < items.length; i += step) {
      const value = items[i];
      if (!isDisabled?.(value)) {
        onSelect(value);
        return;
      }
    }
  };

  // Centre the selected row in the visible area: put its midpoint
  // (idx * H + H/2) at the midpoint of the viewport (VISIBLE_ITEMS * H / 2).
  const firstScroll = useRef(true);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const idx = items.indexOf(selected);
    if (idx === -1) return;
    const target = idx * ITEM_HEIGHT + ITEM_HEIGHT / 2 - (VISIBLE_ITEMS * ITEM_HEIGHT) / 2;
    // Jump on open, glide on later changes — smooth-scrolling from 0 every
    // time the popover mounts animates the list out from under the finger.
    el.scrollTo({ top: Math.max(0, target), behavior: firstScroll.current || reducedMotion() ? 'auto' : 'smooth' });
    firstScroll.current = false;
  }, [selected, items]);

  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="select-none border-b border-secondary-darker py-1.5 text-center font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
        {label}
      </div>
      <div
        ref={containerRef}
        role="listbox"
        aria-label={label}
        aria-activedescendant={items.includes(selected) ? optionId(idPrefix, selected) : undefined}
        tabIndex={0}
        onKeyDown={onColumnKeyDown}
        className="flex-1 overflow-y-auto [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-brand-accent"
        style={{ maxHeight: ITEM_HEIGHT * VISIBLE_ITEMS }}
      >
        {items.map((v) => {
          const disabled = isDisabled?.(v);
          const active = v === selected;
          return (
            <button
              key={v}
              id={optionId(idPrefix, v)}
              role="option"
              aria-selected={active}
              // aria-disabled, not the disabled attribute: a disabled button
              // drops out of the accessibility tree entirely, so a screen
              // reader can't tell an unavailable slot from one that isn't there.
              aria-disabled={disabled || undefined}
              type="button"
              tabIndex={-1}
              onClick={() => !disabled && onSelect(v)}
              // aria-disabled: variants, to match the attribute above.
              className={`w-full text-center text-sm tabular-nums transition-colors aria-disabled:cursor-not-allowed aria-disabled:opacity-30 ${
                active && !disabled ? 'font-semibold' : ''
              }`}
              style={{
                height: ITEM_HEIGHT,
                lineHeight: `${ITEM_HEIGHT}px`,
                background: active && !disabled ? 'var(--color-brand-accent)' : undefined,
                color: active && !disabled ? 'var(--color-background)' : 'var(--color-foreground)',
              }}
            >
              {twoDigits(v)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
