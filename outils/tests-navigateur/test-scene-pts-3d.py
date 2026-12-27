# Ami des mots — v15.62 / v15.64 : scènes d’infraction en 3D (police scientifique) dans un vrai Chrome.
# Usage : python3 outils/tests-navigateur/test-scene-pts-3d.py .
# Pour chacune des trois scènes (appartement, véhicule, départ de feu) : démarrage sans erreur, image éclairée et détaillée,
# traces latentes cachées puis visibles en lumière spécialisée, constatation parfaite (tenue, vue d’ensemble, photo puis bonne
# technique pour les 10 traces) = 100 / 100, 10 cavaliers et 10 scellés, rapport. Mode examen : un seul essai, compte rendu noté,
# score final sur 100. Interface en anglais traduite.
import subprocess,time,sys,tempfile
from playwright.sync_api import sync_playwright
from PIL import Image, ImageStat
ROOT=sys.argv[1] if len(sys.argv)>1 else '.'; OUT=tempfile.mkdtemp(prefix='scene-pts-3d-')
srv=subprocess.Popen(['python3','-m','http.server','8798','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
bon=[]
def note(n,ok,info=''): print(('OK ' if ok else 'ÉCHEC ')+n, info); bon.append(bool(ok))
GL=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
PARFAIT="""()=>{ for(const t of SCENE_PTS.traces){ SCENE_PTS_3D.ouvrir(t.id); const b=document.getElementById('b-photo'); if(b) b.click(); SCENE_PTS_3D.choisir(t.id,0); } }"""
try:
  with sync_playwright() as pw:
    b=pw.chromium.launch(args=GL); err=[]
    for s in ['appartement','vehicule','incendie']:
      p=b.new_page(viewport={'width':1280,'height':800}); p.on('pageerror',lambda e: err.append(str(e)[:200]))
      p.goto('http://127.0.0.1:8798/scene-pts-3d.html?s='+s+'&perf=0',wait_until='load'); p.wait_for_timeout(7000)
      note(s+' : démarrage', p.evaluate("()=>!!window.SCENE_PTS_3D && SCENE_PTS_3D.choix===%r && !document.getElementById('chargement')" % s))
      p.screenshot(path=OUT+'/'+s+'.png'); st=ImageStat.Stat(Image.open(OUT+'/'+s+'.png').convert('L').crop((340,0,1280,800)))
      note(s+' : image éclairée et détaillée', 25<st.mean[0]<235 and st.stddev[0]>15, 'moyenne %.0f, contraste %.0f'%(st.mean[0],st.stddev[0]))
      note(s+' : latentes cachées', p.evaluate("()=>Object.values(SCENE_PTS_3D.LATENTES).length>=2 && Object.values(SCENE_PTS_3D.LATENTES).every(m=>!m.visible)"))
      p.click('#b-tenue'); p.click('#b-ensemble'); p.click('#b-lumiere'); p.wait_for_timeout(400)
      note(s+' : latentes visibles en lumière spécialisée', p.evaluate("()=>Object.values(SCENE_PTS_3D.LATENTES).every(m=>m.visible)"))
      p.evaluate(PARFAIT)
      e=p.evaluate("()=>{ const E=SCENE_PTS_3D.etat(); return { score:E.score, ordre:E.ordre.length, erreurs:E.erreurs.length, scelles:document.querySelectorAll('#scelles li').length, cav:SCENE_PTS_3D.objets ? 1 : 0 }; }")
      note(s+' : constatation parfaite 100 / 100', e['score']==100 and e['ordre']==10 and e['erreurs']==0 and e['scelles']==10, str(e))
      p.click('#b-lumiere'); p.evaluate("()=>SCENE_PTS_3D.aller('ensemble')"); p.wait_for_timeout(1200); p.screenshot(path=OUT+'/'+s+'-cavaliers.png')
      p.click('#b-clore'); p.wait_for_timeout(300); note(s+' : rapport', 'Score : 100 / 100' in p.inner_text('#rapport-corps'))
      if s=='vehicule':
        p.click('#r-fermer'); p.click('#b-examen'); p.wait_for_timeout(1200)
        note('examen : chronomètre', p.inner_text('#chrono-examen').startswith('⏱️ 1'), p.inner_text('#chrono-examen'))
        p.click('#b-tenue'); p.click('#b-ensemble'); p.click('#b-lumiere')
        p.evaluate("""()=>{ for(const t of SCENE_PTS.traces){ SCENE_PTS_3D.ouvrir(t.id); const b=document.getElementById('b-photo'); if(b) b.click(); SCENE_PTS_3D.choisir(t.id, t.id==='v-megot'?1:0); SCENE_PTS_3D.choisir(t.id,0); } }""")
        x=p.evaluate("()=>{ const E=SCENE_PTS_3D.etat(); return { juste:Object.values(E.traces).filter(t=>t.juste).length, fait:Object.values(E.traces).filter(t=>t.fait).length }; }")
        note('examen : un seul essai par trace', x=={'juste':9,'fait':10}, str(x))
        p.click('#b-clore'); p.wait_for_timeout(300); note('examen : compte rendu demandé', p.is_visible('#cr-texte'))
        p.fill('#cr-texte', "En tenue complète (combinaison, gants), photographie de la vue d’ensemble puis de chaque trace avec un témoin métrique. Fragments de verre, antivol, volant écouvillonné, rétroviseur et poignée à la poudre, ticket de péage, mégot du cendrier, semelle relevée, cheveux de l’appui-tête, numéro de série. Lumière spécialisée pour les traces latentes. Dix scellés.")
        p.click('#cr-rendre'); p.wait_for_timeout(300); t=p.inner_text('#rapport-corps')
        e=p.evaluate("()=>SCENE_PTS_3D.etat()"); note('examen : score final (gestes sur 80 + compte rendu sur 20)', e['rapportPts']==20 and e['score']==round(94*0.8)+20 and 'Correction' in t, 'rapport %s, score %s'%(e['rapportPts'],e['score']))
      p.close()
    q=b.new_page(viewport={'width':1280,'height':800}); q.goto('http://127.0.0.1:8798/scene-pts-3d.html?s=incendie&lang=en&perf=0',wait_until='load'); q.wait_for_timeout(5000)
    tx=q.inner_text('#panneau'); note('interface en anglais', '3D crime scene' in tx and 'Gear up' in tx and 'Fire outbreak' in tx and 'Exam mode' in tx)
    note('aucune erreur', not err, '; '.join(err[:3])); b.close()
finally:
  srv.terminate()
print('Images :', OUT); print('RÉSULTAT :', 'tout est bon' if all(bon) else 'des vérifications ont échoué'); sys.exit(0 if all(bon) else 1)
