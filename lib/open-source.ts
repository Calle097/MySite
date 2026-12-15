import { GITHUB_URL, SOURCE_URL } from './site';

/**
 * The Code page's projects, one section each, in the page's order; the slug
 * is also the section's anchor. As with the demos (lib/demos.ts), the slug
 * is a union, so the compiler checks that both dictionaries describe every
 * project and that each has its entry below.
 */
export const OPEN_SOURCE_SLUGS = ['media-download-extension', 'this-site'] as const;

export type OpenSourceSlug = (typeof OPEN_SOURCE_SLUGS)[number];

interface OpenSourceProject {
  /** Its repository, which the "Source" link opens. */
  repo: string;
  /** What it is built with: the line under its text, the same in every language. */
  stack: string;
}

export const OPEN_SOURCE: Record<OpenSourceSlug, OpenSourceProject> = {
  'media-download-extension': {
    repo: `${GITHUB_URL}/media-download-extension`,
    stack: 'Stack: JavaScript · Manifest V3 · Python standard library · native messaging',
  },
  'this-site': {
    repo: SOURCE_URL,
    stack: 'Stack: Next.js 15 · React 19 · TypeScript · Tailwind CSS 4 · WebGL',
  },
};
