import asyncio, subprocess, sys, os
from playwright.async_api import async_playwright
import os
OUT=os.environ.get('OUT','/tmp/qa2'); os.makedirs(OUT,exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8766','--bind','127.0.0.1'],cwd=os.environ.get('APP','/home/claude/personality'),stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
U='http://127.0.0.1:8766/index.html'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); errs=[]
    c=await b.new_context(viewport={'width':390,'height':844}); pg=await c.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)))
    for r,n in [('#/versus','versus'),('#/ch/15/theorist','theorist3'),('#/ch/15/diagrams','diagrams3'),('#/stages','stages'),('#/lineage','lineage'),('#/case','case'),('#/ch/2/theorist','theorist'),('#/scorecard','scorecard'),('#/compass','compass'),('#/ch/2/diagrams','diagrams'),('#/ch/2','read')]:
      await pg.goto(U+r); await pg.wait_for_timeout(350)
      if n=='stages': await pg.locator('.stg').nth(2).click()
      if n=='case': await pg.locator('details.lens summary').first.click()
      if n=='scorecard': await pg.locator('details.lens summary').first.click()
      if n=='read': await pg.evaluate("document.querySelector('.seealso').scrollIntoView()")
      await pg.screenshot(path=f'{OUT}/{n}.png',full_page=(n!='read'))
      ov=await pg.evaluate('document.documentElement.scrollWidth-window.innerWidth'); 
      if ov>1: errs.append(f'overflow {r} {ov}')
    # tagalog
    await pg.evaluate("localStorage.setItem('ptt:v1:lang','\"tl\"')"); await pg.goto(U+'#/ch/2'); await pg.reload(); await pg.wait_for_timeout(300); await pg.screenshot(path=f'{OUT}/tl_ch.png')
    await pg.goto(U+'#/'); await pg.wait_for_timeout(300); await pg.screenshot(path=f'{OUT}/tl_home.png',full_page=True)
    d=await b.new_context(viewport={'width':1280,'height':720}); p2=await d.new_page(); p2.on('pageerror',lambda e:errs.append(str(e)))
    await p2.goto(U+'#/present/15'); await p2.wait_for_timeout(300); total=int((await p2.inner_text('.deck__n')).split('/')[1]); over=[]
    for i in range(1,total):
      sh=await p2.evaluate("(()=>{var s=document.querySelector('.deck__slide');return [s.scrollHeight,s.clientHeight]})()")
      if sh[0]>sh[1]+12: over.append((i,sh[0]-sh[1]))
      if i in (3,4): await p2.screenshot(path=f'{OUT}/deck{i}.png')
      await p2.keyboard.press('ArrowRight'); await p2.wait_for_timeout(15)
    print('slides',total,'overflowing',over)
    for r,n in [('#/stages','d_stages'),('#/lineage','d_lineage'),('#/versus','d_versus')]:
      await p2.goto(U+r); await p2.wait_for_timeout(300); await p2.screenshot(path=f'{OUT}/{n}.png')
    await p2.goto(U+'#/sheet/15'); await p2.wait_for_timeout(300); await p2.pdf(path=f'{OUT}/sheet2.pdf',format='A4',margin={'top':'10mm','bottom':'10mm','left':'11mm','right':'11mm'})
    print('ERRORS',errs or 'none'); await b.close()
try: asyncio.run(main())
finally: srv.terminate()
