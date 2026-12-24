/* Chapter 1, Introduction to Personality Theory (pp. 2-18).
   Content is summarised from the book only. Markup inside strings: **bold**, [[term]] or [[term|shown text]] = tap-to-define
   (looked up in this chapter's `terms` first, then the book glossary). Items marked original:true are practice material
   written for this app that apply the book's concepts; they are not from the book.
   Card/quiz/drill ids must stay stable (spaced-repetition progress is keyed on them). */
window.CH = window.CH || {};
window.CH[1] = {
  n: 1,
  title: 'Introduction to Personality Theory',
  pages: '2\u201318',
  summary: 'The toolkit for the whole book: what personality and theory mean, the five perspectives the book is organized around, the six criteria used to critique every theory, and the six dimensions used to describe every theorist\u2019s concept of humanity.',
  objectives: [
    'Define personality, trait and characteristic as the book uses them',
    'Define a scientific theory and take the definition apart into its five key parts',
    'Distinguish theory from philosophy, speculation, hypothesis and taxonomy',
    'Name the five perspectives, their primary assumptions and key figures (Table 1.1)',
    'Explain why theorists\u2019 personalities matter, and why theories are still judged on scientific criteria',
    'List and apply the six criteria of a useful theory',
    'List the six dimensions for a concept of humanity and place a statement on the right pole',
    'Distinguish reliability, construct validity (convergent, divergent, discriminant) and predictive validity'
  ],

  /* ===== Reader ===== */
  sections: [
    { id: 'intro', h: 'Why study personality theory?', p: '2\u20133', body: [
      'The chapter opens with the questions every theorist in the book tries to answer: why people behave as they do, whether they shape their own personality, what makes them similar or different, predictable or unpredictable, whether hidden [[unconscious]] forces drive them, what causes mental disturbance, and how much is heredity versus environment.',
      'Philosophers and theologians asked these questions for centuries with little progress. About a century ago **Freud**, a neurologist trained in science, combined philosophical speculation with a primitive scientific method: he listened to patients to uncover the hidden conflicts behind their symptoms. Listening became his method.',
      'Freud built the first truly modern personality theory, a **\u201cGrand Theory\u201d** meant to explain all personality for all people, based mostly on clinical observation. Others later built alternative grand theories. Over the 20th century theories came to rest more on **scientific** than on **clinical** observation, but the book treats **both** as valid foundations.'
    ], points: ['Freud = first modern, grand theory; mostly clinical observation', 'Trend: clinical \u2192 scientific observation; both are valid sources'] },

    { id: 'personality', h: 'What is personality?', p: '3\u20134', body: [
      'Individual differences exist in every species (octopi, birds, pigs, horses, cats and dogs show consistent differences in behavior), but how much humans vary, physically and psychologically, is remarkable.',
      'The word comes from the Latin **persona**, the theatrical mask Roman actors wore to project a role or false appearance. Psychologists reject that surface meaning: personality is more than the role a person plays.',
      'Theorists never agreed on one definition, partly because each saw human nature from a personal reference point. Their backgrounds differed (European, émigré, North American; religious or not; mostly psychiatry or psychology; therapists versus researchers), and few formally defined personality.',
      'The book\u2019s working definition: [[personality]] is **a pattern of relatively permanent traits and unique characteristics** that lends a person\u2019s behavior **both consistency and individuality**.',
      '[[Traits|Traits]] account for individual differences, for consistency of behavior **over time**, and for stability **across situations**. A trait may be unique, shared by a group, or shared by the whole species, but each person\u2019s **pattern** of traits is different. [[Characteristics]] are unique qualities such as **temperament, physique and intelligence**.'
    ], points: ['Persona = mask; personality is more than the mask', 'Personality = pattern of relatively permanent traits + unique characteristics \u2192 consistency + individuality', 'Traits: differences, consistency over time, stability across situations', 'Characteristics: temperament, physique, intelligence'] },

    { id: 'theory', h: 'What is a theory?', p: '5', body: [
      '\u201cTheory\u201d is one of the most misused words in English. Contrasting theory with truth or fact misunderstands all three: in science, theories are tools that generate research and organize observations, and neither \u201ctruth\u201d nor \u201cfact\u201d is a scientific term.',
      'Definition: a scientific [[theory]] is **a set of related assumptions from which scientists, using logical deductive reasoning, can formulate testable hypotheses.** The book unpacks five key parts:',
      '**1. A set.** One assumption alone can never integrate several observations.',
      '**2. Related.** Isolated assumptions cannot generate meaningful hypotheses or be internally consistent.',
      '**3. Assumptions.** They are not proven facts, but are accepted *as if* true so that useful research can be done; the results keep reshaping the theory.',
      '**4. Logical deductive reasoning.** Tenets must be precise and consistent enough to deduce clear hypotheses. Hypotheses are not part of the theory; they **flow from** it. Illogical propositions are sterile, and faulty deduction makes research meaningless.',
      '**5. Testable.** A hypothesis that cannot be tested in some way is worthless, though the test may only become possible in the future.'
    ], points: ['Theory = set of related assumptions \u2192 deductive reasoning \u2192 testable hypotheses', 'Assumptions are treated as if true, not proven', 'Hypotheses flow from the theory; they are not part of it', 'Untestable = worthless (testable someday is enough)'] },

    { id: 'relatives', h: 'Theory and its relatives', p: '5\u20137', body: [
      'Theory is related to, but not the same as, philosophy, speculation, hypothesis and taxonomy.',
      '**Philosophy** (\u201clove of wisdom\u201d) is much broader. Philosophers pursue wisdom by thinking and reasoning, not controlled studies. Theory is closest to the branch called [[epistemology]], the nature of knowledge. Philosophy deals with **oughts and shoulds** (values); theory does not. A set of principles on how one should live is not a theory. Theories are not free of values, but they are built on evidence gathered in a relatively unbiased way. Theory gives **if-then** statements but says nothing about whether the outcomes are good or bad. The book\u2019s example: a theory may predict that children raised in total isolation will not develop language or parenting behavior, but says nothing about the morality of raising children that way.',
      '**Speculation** is one of the two cornerstones of theory building (with empirical observation), but theory is much more than armchair speculation: it is tied to empirical data and to [[science]]. Speculation must not run far ahead of controlled observation. Theories are practical and essential to any science.',
      '**Hypothesis** is narrower than theory. A [[hypothesis]] is an educated guess or prediction specific enough to be tested by the scientific method. A theory is too general to test directly but can generate thousands of hypotheses. With **deductive reasoning** (general \u2192 specific) the investigator derives hypotheses from the theory; with **inductive reasoning** (specific \u2192 general) the results feed back and alter the theory.',
      '**Taxonomy** is a classification of things according to their natural relationships. Science cannot grow without classification, but classification alone is not a theory. A [[taxonomy]] becomes a theory when it begins to **generate testable hypotheses and explain research findings**; McCrae and Costa\u2019s Big Five began as a taxonomy and became a theory.'
    ], diagram: 'relatives', points: ['Philosophy: broader; oughts and shoulds; theory is closest to epistemology', 'Speculation: a cornerstone, but must stay tied to observation', 'Hypothesis: narrower, specific, testable; deductive (theory \u2192 hypothesis), inductive (results \u2192 theory)', 'Taxonomy: classification; becomes theory when it generates hypotheses (Big Five)'] },

    { id: 'different', h: 'Why different theories?', p: '7', body: [
      'If theories are scientific, why are there so many? Because a theory lets its author speculate from a **particular point of view**. Theorists must be objective in gathering data, but deciding **which data** to collect and **how to interpret** them are personal choices. Theories rest on assumptions open to individual interpretation, not on proven facts.',
      'Every theory reflects its author\u2019s background, childhood, philosophy of life, relationships and way of seeing the world. Divergent theories can still be useful: usefulness depends **not** on common sense or agreement with other theories, but on the ability to **generate research and explain data and observations**.'
    ], points: ['What data to collect and how to interpret them = personal decisions', 'Usefulness \u2260 common sense or agreement with other theories', 'Usefulness = generating research + explaining observations'] },

    { id: 'perspectives', h: 'Perspectives in theories of personality', p: '7\u201310', body: [
      'Personality is complex enough that at least **five major perspectives** have developed. The book has one part for each (Table 1.1).',
      '**Psychodynamic** (Freud, Adler, Jung, Klein, Horney, Erikson, Fromm): early childhood and relationships with parents shape personality; the unconscious is more powerful than conscious awareness; dream interpretation was a main treatment for neurosis. After Freud, the focus moved from sexuality toward social and cultural forces.',
      '**Humanistic-Existential** (Maslow, Rogers, May): people strive toward meaning, growth, well-being, happiness and health ([[positive psychology]]); positive emotion fosters health and prosocial behavior. Existentialists add that failure, awareness of death, loss and anxiety are part of being human and can foster growth.',
      '**Dispositional** (Allport, McCrae and Costa): unique, long-term tendencies to behave in particular ways (traits, e.g. extraversion or anxiety) are the essence of personality; the field has converged on **five** main trait dimensions. Traits make certain behaviors more likely in some people.',
      '**Biological-Evolutionary** (Eysenck, Buss): differences in genetic, epigenetic and neurological systems (genotype, brain structures, neurochemistry) underlie personality differences. Evolution (natural and sexual selection) shaped these brain systems, so behavior is always an **interaction of nature and nurture**, more so than in any other perspective.',
      '**Learning-(Social) Cognitive** (Skinner, Bandura, Rotter, Mischel, Kelly): to understand behavior, focus on behavior, not unobservable inner states; all behavior is learned through association and its consequences (reinforcement or punishment). The cognitive side adds that how we think about ourselves and others, our assumptions and problem-solving strategies, and whether we believe we can succeed shape personality.'
    ], points: ['Psychodynamic: first 5 years, unconscious, moving toward/against/away from others', 'Humanistic-Existential: meaning, growth, freedom, anxiety, death', 'Dispositional: traits; five dimensions', 'Biological-Evolutionary: genes, brain, natural and sexual selection', 'Learning-Cognitive: conditions, consequences, observation, self-efficacy, constructs'], table: 'perspectives' },

    { id: 'theorists', h: 'Theorists\u2019 personalities and their theories', p: '10\u201311', body: [
      'Because theories grow from their authors\u2019 personalities, the book includes substantial biography for each theorist. The subdiscipline called the [[psychology of science]] studies how scientists\u2019 personalities, cognitive processes, developmental histories and social experience affect the science they do and the theories they build.',
      'Research shows that personality differences influence theoretical orientation and whether one leans to the \u201chard\u201d or \u201csoft\u201d side of a discipline: the **quantitative** side (behaviorists, social learning and trait theorists) versus the **clinical and qualitative** side (psychoanalysts, humanists, existentialists).',
      'But a theorist\u2019s personality should not be the sole determinant of the theory, and **your** choice of theory should not rest only on your own values. Distinguish **science as process** (which personal characteristics may influence) from **science as product**, which must be evaluated independently, on **objective criteria** rather than likes and dislikes.'
    ], points: ['Psychology of science: how scientists\u2019 personalities shape their theories', 'Quantitative (behaviorist, social learning, trait) vs. clinical/qualitative (psychoanalytic, humanistic, existential)', 'Process may be personal; the product is judged on objective criteria'] },

    { id: 'useful', h: 'What makes a theory useful?', p: '11\u201314', body: [
      'A useful theory has a **cyclic, dynamic relationship with research data** (Figure 1.1): it generates hypotheses \u2192 research \u2192 data, which flow back to reshape the theory; it also gives meaning to data. When a theory stops generating research or explaining data, it is set aside for a more useful one.',
      'Every theory in the book is critiqued on **six criteria**:',
      '**1. Generates research** (the **most important**). Example: the theory of motion predicted that Uranus\u2019 irregular path meant another planet, and Neptune was found. Two kinds: **descriptive research** (measuring, labeling and categorizing the units of the theory; it expands the theory and has a symbiotic relationship with it) and **hypothesis testing** (indirect verification of the theory\u2019s usefulness).',
      '**2. Is falsifiable.** The theory must be precise enough that research could support **or fail to support** its tenets. If both positive and negative results can be read as support, it is not falsifiable and stops being useful. [[Falsifiable]] does **not** mean false. Science differs from nonscience by rejecting ideas that lack empirical support even when they seem logical (Aristotle argued by logic that lighter bodies fall slower; he was empirically wrong). Theories that rely on unobservable transformations in the unconscious, such as Freud\u2019s idea that unconscious hate may appear as conscious love, are almost impossible to verify or falsify: **a theory that can explain everything explains nothing.**',
      '**3. Organizes data.** It integrates what is known into a meaningful framework; without one, findings stay isolated and scientists cannot ask intelligent questions.',
      '**4. Guides action.** It helps parents, teachers, managers and therapists through daily problems. The book\u2019s example: asked how to treat a patient, a **Freudian** reasons \u201c*if* neuroses come from repressed childhood sexual conflicts, *then* I should uncover the repressions and let the patient relive them without conflict\u201d; a **Rogerian** reasons \u201c*if* growth needs empathy, unconditional positive regard and a congruent therapist, *then* I should provide an accepting, nonthreatening atmosphere.\u201d Same if-then structure, opposite actions. The criterion also covers influence on other fields (art, literature, law, religion, education, business, psychotherapy), e.g. Freud and research on recovered memories, Jung and theology and Joseph Campbell.',
      '**5. Is internally consistent.** It need not agree with other theories, only with itself: logically compatible parts, a carefully limited scope, and consistent language (no one term with two meanings, no two terms for one concept). Ideally terms are [[operational definition|operationally defined]] in measurable, observable terms (e.g. an extravert = anyone above a set score on an inventory).',
      '**6. Is parsimonious.** When theories are otherwise equal, the simpler one is preferred: the law of [[parsimony]].'
    ], points: ['Theory \u21c4 research cycle (Figure 1.1)', 'Six criteria: research, falsifiable, organizes, guides, consistent, parsimonious', 'Generates research = most important; descriptive + hypothesis testing', '\u201cA theory that can explain everything explains nothing\u201d'], diagram: 'cycle' },

    { id: 'humanity', h: 'Dimensions for a concept of humanity', p: '14\u201316', body: [
      'Every theory reflects its author\u2019s assumptions about human nature. The book uses **six dimensions** to describe each theorist\u2019s concept of humanity:',
      '**1. Determinism vs. free choice.** Are we controlled by forces beyond our control, or can we choose what we become? Can we be partly both? More philosophical than scientific, but it colors everything else.',
      '**2. Pessimism vs. optimism.** Are people doomed to troubled lives, or can they grow into healthy, fully functioning people? **Determinists tend to be pessimistic** and free-choice theorists optimistic; **Skinner is the notable exception**.',
      '**3. Causality vs. teleology.** [[Causality]]: behavior is a function of **past** experience. [[Teleology]]: behavior is explained by **future** goals or purposes.',
      '**4. Conscious vs. unconscious** determinants. Are people usually aware of what they do and why?',
      '**5. Biological vs. social** influences; more specifically, heredity vs. environment.',
      '**6. Uniqueness vs. similarities.** Should we study what makes people alike or what makes them different?',
      'These differences are **philosophical and deep-seated**, not just differences in terminology; a common language would not erase them. Each reflects the creator\u2019s childhood experiences, birth order, gender, training, education and relationships. Even so, two theorists with opposing views of humanity can be **equally scientific**. Theories should start on a limited scale and avoid sweeping generalizations: Freud began with hysterical neuroses and expanded gradually.'
    ], points: ['Six dimensions: determinism/free choice, pessimism/optimism, causality/teleology, conscious/unconscious, biological/social, uniqueness/similarities', 'Determinists usually pessimistic, except Skinner', 'Causality = past; teleology = future goals', 'The differences are philosophical, not just terminology'], tool: 'compass' },

    { id: 'research', h: 'Research in personality theory', p: '16\u201317', body: [
      'Theory gives meaning to data, and data come from research testing the theory\u2019s hypotheses. Not all data are experimental: much comes from everyday **observation** (noticing that some people are talkative, others reserved). Psychologists observe too, but **systematically**, so their predictions are consistent and accurate.',
      'Assessment tools such as personality inventories must be **reliable and valid**. [[Reliability]] = the extent an instrument gives **consistent** results. An inventory can be reliable yet lack [[validity]] (accuracy) = the degree it measures **what it is supposed to measure**. Personality psychology cares most about two kinds:',
      '**Construct validity**: how well an instrument measures a **hypothetical construct** (extraversion, aggressiveness, intelligence, emotional stability have no physical existence but should relate to behavior). Three types: **convergent** (correlates highly with other valid measures of the same construct, e.g. with sociability and assertiveness for extraversion); **divergent** (low or insignificant correlation with measures of *different* constructs, e.g. extraversion vs. social desirability, emotional stability, honesty, self-esteem); **discriminant** (separates two groups known to differ, e.g. known extraverts score higher than known introverts).',
      '**Predictive validity**: how well a test predicts **future behavior** (e.g. an extraversion test that correlates with later smoking, scholastic test performance or risk taking). The ultimate value of any instrument is the degree to which it predicts future behavior.',
      'Freud, Adler and Jung each developed some projective tool, but none precise enough to establish reliability and validity; their theories later spawned standardized inventories. **Eysenck** and the **Five-Factor theorists** relied heavily on measures to build their models. Recently, social media footprints (likes, shares) have been found to correlate with and assess personality, sometimes more accurately than human judges.'
    ], points: ['Reliability = consistency; validity = accuracy', 'Reliable is not automatically valid', 'Construct validity: convergent, divergent, discriminant', 'Predictive validity: predicts future behavior (the ultimate value)'], diagram: 'validity' }
  ],

  /* Chapter-specific definitions (book wording, condensed). Anything not here falls back to the book glossary. */
  terms: {
    'characteristics': 'Unique qualities of an individual, including temperament, physique and intelligence.',
    'philosophy': 'Love of wisdom; pursuit of wisdom through thinking and reasoning rather than controlled study. Deals with what ought to be (values); theory does not.',
    'speculation': 'One of the two cornerstones of theory building (with empirical observation); must not run far ahead of controlled observation.',
    'deductive reasoning': 'Going from the general to the specific: deriving testable hypotheses from a theory.',
    'inductive reasoning': 'Going from the specific to the general: altering a theory to reflect research results.',
    'descriptive research': 'Research concerned with the measurement, labeling and categorization of the units used in theory building; expands an existing theory.',
    'hypothesis testing': 'Research that tests hypotheses deduced from a theory; an indirect verification of the theory\u2019s usefulness.',
    'internally consistent': 'A theory whose components are logically compatible, whose scope is carefully limited, and whose terms are used consistently.',
    'grand theory': 'A theory that attempts to explain all personality for all people (Freud\u2019s was the first).',
    'construct validity': 'The extent to which an instrument measures a hypothetical construct (e.g. extraversion). Types: convergent, divergent, discriminant.',
    'convergent validity': 'Scores correlate highly with other valid measures of the same construct.',
    'divergent validity': 'Scores have low or insignificant correlations with measures of different constructs.',
    'discriminant validity': 'The instrument discriminates between two groups known to differ.',
    'predictive validity': 'The extent to which a test predicts future behavior; the ultimate value of an instrument.',
    'determinism': 'The view that behavior is determined by forces over which people have no control.',
    'free choice': 'The view that people can choose to be what they wish to be.',
    'unconscious': 'Below awareness. In Chapter 1 it is one pole of the conscious-versus-unconscious dimension; Freud\u2019s full concept comes in Chapter 2.'
  },

  /* ===== High-yield ===== */
  hy: [
    { t: 'Personality (book definition)', d: 'A pattern of relatively permanent **traits** and unique **characteristics** that makes behavior both **consistent and individual**.' },
    { t: 'Persona', d: 'Latin for the theatrical **mask** of Roman actors. Personality is more than the mask.' },
    { t: 'Theory (book definition)', d: 'A **set** of **related assumptions** that allows **logical deductive reasoning** to formulate **testable** hypotheses.' },
    { t: 'Theory vs. philosophy', d: 'Philosophy = oughts/shoulds, values. Theory = if-then statements, no judgment of good or bad. Theory relates most to **epistemology**.' },
    { t: 'Theory vs. hypothesis', d: 'Hypothesis is **narrower** and directly testable; one theory can generate thousands. Deductive: theory \u2192 hypothesis. Inductive: results \u2192 theory.' },
    { t: 'Taxonomy \u2192 theory', d: 'Classification alone is not a theory; it becomes one when it generates hypotheses and explains findings (**Big Five**, McCrae & Costa).' },
    { t: 'Why so many theories?', d: 'Which data to collect and how to interpret them are **personal** decisions. Usefulness \u2260 common sense or agreement with other theories.' },
    { t: 'Five perspectives', d: 'Psychodynamic \u00b7 Humanistic-Existential \u00b7 Dispositional \u00b7 Biological-Evolutionary \u00b7 Learning-(Social) Cognitive.' },
    { t: 'Six criteria of a useful theory', d: 'Generates research (**most important**) \u00b7 falsifiable \u00b7 organizes data \u00b7 guides action \u00b7 internally consistent \u00b7 parsimonious.' },
    { t: 'Falsifiable \u2260 false', d: 'Negative results could refute it. \u201cA theory that can explain everything explains nothing\u201d (Freud\u2019s unconscious reversals are the book\u2019s example).' },
    { t: 'Two kinds of research', d: '**Descriptive** (measure, label, categorize units) and **hypothesis testing** (indirect verification).' },
    { t: 'Six dimensions of humanity', d: 'Determinism/free choice \u00b7 pessimism/optimism \u00b7 causality/teleology \u00b7 conscious/unconscious \u00b7 biological/social \u00b7 uniqueness/similarities.' },
    { t: 'The Skinner exception', d: 'Determinists tend to be pessimistic; **Skinner** was a determinist who was optimistic.' },
    { t: 'Causality vs. teleology', d: 'Causality = **past** experiences. Teleology = **future** goals and purposes.' },
    { t: 'Science as process vs. product', d: 'The process may reflect the scientist\u2019s personality; the product is judged on **objective criteria**.' },
    { t: 'Reliability vs. validity', d: 'Reliability = **consistent**. Validity = measures **what it should** (accuracy). Reliable does not guarantee valid.' },
    { t: 'Construct validity types', d: '**Convergent** (agrees with same-construct measures) \u00b7 **Divergent** (does not correlate with different constructs) \u00b7 **Discriminant** (separates known groups).' },
    { t: 'Predictive validity', d: 'Predicts **future behavior**; the ultimate value of an instrument.' }
  ],

  /* ===== Flashcards ===== */
  cards: [
    { id: 'c01', tag: 'Personality', sec: 'personality', q: 'Where does the word \u201cpersonality\u201d come from?', a: 'The Latin **persona**, the theatrical mask Roman actors wore in Greek dramas to project a role or false appearance.', why: 'Psychologists reject this surface meaning; personality is more than the role a person plays.' },
    { id: 'c02', tag: 'Personality', sec: 'personality', q: 'Give the book\u2019s working definition of personality.', a: 'A **pattern of relatively permanent traits and unique characteristics** that lends a person\u2019s behavior both **consistency and individuality**.' },
    { id: 'c03', tag: 'Personality', sec: 'personality', q: 'Traits contribute to which three things?', a: 'Individual differences in behavior, **consistency over time**, and **stability across situations**.' },
    { id: 'c04', tag: 'Personality', sec: 'personality', q: 'What are \u201ccharacteristics\u201d? Give the book\u2019s three examples.', a: 'Unique qualities of an individual: **temperament, physique and intelligence**.' },
    { id: 'c05', tag: 'Personality', sec: 'intro', q: 'Who developed the first truly modern theory of personality, and what kind was it?', a: '**Freud**: a \u201cGrand Theory\u201d attempting to explain all personality for all people, based mostly on **clinical observation**.' },
    { id: 'c06', tag: 'Theory', sec: 'theory', q: 'Define a scientific theory.', a: 'A **set of related assumptions** from which scientists, using **logical deductive reasoning**, can formulate **testable hypotheses**.' },
    { id: 'c07', tag: 'Theory', sec: 'theory', q: 'Why must a theory be a *set* of *related* assumptions?', a: 'One assumption cannot integrate several observations; isolated assumptions can neither generate meaningful hypotheses nor be internally consistent.' },
    { id: 'c08', tag: 'Theory', sec: 'theory', q: 'Are a theory\u2019s assumptions proven facts?', a: 'No. They are accepted **as if true**, a practical step so research can proceed and keep reshaping the theory.' },
    { id: 'c09', tag: 'Theory', sec: 'theory', q: 'Are hypotheses part of a theory?', a: 'No. Hypotheses **flow from** the theory through deductive reasoning.' },
    { id: 'c10', tag: 'Theory', sec: 'theory', q: 'Must a hypothesis be testable immediately?', a: 'No, but it must suggest that scientists could someday develop the means to test it. An untestable hypothesis is worthless.' },
    { id: 'c11', tag: 'Relatives', sec: 'relatives', q: 'Which branch of philosophy is theory most closely related to?', a: '**Epistemology**, the nature of knowledge.' },
    { id: 'c12', tag: 'Relatives', sec: 'relatives', q: 'Why can a set of principles about how one should live not be a theory?', a: 'It deals with **oughts and shoulds** (values), which belong to philosophy. Theory gives if-then statements without judging outcomes as good or bad.' },
    { id: 'c13', tag: 'Relatives', sec: 'relatives', q: 'What are the two cornerstones of theory building?', a: '**Speculation** and **empirical observation**; speculation must not run rampantly ahead of controlled observation.' },
    { id: 'c14', tag: 'Relatives', sec: 'relatives', q: 'Deductive vs. inductive reasoning in the theory\u2013hypothesis relationship?', a: '**Deductive** (general \u2192 specific): derive hypotheses from theory. **Inductive** (specific \u2192 general): alter the theory to reflect results.' },
    { id: 'c15', tag: 'Relatives', sec: 'relatives', q: 'When does a taxonomy become a theory? Book example?', a: 'When it begins to **generate testable hypotheses and explain research findings**. The **Big Five** of McCrae and Costa.' },
    { id: 'c16', tag: 'Relatives', sec: 'relatives', q: 'Define science (as the book does).', a: 'A field of study that **observes and classifies data** and **verifies general laws** by testing hypotheses.' },
    { id: 'c17', tag: 'Theories', sec: 'different', q: 'Why are there so many different theories of personality?', a: 'Theorists speculate from a particular point of view; **which data to collect and how to interpret them** are personal decisions, and theories reflect their authors\u2019 backgrounds.' },
    { id: 'c18', tag: 'Theories', sec: 'different', q: 'What does a theory\u2019s usefulness depend on, and what does it not depend on?', a: 'It depends on its ability to **generate research and explain data**, not on common sense or agreement with other theories.' },
    { id: 'c19', tag: 'Perspectives', sec: 'perspectives', q: 'Name the five perspectives the book is organized around.', a: 'Psychodynamic; Humanistic-Existential; Dispositional; Biological-Evolutionary; Learning-(Social) Cognitive.' },
    { id: 'c20', tag: 'Perspectives', sec: 'perspectives', q: 'Psychodynamic perspective: three primary assumptions (Table 1.1)?', a: 'The **first 5 years** matter most in shaping personality; **unconscious** forces carry the most weight; neurosis comes from unhealthy **moving toward, against, or away from others**.' },
    { id: 'c21', tag: 'Perspectives', sec: 'perspectives', q: 'What did existential theorists add to the humanistic view?', a: 'That negative experiences (failure, awareness of death, loss of a loved one, anxiety) are part of the human condition and **can foster growth**.' },
    { id: 'c22', tag: 'Perspectives', sec: 'perspectives', q: 'Which perspective, more than any other, stresses that behavior is always an interaction of nature and nurture?', a: '**Biological-Evolutionary**: body, brain and environment coexist and coevolve.' },
    { id: 'c23', tag: 'Perspectives', sec: 'perspectives', q: 'Key figures of the Learning-(Social) Cognitive perspective?', a: 'Skinner, Bandura, Rotter, Mischel, Kelly.' },
    { id: 'c24', tag: 'Theorists', sec: 'theorists', q: 'What does the psychology of science study?', a: 'Science and the behavior of scientists: how their **personalities, cognition, development and social experience** affect the science they do and the theories they create.' },
    { id: 'c25', tag: 'Theorists', sec: 'theorists', q: 'Science as process vs. science as product?', a: 'The **process** may be influenced by the scientist\u2019s personal characteristics; the **product** must be evaluated independently, on objective criteria.' },
    { id: 'c26', tag: 'Criteria', sec: 'useful', q: 'List the six criteria of a useful theory.', a: 'It generates research, can be falsified, organizes data, guides action, is internally consistent and is parsimonious.' },
    { id: 'c27', tag: 'Criteria', sec: 'useful', q: 'Which criterion is the most important?', a: '**Generating research**.', why: 'Book example: the theory of motion led to the discovery of Neptune.' },
    { id: 'c28', tag: 'Criteria', sec: 'useful', q: 'Two kinds of research a useful theory generates?', a: '**Descriptive research** (measurement, labeling, categorization of units) and **hypothesis testing** (indirect verification).' },
    { id: 'c29', tag: 'Criteria', sec: 'useful', q: 'Does \u201cfalsifiable\u201d mean \u201cfalse\u201d?', a: 'No. It means negative research results **could** refute the theory, forcing it to be discarded or modified.' },
    { id: 'c30', tag: 'Criteria', sec: 'useful', q: 'Why is Freud\u2019s theory hard to verify or falsify?', a: 'It allows **unobservable transformations** in the unconscious (unconscious hate expressed as conscious love), so any result can be read as support. \u201cA theory that can explain everything explains nothing.\u201d' },
    { id: 'c31', tag: 'Criteria', sec: 'useful', q: 'What structure did both the Freudian and the Rogerian answer to \u201cHow can I best treat this patient?\u201d share?', a: 'An **if-then** framework, even though they led to very different actions.' },
    { id: 'c32', tag: 'Criteria', sec: 'useful', q: 'What does internal consistency require?', a: 'Logically compatible parts, a carefully limited scope, and consistent language (no one term for two things, no two terms for one thing). It need **not** agree with other theories.' },
    { id: 'c33', tag: 'Criteria', sec: 'useful', q: 'What is an operational definition? Book example?', a: 'Defining units in terms of **observable, measurable** events or behaviors, e.g. an extravert = anyone reaching a set score on a personality inventory.' },
    { id: 'c34', tag: 'Criteria', sec: 'useful', q: 'State the law of parsimony.', a: 'When two theories are equal on the other criteria, the **simpler** one is preferred.' },
    { id: 'c35', tag: 'Humanity', sec: 'humanity', q: 'List the six dimensions for a concept of humanity.', a: 'Determinism vs. free choice; pessimism vs. optimism; causality vs. teleology; conscious vs. unconscious; biological vs. social; uniqueness vs. similarities.' },
    { id: 'c36', tag: 'Humanity', sec: 'humanity', q: 'Which theorist is the notable exception to \u201cdeterminists tend to be pessimistic\u201d?', a: '**Skinner**.' },
    { id: 'c37', tag: 'Humanity', sec: 'humanity', q: 'Causality vs. teleology?', a: '**Causality**: behavior is a function of **past** experiences. **Teleology**: behavior is explained by **future** goals or purposes.' },
    { id: 'c38', tag: 'Humanity', sec: 'humanity', q: 'Would a common language erase the differences between personality theories?', a: 'No. The differences are **philosophical and deep-seated**, not merely terminology.' },
    { id: 'c39', tag: 'Research', sec: 'research', q: 'Reliability vs. validity?', a: '**Reliability**: yields consistent results. **Validity**: measures what it is supposed to measure (accuracy). An inventory can be reliable but not valid.' },
    { id: 'c40', tag: 'Research', sec: 'research', q: 'Name the three types of construct validity.', a: '**Convergent**, **divergent**, and **discriminant**.' },
    { id: 'c41', tag: 'Research', sec: 'research', q: 'An extraversion inventory scores known extraverts higher than known introverts. Which validity?', a: '**Discriminant** validity.' },
    { id: 'c42', tag: 'Research', sec: 'research', q: 'An extraversion inventory does not correlate with honesty or self-esteem scores. Which validity?', a: '**Divergent** validity.' },
    { id: 'c43', tag: 'Research', sec: 'research', q: 'What is predictive validity, and why does it matter most?', a: 'The extent a test **predicts future behavior**; the book calls this the ultimate value of any measuring instrument.' },
    { id: 'c44', tag: 'Research', sec: 'research', q: 'Which theorists relied heavily on personality measures to build their models?', a: '**Eysenck** and the **Five-Factor theorists**. Freud, Adler and Jung had projective tools without established reliability or validity.' },
    { id: 'c45', tag: 'Research', sec: 'research', q: 'What is construct validity, and what is a hypothetical construct?', a: 'The extent an instrument measures a **hypothetical construct**. Constructs (extraversion, aggressiveness, intelligence, emotional stability) have **no physical existence** but should relate to observable behavior.' },
    { id: 'c46', tag: 'Research', sec: 'research', q: 'What recent finding about social media does the chapter report?', a: 'Social media footprints (likes and shares) **correlate with and assess personality**, sometimes more accurately than human judges using inventories.' },
    { id: 'c47', tag: 'Relatives', sec: 'relatives', q: 'Are theories free of values?', a: 'No, but they are built on scientific evidence obtained in a **relatively unbiased** way. Questions of what ought to be still belong to philosophy.' },
    { id: 'c48', tag: 'Research', sec: 'research', q: 'How do psychologists\u2019 observations differ from everyday observations of personality?', a: 'Both notice behavior, but psychologists try to be **systematic** so that their predictions are consistent and accurate.' }
  ],

  /* ===== Quiz (answer = 0-based index) ===== */
  quiz: [
    { id: 'q01', tag: 'Personality', sec: 'personality', q: 'The Latin word persona originally referred to:', choices: ['A person\u2019s innermost self or nature', 'A theatrical mask worn by actors', 'The soul or spiritual essence of a person', 'A habitual pattern of behavior'], answer: 1, why: 'Roman actors wore the persona to project a role or false appearance; psychologists consider this surface view unacceptable as a definition.' },
    { id: 'q02', tag: 'Personality', sec: 'personality', q: 'According to the book, temperament, physique and intelligence are examples of:', choices: ['Traits', 'Characteristics', 'Hypothetical constructs', 'Dispositions'], answer: 1, why: 'Characteristics are unique qualities of an individual such as temperament, physique and intelligence.' },
    { id: 'q03', tag: 'Personality', sec: 'personality', q: 'Which is NOT something traits contribute to, according to the chapter?', choices: ['Individual differences in behavior', 'Consistency of behavior over time', 'Stability of behavior across situations', 'Proof that personality is inherited'], answer: 3, why: 'Traits contribute to differences, consistency over time and stability across situations; heredity is a separate dimension.' },
    { id: 'q04', tag: 'Theory', sec: 'theory', q: 'Which statement about a scientific theory is correct?', choices: ['Its components are proven facts', 'Hypotheses are components of the theory', 'Its assumptions are accepted as if true', 'One well-chosen assumption can make a theory'], answer: 2, why: 'Assumptions are not proven facts but are accepted as if true; hypotheses flow from the theory; a single assumption cannot integrate observations.' },
    { id: 'q05', tag: 'Theory', sec: 'theory', q: 'A hypothesis that cannot be tested now but could be tested once future methods exist is:', choices: ['Worthless until a test is actually run', 'Still acceptable, since it is testable in principle', 'A philosophical statement rather than a scientific one', 'A taxonomy that classifies but does not predict'], answer: 1, why: 'It need not be tested immediately, but must suggest that a test is possible in the future.' },
    { id: 'q06', tag: 'Relatives', sec: 'relatives', q: '\u201cSociety should help homeless people.\u201d This statement belongs to:', choices: ['Theory', 'Hypothesis', 'Philosophy', 'Taxonomy'], answer: 2, why: 'Oughts and shoulds are values, the proper concern of philosophy; the book says there are no theories on why society should help homeless people.' },
    { id: 'q07', tag: 'Relatives', sec: 'relatives', q: 'Theory is most closely related to which branch of philosophy?', choices: ['Ethics', 'Aesthetics', 'Epistemology', 'Metaphysics'], answer: 2, why: 'Epistemology is the nature of knowledge; theory is a tool in the pursuit of knowledge.' },
    { id: 'q08', tag: 'Relatives', sec: 'relatives', q: 'Going from research results back to revise a theory is an example of:', choices: ['Deductive reasoning', 'Inductive reasoning', 'Operational definition', 'Parsimony'], answer: 1, why: 'Inductive reasoning goes from the specific (results) to the general (theory).' },
    { id: 'q09', tag: 'Relatives', sec: 'relatives', q: 'The Big Five is the book\u2019s example of:', choices: ['A philosophy that became a science', 'A hypothesis that became a law', 'A taxonomy that became a theory', 'A theory that was falsified'], answer: 2, why: 'McCrae and Costa began by classifying people on five traits; the taxonomy became a theory once it generated hypotheses and explained findings.' },
    { id: 'q10', tag: 'Theories', sec: 'different', q: 'According to the chapter, a theory\u2019s usefulness depends on:', choices: ['Its commonsense value to ordinary readers', 'Its agreement with other established theories', 'Its power to generate research and explain data', 'The fame and professional standing of its author'], answer: 2, why: 'Usefulness depends on generating research and explaining data, not common sense or agreement.' },
    { id: 'q11', tag: 'Perspectives', sec: 'perspectives', q: '\u201cNeurosis results from unhealthy moving toward, against, or away from others\u201d is a primary assumption of which perspective?', choices: ['Psychodynamic', 'Humanistic-Existential', 'Dispositional', 'Learning-Cognitive'], answer: 0, why: 'Table 1.1 lists it under Psychodynamic.' },
    { id: 'q12', tag: 'Perspectives', sec: 'perspectives', q: 'Self-efficacy and observational learning are key terms of which perspective?', choices: ['Dispositional', 'Biological-Evolutionary', 'Learning-(Social) Cognitive', 'Psychodynamic'], answer: 2, why: 'Table 1.1: Learning-(Social) Cognitive (Skinner, Bandura, Rotter, Mischel, Kelly).' },
    { id: 'q13', tag: 'Perspectives', sec: 'perspectives', q: 'Which theorists represent the Biological-Evolutionary perspective?', choices: ['Allport and McCrae & Costa', 'Eysenck and Buss', 'Maslow and Rogers', 'Rotter and Mischel'], answer: 1, why: 'Part V: Eysenck and Buss.' },
    { id: 'q14', tag: 'Perspectives', sec: 'perspectives', q: 'Rollo May belongs to which perspective?', choices: ['Psychodynamic', 'Humanistic-Existential', 'Dispositional', 'Learning-Cognitive'], answer: 1, why: 'Part III: Maslow, Rogers and May.' },
    { id: 'q15', tag: 'Theorists', sec: 'theorists', q: 'Which group does the book place on the quantitative side of psychology?', choices: ['Psychoanalysts, humanists, and existential theorists', 'Behaviorists, social learning theorists, trait theorists', 'Psychoanalysts, trait theorists, and social learning theorists', 'Humanists, behaviorists, and existential theorists'], answer: 1, why: 'Quantitative: behaviorists, social learning and trait theorists. Clinical/qualitative: psychoanalysts, humanists, existentialists.' },
    { id: 'q16', tag: 'Criteria', sec: 'useful', q: 'The most important criterion of a useful theory is that it:', choices: ['Is parsimonious', 'Guides action', 'Generates research', 'Is internally consistent'], answer: 2, why: 'The book calls the ability to stimulate and guide further research the most important criterion.' },
    { id: 'q17', tag: 'Criteria', sec: 'useful', q: 'A theory that interprets both positive and negative research results as support fails which criterion?', choices: ['Parsimony', 'Falsifiability', 'Internal consistency', 'Guiding action'], answer: 1, why: 'Such a theory is not falsifiable and ceases to be useful.' },
    { id: 'q18', tag: 'Criteria', sec: 'useful', q: 'The discovery of Neptune illustrates which criterion?', choices: ['Generates research', 'Organizes data', 'Is falsifiable', 'Is parsimonious'], answer: 0, why: 'The theory of motion generated the hypothesis of another planet, guiding the search.' },
    { id: 'q19', tag: 'Criteria', sec: 'useful', q: 'Aristotle\u2019s logical argument that lighter bodies fall more slowly illustrates that science:', choices: ['Accepts ideas that seem logical and rational', 'Rejects logical ideas that lack empirical support', 'Should avoid speculation and theory building entirely', 'Depends chiefly on common sense and reasoning'], answer: 1, why: 'His argument agreed with common sense but was empirically wrong.' },
    { id: 'q20', tag: 'Criteria', sec: 'useful', q: 'A theory uses \u201canxiety\u201d to mean two different things. Which criterion does it fail?', choices: ['Parsimony', 'Internal consistency', 'Falsifiability', 'Generating research'], answer: 1, why: 'Internal consistency requires that one term not mean two things and two terms not mean one thing.' },
    { id: 'q21', tag: 'Criteria', sec: 'useful', q: 'Measuring, labeling and categorizing the units of a theory is:', choices: ['Hypothesis testing', 'Descriptive research', 'Taxonomy', 'Operational definition'], answer: 1, why: 'Descriptive research expands a theory and has a symbiotic relationship with it.' },
    { id: 'q22', tag: 'Humanity', sec: 'humanity', q: 'Explaining behavior in terms of future goals or purposes is:', choices: ['Causality', 'Determinism', 'Teleology', 'Optimism'], answer: 2, why: 'Teleology = future goals; causality = past experience.' },
    { id: 'q23', tag: 'Humanity', sec: 'humanity', q: 'Which theorist is the book\u2019s exception to the link between determinism and pessimism?', choices: ['Freud', 'Skinner', 'Rogers', 'Maslow'], answer: 1, why: 'Determinists tend to be pessimistic; Skinner was a notable exception.' },
    { id: 'q24', tag: 'Humanity', sec: 'humanity', q: 'Heredity versus environment is a more specific form of which dimension?', choices: ['Determinism vs. free choice', 'Biological vs. social influences', 'Uniqueness vs. similarities', 'Conscious vs. unconscious'], answer: 1, why: 'The book names heredity vs. environment as a more specific element of biological vs. social.' },
    { id: 'q25', tag: 'Humanity', sec: 'humanity', q: 'According to the chapter, the differences between personality theories are:', choices: ['Mostly terminology', 'Philosophical and deep-seated', 'Resolved by research', 'Due only to different data'], answer: 1, why: 'A common language would not erase them.' },
    { id: 'q26', tag: 'Research', sec: 'research', q: 'An inventory gives the same score each time a person takes it but does not measure extraversion. It is:', choices: ['Valid but not reliable', 'Reliable but not valid', 'Both reliable and valid', 'Neither'], answer: 1, why: 'Consistency = reliability; measuring the intended construct = validity. Reliable instruments can lack validity.' },
    { id: 'q27', tag: 'Research', sec: 'research', q: 'An extraversion scale correlates highly with sociability and assertiveness measures. This supports:', choices: ['Convergent validity', 'Divergent validity', 'Discriminant validity', 'Predictive validity'], answer: 0, why: 'Convergent: scores converge with valid measures of the same construct and traits known to cluster with it.' },
    { id: 'q28', tag: 'Research', sec: 'research', q: 'A test of extraversion correlates with later risk taking. This is:', choices: ['Construct validity', 'Reliability', 'Predictive validity', 'Discriminant validity'], answer: 2, why: 'Predictive validity = predicts future behavior.' },
    { id: 'q29', tag: 'Perspectives', sec: 'perspectives', q: 'Which perspective assumes that freedom of choice, the response to anxiety and awareness of death shape personality?', choices: ['Psychodynamic', 'Humanistic-Existential', 'Biological-Evolutionary', 'Dispositional'], answer: 1, why: 'Table 1.1 lists it under Humanistic-Existential.' },
    { id: 'q30', tag: 'Theories', sec: 'different', q: 'Why do many different personality theories exist?', choices: ['Most of them are unscientific and rest mainly on speculation', 'Authors\u2019 backgrounds and personal choices about data shape each theory', 'Researchers have not yet collected enough data to settle which one is right', 'Each theory was designed to explain a different type of mental disorder'], answer: 1, why: 'Theories rest on assumptions open to individual interpretation and reflect their authors\u2019 personal backgrounds; choosing and interpreting data are personal decisions.' },
    { id: 'q31', tag: 'Research', sec: 'research', q: 'Extraversion, aggressiveness and intelligence are examples of:', choices: ['Operational definitions', 'Hypothetical constructs', 'Taxonomies', 'Characteristics'], answer: 1, why: 'They have no physical existence but should relate to observable behavior; construct validity measures how well an instrument captures them.' },
    { id: 'q32', tag: 'Personality', sec: 'intro', q: 'How does the book judge clinical and scientific observation as sources for personality theories?', choices: ['Only scientific observation is acceptable', 'Clinical observation has become the main source', 'Both are valid, though the trend is toward the scientific', 'Neither can support a grand theory of all people'], answer: 2, why: 'Over the 20th century theories came to rest more on scientific than on clinical observation, but the book accepts both as foundations.' }
  ],

  /* ===== Explain it (free-recall prompts) ===== */
  explain: [
    { id: 'e01', sec: 'intro', q: 'Explain why Freud is described as the author of the first truly modern theory of personality, and what kind of theory it was.', points: ['Combined philosophical speculation with a primitive scientific method', 'Listened to patients to uncover hidden conflicts behind symptoms', 'A \u201cGrand Theory\u201d meant to explain all personality for all people', 'Based mostly on clinical observation'], a: 'Freud, a neurologist trained in science, joined philosophical speculation to a primitive scientific method: he listened to patients to find the hidden conflicts behind their symptoms. The result was a **Grand Theory** that tried to explain all personality for all people, resting mostly on clinical observation. Later theories leaned more on scientific observation, but the book treats both kinds as valid foundations.' },
    { id: 'e02', sec: 'personality', q: 'Explain how the book defines personality, and how traits differ from characteristics.', points: ['Pattern of relatively permanent traits and unique characteristics', 'Gives consistency and individuality to behavior', 'Traits: individual differences, consistency over time, stability across situations', 'Characteristics: temperament, physique, intelligence'], a: 'Personality is a **pattern** of relatively permanent traits and unique characteristics; together they make a person\u2019s behavior consistent and individual. Traits account for individual differences, for consistency over time and for stability across situations. Characteristics are unique qualities such as temperament, physique and intelligence.' },
    { id: 'e03', sec: 'theory', q: 'Explain what a scientific theory is, and why its assumptions are not the same as proven facts.', points: ['A set of related assumptions', 'Allows logical deductive reasoning', 'Yields testable hypotheses', 'Assumptions are accepted as if true so research can proceed', 'Hypotheses flow from the theory but are not part of it'], a: 'A scientific theory is a **set of related assumptions** that lets scientists use logical deductive reasoning to form testable hypotheses. The assumptions are not proven facts; they are accepted as if true so that research can go ahead and keep reshaping the theory. The hypotheses come from the theory rather than being part of it, and an untestable hypothesis is worthless unless it could be tested once future methods exist.' },
    { id: 'e04', sec: 'relatives', q: 'Explain how a theory differs from philosophy, a hypothesis and a taxonomy.', points: ['Philosophy is broader and deals with oughts and shoulds (values)', 'Theory is closest to epistemology', 'Hypothesis is narrower, specific and directly testable', 'Taxonomy classifies and becomes a theory once it generates hypotheses (Big Five)'], a: 'Philosophy is much broader and deals with oughts and shoulds, whereas a theory gives if-then statements and is closest to epistemology. A hypothesis is narrower than a theory and specific enough to be tested directly. A taxonomy only classifies, until it starts generating hypotheses, as the Big Five did, at which point it becomes a theory.' },
    { id: 'e05', sec: 'different', q: 'Explain why there are so many different theories of personality, and what a theory\u2019s usefulness depends on.', points: ['Theorists chose what data to collect and how to interpret them, which are personal decisions', 'Theories reflect their authors\u2019 backgrounds and points of view', 'Usefulness does not depend on common sense or agreement with other theories', 'Usefulness depends on generating research and explaining observations'], a: 'Deciding what data to collect and how to interpret them is a personal decision, so theories reflect their authors\u2019 backgrounds and points of view. A theory is therefore not judged by common sense or by agreement with other theories. Its usefulness depends on whether it **generates research** and explains observations.' },
    { id: 'e06', sec: 'perspectives', q: 'Explain how the five perspectives in the book differ in their primary assumptions.', points: ['Psychodynamic: first five years and the unconscious', 'Humanistic-Existential: meaning, growth, freedom, anxiety, death', 'Dispositional: traits and five dimensions', 'Biological-Evolutionary: genes, brain, natural and sexual selection', 'Learning-Cognitive: conditions, consequences, observation, self-efficacy, constructs'], a: 'The Psychodynamic perspective stresses the first five years of life and the unconscious. The Humanistic-Existential perspective stresses meaning, growth, freedom, anxiety and death. The Dispositional perspective focuses on traits, the Biological-Evolutionary perspective on genes, the brain and natural and sexual selection, and the Learning-Cognitive perspective on conditions, consequences, observation, self-efficacy and constructs.' },
    { id: 'e07', sec: 'theorists', q: 'Explain why a theorist\u2019s personality matters, yet a theory must still be judged on objective criteria.', points: ['Psychology of science studies how scientists\u2019 personalities shape their theories', 'Quantitative versus clinical/qualitative camps', 'Science as process may be personal', 'Science as product is judged on objective criteria'], a: 'The psychology of science studies how scientists\u2019 personalities shape their theories, and the book notes a split between the quantitative camp (behaviorist, social learning, trait) and the clinical or qualitative camp (psychoanalytic, humanistic, existential). The **process** of building a theory may be personal, but the **product** is judged on objective criteria. A theorist\u2019s personality should not be the sole determinant of the theory, and your choice of theory should not rest only on your own values.' },
    { id: 'e08', sec: 'useful', q: 'Explain the six criteria of a useful theory and why generating research is considered the most important.', points: ['Generates research, is falsifiable, organizes data, guides action, is internally consistent, is parsimonious', 'Theory and research form a cycle', 'Generating research includes descriptive research and hypothesis testing', 'A theory that can explain everything explains nothing'], a: 'A useful theory generates research, is falsifiable, organizes data, guides action, is internally consistent and is parsimonious. Generating research is the most important because theory and research feed each other in a cycle, through both descriptive research and hypothesis testing. A theory that interprets every result as support is not falsifiable: a theory that can explain everything explains nothing.' },
    { id: 'e09', sec: 'research', q: 'Explain the difference between reliability and validity, and describe the kinds of validity the chapter names.', points: ['Reliability is consistency; validity is accuracy', 'A reliable measure is not automatically valid', 'Construct validity: convergent, divergent, discriminant', 'Predictive validity predicts future behavior and is the ultimate value'], a: 'Reliability means consistency of results, while validity means the instrument measures what it is supposed to measure, so a reliable test is not automatically valid. Construct validity includes convergent, divergent and discriminant validity. **Predictive validity**, the ability to predict future behavior, is the ultimate test of a measure\u2019s value.' }
  ],

  /* ===== Discussion questions (resident-led teaching) ===== */
  discuss: [
    { id: 'g01', q: 'Freud built his theory mostly on clinical observation. What can a clinical observer see that a controlled study might miss, and what might be lost?', hint: 'The chapter says Freud listened to patients and that theories later came to rest more on scientific observation, though the book treats both clinical and scientific observation as valid foundations.' },
    { id: 'g02', q: 'Choose a patient you have seen and apply the book\u2019s definition of personality: which parts are traits, and which are characteristics?', hint: 'Personality is a pattern of relatively permanent traits and unique characteristics (temperament, physique, intelligence), giving consistency and individuality.' },
    { id: 'g03', q: 'Take a popular claim about people and decide whether it is a theory, a hypothesis, a philosophy or a taxonomy. What would turn it into a testable hypothesis?', hint: 'Philosophy deals with oughts and shoulds, a hypothesis is narrow and directly testable, and a taxonomy becomes a theory once it generates hypotheses.' },
    { id: 'g04', q: 'Should a resident pick one perspective to practise from, or draw on several? Compare two perspectives on the same case.', hint: 'The book is organized around five perspectives, each with different primary assumptions, and the differences between theories are philosophical and deep-seated, not just terminology.' },
    { id: 'g05', q: 'Critique a theory you know using the six criteria: where is it strongest, and where would it be hardest to falsify?', hint: 'The six criteria are generating research (the most important), falsifiability, organizing data, guiding action, internal consistency and parsimony, and a theory that explains everything explains nothing.' },
    { id: 'g06', q: 'Where would you place yourself on the six dimensions of a concept of humanity, and how might that colour the theories you find attractive?', hint: 'The six dimensions are determinism versus free choice, pessimism versus optimism, causality versus teleology, conscious versus unconscious, biological versus social, and uniqueness versus similarities, and the process of theory building may reflect the theorist\u2019s personal characteristics.' }
  ],

  /* ===== Look-alikes ===== */
  lookalikes: [
    { id: 'relatives', title: 'Theory vs. its relatives', items: [
      { name: 'Philosophy', d: 'Broadest. Pursues wisdom by reasoning; deals with **oughts and shoulds** (values).', key: 'Values, not if-then' },
      { name: 'Speculation', d: 'A cornerstone of theory building, but alone it is armchair thinking cut off from observation.', key: 'No data tie' },
      { name: 'Theory', d: 'Set of related assumptions \u2192 deductive reasoning \u2192 testable hypotheses. Too general to test directly.', key: 'Generates hypotheses' },
      { name: 'Hypothesis', d: 'Narrower; an educated guess specific enough to be tested.', key: 'Directly testable' },
      { name: 'Taxonomy', d: 'Classification by natural relationships; becomes a theory once it generates hypotheses (Big Five).', key: 'Classifies only' }
    ], tell: 'Ask: does it say what *ought* to be (philosophy), merely classify (taxonomy), make one specific prediction (hypothesis), or generate many testable predictions from related assumptions (theory)?' },
    { id: 'reasoning', title: 'Deductive vs. inductive reasoning', items: [
      { name: 'Deductive', d: 'General \u2192 specific: derive a testable hypothesis from the theory.', key: 'Theory \u2192 hypothesis' },
      { name: 'Inductive', d: 'Specific \u2192 general: alter the theory to reflect the results.', key: 'Results \u2192 theory' }
    ], tell: 'Follow the arrow: down from theory to prediction is deductive; up from data to theory is inductive.' },
    { id: 'research-kinds', title: 'Descriptive research vs. hypothesis testing', items: [
      { name: 'Descriptive research', d: 'Measures, labels and categorizes the units of a theory; builds and expands it.', key: 'Builds blocks' },
      { name: 'Hypothesis testing', d: 'Tests predictions deduced from the theory; indirect verification of its usefulness.', key: 'Tests predictions' }
    ], tell: 'Is the study counting and naming things (descriptive) or checking a prediction (hypothesis testing)?' },
    { id: 'falsifiable', title: 'Falsifiable vs. false', items: [
      { name: 'Falsifiable', d: 'Precise enough that research **could** fail to support it.', key: 'Could be wrong' },
      { name: 'False', d: 'Shown to be wrong by evidence.', key: 'Is wrong' },
      { name: 'Unfalsifiable', d: 'Any result counts as support (\u201cexplains everything\u201d), so it is not useful.', key: 'Can\u2019t be wrong' }
    ], tell: 'A falsifiable theory is precise enough to suggest research that may support or fail to support it; that makes it accountable to results.' },
    { id: 'causality', title: 'Causality vs. teleology vs. determinism', items: [
      { name: 'Causality', d: 'Behavior explained by **past** experiences.', key: 'Past' },
      { name: 'Teleology', d: 'Behavior explained by **future** goals or purposes.', key: 'Future' },
      { name: 'Determinism', d: 'Behavior governed by forces beyond the person\u2019s control (vs. free choice). A separate dimension.', key: 'Control' }
    ], tell: 'Causality/teleology is about the **time direction** of the explanation (past vs. future); determinism/free choice is about **control**. The book treats them as separate dimensions.' },
    { id: 'rel-val', title: 'Reliability vs. validity', items: [
      { name: 'Reliability', d: 'Consistency of results.', key: 'Same answer again' },
      { name: 'Validity', d: 'Measures what it is supposed to; accuracy.', key: 'Right answer' }
    ], tell: 'An inventory can be reliable (consistent) yet still lack validity (accuracy).' },
    { id: 'validity-types', title: 'Convergent vs. divergent vs. discriminant vs. predictive validity', items: [
      { name: 'Convergent', d: 'Correlates **highly** with valid measures of the **same** construct.', key: 'Agrees with twins' },
      { name: 'Divergent', d: 'Low or no correlation with measures of **different** constructs.', key: 'Ignores strangers' },
      { name: 'Discriminant', d: 'Separates **two groups** known to differ.', key: 'Known groups' },
      { name: 'Predictive', d: 'Correlates with **future** behavior.', key: 'Future' }
    ], tell: 'Same construct \u2192 convergent. Different construct \u2192 divergent. Two known groups \u2192 discriminant. Later behavior \u2192 predictive. The first three are kinds of construct validity.' },
    { id: 'traits-chars', title: 'Traits vs. characteristics', items: [
      { name: 'Traits', d: 'Relatively permanent; explain differences, consistency over time, stability across situations; can be unique, group-shared or species-wide.', key: 'Dispositions' },
      { name: 'Characteristics', d: 'Unique qualities such as temperament, physique, intelligence.', key: 'Qualities' }
    ], tell: 'Both are in the definition of personality: a pattern of traits **and** unique characteristics.' },
    { id: 'process-product', title: 'Science as process vs. product', items: [
      { name: 'Process', d: 'How the theory was made; may reflect the scientist\u2019s personality.', key: 'Personal' },
      { name: 'Product', d: 'The theory itself; judged on objective criteria.', key: 'Objective' }
    ], tell: 'Know the biography, but critique the theory on the six criteria.' }
  ],

  /* ===== Mini-trainers (drills). Items marked original:true are written for this app; others use the book's own examples. ===== */
  drills: [
    { id: 'criterion', title: 'Which criterion?', intro: 'Each statement describes a strength or weakness. Pick the criterion of a useful theory it is about.', options: ['Generates research', 'Is falsifiable', 'Organizes data', 'Guides action', 'Is internally consistent', 'Is parsimonious'], items: [
      { id: 'd1-1', s: 'The theory of motion predicted another planet beyond Uranus, and Neptune was found.', a: 0, why: 'It pointed the way to new research.' },
      { id: 'd1-2', s: 'Whether the study supports or contradicts the theory, its followers say the result confirms it.', a: 1, why: 'Both outcomes count as support, so it cannot be falsified.' },
      { id: 'd1-3', s: 'A therapist uses the theory to decide what to do with a new patient in an if-then way.', a: 3, why: 'Guiding the practitioner is the fourth criterion.' },
      { id: 'd1-4', s: 'The same term means one thing in Chapter 3 of a theorist\u2019s work and something else in Chapter 7.', a: 4, why: 'Consistent use of language is part of internal consistency.', original: true },
      { id: 'd1-5', s: 'Two theories explain the findings equally well, but one needs half as many concepts.', a: 5, why: 'Law of parsimony.', original: true },
      { id: 'd1-6', s: 'Dozens of isolated findings on shyness finally make sense once fitted into one framework.', a: 2, why: 'Integrating findings into a meaningful arrangement.', original: true },
      { id: 'd1-7', s: 'Researchers create scales to measure and label the units the theory proposes.', a: 0, why: 'Descriptive research is one of the two kinds of research a theory generates.', original: true },
      { id: 'd1-8', s: 'The theory\u2019s ideas are used in law, theology and popular writing.', a: 3, why: 'Influence on other disciplines falls under guiding action (e.g. Freud and recovered memories, Jung and Joseph Campbell).' },
      { id: 'd1-9', s: 'Extravert is defined as anyone scoring above a set cut-off on an inventory.', a: 4, why: 'Operational definitions are part of internal consistency.' },
      { id: 'd1-10', s: 'The theory says hidden hate may appear as excessive love, so no behavior could contradict it.', a: 1, why: 'Unobservable transformations make it nearly impossible to verify or falsify.' }
    ] },
    { id: 'relative', title: 'Theory or relative?', intro: 'Classify each statement.', options: ['Philosophy', 'Speculation', 'Theory', 'Hypothesis', 'Taxonomy'], items: [
      { id: 'd2-1', s: 'People ought to forgive those who wrong them.', a: 0, why: 'An ought: values belong to philosophy.', original: true },
      { id: 'd2-2', s: 'Students who score high on the new extraversion scale will speak more often in a 30-minute group discussion.', a: 3, why: 'A specific, testable prediction.', original: true },
      { id: 'd2-3', s: 'People can be sorted into five broad trait groups.', a: 4, why: 'Classification by natural relationships (the Big Five began this way).' },
      { id: 'd2-4', s: 'A set of related assumptions about anxiety from which researchers derive many testable predictions.', a: 2, why: 'Related assumptions + deduction + testable hypotheses.', original: true },
      { id: 'd2-5', s: 'An author sitting at home, with no observations, muses that all humor hides sadness.', a: 1, why: 'Armchair speculation not tied to data.', original: true },
      { id: 'd2-6', s: 'Great art is art that elevates the human spirit.', a: 0, why: 'The book says there are no theories on what constitutes great art; that is a value question.' },
      { id: 'd2-7', s: 'If children are raised in total isolation, then they will not develop human language.', a: 2, why: 'The book\u2019s example of a theory\u2019s if-then statement, which says nothing about the morality of such child rearing.' }
    ] },
    { id: 'pole', title: 'Which pole?', intro: 'Each statement expresses one pole of a concept-of-humanity dimension. Pick the pole.', options: ['Determinism', 'Free choice', 'Pessimism', 'Optimism', 'Causality', 'Teleology', 'Conscious', 'Unconscious', 'Biological', 'Social', 'Uniqueness', 'Similarities'], grid: true, items: [
      { id: 'd3-1', s: 'She studies medicine because of the psychiatrist she hopes to become.', a: 5, why: 'Explained by a future goal.', original: true },
      { id: 'd3-2', s: 'She startles at raised voices because of what happened to her in childhood.', a: 4, why: 'Explained by past experience.', original: true },
      { id: 'd3-3', s: 'People rarely know the real reasons for what they do.', a: 7, why: 'Driven by forces outside awareness.', original: true },
      { id: 'd3-4', s: 'Personality research should find the traits all people share.', a: 11, why: 'Emphasis on common characteristics.', original: true },
      { id: 'd3-5', s: 'Each person must be studied as a one-of-a-kind individual.', a: 10, why: 'Emphasis on individuality.', original: true },
      { id: 'd3-6', s: 'Whatever happened to you, you can decide who you will be.', a: 1, why: 'People can choose to be what they wish to be.', original: true },
      { id: 'd3-7', s: 'Temperament is largely inherited.', a: 8, why: 'Heredity, the specific form of the biological pole.', original: true },
      { id: 'd3-8', s: 'Most people can grow into healthy, fully functioning human beings.', a: 3, why: 'Optimism about change and growth.' },
      { id: 'd3-9', s: 'Our personalities are formed mainly by our relationships with others.', a: 9, why: 'Social influences.', original: true },
      { id: 'd3-10', s: 'People are doomed to conflicted, troubled lives.', a: 2, why: 'Pessimism.' },
      { id: 'd3-11', s: 'Behavior is controlled by forces people cannot control.', a: 0, why: 'Determinism.' },
      { id: 'd3-12', s: 'People usually know what they are doing and why.', a: 6, why: 'Conscious determinants.' }
    ] },
    { id: 'validity', title: 'Which validity?', intro: 'A new \u201cSociability Scale\u201d is being evaluated. Which property does each finding show?', options: ['Reliability', 'Convergent validity', 'Divergent validity', 'Discriminant validity', 'Predictive validity'], items: [
      { id: 'd4-1', s: 'People score about the same when retested two weeks later.', a: 0, why: 'Consistency of results.', original: true },
      { id: 'd4-2', s: 'Scores correlate highly with an established extraversion inventory.', a: 1, why: 'Converges with a valid measure of the same construct.', original: true },
      { id: 'd4-3', s: 'Scores barely correlate with an honesty questionnaire.', a: 2, why: 'Does not correlate with a different construct.', original: true },
      { id: 'd4-4', s: 'Members of a debate club score higher than members of a solo-hiking club.', a: 3, why: 'Separates two groups known to differ.', original: true },
      { id: 'd4-5', s: 'High scorers attend more social events over the following year.', a: 4, why: 'Predicts future behavior.', original: true },
      { id: 'd4-6', s: 'Scores show no relationship with a social-desirability scale.', a: 2, why: 'The book\u2019s example: extraversion should not correlate highly with social desirability.' }
    ] },
    { id: 'perspective', title: 'Which perspective?', intro: 'Pick the perspective (Table 1.1) that each idea or theorist belongs to.', options: ['Psychodynamic', 'Humanistic-Existential', 'Dispositional', 'Biological-Evolutionary', 'Learning-(Social) Cognitive'], from: 'match' }
  ],

  /* ===== "Whose concept / which perspective?" match pool (from Table 1.1). group: 'perspective' answers are perspective names. ===== */
  match: [
    { cue: 'Unconscious', a: 'Psychodynamic', group: 'perspective' },
    { cue: 'Early recollections', a: 'Psychodynamic', group: 'perspective' },
    { cue: 'Collective unconscious', a: 'Psychodynamic', group: 'perspective' },
    { cue: 'Archetypes', a: 'Psychodynamic', group: 'perspective' },
    { cue: 'Object relations', a: 'Psychodynamic', group: 'perspective' },
    { cue: 'Identity crises', a: 'Psychodynamic', group: 'perspective' },
    { cue: 'Relatedness', a: 'Psychodynamic', group: 'perspective' },
    { cue: 'Meaningful life, well-being and growth', a: 'Humanistic-Existential', group: 'perspective' },
    { cue: 'Freedom of choice, response to anxiety, awareness of death', a: 'Humanistic-Existential', group: 'perspective' },
    { cue: 'Traits', a: 'Dispositional', group: 'perspective' },
    { cue: 'Five trait dimensions', a: 'Dispositional', group: 'perspective' },
    { cue: 'Brain structures, neurochemicals and genes', a: 'Biological-Evolutionary', group: 'perspective' },
    { cue: 'Adaptive mechanisms', a: 'Biological-Evolutionary', group: 'perspective' },
    { cue: 'Conditioned responses', a: 'Learning-(Social) Cognitive', group: 'perspective' },
    { cue: 'Shaping and reinforcement', a: 'Learning-(Social) Cognitive', group: 'perspective' },
    { cue: 'Observational learning and modeling', a: 'Learning-(Social) Cognitive', group: 'perspective' },
    { cue: 'Self-efficacy', a: 'Learning-(Social) Cognitive', group: 'perspective' },
    { cue: 'Cognitive-affective units', a: 'Learning-(Social) Cognitive', group: 'perspective' },
    { cue: 'Constructs', a: 'Learning-(Social) Cognitive', group: 'perspective' },
    { cue: 'Freud', a: 'Psychodynamic', group: 'perspective', who: true },
    { cue: 'Adler', a: 'Psychodynamic', group: 'perspective', who: true },
    { cue: 'Jung', a: 'Psychodynamic', group: 'perspective', who: true },
    { cue: 'Klein', a: 'Psychodynamic', group: 'perspective', who: true },
    { cue: 'Horney', a: 'Psychodynamic', group: 'perspective', who: true },
    { cue: 'Erikson', a: 'Psychodynamic', group: 'perspective', who: true },
    { cue: 'Fromm', a: 'Psychodynamic', group: 'perspective', who: true },
    { cue: 'Maslow', a: 'Humanistic-Existential', group: 'perspective', who: true },
    { cue: 'Rogers', a: 'Humanistic-Existential', group: 'perspective', who: true },
    { cue: 'May', a: 'Humanistic-Existential', group: 'perspective', who: true },
    { cue: 'Allport', a: 'Dispositional', group: 'perspective', who: true },
    { cue: 'McCrae & Costa', a: 'Dispositional', group: 'perspective', who: true },
    { cue: 'Eysenck', a: 'Biological-Evolutionary', group: 'perspective', who: true },
    { cue: 'Buss', a: 'Biological-Evolutionary', group: 'perspective', who: true },
    { cue: 'Skinner', a: 'Learning-(Social) Cognitive', group: 'perspective', who: true },
    { cue: 'Bandura', a: 'Learning-(Social) Cognitive', group: 'perspective', who: true },
    { cue: 'Rotter', a: 'Learning-(Social) Cognitive', group: 'perspective', who: true },
    { cue: 'Mischel', a: 'Learning-(Social) Cognitive', group: 'perspective', who: true },
    { cue: 'Kelly', a: 'Learning-(Social) Cognitive', group: 'perspective', who: true }
  ],

  /* ===== Case lens: ORIGINAL practice cases written for this app (labeled in the UI). Model answers apply the book's concepts. ===== */
  cases: [
    { id: 'five-lenses', original: true, title: 'One patient, five lenses',
      vignette: 'Ramon, 34, a call-center team leader, comes to the OPD after his third panic attack this month. He was promoted six months ago. He says he has \u201calways been the nervous type,\u201d like his father. Since the promotion he avoids meetings with his manager and has stopped playing basketball with friends. He says, \u201cI don\u2019t know who I am anymore if I fail at this job.\u201d His mother was strict and demanding; he remembers trying hard to be the perfect son.',
      task: 'For each of the five perspectives in Table 1.1, what would a theorist from that perspective pay most attention to?',
      lenses: [
        { p: 'Psychodynamic', a: 'Early childhood and his relationship with his parents (the strict, demanding mother; striving to be the perfect son), unconscious conflicts behind the panic, and how he moves toward, against or away from others (avoiding his manager).' },
        { p: 'Humanistic-Existential', a: 'His search for meaning and identity (\u201cI don\u2019t know who I am\u201d), his potential for growth, his freedom to choose, and how anxiety about failure is part of the human condition that could foster growth.' },
        { p: 'Dispositional', a: 'His long-standing, consistent tendency to be anxious (\u201calways the nervous type\u201d), a trait shown across time and situations.' },
        { p: 'Biological-Evolutionary', a: 'Inherited temperament (\u201clike his father\u201d), the brain systems and neurochemistry behind panic, and how nature and the new environment interact.' },
        { p: 'Learning-(Social) Cognitive', a: 'The conditions and consequences maintaining the behavior (avoidance reduces anxiety and so is reinforced), what he has learned by watching others, his self-efficacy for the new role, and how he construes himself (\u201cif I fail, I am nothing\u201d).' }
      ],
      pearl: 'None of these is \u201cthe\u201d answer. The book\u2019s point: each perspective makes different assumptions and focuses on different aspects of behavior.' },
    { id: 'if-then', original: true, title: 'Write the if-then',
      vignette: 'Liza, 22, a nursing student, says she feels empty and keeps doing what others expect of her. She was referred by her clinical instructor.',
      task: 'Following the book\u2019s Freudian vs. Rogerian example, write how each therapist would answer \u201cHow can I best help her?\u201d in if-then form.',
      lenses: [
        { p: 'Freudian (psychoanalytic)', a: 'If her difficulties come from childhood conflicts that have become unconscious, then I can help best by uncovering those repressions and letting her relive the experiences without the conflict.' },
        { p: 'Rogerian (person-centered)', a: 'If people grow psychologically when they receive empathy, unconditional positive regard and a congruent therapist, then I can help best by providing an accepting, nonthreatening atmosphere.' }
      ],
      pearl: 'Same if-then structure, opposite courses of action: this is what \u201cguides action\u201d means. You will meet both theories in full in Chapters 2 and 10.' },
    { id: 'evaluate', original: true, title: 'Critique a colleague\u2019s theory',
      vignette: 'A colleague proposes the \u201cHidden Wound Theory\u201d: every adult symptom comes from a forgotten childhood wound. If a patient remembers a wound, that confirms it; if the patient remembers none, the wound is \u201cdeeply repressed,\u201d which also confirms it. He uses \u201cwound\u201d to mean both a real event and a feeling. He has published many case stories but no studies.',
      task: 'Rate the theory on the six criteria of a useful theory.',
      lenses: [
        { p: 'Generates research', a: 'Low: case stories only, no descriptive research or hypothesis testing.' },
        { p: 'Is falsifiable', a: 'Very low: both remembering and not remembering count as support. \u201cA theory that can explain everything explains nothing.\u201d' },
        { p: 'Organizes data', a: 'Only loose organization: it fits every case into one story, but because nothing can contradict it, it does not integrate findings in a way that can be checked.' },
        { p: 'Guides action', a: 'Gives some direction (search for the wound), but no way to tell whether the search is working.' },
        { p: 'Is internally consistent', a: 'Low: \u201cwound\u201d means two different things, and nothing is operationally defined.' },
        { p: 'Is parsimonious', a: 'Simple on the surface, but parsimony only decides between theories that are otherwise equal.' }
      ],
      pearl: 'This is how every Critique section in the book works. From Chapter 2 on, compare your ratings with Feist\u2019s on the Scorecard.' }
  ],

  /* ===== Diagrams: tappable boxes (x,y = centre in the viewBox) ===== */
  diagrams: [
    { id: 'cycle', title: 'Theory and research feed each other', src: 'After Figure 1.1', w: 380, h: 350, nodes: [
      { id: 'theory', x: 190, y: 45, w: 130, label: 'Theory', tone: 'a', text: 'A set of related assumptions. It **generates hypotheses** and **gives meaning to data**. When it stops doing either, it is set aside for a more useful theory.' },
      { id: 'hyp', x: 300, y: 175, w: 130, label: 'Hypothesis', tone: 'b', text: 'Deduced from the theory (general \u2192 specific). Specific enough to be tested.' },
      { id: 'research', x: 190, y: 305, w: 130, label: 'Research', tone: 'c', text: 'Tests the hypothesis. A useful theory generates **descriptive research** and **hypothesis testing**.' },
      { id: 'data', x: 80, y: 175, w: 130, label: 'Research data', tone: 'd', text: 'Results flow back and **reshape the theory** (inductive reasoning, specific \u2192 general). New hypotheses follow, and the cycle continues as long as the theory is useful.' }
    ], edges: [
      { from: 'theory', to: 'hyp', label: 'generates', bend: 18 },
      { from: 'hyp', to: 'research', label: 'tested by', bend: 18 },
      { from: 'research', to: 'data', label: 'yields', bend: 18 },
      { from: 'data', to: 'theory', label: 'reshape', bend: 28 },
      { from: 'theory', to: 'data', label: 'gives meaning', bend: 70, dash: true }
    ] },
    { id: 'relatives', title: 'Theory and its relatives', src: 'Pages 5\u20137', w: 380, h: 420, nodes: [
      { id: 'phil', x: 190, y: 42, w: 240, label: 'Philosophy', tone: 'd', text: 'Much **broader**: love of wisdom pursued by reasoning, not controlled studies. Deals with **oughts and shoulds**. Theory is closest to its branch **epistemology**.' },
      { id: 'theory', x: 190, y: 250, w: 130, label: 'Theory', tone: 'a', text: 'Related assumptions \u2192 deductive reasoning \u2192 testable hypotheses. If-then statements, without judging outcomes as good or bad.' },
      { id: 'spec', x: 66, y: 140, w: 112, label: 'Speculation', tone: 'b', text: 'One of the two **cornerstones** of theory building (with empirical observation); must not run ahead of controlled observation.' },
      { id: 'tax', x: 314, y: 140, w: 112, label: 'Taxonomy', tone: 'c', text: 'Classification by natural relationships. Not a theory, but it **can become one** when it generates hypotheses and explains findings (the Big Five).' },
      { id: 'hyp', x: 190, y: 378, w: 150, label: 'Hypothesis', tone: 'b', text: '**Narrower**: an educated guess specific enough to test. One theory can generate thousands.' }
    ], edges: [
      { from: 'phil', to: 'theory', label: 'broader than', dash: true },
      { from: 'spec', to: 'theory' },
      { from: 'tax', to: 'theory', label: 'can become', dash: true },
      { from: 'theory', to: 'hyp', label: 'deductive', bend: 26 },
      { from: 'hyp', to: 'theory', label: 'inductive', bend: 26 }
    ] },
    { id: 'perspectives', title: 'Five perspectives', src: 'Table 1.1', w: 380, h: 360, nodes: [
      { id: 'pd', x: 100, y: 50, w: 160, h: 60, label: 'Psychodynamic\nPart II', tone: 'a', text: 'First 5 years; unconscious forces; neurosis from unhealthy moving toward, against or away from others. **Freud, Adler, Jung, Klein, Horney, Erikson, Fromm.**' },
      { id: 'hu', x: 280, y: 50, w: 160, h: 60, label: 'Humanistic-\nExistential \u00b7 III', tone: 'b', text: 'Meaningful, happy lives; growth and health; freedom of choice, response to anxiety, awareness of death. **Maslow, Rogers, May.**' },
      { id: 'di', x: 100, y: 170, w: 160, h: 60, label: 'Dispositional\nPart IV', tone: 'c', text: 'Unique, consistent traits; five trait dimensions. **Allport, McCrae & Costa.**' },
      { id: 'bi', x: 280, y: 170, w: 160, h: 60, label: 'Biological-\nEvolutionary \u00b7 V', tone: 'd', text: 'Genes, brain structures and neurochemistry; evolution by natural and sexual selection; always nature \u00d7 nurture. **Eysenck, Buss.**' },
      { id: 'le', x: 190, y: 295, w: 220, h: 60, label: 'Learning-(Social)\nCognitive \u00b7 Part VI', tone: 'e', text: 'Conditions and consequences; observational learning; self-efficacy; cognitive constructs. **Skinner, Bandura, Rotter, Mischel, Kelly.**' }
    ], edges: [] },
    { id: 'validity', title: 'Reliability and validity', src: 'Pages 16\u201317', w: 400, h: 390, nodes: [
      { id: 'inst', x: 200, y: 40, w: 180, label: 'Personality inventory', tone: 'd', text: 'Assessment tools must be both **reliable** and **valid** to be useful.' },
      { id: 'rel', x: 100, y: 135, w: 150, label: 'Reliability', tone: 'b', text: 'Yields **consistent** results. Reliable does not mean valid.' },
      { id: 'val', x: 300, y: 135, w: 150, label: 'Validity', tone: 'a', text: 'Measures **what it is supposed to measure**; accuracy. Two kinds matter most here: construct and predictive.' },
      { id: 'con', x: 135, y: 240, w: 160, label: 'Construct validity', tone: 'a', text: 'Measures a **hypothetical construct** (extraversion, intelligence\u2026), which has no physical existence but should relate to behavior.' },
      { id: 'pre', x: 320, y: 240, w: 150, label: 'Predictive validity', tone: 'c', text: 'Predicts **future behavior** (e.g. later smoking, test performance, risk taking). The ultimate value of an instrument.' },
      { id: 'cv', x: 68, y: 345, w: 122, label: 'Convergent', tone: 'e', text: 'Correlates **highly** with other valid measures of the **same** construct.' },
      { id: 'dv', x: 200, y: 345, w: 122, label: 'Divergent', tone: 'e', text: '**Low** correlation with measures of **different** constructs (e.g. social desirability, honesty, self-esteem).' },
      { id: 'dc', x: 332, y: 345, w: 122, label: 'Discriminant', tone: 'e', text: 'Separates **two groups known to differ** (known extraverts score higher than known introverts).' }
    ], edges: [
      { from: 'inst', to: 'rel' }, { from: 'inst', to: 'val' }, { from: 'val', to: 'con' }, { from: 'val', to: 'pre' },
      { from: 'con', to: 'cv' }, { from: 'con', to: 'dv' }, { from: 'con', to: 'dc' }
    ] }
  ],

  /* Theorist chapters will also carry:
     theorist: { name, born, died, place, timeline:[{y, t}], influences:[...], school }
     humanity: { det: { v: -2..2, why }, opt: …, tel: …, unc: …, soc: …, uni: … }
     scorecard: { research: { r: 'high', why }, falsifiable: …, organizes: …, guides: …, consistent: …, parsimonious: … }
     match: [{ cue: 'concept', a: 'Theorist', group: 'theorist' }] */
  theorist: null,
  humanity: null,
  scorecard: null
};
