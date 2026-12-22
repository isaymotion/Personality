"""Open every BOOK.LINKS target in local clones of the other apps (/tmp/other/<Repo>) and print the page heading and landing position."""
import asyncio,subprocess,sys
from playwright.async_api import async_playwright
P=[subprocess.Popen([sys.executable,'-m','http.server',str(q),'--bind','127.0.0.1'],cwd=d,stdout=-3,stderr=-3) for q,d in ((8795,'/home/claude/personality'),(8796,'/tmp/other'))]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(viewport={'width':390,'height':844},service_workers='block'); g=await c.new_page(); seen={}
    for n in range(1,20):
      await g.goto(f'http://127.0.0.1:8795/index.html#/ch/{n}'); await g.wait_for_timeout(300)
      L=await g.eval_on_selector_all('.seealso a','e=>e.map(x=>[x.href,x.textContent])')
      if n in(11,17): await g.locator('.seealso').screenshot(path=f'/tmp/see{n}.png')
      for h,t in L:
        if h not in seen:
          q=await c.new_page(); await q.goto(h.replace('https://isaymotion.github.io','http://127.0.0.1:8796')); await q.wait_for_timeout(1500)
          seen[h]=await q.evaluate("[...document.querySelectorAll('main h1')].map(x=>x.innerText)[0]+' || y='+Math.round(scrollY)+' top h2: '+([...document.querySelectorAll('main h2,main h3')].filter(x=>x.getBoundingClientRect().top>40)[0]||{}).innerText"); await q.close()
        print(n,h.split('.io/')[1],'|',t,'=>',seen[h])
      if not L: print(n,'NO LINKS')
    await b.close()
try: asyncio.run(main())
finally: [x.terminate() for x in P]
