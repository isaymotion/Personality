import asyncio, subprocess, sys, os, json
from playwright.async_api import async_playwright
import os
ROOT=os.environ.get('APP','../personality'); OUT=os.environ.get('OUT','/tmp/qa'); os.makedirs(OUT,exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8765','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
ROUTES=['#/','#/chapters','#/ch/1','#/ch/1/terms','#/ch/1/cards','#/ch/1/quiz','#/ch/1/hy','#/ch/1/alike','#/ch/1/diagrams','#/ch/1/drills','#/ch/1/drills/pole','#/ch/1/drills/perspective','#/ch/1/cases','#/ch/1/cases/five-lenses','#/review','#/quiz','#/quiz/missed','#/hy','#/compare','#/theorists','#/compass','#/scorecard','#/match','#/alike','#/diagrams','#/trainers','#/cases','#/ch/1/explain','#/ch/1/read/useful','#/exam','#/progress','#/plan','#/explain','#/notes','#/present/1','#/present/1/5','#/sheet/1','#/ch/2','#/ch/2/terms','#/ch/2/cards','#/ch/2/quiz','#/ch/2/hy','#/ch/2/alike','#/ch/2/diagrams','#/ch/2/drills','#/ch/2/explain','#/ch/2/cases','#/ch/2/theorist','#/theorist/2','#/present/2','#/sheet/2','#/match/theorist','#/ch/3','#/ch/3/terms','#/ch/3/cards','#/ch/3/quiz','#/ch/3/hy','#/ch/3/alike','#/ch/3/diagrams','#/ch/3/drills','#/ch/3/explain','#/ch/3/cases','#/ch/3/theorist','#/present/3','#/sheet/3','#/ch/4','#/ch/4/terms','#/ch/4/cards','#/ch/4/quiz','#/ch/4/hy','#/ch/4/alike','#/ch/4/diagrams','#/ch/4/drills','#/ch/4/explain','#/ch/4/cases','#/ch/4/theorist','#/present/4','#/sheet/4','#/ch/5','#/ch/5/terms','#/ch/5/cards','#/ch/5/quiz','#/ch/5/hy','#/ch/5/alike','#/ch/5/diagrams','#/ch/5/drills','#/ch/5/explain','#/ch/5/cases','#/ch/5/theorist','#/present/5','#/sheet/5','#/ch/6','#/ch/6/terms','#/ch/6/cards','#/ch/6/quiz','#/ch/6/hy','#/ch/6/alike','#/ch/6/diagrams','#/ch/6/drills','#/ch/6/explain','#/ch/6/cases','#/ch/6/theorist','#/present/6','#/sheet/6','#/ch/7','#/ch/7/terms','#/ch/7/cards','#/ch/7/quiz','#/ch/7/hy','#/ch/7/alike','#/ch/7/diagrams','#/ch/7/drills','#/ch/7/explain','#/ch/7/cases','#/ch/7/theorist','#/present/7','#/sheet/7','#/ch/8','#/ch/8/terms','#/ch/8/cards','#/ch/8/quiz','#/ch/8/hy','#/ch/8/alike','#/ch/8/diagrams','#/ch/8/drills','#/ch/8/explain','#/ch/8/cases','#/ch/8/theorist','#/present/8','#/sheet/8','#/ch/9','#/ch/9/terms','#/ch/9/cards','#/ch/9/quiz','#/ch/9/hy','#/ch/9/alike','#/ch/9/diagrams','#/ch/9/drills','#/ch/9/explain','#/ch/9/cases','#/ch/9/theorist','#/ch/10','#/ch/10/terms','#/ch/10/cards','#/ch/10/quiz','#/ch/10/hy','#/ch/10/alike','#/ch/10/diagrams','#/ch/10/drills','#/ch/10/explain','#/ch/10/cases','#/ch/10/theorist','#/ch/11','#/ch/11/terms','#/ch/11/cards','#/ch/11/quiz','#/ch/11/hy','#/ch/11/alike','#/ch/11/diagrams','#/ch/11/drills','#/ch/11/explain','#/ch/11/cases','#/ch/11/theorist','#/ch/12','#/ch/12/terms','#/ch/12/cards','#/ch/12/quiz','#/ch/12/hy','#/ch/12/alike','#/ch/12/diagrams','#/ch/12/drills','#/ch/12/explain','#/ch/12/cases','#/ch/12/theorist','#/ch/13','#/ch/13/terms','#/ch/13/cards','#/ch/13/quiz','#/ch/13/hy','#/ch/13/alike','#/ch/13/diagrams','#/ch/13/drills','#/ch/13/explain','#/ch/13/cases','#/ch/13/theorist','#/ch/14','#/ch/14/terms','#/ch/14/cards','#/ch/14/quiz','#/ch/14/hy','#/ch/14/alike','#/ch/14/diagrams','#/ch/14/drills','#/ch/14/explain','#/ch/14/cases','#/ch/14/theorist','#/ch/15','#/ch/15/terms','#/ch/15/cards','#/ch/15/quiz','#/ch/15/hy','#/ch/15/alike','#/ch/15/diagrams','#/ch/15/drills','#/ch/15/explain','#/ch/15/cases','#/ch/15/theorist','#/ch/16','#/ch/16/terms','#/ch/16/cards','#/ch/16/quiz','#/ch/16/hy','#/ch/16/alike','#/ch/16/diagrams','#/ch/16/drills','#/ch/16/explain','#/ch/16/cases','#/ch/16/theorist','#/ch/17','#/ch/17/terms','#/ch/17/cards','#/ch/17/quiz','#/ch/17/hy','#/ch/17/alike','#/ch/17/diagrams','#/ch/17/drills','#/ch/17/explain','#/ch/17/cases','#/ch/17/theorist','#/ch/17/drills/bandura-disengage','#/ch/17/cases/bandura-time-sheets','#/ch/18','#/ch/18/terms','#/ch/18/cards','#/ch/18/quiz','#/ch/18/hy','#/ch/18/alike','#/ch/18/diagrams','#/ch/18/drills','#/ch/18/explain','#/ch/18/cases','#/ch/18/theorist','#/ch/18/drills/rm-need','#/ch/18/drills/rm-whose','#/ch/18/cases/rm-two-faces','#/ch/19','#/ch/19/terms','#/ch/19/cards','#/ch/19/quiz','#/ch/19/hy','#/ch/19/alike','#/ch/19/diagrams','#/ch/19/drills','#/ch/19/explain','#/ch/19/cases','#/ch/19/theorist','#/ch/19/drills/kelly-corollary','#/ch/19/drills/kelly-complete','#/ch/19/cases/kelly-ship-to-shore','#/present/19','#/sheet/19','#/versus/10/18/19','#/present/16','#/sheet/16','#/versus/15/16','#/present/11','#/sheet/11','#/present/10','#/sheet/10','#/versus/10/11','#/versus/8/10/11','#/present/9','#/sheet/9','#/versus/8/9','#/versus/3/6/9','#/versus/6/8','#/versus/2/7/8','#/versus/6/7','#/versus/2/3/7','#/versus/5/6','#/versus/2/3/6','#/versus/4/5','#/versus/2/4/5','#/versus/2/3','#/versus/2/4','#/versus/2/3/4','#/versus','#/stages','#/lineage','#/case','#/glossary','#/glossary/P','#/search/validity','#/about','#/whats-new']
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    errs=[]
    for scheme in ['light','dark']:
      ctx=await b.new_context(viewport={'width':390,'height':844},color_scheme=scheme,device_scale_factor=1)
      pg=await ctx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
      for r in ROUTES:
        await pg.goto('http://127.0.0.1:8765/index.html'+r); await pg.wait_for_timeout(250)
        ov=await pg.evaluate('document.documentElement.scrollWidth-window.innerWidth')
        if ov>1: errs.append(f'overflow {ov}px {r} {scheme}')
        h=await pg.evaluate("document.querySelector('main').innerText.length")
        if h<40: errs.append(f'empty {r}')
        if scheme=='light' or r in ('#/ch/1','#/ch/1/diagrams','#/compass','#/ch/1/cards'):
          await pg.screenshot(path=f"{OUT}/{scheme}_{r.strip('#/').replace('/','_') or 'home'}.png")
      await ctx.close()
    # interactions
    ctx=await b.new_context(viewport={'width':390,'height':844}); pg=await ctx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://127.0.0.1:8765/index.html#/ch/1/cards'); await pg.wait_for_timeout(300)
    await pg.click('#fc'); await pg.wait_for_timeout(600)
    assert await pg.locator('.rate').count()==1, 'no rate'
    await pg.screenshot(path=f'{OUT}/i_card_back.png')
    await pg.click('[data-rate="3"]'); await pg.wait_for_timeout(200)
    srs=await pg.evaluate("localStorage.getItem('ptt:v1:srs')"); assert 'ch1/' in srs, srs
    # term popover
    await pg.goto('http://127.0.0.1:8765/index.html#/ch/1'); await pg.wait_for_timeout(300)
    await pg.locator('button.term').first.click(); await pg.wait_for_timeout(200)
    assert await pg.is_visible('.termpop'); await pg.screenshot(path=f'{OUT}/i_term.png')
    t=await pg.inner_text('.termpop'); assert 'Not in the glossary' not in t, t
    # every term resolves
    missing=await pg.evaluate("""(()=>{var out=[];document.querySelectorAll('button.term').forEach(b=>out.push(b.dataset.term));return out})()""")
    await pg.keyboard.press('Escape')
    await pg.click('.mark-read >> nth=0'); rd=await pg.evaluate("localStorage.getItem('ptt:v1:read')"); assert 'intro' in rd
    # quiz
    await pg.goto('http://127.0.0.1:8765/index.html#/ch/1/quiz'); await pg.wait_for_timeout(300)
    for i in range(32):
      await pg.locator('#runner .opt').first.click(); await pg.wait_for_timeout(30)
      await pg.click('[data-run="next"]'); await pg.wait_for_timeout(30)
    assert await pg.locator('.result-card').count()==1; await pg.screenshot(path=f'{OUT}/i_quiz_result.png',full_page=True)
    # drill pole (grid)
    await pg.goto('http://127.0.0.1:8765/index.html#/ch/1/drills/pole'); await pg.wait_for_timeout(300)
    await pg.locator('#runner .opt').nth(2).click(); await pg.wait_for_timeout(100); await pg.screenshot(path=f'{OUT}/i_drill.png',full_page=True)
    # match
    await pg.goto('http://127.0.0.1:8765/index.html#/match'); await pg.wait_for_timeout(300)
    await pg.locator('#runner .opt').first.click(); await pg.screenshot(path=f'{OUT}/i_match.png')
    # compass slider
    await pg.goto('http://127.0.0.1:8765/index.html#/compass'); await pg.wait_for_timeout(300)
    await pg.locator('input[data-dim="tel"]').fill('2'); await pg.wait_for_timeout(100)
    mc=await pg.evaluate("localStorage.getItem('ptt:v1:myCompass')"); assert '"tel":2' in mc, mc
    # diagram tap
    await pg.goto('http://127.0.0.1:8765/index.html#/ch/1/diagrams'); await pg.wait_for_timeout(300)
    await pg.locator('.dgm__node').first.click(); txt=await pg.inner_text('.dgm__info >> nth=0'); assert 'Theory' in txt, txt
    await pg.screenshot(path=f'{OUT}/i_diagram.png')
    # case reveal + note
    await pg.goto('http://127.0.0.1:8765/index.html#/ch/1/cases/five-lenses'); await pg.wait_for_timeout(300)
    await pg.fill('textarea[data-case-note]','test note'); await pg.click('[data-reveal-all]')
    # search
    await pg.goto('http://127.0.0.1:8765/index.html#/search/teleology'); await pg.wait_for_timeout(300)
    n=await pg.locator('.result').count(); assert n>0
    # backup export payload
    data=await pg.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('ptt:v1:'))"); 
    print('stored keys',data)
    await ctx.close(); await b.close()
    print('terms on page',len(missing))
    print('ERRORS',errs if errs else 'none')
asyncio.run(main()); srv.terminate()
