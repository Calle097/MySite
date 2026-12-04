import type { CSSProperties } from 'react';

/** The site's easing (--ease-site in app/globals.css) for scripts. As
    numbers, for Framer Motion (the drive-in demo)… */
export const EASE_CURVE = [0.22, 1, 0.36, 1] as const;
/** …and as a CSS string, for the Web Animations API (the circles of the
    version switch and the phone menu). */
export const EASE = `cubic-bezier(${EASE_CURVE.join(', ')})`;

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * clip-path keyframes for a circle that grows from (x, y) until it covers
 * the whole window. Reverse them to shrink it back into the point.
 */
export function circleFrames(x: number, y: number) {
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  return [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`];
}

/**
 * A place in a staggered entrance. Elements that enter together (the rows
 * of a list, a menu's items, the hero's parts) carry their order as --i,
 * and the CSS delays each one by that many steps.
 */
export const stagger = (i: number) => ({ '--i': i }) as CSSProperties;
