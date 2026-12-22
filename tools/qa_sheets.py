"""Print every summary sheet and count pages (must be 1 for Ch1, 2 for the rest).
APP=<app folder> FIG=<figtree woff2 file, optional> python3 qa_sheets.py
github/Google fonts are blocked in the workspace: get the real font with
  npm i @fontsource-variable/figtree  (files/figtree-latin-wght-normal.woff2)
The app sets @page 10mm, so only that margin counts as an error; 12.7mm is shown for information.
Without FIG the wider fallback font is measured (what an offline first visit prints)."""
import asyncio,subprocess,sys,os,pymupdf
from playwright.async_api import async_playwright
APP=os.environ.get('APP','/home/claude/personality'); FIG=os.environ.get('FIG'); OUT=os.environ.get('OUT','/tmp/qa_sheets'); os.makedirs(OUT,exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8791','--bind','127.0.0.1'],cwd=APP,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
CSS="@font-face{font-family:Figtree;font-weight:300 900;src:url(https://fonts.gstatic.com/f.woff2) format('woff2')}"
async def main():
  errs=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(viewport={'width':1280,'height':800},service_workers='block'); g=await c.new_page()
    H={'Access-Control-Allow-Origin':'*'}
    async def css(r): await (r.fulfill(status=200,content_type='text/css',headers=H,body=CSS) if FIG else r.abort())
    async def font(r): await (r.fulfill(status=200,content_type='font/woff2',headers=H,body=open(FIG,'rb').read()) if FIG else r.abort())
    await c.route('https://fonts.googleapis.com/**',css); await c.route('https://fonts.gstatic.com/**',font)
    for n in range(1,20):
      await g.goto(f'http://127.0.0.1:8791/index.html#/sheet/{n}'); await g.evaluate("document.fonts.ready"); await g.wait_for_timeout(250); row=[]; css0=await g.evaluate_handle("document.head.appendChild(document.createElement('style'))")
      for fmt in ('A4','Letter'):
        for m in ('10mm','12.7mm'):
          f=f'{OUT}/{n}_{fmt}_{m}.pdf'; await css0.evaluate('(e,m)=>{e.textContent="@page{margin:"+m+"}"}',m); await g.pdf(path=f,format=fmt,margin=dict(top=m,bottom=m,left=m,right=m))
          d=pymupdf.open(f); bl=[x[3] for x in d[-1].get_text('blocks')]; row.append(f'{fmt} {m}: {len(d)}p {max(bl or [0])/d[-1].rect.height:.0%}')
          if m=='10mm' and len(d)>(1 if n==1 else 2): errs.append(f'ch{n} {fmt} {m} {len(d)}p')
      print(n,' | '.join(row))
    await b.close()
  print('ERRORS',errs or 'none')
try: asyncio.run(main())
finally: srv.terminate()
