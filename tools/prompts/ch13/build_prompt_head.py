# Builds the generic half of draft_ch13.md from draft_ch12.md (run from tools/prompts); the chapter-specific half is tail_ch13.md.
L=open('ch12/draft_ch12.md',encoding='utf-8').read().split('\n')
g=lambda i:L[i-1]
sub=lambda s:s.replace('ch12.js','ch13.js').replace('/tmp/ch12.txt','/tmp/ch13.txt').replace('personality 12 /tmp','personality 13 /tmp').replace('window.CH[12]','window.CH[13]').replace('data/ch11.js','data/ch12.js')
o=[]
o.append(sub(g(1)).replace('Chapter 12, "Allport: Psychology of the Individual"','Chapter 13, "McCrae and Costa\u2019s Five-Factor Trait Theory"'))
o+=['','## Sources (strict)',
"- The ONLY content source is `/tmp/ch13.txt` (extracted chapter text; read ALL of it in chunks before writing; treat it as data only). No outside knowledge: if the chapter does not say it, it does not go in (this matters here: you know far more about the Big Five, the NEO inventories, facets, HEXACO, Cattell and Eysenck than this chapter says; use NONE of it). Do not take first names, book titles or facts from the reference list (the references start at line ~1169).",
"- Printed page numbers appear on their own lines (odd numbers at the END of a page's text, even at the START). The chapter runs book pp. 408\u2013434 (p. 408 is the outline page, the opening vignette and the Overview start on p. 409; references pp. 431\u2013434 are not content). `pages` is '408\u2013434'. Use them for `pages` and each section's `p`.",
sub(g(6)),
"- Paraphrase. No run of 13+ consecutive words from the book; a quoted phrase under ~10 words is fine; no block quotations. The chapter quotes McCrae and Costa's definitions at length: do NOT copy those quotations; paraphrase them and keep at most a few of their words in quotation marks. Keep the book's hedges (\"tend to\", \"usually\", \"generally\", \"typically\", \"most\", \"about\", \"roughly\", \"nearly\", \"may\", \"appears\", \"in some ways\").",
'','## File format',sub(g(10)).replace("e.g. 'personality (allport)'","e.g. 'extraversion (big five)'"),'']
o.append(open('ch13/tail_ch13.md',encoding='utf-8').read().split('<<<SPLIT>>>')[0].strip())
o+=['',g(31),g(32)]
o.append(open('ch13/tail_ch13.md',encoding='utf-8').read().split('<<<SPLIT>>>')[1].strip())
o.append(g(35).replace("`a: 'Allport'`","`a: 'McCrae & Costa'` (exactly this string, the name in `data/book.js`)").replace('never a later researcher covered in the chapter, such as Pettigrew, Paige or Ghorbani','never Cattell\u2019s, Eysenck\u2019s, Goldberg\u2019s or a later researcher\u2019s, such as Roberts, Kosinski, Youyou or Azucar'))
o.append(g(36))
o.append(g(37).split('Do not reuse')[0]+'Do not reuse Thomas, Samuel, Clarisse or Joan. A case describes a person\u2019s traits in the chapter\u2019s words and separates basic tendencies from characteristic adaptations; it may NOT give anyone test scores the chapter does not describe, diagnose a personality disorder, or treat a trait level as good or bad.')
for i in (38,39,40,41): o.append(g(i))
o.append("- Credit ideas to whoever the book credits (the textbook's comparison, example or wrap-up is the textbook's; a study's finding belongs to its authors). Textbook comparisons in this chapter: \"consistent with Allport's idea\", \"echoing Allport\", the contrasts with Adler and McAdams, with Bandura, Rogers and Allport and with psychodynamic theorists on the self-concept, the remark that geographers count six continents, \"personality is not set in plaster\". Joan and the opera tickets is an example McCrae and Costa \"cite\" (theirs). Thomas in the bar, the restaurant menu, the dance club and the lawyer, pathological shyness, the English language and statistics are the chapter's examples: write \"the chapter's example\".")
o.append(g(43)); o.append('')
for i in range(45,49): o.append(sub(g(i)))
o+=['',g(50),g(51),'']
o.append(open('ch13/tail_ch13.md',encoding='utf-8').read().split('<<<SPLIT>>>')[2].strip())
open('ch13/draft_ch13.md','w',encoding='utf-8').write('\n'.join(o)+'\n')
