# dev-tools (not published)
Clone this branch next to the app clone. Set APP to the app folder.
- `extract_chapter.sh BOOK.pdf FIRST LAST out.txt` — extract chapter text (never commit output).
- `gloss.py BOOK.pdf out.json` — parsed the book glossary (already done; data/glossary.js is final, plus manual fixes).
- `qa_test.py` — Playwright: every route light/dark at 390px, overflow, JS errors, flashcards, quiz, drill, match, compass, diagram, case notes, search. Env APP, OUT.
- `qa_off.py` — offline copy download, offline load, sibling cache kept. Env APP.
Needs: pip install playwright pymupdf --break-system-packages; poppler pdftotext.

Added December 2026 (all take APP=<app folder>, optional OUT=<screenshot folder>; each prints `ERRORS none` when clean):
- `qa_tools.py`: study tools flow on Chapter 1 (bookmark, note, deep link, Explain it, exam run and submit, progress, plan, listen bar, presenter keys, summary sheet PDF).
- `qa_views.py`: screenshots of the comparison views (head-to-head, stages, influences, running case, scorecard, compass), a chapter's diagrams and theorist card, Tagalog labels, presenter overflow and summary sheet PDF. The chapter numbers inside (`#/ch/3/...`, `#/present/3`, `#/sheet/3`) point at the newest chapter: update them for each new chapter.
- `qa_jump.py`: Jump to a section on phone, desktop (1440 px) and tablet.
- `applied_check.js <app> [book.txt]`: applied question bank (`data/applied.js`): structure, theorist balance, length giveaways, copied text. `qa_applied.py`: Quiz > Applied, missed list, Exam mode sources, saved chapter scores untouched. `prompts/applied/`: brief, plan tables and fact-check prompt.
