// Ami des mots — v15.08 : atelier du bâtiment en 3D. Quatre maquettes pédagogiques construites entièrement en code :
// tableau électrique d’un logement, chaudière murale à condensation, climatiseur split réversible, circuit frigorifique.
// Vue éclatée, noms des pièces, fiches, fluides animés (rouge : chaud ou haute pression ; bleu : froid ou basse pression).
// v15.14 : maquettes plus réalistes (formes arrondies, ombres, modules du tableau avec manettes, borniers et repères écrits,
// rail DIN entièrement occupé, unités du climatiseur avec carrosserie, grille et vannes, mur coupé entre intérieur et extérieur),
// et étiquettes qui ne se chevauchent plus.
// Ce sont des modèles génériques pour apprendre, pas des plans d’installation.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {CSS2DRenderer, CSS2DObject} from 'three/addons/renderers/CSS2DRenderer.js';
import {ultraVoulu, retenirUltra, rendreUltra, arriveeCinema} from './ultra-3d.js';   // v15.39 : ✨ Ultra (halo, SMAA, caméra cinéma)
import {qualiteAuto} from './perf-3d.js';
import {deplacement3D} from './deplacement-3d.js';   // v15.43 : croix de déplacement sous le zoom   // v15.39 : qualité adaptative, comme les autres vues 3D
import {eclairagePhoto} from './eclairage-photo-3d.js';
const T = s => { if(typeof s !== 'string' || !s) return s; (window.__T3D_VUS || (window.__T3D_VUS = new Set())).add(s); return window.T3D ? window.T3D(s) : s; };   // v15.42 : langue de l’appli (__T3D_VUS : textes vus, pour les tests)
const $ = id => document.getElementById(id);
const mobile = matchMedia('(max-width:700px)').matches;

// ---------- scène ----------
const rendu = new THREE.WebGLRenderer({ antialias:true }); rendu.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.75 : 2.5)); rendu.setSize(innerWidth, innerHeight);
rendu.outputColorSpace = THREE.SRGBColorSpace; rendu.toneMapping = THREE.ACESFilmicToneMapping; rendu.toneMappingExposure = 1.05; $('scene').appendChild(rendu.domElement);
rendu.shadowMap.enabled = true; rendu.shadowMap.type = THREE.PCFSoftShadowMap;
const etiq = new CSS2DRenderer(); etiq.setSize(innerWidth, innerHeight); Object.assign(etiq.domElement.style, { position:'fixed', inset:'0', pointerEvents:'none' }); document.body.appendChild(etiq.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x10141c);
const pm = new THREE.PMREMGenerator(rendu); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; eclairagePhoto(rendu, scene, 'lab', { intensite:0.8 });   // v15.53 : reflets d’une vraie photo à 360° (CC0)
const cam = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 500);
const ctl = new OrbitControls(cam, rendu.domElement); ctl.enableDamping = true; ctl.dampingFactor = 0.08; ctl.enableZoom = false;   // v15.43 : zoom doux maison (molette, + / −, glissière)
rendu.localClippingEnabled = true;   // v15.43 : coupe de la pièce examinée
// v15.39 : ici, beaucoup de carrosseries transparentes : Ultra garde le rendu direct (couleurs et transparences identiques)
// et monte la finesse : définition d’écran complète (jusqu’à 3), ombres en 4096 × 4096.
const ultra = rendreUltra(rendu, scene, cam, { post:false, surActif:v => { const n = v ? 4096 : (mobile ? 1024 : 2048);
  if(soleil.shadow.mapSize.x !== n){ soleil.shadow.mapSize.set(n, n); if(soleil.shadow.map){ soleil.shadow.map.dispose(); soleil.shadow.map = null; } }
  rendu.setPixelRatio(Math.min(devicePixelRatio || 1, v ? 3 : (mobile ? 1.75 : 2.5))); rendu.setSize(innerWidth, innerHeight); } }); let cine = null; const ultraDepart = ultraVoulu(mobile);   // v15.39
scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x2a2420, 0.7));
const soleil = new THREE.DirectionalLight(0xffffff, 1.6); soleil.position.set(8, 16, 14); soleil.castShadow = true;
soleil.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); Object.assign(soleil.shadow.camera, { left:-10, right:10, top:10, bottom:-10, near:1, far:60 }); soleil.shadow.bias = -0.0004; soleil.shadow.normalBias = 0.02; scene.add(soleil);
const contre = new THREE.DirectionalLight(0x9fc0ff, 0.5); contre.position.set(-12, 6, -10); scene.add(contre);
const grille = new THREE.GridHelper(60, 60, 0x46506a, 0x2c3344); grille.position.y = -3.2; grille.material.transparent = true; grille.material.opacity = 0.35; scene.add(grille);
const sol = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity:0.35 })); sol.rotation.x = -Math.PI / 2; sol.position.y = -3.19; sol.receiveShadow = true; scene.add(sol);

// ---------- matériaux et formes ----------
const MAT = {};
const mat = (c, o = {}) => { const k = c + JSON.stringify(o); return MAT[k] || (MAT[k] = new THREE.MeshStandardMaterial(Object.assign({ color:c, roughness:0.55, metalness:0.1 }, o))); };
const CUIVRE = { metalness:0.8, roughness:0.35 }, VERRE = { transparent:true, opacity:0.18, roughness:0.08, depthWrite:false }, METAL = { metalness:0.75, roughness:0.32 }, PLAST = { roughness:0.42, metalness:0.02 };
const ombre = m => { m.traverse(o => { if(o.isMesh && !(o.material && o.material.transparent)){ o.castShadow = true; o.receiveShadow = true; } }); return m; };
const boite = (w, h, d, c, o) => ombre(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c, o)));
const cyl = (r, h, c, o, seg = 32) => ombre(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat(c, o)));
const tube = (pts, r, c, o) => ombre(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'catmullrom', 0.2), Math.max(24, pts.length * 16), r, 12, false), mat(c, o)));
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// boîte aux arêtes arrondies (profil arrondi extrudé, avec un léger biseau)
const GEO = {};
function geoArrondie(w, h, d, r){ const k = [w, h, d, r].join(); if(GEO[k]) return GEO[k];
  r = Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3); const b = Math.min(r * 0.6, d * 0.25), s = new THREE.Shape(), x = -w / 2 + b, y = -h / 2 + b, W = w - 2 * b, H = h - 2 * b, R = Math.max(r - b, 0.001);
  s.moveTo(x + R, y); s.lineTo(x + W - R, y); s.quadraticCurveTo(x + W, y, x + W, y + R); s.lineTo(x + W, y + H - R); s.quadraticCurveTo(x + W, y + H, x + W - R, y + H);
  s.lineTo(x + R, y + H); s.quadraticCurveTo(x, y + H, x, y + H - R); s.lineTo(x, y + R); s.quadraticCurveTo(x, y, x + R, y);
  const g = new THREE.ExtrudeGeometry(s, { depth:Math.max(d - 2 * b, 0.001), bevelEnabled:true, bevelThickness:b, bevelSize:b, bevelSegments:3, curveSegments:6 }); g.translate(0, 0, -d / 2 + b); g.computeVertexNormals(); return GEO[k] = g; }
const arrondie = (w, h, d, r, c, o) => ombre(new THREE.Mesh(geoArrondie(w, h, d, r), mat(c, o)));
// petit texte imprimé (repères sur les modules, plaques) : texture dessinée dans un canevas
const TEX = {};
function texte(t, w, h, o = {}){ t = T(t); const fond = o.fond || '#ffffff', coul = o.coul || '#1b1f27', k = [t, w, h, fond, coul].join('|');
  if(!TEX[k]){ const c = document.createElement('canvas'), ech = 256, cw = Math.max(32, Math.round(ech * w / h)); c.width = Math.min(1024, cw); c.height = ech; const x = c.getContext('2d');
    x.fillStyle = fond; x.fillRect(0, 0, c.width, c.height); x.fillStyle = coul; x.textAlign = 'center'; x.textBaseline = 'middle';
    const lignes = String(t).split('\n'); let taille = ech * 0.62 / lignes.length; x.font = '700 ' + taille + 'px system-ui, sans-serif';
    const large = Math.max(...lignes.map(l => x.measureText(l).width)); if(large > c.width * 0.9){ taille *= c.width * 0.9 / large; x.font = '700 ' + taille + 'px system-ui, sans-serif'; }
    lignes.forEach((l, i) => x.fillText(l, c.width / 2, ech * (i + 0.5) / lignes.length)); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; TEX[k] = tx; }
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map:TEX[k], roughness:0.6, metalness:0 })); }
function ailettes(w, h, d, n, c){   // bloc d’ailettes : échangeur (évaporateur, condenseur)
  const g = new THREE.Group(); for(let i = 0; i < n; i++){ const a = boite(w / n * 0.35, h, d, c, { metalness:0.6, roughness:0.4 }); a.position.x = -w / 2 + (i + 0.5) * w / n; g.add(a); }
  const t1 = tube([[-w / 2, h * 0.3, 0], [w / 2, h * 0.3, 0]], Math.min(h, d) * 0.08, 0xb87333, CUIVRE), t2 = tube([[-w / 2, -h * 0.3, 0], [w / 2, -h * 0.3, 0]], Math.min(h, d) * 0.08, 0xb87333, CUIVRE);
  g.add(t1, t2); return g; }
function helice(r, n, c){   // pales de ventilateur
  const g = new THREE.Group(); for(let i = 0; i < n; i++){ const p = boite(r * 0.9, r * 0.28, 0.04, c); p.position.x = r * 0.5; p.rotation.x = 0.35; const piv = new THREE.Group(); piv.add(p); piv.rotation.z = i * Math.PI * 2 / n; g.add(piv); }
  g.add(cyl(r * 0.18, 0.12, 0x333a44).rotateX(Math.PI / 2)); return g; }
// ---------- v15.44 : formes d’appareils réels (proportions et matières d’après le matériel du commerce) ----------
const ALU = { metalness:0.7, roughness:0.32 }, TOLE = { metalness:0.25, roughness:0.5 }, NOIR_PEINT = { metalness:0.3, roughness:0.55 }, LAITON = { metalness:0.85, roughness:0.3 }, CAOUTCHOUC = { roughness:0.95, metalness:0 };
// Batterie à ailettes : ailettes d’aluminium serrées (pas réel ≈ 1,6 à 2 mm, grossi ici pour rester lisible), tubes de cuivre en épingle
// qui traversent les ailettes, coudes en U aux deux bouts, joues galvanisées. w : longueur, h : hauteur, d : profondeur (rangs de tubes).
function batterie(w, h, d, o = {}){
  const g = new THREE.Group(), pas = o.pas || 0.035, n = Math.max(8, Math.floor(w / pas)), ep = Math.min(0.006, pas * 0.25);
  const ail = new THREE.InstancedMesh(new THREE.BoxGeometry(ep, h, d), mat(o.fin || 0xc9cdd2, ALU), n);
  for(let i = 0; i < n; i++){ m4.makeTranslation(-w / 2 + (i + 0.5) * w / n, 0, 0); ail.setMatrixAt(i, m4); } ail.castShadow = true; ail.receiveShadow = true; g.add(ail);
  const rangs = Math.max(1, Math.round(d / 0.06)), nt = Math.max(2, Math.round(h / (o.pasTube || 0.11))), rt = Math.min(0.018, h / nt * 0.22, d / rangs * 0.25);
  const geoT = new THREE.CylinderGeometry(rt, rt, w + 0.04, 10).rotateZ(Math.PI / 2), mt = mat(0xb87333, CUIVRE);
  const tubes = new THREE.InstancedMesh(geoT, mt, nt * rangs); let k = 0;
  for(let r = 0; r < rangs; r++) for(let i = 0; i < nt; i++){ m4.makeTranslation(0, -h / 2 + (i + 0.5) * h / nt, -d / 2 + (r + 0.5) * d / rangs + (i % 2 ? 0.006 : -0.006)); tubes.setMatrixAt(k++, m4); }
  g.add(tubes);
  const ecart = h / nt / 2, geoU = new THREE.TorusGeometry(ecart, rt, 8, 12, Math.PI);
  for(let r = 0; r < rangs; r++) for(let i = 0; i + 1 < nt; i++){ const cote = (i % 2) ? 1 : -1, u = new THREE.Mesh(geoU, mt);
    u.rotation.y = cote > 0 ? -Math.PI / 2 : Math.PI / 2; u.position.set(cote * (w / 2 + 0.02), -h / 2 + (i + 1) * h / nt, -d / 2 + (r + 0.5) * d / rangs); g.add(u); }
  for(const sx of [-1, 1]){ const joue = boite(0.012, h + 0.03, d + 0.02, 0xaeb4ba, TOLE); joue.position.x = sx * (w / 2 + 0.006); g.add(joue); }
  return g; }
// Compresseur rotatif de climatiseur : virole d’acier peinte en noir, fonds bombés, capot de bornes, trois pattes sur silentblocs,
// bouteille anti-coups de liquide accolée et reliée par le tube d’aspiration. r : rayon de la virole (h ≈ 3,6 r, comme un vrai).
function compresseurRotatif(r){
  const g = new THREE.Group(), h = r * 3.6, nm = mat(0x1d1f23, NOIR_PEINT);
  const vir = cyl(r, h, 0x1d1f23, NOIR_PEINT, 40); g.add(vir);
  for(const s of [1, -1]){ const f = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 14, 0, Math.PI * 2, s > 0 ? 0 : Math.PI / 2, Math.PI / 2), nm); f.scale.y = 0.42; f.position.y = s * h / 2; g.add(ombre(f)); }
  const sou = new THREE.Mesh(new THREE.TorusGeometry(r * 1.002, r * 0.03, 6, 40), mat(0x2a2d31, METAL)); sou.rotation.x = Math.PI / 2; sou.position.y = h * 0.18; g.add(sou);   // cordon de soudure des deux demi-coques
  const capot = arrondie(r * 0.7, r * 0.55, r * 0.35, r * 0.06, 0x30343a, PLAST); capot.position.set(0, h / 2 - r * 0.1, r * 0.95); g.add(capot);
  for(let i = 0; i < 3; i++){ const a = i * Math.PI * 2 / 3 + 0.5, x = Math.cos(a) * r * 1.15, z = Math.sin(a) * r * 1.15;
    const patte = boite(r * 0.5, r * 0.06, r * 0.32, 0x2a2d31, METAL); patte.position.set(x * 0.85, -h / 2 - r * 0.2, z * 0.85); patte.rotation.y = -a; g.add(patte);
    const silent = cyl(r * 0.11, r * 0.22, 0x111111, CAOUTCHOUC, 14); silent.position.set(x, -h / 2 - r * 0.32, z); g.add(silent); }
  const br = r * 0.55, bh = h * 0.78, bx = -r * 1.75;   // bouteille d’aspiration
  const bout = cyl(br, bh, 0x1d1f23, NOIR_PEINT, 28); bout.position.set(bx, h * 0.12, 0); g.add(bout);
  for(const s of [1, -1]){ const f = new THREE.Mesh(new THREE.SphereGeometry(br, 28, 10, 0, Math.PI * 2, s > 0 ? 0 : Math.PI / 2, Math.PI / 2), nm); f.scale.y = 0.5; f.position.set(bx, h * 0.12 + s * bh / 2, 0); g.add(ombre(f)); }
  const collier = new THREE.Mesh(new THREE.TorusGeometry(br * 1.05, br * 0.08, 6, 24), mat(0x9aa1a8, METAL)); collier.rotation.x = Math.PI / 2; collier.position.set(bx, h * 0.2, 0); g.add(collier);
  const rt = r * 0.12; g.add(tube([[bx, h * 0.12 - bh / 2 - br * 0.4, 0], [bx, -h / 2 + r * 0.1, 0], [bx * 0.7, -h * 0.32, 0], [-r * 0.98, -h * 0.3, 0]], rt, 0xb87333, CUIVRE));   // aspiration → bas de la virole
  g.add(tube([[0, h / 2 + r * 0.3, 0], [0, h / 2 + r * 0.9, 0]], rt * 0.85, 0xb87333, CUIVRE));   // refoulement, au sommet
  g.add(tube([[bx, h * 0.12 + bh / 2 + br * 0.4, 0], [bx, h * 0.12 + bh / 2 + br * 1.1, 0]], rt, 0xb87333, CUIVRE));   // entrée de la bouteille
  return g; }
// Vanne quatre voies : corps en laiton couché, un piquage dessus (refoulement), trois dessous, bobine noire de la vanne pilote.
function vanne4voies(r){
  const g = new THREE.Group(); g.add(cyl(r, r * 6, 0xc9a227, LAITON, 24).rotateZ(Math.PI / 2));
  for(const s of [-1, 1]){ const b = cyl(r * 1.05, r * 0.5, 0xb08d1e, LAITON, 24).rotateZ(Math.PI / 2); b.position.x = s * r * 3; g.add(b); }
  const haut = cyl(r * 0.42, r * 2, 0xb87333, CUIVRE, 12); haut.position.y = r * 1.6; g.add(haut);
  for(const dx of [-r * 1.6, 0, r * 1.6]){ const t = cyl(r * (dx === 0 ? 0.42 : 0.38), r * 2, 0xb87333, CUIVRE, 12); t.position.set(dx, -r * 1.6, 0); g.add(t); }
  const pilote = cyl(r * 0.35, r * 2.2, 0xc9a227, LAITON, 12).rotateZ(Math.PI / 2); pilote.position.set(0, r * 0.6, r * 1.4); g.add(pilote);
  const bob = arrondie(r * 1.6, r * 1.8, r * 1.3, r * 0.2, 0x1b1c1f, PLAST); bob.position.set(r * 1.6, r * 0.6, r * 2.1); g.add(bob);
  const fil = tube([[r * 1.6, r * 1.5, r * 2.1], [r * 2.6, r * 2.6, r * 2.0], [r * 3.8, r * 3, r * 1.5]], r * 0.12, 0x111111, CAOUTCHOUC); g.add(fil);
  return g; }
// Détendeur électronique : corps de laiton vertical, deux piquages cuivre, moteur pas à pas (bobine noire) coiffé dessus.
function detendeurElec(r){
  const g = new THREE.Group(); g.add(cyl(r, r * 2.6, 0xc9a227, LAITON, 20));
  const t1 = cyl(r * 0.4, r * 2.2, 0xb87333, CUIVRE, 12).rotateZ(Math.PI / 2); t1.position.set(r * 1.4, -r * 0.6, 0); g.add(t1);
  const t2 = cyl(r * 0.4, r * 2.2, 0xb87333, CUIVRE, 12); t2.position.set(0, -r * 2.2, 0); g.add(t2);
  const bob = cyl(r * 1.25, r * 1.8, 0x1b1c1f, PLAST, 24); bob.position.y = r * 2.2; g.add(bob);
  const fil = tube([[r * 1.1, r * 2.4, 0], [r * 2.4, r * 2.8, 0], [r * 3.2, r * 3.6, 0]], r * 0.14, 0x111111, CAOUTCHOUC); g.add(fil);
  return g; }
// Hélice de condenseur : 3 pales en faucille vrillées, moyeu ; diamètre réel ≈ 45 cm.
function heliceAxiale(R, c = 0x2b3038){
  const g = new THREE.Group(), s = new THREE.Shape();
  s.moveTo(R * 0.14, -R * 0.08); s.quadraticCurveTo(R * 0.6, -R * 0.42, R * 0.98, -R * 0.12); s.quadraticCurveTo(R * 0.92, R * 0.2, R * 0.6, R * 0.22); s.quadraticCurveTo(R * 0.3, R * 0.22, R * 0.14, R * 0.1); s.lineTo(R * 0.14, -R * 0.08);
  const geo = new THREE.ExtrudeGeometry(s, { depth:R * 0.012, bevelEnabled:false, curveSegments:10 });
  for(let i = 0; i < 3; i++){ const p = new THREE.Mesh(geo, mat(c, PLAST)); p.rotation.x = 0.42; const piv = new THREE.Group(); piv.add(ombre(p)); piv.rotation.z = i * Math.PI * 2 / 3; g.add(piv); }
  const moyeu = cyl(R * 0.16, R * 0.16, c, PLAST, 24).rotateX(Math.PI / 2); g.add(moyeu);
  return g; }
// Grille de protection devant l’hélice : anneaux concentriques et rayons.
function grilleRonde(R){
  const g = new THREE.Group(), m = mat(0x30353b, METAL);
  for(let i = 1; i <= 6; i++){ const t = new THREE.Mesh(new THREE.TorusGeometry(R * i / 6, R * 0.008, 5, 56), m); g.add(t); }
  for(let i = 0; i < 8; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(R * 2, R * 0.014, R * 0.014), m); b.rotation.z = i * Math.PI / 8; g.add(b); }
  return g; }
// Ventilateur tangentiel : tambour de lames courbes, avec un disque tous les ≈ 10 cm ; moteur à un bout.
function tambourTangentiel(r, L){
  const g = new THREE.Group(), n = 34, lame = new THREE.BoxGeometry(L, r * 0.04, r * 0.34);
  const lames = new THREE.InstancedMesh(lame, mat(0x9aa0a6, PLAST), n); const q = new THREE.Quaternion(), e = new THREE.Euler(), pos = V(0, 0, 0);
  for(let i = 0; i < n; i++){ const a = i / n * Math.PI * 2; pos.set(0, Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85); e.set(a + 0.55, 0, 0); q.setFromEuler(e); m4.compose(pos, q, s1); lames.setMatrixAt(i, m4); }
  lames.castShadow = true; g.add(lames);
  const nd = Math.max(3, Math.round(L / 0.32)); for(let i = 0; i <= nd; i++){ const d = cyl(r, r * 0.06, 0x868e96, PLAST, 32).rotateZ(Math.PI / 2); d.position.x = -L / 2 + i * L / nd; g.add(d); }
  g.add(cyl(r * 0.12, L + r * 0.4, 0x495057, METAL, 12).rotateZ(Math.PI / 2));
  return g; }

// ---------- pièces, éclaté, étiquettes ----------
let modele = null, pieces = [], tournants = [], flux = [], flammes = [], fondus = [];
function piece(groupe, obj, cle, nom, role, plus, ecl, ancre, court){
  // v15.42 : textes dans la langue de l’appli ; le nom court se prend sur le français (« X : Y ») avant traduction.
  const nomCourt = T(nom.split(' : ')[0]), etiq = T(court || nom.split(' : ')[0]); nom = T(nom); role = T(role); plus = T(plus);
  obj.traverse(o => { if(o.isMesh){ o.userData.piece = cle; } });
  groupe.add(obj); const p = { cle, nom, nomCourt, role, plus, obj, base:obj.position.clone(), ecl:ecl ? V(...ecl) : V(0, 0, 0) };
  const boiteE = document.createElement('div'), d = document.createElement('div'); d.className = 'etiq'; d.textContent = etiq; d.title = nom; boiteE.appendChild(d);
  d.addEventListener('click', e => { e.stopPropagation(); choisir(p); });
  const l = new CSS2DObject(boiteE); l.visible = false; if(ancre) l.position.set(...ancre); obj.add(l); p.etiquette = l; p.etiqDiv = d; pieces.push(p); return p; }
// une carrosserie qui s’efface quand on éclate la maquette (on voit l’intérieur)
function fondu(obj, max = 1, min = 0.12){ obj.traverse(o => { if(o.isMesh){ o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = max; o.castShadow = max > 0.9; fondus.push({ m:o.material, o, max, min }); } }); return obj; }
function eclater(k){ for(const p of pieces){ p.obj.position.copy(p.base).addScaledVector(p.ecl, k); if(p.sortie) p.obj.position.add(p.sortie); }   // v15.43 : + la sortie de la pièce examinée
  for(const f of flux){ f.okEcl = k < 0.08 && !examen; f.billes.visible = f.okEcl && (!f.mode || (f.mode === 'chaud') === modeChaud); }   // le fluide suit les tuyaux montés, on le masque en vue éclatée
  for(const f of fondus){ f.m.opacity = f.max + (f.min - f.max) * Math.min(1, k * 2.2); f.m.depthWrite = f.m.opacity > 0.9; f.o.castShadow = f.m.opacity > 0.9; } }
function noms(v){ for(const p of pieces) p.etiquette.visible = v; }
// étiquettes sans chevauchement : on décale vers le bas celles qui recouvrent une étiquette déjà placée
function deserrer(){ const vis = pieces.filter(p => p.etiquette.visible && p.etiqDiv.isConnected);
  const r = vis.map(p => { p.etiqDiv.style.transform = ''; const b = p.etiqDiv.getBoundingClientRect(); return { p, x:b.left, y:b.top, w:b.width, h:b.height }; }).filter(o => o.w > 0).sort((a, b) => a.y - b.y || a.x - b.x);
  const places = [];
  for(const o of r){ let dy = 0, essai = 0; const chev = q => o.x < q.x + q.w + 2 && q.x < o.x + o.w + 2 && o.y + dy < q.y + q.h + 1 && q.y < o.y + dy + o.h + 1;
    let q; while((q = places.find(chev)) && essai++ < 30) dy = q.y + q.h + 2 - o.y;
    if(dy) o.p.etiqDiv.style.transform = 'translateY(' + Math.round(dy) + 'px)'; places.push({ x:o.x, y:o.y + dy, w:o.w, h:o.h }); } }

// fluide animé : billes qui parcourent une courbe fermée ; couleur selon la position (chaud / froid)
function circuit(groupe, pts, couleur, n = 60, r = 0.07, ferme = true){
  const courbe = new THREE.CatmullRomCurve3(pts.map(p => V(...p)), ferme, 'catmullrom', 0.2);
  const billes = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshStandardMaterial({ roughness:0.3, emissiveIntensity:0.6 }), n);
  billes.frustumCulled = false; groupe.add(billes); const f = { courbe, billes, n, couleur, t:0 }; flux.push(f); return f; }
// v15.44 : circuit fait de tronçons nommés (refoulement, condenseur, liquide…) : chaque bille prend la couleur de son tronçon ;
// mode 'froid' / 'chaud' : seul le circuit du mode choisi est montré, avec le fluide dans le vrai sens.
function circuitSeg(groupe, segs, couleurs, mode, n = 110, r = 0.05){
  const pts = [], lab = []; for(const [l, p] of segs) for(const q of p){ pts.push(q); lab.push(l); }
  const f = circuit(groupe, pts, () => BLEU, n, r, true); f.mode = mode;
  const L = [0]; for(let i = 1; i < pts.length; i++) L.push(L[i - 1] + V(...pts[i]).distanceTo(V(...pts[i - 1])));
  const tot = L[L.length - 1] + V(...pts[0]).distanceTo(V(...pts[pts.length - 1]));
  f.couleur = u => { const d = u * tot; let i = 0; while(i < L.length - 1 && L[i + 1] <= d) i++; return couleurs[lab[i]] || BLEU; };
  return f; }
const ROUGE = new THREE.Color(0xff4a3a), ORANGE = new THREE.Color(0xffa040), BLEU = new THREE.Color(0x3aa0ff), CYAN = new THREE.Color(0x7fe0ff);
const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), s1 = V(1, 1, 1);
function animerFlux(dt){ for(const f of flux){ const vis = f.okEcl !== false && (!f.mode || (f.mode === 'chaud') === modeChaud); f.billes.visible = vis; if(!vis) continue; f.t = (f.t + dt * 0.06) % 1;
  for(let i = 0; i < f.n; i++){ const u = (f.t + i / f.n) % 1; const p = f.courbe.getPointAt(u); m4.compose(p, q0, s1); f.billes.setMatrixAt(i, m4); f.billes.setColorAt(i, f.couleur(u)); }
  f.billes.instanceMatrix.needsUpdate = true; if(f.billes.instanceColor) f.billes.instanceColor.needsUpdate = true; } }

// ---------- maquette 1 : tableau électrique ----------
// Un module fait 18 mm de large : ici 0,3 unité. Chaque rangée a 13 emplacements, tous occupés (appareils ou obturateurs).
const PAS = 0.3, NB = 13, XG = -PAS * NB / 2;
function appareil(n, o = {}){   // n modules de large ; o : manette, repère, teinte, bouton test
  const w = n * PAS - 0.012, g = new THREE.Group();
  const socle = arrondie(w, 1.0, 0.42, 0.03, o.teinte || 0xf3f3f0, PLAST); socle.position.z = 0.21; g.add(socle);
  const nez = arrondie(w, 0.5, 0.26, 0.03, o.teinte || 0xf7f7f5, PLAST); nez.position.z = 0.55; g.add(nez);
  for(const sy of [0.4, -0.4]){ for(let i = 0; i < n; i++){ const vis = cyl(0.045, 0.02, 0x8a9099, METAL, 14).rotateX(Math.PI / 2); vis.position.set(-w / 2 + (i + 0.5) * PAS, sy, 0.43); g.add(vis);
    const fente = boite(0.07, 0.012, 0.01, 0x30343a); fente.position.set(vis.position.x, sy, 0.445); g.add(fente); } }
  if(o.manette !== false){ const lev = new THREE.Group(); const m = arrondie(Math.min(0.13, w * 0.55) * (o.large ? 2.2 : 1), 0.2, 0.12, 0.03, o.manette || 0x2b3038, PLAST); m.position.set(0, 0.06, 0.06); lev.add(m);
    lev.position.set(0, 0.06, 0.68); lev.rotation.x = -0.35; g.add(lev); }
  if(o.repere){ const t = texte(o.repere, Math.max(0.24, w - 0.05), 0.12, { fond:o.fondRepere || '#ffffff', coul:o.coulRepere || '#1b1f27' }); t.position.set(0, -0.17, 0.685); g.add(t); }
  if(o.test){ const b = cyl(0.04, 0.04, 0xf2c94c, PLAST, 16).rotateX(Math.PI / 2); b.position.set(w / 2 - 0.08, 0.17, 0.69); g.add(b); const tt = texte('T', 0.06, 0.06, { fond:'#f2c94c' }); tt.position.set(w / 2 - 0.08, 0.17, 0.711); g.add(tt); }
  if(o.voyant){ const v = boite(0.1, 0.05, 0.01, o.voyant, { emissive:o.voyant, emissiveIntensity:0.5 }); v.position.set(0, -0.06, 0.685); g.add(v); }
  return g; }
function tableau(g){
  const rangs = [2.1, 0.55, -1.0], X = i => XG + i * PAS;
  const coffret = new THREE.Group(); const fond = arrondie(4.8, 6.3, 0.5, 0.18, 0xe9ecef, PLAST); fond.position.z = -0.25; coffret.add(fond);
  const bord = arrondie(4.9, 6.4, 0.12, 0.2, 0xdde1e5, PLAST); bord.position.z = 0.02; coffret.add(bord);
  // plastron : bandes pleines entre les rangées, les appareils passent par les fenêtres
  const pl = new THREE.Group(), zEcran = 0.47, fenH = 0.54;
  const bornes = [3.05, rangs[0] + fenH / 2, rangs[0] - fenH / 2, rangs[1] + fenH / 2, rangs[1] - fenH / 2, rangs[2] + fenH / 2, rangs[2] - fenH / 2, -1.55];
  for(let i = 0; i < bornes.length; i += 2){ const h = bornes[i] - bornes[i + 1], b = boite(4.5, h, 0.04, 0xf8f9fa, PLAST); b.position.set(0, (bornes[i] + bornes[i + 1]) / 2, zEcran); pl.add(b); }
  for(const y of rangs){ for(const sx of [-1, 1]){ const c = boite(0.25, fenH, 0.04, 0xf8f9fa, PLAST); c.position.set(sx * (PAS * NB / 2 + 0.125), y, zEcran); pl.add(c); }
    const et = texte('', PAS * NB, 0.16, { fond:'#fffbe6' }); et.position.set(0, y - fenH / 2 - 0.12, zEcran + 0.025); pl.add(et); }
  coffret.add(pl);
  piece(g, coffret, 'coffret', 'Coffret et plastron', 'Il regroupe et protège tous les appareils de protection du logement ; le plastron ne laisse dépasser que les manettes.', 'La NF C 15-100 impose une réserve d’au moins 20 % de place pour ajouter des circuits.', [0, 0, -1.4], [-2.2, 3.0, 0.5]);
  const porte = arrondie(4.6, 6.1, 0.06, 0.16, 0xcfe3ff, VERRE); porte.position.z = 1.05; const charn = boite(0.08, 6.0, 0.12, 0xced4da, PLAST); charn.position.set(-2.32, 0, 1.0);
  const pg = new THREE.Group(); pg.add(porte, charn); piece(g, pg, 'porte', 'Porte transparente', 'Elle protège des contacts directs tout en laissant voir les appareils.', 'On la ferme toujours après une intervention.', [-4.2, 0, 1.2], [2.1, 2.8, 0]);
  const rail = new THREE.Group(); for(const y of rangs){ const r = boite(PAS * NB + 0.2, 0.36, 0.04, 0xb8bec6, METAL); r.position.set(0, y, 0.02); const l1 = boite(PAS * NB + 0.2, 0.05, 0.12, 0xb8bec6, METAL); l1.position.set(0, y + 0.16, 0.08); const l2 = l1.clone(); l2.position.y = y - 0.16; rail.add(r, l1, l2); }
  piece(g, rail, 'rail', 'Rails DIN', 'Les appareils modulaires se clipsent sur ces rails métalliques normalisés de 35 mm.', 'Un module fait 17,5 mm de large : on compte la place en modules.', [0, 0, -0.7], [2.15, rangs[2] + 0.3, 0]);
  const pose = (obj, i, n, y) => { obj.position.set(X(i) + n * PAS / 2, y, 0.06); return obj; };
  // rangée 1 : disjoncteur de branchement (AGCP), parafoudre, contacteur jour-nuit, obturateurs
  piece(g, pose(appareil(4, { manette:0xd23b2b, large:true, repere:'500 mA  15-45 A', teinte:0xeceee9 }), 0, 4, rangs[0]), 'branchement', 'Disjoncteur de branchement', 'Il coupe tout le logement et limite la puissance à celle de l’abonnement.', 'Il est différentiel (500 mA) : il protège contre l’incendie, pas les personnes.', [0, 0, 2.6], [0, 0.62, 0.7]);
  piece(g, pose(appareil(2, { manette:false, voyant:0x2f9e44, repere:'Parafoudre' }), 4, 2, rangs[0]), 'parafoudre', 'Parafoudre', 'Il protège les appareils contre les surtensions dues à la foudre.', 'Le voyant vert indique qu’il est en état ; rouge, il faut le changer.', [0, 0, 2.6], [0, 0.62, 0.7]);
  piece(g, pose(appareil(1, { manette:0x495057, repere:'J/N' }), 6, 1, rangs[0]), 'contacteur', 'Contacteur jour-nuit', 'Il met en marche le chauffe-eau pendant les heures creuses.', 'Il est piloté par le signal du compteur ; sa manette force la marche.', [0, 0, 2.6], [0, 0.62, 0.7]);
  const obtu = (i, n, y) => { for(let k = 0; k < n; k++){ const o = boite(PAS - 0.01, fenH - 0.02, 0.03, 0xeceeef, PLAST); o.position.set(X(i + k) + PAS / 2, y, zEcran + 0.01); g.add(o); } };   // obturateurs sécables, à fleur du plastron
  obtu(7, 6, rangs[0]);
  const ids = [['diff1', 'Interrupteur différentiel 30 mA type AC', '40 A 30 mA\nAC'], ['diff2', 'Interrupteur différentiel 30 mA type A', '40 A 30 mA\nA']];
  const circ = [['Éclairage 1,5 mm² – 16 A', 'l’éclairage', 'C16'], ['Prises 2,5 mm² – 20 A', 'les prises', 'C20'], ['Lave-linge 2,5 mm² – 20 A', 'le lave-linge', 'C20'], ['Volets 1,5 mm² – 16 A', 'les volets roulants', 'C16'],
    ['Plaques 6 mm² – 32 A', 'la plaque de cuisson', 'C32'], ['Chauffe-eau 2,5 mm² – 20 A', 'le chauffe-eau', 'C20'], ['Four 2,5 mm² – 20 A', 'le four', 'C20'], ['Prises cuisine 2,5 mm² – 20 A', 'les prises de la cuisine', 'C20']];
  const fils = new THREE.Group();
  for(let r = 1; r < 3; r++){ const y = rangs[r];
    piece(g, pose(appareil(2, { manette:0x1c6dd0, repere:ids[r - 1][2], test:true }), 0, 2, y), ids[r - 1][0], ids[r - 1][1], 'Il coupe les circuits de sa rangée dès qu’une fuite de courant de 30 mA passe vers la terre : il protège les personnes.', 'On le teste chaque mois avec le bouton « T ». Le type A est obligatoire pour les plaques et le lave-linge.', [0, 0, 2.2 + r * 0.4], [-0.9, 0.62, 0.7], r === 1 ? 'Différentiel 30 mA AC' : 'Différentiel 30 mA type A');
    for(let i = 0; i < 4; i++){ const [nom, quoi, cal] = circ[(r - 1) * 4 + i];
      piece(g, pose(appareil(1, { manette:0x2b3038, repere:cal, fondRepere:r === 1 ? '#d0ebff' : '#d3f9d8' }), 2 + i, 1, y), 'dj' + r + i, 'Disjoncteur : ' + nom, 'Il protège le circuit ' + quoi.replace(/^les /, 'des ').replace(/^le /, 'du ').replace(/^(la |l’)/, 'de $1') + ' contre les surcharges et les courts-circuits.', 'Son calibre doit correspondre à la section du câble.', [0, 0, 2.2 + r * 0.4], [0, i % 2 ? -0.62 : 0.62, 0.7], cal + ' · ' + nom.split(' ')[0] + (/cuisine/.test(nom) ? ' cuisine' : ''));
      const x = X(2 + i) + PAS / 2; fils.add(tube([[x - 0.06, y - 0.42, 0.42], [x - 0.06, y - 0.62, 0.3], [x - 0.3 + i * 0.05, -1.75, 0.25], [x - 0.5 + i * 0.05, -2.6, 0.22]], 0.025, 0x7a4b2a), tube([[x + 0.06, y - 0.42, 0.42], [x + 0.06, y - 0.62, 0.32], [x - 0.15 + i * 0.05, -1.75, 0.3], [x - 0.3 + i * 0.05, -2.62, 0.3]], 0.025, 0x1971c2)); }
    obtu(6, 7, y);
    const peigne = new THREE.Group(); const barre = boite(6 * PAS - 0.05, 0.05, 0.06, 0xc98a3d, CUIVRE); peigne.add(barre); const barre2 = barre.clone(); barre2.position.z = -0.08; barre2.material = mat(0x4a7bd1, CUIVRE); peigne.add(barre2);
    for(let i = 0; i < 6; i++){ const dent = boite(0.03, 0.14, 0.03, 0xc98a3d, CUIVRE); dent.position.set(-3 * PAS + (i + 0.5) * PAS - 0.06, -0.08, 0); peigne.add(dent); const dn = dent.clone(); dn.material = mat(0x4a7bd1, CUIVRE); dn.position.set(dent.position.x + 0.12, -0.08, -0.08); peigne.add(dn); }
    peigne.position.set(X(0) + 3 * PAS, y + 0.55, 0.42); piece(g, peigne, 'peigne' + r, 'Peigne d’alimentation', 'Il distribue la phase (cuivre) et le neutre (repère bleu) d’un appareil à l’autre dans la rangée.', 'Il évite les pontages par fils, sources d’échauffement.', [0, 0.35, 2.0 + r * 0.4], [1.0, 0.1, 0.1]); }
  piece(g, fils, 'cablage', 'Câbles des circuits : phase (marron) et neutre (bleu)', 'Chaque disjoncteur alimente un circuit du logement ; les câbles descendent vers les gaines.', 'Section des fils et calibre du disjoncteur vont toujours ensemble.', [0, -0.6, 0.8], [0.5, -2.2, 0.3]);
  const bt = new THREE.Group(); bt.add(boite(2.4, 0.18, 0.22, 0x2b8a3e, PLAST)); for(let i = 0; i < 10; i++){ const v = cyl(0.05, 0.06, 0xd9b44a, METAL, 12).rotateX(Math.PI / 2); v.position.set(-1.08 + i * 0.24, 0, 0.13); bt.add(v); } bt.position.set(-0.9, -2.0, 0.25);
  piece(g, bt, 'terre', 'Bornier de terre', 'Tous les conducteurs vert-jaune y sont raccordés, puis reliés à la prise de terre.', 'Sans terre, le différentiel ne peut pas protéger correctement.', [0, -1.0, 1.4], [-1.4, -0.25, 0.2]);
  const bn = new THREE.Group(); bn.add(boite(1.6, 0.18, 0.22, 0x1971c2, PLAST)); for(let i = 0; i < 6; i++){ const v = cyl(0.05, 0.06, 0xd9b44a, METAL, 12).rotateX(Math.PI / 2); v.position.set(-0.65 + i * 0.26, 0, 0.13); bn.add(v); } bn.position.set(1.4, -2.0, 0.25);
  piece(g, bn, 'neutre', 'Bornier de neutre', 'Il réunit les conducteurs de neutre, toujours de couleur bleue.', 'Le neutre ne doit jamais être confondu avec la terre.', [0, -1.0, 1.4], [0.9, -0.25, 0.2]);
  const xA = X(0) + 0.35, cables = new THREE.Group();
  cables.add(tube([[xA - 0.1, -4.6, 0.2], [xA - 0.1, -2.6, 0.2], [xA - 0.15, rangs[0] - 0.9, 0.3], [xA - 0.15, rangs[0] - 0.42, 0.42]], 0.055, 0x7a4b2a), tube([[xA + 0.1, -4.6, 0.2], [xA + 0.1, -2.6, 0.2], [xA + 0.2, rangs[0] - 0.9, 0.3], [xA + 0.25, rangs[0] - 0.42, 0.42]], 0.055, 0x1971c2),
    tube([[xA + 0.3, -4.6, 0.15], [xA + 0.3, -2.4, 0.15], [-1.6, -2.05, 0.3]], 0.05, 0x9acd32));
  const gaine = cyl(0.3, 1.4, 0x6c757d, PLAST, 20); gaine.position.set(xA + 0.1, -3.9, 0.18); cables.add(gaine);
  piece(g, cables, 'arrivee', 'Arrivée : phase (marron), neutre (bleu), terre (vert-jaune)', 'L’arrivée du réseau en 230 V et la liaison à la prise de terre.', 'Couper le disjoncteur de branchement avant toute intervention, puis vérifier l’absence de tension.', [0, -1.5, 0], [0, -0.3, 0.3]);
  return { dist:10.5, vue:[0.18, 0.1, 1], cible:V(0, 0.2, 0), intro:'Tableau d’un logement : disjoncteur de branchement, parafoudre, deux interrupteurs différentiels 30 mA et leurs disjoncteurs divisionnaires, peignes, rails DIN, borniers de terre et de neutre. Les emplacements libres sont fermés par des obturateurs.',
    faits:['Le différentiel protège les personnes ; le disjoncteur protège les câbles.', 'Calibre et section vont ensemble : 1,5 mm² → 16 A, 2,5 mm² → 20 A, 6 mm² → 32 A.', 'Vert-jaune : terre ; bleu : neutre ; marron, rouge ou noir : phase.', 'On consigne avant d’intervenir : couper, condamner, vérifier l’absence de tension.'], mode:false }; }

// ---------- maquette 2 : chaudière murale à condensation ----------
function chaudiere(g){
  // v15.45 : d’après une chaudière murale gaz à condensation du commerce (≈ 40 × 70 × 30 cm ; ici 1 m = 7 unités).
  // Chambre étanche avec échangeur en spirale d’inox et brûleur cylindrique ; ventilateur prémix et vanne gaz ; ventouse 60/100 ;
  // vase d’expansion plat à l’arrière ; bloc hydraulique en bas (circulateur, vanne 3 voies, échangeur à plaques sanitaire, soupape) ;
  // siphon transparent ; boîtier de commande ; cinq raccords à robinets sous l’appareil.
  const S = 7, W = 0.4 * S, H = 0.7 * S, D = 0.3 * S, y0 = 0.3, zM = -D / 2 - 0.06;   // centre de la chaudière : (0, y0, 0) ; nu du mur
  const murC = boite(6.5, 10, 0.12, 0xe9e4da, { roughness:0.95 }); murC.position.set(0, 0.5, zM - 0.06); g.add(murC);
  const dosseret = boite(W - 0.1, H - 0.1, 0.04, 0xd5d8dc, TOLE); dosseret.position.set(0, y0, -D / 2 + 0.02); g.add(dosseret);   // dos en tôle
  // carrosserie : capot avant amovible + flancs, en tôle laquée blanche ; fenêtre du tableau de commande en bas
  const carter = new THREE.Group(); const capot = arrondie(W, H, 0.06, 0.08, 0xf7f7f5, { roughness:0.35, metalness:0.08 }); capot.position.z = D / 2 - 0.03; carter.add(capot);
  for(const sx of [-1, 1]){ const f = boite(0.03, H - 0.04, D - 0.06, 0xf1f2f0, TOLE); f.position.x = sx * (W / 2 - 0.015); carter.add(f); }
  const dessus = boite(W - 0.04, 0.03, D - 0.06, 0xf1f2f0, TOLE); dessus.position.y = H / 2 - 0.015; carter.add(dessus);
  const marque = boite(0.7, 0.03, 0.01, 0xb8bec4, METAL); marque.position.set(0, H * 0.3, D / 2 + 0.005); carter.add(marque);
  carter.position.y = y0; fondu(carter, 0.95, 0.06);
  piece(g, carter, 'carter', 'Carrosserie', 'Elle protège les organes et isole la chambre de combustion étanche.', 'Une chaudière étanche prend l’air dehors et rejette les fumées dehors par la ventouse.', [0, 0, 2.6], [-W * 0.4, H * 0.48, D * 0.5]);
  // chambre étanche (caisson noir) dans laquelle se trouvent l’échangeur et le brûleur
  const yc = y0 + H * 0.12, chambre = boite(W * 0.8, H * 0.5, D * 0.66, 0x2b2f35, { roughness:0.7, metalness:0.2, transparent:true, opacity:0.35, depthWrite:false }); chambre.position.set(0, yc, 0.02); g.add(chambre);
  // échangeur : corps cylindrique couché (axe avant-arrière) avec spirale de tubes inox autour du brûleur
  const ech = new THREE.Group(), Re = 0.11 * S, Le = 0.2 * S, mI = mat(0xb9bec4, { metalness:0.85, roughness:0.28 });
  const pts = []; for(let i = 0; i <= 220; i++){ const a = i / 220 * Math.PI * 2 * 9; pts.push([Math.cos(a) * Re * 0.78, Math.sin(a) * Re * 0.78, -Le / 2 + i / 220 * Le]); }
  ech.add(tube(pts, Re * 0.1, 0xb9bec4, { metalness:0.85, roughness:0.28 }));
  const fondA = cyl(Re, 0.04, 0x9aa1a8, METAL, 40).rotateX(Math.PI / 2); fondA.position.z = -Le / 2 - 0.03; ech.add(fondA);
  const virole = new THREE.Mesh(new THREE.CylinderGeometry(Re, Re, Le, 40, 1, true), new THREE.MeshStandardMaterial({ color:0xc5cad0, metalness:0.7, roughness:0.35, transparent:true, opacity:0.28, side:THREE.DoubleSide, depthWrite:false })); virole.rotation.x = Math.PI / 2; ech.add(virole);
  for(const [dy, c] of [[Re * 0.55, 0xe03131], [-Re * 0.55, 0x1c7ed6]]){ const p = cyl(0.045, 0.3, 0xb9bec4, METAL, 12).rotateZ(Math.PI / 2); p.position.set(Re + 0.1, dy, -Le * 0.3); ech.add(p); }
  ech.position.set(0, yc + 0.05, -0.05);
  piece(g, ech, 'echangeur', 'Échangeur (corps de chauffe)', 'L’eau du chauffage y circule et récupère la chaleur de la flamme et des fumées.', 'Dans une chaudière à condensation, il refroidit tant les fumées que leur vapeur d’eau se condense : on récupère cette chaleur.', [0, 0.4, 1.0], [Re * 0.9, Re * 0.9, 0]);
  // brûleur : tube de grille métallique perforée, dans l’axe de l’échangeur, flammes bleues courtes tout autour ; porte avec électrodes
  const br = new THREE.Group(), Rb = Re * 0.38;
  const grilleB = cyl(Rb, Le * 0.8, 0xa7adb3, { metalness:0.8, roughness:0.45 }, 32).rotateX(Math.PI / 2); br.add(grilleB);
  const porte = cyl(Re * 0.95, 0.08, 0x495057, METAL, 40).rotateX(Math.PI / 2); porte.position.z = Le / 2 + 0.06; br.add(porte);
  for(const dx of [-0.08, 0.08]){ const el = cyl(0.012, 0.3, 0xdee2e6, METAL, 8).rotateX(Math.PI / 2); el.position.set(dx, Rb + 0.05, Le * 0.35); br.add(el); }
  const fm = new THREE.MeshStandardMaterial({ color:0x4dabf7, emissive:0x1c7ed6, emissiveIntensity:1.4, transparent:true, opacity:0.75, depthWrite:false });
  for(let i = 0; i < 28; i++){ const a = i / 28 * Math.PI * 2, f = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.12, 8), fm); f.position.set(Math.cos(a) * (Rb + 0.05), Math.sin(a) * (Rb + 0.05), -Le * 0.3 + (i % 4) * Le * 0.2); f.rotation.z = a - Math.PI / 2; br.add(f); flammes.push(f); }
  br.position.copy(ech.position);
  piece(g, br, 'bruleur', 'Brûleur et flamme', 'Il mélange le gaz et l’air et produit une flamme bleue.', 'Une flamme jaune signale une mauvaise combustion : risque de monoxyde de carbone.', [0, -0.2, 1.8], [0, -Rb - 0.1, Le / 2]);
  // ventilateur prémix : volute (escargot) accolée à la porte du brûleur ; la vanne gaz l’alimente par un venturi
  const ven = new THREE.Group(); const volute = cyl(0.42, 0.28, 0x343a40, PLAST, 36); volute.rotation.x = Math.PI / 2; ven.add(volute);
  const turbine = helice(0.34, 9, 0x868e96); turbine.position.z = 0.15; ven.add(turbine); tournants.push({ o:turbine, axe:'z', v:12 });
  const moteurV = cyl(0.2, 0.22, 0x1f2328, METAL, 24).rotateX(Math.PI / 2); moteurV.position.z = -0.22; ven.add(moteurV);
  const sortie = boite(0.3, 0.22, 0.22, 0x343a40, PLAST); sortie.position.set(-0.38, -0.1, 0); ven.add(sortie);
  ven.position.set(W * 0.22, yc - H * 0.2, D * 0.18);
  piece(g, ven, 'ventilateur', 'Ventilateur d’extraction', 'Il aspire l’air de combustion et pousse les fumées vers la ventouse.', 'Sa vitesse est réglée par la carte électronique selon la puissance demandée.', [1.6, -0.2, 1.2], [0.3, 0.3, 0]);
  const vanneGaz = new THREE.Group(); vanneGaz.add(boite(0.34, 0.26, 0.22, 0x2b2f35, PLAST)); for(const dx of [-0.08, 0.08]){ const b = cyl(0.06, 0.12, 0x111318, PLAST, 16); b.position.set(dx, 0.19, 0); vanneGaz.add(b); }
  vanneGaz.position.set(W * 0.22, y0 - H * 0.28, D * 0.05); g.add(vanneGaz);
  g.add(tube([[W * 0.22, y0 - H * 0.28 + 0.13, D * 0.05], [W * 0.22, yc - H * 0.2 - 0.3, D * 0.12], [W * 0.22 - 0.38, yc - H * 0.2 - 0.12, D * 0.18]], 0.035, 0xb87333, CUIVRE));
  // ventouse 60/100 : manchon concentrique, coude à 90° vers le mur (fumées au centre, air neuf autour)
  const vent = new THREE.Group(), yv = y0 + H / 2;
  const ext = cyl(0.35, 0.55, 0xf1f3f5, PLAST, 40); ext.position.y = yv + 0.27; vent.add(ext);
  const coude = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.35, 20, 32, Math.PI / 2), mat(0xf1f3f5, PLAST)); coude.rotation.y = -Math.PI / 2; coude.position.set(0, yv + 0.55, -0.45); vent.add(ombre(coude));
  const traversee = cyl(0.35, 0.6, 0xf1f3f5, PLAST, 40).rotateX(Math.PI / 2); traversee.position.set(0, yv + 1.0, -0.81); vent.add(traversee);
  const interieur = cyl(0.21, 0.6, 0x9aa1a8, METAL, 32); interieur.position.y = yv + 0.25; vent.add(interieur);
  const rosace = cyl(0.5, 0.03, 0xffffff, PLAST, 40).rotateX(Math.PI / 2); rosace.position.set(0, yv + 1.0, zM + 0.02); vent.add(rosace);
  piece(g, vent, 'ventouse', 'Ventouse (conduit concentrique)', 'Le tube intérieur rejette les fumées, l’anneau extérieur amène l’air neuf.', 'Elle ne doit jamais être obstruée.', [0, 1.4, 0.4], [0, 0.4, 0]);
  // vase d’expansion plat, vertical, contre le dos ; valve de gonflage
  const vase = new THREE.Group(); const corps = cyl(0.15 * S, 0.07 * S, 0xc92a2a, { roughness:0.5, metalness:0.3 }, 48).rotateX(Math.PI / 2); vase.add(corps);
  const valve = cyl(0.03, 0.12, 0xc9a227, LAITON, 12).rotateZ(Math.PI / 2); valve.position.set(0.15 * S + 0.05, 0, 0); vase.add(valve);
  vase.position.set(-W * 0.12, yc, -D / 2 + 0.07 * S / 2 + 0.06);
  piece(g, vase, 'vase', 'Vase d’expansion', 'Il absorbe l’augmentation de volume de l’eau quand elle chauffe.', 'Mal gonflé, il fait monter la pression et ouvrir la soupape.', [-1.6, 0.4, -0.2]);
  // bloc hydraulique : circulateur (corps de pompe + tête moteur), vanne 3 voies, échangeur à plaques sanitaire
  const yh = y0 - H * 0.3;
  // circulateur à rotor noyé : corps de pompe (volute) en fonte avec ses deux orifices, tête moteur ailetée, façade de commande avec voyant
  const circ = new THREE.Group(); const volP = cyl(0.15, 0.24, 0x6c737a, { metalness:0.55, roughness:0.6 }, 28); circ.add(volP);
  for(const sx of [-1, 1]){ const o = cyl(0.06, 0.16, 0x6c737a, { metalness:0.55, roughness:0.6 }, 16).rotateZ(Math.PI / 2); o.position.x = sx * 0.2; circ.add(o); const ec = cyl(0.075, 0.05, 0xc9a227, LAITON, 6).rotateZ(Math.PI / 2); ec.position.x = sx * 0.29; circ.add(ec); }
  const tete = cyl(0.14, 0.26, 0x3d434a, { metalness:0.35, roughness:0.45 }, 32).rotateX(Math.PI / 2); tete.position.z = 0.2; circ.add(tete);
  for(let i = 0; i < 5; i++){ const ail = new THREE.Mesh(new THREE.TorusGeometry(0.143, 0.008, 6, 32), mat(0x343a40, METAL)); ail.position.z = 0.1 + i * 0.045; circ.add(ail); }
  const facade = cyl(0.135, 0.03, 0x1f2328, PLAST, 32).rotateX(Math.PI / 2); facade.position.z = 0.345; circ.add(facade);
  const voyant = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.008, 6, 24), new THREE.MeshStandardMaterial({ color:0x40c057, emissive:0x2f9e44, emissiveIntensity:1 })); voyant.position.z = 0.362; circ.add(voyant);
  const boitierP = boite(0.16, 0.12, 0.1, 0x2b2f35, PLAST); boitierP.position.set(0, 0.17, 0.22); circ.add(boitierP);
  circ.position.set(-W * 0.25, yh, D * 0.05);
  piece(g, circ, 'circulateur', 'Circulateur', 'Cette pompe fait circuler l’eau dans les radiateurs.', 'Les modèles récents adaptent leur vitesse et consomment peu.', [-1.4, -0.4, 1.4]);
  const v3 = new THREE.Group(); v3.add(cyl(0.07, 0.36, 0xc9a227, LAITON, 16).rotateZ(Math.PI / 2)); const mot3 = boite(0.2, 0.22, 0.16, 0x2b2f35, PLAST); mot3.position.set(0, 0.17, 0); v3.add(mot3); v3.position.set(-W * 0.02, yh + 0.05, D * 0.12); g.add(v3);
  const plaques = new THREE.Group(); for(let i = 0; i < 16; i++){ const pl = boite(0.02, 0.5, 0.22, i % 2 ? 0xb9bec4 : 0xa7adb3, { metalness:0.85, roughness:0.3 }); pl.position.x = -0.16 + i * 0.022; plaques.add(pl); }
  plaques.position.set(W * 0.0, yh - 0.12, -D * 0.2); g.add(plaques);
  const soupape = new THREE.Group(); soupape.add(cyl(0.05, 0.22, 0xc9a227, LAITON, 12)); const bouton = cyl(0.07, 0.06, 0xe03131, PLAST, 16); bouton.position.y = 0.14; soupape.add(bouton);
  const sortieS = cyl(0.03, 0.2, 0xc9a227, LAITON, 10).rotateZ(Math.PI / 2); sortieS.position.set(0.1, -0.05, 0); soupape.add(sortieS);
  soupape.position.set(-W * 0.38, yh - 0.05, D * 0.15);
  piece(g, soupape, 'soupape', 'Soupape de sécurité', 'Elle s’ouvre si la pression dépasse environ 3 bars.', 'Si elle goutte souvent, il faut faire vérifier le vase d’expansion.', [-1.0, -0.4, 1.3]);
  const si = new THREE.Group(); const coupe = cyl(0.09, 0.32, 0xe9ecef, { transparent:true, opacity:0.55, depthWrite:false, roughness:0.15 }, 24); coupe.position.set(W * 0.38, yh - 0.1, D * 0.05); si.add(coupe);
  si.add(tube([[W * 0.3, yc - H * 0.25, 0], [W * 0.38, yh + 0.1, D * 0.05]], 0.025, 0xe9ecef, PLAST), tube([[W * 0.38, yh - 0.26, D * 0.05], [W * 0.38, y0 - H / 2 - 0.2, D * 0.05], [W * 0.5, y0 - H / 2 - 1.6, D * 0.05]], 0.03, 0xe9ecef, PLAST));
  piece(g, si, 'siphon', 'Siphon des condensats', 'Il évacue l’eau acide issue de la condensation des fumées vers les eaux usées.', 'Un siphon bouché peut mettre la chaudière en sécurité.', [1.4, -0.4, 0.6], [W * 0.38, yh - 0.3, D * 0.05]);
  // cinq raccords sous la chaudière, chacun avec son robinet d’isolement (poignée de couleur), puis les tubes vers le mur
  const tp = new THREE.Group(), yr = y0 - H / 2;
  const R = [[-W * 0.36, 0xe03131, 0.03], [-W * 0.18, 0xff922b, 0.025], [0, 0xfab005, 0.03], [W * 0.18, 0x339af0, 0.025], [W * 0.36, 0x1c7ed6, 0.03]];   // départ, eau chaude, gaz, eau froide, retour (ordre courant)
  for(const [x, c, r] of R){ const t = tube([[x, yr, D * 0.05], [x, yr - 1.1, D * 0.05], [x, yr - 1.4, -D * 0.2], [x, yr - 1.5, zM + 0.05]], r * S * 0.25 + 0.02, 0xb87333, CUIVRE); tp.add(t);
    const rob = cyl(0.06, 0.18, 0xc9a227, LAITON, 6); rob.position.set(x, yr - 0.35, D * 0.05); tp.add(rob); const poig = boite(0.2, 0.04, 0.05, c, PLAST); poig.position.set(x + 0.06, yr - 0.35, D * 0.05 + 0.08); tp.add(poig); }
  piece(g, tp, 'raccords', 'Raccords : départ (rouge), retour (bleu), gaz (jaune), eau froide, eau chaude', 'Les canalisations qui relient la chaudière au chauffage, au gaz et à l’eau sanitaire.', 'Un essai d’étanchéité est obligatoire sur la partie gaz après intervention.', [0, -1.2, 0.3], [-W * 0.36, yr - 0.6, D * 0.05], 'Raccords');
  // tableau de commande : boîtier en bas de façade, écran, boutons, manomètre à aiguille
  const pan = new THREE.Group(); pan.add(arrondie(W - 0.2, 0.42, 0.18, 0.04, 0x2b2f35, PLAST));
  const ecr = boite(0.62, 0.22, 0.02, 0x0b3d2e, { emissive:0x0ca678, emissiveIntensity:0.45, roughness:0.2 }); ecr.position.set(-0.45, 0.02, 0.1); pan.add(ecr);
  for(const dx of [0.25, 0.48]){ const b = cyl(0.07, 0.05, 0xdee2e6, PLAST, 20).rotateX(Math.PI / 2); b.position.set(dx, 0, 0.11); pan.add(b); }
  const mano = cyl(0.13, 0.05, 0xf8f9fa, PLAST, 32).rotateX(Math.PI / 2); mano.position.set(0.95, 0, 0.11); pan.add(mano); const aig = boite(0.1, 0.01, 0.01, 0xe03131); aig.position.set(0.93, 0.02, 0.14); aig.rotation.z = 0.6; pan.add(aig);
  pan.position.set(0, y0 - H / 2 + 0.3, D / 2 + 0.06);
  piece(g, pan, 'commande', 'Tableau de commande et manomètre', 'Il règle les températures et affiche la pression du circuit (entre 1 et 2 bars à froid).', 'Une pression trop basse peut indiquer une fuite.', [0, -0.4, 1.6]);
  // eau du chauffage : retour → circulateur → échangeur → vanne 3 voies → départ
  circuit(g, [[W * 0.36, yr - 1.5, D * 0.05], [W * 0.36, yr - 0.2, D * 0.05], [-W * 0.25, yh, D * 0.05], [-W * 0.15, yh + 0.4, D * 0.05], [Re + 0.2, yc - Re * 0.5, -Le * 0.3 - 0.05], [Re * 0.8, yc, -0.05], [0, yc + Re * 0.8, 0], [-Re * 0.8, yc, 0.1], [Re + 0.2, yc + Re * 0.6, -Le * 0.3 - 0.05], [-W * 0.02, yh + 0.05, D * 0.12], [-W * 0.36, yr - 0.2, D * 0.05], [-W * 0.36, yr - 1.5, D * 0.05]], u => u < 0.28 ? BLEU : u < 0.62 ? BLEU.clone().lerp(ROUGE, (u - 0.28) / 0.34) : ROUGE, 60, 0.06, false);
  return { dist:13, cible:V(0, -0.2, 0), intro:'Chaudière murale étanche à condensation : brûleur, échangeur, ventilateur, ventouse, vase d’expansion, circulateur, soupape et siphon des condensats. Les billes montrent l’eau du chauffage : froide au retour, chaude au départ.',
    faits:['Entretien obligatoire chaque année, avec mesure du monoxyde de carbone.', 'Pression normale : 1 à 2 bars à froid ; soupape vers 3 bars.', 'La condensation récupère la chaleur contenue dans la vapeur d’eau des fumées.', 'Depuis juillet 2022, on n’installe plus de chaudière fioul neuve.'], mode:false }; }

// ---------- maquette 3 : climatiseur split réversible ----------
let modeChaud = false;
function split(g){
  // v15.44 : à l’échelle, d’après un climatiseur mural du commerce (1 m = 3,2 unités).
  // Unité intérieure ≈ 80 × 28 × 20 cm posée à 2,2 m ; unité extérieure ≈ 80 × 55 × 28 cm sur plots, à 15 cm de la façade ;
  // mur de 25 cm traversé par un fourreau ; liaisons gaz (3/8") et liquide (1/4") sous isolant, évacuation PVC.
  const S = 3.2, F = -3.2, ZM = -1.6;   // échelle, sol, nu intérieur du mur du fond (et de la façade)
  const decor = new THREE.Group();
  const mur = boite(0.8, 8, 2.8, 0xd9d3c7, { roughness:0.95 }); mur.position.set(0, F + 4, -0.2); decor.add(mur);
  const tranche = boite(0.82, 8.02, 0.02, 0xb7a993, { roughness:1 }); tranche.position.set(0, F + 4, 1.21); decor.add(tranche);
  const murFond = boite(6.6, 8, 0.1, 0xf1ece4, { roughness:0.9 }); murFond.position.set(-3.7, F + 4, ZM - 0.05); decor.add(murFond);
  const facade = boite(6.6, 8, 0.1, 0xd6cfc1, { roughness:1 }); facade.position.set(3.7, F + 4, ZM - 0.05); decor.add(facade);
  const solI = boite(6.6, 0.06, 2.9, 0xc8b292, { roughness:0.8 }); solI.position.set(-3.7, F + 0.03, -0.2); const solE = boite(6.6, 0.06, 2.9, 0x8a8f94, { roughness:1 }); solE.position.set(3.7, F + 0.03, -0.2); decor.add(solI, solE);
  const plinthe = boite(6.6, 0.25, 0.04, 0xffffff, PLAST); plinthe.position.set(-3.7, F + 0.18, ZM + 0.02); decor.add(plinthe);
  const mI = texte('INTÉRIEUR', 1.6, 0.32, { fond:'#c8b292', coul:'#5c4a30' }); mI.rotation.x = -Math.PI / 2; mI.position.set(-3.6, F + 0.07, 0.75); const mE = texte('EXTÉRIEUR', 1.6, 0.32, { fond:'#8a8f94', coul:'#eef0f2' }); mE.rotation.x = -Math.PI / 2; mE.position.set(3.6, F + 0.07, 0.75); decor.add(mI, mE);
  g.add(decor);

  // ----- unité intérieure (repère local : centre de l’appareil, face avant vers +z) -----
  const W = 0.8 * S, H = 0.28 * S, D = 0.2 * S, xi = -0.4 - 0.5 * S - W / 2, yi = F + 2.2 * S, zi = ZM + D / 2;
  const I = (x, y, z) => [xi + x, yi + y, zi + z];
  const ui = new THREE.Group();
  const coque = arrondie(W, H, D, 0.13, 0xf7f7f5, PLAST); ui.add(coque);
  const facade1 = arrondie(W - 0.1, H * 0.68, 0.025, 0.025, 0xfdfdfc, { roughness:0.25, metalness:0.02 }); facade1.position.set(0, H * 0.1, D / 2 + 0.01); ui.add(facade1);
  for(let i = 0; i < 26; i++){ const f = boite(0.022, 0.012, D * 0.62, 0xd8dcdf, PLAST); f.position.set(-W / 2 + 0.18 + i * (W - 0.36) / 25, H / 2 + 0.002, -D * 0.06); ui.add(f); }   // grille d’aspiration, dessus
  const bouche = boite(W - 0.32, 0.05, D * 0.42, 0x23272c, { roughness:0.9 }); bouche.position.set(0, -H / 2 + 0.01, D * 0.18); ui.add(bouche);   // bouche de soufflage, dessous
  for(let i = 0; i < 9; i++){ const a = boite(0.008, 0.07, D * 0.3, 0xe9ecef, PLAST); a.position.set(-W / 2 + 0.35 + i * (W - 0.7) / 8, -H / 2 + 0.02, D * 0.18); ui.add(a); }   // ailettes verticales
  const afficheur = boite(0.16, 0.05, 0.01, 0x101418, { roughness:0.2 }); afficheur.position.set(W * 0.34, -H * 0.18, D / 2 + 0.024); ui.add(afficheur);
  const led = boite(0.025, 0.012, 0.012, 0x40c057, { emissive:0x40c057, emissiveIntensity:1.2 }); led.position.set(W * 0.42, -H * 0.18, D / 2 + 0.026); ui.add(led);
  const boitier = boite(0.2, H * 0.7, D * 0.7, 0xdee2e6, PLAST); boitier.position.set(W / 2 - 0.16, 0, -D * 0.05); ui.add(boitier);   // carte électronique
  ui.position.set(...I(0, 0, 0)); fondu(ui, 0.94, 0.08);
  piece(g, ui, 'ui', 'Unité intérieure', 'Elle souffle l’air refroidi (ou réchauffé) dans la pièce.', 'On nettoie ses filtres régulièrement.', [0, 0.5, 1.1], [-W * 0.4, H * 0.75, 0]);
  const volet = new THREE.Group(); const vv = arrondie(W - 0.34, 0.14, 0.02, 0.01, 0xf1f3f5, PLAST); vv.position.y = -0.07; volet.add(vv); volet.position.set(...I(0, -H / 2 + 0.02, D * 0.4)); volet.rotation.x = 0.8; g.add(volet); tournants.push({ o:volet, axe:'x', v:0, osc:[0.55, 1.05, 0.6] });
  // échangeur replié en trois pans autour du tambour (comme dans les vrais muraux)
  const evap = new THREE.Group(), lb = W - 0.36;
  const p1 = batterie(lb, H * 0.46, 0.06, { pas:0.03, pasTube:0.07 }); p1.position.set(0, -H * 0.02, D * 0.22); p1.rotation.x = -0.2; evap.add(p1);
  const p2 = batterie(lb, H * 0.34, 0.06, { pas:0.03, pasTube:0.07 }); p2.position.set(0, H * 0.3, D * 0.08); p2.rotation.x = -1.05; evap.add(p2);
  const p3 = batterie(lb, H * 0.3, 0.06, { pas:0.03, pasTube:0.07 }); p3.position.set(0, H * 0.26, -D * 0.2); p3.rotation.x = 0.95; evap.add(p3);
  evap.position.set(...I(0, 0, 0));
  piece(g, evap, 'evaporateur', 'Échangeur intérieur (évaporateur en mode froid)', 'Le fluide froid y absorbe la chaleur de l’air de la pièce.', 'En mode chauffage, il devient condenseur et cède la chaleur à la pièce.', [0, 0.35, 0.8], [0, H * 0.45, 0]);
  const tang = new THREE.Group(), tam = tambourTangentiel(0.05 * S, 0.6 * S); tang.add(tam);
  const moteurT = cyl(0.11, 0.2, 0x343a40, METAL, 20).rotateZ(Math.PI / 2); moteurT.position.x = 0.3 * S + 0.14; tang.add(moteurT);
  tang.position.set(...I(-0.06, -H * 0.18, D * 0.02)); tournants.push({ o:tam, axe:'x', v:9 });
  piece(g, tang, 'tangentiel', 'Ventilateur tangentiel', 'Ce long rouleau à lames brasse l’air de la pièce à travers l’échangeur.', 'Sa vitesse règle le débit d’air et le bruit.', [0, -0.5, 1.4], [1.1, 0, 0]);
  const filtre = new THREE.Group();
  for(const sx of [-1, 1]){ const pan = new THREE.Group(); const cadre = boite(W * 0.42, 0.012, D * 0.62, 0x9fd8e0, { transparent:true, opacity:0.5, depthWrite:false }); pan.add(cadre);
    for(let i = 0; i < 14; i++){ const b = boite(0.006, 0.016, D * 0.62, 0x6fbac7, PLAST); b.position.x = -W * 0.21 + i * W * 0.42 / 13; pan.add(b); }
    for(let j = 0; j < 4; j++){ const b = boite(W * 0.42, 0.016, 0.006, 0x6fbac7, PLAST); b.position.z = -D * 0.31 + j * D * 0.62 / 3; pan.add(b); }
    pan.position.x = sx * W * 0.22; filtre.add(pan); }
  filtre.position.set(...I(0, H * 0.42, -D * 0.05));
  piece(g, filtre, 'filtre', 'Filtres à air', 'Ils retiennent poussières et particules.', 'Encrassés, ils réduisent l’efficacité et la qualité de l’air.', [0, 0.6, 0.6], [-W * 0.3, 0.12, 0]);
  const bac = new THREE.Group(); const fond = boite(lb + 0.06, 0.02, D * 0.36, 0x9aa1a8, PLAST); bac.add(fond);
  for(const dz of [-1, 1]){ const b = boite(lb + 0.06, 0.06, 0.012, 0x9aa1a8, PLAST); b.position.set(0, 0.03, dz * D * 0.18); bac.add(b); }
  const bec = cyl(0.025, 0.12, 0xf1f3f5, PLAST, 12).rotateZ(Math.PI / 2); bec.position.set(lb / 2 + 0.08, 0, 0); bac.add(bec);
  bac.position.set(...I(0, -H * 0.27, D * 0.22));
  piece(g, bac, 'bac', 'Bac et évacuation des condensats', 'L’eau de l’air qui se condense sur l’échangeur y est recueillie puis évacuée.', 'Elle doit rejoindre une évacuation, jamais couler sur le sol.', [0, -1.0, 0.9], [-W * 0.3, -0.1, 0]);

  // ----- unité extérieure (repère local : centre du caisson, façade avant vers +z) -----
  const We = 0.8 * S, He = 0.55 * S, De = 0.28 * S, plot = 0.1 * S, xe = 0.4 + 0.45 * S + We / 2, ye = F + plot + He / 2, ze = ZM + 0.15 * S + De / 2;
  const E = (x, y, z) => [xe + x, ye + y, ze + z];
  const xf = -We / 2 + 0.53 * S * 0.5 + 0.08, yf = 0.03, Rf = 0.225 * S, xp = We / 2 - 0.27 * S;   // centre de l’hélice, cloison
  const ue = new THREE.Group(), forme = new THREE.Shape();
  forme.moveTo(-We / 2, -He / 2); forme.lineTo(We / 2, -He / 2); forme.lineTo(We / 2, He / 2); forme.lineTo(-We / 2, He / 2); forme.lineTo(-We / 2, -He / 2);
  const trou = new THREE.Path(); trou.absarc(xf, yf, Rf * 1.04, 0, Math.PI * 2, true); forme.holes.push(trou);
  const face = new THREE.Mesh(new THREE.ExtrudeGeometry(forme, { depth:0.02, bevelEnabled:false, curveSegments:48 }), mat(0xeceeea, TOLE)); face.position.z = De / 2 - 0.02; ue.add(ombre(face));
  const dessus = boite(We + 0.02, 0.02, De + 0.02, 0xeceeea, TOLE); dessus.position.y = He / 2; ue.add(dessus);
  const cote = boite(0.02, He, De, 0xeceeea, TOLE); cote.position.x = We / 2; ue.add(cote);
  const socle = boite(We, 0.04, De, 0xd5d8d4, TOLE); socle.position.y = -He / 2; ue.add(socle);
  const gr = grilleRonde(Rf * 1.04); gr.position.set(xf, yf, De / 2 + 0.015); ue.add(gr);
  const capotV = boite(0.02, He * 0.36, De * 0.5, 0xdfe2de, TOLE); capotV.position.set(We / 2 + 0.02, -He * 0.22, De * 0.1); ue.add(capotV);   // capot des vannes
  const plaque = texte('R32', 0.3, 0.12, { fond:'#ffffff' }); plaque.position.set(xp + 0.42, He * 0.32, De / 2 + 0.002); ue.add(plaque);
  for(const sx of [-1, 1]){ const p = boite(0.22, plot, De * 0.9, 0x2f3338, CAOUTCHOUC); p.position.set(sx * We * 0.34, -He / 2 - plot / 2, 0); ue.add(p); }   // plots antivibratiles
  ue.position.set(...E(0, 0, 0)); fondu(ue, 0.96, 0.1);
  piece(g, ue, 'ue', 'Unité extérieure', 'Elle contient le compresseur, l’échangeur extérieur, l’hélice et les vannes de service.', 'Elle doit être posée de façon à limiter le bruit pour les voisins.', [0, 0, 1.1], [-We * 0.3, He * 0.62, 0]);
  // batterie en L : face arrière et côté gauche (ouverts sur l’air extérieur, protégés par une grille)
  const cond = new THREE.Group(), lw = xp + We / 2 - 0.06;
  const cA = batterie(lw, He - 0.1, 0.08, { pas:0.035 }); cA.position.set(-We / 2 + 0.03 + lw / 2, 0, -De / 2 + 0.06); cond.add(cA);
  const cB = batterie(De - 0.14, He - 0.1, 0.08, { pas:0.035 }); cB.rotation.y = Math.PI / 2; cB.position.set(-We / 2 + 0.06, 0, 0.02); cond.add(cB);
  cond.position.set(...E(0, 0, 0));
  piece(g, cond, 'condenseur', 'Échangeur extérieur (condenseur en mode froid)', 'Le fluide chaud y rejette dehors la chaleur prise dans la pièce.', 'En mode chauffage, il devient évaporateur et capte la chaleur de l’air extérieur.', [-0.9, 1.2, 0.4], [-We * 0.25, He * 0.45, -De / 2]);
  const hv = new THREE.Group(), hel = heliceAxiale(Rf * 0.96); hel.position.z = 0.1; hv.add(hel);
  const mot = cyl(0.12, 0.16, 0x343a40, METAL, 24).rotateX(Math.PI / 2); mot.position.z = -0.05; hv.add(mot);
  for(const sx of [-1, 1]){ const pat = boite(0.04, He - 0.06, 0.03, 0x495057, METAL); pat.position.set(sx * 0.14, -yf, -0.1); hv.add(pat); }   // support moteur
  hv.position.set(...E(xf, yf, De * 0.12)); tournants.push({ o:hel, axe:'z', v:-9 });
  piece(g, hv, 'helicoide', 'Ventilateur hélicoïde', 'Il fait passer l’air extérieur à travers l’échangeur.', 'Ne jamais obstruer la grille de soufflage.', [0, 0, 1.6], [0, -Rf * 1.1, 0]);
  const cloison = boite(0.015, He - 0.04, De - 0.04, 0xd5d8d4, TOLE); cloison.position.set(...E(xp, 0, 0)); g.add(cloison);
  const boiteElec = boite(0.62, 0.2, De * 0.62, 0xb9bec3, TOLE); boiteElec.position.set(...E(xp + 0.38, He / 2 - 0.16, -0.02)); g.add(boiteElec);
  const rc = 0.06 * S, hc = rc * 3.6, ycomp = -He / 2 + 0.04 + rc * 0.62 + hc / 2, xcomp = xp + 0.42;
  const comp = compresseurRotatif(rc); comp.position.set(...E(xcomp, ycomp, -0.02));
  piece(g, comp, 'compresseur', 'Compresseur', 'Il aspire le fluide gazeux et le comprime : sa pression et sa température montent.', 'C’est le cœur de l’installation et son principal consommateur d’électricité ; la petite bouteille protège son aspiration.', [0.7, 0, 1.3], [0, hc * 0.7, 0]);
  const yv4 = ycomp + hc / 2 + rc * 1.3, rv4 = 0.012 * S;
  const v4 = vanne4voies(rv4); v4.position.set(...E(xcomp + 0.04, yv4, 0.12));
  piece(g, v4, 'vanne4', 'Vanne quatre voies', 'Elle inverse le sens du fluide pour passer du froid au chauffage.', 'C’est elle qui rend la climatisation réversible ; sa bobine est pilotée par la carte.', [0.7, 0.4, 1.3], [0, rv4 * 3, 0]);
  const rd = 0.009 * S, det = detendeurElec(rd); det.position.set(...E(xp + 0.18, -He * 0.05, De * 0.28));
  piece(g, det, 'detendeur', 'Détendeur électronique', 'Il fait chuter la pression du fluide liquide, qui devient très froid.', 'Il dose le fluide envoyé à l’échangeur qui doit absorber la chaleur.', [0.2, -0.2, 1.3], [0, rd * 4, 0]);
  const vannes = new THREE.Group();
  for(const [dy, r] of [[-He * 0.12, 0.05], [-He * 0.3, 0.04]]){ const corps = boite(0.12, 0.1, 0.1, 0xc9a227, LAITON); corps.position.set(0.06, dy, 0); vannes.add(corps); const bouchon = cyl(r, 0.08, 0xb08d1e, LAITON, 6).rotateZ(Math.PI / 2); bouchon.position.set(0.16, dy, 0); vannes.add(bouchon); }
  vannes.position.set(...E(We / 2 + 0.02, 0, De * 0.12)); g.add(vannes);
  // tuyauteries internes (cuivre nu) : refoulement → vanne 4 voies → batterie ; retour → bouteille ; vannes de service ↔ détendeur
  const rcu = 0.012;
  g.add(tube([E(xcomp, ycomp + hc / 2 + rc * 0.9, -0.02), E(xcomp + 0.04, yv4 - rv4 * 2.4, 0.08), E(xcomp + 0.04, yv4 - rv4 * 1.6, 0.12)], rcu, 0xb87333, CUIVRE));
  g.add(tube([E(xcomp + 0.04 - rv4 * 1.6, yv4 - rv4 * 2.6, 0.12), E(xp - 0.05, yv4 - 0.05, -De / 2 + 0.1), E(-We / 2 + lw, He * 0.38, -De / 2 + 0.06)], rcu, 0xb87333, CUIVRE));
  g.add(tube([E(xcomp + 0.04 + rv4 * 1.6, yv4 - rv4 * 2.6, 0.12), E(xcomp - rc * 1.75, ycomp + hc * 0.62, 0.05), E(xcomp - rc * 1.75, ycomp + hc * 0.58, -0.02)], rcu, 0xb87333, CUIVRE));
  g.add(tube([E(xcomp + 0.04, yv4 + rv4 * 2.6, 0.12), E(We / 2 - 0.1, yv4 + 0.05, De * 0.12), E(We / 2 - 0.02, -He * 0.12, De * 0.12)], rcu * 1.2, 0xb87333, CUIVRE));
  g.add(tube([E(xp + 0.18, -He * 0.05 - rd * 3.2, De * 0.28), E(xp + 0.1, -He * 0.35, 0), E(-We / 2 + lw, -He * 0.38, -De / 2 + 0.06)], rcu * 0.8, 0xb87333, CUIVRE));
  g.add(tube([E(xp + 0.18 + rd * 2.5, -He * 0.05 - rd * 0.6, De * 0.28), E(We / 2 - 0.1, -He * 0.3, De * 0.2), E(We / 2 - 0.02, -He * 0.3, De * 0.12)], rcu * 0.8, 0xb87333, CUIVRE));

  // ----- liaisons frigorifiques : sortie à l’arrière de l’unité intérieure, le long du mur, fourreau, puis le long de la façade jusqu’aux vannes -----
  const yL = yi - H * 0.3, zL = ZM + 0.09, xV = xe + We / 2 + 0.3;
  const gaz = [I(W / 2 - 0.3, -H * 0.3, -D * 0.2), I(W / 2 + 0.1, -H * 0.3, -D / 2 + 0.09), [-0.7, yL, zL], [0.7, yL, zL], [xV - 0.2, yL, zL], [xV, yL - 0.2, zL + 0.05], [xV, ye - He * 0.12 + 0.2, ze + De * 0.12 - 0.1], [xV - 0.05, ye - He * 0.12, ze + De * 0.12], [xe + We / 2 + 0.18, ye - He * 0.12, ze + De * 0.12]];
  const liq = gaz.map(([x, y, z], i) => i === gaz.length - 1 ? [xe + We / 2 + 0.18, ye - He * 0.3, ze + De * 0.12] : i === gaz.length - 2 ? [xV - 0.05 + 0.1, ye - He * 0.3, ze + De * 0.12] : i === gaz.length - 3 ? [xV + 0.1, ye - He * 0.3 + 0.2, ze + De * 0.12 - 0.1] : [x + (i > 1 ? 0.0 : 0.02), y - 0.1, z + (i > 1 ? 0.0 : 0.01)]);
  liq[5] = [xV + 0.1, yL - 0.3, zL + 0.05]; liq[4] = [xV - 0.1, yL - 0.1, zL];
  const liaison = new THREE.Group(); liaison.add(tube(gaz, 0.026 * S * 0.55, 0x1f2328, { roughness:0.92 }), tube(liq, 0.021 * S * 0.55, 0x2b3038, { roughness:0.92 }));
  const fourreau = cyl(0.13, 0.84, 0x868e96, PLAST, 24).rotateZ(Math.PI / 2); fourreau.position.set(0, yL - 0.05, zL); decor.add(fourreau);
  piece(g, liaison, 'liaisons', 'Liaisons frigorifiques isolées', 'Deux tubes de cuivre relient les unités : la ligne gaz (gros diamètre) et la ligne liquide, chacune sous isolant.', 'Raccords parfaitement étanches ; on tire au vide avant la mise en service.', [0, 0, 0.9], [1.2, 0.25, 0.1]);
  const evac = tube([I(W / 2 + 0.07, -H * 0.27, D * 0.22), I(W / 2 + 0.16, -H * 0.42, -D / 2 + 0.06), [-0.7, yL - 0.22, zL - 0.03], [0.7, yL - 0.26, zL - 0.03], [0.9, yL - 0.4, zL - 0.03], [0.9, F + 0.08, zL - 0.03]], 0.02 * S * 0.55, 0xf1f3f5, PLAST);
  piece(g, evac, 'evacuation', 'Tuyau d’évacuation des condensats', 'Il conduit l’eau de condensation vers une évacuation.', 'Il faut une pente suffisante ou une pompe de relevage.', [0, -0.3, -0.9], [0, -1.6, 0]);

  // ----- le fluide (billes), dans le vrai sens selon le mode -----
  const seg = {
    refoul:[E(xcomp, ycomp + hc / 2 + rc * 0.9, -0.02), E(xcomp + 0.04, yv4, 0.12)],
    v4cond:[E(xp - 0.05, yv4 - 0.05, -De / 2 + 0.12), E(-We / 2 + lw, He * 0.38, -De / 2 + 0.06)],
    condenseur:[E(-We / 2 + lw * 0.5, He * 0.3, -De / 2 + 0.06), E(-We / 2 + 0.1, He * 0.15, -De / 2 + 0.06), E(-We / 2 + 0.06, 0, 0.0), E(-We / 2 + 0.1, -He * 0.15, -De / 2 + 0.06), E(-We / 2 + lw * 0.6, -He * 0.3, -De / 2 + 0.06)],
    liquide:[E(-We / 2 + lw, -He * 0.38, -De / 2 + 0.06), E(xp + 0.1, -He * 0.35, 0), E(xp + 0.18, -He * 0.05, De * 0.28)],
    detente:[E(We / 2 - 0.1, -He * 0.3, De * 0.2), ...liq.slice().reverse().slice(1, -1)],
    evaporateur:[I(W / 2 - 0.4, 0, D * 0.2), I(0, -H * 0.05, D * 0.25), I(-W / 2 + 0.3, 0, D * 0.2), I(-W / 2 + 0.3, H * 0.28, 0), I(0, H * 0.3, -D * 0.1), I(W / 2 - 0.4, H * 0.25, -D * 0.15)],
    gaz:[...gaz.slice(1, -1), E(We / 2 - 0.1, yv4 + 0.05, De * 0.12)],
    aspi:[E(xcomp + 0.04, yv4 - 0.1, 0.12), E(xcomp - rc * 1.75, ycomp + hc * 0.62, 0.05), E(xcomp - rc * 1.75, ycomp - hc * 0.2, 0.0), E(xcomp - rc, ycomp - hc * 0.3, 0)],
  };
  const ordreFroid = ['refoul', 'v4cond', 'condenseur', 'liquide', 'detente', 'evaporateur', 'gaz', 'aspi'];
  circuitSeg(g, ordreFroid.map(k => [k, seg[k]]), { refoul:ROUGE, v4cond:ROUGE, condenseur:ORANGE, liquide:ORANGE, detente:CYAN, evaporateur:BLEU, gaz:BLEU, aspi:BLEU }, 'froid');
  const inverse = ['gaz', 'evaporateur', 'detente', 'liquide', 'condenseur', 'v4cond'].map(k => [k, seg[k].slice().reverse()]);
  circuitSeg(g, [['refoul', seg.refoul], ...inverse, ['aspi', seg.aspi]], { refoul:ROUGE, gaz:ROUGE, evaporateur:ORANGE, detente:ORANGE, liquide:CYAN, condenseur:BLEU, v4cond:BLEU, aspi:BLEU }, 'chaud');
  return { dist:15.5, vue:[-0.1, 0.22, 1], cible:V(0, 0.4, -0.6), intro:'Climatiseur split réversible, de part et d’autre d’un mur coupé : unité intérieure (échangeur, ventilateur tangentiel, filtres, bac à condensats), unité extérieure (compresseur, échangeur, hélice, vanne quatre voies, détendeur, vannes de service) et liaisons frigorifiques isolées qui traversent le mur.',
    faits:['Mode froid : la chaleur de la pièce est rejetée dehors ; mode chauffage : la vanne quatre voies inverse le cycle.', 'Le SEER mesure l’efficacité saisonnière en froid.', 'Consigne conseillée : pas plus de 5 à 7 °C sous la température extérieure.', 'Manipuler le fluide demande une attestation d’aptitude ; il est toujours récupéré.'], mode:true }; }

// ---------- maquette 4 : circuit frigorifique ----------
function cycle(g){
  const comp = compresseurRotatif(0.45);   // v15.44 : compresseur rotatif réel
  comp.position.set(3, -1.92, 0); piece(g, comp, 'compresseur', 'Compresseur', 'Il aspire le gaz basse pression et le refoule en gaz chaud haute pression.', 'Il ne doit jamais aspirer de liquide : on vérifie la surchauffe ; la bouteille accolée retient les gouttes.', [1.4, -1.2, 0]);
  const cond = batterie(4, 1.2, 0.36, { pas:0.06 }); cond.position.set(0, 2.4, 0); piece(g, cond, 'condenseur', 'Condenseur', 'Le gaz chaud y cède sa chaleur et se liquéfie.', 'Sur un réfrigérateur, c’est la grille chaude à l’arrière.', [0, 1.6, 0]);
  const det = new THREE.Group();   // v15.44 : détendeur thermostatique réel — corps en laiton, tête à membrane, capillaire et bulbe
  det.add(boite(0.34, 0.42, 0.3, 0xc9a227, LAITON)); const tete = cyl(0.26, 0.14, 0xc8ccd0, METAL, 32); tete.position.y = 0.3; det.add(tete); const dome = new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xc8ccd0, METAL)); dome.scale.y = 0.35; dome.position.y = 0.37; det.add(ombre(dome));
  const ecrou = cyl(0.12, 0.12, 0xb08d1e, LAITON, 6).rotateZ(Math.PI / 2); ecrou.position.x = 0.23; det.add(ecrou);
  det.add(tube([[0, 0.44, 0], [0.3, 0.6, 0.3], [0.6, -1.2, 0.4], [1.6, -2.05, 0.4], [4.3, -2.05, 0.4]], 0.014, 0xb87333, CUIVRE)); const bulbe = cyl(0.06, 0.45, 0xb87333, CUIVRE, 12).rotateZ(Math.PI / 2); bulbe.position.set(4.6, -2.05, 0.4); det.add(bulbe);   // bulbe sur la sortie de l’évaporateur
  det.position.set(-3, 0.2, 0); piece(g, det, 'detendeur', 'Détendeur', 'Il fait chuter brutalement la pression du liquide, qui devient très froid.', 'Il dose le débit de fluide vers l’évaporateur.', [-1.6, 0, 0]);
  const evap = batterie(4, 1.2, 0.36, { pas:0.06 }); evap.position.set(-0.4, -2.4, 0); piece(g, evap, 'evaporateur', 'Évaporateur', 'Le fluide froid y absorbe la chaleur et s’évapore.', 'C’est la partie froide : dans un réfrigérateur, elle est à l’intérieur.', [0, -1.6, 0]);
  const tuy = new THREE.Group(); tuy.add(tube([[3, -1.2, 0], [3, 2.4, 0], [2, 2.4, 0]], 0.1, 0xb87333, CUIVRE), tube([[-2, 2.4, 0], [-3, 2.4, 0], [-3, 0.55, 0]], 0.1, 0xb87333, CUIVRE), tube([[-3, -0.15, 0], [-3, -2.4, 0], [-2.4, -2.4, 0]], 0.1, 0xb87333, CUIVRE), tube([[1.6, -2.4, 0], [2.3, -2.4, 0], [2.3, -2.0, 0]], 0.1, 0xb87333, CUIVRE));
  piece(g, tuy, 'tuyauteries', 'Tuyauteries en cuivre', 'Elles relient les quatre organes en un circuit fermé.', 'Le circuit doit être parfaitement étanche : une fuite pollue et fait chuter les performances.', [0, 0, -1.2], [-3, -1.2, 0]);
  const zones = [['HP gaz chaud', 3.6, 0.8], ['HP liquide', -3.8, 1.6], ['BP mélange très froid', -3.9, -1.3], ['BP gaz', 2.4, -3.3]];
  for(const [t, x, y] of zones){ const d = document.createElement('div'); d.className = 'etiq'; d.textContent = T(t); d.style.background = /HP/.test(t) ? 'rgba(224,49,49,.75)' : 'rgba(28,126,214,.75)'; const l = new CSS2DObject(d); l.position.set(x, y, 0.5); g.add(l); }
  circuit(g, [[3, -1.2, 0], [3, 2.4, 0], [0, 2.4, 0], [-3, 2.4, 0], [-3, 0.2, 0], [-3, -2.4, 0], [0, -2.4, 0], [2.3, -2.4, 0], [3, -2.0, 0]], u => u < 0.22 ? ROUGE : u < 0.42 ? ROUGE.clone().lerp(ORANGE, (u - 0.22) / 0.2) : u < 0.55 ? ORANGE.clone().lerp(CYAN, (u - 0.42) / 0.13) : u < 0.8 ? CYAN.clone().lerp(BLEU, (u - 0.55) / 0.25) : BLEU, 70, 0.09);
  return { dist:14, cible:V(0, 0, 0), intro:'Le cycle de base de tout appareil de froid, de climatisation ou de pompe à chaleur : compresseur, condenseur, détendeur, évaporateur. Le fluide change d’état pour transporter la chaleur.',
    faits:['Côté haute pression (HP) : compresseur → condenseur → détendeur.', 'Côté basse pression (BP) : détendeur → évaporateur → compresseur.', 'Le froid ne se fabrique pas : on déplace la chaleur d’un endroit à un autre.', 'Une pompe à chaleur utilise ce même cycle pour chauffer.'], mode:false }; }

// ---------- interface ----------
const MODELES = { tableau, chaudiere, split, cycle };
function vider(){ if(!modele) return; scene.remove(modele.groupe); modele.groupe.traverse(o => { if(o.isCSS2DObject && o.element) o.element.remove(); if(o.geometry) o.geometry.dispose(); }); pieces = []; tournants = []; flux = []; flammes = []; fondus = []; }
function charger(nom){
  if(!MODELES[nom]) nom = 'tableau'; quitterExamen(true); vider(); const g = new THREE.Group(); const d = MODELES[nom](g); scene.add(g); modele = Object.assign(d, { nom, groupe:g });
  const vu = V(...(d.vue || [0.55, 0.3, 0.8])).normalize().multiplyScalar(d.dist * 1.03); cam.position.copy(d.cible).add(vu); ctl.target.copy(d.cible); ctl.minDistance = d.dist / 12; ctl.maxDistance = d.dist * 2.6; ctl.update(); cine = arriveeCinema(cam, ctl, d.cible.clone(), cam.position.clone(), 1600);   // v15.39
  document.querySelectorAll('#modeles button').forEach(b => b.classList.toggle('actif', b.dataset.m === nom));
  $('intro').textContent = T(d.intro); $('faits').innerHTML = '<ul>' + d.faits.map(f => '<li>' + T(f).replace(/[<>&]/g, '') + '</li>').join('') + '</ul>';
  $('bloc-mode').style.display = d.mode ? '' : 'none';
  $('pieces').innerHTML = ''; for(const p of pieces){ const b = document.createElement('button'); b.className = 'btn'; b.textContent = p.etiqDiv.textContent.split(' (')[0]; b.addEventListener('click', () => choisir(p)); $('pieces').appendChild(b); }
  eclater(+$('eclate').value / 100); noms($('noms').checked); $('info').style.display = 'none';
  try{ history.replaceState(null, '', '?m=' + nom); }catch(e){} if(quiz){ quiz.restants = []; quizQuestion(); } }
function fiche(p){ $('info-corps').innerHTML = ''; const b = document.createElement('b'); b.className = 'nom'; b.textContent = p.nom; const r = document.createElement('p'); r.textContent = p.role; const s = document.createElement('p'); s.className = 'note'; s.textContent = '💡 ' + p.plus;
  $('info-corps').append(b, r, s); $('info').style.display = 'block'; }

// v15.38 : 🎯 quiz « trouve la pièce » — une pièce est demandée, on la touche sur la maquette (ou sur son étiquette).
// En cas d'erreur, on explique la confusion (jamais la personne) et la bonne pièce brille en vert.
let quiz = null;
const court = p => p.nomCourt || p.nom.split(' : ')[0];
function melanger(t){ for(let i = t.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; }
function briller(p){ const gardes = []; p.obj.traverse(o => { if(o.isMesh && o.material && o.material.emissive){ gardes.push([o, o.material]); o.material = o.material.clone(); o.material.emissive.setHex(0x2fbf4f); o.material.emissiveIntensity = 0.9; } });
  setTimeout(() => { for(const [o, m] of gardes) o.material = m; }, 1600); }
function quizScore(){ $('quiz-score').textContent = quiz ? 'Score : ' + quiz.score[0] + ' / ' + quiz.score[1] : ''; }
function quizQuestion(){ if(!quiz || !pieces.length) return; if(!quiz.restants.length) quiz.restants = melanger(pieces.slice()); quiz.attendu = quiz.restants.pop();
  $('quiz-q').textContent = '👉 Touche : ' + court(quiz.attendu); $('quiz-r').textContent = ''; quizScore(); }
function quizRepondre(p){ if(!quiz.attendu) return; const a = quiz.attendu; quiz.score[1]++; quiz.attendu = null; briller(a);
  if(p === a){ quiz.score[0]++; $('quiz-r').textContent = T('✅ Exact :') + ' ' + court(a) + '.'; setTimeout(quizQuestion, 1200); }
  else { $('quiz-r').textContent = T('😅 Presque : ça, c’est') + ' ' + court(p) + '. ' + p.role + ' ' + T('La pièce demandée,') + ' ' + court(a) + T(', brille en vert.'); setTimeout(quizQuestion, 3600); }
  quizScore(); }
function choisir(p){ if(quiz) quizRepondre(p); else { examiner(p); fiche(p); } }   // v15.43 : la pièce touchée sort de l’ensemble, comme dans l’atlas du corps humain
function basculerQuiz(){ if(!quiz) quitterExamen(false); quiz = quiz ? null : { score:[0, 0], restants:[], attendu:null };
  $('quiz-btn').textContent = quiz ? '⏹️ Arrêter le quiz' : '🎯 Lancer le quiz : trouve la pièce'; $('quiz-btn').classList.toggle('actif', !!quiz);
  $('pieces').style.display = quiz ? 'none' : '';
  if(quiz){ $('noms').checked = false; noms(false); $('info').style.display = 'none'; quizQuestion(); } else { $('quiz-q').textContent = ''; $('quiz-r').textContent = ''; quizScore(); } }
$('quiz-btn').addEventListener('click', basculerQuiz);
window.QUIZ_3D = { etat:() => quiz, attendu:() => quiz && quiz.attendu && quiz.attendu.cle, cles:() => pieces.map(p => p.cle), repondre:c => { const p = pieces.find(x => x.cle === c); if(p) choisir(p); } };   // v15.38 : pour les tests navigateur
$('modeles').addEventListener('click', e => { const b = e.target.closest('button[data-m]'); if(b) charger(b.dataset.m); });
$('eclate').addEventListener('input', () => { $('ecl-txt').textContent = $('eclate').value + ' %'; eclater(+$('eclate').value / 100); });
$('noms').addEventListener('change', () => noms($('noms').checked));
$('chaud').addEventListener('change', () => { modeChaud = $('chaud').checked; });
$('fermer').addEventListener('click', () => { $('info').style.display = 'none'; });
$('plier').addEventListener('click', () => $('panneau').classList.toggle('replie'));

// ---------- v15.43 : examen d’une pièce, comme l’atlas du corps humain ----------
// La pièce touchée sort de sa place comme on la démonterait, le reste devient presque transparent, la caméra vient vers elle ;
// on tourne autour, on zoome, et on la coupe de 0 à 100 % pour voir l’intérieur. « ↩ Revenir à l’ensemble » remet tout en place.
let examen = null, coupeEx = 0, volCam = null, gardesEx = [];
const PLANEX = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0), boiteEx = new THREE.Box3(), dirEx = new THREE.Vector3();
function restaurerMateriaux(){ for(const [o, m, ombre] of gardesEx){ o.material = m; o.castShadow = ombre; } gardesEx = []; }
function appliquerExamen(){ restaurerMateriaux(); if(!examen || !modele) return;
  const dans = new Set(); examen.obj.traverse(o => dans.add(o));
  modele.groupe.traverse(o => { if(!o.isMesh || !o.material) return; const lui = dans.has(o);
    if(!lui){ gardesEx.push([o, o.material, o.castShadow]); const voile = m => { const c = m.clone(); c.transparent = true; c.opacity = Math.min(c.opacity ?? 1, 0.07); c.depthWrite = false; return c; };
      o.material = Array.isArray(o.material) ? o.material.map(voile) : voile(o.material); o.castShadow = false; }
    else if(coupeEx > 0){ gardesEx.push([o, o.material, o.castShadow]); const couper = m => { const c = m.clone(); c.clippingPlanes = [PLANEX]; c.side = THREE.DoubleSide; return c; };
      o.material = Array.isArray(o.material) ? o.material.map(couper) : couper(o.material); } }); }
function majCoupeEx(){ PLANEX.normal.copy(dirEx); let s0 = Infinity, s1 = -Infinity; const v = new THREE.Vector3();
  for(let i = 0; i < 8; i++){ v.set(i & 1 ? boiteEx.max.x : boiteEx.min.x, i & 2 ? boiteEx.max.y : boiteEx.min.y, i & 4 ? boiteEx.max.z : boiteEx.min.z); const d = v.dot(dirEx); s0 = Math.min(s0, d); s1 = Math.max(s1, d); }
  PLANEX.constant = -(s0 + (s1 - s0) * coupeEx / 100); }
function examiner(p){ if(!modele) return; if(examen === p) return; quitterExamen(true); examen = p; coupeEx = 0; $('coupe-ex').value = 0; $('coupe-ex-txt').textContent = '0 %';
  p.sortie = null; eclater(+$('eclate').value / 100); modele.groupe.updateMatrixWorld(true);
  // Elle glisse hors de sa place comme on la démonterait : dans le sens de sa vue éclatée (pensé pièce par pièce),
  // sinon vers l’avant ; assez loin pour se dégager de ses voisines, sans s’envoler.
  const tout = new THREE.Box3().setFromObject(modele.groupe), b0 = new THREE.Box3().setFromObject(p.obj), taille = b0.getSize(V(0, 0, 0));
  let sens = p.ecl.clone(); if(sens.lengthSq() < 1e-6){ sens = b0.getCenter(V(0, 0, 0)).sub(tout.getCenter(V(0, 0, 0))); sens.y = 0; }
  if(sens.lengthSq() < 1e-6) sens.set(0, 0, 1); sens.normalize();
  const epaisseur = Math.abs(sens.x) * taille.x + Math.abs(sens.y) * taille.y + Math.abs(sens.z) * taille.z;
  p.sortie = sens.multiplyScalar(epaisseur * 1.3 + modele.dist * 0.08); eclater(+$('eclate').value / 100); modele.groupe.updateMatrixWorld(true);
  boiteEx.setFromObject(p.obj); const c = boiteEx.getCenter(V(0, 0, 0)), r = Math.max(0.25, boiteEx.getSize(V(0, 0, 0)).length() / 2);
  const dir = cam.position.clone().sub(ctl.target).normalize(); dirEx.copy(dir).negate(); ctl.minDistance = r * 0.3; cine = null;
  volCam = { t0:performance.now(), c0:ctl.target.clone(), p0:cam.position.clone(), c1:c, p1:c.clone().add(dir.multiplyScalar(Math.max(r * 3.4, ctl.minDistance * 1.5))) };
  for(const q of pieces) q.etiquette.visible = q === p && $('noms').checked;
  $('bloc-examen').style.display = ''; $('ex-nom').textContent = court(p); appliquerExamen(); majCoupeEx(); }
function quitterExamen(silence){ if(!examen) return; const p = examen; examen = null; p.sortie = null; coupeEx = 0; restaurerMateriaux();
  if(modele){ eclater(+$('eclate').value / 100); noms($('noms').checked); ctl.minDistance = modele.dist / 12; }
  $('bloc-examen').style.display = 'none';
  if(!silence && modele){ const vu = V(...(modele.vue || [0.55, 0.3, 0.8])).normalize().multiplyScalar(modele.dist * 1.03); volCam = { t0:performance.now(), c0:ctl.target.clone(), p0:cam.position.clone(), c1:modele.cible.clone(), p1:modele.cible.clone().add(vu) }; } }
$('coupe-ex').addEventListener('input', e => { const avant = coupeEx; coupeEx = +e.target.value; $('coupe-ex-txt').textContent = coupeEx + ' %'; majCoupeEx(); if((avant > 0) !== (coupeEx > 0)) appliquerExamen(); });
$('quitter-ex').addEventListener('click', () => { quitterExamen(false); $('info').style.display = 'none'; });
addEventListener('keydown', e => { if(e.key === 'Escape' && examen){ quitterExamen(false); $('info').style.display = 'none'; } });

// ---------- v15.43 : zoom de 0 à 100 %, petit à petit (comme l’atlas du corps humain) ----------
const zVal = $('zoom-val'), zPct = $('zoom-pct'); let zTouche = false, zCible = null;
const zLog = () => [Math.log(ctl.maxDistance), Math.log(ctl.minDistance)];
const pctF = d => { const [a, b] = zLog(); return Math.max(0, Math.min(100, 100 * (a - Math.log(d)) / (a - b))); };
function zoomA(p){ p = Math.max(0, Math.min(100, p)); const [a, b] = zLog(), d = Math.exp(a - (a - b) * p / 100); volCam = null; cine = null;
  const dir = cam.position.clone().sub(ctl.target); if(dir.length() < 1e-6) dir.set(0, 0, 1); cam.position.copy(ctl.target).add(dir.normalize().multiplyScalar(d)); ctl.update(); zVal.value = String(Math.round(p)); zPct.textContent = Math.round(p) + ' %'; }
function majZoom(){ if(zCible !== null){ const c = pctF(cam.position.distanceTo(ctl.target)), s = zCible - c; if(Math.abs(s) < 0.4){ zoomA(zCible); zCible = null; } else zoomA(c + Math.max(-1.2, Math.min(1.2, s))); return; }
  if(zTouche) return; const p = Math.round(pctF(cam.position.distanceTo(ctl.target))); if(String(p) !== zVal.value){ zVal.value = String(p); zPct.textContent = p + ' %'; } }
zVal.addEventListener('input', () => { zCible = null; zoomA(+zVal.value); }); zVal.addEventListener('pointerdown', () => zTouche = true); addEventListener('pointerup', () => zTouche = false);
// boutons + / − : 5 % par appui, en glissant doucement ; appui long = zoom continu
function pasZoom(sens){ zCible = Math.max(0, Math.min(100, (zCible ?? pctF(cam.position.distanceTo(ctl.target))) + 5 * sens)); }
for(const [id, sens] of [['zoom-plus', 1], ['zoom-moins', -1]]){ const b = $(id); let rep = null;
  b.addEventListener('pointerdown', e => { e.preventDefault(); pasZoom(sens); clearInterval(rep); rep = setInterval(() => pasZoom(sens), 160); });
  for(const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, () => { clearInterval(rep); rep = null; });
  b.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); pasZoom(sens); } }); }
// molette ou pavé tactile : chaque cran avance d’environ 4 %, en douceur
addEventListener('wheel', e => { if(e.target !== rendu.domElement) return; e.preventDefault(); e.stopImmediatePropagation();
  const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY, pas = Math.max(-4, Math.min(4, d * 0.04));
  zCible = Math.max(0, Math.min(100, (zCible ?? pctF(cam.position.distanceTo(ctl.target))) - pas)); }, { capture:true, passive:false });
// pincer à deux doigts (téléphone) : même zoom doux
const doigts = new Map(); let ecart0 = null, pct0 = 0;
rendu.domElement.addEventListener('pointerdown', e => { if(e.pointerType !== 'touch') return; doigts.set(e.pointerId, [e.clientX, e.clientY]); if(doigts.size === 2){ const [a, b] = [...doigts.values()]; ecart0 = Math.hypot(a[0] - b[0], a[1] - b[1]); pct0 = pctF(cam.position.distanceTo(ctl.target)); } });
rendu.domElement.addEventListener('pointermove', e => { if(!doigts.has(e.pointerId)) return; doigts.set(e.pointerId, [e.clientX, e.clientY]); if(doigts.size === 2 && ecart0){ const [a, b] = [...doigts.values()]; zCible = Math.max(0, Math.min(100, pct0 + 60 * Math.log(Math.hypot(a[0] - b[0], a[1] - b[1]) / ecart0))); } });
for(const ev of ['pointerup', 'pointercancel']) rendu.domElement.addEventListener(ev, e => { doigts.delete(e.pointerId); if(doigts.size < 2) ecart0 = null; });
deplacement3D({ cam, ctl, ancre:$('zoom'), onRecentrer:() => { if(examen) return false; volCam = null; const vu = V(...(modele.vue || [0.55, 0.3, 0.8])).normalize().multiplyScalar(modele.dist * 1.03); volCam = { t0:performance.now(), c0:ctl.target.clone(), p0:cam.position.clone(), c1:modele.cible.clone(), p1:modele.cible.clone().add(vu) }; return true; } });

// survol et clic sur une pièce
const ray = new THREE.Raycaster(), souris = new THREE.Vector2();
function pieceSous(e){ souris.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(souris, cam);
  const h = modele ? ray.intersectObject(modele.groupe, true).find(i => i.object.userData.piece) : null; return h ? pieces.find(p => p.cle === h.object.userData.piece) : null; }
rendu.domElement.addEventListener('pointermove', e => { const p = pieceSous(e), s = $('survol'); if(p){ s.textContent = quiz ? '❓' : p.nom; s.style.display = 'block'; s.style.left = (e.clientX + 14) + 'px'; s.style.top = (e.clientY + 10) + 'px'; } else s.style.display = 'none'; });
let bas = null; rendu.domElement.addEventListener('pointerdown', e => { bas = [e.clientX, e.clientY]; });
rendu.domElement.addEventListener('pointerup', e => { if(bas && Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) < 6){ const p = pieceSous(e); if(p) choisir(p); } bas = null; });
// sur grand écran, le panneau occupe la gauche : on décale le centre de la vue vers la droite
function cadrer(){ cam.aspect = innerWidth / innerHeight; if(innerWidth > 900) cam.setViewOffset(innerWidth, innerHeight, -Math.min(180, innerWidth * 0.11), 0, innerWidth, innerHeight); else cam.clearViewOffset(); cam.updateProjectionMatrix(); }
addEventListener('resize', () => { cadrer(); rendu.setSize(innerWidth, innerHeight); etiq.setSize(innerWidth, innerHeight); ultra.taille(); });
cadrer();

const horloge = new THREE.Clock();
function boucle(){ requestAnimationFrame(boucle); const dt = Math.min(horloge.getDelta(), 0.05);
  const tps = horloge.elapsedTime;
  if($('anim').checked){ for(const t of tournants){ if(t.osc) t.o.rotation[t.axe] = t.osc[0] + (t.osc[1] - t.osc[0]) * (0.5 + 0.5 * Math.sin(tps * t.osc[2])); else t.o.rotation[t.axe] += t.v * dt; } animerFlux(dt); for(const f of flammes){ f.scale.y = 0.85 + Math.random() * 0.3; } }
  qa.tic();
  if(volCam){ const k = Math.min(1, (performance.now() - volCam.t0) / 900), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; ctl.target.lerpVectors(volCam.c0, volCam.c1, e); cam.position.lerpVectors(volCam.p0, volCam.p1, e); if(k >= 1) volCam = null; ctl.update(); }
  else if(!(cine && cine())){ cine = null; ctl.update(); }
  majZoom(); ultra.rendre(); etiq.render(scene, cam); if(++image % 4 === 0 && $('noms').checked) deserrer(); }
let image = 0;
// v15.39 : ✨ Ultra et qualité adaptative (si l’appareil peine : définition plus basse, puis Ultra éteint)
const qa = qualiteAuto({ max:rendu.getPixelRatio(), min:mobile ? 0.75 : 1, lire:() => rendu.getPixelRatio(), ecrire:r => { rendu.setPixelRatio(r); rendu.setSize(innerWidth, innerHeight); ultra.taille(); },
  surBas:() => { ultra.regler(false); $('ultra').checked = false; } });
ultra.regler(ultraDepart); $('ultra').checked = ultra.actif; $('ultra').addEventListener('change', e => { ultra.regler(e.target.checked); ultra.taille(); retenirUltra(ultra.actif); });
const demande = new URLSearchParams(location.search).get('m');
charger(MODELES[demande] ? demande : 'tableau'); animerFlux(0); $('chargement').remove(); boucle();
window.BATIMENT3D = { modeles:Object.keys(MODELES), charger, pieces:() => pieces.map(p => p.cle), quiz:() => quiz, examen:() => examen && examen.cle, examiner:c => { const p = pieces.find(x => x.cle === c); if(p) choisir(p); }, quitter:() => quitterExamen(false), zoom:p => { if(p != null) zoomA(p); return +zVal.value; } };
