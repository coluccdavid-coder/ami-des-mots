# Ami des mots — v15.49 : la 3D sur téléphone sans page blanche (js/secours-3d.js). Usage : python3 outils/tests-navigateur/test-secours-3d.py .
# 1. Sans WebGL : écran de secours et version simple (galerie en français, atlas en espagnol), sans erreur.
# 2. Script 3D qui ne se charge pas : écran « La 3D n’a pas pu démarrer » avec « Réessayer en mode léger ».
# 3. Contexte WebGL perdu en cours de route (mémoire du téléphone) : écran « La 3D s’est arrêtée ».
# 4. Chargement lent : bandeau ; « Mode léger » relance la page en définition 1×, Ultra coupé, bouton pour revenir.
# 5. Téléphone normal (390×844) : l’espace s’ouvre sans écran de secours ni bandeau.
import subprocess,time,sys,tempfile
ROOT=sys.argv[1] if len(sys.argv)>1 else '.'
OUT=tempfile.mkdtemp(prefix='secours3d-')
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8787','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
U='http://127.0.0.1:8787/'
bon=[]
def note(nom, ok, info=''):
  print(('OK ' if ok else 'ÉCHEC ')+nom, info); bon.append(bool(ok))
def page(b, mobile=True):
  p=b.new_page(viewport={'width':390,'height':844} if mobile else {'width':1280,'height':800}, device_scale_factor=3 if mobile else 1, is_mobile=mobile, has_touch=mobile)
  p.errs=[]; p.on('pageerror',lambda e: p.errs.append(str(e)[:200])); return p
try:
  with sync_playwright() as pw:
    # 1. Sans WebGL
    b=pw.chromium.launch(args=['--disable-3d-apis','--disable-webgl','--disable-webgl2'])
    p=page(b); p.goto(U+'galerie-nasa-3d.html',wait_until='domcontentloaded',timeout=120000); p.wait_for_timeout(3000)
    vis=p.is_visible('#secours-3d'); n=p.evaluate("()=>document.querySelectorAll('#simple-3d details').length"); sans_bouton=not p.query_selector('#secours-3d [data-act="simple"]'); t=p.inner_text('#secours-3d h1') if vis else ''
    p.screenshot(path=OUT+'/sans-webgl-galerie.png'); note('sans WebGL, galerie : écran + version simple', vis and n>=60 and sans_bouton and 'pas disponible' in t, f'{t!r} fiches={n}')
    p.close()
    p=page(b); p.goto(U+'anatomie-3d.html?lang=es',wait_until='domcontentloaded',timeout=120000); p.wait_for_timeout(3000)
    txt=p.text_content('#secours-3d') if p.is_visible('#secours-3d') else ''
    note('sans WebGL, atlas en espagnol : version simple traduite', 'no está disponible' in txt and 'Corazón' in txt and 'Órganos' in txt, txt[:90].replace('\n',' | '))
    p.screenshot(path=OUT+'/sans-webgl-atlas-es.png'); p.close()
    p=page(b); p.goto(U+'batiment-3d.html',wait_until='domcontentloaded',timeout=120000); p.wait_for_timeout(3000)
    txt=p.inner_text('#secours-3d') if p.is_visible('#secours-3d') else ''
    note('sans WebGL, bâtiment : écran + message honnête', 'pas disponible' in txt and 'n’existe pas encore' in txt and 'Retour' in txt, txt[:60].replace('\n',' | ')); p.close()
    b.close()
    b=pw.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    # 2. Script qui ne se charge pas
    p=page(b); p.route('**/js/atelier-aero-3d.js', lambda r: r.abort())
    p.goto(U+'atelier-aero-3d.html',wait_until='domcontentloaded',timeout=120000); p.wait_for_timeout(6000)
    txt=p.inner_text('#secours-3d') if p.is_visible('#secours-3d') else ''
    note('script manquant : écran « pas pu démarrer » + mode léger', 'pas pu démarrer' in txt and p.is_visible('#secours-3d [data-act="leger"]'), txt[:50])
    p.click('#secours-3d [data-act="simple"]'); p.wait_for_timeout(500)
    note('… et sa version simple (atelier)', p.evaluate("()=>document.querySelectorAll('#simple-3d details').length")>=10); p.close()
    # 3. Contexte perdu
    p=page(b); p.goto(U+'univers-3d.html?perf=0',wait_until='domcontentloaded',timeout=120000)
    p.wait_for_function("()=>!document.getElementById('chargement')",timeout=120000); p.wait_for_timeout(1500)
    note('téléphone 390×844 : univers ouvert sans écran de secours', not p.is_visible('#secours-3d') and not p.is_visible('#bandeau-3d') and not p.errs, str(p.errs[:2]))
    p.evaluate("()=>{const c=document.querySelector('canvas'); const gl=c.getContext('webgl2')||c.getContext('webgl'); gl.getExtension('WEBGL_lose_context').loseContext();}")
    p.wait_for_timeout(2500); txt=p.inner_text('#secours-3d') if p.is_visible('#secours-3d') else ''
    p.screenshot(path=OUT+'/contexte-perdu.png'); note('contexte WebGL perdu : écran « s’est arrêtée »', 's’est arrêtée' in txt, txt[:40]); p.close()
    # 4. Chargement lent → mode léger
    p=page(b); p.goto(U+'galerie-nasa-3d.html?secours=lent&perf=0',wait_until='domcontentloaded',timeout=120000); p.wait_for_timeout(1500)
    note('chargement lent : bandeau', p.is_visible('#bandeau-3d'))
    p.click('#bandeau-3d [data-act="leger"]'); p.wait_for_load_state('domcontentloaded'); p.wait_for_function("()=>!document.getElementById('chargement')",timeout=120000); p.wait_for_timeout(2500)
    etat=p.evaluate("()=>({leger:window.MODE_LEGER_3D, dpr:window.devicePixelRatio, url:location.search, ultra:document.getElementById('ultra')?document.getElementById('ultra').checked:null, bouton:!!document.getElementById('leger-3d')})")
    note('mode léger : 1×, Ultra coupé, bouton pour revenir', etat['leger'] and etat['dpr']==1 and etat['ultra'] in (False,None) and etat['bouton'] and not p.errs, str(etat))
    p.screenshot(path=OUT+'/mode-leger.png')
    p.click('#leger-3d'); p.wait_for_load_state('domcontentloaded'); p.wait_for_timeout(1500)
    note('retour à la qualité normale', p.evaluate("()=>!window.MODE_LEGER_3D && window.devicePixelRatio===3"), p.evaluate("()=>location.search")); p.close()
    # 5. Atlas sur téléphone, sans écran de secours
    p=page(b); p.goto(U+'anatomie-3d.html?perf=0',wait_until='domcontentloaded',timeout=180000)
    p.wait_for_function("()=>!document.getElementById('chargement')",timeout=180000); p.wait_for_timeout(1500)
    p.screenshot(path=OUT+'/atlas-telephone.png')
    note('téléphone 390×844 : atlas ouvert sans écran de secours', not p.is_visible('#secours-3d') and not p.is_visible('#bandeau-3d') and not p.errs, str(p.errs[:2])); p.close()
    b.close()
finally: srv.terminate()
print(f'{sum(bon)}/{len(bon)} — captures dans {OUT}'); sys.exit(0 if all(bon) else 1)
