// Ami des mots — v14.32 : galerie spatiale en 3D. Vrais modèles publiés par la NASA (NASA 3D Resources), compressés (meshopt + WebP).
// Studio clair ou fond étoilé, barre de zoom 0–100 % comme l’atlas, fiche en français pour chaque engin, crédit et mention de non-parrainage.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {qualiteAuto} from './perf-3d.js';   // v14.46 : vitesse — définition adaptative
import {deplacement3D} from './deplacement-3d.js';   // v14.56 : croix de déplacement sous le zoom
import {finitionModele3D, reglerRenduHauteQualite} from './realisme-3d.js';   // v14.73 : textures nettes et ombres cohérentes
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {preparerRotors} from './rotors-3d.js';   // v15.03
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {ultraVoulu, retenirUltra, rendreUltra, arriveeCinema} from './ultra-3d.js';   // v15.39 : ✨ Ultra (halo, SMAA, caméra cinéma)
import {eclairagePhoto} from './eclairage-photo-3d.js';
const T = s => (window.T3D ? window.T3D(s) : s);   // v15.46 : textes composés dans la langue de l’appli
const G = window.GALERIE_NASA, $ = id => document.getElementById(id);
const mobile = matchMedia('(max-width:700px)').matches, TAILLE = 10;

// ---------- scène ----------
const rendu = new THREE.WebGLRenderer({ antialias:true }); rendu.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.75 : 3)); rendu.setSize(innerWidth, innerHeight);
reglerRenduHauteQualite(rendu, { exposition:1.05, mobile });
rendu.toneMapping = THREE.ACESFilmicToneMapping; rendu.toneMappingExposure = 1.0; rendu.shadowMap.enabled = !mobile; rendu.shadowMap.type = THREE.PCFSoftShadowMap; $('scene').appendChild(rendu.domElement);
const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(rendu); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; eclairagePhoto(rendu, scene, 'studio', { intensite:0.28 });   // v15.53 : reflets d’une vraie photo à 360° (CC0)
const cam = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 0.05, 500);
const ctl = new OrbitControls(cam, rendu.domElement); ctl.enableDamping = true; ctl.dampingFactor = 0.08; ctl.autoRotate = true; ctl.autoRotateSpeed = 0.6; ctl.minDistance = TAILLE * 0.25; ctl.maxDistance = TAILLE * 6;
const ultra = rendreUltra(rendu, scene, cam, { force:0.3, rayon:0.45, seuil:1.6 }); let cine = null; const ultraDepart = ultraVoulu(mobile);   // v15.39 : ✨ Ultra et arrivée cinéma
const hemi = new THREE.HemisphereLight(0xffffff, 0xa9c4c8, 0.8); scene.add(hemi);
const soleil = new THREE.DirectionalLight(0xffffff, 2.3); soleil.position.set(12, 20, 14); soleil.castShadow = !mobile; soleil.shadow.mapSize.set(mobile ? 1024 : 4096, mobile ? 1024 : 4096);
Object.assign(soleil.shadow.camera, { left:-12, right:12, top:12, bottom:-12, near:1, far:60 }); soleil.shadow.bias = -0.0006; soleil.shadow.normalBias = 0.03; scene.add(soleil);
const contre = new THREE.DirectionalLight(0x9fc0ff, 0.5); contre.position.set(-14, 8, -10); scene.add(contre);
const sol = new THREE.Mesh(new THREE.CircleGeometry(80, 64), new THREE.MeshStandardMaterial({ color:0x2a3142, roughness:0.7 })); sol.rotation.x = -Math.PI / 2; sol.receiveShadow = true; scene.add(sol);
const FOND = (() => { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#060912'); gr.addColorStop(0.55, '#121a2b'); gr.addColorStop(1, '#1b2436');   // v14.47 : studio sombre (le fond blanc fatiguait)
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const etoiles = (() => { const n = 3000, p = new Float32Array(n * 3); for(let i = 0; i < n; i++){ const v = new THREE.Vector3().randomDirection().multiplyScalar(150 + Math.random() * 100); p.set([v.x, v.y, v.z], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); return new THREE.Points(g, new THREE.PointsMaterial({ color:0xffffff, size:0.6, sizeAttenuation:true })); })();
scene.add(etoiles);
let espace = false, espaceChoisi = (() => { try{ const v = localStorage.getItem('galerie3d-espace'); return v === null ? null : v === '1'; }catch(e){ return null; } })();   // v14.46 : fond étoilé sombre par défaut pour tous les engins ; le choix est mémorisé
 const FAMILLE_ESPACE = new Set(['station', 'sonde']);   // engins en orbite : fond étoilé par défaut
function ambiance(){ etoiles.visible = espace; sol.visible = !espace;
  if(espace){ scene.background = new THREE.Color(0x02030a); scene.fog = null; hemi.intensity = 0.25; soleil.intensity = 3.2; contre.intensity = 0.25; }
  else { scene.background = FOND; scene.fog = new THREE.Fog(0x161e2e, 40, 140); hemi.intensity = 0.9; soleil.intensity = 2.6; contre.intensity = 0.7; }
  if(objet) poserObjet(); }

// ---------- modèles ----------
const chargeur = new GLTFLoader(); chargeur.setMeshoptDecoder(MeshoptDecoder);
const cacheGLB = {}; let objet = null, cle = null, demande = 0;
function poserObjet(){ const b = new THREE.Box3().setFromObject(objet), c = b.getCenter(new THREE.Vector3());
  objet.position.x -= c.x; objet.position.z -= c.z; objet.position.y += espace ? -c.y + TAILLE * 0.35 : -b.min.y + 0.02; }
function charger(k, cache = false){ const d = G.modeles[k]; if(!d) return; const n = ++demande; cle = k; $('attente').style.display = ''; if(!cache) quiz.actif = false;
  // v14.47 : engins spatiaux sur fond étoilé, aéronefs en studio sombre (v14.48 : ce commentaire avalait la ligne de bascule du fond)
  const e = espaceChoisi ?? (d.source !== 'vinish'); if(e !== espace){ espace = e; $('espace').checked = e; ambiance(); }
  document.querySelectorAll('#familles .btn').forEach(b => b.classList.toggle('actif', !cache && b.dataset.m === k)); if(cache) questionQuiz(); else fiche(k);
  const fini = gltf => { if(n !== demande) return; $('attente').style.display = 'none'; if(objet) scene.remove(objet);
    objet = gltf.scene.clone(true); finitionModele3D(objet, rendu, { intensiteEnvironnement:1.2 }); objet.traverse(o => { if(o.isMesh && o.material) o.material.side = THREE.DoubleSide; });
    const b = new THREE.Box3().setFromObject(objet), s = b.getSize(new THREE.Vector3()), m = Math.max(s.x, s.y, s.z) || 1; objet.scale.multiplyScalar(TAILLE / m);
    objet.updateMatrixWorld(true); poserObjet(); scene.add(objet); helices(objet);
    const b2 = new THREE.Box3().setFromObject(objet), c2 = b2.getCenter(new THREE.Vector3()); ctl.target.copy(c2); cam.position.copy(c2).add(new THREE.Vector3(1, 0.45, 1).normalize().multiplyScalar(TAILLE * 2.4)); ctl.update(); cine = arriveeCinema(cam, ctl, c2.clone(), cam.position.clone(), 1700);   // v15.39
    window.__pret = true; };
  if(cacheGLB[k]) return fini(cacheGLB[k]);
  chargeur.load(({ vinish:'assets/vinish/', spaceradar:'assets/spaceradar/' }[d.source] || 'assets/nasa/') + d.fichier + '.glb',   // v14.48 : dossier selon la source
    g => { cacheGLB[k] = g; fini(g); }, undefined, () => { if(n !== demande) return; $('attente').textContent = 'Ce modèle n’a pas pu être chargé. Vérifie ta connexion.'; window.__pret = true; });
  if(!cache) try{ history.replaceState(null, '', '?m=' + k); }catch(e){} }
function fiche(k){ const d = G.modeles[k], f = G.familles.find(x => x[0] === d.famille);
  $('info').innerHTML = '<b class="nom">' + d.nom + '</b><span class="type">' + f[1] + (d.annee !== '—' ? ' · ' + d.annee : '') + '</span><p>' + d.intro + '</p><ul>' + d.faits.map(x => '<li>' + x + '</li>').join('') + '</ul>'
    + '<div class="metier">🛠️ ' + d.metier + '</div><p class="credit">' + (d.source === 'vinish' ? G.creditVinish(d.titre) : d.source === 'spaceradar' ? G.creditSpaceRadar(d.titre) : G.credit) + '</p>'; }

// v14.47 : rotors, hélices et soufflantes tournent (nœuds nommés dans les modèles vinish.dev) ; l’axe est la plus petite dimension de la pièce
let tournants = [];
function helices(o){ tournants = [];   // v15.03 : pivot sur le vrai moyeu, arbre donné par le nom (voir rotors-3d.js)
  for(const r of preparerRotors(o)){ const nom = r.nom;
    const v = /tail|rotor_[fr][lr]/i.test(nom) ? 28 : /propeller|fan_/i.test(nom) ? 22 : 9, sens = /lower|rear|rotor_fr|rotor_rl/i.test(nom) ? -1 : 1;
    tournants.push({ n:r.pivot, ax:r.axe, v:v * sens }); } }

// ---------- quiz « reconnais l’engin » (v14.34) ----------
const quiz = { actif:false, score:0, total:0, rep:false, avant:null };
const melange = t => { for(let i = t.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };
function lancerQuiz(){ quiz.actif = true; quiz.score = 0; quiz.total = 0; suivante(); }
function suivante(){ const ks = Object.keys(G.modeles).filter(k => k !== quiz.avant); const k = ks[Math.floor(Math.random() * ks.length)]; quiz.avant = k; quiz.rep = false; quiz.actif = true; charger(k, true); }
function questionQuiz(){ const d = G.modeles[cle], autres = melange(Object.keys(G.modeles).filter(k => k !== cle)), meme = autres.filter(k => G.modeles[k].famille === d.famille), choix = melange([cle, ...[...meme, ...autres.filter(k => !meme.includes(k))].slice(0, 3)]);
  $('info').innerHTML = '<b class="nom">' + T('🎯 Quel est cet engin ?') + '</b><span class="type">' + T('Score :') + ' ' + quiz.score + ' / ' + quiz.total + '</span><p class="note">' + T('Tourne autour du modèle et observe ses détails avant de choisir.') + '</p><div class="liste" id="choix">' + choix.map(k => '<button class="btn" data-k="' + k + '">' + G.modeles[k].nom + '</button>').join('') + '</div>';
  $('choix').onclick = e => { const b = e.target.closest('button'); if(!b || quiz.rep) return; quiz.rep = true; quiz.total++; const bon = b.dataset.k === cle; if(bon) quiz.score++;
    $('choix').querySelectorAll('button').forEach(x => { x.disabled = true; if(x.dataset.k === cle) x.classList.add('actif'); });
    fiche(cle); $('info').insertAdjacentHTML('afterbegin', '<p style="margin:0 0 6px;font-weight:700">' + (bon ? T('✅ Bravo, c’est bien ça !') : T('🤔 Presque ! C’était :') + ' ' + G.modeles[cle].nom + '.') + ' ' + T('Score :') + ' ' + quiz.score + ' / ' + quiz.total + '</p><div class="liste" style="margin-bottom:8px"><button class="btn actif" id="q-suite">' + T('Engin suivant ➜') + '</button><button class="btn" id="q-stop">' + T('Arrêter le quiz') + '</button></div>');
    $('q-suite').onclick = suivante; $('q-stop').onclick = () => { quiz.actif = false; charger(cle); }; }; }

// ---------- panneau ----------
{ let h = ''; for(const [id, nom] of G.familles){ const ks = Object.keys(G.modeles).filter(k => G.modeles[k].famille === id); if(!ks.length) continue;
    h += '<h2>' + nom + '</h2><div class="liste">' + ks.map(k => '<button class="btn" data-m="' + k + '">' + G.modeles[k].nom + '</button>').join('') + '</div>'; }
  $('familles').innerHTML = h; $('familles').addEventListener('click', e => { const b = e.target.closest('button'); if(b) charger(b.dataset.m); }); }
$('espace').addEventListener('change', e => { espace = espaceChoisi = e.target.checked; try{ localStorage.setItem('galerie3d-espace', espace ? '1' : '0'); }catch(err){} ambiance(); });
$('tourne').addEventListener('change', e => { ctl.autoRotate = e.target.checked; });
$('plier').onclick = () => $('panneau').classList.toggle('replie');
$('quiz').onclick = lancerQuiz;
rendu.domElement.addEventListener('pointerdown', () => { if(ctl.autoRotate){ ctl.autoRotate = false; $('tourne').checked = false; } });

// ---------- zoom de 0 à 100 % (comme l’atlas du corps humain) ----------
const zVal = $('zoom-val'), zPct = $('zoom-pct'); let zTouche = false;
const zLog = () => [Math.log(ctl.maxDistance), Math.log(ctl.minDistance)];
function pctDe(d){ const [a, b] = zLog(); return Math.max(0, Math.min(100, Math.round(100 * (a - Math.log(d)) / (a - b)))); }
function zoomA(p){ p = Math.max(0, Math.min(100, p)); const [a, b] = zLog(), d = Math.exp(a - (a - b) * p / 100);
  const dir = cam.position.clone().sub(ctl.target); if(dir.length() < 1e-6) dir.set(0, 0, 1); cam.position.copy(ctl.target).add(dir.normalize().multiplyScalar(d)); ctl.update(); zVal.value = String(Math.round(p)); zPct.textContent = Math.round(p) + ' %'; }
zVal.addEventListener('input', () => zoomA(+zVal.value)); zVal.addEventListener('pointerdown', () => zTouche = true); addEventListener('pointerup', () => zTouche = false);
$('zoom-plus').onclick = () => zoomA(+zVal.value + 10); $('zoom-moins').onclick = () => zoomA(+zVal.value - 10);
deplacement3D({ cam, ctl, ancre:$('zoom') });   // v14.56 : déplacer la vue sans toucher au modèle
function majZoom(){ if(zCible !== null){ const c = pctF(cam.position.distanceTo(ctl.target)), s = zCible - c; if(Math.abs(s) < 0.4){ zoomA(zCible); zCible = null; } else zoomA(c + Math.max(-1.2, Math.min(1.2, s))); return; } if(zTouche) return; const p = pctDe(cam.position.distanceTo(ctl.target)); if(String(p) !== zVal.value){ zVal.value = String(Math.round(p)); zPct.textContent = Math.round(p) + ' %'; } }
// v14.33 : molette de la souris maîtrisée — chaque cran avance d’environ 4 %, en douceur, même avec une molette libre ou un pavé tactile
let zCible = null; const pctF = d => { const [a, b] = zLog(); return Math.max(0, Math.min(100, 100 * (a - Math.log(d)) / (a - b))); };
addEventListener('wheel', e => { if(e.target !== rendu.domElement) return; e.preventDefault(); e.stopImmediatePropagation();
  const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY, pas = Math.max(-4, Math.min(4, d * 0.04));
  zCible = Math.max(0, Math.min(100, (zCible ?? pctF(cam.position.distanceTo(ctl.target))) - pas)); }, { capture:true, passive:false });

// sur grand écran, le modèle est décalé vers la gauche pour ne pas être caché par la fiche
function cadrer(){ cam.aspect = innerWidth / innerHeight; if(!mobile && innerWidth > 900) cam.setViewOffset(innerWidth, innerHeight, Math.round(innerWidth * 0.035), 0, innerWidth, innerHeight); else cam.clearViewOffset(); cam.updateProjectionMatrix(); }
addEventListener('resize', () => { cadrer(); rendu.setSize(innerWidth, innerHeight); ultra.taille(); }); cadrer();
const prm = new URLSearchParams(location.search); if(prm.get('espace') === '1' || prm.get('espace') === '0'){ espace = espaceChoisi = prm.get('espace') === '1'; $('espace').checked = espace; }
if(prm.get('tourne') === '0'){ ctl.autoRotate = false; $('tourne').checked = false; }
ambiance(); charger(G.modeles[prm.get('m')] ? prm.get('m') : 'iss');
$('chargement').remove();
// v14.46 : qualité adaptative — si l’appareil peine, la définition de rendu baisse d’un cran, puis remonte quand tout redevient fluide
const qa = qualiteAuto({ max:rendu.getPixelRatio(), min:mobile ? 0.75 : 1, lire:() => rendu.getPixelRatio(), ecrire:r => { rendu.setPixelRatio(r); rendu.setSize(innerWidth, innerHeight); ultra.taille(); },
  surBas:() => { ultra.regler(false); $('ultra').checked = false; } });
ultra.regler(ultraDepart); $('ultra').checked = ultra.actif; $('ultra').addEventListener('change', e => { ultra.regler(e.target.checked); ultra.taille(); retenirUltra(ultra.actif); });
let tAnim = performance.now();
rendu.setAnimationLoop(() => { qa.tic(); { const t = performance.now(), dt = Math.min(0.05, (t - tAnim) / 1000); tAnim = t; for(const r of tournants) r.n.rotation[r.ax] += dt * r.v; } if(!(cine && cine())){ cine = null; ctl.update(); } majZoom(); ultra.rendre(); });
// v14.83 : sur téléphone, la fiche se plie en touchant son titre (elle cachait une bonne partie du modèle et passait sous le zoom).
(() => { const i = document.getElementById('info'); if(!i) return; i.addEventListener('click', e => { if(innerWidth <= 700 && e.target.closest('b.nom')) i.classList.toggle('plie'); });
  new MutationObserver(() => i.classList.remove('plie')).observe(i, { childList:true }); })();
