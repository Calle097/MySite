/**
 * After the name of any link that opens in a new tab (SiteLink decides which
 * do): ↗ to see, and words for screen readers, which don't say so themselves.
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
