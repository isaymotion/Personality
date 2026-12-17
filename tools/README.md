# dev-tools (not published)
Clone this branch next to the app clone. Set APP to the app folder.
- `extract_chapter.sh BOOK.pdf FIRST LAST out.txt` — extract chapter text (never commit output).
- `gloss.py BOOK.pdf out.json` — parsed the book glossary (already done; data/glossary.js is final, plus manual fixes).
- `qa_test.py` — Playwright: every route light/dark at 390px, overflow, JS errors, flashcards, quiz, drill, match, compass, diagram, case notes, search. Env APP, OUT.
- `qa_off.py` — offline copy download, offline load, sibling cache kept. Env APP.
Needs: pip install playwright pymupdf --break-system-packages; poppler pdftotext.
