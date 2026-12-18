# Readability check for every diagram and for the Humanity compass. Usage: APP=<app folder> python3 qa_diagrams.py
# Diagrams: an edge label must not touch another label, a box, or the canvas edge. Compass: no two names may overlap,
# at phone and desktop widths. Screenshots: /tmp/qd_compass_<w>.png. Last line "ERRORS none" when clean.
import asyncio,os,subprocess,sys,json
from playwright.async_api import async_playwright
APP=os.environ['APP'];U='http://127.0.0.1:8797/index.html'
JS='''()=>{const out=[];const hit=(a,b,p)=>a.x<b.x+b.width-p&&b.x<a.x+a.width-p&&a.y<b.y+b.height-p&&b.y<a.y+a.height-p;
document.querySelectorAll('figure.dgm-wrap').forEach(f=>{const svg=f.querySelector('svg.dgm');const vb=svg.viewBox.baseVal;
 const L=[...svg.querySelectorAll('text.dgm__elabel')].map(t=>({t:t.textContent,b:t.getBBox()}));
 const R=[...svg.querySelectorAll('.dgm__node')].map(g=>({t:g.getAttribute('data-dnode'),b:g.querySelector('rect').getBBox()}));
 L.forEach((l,i)=>{ if(l.b.x<0||l.b.y<0||l.b.x+l.b.width>vb.width||l.b.y+l.b.height>vb.height) out.push(f.id+': label "'+l.t+'" outside canvas');
  L.slice(i+1).forEach(m=>{if(hit(l.b,m.b,1)) out.push(f.id+': labels "'+l.t+'" and "'+m.t+'" overlap');});
  R.forEach(r=>{if(hit(l.b,r.b,2)) out.push(f.id+': label "'+l.t+'" under box '+r.t);});});
 R.forEach(r=>{const g=svg.querySelector('[data-dnode="'+r.t+'"]');[...g.querySelectorAll('text')].forEach(t=>{const b=t.getBBox();if(b.x<r.b.x-1||b.x+b.width>r.b.x+r.b.width+1) out.push(f.id+': text wider than box '+r.t+' "'+t.textContent+'"');});});
});return out;}'''
JC='''()=>{const out=[];document.querySelectorAll('.cdim').forEach((d,k)=>{const W=[...d.querySelectorAll('.cwho')].map(e=>({t:e.textContent,b:e.getBoundingClientRect()}));
 const box=d.getBoundingClientRect();
 W.forEach((a,i)=>{ if(a.b.left<box.left-1||a.b.right>box.right+1) out.push('compass '+k+': "'+a.t+'" outside card');
  W.slice(i+1).forEach(b=>{if(a.b.left<b.b.right-1&&b.b.left<a.b.right-1&&a.b.top<b.b.bottom-1&&b.b.top<a.b.bottom-1) out.push('compass '+k+': "'+a.t+'" overlaps "'+b.t+'"');});});});
 if(document.documentElement.scrollWidth>innerWidth+1) out.push('compass: horizontal overflow');return out;}'''
async def main():
  srv=subprocess.Popen([sys.executable,'-m','http.server','8797','--bind','127.0.0.1'],cwd=APP,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
  await asyncio.sleep(1); errs=[]
  try:
    async with async_playwright() as p:
      b=await p.chromium.launch()
      for w,h in [(390,844),(820,1180),(1280,800)]:
        c=await b.new_context(viewport={'width':w,'height':h}); pg=await c.new_page(); pg.on('pageerror',lambda e:errs.append('js error '+str(e)))
        await pg.goto(U+'#/home'); await pg.wait_for_timeout(500)
        chs=await pg.evaluate("()=>Object.keys(window.CH).map(Number).filter(n=>(window.CH[n].diagrams||[]).length)")
        nd=0
        for n in chs:
          await pg.goto(U+'#/ch/%d/diagrams'%n); await pg.wait_for_timeout(350)
          nd+=await pg.locator('figure.dgm-wrap').count()
          errs+=['%dpx ch%d %s'%(w,n,x) for x in await pg.evaluate(JS)]
        await pg.goto(U+'#/compass'); await pg.wait_for_timeout(400)
        nw=await pg.locator('.cwho').count()
        errs+=['%dpx %s'%(w,x) for x in await pg.evaluate(JC)]
        # move every "You" slider to each end and recheck
        for v in ('-2','2'):
          await pg.evaluate("(v)=>document.querySelectorAll('input[data-dim]').forEach(i=>{i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}))})",v)
          errs+=['%dpx you=%s %s'%(w,v,x) for x in await pg.evaluate(JC)]
          me=await pg.evaluate("()=>[...document.querySelectorAll('.cwho--me')].map(e=>e.parentNode.getAttribute('data-pos')).join(',')")
          if set(me.split(','))!={v}: errs.append('%dpx You marker not at %s: %s'%(w,v,me))
        await pg.evaluate("()=>document.querySelectorAll('input[data-dim]').forEach(i=>{i.value=0;i.dispatchEvent(new Event('input',{bubbles:true}))})")
        await pg.screenshot(path='/tmp/qd_compass_%d.png'%w,full_page=True)
        print(w,'chapters with diagrams',len(chs),'diagrams',nd,'compass names',nw)
        await c.close()
      await b.close()
  finally: srv.terminate()
  for e in sorted(set(errs)): print(e)
  print('ERRORS','none' if not errs else len(set(errs)))
asyncio.run(main())
