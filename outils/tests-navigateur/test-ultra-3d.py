# Ami des mots — v15.39 : ✨ Ultra dans un vrai navigateur (bâtiment, système solaire, galerie) : la case suit ?ultra=1 / ?ultra=0, aucune erreur de page, captures avant/après. Usage : python3 outils/tests-navigateur/test-ultra-3d.py .
import asyncio, subprocess, time, sys, os, tempfile
from playwright.async_api import async_playwright
ROOT=sys.argv[1] if len(sys.argv) > 1 else '.'
srv=subprocess.Popen(['python3','-m','http.server','8782','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
async def run():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for u in ['batiment-3d.html?m=chaudiere&ultra=1&perf=0', 'batiment-3d.html?m=chaudiere&ultra=0&perf=0', 'univers-3d.html?ultra=1&perf=0', 'univers-3d.html?ultra=0&perf=0', 'galerie-nasa-3d.html?ultra=1&perf=0', 'galerie-nasa-3d.html?ultra=0&perf=0']:
            pg=await b.new_page(viewport={'width':1280,'height':800}); errs=[]; cons=[]
            pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: cons.append(m.text) if m.type=='error' else None)
            await pg.goto('http://127.0.0.1:8782/'+u, wait_until='domcontentloaded', timeout=120000)
            await pg.wait_for_timeout(25000)
            ch=await pg.evaluate("document.getElementById('ultra') && document.getElementById('ultra').checked")
            nm=os.path.join(os.environ.get('CAPTURES', tempfile.gettempdir()), 'u_'+u.split('.')[0]+('_on' if 'ultra=1' in u else '_off')+'.png')
            await pg.screenshot(path=nm)
            print(u, 'ultra coché:', ch, 'erreurs:', errs[:3], [c for c in cons if 'google' not in c][:3])
            await pg.close()   # v15.53 : une page à la fois (les espaces 3D laissés ouverts tournaient en arrière-plan et ralentissaient les suivants)
        await b.close()
asyncio.run(run()); srv.terminate()
