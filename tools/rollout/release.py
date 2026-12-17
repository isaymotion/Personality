"""release.py <app dir> <new version> <title> <item text>...   bumps app-meta, sw.js, changelog (date today)."""
import sys,re,datetime
app,new,title=sys.argv[1:4];items=sys.argv[4:]
def rd(p): return open(app+'/'+p,encoding='utf-8').read()
def wr(p,s): open(app+'/'+p,'w',encoding='utf-8').write(s)
m=rd('data/app-meta.js');old=re.search(r"version: *'([^']+)'",m).group(1)
assert m.count("version: '%s'"%old)==1; wr('data/app-meta.js',m.replace("version: '%s'"%old,"version: '%s'"%new))
s=rd('sw.js');assert s.count("'%s'"%old)==1,s.count("'%s'"%old); wr('sw.js',s.replace("'%s'"%old,"'%s'"%new))
c=rd('data/changelog.js');a='window.APP_CHANGELOG = [\n';assert c.count(a)==1
q=lambda t:"'"+t.replace('\\','\\\\').replace("'","\\'")+"'"
e="  {\n    version: %s,\n    date: %s,\n    title: %s,\n    items: [\n%s\n    ]\n  },\n"%(q(new),q(datetime.date(2026,12,18).isoformat()),q(title),',\n'.join("      { type: 'feature', text: %s }"%q(t) for t in items))
wr('data/changelog.js',c.replace(a,a+e))
print(app,old,'->',new)
