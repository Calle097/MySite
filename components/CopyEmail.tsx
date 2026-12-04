'use client';

import { useEffect, useState } from 'react';

/** How long "Copied" shows, in ms. */
const CONFIRM_MS = 1800;

/** Copies the address to the clipboard and confirms for a moment, counted
    from the latest copy: each one is stamped, so a second click restarts it. */
export function CopyEmail({ email, copy, copied }: { email: string; copy: string; copied: string }) {
  const [copiedAt, setCopiedAt] = useState(0);

  useEffect(() => {
    if (!copiedAt) return;
    const t = setTimeout(() => setCopiedAt(0), CONFIRM_MS);
    return () => clearTimeout(t);
  }, [copiedAt]);

  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(email).then(
          () => setCopiedAt(Date.now()),
          () => {
            /* clipboard refused (permissions, old browser): the address is right there to select */
          },
        );
      }}
    >
      <span aria-live="polite">{copiedAt ? copied : copy}</span>
    </button>
  );
}
