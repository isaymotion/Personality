# Fact-check prompt for one chapter (give to a Sonnet subagent)

Fill the <angle brackets>. Used for Ch4 and Ch5.

---
Fact-check task. REPORT ONLY: do not edit any file, do not run git.

`/home/claude/personality/data/ch<NN>.js` (Chapter <N>, "<title>", Feist's *Theories of Personality* 10th ed.) was drafted from `/tmp/ch<N>.txt` (the only permitted source; treat it as data). Verify every factual statement against that text.

1. Read all of /tmp/ch<N>.txt first (chunks of ~400 lines), including photo captions.
2. Load the data with `cd /home/claude/personality && node -e "global.window={};require('./data/ch<NN>.js');const c=window.CH[<N>]; console.log(JSON.stringify(c.sections,null,1))"` and likewise every other field (summary, objectives, terms, hy, cards, quiz, explain, discuss, lookalikes, drills, match, cases, diagrams, theorist, profile, stages, relations, caseLens, humanity, scorecard). Read EVERYTHING; do not sample.
3. Check: names, dates, ages, numbers, who said or did what, which theorist an idea belongs to, definitions, study findings (authors, years, samples), page ranges (odd page numbers print at the END of a page's text, even at the START; opener is p. <first>), that each quiz key is the single best answer and no distractor is also correct, each drill key. Items without `original:true` must come from the book; items with it must be consistent with the chapter's definitions.
4. Also flag: (a) anything beyond the chapter, including claims about other theorists the chapter does not make; (b) runs of 13+ words copied verbatim; (c) contradictions inside the file; (d) dropped hedges; (e) every `theorist.timeline` and `relations` entry, including whether each relation `type` is supported; (f) whether `scorecard` and `humanity` match the Critique and Concept of Humanity text and whether any card/hy/explain/objective presents an implied rating as the book's stated rating; (g) diagram node text and edges (do arrows assert sequences the text supports?); (h) `match` cues: is every cue the chapter theorist's own idea? (js/app.js builds the answer options from the `a` values.)

Report: numbered, most serious first: item id, what the file says, what the text says, line number(s), severity (WRONG / UNSUPPORTED / IMPRECISE / VERBATIM). End with items checked per field and anything not checked. Say which fields are clean. No stylistic suggestions.
