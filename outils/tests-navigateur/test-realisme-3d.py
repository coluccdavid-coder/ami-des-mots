# Ami des mots — v15.53 : réalisme 3D (vraies photos des planètes, éclairage photographique, garde-fou Ultra) dans un vrai Chrome.
# Usage : python3 outils/tests-navigateur/test-realisme-3d.py .
# Vérifie : 4 espaces éclairés par une vraie photo à 360°, la Voie lactée et les photos HD dans le système solaire, la Terre visible
# en Ultra (plus de tache noire ni de carré blanc dus au halo), le mode léger qui garde l’ancien éclairage, aucune erreur.
import subprocess,time,sys,os,tempfile
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT=sys.argv[1] if len(sys.argv)>1 else '.'; OUT=tempfile.mkdtemp(prefix='realisme-3d-')
srv=subprocess.Popen(['python3','-m','http.server','8797','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
bon=[]
def note(n,ok,info=''): print(('OK ' if ok else 'ÉCHEC ')+n, info); bon.append(bool(ok))
GL=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
try:
  with sync_playwright() as pw:
    b=pw.chromium.launch(args=GL); err=[]
    def page(url, attente=16000):
      p=b.new_page(viewport={'width':1280,'height':800}); p.on('pageerror',lambda e: err.append(url+' : '+str(e)[:160]))
      p.goto('http://127.0.0.1:8797/'+url,wait_until='load'); p.wait_for_timeout(attente); return p
    for f,h in [('galerie-nasa-3d.html?m=iss','studio'),('atelier-aero-3d.html','warehouse'),('batiment-3d.html','lab'),('anatomie-3d.html','studio')]:
      p=page(f, 22000 if 'anatomie' in f else 16000); e=p.evaluate("()=>document.documentElement.dataset.eclairage||''")
      note(f.split('.')[0]+' : éclairage photographique « '+h+' »', e==h, e); p.close()
    p=page('univers-3d.html?ultra=1&astre=terre', 22000)
    st=p.evaluate("""()=>({ciel:document.documentElement.dataset.voieLactee||'', credits:(document.getElementById('credits-cartes')||{}).textContent||''})""")
    note('système solaire : carte du ciel chargée et crédit Solar System Scope (CC BY 4.0)', st['ciel']=='1' and 'Solar System Scope' in st['credits'] and 'CC BY 4.0' in st['credits'], st['ciel'])
    p.evaluate("()=>{const i=document.getElementById('info'); if(i) i.style.display='none'}"); p.screenshot(path=OUT+'/terre-ultra.png')
    hi=Image.open(OUT+'/terre-ultra.png').convert('L').crop((380,120,900,680)).histogram(); tot=sum(hi); clair=sum(hi[61:])/tot; blanc=sum(hi[250:])/tot
    # Avec le défaut, la tache noire avalait la Terre (clair ≈ 0) ou un carré blanc saturé apparaissait (blanc élevé).
    note('Terre en Ultra : visible, sans tache noire ni carré blanc du halo', clair>0.08 and blanc<0.02, {'clair':round(clair,3),'blanc':round(blanc,4)})
    p.close()
    p=page('univers-3d.html?ultra=1&leger=1', 16000)
    st=p.evaluate("()=>({ciel:document.documentElement.dataset.voieLactee||'', ecl:document.documentElement.dataset.eclairage||''})")
    note('mode léger : pas de carte du ciel (économie de mémoire)', st['ciel']=='', st); p.close()
    p=page('galerie-nasa-3d.html?leger=1&m=iss', 14000); note('mode léger : la galerie garde l’ancien éclairage', p.evaluate("()=>document.documentElement.dataset.eclairage||''")=='', ''); p.close()
    # Contrôle déterministe du garde-fou : un petit carré produit un pixel invalide (NaN) sur fond gris, passe dans le rendu Ultra.
    # Sans garde-fou, le halo étale la valeur invalide en grande tache ; avec, seul le carré lui-même reste sombre.
    p=page('univers-3d.html?leger=1', 6000)
    r=p.evaluate("""async()=>{ const THREE=await import('three'); const U=await import('./js/ultra-3d.js');
      const rendu=new THREE.WebGLRenderer({antialias:false, preserveDrawingBuffer:true}); rendu.setPixelRatio(1); rendu.setSize(200,200,false);
      rendu.toneMapping=THREE.ACESFilmicToneMapping; rendu.setClearColor(0x808080,1);
      const sc=new THREE.Scene(), cam=new THREE.OrthographicCamera(-100,100,100,-100,0.1,10); cam.position.z=5;
      const m=new THREE.Mesh(new THREE.PlaneGeometry(6,6), new THREE.ShaderMaterial({ uniforms:{ z:{ value:0 } }, vertexShader:'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader:'uniform float z; void main(){ float n = z / z; gl_FragColor = vec4(vec3(n), 1.0); }' })); sc.add(m);
      const u=U.rendreUltra(rendu, sc, cam, {}); u.regler(true); u.taille && u.taille(); rendu.setSize(200,200,false); u.rendre(); u.rendre();
      const c=document.createElement('canvas'); c.width=200; c.height=200; const g=c.getContext('2d'); g.drawImage(rendu.domElement,0,0,200,200); const d=g.getImageData(0,0,200,200).data; let sombres=0;
      for(let i=0;i<d.length;i+=4) if(d[i]<40 && d[i+1]<40 && d[i+2]<40) sombres++; return { sombres, total:40000, assainir:!!U.ASSAINIR }; }""")
    note('garde-fou Ultra : un pixel invalide ne s’étale pas (déterministe)', r['assainir'] and r['sombres']<400, r); p.close()
    note('aucune erreur', not err, err[:3])
    b.close()
finally: srv.terminate()
print(f'{sum(bon)}/{len(bon)} — captures dans {OUT}'); sys.exit(0 if all(bon) else 1)
