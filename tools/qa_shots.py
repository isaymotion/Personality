import asyncio,os,subprocess,sys
from playwright.async_api import async_playwright
APP=os.environ['APP'];U='http://127.0.0.1:8794/index.html'
async def main():
  srv=subprocess.Popen([sys.executable,'-m','http.server','8794','--bind','127.0.0.1'],cwd=APP,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
  await asyncio.sleep(1)
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(viewport={'width':430,'height':900}); pg=await c.new_page()
    await pg.goto(U+'#/ch/'+os.environ.get('CH','5')+'/diagrams'); await pg.wait_for_timeout(500)
    n=await pg.locator('svg').count(); print('svgs',n)
    els=pg.locator('main svg'); k=0
    for i in range(await els.count()):
      bb=await els.nth(i).bounding_box()
      if bb and bb['height']>150:
        await els.nth(i).screenshot(path=f'/tmp/dg{k}.png'); k+=1
    print('diagrams',k)
    for r,n in [('#/stages','st'),('#/ch/'+os.environ.get('CH','5')+'/theorist','th'),('#/scorecard','sc')]:
      await pg.goto(U+r); await pg.wait_for_timeout(400); await pg.screenshot(path=f'/tmp/s_{n}.png',full_page=True)
    await b.close()
  srv.terminate()
asyncio.run(main())
