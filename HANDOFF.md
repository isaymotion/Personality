# Personality Theories Trainer — handoff

## 1. Project and audience
- Study web app for Feist, Roberts & Feist, *Theories of Personality*, 10th ed., for incoming psychiatry residents (MMWGH). Built **one chapter per chat**.
- Repo `isaymotion/personality` (lowercase), branch `main` = the published site. Live: https://isaymotion.github.io/personality/
- Tools + this doc: branch `dev-tools` (not published). Project doc copy: `claude/handoff.md`.
- Current version **1.6.0** (Chapters 1–6, study tools, comparison tools, jump to a section, bars that hide on scroll, section list beside the text).

## 2. Fixed rules
- Load skills `isaymotion-study-app` + `isaymotion-app-design` before building; `study-app-chapter-add` for a new chapter.
- Attribution exactly: `App created by Isabella Navarro, MD. Latest version <Month YYYY>. isaymotion@gmail.com` (only the month changes; **January 2027** from the next release if built in January — in `index.html`, `data/app-meta.js`, README).
- Storage prefix `ptt:v1:`; cache prefix `personality-`. Never change.
- Content **only from the book**. Original practice items (cases, some drill items, running-case lens, discussion prompts) carry `original: true` / an "Original practice" or "written for this app" label.
- Paraphrase; no long verbatim book passages.
- Every publish: bump version in `data/app-meta.js`, `sw.js` VERSION and top of `data/changelog.js` (all equal), run `make_offline_list.py`, `check_sw.py` must PASS.
- Her preference: subagents for simpler tasks. What works (Ch2–Ch5): an Opus subagent drafts `chNN.js` from `tools/prompts/draft_chapter.md`; a Sonnet subagent fact-checks from `tools/prompts/factcheck_chapter.md` (report only); Claude reads the Critique and Concept of Humanity itself first, decides relations, stages, case lens and every fact-check point, and reviews the diagram screenshots.

## 3. Architecture and data formats
Plain HTML/CSS/JS, no build. `index.html`, `css/app.css`, `js/tools.js` (loaded BEFORE app.js; defines `window.PTT_TOOLS(api)`), `js/app.js` (shell + STUDY FEATURES; calls `PTT_TOOLS` with an API object and exposes hooks in `EXT`), `data/book.js` (+ `BOOK.LINKS` cross-app links), `data/glossary.js`, `data/strings.js` (en/tl; `nav.<route>`, `nav.g.<group>`, `tab.<tab>` keys are optional per-language labels), `data/chNN.js`, `sw.js`, `offline-files.json`, `icons/`.

**js/tools.js** routes: `#/exam[/run|/result]` `#/progress` `#/plan` `#/explain` `#/notes` `#/present/N[/slide]` `#/sheet/N` `#/versus[/a/b/c]` `#/stages` `#/lineage` `#/case`; chapter tab `#/ch/N/explain`; section deep link `#/ch/N/read/<sec id>`. Storage keys added: stats, days, exams, examOpts, explain, notes, marks, plan, newPerDay, listen. In app.js since 1.4.0: `secNav` (`'bar'` or unset = beside the text).
**Read page layout (1.4.0):** `css/app.css` shows `.jumpnav--side` beside the text at `(min-width:1000px) and (orientation:landscape),(min-width:1280px)` unless `html[data-secnav="bar"]` (Aa > Section list, `secNavSeg()` / `applySecNav()` in app.js; strings `secnav.*`). `.toolbar` and `.jump` slide away on scroll down via the tab bar's `body.tabbar-hidden` class (CSS only; `.jump` stays while its list is open).
**EXT hooks** (app.js → tools.js): verdict, missedLink, answered, active, sec, chActions, afterCh, home, compare, theorist, readEnd.
CSS class names already taken by app.js features: `.stage` (flashcard), `.rate` / `data-rate` (flashcard rating) — tools use `.stg`, `.xrate`, `data-xrate`. Check for clashes before adding classes.

`data/chNN.js` → `window.CH[n] = {...}`. Strings: `**bold**`, `*italic*`, `[[term]]` / `[[term|label]]` (must resolve in `terms` or glossary; use only in sections).
```js
n, title, pages, summary, objectives:[…],
sections:[{id, h, p:'2–3', body:[…], points:[…], table?, diagram?, tool?}],
terms:{…}, hy:[{t,d}],
cards:[{id:'c01', tag, sec:'<section id>', q, a, why?}],
quiz:[{id:'q01', tag, sec, q, choices:[4], answer:0-3, why}],
explain:[{id:'e01', sec, q, points:[…], a}],          // Explain it
discuss:[{id:'g01', q, hint}],                         // presenter discussion slides
lookalikes:[{id,title,items:[{name,d,key}],tell}],
drills:[{id,title,intro,options:[…],grid?,items:[{id:'d1-1',s,a,why,original?}]}],
match:[{cue, a:'Freud', group:'theorist'}],            // Ch1 uses group:'perspective'
cases:[{id, original:true, title, vignette, task, lenses:[{p,a}], pearl}],
diagrams:[{id,title,src,w:380,h:350,nodes:[{id,x,y,w?,h?,label,tone:'a'..'e',text}],edges:[{from,to,label?,bend?,dash?,both?}]}],
// theorist chapters:
theorist:{name, born, died, place, school, timeline:[{y,t}], influences:[…]},
profile:{core, structure, motivation, development, abnormal, therapy, methods, research},   // Head-to-head
stages:{title, note?, items:[{name, age:'book wording', from?, to?, focus, d}]},           // Stages by age; from/to in years, only if the book supports them
relations:[{who, type:'mentor'|'colleague'|'follower'|'broke away'|'influence' (influenced the theorist)|'influenced' (was influenced by the theorist)|'biographer'|'family', d, ch?}],
caseLens:{original:true, a:'formulation of the running patient (Ramon, CH[1].cases "five-lenses")', ask:[…]},
humanity:{det:{v:-2..2, why}, opt, tel, unc, soc, uni},     // negative = left pole
scorecard:{research:{r, why, implied?}, falsifiable, organizes, guides, consistent, parsimonious}  // implied:true when the book gives no rating word
```
Counts — Ch1: 10 sections, 48 cards, 31 quiz, 18 HY, 9 look-alikes, 5 drills, 3 cases, 4 diagrams, 9 explain, 6 discuss. Ch2: 18 sections, 70 cards, 40 quiz, 26 HY, 10 look-alikes, 4 drills, 3 cases, 4 diagrams, 10 explain, 6 discuss, 20 match. Ch3: 17 sections, 60 cards, 36 quiz, 24 HY, 9 look-alikes, 4 drills, 3 cases, 4 diagrams, 10 explain, 6 discuss, 20 match, no `stages`. Ch4: 19 sections, 70 cards, 40 quiz, 26 HY, 10 look-alikes, 4 drills (12 items each), 3 cases, 4 diagrams, 10 explain, 6 discuss, 20 match, 41 terms, 16 relations, `stages` without from/to (order-only row). Ch5: 18 sections, 64 cards, 36 quiz, 25 HY, 10 look-alikes, 4 drills (12 items each), 3 cases, 4 diagrams, 10 explain, 6 discuss, 20 match, 43 terms, 14 relations, `stages` = Klein's two positions without from/to. Ch6: 19 sections, 70 cards, 40 quiz, 25 HY, 10 look-alikes, 4 drills (12, 12, 11, 12 items), 3 cases, 4 diagrams, 10 explain, 6 discuss, 20 match, 44 terms, 11 relations, no `stages`.

## 4. Per-chapter recipe
1. `tools/extract_chapter.sh BOOK.pdf FIRST LAST /tmp/chN.txt` (PDF pages below; book page = PDF page − 21).
2. Draft `data/chNN.js` (fill in `tools/prompts/draft_chapter.md`; the drafter must finish with `node tools/chapter_verify.js <app> N /tmp/chN.txt` at `ERRORS 0`). Read the Critique and Concept of Humanity paragraphs yourself (`grep -n "Concept of Humanity" /tmp/chN.txt`) and confirm the six ratings and six placements; mark `implied: true` where there is no rating word.
3. Fact-check with a Sonnet subagent (`tools/prompts/factcheck_chapter.md`, report only); apply fixes with `tools/patch_data.py`, then rerun `chapter_verify.js` (a fix can reintroduce a 13-word overlap: this caused 1.5.1).
4. Register: `<script src="data/chNN.js">` after the previous chapter in `index.html`; add `'./data/chNN.js'` to `CORE` in `sw.js`; `status:'ready'` in `data/book.js`. Add `BOOK.LINKS[n]` only for chapters verified in the other apps (already filled for 1–10, 12, 13, 16).
5. Changelog entry + version bump (next: **1.7.0** for Ch7; in `qa_views.py` point the four chapter routes at the new chapter), `make_offline_list.py`, `check_sw.py`, `check_design.py --browser`, `tools/qa_test.py` (add the new chapter's routes to ROUTES), `node tools/termcheck.js <app folder> [N]` (checks the newest chapter by default: links resolve, no `[[` outside sections, no duplicate diagram/case/drill/look-alike ids across chapters).
6. Commit + `git -c push.negotiate=true push origin main`. Update this doc (dev-tools and project doc).

PDF page ranges: Ch4 Jung 128–169 · Ch5 Klein 170–199 · Ch6 Horney 200–226 · Ch7 Erikson 227–262 · Ch8 Fromm 263–291 · Ch9 Maslow 293–329 · Ch10 Rogers 330–365 · Ch11 May 366–397 · Ch12 Allport 399–428 · Ch13 McCrae & Costa 429–455 · Ch14 Eysenck 457–483 · Ch15 Buss 484–515 · Ch16 Skinner 517–554 · Ch17 Bandura 555–589 · Ch18 Rotter & Mischel 590–630 · Ch19 Kelly 631–660 · Glossary 661–675.

## 5. Commands
```sh
git clone --depth 1 https://github.com/isaymotion/personality /home/claude/personality      # after add_repo (push access)
git clone --depth 1 -b dev-tools https://github.com/isaymotion/personality /home/claude/devtools
pip install pymupdf playwright --break-system-packages
D=$(ls -d /root/.claude/skills/synced/*/isaymotion-app-design)
python3 $D/scripts/make_offline_list.py . && python3 $D/scripts/check_sw.py .        # PASS (run inside the app folder)
python3 $D/scripts/check_design.py . --browser; rm -rf _qa                            # "PASS — design contract met"
APP=/home/claude/personality python3 /home/claude/devtools/tools/qa_test.py           # last line "ERRORS none"
APP=/home/claude/personality python3 /home/claude/devtools/tools/qa_off.py            # saved / offline load ok / other cache kept
for t in qa_tools qa_views qa_jump; do APP=/home/claude/personality python3 /home/claude/devtools/tools/$t.py | tail -3; done   # each ends "ERRORS none"; look at the screenshots in /tmp/qa1..3
node -e "global.window={};require('./data/chNN.js')"                                  # syntax check
node /home/claude/devtools/tools/chapter_verify.js /home/claude/personality N /tmp/chN.txt   # ERRORS 0, 13-word overlaps: 0
node /home/claude/devtools/tools/termcheck.js /home/claude/personality                # unresolved [] ... 0
APP=/home/claude/personality CH=N python3 /home/claude/devtools/tools/qa_shots.py     # /tmp/dg0..3.png (the four diagrams), /tmp/s_st.png, s_th.png, s_sc.png: look at them
APP=/home/claude/personality python3 /home/claude/devtools/tools/qa_side.py | tail -1 # ERRORS none
```

## 6. Status
| Unit | Status |
|---|---|
| Shell, glossary, icon (thin border, 1.0.2) | Done |
| Study tools: exam, progress, explain, presenter, notes, listen, summary sheet, plan, re-read links (1.1.0) | Done |
| Comparison tools: head-to-head, stages by age, influences/timeline, running case; cross-app links; Tagalog menu names (1.2.0) | Done |
| Jump to a section on Read: sticky drop-down under the chapter tools below 1280 px, sticky sidebar with scroll-spy above (1.2.1) | Done |
| Chapter tools and Jump to a section hide on scroll down; section list beside the text on landscape screens with an Aa option (1.4.0) | Done |
| Ch 1 Introduction, Ch 2 Freud, Ch 3 Adler, Ch 4 Jung, Ch 5 Klein, Ch 6 Horney (1.6.0, 2026-12-18) | Done |
| Ch 7–19 | Not started ("Coming soon") |

## 7. Next step
Chapter 7, Erikson (PDF 227–262, book pp. 206–241) → 1.7.0. Use `data/ch06.js` as the pattern and the two prompt templates in `tools/prompts/` (the filled Ch6 versions worked unchanged; add the relations list and the scrambled figure/table notes to the drafting prompt as was done for Ch6). Read the Critique and Concept of Humanity paragraphs first and give the drafter the verified scorecard `r` and humanity `v` values (scale: very high = ±2, high = ±1, moderate = 0; "slightly" and "somewhat" were entered as ±1 for Horney). Erikson has eight stages: give `stages` with the book's age wording, and `from`/`to` only if the chapter gives ages for every stage. Relations: Freud `ch:2` (and Anna Freud if the chapter says so); the Horney chapter says her view of the masculine protest is nearly identical to Erikson's, which is a comparison only. Check match cues against Freud, Adler, Jung, Klein and Horney. In `qa_test.py` add the Ch7 routes; in `qa_views.py` point the four chapter routes at 7. `BOOK.LINKS[7]` is already filled.

Ch6 decisions to keep consistent: Organizes is shown as `low` because the book gives two ratings (high for neurotics, very low for people in general) and the `why` gives both; research, falsifiability and consistency are `implied`. Needs 6 and 10 use the numbered list's names (Table 6.1 swaps "prestige" and "unassailability"); need 3 sits under moving toward only by Table 6.1. Left out of `relations`: Klein, Adler, Erikson, Mead, Dollard, Quinn, Hyde, Robinson, Friedman, Turiano.

Section-list rollout to the other book study apps: **done 2026-12-18**. Stahl 34.7.0, DSMVapp 60.7.0, KaplanStudy 90.9.0 (shared `.guide/.toc` code: Aa > Section list, `html[data-secnav="bar"]`, side list kept at 1100–1299 px landscape with the menu open, drop-down when upright or under 1100 px, `.toc-mobile` hides on scroll); sheatrainer 11.7.0, motivational 1.23.0 and cbt 1.4.0 (new side list + `Jump to a section` bar; Shea and MI use a 1100 px landscape threshold because their menu is docked at 1024 px). Same store key `secNav` and strings `secnav.*` everywhere. Left out by agreement: MMWGHmanual, PsychDrugs, StahlReviewer, MHact, DOHMentalHealth (short pages or separate code). The patch, spec and test scripts used are in `tools/rollout/` on dev-tools (`patch_toc.py`, `SPEC.md`, `qa_secnav.py`, `release.py`).

Open items for Dr. Navarro: review the Tagalog menu names in `data/strings.js` (tl block, "Study tools" lines) and the three new `secnav.*` Tagalog strings; Listen mode was only tested for controls (no voice in the test browser) — try it on her phone; topic for the cross-book Topic Review not yet added in the other apps; she asked about the unused space right of the text on her tablet (the side list now fills it; a "Reading width" setting in Aa was offered and not chosen).

## 8. Pitfalls
- Push 403 until the repo is attached with `add_repo` (owner isaymotion, repo personality, access push).
- GitHub Pages API is blocked by the proxy; she enables Pages herself.
- Python string inserts into data files can drop commas — always run the node syntax check.
- Playwright: the mobile tab bar hides after scrolling; scroll to top before clicking `#tab-menu`.
- Diagram edge `bend` sign flips with edge direction; check overlaps in a screenshot.
- Icons: no original artwork in the repo; 1.0.2 was made by cropping `icon-512.png`. Quantize PNGs (PIL `quantize(256)`).
- The glossary's "eros" entry is May's definition; do not `[[Eros]]`-link it in Freud content.
- Summary sheet prints on 1 page for Ch1 and 2 pages for theorist chapters.
- Glossary entries can belong to another theorist (aggression, narcissism, regression, unconscious, eros): define the chapter's sense in `terms` instead of linking.
- When committing while a subagent is still writing a data file, `git add` named files only.
- Book page = PDF page − 21, so a chapter's `pages` starts at its first PDF page − 21 (Ch4 = 107–148; the drafter guessed 106). Check section `p` ranges against the printed page numbers too.
- Drill ids, like diagram, case and look-alike ids, must be unique across chapters (Ch2 already uses drill id `stage`; Ch4's is `life-stage`). `tools/termcheck.js` reports duplicates.
- `data/ch04.js` stores typographic characters as `\uXXXX` escapes: when patching it with Python, escape the search and replacement strings the same way.
- Where the book gives no rating word (falsifiability for Jung), say so in cards, HY and Explain it items as well as `implied: true` in the scorecard. Do not write "the book's six ratings".
- `relations` is for people the chapter actually connects to the theorist. Removed from the Ch4 draft: Adler (only compared), Dieterich (a source of evidence), G. Stanley Hall (host), Spielrein (no allowed type fits). Do not take first names from the reference list.
- A theorist whose `stages` have no from/to shows as an order-only row under the shared age axis on Stages by age (Jung); its `note` must say the positions are not ages.
- Presenter: a few long slides scroll at 1280×720 (Ch3: 4 slides, Ch4: 9); accepted, the slide scrolls.
- Match game: every cue's `a` must be the chapter's theorist. In a chapter that covers several theorists (Ch5: Mahler, Kohut, Bowlby, Ainsworth) do not add their concepts as cues keyed to the chapter's theorist; the Ch5 draft had five and they were replaced.
- Diagram arrows assert a sequence or cause. Where the book lists parallel items (Klein's four defenses, Ainsworth's styles) use a grid with no edges; where things alternate (Klein's positions) use `both: true`.
- When the book says one criterion "fares somewhat better" than another but gives no rating word, both may show as the same implied `r`; say so in the `why`.
- Check who the book credits: an example quoted from another author (Ogden's "He's dangerous") is not the theorist's own statement; the book's own adjective ("cannibalistic") is not the theorist's word.
- `tools/patch_data.py <file> <json of [old,new] pairs>` patches a `\uXXXX`-escaped data file from plain UTF-8 strings and reports any pair that did not match exactly once.
- `chapter_verify.js` and `termcheck.js` need the app folder as an ABSOLUTE path (a relative `.` fails with "Cannot find module").
- `pdftotext` scrambles figures and tables (Ch6: Figure 6.1 and Table 6.1). Open those PDF pages as images, write out what they say and paste that into both prompts.
- A section `table:` field only works for `'perspectives'` (Ch1, hard-coded in app.js). For any other table use a grid diagram plus the section text; do not add a `table` value.
- A `both: true` edge with a label needs about 80 px between the two boxes' centres when they are stacked, or the label hides the arrowheads; side-by-side boxes 16 px apart have no room for a label at all. Avoid a label on a short diagonal edge.
- Hedges the drafter drops most often: "seldom" becoming "never", "likely to" becoming a flat statement, "arguably" becoming "may". The fact-check prompt's item (d) catches them; grep for "never" and "always" as well.
- A fact-check fix reintroduced a 13-word overlap again in Ch6 (caught before publishing): always rerun `chapter_verify.js` after `patch_data.py`.
- Presenter: Ch6 has 9 slides that scroll at 1280×720 (accepted, as for Ch4).
- New QA: `tools/qa_side.py` (side list vs drop-down at six screen sizes, Aa option, reload) and `tools/qa_hide.py` (bars hide on scroll); both take APP and need no arguments.

## 9. Files to re-attach
- The book PDF `Theories_of_Personality_10th_ed.pdf` — needed for every new chapter. Not stored anywhere (copyrighted).
