import asyncio,os,subprocess,sys
from playwright.async_api import async_playwright
APP=os.environ['APP'];U='http://127.0.0.1:8792/index.html'
async def main():
  srv=subprocess.Popen([sys.executable,'-m','http.server','8792','--bind','127.0.0.1'],cwd=APP,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
  await asyncio.sleep(1); errs=[]
  async with async_playwright() as p:
    b=await p.chromium.launch()
    st="()=>({side:getComputedStyle(document.querySelector('.jumpnav--side')).display,bar:getComputedStyle(document.querySelector('.jump')).display,textW:Math.round(document.querySelector('.readcol .sec p').getBoundingClientRect().width),ov:document.documentElement.scrollWidth-innerWidth})"
    for w,h,name in [(1195,747,'tablet_land'),(1024,768,'ipad_land'),(820,1180,'ipad_port'),(1024,1366,'pro_port'),(390,844,'phone'),(1440,900,'desk')]:
      c=await b.new_context(viewport={'width':w,'height':h},color_scheme='dark'); pg=await c.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto(U+'#/ch/2'); await pg.wait_for_timeout(500)
      print(name,await pg.evaluate(st)); await pg.screenshot(path=f'/tmp/side_{name}.png')
      if name=='tablet_land':
        for i in range(8):
          await pg.mouse.wheel(0,260); await pg.wait_for_timeout(120)
        await pg.wait_for_timeout(500); await pg.screenshot(path='/tmp/side_scrolled.png')
        print(' current',await pg.evaluate("document.querySelector('.jumpnav--side a.is-current')?.textContent"), 'sideTop',await pg.evaluate("document.querySelector('.jumpnav--side').getBoundingClientRect().top"))
        await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(300)
        bb=await pg.locator('#textSizeBtn').bounding_box(); await pg.mouse.click(bb['x']+bb['width']/2,bb['y']+bb['height']/2); await pg.wait_for_timeout(300)
        await pg.screenshot(path='/tmp/side_panel.png')
        await pg.locator('input[name="secNav"][value="bar"]').check(force=True); await pg.wait_for_timeout(400)
        print(' after bar',await pg.evaluate(st)); await pg.screenshot(path='/tmp/side_bar.png')
        await pg.reload(); await pg.wait_for_timeout(500); print(' reload',await pg.evaluate(st))
      await c.close()
    await b.close()
  srv.terminate(); print('ERRORS',errs or 'none')
asyncio.run(main())
