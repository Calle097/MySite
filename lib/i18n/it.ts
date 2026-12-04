import { DEMO_SLUGS } from '../demos';
import type { Dict } from './index';
import { countWord } from './numbers';

// The playground's size, counted from the demo list so the copy follows it.
// Written for several demos, as the playground has.
const DEMO_COUNT = countWord('it', DEMO_SLUGS.length);

export const it: Dict = {
  role: 'Sviluppatore Frontend & QA Engineer',
  description:
    'Sviluppatore frontend e QA engineer. React, Next.js, TypeScript, Playwright. Vivo in Italia e mi piacerebbe lavorare in Giappone.',
  pageDescriptions: {
    about:
      'Dagli studi di cinema alla programmazione. Il primo lavoro tra frontend e QA, oggi da freelance, le lingue che parlo e cosa mi piace nel tempo libero.',
    playground: `Cose semplici che ho costruito e che volevo mostrare. ${DEMO_COUNT} demo interattive da provare nel browser, dalle card guidate dallo scroll a un time picker.`,
    stack:
      'Come è fatto e ospitato questo sito. Next.js in file statici su un piccolo server che gestisco io, due lingue senza librerie i18n e nessun tracciamento.',
  },
  hero: {
    line1: 'Sviluppatore frontend',
    line2: '& QA engineer',
    metaRow: ['Vivo in Italia', 'Mi piacerebbe lavorare in Giappone', 'React · Next.js · TypeScript · Tailwind · Playwright'],
    blurb:
      'Costruisco web app con React, Next.js e TypeScript. Ho lavorato in QA, quindi testo quello che costruisco. Ogni tanto faccio anche backend: TypeScript, Python e SQL.',
  },
  work: {
    header: 'Esperienza',
    items: [
      {
        title: 'Freelance',
        where: '2024 — oggi',
        text: 'Web app con Next.js e React, backend in TypeScript, automazioni e bot in Python.',
      },
      {
        title: 'Sviluppatore frontend e consulente IT',
        where: '2020 — 2024',
        text: "Dipendente di un'azienda informatica. Web app in React + TypeScript, tra cui un gestionale per una catena di palestre usato da più di 500 persone.",
      },
      {
        title: 'QA engineer, in distacco',
        where: '2020 — 2023',
        text: 'In distacco per conto della stessa azienda come QA su una piattaforma di smart metering nel settore energetico, poi come test manager.',
      },
    ],
    fullHistory: 'Percorso completo —',
    cvLabel: 'CV (PDF)',
  },
  contact: { header: 'Contatti', copy: 'Copia', copied: 'Copiato', write: 'Scrivi ↗' },
  playground: {
    title: 'Playground',
    intro:
      'Cose semplici che ho costruito e che volevo mostrare, così, perché mi andava. Alcune sono finite in produzione, altre no.',
    openLabel: 'Apri',
    sourceLabel: 'Codice',
    loading: 'caricamento',
    open: 'Apri il playground',
    summary: `${DEMO_COUNT} demo, tutte interattive`,
    items: {
      'drive-in': {
        title: 'Drive-in cards',
        caption:
          'Path SVG che si trasformano con lo scroll: gli elementi arrivano come furgoncini e diventano card quando si fermano. Passa il mouse su una card per riattivarla. Scorri dentro il riquadro.',
      },
      spiral: {
        title: 'Spirale aurea',
        caption:
          "500 punti disposti secondo l'angolo aureo, lo stesso schema dei semi di girasole. Un impulso si propaga verso l'esterno all'infinito. Nessuna libreria, solo SVG.",
      },
      'css-effects': {
        title: 'Effetti solo CSS',
        caption:
          'Un bottone con effetto gelatina e un anello di evidenziazione che ruota, ritagliato da un gradiente conico con mask-composite. Solo CSS, niente JavaScript.',
      },
      sakura: {
        title: 'Badge sakura',
        caption:
          'Un piccolo badge con petali di ciliegio che cadono al suo interno. Le posizioni dei petali sono casuali e generate lato client per evitare problemi di hydration.',
      },
      'time-picker': {
        title: 'Time picker',
        caption:
          'Fatto per un progetto cliente dopo che tutti i time picker gratuiti che ho provato avevano qualche problema: valori controllati, scroll su mobile, popover tagliati. Era più veloce scriverne uno: selezione confermata con OK, scorciatoia "adesso", fasce orarie disabilitabili.',
      },
      'chip-composer': {
        title: 'Composer con chip',
        caption:
          'Scrivi @ e scegli una destinazione: diventa una chip che il cursore non può spezzare. Fatto con Range e Selection del DOM, senza librerie per editor. La palette si aggancia al cursore e il pannello sotto mostra come viene serializzato il messaggio.',
      },
      'transit-drag': {
        title: 'Transit drag',
        caption:
          "Una giornata di attività con un treno in mezzo. Trascina il treno (o usa le frecce) e tutti gli orari successivi si ricalcolano: trasferimenti, partenza, l'intero pomeriggio.",
      },
    },
  },
  demos: {
    driveIn: {
      scroll: 'Scorri ↓',
      hover: 'Passa il mouse su una card',
      items: [
        { title: 'Guidato dallo scroll', text: "L'entrata segue lo scroll di questo riquadro." },
        { title: 'Morphing di path', text: 'Un unico scheletro SVG passa da furgoncino a card.' },
      ],
    },
    noscript: 'Questa demo ha bisogno di JavaScript.',
    css: {
      hint: 'Qui è tutto CSS, niente JavaScript.',
      button: 'Passaci sopra',
      card: 'Anello di evidenziazione',
    },
    sakura: { label: 'Fioritura dei ciliegi' },
    timePicker: {
      labels: { hours: 'Ore', minutes: 'Minuti', now: 'Adesso', ok: 'OK' },
      hint: 'Scegli un orario',
      picked: 'Scelto:',
    },
    composer: {
      hint: 'Scrivi @ per inserire una destinazione',
      empty: 'Scrivi qualcosa, poi digita @ …',
      serialized: 'Serializzato',
      plain: 'Testo semplice',
      entities: 'Entità',
      clear: 'Pulisci',
      noResults: 'Nessun risultato',
      removeChip: 'Rimuovi {name}',
      editorLabel: 'Messaggio',
      resultsLabel: 'Destinazioni',
    },
    transit: {
      hint: 'Trascina il treno, o usa le frecce: tutti gli orari si ricalcolano',
      dropHint: 'Sposta il treno qui',
      walk: '15 min di trasferimento',
      earlier: 'Sposta il treno prima',
      later: 'Sposta il treno dopo',
      activities: [
        { title: 'Giro del centro storico', minutes: 60 },
        { title: 'Mercato e caffè', minutes: 45 },
        { title: 'Faro del porto', minutes: 40 },
        { title: 'Giardino botanico', minutes: 60 },
        { title: 'Terme', minutes: 90 },
      ],
      train: { from: 'Verona', to: 'Venezia', minutes: 85, duration: '{h} h {m} min' },
    },
  },
  projects: {
    header: 'Progetti recenti',
    items: [
      {
        title: 'Piattaforma per pianificare viaggi',
        text: "Frontend e un po' di backend su una grande app Next.js 15: chat AI in streaming via SSE, una mappa MapLibre persistente in una parallel route che sopravvive alla navigazione, modali con URL reali tramite intercepting routes, pagamenti con Stripe, integrazioni REST per trasporti e hotel, sei lingue, cache delle query persistita su IndexedDB.",
        stack: 'Stack: TypeScript · Tailwind · Zustand · TanStack Query · react-map-gl · autenticazione Firebase · Playwright',
      },
      {
        title: 'Sito per il noleggio di camper',
        text: 'Sito vetrina e prenotazioni per un servizio di noleggio camper. I furgoncini del playground nascono qui, ma non sono mai stati pubblicati.',
        stack: 'Stack: Next.js · Tailwind · Framer Motion',
      },
    ],
  },
  about: {
    title: 'Chi sono',
    open: 'La storia per intero',
    parts: [
      {
        title: 'Cinema, poi codice',
        text: "All'università ho studiato cinema e media. Gli studi mi sono piaciuti ma gli sbocchi lavorativi legati a quel percorso non mi interessavano granché. Così ho imparato a programmare da autodidatta e non solo per lavoro. La tecnologia mi è sempre piaciuta e la programmazione mi incuriosiva già da tempo.",
      },
      {
        title: 'Il primo lavoro',
        text: "Il mio primo lavoro tech è stato in un'azienda informatica dove sviluppavo web app in React e TypeScript. Tra queste c'era un gestionale per una catena di palestre usato da più di 500 persone. In parallelo ero in distacco come QA su un grande sistema di smart metering. Lì sono passato dai test manuali all'automazione con Playwright fino a coordinare la parte QA come test manager.",
      },
      {
        title: 'Oggi',
        text: "Oggi lavoro come freelance dall'Italia. Sviluppo web app con Next.js e React, backend in TypeScript, bot e automazioni in Python. Sono aperto a quasi ogni tipo di lavoro.",
      },
      {
        title: 'Lingue',
        text: "L'italiano è la mia lingua madre e parlo inglese. Ho anche iniziato a studiare giapponese perché mi piacerebbe trasferirmi in Giappone.",
      },
      {
        title: 'Fuori dal lavoro',
        text: "Gioco ai videogiochi, soprattutto JRPG. Mi piacciono anche i giochi di carte come Yu-Gi-Oh! e Magic. Per il resto mi piace imparare un po' di tutto dato che sapere non fa mai male.",
      },
    ],
  },
  stack: {
    title: 'Come è fatto questo sito',
    sourcePre: 'Il codice sorgente è',
    sourceLabel: 'su GitHub',
    sections: [
      {
        title: 'Stack',
        items: [
          'Next.js 15, export statico. Servito come semplici file',
          'React 19, TypeScript, Tailwind CSS 4',
          'Framer Motion, solo per il playground',
          'Inglese e italiano senza librerie i18n: un albero di route statiche per lingua, dizionari in TypeScript e un piccolo script che rileva la lingua e ricorda la scelta',
        ],
      },
      {
        title: 'Hosting',
        items: [
          'Un piccolo VPS gestito da me, Caddy in Docker, DNS su Cloudflare',
          'Build e deploy automatici con GitHub Actions a ogni push',
        ],
      },
      {
        title: 'Privacy',
        items: [
          'Niente analytics, cookie o script di tracciamento da parte mia. Il traffico passa da Cloudflare, che tiene i suoi log di base',
          {
            plain:
              'Questa versione funziona anche senza JavaScript, playground escluso. Quella animata no: luce, menu e movimento ne hanno bisogno.',
            fancier:
              'La versione semplice funziona anche senza JavaScript, playground escluso. Questa no: luce, menu e movimento ne hanno bisogno.',
          },
        ],
      },
    ],
    aiLine: "Costruito con l'aiuto di Claude Code, rivisto riga per riga",
  },
  notFound: {
    pageTitle: 'Pagina non trovata',
    text: 'Pagina non trovata —',
    back: 'Torna alla home',
    title: 'Pagina non trovata.',
    where: 'Da dove ripartire',
    hints: {
      home: 'Esperienza, progetti, contatti',
      about: 'La storia per intero',
      playground: `${DEMO_COUNT} demo interattive`,
      stack: 'Come è fatto questo sito',
      cv: 'Il PDF',
    },
  },
  nav: {
    home: 'Home',
    about: 'Chi sono',
    playground: 'Playground',
    stack: 'Stack',
    cv: 'CV',
    menu: 'Menu',
    close: 'Chiudi',
    pages: 'Pagine',
    onThisPage: 'In questa pagina',
    index: 'Indice',
    language: 'Lingua',
    newTab: 'si apre in una nuova scheda',
  },
  mode: {
    plainNote: 'Questa è la versione semplice.',
    showFancier: 'Prova quella animata →',
    version: 'Versione',
    plain: 'Semplice',
    fancier: 'Animata',
  },
  footer: { location: 'Mattia Callegher — Italia', email: 'Email', github: 'GitHub', source: 'Codice', elsewhere: 'Altrove' },
  skipToContent: 'Vai al contenuto',
};
