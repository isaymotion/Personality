# Applied questions: Quiz page, missed list, Exam mode, and that saved chapter scores are untouched. APP=<app folder> python3 qa_applied.py
import asyncio, subprocess, sys, os, json
from playwright.async_api import async_playwright
ROOT=os.environ.get('APP','/home/claude/personality'); OUT=os.environ.get('OUT','/tmp/qa_ap'); os.makedirs(OUT,exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8777','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
U='http://127.0.0.1:8777/index.html'; P='ptt:v1:'
SEED={'best':{'quiz:mixed':85,'quiz:ch2':90,'exam:all':77},'mistakes':{'ch2/q01':1},'stats':{'ch2/q01':[1,3]},'exams':[{'d':20000,'r':7,'n':10,'s':60,'lim':600,'chs':[2]}]}
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); errs=[]
    ctx=await b.new_context(viewport={'width':390,'height':844}); pg=await ctx.new_page()
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append('console '+m.text) if m.type=='error' else None)
    await pg.goto(U); await pg.evaluate("([P,s])=>{for(const k in s)localStorage.setItem(P+k,JSON.stringify(s[k]))}",[P,SEED]); await pg.reload()
    get=lambda k: pg.evaluate("k=>JSON.parse(localStorage.getItem(k))",P+k)
    async def go(r): await pg.goto(U+r); await pg.wait_for_timeout(300)
    def ok(c,m):
      if not c: errs.append('FAIL '+m)
    async def answer(right):
      return await pg.evaluate("""r=>{const t=document.querySelector('.q-card__q').textContent;const q=APPLIED.find(x=>x.q===t);if(!q)return null;const k=r?q.answer:(q.answer+1)%4;const e=document.querySelector('[data-opt="'+k+'"],[data-xopt="'+k+'"]');e.click();return q.id}""",right)
    await go('#/quiz'); ok('ractice' not in await pg.inner_text('.q-card__top'),'chapter quiz has no applied item')
    await go('#/quiz/applied'); ok('Original practice' in await pg.inner_text('.q-card__top'),'label on quiz'); await pg.screenshot(path=OUT+'/quiz.png',full_page=True)
    seen=[]
    for i in range(20):
      seen.append(await answer(i not in(0,1)))
      if i==0: await pg.screenshot(path=OUT+'/quiz_wrong.png',full_page=True); ok('Re-read: Ch. ' in await pg.inner_text('.reread'),'re-read link')
      await pg.click('[data-run="next"]')
    ok(len(set(seen))==20 and None not in seen,'20 different'); await pg.screenshot(path=OUT+'/quiz_result.png',full_page=True)
    best=await get('best'); ok(best=={**SEED['best'],'quiz:applied':90},'best '+json.dumps(best))
    await go('#/'); await go('#/quiz/applied'); nxt=await pg.evaluate("APPLIED.find(x=>x.q===document.querySelector('.q-card__q').textContent).id"); ok(nxt not in seen,'unseen first')
    m=await get('mistakes'); ok(set(m)=={'ch2/q01','ap/'+seen[0],'ap/'+seen[1]},'mistakes '+str(m))
    await go('#/quiz/missed'); ok('Missed only (3)' in await pg.inner_text('.filters') and '1 / 3' in await pg.inner_text('.q-card__top'),'missed list has all 3')
    for i in range(3):
      if not await answer(True): await pg.evaluate("document.querySelector('[data-opt=\"'+CH[2].quiz.find(q=>q.id==='q01').answer+'\"]').click()")
      await pg.click('[data-run="next"]')
    ok(await get('mistakes')=={},'cleared')
    # exam
    async def exam(src,n,chs=None):
      await go('#/'); await go('#/exam')
      if chs: await pg.evaluate("c=>document.querySelectorAll('input[name=ch]').forEach(x=>{if(x.checked!==c.includes(+x.value))x.click()})",chs)
      await pg.evaluate("([s,n])=>{document.querySelector('input[name=src][value='+s+']').click();document.querySelector('input[name=count][value=\"'+n+'\"]').click()}",[src,n])
      t=await pg.inner_text('[data-exam-avail]'); await pg.click('[data-exam-setup] button[type=submit]'); await pg.wait_for_timeout(250); return t
    await go('#/exam'); ok(await pg.evaluate("document.querySelector('input[name=src]:checked').value")=='ch','default is chapter'); await pg.screenshot(path=OUT+'/exam_setup.png',full_page=True)
    for src,n,best_key in (('ch',10,'exam:all'),('ap',20,'exam:applied'),('mix',30,'exam:mixed')):
      before=await get('best'); await exam(src,n); ap=0; N=await pg.locator('.exam__n').count(); ok(N==n,'count '+src+str(N))
      for i in range(n):
        r=await answer(True); ap+=bool(r)
        ok(bool(r)==(await pg.locator('.exam .q-card__src').count()==1),'exam label')
        if i==0 and src=='ap': await pg.screenshot(path=OUT+'/exam_run.png',full_page=True)
        if i<n-1: await pg.click('[data-x="next"]')
      ok(ap=={'ch':0,'ap':20,'mix':10}[src],'applied share '+src+' '+str(ap))
      await pg.click('[data-x="submit"]'); await pg.click('[data-x="submit-yes"]'); await pg.wait_for_timeout(250)
      now=await get('best'); ch={k for k in now if now[k]!=before.get(k)}; ok(ch<={best_key},'only own best changes '+src+str(ch))
      await pg.screenshot(path=OUT+'/exam_result_'+src+'.png',full_page=True)
    ok((await get('exams'))[-1]==SEED['exams'][0],'old exam row kept')
    await exam('ch',10); await go('#/'); t=await exam('ap',10,[2]); ok(' 0 applied' in t and 'compares four' in await pg.inner_text('[data-exam-avail]') and '#/exam/run' not in pg.url,'one chapter: message, no exam '+t); await pg.screenshot(path=OUT+'/exam_none.png',full_page=True)
    print(await exam('ap',0,[2,3,4,5,6,7,8]))
    ok((await get('best'))['quiz:ch2']==90 and (await get('best'))['quiz:mixed']==85,'chapter bests')
    await go('#/exam'); await pg.screenshot(path=OUT+'/exam_hist.png',full_page=True)
    await go('#/progress'); await pg.screenshot(path=OUT+'/progress.png',full_page=True)
    for w in (320,390,820,1280):
      await pg.set_viewport_size({'width':w,'height':844})
      for r in ('#/quiz/applied','#/exam'): await go(r); ok(await pg.evaluate("document.documentElement.scrollWidth<=innerWidth"),f'overflow {w} {r}')
    await pg.evaluate("document.documentElement.setAttribute('data-theme','dark')"); await go('#/quiz/applied'); await pg.screenshot(path=OUT+'/quiz_1280.png')
    print('ERRORS',errs or 'none')
asyncio.run(main()); srv.kill()
