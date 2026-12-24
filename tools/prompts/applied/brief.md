# Draft applied practice questions (Personality Theories Trainer 1.23.0)

You write original practice questions for psychiatry residents that compare personality theories across chapters. Source of every fact: the textbook only (Feist, Roberts & Feist, 10th ed.).
- `/tmp/ap/chN.md`: checked section-by-section summary of chapter N (section ids in square brackets). Read it IN FULL for each of your chapters, and read the relevant sections of the rival chapters before you write a rival into a choice or a `why`.
- `/tmp/ap/book.txt`: full book text. Grep it when the summary is not enough, or when a claim about a rival needs checking.
Nothing from outside knowledge, even if true.

## Output
Write JSON to the file named in your task: an array of objects, in the order of your plan table.
`{"id":"6b","kind":"who|scene|lens","ch":6,"sec":"glory","tag":"Tyranny of the should","q":"...","choices":["Horney","Rogers","Freud","Adler"],"chs":[6,10,2,3],"answer":0,"why":"...","risk":"the strongest case for a second answer, and why it fails"}`
- `chs[i]` = chapter of the theorist behind `choices[i]`; four different chapters; `ch` = `chs[answer]`; `sec` = section id of `ch` to re-read. Right answer at a varied index. `risk` is for the reviewer only.
- Names exactly: Freud, Adler, Jung, Klein, Horney, Erikson, Fromm, Maslow, Rogers, May, Allport, McCrae and Costa, Eysenck, Buss, Skinner, Bandura, Rotter, Mischel, Kelly. (Rotter and Mischel are both ch 18: name one man, never both in one item.)
- `tag` = the concept, 2 to 5 words (shown only AFTER answering, so it may name the concept).

## The three kinds
- **who**: a claim, method or assumption described in plain words, 25 to 50 words, ending "Which theorist ...?" Choices = 4 names.
- **scene**: a short original vignette, 35 to 75 words, then a question such as "Whose concept best describes this?" or "Which theorist's account fits best?" Choices = 4 names.
- **lens**: a short vignette, then "How would <theorist> most likely explain this?" (or "Which explanation is <theorist>'s?"). The 4 choices are explanations of the SAME behavior by 4 different theorists, WITHOUT naming them. Each distractor must be a fair statement of that rival's own theory, and must not also be something the asked-about theorist says.

## One right answer: the hard rule
- The stem must contain a discriminating detail that only the right theorist's theory accounts for (origin, mechanism, time of life, or what is explicitly NOT assumed). A theme several theorists share (early childhood, growth, anxiety, freedom, the self, goals, social ties) is never enough alone.
- Rivals should be tempting, chosen from theorists who say something nearby. If a rival's idea truly fits, change the stem, not just the `why`.
- Do not put the theorist's signature term in the stem (no "basic anxiety", "persona", "self-efficacy"): describe it in plain words, so that the reader has to recognise the idea. The `why` then names the term.
- Never ask for "best supported" or "correct" theory. The question is whose idea it is.

## `why`: 35 to 75 words
First: the right theorist's concept and the detail in the stem that shows it. Then: why the ONE OR TWO closest rivals do not fit, in terms the book supports. Keep the book's hedges (tends to, often, usually). End there; no page numbers, no "(Ch. N)" (the app adds the link). Do not mention choices by letter or position.

## Length and style
- The right answer must not stand out by length. For lens items all four choices are 60 to 125 characters, within about 15% of each other, and the right one is the longest in at most one of your six lens items. Same grammar and same tone in all four; no distractor that is silly or extreme ("always", "only") as a giveaway.
- Paraphrase the book. Never 10 or more consecutive words from it. No quotations.
- Plain, natural English. No em dashes. Singular they or varied genders; varied Filipino and other common first names, or roles ("a second-year nurse"). Never "PGY".
- Settings: ward life and staff, students, families, work, sport, hobbies, outpatient talk. No real patients.
- Do NOT use: suicide, self-harm, abuse, violence, weapons, sexual behavior or orientation, eating disorders, weight or looks, substance use, psychosis or unseen people, race or religion as a trait, disasters, death of a child. No diagnosis is given to or implied for the character. Do not reuse the app's existing cases or the book's own examples as if new: invent the situation.
- Buss: an evolved origin is never a justification and never "fixed". Skinner: no inner cause in the right explanation. McCrae and Costa / Eysenck: traits describe tendencies, not verdicts on a person.

## Before you hand back
Run a script that checks: valid JSON, 4 unique choices, 4 different `chs`, `ch==chs[answer]`, `sec` exists in `/tmp/ap/chN.md`, lens lengths, no em dash. Then reread every item as a skeptical examiner who wants to argue for a second answer, and fix what you can argue. Reply with only: the file path, and any items you are unsure of with one line each.
