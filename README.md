# Personality Theories Trainer

Chapter-by-chapter study companion for Feist, Feist & Roberts' Theories of Personality (10th ed.) — summaries, flashcards, quizzes and theorist comparisons for psychiatry residents. It runs entirely in the browser, works offline after the first visit, and can be installed on phones and desktops.

**Live site:** https://isaymotion.github.io/personality/ (repo `isaymotion/personality`)

**All 19 chapters are ready** (added one at a time, December 2026).

## Features

**For each chapter** (`#/ch/N`, with a tool bar)
- **Read**: a **Jump to a section** list (beside the text with scroll-spy on landscape screens from 1000 px, a sticky drop-down on phones and upright tablets; Aa > Section list switches between the two; the chapter tools and the drop-down hide while you scroll down), section summaries in the book's order, key points, page numbers, mark-as-read progress, and dotted-underlined terms you can tap to see a definition (chapter terms first, then the book glossary).
- **Key terms**: every term used in the chapter with its definition.
- **Flashcards**: spaced repetition (SM-2: Again / Hard / Good / Easy), up to 20 new cards a day.
- **Quiz**: board-style questions with explanations; best score saved, and wrong answers go to "Missed questions".
- **High-yield**, **Look-alikes** (confusable ideas side by side with a rule for telling them apart), **Diagrams** (tap a box to read about it).
- **Mini-trainers**: one-skill drills (Chapter 1: Which criterion?, Theory or relative?, Which pole?, Which validity?, Which perspective?).
- **Case lens**: practice vignettes with a notes box and reveal-by-lens model answers. All cases are original practice material, labeled as such.
- **Theorist** card (from Chapter 2): biography timeline and influences.
- **Explain it**: open questions to answer aloud, with a model answer, a checklist of points and self-rating.
- Under each section in Read: **Bookmark**, **Add note** and **Listen**. At the top of Read: **Listen**, **Present** (full-screen slides with discussion prompts, `#/present/N`) and **Summary sheet** (printable on 2 pages, `#/sheet/N`).
- **Listen** (Read, High-yield and Summary sheet): the player and its tools live in the shared repo [isabella-voice](https://github.com/isaymotion/isabella-voice), the Isabella clips in [isabella-voice-personality](https://github.com/isaymotion/isabella-voice-personality); `js/listen.js` only turns this app's content into text. The device voice is the default. Isabella is opt-in (menu > Read-aloud voice) and streams from the internet. After changing section or high-yield wording, re-record it; until then the device voice reads it. If the shared player cannot load, the older Listen bar in `js/tools.js` is used.
- A missed quiz or exam question links back to its section (`#/ch/N/read/<section id>`).

**Across chapters** (they draw on every chapter)
- **Review**: due and new flashcards from all chapters; **Quiz**: mixed quiz, **Applied questions** (`#/quiz/applied`) and missed-questions retry; **High-yield** for all chapters.
- **Compare**: **Theorists** roster by perspective (Table 1.1); **Humanity compass** (the six dimensions; set your own position, then overlay each theorist's position from the chapter's Concept of Humanity section); **Theory scorecard** (each Critique section's rating on the six criteria); **Match game** (Which perspective?; Whose concept? from Chapter 2); **Look-alikes**.
- **Exam mode** (`#/exam`): timed mixed exam from the chapter quizzes, the applied questions or both, feedback only after submitting, breakdown by chapter, topic and section. **Progress** (`#/progress`): chapter progress, streak, weak areas, exam history. **Study plan** (`#/plan`): target date, finish-by date per chapter, new cards a day. **Notes and bookmarks** (`#/notes`).
- **Applied questions** (`data/applied.js`): 72 original practice questions, four per theorist chapter, that ask which theorist or whose explanation fits. Each item has `original: true`, `kind` (`who`, `scene`, `lens`), `ch` and `sec` (where to re-read), `chs` (the chapter behind each choice) and is stored under `ap/<id>`, apart from the chapter quizzes, so it never changes their scores. Keep ids stable once published.
- **Head-to-head** (`#/versus`), **Stages by age** (`#/stages`), **Influences and timeline** (`#/lineage`) and the **Running case** (`#/case`) are filled by each theorist chapter's `profile`, `stages`, `relations` and `caseLens`.
- **In your other apps**: `BOOK.LINKS` in `data/book.js` maps a chapter to related chapters in Kaplan Study, the DSM-5-TR app, MI Trainer and CBT Trainer; shown at the end of Read.
- **Glossary**: the book's full glossary (460 terms), with a filter and A to Z.
- **How to Use** (menu > How to Use): short guides to each part of the app, with a guided tour on the real screens. The words and steps are in `data/howto.js`; `js/tour.js` is the shared engine and is the same file in every app.
- Standard isaymotion shell: search (`/`), back/forward (`Alt+Left/Right`), Display sheet (text size, theme, colour), What's new, backup export/import/undo, offline copy, installable.

## Content rules

Study content comes only from the book, except the death years of Bandura (2021) and Mischel (2018), which are marked `diedOutside: true` and labelled in the app. Items marked `original: true` in the data (some drill items, all Case lens cases and all applied questions) are written for this app to practise the book's concepts, and the app labels them.

## Adding the next chapter

1. Create `data/chNN.js` following `data/ch01.js` (`sections`, `terms`, `hy`, `cards` and `quiz` each with a `sec` section id, `explain`, `discuss`, `lookalikes`, `drills`, `match`, `cases`, `diagrams`), plus for theorist chapters `theorist`, `profile`, `stages`, `relations`, `caseLens`, `humanity` (`v` from -2 to +2 for each of `det opt tel unc soc uni`, with `why`) and `scorecard` (`r`: very high / high / moderate / low / very low, with `why`; add `implied: true` when the book gives no rating word). Keep ids stable once published.
2. Add `<script src="data/chNN.js"></script>` in `index.html` after `data/ch01.js`, add it to `CORE` in `sw.js`, and set the chapter's `status: 'ready'` in `data/book.js`.
3. Add a What's new entry, bump the version (below), and run `make_offline_list.py`.

## Publish on GitHub Pages

1. Upload all files in this folder to `isaymotion/personality`, keeping the folder structure.
2. In the repository, open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. After a minute the site is live at `https://isaymotion.github.io/personality/`.
5. On a phone, open that link, then use **Add to Home Screen** (iPhone Safari) or **Install app** (Android Chrome).

There is no build step and no dependencies. To preview locally, run `python3 -m http.server` in this folder and visit `http://localhost:8000`.

## Shared data, languages and other apps

- `data/hospital.js` defines `window.HOSPITAL` (hospital name, program, province, posts, year levels, form prefix). It is shared across the apps: edit it in one place and copy the file to the others instead of hardcoding these values.
- `data/strings.js` defines `window.STRINGS = { en, tl }` for the shell's own UI text. Use `t('key')` in `js/app.js`; it falls back to English, then to the key. The Tagalog values are a draft until Dr. Navarro reviews them. Add the same key to both languages when you add shell text.
- `window.APP_LINKS` (in `data/app-meta.js`) feeds the "Other apps" menu group. The entry matching this app's own repo slug is skipped, so the same list works in every app. These links never appear in the home tiles, search or tab bar.
- `window.MIGRATE_KEYS` (optional; a commented example is in `data/app-meta.js`) is for a restyled app whose storage prefix changed: at startup each saved key under an old prefix is copied under the new prefix and the old key removed, so saved progress survives.

## Version and What's new

- The app version is a semantic version string (for example `1.0.0`). It lives in `data/app-meta.js` (`version`), in the first entry of `data/changelog.js`, and in `sw.js` (`VERSION`).
- `data/changelog.js` is newest first. Each entry is `{version, date, title, items:[{type, text}]}` where `date` is ISO `YYYY-MM-DD` and `type` is `feature`, `update`, `correction` or `content`. Write plain sentences, sentence-case titles, no emoji, and start an item with the feature name and a colon.
- For every release: add the changelog entry at the top, update `version` in `data/app-meta.js`, set `VERSION` in `sw.js` to the same version (this makes returning users get the new files), and update "Latest version December 2026" in `index.html`, `data/app-meta.js` and this README.
- The unseen badge is keyed on the version string: visitors see a count of entries newer than the last version they opened on the What's new page.
- Storage keys start with `ptt:v1:`, and cache names start with `personality-`. All isaymotion apps share one origin (`isaymotion.github.io`), so keep both unique per app. Do not change them after release, or saved data will be lost.

## Attribution

App created by Isabella Navarro, MD. Latest version December 2026. isaymotion@gmail.com

An independent study aid for psychiatry residents built from Theories of Personality, 10th ed. (Feist, Feist & Roberts). Not affiliated with or endorsed by the author or publisher. Not a substitute for the source book or for clinical judgment.
