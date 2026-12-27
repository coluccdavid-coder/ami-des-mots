# Ami des mots — v15.50 : 🧾 « Contrôle comme en classe » dans un vrai Chrome (téléphone 390×844).
# Usage : python3 outils/tests-navigateur/test-controle-classe.py .
# Vérifie : bouton sur chaque trimestre (6e→3e), copie complète (A 6 q, B 3 affirmations, C problème 4 q), chrono, copie juste = 20/20,
# copie vide = 0/20 avec avertissement, note gardée sur l’écran des trimestres, corrigé détaillé, aucune vanne, aucune erreur.
import subprocess,time,sys,tempfile
ROOT=sys.argv[1] if len(sys.argv)>1 else '.'
OUT=tempfile.mkdtemp(prefix='controle-classe-')
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8791','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
bon=[]
def note(n,ok,info=''): print(('OK ' if ok else 'ÉCHEC ')+n, info); bon.append(bool(ok))
try:
  with sync_playwright() as pw:
    b=pw.chromium.launch(); p=b.new_page(viewport={'width':390,'height':844},locale='fr-FR',device_scale_factor=2,is_mobile=True,has_touch=True)
    err=[]; p.on('pageerror',lambda e: err.append(str(e)[:200]))
    p.add_init_script("window.CONFIG_JEU={MODE_PAYANT:false}; try{localStorage.setItem('ami_accueil3d','0')}catch(e){}")
    p.goto('http://127.0.0.1:8791/index.html',wait_until='load'); p.wait_for_selector('[data-a="entrer"],[data-a="maths"]',timeout=60000)
    if p.locator('[data-a="entrer"]').count(): p.click('[data-a="entrer"]')
    p.wait_for_selector('[data-a="maths"]',timeout=30000)
    p.click('[data-a="maths"]'); p.wait_for_selector('.coin-maths')
    for niv in ['6e','5e','4e','3e']:
      p.click(f'[data-a="maths-niveau"][data-v="{niv}"]'); p.evaluate("()=>AMI_MODULES.actions['maths-tri']()"); p.wait_for_selector('.trimestres-ecran')
      n=p.locator('[data-a="maths-controle-classe"]').count(); note(f'{niv} : bouton « Contrôle comme en classe » sur les 3 trimestres et le bilan', n==4, n)
      p.click('[data-a="maths"]'); p.wait_for_selector('.coin-maths')
    p.click('[data-a="maths-niveau"][data-v="4e"]'); p.evaluate("()=>AMI_MODULES.actions['maths-tri']()"); p.wait_for_selector('.trimestres-ecran')
    p.click('[data-a="maths-controle-classe"][data-v="T1"]'); p.wait_for_selector('#ccl-copie')
    st=p.evaluate("()=>({A:document.querySelectorAll('.ccl-ex')[0].querySelectorAll('li').length,B:document.querySelectorAll('.ccl-ex')[1].querySelectorAll(':scope > ol > li').length,C:document.querySelectorAll('.ccl-ex')[2].querySelectorAll('li').length,temps:document.getElementById('ccl-temps').textContent,ent:document.querySelector('.ccl-entete').textContent,large:document.documentElement.scrollWidth<=innerWidth+1})")
    note('copie : A 6 questions, B 3 affirmations, C 4 questions, chrono, en-tête', st['A']==6 and st['B']==3 and st['C']==4 and 'Temps restant' in st['temps'] and '55 minutes' in st['ent'] and '4e' in st['ent'], st)
    note('copie : rien ne déborde sur téléphone', st['large'])
    p.screenshot(path=OUT+'/copie-haut.png'); p.screenshot(path=OUT+'/copie-entiere.png',full_page=True)
    # Copie juste
    p.evaluate("""()=>{const k=AMI_CONTROLE_CLASSE.courante(); const coche=(n,v)=>{const e=[...document.querySelectorAll('#ccl-copie input[name="'+n+'"]')].find(x=>x.value===v); e.checked=true;};
      k.A.concat(k.C).forEach(q=>coche(q.id,q.bon)); k.B.forEach(q=>{coche(q.id+'v',q.vrai?'V':'F'); coche(q.id+'j',q.bon);});}""")
    p.click('[data-a="maths-controle-classe-rendre"]'); p.wait_for_selector('.ccl-fin')
    t=p.inner_text('.ccl-fin')
    note('copie juste : 20/20, détail A 6/6 B 6/6 C 8/8, corrigé', '20/20' in t and '6 / 6' in t and '8 / 8' in t and 'Corrigé et barème' in t, t[:120].replace('\n',' | '))
    note('pas de vanne pendant ni après la copie', '🦝' not in t and 'Prof Pi' not in t)
    p.screenshot(path=OUT+'/copie-note.png',full_page=True)
    # Copie vide : avertissement, puis 0/20
    p.click('[data-a="maths-controle-classe"][data-v="T1"]'); p.wait_for_selector('#ccl-copie')
    msg=[]; p.once('dialog',lambda d:(msg.append(d.message),d.accept()))
    p.click('[data-a="maths-controle-classe-rendre"]'); p.wait_for_selector('.ccl-fin')
    t=p.inner_text('.ccl-fin')
    note('copie vide : avertissement « pas répondu à 16 question(s) », puis 0/20', msg and '16' in msg[0] and '0/20' in t, (msg, t[:60]))
    p.click('[data-a="maths-tri"]'); p.wait_for_selector('.trimestres-ecran')
    tt=p.inner_text('.trimestres-ecran')
    note('note gardée sur l’écran des trimestres (dernière 0, meilleure 20)', 'dernière note 0/20 · meilleure 20/20' in tt, '')
    # Chrono : on fait comme si la durée était écoulée
    p.click('[data-a="maths-controle-classe"][data-v="bilan"]'); p.wait_for_selector('#ccl-copie')
    p.evaluate("()=>{AMI_CONTROLE_CLASSE.courante().debut-=56*60000}"); p.wait_for_selector('.ccl-fin',timeout=5000)
    note('temps écoulé : copie ramassée automatiquement', 'ramassée' in p.inner_text('.ccl-fin'))
    # v15.51 : CP (sans vrai/faux justifié), terminale (approfondissement), SVT 4e et histoire CE1 (matières)
    def ouvrir(js, sel): p.evaluate(js); p.wait_for_selector(sel)
    ouvrir("()=>{AMI_MODULES.api.etatMaths().niveau='CP'; AMI_MODULES.actions['maths-tri']()}", '.trimestres-ecran')
    p.click('[data-a="maths-controle-classe"][data-v="T3"]'); p.wait_for_selector('#ccl-copie')
    st=p.evaluate("()=>({ex:document.querySelectorAll('.ccl-ex').length,A:document.querySelectorAll('.ccl-ex')[0].querySelectorAll('li').length,C:document.querySelectorAll('.ccl-ex')[1].querySelectorAll('li').length,t:document.querySelector('.ccl-entete').textContent})")
    note('CP : 2 exercices (10 questions rapides + problème en 5), sans calculatrice, 20 min', st['ex']==2 and st['A']==10 and st['C']==5 and 'Sans calculatrice' in st['t'] and '20 minutes' in st['t'], st)
    p.screenshot(path=OUT+'/cp.png',full_page=True)
    ouvrir("()=>{AMI_MODULES.api.etatMaths().niveau='Tle'; AMI_MODULES.actions['maths-tri']()}", '.trimestres-ecran')
    p.click('[data-a="maths-controle-classe"][data-v="T2"]'); p.wait_for_selector('#ccl-copie')
    h=p.inner_text('.ccl-ex:nth-of-type(3) h3')
    note('Tle : exercice C « Approfondissement » sur un chapitre nommé', 'Approfondissement (8 points)' in h and len(h.split('·')[-1].strip())>2, h)
    ouvrir("()=>{AMI_MODULES.api.etatMatieres().niveau='4e'; AMI_MODULES.actions['mat-tri']('svt')}", '.trimestres-ecran')
    n=p.locator('[data-a="mat-controle-classe"]').count(); note('SVT 4e : un bouton par trimestre + bilan', n==4, n)
    p.click('[data-a="mat-controle-classe"][data-v="svt|T1"]'); p.wait_for_selector('#ccl-copie')
    p.evaluate("""()=>{const k=AMI_CONTROLE_CLASSE.courante(); const coche=(n,v)=>{[...document.querySelectorAll('#ccl-copie input[name="'+n+'"]')].find(x=>x.value===v).checked=true;};
      k.A.concat(k.C).forEach(q=>coche(q.id,q.bon)); k.B.forEach(q=>{coche(q.id+'v',q.vrai?'V':'F'); coche(q.id+'j',q.bon);});}""")
    p.screenshot(path=OUT+'/svt.png',full_page=True)
    p.click('[data-a="maths-controle-classe-rendre"]'); p.wait_for_selector('.ccl-fin')
    t=p.inner_text('.ccl-fin')
    note('SVT : 20/20, questions de cours 8/8, approfondissement 6/6', '20/20' in t and '8 / 8' in t and '6 / 6' in t, t[:140].replace('\n',' | '))
    p.click('.ccl-fin [data-a="mat-tri"]'); p.wait_for_selector('.trimestres-ecran')
    note('SVT : note gardée sur l’écran des trimestres de SVT', 'dernière note 20/20' in p.inner_text('.trimestres-ecran'))
    ouvrir("()=>{AMI_MODULES.api.etatMatieres().niveau='CE1'; AMI_MODULES.actions['mat-tri']('histoire')}", '.trimestres-ecran')
    p.click('[data-a="mat-controle-classe"][data-v="histoire|T2"]'); p.wait_for_selector('#ccl-copie')
    st=p.evaluate("()=>({ex:document.querySelectorAll('.ccl-ex').length,large:document.documentElement.scrollWidth<=innerWidth+1})")
    note('Questionner le monde CE1 : 2 exercices, rien ne déborde', st['ex']==2 and st['large'], st)
    note('aucune erreur', not err, err[:3])
    b.close()
finally: srv.terminate()
print(f'{sum(bon)}/{len(bon)} — captures dans {OUT}'); sys.exit(0 if all(bon) else 1)
