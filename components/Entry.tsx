import { stagger } from '@/lib/motion';

/** A row of the home page's work and project lists, and its title. From
    lg both lists share two columns, so their titles and texts line up: the
    title (under a work row's dates) on the left, the text on the right. */
export const ENTRY =
  'gutter group row-hover grid gap-x-10 gap-y-2 border-b border-secondary-darker py-7 sm:py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]';
export const ENTRY_TITLE =
  'text-xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl';

/**
 * A project: its title, then what it is and what it is built with.
 * `index` staggers the rows' rise.
 */
export function ProjectEntry({ title, text, stack, index }: { title: string; text: string; stack?: string; index: number }) {
  return (
    <li data-entry data-reveal="rise" style={stagger(index)} className={ENTRY}>
      <h3 data-part="title" className={ENTRY_TITLE}>
        {title}
      </h3>
      <div data-part="text" className="lg:pt-0.5">
        <p className="leading-relaxed text-muted-foreground">{text}</p>
        {stack && (
          <p data-part="stack" className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">
            {stack}
          </p>
        )}
      </div>
    </li>
  );
}
