// Ami des mots — v14.26 et v14.27 : atelier du prototypiste en 3D. Six modèles génériques construits entièrement en code : avion de ligne,
// turboréacteur double flux en coupe, moteur Open Fan, lanceur spatial (v14.26), hélicoptère et avion à hydrogène (v14.27). Vue éclatée, matériaux, flux d’air, fiches.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {CSS2DRenderer, CSS2DObject} from 'three/addons/renderers/CSS2DRenderer.js';
const D = window.ATELIER3D, $ = id => document.getElementById(id);
const mobile = matchMedia('(max-width:700px)').matches;

// ---------- scène ----------
const rendu = new THREE.WebGLRenderer({ antialias:true }); rendu.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2)); rendu.setSize(innerWidth, innerHeight);
rendu.toneMapping = THREE.ACESFilmicToneMapping; rendu.toneMappingExposure = 1.05; $('scene').appendChild(rendu.domElement);
const etiq = new CSS2DRenderer(); etiq.setSize(innerWidth, innerHeight); Object.assign(etiq.domElement.style, { position:'fixed', inset:'0', pointerEvents:'none' }); document.body.appendChild(etiq.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x10141c);
const pm = new THREE.PMREMGenerator(rendu); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
const cam = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 2000);
const ctl = new OrbitControls(cam, rendu.domElement); ctl.enableDamping = true; ctl.dampingFactor = 0.08;
scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x2a2420, 0.6));
const sol = new THREE.DirectionalLight(0xffffff, 1.6); sol.position.set(30, 50, 40); scene.add(sol);
const contre = new THREE.DirectionalLight(0x9fc0ff, 0.6); contre.position.set(-40, 20, -30); scene.add(contre);
// sol d’atelier : dalle grise, quadrillage, ombre douce
const dalle = new THREE.Mesh(new THREE.CircleGeometry(400, 64), new THREE.MeshStandardMaterial({ color:0x2a2f38, roughness:0.85, metalness:0.05 })); dalle.rotation.x = -Math.PI / 2; scene.add(dalle);
const grille = new THREE.GridHelper(400, 160, 0x46506a, 0x343b4c); grille.material.transparent = true; grille.material.opacity = 0.35; scene.add(grille);
function ombre(){ const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map:new THREE.CanvasTexture(c), transparent:true, depthWrite:false })); m.rotation.x = -Math.PI / 2; return m; }
const ombreSol = ombre(); scene.add(ombreSol);

// ---------- géométries ----------
// révolution autour de l’axe X : points [x, r]
function revol(pts, seg = 64, phi0 = 0, phiL = Math.PI * 2){ const g = new THREE.LatheGeometry(pts.map(([x, r]) => new THREE.Vector2(Math.max(r, 0.0001), x)), seg, phi0, phiL); g.rotateZ(-Math.PI / 2); g.computeVertexNormals(); return g; }
// coque épaisse : profil extérieur aller, profil intérieur retour
function coque(ext, int, seg, phi0, phiL){ return revol([...ext, ...int.slice().reverse(), ext[0]], seg, phi0, phiL); }
// épaisseur d’un profil d’aile NACA symétrique
const naca = (u, tc) => 5 * tc * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u ** 3 - 0.1036 * u ** 4);
// aile par sections : origine au bord d’attaque d’emplanture, corde vers -x, envergure vers ±z
function aile(o){ const { c0, c1, b, fl = 0, dh = 0, tc = 0.12, u0 = 0, u1 = 1, t0 = 0, t1 = 1, cote = 1, cambrure = 0.015, nS = 10, nU = 14 } = o;
  const pos = [], idx = [], prof = [];
  for(let k = 0; k <= nU; k++){ const s = k / nU; prof.push(u0 + (u1 - u0) * (0.5 - 0.5 * Math.cos(Math.PI * s))); }
  const N = prof.length * 2;
  for(let i = 0; i <= nS; i++){ const t = t0 + (t1 - t0) * i / nS, c = c0 + (c1 - c0) * t, xl = -fl * b * t, y0 = dh * b * t, z = cote * b * t;
    for(let k = 0; k < prof.length; k++){ const u = prof[k], yc = cambrure * 4 * u * (1 - u) * c; pos.push(xl - u * c, y0 + yc + naca(u, tc) * c, z); }
    for(let k = prof.length - 1; k >= 0; k--){ const u = prof[k], yc = cambrure * 4 * u * (1 - u) * c; pos.push(xl - u * c, y0 + yc - naca(u, tc) * c, z); } }
  const f = (a, bb, cc) => cote > 0 ? idx.push(a, bb, cc) : idx.push(a, cc, bb);
  for(let i = 0; i < nS; i++) for(let k = 0; k < N; k++){ const a = i * N + k, bb = i * N + (k + 1) % N, cc = (i + 1) * N + k, d = (i + 1) * N + (k + 1) % N; f(a, cc, bb); f(bb, cc, d); }
  for(const [i, s] of [[0, -1], [nS, 1]]){ const base = pos.length / 3; let cx = 0, cy = 0, cz = 0; for(let k = 0; k < N; k++){ cx += pos[(i * N + k) * 3]; cy += pos[(i * N + k) * 3 + 1]; cz += pos[(i * N + k) * 3 + 2]; }
    pos.push(cx / N, cy / N, cz / N); for(let k = 0; k < N; k++){ const a = i * N + k, bb = i * N + (k + 1) % N; s < 0 ? f(base, bb, a) : f(base, a, bb); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
// aube vrillée : boîte découpée le long du rayon, vrillée de a0 (pied) à a1 (tête), flèche optionnelle
function aube({ r0, r1, corde, corde1 = corde, ep = 0.04, a0, a1, fleche = 0, tangente = 0, nR = 10 }){
  const g = new THREE.BoxGeometry(corde, r1 - r0, ep, 1, nR, 1), p = g.attributes.position;
  for(let i = 0; i < p.count; i++){ let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const t = (y + (r1 - r0) / 2) / (r1 - r0), c = (corde + (corde1 - corde) * t) / corde;
    x *= c; const a = a0 + (a1 - a0) * t, ca = Math.cos(a), sa = Math.sin(a), xr = x * ca - z * sa, zr = x * sa + z * ca;
    p.setXYZ(i, xr - fleche * t * t, r0 + t * (r1 - r0), zr + tangente * t * t); }
  g.computeVertexNormals(); return g; }   // aube dressée selon +y, corde selon x (axe moteur)

// ---------- matériaux ----------
const LIVREE = {
  blanc:{ color:0xf2f4f7, roughness:0.35, metalness:0.05, clearcoat:0.6, clearcoatRoughness:0.25 },
  gris:{ color:0xb9c0ca, roughness:0.45, metalness:0.35 },
  grisFonce:{ color:0x5d6672, roughness:0.5, metalness:0.4 },
  bleu:{ color:0x1d3f7a, roughness:0.35, metalness:0.1, clearcoat:0.6 },
  noir:{ color:0x15181d, roughness:0.4, metalness:0.2 },
  metal:{ color:0xc8ccd2, roughness:0.28, metalness:0.95 },
  titane:{ color:0x9a948a, roughness:0.32, metalness:0.9 },
  or:{ color:0xc9a15a, roughness:0.3, metalness:0.95 },
  chaud:{ color:0x8a5a3a, roughness:0.35, metalness:0.8, emissive:0x5a1a00, emissiveIntensity:0.6 },
  ceram:{ color:0xe2d8c4, roughness:0.6, metalness:0.05 },
  vitre:{ color:0x0e1a28, roughness:0.08, metalness:0.6 },
  pneu:{ color:0x111214, roughness:0.85, metalness:0 },
  feuille:{ color:0xd9a441, roughness:0.35, metalness:1 },
  panneau:{ color:0x1b2c5c, roughness:0.25, metalness:0.6 }
};
const physique = o => new THREE.MeshPhysicalMaterial(o);

// ---------- modèle : pièces = groupes de maillages, chaque maillage a sa direction d’éclatement ----------
let modele = null, cle = 'avion', ecl = 0, eclVise = 0, modeMat = false, rotation = true, flux = true, choisi = null, noms = false;
function nouveau(){ return { groupe:new THREE.Group(), pieces:{}, tournants:[], fluxPts:null, maj:null }; }
function poser(M, id, geo, livree, mat, dir = [0, 0, 0], pos = null, rot = null){
  const m = new THREE.Mesh(geo, physique(LIVREE[livree])); m.userData = { piece:id, livree, mat, base:new THREE.Vector3(), dir:new THREE.Vector3(...dir) };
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
    return poser(M, id, g, livree, D.modeles.avion.pieces[id].mat, dir); }
  troncon('radome', 28.6, 30, 'gris', [6, 0, 0], 10); troncon('poste', 22, 28.6, 'blanc', [3.5, 0.4, 0]); troncon('fus_av', 5, 22, 'blanc', [1.6, 0.4, 0]);
  troncon('fus_c', -12, 5, 'blanc', [0, 0, 0]); troncon('fus_ar', -22, -12, 'blanc', [-2.6, 0.5, 0]); troncon('cone', -30, -22, 'blanc', [-5.5, 0.8, 0], 14);
  // bande bleue décorative et pare-brise
  { const pts = []; for(let x = 25.4; x <= 27.4; x += 0.25) pts.push([x, rayon(x) + 0.03]); const g = revol(pts, 32, Math.PI * 1.5 - 0.95, 1.9); poser(M, 'poste', g, 'vitre', 'acryl', [3.5, 0.4, 0]); }
  // hublots : instances posées sur la surface, rattachées à chaque tronçon
  for(const [id, xa, xb, dir] of [['fus_av', 6, 21.5, [1.6, 0.4, 0]], ['fus_c', -11.5, 4.5, [0, 0, 0]], ['fus_ar', -19, -12.3, [-2.6, 0.5, 0]]]){
    const n = Math.floor((xb - xa) / 0.95), im = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.15, 0.22, 4, 8), physique(LIVREE.vitre), n * 2), o = new THREE.Object3D();
    let k = 0; for(let i = 0; i < n; i++){ const x = xa + i * 0.95; for(const s of [1, -1]){ const r = rayon(x), a = 0.36; o.position.set(x, r * Math.sin(a) + montee(x), s * r * Math.cos(a)); o.rotation.set(0, 0, 0); o.lookAt(x, montee(x) + r * Math.sin(a) * 2, s * r * Math.cos(a) * 2); o.updateMatrix(); im.setMatrixAt(k++, o.matrix); } }
    im.userData = { piece:'hublots', livree:'vitre', mat:'acryl', base:new THREE.Vector3(), dir:new THREE.Vector3(...dir) }; (M.pieces.hublots ||= []).push(im); M.groupe.add(im); }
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
  { const m = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.2, 0.35), physique(LIVREE.gris)); m.userData = { piece:'corps', livree:'gris', mat:'titane', base:new THREE.Vector3(-1.6, 1.75, 0), dir:new THREE.Vector3(0, 3, 0) }; m.position.copy(m.userData.base); M.pieces.corps.push(m); M.groupe.add(m); }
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
  poser(M, 'moteur_l', revol([[0, 0.5], [-0.8, 0.7], [-2.4, 1.25], [-3.2, 1.55]], 48).rotateZ(Math.PI / 2), 'chaud', 'nickel', [0, -4, 0], [0, 4, 0]);
  { const g = revol([[0, R], [27, R]], 72).rotateZ(Math.PI / 2); g.translate(0, 0, 0); poser(M, 'principal', g, 'blanc', 'alu', [0, 0, 0], [0, 4.2, 0]);
    const fond = new THREE.Mesh(new THREE.CircleGeometry(R, 48), physique(LIVREE.grisFonce)); fond.rotation.x = Math.PI / 2; fond.position.set(0, 4.2, 0); fond.userData = { piece:'principal', livree:'grisFonce', mat:'alu', base:new THREE.Vector3(0, 4.2, 0), dir:new THREE.Vector3() }; M.pieces.principal.push(fond); M.groupe.add(fond);
    poser(M, 'principal', revol([[0, R + 0.02], [1.2, R + 0.02]], 72).rotateZ(Math.PI / 2), 'bleu', 'alu', [0, 0, 0], [0, 26, 0]); }
  poser(M, 'inter', revol([[0, R], [3.2, R]], 72).rotateZ(Math.PI / 2), 'noir', 'cfrp', [0, 2.2, 0], [0, 31.2, 0]);
  { poser(M, 'etage_sup', revol([[0, R * 0.98], [7.5, R * 0.98]], 72).rotateZ(Math.PI / 2), 'blanc', 'alli', [0, 4.5, 0], [0, 34.4, 0]);
    poser(M, 'etage_sup', revol([[0, 0.25], [-0.5, 0.4], [-1.9, 0.85]], 32).rotateZ(Math.PI / 2), 'chaud', 'nickel', [0, 4.5, 0], [0, 34.4, 0]); }
  poser(M, 'adaptateur', revol([[0, R * 0.95], [1.4, 1.2]], 48).rotateZ(Math.PI / 2), 'noir', 'cfrp', [0, 7, 0], [0, 41.9, 0]);
  { const g = new THREE.Group(); g.position.set(0, 44.6, 0);
    const corps = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.6, 2.2), physique(LIVREE.feuille)); corps.userData = { livree:'feuille', mat:'alu' }; g.add(corps);
    for(const s of [1, -1]){ const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.4, 1.8), physique(LIVREE.panneau)); p.position.set(s * 1.16, 0, 0); p.userData = { livree:'panneau', mat:'alu' }; g.add(p); }
    const ant = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 12, 0, Math.PI * 2, 0, 1.0), physique(LIVREE.blanc)); ant.position.y = 0.95; ant.userData = { livree:'blanc', mat:'cfrp' }; g.add(ant);
    poserGroupe(M, 'charge', g, 'alu', [0, 9, 0]); }
  for(const [s, p0] of [[1, 0], [-1, Math.PI]]){ const pts = [[0, R + 0.02], [6, R + 0.02]]; for(let i = 1; i <= 14; i++){ const t = i / 14; pts.push([6 + t * 8.5, (R + 0.02) * Math.sqrt(1 - t * t * 0.97)]); }
    poser(M, 'coiffe', revol(pts, 48, p0, Math.PI).rotateZ(Math.PI / 2), 'blanc', 'cfrp', [s * 6, 7, 0], [0, 41.6, 0]); }
  for(const s of [1, -1]){ const g = new THREE.Group(); g.position.set(s * (R + 1.55), 4.4, 0);
    const c = new THREE.Mesh(revol([[0, 1.5], [15, 1.5], [16.6, 1.1], [17.8, 0.05]], 48).rotateZ(Math.PI / 2), physique(LIVREE.blanc)); c.userData = { livree:'blanc', mat:'cfrp' }; g.add(c);
    const t = new THREE.Mesh(revol([[0, 0.7], [-1.6, 1.15]], 32).rotateZ(Math.PI / 2), physique(LIVREE.chaud)); t.userData = { livree:'chaud', mat:'nickel' }; g.add(t);
    poserGroupe(M, 'boosters', g, 'cfrp', [s * 6, 0, 0]); }
  M.groupe.position.y = 0.4; M.cam = [56, 44, 112]; M.cible = [0, 33, 0]; M.ombre = 20; M.dist = 260;
  return M; }


// ===== HÉLICOPTÈRE (unités ≈ mètres, nez vers +x) =====
function pale(L, corde){ const g = new THREE.BoxGeometry(L, 0.06, corde, 24, 1, 1), p = g.attributes.position;
  for(let i = 0; i < p.count; i++){ const t = (p.getX(i) + L / 2) / L; let z = p.getZ(i), dz = 0;
    if(t > 0.86){ const k = (t - 0.86) / 0.14; z *= 1 - k * 0.45; dz = 0.16 - k * 0.55; } else if(t > 0.66) dz = (t - 0.66) / 0.2 * 0.16;   // double flèche
    p.setXYZ(i, p.getX(i) + L / 2, p.getY(i) * (1 - t * 0.4), z + dz); }
  g.computeVertexNormals(); return g; }   // pale couchée selon +x depuis l’axe
function helico(){ const M = nouveau(), Y = 1.75;
  const ell = g => { g.scale(1, 1.08, 0.82); return g; };
  poser(M, 'cellule', ell(revol([[3.3, 0.05], [3.0, 0.6], [2.2, 1.05], [0.8, 1.28], [-1.0, 1.22], [-2.3, 0.75], [-2.6, 0.5]], 56)), 'blanc', 'cfrp', [0, 0, 0], [0, Y, 0]);
  poser(M, 'verriere', ell(revol([[3.27, 0.14], [3.03, 0.66], [2.22, 1.11], [1.5, 1.26]], 40, Math.PI * 1.5 - 1.2, 2.4)), 'vitre', 'acryl', [2.4, 0.6, 0], [0, Y, 0]);
  poser(M, 'poutre', revol([[-2.3, 0.55], [-5.0, 0.36], [-7.2, 0.26]], 40).rotateZ(0.06), 'blanc', 'cfrp', [-2.6, 0, 0], [0, Y + 0.25, 0]);
  { const g = new THREE.Group(); g.position.set(-7.75, Y + 0.55, 0);
    const car = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.2, 16, 48), physique(LIVREE.bleu)); car.scale.z = 1.4; car.userData = { livree:'bleu', mat:'cfrp' }; g.add(car);
    const rot = new THREE.Group(); for(let i = 0; i < 10; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.11, 0.02), physique(LIVREE.grisFonce)); const a = i / 10 * Math.PI * 2 + (i % 2 ? 0.12 : -0.08);   // espacement irrégulier
      b.position.set(Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0); b.rotation.z = a; b.rotation.x = 0.4; b.userData = { livree:'grisFonce', mat:'cfrp' }; rot.add(b); }
    const moy = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.2, 16), physique(LIVREE.metal)); moy.rotation.x = Math.PI / 2; moy.userData = { livree:'metal', mat:'titane' }; rot.add(moy); g.add(rot); M.tournants.push({ o:rot, v:30, axe:'z' });
    poserGroupe(M, 'fenestron', g, 'cfrp', [-4.2, 0, 0]); }
  { const g = aile({ c0:1.4, c1:0.8, b:1.6, fl:0.5, tc:0.12, cambrure:0, cote:1, nS:4 }); g.rotateX(-Math.PI / 2); poser(M, 'stab', g, 'bleu', 'cfrp', [-3.6, 1.2, 0], [-7.3, Y + 1.15, 0]);
    for(const [dy, dx] of [[0.25, 0], [-0.05, -0.35]]) for(const s of [1, -1]) poser(M, 'stab', aile({ c0:0.7, c1:0.5, b:0.95, fl:0.1, tc:0.12, cote:s, nS:3 }), 'blanc', 'cfrp', [-3.6, 1.2, s * 0.6], [-5.7 + dx, Y + 0.45 + dy, s * 0.2]); }
  { const g = new THREE.Group(); g.position.set(0.3, Y + 1.55, 0);
    const caisse = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.6, 0.9), physique(LIVREE.gris)); caisse.userData = { livree:'gris', mat:'acier' }; g.add(caisse);
    const cl = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.35, 32), physique(LIVREE.metal)); cl.position.y = 0.45; cl.userData = { livree:'metal', mat:'acier' }; g.add(cl);
    poserGroupe(M, 'btp', g, 'acier', [0, 1.2, 0]); }
  for(const s of [1, -1]){ const m = poser(M, 'turbines', revol([[0, 0.28], [-0.3, 0.33], [-1.5, 0.33], [-1.9, 0.22]], 32), 'titane', 'nickel', [-0.6, 1, s * 1.8], [-0.5, Y + 1.5, s * 0.5]); }
  { const g = new THREE.Group(); g.position.set(0.3, Y + 2.45, 0);
    for(const [y, r, l] of [[0, 0.4, 'metal'], [0.14, 0.34, 'titane']]){ const d = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.08, 32), physique(LIVREE[l])); d.position.y = y; d.userData = { livree:l, mat:'titane' }; g.add(d); }
    for(let i = 0; i < 5; i++){ const b = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.45, 8), physique(LIVREE.metal)); const a = i / 5 * Math.PI * 2; b.position.set(Math.cos(a) * 0.3, 0.32, Math.sin(a) * 0.3); b.userData = { livree:'metal', mat:'titane' }; g.add(b); }
    const mat = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.9, 16), physique(LIVREE.metal)); mat.position.y = 0.3; mat.userData = { livree:'metal', mat:'titane' }; g.add(mat);
    poserGroupe(M, 'plateau', g, 'titane', [0, 1.6, 0]); }
  { const g = new THREE.Group(); g.position.set(0.3, Y + 2.95, 0);
    const moy = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.32, 5), physique(LIVREE.titane)); moy.userData = { livree:'titane', mat:'titane' }; g.add(moy);
    for(let i = 0; i < 5; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.16), physique(LIVREE.grisFonce)); const a = i / 5 * Math.PI * 2; b.position.set(Math.cos(a) * 0.45, 0, -Math.sin(a) * 0.45); b.rotation.y = a; b.userData = { livree:'grisFonce', mat:'titane' }; g.add(b); }
    poserGroupe(M, 'moyeu', g, 'titane', [0, 2.3, 0]); M.tournants.push({ o:g, v:4.5, axe:'y' }); }
  { const g = new THREE.Group(); g.position.set(0.3, Y + 2.95, 0);
    for(let i = 0; i < 5; i++){ const b = new THREE.Mesh(pale(5.6, 0.48), physique(LIVREE.grisFonce)); const h = new THREE.Group(); b.position.x = 0.65; b.rotation.x = 0.1; b.userData = { livree:'grisFonce', mat:'cfrp' }; h.add(b);
      const bord = new THREE.Mesh(pale(5.6, 0.48), physique(LIVREE.bleu)); bord.scale.set(1, 1.05, 0.12); bord.position.set(0.65, 0, 0.21); bord.rotation.x = 0.1; bord.userData = { livree:'bleu', mat:'cfrp' }; h.add(bord);
      h.rotation.y = i / 5 * Math.PI * 2; g.add(h); }
    poserGroupe(M, 'pales', g, 'cfrp', [0, 3.0, 0]); M.tournants.push({ o:g, v:4.5, axe:'y' }); }
  { const g = new THREE.Group(); g.position.set(0, 0, 0);
    for(const [x, z, r] of [[-0.6, 0.95, 0.3], [-0.6, -0.95, 0.3], [2.1, 0, 0.22]]){ const j = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, Y - 0.35, 10), physique(LIVREE.metal)); j.position.set(x, (Y - 0.35) / 2 + r, z); j.userData = { livree:'metal', mat:'acier' }; g.add(j);
      const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.18, 24), physique(LIVREE.pneu)); w.rotation.x = Math.PI / 2; w.position.set(x, r, z); w.userData = { livree:'pneu', mat:'acier' }; g.add(w); }
    poserGroupe(M, 'train_h', g, 'acier', [0, -1.6, 0]); }
  M.groupe.position.y = 1.6; M.cam = [11, 8, 15]; M.cible = [-1.5, 3.6, 0]; M.ombre = 13; M.dist = 60;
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
  M.groupe.position.y = 0; M.cam = [26, 15, 32]; M.cible = [0, 3.5, 0]; M.ombre = 34; M.dist = 120;
  return M; }

const FAB = { avion, turbofan, openfan, lanceur, helico, hydrogene };

// ---------- interactions ----------
const matCache = {}; function matDe(code){ return matCache[code] ||= physique({ color:D.materiaux[code].couleur, roughness:code === 'cfrp' ? 0.42 : 0.3, metalness:['cfrp', 'gfrp', 'cmc', 'acryl'].includes(code) ? 0.1 : 0.85, clearcoat:code === 'cfrp' ? 0.5 : 0 }); }
function appliquer(){ if(!modele) return;
  modele.groupe.traverse(o => { if(!o.isMesh || o.userData.flamme) return; const ud = o.userData; const id = ud.piece ?? trouverPiece(o);
    if(!ud._liv) ud._liv = o.material; const mat = ud.mat || (id && D.modeles[cle].pieces[id] && D.modeles[cle].pieces[id].mat);
    let m = modeMat && mat ? matDe(mat) : ud._liv; if(id && id === choisi){ m = m.clone(); m.emissive = new THREE.Color(0x3d7bff); m.emissiveIntensity = 0.35; }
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
function charger(k){ if(modele){ scene.remove(modele.groupe); modele.groupe.traverse(o => { if(o.geometry) o.geometry.dispose(); }); }
  cle = k; choisi = null; modele = FAB[k](); scene.add(modele.groupe); modele.groupe.updateMatrixWorld(true);
  ombreSol.scale.setScalar(modele.ombre); scene.fog = new THREE.Fog(0x10141c, modele.dist * 0.9, modele.dist * 3); cam.position.set(...modele.cam); ctl.target.set(...modele.cible); ctl.maxDistance = modele.dist; ctl.minDistance = modele.dist / 40; cam.near = modele.dist / 2000; cam.far = modele.dist * 12; cam.updateProjectionMatrix();
  document.querySelectorAll('#modeles button').forEach(b => b.classList.toggle('actif', b.dataset.m === k));
  const M = D.modeles[k]; $('intro').textContent = M.intro; $('faits').innerHTML = '<ul>' + M.faits.map(f => '<li>' + f + '</li>').join('') + '</ul>';
  $('pieces').innerHTML = ''; for(const id in M.pieces){ if(!modele.pieces[id]) continue; const b = document.createElement('button'); b.className = 'btn'; b.textContent = M.pieces[id].nom; b.dataset.p = id; b.onclick = () => choisir(id); $('pieces').appendChild(b); }
  $('bloc-flux').style.display = modele.fluxPts ? '' : 'none'; if(modele.fluxPts) modele.fluxPts.visible = flux;
  $('info').style.display = 'none'; appliquer(); poserEtiquettes(); placer(); }
function choisir(id){ choisi = id; appliquer(); document.querySelectorAll('#pieces .btn').forEach(b => b.classList.toggle('actif', b.dataset.p === id));
  const d = D.modeles[cle].pieces[id], m = D.materiaux[d.mat];
  $('info-corps').innerHTML = '<b class="nom">' + d.nom + '</b><div class="type">' + D.modeles[cle].nom + '</div><p>' + d.role + '</p><table>' +
    '<tr><td>Matériau</td><td><span class="pastille" style="background:#' + m.couleur.toString(16).padStart(6, '0') + '"></span>' + m.nom + '</td></tr>' +
    '<tr><td>Fabrication</td><td>' + d.procede + '</td></tr><tr><td>Geste du prototypiste</td><td>' + d.geste + '</td></tr></table>' +
    '<p class="note">' + m.note + '</p><p>💡 ' + d.savais + '</p>';
  $('info').style.display = 'block'; }
function placer(){ for(const id in modele.pieces) for(const o of modele.pieces[id]){ const u = o.userData; if(!u.base) continue; o.position.copy(u.base).addScaledVector(u.dir, ecl); } }
const ray = new THREE.Raycaster(), souris = new THREE.Vector2(); let appui = null;
rendu.domElement.addEventListener('pointerdown', e => appui = [e.clientX, e.clientY]);
let survolT = 0; rendu.domElement.addEventListener('pointermove', e => { const t = performance.now(); if(t - survolT < 60 || e.pointerType === 'touch') return; survolT = t;
  souris.set(e.clientX / innerWidth * 2 - 1, -e.clientY / innerHeight * 2 + 1); ray.setFromCamera(souris, cam);
  const h = ray.intersectObjects(modele.groupe.children, true).find(i => i.object.isMesh && !i.object.userData.flamme && trouverPiece(i.object)), s = $('survol');
  if(h){ s.textContent = D.modeles[cle].pieces[trouverPiece(h.object)].nom; s.style.display = 'block'; s.style.left = (e.clientX + 14) + 'px'; s.style.top = (e.clientY + 12) + 'px'; rendu.domElement.style.cursor = 'pointer'; }
  else { s.style.display = 'none'; rendu.domElement.style.cursor = ''; } });
rendu.domElement.addEventListener('pointerup', e => { if(!appui || Math.hypot(e.clientX - appui[0], e.clientY - appui[1]) > 5) return;
  souris.set(e.clientX / innerWidth * 2 - 1, -e.clientY / innerHeight * 2 + 1); ray.setFromCamera(souris, cam);
  const h = ray.intersectObjects(modele.groupe.children, true).find(i => i.object.isMesh && !i.object.userData.flamme && trouverPiece(i.object));
  if(h) choisir(trouverPiece(h.object)); });
$('modeles').addEventListener('click', e => { const b = e.target.closest('button'); if(b) charger(b.dataset.m); });
$('eclate').addEventListener('input', e => { eclVise = e.target.value / 100; $('ecl-txt').textContent = e.target.value + ' %'; });
$('mats').addEventListener('change', e => { modeMat = e.target.checked; appliquer(); });
$('noms').addEventListener('change', e => { noms = e.target.checked; montrerNoms(); });
$('rot').addEventListener('change', e => rotation = e.target.checked);
$('flux').addEventListener('change', e => { flux = e.target.checked; if(modele.fluxPts) modele.fluxPts.visible = flux; });
$('fermer').onclick = () => { $('info').style.display = 'none'; choisi = null; appliquer(); document.querySelectorAll('#pieces .btn').forEach(b => b.classList.remove('actif')); };
$('plier').onclick = () => $('panneau').classList.toggle('replie');
function decaler(){ if(innerWidth > 700) cam.setViewOffset(innerWidth, innerHeight, -170, 0, innerWidth, innerHeight); else cam.clearViewOffset(); cam.updateProjectionMatrix(); }
addEventListener('resize', () => { cam.aspect = innerWidth / innerHeight; decaler(); rendu.setSize(innerWidth, innerHeight); etiq.setSize(innerWidth, innerHeight); });

// ---------- démarrage ----------
const prm = new URLSearchParams(location.search), m0 = prm.get('m'); const e0 = +prm.get('e');
if(e0 > 0 && e0 <= 100){ eclVise = ecl = e0 / 100; $('eclate').value = e0; $('ecl-txt').textContent = e0 + ' %'; }
if(prm.get('mat') === '1'){ modeMat = true; $('mats').checked = true; }
if(prm.get('noms') === '1'){ noms = true; $('noms').checked = true; }
decaler(); charger(FAB[m0] ? m0 : 'avion');
if(prm.get('p') && D.modeles[cle].pieces[prm.get('p')]) choisir(prm.get('p'));
let t0 = performance.now();
function boucle(t){ const dt = Math.min(0.05, (t - t0) / 1000); t0 = t;
  if(Math.abs(eclVise - ecl) > 0.001){ ecl += (eclVise - ecl) * Math.min(1, dt * 6); placer(); }
  if(rotation) for(const r of modele.tournants) r.o.rotation[r.axe || 'x'] += dt * r.v;
  if(flux && modele.maj) modele.maj(dt);
  ctl.update(); rendu.render(scene, cam); etiq.render(scene, cam); requestAnimationFrame(boucle); }
$('chargement').remove(); requestAnimationFrame(boucle); window.__pret = true;
