import os, asyncio, subprocess, sys
from playwright.async_api import async_playwright
srv=subprocess.Popen([sys.executable,'-m','http.server','8768','--bind','localhost'],cwd=os.environ.get('APP','../personality'),stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); ctx=await b.new_context(); pg=await ctx.new_page()
    await pg.goto('http://localhost:8768/'); await pg.wait_for_timeout(1500)
    await pg.evaluate("caches.open('stahl-9.9.9').then(c=>c.put('/x',new Response('keep')))")
    btn=pg.locator('#offline-slot button, .offline button').filter(has_text='Download').first
    await btn.evaluate('b=>b.click()'); await pg.wait_for_timeout(4000)
    await pg.reload(); await pg.wait_for_timeout(1500)
    txt=await pg.evaluate("(document.querySelector('#offline-slot')||document.body).innerText")
    print('saved' if 'Saved on this device' in txt else 'NOT SAVED: '+txt[-300:])
    await ctx.set_offline(True); await pg.goto('http://localhost:8768/#/ch/1/quiz'); await pg.wait_for_timeout(1200)
    print('offline load ok' if await pg.locator('#runner .opt').count() else 'OFFLINE FAIL')
    print('other cache', await pg.evaluate("caches.keys()"))
    await b.close()
asyncio.run(main()); srv.terminate()
