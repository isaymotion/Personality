# Personality Theories Trainer — handoff

## 1. Project and audience
- Study web app for Feist, Roberts & Feist, *Theories of Personality*, 10th ed., for incoming psychiatry residents (MMWGH). Built **one chapter per chat**.
- Repo `isaymotion/personality` (lowercase), branch `main` = the published site. Live: https://isaymotion.github.io/personality/
- Tools + this doc: branch `dev-tools` (not published). Project doc copy: `claude/handoff.md`.
- Current version **1.9.0** (Chapters 1–9, study tools, comparison tools, jump to a section, bars that hide on scroll, section list beside the text).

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
Counts — Ch1: 10 sections, 48 cards, 31 quiz, 18 HY, 9 look-alikes, 5 drills, 3 cases, 4 diagrams, 9 explain, 6 discuss. Ch2: 18 sections, 70 cards, 40 quiz, 26 HY, 10 look-alikes, 4 drills, 3 cases, 4 diagrams, 10 explain, 6 discuss, 20 match. Ch3: 17 sections, 60 cards, 36 quiz, 24 HY, 9 look-alikes, 4 drills, 3 cases, 4 diagrams, 10 explain, 6 discuss, 20 match, no `stages`. Ch4: 19 sections, 70 cards, 40 quiz, 26 HY, 10 look-alikes, 4 drills (12 items each), 3 cases, 4 diagrams, 10 explain, 6 discuss, 20 match, 41 terms, 16 relations, `stages` without from/to (order-only row). Ch5: 18 sections, 64 cards, 36 quiz, 25 HY, 10 look-alikes, 4 drills (12 items each), 3 cases, 4 diagrams, 10 explain, 6 discuss, 20 match, 43 terms, 14 relations, `stages` = Klein's two positions without from/to. Ch6: 19 sections, 70 cards, 40 quiz, 25 HY, 10 look-alikes, 4 drills (12, 12, 11, 12 items), 3 cases, 4 diagrams, 10 explain, 6 discuss, 20 match, 44 terms, 11 relations, no `stages`. Ch7: 19 sections, 70 cards, 38 quiz, 26 HY, 10 look-alikes, 4 drills (12 items each, 8 options, `grid:true`), 3 cases, 4 diagrams, 10 explain, 6 discuss, 20 match, 43 terms, 8 relations, 12 timeline entries, `stages` = the eight stages WITH from/to. Ch8: 19 sections, 70 cards, 38 quiz, 25 HY, 10 look-alikes, 4 drills (12 items each, 5 options, no grid), 3 cases, 4 diagrams, 10 explain, 6 discuss, 20 match, 40 terms, 13 relations, 14 timeline entries, no `stages`. Ch9: 19 sections, 67 cards, 38 quiz, 25 HY, 10 look-alikes, 4 drills (12 items each; 5, 4, 3 and 8 options, the last `grid:true`), 3 cases, 4 diagrams, 10 explain, 6 discuss, 20 match, 43 terms, 13 relations, 10 timeline entries, no `stages`.

## 4. Per-chapter recipe
1. `tools/extract_chapter.sh BOOK.pdf FIRST LAST /tmp/chN.txt` (PDF pages below; book page = PDF page − 21).
2. Draft `data/chNN.js` (fill in `tools/prompts/draft_chapter.md`; the drafter must finish with `node tools/chapter_verify.js <app> N /tmp/chN.txt` at `ERRORS 0`). Read the Critique and Concept of Humanity paragraphs yourself (`grep -n "Concept of Humanity" /tmp/chN.txt`) and confirm the six ratings and six placements; mark `implied: true` where there is no rating word.
3. Fact-check with a Sonnet subagent (`tools/prompts/factcheck_chapter.md`, report only); apply fixes with `tools/patch_data.py`, then rerun `chapter_verify.js` (a fix can reintroduce a 13-word overlap: this caused 1.5.1).
4. Register: `<script src="data/chNN.js">` after the previous chapter in `index.html`; add `'./data/chNN.js'` to `CORE` in `sw.js`; `status:'ready'` in `data/book.js`. Add `BOOK.LINKS[n]` only for chapters verified in the other apps (already filled for 1–10, 12, 13, 16).
5. Changelog entry + version bump (next: **1.10.0** for Ch10; in `qa_views.py` point the four chapter routes at the new chapter), `make_offline_list.py`, `check_sw.py`, `check_design.py --browser`, `tools/qa_test.py` (add the new chapter's routes to ROUTES), `node tools/termcheck.js <app folder> [N]` (checks the newest chapter by default: links resolve, no `[[` outside sections, no duplicate diagram/case/drill/look-alike ids across chapters).
6. Commit + `git -c push.negotiate=true push origin main`. Update this doc (dev-tools and project doc).

PDF page ranges: Ch1 23–39 · Ch2 Freud 41–92 · Ch3 Adler 93–127 · Ch4 Jung 128–169 · Ch5 Klein 170–199 · Ch6 Horney 200–226 · Ch7 Erikson 227–262 · Ch8 Fromm 263–291 · Ch9 Maslow 293–329 · Ch10 Rogers 330–365 · Ch11 May 366–397 · Ch12 Allport 399–428 · Ch13 McCrae & Costa 429–455 · Ch14 Eysenck 457–483 · Ch15 Buss 484–515 · Ch16 Skinner 517–554 · Ch17 Bandura 555–589 · Ch18 Rotter & Mischel 590–630 · Ch19 Kelly 631–660 · Glossary 661–675.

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
OVERLAP_ONLY=1 node /home/claude/devtools/tools/chapter_verify.js /home/claude/personality 1 /tmp/ch1.txt   # copied-run check only (needed for Ch1, which has no theorist/match)
node /home/claude/devtools/tools/overlap_where.js /home/claude/personality N /tmp/chN.txt   # which data strings hold a 13-word run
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
| Ch 7 Erikson (1.7.0, 2026-12-18) | Done |
| Ch 8 Fromm (1.8.0, 2026-12-18) | Done |
| Ch 9 Maslow (1.9.0, 2026-12-18); Ch 1–3 rechecked for copied text and reworded (Ch1: 10 strings, Ch2: 4, Ch3: clean) | Done |
| Ch 10–19 | Not started ("Coming soon") |

## 7. Next step
Chapter 10, Rogers (PDF 330–365, book pp. 309–344) → 1.10.0 (attribution month becomes **January 2027** if it is built in January: `index.html`, `data/app-meta.js`, README). Use `data/ch09.js` as the pattern (no `stages` unless the chapter gives an age sequence). The filled Ch9 prompts are in `tools/prompts/ch09/` (`draft_ch9.md`, `factcheck_ch9.md`): copy them, replace the chapter-specific blocks (section ids, verified scorecard and humanity values, relations list, figure and table notes, cautions, diagram and drill ids, glossary `who` list, match-cue cautions) and give each subagent the one-line instruction "your full task is in <file>; read it first". Read the Critique and Concept of Humanity yourself first. Check match cues against Freud, Adler, Jung, Klein, Horney, Erikson, Fromm and Maslow (Ch9 cues use holistic-dynamic theory, hierarchy of five conative needs, prepotency, physiological needs overly satisfied, reputation and self-esteem, aesthetic and cognitive needs, instinctoid needs, expressive versus coping behavior, metamotivation, B-values as metaneeds, metapathology, the peak experience, B-love versus D-love, the Jonah complex, desacralization and resacralization, a Taoistic attitude, the "Good Human Being", "Why are we not all self-actualizing?", first-rate soup, "a psychology for the peace table"). The glossary's "self-actualization" entry is Rogers's (Ch9 defines Maslow's under 'self-actualization (maslow)'); Rogers also has an "actualizing tendency", so word his cues distinctly and do not use "the third force" as a cue (it covers Maslow, Allport, Rogers and May). In `qa_test.py` add the Ch10 routes; in `qa_views.py` point the four chapter routes at 10. `BOOK.LINKS[10]` is already filled.

Ch9 decisions to keep consistent: research `high` ("a little above average", always labelled "shown as high" in running text, as for Erikson), falsifiable `low`, organizes `high` (the book's words are "excellent flexibility", labelled "shown as high"; not `implied`), guides `high` ("highly useful"), consistent `high` (apart from idiosyncratic language; the `why` says both), parsimonious `moderate`. Humanity: det 0, opt 1 ("generally optimistic and hopeful"; no "very", so 1), tel 1 ("can be considered teleological and purposive"), unc 0, soc 0 (a false dichotomy), uni 0 ("moderate emphasis on both"). No `stages`. Relations: Freud influence `ch:2`, Watson influence, Harlow colleague (the book only says he "worked closely with" him as a graduate student, and names no university for the doctorate), Thorndike colleague (research assistant), Adler mentor `ch:3`, Fromm mentor `ch:8`, Horney mentor `ch:6`, Wertheimer, Goldstein and Benedict mentor, Bertha Goodman, Will Maslow and his parents family. Left out: Titchener, Allport, Rogers, May, Rotter (inside Adler's entry), Hoffman, Goble, Lowry, Shostrom, Kaufman and the Related Research authors. Maslow's list is 15 characteristics; the 17 of Kaufman's Table 9.1 appear only in `measuring`, and nothing says which 10 CSAS dimensions survived (the book does not). Figure 9.1 is drawn as five equal boxes like the book's ladder, never a pyramid. "Deficiency needs" is not equated with the five basic needs (the chapter does not do so); the fourth diagram is "Ordinary need motivation vs. metamotivation". The 95/85/75/65/55 percentages are labelled the textbook's. The kitten story is one sentence in `biography`. No comparison with Horney's or Fromm's basic anxiety. The timeline has two 1934 entries and a "1960s" entry; undated events (marriage, BA, Brooklyn College, Saga) sit inside dated entries and say "no year given". The book's misprints (Bridgeman, Goa, LeFrancios, Hoffman 1998) are not reproduced.

Ch8 decisions to keep consistent: research `low` ("among the lowest"), falsifiable `low` implied, organizes `high` implied, guides `low` implied, consistent `low` ("rates low on internal consistency"), parsimonious `low`. Humanity: det 0, opt 0, tel 1 ("slightly favor teleology"), unc −1 (middle stance, slightly more conscious), soc 1, uni 1 (moderate emphasis on similarities). "Slightly" and "somewhat" map to ±1, as for Horney. No `stages`. Relations: Freud influence `ch:2`, Marx influence, Horney mentor `ch:6` (the chapter's word, via Knapp; Ch6 lists Fromm as her colleague), Hanns Sachs mentor, Frieda Fromm-Reichmann, Henny Gurland, Annis Freeman and his parents family, Sullivan and Thompson colleague, D. T. Suzuki, Bachofen and his Talmudic teachers influence, Michael Maccoby colleague. Left out: Ludwig Krause (inside the parents' entry), Landis and Tauber, Knapp, Hornstein, Evans, Roazen, Quinn, Adorno ("Following Fromm" too thin), Hitler, the Related Research authors. The later wives are not numbered (the book only says "first wife" for Reichmann). The PhD has no year (at 22 or 25); the AAP split and the move to Switzerland are undated in the book and the timeline says so. Rootedness uses the text definition (the Key Terms summary says "consistent structure"; mentioned once). The political examples that end "Authoritarianism and Fear" are one neutral sentence in the section text with no names, parties or slogans and no practice item. The young family friend's suicide is named only in the `overview` and `biography` text; elsewhere "the death of a young family friend". Necrophilia is used in Fromm's generalized sense. Figure 8.1 is drawn top to bottom (decay, three pathological orientations, average development, three healthy ones, growth) because the 380 px canvas has no room for the figure's left-to-right layout. No comparison with Horney's basic anxiety (this chapter does not make one).

Ch7 decisions to keep consistent: research `high` ("somewhat higher than average"), falsifiable `moderate` ("only average"), organizes and guides `moderate` with `implied: true` (no rating word), consistent `high`, parsimonious `moderate`. Humanity: det 0, opt 1, tel −1, unc 0, soc 1, uni −1. Stages chart: 0–1, 1–3, 3–6, 6–13, 13–19, 19–30, 30–60, 60–90; the book gives no ages for adolescence, so its bar sits between its neighbours and the `age` text and `note` say so (same approach as Freud's phallic phase in Ch2). Young adulthood is "about 19 to 30" in the text and "about 18 to 30" in the Key Terms summary: the app uses 19 and mentions 18; no quiz item rests on it. Puberty is treated as the adolescence "mode" only with the book's "relatively minor role" (the book names no mode for adolescence apart from the Figure 7.2 row label). Figure 7.2 tap texts call the capitalised words "row labels", not modes. Relations: Freud influence, Anna Freud mentor, Peter Blos colleague, Joan Serson Erikson, Theodor Homburger, his mother and the four children family, James Marcia influenced. Left out: Adler (only cited), Friedman (a source; "biographer" appears only in the reference list), Evans, Schlein, Gandhi, Luther, Bullitt, Salomonsen and the Related Research authors. The gender identity research is reported briefly and neutrally in current wording ("a gender different from the one assigned at birth"); the book's sentence on anxiety, depression and suicide and the David Reimer account are in the section text only.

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
- Ch7: the fact-check fix for the scorecard `guides.why` reintroduced a 13-word overlap (third chapter in a row); caught by the rerun.
- Statements the drafter attributed too freely in Ch7: a textbook wrap-up sentence written as the study authors' conclusion; "not X's use of the word" notes about other theorists the chapter never mentions (Adler's withdrawal, May's will, Freud's ego-ideal); "for most people" dropped from "the longest stage"; a date attached to an undated event in the timeline (the name change). Add these to the fact-check focus.
- Diagram: a dashed label on an edge between two side-by-side boxes is hidden (Ch7 stage-logic); route the edge from the box above to a box on the next row instead.
- Presenter: Ch7 has 12 slides that scroll at 1280×720 (accepted, as for Ch4 and Ch6).
- The subagents need about 15 minutes (draft) and 5 minutes (fact-check); run them in the foreground or wait for the hand-back before patching.
- New QA: `tools/qa_side.py` (side list vs drop-down at six screen sizes, Aa option, reload) and `tools/qa_hide.py` (bars hide on scroll); both take APP and need no arguments.

- Ch8: `chapter_verify.js` missed copied runs that crossed a labelled link (`[[target|label]]` was read as its target) or bold marks; fixed 2026-12-18 so a link reads as its label. Rerun on Ch4–Ch7 with the fix: clean except Ch4, where two hits are only the list of archetype names (left as is). Ch1–Ch3 were rechecked on 2026-12-18 with the PDF attached: Ch1 had 10 strings and Ch2 had 4 with copied runs (definitions of personality, theory and science, the six criteria, Table 1.1 wording; Freud's birth sentence, the list of women analysts, the id adjectives, a quiz `why`), all reworded in 1.9.0; Ch3 was clean. Ch1 needs `OVERLAP_ONLY=1` because the structure checks assume a theorist chapter.
- The glossary has three "basic anxiety" entries (Fromm, Horney, Maslow) and the link resolver cannot pick one: every chapter defines its own sense in `terms` under a distinct key such as 'basic anxiety (fromm)'.
- The drafter adds comparisons from earlier chapters or the glossary (Ch8: Horney's definition of basic anxiety inside a Fromm term and card). The fact-check prompt's item (a) catches them; also read the drafter's "departures" list.
- Ch8 fact-check found no wrong facts, 17 imprecise items: dates put on undated events (the AAP split, the Swiss move), "drive" for "most strongly related", the textbook's example or wrap-up written as Fromm's or the study authors', "protected" for "can be lessened", an invented definition for a term the chapter uses but never defines (social character). Keep these in the fact-check focus.
- Timings in Ch8: Opus draft 18 minutes, Sonnet fact-check 4 minutes. A foreground `run_in_background: false` request may still be run in the background; prepare registration, version bump and QA route edits while waiting, and commit only named files.
- `qa_hide.py` prints the measured states and no "ERRORS none" line; grep its output for "error" instead.
- Presenter: Ch8 has 11 slides that scroll at 1280×720 (accepted, as for Ch4, Ch6 and Ch7).
- Ch9: the Opus drafter stopped on the 5-hour usage limit after writing three part files in `/tmp/ch9parts`; once the limit reset, a `SendMessage` to the same agent resumed it and it finished in 4 minutes. Do not start a new drafter in that case. Sonnet fact-check: 5 minutes, no wrong facts, 14 imprecise items.
- Ch9 fact-check findings to keep in the focus list: a university attached to a degree the book does not place (the doctorate "at Wisconsin"); "lower" and "higher" added to the two levels of esteem needs; the chapter's own example written as "Maslow's own example" (hoarding); a rating scale applied to all scales when the book says "the first four"; "may" dropped from examples; "lifelong" for "until the day she died"; other theorists' definitions used as quiz distractors (basic anxiety) and outside facts as distractors (Harlow's cloth mothers); a match cue that fits several theorists (the third force); a drill option that added a distinction the chapter does not make ("unmotivated but not expressive").
- A label on a short vertical diagram edge between stacked boxes 68 px apart collides with the arrowhead (Ch9 fig91): leave such edges unlabelled.
- New tools: `OVERLAP_ONLY=1` mode in `chapter_verify.js`; `tools/overlap_where.js` prints the path of each data string that holds a 13-word run.

## 9. Files to re-attach
- The book PDF `Theories_of_Personality_10th_ed.pdf` — needed for every new chapter. Not stored anywhere (copyrighted).
