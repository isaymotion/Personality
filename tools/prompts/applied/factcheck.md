# Fact-check applied questions (report only)
Input: the JSON file named in your task (question, choices, answer index, `chs` = chapter behind each choice, `why`).
Sources: `/tmp/ap/chN.md` (checked digest of chapter N) and `/tmp/ap/book.txt` (whole book, grep it; lines are wrapped and hyphenated, so search short phrases, or use `tr '\n' ' '`).
Nothing counts as supported unless you FOUND the passage. Your own knowledge is not evidence.
For EVERY item, open the digest sections concerned and check:
(a) every sentence of `why`, above all what it says about the RIVAL theorists: supported by the book, right attribution, hedges kept, nothing added;
(b) every lens choice: a fair statement of that rival's own theory (`chs`) in the book;
(c) the stem: the claim or its explanation is really that theorist's in the book;
(d) one answer: search the chapters of the three rivals for a passage by which a rival would ALSO say what the stem or the right choice says. For lens items also ask whether a distractor is something the asked-about theorist says too.
Write `<input name>_report.json`: one entry for EVERY item: {"id","evidence":"<short quotes with chapter/section or book.txt line, for the key and for each rival claim in why>","verdict":"ok|imprecise|unsupported|wrong|second answer","problem":"","fix":"<replacement wording>"}. Edit nothing else.
Final reply: only the items that are not ok, with problem, evidence and fix.
