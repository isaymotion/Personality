import asyncio, subprocess, sys
from playwright.async_api import async_playwright
import os
OUT=os.environ.get('OUT','/tmp/qa3'); os.makedirs(OUT,exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8766','--bind','127.0.0.1'],cwd=os.environ.get('APP','/home/claude/personality'),stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
U='http://127.0.0.1:8766/index.html'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); errs=[]
    c=await b.new_context(viewport={'width':390,'height':844}); pg=await c.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto(U+'#/ch/2'); await pg.wait_for_timeout(400); await pg.screenshot(path=f'{OUT}/m1.png')
    await pg.evaluate("window.scrollTo(0,2600)"); await pg.wait_for_timeout(400); await pg.screenshot(path=f'{OUT}/m2.png')
    await pg.click('.jump summary'); await pg.wait_for_timeout(200); await pg.screenshot(path=f'{OUT}/m3.png')
    await pg.locator('.jump .jumpnav a').nth(6).click(); await pg.wait_for_timeout(2500); await pg.screenshot(path=f'{OUT}/m4.png')
    cur=await pg.inner_text('[data-jump-cur]'); top=await pg.evaluate("document.getElementById('sec-defenses').getBoundingClientRect().top"); jb=await pg.evaluate("document.querySelector('.jump').getBoundingClientRect().bottom")
    print('mobile current',cur,'| section top',round(top),'jump bar bottom',round(jb),'| open',await pg.evaluate("document.querySelector('.jump details').open"))
    ov=await pg.evaluate('document.documentElement.scrollWidth-window.innerWidth'); print('overflow',ov)
    d=await b.new_context(viewport={'width':1440,'height':860}); p2=await d.new_page(); p2.on('pageerror',lambda e:errs.append(str(e)))
    await p2.goto(U+'#/ch/2'); await p2.wait_for_timeout(400); await p2.locator('.jumpnav--side a').nth(9).click(); await p2.wait_for_timeout(900)
    await p2.locator('.readcol .sec').nth(9).locator('[data-mark]').click(); await p2.locator('.readcol .sec').nth(9).locator('.mark-read').click(); await p2.wait_for_timeout(200)
    await p2.screenshot(path=f'{OUT}/d1.png'); print('desktop current', await p2.evaluate("(document.querySelector('.jumpnav--side a.is-current')||{}).textContent"))
    t=await b.new_context(viewport={'width':820,'height':1100}); p3=await t.new_page(); await p3.goto(U+'#/ch/1/read/useful'); await p3.wait_for_timeout(700); await p3.screenshot(path=f'{OUT}/t1.png')
    print('tablet deep link current', await p3.inner_text('[data-jump-cur]'))
    print('ERRORS',errs or 'none'); await b.close()
try: asyncio.run(main())
finally: srv.terminate()
