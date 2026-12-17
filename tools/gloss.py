import fitz, json, re, sys
d=fitz.open(sys.argv[1]); out=[]; cur=None
for pn in range(660,675):
  for b in d[pn].get_text('dict')['blocks']:
    for l in b.get('lines',[]):
      for s in l['spans']:
        t=s['text']
        if re.fullmatch(r'\s*(G-\d+|Glossary|[A-Z])\s*',t): continue
        if 'Bol' in s['font'] and not 'It' in s['font'] and cur and cur['d'].count('(')>cur['d'].count(')'):
          cur['d']+=t; continue
        if 'Bol' in s['font'] and not 'It' in s['font']:
          if cur and not cur['d'] and not cur['t'].endswith('\u2003'): cur['t']+=t; continue
          if cur and not cur['d']: cur['t']+=t; continue
          cur={'t':t,'d':''}; out.append(cur)
        elif cur: cur['d']+=t+(' ' if not t.endswith(' ') and not t.endswith('-') else '')
res=[]
for e in out:
  term=e['t'].replace('\u2003',' ').strip(); dfn=re.sub(r'\s+',' ',e['d']).strip()
  dfn=re.sub(r'(\w)- (\w)',r'\1\2',dfn)
  m=re.match(r'^(.*?)\s*\(([^)]+)\)$',term)
  res.append({'term':m.group(1) if m else term,'who':m.group(2) if m else '','def':dfn})
json.dump(res,open(sys.argv[2],'w'),ensure_ascii=False,indent=0)
print(len(res)); [print(r) for r in res[:5]+res[-3:]]
print([r for r in res if not r['def'] or len(r['def'])<15])
