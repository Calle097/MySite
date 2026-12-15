import { DEMO_SLUGS } from '../demos';
import type { Dict } from './index';
import { countWord } from './numbers';

// The playground's size, counted from the demo list so the copy follows it.
// Written for several demos, as the playground has.
const DEMO_COUNT = countWord('en', DEMO_SLUGS.length);

export const en: Dict = {
  role: 'Frontend Developer & QA Engineer',
  description:
    'Frontend developer & QA engineer. React, Next.js, TypeScript, Playwright. Based in Italy, interested in working in Japan.',
  pageDescriptions: {
    about:
      'From film studies to programming. My first job in frontend and QA, what I do now as a freelancer, the languages I speak and what I like outside work.',
    playground: `Simple things I built and wanted to show. ${DEMO_COUNT} live demos to try in the browser, from scroll-driven cards to a time picker.`,
    code:
      'Code I want to share. A Chrome extension that downloads video with yt-dlp. How this site is built and hosted, with no tracking.',
  },
  hero: {
    line1: 'Frontend developer',
    line2: '& QA engineer',
    metaRow: ['Based in Italy', 'Interested in working in Japan', 'React · Next.js · TypeScript · Tailwind · Playwright'],
    blurb:
      'I build web apps with React, Next.js and TypeScript. I started in QA, so I also test what I build. I dabble in backend too: TypeScript, Python, SQL.',
  },
  work: {
    header: 'Work',
    items: [
      {
        title: 'Freelance',
        where: '2024 — now',
        text: 'Web apps with Next.js and React, TypeScript backends, Python automation and bots.',
      },
      {
        title: 'Frontend developer & IT consultant',
        where: '2020 — 2024',
        text: 'Employed at an IT company. React + TypeScript web apps, including a management system for a gym franchise used by 500+ people.',
      },
      {
        title: 'QA engineer, on dispatch',
        where: '2020 — 2023',
        text: 'Dispatched by the same company to work as QA on a smart metering platform in the energy sector, later as test manager.',
      },
    ],
    fullHistory: 'Full history —',
    cvLabel: 'CV (PDF)',
  },
  contact: { header: 'Contact', copy: 'Copy', copied: 'Copied', write: 'Write ↗' },
  playground: {
    title: 'Playground',
    intro:
      "Simple things I built and wanted to show, just because. Some shipped, some didn't.",
    openLabel: 'Open',
    sourceLabel: 'Source',
    loading: 'loading',
    open: 'Open the playground',
    summary: `${DEMO_COUNT} demos, all live`,
    items: {
      'drive-in': {
        title: 'Drive-in cards',
        caption:
          'SVG path morph driven by scroll: items arrive as vans, park as cards. Hover a parked card to wake it. Scroll inside the frame.',
      },
      spiral: {
        title: 'Golden spiral',
        caption:
          '500 dots placed with the golden angle, the same packing a sunflower uses. A pulse ripples outward forever. No libraries, just SVG.',
      },
      'css-effects': {
        title: 'CSS-only effects',
        caption:
          'A jelly button hover and a spinning highlight ring carved out of a conic gradient with mask-composite. Obviously pure CSS, no JavaScript at all.',
      },
      sakura: {
        title: 'Sakura badge',
        caption:
          'A little badge with cherry-blossom petals falling inside it. Petal positions are randomized client-side to avoid hydration mismatches.',
      },
      'time-picker': {
        title: 'Time picker',
        caption:
          'Built for a client project after every free time picker I looked into misbehaved somewhere: controlled values, mobile scrolling, popover clipping. Writing one was faster: staged selection, a "now" shortcut, per-slot disabling.',
      },
      'chip-composer': {
        title: 'Entity-chip composer',
        caption:
          "Type @ and pick a destination: it becomes a chip the caret can't split. Built on raw DOM Ranges and Selection, no editor library. The palette anchors to the caret and the panel below shows how the message serializes.",
      },
      'transit-drag': {
        title: 'Transit drag',
        caption:
          'A day of activities with a train in the middle. Drag the train (or use the arrows) and every later time recalculates: transfers, departure, the whole afternoon.',
      },
    },
  },
  demos: {
    driveIn: {
      scroll: 'Scroll ↓',
      hover: 'Hover a parked card',
      items: [
        { title: 'Scroll-scrubbed', text: 'Entry follows the scroll position of this frame.' },
        { title: 'Path morphing', text: 'One SVG skeleton tweens between van and card.' },
      ],
    },
    noscript: 'This demo needs JavaScript.',
    css: {
      hint: 'Everything here is CSS, no JavaScript.',
      button: 'Hover me',
      card: 'Attention ring',
    },
    sakura: { label: 'Cherry blossoms' },
    timePicker: {
      labels: { hours: 'Hours', minutes: 'Minutes', now: 'Now', ok: 'OK' },
      hint: 'Pick a time',
      picked: 'Picked:',
    },
    composer: {
      hint: 'Type @ to insert a destination',
      empty: 'Write something, then type @ …',
      serialized: 'Serialized',
      plain: 'Plain text',
      entities: 'Entities',
      clear: 'Clear',
      noResults: 'No match',
      removeChip: 'Remove {name}',
      editorLabel: 'Message',
      resultsLabel: 'Destinations',
    },
    transit: {
      hint: 'Drag the train, or use the arrows. Every time recalculates',
      dropHint: 'Drop the train here',
      walk: '15 min transfer',
      earlier: 'Move train earlier',
      later: 'Move train later',
      activities: [
        { title: 'Old town walk', minutes: 60 },
        { title: 'Market & coffee', minutes: 45 },
        { title: 'Harbor lighthouse', minutes: 40 },
        { title: 'Botanical garden', minutes: 60 },
        { title: 'Thermal baths', minutes: 90 },
      ],
      train: { from: 'Verona', to: 'Venice', minutes: 85, duration: '{h} h {m} min' },
    },
  },
  projects: {
    header: 'Recent projects',
    items: [
      {
        title: 'Travel-planning platform',
        text: 'Frontend and some backend on a large Next.js 15 app: streaming AI chat over SSE, a persistent MapLibre map in a parallel route that survives navigation, modals as real URLs via intercepting routes, Stripe checkout, REST integrations for transit and hotel booking, six locales, IndexedDB-persisted query cache.',
        stack: 'Stack: TypeScript · Tailwind · Zustand · TanStack Query · react-map-gl · Firebase auth · Playwright',
      },
      {
        title: 'Camper-van rental site',
        text: 'Marketing and booking site for a camper-van rental service. The playground vans started here, though they did not end up in the result.',
        stack: 'Stack: Next.js · Tailwind · Framer Motion',
      },
    ],
  },
  about: {
    title: 'About',
    open: 'The longer story',
    parts: [
      {
        title: 'Film, then code',
        text: "I studied film and media at university. I enjoyed the studies but wasn't really interested in the jobs that came with them. So I taught myself how to program, and not only for work. I've always been into technology and programming had already caught my interest.",
      },
      {
        title: 'First job',
        text: 'My first tech job was at an IT company where I built React and TypeScript web apps. One of them was a management system for a gym franchise used by more than 500 people. At the same time I was dispatched as QA on a large smart metering system. There I went from manual testing to Playwright automation and eventually coordinated the QA side as test manager.',
      },
      {
        title: 'Now',
        text: "Now I freelance from Italy. I build web apps with Next.js and React, TypeScript backends and Python bots and automation. I'm open to pretty much any kind of work.",
      },
      {
        title: 'Languages',
        text: "Italian is my native language and I speak English. I've also started learning Japanese since I'd like to move to Japan.",
      },
      {
        title: 'Outside work',
        text: 'I play video games, mostly JRPGs. I also like card games such as Yu-Gi-Oh! and Magic. Beyond that I enjoy learning about pretty much anything since knowledge never hurts.',
      },
    ],
  },
  code: {
    title: 'Code',
    sourcePre: 'What I want to share, this site included. The code is',
    sourceLabel: 'on GitHub',
    openSource: {
      link: 'Source',
      items: {
        'media-download-extension': {
          title: 'Media Download Extension',
          parts: [
            {
              text: "A Chrome extension for Windows that downloads video or audio with yt-dlp from a page or a link. Mostly useful on sites with no easy way to download, like YouTube or X. Extensions can't start programs, so a small Python helper runs yt-dlp over native messaging and sends its progress back to the extension's icon and panel. Cancelling stops every process yt-dlp started and deletes only the partial files it wrote. The URL reaches yt-dlp on standard input and never on a command line, so a web page can't turn it into a command.",
            },
          ],
        },
        'this-site': {
          title: 'This site',
          parts: [
            {
              title: 'Build',
              text: 'A static export of Next.js, so the server only hands out files. English and Italian work without an i18n library. Each language has its own static route tree and typed dictionaries. A small script picks the language and remembers it. Both versions are the same HTML. One attribute switches the styles and the fancier one draws its light with WebGL. Framer Motion is used only in one playground demo. Every dependency is pinned to an exact version and install scripts are turned off.',
            },
            {
              title: 'Hosting',
              text: "A small VPS I manage myself. Caddy in Docker serves the files and there's no app server or database. Cloudflare sits in front. GitHub Actions builds the site on every push to main and copies it to the server with rsync. The server never builds anything. The upload runs in two passes. New scripts and styles go up first and the pages after them. Old files are removed only at the end. That way a page never points at a file that isn't there yet. Scripts and styles are cached for a year because a changed file gets a new name. Pages are checked again on every visit so a new version shows up right away. Security headers keep the site on HTTPS, allow scripts only from this site and stop other sites from framing it. Actions are pinned to commit hashes and the deploy job can only read the repository. Dependabot suggests updates once a month and only for releases at least two weeks old.",
            },
            {
              title: 'Privacy',
              text: "No analytics, cookies, or tracking scripts on my side. Traffic passes through Cloudflare, which keeps its own basic logs. Language and version choices stay in your browser's localStorage. Fonts are served from this site, so the browser never contacts Google.",
              versions: {
                plain:
                  'This version works without JavaScript, except for the playground. The fancier one needs it for the light, the menu and the motion.',
                fancier:
                  'The plain version works without JavaScript, except for the playground. This one needs it for the light, the menu and the motion.',
              },
            },
          ],
        },
      },
    },
    aiLine: 'Built with help from Claude Code, reviewed line by line',
  },
  notFound: {
    pageTitle: 'Page not found',
    text: 'Page not found —',
    back: 'Back home',
    title: 'Page not found.',
    where: 'Where to go from here',
    hints: {
      home: 'Work, projects, contact',
      about: 'The longer story',
      playground: `${DEMO_COUNT} live demos`,
      code: 'Code I want to share',
      cv: 'The PDF',
    },
  },
  nav: {
    home: 'Home',
    about: 'About',
    playground: 'Playground',
    code: 'Code',
    cv: 'CV',
    menu: 'Menu',
    close: 'Close',
    pages: 'Pages',
    onThisPage: 'On this page',
    index: 'Index',
    language: 'Language',
    newTab: 'opens in a new tab',
  },
  mode: {
    plainNote: 'This is the plain version.',
    showFancier: 'Try the fancier one →',
    version: 'Version',
    plain: 'Plain',
    fancier: 'Fancier',
  },
  footer: { location: 'Mattia Callegher — Italy', email: 'Email', github: 'GitHub', source: 'Source', elsewhere: 'Elsewhere' },
  skipToContent: 'Skip to content',
};
