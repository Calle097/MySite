/**
 * After the name of a link that opens in a new tab (the CV, see SiteLink):
 * ↗ to see, and words for screen readers, which don't say so themselves.
 */
export function NewTabMark({ label }: { label: string }) {
  return (
    <>
      {' '}
      <span aria-hidden>↗</span>
      <span className="sr-only"> ({label})</span>
    </>
  );
}
