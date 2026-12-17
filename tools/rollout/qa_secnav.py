"""Generic check of the side section list / drop-down. Env: APP (dir), ROUTE (hash), SIDE (css selector of side list), BAR (selector of drop-down wrapper), TEXT (selector of a paragraph in the reading column), OUT (dir), PORT."""
import asyncio,os,subprocess,sys,json
from playwright.async_api import async_playwright
E=os.environ;APP=E['APP'];PORT=E.get('PORT','8801');U=f'http://127.0.0.1:{PORT}/index.html';OUT=E.get('OUT','/tmp/secnav');os.makedirs(OUT,exist_ok=True)
SIDE=E['SIDE'];BAR=E['BAR'];TEXT=E['TEXT'];ROUTE=E['ROUTE']
ST="""([S,B,T])=>{const v=s=>{const e=document.querySelector(s);if(!e)return 'missing';const r=e.getBoundingClientRect();return getComputedStyle(e).display==='none'||r.width===0?'hidden':'shown'};const p=document.querySelector(T);
return {side:v(S),bar:v(B),textW:p?Math.round(p.getBoundingClientRect().width):null,ov:document.documentElement.scrollWidth-innerWidth,cur:(document.querySelector(S+' .is-current')||{}).textContent||null}}"""
async def main():
  srv=subprocess.Popen([sys.executable,'-m','http.server',PORT,'--bind','127.0.0.1'],cwd=APP,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
  await asyncio.sleep(1); errs=[]; res={}
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for w,h,name in [(1195,747,'tablet_land'),(1024,768,'ipad_land'),(820,1180,'ipad_port'),(1024,1366,'pro_port'),(390,844,'phone'),(1440,900,'desk')]:
      c=await b.new_context(viewport={'width':w,'height':h},color_scheme='dark' if name=='tablet_land' else 'light',service_workers='block'); pg=await c.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto(U+ROUTE); await pg.wait_for_timeout(1200)
      res[name]=await pg.evaluate(ST,[SIDE,BAR,TEXT]); print(name,res[name]); await pg.screenshot(path=f'{OUT}/{name}.png')
      if name in('tablet_land','desk'):
        for i in range(8):
          await pg.mouse.wheel(0,300); await pg.wait_for_timeout(120)
        await pg.wait_for_timeout(600); r=await pg.evaluate(ST,[SIDE,BAR,TEXT]); print('  scrolled current:',(r['cur'] or '')[:50].replace('\n',' '))
        if name=='tablet_land': await pg.screenshot(path=f'{OUT}/tablet_scrolled.png')
        await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(400)
        bb=await pg.locator('#textSizeBtn').bounding_box(); await pg.mouse.click(bb['x']+bb['width']/2,bb['y']+bb['height']/2); await pg.wait_for_timeout(400)
        n=await pg.locator('input[name="secNav"]').count(); print('  Aa option radios',n)
        if name=='tablet_land': await pg.screenshot(path=f'{OUT}/panel.png')
        await pg.locator('input[name="secNav"][value="bar"]').check(force=True); await pg.wait_for_timeout(400); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
        r=await pg.evaluate(ST,[SIDE,BAR,TEXT]); print('  bar mode',r)
        if name=='tablet_land': await pg.screenshot(path=f'{OUT}/barmode.png')
        for i in range(6):
          await pg.mouse.wheel(0,260); await pg.wait_for_timeout(120)
        await pg.wait_for_timeout(600)
        hid=await pg.evaluate("(B)=>{const e=document.querySelector(B);const r=e.getBoundingClientRect();const tb=document.querySelector('.topbar').getBoundingClientRect();return {hiddenClass:document.body.classList.contains('tabbar-hidden'),barBottom:Math.round(r.bottom),topbarBottom:Math.round(tb.bottom)}}",BAR); print('  bar after scroll down',hid)
        await pg.mouse.wheel(0,-150); await pg.wait_for_timeout(600)
        hid=await pg.evaluate("(B)=>{const e=document.querySelector(B);const r=e.getBoundingClientRect();return {barTop:Math.round(r.top),barBottom:Math.round(r.bottom)}}",BAR); print('  bar after scroll up',hid)
        await pg.reload(); await pg.wait_for_timeout(1200); r=await pg.evaluate(ST,[SIDE,BAR,TEXT]); print('  after reload',r['side'],r['bar'])
        await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(300)
        bb=await pg.locator('#textSizeBtn').bounding_box(); await pg.mouse.click(bb['x']+bb['width']/2,bb['y']+bb['height']/2); await pg.wait_for_timeout(400)
        await pg.locator('input[name="secNav"][value="side"]').check(force=True); await pg.wait_for_timeout(400)
        r=await pg.evaluate(ST,[SIDE,BAR,TEXT]); print('  back to side',r['side'],r['bar'])
      await c.close()
    await b.close()
  srv.terminate(); print('ERRORS',errs or 'none')
asyncio.run(main())
