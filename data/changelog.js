/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   Optional per item: href (an in-app '#/...' link) shown as "Open". Add an entry for every release,
   then bump APP_META.version, VERSION in sw.js, and "Latest version" in the footer / README. */
window.APP_CHANGELOG = [
  {
    version: '1.0.2',
    date: '2026-12-17',
    title: 'Larger app icon',
    items: [
      { type: 'update', text: 'App icon: the picture now fills the icon, with only a thin pale border. On an installed phone app, remove and re-add it to the Home Screen to see the change.' }
    ]
  },
  {
    version: '1.0.1',
    date: '2026-12-17',
    title: 'New app icon',
    items: [
      { type: 'update', text: 'App icon: new pixel-art head with puzzle pieces for the perspectives. On an installed phone app, remove and re-add it to the Home Screen to see the new icon.' }
    ]
  },
  {
    version: '1.0.0',
    date: '2026-12-17',
    title: 'Chapter 1: Introduction to Personality Theory',
    items: [
      { type: 'content', text: 'Chapter 1 reader: 10 section summaries with key points and tap-to-define terms.', href: '#/ch/1' },
      { type: 'feature', text: '48 spaced-repetition flashcards and a 31-question board-style quiz with explanations.', href: '#/review' },
      { type: 'feature', text: 'High-yield page, nine look-alike comparisons and four tap-through diagrams (theory\u2013research cycle, theory and its relatives, five perspectives, reliability and validity).' },
      { type: 'feature', text: 'Five mini-trainers: Which criterion?, Theory or relative?, Which pole?, Which validity?, Which perspective?' },
      { type: 'feature', text: 'Case lens with three original practice cases, including \u201cOne patient, five lenses\u201d.', href: '#/cases' },
      { type: 'feature', text: 'Humanity compass, theory scorecard, theorist roster and match game. Each new chapter will add its theorist to them.', href: '#/compare' },
      { type: 'feature', text: 'The book\u2019s full glossary (460 terms), searchable and linked from underlined terms.', href: '#/glossary' }
    ]
  }
];
