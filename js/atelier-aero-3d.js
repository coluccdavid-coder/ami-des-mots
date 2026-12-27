// Ami des mots — v14.26 et v14.27 : atelier du prototypiste en 3D. Six modèles génériques construits entièrement en code : avion de ligne,
// turboréacteur double flux en coupe, moteur Open Fan, lanceur spatial (v14.26), hélicoptère et avion à hydrogène (v14.27). Vue éclatée, matériaux, flux d’air, fiches.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {CSS2DRenderer, CSS2DObject} from 'three/addons/renderers/CSS2DRenderer.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {SMAAPass} from 'three/addons/postprocessing/SMAAPass.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {qualiteAuto, aoDemiDefinition} from './perf-3d.js';   // v14.46 : vitesse — définition adaptative, occlusion à mi-définition
import {deplacement3D} from './deplacement-3d.js';   // v14.56 : croix de déplacement sous le zoom
import {finitionModele3D, reglerRenduHauteQualite} from './realisme-3d.js';
import {preparerRotors} from './rotors-3d.js';   // v15.03 : rotors sur leur vrai moyeu   // v14.73 : finition haute qualité
import {eclairagePhoto} from './eclairage-photo-3d.js';
const T = s => { if(typeof s !== 'string' || !s) return s; (window.__T3D_VUS || (window.__T3D_VUS = new Set())).add(s); return window.T3D ? window.T3D(s) : s; };   // v15.47 : langue de l’appli (__T3D_VUS : textes vus, pour les tests)
const D = window.ATELIER3D, $ = id => document.getElementById(id);
const mobile = matchMedia('(max-width:700px)').matches;

// ---------- scène ----------
const rendu = new THREE.WebGLRenderer({ antialias:true }); rendu.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.75 : 3)); rendu.setSize(innerWidth, innerHeight);
reglerRenduHauteQualite(rendu, { exposition:1.05, mobile });
rendu.localClippingEnabled = true; rendu.shadowMap.enabled = !mobile; rendu.shadowMap.type = THREE.PCFSoftShadowMap; rendu.toneMapping = THREE.ACESFilmicToneMapping; rendu.toneMappingExposure = 1.05; $('scene').appendChild(rendu.domElement);
const etiq = new CSS2DRenderer(); etiq.setSize(innerWidth, innerHeight); Object.assign(etiq.domElement.style, { position:'fixed', inset:'0', pointerEvents:'none' }); document.body.appendChild(etiq.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x10141c);
const pm = new THREE.PMREMGenerator(rendu); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; eclairagePhoto(rendu, scene, 'warehouse', { intensite:0.8 });   // v15.53 : reflets d’une vraie photo à 360° (CC0)
const cam = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 2000);
const ctl = new OrbitControls(cam, rendu.domElement); ctl.enableDamping = true; ctl.dampingFactor = 0.08;
scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x2a2420, 0.6));
const sol = new THREE.DirectionalLight(0xffffff, 1.6); sol.position.set(30, 50, 40); scene.add(sol); scene.add(sol.target);
sol.castShadow = !mobile; sol.shadow.mapSize.set(mobile ? 1024 : 4096, mobile ? 1024 : 4096); sol.shadow.bias = -0.0015;   // v14.28 : ombres portées réelles
const contre = new THREE.DirectionalLight(0x9fc0ff, 0.6); contre.position.set(-40, 20, -30); scene.add(contre);
// sol d’atelier : dalle grise, quadrillage, ombre douce
const dalle = new THREE.Mesh(new THREE.CircleGeometry(400, 64), new THREE.MeshStandardMaterial({ color:0x2a2f38, roughness:0.85, metalness:0.05 })); dalle.rotation.x = -Math.PI / 2; dalle.receiveShadow = true; scene.add(dalle);
const grille = new THREE.GridHelper(400, 160, 0x46506a, 0x343b4c); grille.material.transparent = true; grille.material.opacity = 0.35; scene.add(grille);
function ombre(){ const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map:new THREE.CanvasTexture(c), transparent:true, depthWrite:false })); m.rotation.x = -Math.PI / 2; m.material.polygonOffset = true; m.material.polygonOffsetFactor = -2; m.renderOrder = 1; return m; }
const ombreSol = ombre(); scene.add(ombreSol);
// v14.31 : ambiance « studio clair » (fond dégradé, sol clair, ombre douce) ou « atelier » sombre
const hemi = scene.children.find(o => o.isHemisphereLight);
const FOND_STUDIO = (() => { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#f4fbfb'); gr.addColorStop(0.55, '#d6ecee'); gr.addColorStop(1, '#bcd9dc'); g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const FOND_SOMBRE = (() => { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);   // v14.46 : fond sombre bleuté en dégradé
  gr.addColorStop(0, '#060912'); gr.addColorStop(0.55, '#121a2b'); gr.addColorStop(1, '#1b2436'); g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
let studio = false, studioChoisi = (() => { try{ const v = localStorage.getItem('atelier3d-studio'); return v === null ? null : v === '1'; }catch(e){ return null; } })();   // v14.46 : fond sombre par défaut ; le choix « studio clair » est mémorisé
 const STUDIO_DEFAUT = new Set(['avion', 'turbofan', 'openfan', 'lanceur', 'hydrogene', 'helico', 'satellite', 'capsule', 'station', 'reutilisable']);   // tous sauf le rover (sol martien)
function ambiance(){ if(!modele) return; const d = modele.dist;
  if(studio){ scene.background = FOND_STUDIO; dalle.material.color.setHex(0xd2e6e8); dalle.material.roughness = 0.55; grille.visible = false; scene.fog = new THREE.Fog(0xd2e6e8, d * 1.2, d * 4.5);
    hemi.color.setHex(0xffffff); hemi.groundColor.setHex(0xa9c4c8); hemi.intensity = 0.8; sol.intensity = 2.3; contre.intensity = 0.45; rendu.toneMappingExposure = 1.0; ombreSol.material.opacity = 0.5; }
  else { scene.background = FOND_SOMBRE; dalle.material.color.setHex(modele.sol || 0x2a2f38); dalle.material.roughness = 0.85; grille.visible = true; scene.fog = new THREE.Fog(0x161e2e, d * 0.9, d * 3);
    hemi.color.setHex(0xdfe8ff); hemi.groundColor.setHex(0x2a2420); hemi.intensity = 0.6; sol.intensity = 1.6; contre.intensity = 0.6; rendu.toneMappingExposure = 1.05; ombreSol.material.opacity = 1; }
  ombreSol.visible = !ao;   // avec l’occlusion ambiante, l’ombre de contact vient du calcul ; la tache douce ne sert que sur mobile
  if($('studio')) $('studio').checked = studio; }

// ---------- géométries ----------
// révolution autour de l’axe X : points [x, r]
function revol(pts, seg = 64, phi0 = 0, phiL = Math.PI * 2){   // v14.35 : un profil ouvert décrit de l’arrière vers l’avant est retourné, pour que les faces regardent vers l’extérieur
  const ferme = pts.length > 2 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]; if(!ferme && pts[0][0] > pts[pts.length - 1][0]) pts = pts.slice().reverse();
  const g = new THREE.LatheGeometry(pts.map(([x, r]) => new THREE.Vector2(Math.max(r, 0.0001), x)), seg, phi0, phiL); g.rotateZ(-Math.PI / 2); g.computeVertexNormals(); return g; }
// coque épaisse : profil extérieur aller, profil intérieur retour
function coque(ext, int, seg, phi0, phiL){ const pts = [...ext, ...int.slice().reverse(), ext[0]], g = revol(pts, seg, phi0, phiL);
  if(phiL != null && phiL < Math.PI * 2 - 1e-6) g.userData.coupe = facesCoupe(pts.slice(0, -1), phi0, phiL); return g; }
// v14.28 : faces de coupe pleines (la matière coupée apparaît hachurée, comme sur un écorché technique)
function facesCoupe(pts, phi0, phiL){ const tri = THREE.ShapeUtils.triangulateShape(pts.map(([x, r]) => new THREE.Vector2(x, r)), []), pos = [], uv = [], idx = [];
  for(const phi of [phi0, phi0 + phiL]){ const b = pos.length / 3; for(const [x, r] of pts){ pos.push(x, -r * Math.sin(phi), r * Math.cos(phi)); uv.push(x * 3, r * 3); } for(const t of tri) idx.push(b + t[0], b + t[1], b + t[2]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; }
// v14.35 : textures générées dans le code (aucune image téléchargée) — métal brossé, tissage carbone, sculptures de pneu
const BROSSE = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#5a5a5a'; g.fillRect(0, 0, 256, 256);
  for(let i = 0; i < 1400; i++){ const y = Math.random() * 256, v = 70 + Math.random() * 80 | 0; g.strokeStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.35)'; g.lineWidth = Math.random() * 1.2 + 0.2; g.beginPath(); g.moveTo(0, y); g.lineTo(256, y + Math.random() * 2 - 1); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2); return t; })();
const TISSAGE = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const n = 8, d = 64 / n;
  for(let i = 0; i < n; i++) for(let j = 0; j < n; j++){ const dessus = ((i + j) >> 1) % 2 === 0, gr = dessus ? g.createLinearGradient(i * d, 0, i * d + d, 0) : g.createLinearGradient(0, j * d, 0, j * d + d);
    gr.addColorStop(0, '#1b1d21'); gr.addColorStop(0.5, '#4a4f58'); gr.addColorStop(1, '#1b1d21'); g.fillStyle = gr; g.fillRect(i * d, j * d, d, d); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(10, 10); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const SCULPTURES = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, 64, 128);
  g.fillStyle = '#1e1e1e'; for(const y of [18, 46, 74, 102]) g.fillRect(0, y, 64, 7); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
const HACHURES = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#b8392a'; x.fillRect(0, 0, 64, 64);
  x.strokeStyle = '#ffd9c9'; x.lineWidth = 5; for(let i = -64; i < 128; i += 16){ x.beginPath(); x.moveTo(i, 64); x.lineTo(i + 64, 0); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; })();
// épaisseur d’un profil d’aile NACA symétrique
const naca = (u, tc) => 5 * tc * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u ** 3 - 0.1036 * u ** 4);
// aile par sections : origine au bord d’attaque d’emplanture, corde vers -x, envergure vers ±z
function aile(o){ const { c0, c1, b, fl = 0, dh = 0, tc = 0.12, u0 = 0, u1 = 1, t0 = 0, t1 = 1, cote = 1, cambrure = 0.015, nS = 10, nU = 14 } = o;
  const pos = [], idx = [], prof = [], uv = [];
  for(let k = 0; k <= nU; k++){ const s = k / nU; prof.push(u0 + (u1 - u0) * (0.5 - 0.5 * Math.cos(Math.PI * s))); }
  const N = prof.length * 2;
  for(let i = 0; i <= nS; i++){ const t = t0 + (t1 - t0) * i / nS, c = c0 + (c1 - c0) * t, xl = -fl * b * t, y0 = dh * b * t, z = cote * b * t;
    for(let k = 0; k < prof.length; k++){ const u = prof[k], yc = cambrure * 4 * u * (1 - u) * c; pos.push(xl - u * c, y0 + yc + naca(u, tc) * c, z); uv.push((xl - u * c) / 2.5, b * t / 2.5); }
    for(let k = prof.length - 1; k >= 0; k--){ const u = prof[k], yc = cambrure * 4 * u * (1 - u) * c; pos.push(xl - u * c, y0 + yc - naca(u, tc) * c, z); uv.push((xl - u * c) / 2.5 + 0.37, b * t / 2.5); } }
  const f = (a, bb, cc) => cote > 0 ? idx.push(a, bb, cc) : idx.push(a, cc, bb);
  for(let i = 0; i < nS; i++) for(let k = 0; k < N; k++){ const a = i * N + k, bb = i * N + (k + 1) % N, cc = (i + 1) * N + k, d = (i + 1) * N + (k + 1) % N; f(a, cc, bb); f(bb, cc, d); }
  for(const [i, s] of [[0, -1], [nS, 1]]){ const base = pos.length / 3; let cx = 0, cy = 0, cz = 0; for(let k = 0; k < N; k++){ cx += pos[(i * N + k) * 3]; cy += pos[(i * N + k) * 3 + 1]; cz += pos[(i * N + k) * 3 + 2]; }
    pos.push(cx / N, cy / N, cz / N); uv.push(0, 0); for(let k = 0; k < N; k++){ const a = i * N + k, bb = i * N + (k + 1) % N; s < 0 ? f(base, bb, a) : f(base, a, bb); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); g.userData.uvMetres = true; return g; }
// aube vrillée : boîte découpée le long du rayon, vrillée de a0 (pied) à a1 (tête), flèche optionnelle
function aube({ r0, r1, corde, corde1 = corde, ep = 0.04, a0, a1, fleche = 0, tangente = 0, nR = 10 }){
  const g = new THREE.BoxGeometry(corde, r1 - r0, ep, 1, nR, 1), p = g.attributes.position;
  for(let i = 0; i < p.count; i++){ let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const t = (y + (r1 - r0) / 2) / (r1 - r0), c = (corde + (corde1 - corde) * t) / corde;
    x *= c; const a = a0 + (a1 - a0) * t, ca = Math.cos(a), sa = Math.sin(a), xr = x * ca - z * sa, zr = x * sa + z * ca;
    p.setXYZ(i, xr - fleche * t * t, r0 + t * (r1 - r0), zr + tangente * t * t); }
  g.computeVertexNormals(); return g; }   // aube dressée selon +y, corde selon x (axe moteur)

// ---------- matériaux ----------
const LIVREE = {
  blanc:{ color:0xe6eef1, roughness:0.32, metalness:0.08, clearcoat:0.8, clearcoatRoughness:0.2 },
  gris:{ color:0xb9c0ca, roughness:0.45, metalness:0.35 },
  grisFonce:{ color:0x5d6672, roughness:0.5, metalness:0.4 },
  bleu:{ color:0x1d3f7a, roughness:0.35, metalness:0.1, clearcoat:0.6 },
  noir:{ color:0x15181d, roughness:0.4, metalness:0.2 },
  metal:{ color:0xc8ccd2, roughness:0.32, metalness:0.95, roughnessMap:BROSSE },   // v14.35 : métal brossé
  titane:{ color:0x9a948a, roughness:0.36, metalness:0.9, roughnessMap:BROSSE },
  or:{ color:0xc9a15a, roughness:0.3, metalness:0.95 },
  chaud:{ color:0x8a5a3a, roughness:0.35, metalness:0.8, emissive:0x5a1a00, emissiveIntensity:0.6 },
  ceram:{ color:0xe2d8c4, roughness:0.6, metalness:0.05 },
  vitre:{ color:0x0e1a28, roughness:0.05, metalness:0.6, clearcoat:1, clearcoatRoughness:0.03, envMapIntensity:1.6 },
  pneu:{ color:0x111214, roughness:0.85, metalness:0, bumpMap:SCULPTURES, bumpScale:2.5 },
  coupe:{ color:0xffffff, roughness:0.7, metalness:0.05, map:HACHURES, side:THREE.DoubleSide },
  cloison:{ color:0x7d8ea6, roughness:0.6, metalness:0.3, side:THREE.DoubleSide },
  siege:{ color:0x26467e, roughness:0.8, metalness:0 },
  moquette:{ color:0x4a4f5c, roughness:0.95, metalness:0 },
  beige:{ color:0xd9d2c3, roughness:0.6, metalness:0.05 },
  conteneur:{ color:0xaeb6c1, roughness:0.45, metalness:0.7 },
  feuille:{ color:0xd9a441, roughness:0.35, metalness:1 },
  panneau:{ color:0x1b2c5c, roughness:0.25, metalness:0.6 },
  satin:{ color:0xaec4cd, roughness:0.32, metalness:0.22, clearcoat:0.85, clearcoatRoughness:0.18 },   // v14.31 : livrée gris-bleu satinée (rendu studio)
  apret:{ color:0xb9c6bf, roughness:0.55, metalness:0.45 },   // cadres et poutres : apprêt de structure
  cable:{ color:0xd8742a, roughness:0.6, metalness:0.1 },
  gaine:{ color:0xe8e6df, roughness:0.7, metalness:0.05 },
  rack:{ color:0x2f343c, roughness:0.5, metalness:0.5 },
  joint:{ color:0x56606b, roughness:0.6, metalness:0.3 }   // v14.35 : joints de portes
};
const physique = o => new THREE.MeshPhysicalMaterial(o);
// v14.29 : réalisme — lignes de panneaux et rangées de rivets en relief (texture de relief procédurale)
function texPanneaux(){ const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#808080'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#3a3a3a'; g.lineWidth = 3; for(const x of [0, 256]) { g.beginPath(); g.moveTo(x + 1.5, 0); g.lineTo(x + 1.5, 512); g.stroke(); } for(const y of [0, 170, 340]){ g.beginPath(); g.moveTo(0, y + 1.5); g.lineTo(512, y + 1.5); g.stroke(); }
  g.fillStyle = '#a8a8a8'; for(const x of [9, 247, 265, 503]) for(let y = 6; y < 512; y += 11){ g.beginPath(); g.arc(x, y, 2.2, 0, Math.PI * 2); g.fill(); }
  for(const y of [9, 161, 179, 331, 349, 503]) for(let x = 6; x < 512; x += 11){ g.beginPath(); g.arc(x, y, 2.2, 0, Math.PI * 2); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }
const PANNEAUX_L = texPanneaux(), PANNEAUX_M = texPanneaux(); PANNEAUX_L.repeat.set(12, 5);
const AVEC_PANNEAUX = new Set(['blanc', 'gris', 'bleu', 'metal', 'satin']);

// ---------- modèle : pièces = groupes de maillages, chaque maillage a sa direction d’éclatement ----------
let animT = 0, animEnCours = false;
let modele = null, cle = 'avion', ecl = 0, eclVise = 0, modeMat = false, rotation = true, flux = true, choisi = null, noms = false, coupe = false;
let examen = null, coupeEx = 0, volCam = null; const PLANEX = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0), boiteEx = new THREE.Box3();   // v14.29 : examen d’une pièce
const PLAN = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0), COUPABLE = {   // v14.28 : vue en coupe de l’avion ; v14.34 : aussi l’hélicoptère, l’avion à hydrogène et la capsule
  avion:new Set(['radome', 'poste', 'fus_av', 'fus_c', 'fus_ar', 'cone', 'hublots']), helico:new Set(['cellule', 'verriere', 'poutre']), hydrogene:new Set(['fus_hy']), capsule:new Set(['cabine_c', 'esm']) };
// v14.34 : sièges en instances (cabines vues en écorché)
const SIEGE = mergeGeometries([new THREE.BoxGeometry(0.46, 0.12, 0.44).translate(0, 0.42, 0), new THREE.BoxGeometry(0.09, 0.7, 0.44).translate(-0.22, 0.8, 0), new THREE.BoxGeometry(0.4, 0.36, 0.06).translate(0, 0.18, 0)]);
function sieges(M, id, xs, zs, y, dir, livree = 'siege'){ const im = new THREE.InstancedMesh(SIEGE, physique(LIVREE[livree]), xs.length * zs.length), o = new THREE.Object3D(); let k = 0;
  for(const x of xs) for(const z of zs){ o.position.set(x, y, z); o.updateMatrix(); im.setMatrixAt(k++, o.matrix); }
  im.userData = { piece:id, livree, mat:'alu', base:new THREE.Vector3(), dir:new THREE.Vector3(...dir) }; (M.pieces[id] ||= []).push(im); M.groupe.add(im); }
function nouveau(){ return { groupe:new THREE.Group(), pieces:{}, tournants:[], fluxPts:null, maj:null }; }
function poser(M, id, geo, livree, mat, dir = [0, 0, 0], pos = null, rot = null){
  const m = new THREE.Mesh(geo, physique(LIVREE[livree])); m.userData = { piece:id, livree, mat, base:new THREE.Vector3(), dir:new THREE.Vector3(...dir) };
  if(AVEC_PANNEAUX.has(livree) && geo.attributes.uv && geo.type !== 'CircleGeometry'){ m.material.bumpMap = geo.userData.uvMetres ? PANNEAUX_M : PANNEAUX_L; m.material.bumpScale = 1.2; }
  if(pos) m.position.set(...pos); if(rot) m.rotation.set(...rot); m.userData.base.copy(m.position);
  (M.pieces[id] ||= []).push(m); M.groupe.add(m); return m; }
function poserGroupe(M, id, grp, mat, dir){ grp.userData = { piece:id, mat, base:grp.position.clone(), dir:new THREE.Vector3(...dir), groupe:true };
  grp.traverse(o => { if(o.isMesh) o.userData.piece = id; }); (M.pieces[id] ||= []).push(grp); M.groupe.add(grp); return grp; }

// ===== AVION DE LIGNE (unités ≈ mètres, nez vers +x) =====
function avion(){ const M = nouveau(), R = 3, yA = -R * 0.45;
  // axe du fuselage relevé à l’arrière
  const montee = x => x < -12 ? R * 0.55 * Math.pow((-12 - x) / 18, 1.6) : 0;
  const rayon = x => x > 26 ? R * Math.sqrt(Math.max(0, 1 - ((x - 26) / 4.15) ** 2)) : x < -12 ? R * (1 - 0.84 * Math.pow((-12 - x) / 18, 1.25)) : R;
  function troncon(id, xa, xb, livree, dir, n = 24){ const pts = []; for(let i = 0; i <= n; i++){ const x = xa + (xb - xa) * i / n; pts.push([x, rayon(x)]); }
    const g = revol(pts, 72), p = g.attributes.position; for(let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + montee(p.getX(i))); g.computeVertexNormals();
    const m = poser(M, id, g, livree, D.modeles.avion.pieces[id].mat, dir);
    for(const [x, s] of [[xa, -1], [xb, 1]]){ const r = rayon(x); if(r < 0.3) continue;   // v14.28 : cloisons qui ferment chaque tronçon (plus de tube vide en vue éclatée)
      const c = new THREE.CircleGeometry(r * 0.995, 56); c.rotateY(s * Math.PI / 2); c.translate(x - s * 0.01, montee(x), 0); poser(M, id, c, 'cloison', 'alu', dir); }
    return m; }
  troncon('radome', 28.6, 30, 'gris', [6, 0, 0], 10); troncon('poste', 22, 28.6, 'satin', [3.5, 0.4, 0]); troncon('fus_av', 5, 22, 'satin', [1.6, 0.4, 0]);
  troncon('fus_c', -12, 5, 'satin', [0, 0, 0]); troncon('fus_ar', -22, -12, 'satin', [-2.6, 0.5, 0]); troncon('cone', -30, -22, 'satin', [-5.5, 0.8, 0], 14);
  // v14.31 : écorché — cadres de fuselage tous les 0,6 m, visibles en vue en coupe (comme une maquette technique)
  { const anneau = new THREE.TorusGeometry(1, 0.016, 6, 56); anneau.rotateY(Math.PI / 2);
    for(const [id, xa, xb, dir] of [['poste', 22.3, 28.2, [3.5, 0.4, 0]], ['fus_av', 5.3, 21.7, [1.6, 0.4, 0]], ['fus_c', -11.7, 4.7, [0, 0, 0]], ['fus_ar', -21.7, -12.3, [-2.6, 0.5, 0]], ['cone', -27, -22.3, [-5.5, 0.8, 0]]]){
      const xs = []; for(let x = xa; x <= xb; x += 0.6) xs.push(x); const im = new THREE.InstancedMesh(anneau, physique(LIVREE.apret), xs.length), o = new THREE.Object3D();
      xs.forEach((x, i) => { o.position.set(x, montee(x), 0); o.scale.setScalar(rayon(x) * 0.972); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
      im.userData = { piece:id, livree:'apret', mat:'alu', base:new THREE.Vector3(), dir:new THREE.Vector3(...dir) }; M.pieces[id].push(im); M.groupe.add(im); } }
  // bande bleue décorative et pare-brise
  { const pts = []; for(let x = 25.4; x <= 27.4; x += 0.25) pts.push([x, rayon(x) + 0.03]); const g = revol(pts, 32, Math.PI * 1.5 - 0.95, 1.9); poser(M, 'poste', g, 'vitre', 'acryl', [3.5, 0.4, 0]); }
  // hublots : instances posées sur la surface, rattachées à chaque tronçon
  // v14.35 : portes et issues (panneau légèrement en relief avec un joint sombre) ; pas de hublot à leur place
  const PORTES = [['fus_av', 20.35, 21.3, -0.55, 1.45, [1.6, 0.4, 0]], ['fus_c', 1.95, 2.55, -0.05, 1.05, [0, 0, 0]], ['fus_c', 3.45, 4.05, -0.05, 1.05, [0, 0, 0]], ['fus_ar', -14.5, -13.6, -0.5, 1.4, [-2.6, 0.5, 0]]];
  for(const [id, xa, xb, y0, y1, dir] of PORTES) for(const s of [1, -1]){ const xc = (xa + xb) / 2, r = rayon(xc), dy = montee(xc);
    const arc = (ya, yb) => { const pa = Math.asin(Math.max(-1, Math.min(1, ya / r))), pb = Math.asin(Math.max(-1, Math.min(1, yb / r))); return s > 0 ? [-pb, pb - pa] : [Math.PI + pa, pb - pa]; };
    const [p0, pl] = arc(y0 - 0.06, y1 + 0.06), [q0, ql] = arc(y0, y1);
    poser(M, id, revol([[xa - 0.06, r + 0.012], [xb + 0.06, r + 0.012]], 6, p0, pl), 'joint', 'alu', dir, [0, dy, 0]);
    poser(M, id, revol([[xa, r + 0.024], [xb, r + 0.024]], 6, q0, ql), 'satin', 'alu', dir, [0, dy, 0]); }
  const libre = x => !PORTES.some(([, a, b]) => x > a - 0.4 && x < b + 0.4);
  for(const [id, xa, xb, dir] of [['fus_av', 6, 21.5, [1.6, 0.4, 0]], ['fus_c', -11.5, 4.5, [0, 0, 0]], ['fus_ar', -19, -12.3, [-2.6, 0.5, 0]]]){
    const n = Math.floor((xb - xa) / 0.95), im = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.15, 0.22, 4, 8), physique(LIVREE.vitre), n * 2), o = new THREE.Object3D();
    let k = 0; for(let i = 0; i < n; i++){ const x = xa + i * 0.95; if(!libre(x)) continue; for(const s of [1, -1]){ const r = rayon(x), a = 0.36; o.position.set(x, r * Math.sin(a) + montee(x), s * r * Math.cos(a)); o.rotation.set(0, 0, 0); o.lookAt(x, montee(x) + r * Math.sin(a) * 2, s * r * Math.cos(a) * 2); o.updateMatrix(); im.setMatrixAt(k++, o.matrix); } }
    im.count = k; im.userData = { piece:'hublots', livree:'vitre', mat:'acryl', base:new THREE.Vector3(), dir:new THREE.Vector3(...dir) }; (M.pieces.hublots ||= []).push(im); M.groupe.add(im); }
  // v14.28 : intérieur — plancher, sièges, coffres à bagages, poste, soute et conteneurs (visible en coupe ou en éclaté)
  { const yP = -0.75, demi = Math.sqrt(R * R - yP * yP) - 0.08;
    poser(M, 'cabine', new THREE.BoxGeometry(42, 0.14, demi * 2), 'moquette', 'alu', [0, 0, 0], [2, yP, 0]);
    const siege = mergeGeometries([new THREE.BoxGeometry(0.46, 0.12, 0.44).translate(0, 0.42, 0), new THREE.BoxGeometry(0.09, 0.7, 0.44).translate(-0.22, 0.8, 0), new THREE.BoxGeometry(0.4, 0.36, 0.06).translate(0, 0.18, 0)]);
    const Z = [-2.15, -1.67, -1.19, -0.48, 0, 0.48, 1.19, 1.67, 2.15], xs = []; for(let x = -17.4; x < 20.6; x += 0.86) if(x < 8.4 || x > 9.6) xs.push(x);   // allée de service au milieu
    const im = new THREE.InstancedMesh(siege, physique(LIVREE.siege), xs.length * Z.length), o = new THREE.Object3D(); let k = 0;
    for(const x of xs) for(const z of Z){ o.position.set(x, yP + 0.07, z); o.updateMatrix(); im.setMatrixAt(k++, o.matrix); }
    im.position.set(0, 0, 0); im.userData = { piece:'cabine', livree:'siege', mat:'alu', base:new THREE.Vector3(), dir:new THREE.Vector3() }; (M.pieces.cabine ||= []).push(im); M.groupe.add(im);
    for(const s of [1, -1]) poser(M, 'cabine', new THREE.BoxGeometry(38, 0.5, 0.75), 'beige', 'alu', [0, 0, 0], [1.6, 1.75, s * 1.95]);
    poser(M, 'cabine', new THREE.BoxGeometry(1.2, 1.9, 3.4), 'beige', 'alu', [0, 0, 0], [21.1, yP + 1.02, 0]);   // office (galley)
    for(const z of [-0.5, 0.5]) poser(M, 'poste', siege.clone(), 'grisFonce', 'alu', [3.5, 0.4, 0], [26.2, yP + 0.25, z]);
    poser(M, 'poste', new THREE.BoxGeometry(0.5, 0.7, 2), 'noir', 'alu', [3.5, 0.4, 0], [27.1, yP + 0.85, 0]);
    poser(M, 'soute', new THREE.BoxGeometry(30, 0.08, 2.6), 'grisFonce', 'alu', [0, 0, 0], [3, -2.3, 0]);
    for(const x of [-14.5, -12.8, -11.1, -9.4, -7.7, 8.3, 10, 11.7, 13.4, 15.1, 16.8]) for(const z of [-0.8, 0.8])
      poser(M, 'soute', new THREE.BoxGeometry(1.55, 1.5, 1.5), 'conteneur', 'alu', [0, 0, 0], [x, -1.5, z]);
    // v14.31 : systèmes visibles en écorché — gaines de climatisation, faisceaux électriques, tuyauteries, poutres de plancher, baie avionique
    const tube = (r, L) => new THREE.CylinderGeometry(r, r, L, 12).rotateZ(Math.PI / 2);
    for(const z of [-0.75, 0.75]) poser(M, 'cabine', tube(0.17, 37), 'gaine', 'alu', [0, 0, 0], [1.6, 2.5, z]);
    for(const [y, z, r] of [[2.3, -1.45, 0.06], [2.3, 1.45, 0.06], [2.22, -1.55, 0.045], [-0.98, -2.62, 0.05], [-0.98, 2.62, 0.05]]) poser(M, 'cabine', tube(r, 38), 'cable', 'alu', [0, 0, 0], [1.6, y, z]);
    for(const [y, z] of [[-1.18, -2.5], [-1.28, -2.45], [-1.38, -2.38]]) poser(M, 'soute', tube(0.035, 30), 'metal', 'titane', [0, 0, 0], [3, y, z]);
    { const xs = []; for(let x = -17.6; x <= 21; x += 0.55) xs.push(x); const im2 = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 0.22, demi * 2 - 0.1), physique(LIVREE.apret), xs.length), o2 = new THREE.Object3D();
      xs.forEach((x, i) => { o2.position.set(x, yP - 0.18, 0); o2.updateMatrix(); im2.setMatrixAt(i, o2.matrix); }); im2.userData = { piece:'cabine', livree:'apret', mat:'alu', base:new THREE.Vector3(), dir:new THREE.Vector3() }; M.pieces.cabine.push(im2); M.groupe.add(im2); }
    for(let i = 0; i < 3; i++) for(const z of [-0.75, 0, 0.75]){ poser(M, 'poste', new THREE.BoxGeometry(0.7, 0.42, 0.62), (i + (z > 0 ? 1 : 0)) % 3 === 1 ? 'cable' : 'rack', 'alu', [3.5, 0.4, 0], [22.9 + i * 0.85, -1.45, z]);
      poser(M, 'poste', new THREE.BoxGeometry(0.72, 0.04, 0.64), 'metal', 'alu', [3.5, 0.4, 0], [22.9 + i * 0.85, -1.2, z]); } }
  // caisson central (caché dans le fuselage, visible en éclaté)
  poser(M, 'caisson', new THREE.BoxGeometry(9.5, 1.1, R * 1.9), 'grisFonce', 'cfrp', [0, -6, 0], [0.3, yA, 0]);
  // voilure, hypersustentateurs, ailerons, ailettes — deux côtés
  const AILE = { c0:11, c1:2.6, b:27, fl:0.6, dh:0.085, tc:0.115 }, x0 = 6, z0 = R * 0.88;
  for(const s of [1, -1]){ const P = [x0, yA, s * z0], sz = s * 6.5;
    poser(M, 'aile', aile({ ...AILE, u0:0.11, u1:0.72, cote:s }), 'gris', 'cfrp', [0, 0.3, sz], P);
    poser(M, 'aile', aile({ ...AILE, u0:0.72, u1:1, t0:0.9, t1:1, cote:s, nS:2 }), 'gris', 'cfrp', [0, 0.3, sz], P);
    poser(M, 'becs', aile({ ...AILE, u0:0, u1:0.115, t0:0.04, t1:1, cote:s }), 'metal', 'alu', [2.2, 0.3, sz], P);
    poser(M, 'volets', aile({ ...AILE, u0:0.72, u1:1, t0:0, t1:0.62, cote:s, nS:6 }), 'grisFonce', 'cfrp', [-2.6, -0.6, sz], P);
    poser(M, 'ailerons', aile({ ...AILE, u0:0.72, u1:1, t0:0.63, t1:0.9, cote:s, nS:4 }), 'grisFonce', 'cfrp', [-2.6, 0.3, s * 7.5], P);
    { const t = 1, xl = x0 - AILE.fl * AILE.b * t, yl = yA + AILE.dh * AILE.b * t, zl = s * (z0 + AILE.b * t);
      const g = aile({ c0:2.5, c1:0.9, b:3, fl:0.9, tc:0.1, cote:1, nS:6 }); g.rotateX(-Math.PI / 2); g.rotateX(s * 0.3);
      poser(M, 'winglets', g, 'bleu', 'cfrp', [0, 1.6, s * 8.5], [xl, yl, zl]); }
    // moteur sous l’aile
    const t = 0.34, xe = x0 - AILE.fl * AILE.b * t + 4.2, ye = yA + AILE.dh * AILE.b * t - 2.15, ze = s * (z0 + AILE.b * t);
    poser(M, 'nacelle', coque([[3.2, 1.38], [2.6, 1.62], [0.5, 1.68], [-2.2, 1.35], [-2.9, 1.05]], [[3.2, 1.3], [2.4, 1.38], [-2.2, 1.05], [-2.9, 1.0]], 64), 'blanc', 'cfrp', [2.6, -2.6, sz], [xe, ye, ze]);
    { const grp = new THREE.Group(); grp.position.set(xe, ye, ze);
      const disque = new THREE.Group(); for(let i = 0; i < 20; i++){ const a = aube({ r0:0.35, r1:1.32, corde:0.55, ep:0.04, a0:1.1, a1:0.45 }); const m = new THREE.Mesh(a, physique(LIVREE.titane)); m.userData.livree = 'titane'; m.userData.mat = 'cfrp'; m.rotation.x = i / 20 * Math.PI * 2; disque.add(m); }
      disque.position.x = 2.3; grp.add(disque); M.tournants.push({ o:disque, v:9 });
      const spin = new THREE.Mesh(revol([[3.0, 0], [2.6, 0.3], [2.1, 0.38]], 32), physique(LIVREE.noir)); spin.userData.livree = 'noir'; spin.userData.mat = 'cfrp'; grp.add(spin);
      const corps = new THREE.Mesh(revol([[2.1, 0.38], [1.6, 0.95], [-2.2, 0.85], [-3.6, 0.6], [-4.4, 0.05]], 48), physique(LIVREE.metal)); corps.userData.livree = 'metal'; corps.userData.mat = 'titane'; grp.add(corps);
      poserGroupe(M, 'moteur', grp, 'titane', [-1.2, -4.8, sz]); }
    poser(M, 'mat', new THREE.BoxGeometry(5.6, 1.4, 0.55), 'gris', 'titane', [0.4, -1.4, sz], [xe - 1.6, ye + 1.75, ze], [0, 0, -0.08]);
    // train principal
    { const grp = new THREE.Group(), zt = s * 4.4; grp.position.set(-1.2, yA - 0.2, zt);
      const jambe = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.4, 16), physique(LIVREE.metal)); jambe.position.y = -1.7; jambe.userData.livree = 'metal'; jambe.userData.mat = 'acier'; grp.add(jambe);
      const bog = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 0.25), physique(LIVREE.grisFonce)); bog.position.y = -3.45; bog.userData.livree = 'grisFonce'; bog.userData.mat = 'acier'; grp.add(bog);
      for(const dx of [-0.95, 0.95]) for(const dz of [-0.45, 0.45]){ const r = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.42, 28), physique(LIVREE.pneu)); r.rotation.x = Math.PI / 2; r.position.set(dx, -3.45, dz); r.userData.livree = 'pneu'; r.userData.mat = 'acier'; grp.add(r); }
      poserGroupe(M, 'train_p', grp, 'acier', [0, -3.5, s * 2.2]); } }
  // train avant
  { const grp = new THREE.Group(); grp.position.set(23, -2.4, 0);
    const jambe = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 2.4, 14), physique(LIVREE.metal)); jambe.position.y = -1.2; jambe.userData.livree = 'metal'; jambe.userData.mat = 'acier'; grp.add(jambe);
    for(const dz of [-0.32, 0.32]){ const r = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.32, 24), physique(LIVREE.pneu)); r.rotation.x = Math.PI / 2; r.position.set(0, -2.4, dz); r.userData.livree = 'pneu'; r.userData.mat = 'acier'; grp.add(r); }
    poserGroupe(M, 'train_a', grp, 'acier', [0, -3.2, 0]); }
  // empennages
  const xh = -21.5, yh = montee(-23) + 0.2;
  for(const s of [1, -1]){ const P = [xh, yh, s * 0.9], E = { c0:5.2, c1:1.9, b:9.5, fl:0.72, dh:0.1, tc:0.1, cote:s };
    poser(M, 'htp', aile({ ...E, u0:0, u1:0.7 }), 'gris', 'cfrp', [-2.6, 1.5, s * 4.5], P);
    poser(M, 'profondeur', aile({ ...E, u0:0.7, u1:1, nS:6 }), 'grisFonce', 'cfrp', [-4.2, 1.5, s * 5.2], P); }
  { const F = { c0:8.4, c1:3.1, b:9.8, fl:0.86, tc:0.1, cambrure:0, cote:1 }, P = [-16.8, montee(-17) + R * 0.75, 0];
    const g1 = aile({ ...F, u0:0, u1:0.68 }); g1.rotateX(-Math.PI / 2); poser(M, 'derive', g1, 'bleu', 'cfrp', [-2.6, 5.5, 0], P);
    const g2 = aile({ ...F, u0:0.68, u1:1, nS:6 }); g2.rotateX(-Math.PI / 2); poser(M, 'direction', g2, 'blanc', 'cfrp', [-4.4, 5.5, 0], P); }
  // v14.35 : antennes, sondes Pitot, feux de navigation, de position et anticollision, phares, écrans du poste
  for(const [id, x, y, dir] of [['fus_av', 14, R + 0.02, [1.6, 0.4, 0]], ['fus_c', -4, R + 0.02, [0, 0, 0]], ['fus_c', 0, -R - 0.02, [0, 0, 0]]]){ const g = new THREE.BoxGeometry(0.55, 0.4, 0.06); g.translate(0, y > 0 ? 0.2 : -0.2, 0); const pa = g.attributes.position;
    for(let i = 0; i < pa.count; i++) pa.setX(i, pa.getX(i) - Math.abs(pa.getY(i)) * 0.6); g.computeVertexNormals(); poser(M, id, g, 'blanc', 'alu', dir, [x, y, 0]); }
  for(const s of [1, -1]) poser(M, 'poste', new THREE.CylinderGeometry(0.025, 0.03, 0.32, 8).rotateZ(Math.PI / 2), 'metal', 'titane', [3.5, 0.4, 0], [25.4, 0.35, s * (R + 0.04)]);
  const feux = []; function feu(id, pos, couleur, dir, r = 0.14, type = 'fixe'){ const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), new THREE.MeshBasicMaterial({ color:couleur })); m.position.set(...pos);
    m.userData = { piece:id, livree:null, mat:'acryl', flamme:true, base:m.position.clone(), dir:new THREE.Vector3(...dir) }; (M.pieces[id] ||= []).push(m); M.groupe.add(m); feux.push({ m, type, couleur:new THREE.Color(couleur) }); return m; }
  { const xl = x0 - AILE.fl * AILE.b - 0.3, yl = yA + AILE.dh * AILE.b + 0.05, zl = z0 + AILE.b + 0.05;
    feu('aile', [xl, yl, zl], 0x29ff6a, [0, 0.3, 6.5]); feu('aile', [xl, yl, -zl], 0xff3030, [0, 0.3, -6.5]);   // vert à droite, rouge à gauche
    feu('aile', [xl - 0.5, yl, zl], 0xffffff, [0, 0.3, 6.5], 0.1, 'flash'); feu('aile', [xl - 0.5, yl, -zl], 0xffffff, [0, 0.3, -6.5], 0.1, 'flash'); }
  feu('cone', [-30.05, montee(-30), 0], 0xffffff, [-5.5, 0.8, 0], 0.12);
  feu('fus_c', [1, R + 0.08, 0], 0xff2020, [0, 0, 0], 0.16, 'beacon'); feu('fus_c', [1, -R - 0.08, 0], 0xff2020, [0, 0, 0], 0.16, 'beacon');
  const phares = [feu('train_a', [23.25, -3.3, 0], 0xfff6d8, [0, -3.2, 0], 0.13, 'phare')];
  M.clignote = tt => { for(const { m, type, couleur } of feux){ if(type === 'beacon') m.material.color.copy(couleur).multiplyScalar((tt * 1.1) % 1 < 0.12 ? 1 : 0.15);
    else if(type === 'flash'){ const ph = (tt * 0.9) % 1; m.material.color.setScalar(ph < 0.05 || (ph > 0.12 && ph < 0.17) ? 1 : 0.12); } } };
  { const ecran = (type) => { const c = document.createElement('canvas'); c.width = 64; c.height = 56; const g = c.getContext('2d'); g.fillStyle = '#05080c'; g.fillRect(0, 0, 64, 56);
      if(type === 'pfd'){ g.fillStyle = '#2f7fd8'; g.fillRect(4, 4, 56, 24); g.fillStyle = '#8a5a2a'; g.fillRect(4, 28, 56, 24); g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(4, 28); g.lineTo(60, 28); g.stroke(); g.strokeStyle = '#ffd84a'; g.beginPath(); g.moveTo(20, 28); g.lineTo(44, 28); g.stroke(); }
      else { g.strokeStyle = '#3cff7a'; g.lineWidth = 1.5; for(const rr of [14, 26, 38]){ g.beginPath(); g.arc(32, 54, rr, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); } g.fillStyle = '#ff66ff'; g.fillRect(31, 20, 3, 3); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
    const yP2 = -0.75; [['pfd', 0.62], ['nd', 0.22], ['nd', -0.22], ['pfd', -0.62]].forEach(([type, z]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.3), new THREE.MeshBasicMaterial({ map:ecran(type) }));
      m.rotation.y = -Math.PI / 2; m.position.set(26.84, yP2 + 0.98, z); m.userData = { piece:'poste', livree:null, mat:'acryl', flamme:true, base:m.position.clone(), dir:new THREE.Vector3(3.5, 0.4, 0) }; M.pieces.poste.push(m); M.groupe.add(m); }); }
  // v14.35 : grilles d’inverseur de poussée (cachées, elles sortent pendant l’animation d’atterrissage)
  const inverseurs = []; for(const s of [1, -1]){ const t = 0.34, xe = x0 - AILE.fl * AILE.b * t + 4.2, ye = yA + AILE.dh * AILE.b * t - 2.15, ze = s * (z0 + AILE.b * t);
    const m = poser(M, 'nacelle', revol([[0.2, 1.7], [-1.0, 1.62]], 48), 'grille', 'titane', [2.6, -2.6, s * 6.5], [xe, ye, ze]); m.visible = false; inverseurs.push(m); }
  // v14.35 : animation « approche et atterrissage » : volets, train, inverseurs, phares
  const trains = M.pieces.train_p.map(g => ({ g, s:Math.sign(g.position.z) })), avant = M.pieces.train_a[0], tous = Object.keys(M.pieces);
  M.anim = { nom:T('▶ Approche et atterrissage'), duree:16, depart:1, f:(t, actif) => {
    const h = actif ? 7 * (1 - plage(t, 0.05, 0.55)) : 0, kv = Math.min(plage(t, 0.02, 0.15), 1 - plage(t, 0.9, 1)), kg = actif ? plage(t, 0.12, 0.35) : 1, kr = actif ? Math.min(plage(t, 0.6, 0.66), 1 - plage(t, 0.8, 0.86)) : 0;
    for(const id of tous) decal(M, id, 0, h, 0); decal(M, 'volets', -1.3 * kv, h - 0.45 * kv, 0);
    for(const { g, s } of trains) g.rotation.x = s * 1.5 * (1 - kg); avant.rotation.z = 1.5 * (1 - kg);
    for(const m of inverseurs){ m.visible = kr > 0.01; m.scale.set(Math.max(0.01, kr), 1, 1); }
    for(const m of phares) m.visible = !actif || (t > 0.08 && t < 0.75); M.suivi = h * 0.8; } };
  M.groupe.position.y = 5.25; M.cam = [52, 30, 72]; M.cible = [0, 3, 0]; M.ombre = 70; M.dist = 230;
  return M; }

// ===== TURBORÉACTEUR EN COUPE (unités ≈ demi-mètres, entrée vers +x) =====
const PHI0 = Math.PI / 2, PHIL = Math.PI;   // demi-coupe : la moitié tournée vers la caméra est retirée
function etage(M, id, x, r0, r1, n, livree, mat, dir, corde = 0.16, a0 = 0.9, a1 = 0.7, tourne = 0){
  const geo = aube({ r0, r1, corde, ep:0.025, a0, a1, nR:3 }), im = new THREE.InstancedMesh(geo, physique(LIVREE[livree]), n), o = new THREE.Object3D();
  for(let i = 0; i < n; i++){ o.rotation.set(i / n * Math.PI * 2, 0, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
  const g = new THREE.Group(); g.position.x = x; g.add(im); im.userData = { livree, mat };
  const disque = new THREE.Mesh(new THREE.CylinderGeometry(r0, r0, corde * 0.9, 40), physique(LIVREE.metal)); disque.rotation.z = Math.PI / 2; disque.userData = { livree:'metal', mat }; g.add(disque);
  poserGroupe(M, id, g, mat, dir); if(tourne) M.tournants.push({ o:g, v:tourne, axe:'x' }); return g; }
function turbofan(){ const M = nouveau();
  poser(M, 'entree', coque([[4.6, 1.72], [4.3, 1.86], [3.6, 1.9]], [[4.6, 1.66], [4.2, 1.6], [3.6, 1.6]], 72, PHI0, PHIL), 'metal', 'alu', [3.6, 0, 0]);
  poser(M, 'carter', coque([[3.6, 1.9], [0.5, 1.95], [-2.6, 1.72], [-3.6, 1.52]], [[3.6, 1.6], [0.5, 1.62], [-2.6, 1.5], [-3.6, 1.45]], 72, PHI0, PHIL), 'blanc', 'cfrp', [0, 3.4, 0]);
  poser(M, 'cone_e', revol([[4.05, 0], [3.55, 0.3], [2.85, 0.5]], 40), 'noir', 'cfrp', [4.6, 0, 0]);
  { const g = new THREE.Group(); for(let i = 0; i < 18; i++){ const m = new THREE.Mesh(aube({ r0:0.45, r1:1.55, corde:0.78, corde1:0.62, ep:0.05, a0:1.15, a1:0.42, fleche:0.12 }), physique(LIVREE.noir)); m.userData = { livree:'noir', mat:'cfrp' }; m.rotation.x = i / 18 * Math.PI * 2; g.add(m); }
    const moyeu = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.5, 40), physique(LIVREE.titane)); moyeu.rotation.z = Math.PI / 2; moyeu.userData = { livree:'titane', mat:'titane' }; g.add(moyeu);
    g.position.x = 2.85 - 0.25; poserGroupe(M, 'soufflante', g, 'cfrp', [3, 0, 0]); M.tournants.push({ o:g, v:5 }); }
  [2.15, 1.9, 1.65].forEach((x, i) => etage(M, 'booster', x, 0.48, 0.82 - i * 0.03, 34, 'titane', 'titane', [1.6, 0, 0], 0.14, 0.9, 0.75, 5));
  poser(M, 'veine', coque([[2.45, 0.9], [1.4, 0.86], [-0.1, 0.72], [-1.0, 0.86], [-1.5, 0.86], [-2.7, 1.06], [-3.3, 0.84]], [[2.45, 0.86], [1.4, 0.82], [-0.1, 0.68], [-1.0, 0.82], [-1.5, 0.82], [-2.7, 1.02], [-3.3, 0.8]], 64, PHI0, PHIL), 'metal', 'titane', [0, -2.8, 0]);
  for(let i = 0; i < 9; i++){ const t = i / 8; etage(M, 'hp', 1.3 - t * 1.35, 0.42, 0.72 - t * 0.17, 44, i > 6 ? 'or' : 'titane', i > 6 ? 'nickel' : 'titane', [0.4, 0, 0], 0.1, 0.85, 0.65, 14); }
  { const g = new THREE.Group(); g.position.x = -0.6;
    const ch = new THREE.Mesh(coque([[0.45, 0.6], [0.1, 0.72], [-0.45, 0.66]], [[0.45, 0.58], [0.1, 0.5], [-0.45, 0.5]], 64, PHI0, PHIL), physique(LIVREE.or)); ch.userData = { livree:'or', mat:'nickel' }; g.add(ch);
    const flamme = new THREE.Mesh(revol([[0.3, 0.6], [0, 0.66], [-0.4, 0.6]], 64, PHI0, PHIL), new THREE.MeshBasicMaterial({ color:0xff7a2a, transparent:true, opacity:0.75, side:THREE.DoubleSide })); flamme.scale.set(1, 0.92, 0.92); flamme.userData = { livree:null, flamme:true }; g.add(flamme);
    for(let i = 0; i < 19; i++){ const a = i / 19 * Math.PI * 2; if(Math.cos(a) > 0.05) continue; const inj = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 8), physique(LIVREE.metal)); inj.rotation.z = Math.PI / 2; inj.position.set(0.5, -Math.sin(a) * 0.61, Math.cos(a) * 0.61); inj.userData = { livree:'metal', mat:'nickel' }; g.add(inj); }
    poserGroupe(M, 'chambre', g, 'nickel', [-1, 0, 0]); }
  [-1.15, -1.35].forEach(x => etage(M, 'thp', x, 0.45, 0.8, 52, 'or', 'nickel', [-2, 0, 0], 0.12, 0.6, 0.45, 14));
  for(let i = 0; i < 7; i++){ const t = i / 6; etage(M, 'tbp', -1.65 - t * 0.95, 0.45, 0.82 + t * 0.2, 60, i > 3 ? 'titane' : 'or', i > 3 ? 'tial' : 'nickel', [-3, 0, 0], 0.11, 0.55, 0.4, 5); }
  { const g = new THREE.Group(); const bp = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 6.6, 20), physique(LIVREE.metal)); bp.rotation.z = Math.PI / 2; bp.position.x = 0; bp.userData = { livree:'metal', mat:'acier' }; g.add(bp);
    const hp = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.8, 24, 1, true), physique(LIVREE.titane)); hp.rotation.z = Math.PI / 2; hp.position.x = -0.05; hp.userData = { livree:'titane', mat:'acier' }; g.add(hp);
    poserGroupe(M, 'arbres', g, 'acier', [0, -4.2, 0]); }
  poser(M, 'tuyere', revol([[-2.75, 0.46], [-3.4, 0.36], [-4.3, 0.06]], 48), 'ceram', 'cmc', [-4.6, 0, 0]);
  // flux d’air : froid (bleu) autour, chaud (orange) au cœur
  { const n = mobile ? 900 : 2200, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), etat = [];
    const rCoeur = x => x > 1.4 ? 0.55 + (x - 1.4) * 0.12 : x > -0.1 ? 0.48 + (x + 0.1) / 1.5 * 0.08 : x > -1.5 ? 0.6 : 0.6 + (-1.5 - x) * 0.18;
    for(let i = 0; i < n; i++){ const froid = i % 3 !== 0; etat.push({ froid, x:4.5 - Math.random() * 9, a:Math.random() * Math.PI * 2, r:froid ? 1.0 + Math.random() * 0.5 : 0.85 + Math.random() * 0.2 }); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ size:0.05, vertexColors:true, transparent:true, opacity:0.9, depthWrite:false, blending:THREE.AdditiveBlending }));
    M.groupe.add(pts); M.fluxPts = pts;
    M.maj = dt => { for(let i = 0; i < n; i++){ const e = etat[i]; e.x -= dt * (e.froid ? 3.2 : 2.4); if(e.x < (e.froid ? -4.4 : -4.8)) { e.x = 4.6; e.a = Math.random() * Math.PI * 2; }
        let r = e.r, c; if(e.froid){ r = e.x < -2.6 ? e.r - (-2.6 - e.x) * 0.1 : e.r; c = [0.35, 0.65, 1]; }
        else { const t = Math.min(1, (e.r - 0.85) / 0.2); r = e.x > 2.4 ? 0.85 + t * 0.15 : rCoeur(e.x) - 0.03 - t * 0.06; if(e.x < -3.3) r *= 0.9;
          c = e.x > 0.4 ? [0.55, 0.85, 1] : e.x > -0.2 ? [1, 0.85, 0.4] : e.x > -1.5 ? [1, 0.45, 0.12] : [1, 0.62, 0.3]; }
        pos[i * 3] = e.x; pos[i * 3 + 1] = -Math.sin(e.a) * r; pos[i * 3 + 2] = Math.cos(e.a) * r; col.set(c, i * 3); }
      g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; }; }
  // v14.35 : animation « démarrage » — la rotation accélère, la chambre s’allume, le flux d’air apparaît
  { const chauds = []; M.groupe.traverse(o => { if((o.isMesh || o.isInstancedMesh) && o.userData.livree === 'chaud') chauds.push(o); });
    M.anim = { nom:T('▶ Démarrage du moteur'), duree:9, depart:1, f:(t, actif) => { const k = actif ? t : 1;
      M.vRot = 0.02 + 0.98 * Math.pow(plage(k, 0, 0.75), 1.4); if(M.fluxPts) M.fluxPts.material.opacity = 0.9 * plage(k, 0.3, 0.75);
      const e = plage(k, 0.32, 0.5); for(const o of chauds){ const mm = o.userData._liv || o.material; if(mm && 'emissiveIntensity' in mm) mm.emissiveIntensity = 0.6 * e * (actif ? 0.85 + Math.random() * 0.3 : 1); } } }; }
  M.groupe.position.y = 2.6; M.cam = [4.5, 4.4, 12.5]; M.cible = [0, 2.4, 0]; M.ombre = 11; M.dist = 40;
  return M; }

// ===== MOTEUR OPEN FAN =====
function openfan(){ const M = nouveau();
  poser(M, 'cone_o', revol([[3.4, 0], [2.9, 0.38], [2.2, 0.62]], 48), 'noir', 'cfrp', [3, 0, 0]);
  { const g = new THREE.Group(); for(let i = 0; i < 12; i++){ const m = new THREE.Mesh(aube({ r0:0.62, r1:2.55, corde:0.75, corde1:0.38, ep:0.05, a0:1.0, a1:0.35, fleche:0.55, tangente:0.45, nR:14 }), physique(LIVREE.noir)); m.userData = { livree:'noir', mat:'cfrp' }; m.rotation.x = i / 12 * Math.PI * 2; g.add(m); }
    const moyeu = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.66, 0.7, 48), physique(LIVREE.blanc)); moyeu.rotation.z = Math.PI / 2; moyeu.userData = { livree:'blanc', mat:'cfrp' }; g.add(moyeu);
    g.position.x = 1.85; poserGroupe(M, 'rotor', g, 'cfrp', [2, 0, 0]); M.tournants.push({ o:g, v:2.4 }); }
  { const g = new THREE.Group(); for(let i = 0; i < 10; i++){ const m = new THREE.Mesh(aube({ r0:0.72, r1:2.1, corde:0.6, corde1:0.36, ep:0.05, a0:-0.25, a1:-0.1, fleche:0.25, nR:8 }), physique(LIVREE.gris)); m.userData = { livree:'gris', mat:'cfrp' }; m.rotation.x = (i + 0.5) / 10 * Math.PI * 2; g.add(m); }
    g.position.x = 0.45; poserGroupe(M, 'stator', g, 'cfrp', [0.4, 0, 0]); }
  poser(M, 'corps', coque([[2.2, 0.62], [1.2, 0.72], [-1.5, 0.78], [-3.4, 0.6]], [[2.2, 0.58], [1.2, 0.66], [-1.5, 0.72], [-3.4, 0.55]], 64, PHI0, PHIL), 'blanc', 'cfrp', [0, 3, 0]);
  { const g = new THREE.Group(); g.position.x = 1.55; const c = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.5, 40), physique(LIVREE.metal)); c.rotation.z = Math.PI / 2; c.userData = { livree:'metal', mat:'acier' }; g.add(c);
    for(let i = 0; i < 24; i++){ const d = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 0.06), physique(LIVREE.titane)); const a = i / 24 * Math.PI * 2; d.position.set(0, Math.sin(a) * 0.45, Math.cos(a) * 0.45); d.rotation.x = -a; d.userData = { livree:'titane', mat:'acier' }; g.add(d); }
    poserGroupe(M, 'reducteur', g, 'acier', [0.6, -2.6, 0]); M.tournants.push({ o:g, v:6 }); }
  { const g = new THREE.Group(); const c = new THREE.Mesh(revol([[1.2, 0.3], [0.8, 0.5], [-1.4, 0.5], [-2.4, 0.42], [-3.2, 0.38]], 48), physique(LIVREE.or)); c.userData = { livree:'or', mat:'nickel' }; g.add(c);
    for(let i = 0; i < 8; i++){ const r = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.035, 8, 40), physique(LIVREE.titane)); r.rotation.y = Math.PI / 2; r.position.x = 0.6 - i * 0.3; r.userData = { livree:'titane', mat:'titane' }; g.add(r); }
    poserGroupe(M, 'generateur', g, 'nickel', [-0.6, -3.8, 0]); }
  poser(M, 'tuyere_o', revol([[-3.3, 0.36], [-3.9, 0.3], [-4.6, 0.04]], 40), 'ceram', 'cmc', [-3, 0, 0]);
  // mât d’accrochage (décor, non éclaté)
  { const g = aile({ c0:4.6, c1:3.9, b:2.4, fl:-0.12, tc:0.13, cambrure:0, cote:1, nS:4 }); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, physique(LIVREE.gris)); m.userData = { piece:'corps', livree:'gris', mat:'titane', base:new THREE.Vector3(0.7, 0.62, 0), dir:new THREE.Vector3(0, 3, 0) }; m.position.copy(m.userData.base); M.pieces.corps.push(m); M.groupe.add(m); }   // mât profilé
  // flux : giration derrière le rotor, redressé par le stator
  { const n = mobile ? 900 : 2000, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), etat = [];
    for(let i = 0; i < n; i++) etat.push({ x:4 - Math.random() * 9, a:Math.random() * Math.PI * 2, r:0.85 + Math.random() * 1.6 });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ size:0.06, vertexColors:true, transparent:true, opacity:0.9, depthWrite:false, blending:THREE.AdditiveBlending })); M.groupe.add(pts); M.fluxPts = pts;
    M.maj = dt => { for(let i = 0; i < n; i++){ const e = etat[i]; e.x -= dt * 2.6; if(e.x < -5) { e.x = 4; e.a = Math.random() * Math.PI * 2; }
        const giration = e.x < 1.6 && e.x > 0.4; if(giration) e.a += dt * 2.2;
        const c = e.x > 1.6 ? [0.4, 0.7, 1] : giration ? [1, 0.85, 0.35] : [0.45, 1, 0.65];
        pos[i * 3] = e.x; pos[i * 3 + 1] = -Math.sin(e.a) * e.r; pos[i * 3 + 2] = Math.cos(e.a) * e.r; col.set(c, i * 3); }
      g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; }; }
  M.groupe.position.y = 3.2; M.cam = [7.5, 5, 12.5]; M.cible = [-0.2, 3, 0]; M.ombre = 12; M.dist = 45;
  return M; }

// ===== LANCEUR (axe vertical, unités ≈ mètres) =====
function lanceur(){ const M = nouveau(), R = 2.7;
  poser(M, 'moteur_l', revol([[0, 0.5], [-0.8, 0.7], [-2.4, 1.25], [-3.2, 1.55]], 48).rotateZ(Math.PI / 2), 'chaud', 'nickel', [0, -2.5, 0], [0, 4, 0]);
  { const g = revol([[0, R], [27, R]], 72).rotateZ(Math.PI / 2); g.translate(0, 0, 0); poser(M, 'principal', g, 'blanc', 'alu', [0, 0, 0], [0, 4.2, 0]);
    const fond = new THREE.Mesh(new THREE.CircleGeometry(R, 48), physique(LIVREE.grisFonce)); fond.rotation.x = Math.PI / 2; fond.position.set(0, 4.2, 0); fond.userData = { piece:'principal', livree:'grisFonce', mat:'alu', base:new THREE.Vector3(0, 4.2, 0), dir:new THREE.Vector3() }; M.pieces.principal.push(fond); M.groupe.add(fond);
    poser(M, 'principal', revol([[0, R + 0.02], [1.2, R + 0.02]], 72).rotateZ(Math.PI / 2), 'bleu', 'alu', [0, 0, 0], [0, 26, 0]); }
  poser(M, 'inter', revol([[0, R], [3.2, R]], 72).rotateZ(Math.PI / 2), 'noir', 'cfrp', [0, 2, 0], [0, 31.2, 0]);
  { poser(M, 'etage_sup', revol([[0, R * 0.98], [7.5, R * 0.98]], 72).rotateZ(Math.PI / 2), 'blanc', 'alli', [0, 4.5, 0], [0, 34.4, 0]);
    poser(M, 'etage_sup', revol([[0, 0.25], [-0.5, 0.4], [-1.9, 0.85]], 32).rotateZ(Math.PI / 2), 'chaud', 'nickel', [0, 4.5, 0], [0, 34.4, 0]); }
  poser(M, 'adaptateur', revol([[0, R * 0.95], [1.4, 1.2]], 48).rotateZ(Math.PI / 2), 'noir', 'cfrp', [0, 6.5, 0], [0, 41.9, 0]);
  { const g = new THREE.Group(); g.position.set(0, 44.6, 0);
    const corps = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.6, 2.2), physique(LIVREE.feuille)); corps.userData = { livree:'feuille', mat:'alu' }; g.add(corps);
    for(const s of [1, -1]){ const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.4, 1.8), physique(LIVREE.panneau)); p.position.set(s * 1.16, 0, 0); p.userData = { livree:'panneau', mat:'alu' }; g.add(p); }
    const ant = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 12, 0, Math.PI * 2, 0, 1.0), physique(LIVREE.blanc)); ant.position.y = 0.95; ant.userData = { livree:'blanc', mat:'cfrp' }; g.add(ant);
    poserGroupe(M, 'charge', g, 'alu', [0, 9, 0]); }   // v15.03 : la charge monte avec la coiffe, qui s’ouvre en deux de part et d’autre, à sa hauteur
  for(const [s, p0] of [[1, 0], [-1, Math.PI]]){ const pts = [[0, R + 0.02], [6, R + 0.02]]; for(let i = 1; i <= 14; i++){ const t = i / 14; pts.push([6 + t * 8.5, (R + 0.02) * Math.sqrt(1 - t * t * 0.97)]); }
    poser(M, 'coiffe', revol(pts, 48, p0, Math.PI).rotateZ(Math.PI / 2), 'blanc', 'cfrp', [s * 4.5, 9, 0], [0, 41.6, 0]); }
  for(const s of [1, -1]){ const g = new THREE.Group(); g.position.set(s * (R + 1.55), 4.4, 0);
    const c = new THREE.Mesh(revol([[0, 1.5], [15, 1.5], [16.6, 1.1], [17.8, 0.05]], 48).rotateZ(Math.PI / 2), physique(LIVREE.blanc)); c.userData = { livree:'blanc', mat:'cfrp' }; g.add(c);
    const t = new THREE.Mesh(revol([[0, 0.7], [-1.6, 1.15]], 32).rotateZ(Math.PI / 2), physique(LIVREE.chaud)); t.userData = { livree:'chaud', mat:'nickel' }; g.add(t);
    poserGroupe(M, 'boosters', g, 'cfrp', [s * 4.5, 0, 0]); }
  M.anim = sequenceLanceur(M);
  M.groupe.position.y = 0.4; M.cam = [56, 44, 112]; M.cible = [0, 33, 0]; M.ombre = 20; M.dist = 260;
  return M; }


// ===== HÉLICOPTÈRE (unités ≈ mètres, nez vers +x) =====
function pale(L, corde){ const g = new THREE.BoxGeometry(L, 0.06, corde, 24, 1, 1), p = g.attributes.position;
  for(let i = 0; i < p.count; i++){ const t = (p.getX(i) + L / 2) / L; let z = p.getZ(i), dz = 0;
    if(t > 0.86){ const k = (t - 0.86) / 0.14; z *= 1 - k * 0.45; dz = 0.16 - k * 0.55; } else if(t > 0.66) dz = (t - 0.66) / 0.2 * 0.16;   // double flèche
    p.setXYZ(i, p.getX(i) + L / 2, p.getY(i) * (1 - t * 0.4), z + dz); }
  g.computeVertexNormals(); return g; }   // pale couchée selon +x depuis l’axe
// v14.46 : coque lissée par sections « super-ellipses » — chaque section : [x, centre en hauteur, demi-largeur, hauteur au-dessus, hauteur en dessous, rondeur].
// Les sections sont raccordées par des courbes douces (Catmull-Rom) ; th0..th1 permet de ne garder qu’une bande (vitres, bandes de livrée).
function coqueLissee(S, o = {}){ const { nT = 48, pas = 5, th0 = 0, th1 = Math.PI * 2, k = 1, bouts = true } = o, ferme = th1 - th0 > 6.28;
  const cr = (p0, p1, p2, p3, t) => 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
  const R = []; for(let i = 0; i < S.length - 1; i++) for(let j = 0; j < (i === S.length - 2 ? pas + 1 : pas); j++){ const t = j / pas, a = S[Math.max(0, i - 1)], b0 = S[i], c = S[i + 1], d = S[Math.min(S.length - 1, i + 2)];
    R.push(b0.map((_, q) => q === 0 ? b0[0] + (c[0] - b0[0]) * t : Math.max(0.005, cr(a[q], b0[q], c[q], d[q], t)))); }
  if(R.length < 2) return new THREE.BufferGeometry();
  const pos = [], uv = [], idx = [], nC = nT + 1, sp = (v, n) => Math.sign(v) * Math.pow(Math.abs(v), 2 / n);
  for(const [x, yc, w, hh, hb, n] of R){ let arc = 0, pr = null;
    for(let j = 0; j <= nT; j++){ const th = th0 + (th1 - th0) * j / nT, c = Math.cos(th), si = Math.sin(th), y = yc + sp(si, n) * (si > 0 ? hh : hb) * k, z = sp(c, n) * w * k;
      if(pr) arc += Math.hypot(y - pr[0], z - pr[1]); pr = [y, z]; pos.push(x, y, z); uv.push(x / 2.5, arc / 2.5); } }
  for(let i = 0; i < R.length - 1; i++) for(let j = 0; j < nT; j++){ const a = i * nC + j, b1 = a + 1, c = a + nC, d = c + 1; idx.push(a, b1, c, b1, d, c); }
  if(bouts && ferme) for(const [i, sg] of [[0, 1], [R.length - 1, -1]]){ const ci = pos.length / 3; pos.push(R[i][0], R[i][1], 0); uv.push(0, 0);
    for(let j = 0; j < nT; j++){ const a = i * nC + j; sg > 0 ? idx.push(ci, a + 1, a) : idx.push(ci, a, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.computeVertexNormals();
  // faces tournées vers l’extérieur : au milieu de la bande, la normale doit s’éloigner de l’axe de la section ; sinon on retourne les triangles
  const im = Math.floor(R.length / 2), m = im * nC + Math.floor(nT / 2), nrm = g.attributes.normal, P = g.attributes.position;
  if((P.getY(m) - R[im][1]) * nrm.getY(m) + P.getZ(m) * nrm.getZ(m) < 0){ const I = g.index.array; for(let q = 0; q < I.length; q += 3){ const t = I[q + 1]; I[q + 1] = I[q + 2]; I[q + 2] = t; } g.index.needsUpdate = true; g.computeVertexNormals(); }
  g.userData.uvMetres = true; return g; }

function helico(){ const M = nouveau(), Y = 1.1;   // v14.46 : silhouette d’hélicoptère moderne (type H160) — nez plongeant, grande verrière, capots moteurs, dérive à Fenestron
  // cellule : sections du nez à l’arrière de la cabine (centre, demi-largeur, haut, bas, rondeur)
  const CEL = [[3.45, 0.10, 0.03, 0.03, 0.03, 2.2], [3.32, 0.08, 0.40, 0.36, 0.30, 2.2], [3.05, 0.14, 0.66, 0.64, 0.46, 2.4], [2.60, 0.22, 0.82, 0.90, 0.62, 2.6], [2.00, 0.28, 0.88, 1.04, 0.72, 2.8],
    [1.00, 0.31, 0.90, 1.10, 0.76, 3.0], [-0.60, 0.31, 0.90, 1.10, 0.76, 3.0], [-1.50, 0.36, 0.84, 1.02, 0.70, 2.8], [-2.20, 0.48, 0.62, 0.78, 0.45, 2.5], [-2.85, 0.58, 0.40, 0.50, 0.30, 2.3]];
  const aX = x => { const i = Math.max(1, CEL.findIndex(c => c[0] < x)), A = CEL[i - 1], B = CEL[i], t = (A[0] - x) / (A[0] - B[0]); return [x, ...A.slice(1).map((v, j) => v + (B[j + 1] - v) * t)]; };   // section de la cellule à l’abscisse x
  const en = (S, dy) => S.map(([x, yc, ...r]) => [x, yc + dy, ...r]), sous = (S, x0, x1) => { const r = S.filter(q => q[0] <= x0 && q[0] >= x1); return r; };
  poser(M, 'cellule', coqueLissee(en(CEL, Y), { nT:56 }), 'blanc', 'cfrp', [0, 0, 0]);
  // bandes de livrée bleues le long des flancs
  for(const [a, b] of [[-0.34, -0.2], [Math.PI + 0.2, Math.PI + 0.34]]) poser(M, 'cellule', coqueLissee(en(sous(CEL, 3.1, -2.85), Y), { nT:4, th0:a, th1:b, k:1.006 }), 'bleu', 'cfrp', [0, 0, 0]);
  // joints de portes (porte coulissante, porte pilote)
  for(const x of [2.05, 1.45, -0.45, -1.4]) poser(M, 'cellule', coqueLissee(en([aX(x + 0.018), aX(x - 0.018)], Y), { nT:20, pas:1, th0:-0.55, th1:0.85, k:1.008 }), 'joint', 'alu', [0, 0, 0]);
  for(const x of [2.05, 1.45, -0.45, -1.4]) poser(M, 'cellule', coqueLissee(en([aX(x + 0.018), aX(x - 0.018)], Y), { nT:20, pas:1, th0:Math.PI - 0.85, th1:Math.PI + 0.55, k:1.008 }), 'joint', 'alu', [0, 0, 0]);
  // vitres latérales de cabine
  for(const [a, b] of [[0.14, 0.62], [Math.PI - 0.62, Math.PI - 0.14]]){
    poser(M, 'cellule', coqueLissee(en([aX(1.35), aX(1.0), aX(-0.35)], Y), { nT:6, pas:3, th0:a, th1:b, k:1.01 }), 'vitre', 'acryl', [0, 0, 0]);
    poser(M, 'cellule', coqueLissee(en([aX(-0.6), aX(-1.3)], Y), { nT:6, pas:3, th0:a + 0.04, th1:b - 0.06, k:1.01 }), 'vitre', 'acryl', [0, 0, 0]); }
  // verrière : grand vitrage du nez (descend sur les côtés et vers le bas) + pare-brise supérieur
  poser(M, 'verriere', coqueLissee(en(sous(CEL, 3.33, 2.0).concat([[2.0, ...CEL[4].slice(1)]]).filter((q, i, t) => t.findIndex(r => r[0] === q[0]) === i), Y), { nT:40, th0:-0.42, th1:Math.PI + 0.42, k:1.012 }), 'vitre', 'acryl', [2.4, 0.6, 0]);
  poser(M, 'verriere', coqueLissee(en([[2.6, ...CEL[3].slice(1)], [2.0, ...CEL[4].slice(1)], [1.5, 0.30, 0.89, 1.07, 0.74, 2.9]], Y), { nT:24, th0:0.75, th1:Math.PI - 0.75, k:1.014 }), 'vitre', 'acryl', [2.4, 0.6, 0]);
  // nacelles du train principal (flancs bas)
  for(const s of [1, -1]) poser(M, 'cellule', coqueLissee([[-0.1, Y - 0.32, 0.03, 0.03, 0.03, 2.2], [-0.4, Y - 0.32, 0.2, 0.2, 0.16, 2.4], [-1.3, Y - 0.30, 0.22, 0.22, 0.17, 2.4], [-1.75, Y - 0.26, 0.04, 0.04, 0.04, 2.2]], { nT:24 }).translate(0, 0, s * 0.8), 'blanc', 'cfrp', [0, 0, 0]);
  // poutre de queue
  poser(M, 'poutre', coqueLissee(en([[-2.55, 0.60, 0.36, 0.44, 0.26, 2.2], [-4.0, 0.68, 0.27, 0.30, 0.22, 2.1], [-6.4, 0.76, 0.20, 0.22, 0.18, 2.0], [-7.2, 0.79, 0.18, 0.20, 0.17, 2.0]], Y), { nT:32 }), 'blanc', 'cfrp', [-2.6, 0, 0]);
  // dérive à Fenestron : carénage percé, ventilateur à pales irrégulières, stator en aval
  { const g = new THREE.Group(); g.position.set(-7.6, Y + 0.95, 0);
    const PF = [[1.0, -0.5], [0.92, 0.38], [0.45, 0.72], [-0.3, 1.85], [-0.62, 2.08], [-0.9, 2.0], [-0.92, 1.5], [-0.84, 0.5], [-0.78, -0.3], [-0.45, -0.68], [0.45, -0.74]].map(([x, y]) => new THREE.Vector2(x * 0.9, y * 0.9)), f = new THREE.Shape(); f.moveTo(PF[0].x, PF[0].y); f.splineThru([...PF.slice(1), PF[0]]);   // contour lissé
    const tr = new THREE.Path(); tr.absarc(0, 0, 0.47, 0, Math.PI * 2, true); f.holes.push(tr);
    const car = new THREE.Mesh(new THREE.ExtrudeGeometry(f, { depth:0.26, bevelEnabled:true, bevelThickness:0.05, bevelSize:0.04, bevelSegments:3, curveSegments:40 }).translate(0, 0, -0.13), physique(LIVREE.blanc)); car.userData = { livree:'blanc', mat:'cfrp' }; g.add(car);
    const bd = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape([[-0.3, 1.66], [-0.55, 1.88], [-0.82, 1.82], [-0.84, 1.3], [-0.52, 1.38]].map(([x, y]) => new THREE.Vector2(x, y))), { depth:0.27, bevelEnabled:true, bevelThickness:0.05, bevelSize:0.035, bevelSegments:2 }).translate(0, 0, -0.135), physique(LIVREE.bleu)); bd.userData = { livree:'bleu', mat:'cfrp' }; g.add(bd);
    const rot = new THREE.Group(); for(let i = 0; i < 10; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.1, 0.02), physique(LIVREE.grisFonce)); const a = i / 10 * Math.PI * 2 + (i % 2 ? 0.12 : -0.08);   // espacement irrégulier
      b.position.set(Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0); b.rotation.z = a; b.rotation.x = 0.4; b.userData = { livree:'grisFonce', mat:'cfrp' }; rot.add(b); }
    const moy = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.2, 16), physique(LIVREE.metal)); moy.rotation.x = Math.PI / 2; moy.userData = { livree:'metal', mat:'titane' }; rot.add(moy); rot.position.z = 0.04; g.add(rot); M.tournants.push({ o:rot, v:30, axe:'z' });
    for(let i = 0; i < 10; i++){ const v = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.04, 0.012), physique(LIVREE.gris)); const a = i / 10 * Math.PI * 2 + 0.3; v.position.set(Math.cos(a) * 0.27, Math.sin(a) * 0.27, -0.08); v.rotation.z = a; v.userData = { livree:'gris', mat:'cfrp' }; g.add(v); }
    poserGroupe(M, 'fenestron', g, 'cfrp', [-4.2, 0, 0]); }
  // stabilisateur biplan (comme l’H160) avec petites dérives d’extrémité
  for(const [dy, dx, c] of [[0.28, 0, 0.62], [-0.04, -0.3, 0.55]]) for(const s of [1, -1]) poser(M, 'stab', aile({ c0:c, c1:c * 0.85, b:1.05, fl:0.08, tc:0.12, cambrure:0, cote:s, nS:3 }), 'blanc', 'cfrp', [-3.4, 0.9, s * 0.5], [-5.6 + dx, Y + 0.55 + dy, s * 0.16]);
  for(const s of [1, -1]){ const g = aile({ c0:0.5, c1:0.36, b:0.5, fl:0.3, tc:0.1, cambrure:0, nS:3 }); g.rotateX(-Math.PI / 2); poser(M, 'stab', g, 'bleu', 'cfrp', [-3.4, 0.9, s * 0.9], [-5.55, Y + 0.6, s * 1.2]); }
  // capot de la boîte de transmission (sur le toit, devant les moteurs) et boîte elle-même dessous
  { const g = new THREE.Group();
    const cap = new THREE.Mesh(coqueLissee(en([[2.1, 1.30, 0.03, 0.03, 0.03, 2.2], [1.7, 1.33, 0.5, 0.18, 0.08, 2.6], [1.0, 1.38, 0.62, 0.32, 0.1, 2.8], [0.1, 1.38, 0.62, 0.34, 0.1, 2.8], [-0.1, 1.38, 0.6, 0.3, 0.1, 2.8]], Y), { nT:40 }), physique(LIVREE.blanc)); cap.userData = { livree:'blanc', mat:'cfrp' }; g.add(cap);
    const bx = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.4, 0.7), physique(LIVREE.gris)); bx.position.set(0.3, Y + 1.32, 0); bx.userData = { livree:'gris', mat:'acier' }; g.add(bx);
    poserGroupe(M, 'btp', g, 'acier', [0, 1.2, 0]); }
  // deux turbomoteurs sous capots jumeaux, entrées d’air grillagées et tuyères inclinées
  for(const s of [1, -1]){ const g = new THREE.Group();
    const cap = new THREE.Mesh(coqueLissee(en([[0.0, 1.44, 0.3, 0.3, 0.12, 2.6], [-0.4, 1.46, 0.31, 0.33, 0.12, 2.8], [-1.7, 1.46, 0.31, 0.33, 0.12, 2.8], [-2.35, 1.40, 0.24, 0.22, 0.12, 2.5], [-2.7, 1.34, 0.1, 0.08, 0.06, 2.2]], Y), { nT:36 }).translate(0, 0, s * 0.31), physique(LIVREE.blanc)); cap.userData = { livree:'blanc', mat:'cfrp' }; g.add(cap);
    const gr = new THREE.Mesh(coqueLissee(en([[-0.15, 1.46, 0.31, 0.33, 0.12, 2.8], [-0.7, 1.46, 0.31, 0.33, 0.12, 2.8]], Y), { nT:8, pas:1, th0:s > 0 ? -0.1 : Math.PI - 0.6, th1:s > 0 ? 0.6 : Math.PI + 0.1, k:1.02 }).translate(0, 0, s * 0.31), physique(LIVREE.noir)); gr.userData = { livree:'noir', mat:'acier' }; g.add(gr);
    const tu = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.35, 24, 1, true), physique({ ...LIVREE.titane, side:THREE.DoubleSide })); tu.position.set(-2.3, Y + 1.62, s * 0.5); tu.rotation.set(s * 0.5, 0, 0.9); tu.userData = { livree:'titane', mat:'nickel' }; g.add(tu);
    poserGroupe(M, 'turbines', g, 'nickel', [-0.6, 1, s * 1.8]); }
  // plateau cyclique et mât
  { const g = new THREE.Group(); g.position.set(0.3, Y + 1.74, 0);
    for(const [y, r, l] of [[0, 0.32, 'metal'], [0.12, 0.27, 'titane']]){ const d = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.07, 32), physique(LIVREE[l])); d.position.y = y; d.userData = { livree:l, mat:'titane' }; g.add(d); }
    for(let i = 0; i < 5; i++){ const b = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.36, 8), physique(LIVREE.metal)); const a = i / 5 * Math.PI * 2; b.position.set(Math.cos(a) * 0.24, 0.28, Math.sin(a) * 0.24); b.userData = { livree:'metal', mat:'titane' }; g.add(b); }
    const mat = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.55, 16), physique(LIVREE.metal)); mat.position.y = 0.22; mat.userData = { livree:'metal', mat:'titane' }; g.add(mat);
    poserGroupe(M, 'plateau', g, 'titane', [0, 1.6, 0]); }
  // tête de rotor avec carénage et pales (extrémités en double flèche)
  { const g = new THREE.Group(); g.position.set(0.3, Y + 2.24, 0);
    const moy = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.24, 5), physique(LIVREE.titane)); moy.userData = { livree:'titane', mat:'titane' }; g.add(moy);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.26, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.55, 1), physique(LIVREE.grisFonce)); dome.position.y = 0.12; dome.userData = { livree:'grisFonce', mat:'cfrp' }; g.add(dome);
    for(let i = 0; i < 5; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.15), physique(LIVREE.grisFonce)); const a = i / 5 * Math.PI * 2; b.position.set(Math.cos(a) * 0.42, 0, -Math.sin(a) * 0.42); b.rotation.y = a; b.userData = { livree:'grisFonce', mat:'titane' }; g.add(b); }
    poserGroupe(M, 'moyeu', g, 'titane', [0, 2.3, 0]); M.tournants.push({ o:g, v:4.5, axe:'y' }); }
  { const g = new THREE.Group(); g.position.set(0.3, Y + 2.24, 0);
    for(let i = 0; i < 5; i++){ const b = new THREE.Mesh(pale(5.6, 0.48), physique(LIVREE.grisFonce)); const h = new THREE.Group(); b.position.x = 0.65; b.rotation.x = 0.1; b.userData = { livree:'grisFonce', mat:'cfrp' }; h.add(b);
      const bord = new THREE.Mesh(pale(5.6, 0.48), physique(LIVREE.bleu)); bord.scale.set(1, 1.05, 0.12); bord.position.set(0.65, 0, 0.21); bord.rotation.x = 0.1; bord.userData = { livree:'bleu', mat:'cfrp' }; h.add(bord);
      h.rotation.y = i / 5 * Math.PI * 2; g.add(h); }
    poserGroupe(M, 'pales', g, 'cfrp', [0, 3.0, 0]); M.tournants.push({ o:g, v:4.5, axe:'y' }); }
  // train tricycle court : roue avant sous le nez, roues principales sous les nacelles
  { const g = new THREE.Group();
    for(const [x, z, r, yh] of [[-0.85, 0.82, 0.28, Y - 0.45], [-0.85, -0.82, 0.28, Y - 0.45], [2.35, 0, 0.2, Y - 0.3]]){
      const jl = yh - r; const j = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, jl, 12), physique(LIVREE.metal)); j.position.set(x, r + jl / 2, z); j.userData = { livree:'metal', mat:'acier' }; g.add(j);
      const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, r * 0.6, 28), physique(LIVREE.pneu)); w.rotation.x = Math.PI / 2; w.position.set(x, r, z + (z ? Math.sign(z) * 0.05 : 0)); w.userData = { livree:'pneu', mat:'acier' }; g.add(w);
      const jt = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r * 0.55, r * 0.62, 20), physique(LIVREE.metal)); jt.rotation.x = Math.PI / 2; jt.position.copy(w.position); jt.userData = { livree:'metal', mat:'acier' }; g.add(jt); }
    poserGroupe(M, 'train_h', g, 'acier', [0, -1.6, 0]); }
  // v14.34 : intérieur visible en écorché — plancher, sièges des pilotes et des passagers, planche de bord, arbre de transmission arrière
  poser(M, 'cellule', new THREE.BoxGeometry(3.9, 0.06, 1.6), 'moquette', 'alu', [0, 0, 0], [0.45, Y - 0.4, 0]);
  sieges(M, 'cellule', [1.95], [-0.42, 0.42], Y - 0.37, [0, 0, 0], 'grisFonce'); sieges(M, 'cellule', [0.55, -0.45], [-0.48, 0, 0.48], Y - 0.37, [0, 0, 0]);
  poser(M, 'cellule', new THREE.BoxGeometry(0.3, 0.36, 1.25), 'noir', 'alu', [0, 0, 0], [2.5, Y + 0.12, 0]);
  poser(M, 'poutre', new THREE.CylinderGeometry(0.05, 0.05, 5.0, 10).rotateZ(Math.PI / 2 + 0.035), 'metal', 'acier', [-2.6, 0, 0], [-5.0, Y + 0.72, 0]);
  // v14.35 : animation « décollage et vol stationnaire » — montée en régime du rotor, décollage, translation en piquant du nez, retour et atterrissage
  { const tous = Object.keys(M.pieces);
    M.anim = { nom:T('▶ Décollage et vol stationnaire'), duree:15, depart:1, f:(t, actif) => {
      const k = actif ? t : 1, h = 4 * (plage(k, 0.2, 0.4) - plage(k, 0.8, 0.97)), av = 5 * (plage(k, 0.45, 0.58) - plage(k, 0.62, 0.76));
      M.vRot = actif ? 0.08 + 0.92 * plage(k, 0, 0.18) : 1;
      for(const id of tous) decal(M, id, av, h, 0); M.groupe.rotation.z = actif ? -0.14 * (plage(k, 0.42, 0.5) - plage(k, 0.55, 0.62)) + 0.1 * (plage(k, 0.6, 0.66) - plage(k, 0.72, 0.8)) : 0; M.suivi = h * 0.8; } }; }
  M.groupe.position.y = 1.6; M.cam = [11, 7, 15]; M.cible = [-1.8, 3.2, 0]; M.ombre = 13; M.dist = 60;
  return M; }

// ===== AVION À HYDROGÈNE (concept générique, unités ≈ mètres) =====
function hydrogene(){ const M = nouveau(), R = 1.5, Y = 3.2;
  const prof = [[17, 0.05], [16.2, 0.8], [14.6, 1.38], [13, R], [-6, R], [-12, 0.9], [-15.5, 0.35]];
  poser(M, 'fus_hy', revol(prof.filter(([x]) => x >= -2).concat([[-2, R]]), 64), 'blanc', 'cfrp', [2.5, 0, 0], [0, Y, 0]);
  poser(M, 'fus_hy', revol([[-2, R], ...prof.filter(([x]) => x < -2)], 64, 0, Math.PI), 'blanc', 'cfrp', [-2.5, 0, 0], [0, Y, 0]);
  { const verre = new THREE.Mesh(revol([[-2, R + 0.01], ...prof.filter(([x]) => x < -2).map(([x, r]) => [x, r + 0.01])], 64, Math.PI, Math.PI), new THREE.MeshPhysicalMaterial({ color:0xd7e6ff, transparent:true, opacity:0.22, roughness:0.1, metalness:0, depthWrite:false, side:THREE.DoubleSide }));
    verre.position.set(0, Y, 0); verre.userData = { piece:'fus_hy', livree:null, mat:'cfrp', flamme:true, base:new THREE.Vector3(0, Y, 0), dir:new THREE.Vector3(-2.5, 0, 0) }; M.pieces.fus_hy.push(verre); M.groupe.add(verre); }
  poser(M, 'reservoir', new THREE.CapsuleGeometry(1.15, 6.2, 8, 32).rotateZ(Math.PI / 2), 'metal', 'alli', [0, 4.5, 0], [-6.2, Y, 0]);
  for(const s of [1, -1]) poser(M, 'aile_hy', aile({ c0:3.3, c1:1.6, b:13.5, fl:0.05, dh:-0.01, tc:0.15, cote:s }), 'gris', 'cfrp', [0, 1.2, s * 3.5], [2.2, Y + R * 0.92, s * 0.6]);
  for(const s of [1, -1]) for(const t of [0.3, 0.6]){ const z = s * (0.6 + 13.5 * t), x = 2.2 - 0.05 * 13.5 * t + 1.2, y = Y + R * 0.92 - 0.135 * t - 0.15;
    const dir = [1.4, 1.2, s * 3.5];
    poser(M, 'moteurs_e', revol([[1.2, 0.18], [0.9, 0.42], [-1.6, 0.42], [-2.6, 0.12]], 32), 'blanc', 'cfrp', dir, [x, y, z]);
    const h = new THREE.Group(); h.position.set(x + 1.3, y, z); for(let i = 0; i < 6; i++){ const b = new THREE.Mesh(aube({ r0:0.15, r1:1.55, corde:0.3, corde1:0.16, ep:0.035, a0:0.9, a1:0.25, nR:8 }), physique(LIVREE.noir)); b.rotation.x = i / 6 * Math.PI * 2; b.userData = { livree:'noir', mat:'cfrp' }; h.add(b); }
    const cone = new THREE.Mesh(revol([[0.45, 0], [0.15, 0.17], [-0.1, 0.18]], 24), physique(LIVREE.bleu)); cone.userData = { livree:'bleu', mat:'cfrp' }; h.add(cone);
    poserGroupe(M, 'moteurs_e', h, 'cfrp', [3, 1.2, s * 3.5]); M.tournants.push({ o:h, v:12 });
    poser(M, 'piles', new THREE.BoxGeometry(1.5, 0.45, 0.45), 'titane', 'titane', [1.4, -1.4, s * 3.5], [x - 0.6, y, z]);
    poser(M, 'radiateurs', new THREE.BoxGeometry(1.1, 0.14, 0.5), 'grisFonce', 'alu', [1.4, -2.6, s * 3.5], [x - 0.6, y - 0.4, z]); }
  { const F = { c0:3.4, c1:2.2, b:4.2, fl:0.55, tc:0.11, cambrure:0, cote:1 }; const g = aile(F); g.rotateX(-Math.PI / 2); poser(M, 'emp_hy', g, 'bleu', 'cfrp', [-3, 2, 0], [-11.6, Y + 0.6, 0]);
    for(const s of [1, -1]) poser(M, 'emp_hy', aile({ c0:2.1, c1:1.1, b:4.4, fl:0.3, tc:0.1, cote:s }), 'gris', 'cfrp', [-3, 2.4, s * 1.5], [-13.6, Y + 4.7, 0]); }
  { const g = new THREE.Group(); for(const [x, z, r] of [[-1.5, 1.2, 0.5], [-1.5, -1.2, 0.5], [13.5, 0, 0.35]]){ const j = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, Y - R * 0.5, 10), physique(LIVREE.metal)); j.position.set(x, (Y - R * 0.5) / 2 + 0.2, z); j.userData = { livree:'metal', mat:'acier' }; g.add(j);
      const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.3, 24), physique(LIVREE.pneu)); w.rotation.x = Math.PI / 2; w.position.set(x, r, z); w.userData = { livree:'pneu', mat:'acier' }; g.add(w); }
    poserGroupe(M, 'fus_hy', g, 'acier', [0, -1.5, 0]); }
  // v14.34 : cabine visible en écorché — plancher, 4 sièges de front, poste de pilotage
  poser(M, 'fus_hy', new THREE.BoxGeometry(14, 0.1, 2.7), 'moquette', 'alu', [2.5, 0, 0], [5.4, Y - 0.6, 0]);
  { const xs = []; for(let x = -1.2; x < 11.8; x += 0.86) xs.push(x); sieges(M, 'fus_hy', xs, [-0.95, -0.48, 0.48, 0.95], Y - 0.55, [2.5, 0, 0]); }
  sieges(M, 'fus_hy', [14.3], [-0.4, 0.4], Y - 0.55, [2.5, 0, 0], 'grisFonce'); poser(M, 'fus_hy', new THREE.BoxGeometry(0.4, 0.5, 1.4), 'noir', 'alu', [2.5, 0, 0], [15.1, Y - 0.05, 0]);
  M.groupe.position.y = 0; M.cam = [26, 15, 32]; M.cible = [0, 3.5, 0]; M.ombre = 34; M.dist = 120;
  return M; }


// ======================= v14.29 : aéronautique et spatial poussés plus loin =======================
// outils communs : flamme de moteur, décalage d’animation, lien entre deux points
const lisse = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t), plage = (t, a, b) => lisse((t - a) / (b - a));
function flamme(r, coul = 0xffa040){ const g = new THREE.ConeGeometry(r, 1, 28, 1, true); g.rotateX(Math.PI); g.translate(0, -0.5, 0);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent:true, depthWrite:false, side:THREE.DoubleSide, blending:THREE.AdditiveBlending, uniforms:{ c:{ value:new THREE.Color(coul) }, a:{ value:1 } },
    vertexShader:'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader:'uniform vec3 c; uniform float a; varying vec2 vU; void main(){ float k = pow(vU.y, 1.6); gl_FragColor = vec4(mix(c, vec3(1.0, 0.97, 0.85), k * 0.7) * k * a, 1.0); }' }));
  m.userData = { flamme:true }; m.visible = false; return m; }
function decal(M, id, x, y, z){ for(const o of M.pieces[id] || []) (o.userData.off ||= new THREE.Vector3()).set(x, y, z); }
function tourner(M, id, x, y, z){ for(const o of M.pieces[id] || []) o.rotation.set(x, y, z); }
function lien(a, b, ep){ const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B), g = new THREE.BoxGeometry(ep, L, ep);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); g.applyQuaternion(q); const c = A.add(B).multiplyScalar(0.5); g.translate(c.x, c.y, c.z); return g; }
LIVREE.antenne = { color:0xf4f4f0, roughness:0.4, metalness:0.1, side:THREE.DoubleSide };
LIVREE.solaireOr = { color:0x8a5a26, roughness:0.35, metalness:0.7, side:THREE.DoubleSide };
LIVREE.ablatif = { color:0x3b2a22, roughness:0.9, metalness:0.05 };
LIVREE.voile = { color:0xf07a2a, roughness:0.8, metalness:0, side:THREE.DoubleSide };
LIVREE.grille = { color:0x9aa1aa, roughness:0.4, metalness:0.9, side:THREE.DoubleSide };

// ===== SATELLITE DE TÉLÉCOMMUNICATIONS (déploiement animé) =====
function satellite(){ const M = nouveau();
  poser(M, 'corps_s', new THREE.BoxGeometry(2.2, 2.8, 2.0), 'feuille', 'cfrp', [0, 0, 0]);
  for(const s of [1, -1]) poser(M, 'corps_s', new THREE.BoxGeometry(2.3, 0.06, 2.1), 'blanc', 'cfrp', [0, s * 0.8, 0], [0, s * 1.43, 0]);
  for(const s of [1, -1]) poser(M, 'radiateurs_s', new THREE.BoxGeometry(2.1, 2.6, 0.05), 'metal', 'alu', [0, 0, s * 1.2], [0, 0, s * 1.03]);
  // ailes : un bras (joug) et quatre panneaux, repliés contre le satellite au départ
  const ailes = [];
  for(const s of [1, -1]){ const joug = poser(M, 'panneaux_s', new THREE.BoxGeometry(0.1, 0.1, 1.2), 'metal', 'alu', [0, 0, s * 2.5], [0, 0, s * 1.7]);
    for(let i = 0; i < 4; i++){ const p = poser(M, 'panneaux_s', new THREE.BoxGeometry(0.04, 1.8, 2.0), 'panneau', 'cfrp', [0, 0, s * 2.5]); ailes.push({ p, s, i, joug }); } }
  // réflecteurs d’antenne paraboliques, rabattus puis ouverts
  const refl = [];
  for(const s of [1, -1]){ const piv = new THREE.Group(); piv.position.set(s * 1.12, 1.35, 0);
    const pts = []; for(let k = 0; k <= 12; k++){ const r = k / 12 * 1.25; pts.push([0.28 * (r / 1.25) ** 2, r]); }
    const d = new THREE.Mesh(revol(pts, 48), physique(LIVREE.antenne)); d.rotation.z = s > 0 ? 0 : Math.PI; d.position.set(s * 0.05, -1.3, 0); d.userData = { livree:'antenne', mat:'cfrp' }; piv.add(d);
    const bras = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.2, 0.08), physique(LIVREE.metal)); bras.position.set(0, -0.6, 0); bras.userData = { livree:'metal', mat:'cfrp' }; piv.add(bras);
    poserGroupe(M, 'reflecteurs', piv, 'cfrp', [s * 2, 0, 0]); refl.push({ piv, s }); }
  const jets = []; for(const [x, z] of [[0.7, 0.6], [-0.7, 0.6], [0.7, -0.6], [-0.7, -0.6]]){ const g = new THREE.Group(); g.position.set(x, -1.45, z);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.3, 20), physique(LIVREE.titane)); c.position.y = -0.15; c.userData = { livree:'titane', mat:'titane' }; g.add(c);
    const f = flamme(0.14, 0x6fb6ff); f.position.y = -0.3; f.scale.y = 1.6; g.add(f); jets.push(f); poserGroupe(M, 'propulsion_e', g, 'titane', [0, -1.5, 0]); }
  for(const x of [0.5, -0.5]){ const g = new THREE.Group(); g.position.set(x, 1.6, -0.6); const b = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), physique(LIVREE.noir)); b.userData = { livree:'noir', mat:'alu' }; g.add(b);
    const pare = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.1, 0.3, 16, 1, true), physique(LIVREE.noir)); pare.position.y = 0.25; pare.userData = { livree:'noir', mat:'alu' }; g.add(pare); poserGroupe(M, 'capteurs', g, 'alu', [0, 1, 0]); }
  M.anim = { nom:T('▶ Déployer en orbite'), duree:9, depart:1, f:(t, actif) => {
    for(const { p, s, i, joug } of ailes){ const k = plage(t, 0.12 + i * 0.07, 0.42 + i * 0.07), kj = plage(t, 0.08, 0.2);
      const zRep = s * (1.12 + 0.06 * (i + 1)), zDep = s * (2.3 + 1.05 + i * 2.05);
      p.userData.base.set(0, 0, zRep + (zDep - zRep) * k); p.rotation.y = (1 - k) * Math.PI / 2 * (i % 2 ? -1 : 1);
      joug.userData.base.set(0, 0, s * (1.15 + 0.55 * kj)); }
    for(const { piv, s } of refl) piv.rotation.z = s * 1.15 * plage(t, 0.6, 0.8);
    for(const f of jets) f.visible = actif && t > 0.85; } };
  M.groupe.position.y = 4.5; M.cam = [9, 6.5, 15]; M.cible = [0, 4.5, 0]; M.ombre = 9; M.dist = 70;
  return M; }

// ===== STATION SPATIALE =====
function station(){ const M = nouveau(), Y = 0;
  for(const [x0, x1, r] of [[-17, -10, 2.1], [-10, -7, 2.3], [-7, 1, 2.1], [1, 4, 2.3], [4, 11, 2.1], [11, 13, 1.4]]){
    poser(M, 'modules', revol([[x0, r * 0.85], [x0 + 0.3, r], [x1 - 0.3, r], [x1, r * 0.85]], 40), x1 - x0 < 4 ? 'gris' : 'blanc', 'alu', [0, -3, 0], [0, Y, 0]); }
  poser(M, 'laboratoire', revol([[0, 1.9], [0.3, 2.1], [6.7, 2.1], [7, 1.7]], 40).rotateY(-Math.PI / 2), 'blanc', 'alu', [0, -2, 4], [2.5, Y, 2]);
  { const L = 54, geos = []; for(const [y, z] of [[0.8, 0.8], [0.8, -0.8], [-0.8, 0.8], [-0.8, -0.8]]) geos.push(new THREE.BoxGeometry(0.14, 0.14, L).translate(0, y, z).translate(0, 0, 0));
    for(let z = -L / 2; z <= L / 2; z += 2){ geos.push(new THREE.BoxGeometry(0.1, 1.6, 0.1).translate(0.8, 0, z), new THREE.BoxGeometry(0.1, 1.6, 0.1).translate(-0.8, 0, z), new THREE.BoxGeometry(1.6, 0.1, 0.1).translate(0, 0.8, z), new THREE.BoxGeometry(1.6, 0.1, 0.1).translate(0, -0.8, z)); geos.push(lien([0.8, -0.8, z], [0.8, 0.8, z + 2], 0.07), lien([-0.8, -0.8, z], [-0.8, 0.8, z + 2], 0.07)); }
    poser(M, 'poutre', mergeGeometries(geos.map(g => g.toNonIndexed())), 'metal', 'alu', [0, 4, 0], [-3, Y + 4.4, 0]); }
  for(const zc of [-25, -20, 20, 25]){ const g = new THREE.Group(); g.position.set(-3, Y + 4.4, zc);
    const mat = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 30, 8), physique(LIVREE.metal)); mat.userData = { livree:'metal', mat:'cfrp' }; g.add(mat);
    for(const sy of [1, -1]) for(const sx of [1, -1]){ const b = new THREE.Mesh(new THREE.BoxGeometry(2.1, 13.5, 0.04), physique(LIVREE.solaireOr)); b.position.set(sx * 1.25, sy * 8, 0); b.userData = { livree:'solaireOr', mat:'cfrp' }; g.add(b); }
    poserGroupe(M, 'ailes_st', g, 'cfrp', [0, 0, Math.sign(zc) * 6]); M.tournants.push({ o:g, v:0.08, axe:'z' }); }
  for(const s of [1, -1]) poser(M, 'radiateurs_st', new THREE.BoxGeometry(13, 0.08, 3.2), 'blanc', 'alu', [-2, 2, s * 3], [-10.5, Y + 4.4, s * 10]);
  { const g = new THREE.Group(); g.position.set(0, Y + 5.4, 6);
    for(const [a, b] of [[[0, 0, 0], [0, 1.2, 0]], [[0, 1.2, 0], [5.5, 3.2, 1.2]], [[5.5, 3.2, 1.2], [10, 0.8, 2.4]]]){ const m = new THREE.Mesh(lien(a, b, 0.32), physique(LIVREE.blanc)); m.userData = { livree:'blanc', mat:'cfrp' }; g.add(m); }
    for(const p of [[0, 1.2, 0], [5.5, 3.2, 1.2], [10, 0.8, 2.4]]){ const j = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), physique(LIVREE.grisFonce)); j.position.set(...p); j.userData = { livree:'grisFonce', mat:'cfrp' }; g.add(j); }
    poserGroupe(M, 'bras', g, 'cfrp', [0, 3, 3]); }
  { const g = new THREE.Group(); g.position.set(15.2, Y, 0);
    const cap = new THREE.Mesh(revol([[0, 1.0], [0.4, 1.0], [2.4, 0.45], [2.6, 0.3]], 32), physique(LIVREE.blanc)); cap.userData = { livree:'blanc', mat:'alu' }; g.add(cap);
    const sm = new THREE.Mesh(revol([[2.6, 0.9], [5.2, 0.9]], 32), physique(LIVREE.grisFonce)); sm.userData = { livree:'grisFonce', mat:'alu' }; g.add(sm);
    for(const s of [1, -1]){ const w = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.04, 4), physique(LIVREE.panneau)); w.position.set(3.9, 0, s * 3); w.userData = { livree:'panneau', mat:'cfrp' }; g.add(w); }
    g.rotation.y = Math.PI; g.position.x = 15.2 + 5.4; poserGroupe(M, 'vaisseau', g, 'alu', [6, 0, 0]); }
  M.groupe.position.y = 18; M.cam = [42, 34, 62]; M.cible = [0, 18, 0]; M.ombre = 40; M.dist = 220;
  chargerStationNasa(M);   // v14.45 : la vraie Station spatiale internationale remplace la version simplifiée dès qu’elle est chargée
  return M; }

// v14.45 : Station spatiale internationale d’après le modèle NASA (NASA 3D Resources), découpée hors ligne en pièces :
// modules, laboratoires, poutre, ailes solaires, radiateurs, vaisseau amarré. Le bras robotique reste celui de l’atelier.
// Repère NASA : modules empilés selon +y, poutre selon z ; atelier : modules selon x. Hors ligne, la version simplifiée reste.
const DIR_STATION = { modules:[0, -3, 0], laboratoire:[0, -2, 6], poutre:[0, 5, 0], ailes_st:[0, 9, 0], radiateurs_st:[0, -6, 0], vaisseau:[-8, 0, 0] };
// v14.84 : les modèles NASA de la navette et de la station arrivent sans couleur (un seul matériau gris). On peint chaque pièce
// avec une matière réaliste : réservoir externe orange-brun, navette blanche à ventre noir (tuiles thermiques), moteurs en métal sombre ;
// ailes solaires de la station couleur ambre, radiateurs blancs, poutre métallique.
const PEINTURES_NASA = {
  station:[[/^ailes/, { c:0x7d5326, m:0.45, r:0.32 }], [/^radiateur/, { c:0xf3f2ec, m:0, r:0.55 }], [/^modules/, { c:0xdcd9d0, m:0.18, r:0.45 }],
    [/^laboratoire/, { c:0xe7e4dc, m:0.12, r:0.5 }], [/^poutre/, { c:0x9aa1a8, m:0.7, r:0.36 }], [/^vaisseau/, { c:0xd0d0cc, m:0.2, r:0.45 }]],
  reutilisable:[[/^pCylinder8/, { c:0xb7652c, m:0, r:0.75 }], [/^group13/, { c:0x3b3d42, m:0.85, r:0.32 }], [/.*/, { c:0xf1f0ea, m:0.05, r:0.5, ventre:true }]]
};
function peindreModeleNasa(cle, racine){ const regles = PEINTURES_NASA[cle]; if(!regles) return; racine.updateMatrixWorld(true);
  let yHaut = -Infinity; racine.traverse(o => { if(o.isMesh && /^pCylinder8/.test(o.name)){ const b = new THREE.Box3().setFromObject(o); yHaut = Math.max(yHaut, b.min.y + (b.max.y - b.min.y) * 0.8); } });
  const nm = new THREE.Matrix3(), n = new THREE.Vector3(), p = new THREE.Vector3(), blanc = new THREE.Color(), noir = new THREE.Color(0x1c1c1f);
  racine.traverse(o => { if(!o.isMesh) return; const r = regles.find(([re]) => re.test(o.name || (o.parent && o.parent.name) || '')); if(!r) return; const v = r[1];
    const mat = new THREE.MeshStandardMaterial({ color:v.c, metalness:v.m, roughness:v.r, side:THREE.DoubleSide });
    if(v.ventre && o.geometry.attributes.normal){ const g = o.geometry = o.geometry.clone(), N = g.attributes.normal, P = g.attributes.position, col = new Float32Array(P.count * 3); blanc.set(v.c); nm.getNormalMatrix(o.matrixWorld);
      for(let i = 0; i < P.count; i++){ n.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); p.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld);
        const c = n.y < -0.35 && p.y > yHaut ? noir : blanc; col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3)); mat.color.set(0xffffff); mat.vertexColors = true; }
    o.material = mat; }); }
function chargerStationNasa(M){ chargeurGLB.load('assets/nasa/iss-pieces.glb', g => { if(modele !== M) return; peindreModeleNasa('station', g.scene); finitionModele3D(g.scene, rendu, { intensiteEnvironnement:1.35 });
  for(const id in M.pieces){ if(id === 'bras') continue; for(const o of M.pieces[id]) M.groupe.remove(o); delete M.pieces[id]; }
  const E = 1.6;   // échelle : poutre d’environ 70 m
  for(const n of [...g.scene.children]){ const id = n.name; if(!D.modeles.station.pieces[id]) continue;
    const piv = new THREE.Group(); piv.rotation.z = -Math.PI / 2; piv.scale.setScalar(E); piv.position.set(-10.8 * E, 0, 0); piv.add(n);
    n.traverse(o => { if(o.isMesh){ o.castShadow = o.receiveShadow = true; if(o.material.map) o.material.map.anisotropy = 8; } });
    poserGroupe(M, id, piv, D.modeles.station.pieces[id].mat, DIR_STATION[id]); }
  M.groupe.updateMatrixWorld(true); appliquer(); poserEtiquettes(); placer();  recadrerSiIntact(); }, undefined, () => {}); }

// ===== CAPSULE ET MODULE DE SERVICE (retour sur Terre animé) =====
function capsule(){ const M = nouveau();
  poser(M, 'esm', revol([[0, 2.0], [2.8, 2.0]], 48).rotateZ(Math.PI / 2), 'blanc', 'alu', [0, -2.5, 0]);
  poser(M, 'esm', revol([[2.8, 2.0], [3.2, 2.45]], 48).rotateZ(Math.PI / 2), 'grisFonce', 'alu', [0, -2.5, 0]);
  poser(M, 'moteur_c', revol([[0, 0.35], [-0.5, 0.45], [-1.7, 0.85]], 32).rotateZ(Math.PI / 2), 'chaud', 'nickel', [0, -4.5, 0]);
  const ailes = []; for(let k = 0; k < 4; k++){ const g = new THREE.Group(); g.position.y = 1.4; g.rotation.y = Math.PI / 4 + k * Math.PI / 2;
    const joug = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.08, 0.08), physique(LIVREE.metal)); joug.position.x = 2.3; joug.userData = { livree:'metal', mat:'cfrp' }; g.add(joug);
    for(let i = 0; i < 3; i++){ const p = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.04, 2.0), physique(LIVREE.panneau)); p.position.x = 3.7 + i * 2.15; p.userData = { livree:'panneau', mat:'cfrp' }; g.add(p); }
    poserGroupe(M, 'ailes_c', g, 'cfrp', [0, -2.5, 0]); ailes.push(g); }
  poser(M, 'bouclier', revol([[3.0, 2.48], [3.18, 2.2], [3.28, 1.4], [3.32, 0.01]], 48).rotateZ(Math.PI / 2), 'ablatif', 'cmc', [0, -0.8, 0]);
  poser(M, 'cabine_c', revol([[3.25, 2.5], [3.5, 2.48], [6.2, 1.0], [6.5, 0.9], [6.7, 0.01]], 48).rotateZ(Math.PI / 2), 'metal', 'alu', [0, 0, 0]);
  // v14.43 : l’ancienne bande vitrée est remplacée par quatre vrais hublots (plus bas)
  { const g = new THREE.Group(); g.position.y = 6.6; const tige = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 3.2, 16), physique(LIVREE.blanc)); tige.position.y = 1.6; tige.userData = { livree:'blanc', mat:'cfrp' }; g.add(tige);
    const nez = new THREE.Mesh(revol([[0, 0.45], [1.6, 0.45], [2.6, 0.05]], 24).rotateZ(Math.PI / 2), physique(LIVREE.blanc)); nez.position.y = 3.2; nez.userData = { livree:'blanc', mat:'cfrp' }; g.add(nez);
    for(let k = 0; k < 4; k++){ const t = new THREE.Mesh(revol([[0, 0.08], [-0.35, 0.18]], 12).rotateZ(Math.PI / 2), physique(LIVREE.grisFonce)); const a = k * Math.PI / 2; t.position.set(Math.cos(a) * 0.45, 3.4, Math.sin(a) * 0.45); t.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6); t.userData = { livree:'grisFonce', mat:'cfrp' }; g.add(t); }
    poserGroupe(M, 'tour', g, 'cfrp', [0, 4, 0]); }
  // parachutes (cachés jusqu’à l’animation) et plasma de rentrée
  const chutes = new THREE.Group(); chutes.position.y = 6.7;
  for(let k = 0; k < 3; k++){ const a = k / 3 * Math.PI * 2, c = new THREE.Group(); c.position.set(Math.cos(a) * 2.6, 9, Math.sin(a) * 2.6); c.rotation.set(Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25);
    const v = new THREE.Mesh(new THREE.SphereGeometry(4, 24, 10, 0, Math.PI * 2, 0, 1.25), physique(LIVREE.voile)); v.userData = { livree:'voile', mat:'acier' }; c.add(v);
    const lignes = new THREE.Mesh(new THREE.ConeGeometry(3.6, 8.5, 12, 1, true), new THREE.MeshBasicMaterial({ color:0xdddddd, wireframe:true, transparent:true, opacity:0.4 })); lignes.position.y = -4.25; lignes.userData = { flamme:true }; c.add(lignes); chutes.add(c); }
  poserGroupe(M, 'parachutes', chutes, 'acier', [0, 2, 0]); chutes.visible = false;
  const plasma = flamme(2.9, 0xff7a30); plasma.rotation.x = Math.PI; plasma.position.y = 3.0; M.groupe.add(plasma);
  M.anim = { nom:T('▶ Retour sur Terre'), duree:14, depart:0, f:(t) => {
    const kT = plage(t, 0.02, 0.14), kS = plage(t, 0.16, 0.34), kC = plage(t, 0.82, 0.95);
    decal(M, 'tour', 3 * kT, 16 * kT, 0); tourner(M, 'tour', 0, 0, -0.5 * kT);
    for(const id of ['esm', 'moteur_c', 'ailes_c']) decal(M, id, -4 * kS, -12 * kS, 2 * kS);
    for(const g of ailes) g.rotation.z = 0;
    const kP = t > 0.36 && t < 0.78 ? Math.sin((t - 0.36) / 0.42 * Math.PI) : 0; plasma.visible = kP > 0.02; plasma.scale.set(1, 4 + 10 * kP, 1); plasma.material.uniforms.a.value = kP;
    for(const o of M.pieces.bouclier) o.material.emissive && o.material.emissive.setRGB(1.0 * kP, 0.35 * kP, 0.05 * kP);
    chutes.visible = t > 0.8; chutes.scale.setScalar(Math.max(0.01, kC)); M.suivi = 6 * kC; } };
  // v14.34 : écorché — quatre couchettes d’équipage et planche de bord dans la capsule ; réservoirs sphériques dans le module de service
  for(let i = 0; i < 4; i++) poser(M, 'cabine_c', new THREE.BoxGeometry(0.5, 0.16, 1.7), 'siege', 'alu', [0, 0, 0], [-0.86 + i * 0.57, 3.85, -0.15]);
  poser(M, 'cabine_c', new THREE.BoxGeometry(2.3, 0.6, 0.12).rotateX(-0.6), 'noir', 'alu', [0, 0, 0], [0, 4.7, -1.05]);
  for(const [x, z] of [[0.95, 0.95], [-0.95, 0.95], [0.95, -0.95], [-0.95, -0.95]]) poser(M, 'esm', new THREE.SphereGeometry(0.6, 24, 16), 'metal', 'titane', [0, -2.5, 0], [x, 1.35, z]);
  poser(M, 'esm', new THREE.CylinderGeometry(0.05, 0.05, 2.6, 8), 'cable', 'alu', [0, -2.5, 0], [0, 1.4, -1.5]);
  // v14.43 : capsule plus détaillée — adaptateur, radiateurs, propulseurs, sas d’amarrage, hublots, tuiles et propulseurs d’attitude
  poser(M, 'esm', revol([[2.8, 2.05], [3.0, 2.42]], 48).rotateZ(Math.PI / 2), 'or', 'alu', [0, -2.5, 0]);   // adaptateur du module d’équipage, couverture thermique dorée
  for(let k = 0; k < 6; k++){ const a = k / 6 * Math.PI * 2 + 0.26; poser(M, 'esm', new THREE.BoxGeometry(0.05, 1.9, 1.5), 'blanc', 'alu', [0, -2.5, 0], [Math.cos(a) * 2.04, 1.45, Math.sin(a) * 2.04], [0, -a, 0]); }   // radiateurs
  for(let k = 0; k < 8; k++){ const a = k / 8 * Math.PI * 2 + Math.PI / 8, b = new THREE.Group(); b.position.set(Math.cos(a) * 1.55, -0.05, Math.sin(a) * 1.55);
    const t = new THREE.Mesh(revol([[0, 0.07], [-0.32, 0.16]], 16).rotateZ(Math.PI / 2), physique(LIVREE.chaud)); t.userData = { livree:'chaud', mat:'nickel' }; b.add(t); poserGroupe(M, 'moteur_c', b, 'nickel', [0, -4.5, 0]); }   // 8 propulseurs auxiliaires
  for(let k = 0; k < 4; k++){ const a = k * Math.PI / 2 + Math.PI / 4, b = new THREE.Group(); b.position.set(Math.cos(a) * 2.05, 2.3, Math.sin(a) * 2.05); b.rotation.y = -a;
    const bloc = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.45, 0.5), physique(LIVREE.gris)); bloc.userData = { livree:'gris', mat:'alu' }; b.add(bloc);
    for(const [y, z] of [[0.12, 0.15], [0.12, -0.15], [-0.12, 0.15], [-0.12, -0.15]]){ const n = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.06, 0.14, 10).rotateZ(Math.PI / 2), physique(LIVREE.grisFonce)); n.position.set(0.18, y, z); n.userData = { livree:'grisFonce', mat:'nickel' }; b.add(n); }
    poserGroupe(M, 'esm', b, 'alu', [0, -2.5, 0]); }   // blocs de propulseurs d’attitude
  for(const g of ailes) for(let i = 0; i < 3; i++){ const c = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.05, 0.05), physique(LIVREE.metal)); c.position.set(3.7 + i * 2.15, 0.03, 0); c.userData = { livree:'metal', mat:'cfrp' }; g.add(c); }   // longerons des ailes
  poser(M, 'cabine_c', new THREE.CylinderGeometry(0.62, 0.7, 0.45, 32), 'gris', 'alu', [0, 0, 0], [0, 6.85, 0]);   // sas d’amarrage
  poser(M, 'cabine_c', new THREE.TorusGeometry(0.66, 0.06, 10, 32).rotateX(Math.PI / 2), 'metal', 'alu', [0, 0, 0], [0, 7.08, 0]);
  for(let k = 0; k < 4; k++){ const a = Math.PI * 0.55 + (k - 1.5) * 0.32, y = 4.95, r = 2.5 - (y - 3.5) * 0.556 + 0.02;   // quatre hublots
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 20).rotateX(Math.PI / 2), physique(LIVREE.vitre)); h.position.set(Math.cos(a) * r, y, Math.sin(a) * r); h.lookAt(Math.cos(a) * 9, y + 3.4, Math.sin(a) * 9); h.userData = { livree:'vitre', mat:'acryl' }; M.groupe.add(h); (M.pieces.cabine_c ||= []).push(h); h.userData.piece = 'cabine_c'; h.userData.base = h.position.clone(); h.userData.dir = new THREE.Vector3(); }
  for(let k = 0; k < 6; k++){ const a = k / 6 * Math.PI * 2, y = 5.9, r = 2.5 - (y - 3.5) * 0.556 + 0.03, p = poser(M, 'cabine_c', new THREE.BoxGeometry(0.22, 0.22, 0.08), 'noir', 'alu', [0, 0, 0], [Math.cos(a) * r, y, Math.sin(a) * r]); p.lookAt(Math.cos(a) * 9, y + 3.6, Math.sin(a) * 9); p.userData.base.copy(p.position); }   // propulseurs d’attitude de la capsule
  for(let j = 0; j < 7; j++){ const y = 3.7 + j * 0.42, r = 2.5 - (y - 3.5) * 0.556 + 0.012; if(r < 1.1) break; poser(M, 'cabine_c', new THREE.TorusGeometry(r, 0.012, 6, 96).rotateX(Math.PI / 2), 'grisFonce', 'alu', [0, 0, 0], [0, y, 0]); }   // joints entre rangées de tuiles
  M.groupe.position.y = 3; M.cam = [18, 14, 28]; M.cible = [0, 8, 0]; M.ombre = 12; M.dist = 90;
  return M; }

// ===== ROVER MARTIEN =====
function rover(){ const M = nouveau(), roues = [];
  poser(M, 'chassis', new THREE.BoxGeometry(2.0, 0.7, 1.6), 'blanc', 'alu', [0, 1.6, 0], [0, 1.05, 0]);
  poser(M, 'chassis', new THREE.BoxGeometry(2.1, 0.06, 1.7), 'grisFonce', 'alu', [0, 1.6, 0], [0, 1.43, 0]);
  for(const s of [1, -1]){ const z = s * 1.2;
    for(const x of [1.15, 0.05, -1.05]){ const g = new THREE.Group(); g.position.set(x, 0.27, z);
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.4, 28), physique(LIVREE.metal)); r.rotation.x = Math.PI / 2; r.userData = { livree:'metal', mat:'alu' }; g.add(r);
      for(let k = 0; k < 12; k++){ const c = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.4), physique(LIVREE.grisFonce)); const a = k / 12 * Math.PI * 2; c.position.set(Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0); c.rotation.z = a; c.userData = { livree:'grisFonce', mat:'alu' }; g.add(c); }
      poserGroupe(M, 'roues', g, 'alu', [0, -0.3, s * 1.2]); roues.push(g); }
    const piv = [0.2, 0.85, s * 1.0], bog = [-0.5, 0.55, s * 1.12];
    for(const [a, b] of [[piv, [1.15, 0.27, s * 1.0]], [piv, bog], [bog, [0.05, 0.27, s * 1.0]], [bog, [-1.05, 0.27, s * 1.0]]]) poser(M, 'suspension', lien(a, b, 0.09), 'titane', 'titane', [0, 0, s * 0.8]); }
  const tete = new THREE.Group(); { const g = new THREE.Group(); g.position.set(0.85, 1.45, 0.5);
    const mt = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.4, 12), physique(LIVREE.blanc)); mt.position.y = 0.7; mt.userData = { livree:'blanc', mat:'alu' }; g.add(mt);
    tete.position.y = 1.5; const b = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.26, 0.55), physique(LIVREE.blanc)); b.userData = { livree:'blanc', mat:'alu' }; tete.add(b);
    for(const z of [-0.14, 0.14, 0]){ const o = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 16), physique(LIVREE.noir)); o.rotation.z = Math.PI / 2; o.position.set(0.18, z === 0 ? 0.06 : -0.03, z); o.userData = { livree:'noir', mat:'alu' }; tete.add(o); }
    g.add(tete); poserGroupe(M, 'mat_r', g, 'alu', [0.5, 1.2, 0]); }
  const bras = { a:new THREE.Group(), b:new THREE.Group(), c:new THREE.Group() }; { const g = new THREE.Group(); g.position.set(1.05, 0.95, -0.35);
    g.add(bras.a); const s1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.0), physique(LIVREE.blanc)); s1.position.z = 0.5; s1.userData = { livree:'blanc', mat:'titane' }; bras.a.add(s1);
    bras.b.position.z = 1.0; bras.a.add(bras.b); const s2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.9), physique(LIVREE.blanc)); s2.position.z = -0.45; s2.userData = { livree:'blanc', mat:'titane' }; bras.b.add(s2);
    bras.c.position.z = -0.9; bras.b.add(bras.c); const tur = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.22, 6), physique(LIVREE.grisFonce)); tur.userData = { livree:'grisFonce', mat:'titane' }; bras.c.add(tur);
    poserGroupe(M, 'bras_r', g, 'titane', [1.4, 0, 0]); }
  { const g = new THREE.Group(); g.position.set(-1.25, 1.2, 0); g.rotation.z = -0.55;
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.75, 24), physique(LIVREE.grisFonce)); c.userData = { livree:'grisFonce', mat:'alu' }; g.add(c);
    for(let k = 0; k < 8; k++){ const f = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.7, 0.28), physique(LIVREE.metal)); const a = k / 8 * Math.PI * 2; f.position.set(Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42); f.rotation.y = -a; f.userData = { livree:'metal', mat:'alu' }; g.add(f); }
    poserGroupe(M, 'mmrtg', g, 'alu', [-1.6, 0.4, 0]); }
  { const g = new THREE.Group(); g.position.set(-0.55, 1.5, -0.55); const p = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 8), physique(LIVREE.metal)); p.position.y = 0.15; p.userData = { livree:'metal', mat:'alu' }; g.add(p);
    const d = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 32), physique(LIVREE.blanc)); d.position.y = 0.34; d.rotation.x = 0.5; d.userData = { livree:'blanc', mat:'alu' }; g.add(d);
    const u = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.35, 10), physique(LIVREE.blanc)); u.position.set(0.5, 0.17, 0.2); u.userData = { livree:'blanc', mat:'alu' }; g.add(u);
    poserGroupe(M, 'antenne_r', g, 'alu', [0, 1.2, -0.8]); }
  const helo = new THREE.Group(), rotors = []; { helo.position.set(2.6, 0, 1.8);
    const corps = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.16), physique(LIVREE.feuille)); corps.position.y = 0.38; corps.userData = { livree:'feuille', mat:'cfrp' }; helo.add(corps);
    for(const [x, z] of [[0.15, 0.15], [-0.15, 0.15], [0.15, -0.15], [-0.15, -0.15]]){ const j = new THREE.Mesh(lien([x * 0.4, 0.35, z * 0.4], [x * 1.7, 0, z * 1.7], 0.015), physique(LIVREE.metal)); j.userData = { livree:'metal', mat:'cfrp' }; helo.add(j); }
    const mt = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.34, 8), physique(LIVREE.metal)); mt.position.y = 0.6; mt.userData = { livree:'metal', mat:'cfrp' }; helo.add(mt);
    for(const [y, sens] of [[0.52, 1], [0.64, -1]]){ const r = new THREE.Group(); r.position.y = y; const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.01, 0.07), physique(LIVREE.noir)); b.userData = { livree:'noir', mat:'cfrp' }; r.add(b); helo.add(r); rotors.push(r); M.tournants.push({ o:r, v:sens * 18, axe:'y' }); }
    const sol = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.01, 0.17), physique(LIVREE.panneau)); sol.position.y = 0.78; sol.userData = { livree:'panneau', mat:'cfrp' }; helo.add(sol);
    poserGroupe(M, 'ingenuity', helo, 'cfrp', [1.2, 0.8, 0.8]); }
  const pierres = new THREE.Group(); for(let k = 0; k < 60; k++){ const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.06 + Math.random() * 0.22, 0), new THREE.MeshStandardMaterial({ color:0x7a3e22, roughness:1 })); r.position.set((Math.random() - 0.5) * 30, 0.04, (Math.random() - 0.5) * 30); if(Math.hypot(r.position.x, r.position.z) < 2.2) r.position.x += 4; r.userData = { flamme:true }; pierres.add(r); } M.groupe.add(pierres);
  M.sol = 0x9a5434;
  M.anim = { nom:T('▶ Explorer'), duree:12, depart:0, f:(t) => { const x = -3 + 6 * plage(t, 0, 0.45);
    for(const id in M.pieces) for(const o of M.pieces[id]) (o.userData.off ||= new THREE.Vector3()).set(x, 0, 0);
    for(const r of roues) r.rotation.z = -(x + 3) / 0.27;
    tete.rotation.y = Math.sin(t * Math.PI * 4) * 0.8 * plage(t, 0.1, 0.5);
    for(const o of M.pieces.ingenuity) o.userData.off.set(x, 2.2 * Math.sin(Math.PI * plage(t, 0.2, 0.95)), 0);
    if(M.nasa){ for(const r of M.nasa.roues) r.rotation.z = -(x + 3) / 0.27; }
    const kb = plage(t, 0.5, 0.8); bras.a.rotation.y = kb * 1.2; bras.b.rotation.y = -kb * 2.0; bras.c.rotation.x = kb * 1.2; bras.a.rotation.x = kb * 0.35; } };
  M.groupe.position.y = 0; M.cam = [6, 4, 8]; M.cible = [0, 1, 0]; M.ombre = 4.5; M.dist = 30;
  chargerRoverNasa(M);   // v14.39 : le vrai Perseverance remplace la version simplifiée dès qu’il est chargé
  return M; }

// v14.39 : rover Perseverance de la NASA (NASA 3D Resources), découpé hors ligne en pièces : châssis, six roues, suspension, mât, bras, MMRTG, antennes.
// Repère NASA : avant vers +z ; atelier : avant vers +x. Hors ligne ou en cas d’échec, la version simplifiée reste affichée.
const chargeurGLB = new GLTFLoader(); chargeurGLB.setMeshoptDecoder(MeshoptDecoder);
const DIR_ROVER = { chassis:[0, 1.6, 0], suspension:[0, 0, 0.8], mat_r:[0.5, 1.5, 0], bras_r:[1.4, 0.2, 0], mmrtg:[-1.6, 0.4, 0], antenne_r:[-0.3, 1.4, 0] };
function chargerRoverNasa(M){ chargeurGLB.load('assets/nasa/perseverance-pieces.glb', g => { if(modele !== M) return; finitionModele3D(g.scene, rendu, { intensiteEnvironnement:1.35 });
  for(const id in M.pieces){ if(id === 'ingenuity') continue; for(const o of M.pieces[id]) M.groupe.remove(o); delete M.pieces[id]; }
  const roues = []; let bras = null;
  for(const n of [...g.scene.children]){ const p = n.position.clone(), piv = new THREE.Group(); piv.position.set(p.z, p.y, -p.x);
    n.position.set(0, 0, 0); n.rotation.y = Math.PI / 2; piv.add(n);
    n.traverse(o => { if(o.isMesh){ o.castShadow = o.receiveShadow = true; if(o.material.map) o.material.map.anisotropy = 8; } });
    const roue = n.name.startsWith('roue'), id = roue ? 'roues' : n.name; if(!D.modeles.rover.pieces[id]) continue;
    poserGroupe(M, id, piv, D.modeles.rover.pieces[id].mat, roue ? [0, 0, Math.sign(piv.position.z) * 1.4] : DIR_ROVER[id]);
    if(roue) roues.push(piv); if(id === 'bras_r') bras = piv; }
  M.nasa = { roues, bras }; M.groupe.updateMatrixWorld(true);
  if(M.anim) M.anim.f(animT, animEnCours); appliquer(); poserEtiquettes(); placer();  recadrerSiIntact(); }, undefined, () => {}); }

// ===== LANCEUR RÉUTILISABLE (retour et atterrissage animés) =====
function reutilisable(){ const M = nouveau(), R = 1.85;
  poser(M, 'etage1', revol([[0, R], [41, R]], 56).rotateZ(Math.PI / 2), 'blanc', 'alli', [0, 0, 0]);
  poser(M, 'etage1', revol([[41, R], [45, R]], 56).rotateZ(Math.PI / 2), 'noir', 'cfrp', [0, 0, 0]);
  poser(M, 'etage1', new THREE.CircleGeometry(R, 40).rotateX(Math.PI / 2), 'grisFonce', 'alli', [0, 0, 0], [0, 0.01, 0]);
  const moteurs = []; { const pos = [[0, 0]]; for(let k = 0; k < 8; k++){ const a = k / 8 * Math.PI * 2; pos.push([Math.cos(a) * 1.25, Math.sin(a) * 1.25]); }
    for(const [x, z] of pos){ poser(M, 'moteurs_r', revol([[0, 0.22], [-0.3, 0.3], [-1.3, 0.48]], 24).rotateZ(Math.PI / 2), 'chaud', 'nickel', [0, -3, 0], [x, 0, z]); const f = flamme(0.45); f.position.set(x, -1.3, z); M.groupe.add(f); moteurs.push({ f, centre:x === 0 && z === 0 }); } }
  const grilles = []; { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); g.globalCompositeOperation = 'destination-out';
    for(let i = 0; i < 6; i++) for(let j = 0; j < 6; j++) g.fillRect(3 + i * 10.3, 3 + j * 10.3, 7.5, 7.5); const tx = new THREE.CanvasTexture(cv);
    for(let k = 0; k < 4; k++){ const a = k * Math.PI / 2, piv = new THREE.Group(); piv.position.set(Math.cos(a) * R, 40, Math.sin(a) * R); piv.rotation.y = -a;
      const p = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 0.12), new THREE.MeshPhysicalMaterial({ ...LIVREE.grille, alphaMap:tx, transparent:true, alphaTest:0.5 })); p.position.x = 0.7; p.rotation.x = Math.PI / 2; p.userData = { livree:'grille', mat:'titane' }; piv.add(p);
      poserGroupe(M, 'grilles', piv, 'titane', [Math.cos(a) * 2, 0, Math.sin(a) * 2]); grilles.push(piv); } }
  const pieds = []; for(let k = 0; k < 4; k++){ const a = Math.PI / 4 + k * Math.PI / 2, piv = new THREE.Group(); piv.position.set(Math.cos(a) * (R + 0.12), 1.2, Math.sin(a) * (R + 0.12)); piv.rotation.y = -a;
    const j = new THREE.Mesh(new THREE.BoxGeometry(0.35, 9, 0.25), physique(LIVREE.noir)); j.position.y = 4.5; j.userData = { livree:'noir', mat:'cfrp' }; piv.add(j);
    const pied = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.15, 16), physique(LIVREE.grisFonce)); pied.position.y = 9; pied.userData = { livree:'grisFonce', mat:'cfrp' }; piv.add(pied);
    poserGroupe(M, 'pieds', piv, 'cfrp', [Math.cos(a) * 2, 0, Math.sin(a) * 2]); pieds.push(piv); }
  poser(M, 'etage2', revol([[45, R], [57, R]], 56).rotateZ(Math.PI / 2), 'blanc', 'alli', [0, 4, 0]);
  { const pts = [[57, 2.6], [58, 2.6], [64, 2.6]]; for(let i = 1; i <= 12; i++){ const t = i / 12; pts.push([64 + t * 7, 2.6 * Math.sqrt(1 - t * t * 0.97)]); }
    for(const [s, p0] of [[1, 0], [-1, Math.PI]]) poser(M, 'coiffe_r', revol(pts, 40, p0, Math.PI).rotateZ(Math.PI / 2), 'blanc', 'cfrp', [s * 4, 6, 0]);
    poser(M, 'coiffe_r', revol([[56, R], [57.2, 2.6]], 40).rotateZ(Math.PI / 2), 'blanc', 'cfrp', [0, 6, 0]); }
  const PARTIE1 = ['etage1', 'moteurs_r', 'grilles', 'pieds'];
  M.anim = { nom:T('▶ Retour et atterrissage'), duree:14, depart:0, f:(t, actif) => {
    const vol = t > 0.001, h = vol ? 95 * Math.pow(1 - plage(t, 0, 0.88), 1.6) : 0;
    for(const id of PARTIE1) decal(M, id, 0, h, 0);
    for(const id of ['etage2', 'coiffe_r']) for(const o of M.pieces[id]) o.visible = !vol;
    const kg = vol ? plage(t, 0.06, 0.16) : 0; for(const g of grilles) g.rotation.z = (1 - kg) * Math.PI / 2;   // repliées contre l’étage, puis ouvertes
    const kp = plage(t, 0.72, 0.84); for(const p of pieds) p.rotation.z = vol ? -kp * 2.35 : 0;
    M.suivi = h * 0.75;
    const brule = actif && ((t > 0.12 && t < 0.24) || (t > 0.62 && t < 0.9)); for(const { f, centre } of moteurs){ f.visible = brule && (centre || t < 0.24); f.position.y = -1.3 + h; f.scale.y = 7 + Math.random() * 1.5; } } };
  M.groupe.position.y = 1.5; M.cam = [46, 30, 74]; M.cible = [0, 26, 0]; M.ombre = 14; M.dist = 260;
  return M; }

// ----- séquence de vol du lanceur classique -----
function sequenceLanceur(M){ const fl = { principal:flamme(1.4), sup:flamme(0.7), b1:flamme(1.3), b2:flamme(1.3) };
  for(const f of Object.values(fl)) M.groupe.add(f);
  return { nom:T('▶ Séquence de vol'), duree:16, depart:0, f:(t, actif) => {
    const monte = 38 * plage(t, 0, 0.3) + 30 * plage(t, 0.3, 1), kB = plage(t, 0.22, 0.42), kC = plage(t, 0.42, 0.58), kS = plage(t, 0.62, 0.82), kU = plage(t, 0.82, 1), kCh = plage(t, 0.92, 1);
    for(const id of ['principal', 'moteur_l', 'inter']) decal(M, id, 0, monte - 40 * kS, 0);
    for(const id of ['etage_sup', 'adaptateur', 'charge', 'coiffe']) decal(M, id, 0, monte + 12 * kU, 0);
    decal(M, 'charge', 0, monte + 12 * kU + 5 * kCh, 0);
    for(const o of M.pieces.boosters){ const s = Math.sign(o.userData.base.x); (o.userData.off ||= new THREE.Vector3()).set(s * 9 * kB, monte - 30 * kB, 0); o.rotation.z = -s * 0.5 * kB; o.visible = kB < 0.98; }
    for(const o of M.pieces.coiffe){ const b = o.userData.base, s = o === M.pieces.coiffe[0] ? 1 : -1; o.userData.off.set(s * 10 * kC, monte + 12 * kU - 6 * kC, 0); o.rotation.z = -s * 0.6 * kC; o.visible = kC < 0.98; }
    for(const o of M.pieces.inter) o.visible = kS < 0.98; for(const o of [...M.pieces.principal, ...M.pieces.moteur_l]) o.visible = kS < 0.98;
    M.suivi = monte + 6 * kU;
    const on = actif && t > 0.01; fl.principal.visible = on && t < 0.62; fl.principal.position.set(0, 4 - 3.2 + monte, 0); fl.principal.scale.y = 14 + Math.random() * 2;
    fl.sup.visible = on && t > 0.66 && t < 0.93; fl.sup.position.set(0, 34.4 - 1.9 + monte + 12 * kU, 0); fl.sup.scale.y = 7;
    M.pieces.boosters.forEach((o, i) => { const f = i ? fl.b2 : fl.b1; f.visible = on && t < 0.24; f.position.set(o.userData.base.x, 4.4 - 1.6 + monte, 0); f.scale.y = 16 + Math.random() * 2; }); } }; }

const FAB = { avion, turbofan, openfan, lanceur, helico, hydrogene, satellite, station, capsule, rover, reutilisable };

// ---------- interactions ----------
const matCache = {}; function matDe(code){ return matCache[code] ||= physique({ ...(code === 'cfrp' ? { map:TISSAGE } : {}), ...(['titane', 'acier', 'alu', 'alli', 'nickel'].includes(code) ? { roughnessMap:BROSSE } : {}), color:code === 'cfrp' ? 0xffffff : D.materiaux[code].couleur, roughness:code === 'cfrp' ? 0.42 : 0.3, metalness:['cfrp', 'gfrp', 'cmc', 'acryl'].includes(code) ? 0.1 : 0.85, clearcoat:code === 'cfrp' ? 0.5 : 0 }); }
function appliquer(){ if(!modele) return;
  modele.groupe.traverse(o => { if(!o.isMesh || o.userData.flamme) return; const ud = o.userData; const id = ud.piece ?? trouverPiece(o);
    if(!ud._liv) ud._liv = o.material; const mat = ud.mat || (id && D.modeles[cle].pieces[id] && D.modeles[cle].pieces[id].mat);
    let m = modeMat && mat ? matDe(mat) : ud._liv; if(id && id === choisi){ m = m.clone(); if(m.emissive){ m.emissive = new THREE.Color(0x3d7bff); m.emissiveIntensity = 0.35; } else if(m.color) m.color.lerp(new THREE.Color(0x3d7bff), 0.35); }   // v15.47 : un matériau sans éclairage (MeshBasicMaterial, modèles GLB) n’a pas d’émissif : lui en ajouter un cassait le rendu
    if(examen && id !== examen){ m = m.clone(); m.transparent = true; m.opacity = 0.07; m.depthWrite = false; }
    else if(examen && id === examen && coupeEx > 0){ if(m === ud._liv || Object.values(matCache).includes(m)) m = m.clone(); m.clippingPlanes = [PLANEX]; m.side = THREE.DoubleSide; }
    if(coupe && COUPABLE[cle] && COUPABLE[cle].has(id)){ if(m === ud._liv || Object.values(matCache).includes(m)) m = m.clone(); m.clippingPlanes = [PLAN]; m.side = THREE.DoubleSide; }
    if(o.material !== m){ if(o.material !== ud._liv && !Object.values(matCache).includes(o.material)) o.material.dispose(); o.material = m; } });
  legende(); }
function trouverPiece(o){ let p = o; while(p && p !== modele.groupe){ if(p.userData && p.userData.piece) return p.userData.piece; p = p.parent; } return null; }
function legende(){ const el = $('legende'); if(!modeMat){ el.innerHTML = ''; return; } const vus = new Set(); for(const id in modele.pieces){ const d = D.modeles[cle].pieces[id]; if(d) vus.add(d.mat); }
  el.innerHTML = [...vus].map(c => '<div class="leg"><span style="background:#' + D.materiaux[c].couleur.toString(16).padStart(6, '0') + '"></span>' + D.materiaux[c].nom + '</div>').join(''); }
const etiquettes = [];
function poserEtiquettes(){ for(const e of etiquettes) e.parent && e.parent.remove(e); etiquettes.length = 0;
  for(const id in modele.pieces){ const d = D.modeles[cle].pieces[id]; if(!d) continue; const obj = modele.pieces[id][0], bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(new THREE.Vector3());
    const div = document.createElement('div'); div.className = 'etiq'; div.textContent = d.nom; div.addEventListener('click', ev => { ev.stopPropagation(); choisir(id); });
    const l = new CSS2DObject(div); obj.worldToLocal(c); l.position.copy(c); obj.add(l); etiquettes.push(l); }
  montrerNoms(); }
function montrerNoms(){ for(const e of etiquettes) e.visible = noms; etiq.domElement.style.display = noms ? '' : 'none'; }

// v14.77 : remplace aussi les maquettes génériques du lanceur, de la navette, de la capsule et du satellite par des modèles NASA.
// Les modèles NASA sont identifiés comme sources, sans suggérer un soutien de l'agence. Les maquettes pédagogiques restent le secours hors ligne.
// v15.03 : le modèle réaliste n’est plus découpé pour la vue éclatée (ses pièces fondues donnaient des morceaux épars) : ECLATER_REEL reste à false.
const ECLATER_REEL = false;
const MODELES_REELS_ATELIER = {
  avion: { fichier:'assets/vinish/airliner.glb', taille:30, blocsNoms:/^(Fan_L|Fan_R|Wheel_Nose|Wheel_L|Wheel_R|Gear_Nose(_\d+)?|Gear_L(_\d+)?|Gear_R(_\d+)?)$/,   // v14.84 : vue éclatée par pièces nommées (la cellule, peinture comprise, reste entière)
    pieces:{ Airliner:'fus_c', Fan_L:'moteur', Fan_R:'moteur', Gear_Nose:'train_a', Wheel_Nose:'train_a', Gear_L:'train_p', Wheel_L:'train_p', Gear_R:'train_p', Wheel_R:'train_p' },
    // v14.91 : la cellule est d’un seul tenant (fuselage, ailes, nacelles, empennages) : on la découpe par zones, dans le repère d’origine du modèle
    // (nez vers +Z, haut +Y, en unités du fichier), pour que la vue éclatée écarte vraiment les ailes, les nacelles, la dérive et l’empennage horizontal.
    regionsSauf:/^(Fan_|Gear_|Wheel_)/,
    regions:c => { const ax = Math.abs(c.x), g = c.x > 0 ? 'g' : 'd';
      if(c.z > 0.5 && c.z < 10 && Math.hypot(ax - 5.9, c.y - 1.66) < 1.45) return 'nacelle_' + g;
      if(c.z < -11 && ax < 1 && c.y > 5.6) return 'derive';
      if(c.z < -11 && ax > 2.3) return 'htp_' + g;
      if(ax > 2.3) return 'aile_' + g;
      // v14.98 : le fuselage reste d’un seul tenant. Ses triangles sont longs et ses couches (peinture, bandes, hublots) sont séparées :
      // le découper par triangles donnait des tronçons déchiquetés et des bandes en lambeaux (v14.95). Ailes, nacelles, empennages, réacteurs et trains s’écartent.
      return null; },
    regionsEcl:{ aile_g:['aile', [7, 0.4, 0]], aile_d:['aile', [-7, 0.4, 0]], nacelle_g:['nacelle', [7, -3.2, 1.5]], nacelle_d:['nacelle', [-7, -3.2, 1.5]],
      htp_g:['htp', [5, 0.3, -3]], htp_d:['htp', [-5, 0.3, -3]], derive:['derive', [0, 5, -2.5]], Fan_L:[null, [7, -3.2, 4.5]], Fan_R:[null, [-7, -3.2, 4.5]] },
    texte:'Modèle 3D détaillé d’un avion de ligne biréacteur : fuselage, ailes, empennage, deux réacteurs et trains d’atterrissage.',
    credits:'Airliner par vinish.dev — CC BY 4.0.' },
  helico: { fichier:'assets/vinish/utility-helicopter.glb', taille:15,
    // v14.98 : la cellule est un seul maillage (verrière, hublots, trains, capots) : la découper en morceaux faisait s’envoler la verrière en éclats et dépasser les hublots.
    // En vue éclatée, la cellule reste entière ; le rotor principal monte et le rotor de queue s’écarte vers l’arrière.
    blocsNoms:/^(Main_Rotor|Tail_Rotor)$/,
    pieces:{ Utility_Helicopter:'cellule', Main_Rotor:'pales', Tail_Rotor:'fenestron' },
    texte:'Modèle 3D détaillé d’un hélicoptère de transport : cellule, rotor principal et rotor de queue, qui tournent comme sur le vrai appareil.',
    credits:'Utility Helicopter par vinish.dev — CC BY 4.0.' },
  lanceur: { fichier:'assets/nasa/saturn-v.glb', taille:36, orientation:0, maquetteParDefaut:true,   // v14.95 : la maquette (Ariane 6, ses pièces et ses fiches) reste affichée par défaut ; la Saturn V est un choix
    // v14.91 : le corps de la Saturn V est un seul cylindre dans le fichier ; on le découpe par hauteur (repère d’origine, 0 à 12,8) en étages,
    // repérés sur les anneaux du modèle : S-IC jusqu’à 4,6, S-II jusqu’à 7,6, S-IVB et case à équipements jusqu’à 9,9, adaptateur jusqu’à 11, puis vaisseau Apollo.
    regionsSeules:true, regionsBas:true,
    regions:c => c.y < 0.45 ? 'moteurs' : c.y < 4.6 ? 's1' : c.y < 7.6 ? 's2' : c.y < 9.9 ? 's3' : c.y < 10.6 ? 'sla' : 'apollo',
    regionsEcl:{ moteurs:['moteur_l', [0, 0, 0]], s1:['principal', [0, 0.8, 0]], s2:['etage_sup', [0, 2, 0]], s3:['etage_sup', [0, 3.2, 0]], sla:['adaptateur', [0, 4.4, 0]], apollo:['charge', [0, 5.6, 0]] },
    texte:'Saturn V, la fusée du programme Apollo : haute de 110 mètres, elle a lancé les missions vers la Lune de 1967 à 1972, dont Apollo 11 en 1969.',
    credits:'Saturn V — NASA 3D Resources (source citée ; la NASA ne soutient ni ne parraine Ami des mots).' },
  reutilisable: { fichier:'assets/nasa/navette.glb', taille:32, orientation:0,
    texte:'La navette spatiale américaine, en service de 1981 à 2011 : un orbiteur réutilisable qui décollait comme une fusée et se posait comme un planeur.',
    credits:'Space Shuttle — NASA 3D Resources (source citée ; la NASA ne soutient ni ne parraine Ami des mots).' },
  capsule: { fichier:'assets/nasa/gemini.glb', taille:14, orientation:0,
    texte:'La capsule Gemini, programme américain des années 1960 à deux astronautes : elle a servi à tester le rendez-vous en orbite et les sorties dans l’espace avant Apollo.',
    credits:'Gemini — NASA 3D Resources (source citée ; la NASA ne soutient ni ne parraine Ami des mots).' },
  satellite: { fichier:'assets/nasa/jwst.glb', taille:22, orientation:0,
    texte:'Le télescope spatial James-Webb, lancé fin 2021 et placé à environ 1,5 million de kilomètres de la Terre : ce n’est pas un satellite géostationnaire comme la maquette pédagogique.',
    credits:'James Webb Space Telescope — NASA 3D Resources (source citée ; la NASA ne soutient ni ne parraine Ami des mots).' }
};
// v14.78 : le modèle réaliste s’affiche par défaut ; le bouton « Maquette pédagogique » rend la maquette complète (toutes les pièces, fiches et animations). Le choix est mémorisé.
let reelAtelier = (() => { try{ return localStorage.getItem('atelier3d-reel') !== '0'; }catch(e){ return true; } })();
// v14.95 : pour un modèle marqué « maquetteParDefaut », le réaliste n’apparaît que si on l’a choisi pour ce modèle (choix mémorisé à part)
function reelPour(k){ const c = MODELES_REELS_ATELIER[k]; if(!c || !c.maquetteParDefaut) return reelAtelier; try{ return localStorage.getItem('atelier3d-reel-' + k) === '1'; }catch(e){ return false; } }
// v15.03 : la vue éclatée se fait toujours sur la maquette pédagogique (pièce par pièce, comme au début) ; le modèle réaliste revient à 0 %.
function reelVisible(k){ return reelPour(k) && eclVise <= 0; }
function majBoutonReel(k){ const b = $('bloc-reel'); if(!b) return; b.style.display = MODELES_REELS_ATELIER[k] ? '' : 'none';
  $('reel').textContent = T(reelPour(k) && eclVise > 0 ? '📷 Revenir au modèle réaliste (vue éclatée à 0 %)' : reelPour(k) ? '🧩 Maquette pédagogique (toutes les pièces et animations)' : '📷 Modèle réaliste'); }
// v14.84 : pendant le chargement du modèle réaliste, la maquette simplifiée n’apparaît plus une seconde avant d’être remplacée
// (l’image « changeait » au clic sur l’avion, l’hélicoptère ou le rover) : un petit message la remplace, et elle revient si le chargement échoue.
function messageChargement(oui){ let d = document.getElementById('charge-modele');
  if(!d){ d = document.createElement('div'); d.id = 'charge-modele'; d.setAttribute('role', 'status'); d.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:5;padding:10px 16px;border-radius:12px;background:rgba(20,26,46,.85);color:#e8eefc;font:600 14px system-ui,sans-serif;pointer-events:none;display:none'; d.textContent = T('Chargement du modèle réaliste…'); (document.getElementById('page-3d') || document.body).appendChild(d); }
  d.style.display = oui ? 'block' : 'none'; }
// v14.84 : certains modèles regroupent leurs maillages par couleur (toute la « peinture bleue » de l’avion : dérive, bandes et logos).
// On découpe chaque maillage en morceaux vraiment séparés (triangles reliés entre eux), pour que la dérive s’écarte sans emporter les bandes.
function scinderMorceaux(m){ const g = m.geometry, P = g.attributes.position; if(!P || P.count > 200000 || (g.groups && g.groups.length > 1) || Array.isArray(m.material)) return null;
  const idx = g.index ? g.index.array : null, nTri = (idx ? idx.length : P.count) / 3, parent = new Int32Array(P.count); for(let i = 0; i < P.count; i++) parent[i] = i;
  const trouve = i => { while(parent[i] !== i){ parent[i] = parent[parent[i]]; i = parent[i]; } return i; }, unir = (a, b) => { a = trouve(a); b = trouve(b); if(a !== b) parent[a] = b; };
  const memePos = new Map(); for(let i = 0; i < P.count; i++){ const k = Math.round(P.getX(i) * 1e4) + ',' + Math.round(P.getY(i) * 1e4) + ',' + Math.round(P.getZ(i) * 1e4); const j = memePos.get(k); if(j === undefined) memePos.set(k, i); else unir(i, j); }   // coutures (UV) : mêmes positions
  const v = t => idx ? idx[t] : t; for(let t = 0; t < nTri; t++){ unir(v(3 * t), v(3 * t + 1)); unir(v(3 * t), v(3 * t + 2)); }
  const tris = new Map(); for(let t = 0; t < nTri; t++){ const r = trouve(v(3 * t)); let l = tris.get(r); if(!l) tris.set(r, l = []); l.push(v(3 * t), v(3 * t + 1), v(3 * t + 2)); }
  if(tris.size < 2 || tris.size > 300) return null;
  const morceaux = []; for(const l of tris.values()){ const ng = new THREE.BufferGeometry(); for(const nom in g.attributes) ng.setAttribute(nom, g.attributes[nom]); ng.setIndex(l);
    const mm = new THREE.Mesh(ng, m.material); mm.position.copy(m.position); mm.quaternion.copy(m.quaternion); mm.scale.copy(m.scale); mm.name = m.name; mm.castShadow = m.castShadow; mm.receiveShadow = m.receiveShadow; morceaux.push(mm); }
  const par = m.parent; for(const mm of morceaux) par.add(mm); par.remove(m); return morceaux; }
function chargerModeleReelAtelier(k, M){
  const cfg = MODELES_REELS_ATELIER[k]; if(!cfg) return; cfg.pieces = cfg.pieces || {};
  M.groupe.visible = false; messageChargement(true);   // v14.78 : les modèles NASA n’ont pas de table de pièces (le chargement échouait en v14.77)
  chargeurGLB.load(cfg.fichier, gltf => {
    if(modele !== M || cle !== k) return;
    const ancien = M.groupe;
    const groupe = new THREE.Group(), modeleGLB = gltf.scene.clone(true);
    peindreModeleNasa(k, modeleGLB);
    modeleGLB.traverse(o => { if(o.isMesh && o.material) o.material.side = THREE.DoubleSide; });   // v14.78 : faces visibles des deux côtés, comme dans la galerie (le fuselage de l’Airliner était invisible)
    // Les actifs source sont orientés +Z avant, +Y haut ; l'atelier présente le nez vers +X.
    modeleGLB.rotation.y = cfg.orientation === undefined ? Math.PI / 2 : cfg.orientation;
    groupe.add(modeleGLB);
    groupe.updateMatrixWorld(true);
    const boite = new THREE.Box3().setFromObject(groupe), taille = boite.getSize(new THREE.Vector3());
    const max = Math.max(taille.x, taille.y, taille.z) || 1;
    const facteur = cfg.taille / max;
    modeleGLB.scale.setScalar(facteur);
    groupe.updateMatrixWorld(true);
    let centre = new THREE.Box3().setFromObject(groupe).getCenter(new THREE.Vector3());
    modeleGLB.position.sub(centre);
    groupe.updateMatrixWorld(true);
    // v14.78 : le modèle est posé sur le sol de l’atelier (centré à l’origine, il était à moitié enterré : seul l’empennage de l’avion dépassait).
    { const bb = new THREE.Box3().setFromObject(groupe); modeleGLB.position.y -= bb.min.y; groupe.updateMatrixWorld(true); centre = new THREE.Box3().setFromObject(groupe).getCenter(new THREE.Vector3()); }

    const correspondances = new Map(), vus = new Set();
    modeleGLB.traverse(o => {
      if(!o.name) return;
      const id = cfg.pieces[o.name];
      if(id) correspondances.set(o, id);
    });
    // Les maillages héritent de la pièce de leur ancêtre nommé.
    function marquer(o, id){
      if(o.isMesh){
        o.userData = { ...o.userData, piece:id, mat:(k === 'avion' ? (id === 'moteur' ? 'nickel' : id.includes('train') ? 'acier' : 'alu') : (id === 'pales' || id === 'fenestron' ? 'titane' : 'cfrp')), base:o.position.clone(), dir:new THREE.Vector3() };
      }
      for(const enfant of o.children) marquer(enfant, cfg.pieces[enfant.name] || id);
    }
    function collecter(o, idParent=null){
      const id = cfg.pieces[o.name] || idParent || cfg.pieceDefaut;
      if(cfg.pieces[o.name] || (!idParent && cfg.pieceDefaut)){
        if(!M.pieces[id]) M.pieces[id] = [];
        if(!vus.has(o)){ M.pieces[id].push(o); vus.add(o); }
        o.userData = { ...o.userData, piece:id, mat:(k === 'avion' ? (id === 'moteur' ? 'nickel' : id.includes('train') ? 'acier' : 'alu') : (id === 'pales' || id === 'fenestron' ? 'titane' : 'cfrp')), base:o.position.clone(), dir:new THREE.Vector3() };
      }
      for(const enfant of o.children) collecter(enfant, id);
    }
    M.pieces = {};
    collecter(modeleGLB);
    // v14.91 : découpe de la cellule de l’avion par zones (voir MODELES_REELS_ATELIER.avion.regions)
    const zones = [];
    if(ECLATER_REEL && cfg.regions){ modeleGLB.updateMatrixWorld(true); const invR = new THREE.Matrix4().copy(modeleGLB.matrixWorld).invert(), aDecouper = [];
      modeleGLB.traverse(o => { if(!o.isMesh || Array.isArray(o.material)) return; if(cfg.regionsSauf) for(let p = o; p && p !== modeleGLB; p = p.parent) if(cfg.regionsSauf.test(p.name || '')) return; aDecouper.push(o); });
      const v = new THREE.Vector3(), c = new THREE.Vector3();
      for(const m of aDecouper){ const g = m.geometry, P = g.attributes.position, idx = g.index ? g.index.array : null, nTri = (idx ? idx.length : P.count) / 3;
        const rel = new THREE.Matrix4().multiplyMatrices(invR, m.matrixWorld), listes = new Map();
        for(let t = 0; t < nTri; t++){ c.set(0, 0, 0); const ii = [0, 1, 2].map(q => idx ? idx[3 * t + q] : 3 * t + q);
          if(cfg.regionsBas){ c.y = Infinity; for(const i of ii){ v.fromBufferAttribute(P, i).applyMatrix4(rel); if(v.y < c.y) c.copy(v); } }   // v14.91 : le sommet le plus bas décide, pour que les deux triangles d’une même face restent ensemble (sinon coupe en dents de scie)
          else { for(const i of ii) c.add(v.fromBufferAttribute(P, i).applyMatrix4(rel)); c.multiplyScalar(1 / 3); }
          const r = cfg.regions(c) || ''; let l = listes.get(r); if(!l) listes.set(r, l = []); l.push(...ii); }
        if(listes.size < 2){ const r = [...listes.keys()][0]; if(r) zones.push([m, r]); continue; }   // maillage entièrement dans une zone : il la suit tel quel
        for(const [r, l] of listes){ const ng = new THREE.BufferGeometry(); for(const nom in g.attributes) ng.setAttribute(nom, g.attributes[nom]); ng.setIndex(l); ng.computeBoundingBox(); ng.computeBoundingSphere();
          if(!r){ m.geometry = ng; continue; }
          const mm = new THREE.Mesh(ng, m.material); mm.position.copy(m.position); mm.quaternion.copy(m.quaternion); mm.scale.copy(m.scale); mm.name = (m.name || 'cellule') + '_' + r; mm.userData = { ...m.userData };
          m.parent.add(mm); zones.push([mm, r]); } }
      modeleGLB.updateMatrixWorld(true);
      for(const [mm, r] of zones){ const id = cfg.regionsEcl[r][0]; mm.userData.piece = id; mm.userData.zonePiece = id; (M.pieces[id] = M.pieces[id] || []).push(mm); } }
    // Tous les meshes reçoivent l'identifiant de la pièce la plus proche pour la sélection et la mise en évidence.
    function propager(o, idParent=null){
      const id = o.userData.zonePiece || cfg.pieces[o.name] || idParent || cfg.pieceDefaut;   // v14.91 : zone découpée (aile, dérive…)
      if(o.isMesh && id){
        o.userData = { ...o.userData, piece:id, mat:(k === 'avion' ? (id === 'moteur' ? 'nickel' : id.includes('train') ? 'acier' : 'alu') : (id === 'pales' || id === 'fenestron' ? 'titane' : 'cfrp')) };
      }
      for(const enfant of o.children) propager(enfant, id);
    }
    propager(modeleGLB);
    // Directions d'éclatement calculées depuis le centre des pièces, sans déformer les pièces internes.
    modeleGLB.updateMatrixWorld(true);
    for(const id in M.pieces) for(const objet of M.pieces[id]){
      objet.userData.base = objet.position.clone();
      const b = new THREE.Box3().setFromObject(objet), c = b.getCenter(new THREE.Vector3());
      const direction = c.clone().sub(centre).normalize();
      objet.userData.dir = direction.lengthSq() > 0.001 ? direction.multiplyScalar(0.65) : new THREE.Vector3(0, 0.45, 0);
      objet.traverse(o => { if(o.isMesh){ o.castShadow = true; o.receiveShadow = true; } });
    }
    // v14.82 : vue éclatée du modèle réaliste — chaque maillage s’écarte du centre. La direction est calculée dans le repère de son parent :
    // le GLB est fortement réduit à l’échelle de l’atelier, et un déplacement en unités locales ne se voyait pas (l’hélicoptère restait entier à 100 %).
    M.eclat = [];
    if(cfg.regionsSeules){ modeleGLB.updateMatrixWorld(true); const R3 = new THREE.Matrix3().setFromMatrix4(modeleGLB.matrixWorld);   // v14.91 : vue éclatée par zones seulement (Saturn V)
      for(const [o, r] of zones){ const cw = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()), dw = new THREE.Vector3(...cfg.regionsEcl[r][1]).applyMatrix3(R3);
        const a0 = o.parent.worldToLocal(cw.clone()), a1 = o.parent.worldToLocal(cw.clone().add(dw)); o.userData.eclBase = o.position.clone(); o.userData.eclDir = a1.sub(a0); M.eclat.push(o); }
      M.blocsEclat = zones.map(z => z[0].name); }
    else if(cfg.blocsNoms){ const blocs = []; modeleGLB.updateMatrixWorld(true);
      modeleGLB.traverse(o => { if(o !== modeleGLB && cfg.blocsNoms.test(o.name || '')){ for(let p = o.parent; p; p = p.parent) if(blocs.includes(p)) return; blocs.push(o); } });
      const mini = cfg.taille * 0.06;
      for(const o of blocs){ const c = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()), d = c.clone().sub(centre), L = d.length(); if(L < 1e-6) d.set(0, -mini, 0); else d.multiplyScalar(1.1 + mini / L);
        const a0 = o.parent.worldToLocal(c.clone()), a1 = o.parent.worldToLocal(c.clone().add(d)); o.userData.eclBase = o.position.clone(); o.userData.eclDir = a1.sub(a0); M.eclat.push(o); }
      M.blocsEclat = blocs.map(o => o.name);
      // v14.91 : zones de la cellule et réacteurs écartés selon des directions choisies (ailes vers l’extérieur, dérive vers le haut…), exprimées dans le repère d’origine
      if(cfg.regionsEcl){ modeleGLB.updateMatrixWorld(true); const R3 = new THREE.Matrix3().setFromMatrix4(modeleGLB.matrixWorld);
        const deplacer = (o, d) => { const cw = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()), dw = new THREE.Vector3(...d).applyMatrix3(R3);
          const a0 = o.parent.worldToLocal(cw.clone()), a1 = o.parent.worldToLocal(cw.clone().add(dw)); o.userData.eclBase = o.position.clone(); o.userData.eclDir = a1.sub(a0); if(!M.eclat.includes(o)) M.eclat.push(o); };
        for(const [mm, r] of zones) deplacer(mm, cfg.regionsEcl[r][1]);
        for(const o of M.eclat.slice()) if(cfg.regionsEcl[o.name] && cfg.regionsEcl[o.name][0] === null) deplacer(o, cfg.regionsEcl[o.name][1]);
        M.blocsEclat = M.blocsEclat.concat(zones.map(z => z[0].name)); } }
    else {
      // seule une pièce nommée qui est elle-même un maillage est gardée entière (la découper ferait perdre sa référence) ; un groupe garde ses morceaux comme enfants
      const proteges = new Set(); for(const id in M.pieces) for(const o of M.pieces[id]) if(o.isMesh) proteges.add(o);
      const aScinder = []; modeleGLB.traverse(o => { if(o.isMesh && !proteges.has(o) && !(o.children && o.children.length)) aScinder.push(o); });
      for(const o of aScinder){ let tourne = false; for(let p = o; p; p = p.parent) if(/rotor|helice|hélice|fan|soufflante|blade|pale|prop/i.test(p.name || '')) tourne = true; if(!tourne) scinderMorceaux(o); }
      modeleGLB.updateMatrixWorld(true); }
    // v14.84 : on écarte des blocs entiers, pas chaque maillage isolé : avant, les bandes de peinture, logos et cadres de hublots s’envolaient seuls.
    // Les grands maillages (fuselage, aile, dérive, réacteur, rotor…) forment les blocs ; chaque petit maillage suit le grand sur lequel il est posé.
    if(!cfg.blocsNoms && !cfg.regionsSeules){ const tous = []; modeleGLB.traverse(o => { if(o.isMesh) tous.push(o); });
      const diagT = new THREE.Box3().setFromObject(modeleGLB).getSize(new THREE.Vector3()).length() || 1;
      // « épaisseur » = deuxième plus grande dimension : une bande de peinture, un logo ou un hublot est long mais fin, ce n’est pas un bloc
      const info = tous.map(o => { const b = new THREE.Box3().setFromObject(o), z = b.getSize(new THREE.Vector3()), t = [z.x, z.y, z.z].sort((p, q) => q - p); return { o, b, c:b.getCenter(new THREE.Vector3()), d:z.length(), ep:t[1] }; });
      let grands = [];
      for(const [sd, se] of [[0.2, 0.05], [0.1, 0.04], [0.06, 0.03]]){ grands = info.filter(x => x.d >= sd * diagT && x.ep >= se * diagT); if(grands.length >= 4) break; }
      if(!grands.length) grands = info.slice();
      const marge = diagT * 0.03, hote = new Map(grands.map(g => [g, g]));
      // un bloc logé surtout dans le corps principal (la peinture qui entoure tout le fuselage, reliée à la dérive) reste avec le corps
      { const vol = b => { const z = b.getSize(new THREE.Vector3()); return Math.max(1e-9, z.x * z.y * z.z); }, corps = grands.reduce((a, b) => vol(b.b) > vol(a.b) ? b : a, grands[0]);
        for(const g of grands){ if(g === corps || g.ep > 0.2 * g.d) continue; const inter = corps.b.clone().expandByScalar(marge * 0.5).intersect(g.b); if(!inter.isEmpty() && vol(inter) > 0.5 * vol(g.b)) hote.set(g, corps); }
        grands = grands.filter(g => hote.get(g) === g); }
      for(const x of info){ if(hote.has(x)) continue; let h = null, vMax = 0;
        // la pièce avec laquelle le petit maillage se chevauche le plus (une bande qui longe le fuselage reste au fuselage, même s’il est en plusieurs morceaux)
        const xb = x.b.clone().expandByScalar(marge * 0.5);
        for(const g of grands){ const inter = g.b.clone().expandByScalar(marge * 0.5).intersect(xb); if(inter.isEmpty()) continue; const z = inter.getSize(new THREE.Vector3()), v = z.x * z.y * z.z; if(v > vMax){ vMax = v; h = g; } }
        if(!h){ let dMin = Infinity; for(const g of grands){ const dd = g.c.distanceTo(x.c); if(dd < dMin){ dMin = dd; h = g; } } } hote.set(x, h); }
      M.blocsEclat = grands.map(g => g.o.name);
      const mini = cfg.taille * 0.06, fort = grands.length < 8 ? 1.1 : 0.6, depl = new Map();
      // v14.91 : un lanceur debout s’éclate surtout en hauteur, étage par étage, à partir du sol : le premier étage ne s’enfonce plus dans le sol
      const haut = HAUTS.has(k), yBas = Math.min(...grands.map(g => g.c.y)), hT = new THREE.Box3().setFromObject(modeleGLB).getSize(new THREE.Vector3()).y || 1;
      for(const g of grands){ const d = g.c.clone().sub(centre), L = d.length();
        if(haut){ d.x *= 0.6; d.z *= 0.6; d.y = (g.c.y - yBas) * 0.9 + (g.c.y > yBas + 1e-6 ? hT * 0.04 : 0); }
        else if(L < 1e-6) d.set(0, mini, 0); else d.multiplyScalar(fort + mini / L); depl.set(g, d); }
      for(const x of info){ let hh = hote.get(x); while(hote.get(hh) !== hh) hh = hote.get(hh); const d = depl.get(hh), a0 = x.o.parent.worldToLocal(x.c.clone()), a1 = x.o.parent.worldToLocal(x.c.clone().add(d));
        x.o.userData.eclBase = x.o.position.clone(); x.o.userData.eclDir = a1.sub(a0); M.eclat.push(x.o); }
      // un maillage enfant d’un autre maillage bougerait deux fois : on ne garde que les plus hauts
      const ens = new Set(M.eclat); M.eclat = M.eclat.filter(o => { for(let p = o.parent; p; p = p.parent) if(ens.has(p)) return false; return true; }); }
    if(!ECLATER_REEL) M.eclat = [];   // v15.03 : le modèle réaliste reste entier (la vue éclatée passe sur la maquette pédagogique)
    for(const id in M.pieces) for(const objet of M.pieces[id]) objet.userData.dir.set(0, 0, 0);   // les pièces nommées ne bougent plus en bloc
    // Rotors, hélices et soufflantes sont animés sur les vrais nœuds du GLB.
    // v14.91 : l’axe de rotation est la plus petite dimension du rotor (un disque est mince le long de son axe) : le rotor de queue, mince sur le côté,
    // tournait autour de l’axe de l’appareil et montait et descendait. Un disque translucide évoque les pales lancées, qu’on ne distingue plus.
    // v15.03 : chaque rotor tourne sur un pivot placé sur son vrai moyeu, autour de son vrai arbre (voir rotors-3d.js) ;
    // un disque translucide, centré sur le moyeu, évoque les pales lancées.
    M.tournants = []; M.disques = [];
    for(const r of preparerRotors(modeleGLB)){ const queue = /Tail_Rotor/.test(r.nom), rotor = /Rotor|Propeller/.test(r.nom);
      M.tournants.push({ o:r.pivot, v:queue ? 32 : rotor ? 16 : 9, axe:r.axe });
      if(rotor && r.rayon > 0){ const disque = new THREE.Mesh(new THREE.CircleGeometry(r.rayon, 48), new THREE.MeshBasicMaterial({ color:0x9aa4b2, transparent:true, opacity:0.1, depthWrite:false, side:THREE.DoubleSide }));
        disque.name = 'disque_rotor'; if(r.axe === 'y') disque.rotation.x = -Math.PI / 2; else if(r.axe === 'x') disque.rotation.y = Math.PI / 2;
        disque.raycast = () => {}; disque.castShadow = false; disque.userData = { disque:true }; r.pivot.add(disque); M.disques.push(disque); } }
    M.groupe = groupe;
    M.dist = Math.max(cfg.taille * 1.8, 24);
    M.ombre = cfg.taille * 0.45;
    M.cible = [0, centre.y, 0];
    M.cam = [cfg.taille * 0.45, centre.y + cfg.taille * 0.35, cfg.taille * 0.85];
    M.anim = { nom:T(k === 'avion' ? '▶ Vol de démonstration' : k === 'helico' ? '▶ Vol stationnaire' : '▶ Mouvement de présentation'), duree:8, depart:0,
      f:t => { groupe.position.y = k === 'avion' ? 0.35 * Math.sin(t * Math.PI * 2) : 0.65 * Math.sin(t * Math.PI * 2);
        groupe.rotation.z = k === 'avion' ? 0.025 * Math.sin(t * Math.PI * 2) : 0.012 * Math.sin(t * Math.PI * 2); } };
    scene.remove(ancien);
    ancien.traverse(o => { if(o.geometry) o.geometry.dispose(); });
    scene.add(groupe);
    finitionModele3D(groupe, rendu, { intensiteEnvironnement:1.45 });
    for(const d of M.disques) d.castShadow = d.receiveShadow = false;   // v14.91 : le disque des pales ne fait pas d’ombre
    groupe.updateMatrixWorld(true);
    appliquer(); poserEtiquettes(); placer(); cadrer();
    const intro = $('intro');
    if(intro) intro.textContent = T(cfg.texte) + ' ' + T(cfg.credits) + ' ' + T('Pour toutes les pièces, leurs fiches et l’animation pédagogique, choisis « Maquette pédagogique ».');   // v14.78 : texte propre au modèle affiché
    M.reel = true; $('bloc-coupe').style.display = 'none'; $('bloc-flux').style.display = 'none';   // v14.78 : coupe et flux n’existent que sur la maquette
    $('pieces').innerHTML = ''; for(const id in D.modeles[k].pieces){ if(!M.pieces[id]) continue; const b = document.createElement('button'); b.className = 'btn'; b.textContent = D.modeles[k].pieces[id].nom; b.dataset.p = id; b.onclick = () => choisir(id); $('pieces').appendChild(b); }
    const blocAnim = $('bloc-anim'); if(blocAnim) blocAnim.style.display = '';
    if($('anim')) $('anim').textContent = M.anim.nom;
    messageChargement(false);
  }, undefined, err => {
    if(modele === M){ M.groupe.visible = true; messageChargement(false); }
    console.warn('Modèle GLB indisponible, conservation de la maquette pédagogique de secours.', cfg.fichier, err);
  });
}

function charger(k){ if(quiz){ quiz.restants = []; setTimeout(quizQuestion, 900); }   // v15.38 : nouveau modèle, nouvelles questions
  messageChargement(false); if(modele){ scene.remove(modele.groupe); modele.groupe.traverse(o => { if(o.geometry) o.geometry.dispose(); }); }
  cle = k; choisi = null; modele = FAB[k](); scene.add(modele.groupe);
  finitionModele3D(modele.groupe, rendu, { intensiteEnvironnement:1.15 });
  const aCouper = []; modele.groupe.traverse(o => { if(o.isMesh && o.geometry.userData.coupe) aCouper.push(o); if(o.isMesh && !o.userData.flamme){ o.castShadow = true; o.receiveShadow = true; } });
  for(const o of aCouper){ const c = new THREE.Mesh(o.geometry.userData.coupe, physique(LIVREE.coupe)); c.userData = { livree:'coupe', mat:o.userData.mat }; c.castShadow = true; o.add(c); }
  modele.groupe.updateMatrixWorld(true);
  { const t = new THREE.Vector3(...modele.cible), e = modele.ombre * 1.25, sc = sol.shadow.camera; sol.target.position.copy(t); sol.position.copy(t).add(new THREE.Vector3(0.35, 0.75, 0.75).multiplyScalar(modele.dist * 0.6));
    sc.left = sc.bottom = -e; sc.right = sc.top = e; sc.near = 0.1; sc.far = modele.dist * 1.5; sc.updateProjectionMatrix(); sol.shadow.normalBias = modele.dist / 500; sol.shadow.bias = -0.0008; }
  $('bloc-coupe').style.display = COUPABLE[k] ? '' : 'none'; if(ao) ao.updateGtaoMaterial({ radius:modele.dist / 120, distanceExponent:1.5, thickness:modele.dist / 200, scale:1 });
  quitterExamen(true);
  couche = false; $('couche').textContent = T('↔ Coucher à l’horizontale'); $('bloc-couche').style.display = HAUTS.has(k) ? '' : 'none';   // v14.39
  animEnCours = false; $('bloc-anim').style.display = modele.anim ? '' : 'none'; if(modele.anim){ $('anim').textContent = modele.anim.nom; animT = modele.anim.depart; modele.anim.f(animT, false); }
  studio = studioChoisi ?? false; ambiance();   // v14.46 : fond sombre par défaut (STUDIO_DEFAUT n’est plus utilisé que comme liste)
  ombreSol.scale.setScalar(modele.ombre); ombreSol.position.y = modele.dist / 3000; grille.position.y = modele.dist / 6000;   // v14.31 : plus de scintillement entre le sol et l’ombre
  cam.position.set(...modele.cam); ctl.target.set(...modele.cible); ctl.maxDistance = modele.dist; ctl.minDistance = modele.dist / 40; cam.near = modele.dist / 2000; cam.far = modele.dist * 12; cam.updateProjectionMatrix();
  document.querySelectorAll('#modeles button').forEach(b => b.classList.toggle('actif', b.dataset.m === k));
  const M = D.modeles[k]; $('intro').textContent = M.intro + (MODELES_REELS_ATELIER[k] && reelPour(k) && eclVise > 0 ? ' ' + T('Vue éclatée : c’est la maquette pédagogique, pièce par pièce, qui s’ouvre. Remets le curseur à 0 % pour revoir le modèle réaliste.') : ''); $('faits').innerHTML = '<ul>' + M.faits.map(f => '<li>' + f + '</li>').join('') + '</ul>';
  $('pieces').innerHTML = ''; for(const id in M.pieces){ if(!modele.pieces[id]) continue; const b = document.createElement('button'); b.className = 'btn'; b.textContent = M.pieces[id].nom; b.dataset.p = id; b.onclick = () => choisir(id); $('pieces').appendChild(b); }
  $('bloc-flux').style.display = modele.fluxPts ? '' : 'none'; if(modele.fluxPts) modele.fluxPts.visible = flux;
  $('info').style.display = 'none'; appliquer(); poserEtiquettes(); placer(); cadrer(); majBoutonReel(k); if(reelVisible(k)) chargerModeleReelAtelier(k, modele); }
// v14.58 : cadrage calculé sur le modèle réellement affiché (les modèles NASA arrivent après la version simplifiée) — centré dans la zone visible, en entier
let dernierCadre = null, vueImposee = false;
function cadrer(){ if(!modele || vueImposee) return; modele.groupe.updateMatrixWorld(true);
  const b = new THREE.Box3(); for(const id in modele.pieces) b.union(boitePiece(id)); if(b.isEmpty()) b.setFromObject(modele.groupe); if(b.isEmpty()) return;   // les pièces seules, sans le décor (rochers…)
  const c = b.getCenter(new THREE.Vector3()), dir = cam.position.clone().sub(ctl.target); if(dir.lengthSq() < 1e-9) dir.set(0.3, 0.25, 1); dir.normalize();
  const av = dir.clone().negate(), dr = new THREE.Vector3().crossVectors(av, new THREE.Vector3(0, 1, 0)).normalize(), ht = new THREE.Vector3().crossVectors(dr, av);
  const vis = innerWidth > 700 ? Math.max(200, innerWidth - 340) : innerWidth, tV = Math.tan(cam.fov * Math.PI / 360), tH = tV * vis / innerHeight;
  let d = 0; for(let k = 0; k < 8; k++){ const p = new THREE.Vector3(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z).sub(c);
    const x = Math.abs(p.dot(dr)), y = Math.abs(p.dot(ht)), z = p.dot(av); d = Math.max(d, x / tH - z, y / tV - z); }
  d = Math.max(d * 1.12, modele.dist / 30); ctl.maxDistance = Math.max(modele.dist, d * 1.8); ctl.minDistance = Math.min(ctl.minDistance, d / 20);
  ctl.target.copy(c); cam.position.copy(c).addScaledVector(dir, d); ctl.update(); dernierCadre = { t:ctl.target.clone(), p:cam.position.clone() }; }
// après l’arrivée d’un modèle NASA : on recadre, sauf si l’élève a déjà bougé la vue
function recadrerSiIntact(){ if(!dernierCadre || (cam.position.distanceTo(dernierCadre.p) < 1e-3 && ctl.target.distanceTo(dernierCadre.t) < 1e-3)) cadrer(); }
function choisir(id){ if(quiz && !quiz.montre){ quizRepondre(id); return; } choisi = id; if(examen && examen !== id){ examiner(id); return; } appliquer(); document.querySelectorAll('#pieces .btn').forEach(b => b.classList.toggle('actif', b.dataset.p === id));
  const d = D.modeles[cle].pieces[id], m = D.materiaux[d.mat];
  $('info-corps').innerHTML = '<b class="nom">' + d.nom + '</b><div class="type">' + D.modeles[cle].nom + '</div><p>' + d.role + '</p><table>' +
    '<tr><td>' + T('Matériau') + '</td><td><span class="pastille" style="background:#' + m.couleur.toString(16).padStart(6, '0') + '"></span>' + m.nom + '</td></tr>' +
    '<tr><td>' + T('Fabrication') + '</td><td>' + d.procede + '</td></tr><tr><td>' + T('Geste du prototypiste') + '</td><td>' + d.geste + '</td></tr></table>' +
    '<p class="note">' + m.note + '</p><p>💡 ' + d.savais + '</p>' + (examen === id ? '' : '<button class="btn" id="exam-btn" style="width:100%;margin-top:6px;font-weight:700">' + T('🔍 Examiner la pièce de près') + '</button>');
  const eb = $('exam-btn'); if(eb) eb.onclick = () => examiner(id);
  $('info').style.display = 'block'; }
// v15.38 : 🎯 quiz « trouve la pièce » — une pièce est demandée, on la touche sur le modèle.
// Erreur : on explique la confusion (jamais la personne), puis la bonne pièce s’affiche avec sa fiche.
let quiz = null;
function quizPieces(){ return Array.from(document.querySelectorAll('#pieces .btn')).map(b => b.dataset.p).filter(id => D.modeles[cle].pieces[id]); }
function quizMelanger(t){ for(let i = t.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; }
function quizScore(){ $('quiz-score').textContent = quiz ? T('Score :') + ' ' + quiz.score[0] + ' / ' + quiz.score[1] : ''; }
function quizQuestion(){ if(!quiz) return; const ids = quizPieces(); if(!ids.length) return; if(!quiz.restants.length) quiz.restants = quizMelanger(ids); quiz.attendu = quiz.restants.pop();
  $('info').style.display = 'none'; choisi = null; appliquer(); $('quiz-q').textContent = T('👉 Touche :') + ' ' + D.modeles[cle].pieces[quiz.attendu].nom; $('quiz-r').textContent = ''; quizScore(); }
function quizMontrer(id){ quiz.montre = true; choisir(id); quiz.montre = false; }
function quizRepondre(id){ if(!quiz.attendu) return; const a = quiz.attendu, P = D.modeles[cle].pieces; quiz.score[1]++; quiz.attendu = null;
  if(id === a){ quiz.score[0]++; $('quiz-r').textContent = T('✅ Exact :') + ' ' + P[a].nom + '.'; quizMontrer(a); setTimeout(quizQuestion, 1800); }
  else { $('quiz-r').textContent = T('😅 Presque : ça, c’est') + ' ' + P[id].nom + '. ' + P[id].role + ' ' + T('La pièce demandée,') + ' ' + P[a].nom + T(', est affichée maintenant.'); quizMontrer(a); setTimeout(quizQuestion, 4200); }
  quizScore(); }
function basculerQuiz(){ quiz = quiz ? null : { score:[0, 0], restants:[], attendu:null, montre:false };
  $('quiz-btn').textContent = T(quiz ? '⏹️ Arrêter le quiz' : '🎯 Lancer le quiz : trouve la pièce'); $('quiz-btn').classList.toggle('actif', !!quiz);
  $('pieces').style.display = quiz ? 'none' : '';
  if(quiz){ noms = false; $('noms').checked = false; montrerNoms(); quizQuestion(); } else { $('quiz-q').textContent = ''; $('quiz-r').textContent = ''; quizScore(); } }
$('quiz-btn').addEventListener('click', basculerQuiz);
window.QUIZ_3D = { etat:() => quiz, attendu:() => quiz && quiz.attendu, cles:() => quizPieces(), repondre:id => choisir(id) };   // v15.38 : pour les tests navigateur
function placer(){ for(const o of modele.eclat || []){ const u = o.userData; o.position.copy(u.eclBase).addScaledVector(u.eclDir, ecl); if(u.off) o.position.add(u.off); if(u.exam) o.position.add(u.exam); }   // v14.82 : modèle réaliste
  for(const id in modele.pieces) for(const o of modele.pieces[id]){ const u = o.userData; if(!u.base || u.eclDir) continue; o.position.copy(u.base).addScaledVector(u.dir, ecl); if(u.off) o.position.add(u.off); if(u.exam) o.position.add(u.exam); } auSol(); }
// v14.50 : en vue éclatée, aucune pièce ne passe sous le sol — l’ensemble monte juste ce qu’il faut, et la caméra suit
function auSol(){ const g = modele && modele.groupe; if(!g) return; if(g.userData.y0 === undefined) g.userData.y0 = g.position.y;
  const avant = g.position.y; g.position.y = g.userData.y0;
  if(ecl > 0.001){ g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g), sol = dalle.position.y + modele.dist * 0.002; if(!b.isEmpty() && b.min.y < sol) g.position.y += sol - b.min.y; }
  const dy = g.position.y - avant; if(Math.abs(dy) > 1e-6 && !volCam){ ctl.target.y += dy; cam.position.y += dy; if(dernierCadre){ dernierCadre.t.y += dy; dernierCadre.p.y += dy; } } }   // v14.83 : ce déplacement automatique ne compte pas comme un geste de l’élève
// ----- examen d’une pièce : elle sort de l’ensemble, le reste devient transparent, on la coupe de 0 à 100 % -----
function boitePiece(id){ const b = new THREE.Box3(); for(const o of modele.pieces[id] || []){ o.updateMatrixWorld(true); b.union(new THREE.Box3().setFromObject(o)); } return b; }
function examiner(id){ quitterExamen(true); examen = id; choisi = id; coupeEx = 0; $('coupe-ex').value = 0; $('coupe-ex-txt').textContent = '0 %';
  const tout = new THREE.Box3().setFromObject(modele.groupe), b0 = boitePiece(id), haut = (tout.max.y - b0.min.y) + (b0.max.y - b0.min.y) * 0.4 + modele.dist * 0.02;
  const lift = new THREE.Vector3(0, Math.max(0, haut), 0); for(const o of modele.pieces[id]) o.userData.exam = lift.clone(); placer(); modele.groupe.updateMatrixWorld(true);
  boiteEx.copy(boitePiece(id)); const c = boiteEx.getCenter(new THREE.Vector3()), r = Math.max(0.3, boiteEx.getSize(new THREE.Vector3()).length() / 2);
  const dir = cam.position.clone().sub(ctl.target).normalize(); ctl.minDistance = r * 0.3; volCam = { t0:performance.now(), c0:ctl.target.clone(), p0:cam.position.clone(), c1:c, p1:c.clone().add(dir.multiplyScalar(r * 2.6)) };
  $('bloc-examen').style.display = ''; $('ex-nom').textContent = D.modeles[cle].pieces[id].nom; appliquer(); choisir(id); }
function quitterExamen(silence){ if(!examen) return; for(const o of modele.pieces[examen] || []) delete o.userData.exam; examen = null; coupeEx = 0; placer(); appliquer();
  $('bloc-examen').style.display = 'none'; ctl.minDistance = modele.dist / 40;
  if(!silence){ volCam = { t0:performance.now(), c0:ctl.target.clone(), p0:cam.position.clone(), c1:new THREE.Vector3(...modele.cible), p1:new THREE.Vector3(...modele.cam) }; if(choisi) choisir(choisi); } }
function majCoupeEx(){ const z0 = boiteEx.min.z, z1 = boiteEx.max.z; PLANEX.constant = z1 - (z1 - z0) * coupeEx / 100; }
// ----- zoom de 0 à 100 % (comme l’atlas du corps humain) -----
const zVal = $('zoom-val'), zPct = $('zoom-pct'); let zTouche = false;
const zLog = () => [Math.log(ctl.maxDistance), Math.log(ctl.minDistance)];
function pctDe(d){ const [a, b] = zLog(); return Math.max(0, Math.min(100, Math.round(100 * (a - Math.log(d)) / (a - b)))); }
function zoomA(p){ p = Math.max(0, Math.min(100, p)); const [a, b] = zLog(), d = Math.exp(a - (a - b) * p / 100); volCam = null;
  const dir = cam.position.clone().sub(ctl.target); if(dir.length() < 1e-6) dir.set(0, 0, 1); cam.position.copy(ctl.target).add(dir.normalize().multiplyScalar(d)); ctl.update(); zVal.value = String(Math.round(p)); zPct.textContent = Math.round(p) + ' %'; }
zVal.addEventListener('input', () => zoomA(+zVal.value)); zVal.addEventListener('pointerdown', () => zTouche = true); addEventListener('pointerup', () => zTouche = false);
$('zoom-plus').onclick = () => zoomA(+zVal.value + 10); $('zoom-moins').onclick = () => zoomA(+zVal.value - 10);
deplacement3D({ cam, ctl, ancre:$('zoom'), onRecentrer:() => { if(examen || couche) return false; vueImposee = false; cadrer(); return true; } });   // v14.56 : déplacer la vue sans toucher au modèle
function majZoom(){ if(zCible !== null){ const c = pctF(cam.position.distanceTo(ctl.target)), s = zCible - c; if(Math.abs(s) < 0.4){ zoomA(zCible); zCible = null; } else zoomA(c + Math.max(-1.2, Math.min(1.2, s))); return; } if(zTouche) return; const p = pctDe(cam.position.distanceTo(ctl.target)); if(String(p) !== zVal.value){ zVal.value = String(Math.round(p)); zPct.textContent = Math.round(p) + ' %'; } }
// v14.33 : molette de la souris maîtrisée — chaque cran avance d’environ 4 %, en douceur, même avec une molette libre ou un pavé tactile
let zCible = null; const pctF = d => { const [a, b] = zLog(); return Math.max(0, Math.min(100, 100 * (a - Math.log(d)) / (a - b))); };
addEventListener('wheel', e => { if(e.target !== rendu.domElement) return; e.preventDefault(); e.stopImmediatePropagation();
  const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY, pas = Math.max(-4, Math.min(4, d * 0.04));
  zCible = Math.max(0, Math.min(100, (zCible ?? pctF(cam.position.distanceTo(ctl.target))) - pas)); }, { capture:true, passive:false });
$('coupe-ex').addEventListener('input', e => { const avant = coupeEx; coupeEx = +e.target.value; $('coupe-ex-txt').textContent = coupeEx + ' %'; majCoupeEx(); if((avant > 0) !== (coupeEx > 0)) appliquer(); });
$('quitter-ex').onclick = () => quitterExamen(false);
const ray = new THREE.Raycaster(), souris = new THREE.Vector2(); let appui = null;
rendu.domElement.addEventListener('pointerdown', e => appui = [e.clientX, e.clientY]);
let survolT = 0; rendu.domElement.addEventListener('pointermove', e => { const t = performance.now(); if(t - survolT < 60 || e.pointerType === 'touch') return; survolT = t;
  souris.set(e.clientX / innerWidth * 2 - 1, -e.clientY / innerHeight * 2 + 1); ray.setFromCamera(souris, cam);
  const h = ray.intersectObjects(modele.groupe.children, true).find(i => i.object.isMesh && !i.object.userData.flamme && trouverPiece(i.object)), s = $('survol');
  if(h){ s.textContent = quiz ? '❓' : D.modeles[cle].pieces[trouverPiece(h.object)].nom; s.style.display = 'block'; s.style.left = (e.clientX + 14) + 'px'; s.style.top = (e.clientY + 12) + 'px'; rendu.domElement.style.cursor = 'pointer'; }
  else { s.style.display = 'none'; rendu.domElement.style.cursor = ''; } });
rendu.domElement.addEventListener('pointerup', e => { if(!appui || Math.hypot(e.clientX - appui[0], e.clientY - appui[1]) > 5) return;
  souris.set(e.clientX / innerWidth * 2 - 1, -e.clientY / innerHeight * 2 + 1); ray.setFromCamera(souris, cam);
  const h = ray.intersectObjects(modele.groupe.children, true).find(i => i.object.isMesh && !i.object.userData.flamme && trouverPiece(i.object));
  if(h) choisir(trouverPiece(h.object)); });
$('reel') && $('reel').addEventListener('click', () => { const c = MODELES_REELS_ATELIER[cle];
  if(reelPour(cle) && eclVise > 0){ eclVise = ecl = 0; $('eclate').value = 0; $('ecl-txt').textContent = '0 %'; vueImposee = false; charger(cle); return; }   // v15.03
  if(c && c.maquetteParDefaut){ try{ localStorage.setItem('atelier3d-reel-' + cle, reelPour(cle) ? '0' : '1'); }catch(e){} }
  else { reelAtelier = !reelAtelier; try{ localStorage.setItem('atelier3d-reel', reelAtelier ? '1' : '0'); }catch(e){} }
  vueImposee = false; charger(cle); });   // v14.78
$('modeles').addEventListener('click', e => { const b = e.target.closest('button'); if(b){ vueImposee = false; charger(b.dataset.m); } });
$('eclate').addEventListener('input', e => { const avant = MODELES_REELS_ATELIER[cle] ? reelVisible(cle) : null; eclVise = e.target.value / 100; $('ecl-txt').textContent = e.target.value + ' %';
  if(avant !== null && avant !== reelVisible(cle)){ ecl = eclVise; charger(cle); } });   // v15.03 : réaliste ⇄ maquette selon la vue éclatée
// v14.83 : en relâchant le curseur, la vue se recadre pour montrer toutes les pièces écartées (sauf si l’élève a déjà déplacé la vue)
$('eclate').addEventListener('change', () => { const t0 = performance.now(), attendre = () => { if(Math.abs(ecl - eclVise) > 0.01 && performance.now() - t0 < 3000) return requestAnimationFrame(attendre); placer(); recadrerSiIntact(); }; attendre(); });
$('mats').addEventListener('change', e => { modeMat = e.target.checked; appliquer(); });
$('noms').addEventListener('change', e => { noms = e.target.checked; montrerNoms(); });
$('rot').addEventListener('change', e => rotation = e.target.checked);
// v14.39 : basculer un engin haut (lanceur, capsule) à l’horizontale pour le voir en entier, de gauche à droite
const HAUTS = new Set(['lanceur', 'reutilisable', 'capsule']); let couche = false, debout = null;
function coucher(oui){ if(!modele) return; const G = modele.groupe;
  if(oui && !couche){ debout = { y:G.position.y, cam:cam.position.clone(), cible:ctl.target.clone() }; G.rotation.z = 0; G.position.x = 0; G.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(G), H = b.max.y - b.min.y;
    G.rotation.z = -Math.PI / 2; G.position.set(0, 0, 0); G.updateMatrixWorld(true);
    const b2 = new THREE.Box3().setFromObject(G); G.position.y = -b2.min.y + H / 400; G.position.x = -(b2.min.x + b2.max.x) / 2; G.userData.y0 = G.position.y; G.updateMatrixWorld(true);   // posé sur le sol, centré (v14.91 : y0 suit, sinon auSol le renfonçait à moitié dans le sol)
    const b3 = new THREE.Box3().setFromObject(G), c = b3.getCenter(new THREE.Vector3()), t3 = b3.getSize(new THREE.Vector3()); const H2 = Math.max(H, t3.y * 1.6); ctl.target.copy(c); ctl.maxDistance = Math.max(modele.dist, H2 * 2); cam.position.set(c.x + H2 * 0.12, c.y + H2 * 0.2, c.z + H2 * 1.5); }
  else if(!oui && couche){ G.rotation.z = 0; G.position.set(0, debout.y, 0); G.userData.y0 = debout.y; ctl.maxDistance = modele.dist; cam.position.copy(debout.cam); ctl.target.copy(debout.cible); }
  couche = oui; ctl.update(); $('couche').textContent = T(couche ? '↕ Remettre debout' : '↔ Coucher à l’horizontale'); }
$('couche').addEventListener('click', () => coucher(!couche));
$('anim').addEventListener('click', () => { if(!modele.anim) return; coucher(false); animT = 0; animEnCours = true; $('anim').textContent = T('⏳ En cours…'); });
$('coupe').addEventListener('change', e => { coupe = e.target.checked; appliquer(); });
$('studio').addEventListener('change', e => { studio = studioChoisi = e.target.checked; try{ localStorage.setItem('atelier3d-studio', studio ? '1' : '0'); }catch(err){} ambiance(); });
$('flux').addEventListener('change', e => { flux = e.target.checked; if(modele.fluxPts) modele.fluxPts.visible = flux; });
$('fermer').onclick = () => { $('info').style.display = 'none'; choisi = null; appliquer(); document.querySelectorAll('#pieces .btn').forEach(b => b.classList.remove('actif')); };
$('plier').onclick = () => $('panneau').classList.toggle('replie');
let composeur = null, ao = null;
if(!mobile && new URLSearchParams(location.search).get('ao') !== '0'){ composeur = new EffectComposer(rendu, new THREE.WebGLRenderTarget(innerWidth * rendu.getPixelRatio(), innerHeight * rendu.getPixelRatio(), { type:THREE.HalfFloatType, samples:4 }));   /* v14.38 : anticrénelage matériel (MSAA ×4) dans les passes d’effets : contours nets */ rendu.shadowMap.autoUpdate = false;   /* v14.31 : l’ombre n’est calculée qu’une fois par image, pas pendant la passe d’occlusion (sinon carré gris au sol) */ composeur.addPass(new RenderPass(scene, cam)); ao = new GTAOPass(scene, cam, innerWidth * rendu.getPixelRatio(), innerHeight * rendu.getPixelRatio()); ao.blendIntensity = 0.85; aoDemiDefinition(ao); composeur.addPass(ao);
  { const r0 = ao.render.bind(ao), caches = []; ao.render = (...a) => { caches.length = 0; scene.traverse(o => { if((o.isPoints || o.isSprite) && o.visible){ caches.push(o); o.visible = false; } }); const fond = scene.background; scene.background = null; r0(...a); scene.background = fond; for(const o of caches) o.visible = true; }; }   // v14.31 : les particules du flux n’entrent pas dans l’occlusion (plus de carré gris sous le modèle) ; v14.46 : ni le fond en dégradé (il laissait un rectangle sombre sous le modèle)
  composeur.addPass(new SMAAPass(innerWidth * rendu.getPixelRatio(), innerHeight * rendu.getPixelRatio())); composeur.addPass(new OutputPass()); }
// v14.46 : qualité adaptative — si l’appareil peine, la définition baisse d’un cran ; au plus bas, l’occlusion ambiante s’éteint
const qa = qualiteAuto({ max:rendu.getPixelRatio(), min:mobile ? 0.75 : 1, lire:() => rendu.getPixelRatio(),
  ecrire:r => { rendu.setPixelRatio(r); rendu.setSize(innerWidth, innerHeight); if(composeur){ composeur.setPixelRatio(r); composeur.setSize(innerWidth, innerHeight); } },
  surBas:() => { if(ao) ao.enabled = false; } });
let tourOmbre = 0;   // v14.46 : l’ombre portée est recalculée une image sur deux (une sur quatre si l’appareil peine)
function decaler(){ if(innerWidth > 700) cam.setViewOffset(innerWidth, innerHeight, -170, 0, innerWidth, innerHeight); else cam.clearViewOffset(); cam.updateProjectionMatrix(); }
addEventListener('resize', () => { cam.aspect = innerWidth / innerHeight; decaler(); rendu.setSize(innerWidth, innerHeight); if(composeur) composeur.setSize(innerWidth, innerHeight); etiq.setSize(innerWidth, innerHeight); });

// ---------- démarrage ----------
const prm = new URLSearchParams(location.search), m0 = prm.get('m'); const e0 = +prm.get('e');
if(e0 > 0 && e0 <= 100){ eclVise = ecl = e0 / 100; $('eclate').value = e0; $('ecl-txt').textContent = e0 + ' %'; }
if(prm.get('mat') === '1'){ modeMat = true; $('mats').checked = true; }
if(prm.get('noms') === '1'){ noms = true; $('noms').checked = true; }
if(prm.get('coupe') === '1'){ coupe = true; $('coupe').checked = true; }
if(prm.get('studio') === '0' || prm.get('studio') === '1'){ studio = studioChoisi = prm.get('studio') === '1'; ambiance(); }
decaler(); charger(FAB[m0] ? m0 : 'avion');
if(prm.get('p') && D.modeles[cle].pieces[prm.get('p')]) choisir(prm.get('p'));
{ const v = (prm.get('vue') || '').split(',').map(Number); if(v.length === 6 && v.every(Number.isFinite)){ cam.position.set(v[0], v[1], v[2]); ctl.target.set(v[3], v[4], v[5]); ctl.update(); vueImposee = true; } }   // vue imposée (liens de cours, captures)
if(prm.get('ex') && D.modeles[cle].pieces[prm.get('ex')]){ examiner(prm.get('ex')); volCam && (volCam.t0 = -1e9); const c = +prm.get('cx') || 0; if(c){ coupeEx = c; $('coupe-ex').value = c; $('coupe-ex-txt').textContent = c + ' %'; majCoupeEx(); appliquer(); } }
if(prm.get('t') && modele.anim){ animT = Math.max(0, Math.min(1, +prm.get('t'))); modele.anim.f(animT, true); placer(); }
let t0 = performance.now();
function boucle(t){ const dt = Math.min(0.05, (t - t0) / 1000); t0 = t; qa.tic();
  if(Math.abs(eclVise - ecl) > 0.001){ ecl += (eclVise - ecl) * Math.min(1, dt * 6); placer(); }
  if(volCam){ const k = Math.min(1, (performance.now() - volCam.t0) / 900), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; ctl.target.lerpVectors(volCam.c0, volCam.c1, e); cam.position.lerpVectors(volCam.p0, volCam.p1, e); if(k >= 1) volCam = null; }
  for(const d of modele.disques || []) d.visible = rotation;   // v14.91
  if(rotation) for(const r of modele.tournants) r.o.rotation[r.axe || 'x'] += dt * r.v * (modele.vRot ?? 1);   // v14.35 : vitesse réglée par les animations (démarrage, décollage)
  if(modele.clignote) modele.clignote(t / 1000);
  if(flux && modele.maj) modele.maj(dt);
  if(animEnCours && modele.anim){ animT = Math.min(1, animT + dt / modele.anim.duree); const s0 = modele.suivi || 0; modele.anim.f(animT, animT < 1); placer();
    const dS = (modele.suivi || 0) - s0; if(dS){ ctl.target.y += dS; cam.position.y += dS; } if(animT >= 1){ animEnCours = false; modele.anim.f(1, false); placer(); $('anim').textContent = modele.anim.nom; } }
  ctl.update(); majZoom(); if(composeur){ if(++tourOmbre % (qa.bas ? 4 : 2) === 1) rendu.shadowMap.needsUpdate = true; composeur.render(); } else rendu.render(scene, cam); etiq.render(scene, cam); if(++tourDeclutter % 6 === 0) declutter(); requestAnimationFrame(boucle); }
// v14.39 : les noms des pièces ne se chevauchent plus — une étiquette qui en recouvre une autre est décalée vers le bas
let tourDeclutter = 0;
function declutter(){ const els = etiquettes.map(l => l.element).filter(e => e.style.display !== 'none' && e.offsetParent !== null); if(els.length < 2) return;
  const r = els.map(e => { const b = e.getBoundingClientRect(), d = parseFloat(e.style.marginTop) || 0; return { e, x0:b.left, x1:b.right, y0:b.top - d, h:b.height }; }).sort((a, b) => a.y0 - b.y0);
  const poses = []; for(const o of r){ let y = o.y0; for(let k = 0; k < 8; k++){ const g = poses.find(p => p.x0 < o.x1 + 2 && o.x0 < p.x1 + 2 && p.y < y + o.h && y < p.y + p.h); if(!g) break; y = g.y + g.h + 2; }
    poses.push({ x0:o.x0, x1:o.x1, y, h:o.h }); o.e.style.marginTop = (y - o.y0) + 'px'; } }
$('chargement').remove(); requestAnimationFrame(boucle); window.__pret = true;
window.__atelierEclat = () => modele && [(modele.eclat || []).length, modele.blocsEclat];   // v14.84 : aide au diagnostic de la vue éclatée (lecture seule)
