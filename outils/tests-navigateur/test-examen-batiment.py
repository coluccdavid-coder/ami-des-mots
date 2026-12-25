# Ami des mots — v15.43 : atelier du bâtiment — la pièce touchée sort de l’ensemble (reste transparent, coupe 0-100 %), zoom petit à petit (+ / −, molette). Usage : python3 outils/tests-navigateur/test-examen-batiment.py .
import subprocess,time,json,sys,os,tempfile
ROOT=sys.argv[1] if len(sys.argv)>1 else '.'
OUT=tempfile.mkdtemp(prefix='examen-bat-')
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8786','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    p=b.new_page(viewport={'width':1280,'height':800}); errs=[]; csp=[]
    p.on('pageerror',lambda e: errs.append(str(e)[:200]))
    p.on('console',lambda m: m.type=='error' and csp.append(m.text[:160]))
    p.goto('http://127.0.0.1:8786/batiment-3d.html?m=split',wait_until='domcontentloaded',timeout=120000); p.wait_for_timeout(8000)
    p.screenshot(path=OUT+'/ex0.png')
    z0=p.evaluate("()=>BATIMENT3D.zoom()")
    p.click('#zoom-plus'); p.wait_for_timeout(1500); z1=p.evaluate("()=>BATIMENT3D.zoom()")
    p.mouse.move(800,400); 
    for i in range(3): p.mouse.wheel(0,-100); p.wait_for_timeout(150)
    p.wait_for_timeout(1500); z2=p.evaluate("()=>BATIMENT3D.zoom()")
    print('zoom',z0,z1,z2); bon=[z1>z0, z2>z1]
    btn=[x for x in p.query_selector_all('#pieces .btn') if 'Compresseur' in x.text_content()][0]; btn.click(); p.wait_for_timeout(1800)
    ex=p.evaluate("()=>BATIMENT3D.examen()"); print('examen', ex, p.is_visible('#bloc-examen'), p.text_content('#ex-nom')); bon+=[ex=='compresseur', p.is_visible('#bloc-examen')]
    p.screenshot(path=OUT+'/ex1.png')
    p.fill('#coupe-ex','50'); p.dispatch_event('#coupe-ex','input'); p.wait_for_timeout(600); p.screenshot(path=OUT+'/ex2.png')
    p.click('#quitter-ex'); p.wait_for_timeout(1500); ap=p.evaluate("()=>BATIMENT3D.examen()"); print('apres', ap, p.is_visible('#bloc-examen')); bon+=[ap is None, not p.is_visible('#bloc-examen')]
    p.click('#chaud'); p.wait_for_timeout(800); p.screenshot(path=OUT+'/chauffage.png'); p.click('#chaud'); p.wait_for_timeout(300)   # v15.44 : mode chauffage, autre circuit
    p.evaluate("()=>BATIMENT3D.charger('cycle')"); p.wait_for_timeout(1500); p.screenshot(path=OUT+'/cycle.png')
    p.evaluate("()=>BATIMENT3D.charger('tableau')"); p.wait_for_timeout(1500)
    p.evaluate("()=>BATIMENT3D.examiner('parafoudre')"); p.wait_for_timeout(1800); p.screenshot(path=OUT+'/ex3.png')
    bon.append(p.evaluate("()=>BATIMENT3D.examen()")=='parafoudre')
    p.click('#quiz-btn'); p.wait_for_timeout(500); q=p.evaluate("()=>BATIMENT3D.examen()"); print('quiz quitte examen', q); bon.append(q is None)
    print('ERR',errs, csp[:5]); bon.append(not errs and not csp); b.close()
finally: srv.terminate()
print(f'{sum(bon)}/{len(bon)} — captures dans {OUT}'); sys.exit(0 if all(bon) else 1)
