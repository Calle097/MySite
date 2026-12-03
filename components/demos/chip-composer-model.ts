/**
 * The part of the chip composer that has no React in it: the destinations,
 * the search over them, the DOM nodes the editor inserts, and the reading of
 * the editor's DOM back into typed segments.
 */

export type Destination = { id: string; name: string; keywords: string };

const DESTINATIONS: Destination[] = [
  { id: 'paris', name: 'Paris', keywords: 'louvre seine france' },
  { id: 'london', name: 'London', keywords: 'thames tube england' },
  { id: 'rome', name: 'Rome', keywords: 'colosseum italy' },
  { id: 'berlin', name: 'Berlin', keywords: 'wall germany' },
  { id: 'madrid', name: 'Madrid', keywords: 'prado spain' },
  { id: 'lisbon', name: 'Lisbon', keywords: 'tram hills portugal' },
  { id: 'vienna', name: 'Vienna', keywords: 'opera austria' },
  { id: 'prague', name: 'Prague', keywords: 'bridge castle czech' },
  { id: 'amsterdam', name: 'Amsterdam', keywords: 'canals netherlands' },
  { id: 'athens', name: 'Athens', keywords: 'acropolis greece' },
  { id: 'dublin', name: 'Dublin', keywords: 'pubs ireland' },
  { id: 'oslo', name: 'Oslo', keywords: 'fjord norway' },
  { id: 'warsaw', name: 'Warsaw', keywords: 'old town poland' },
  { id: 'budapest', name: 'Budapest', keywords: 'danube baths hungary' },
  { id: 'zurich', name: 'Zurich', keywords: 'lake switzerland' },
  { id: 'porto', name: 'Porto', keywords: 'douro wine portugal' },
];

/** Zero-width space: the marker's content, and padding the editor ignores when reading. */
export const ZWSP = '\u200B';
export const MARKER_ATTR = 'data-marker';
export const CHIP_ATTR = 'data-chip-id';
const CHIP_NAME_ATTR = 'data-chip-name';

/** Elements contenteditable uses to start a new line. */
const BLOCK_TAGS = new Set(['DIV', 'P', 'LI', 'BLOCKQUOTE', 'PRE', 'H1', 'H2', 'H3']);

export type Segment = { type: 'text'; value: string } | { type: 'chip'; id: string; name: string };

export function search(query: string): Destination[] {
  const q = query.trim().toLowerCase();
  if (!q) return DESTINATIONS.slice(0, 6);
  return DESTINATIONS.map((d) => {
    let score = -1;
    if (d.name.toLowerCase().startsWith(q)) score = 0;
    else if (d.name.toLowerCase().includes(q)) score = 1;
    else if (d.keywords.toLowerCase().includes(q)) score = 2;
    return { d, score };
  })
    .filter((r) => r.score >= 0)
    .sort((a, b) => a.score - b.score)
    .slice(0, 6)
    .map((r) => r.d);
}

/** The invisible node that remembers where the @ was typed. */
export function createMarker(): HTMLElement {
  const marker = document.createElement('span');
  marker.setAttribute(MARKER_ATTR, '1');
  marker.contentEditable = 'false';
  marker.className = 'inline-block w-0 overflow-hidden align-baseline';
  marker.textContent = ZWSP;
  return marker;
}

/** An atomic chip with its remove button; `removeLabel` is the button's
    accessible name. */
export function createChip(dest: Destination, removeLabel: string): HTMLElement {
  const chip = document.createElement('span');
  chip.contentEditable = 'false';
  chip.setAttribute(CHIP_ATTR, dest.id);
  chip.setAttribute(CHIP_NAME_ATTR, dest.name);
  chip.className = 'composer-chip mx-1 inline-flex items-center gap-1.5 px-2.5 py-0.5 text-sm font-medium';

  const label = document.createElement('span');
  label.className = 'pointer-events-none';
  label.textContent = dest.name;
  const x = document.createElement('button');
  x.type = 'button';
  x.setAttribute('data-remove', '1');
  x.setAttribute('aria-label', removeLabel);
  x.className = 'composer-chip-x leading-none';
  x.textContent = '×';
  chip.append(label, x);
  return chip;
}

export function readSegments(root: HTMLElement): Segment[] {
  const segments: Segment[] = [];
  const pushText = (value: string) => {
    const clean = value.replaceAll(ZWSP, '');
    if (!clean) return;
    const last = segments.at(-1);
    if (last?.type === 'text') last.value += clean;
    else segments.push({ type: 'text', value: clean });
  };
  // Browsers disagree about how a new line is represented. Firefox emits bare
  // <br>s; Chrome wraps each line in a <div> and puts a filler <br> inside an
  // empty one. So a line break is "entering a block after the first" OR "a
  // <br> that has something after it" — a trailing <br> is only there to give
  // an empty block height, and counting it too would double every blank line.
  let blocksSeen = 0;
  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) return pushText(node.textContent ?? '');
    if (!(node instanceof HTMLElement)) return;
    if (node.hasAttribute(MARKER_ATTR)) return;
    const chipId = node.getAttribute(CHIP_ATTR);
    if (chipId) {
      segments.push({ type: 'chip', id: chipId, name: node.getAttribute(CHIP_NAME_ATTR) ?? '' });
      return;
    }
    if (node.tagName === 'BR') {
      if (node.nextSibling) pushText('\n');
      return;
    }
    if (BLOCK_TAGS.has(node.tagName)) {
      if (blocksSeen > 0 || segments.length > 0) pushText('\n');
      blocksSeen++;
    }
    node.childNodes.forEach(walk);
  };
  root.childNodes.forEach(walk);
  return segments;
}
