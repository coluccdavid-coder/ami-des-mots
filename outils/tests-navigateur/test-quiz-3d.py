# Ami des mots — v15.38 : quiz 3D dans un vrai navigateur (bâtiment, prototypiste, système solaire). Usage : pip install playwright && playwright install chromium && python3 outils/tests-navigateur/test-quiz-3d.py .
import asyncio, sys, subprocess, time, os, tempfile
from playwright.async_api import async_playwright
ROOT=sys.argv[1] if len(sys.argv) > 1 else '.'
srv=subprocess.Popen(['python3','-m','http.server','8781','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1)
async def run():
    ok=0; ko=0
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for page_name in ['batiment-3d.html?m=tableau', 'atelier-aero-3d.html?m=avion', 'univers-3d.html']:
            pg=await b.new_page(viewport={'width':1280,'height':800}); errs=[]
            pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto('http://127.0.0.1:8781/'+page_name, wait_until='domcontentloaded', timeout=120000)
            try:
                await pg.wait_for_function('window.QUIZ_3D', timeout=180000)
                await pg.wait_for_timeout(4000)
                await pg.click('#quiz-btn')
                await pg.wait_for_timeout(1500)
                q=await pg.inner_text('#quiz-q'); a=await pg.evaluate('QUIZ_3D.attendu()'); cles=await pg.evaluate('QUIZ_3D.cles()')
                await pg.evaluate('x => QUIZ_3D.repondre(x)', a); await pg.wait_for_timeout(300)
                r1=await pg.inner_text('#quiz-r'); s1=await pg.inner_text('#quiz-score')
                await pg.wait_for_timeout(4500)
                a2=await pg.evaluate('QUIZ_3D.attendu()'); faux=[c for c in cles if c!=a2][0]
                await pg.evaluate('x => QUIZ_3D.repondre(x)', faux); await pg.wait_for_timeout(300)
                r2=await pg.inner_text('#quiz-r'); s2=await pg.inner_text('#quiz-score')
                await pg.screenshot(path=os.path.join(os.environ.get('CAPTURES', tempfile.gettempdir()), page_name.split('.')[0]+'.png'))
                good = q.startswith('👉') and r1.startswith('✅') and 'Score : 1 / 1' in s1 and r2.startswith('😅') and 'Score : 1 / 2' in s2 and not errs
                print(('OK ' if good else 'KO ')+page_name, '|', q[:60], '|', r1[:50], '|', r2[:110], '|', s2, '|', len(cles), errs[:2])
                ok+=good; ko+= not good
            except Exception as e:
                print('KO', page_name, e, errs[:3]); ko+=1
        await b.close()
    print('bilan', ok, ko)
asyncio.run(run()); srv.terminate()
