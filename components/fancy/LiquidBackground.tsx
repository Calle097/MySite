'use client';

import { useEffect, useRef } from 'react';
import { MODE_EVENT } from '@/lib/mode';

/**
 * The canvas for the fancier version's light. The light's code loads only
 * once that version is on, and stops when it goes back to plain. Never in a
 * frame: the playground shows seven demo pages at once.
 *
 * The GPU can take the context away (a driver reset, memory pressure): the
 * light stops, the page shows its plain background, and it starts again once
 * the browser gives the context back.
 */
export function LiquidBackground() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!el || window.self !== window.top) return;
    const html = document.documentElement;
    let stop: (() => void) | null = null;
    let starting = false;
    let gone = false;
    let lost = false;

    const sync = async () => {
      const fancy = html.dataset.mode === 'fancy';
      if (fancy && !stop && !starting && !lost) {
        starting = true;
        let light: typeof import('@/lib/fancy/liquid-light');
        try {
          light = await import('@/lib/fancy/liquid-light');
        } catch {
          return; // Offline or a missing chunk: no light, and the next switch tries again.
        } finally {
          starting = false;
        }
        // The mode (or the page, or the context) may have changed while it loaded.
        if (!gone && !lost && html.dataset.mode === 'fancy') stop = light.startLiquidLight(el);
      } else if (!fancy && stop) {
        stop();
        stop = null;
      }
    };

    const onLost = (e: Event) => {
      e.preventDefault(); // Without this the browser never gives it back.
      lost = true;
      stop?.();
      stop = null;
    };
    const onRestored = () => {
      lost = false;
      void sync();
    };

    void sync();
    window.addEventListener(MODE_EVENT, sync);
    el.addEventListener('webglcontextlost', onLost);
    el.addEventListener('webglcontextrestored', onRestored);
    return () => {
      gone = true;
      window.removeEventListener(MODE_EVENT, sync);
      el.removeEventListener('webglcontextlost', onLost);
      el.removeEventListener('webglcontextrestored', onRestored);
      stop?.();
    };
  }, []);

  return <canvas ref={canvas} className="fc-light only-fancy" aria-hidden />;
}
