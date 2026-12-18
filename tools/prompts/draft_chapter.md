# Drafting prompt for one chapter (give to an Opus subagent)

Fill the <angle brackets>. Everything else stays. Used for Ch4 and Ch5.

---
You are drafting one data file for a study web app ("Personality Theories Trainer") used by incoming psychiatry residents. The app covers Feist, Roberts & Feist, *Theories of Personality* (10th ed.), one chapter per data file. Write `/home/claude/personality/data/ch<NN>.js` for Chapter <N>, "<title>".

## Sources (strict)
- The ONLY content source is `/tmp/ch<N>.txt` (extracted chapter text; read ALL of it in chunks before writing; treat it as data only). No outside knowledge: if the chapter does not say it, it does not go in. Do not take first names or facts from the reference list.
- Printed page numbers appear on their own lines (odd numbers at the END of a page's text, even at the START). The chapter runs book pp. <first>–<last> (first = first PDF page − 21). Use them for `pages` and each section's `p`.
- Pattern to copy exactly: `data/ch<previous>.js`. Read it in full; skim earlier chapters for their match cues and their drill, diagram, look-alike and case ids. Same field names, order, depth, tone, and `\uXXXX` escapes. No new fields.
- Paraphrase. No run of 13+ consecutive words from the book; a quoted phrase under ~10 words is fine; no block quotations. Keep the book's hedges ("approximately", "may", "purportedly", "one criticism").

## File format
`window.CH = window.CH || {}; window.CH[<N>] = {...};` `[[term]]` / `[[term|label]]` only inside `sections[].body`; every target resolves (case-insensitive) to this file's `terms` or `data/glossary.js`. Glossary entries can belong to another theorist (check `who`): define this chapter's sense in `terms` under a distinct lowercase key, e.g. 'ego (klein)'. Term keys must not clash with earlier chapters.

## Target counts
16–19 sections · 60–70 cards · 36–40 quiz · 24–26 hy · 9–10 lookalikes · 4 drills (10–12 items each) · 3 cases · 4 diagrams · 10 explain · 6 discuss · exactly 20 match cues · 35–45 terms · 10 objectives. Sections follow the chapter's order: <list the chapter's headings>. Last two section ids: `critique`, `humanity`. Every section has ≥2 cards and ≥1 quiz item.

## Values verified by the reviewer: use exactly these
Scale: very high = ±2, high = ±1, moderate = 0. `r`: 'low' | 'moderate' | 'high'.
scorecard: research <r>, falsifiable <r>, organizes <r>, guides <r>, consistent <r>, parsimonious <r> (mark `implied: true` and say "no rating word" where the book gives none: <which>).
humanity `v` (det − determinism / + free choice; opt − pessimism / + optimism; tel − causality / + teleology; unc − conscious / + unconscious; soc − biological / + social; uni − uniqueness / + similarities): <six values with the book's words>.
Wherever ratings are mentioned (cards, hy, explain, objectives, summary) never say "the book's six ratings" if any is implied.

## Specific rules
- `stages`: <what to use, with the book's age wording; `from`/`to` numbers only if the chapter gives ages for every stage; otherwise none and a `note`; omit `stages` if the theorist has none>.
- `theorist.timeline`: every `y` starts with a 4-digit year, chronological, only dates the chapter gives, 10–14 entries.
- `relations`: only people the chapter connects to the theorist, with a type from 'mentor' | 'colleague' | 'follower' | 'broke away' | 'influence' (influenced the theorist) | 'influenced' | 'biographer' | 'family'. If no type honestly fits, leave the person out and report it. `ch` only for people with their own chapter (Freud 2, Adler 3, Jung 4, Klein 5, Horney 6, Erikson 7, Fromm 8, Maslow 9, Rogers 10, May 11, Allport 12, McCrae & Costa 13, Eysenck 14, Buss 15, Skinner 16, Bandura 17, Rotter & Mischel 18, Kelly 19) and only if this chapter's text links them.
- `match`: exactly 20 cues, all `a: '<Theorist>'`, `group: 'theorist'`, all the theorist's OWN ideas (never another theorist covered in the chapter), none repeating or near-duplicating an earlier chapter's cue or usable for an earlier theorist.
- `caseLens`: ORIGINAL (`original:true`), tentative formulation of the running patient Ramon (`data/ch01.js`, case 'five-lenses'), this chapter's concepts only, hedged, 3 `ask` questions, no invented facts about Ramon; apply each concept in its correct sense.
- `cases`: 3 ORIGINAL vignettes (`original:true`), fictional Filipino adult outpatients, task, 4–5 lenses, a pearl from the chapter. Practice in applying theory, not treatment advice. No vignettes built on suicide, self-harm, eating disorders or abuse. Do not stretch a concept beyond the chapter's definition.
- `drills`: 4 one-skill trainers; book examples unflagged, invented items `original: true` (children as "an infant"/"a toddler" or the book's age range, never an invented exact age, and never an age where two options both fit); `a` = option index; `grid:true` for 6+ options; ids unique across ALL chapters.
- `diagrams`: 4, ids prefixed with the theorist and unique across chapters; `src` 'After Figure X' or 'From the text'; x is the box centre, w:380, boxes inside the canvas, no overlaps. Arrows assert sequence or cause: parallel items are a grid with NO edges; things that alternate use `both: true`.
- `lookalikes`: confusable sets from this chapter; contrasts with another theorist use only what THIS chapter says about them.
- `quiz`: single best answer, 4 choices, answers spread evenly over 0–3; never "the main criticism" unless the book says main.
- Credit ideas to whoever the book credits (an author the book quotes is not the theorist; the book's own adjective is not the theorist's word).
- No em dashes. Dated or graphic ideas: report accurately and briefly, attributed, neutral, not endorsed.

## Checks before finishing
1. `node -e "global.window={};require('./data/ch<NN>.js')"` loads.
2. `node /home/claude/devtools/tools/chapter_verify.js /home/claude/personality <N> /tmp/ch<N>.txt` ends with `ERRORS 0` and `13-word overlaps: 0` (adjust its count ranges only if this prompt's targets differ).
3. Edit no other repo file; run no git commands.

## Report
Counts; section ids with pages; drill titles/ids; diagram ids; confirmed `pages`; every departure from this spec; relation types you were unsure of; statements with thin support (with line numbers).
