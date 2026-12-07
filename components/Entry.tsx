import type { ReactNode } from 'react';
import { stagger } from '@/lib/motion';

/** A row of the home page's work and project lists and of the Code page's
    open source list, and its title. Each list adds its own columns from lg. */
export const ENTRY = 'gutter group row-hover grid gap-x-10 gap-y-2 border-b border-secondary-darker py-7 sm:py-8';
export const ENTRY_TITLE =
  'text-xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl';

/**
 * A project: its title, then what it is and what it is built with, and
 * `children` (the Code page's links) under those. `index` staggers the
 * rows' rise.
 */
export function ProjectEntry({
  title,
  text,
  stack,
  index,
  children,
}: {
  title: string;
  text: string;
  stack?: string;
  index: number;
  children?: ReactNode;
}) {
  return (
    <li
      data-entry
      data-reveal="rise"
      style={stagger(index)}
      className={`${ENTRY} lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]`}
    >
      <h3 data-part="title" className={ENTRY_TITLE}>
        {title}
      </h3>
      <div data-part="text" className="lg:pt-0.5">
        <p className="max-w-[60ch] leading-relaxed text-muted-foreground">{text}</p>
        {stack && (
          <p data-part="stack" className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">
            {stack}
          </p>
        )}
        {children}
      </div>
    </li>
  );
}
