'use client';

import { useEffect, useRef } from 'react';
import { reducedMotion } from '@/lib/motion';

/** Room between the outermost dots and the edge. */
const MARGIN = 2;
/** One pulse, in seconds; the wave takes as long to cross the spiral. */
const DURATION = 3;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const SVG_NS = 'http://www.w3.org/2000/svg';

interface SpiralDotsProps {
  totalDots?: number;
  size?: number;
  dotRadius?: number;
  className?: string;
}

/** A looping <animate> of one attribute, starting `begin` seconds in. */
function pulse(attribute: string, values: string, begin: number): SVGAnimateElement {
  const animate = document.createElementNS(SVG_NS, 'animate');
  animate.setAttribute('attributeName', attribute);
  animate.setAttribute('values', values);
  animate.setAttribute('dur', `${DURATION}s`);
  animate.setAttribute('begin', `${begin}s`);
  animate.setAttribute('repeatCount', 'indefinite');
  animate.setAttribute('calcMode', 'spline');
  animate.setAttribute('keySplines', '0.4 0 0.6 1;0.4 0 0.6 1');
  return animate;
}

/**
 * Phyllotaxis spiral: dots placed by the golden angle (the packing a
 * sunflower head uses), each pulsing with a SMIL animation whose start time
 * is its fractional index — so a wave spirals outward forever. No libraries.
 * Dots use currentColor, so the parent's text color paints the spiral.
 *
 * The dots are built in the browser, not rendered by React: 500 circles and
 * 1,000 <animate> elements would otherwise go into the page's HTML and
 * Next's payload, and whether to animate at all (reduced motion) is only
 * known in the browser.
 */
export function SpiralDots({
  totalDots = 500,
  size = 200,
  dotRadius = 1.5,
  className = '',
}: SpiralDotsProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = svgRef.current;
    // SMIL <animate> ignores prefers-reduced-motion — a CSS media query can't
    // reach it — so the preference is honoured by simply not emitting the
    // animation elements. The spiral itself still renders, just static.
    const still = reducedMotion();
    const center = size / 2;
    const maxRadius = center - MARGIN - dotRadius;

    svg.innerHTML = '';

    for (let i = 0; i < totalDots; i++) {
      const idx = i + 0.5;
      const frac = idx / totalDots;
      const r = Math.sqrt(frac) * maxRadius;
      const theta = idx * GOLDEN_ANGLE;

      const c = document.createElementNS(SVG_NS, 'circle');
      c.setAttribute('cx', (center + r * Math.cos(theta)).toString());
      c.setAttribute('cy', (center + r * Math.sin(theta)).toString());
      c.setAttribute('r', dotRadius.toString());
      c.setAttribute('fill', 'currentColor');
      c.setAttribute('opacity', '0.6');
      svg.appendChild(c);

      if (still) continue;

      const begin = frac * DURATION;
      c.appendChild(pulse('r', `${dotRadius * 0.5};${dotRadius * 1.5};${dotRadius * 0.5}`, begin));
      c.appendChild(pulse('opacity', '0.25;1;0.25', begin));
    }
  }, [totalDots, size, dotRadius]);

  return <svg ref={svgRef} width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={className} aria-hidden="true" />;
}
