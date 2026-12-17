/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   Optional per item: href (an in-app '#/...' link) shown as "Open". Add an entry for every release,
   then bump APP_META.version, VERSION in sw.js, and "Latest version" in the footer / README. */
window.APP_CHANGELOG = [
  {
    version: '1.1.0',
    date: '2026-12-18',
    title: 'Study tools: exam mode, progress, Explain it, presenter, notes, listen and a study plan',
    items: [
      { type: 'feature', text: 'Exam mode: a timed mixed exam with no feedback until you submit, then a breakdown by chapter, topic and section.', href: '#/exam' },
      { type: 'feature', text: 'Progress: chapter progress, study streak, weak areas and exam history in one place.', href: '#/progress' },
      { type: 'feature', text: 'Re-read links: every flashcard and question now belongs to a section, so a missed question links straight back to it.' },
      { type: 'feature', text: 'Explain it: nine open questions for Chapter 1 to answer aloud, with model answers, a checklist and self-rating.', href: '#/explain' },
      { type: 'feature', text: 'Presenter mode: turn a chapter into full-screen slides with discussion prompts for a resident-led session. Open a chapter and choose Present.', href: '#/present/1' },
      { type: 'feature', text: 'Notes and bookmarks: bookmark a section or write a note under it; both are included in the backup.', href: '#/notes' },
      { type: 'feature', text: 'Listen mode: have a chapter or its high-yield points read aloud by your device\u2019s voice, with speed control.' },
      { type: 'feature', text: 'One-page summary: a printable sheet of each chapter\u2019s high-yield points and look-alikes.', href: '#/sheet/1' },
      { type: 'feature', text: 'Study plan: set a target date to get a finish-by date for each chapter, and choose how many new cards you see a day.', href: '#/plan' }
    ]
  },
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
