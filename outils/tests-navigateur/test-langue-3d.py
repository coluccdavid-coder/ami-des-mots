# Ami des mots — v15.40 : interface des espaces 3D dans la langue choisie (?lang=xx) dans un vrai navigateur : <html lang>, titre, boutons du quiz traduits, aucune erreur de page, et le français reste intact. Usage : python3 outils/tests-navigateur/test-langue-3d.py .
import subprocess, time, sys, os, tempfile
from playwright.sync_api import sync_playwright
ROOT=sys.argv[1] if len(sys.argv) > 1 else '.'
OUT=tempfile.mkdtemp(prefix='langue3d-')
ATTENDU={('batiment-3d','en'):'3D building workshop',('univers-3d','de'):'Sonnensystem und Universum',('galerie-nasa-3d','es'):'Galería 3D',('atelier-aero-3d','it'):'Laboratorio del prototipista',('anatomie-3d','pt'):'Atlas anatómico 3D',('batiment-3d','fr'):'Atelier du bâtiment en 3D'}
srv=subprocess.Popen(['python3','-m','http.server','8783','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
ok=0
try:
    with sync_playwright() as pw:
        b=pw.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for (page,lang),titre in ATTENDU.items():
            p=b.new_page(viewport={'width':1280,'height':800}); errs=[]
            p.on('pageerror', lambda e: errs.append(str(e)))
            p.goto(f'http://127.0.0.1:8783/{page}.html?lang={lang}&perf=0', wait_until='domcontentloaded', timeout=120000)
            p.wait_for_timeout(8000)
            i=p.evaluate("()=>({lang:document.documentElement.lang,title:document.title,quiz:(document.getElementById('quiz-btn')||{}).textContent||''})")
            bon = i['lang']==lang and titre in i['title'] and not errs and (lang=='fr' or 'Lancer le quiz' not in i['quiz'])
            if page=='batiment-3d' and lang=='en':   # v15.42 : chaque texte des 4 maquettes passé par T() a sa traduction (sauf repères techniques)
                for m in ['tableau','chaudiere','split','cycle']: p.evaluate(f"()=>BATIMENT3D.charger('{m}')"); p.wait_for_timeout(800)
                sans = p.evaluate("()=>[...window.__T3D_VUS].filter(s => /[a-zà-ÿ]{3}/.test(s) && window.T3D(s) === s)")
                if sans: print('  sans traduction :', sans[:5])
                bon = bon and not sans
            if page=='anatomie-3d':   # v15.48 : l’atlas aussi (organes, chapitres, et chaque texte passé par T() traduit)
                p.wait_for_function("()=>!document.getElementById('chargement')", timeout=180000)
                bon = bon and p.evaluate("()=>window.ANATOMIE.organes[0][1]")=='Coração' and p.evaluate("()=>[...(window.__T3D_VUS||[])].filter(s=>window.T3D(s)===s).length")==0
            if page=='atelier-aero-3d':   # v15.47 : l’atelier aussi (fiches, et chaque texte passé par T() traduit)
                bon = bon and p.evaluate("()=>window.ATELIER3D.modeles.avion.nom")=='Aereo di linea' and p.evaluate("()=>[...(window.__T3D_VUS||[])].filter(s=>window.T3D(s)===s).length")==0
            if page=='galerie-nasa-3d':   # v15.46 : les fiches de la galerie aussi
                bon = bon and p.evaluate("()=>Object.values(window.GALERIE_NASA.modeles)[0].nom").startswith('Estación Espacial Internacional')
            if page=='univers-3d':   # v15.42 : les fiches aussi
                bon = bon and p.evaluate("()=>window.UNIVERS3D.planetes[2].nom")=='Erde'
            p.screenshot(path=os.path.join(OUT,f'{page}_{lang}.png')); p.close()
            print(('OK ' if bon else 'ÉCHEC ')+page+' '+lang, i, errs[:2]); ok+=bon
        b.close()
finally:
    srv.terminate()
print(f'{ok}/{len(ATTENDU)} — captures dans {OUT}')
sys.exit(0 if ok==len(ATTENDU) else 1)
