import asyncio, subprocess, sys, os
from playwright.async_api import async_playwright
ROOT=os.environ.get('APP','/home/claude/personality'); OUT=os.environ.get('OUT','/tmp/qa1'); os.makedirs(OUT,exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8766','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
U='http://127.0.0.1:8766/index.html'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); errs=[]
    ctx=await b.new_context(viewport={'width':390,'height':844}); pg=await ctx.new_page()
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append('console '+m.text) if m.type=='error' else None)
    async def go(r,w=300): await pg.goto(U+r); await pg.wait_for_timeout(w)
    # read extras
    await go('#/ch/1'); await pg.screenshot(path=f'{OUT}/read_top.png')
    await pg.locator('[data-mark]').first.click(); await pg.locator('[data-note-toggle]').first.click()
    await pg.locator('textarea[data-note]').first.fill('My note on the intro'); await pg.wait_for_timeout(100)
    el=pg.locator('.sec').first; await el.scroll_into_view_if_needed(); await pg.screenshot(path=f'{OUT}/read_sec.png')
    await go('#/notes'); await pg.screenshot(path=f'{OUT}/notes.png',full_page=True)
    assert 'My note' in await pg.input_value('textarea[data-note]')
    # deep link
    await go('#/ch/1/read/useful',500); y=await pg.evaluate('window.scrollY'); assert y>500, y
    # explain
    await go('#/ch/1/explain'); await pg.locator('.explain summary').first.click(); await pg.locator('[data-xrate="2"]').first.click(); await pg.wait_for_timeout(100)
    assert '1 of 9' in await pg.inner_text('[data-explain-tally]'); await pg.screenshot(path=f'{OUT}/explain.png')
    # exam
    await go('#/exam'); await pg.screenshot(path=f'{OUT}/exam_setup.png',full_page=True)
    await pg.evaluate("()=>{const i=document.querySelector('input[name=\"count\"][value=\"10\"]');i.scrollIntoView({block:'center'});i.click()}"); await pg.click('[data-exam-setup] button[type=submit]'); await pg.wait_for_timeout(300)
    for i in range(10):
      await pg.locator('#exam .opt').nth(i%4).click(); await pg.wait_for_timeout(30)
      if i==3: await pg.click('[data-x="flag"]'); await pg.screenshot(path=f'{OUT}/exam_run.png',full_page=True)
      if i<9: await pg.click('[data-x="next"]')
    await pg.click('[data-x="submit"]'); await pg.wait_for_timeout(50); await pg.screenshot(path=f'{OUT}/exam_confirm.png',full_page=True)
    await pg.click('[data-x="submit-yes"]'); await pg.wait_for_timeout(300)
    assert await pg.locator('.result-card').count()==1; await pg.screenshot(path=f'{OUT}/exam_result.png',full_page=True)
    await go('#/progress'); await pg.screenshot(path=f'{OUT}/progress.png',full_page=True)
    # plan
    await go('#/plan'); await pg.fill('input[name=target]','2027-03-31'); await pg.click('[data-plan-form] button[type=submit]'); await pg.wait_for_timeout(200)
    assert await pg.locator('table.plan tr').count()==20; await pg.screenshot(path=f'{OUT}/plan.png',full_page=True)
    await go('#/'); await pg.screenshot(path=f'{OUT}/home.png',full_page=True)
    await go('#/sheet/1'); await pg.screenshot(path=f'{OUT}/sheet.png',full_page=True)
    # listen (speech may be silent headless; just check the bar appears and no errors)
    await go('#/ch/1'); n=await pg.locator('[data-listen-ch]').count()
    if n: await pg.click('[data-listen-ch]'); await pg.wait_for_timeout(400); print('listenbar', await pg.locator('.listenbar:not([hidden])').count()); await pg.screenshot(path=f'{OUT}/listen.png'); await pg.click('[data-l="next"]'); await pg.click('[data-l="toggle"]'); await pg.click('[data-l="stop"]')
    else: print('no TTS in this browser')
    # presenter desktop
    c2=await b.new_context(viewport={'width':1280,'height':720}); p2=await c2.new_page(); p2.on('pageerror',lambda e:errs.append(str(e)))
    await p2.goto(U+'#/present/1'); await p2.wait_for_timeout(300); await p2.screenshot(path=f'{OUT}/deck1.png')
    total=int((await p2.inner_text('.deck__n')).split('/')[1]); print('slides',total)
    for i in range(3): await p2.keyboard.press('ArrowRight')
    await p2.screenshot(path=f'{OUT}/deck4.png')
    over=[]
    for i in range(4,total+1):
      await p2.keyboard.press('ArrowRight'); await p2.wait_for_timeout(20)
      sh=await p2.evaluate("(()=>{var s=document.querySelector('.deck__slide');return [s.scrollHeight,s.clientHeight]})()")
      if sh[0]>sh[1]+2: over.append((i+1,sh))
      t=await p2.inner_text('.deck__slide h2, .deck__slide h1')
      if 'Look' in (await p2.inner_text('.deck__slide')) and not os.path.exists(f'{OUT}/deck_alike.png') and await p2.locator('.deck__cols').count(): await p2.screenshot(path=f'{OUT}/deck_alike.png')
      if await p2.locator('.deck__dg').count() and not os.path.exists(f'{OUT}/deck_dg.png'): await p2.screenshot(path=f'{OUT}/deck_dg.png')
      if await p2.locator('.deck__q').count() and not os.path.exists(f'{OUT}/deck_q.png'): await p2.screenshot(path=f'{OUT}/deck_q.png')
    print('slides needing scroll at 1280x720',over)
    await p2.keyboard.press('Escape'); await p2.wait_for_timeout(200); assert '#/ch/1' in p2.url and not await p2.evaluate("document.body.classList.contains('presenting')")
    await p2.goto(U+'#/progress'); await p2.wait_for_timeout(200); await p2.screenshot(path=f'{OUT}/d_progress.png')
    await p2.goto(U+'#/sheet/1'); await p2.wait_for_timeout(200); await p2.emulate_media(media='print'); await p2.screenshot(path=f'{OUT}/d_sheet_print.png',full_page=True)
    await p2.pdf(path=f'{OUT}/sheet.pdf',format='A4',margin={'top':'12mm','bottom':'12mm','left':'12mm','right':'12mm'})
    print('ERRORS',errs or 'none'); await b.close()
try: asyncio.run(main())
finally: srv.terminate()
