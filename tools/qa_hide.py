import asyncio,os,subprocess,sys
from playwright.async_api import async_playwright
APP=os.environ['APP'];U='http://127.0.0.1:8791/index.html'
async def main():
  srv=subprocess.Popen([sys.executable,'-m','http.server','8791','--bind','127.0.0.1'],cwd=APP,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
  await asyncio.sleep(1)
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for w,h,name in [(1024,640,'ipad'),(390,844,'phone'),(1440,900,'desk')]:
      c=await b.new_context(viewport={'width':w,'height':h},color_scheme='dark'); pg=await c.new_page()
      await pg.goto(U+'#/ch/1'); await pg.wait_for_timeout(500)
      for i in range(6):
        await pg.mouse.wheel(0,220); await pg.wait_for_timeout(120)
      await pg.wait_for_timeout(500)
      r=await pg.evaluate("""()=>{const t=document.querySelector('.toolbar').getBoundingClientRect(),j=document.querySelector('.jump').getBoundingClientRect(),tb=document.querySelector('.topbar').getBoundingClientRect();return {hidden:document.body.classList.contains('tabbar-hidden'),toolBottom:t.bottom,jumpTop:j.top,jumpBottom:j.bottom,topbarBottom:tb.bottom}}""")
      print(name,'down',r); await pg.screenshot(path=f'/tmp/hide_{name}_down.png')
      await pg.mouse.wheel(0,-120); await pg.wait_for_timeout(600)
      r=await pg.evaluate("""()=>{const t=document.querySelector('.toolbar').getBoundingClientRect(),j=document.querySelector('.jump').getBoundingClientRect();return {hidden:document.body.classList.contains('tabbar-hidden'),toolTop:t.top,toolBottom:t.bottom,jumpTop:j.top}}""")
      print(name,'up',r); await pg.screenshot(path=f'/tmp/hide_{name}_up.png')
      await c.close()
    await b.close()
  srv.terminate()
asyncio.run(main())
