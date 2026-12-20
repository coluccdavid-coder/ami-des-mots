// Ami des mots — v15.08 : atelier du bâtiment en 3D. Quatre maquettes pédagogiques construites entièrement en code :
// tableau électrique d’un logement, chaudière murale à condensation, climatiseur split réversible, circuit frigorifique.
// Vue éclatée, noms des pièces, fiches, fluides animés (rouge : chaud ou haute pression ; bleu : froid ou basse pression).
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
const etiq = new CSS2DRenderer(); etiq.setSize(innerWidth, innerHeight); Object.assign(etiq.domElement.style, { position:'fixed', inset:'0', pointerEvents:'none' }); document.body.appendChild(etiq.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x10141c);
const pm = new THREE.PMREMGenerator(rendu); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
const cam = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 500);
const ctl = new OrbitControls(cam, rendu.domElement); ctl.enableDamping = true; ctl.dampingFactor = 0.08;
scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x2a2420, 0.7));
const soleil = new THREE.DirectionalLight(0xffffff, 1.5); soleil.position.set(10, 18, 14); scene.add(soleil);
const contre = new THREE.DirectionalLight(0x9fc0ff, 0.5); contre.position.set(-12, 6, -10); scene.add(contre);
const grille = new THREE.GridHelper(60, 60, 0x46506a, 0x2c3344); grille.position.y = -3.2; grille.material.transparent = true; grille.material.opacity = 0.35; scene.add(grille);

// ---------- matériaux et formes ----------
const MAT = {};
const mat = (c, o = {}) => { const k = c + JSON.stringify(o); return MAT[k] || (MAT[k] = new THREE.MeshStandardMaterial(Object.assign({ color:c, roughness:0.55, metalness:0.1 }, o))); };
const CUIVRE = { metalness:0.8, roughness:0.35 }, VERRE = { transparent:true, opacity:0.22, roughness:0.1, depthWrite:false };
const boite = (w, h, d, c, o) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c, o));
const cyl = (r, h, c, o, seg = 32) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat(c, o));
const tube = (pts, r, c, o) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), Math.max(16, pts.length * 12), r, 10, false), mat(c, o));
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function ailettes(w, h, d, n, c){   // bloc d’ailettes : échangeur (évaporateur, condenseur)
  const g = new THREE.Group(); for(let i = 0; i < n; i++){ const a = boite(w / n * 0.35, h, d, c, { metalness:0.6, roughness:0.4 }); a.position.x = -w / 2 + (i + 0.5) * w / n; g.add(a); }
  const t1 = tube([[-w / 2, h * 0.3, 0], [w / 2, h * 0.3, 0]], Math.min(h, d) * 0.08, 0xb87333, CUIVRE), t2 = tube([[-w / 2, -h * 0.3, 0], [w / 2, -h * 0.3, 0]], Math.min(h, d) * 0.08, 0xb87333, CUIVRE);
  g.add(t1, t2); return g; }
function helice(r, n, c){   // pales de ventilateur
  const g = new THREE.Group(); for(let i = 0; i < n; i++){ const p = boite(r * 0.9, r * 0.28, 0.04, c); p.position.x = r * 0.5; p.rotation.x = 0.35; const piv = new THREE.Group(); piv.add(p); piv.rotation.z = i * Math.PI * 2 / n; g.add(piv); }
  g.add(cyl(r * 0.18, 0.12, 0x333a44).rotateX(Math.PI / 2)); return g; }

// ---------- pièces, éclaté, étiquettes ----------
let modele = null, pieces = [], tournants = [], flux = [], flammes = [];
function piece(groupe, obj, cle, nom, role, plus, ecl){
  obj.traverse(o => { if(o.isMesh){ o.userData.piece = cle; } });
  groupe.add(obj); const p = { cle, nom, role, plus, obj, base:obj.position.clone(), ecl:ecl ? V(...ecl) : V(0, 0, 0) };
  const d = document.createElement('div'); d.className = 'etiq'; d.textContent = nom; d.addEventListener('click', e => { e.stopPropagation(); fiche(p); });
  const l = new CSS2DObject(d); l.visible = false; obj.add(l); p.etiquette = l; pieces.push(p); return p; }
function eclater(k){ for(const p of pieces) p.obj.position.copy(p.base).addScaledVector(p.ecl, k); }
function noms(v){ for(const p of pieces) p.etiquette.visible = v; }

// fluide animé : billes qui parcourent une courbe fermée ; couleur selon la position (chaud / froid)
function circuit(groupe, pts, couleur, n = 60, r = 0.07, ferme = true){
  const courbe = new THREE.CatmullRomCurve3(pts.map(p => V(...p)), ferme);
  const billes = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshStandardMaterial({ roughness:0.3, emissiveIntensity:0.6 }), n);
  billes.frustumCulled = false; groupe.add(billes); const f = { courbe, billes, n, couleur, t:0 }; flux.push(f); return f; }
const ROUGE = new THREE.Color(0xff4a3a), ORANGE = new THREE.Color(0xffa040), BLEU = new THREE.Color(0x3aa0ff), CYAN = new THREE.Color(0x7fe0ff);
const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), s1 = V(1, 1, 1);
function animerFlux(dt){ for(const f of flux){ f.t = (f.t + dt * 0.06) % 1;
  for(let i = 0; i < f.n; i++){ const u = (f.t + i / f.n) % 1; const p = f.courbe.getPointAt(u); m4.compose(p, q0, s1); f.billes.setMatrixAt(i, m4); f.billes.setColorAt(i, f.couleur(u)); }
  f.billes.instanceMatrix.needsUpdate = true; if(f.billes.instanceColor) f.billes.instanceColor.needsUpdate = true; } }

// ---------- maquette 1 : tableau électrique ----------
function tableau(g){
  piece(g, boite(4.6, 5.6, 0.25, 0xe9ecef), 'coffret', 'Coffret', 'Il regroupe et protège tous les appareils de protection du logement.', 'La NF C 15-100 impose une réserve d’au moins 20 % de place pour ajouter des circuits.', [0, 0, -1.2]);
  const porte = boite(4.4, 5.4, 0.06, 0xbfd7ff, VERRE); porte.position.z = 0.95; piece(g, porte, 'porte', 'Porte transparente', 'Elle protège des contacts directs tout en laissant voir les appareils.', 'On la ferme toujours après une intervention.', [-3.5, 0, 1.5]);
  const rangs = [1.75, 0.45, -0.85];
  for(let r = 0; r < 3; r++){ const rail = boite(4.1, 0.25, 0.05, 0x9aa3ad, { metalness:0.7 }); rail.position.set(0, rangs[r], 0.15); g.add(rail); }
  const mod = (x, y, w, c, cle, nom, role, plus, ecl, manette = 0x222831) => { const m = new THREE.Group(); const corps = boite(w, 0.95, 0.65, c); m.add(corps);
    const man = boite(Math.min(0.14, w * 0.5), 0.22, 0.12, manette); man.position.set(0, 0.12, 0.38); m.add(man); m.position.set(x, y, 0.5); return piece(g, m, cle, nom, role, plus, ecl); };
  mod(-1.5, rangs[0], 0.9, 0xf4f4f2, 'branchement', 'Disjoncteur de branchement', 'Il coupe tout le logement et limite la puissance à celle de l’abonnement.', 'Il est différentiel (500 mA) : il protège contre l’incendie, pas les personnes.', [0, 0, 2.6], 0xd23b2b);
  mod(-0.45, rangs[0], 0.36, 0xf4f4f2, 'parafoudre', 'Parafoudre', 'Il protège les appareils contre les surtensions dues à la foudre.', 'Il est obligatoire dans certaines zones très orageuses.', [0, 0, 2.6], 0x2f9e44);
  mod(0.2, rangs[0], 0.36, 0xf4f4f2, 'contacteur', 'Contacteur jour-nuit', 'Il met en marche le chauffe-eau pendant les heures creuses.', 'Il est piloté par le signal du compteur.', [0, 0, 2.6]);
  const ids = [['diff1', 'Interrupteur différentiel 30 mA (rangée 2)'], ['diff2', 'Interrupteur différentiel 30 mA type A (rangée 3)']];
  const circ = [['Éclairage 1,5 mm² – 16 A', 'l’éclairage'], ['Prises 2,5 mm² – 20 A', 'les prises'], ['Lave-linge 2,5 mm² – 20 A', 'le lave-linge'], ['Plaques 6 mm² – 32 A', 'la plaque de cuisson'], ['Chauffe-eau 2,5 mm² – 20 A', 'le chauffe-eau'], ['Volets 1,5 mm² – 16 A', 'les volets roulants'], ['Four 2,5 mm² – 20 A', 'le four'], ['Prises cuisine 2,5 mm² – 20 A', 'les prises de la cuisine']];
  for(let r = 1; r < 3; r++){ const y = rangs[r];
    mod(-1.55, y, 0.72, 0xf4f4f2, ids[r - 1][0], ids[r - 1][1], 'Il coupe les circuits de sa rangée dès qu’une fuite de courant de 30 mA passe vers la terre : il protège les personnes.', 'On le teste chaque mois avec le bouton « T ».', [0, 0, 2.2 + r * 0.4], 0x1c6dd0);
    for(let i = 0; i < 4; i++){ const [nom, quoi] = circ[(r - 1) * 4 + i]; const c = r === 1 ? 0x1c7ed6 : 0x37b24d;
      mod(-0.7 + i * 0.5, y, 0.36, 0xf4f4f2, 'dj' + r + i, 'Disjoncteur : ' + nom, 'Il protège le circuit de ' + quoi + ' contre les surcharges et les courts-circuits.', 'Son calibre doit correspondre à la section du câble.', [0, 0, 2.2 + r * 0.4], c); }
    const peigne = boite(2.6, 0.06, 0.08, 0xc98a3d, CUIVRE); peigne.position.set(0, y + 0.55, 0.55); piece(g, peigne, 'peigne' + r, 'Peigne d’alimentation', 'Il distribue la phase et le neutre d’un appareil à l’autre dans la rangée.', 'Il évite les pontages par fils, sources d’échauffement.', [0, 0.35, 2.0 + r * 0.4]); }
  const bt = new THREE.Group(); bt.add(boite(3.2, 0.25, 0.25, 0x37b24d)); for(let i = 0; i < 12; i++){ const v = boite(0.1, 0.2, 0.3, 0xf2c94c); v.position.x = -1.5 + i * 0.27; bt.add(v); } bt.position.set(0, -1.9, 0.4);
  piece(g, bt, 'terre', 'Bornier de terre', 'Tous les conducteurs vert-jaune y sont raccordés, puis reliés à la prise de terre.', 'Sans terre, le différentiel ne peut pas protéger correctement.', [0, -1.2, 1.4]);
  const bn = boite(3.2, 0.25, 0.25, 0x1971c2); bn.position.set(0, -2.35, 0.4); piece(g, bn, 'neutre', 'Bornier de neutre', 'Il réunit les conducteurs de neutre, toujours de couleur bleue.', 'Le neutre ne doit jamais être confondu avec la terre.', [0, -1.6, 1.4]);
  const cables = new THREE.Group(); cables.add(tube([[-1.8, -4.5, 0.3], [-1.8, -2.8, 0.3], [-1.6, 1.0, 0.45], [-1.5, 1.4, 0.5]], 0.07, 0x7a4b2a), tube([[-1.6, -4.5, 0.3], [-1.6, -2.6, 0.3], [-1.45, 1.0, 0.45], [-1.35, 1.4, 0.5]], 0.07, 0x1971c2), tube([[-1.4, -4.5, 0.3], [-1.4, -2.2, 0.3], [-1.2, -1.9, 0.4]], 0.07, 0x9acd32));
  piece(g, cables, 'arrivee', 'Arrivée : phase (marron), neutre (bleu), terre (vert-jaune)', 'L’arrivée du réseau en 230 V et la liaison à la prise de terre.', 'Couper le disjoncteur de branchement avant toute intervention, puis vérifier l’absence de tension.', [0, -1.5, 0]);
  return { dist:13, cible:V(0, 0, 0), intro:'Tableau d’un logement : disjoncteur de branchement, deux interrupteurs différentiels 30 mA et leurs disjoncteurs divisionnaires, peignes, borniers de terre et de neutre.',
    faits:['Le différentiel protège les personnes ; le disjoncteur protège les câbles.', 'Calibre et section vont ensemble : 1,5 mm² → 16 A, 2,5 mm² → 20 A, 6 mm² → 32 A.', 'Vert-jaune : terre ; bleu : neutre ; marron, rouge ou noir : phase.', 'On consigne avant d’intervenir : couper, condamner, vérifier l’absence de tension.'], mode:false }; }

// ---------- maquette 2 : chaudière murale à condensation ----------
function chaudiere(g){
  const carter = boite(3.2, 5.2, 2.0, 0xf1f3f5, { transparent:true, opacity:0.18, depthWrite:false }); piece(g, carter, 'carter', 'Carrosserie', 'Elle protège les organes et isole la chambre de combustion étanche.', 'Une chaudière étanche prend l’air dehors et rejette les fumées dehors par la ventouse.', [0, 0, 3.2]);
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
  const si = new THREE.Group(); si.add(tube([[0.9, -1.0, -0.3], [0.9, -1.8, -0.3], [1.1, -2.1, -0.3], [1.3, -1.8, -0.3], [1.3, -3.6, -0.3]], 0.07, 0xe9ecef, { transparent:true, opacity:0.75 })); piece(g, si, 'siphon', 'Siphon des condensats', 'Il évacue l’eau acide issue de la condensation des fumées vers les eaux usées.', 'Un siphon bouché peut mettre la chaudière en sécurité.', [2.2, -0.8, 0]);
  const tp = new THREE.Group(); const T = [[-1.2, 0xe03131, 'départ'], [-0.6, 0x1c7ed6, 'retour'], [0, 0xfab005, 'gaz'], [0.6, 0x74c0fc, 'eau froide'], [1.2, 0xff922b, 'eau chaude']];
  for(const [x, c] of T){ const t = cyl(0.11, 1.4, c, CUIVRE); t.position.set(x, -3.1, 0.2); tp.add(t); }
  piece(g, tp, 'raccords', 'Raccords : départ (rouge), retour (bleu), gaz (jaune), eau froide, eau chaude', 'Les canalisations qui relient la chaudière au chauffage, au gaz et à l’eau sanitaire.', 'Un essai d’étanchéité est obligatoire sur la partie gaz après intervention.', [0, -1.6, 0]);
  const pan = new THREE.Group(); pan.add(boite(2.6, 0.7, 0.2, 0x343a40)); const ecr = boite(0.9, 0.4, 0.05, 0x63e6be, { emissive:0x0ca678, emissiveIntensity:0.6 }); ecr.position.set(-0.6, 0, 0.12); pan.add(ecr);
  const mano = cyl(0.22, 0.06, 0xf8f9fa).rotateX(Math.PI / 2); mano.position.set(0.7, 0, 0.12); pan.add(mano); pan.position.set(0, -2.2, 1.0);
  piece(g, pan, 'commande', 'Tableau de commande et manomètre', 'Il règle les températures et affiche la pression du circuit (entre 1 et 2 bars à froid).', 'Une pression trop basse peut indiquer une fuite.', [0, -0.5, 2.6]);
  circuit(g, [[-0.6, -3.8, 0.2], [-0.6, -1.3, 0.2], [-0.4, 0.2, 0.6], [0.6, 1.0, 0.0], [0, 1.9, -0.6], [-0.6, 1.4, 0.4], [-1.2, 0.0, 0.3], [-1.2, -3.8, 0.2], [-0.9, -4.6, 0.2]], u => u < 0.25 ? BLEU : u < 0.45 ? BLEU.clone().lerp(ROUGE, (u - 0.25) / 0.2) : ROUGE, 46, 0.075);
  return { dist:14, cible:V(0, -0.2, 0), intro:'Chaudière murale étanche à condensation : brûleur, échangeur, ventilateur, ventouse, vase d’expansion, circulateur, soupape et siphon des condensats. Les billes montrent l’eau du chauffage : froide au retour, chaude au départ.',
    faits:['Entretien obligatoire chaque année, avec mesure du monoxyde de carbone.', 'Pression normale : 1 à 2 bars à froid ; soupape vers 3 bars.', 'La condensation récupère la chaleur contenue dans la vapeur d’eau des fumées.', 'Depuis juillet 2022, on n’installe plus de chaudière fioul neuve.'], mode:false }; }

// ---------- maquette 3 : climatiseur split réversible ----------
let modeChaud = false;
function split(g){
  const mur = boite(0.4, 7, 1.4, 0xced4da, { roughness:0.9 }); mur.position.set(0, 0.3, -1.3); g.add(mur);
  const ui = boite(3.6, 1.1, 1.0, 0xf8f9fa, { transparent:true, opacity:0.35, depthWrite:false }); ui.position.set(-2.6, 2.6, 0); piece(g, ui, 'ui', 'Unité intérieure', 'Elle souffle l’air refroidi (ou réchauffé) dans la pièce.', 'On nettoie ses filtres régulièrement.', [-1.2, 0.8, 0]);
  const evap = ailettes(3.0, 0.7, 0.25, 26, 0xced4da); evap.position.set(-2.6, 2.7, -0.2); piece(g, evap, 'evaporateur', 'Échangeur intérieur (évaporateur en mode froid)', 'Le fluide froid y absorbe la chaleur de l’air de la pièce.', 'En mode chauffage, il devient condenseur et cède la chaleur à la pièce.', [-1.2, 1.4, -0.8]);
  const tan = cyl(0.22, 3.0, 0x868e96).rotateZ(Math.PI / 2); const tanG = new THREE.Group(); tanG.add(tan); tanG.position.set(-2.6, 2.3, 0.25); tournants.push({ o:tanG, axe:'x', v:8 }); piece(g, tanG, 'tangentiel', 'Ventilateur tangentiel', 'Ce long rouleau brasse l’air de la pièce à travers l’échangeur.', 'Sa vitesse règle le débit d’air et le bruit.', [-1.2, 0.2, 1.2]);
  const filtre = boite(3.0, 0.05, 0.8, 0x99e9f2, { transparent:true, opacity:0.6 }); filtre.position.set(-2.6, 3.15, 0); piece(g, filtre, 'filtre', 'Filtres à air', 'Ils retiennent poussières et particules.', 'Encrassés, ils réduisent l’efficacité et la qualité de l’air.', [-1.2, 1.6, 0]);
  const bac = boite(3.2, 0.12, 0.6, 0xadb5bd); bac.position.set(-2.6, 2.05, -0.1); piece(g, bac, 'bac', 'Bac et évacuation des condensats', 'L’eau de l’air qui se condense sur l’échangeur y est recueillie puis évacuée.', 'Elle doit rejoindre une évacuation, jamais couler sur le sol.', [-1.2, -0.6, 0]);
  const ue = boite(3.0, 2.4, 1.3, 0xe9ecef, { transparent:true, opacity:0.3, depthWrite:false }); ue.position.set(3.2, -1.9, 0); piece(g, ue, 'ue', 'Unité extérieure', 'Elle contient le compresseur et l’échangeur extérieur.', 'Elle doit être posée de façon à limiter le bruit pour les voisins.', [1.6, -0.4, 0]);
  const cond = ailettes(2.6, 2.0, 0.2, 22, 0xadb5bd); cond.position.set(3.2, -1.9, -0.55); piece(g, cond, 'condenseur', 'Échangeur extérieur (condenseur en mode froid)', 'Le fluide chaud y rejette dehors la chaleur prise dans la pièce.', 'En mode chauffage, il devient évaporateur et capte la chaleur de l’air extérieur.', [1.8, 0, -1.6]);
  const hv = helice(0.8, 3, 0x343a40); const hvG = new THREE.Group(); hvG.add(hv); hvG.position.set(2.6, -1.9, 0.55); tournants.push({ o:hv, axe:'z', v:7 }); piece(g, hvG, 'helicoide', 'Ventilateur hélicoïde', 'Il fait passer l’air extérieur à travers l’échangeur.', 'Ne jamais obstruer la grille de soufflage.', [1.6, 0, 1.8]);
  const comp = cyl(0.45, 1.2, 0x2b2b2b, { metalness:0.6 }); comp.position.set(4.0, -2.4, 0.15); piece(g, comp, 'compresseur', 'Compresseur', 'Il aspire le fluide gazeux et le comprime : sa pression et sa température montent.', 'C’est le cœur de l’installation et son principal consommateur d’électricité.', [2.4, -0.6, 1.0]);
  const v4 = new THREE.Group(); v4.add(cyl(0.12, 0.5, 0xb87333, CUIVRE).rotateZ(Math.PI / 2)); v4.position.set(4.0, -1.4, 0.2); piece(g, v4, 'vanne4', 'Vanne quatre voies', 'Elle inverse le sens du fluide pour passer du froid au chauffage.', 'C’est elle qui rend la climatisation réversible.', [2.4, 0.6, 1.0]);
  const det = cyl(0.08, 0.4, 0xfab005, CUIVRE); det.position.set(2.0, -2.8, 0.3); piece(g, det, 'detendeur', 'Détendeur électronique', 'Il fait chuter la pression du fluide liquide, qui devient très froid.', 'Il dose le fluide envoyé à l’échangeur qui doit absorber la chaleur.', [0.8, -1.2, 1.0]);
  const liaison = new THREE.Group(); liaison.add(tube([[-1.0, 2.4, -0.2], [0, 2.4, -0.2], [0.8, 2.0, -0.2], [1.6, -0.4, -0.2], [2.0, -1.0, -0.2]], 0.1, 0x343a40), tube([[-1.0, 2.2, 0.1], [0, 2.2, 0.1], [0.8, 1.8, 0.1], [1.6, -0.6, 0.1], [2.0, -1.2, 0.1]], 0.06, 0x495057));
  piece(g, liaison, 'liaisons', 'Liaisons frigorifiques isolées', 'Deux tubes de cuivre relient les unités : la ligne gaz (gros diamètre) et la ligne liquide.', 'Raccords parfaitement étanches ; on tire au vide avant la mise en service.', [0, 0, -1.4]);
  const evac = tube([[-1.2, 2.0, -0.4], [-0.2, 1.9, -0.4], [0.4, 1.0, -0.4], [0.4, -3.2, -0.4]], 0.05, 0xf1f3f5); piece(g, evac, 'evacuation', 'Tuyau d’évacuation des condensats', 'Il conduit l’eau de condensation vers une évacuation.', 'Il faut une pente suffisante ou une pompe de relevage.', [0, -0.8, -2.0]);
  circuit(g, [[4.0, -2.4, 0.6], [4.0, -1.4, 0.6], [2.2, -1.0, 0.0], [1.0, 2.0, -0.05], [-1.2, 2.6, 0.0], [-3.8, 2.7, -0.2], [-1.2, 2.3, 0.05], [1.0, 1.7, 0.1], [2.0, -2.8, 0.6], [3.2, -2.9, -0.4], [4.4, -2.9, 0.3]],
    u => { const interieur = u > 0.3 && u < 0.72; const chaudIci = modeChaud ? interieur : !interieur; return chaudIci ? (u < 0.12 || u > 0.9 ? ROUGE : ORANGE) : (u > 0.72 && u < 0.82 ? CYAN : BLEU); }, 64, 0.07);
  return { dist:15, cible:V(0.4, 0.2, 0), intro:'Climatiseur split réversible : unité intérieure (échangeur, ventilateur tangentiel, filtres, bac à condensats), unité extérieure (compresseur, échangeur, ventilateur, vanne quatre voies, détendeur) et liaisons frigorifiques.',
    faits:['Mode froid : la chaleur de la pièce est rejetée dehors ; mode chauffage : la vanne quatre voies inverse le cycle.', 'Le SEER mesure l’efficacité saisonnière en froid.', 'Consigne conseillée : pas plus de 5 à 7 °C sous la température extérieure.', 'Manipuler le fluide demande une attestation d’aptitude ; il est toujours récupéré.'], mode:true }; }

// ---------- maquette 4 : circuit frigorifique ----------
function cycle(g){
  const comp = cyl(0.7, 1.6, 0x2b2b2b, { metalness:0.6 }); comp.position.set(3, -2, 0); piece(g, comp, 'compresseur', 'Compresseur', 'Il aspire le gaz basse pression et le refoule en gaz chaud haute pression.', 'Il ne doit jamais aspirer de liquide : on vérifie la surchauffe.', [1.4, -1.2, 0]);
  const cond = ailettes(4, 1.2, 0.5, 30, 0xff8787); cond.position.set(0, 2.4, 0); piece(g, cond, 'condenseur', 'Condenseur', 'Le gaz chaud y cède sa chaleur et se liquéfie.', 'Sur un réfrigérateur, c’est la grille chaude à l’arrière.', [0, 1.6, 0]);
  const det = new THREE.Group(); det.add(cyl(0.25, 0.7, 0xfab005, CUIVRE)); const vol = cyl(0.3, 0.08, 0x343a40); vol.position.y = 0.45; det.add(vol); det.position.set(-3, 0.2, 0); piece(g, det, 'detendeur', 'Détendeur', 'Il fait chuter brutalement la pression du liquide, qui devient très froid.', 'Il dose le débit de fluide vers l’évaporateur.', [-1.6, 0, 0]);
  const evap = ailettes(4, 1.2, 0.5, 30, 0x74c0fc); evap.position.set(-0.4, -2.4, 0); piece(g, evap, 'evaporateur', 'Évaporateur', 'Le fluide froid y absorbe la chaleur et s’évapore.', 'C’est la partie froide : dans un réfrigérateur, elle est à l’intérieur.', [0, -1.6, 0]);
  const tuy = new THREE.Group(); tuy.add(tube([[3, -1.2, 0], [3, 2.4, 0], [2, 2.4, 0]], 0.1, 0xb87333, CUIVRE), tube([[-2, 2.4, 0], [-3, 2.4, 0], [-3, 0.55, 0]], 0.1, 0xb87333, CUIVRE), tube([[-3, -0.15, 0], [-3, -2.4, 0], [-2.4, -2.4, 0]], 0.1, 0xb87333, CUIVRE), tube([[1.6, -2.4, 0], [2.3, -2.4, 0], [2.3, -2.0, 0]], 0.1, 0xb87333, CUIVRE));
  piece(g, tuy, 'tuyauteries', 'Tuyauteries en cuivre', 'Elles relient les quatre organes en un circuit fermé.', 'Le circuit doit être parfaitement étanche : une fuite pollue et fait chuter les performances.', [0, 0, -1.2]);
  const zones = [['HP gaz chaud', 3.6, 0.8], ['HP liquide', -3.8, 1.6], ['BP mélange très froid', -3.9, -1.3], ['BP gaz', 2.4, -3.3]];
  for(const [t, x, y] of zones){ const d = document.createElement('div'); d.className = 'etiq'; d.textContent = t; d.style.background = /HP/.test(t) ? 'rgba(224,49,49,.75)' : 'rgba(28,126,214,.75)'; const l = new CSS2DObject(d); l.position.set(x, y, 0.5); g.add(l); }
  circuit(g, [[3, -1.2, 0], [3, 2.4, 0], [0, 2.4, 0], [-3, 2.4, 0], [-3, 0.2, 0], [-3, -2.4, 0], [0, -2.4, 0], [2.3, -2.4, 0], [3, -2.0, 0]], u => u < 0.22 ? ROUGE : u < 0.42 ? ROUGE.clone().lerp(ORANGE, (u - 0.22) / 0.2) : u < 0.55 ? ORANGE.clone().lerp(CYAN, (u - 0.42) / 0.13) : u < 0.8 ? CYAN.clone().lerp(BLEU, (u - 0.55) / 0.25) : BLEU, 70, 0.09);
  return { dist:14, cible:V(0, 0, 0), intro:'Le cycle de base de tout appareil de froid, de climatisation ou de pompe à chaleur : compresseur, condenseur, détendeur, évaporateur. Le fluide change d’état pour transporter la chaleur.',
    faits:['Côté haute pression (HP) : compresseur → condenseur → détendeur.', 'Côté basse pression (BP) : détendeur → évaporateur → compresseur.', 'Le froid ne se fabrique pas : on déplace la chaleur d’un endroit à un autre.', 'Une pompe à chaleur utilise ce même cycle pour chauffer.'], mode:false }; }

// ---------- interface ----------
const MODELES = { tableau, chaudiere, split, cycle };
function vider(){ if(!modele) return; scene.remove(modele.groupe); modele.groupe.traverse(o => { if(o.isCSS2DObject && o.element) o.element.remove(); if(o.geometry) o.geometry.dispose(); }); pieces = []; tournants = []; flux = []; flammes = []; }
function charger(nom){
  if(!MODELES[nom]) nom = 'tableau'; vider(); const g = new THREE.Group(); const d = MODELES[nom](g); scene.add(g); modele = Object.assign(d, { nom, groupe:g });
  cam.position.set(d.cible.x + d.dist * 0.55, d.cible.y + d.dist * 0.3, d.cible.z + d.dist * 0.8); ctl.target.copy(d.cible); ctl.update();
  document.querySelectorAll('#modeles button').forEach(b => b.classList.toggle('actif', b.dataset.m === nom));
  $('intro').textContent = d.intro; $('faits').innerHTML = '<ul>' + d.faits.map(f => '<li>' + f.replace(/[<>&]/g, '') + '</li>').join('') + '</ul>';
  $('bloc-mode').style.display = d.mode ? '' : 'none';
  $('pieces').innerHTML = ''; for(const p of pieces){ const b = document.createElement('button'); b.className = 'btn'; b.textContent = p.nom.split(' : ')[0].split(' (')[0]; b.addEventListener('click', () => fiche(p)); $('pieces').appendChild(b); }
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
addEventListener('resize', () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); rendu.setSize(innerWidth, innerHeight); etiq.setSize(innerWidth, innerHeight); });

const horloge = new THREE.Clock();
function boucle(){ requestAnimationFrame(boucle); const dt = Math.min(horloge.getDelta(), 0.05);
  if($('anim').checked){ for(const t of tournants) t.o.rotation[t.axe] += t.v * dt; animerFlux(dt); for(const f of flammes){ f.scale.y = 0.85 + Math.random() * 0.3; } }
  ctl.update(); rendu.render(scene, cam); etiq.render(scene, cam); }
const demande = new URLSearchParams(location.search).get('m');
charger(MODELES[demande] ? demande : 'tableau'); animerFlux(0); $('chargement').remove(); boucle();
window.BATIMENT3D = { modeles:Object.keys(MODELES), charger, pieces:() => pieces.map(p => p.cle) };
