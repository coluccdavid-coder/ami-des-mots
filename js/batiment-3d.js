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
const $ = id => document.getElementById(id);
const mobile = matchMedia('(max-width:700px)').matches;

// ---------- scène ----------
const rendu = new THREE.WebGLRenderer({ antialias:true }); rendu.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.75 : 2.5)); rendu.setSize(innerWidth, innerHeight);
rendu.outputColorSpace = THREE.SRGBColorSpace; rendu.toneMapping = THREE.ACESFilmicToneMapping; rendu.toneMappingExposure = 1.05; $('scene').appendChild(rendu.domElement);
rendu.shadowMap.enabled = true; rendu.shadowMap.type = THREE.PCFSoftShadowMap;
const etiq = new CSS2DRenderer(); etiq.setSize(innerWidth, innerHeight); Object.assign(etiq.domElement.style, { position:'fixed', inset:'0', pointerEvents:'none' }); document.body.appendChild(etiq.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x10141c);
const pm = new THREE.PMREMGenerator(rendu); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
const cam = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 500);
const ctl = new OrbitControls(cam, rendu.domElement); ctl.enableDamping = true; ctl.dampingFactor = 0.08;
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
function texte(t, w, h, o = {}){ const fond = o.fond || '#ffffff', coul = o.coul || '#1b1f27', k = [t, w, h, fond, coul].join('|');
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

// ---------- pièces, éclaté, étiquettes ----------
let modele = null, pieces = [], tournants = [], flux = [], flammes = [], fondus = [];
function piece(groupe, obj, cle, nom, role, plus, ecl, ancre, court){
  obj.traverse(o => { if(o.isMesh){ o.userData.piece = cle; } });
  groupe.add(obj); const p = { cle, nom, role, plus, obj, base:obj.position.clone(), ecl:ecl ? V(...ecl) : V(0, 0, 0) };
  const boiteE = document.createElement('div'), d = document.createElement('div'); d.className = 'etiq'; d.textContent = court || nom.split(' : ')[0]; d.title = nom; boiteE.appendChild(d);
  d.addEventListener('click', e => { e.stopPropagation(); fiche(p); });
  const l = new CSS2DObject(boiteE); l.visible = false; if(ancre) l.position.set(...ancre); obj.add(l); p.etiquette = l; p.etiqDiv = d; pieces.push(p); return p; }
// une carrosserie qui s’efface quand on éclate la maquette (on voit l’intérieur)
function fondu(obj, max = 1, min = 0.12){ obj.traverse(o => { if(o.isMesh){ o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = max; o.castShadow = max > 0.9; fondus.push({ m:o.material, o, max, min }); } }); return obj; }
function eclater(k){ for(const p of pieces) p.obj.position.copy(p.base).addScaledVector(p.ecl, k);
  for(const f of flux) f.billes.visible = k < 0.08;   // le fluide suit les tuyaux montés, on le masque en vue éclatée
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
const ROUGE = new THREE.Color(0xff4a3a), ORANGE = new THREE.Color(0xffa040), BLEU = new THREE.Color(0x3aa0ff), CYAN = new THREE.Color(0x7fe0ff);
const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), s1 = V(1, 1, 1);
function animerFlux(dt){ for(const f of flux){ f.t = (f.t + dt * 0.06) % 1;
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
      piece(g, pose(appareil(1, { manette:0x2b3038, repere:cal, fondRepere:r === 1 ? '#d0ebff' : '#d3f9d8' }), 2 + i, 1, y), 'dj' + r + i, 'Disjoncteur : ' + nom, 'Il protège le circuit de ' + quoi + ' contre les surcharges et les courts-circuits.', 'Son calibre doit correspondre à la section du câble.', [0, 0, 2.2 + r * 0.4], [0, i % 2 ? -0.62 : 0.62, 0.7], cal + ' · ' + nom.split(' ')[0] + (/cuisine/.test(nom) ? ' cuisine' : ''));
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
  const carter = fondu(arrondie(3.2, 5.2, 2.0, 0.22, 0xf4f5f6, PLAST), 0.34, 0.06); const murC = boite(5.5, 9, 0.12, 0xe9e4da, { roughness:0.95 }); murC.position.set(0, 0, -1.12); g.add(murC);
  piece(g, carter, 'carter', 'Carrosserie', 'Elle protège les organes et isole la chambre de combustion étanche.', 'Une chaudière étanche prend l’air dehors et rejette les fumées dehors par la ventouse.', [0, 0, 3.2], [-1.5, 2.5, 1.0]);
  const pts = []; for(let i = 0; i <= 140; i++){ const a = i / 140 * Math.PI * 2 * 6; pts.push([Math.cos(a) * 0.65, 0.2 + i / 140 * 1.7, Math.sin(a) * 0.65]); }
  const ech = tube(pts, 0.09, 0xb87333, CUIVRE); piece(g, ech, 'echangeur', 'Échangeur (corps de chauffe)', 'L’eau du chauffage y circule et récupère la chaleur de la flamme et des fumées.', 'Dans une chaudière à condensation, il refroidit tant les fumées que leur vapeur d’eau se condense : on récupère cette chaleur.', [0, 0.3, 1.2]);
  const br = new THREE.Group(); br.add(cyl(0.35, 0.5, 0x6c757d, { metalness:0.7 })); const fl = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.9, 24), new THREE.MeshStandardMaterial({ color:0x4dabf7, emissive:0x1c7ed6, emissiveIntensity:1.2, transparent:true, opacity:0.8 }));
  fl.position.y = 0.6; br.add(fl); flammes.push(fl); br.position.set(0, 1.05, 0); piece(g, br, 'bruleur', 'Brûleur et flamme', 'Il mélange le gaz et l’air et produit une flamme bleue.', 'Une flamme jaune signale une mauvaise combustion : risque de monoxyde de carbone.', [0, 0, 2.4]);
  const ven = new THREE.Group(); ven.add(cyl(0.45, 0.35, 0x495057).rotateX(Math.PI / 2)); const hv = helice(0.4, 6, 0xadb5bd); hv.position.z = 0.2; ven.add(hv); tournants.push({ o:hv, axe:'z', v:9 }); ven.position.set(0.9, 2.1, 0.3);
  piece(g, ven, 'ventilateur', 'Ventilateur d’extraction', 'Il aspire l’air de combustion et pousse les fumées vers la ventouse.', 'Sa vitesse est réglée par la carte électronique selon la puissance demandée.', [2.4, 0.6, 0.6]);
  const vent = new THREE.Group(); vent.add(cyl(0.32, 1.6, 0xdee2e6), cyl(0.18, 1.8, 0x868e96)); vent.position.set(0, 3.4, 0); piece(g, vent, 'ventouse', 'Ventouse (conduit concentrique)', 'Le tube intérieur rejette les fumées, l’anneau extérieur amène l’air neuf.', 'Elle ne doit jamais être obstruée.', [0, 2.2, 0]);
  const vase = cyl(0.75, 0.3, 0xe03131).rotateX(Math.PI / 2); vase.position.set(-0.95, 1.1, -0.65); piece(g, vase, 'vase', 'Vase d’expansion', 'Il absorbe l’augmentation de volume de l’eau quand elle chauffe.', 'Mal gonflé, il fait monter la pression et ouvrir la soupape.', [-2.4, 0, -1.4]);
  const circ = new THREE.Group(); circ.add(cyl(0.22, 0.5, 0x1c7ed6).rotateZ(Math.PI / 2)); const mot = boite(0.35, 0.35, 0.35, 0x343a40); mot.position.x = 0.4; circ.add(mot); circ.position.set(-0.6, -1.3, 0.2);
  piece(g, circ, 'circulateur', 'Circulateur', 'Cette pompe fait circuler l’eau dans les radiateurs.', 'Les modèles récents adaptent leur vitesse et consomment peu.', [-1.6, -0.6, 1.6]);
  const sp = cyl(0.12, 0.5, 0xfab005); sp.position.set(0.6, -1.4, 0.4); piece(g, sp, 'soupape', 'Soupape de sécurité', 'Elle s’ouvre si la pression dépasse environ 3 bars.', 'Si elle goutte souvent, il faut faire vérifier le vase d’expansion.', [1.6, -0.6, 1.6]);
  const si = new THREE.Group(); si.add(tube([[0.9, -1.0, -0.3], [0.9, -1.8, -0.3], [1.1, -2.1, -0.3], [1.3, -1.8, -0.3], [1.3, -3.6, -0.3]], 0.07, 0xe9ecef, { transparent:true, opacity:0.75 })); piece(g, si, 'siphon', 'Siphon des condensats', 'Il évacue l’eau acide issue de la condensation des fumées vers les eaux usées.', 'Un siphon bouché peut mettre la chaudière en sécurité.', [2.2, -0.8, 0], [1.3, -2.6, -0.3]);
  const tp = new THREE.Group(); const T = [[-1.2, 0xe03131, 'départ'], [-0.6, 0x1c7ed6, 'retour'], [0, 0xfab005, 'gaz'], [0.6, 0x74c0fc, 'eau froide'], [1.2, 0xff922b, 'eau chaude']];
  for(const [x, c] of T){ const t = cyl(0.11, 1.4, c, CUIVRE); t.position.set(x, -3.1, 0.2); tp.add(t); }
  piece(g, tp, 'raccords', 'Raccords : départ (rouge), retour (bleu), gaz (jaune), eau froide, eau chaude', 'Les canalisations qui relient la chaudière au chauffage, au gaz et à l’eau sanitaire.', 'Un essai d’étanchéité est obligatoire sur la partie gaz après intervention.', [0, -1.6, 0], [-1.2, -3.85, 0.2], 'Raccords');
  const pan = new THREE.Group(); pan.add(boite(2.6, 0.7, 0.2, 0x343a40)); const ecr = boite(0.9, 0.4, 0.05, 0x63e6be, { emissive:0x0ca678, emissiveIntensity:0.6 }); ecr.position.set(-0.6, 0, 0.12); pan.add(ecr);
  const mano = cyl(0.22, 0.06, 0xf8f9fa).rotateX(Math.PI / 2); mano.position.set(0.7, 0, 0.12); pan.add(mano); pan.position.set(0, -2.2, 1.0);
  piece(g, pan, 'commande', 'Tableau de commande et manomètre', 'Il règle les températures et affiche la pression du circuit (entre 1 et 2 bars à froid).', 'Une pression trop basse peut indiquer une fuite.', [0, -0.5, 2.6]);
  circuit(g, [[-0.6, -3.8, 0.2], [-0.6, -1.3, 0.2], [-0.4, 0.2, 0.6], [0.6, 1.0, 0.0], [0, 1.9, -0.6], [-0.6, 1.4, 0.4], [-1.2, 0.0, 0.3], [-1.2, -3.8, 0.2], [-0.9, -4.6, 0.2]], u => u < 0.25 ? BLEU : u < 0.45 ? BLEU.clone().lerp(ROUGE, (u - 0.25) / 0.2) : ROUGE, 46, 0.075);
  return { dist:14, cible:V(0, -0.2, 0), intro:'Chaudière murale étanche à condensation : brûleur, échangeur, ventilateur, ventouse, vase d’expansion, circulateur, soupape et siphon des condensats. Les billes montrent l’eau du chauffage : froide au retour, chaude au départ.',
    faits:['Entretien obligatoire chaque année, avec mesure du monoxyde de carbone.', 'Pression normale : 1 à 2 bars à froid ; soupape vers 3 bars.', 'La condensation récupère la chaleur contenue dans la vapeur d’eau des fumées.', 'Depuis juillet 2022, on n’installe plus de chaudière fioul neuve.'], mode:false }; }

// ---------- maquette 3 : climatiseur split réversible ----------
let modeChaud = false;
function split(g){
  // mur coupé : à gauche l’intérieur (sol clair), à droite l’extérieur (sol gris) ; un fourreau traverse le mur
  const decor = new THREE.Group();
  const mur = boite(0.5, 6.6, 1.9, 0xd9d3c7, { roughness:0.95 }); mur.position.set(0, 0.1, -0.5); decor.add(mur);
  const coupe = boite(0.52, 6.62, 0.02, 0xb7a993, { roughness:1 }); coupe.position.set(0, 0.1, 0.46); decor.add(coupe);
  const fourreau = cyl(0.32, 0.56, 0x868e96, PLAST, 24).rotateZ(Math.PI / 2); fourreau.position.set(0, 2.2, -0.15); decor.add(fourreau);
  const solI = boite(6.4, 0.06, 3.4, 0xc8b292, { roughness:0.8 }); solI.position.set(-3.45, -3.17, 0.2); const solE = boite(6.4, 0.06, 3.4, 0x6f7479, { roughness:1 }); solE.position.set(3.45, -3.17, 0.2); decor.add(solI, solE);
  const murI = boite(6.2, 6.6, 0.1, 0xf1ece4, { roughness:0.9 }); murI.position.set(-3.35, 0.1, -1.4); decor.add(murI);
  const mI = texte('INTÉRIEUR', 1.6, 0.32, { fond:'#c8b292', coul:'#5c4a30' }); mI.rotation.x = -Math.PI / 2; mI.position.set(-3.4, -3.13, 0.9); const mE = texte('EXTÉRIEUR', 1.6, 0.32, { fond:'#6f7479', coul:'#e9ecef' }); mE.rotation.x = -Math.PI / 2; mE.position.set(3.4, -3.13, 0.9); decor.add(mI, mE);
  g.add(decor);
  // unité intérieure : carrosserie arrondie, volet de soufflage, grille d’aspiration, voyant
  const yi = 2.3, xi = -3.1, zi = -1.35;   // unité intérieure fixée sur le mur intérieur
  const ui = new THREE.Group(); const coque = arrondie(3.8, 1.15, 0.95, 0.22, 0xfbfbfb, PLAST); ui.add(coque);
  const face = arrondie(3.6, 0.78, 0.06, 0.06, 0xf4f5f6, PLAST); face.position.set(0, 0.12, 0.48); ui.add(face);
  for(let i = 0; i < 18; i++){ const f = boite(0.03, 0.02, 0.7, 0xd5d9de); f.position.set(-1.6 + i * 0.19, 0.585, 0); ui.add(f); }
  const led = boite(0.12, 0.03, 0.02, 0x40c057, { emissive:0x40c057, emissiveIntensity:1 }); led.position.set(1.45, -0.05, 0.52); ui.add(led);
  ui.position.set(xi, yi, zi + 0.5); fondu(ui, 0.92, 0.1);
  piece(g, ui, 'ui', 'Unité intérieure', 'Elle souffle l’air refroidi (ou réchauffé) dans la pièce.', 'On nettoie ses filtres régulièrement.', [0, 1.0, 0.7], [-1.6, 0.75, 0]);
  const volet = new THREE.Group(); const vv = arrondie(3.3, 0.22, 0.04, 0.02, 0xeef0f2, PLAST); vv.position.y = -0.11; volet.add(vv); volet.rotation.x = 0.7; volet.position.set(xi, yi - 0.55, zi + 0.95); g.add(volet); tournants.push({ o:volet, axe:'x', v:0, osc:[0.45, 0.95, 0.6] });
  const evap = ailettes(3.2, 0.62, 0.22, 30, 0xd0d5da); evap.position.set(xi, yi + 0.1, zi + 0.35); piece(g, evap, 'evaporateur', 'Échangeur intérieur (évaporateur en mode froid)', 'Le fluide froid y absorbe la chaleur de l’air de la pièce.', 'En mode chauffage, il devient condenseur et cède la chaleur à la pièce.', [0, 1.6, 0.2], [0, 0.45, 0]);
  const tanG = new THREE.Group(); const rouleau = new THREE.Group(); for(let i = 0; i < 16; i++){ const a = i / 16 * Math.PI * 2, lame = boite(3.1, 0.02, 0.09, 0x868e96); lame.position.set(0, Math.cos(a) * 0.15, Math.sin(a) * 0.15); lame.rotation.x = a + 0.4; rouleau.add(lame); }
  rouleau.add(cyl(0.05, 3.15, 0x495057).rotateZ(Math.PI / 2)); tanG.add(rouleau); tanG.position.set(xi, yi - 0.25, zi + 0.55); tournants.push({ o:rouleau, axe:'x', v:8 });
  piece(g, tanG, 'tangentiel', 'Ventilateur tangentiel', 'Ce long rouleau à lames brasse l’air de la pièce à travers l’échangeur.', 'Sa vitesse règle le débit d’air et le bruit.', [0, 0.4, 2.2], [1.8, 0, 0]);
  const filtre = new THREE.Group(); const cadre = boite(3.2, 0.04, 0.75, 0x99e9f2, { transparent:true, opacity:0.55, depthWrite:false }); filtre.add(cadre); for(let i = 0; i < 12; i++){ const b = boite(0.015, 0.05, 0.75, 0x66d9e8); b.position.x = -1.5 + i * 0.27; filtre.add(b); }
  filtre.position.set(xi, yi + 0.5, zi + 0.45); piece(g, filtre, 'filtre', 'Filtres à air', 'Ils retiennent poussières et particules.', 'Encrassés, ils réduisent l’efficacité et la qualité de l’air.', [0, 1.6, 0.5], [-1.3, 0.1, 0]);
  const bac = boite(3.3, 0.1, 0.5, 0xadb5bd, PLAST); bac.position.set(xi, yi - 0.3, zi + 0.2); piece(g, bac, 'bac', 'Bac et évacuation des condensats', 'L’eau de l’air qui se condense sur l’échangeur y est recueillie puis évacuée.', 'Elle doit rejoindre une évacuation, jamais couler sur le sol.', [0, 0.9, -0.4], [-1.3, -0.1, 0]);
  // unité extérieure : caisson métallique, grande grille ronde devant l’hélice, batterie à l’arrière, vannes de service
  const xe = 3.3, ye = -1.95, ze = -0.35;
  const ue = new THREE.Group(); const caisson = arrondie(3.0, 2.3, 1.2, 0.08, 0xe3e6e8, { metalness:0.35, roughness:0.45 }); ue.add(caisson);
  const anneau = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.05, 10, 48), mat(0x343a40, METAL)); anneau.position.set(-0.45, 0, 0.62); ue.add(anneau);
  for(let i = -4; i <= 4; i++){ const b = boite(0.02, 1.7 * Math.sqrt(Math.max(0, 1 - (i / 4.6) ** 2)), 0.02, 0x343a40, METAL); b.position.set(-0.45 + i * 0.19, 0, 0.63); ue.add(b); }
  for(let i = 0; i < 9; i++){ const f = boite(0.6, 0.02, 0.02, 0x9aa1a8, METAL); f.position.set(0.95, -0.85 + i * 0.21, 0.61); ue.add(f); }
  const plaque = texte('R32', 0.36, 0.14, { fond:'#ffffff' }); plaque.position.set(0.95, 0.95, 0.611); ue.add(plaque);
  for(const sx of [-1.2, 1.2]){ const pied = boite(0.2, 0.25, 1.3, 0x495057, METAL); pied.position.set(sx, -1.25, 0); ue.add(pied); }
  ue.position.set(xe, ye, ze); fondu(ue, 0.95, 0.12);
  piece(g, ue, 'ue', 'Unité extérieure', 'Elle contient le compresseur, l’échangeur extérieur, l’hélice et les vannes de service.', 'Elle doit être posée de façon à limiter le bruit pour les voisins.', [0, 0, 1.0], [1.1, 1.35, 0]);
  const cond = new THREE.Group(); const c1 = ailettes(2.6, 1.9, 0.18, 30, 0xb3bac1); c1.position.z = -0.5; cond.add(c1); const c2 = ailettes(1.0, 1.9, 0.18, 12, 0xb3bac1); c2.rotation.y = Math.PI / 2; c2.position.set(-1.35, 0, 0); cond.add(c2);
  cond.position.set(xe, ye, ze); piece(g, cond, 'condenseur', 'Échangeur extérieur (condenseur en mode froid)', 'Le fluide chaud y rejette dehors la chaleur prise dans la pièce.', 'En mode chauffage, il devient évaporateur et capte la chaleur de l’air extérieur.', [0.3, 0, -1.0], [-0.4, 1.05, -0.5]);
  const hvG = new THREE.Group(); const hv = helice(0.75, 3, 0x2b3038); hvG.add(hv); const mot = cyl(0.18, 0.3, 0x343a40, METAL).rotateX(Math.PI / 2); mot.position.z = -0.2; hvG.add(mot); hvG.position.set(xe - 0.45, ye, ze + 0.35); tournants.push({ o:hv, axe:'z', v:7 });
  piece(g, hvG, 'helicoide', 'Ventilateur hélicoïde', 'Il fait passer l’air extérieur à travers l’échangeur.', 'Ne jamais obstruer la grille de soufflage.', [-0.3, 0, 1.5], [0, -0.95, 0]);
  const comp = new THREE.Group(); comp.add(cyl(0.38, 0.9, 0x2b2b2b, { metalness:0.6, roughness:0.35 })); const dome = new THREE.Mesh(new THREE.SphereGeometry(0.38, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x2b2b2b, { metalness:0.6, roughness:0.35 })); dome.position.y = 0.45; comp.add(ombre(dome));
  const bout = cyl(0.14, 0.7, 0x3a3a3a, METAL); bout.position.set(-0.42, 0.05, 0); comp.add(bout); comp.position.set(xe + 0.95, ye - 0.45, ze + 0.05);
  piece(g, comp, 'compresseur', 'Compresseur', 'Il aspire le fluide gazeux et le comprime : sa pression et sa température montent.', 'C’est le cœur de l’installation et son principal consommateur d’électricité ; la petite bouteille protège son aspiration.', [0.6, -0.2, 1.3], [0.55, 0.3, 0]);
  const v4 = new THREE.Group(); v4.add(cyl(0.1, 0.42, 0xb87333, CUIVRE).rotateZ(Math.PI / 2)); for(const dx of [-0.12, 0, 0.12]){ const t = cyl(0.035, 0.22, 0xb87333, CUIVRE); t.position.set(dx, -0.16, 0); v4.add(t); } const bob = boite(0.14, 0.14, 0.14, 0x212529); bob.position.set(0, 0.15, 0); v4.add(bob);
  v4.position.set(xe + 0.95, ye + 0.55, ze + 0.1); piece(g, v4, 'vanne4', 'Vanne quatre voies', 'Elle inverse le sens du fluide pour passer du froid au chauffage.', 'C’est elle qui rend la climatisation réversible ; sa bobine est pilotée par la carte.', [0.6, 0.5, 1.3], [0.45, 0.25, 0]);
  const det = new THREE.Group(); det.add(cyl(0.07, 0.36, 0xc98a3d, CUIVRE)); const tete = cyl(0.1, 0.16, 0x212529); tete.position.y = 0.24; det.add(tete); det.position.set(xe + 0.1, ye - 0.6, ze + 0.35);
  piece(g, det, 'detendeur', 'Détendeur électronique', 'Il fait chuter la pression du fluide liquide, qui devient très froid.', 'Il dose le fluide envoyé à l’échangeur qui doit absorber la chaleur.', [0, -0.3, 1.3], [0, -0.35, 0]);
  const vannes = new THREE.Group(); for(const dy of [0.18, -0.18]){ const c = cyl(dy > 0 ? 0.08 : 0.06, 0.3, 0xd9b44a, METAL, 16).rotateZ(Math.PI / 2); c.position.set(0, dy, 0); vannes.add(c); }
  vannes.position.set(xe - 1.62, ye + 0.65, ze + 0.25); g.add(vannes);
  // liaisons : ligne gaz (grosse) et ligne liquide (fine), sous isolant noir, de l’unité intérieure au mur puis aux vannes de service
  const xs = xe - 1.75, yA = ye + 0.83, yB = ye + 0.47, zl = ze + 0.25;
  const L = [[xi + 1.95, yi - 0.05, zi + 0.3], [-0.9, yi - 0.12, zi + 0.4], [-0.25, 2.2, -0.15], [0.25, 2.2, -0.15], [0.55, 2.0, 0.0], [0.62, 1.2, zl], [0.62, yA + 0.3, zl], [0.9, yA, zl], [xs, yA, zl]];
  const L2 = L.map(([x, y, z], i) => i === L.length - 1 ? [xs, yB, zl] : i === L.length - 2 ? [0.95, yB, zl] : i === L.length - 3 ? [0.62, yB + 0.3, zl] : [x + 0.02, y - 0.16, z + (i > 3 ? 0.18 : 0.12)]);
  const liaison = new THREE.Group(); liaison.add(tube(L, 0.09, 0x1f2328, { roughness:0.9 }), tube(L2, 0.065, 0x2b3038, { roughness:0.9 }));
  piece(g, liaison, 'liaisons', 'Liaisons frigorifiques isolées', 'Deux tubes de cuivre relient les unités : la ligne gaz (gros diamètre) et la ligne liquide, chacune sous isolant.', 'Raccords parfaitement étanches ; on tire au vide avant la mise en service.', [0, 0, 0.9], [0.95, 0.6, 0.3]);
  const evac = tube([[xi + 1.8, yi - 0.35, zi + 0.2], [-0.9, yi - 0.55, zi + 0.35], [-0.25, 1.85, -0.3], [0.3, 1.8, -0.35], [0.45, 1.2, -0.45], [0.45, -3.1, -0.45]], 0.04, 0xf1f3f5, PLAST);
  piece(g, evac, 'evacuation', 'Tuyau d’évacuation des condensats', 'Il conduit l’eau de condensation vers une évacuation.', 'Il faut une pente suffisante ou une pompe de relevage.', [0, -0.4, -0.9], [0, -1.6, 0]);
  // le fluide : départ du compresseur, vanne, liaison gaz vers l’intérieur, échangeur intérieur, retour par la ligne liquide, détendeur, échangeur extérieur
  const yc = ye - 0.45, ev = [[xi + 1.5, yi + 0.1, zi + 0.35], [xi, yi + 0.2, zi + 0.4], [xi - 1.5, yi + 0.1, zi + 0.35], [xi, yi, zi + 0.3]];
  circuit(g, [[xe + 0.95, yc + 0.5, ze + 0.05], [xe + 0.95, ye + 0.55, ze + 0.1], [xs + 0.2, yA, zl], ...L.slice().reverse().slice(1, 7), [xi + 1.9, yi + 0.05, zi + 0.35], ...ev, [xi + 1.9, yi - 0.15, zi + 0.35],
    ...L2.slice(1, 7), [xs + 0.2, yB, zl], [xe + 0.1, ye - 0.45, ze + 0.35], [xe - 0.8, ye - 0.6, ze - 0.5], [xe + 0.5, ye - 0.7, ze - 0.5], [xe + 0.6, yc - 0.3, ze + 0.05]],
    u => { const interieur = u > 0.27 && u < 0.62; const chaudIci = modeChaud ? interieur : !interieur; return chaudIci ? (u < 0.1 || u > 0.93 ? ROUGE : ORANGE) : (u > 0.78 && u < 0.86 ? CYAN : BLEU); }, 80, 0.06);
  return { dist:16, vue:[-0.12, 0.28, 1], cible:V(0, 0.1, -0.4), intro:'Climatiseur split réversible, de part et d’autre d’un mur coupé : unité intérieure (échangeur, ventilateur tangentiel, filtres, bac à condensats), unité extérieure (compresseur, échangeur, hélice, vanne quatre voies, détendeur, vannes de service) et liaisons frigorifiques isolées qui traversent le mur.',
    faits:['Mode froid : la chaleur de la pièce est rejetée dehors ; mode chauffage : la vanne quatre voies inverse le cycle.', 'Le SEER mesure l’efficacité saisonnière en froid.', 'Consigne conseillée : pas plus de 5 à 7 °C sous la température extérieure.', 'Manipuler le fluide demande une attestation d’aptitude ; il est toujours récupéré.'], mode:true }; }

// ---------- maquette 4 : circuit frigorifique ----------
function cycle(g){
  const comp = new THREE.Group(); comp.add(cyl(0.7, 1.3, 0x2b2b2b, { metalness:0.6, roughness:0.35 })); const dome = new THREE.Mesh(new THREE.SphereGeometry(0.7, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x2b2b2b, { metalness:0.6, roughness:0.35 })); dome.position.y = 0.65; comp.add(ombre(dome));
  const cul = new THREE.Mesh(new THREE.SphereGeometry(0.7, 32, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat(0x2b2b2b, { metalness:0.6, roughness:0.35 })); cul.scale.y = 0.4; cul.position.y = -0.65; comp.add(ombre(cul));
  for(const a of [0.6, 2.7, 4.8]){ const pied = boite(0.3, 0.12, 0.3, 0x495057, METAL); pied.position.set(Math.cos(a) * 0.62, -0.92, Math.sin(a) * 0.62); comp.add(pied); }
  const bout = cyl(0.22, 1.0, 0x3a3a3a, METAL); bout.position.set(-0.95, 0.1, 0.2); comp.add(bout); const bornes = boite(0.32, 0.22, 0.12, 0x212529); bornes.position.set(0, 0.2, 0.72); comp.add(bornes);
  comp.position.set(3, -2, 0); piece(g, comp, 'compresseur', 'Compresseur', 'Il aspire le gaz basse pression et le refoule en gaz chaud haute pression.', 'Il ne doit jamais aspirer de liquide : on vérifie la surchauffe ; la bouteille accolée retient les gouttes.', [1.4, -1.2, 0]);
  const cond = ailettes(4, 1.2, 0.5, 30, 0xff8787); cond.position.set(0, 2.4, 0); piece(g, cond, 'condenseur', 'Condenseur', 'Le gaz chaud y cède sa chaleur et se liquéfie.', 'Sur un réfrigérateur, c’est la grille chaude à l’arrière.', [0, 1.6, 0]);
  const det = new THREE.Group(); det.add(cyl(0.25, 0.7, 0xfab005, CUIVRE)); const vol = cyl(0.3, 0.08, 0x343a40); vol.position.y = 0.45; det.add(vol); det.position.set(-3, 0.2, 0); piece(g, det, 'detendeur', 'Détendeur', 'Il fait chuter brutalement la pression du liquide, qui devient très froid.', 'Il dose le débit de fluide vers l’évaporateur.', [-1.6, 0, 0]);
  const evap = ailettes(4, 1.2, 0.5, 30, 0x74c0fc); evap.position.set(-0.4, -2.4, 0); piece(g, evap, 'evaporateur', 'Évaporateur', 'Le fluide froid y absorbe la chaleur et s’évapore.', 'C’est la partie froide : dans un réfrigérateur, elle est à l’intérieur.', [0, -1.6, 0]);
  const tuy = new THREE.Group(); tuy.add(tube([[3, -1.2, 0], [3, 2.4, 0], [2, 2.4, 0]], 0.1, 0xb87333, CUIVRE), tube([[-2, 2.4, 0], [-3, 2.4, 0], [-3, 0.55, 0]], 0.1, 0xb87333, CUIVRE), tube([[-3, -0.15, 0], [-3, -2.4, 0], [-2.4, -2.4, 0]], 0.1, 0xb87333, CUIVRE), tube([[1.6, -2.4, 0], [2.3, -2.4, 0], [2.3, -2.0, 0]], 0.1, 0xb87333, CUIVRE));
  piece(g, tuy, 'tuyauteries', 'Tuyauteries en cuivre', 'Elles relient les quatre organes en un circuit fermé.', 'Le circuit doit être parfaitement étanche : une fuite pollue et fait chuter les performances.', [0, 0, -1.2], [-3, -1.2, 0]);
  const zones = [['HP gaz chaud', 3.6, 0.8], ['HP liquide', -3.8, 1.6], ['BP mélange très froid', -3.9, -1.3], ['BP gaz', 2.4, -3.3]];
  for(const [t, x, y] of zones){ const d = document.createElement('div'); d.className = 'etiq'; d.textContent = t; d.style.background = /HP/.test(t) ? 'rgba(224,49,49,.75)' : 'rgba(28,126,214,.75)'; const l = new CSS2DObject(d); l.position.set(x, y, 0.5); g.add(l); }
  circuit(g, [[3, -1.2, 0], [3, 2.4, 0], [0, 2.4, 0], [-3, 2.4, 0], [-3, 0.2, 0], [-3, -2.4, 0], [0, -2.4, 0], [2.3, -2.4, 0], [3, -2.0, 0]], u => u < 0.22 ? ROUGE : u < 0.42 ? ROUGE.clone().lerp(ORANGE, (u - 0.22) / 0.2) : u < 0.55 ? ORANGE.clone().lerp(CYAN, (u - 0.42) / 0.13) : u < 0.8 ? CYAN.clone().lerp(BLEU, (u - 0.55) / 0.25) : BLEU, 70, 0.09);
  return { dist:14, cible:V(0, 0, 0), intro:'Le cycle de base de tout appareil de froid, de climatisation ou de pompe à chaleur : compresseur, condenseur, détendeur, évaporateur. Le fluide change d’état pour transporter la chaleur.',
    faits:['Côté haute pression (HP) : compresseur → condenseur → détendeur.', 'Côté basse pression (BP) : détendeur → évaporateur → compresseur.', 'Le froid ne se fabrique pas : on déplace la chaleur d’un endroit à un autre.', 'Une pompe à chaleur utilise ce même cycle pour chauffer.'], mode:false }; }

// ---------- interface ----------
const MODELES = { tableau, chaudiere, split, cycle };
function vider(){ if(!modele) return; scene.remove(modele.groupe); modele.groupe.traverse(o => { if(o.isCSS2DObject && o.element) o.element.remove(); if(o.geometry) o.geometry.dispose(); }); pieces = []; tournants = []; flux = []; flammes = []; fondus = []; }
function charger(nom){
  if(!MODELES[nom]) nom = 'tableau'; vider(); const g = new THREE.Group(); const d = MODELES[nom](g); scene.add(g); modele = Object.assign(d, { nom, groupe:g });
  const vu = V(...(d.vue || [0.55, 0.3, 0.8])).normalize().multiplyScalar(d.dist * 1.03); cam.position.copy(d.cible).add(vu); ctl.target.copy(d.cible); ctl.update();
  document.querySelectorAll('#modeles button').forEach(b => b.classList.toggle('actif', b.dataset.m === nom));
  $('intro').textContent = d.intro; $('faits').innerHTML = '<ul>' + d.faits.map(f => '<li>' + f.replace(/[<>&]/g, '') + '</li>').join('') + '</ul>';
  $('bloc-mode').style.display = d.mode ? '' : 'none';
  $('pieces').innerHTML = ''; for(const p of pieces){ const b = document.createElement('button'); b.className = 'btn'; b.textContent = p.etiqDiv.textContent.split(' (')[0]; b.addEventListener('click', () => fiche(p)); $('pieces').appendChild(b); }
  eclater(+$('eclate').value / 100); noms($('noms').checked); $('info').style.display = 'none';
  try{ history.replaceState(null, '', '?m=' + nom); }catch(e){} }
function fiche(p){ $('info-corps').innerHTML = ''; const b = document.createElement('b'); b.className = 'nom'; b.textContent = p.nom; const r = document.createElement('p'); r.textContent = p.role; const s = document.createElement('p'); s.className = 'note'; s.textContent = '💡 ' + p.plus;
  $('info-corps').append(b, r, s); $('info').style.display = 'block'; }

$('modeles').addEventListener('click', e => { const b = e.target.closest('button[data-m]'); if(b) charger(b.dataset.m); });
$('eclate').addEventListener('input', () => { $('ecl-txt').textContent = $('eclate').value + ' %'; eclater(+$('eclate').value / 100); });
$('noms').addEventListener('change', () => noms($('noms').checked));
$('chaud').addEventListener('change', () => { modeChaud = $('chaud').checked; });
$('fermer').addEventListener('click', () => { $('info').style.display = 'none'; });
$('plier').addEventListener('click', () => $('panneau').classList.toggle('replie'));

// survol et clic sur une pièce
const ray = new THREE.Raycaster(), souris = new THREE.Vector2();
function pieceSous(e){ souris.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(souris, cam);
  const h = modele ? ray.intersectObject(modele.groupe, true).find(i => i.object.userData.piece) : null; return h ? pieces.find(p => p.cle === h.object.userData.piece) : null; }
rendu.domElement.addEventListener('pointermove', e => { const p = pieceSous(e), s = $('survol'); if(p){ s.textContent = p.nom; s.style.display = 'block'; s.style.left = (e.clientX + 14) + 'px'; s.style.top = (e.clientY + 10) + 'px'; } else s.style.display = 'none'; });
let bas = null; rendu.domElement.addEventListener('pointerdown', e => { bas = [e.clientX, e.clientY]; });
rendu.domElement.addEventListener('pointerup', e => { if(bas && Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) < 6){ const p = pieceSous(e); if(p) fiche(p); } bas = null; });
// sur grand écran, le panneau occupe la gauche : on décale le centre de la vue vers la droite
function cadrer(){ cam.aspect = innerWidth / innerHeight; if(innerWidth > 900) cam.setViewOffset(innerWidth, innerHeight, -Math.min(180, innerWidth * 0.11), 0, innerWidth, innerHeight); else cam.clearViewOffset(); cam.updateProjectionMatrix(); }
addEventListener('resize', () => { cadrer(); rendu.setSize(innerWidth, innerHeight); etiq.setSize(innerWidth, innerHeight); });
cadrer();

const horloge = new THREE.Clock();
function boucle(){ requestAnimationFrame(boucle); const dt = Math.min(horloge.getDelta(), 0.05);
  const tps = horloge.elapsedTime;
  if($('anim').checked){ for(const t of tournants){ if(t.osc) t.o.rotation[t.axe] = t.osc[0] + (t.osc[1] - t.osc[0]) * (0.5 + 0.5 * Math.sin(tps * t.osc[2])); else t.o.rotation[t.axe] += t.v * dt; } animerFlux(dt); for(const f of flammes){ f.scale.y = 0.85 + Math.random() * 0.3; } }
  ctl.update(); rendu.render(scene, cam); etiq.render(scene, cam); if(++image % 4 === 0 && $('noms').checked) deserrer(); }
let image = 0;
const demande = new URLSearchParams(location.search).get('m');
charger(MODELES[demande] ? demande : 'tableau'); animerFlux(0); $('chargement').remove(); boucle();
window.BATIMENT3D = { modeles:Object.keys(MODELES), charger, pieces:() => pieces.map(p => p.cle) };
