# Personality Theories Trainer — handoff

## 1. Project and audience
- Study web app for Feist, Feist & Roberts, *Theories of Personality*, 10th ed., for incoming psychiatry residents (MMWGH). Built **one chapter per chat**.
- Repo `isaymotion/personality` (lowercase), branch `main` = the published site. Live: https://isaymotion.github.io/personality/ (she must switch on Settings → Pages → main / root if not yet done).
- Tools + this doc: branch `dev-tools` (not published). Project doc copy: `claude/handoff.md`.
- Current version **1.0.1** (Chapter 1 + shell; icon = her pixel-art head/puzzle image).

## 2. Fixed rules
- Load skills `isaymotion-study-app` + `isaymotion-app-design` before building; `study-app-chapter-add` for a new chapter.
- Attribution exactly: `App created by Isabella Navarro, MD. Latest version <Month YYYY>. isaymotion@gmail.com` (only the month changes).
- Storage prefix `ptt:v1:`; cache prefix `personality-`. Never change.
- Content **only from the book**. Items she accepted as original (Case lens vignettes, some drill items) carry `original: true` and show an "Original practice" label. She chose: vignettes = original, labeled.
- Paraphrase; no long verbatim book passages.
- Every publish: bump version in `data/app-meta.js`, `sw.js` VERSION and top of `data/changelog.js` (all equal), run `make_offline_list.py`, `check_sw.py` must PASS.
- Her preference: use Sonnet subagents for simpler tasks (e.g. fact-checking a chapter against the extracted text); Claude keeps design, clinical content decisions and final review.

## 3. Architecture and data formats
Plain HTML/CSS/JS, no build. `index.html`, `css/app.css` (study components at end, tone tokens `--t-a..e`), `js/app.js` (shell + STUDY FEATURES block: VIEWS, CH_VIEW, runner, player, diagrams), `data/book.js`, `data/glossary.js` (460 terms), `data/ch01.js`, `sw.js`, `offline-files.json`, `icons/`.

`data/book.js` → `window.BOOK`: `CHAPTERS[{n, part, title, short, theorist, status:'ready'|'soon'}]`, `PERSPECTIVES` (Table 1.1), `HUMANITY` ids `det opt tel unc soc uni` (left pole = -2, right = +2: Determinism/Free choice, Pessimism/Optimism, Causality/Teleology, Conscious/Unconscious, Biological/Social, Uniqueness/Similarities), `CRITERIA` ids `research falsifiable organizes guides consistent parsimonious`.

`data/chNN.js` → `window.CH[n] = {...}`. Strings support `**bold**`, `*italic*`, `[[term]]` / `[[term|label]]` (tap-to-define; resolved from `terms` then glossary — every [[term]] must resolve).
```js
sections:[{id:'intro', h:'Heading', p:'2–3', body:['para…'], points:['…'], table?:'perspectives', diagram?:'cycle', tool?:'compass'}],
terms:{'deductive reasoning':'…'},            // only terms not in glossary
hy:[{t:'Title', d:'**bold** text'}],
cards:[{id:'c01', tag:'Theory', q:'…', a:'…', why?:'…'}],      // ids stable forever (SRS keys ch1/c01)
quiz:[{id:'q01', tag:'…', q:'…', choices:['a','b','c','d'], answer:1, why:'…'}],
lookalikes:[{id, title, items:[{name, d, key}], tell}],
drills:[{id, title, intro, options:[…], grid?:true, items:[{id:'d1-1', s:'statement', a:2, why, original?:true}]}]   // or from:'match'
match:[{cue:'Striving for superiority', a:'Adler', group:'theorist'}],   // Ch1 used group:'perspective'
cases:[{id, original:true, title, vignette, task, lenses:[{p:'label', a:'model answer'}], pearl}],
diagrams:[{id, title, src, w:380, h:350, nodes:[{id,x,y,w?,h?,label:'Line1\nLine2',tone:'a'..'e',text}], edges:[{from,to,label?,bend?,dash?,both?}]}],
// theorist chapters also:
theorist:{name, born, died, place, school, timeline:[{y:'1856', t:'…'}], influences:['…']},
humanity:{det:{v:-2, why:'…'}, opt:{…}, tel:{…}, unc:{…}, soc:{…}, uni:{…}},
scorecard:{research:{r:'moderate', why:'…'}, falsifiable:{r:'very low', why}, …}   // r: very high|high|moderate|low|very low
```
Ch1 counts: 10 sections, 48 cards, 31 quiz, 18 HY, 9 look-alikes, 5 drills, 3 cases, 4 diagrams.

## 4. Per-chapter recipe
1. Extract text: `tools/extract_chapter.sh BOOK.pdf FIRST LAST /tmp/chN.txt` (PDF pages below). Headings follow Feist's pattern: Overview → Biography → concepts → Applications → Related Research → Critique (ratings on 6 criteria, read the exact words: "very high/high/moderate/low") → Concept of Humanity (placement on 6 dimensions) → Key Terms.
2. Write `data/chNN.js` per schema (theorist, humanity, scorecard, match group 'theorist' ≥15 items, 2–4 diagrams e.g. Freud's levels/provinces, psychosexual stages; drills e.g. "Which defense mechanism?"; 2–3 original cases).
3. Fact-check with a Sonnet subagent against /tmp/chN.txt (report only), apply fixes.
4. Register: `<script src="data/chNN.js">` after previous chapter in `index.html`; add `'./data/chNN.js'` to `CORE` in `sw.js`; `status:'ready'` in `data/book.js`.
5. Changelog entry + version bump (next: **1.1.0** for Ch2), `make_offline_list.py`, `check_sw.py`, `check_design.py --browser`, `tools/qa_test.py` (update ROUTES ch number if needed), term-resolution check (below).
6. Commit + `git -c push.negotiate=true push`. Update this doc's status + next steps (dev-tools and project doc).

PDF page ranges: Ch2 Freud 41–92 · Ch3 Adler 93–127 · Ch4 Jung 128–169 · Ch5 Klein 170–199 · Ch6 Horney 200–226 · Ch7 Erikson 227–262 · Ch8 Fromm 263–291 · Ch9 Maslow 293–329 · Ch10 Rogers 330–365 · Ch11 May 366–397 · Ch12 Allport 399–428 · Ch13 McCrae & Costa 429–455 · Ch14 Eysenck 457–483 · Ch15 Buss 484–515 · Ch16 Skinner 517–554 · Ch17 Bandura 555–589 · Ch18 Rotter & Mischel 590–630 · Ch19 Kelly 631–660 · Glossary 661–675.

## 5. Commands
```sh
git clone https://github.com/isaymotion/personality ~/personality      # after add_repo (push access)
git clone -b dev-tools https://github.com/isaymotion/personality ~/devtools
pip install pymupdf playwright --break-system-packages   # pdftotext is preinstalled
D=$(ls -d /root/.claude/skills/synced/*/isaymotion-app-design)
python3 $D/scripts/make_offline_list.py ~/personality && python3 $D/scripts/check_sw.py ~/personality   # PASS
python3 $D/scripts/check_design.py ~/personality --browser    # "PASS — design contract met"; then rm -rf _qa
APP=~/personality python3 ~/devtools/tools/qa_test.py         # last line "ERRORS none"
APP=~/personality python3 ~/devtools/tools/qa_off.py          # saved / offline load ok / other cache kept
node -e "global.window={};require('./data/chNN.js')"          # syntax check data file
```
Term check: load chNN.js + glossary.js in node, collect `[[…]]` keys, each must exist in `terms` or glossary (lowercase, or minus trailing s / ies→y).

## 6. Status
| Unit | Status |
|---|---|
| Shell, Compare tools, glossary, icon | Done (1.0.1) |
| Ch 1 Introduction | Done |
| Ch 2–19 | Not started (show "Coming soon") |

## 7. Next step
Chapter 2, Freud (PDF 41–92). Files: new `data/ch02.js`; edit `index.html`, `sw.js` (CORE + VERSION personality-1.1.0), `data/book.js` (status ready), `data/app-meta.js` (1.1.0), `data/changelog.js` (1.1.0 entry). First theorist chapter: fills theorist card, compass markers, scorecard column and "Whose concept?" match mode. Critique ratings seen: generates research "about average"(moderate) — confirm all six from text.

## 8. Pitfalls
- Push 403 until the repo is attached with `add_repo` (owner isaymotion, repo personality, access push). Repo name is lowercase.
- GitHub Pages API is blocked by the proxy; she enables Pages herself.
- Python string inserts into ch01.js once dropped the comma before appended array items — always run the node syntax check.
- Playwright: the mobile tab bar hides after scrolling; scroll to top before clicking `#tab-menu`.
- Diagram edge `bend` sign flips with edge direction; check overlaps in a screenshot.
- Quantize icon PNGs (PIL `quantize(256)`) after `make_icons.py` to keep the offline size small.
- Glossary parsing: bold spans inside "(See …)" cross-refs and italic-bold terms (Dasein, Eigenwelt, Mitwelt, Umwelt, Gemeinschaftsgefühl) needed manual fixes; `data/glossary.js` is final, no need to re-run.

## 9. Files to re-attach
- The book PDF `Theories_of_Personality_10th_ed.pdf` — needed for every new chapter. Not stored anywhere (copyrighted).
