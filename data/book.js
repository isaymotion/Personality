/* Book-wide structure for Feist, Feist & Roberts, Theories of Personality (10th ed.).
   CHAPTERS: the 19 chapters (status 'ready' once data/chNN.js exists).
   PERSPECTIVES: the five perspectives of Table 1.1 (Chapter 1).
   HUMANITY: the six dimensions for a concept of humanity (Chapter 1); each theorist chapter rates its theorist on them.
   CRITERIA: the six criteria of a useful theory (Chapter 1); each theorist chapter's Critique rates the theory on them. */
window.BOOK = {
  title: 'Theories of Personality',
  edition: '10th ed.',
  authors: 'Jess Feist, Gregory J. Feist & Tomi-Ann Roberts',
  CHAPTERS: [
    { n: 1, part: 'I', title: 'Introduction to Personality Theory', short: 'Introduction', theorist: '', status: 'ready' },
    { n: 2, part: 'II', title: 'Freud: Psychoanalysis', short: 'Freud', theorist: 'Freud', status: 'ready' },
    { n: 3, part: 'II', title: 'Adler: Individual Psychology', short: 'Adler', theorist: 'Adler', status: 'ready' },
    { n: 4, part: 'II', title: 'Jung: Analytical Psychology', short: 'Jung', theorist: 'Jung', status: 'ready' },
    { n: 5, part: 'II', title: 'Klein: Object Relations Theory', short: 'Klein', theorist: 'Klein', status: 'ready' },
    { n: 6, part: 'II', title: 'Horney: Psychoanalytic Social Theory', short: 'Horney', theorist: 'Horney', status: 'ready' },
    { n: 7, part: 'II', title: 'Erikson: Post-Freudian Theory', short: 'Erikson', theorist: 'Erikson', status: 'ready' },
    { n: 8, part: 'II', title: 'Fromm: Humanistic Psychoanalysis', short: 'Fromm', theorist: 'Fromm', status: 'ready' },
    { n: 9, part: 'III', title: 'Maslow: Holistic-Dynamic Theory', short: 'Maslow', theorist: 'Maslow', status: 'ready' },
    { n: 10, part: 'III', title: 'Rogers: Person-Centered Theory', short: 'Rogers', theorist: 'Rogers', status: 'ready' },
    { n: 11, part: 'III', title: 'May: Existential Psychology', short: 'May', theorist: 'May', status: 'ready' },
    { n: 12, part: 'IV', title: 'Allport: Psychology of the Individual', short: 'Allport', theorist: 'Allport', status: 'ready' },
    { n: 13, part: 'IV', title: 'McCrae and Costa\u2019s Five-Factor Trait Theory', short: 'McCrae & Costa', theorist: 'McCrae & Costa', status: 'ready' },
    { n: 14, part: 'V', title: 'Eysenck\u2019s Biologically Based Factor Theory', short: 'Eysenck', theorist: 'Eysenck', status: 'ready' },
    { n: 15, part: 'V', title: 'Buss: Evolutionary Theory of Personality', short: 'Buss', theorist: 'Buss', status: 'ready' },
    { n: 16, part: 'VI', title: 'Skinner: Behavioral Analysis', short: 'Skinner', theorist: 'Skinner', status: 'ready' },
    { n: 17, part: 'VI', title: 'Bandura: Social Cognitive Theory', short: 'Bandura', theorist: 'Bandura', status: 'ready' },
    { n: 18, part: 'VI', title: 'Rotter and Mischel: Cognitive Social Learning Theory', short: 'Rotter & Mischel', theorist: 'Rotter & Mischel', status: 'ready' },
    { n: 19, part: 'VI', title: 'Kelly: Psychology of Personal Constructs', short: 'Kelly', theorist: 'Kelly', status: 'ready' }
  ],
  PARTS: {
    I: 'Introduction',
    II: 'Psychodynamic Theories',
    III: 'Humanistic/Existential Theories',
    IV: 'Dispositional Theories',
    V: 'Biological/Evolutionary Theories',
    VI: 'Learning-Cognitive Theories'
  },
  /* Table 1.1, Overview of Five Major Theoretical Perspectives in Personality Psychology */
  PERSPECTIVES: [
    { id: 'psychodynamic', name: 'Psychodynamic', part: 'II',
      assumptions: ['The first 5 years of life shape personality most', 'Unconscious forces matter most', 'Neurosis comes from unhealthy moving toward, against, or away from others'],
      focus: ['Unconscious', 'Early recollections', 'Collective unconscious', 'Archetypes', 'Object relations', 'Identity crises', 'Relatedness'],
      figures: ['Freud', 'Adler', 'Jung', 'Klein', 'Horney', 'Erikson', 'Fromm'],
      gist: 'Early childhood and relationships with parents shape personality; unconscious motives outweigh conscious awareness. After Freud the emphasis moved from sexuality toward social and cultural forces.' },
    { id: 'humanistic', name: 'Humanistic-Existential', part: 'III',
      assumptions: ['People strive to live meaningful, happy lives', 'People are motivated by growth and psychological health', 'Personality is shaped by freedom of choice, response to anxiety, and awareness of death'],
      focus: ['Meaningful life', 'Psychological well-being and growth'],
      figures: ['Maslow', 'Rogers', 'May'],
      gist: 'People strive toward meaning, growth, well-being and health (today\u2019s \u201cpositive psychology\u201d). Existentialists add that failure, anxiety, loss and awareness of death are part of the human condition and can foster growth.' },
    { id: 'dispositional', name: 'Dispositional', part: 'IV',
      assumptions: ['People are predisposed to behave in unique and consistent ways (traits)', 'There are five trait dimensions in human personality'],
      focus: ['Traits', 'Motives'],
      figures: ['Allport', 'McCrae & Costa'],
      gist: 'Unique, long-term tendencies to behave in particular ways (traits) are the essence of personality; the field has converged on five main trait dimensions.' },
    { id: 'biological', name: 'Biological-Evolutionary', part: 'V',
      assumptions: ['Biological and genetic forces are the foundation of thought and behavior', 'Thought and behavior have been shaped by evolution (natural and sexual selection)'],
      focus: ['Brain structures, neurochemicals, and genes', 'Adaptive mechanisms'],
      figures: ['Eysenck', 'Buss'],
      gist: 'Differences in genes, epigenetics and the nervous system underlie differences in personality; evolved brain systems mean behavior is always an interaction of nature and nurture.' },
    { id: 'learning', name: 'Learning-(Social) Cognitive', part: 'VI',
      assumptions: ['Behavior is explained by the conditions that create it', 'Learning happens through association and the consequences of behavior', 'Learning also happens by succeeding or failing and by watching others succeed or fail', 'Personality develops from the interaction of internal and external characteristics', 'The cognitive constructs we build to perceive the world mold personality'],
      focus: ['Conditioned responses', 'Shaping', 'Reinforcement', 'Observational learning', 'Modeling', 'Self-efficacy', 'Cognitive-affective units', 'Constructs'],
      figures: ['Skinner', 'Bandura', 'Rotter', 'Mischel', 'Kelly'],
      gist: 'Behaviorists focus only on observable behavior learned through association and consequences; cognitive theorists add that how we think about ourselves and others (beliefs, expectations, strategies) shapes personality.' }
  ],
  /* Six dimensions for a concept of humanity. Ratings in theorist chapters use -2 (fully the left pole) .. +2 (fully the right pole), 0 = middle. */
  HUMANITY: [
    { id: 'det', left: 'Determinism', right: 'Free choice', q: 'Is behavior determined by forces we cannot control, or can people choose what they become? (Can it be partly both?)', note: 'More philosophical than scientific, but it colors how a theorist sees people.' },
    { id: 'opt', left: 'Pessimism', right: 'Optimism', q: 'Are people doomed to conflicted, troubled lives, or can they change and grow into healthy, fully functioning people?', note: 'Determinists tend to be pessimistic and free-choice theorists optimistic; Skinner is the notable exception (a determinist who was optimistic).' },
    { id: 'tel', left: 'Causality', right: 'Teleology', q: 'Do people act because of what happened to them in the past (causality), or because of what they expect or aim for in the future (teleology)?', note: '' },
    { id: 'unc', left: 'Conscious', right: 'Unconscious', q: 'Are people usually aware of what they do and why, or do unconscious forces drive them without awareness?', note: '' },
    { id: 'soc', left: 'Biological', right: 'Social', q: 'Are people mostly creatures of biology, or are they shaped mainly by social relationships? (A narrower form: heredity vs. environment.)', note: '' },
    { id: 'uni', left: 'Uniqueness', right: 'Similarities', q: 'Should personality study focus on what makes people individual, or on what they have in common?', note: '' }
  ],
  /* Six criteria of a useful theory, in the book's order. Theorist chapters rate each: 'very high','high','moderate','low','very low'. */
  CRITERIA: [
    { id: 'research', name: 'Generates research', q: 'Does the theory stimulate descriptive research and hypothesis testing?', note: 'The most important criterion.' },
    { id: 'falsifiable', name: 'Is falsifiable', q: 'Is it precise enough that research could fail to support it?', note: 'Falsifiable does not mean false.' },
    { id: 'organizes', name: 'Organizes data', q: 'Does it integrate what is known into a meaningful structure and explain research findings?', note: '' },
    { id: 'guides', name: 'Guides action', q: 'Does it help practitioners (therapists, parents, teachers, managers) decide what to do, and stimulate other disciplines?', note: '' },
    { id: 'consistent', name: 'Is internally consistent', q: 'Are its parts logically compatible, its scope defined, and its terms used one way only (ideally operationally defined)?', note: 'It need not agree with other theories, only with itself.' },
    { id: 'parsimonious', name: 'Is parsimonious', q: 'All else equal, is it the simpler explanation?', note: 'The law of parsimony.' }
  ]
};

/* Links from a chapter to related chapters in the other isaymotion apps ("In your other apps" at the end of Read).
   Key = chapter number here. app = display name, href = full URL, t = what is there. Checked against those repos in December 2026. */
(function () {
  var K = 'https://isaymotion.github.io/KaplanStudy/#/c/', D = 'https://isaymotion.github.io/DSMVapp/#/c/';
  function k(id, t) { return { app: 'Kaplan Study', href: K + id + (id.indexOf('/') < 0 ? '/guide' : ''), t: t }; }
  function a(app, path, t) { return { app: app, href: 'https://isaymotion.github.io/' + path, t: t }; }
  var others = k('ch34-9', 'Kaplan 34.4d: other psychodynamic schools'), learn = k('ch34-1', 'Kaplan 34.1a: Piaget, attachment and learning theory');
  window.BOOK.LINKS = {
    1: [k('ch19', 'Kaplan 19: personality disorders'), { app: 'DSM-5-TR Study Companion', href: D + 'ch18/guide', t: 'DSM-5-TR: personality disorders' }],
    2: [k('ch34-6', 'Kaplan 34.4a: Freud, from dreams to the psychosexual stages'), k('ch34-7', 'Kaplan 34.4b: Freud, ego psychology, defenses and transference'), k('ch23-1', 'Kaplan 23.1: psychoanalysis and psychoanalytic psychotherapy')],
    3: [others], 4: [others], 5: [others, learn], 6: [others],
    7: [k('ch34-8', 'Kaplan 34.4c: Erik Erikson and the life cycle')],
    8: [others], 9: [others], 10: [others],
    11: [k('ch34-9', 'Kaplan 34.4d: other psychodynamic schools, with the existential thinkers Frankl and Sartre')],
    12: [others], 13: [others],
    14: [k('ch23-8', 'Kaplan 23.8: behavior therapy, with Eysenck in its history'), k('ch19/guide/s19-temperament', 'Kaplan 19: temperament, Cloninger\u2019s four dimensions')],
    15: [k('ch34-4', 'Kaplan 34.3a: sociobiology, twins reared apart and ethology')],
    16: [learn, others],
    17: [k('ch23-8/guide/s238-model', 'Kaplan 23.8: participant modeling'), a('MI Trainer', 'motivational/#/c/2/guide', 'MI Chapter 2: FRAMES, including support for self-efficacy')],
    18: [learn, k('ch10', 'Kaplan 10: trauma- and stressor-related disorders, where an external locus of control is a vulnerability factor')],
    19: [k('ch23-7', 'Kaplan 23.7: cognitive therapy'), a('CBT Trainer', 'cbt/#/chapter/1', 'CBT Chapter 1: the cognitive model, how people interpret events')]
  };
})();
