/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   Optional per item: href (an in-app '#/...' link) shown as "Open". Add an entry for every release,
   then bump APP_META.version, VERSION in sw.js, and "Latest version" in the footer / README. */
window.APP_CHANGELOG = [
  {
    version: '1.24.0',
    date: '2026-12-25',
    title: 'Listen with a natural voice',
    items: [
      { type: 'feature', text: 'Listen has a new player: pause, go back a little, skip from section to section, or tap the section name to choose another one. It keeps reading while you look at other pages.', href: '#/ch/1' },
      { type: 'feature', text: 'Two voices: your device\u2019s own voice, which works offline, or Isabella, a natural British voice that needs internet. Choose in the menu under Read-aloud voice.' },
      { type: 'feature', text: 'High-yield pages have a Listen button too.', href: '#/ch/1/hy' }
    ]
  },
  {
    version: '1.23.0',
    date: '2026-12-24',
    title: 'Applied questions: which theorist?',
    items: [
      { type: 'feature', text: 'Quiz has a new Applied set: 72 questions that ask you to tell the theories apart. You read an idea or a short situation and choose the theorist, or the explanation, that fits. The situations are original practice, made up for this app; the answers and explanations follow the book.', href: '#/quiz/applied' },
      { type: 'feature', text: 'Exam mode: choose Chapter questions, Applied questions or Both. Applied and mixed exams keep their own best scores, so your saved scores stay as they are.', href: '#/exam' },
      { type: 'update', text: 'Exam mode: the number of available questions now follows the chapters you tick.' }
    ]
  },
  {
    version: '1.22.1',
    date: '2026-12-24',
    title: 'Fairer quizzes',
    items: [
      { type: 'correction', text: 'Quizzes and exams: the right answer was often the longest choice, so it could be guessed. The choices in 306 questions across all 19 chapters are now closer in length. Your saved scores and missed questions are kept.', href: '#/quiz' },
      { type: 'content', text: 'Chapters 1 to 3: 13 new quiz questions and 10 new flashcards, so sections such as the critique of Freud and the concept of humanity now have practice too.', href: '#/ch/2/quiz' },
      { type: 'correction', text: 'Chapter 2: tapping \u201cdrives\u201d now shows its definition.', href: '#/ch/2' }
    ]
  },
  {
    version: '1.22.0',
    date: '2026-12-24',
    title: 'How to Use, with a guided tour',
    items: [
      { type: 'feature', text: 'New How to Use page in the menu: short guides to each part of the app. Tap Show me on a topic and the app points to the real buttons, one step at a time. New users are offered a short tour the first time they open the app.', href: '#/how-to-use' }
    ]
  },
  {
    version: '1.21.2',
    date: '2026-12-24',
    title: 'Small display fixes',
    items: [
      { type: 'correction', text: 'Display panel (Aa): the Done button is back at the top right, beside the title.' },
      { type: 'correction', text: 'Progress: the percentages under Weak areas no longer spill out of their badges on phones.' },
      { type: 'correction', text: 'Computers: the / shortcut hint in the search box can be read again.' }
    ]
  },
  {
    version: '1.21.1',
    date: '2026-12-23',
    title: 'Death years for Bandura and Mischel',
    items: [
      { type: 'update', text: 'Bandura (1925\u20132021) and Mischel (1930\u20132018) now show their death years on the theorist cards, the summary sheets and the Lifespans chart. The book does not give these two years, so each is marked as coming from outside the book.', href: '#/lineage' }
    ]
  },
  {
    version: '1.21.0',
    date: '2026-12-23',
    title: 'Full screen from the sidebar button',
    items: [
      { type: 'feature', text: 'On computers and iPad landscape, press the sidebar button once to hide the menu and again for full screen: the top bar, menu and bottom tabs disappear and the page fills the screen. On iPad portrait one press does it. The round button in the top-right corner, or Esc, brings everything back.' }
    ]
  },
  {
    version: '1.20.2',
    date: '2026-12-23',
    title: 'Top bar moved back up',
    items: [
      { type: 'correction', text: 'The top bar on iPhone sat too low after the last update. The extra space above it is now half as tall.' }
    ]
  },
  {
    version: '1.20.1',
    date: '2026-12-22',
    title: 'Clear top bar on iPhone',
    items: [
      { type: 'correction', text: 'On newer iPhones the top bar looked blurred when the app was opened from the Home Screen. The bar now sits below the blurred area.' },
      { type: 'update', text: 'Optional: to remove the extra space above the bar, export a backup first, then delete the app from the Home Screen and add it again from Safari. Deleting it can erase your progress, so do not skip the backup.' }
    ]
  },
  {
    version: '1.20.0',
    date: '2026-12-22',
    title: 'Two-page summary sheets and more links to your other apps',
    items: [
      { type: 'update', text: 'Every theorist chapter\u2019s summary sheet now prints on 2 pages at standard margins (Chapter 1 on 1 page), with the same type size as before. Chapters 11 to 15 leave \u201cTheory at a glance\u201d out of the printed copy; it is still on screen and in Head-to-head.', href: '#/sheet/11' },
      { type: 'correction', text: 'Printed pages no longer have a blue line across the top and bottom, and a heading is no longer left alone at the foot of a column.' },
      { type: 'feature', text: 'In your other apps: Chapters 11, 14, 15, 17, 18 and 19 now link to related chapters in Kaplan Study, MI Trainer and CBT Trainer, so every chapter has at least one link.', href: '#/ch/19' },
      { type: 'update', text: 'McCrae and Costa each have their own lifespan bar in Influences and timeline, and their own birth year on the theorist card.', href: '#/lineage' }
    ]
  },
  {
    version: '1.19.0',
    date: '2026-12-22',
    title: 'Chapter 19: Kelly, the last chapter',
    items: [
      { type: 'content', text: 'Chapter 19 reader: Kelly\u2019s psychology of personal constructs in 21 section summaries, from his life and the person as scientist to constructive alternativism, personal constructs, the basic postulate and its 11 corollaries, roles, abnormal development (threat, fear, anxiety and guilt), fixed-role therapy and the Rep test, then the research, the critique and the concept of humanity.', href: '#/ch/19' },
      { type: 'content', text: 'Chapter 19 practice: 69 flashcards, a 40-question quiz, 25 high-yield points, 10 look-alikes, 4 diagrams (a hierarchy of constructs, the postulate and its corollaries, the four elements of disturbance, and fixed-role therapy), 10 Explain it questions and 3 original cases.', href: '#/ch/19/cards' },
      { type: 'feature', text: 'Mini-trainers: Which corollary?, Threat, fear, anxiety or guilt?, Is the construct complete? and Name the concept.', href: '#/ch/19/drills' },
      { type: 'feature', text: 'Kelly joins Head-to-head, the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the match game.', href: '#/compare' },
      { type: 'update', text: 'The book is complete: all 19 chapters are now in the app, and mixed quizzes, exams and the study plan cover every chapter.', href: '#/chapters' }
    ]
  },
  {
    version: '1.18.0',
    date: '2026-12-22',
    title: 'Chapter 18: Rotter and Mischel',
    items: [
      { type: 'content', text: 'Chapter 18 reader: two related theories in 22 section summaries. Rotter: his life, five basic hypotheses, the variables and formulas for predicting behavior, needs, internal and external control, interpersonal trust, maladaptive behavior and psychotherapy. Mischel: his life, the consistency paradox, person-situation interaction, the cognitive-affective personality system and its five units. Then the research, including the marshmallow studies, the critique and the concept of humanity.', href: '#/ch/18' },
      { type: 'content', text: 'Chapter 18 practice: 71 flashcards, a 42-question quiz, 26 high-yield points, 10 look-alikes, 4 diagrams (the two prediction formulas, the 1965 choice study, Rotter\u2019s two therapy goals and Mischel\u2019s five units), 10 Explain it questions and 3 original cases.', href: '#/ch/18/cards' },
      { type: 'feature', text: 'Mini-trainers: Rotter, Mischel or both?, Which variable?, Which need? and Which cognitive-affective unit?', href: '#/ch/18/drills' },
      { type: 'feature', text: 'Rotter and Mischel join Head-to-head, the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the match game.', href: '#/compare' },
      { type: 'update', text: 'When a chapter covers two theorists, each can have his own lifespan bar and his own place on the Humanity compass (Rotter and Mischel differ on uniqueness versus similarities).', href: '#/compass' }
    ]
  },
  {
    version: '1.17.0',
    date: '2026-12-22',
    title: 'Chapter 17: Bandura',
    items: [
      { type: 'content', text: 'Chapter 17 reader: Bandura\u2019s social cognitive theory in 19 section summaries, from his life and the chance meeting on a golf course to observational and enactive learning, triadic reciprocal causation, chance encounters, human agency, self-efficacy and its four sources, proxy agency and collective efficacy, self-regulation, moral agency and disengagement, depression, phobias, aggression and the Bobo doll study, and therapy, then the research on diabetes, bullying and global problems, the critique and the concept of humanity.', href: '#/ch/17' },
      { type: 'content', text: 'Chapter 17 practice: 66 flashcards, a 38-question quiz, 25 high-yield points, 10 look-alikes, 4 diagrams (triadic reciprocal causation, the ways of disengaging internal control, efficacy combined with environment, and the factors in self-regulation), 10 Explain it questions and 3 original cases.', href: '#/ch/17/cards' },
      { type: 'feature', text: 'Mini-trainers: Which process of observational learning?, Which source of self-efficacy?, Which way of disengaging? and Name the concept.', href: '#/ch/17/drills' },
      { type: 'feature', text: 'Bandura joins Head-to-head, the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game.', href: '#/versus' },
      { type: 'correction', text: 'Humanity compass on phones: names such as Bandura and Eysenck no longer break onto a second line.', href: '#/compass' }
    ]
  },
  {
    version: '1.16.0',
    date: '2026-12-22',
    title: 'Chapter 16: Skinner',
    items: [
      { type: 'content', text: 'Chapter 16 reader: Skinner\u2019s behavioral analysis in 19 section summaries, from the Dark Year and his life to Thorndike and Watson, scientific behaviorism, classical conditioning and Little Albert, shaping, reinforcement, punishment, conditioned and generalized reinforcers, schedules and extinction, the three forces that shape people, inner states, complex behavior, social control and self-control, the unhealthy personality and psychotherapy, then the research on conditioning and personality, the critique and the concept of humanity.', href: '#/ch/16' },
      { type: 'content', text: 'Chapter 16 practice: 66 flashcards, a 38-question quiz, 25 high-yield points, 10 look-alikes, 4 diagrams (the four consequences in operant conditioning, the schedules of reinforcement, how Little Albert learned to fear the rat, and the three forces that shape behavior), 10 Explain it questions and 3 original cases.', href: '#/ch/16/cards' },
      { type: 'feature', text: 'Mini-trainers: Which consequence?, Which schedule of reinforcement?, Technique of control or way of resisting it? and Name the concept.', href: '#/ch/16/drills' },
      { type: 'feature', text: 'Skinner joins Head-to-head, the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game.', href: '#/versus' }
    ]
  },
  {
    version: '1.15.0',
    date: '2026-12-19',
    title: 'Chapter 15: Buss',
    items: [
      { type: 'content', text: 'Chapter 15 reader: Buss\u2019s evolutionary theory of personality in 19 section summaries, from artificial, natural and sexual selection and the three outcomes of evolution (adaptations, by-products and noise) to his life, the principles of evolutionary psychology, adaptive problems and their mechanisms, power and intimacy as evolved motives, the five dimensions as signals of the social landscape, the four sources of individual differences, the neo-Bussian ideas of MacDonald and Nettle and three common misunderstandings, then the research on traits and fitness, genetics and animal personality, the critique and the concept of humanity.', href: '#/ch/15' },
      { type: 'content', text: 'Chapter 15 practice: 66 flashcards, a 38-question quiz, 25 high-yield points, 10 look-alikes, 4 diagrams (the three outcomes of evolution, problems and mechanisms, the four sources of individual differences, and Table 15.2 on Nettle\u2019s hypothesized costs and benefits of the Big Five), 10 Explain it questions and 3 original cases.', href: '#/ch/15/cards' },
      { type: 'feature', text: 'Mini-trainers: Adaptation, by-product or noise?, Which source of individual differences?, Which of Buss\u2019s dimensions? and Name the concept.', href: '#/ch/15/drills' },
      { type: 'feature', text: 'Buss joins Head-to-head, the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game.', href: '#/versus' }
    ]
  },
  {
    version: '1.14.0',
    date: '2026-12-19',
    title: 'Chapter 14: Eysenck',
    items: [
      { type: 'content', text: 'Chapter 14 reader: Eysenck\u2019s biologically based factor theory in 18 section summaries, from the evidence for a biological basis of personality and his life to the four criteria for a factor, the four-level hierarchy of behavior, the three superfactors (extraversion, neuroticism and psychoticism), his inventories, the model from DNA to social behavior and personality as a predictor of behavior and disease, then the research on arousal, behavioral genetics and neuroticism, the critique and the concept of humanity.', href: '#/ch/14' },
      { type: 'content', text: 'Chapter 14 practice: 64 flashcards, a 38-question quiz, 25 high-yield points, 10 look-alikes, 4 diagrams (Figure 14.1 on the hierarchy of behavior, Figure 14.2 on the traits under P, E and N, Figure 14.4 on Persons A to E, and Figure 14.6 on the five steps from DNA to social behavior), 10 Explain it questions and 3 original cases.', href: '#/ch/14/cards' },
      { type: 'feature', text: 'Mini-trainers: Which level of the hierarchy?, Which pole of E, N or P?, Which criterion for a factor? and Name the concept.', href: '#/ch/14/drills' },
      { type: 'feature', text: 'Eysenck joins Head-to-head, the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game.', href: '#/versus' }
    ]
  },
  {
    version: '1.13.0',
    date: '2026-12-18',
    title: 'Chapter 13: McCrae and Costa',
    items: [
      { type: 'content', text: 'Chapter 13 reader: McCrae and Costa\u2019s Five-Factor Trait Theory in 17 section summaries, from trait and factor theories, Cattell\u2019s pioneering work and the basics of factor analysis to the two biographies, the search for the Big Five, the five factors, the step from taxonomy to theory, the core and peripheral components of the personality system and the postulates for basic tendencies and characteristic adaptations, then the research on consistency, change and digital footprints, the critique and the concept of humanity.', href: '#/ch/13' },
      { type: 'content', text: 'Chapter 13 practice: 65 flashcards, a 38-question quiz, 25 high-yield points, 10 look-alikes, 4 diagrams (from factor analysis to taxonomy to theory, Table 13.1 on high and low scores, Figure 13.3 on the personality system, and the postulates), 10 Explain it questions and 3 original cases.', href: '#/ch/13/cards' },
      { type: 'feature', text: 'Mini-trainers: Which of the five factors?, Which component of the personality system?, Which postulate? and Factor analysis and Cattell\u2019s data.', href: '#/ch/13/drills' },
      { type: 'feature', text: 'McCrae and Costa join Head-to-head, the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game.', href: '#/versus' },
      { type: 'update', text: 'Humanity compass and summary sheet: where the book does not place a theory on a dimension (three of the six for the Five-Factor Theory), no dot is shown and the reason is given. Theorist cards and the lifespan chart now show \u201cBorn\u201d for living theorists.', href: '#/compass' }
    ]
  },
  {
    version: '1.12.0',
    date: '2026-12-18',
    title: 'Chapter 12: Allport',
    items: [
      { type: 'content', text: 'Chapter 12 reader: Allport\u2019s psychology of the individual in 19 section summaries, from his life and the visit to Freud to his definition of personality, conscious motivation, the six criteria of the mature personality, personal dispositions and their cardinal, central and secondary levels, motivational and stylistic dispositions, the proprium, reactive and proactive theories, functional autonomy and its two levels, the processes that are not functionally autonomous, morphogenic science, the Marion Taylor diaries and Letters from Jenny, then the research on the contact hypothesis and on intrinsic and extrinsic religious orientation, the critique and the concept of humanity.', href: '#/ch/12' },
      { type: 'content', text: 'Chapter 12 practice: 67 flashcards, a 38-question quiz, 25 high-yield points, 10 look-alikes, 4 diagrams (the three levels of personal dispositions, the proprium and the periphery, functional autonomy and its two levels, and Table 12.1 on Jenny\u2019s central dispositions), 10 Explain it questions and 3 original cases.', href: '#/ch/12/cards' },
      { type: 'feature', text: 'Mini-trainers: Which level, or a common trait?, Functionally autonomous? Which level?, Which criterion of maturity? and Which of Allport\u2019s concepts?', href: '#/ch/12/drills' },
      { type: 'feature', text: 'Allport joins Head-to-head, the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game.', href: '#/versus' }
    ]
  },
  {
    version: '1.11.0',
    date: '2026-12-18',
    title: 'Chapter 11: May',
    items: [
      { type: 'content', text: 'Chapter 11 reader: May\u2019s existential psychology in 19 section summaries, from his life and the roots and common elements of existentialism to being-in-the-world and its three modes (Umwelt, Mitwelt, Eigenwelt), nonbeing, normal and neurotic anxiety, ontological guilt, intentionality, care, love and will, the four forms of love, existential and essential freedom, destiny, the power of myth, psychopathology, psychotherapy and the case of Philip, then the terror management research, the critique and the concept of humanity.', href: '#/ch/11' },
      { type: 'content', text: 'Chapter 11 practice: 66 flashcards, a 38-question quiz, 25 high-yield points, 10 look-alikes, 4 diagrams (Figure 11.1 as the three modes of being-in-the-world, normal and neurotic anxiety, care and the four forms of love, and freedom and destiny), 10 Explain it questions and 3 original cases.', href: '#/ch/11/cards' },
      { type: 'feature', text: 'Mini-trainers: Which mode of being-in-the-world?, Normal or neurotic? Anxiety and guilt, Which form of love? and Which of May\u2019s concepts?', href: '#/ch/11/drills' },
      { type: 'feature', text: 'May joins Head-to-head, the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game.', href: '#/versus' },
      { type: 'update', text: 'Humanity compass: more dot colours, so May and the theorists still to come each get a colour of their own.', href: '#/compass' }
    ]
  },
  {
    version: '1.10.0',
    date: '2026-12-18',
    title: 'Chapter 10: Rogers',
    items: [
      { type: 'content', text: 'Chapter 10 reader: Rogers\u2019s person-centered theory in 19 section summaries, from his life and the formative and actualizing tendencies to the self-concept and ideal self, levels of awareness, positive regard, conditions of worth, incongruence, defensiveness and disorganization, the three therapist conditions, the seven stages of therapeutic change and their outcomes, the person of tomorrow, his philosophy of science, the Chicago Studies, the related research, the critique and the concept of humanity.', href: '#/ch/10' },
      { type: 'content', text: 'Chapter 10 practice: 68 flashcards, a 38-question quiz, 26 high-yield points, 10 look-alikes, 4 diagrams (the barriers to psychological health, Table 10.1 as conditions, process and outcomes, the seven stages of therapeutic change and Figure 10.1), 10 Explain it questions and 3 original cases.', href: '#/ch/10/cards' },
      { type: 'feature', text: 'Mini-trainers: How is the experience handled?, Which barrier to psychological health?, Which therapist condition? and Which stage of therapeutic change?', href: '#/ch/10/drills' },
      { type: 'feature', text: 'Rogers joins Head-to-head, the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game.', href: '#/versus' },
      { type: 'correction', text: 'Humanity compass: theorists who share a position are now listed by name in five columns, one per position, so their names no longer print on top of each other.', href: '#/compass' },
      { type: 'correction', text: 'Diagrams: arrow labels no longer overlap each other or hide behind a box. Chapter 1\u2019s \u201cTheory and its relatives\u201d was laid out again so that \u201cdeductive\u201d, \u201cinductive\u201d and \u201ccan become\u201d can be read, and labels on short arrows now sit beside the arrow.', href: '#/ch/1/diagrams' }
    ]
  },
  {
    version: '1.9.0',
    date: '2026-12-18',
    title: 'Chapter 9: Maslow',
    items: [
      { type: 'content', text: 'Chapter 9 reader: Maslow\u2019s holistic-dynamic theory in 19 section summaries, from his life and his view of motivation to the hierarchy of five conative needs, the aesthetic, cognitive and neurotic needs, expressive and coping behavior, instinctoid needs, his search for self-actualizing people, the B-values and metamotivation, the 15 characteristics of self-actualizers, his philosophy of science, the measures of self-actualization, the Jonah complex and psychotherapy, then the research, the critique and concept of humanity.', href: '#/ch/9' },
      { type: 'content', text: 'Chapter 9 practice: 67 flashcards, a 38-question quiz, 25 high-yield points, 10 look-alikes, 4 diagrams (Figure 9.1 as the book\u2019s ladder, the four kinds of needs, Figure 9.2 and ordinary need motivation beside metamotivation), 10 Explain it questions and 3 original cases.', href: '#/ch/9/cards' },
      { type: 'feature', text: 'Mini-trainers: Which conative need?, Which kind of need?, Expressive, coping, or caused but unmotivated? and Which characteristic of self-actualizers?', href: '#/ch/9/drills' },
      { type: 'feature', text: 'Maslow joins Head-to-head, the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game.', href: '#/versus' },
      { type: 'update', text: 'Chapters 1 and 2: a few definitions and lists that followed the book\u2019s wording too closely were reworded (the definitions of personality, theory and science, the six criteria, two perspective items, and four Freud items). The meaning is unchanged.' }
    ]
  },
  {
    version: '1.8.0',
    date: '2026-12-18',
    title: 'Chapter 8: Fromm',
    items: [
      { type: 'content', text: 'Chapter 8 reader: Fromm\u2019s humanistic psychoanalysis in 19 section summaries, from his life, the human dilemma and the five human needs to the burden of freedom, the mechanisms of escape and positive freedom, the character orientations, the three personality disorders, then psychotherapy, the Mexican village study and the psychohistory of Hitler, the research, the critique and concept of humanity.', href: '#/ch/8' },
      { type: 'content', text: 'Chapter 8 practice: 70 flashcards, a 38-question quiz, 25 high-yield points, 10 look-alikes, 4 diagrams (Table 8.1, Figure 8.1, the two paths from freedom and the five orientations), 10 Explain it questions and 3 original cases.', href: '#/ch/8/cards' },
      { type: 'feature', text: 'Mini-trainers: Which human need?, Which escape from freedom?, Which character orientation? and Which pathology, or its healthy counterpart?', href: '#/ch/8/drills' },
      { type: 'feature', text: 'Fromm joins Head-to-head, the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game.', href: '#/versus' }
    ]
  },
  {
    version: '1.7.0',
    date: '2026-12-18',
    title: 'Chapter 7: Erikson',
    items: [
      { type: 'content', text: 'Chapter 7 reader: Erikson\u2019s post-Freudian theory in 19 section summaries, from his life and his view of the ego, society and the epigenetic principle to each of the eight psychosocial stages with its psychosexual mode, crisis, basic strength and core pathology, then his anthropological studies and psychohistory, the research, the critique and concept of humanity.', href: '#/ch/7' },
      { type: 'content', text: 'Chapter 7 practice: 70 flashcards, a 38-question quiz, 26 high-yield points, 10 look-alikes, 4 diagrams (Figures 7.1 and 7.2, Table 7.1 and the logic of a single stage), 10 Explain it questions and 3 original cases.', href: '#/ch/7/cards' },
      { type: 'feature', text: 'Mini-trainers: Which psychosocial crisis?, Which basic strength?, Which stage\u2019s core pathology? and Which stage\u2019s psychosexual mode?', href: '#/ch/7/drills' },
      { type: 'feature', text: 'Erikson joins Head-to-head, the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game, and his eight stages are on Stages by age beside Freud\u2019s.', href: '#/stages' }
    ]
  },
  {
    version: '1.6.0',
    date: '2026-12-18',
    title: 'Chapter 6: Horney',
    items: [
      { type: 'content', text: 'Chapter 6 reader: Horney\u2019s psychoanalytic social theory in 19 section summaries, from culture, basic hostility and basic anxiety to the 10 neurotic needs, the three neurotic trends, the idealized self-image and self-hatred, then feminine psychology, psychotherapy, the research, the critique and concept of humanity.', href: '#/ch/6' },
      { type: 'content', text: 'Chapter 6 practice: 70 flashcards, a 40-question quiz, 25 high-yield points, 10 look-alikes, 4 diagrams, 10 Explain it questions and 3 original cases.', href: '#/ch/6/cards' },
      { type: 'feature', text: 'Mini-trainers: Which neurotic trend?, Which neurotic need?, Which aspect of the idealized self-image? and Which expression of self-hatred?', href: '#/ch/6/drills' },
      { type: 'feature', text: 'Horney joins Head-to-head, the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game.', href: '#/versus/2/6' }
    ]
  },
  {
    version: '1.5.1',
    date: '2026-12-18',
    title: 'Chapter 5 wording',
    items: [
      { type: 'correction', text: 'Reworded one sentence in the Chapter 5 research section so it is in the app\u2019s own words.', href: '#/ch/5' }
    ]
  },
  {
    version: '1.5.0',
    date: '2026-12-18',
    title: 'Chapter 5: Klein',
    items: [
      { type: 'content', text: 'Chapter 5 reader: Klein\u2019s object relations theory in 18 section summaries, from phantasies, objects and the two positions to the defenses and internalizations, then Mahler, Kohut, Bowlby and Ainsworth, the research, the critique and concept of humanity.', href: '#/ch/5' },
      { type: 'content', text: 'Chapter 5 practice: 64 flashcards, a 36-question quiz, 25 high-yield points, 10 look-alikes, 4 diagrams, 10 Explain it questions and 3 original cases.', href: '#/ch/5/cards' },
      { type: 'feature', text: 'Mini-trainers: Which defense?, Klein or Freud?, Which Mahler stage or substage? and Which separation stage or attachment style?', href: '#/ch/5/drills' },
      { type: 'feature', text: 'Klein joins Head-to-head, Stages by age (her two positions), the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game.', href: '#/versus/2/5' }
    ]
  },
  {
    version: '1.4.0',
    date: '2026-12-18',
    title: 'Chapter 4: Jung',
    items: [
      { type: 'content', text: 'Chapter 4 reader: Jung\u2019s analytical psychology in 19 section summaries, from the collective unconscious and the archetypes to psychological types, the stages of life, the critique and concept of humanity.', href: '#/ch/4' },
      { type: 'content', text: 'Chapter 4 practice: 70 flashcards, a 40-question quiz, 26 high-yield points, 10 look-alikes, 4 diagrams, 10 Explain it questions and 3 original cases.', href: '#/ch/4/cards' },
      { type: 'feature', text: 'Mini-trainers: Which archetype?, Which of the eight types?, Which stage of life? and Which method or therapy stage?', href: '#/ch/4/drills' },
      { type: 'feature', text: 'Jung joins Head-to-head, Stages by age (his four stages of life), the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game, which now has three possible answers.', href: '#/versus/2/4' },
      { type: 'feature', text: 'More room to read: on a chapter page, the row of chapter tools and Jump to a section slide away when you scroll down and come back when you scroll up a little.', href: '#/ch/4' },
      { type: 'feature', text: 'Section list beside the text: on a tablet held sideways or a computer, the list of sections now sits next to the text and follows you as you read. To go back to the drop-down bar, tap Aa and choose Section list.', href: '#/ch/4' }
    ]
  },
  {
    version: '1.3.0',
    date: '2026-12-18',
    title: 'Chapter 3: Adler',
    items: [
      { type: 'content', text: 'Chapter 3 reader: Adler\u2019s individual psychology in 17 section summaries, from striving for success or superiority to the critique and concept of humanity.', href: '#/ch/3' },
      { type: 'content', text: 'Chapter 3 practice: 60 flashcards, a 36-question quiz, 24 high-yield points, 9 look-alikes, 4 diagrams, 10 Explain it questions and 3 original cases.', href: '#/ch/3/cards' },
      { type: 'feature', text: 'Mini-trainers: Which safeguarding tendency?, Which birth position?, Adler or Freud? and Personal superiority or success?', href: '#/ch/3/drills' },
      { type: 'feature', text: 'Head-to-head: Freud and Adler now sit side by side, aspect by aspect.', href: '#/versus/2/3' },
      { type: 'feature', text: 'Adler joins the Theorist cards, Humanity compass, Theory scorecard, Influences and timeline, the Running case and the Whose concept? match game, which now has two possible answers.', href: '#/ch/3/theorist' },
      { type: 'update', text: 'Connections: people a theorist influenced are now listed separately from those who influenced the theorist.', href: '#/lineage' }
    ]
  },
  {
    version: '1.2.1',
    date: '2026-12-18',
    title: 'Jump to a section',
    items: [
      { type: 'feature', text: 'Jump to a section: on a chapter\u2019s Read page, a bar that stays at the top opens the list of sections and shows where you are. On a wide screen the list sits beside the text and follows you as you scroll.', href: '#/ch/2' },
      { type: 'update', text: 'Section list: read sections show a tick and bookmarked sections a ribbon.' }
    ]
  },
  {
    version: '1.2.0',
    date: '2026-12-18',
    title: 'Chapter 2: Freud, plus head-to-head, stages, influences and the running case',
    items: [
      { type: 'content', text: 'Chapter 2 reader: Freud\u2019s psychoanalysis in 18 section summaries, from the levels of mental life to the critique and concept of humanity.', href: '#/ch/2' },
      { type: 'content', text: 'Chapter 2 practice: 70 flashcards, a 40-question quiz, 26 high-yield points, 10 look-alikes, 4 diagrams, 10 Explain it questions and 3 original cases.', href: '#/ch/2/cards' },
      { type: 'feature', text: 'Mini-trainers: Which defense mechanism?, Which province?, Which stage? and Which anxiety?', href: '#/ch/2/drills' },
      { type: 'feature', text: 'Theorist card: Freud\u2019s timeline, influences, connections and a Theory at a glance profile. Freud also joins the Humanity compass, the Theory scorecard and the Whose concept? match game.', href: '#/ch/2/theorist' },
      { type: 'feature', text: 'Head-to-head: theories side by side, aspect by aspect. It starts with Freud and becomes a comparison when Adler is added.', href: '#/versus' },
      { type: 'feature', text: 'Stages by age: each theorist\u2019s developmental stages on one age line, starting with the psychosexual stages.', href: '#/stages' },
      { type: 'feature', text: 'Influences and timeline: lifespans, key dates and who taught, joined or broke away from whom.', href: '#/lineage' },
      { type: 'feature', text: 'Running case: the Chapter 1 patient formulated by each theorist in turn, starting with a Freudian reading.', href: '#/case' },
      { type: 'feature', text: 'In your other apps: the end of each chapter\u2019s Read page links to the matching Kaplan Study and DSM-5-TR chapters, and the menu now lists the other apps.' },
      { type: 'update', text: 'Theory scorecard: the reason for each rating is now shown under the table.', href: '#/scorecard' },
      { type: 'update', text: 'Tagalog: the study menu and chapter tools now have Tagalog names when the language is set to Tagalog (draft wording).' },
      { type: 'update', text: 'Presenter mode: long lists are split across slides. The printable page is now called Summary sheet.' }
    ]
  },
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
      { type: 'feature', text: 'Summary sheet: a printable page of each chapter\u2019s high-yield points and look-alikes.', href: '#/sheet/1' },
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
