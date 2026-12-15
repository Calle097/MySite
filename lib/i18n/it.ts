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
    code:
      "Il codice che voglio condividere. Un'estensione di Chrome che scarica video con yt-dlp. Come è fatto e ospitato questo sito, senza tracciamento.",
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
    header: 'Lavori recenti',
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
  code: {
    title: 'Progetti',
    sourcePre: 'Quello che voglio condividere, questo sito compreso. Il codice è',
    sourceLabel: 'su GitHub',
    openSource: {
      link: 'Codice',
      items: {
        'media-download-extension': {
          title: 'Media Download Extension',
          parts: [
            {
              text: "Un'estensione di Chrome per Windows che scarica video o audio con yt-dlp da una pagina o da un link. Utile soprattutto sui siti che non offrono un modo semplice per scaricare, come YouTube o X. Le estensioni non possono avviare programmi, quindi un piccolo helper in Python avvia yt-dlp tramite native messaging e rimanda l'avanzamento all'icona e al pannello dell'estensione. Annullare un download ferma tutti i processi avviati da yt-dlp e cancella solo i file parziali che ha scritto. L'URL arriva a yt-dlp dallo standard input e mai dalla riga di comando. Così una pagina web non può trasformarlo in un comando.",
            },
          ],
        },
        'this-site': {
          title: 'Questo sito',
          parts: [
            {
              title: 'Struttura',
              text: 'Un export statico di Next.js, quindi il server distribuisce solo file. Inglese e italiano funzionano senza librerie i18n. Ogni lingua ha il suo albero di route statiche e i suoi dizionari tipizzati. Un piccolo script sceglie la lingua e la ricorda. Le due versioni sono lo stesso HTML. Un attributo cambia gli stili e quella animata disegna la sua luce con WebGL. Framer Motion è usato solo in una demo del playground. Ogni dipendenza ha una versione esatta e gli script di installazione sono disattivati.',
            },
            {
              title: 'Hosting',
              text: "Un piccolo VPS gestito da me. Caddy in Docker serve i file e non ci sono né server applicativi né database. Davanti c'è Cloudflare. GitHub Actions fa la build a ogni push su main e copia i file sul server con rsync. Sul server non si compila niente. Il caricamento avviene in due passaggi. Prima salgono i nuovi script e stili e poi le pagine. I file vecchi vengono cancellati solo alla fine. Così una pagina non punta mai a un file che non c'è ancora. Script e stili restano in cache per un anno perché un file modificato prende un nome nuovo. Le pagine vengono ricontrollate a ogni visita e una nuova versione si vede subito. Gli header di sicurezza tengono il sito su HTTPS, accettano script solo da questo sito e impediscono ad altri siti di incorporarlo. Le Actions sono fissate all'hash del commit e il job di deploy può solo leggere il repository. Dependabot propone gli aggiornamenti una volta al mese e solo per release uscite da almeno due settimane.",
            },
            {
              title: 'Privacy',
              text: 'Niente analytics, cookie o script di tracciamento da parte mia. Il traffico passa da Cloudflare, che tiene i suoi log di base. La lingua e la versione scelte restano nel localStorage del browser. I font arrivano da questo sito, quindi il browser non contatta mai Google.',
              versions: {
                plain:
                  'Questa versione funziona anche senza JavaScript, playground escluso. Quella animata no: luce, menu e movimento ne hanno bisogno.',
                fancier:
                  'La versione semplice funziona anche senza JavaScript, playground escluso. Questa no: luce, menu e movimento ne hanno bisogno.',
              },
            },
          ],
        },
      },
    },
    aiLine: "Costruito con l'aiuto di Claude Code, rivisto riga per riga",
  },
  notFound: {
    pageTitle: 'Pagina non trovata',
    text: 'Pagina non trovata —',
    back: 'Torna alla home',
    title: 'Pagina non trovata.',
    where: 'Da dove ripartire',
    hints: {
      home: 'Esperienza, lavori, contatti',
      about: 'La storia per intero',
      playground: `${DEMO_COUNT} demo interattive`,
      code: 'Il codice che voglio condividere',
      cv: 'Il PDF',
    },
  },
  nav: {
    home: 'Home',
    about: 'Chi sono',
    playground: 'Playground',
    code: 'Progetti',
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
