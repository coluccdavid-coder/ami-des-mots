// Ami des mots — v15.62 : 🚨 scène d’infraction en 3D (concours de technicien de police scientifique).
// Un appartement cambriolé, construit entièrement en code : parquet, murs enduits, plinthes, porte forcée, fenêtre brisée,
// commode fouillée, table, chaises, canapé, tapis, bibliothèque, plafonnier ; textures dessinées à la volée, ombres douces,
// éclairage photographique quand il est disponible. Déroulé d’une vraie constatation :
//   🥼 s’équiper → 📷 vue d’ensemble → examiner chaque objet → 📷 photo avec témoin métrique → choisir la technique
//   → cavalier numéroté posé dans la scène + scellé → 🔦 lumière spécialisée pour les traces latentes → rapport noté sur 100.
// Données des traces : js/scene-pts-3d-donnees.js (window.SCENE_PTS). Rien n’est envoyé ; le meilleur score reste sur l’appareil.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {qualiteAuto, aoDemiDefinition} from './perf-3d.js';
import {eclairagePhoto} from './eclairage-photo-3d.js';
const T = s => { if(typeof s !== 'string' || !s) return s; return window.T3D ? window.T3D(s) : s; };
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
const D = window.SCENE_PTS, CHOIX = window.SCENE_PTS_CHOIX || 'appartement';
const mobile = matchMedia('(max-width:700px)').matches;

// ---------- rendu ----------
const rendu = new THREE.WebGLRenderer({ antialias:true }); rendu.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.75 : 2.25)); rendu.setSize(innerWidth, innerHeight);
rendu.outputColorSpace = THREE.SRGBColorSpace; rendu.toneMapping = THREE.ACESFilmicToneMapping; rendu.toneMappingExposure = 0.92;
rendu.shadowMap.enabled = true; rendu.shadowMap.type = THREE.PCFSoftShadowMap; $('scene').appendChild(rendu.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0d1118);
const pm = new THREE.PMREMGenerator(rendu); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; eclairagePhoto(rendu, scene, 'studio', { intensite:0.55 });
const cam = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.03, 60);
const ctl = new OrbitControls(cam, rendu.domElement); ctl.enableDamping = true; ctl.dampingFactor = 0.08; ctl.minDistance = 0.25; ctl.maxDistance = 3.4; ctl.maxPolarAngle = Math.PI * 0.92; ctl.screenSpacePanning = true;

// ---------- textures dessinées ----------
function toile(w, h, dessin){ const c = document.createElement('canvas'); c.width = w; c.height = h; dessin(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
let graine = 7; const alea = () => (graine = (graine * 16807) % 2147483647) / 2147483647;
const texParquet = toile(1024, 1024, (g, w, h) => { const lame = 64; for(let y = 0; y < h; y += lame){ let x = -Math.floor(alea() * 300);
    while(x < w){ const L = 260 + alea() * 220, v = 0.82 + alea() * 0.3; g.fillStyle = `rgb(${Math.round(150 * v)},${Math.round(104 * v)},${Math.round(66 * v)})`; g.fillRect(x, y, L, lame);
      for(let k = 0; k < 14; k++){ g.strokeStyle = `rgba(70,40,20,${0.05 + alea() * 0.08})`; g.lineWidth = 1 + alea() * 2; g.beginPath(); const yy = y + alea() * lame; g.moveTo(x, yy); g.bezierCurveTo(x + L / 3, yy + (alea() - 0.5) * 8, x + 2 * L / 3, yy + (alea() - 0.5) * 8, x + L, yy + (alea() - 0.5) * 6); g.stroke(); }
      g.fillStyle = 'rgba(40,24,12,.55)'; g.fillRect(x, y, 2, lame); x += L; }
    g.fillStyle = 'rgba(40,24,12,.6)'; g.fillRect(0, y, w, 2); } });
texParquet.wrapS = texParquet.wrapT = THREE.RepeatWrapping; texParquet.repeat.set(3, 2.5);
const texEnduit = toile(512, 512, (g, w, h) => { g.fillStyle = '#e9e2d4'; g.fillRect(0, 0, w, h); for(let i = 0; i < 9000; i++){ const v = alea(); g.fillStyle = `rgba(${v < .5 ? '120,110,95' : '255,255,250'},${0.03 + alea() * 0.05})`; g.fillRect(alea() * w, alea() * h, 1 + alea() * 3, 1 + alea() * 3); } });
texEnduit.wrapS = texEnduit.wrapT = THREE.RepeatWrapping; texEnduit.repeat.set(3, 1.5);
const texTapis = toile(512, 512, (g, w, h) => { g.fillStyle = '#6d2f2a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a36a'; g.lineWidth = 10; g.strokeRect(24, 24, w - 48, h - 48); g.lineWidth = 3; g.strokeRect(48, 48, w - 96, h - 96);
  for(let i = 0; i < 6; i++) for(let j = 0; j < 6; j++){ g.fillStyle = (i + j) % 2 ? '#8a4036' : '#2f3b5a'; g.beginPath(); const cx = 90 + i * 66, cy = 90 + j * 66; g.moveTo(cx, cy - 22); g.lineTo(cx + 22, cy); g.lineTo(cx, cy + 22); g.lineTo(cx - 22, cy); g.fill(); }
  for(let i = 0; i < 20000; i++){ g.fillStyle = `rgba(0,0,0,${alea() * 0.08})`; g.fillRect(alea() * w, alea() * h, 1, 2); } });
const texPapier = toile(256, 340, (g, w, h) => { g.fillStyle = '#f7f4ec'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(40,60,120,.55)'; g.lineWidth = 1.5; for(let y = 40; y < h - 20; y += 16){ g.beginPath(); g.moveTo(24, y); let x = 24; while(x < w - 24){ x += 4 + alea() * 6; g.lineTo(x, y + (alea() - 0.5) * 3); } g.stroke(); } });
// Trace papillaire (verticille) pour les traces latentes, et semelle pour les traces de poussière.
const texEmpreinte = toile(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(190,255,240,0.95)'; g.lineWidth = 3.2; for(let r = 8; r < 110; r += 8){ g.beginPath(); for(let a = 0; a <= Math.PI * 2 + 0.05; a += 0.08){ const rr = r * (1 + 0.06 * Math.sin(a * 3 + r)), x = w / 2 + Math.cos(a) * rr * 0.78, y = h / 2 + Math.sin(a) * rr; if(a === 0) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke(); }
  g.globalCompositeOperation = 'destination-out'; const gr = g.createRadialGradient(w / 2, h / 2, 60, w / 2, h / 2, 125); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
const texSemelle = toile(160, 420, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(120,100,80,0.55)'; g.beginPath(); g.ellipse(w / 2, 120, 62, 112, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(w / 2, 335, 48, 72, 0, 0, Math.PI * 2); g.fill();
  g.globalCompositeOperation = 'destination-out'; g.strokeStyle = 'black'; g.lineWidth = 7; for(let y = 30; y < 400; y += 22){ g.beginPath(); g.moveTo(10, y); g.lineTo(w - 10, y + 8); g.stroke(); } });
const texCavalier = n => toile(128, 128, (g, w, h) => { g.fillStyle = '#ffcc1f'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; g.font = 'bold 84px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), w / 2, h / 2 + 4); });

// ---------- matériaux ----------
const mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color:c, roughness:0.7, metalness:0 }, o));
const M = { parquet:mat(0xffffff, { map:texParquet, roughness:0.45 }), mur:mat(0xffffff, { map:texEnduit, roughness:0.95 }), plafond:mat(0xf3f1ec, { roughness:1 }), plinthe:mat(0xf5f3ee, { roughness:0.5 }),
  bois:mat(0x7a5232, { roughness:0.5 }), boisClair:mat(0xb08a5e, { roughness:0.55 }), vernis:mat(0x5c3a22, { roughness:0.28 }), metal:mat(0xc8c8c8, { metalness:0.9, roughness:0.3 }), laiton:mat(0xc9a24a, { metalness:1, roughness:0.35 }),
  tissu:mat(0x3d5468, { roughness:0.95 }), tissu2:mat(0x52677c, { roughness:0.95 }), tapis:mat(0xffffff, { map:texTapis, roughness:1 }), verre:new THREE.MeshPhysicalMaterial({ color:0xe8f2f6, roughness:0.04, transmission:0.85, thickness:0.01, transparent:true, opacity:0.5, clearcoat:1 }),
  papier:mat(0xffffff, { map:texPapier, roughness:0.9, side:THREE.DoubleSide }), canette:mat(0xc0262c, { metalness:0.8, roughness:0.3 }), laine:mat(0x22252b, { roughness:1 }), noir:mat(0x18191c, { roughness:0.6 }), fibre:mat(0xd0141b, { roughness:0.8, emissive:0x300000 }),
  livre:[0x8a2f2a, 0x2f4f7a, 0x3b6a45, 0xc8a145, 0x5a3c6e, 0x1f2a36, 0x9a5a2a].map(c => mat(c, { roughness:0.8 })) };
// Boîte aux arêtes adoucies (biseau extrudé) : les meubles ne paraissent plus en carton.
const CACHE = new Map();
function boiteRonde(l, h, p){ const k = [l, h, p].map(v => v.toFixed(3)).join('|'); if(CACHE.has(k)) return CACHE.get(k);
  const r = Math.min(0.012, Math.min(l, h, p) * 0.18); if(r < 0.002){ const g = new THREE.BoxGeometry(l, h, p); CACHE.set(k, g); return g; }
  const f = new THREE.Shape(), w = l / 2 - r, hh = h / 2 - r; f.moveTo(-w, -h / 2); f.lineTo(w, -h / 2); f.quadraticCurveTo(l / 2, -h / 2, l / 2, -hh); f.lineTo(l / 2, hh); f.quadraticCurveTo(l / 2, h / 2, w, h / 2); f.lineTo(-w, h / 2); f.quadraticCurveTo(-l / 2, h / 2, -l / 2, hh); f.lineTo(-l / 2, -hh); f.quadraticCurveTo(-l / 2, -h / 2, -w, -h / 2);
  const g = new THREE.ExtrudeGeometry(f, { depth:Math.max(0.001, p - 2 * r), bevelEnabled:true, bevelThickness:r, bevelSize:r * 0.6, bevelSegments:2, curveSegments:3 }); g.translate(0, 0, -(p - 2 * r) / 2); g.computeVertexNormals(); CACHE.set(k, g); return g; }
const boite = (l, h, p, m, x, y, z, parent = scene) => { const o = new THREE.Mesh(boiteRonde(l, h, p), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
const matLatente = new THREE.MeshBasicMaterial({ map:texEmpreinte, transparent:true, opacity:0.9, depthWrite:false, side:THREE.DoubleSide, blending:THREE.AdditiveBlending });
const latente = (w, h, parent, x, y, z, rx = 0, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), matLatente); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.visible = false; parent.add(m); return m; };
const plan = (w, h, m, x, y, z, rx = 0, ry = 0, parent = scene) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.rotation.set(rx, ry, 0); o.receiveShadow = true; parent.add(o); return o; };

// ---------- scène 1 : appartement cambriolé (6 × 5 m, 2,6 m sous plafond) ----------
let LX = 3, LZ = 2.5, H = 2.6;
function appartement(){
  LX = 3; LZ = 2.5; H = 2.6;
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(LX * 2, LZ * 2), M.parquet); sol.rotation.x = -Math.PI / 2; sol.receiveShadow = true; scene.add(sol);
  const plafond = new THREE.Mesh(new THREE.PlaneGeometry(LX * 2, LZ * 2), M.plafond); plafond.rotation.x = Math.PI / 2; plafond.position.y = H; scene.add(plafond);
  function mur(l, x, z, ry){ const m = new THREE.Mesh(new THREE.PlaneGeometry(l, H), M.mur); m.position.set(x, H / 2, z); m.rotation.y = ry; m.receiveShadow = true; scene.add(m);
    const p = new THREE.Mesh(new THREE.BoxGeometry(l, 0.09, 0.015), M.plinthe); p.position.set(x, 0.045, z); p.rotation.y = ry; p.translateZ(0.008); scene.add(p); return m; }
  mur(LX * 2, 0, -LZ, 0); mur(LX * 2, 0, LZ, Math.PI); mur(LZ * 2, -LX, 0, Math.PI / 2); mur(LZ * 2, LX, 0, -Math.PI / 2);

  // Porte d’entrée (mur droit, x = LX) entrouverte, chambranle marqué par la pesée.
  const porte = new THREE.Group(); porte.position.set(LX - 0.01, 0, 1.2); scene.add(porte);
  boite(0.06, 2.12, 0.08, M.plinthe, 0, 1.06, -0.47, porte); boite(0.06, 2.12, 0.08, M.plinthe, 0, 1.06, 0.47, porte); boite(0.06, 0.08, 1.02, M.plinthe, 0, 2.14, 0, porte);
  const battant = new THREE.Group(); battant.position.set(-0.02, 0, -0.43); porte.add(battant); battant.rotation.y = -0.55;
  boite(0.045, 2.04, 0.86, mat(0x8f6a46, { roughness:0.45 }), 0, 1.03, 0.43, battant); const poignee = boite(0.08, 0.025, 0.12, M.laiton, -0.05, 1.02, 0.78, battant);
  const pesee = boite(0.012, 0.09, 0.03, mat(0x4b3420, { roughness:0.9 }), -0.03, 1.05, 0.43, porte);   // marques d’outil sur le chambranle
  for(let i = 0; i < 4; i++){ const e = boite(0.004, 0.01, 0.012, mat(0xd8c6a8), -0.036, 1.02 + i * 0.018, 0.43, porte); e.castShadow = false; }

  // Fenêtre (mur du fond, z = −LZ) : cadre, allège, un carreau brisé.
  const fen = new THREE.Group(); fen.position.set(-1.3, 0, -LZ + 0.01); scene.add(fen);
  boite(1.3, 0.06, 0.12, M.plinthe, 0, 0.92, 0.04, fen); boite(1.3, 0.06, 0.1, M.plinthe, 0, 2.2, 0.03, fen); boite(0.06, 1.34, 0.1, M.plinthe, -0.62, 1.56, 0.03, fen); boite(0.06, 1.34, 0.1, M.plinthe, 0.62, 1.56, 0.03, fen); boite(0.04, 1.28, 0.08, M.plinthe, 0, 1.56, 0.03, fen);
  const vitre = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 1.24), M.verre); vitre.position.set(0.31, 1.56, 0.03); fen.add(vitre);
  const ciel = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 1.24), new THREE.MeshBasicMaterial({ color:0x6f9ccc })); ciel.position.set(0, 1.56, 0.004); fen.add(ciel);
  const brise = new THREE.Shape(); brise.moveTo(-0.28, -0.62); brise.lineTo(0.28, -0.62); brise.lineTo(0.28, 0.62); brise.lineTo(-0.28, 0.62); brise.lineTo(-0.28, -0.62);
  const trou = new THREE.Path(); trou.moveTo(-0.12, -0.05); trou.lineTo(0.02, 0.2); trou.lineTo(0.14, 0.06); trou.lineTo(0.08, -0.18); trou.lineTo(-0.05, -0.12); trou.lineTo(-0.12, -0.05); brise.holes.push(trou);
  const vitre2 = new THREE.Mesh(new THREE.ShapeGeometry(brise), M.verre); vitre2.position.set(-0.31, 1.56, 0.03); fen.add(vitre2);
  const fele = new THREE.LineBasicMaterial({ color:0xdde6ee, transparent:true, opacity:0.9 }); const bord = new THREE.Line(new THREE.BufferGeometry().setFromPoints(trou.getPoints().map(p => new THREE.Vector3(p.x, p.y, 0))), fele); bord.position.copy(vitre2.position); bord.position.z += 0.002; fen.add(bord);
  for(const [a, b] of [[[0.02, 0.2], [0.12, 0.55]], [[0.14, 0.06], [0.27, 0.12]], [[0.08, -0.18], [0.2, -0.55]], [[-0.12, -0.05], [-0.27, -0.2]], [[-0.05, -0.12], [-0.1, -0.6]]]){ const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(a[0], a[1], 0), new THREE.Vector3(b[0], b[1], 0)]), fele); l.position.copy(bord.position); fen.add(l); }
  const fibres = new THREE.Group(); fen.add(fibres); fibres.position.set(-0.6, 1.42, 0.085);
  for(let i = 0; i < 6; i++){ const f = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.03 + alea() * 0.03, 4), M.fibre); f.position.set(alea() * 0.03, alea() * 0.08, 0); f.rotation.z = alea() * 3; fibres.add(f); }
  const eclats = new THREE.Group(); eclats.position.set(-1.45, 0.003, -LZ + 0.35); scene.add(eclats);
  for(let i = 0; i < 22; i++){ const s = 0.015 + alea() * 0.05, e = new THREE.Mesh(new THREE.CircleGeometry(s, 3), M.verre); e.rotation.x = -Math.PI / 2; e.rotation.z = alea() * 6; e.position.set((alea() - 0.5) * 0.7, 0.001 + i * 0.0002, (alea() - 0.5) * 0.45); eclats.add(e); }

  // Tapis, table, chaises, verre.
  const tapis = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.6), M.tapis); tapis.rotation.x = -Math.PI / 2; tapis.position.set(0.4, 0.004, 0.3); tapis.receiveShadow = true; scene.add(tapis);
  const table = new THREE.Group(); table.position.set(0.4, 0, 0.3); scene.add(table);
  boite(1.3, 0.04, 0.8, M.boisClair, 0, 0.74, 0, table); for(const [x, z] of [[-0.6, -0.35], [0.6, -0.35], [-0.6, 0.35], [0.6, 0.35]]) boite(0.05, 0.72, 0.05, M.boisClair, x, 0.36, z, table);
  function chaise(x, z, ry, renversee){ const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry; scene.add(c);
    boite(0.44, 0.04, 0.42, M.bois, 0, 0.45, 0, c); for(const [a, b] of [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]]) boite(0.035, 0.45, 0.035, M.bois, a, 0.225, b, c); boite(0.44, 0.46, 0.03, M.bois, 0, 0.7, -0.2, c);
    if(renversee){ c.rotation.x = -Math.PI / 2; c.position.y = 0.2; } return c; }
  chaise(0.4, -0.35, 0, false); chaise(1.35, 0.95, -2.2, true);
  const verreTable = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.11, 24, 1, true), M.verre); verreTable.position.set(0.15, 0.815, 0.4); scene.add(verreTable);
  const fondVerre = new THREE.Mesh(new THREE.CircleGeometry(0.03, 24), M.verre); fondVerre.rotation.x = -Math.PI / 2; fondVerre.position.set(0.15, 0.762, 0.4); scene.add(fondVerre);

  // Commode fouillée (mur gauche) : tiroirs tirés, un tiroir au sol, papiers.
  const commode = new THREE.Group(); commode.position.set(-LX + 0.3, 0, 0.9); commode.rotation.y = Math.PI / 2; scene.add(commode);
  boite(1.1, 0.9, 0.5, M.vernis, 0, 0.47, 0, commode); boite(1.12, 0.03, 0.52, M.vernis, 0, 0.935, 0, commode);
  const poignees = [];
  [[0.72, 0.28], [0.44, 0.12], [0.18, 0]].forEach(([y, sortie], i) => { const t = boite(1.0, 0.24, 0.48, M.vernis, 0, y, 0.02 + sortie, commode); const p = boite(0.16, 0.025, 0.03, M.laiton, 0, y, 0.27 + sortie, commode); poignees.push(p); if(i === 0) t.material = mat(0x6a4429, { roughness:0.3 }); });
  const tiroirSol = boite(1.0, 0.2, 0.46, M.vernis, 0.3, 0.1, 0.9, commode); tiroirSol.rotation.y = 0.35;
  const papiers = []; for(let i = 0; i < 6; i++){ const p = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.28), M.papier); p.rotation.x = -Math.PI / 2; p.rotation.z = alea() * 6; p.position.set(-LX + 0.9 + alea() * 0.8, 0.006 + i * 0.001, 0.4 + alea() * 1.2); p.receiveShadow = true; scene.add(p); papiers.push(p); }
  const lettre = papiers[2];

  // Canapé, bibliothèque, plafonnier, cadre.
  const canape = new THREE.Group(); canape.position.set(1.7, 0, -LZ + 0.55); scene.add(canape);
  boite(1.9, 0.42, 0.85, M.tissu, 0, 0.21, 0, canape); boite(1.9, 0.5, 0.2, M.tissu, 0, 0.66, -0.33, canape); boite(0.2, 0.62, 0.85, M.tissu, -0.95, 0.31, 0, canape); boite(0.2, 0.62, 0.85, M.tissu, 0.95, 0.31, 0, canape);
  boite(0.82, 0.14, 0.62, M.tissu2, -0.42, 0.49, 0.06, canape); boite(0.82, 0.14, 0.62, M.tissu2, 0.42, 0.49, 0.06, canape);
  const biblio = new THREE.Group(); biblio.position.set(-0.2, 0, LZ - 0.2); biblio.rotation.y = Math.PI; scene.add(biblio);
  boite(1.4, 1.9, 0.32, M.bois, 0, 0.95, 0, biblio).material = mat(0x6b4a30, { roughness:0.6 });
  for(let r = 0; r < 4; r++){ boite(1.34, 0.025, 0.3, M.boisClair, 0, 0.3 + r * 0.42, 0.02, biblio); let x = -0.62; while(x < 0.6){ const e = 0.025 + alea() * 0.03, hh = 0.24 + alea() * 0.1; if(alea() < 0.12 && r === 2){ x += 0.08; continue; }
    boite(e, hh, 0.2, M.livre[Math.floor(alea() * M.livre.length)], x + e / 2, 0.31 + r * 0.42 + hh / 2, 0.04, biblio).rotation.z = r === 2 && x > 0.2 ? 0.25 : 0; x += e + 0.004; } }
  const livresSol = []; for(let i = 0; i < 3; i++){ const l = boite(0.16, 0.035, 0.24, M.livre[i], -0.2 + (alea() - 0.5) * 0.8, 0.018, LZ - 0.75 + alea() * 0.3); l.rotation.y = alea() * 3; livresSol.push(l); }
  const cadre = boite(0.6, 0.45, 0.02, M.noir, 1.4, 1.6, -LZ + 0.012); boite(0.54, 0.39, 0.005, mat(0x9bb4c9, { roughness:0.6 }), 1.4, 1.6, -LZ + 0.024);

  // Objets des traces : canette, gant, tournevis, traces de semelles.
  const canette = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.115, 28), M.canette); canette.position.set(-LX + 0.95, 0.058, 1.6); canette.castShadow = true; scene.add(canette);
  const gant = new THREE.Group(); gant.position.set(-0.9, 0.012, -LZ + 0.6); gant.rotation.y = 0.8; scene.add(gant);
  boite(0.11, 0.025, 0.13, M.laine, 0, 0, 0, gant); for(let i = 0; i < 4; i++) boite(0.022, 0.02, 0.08, M.laine, -0.04 + i * 0.027, 0, -0.1, gant); boite(0.025, 0.02, 0.07, M.laine, 0.07, 0, -0.02, gant).rotation.y = -0.6;
  const tournevis = new THREE.Group(); tournevis.position.set(LX - 0.45, 0.015, 0.55); tournevis.rotation.y = 0.9; scene.add(tournevis);
  const manche = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.11, 12), mat(0xd9a400, { roughness:0.4 })); manche.rotation.z = Math.PI / 2; tournevis.add(manche);
  const lame = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.14, 8), M.metal); lame.rotation.z = Math.PI / 2; lame.position.x = 0.125; tournevis.add(lame);
  const semelles = new THREE.Group(); scene.add(semelles); const matSemelle = new THREE.MeshStandardMaterial({ map:texSemelle, transparent:true, opacity:0.32, roughness:1, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2 });
  for(let i = 0; i < 6; i++){ const s = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.29), matSemelle); s.rotation.x = -Math.PI / 2; const t = i / 5; s.position.set(-1.4 + t * (-0.9), 0.007, -LZ + 0.8 + t * 1.7 + (i % 2 ? 0.08 : -0.08)); s.rotation.z = -0.5 + (i % 2 ? 0.08 : -0.08); semelles.add(s); }

  // Traces latentes : visibles seulement en lumière spécialisée.
  const latVerre = latente(0.034, 0.042, scene, 0.15, 0.82, 0.437); const latPoignee = latente(0.03, 0.03, commode, 0.02, 0.72, 0.298 + 0.28); const latLettre = latente(0.05, 0.06, lettre, 0.03, 0.05, 0.002);
  const LATENTES = { 'verre-table':latVerre, poignee:latPoignee, lettre:latLettre };

  // ---------- éclairage ----------
  const hemi = new THREE.HemisphereLight(0xfff6e8, 0x3a2c20, 0.32); scene.add(hemi);
  const jour = new THREE.DirectionalLight(0xfff1dc, 1.5); jour.position.set(-1.3, 2.4, -4.5); jour.target.position.set(0, 0, 0.5); jour.castShadow = true;
  jour.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); Object.assign(jour.shadow.camera, { left:-4, right:4, top:4, bottom:-4, near:0.5, far:12 }); jour.shadow.bias = -0.0005; jour.shadow.normalBias = 0.02; scene.add(jour, jour.target);
  const plafonnier = new THREE.PointLight(0xffe2b8, 3.2, 9, 2); plafonnier.position.set(0.2, H - 0.45, 0.2); plafonnier.castShadow = true; plafonnier.shadow.mapSize.set(1024, 1024); plafonnier.shadow.bias = -0.002; scene.add(plafonnier);
  const abat = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.2, 32, 1, true), mat(0xf0e6d2, { side:THREE.DoubleSide, emissive:0x6b5a3a, emissiveIntensity:0.6 })); abat.position.set(0.2, H - 0.38, 0.2); scene.add(abat);
  boite(0.006, 0.28, 0.006, M.noir, 0.2, H - 0.14, 0.2).castShadow = false;
  const VUES = { ensemble:[[2.55, 1.7, 2.2], [0, 0.75, -0.2]], porte:[[1.4, 1.45, 1.0], [2.9, 0.9, 1.15]], fenetre:[[-0.6, 1.5, -0.2], [-1.35, 1.05, -2.3]], table:[[1.0, 1.35, 1.25], [0.25, 0.78, 0.35]], commode:[[-1.2, 1.35, 1.6], [-2.6, 0.55, 0.9]], sol:[[-0.6, 1.6, 0.9], [-1.8, 0, -1.2]] };
  return { objets:{ pesee:[pesee, porte], verre:[eclats, vitre, vitre2], fibres:[fibres], semelle:[semelles], canette:[canette], gant:[gant], 'verre-table':[verreTable, fondVerre], poignee:poignees, lettre:[lettre], tournevis:[tournevis] },
    latentes:LATENTES, autres:papiers.filter(p => p !== lettre).map(p => [p, '-papier']), decor:[canape, biblio, cadre, table, ...livresSol], vues:VUES,
    decorTexte:'Cet élément ne semble pas avoir été touché. Concentre-toi sur le trajet probable de l’auteur : porte, fenêtre, commode.',
    lumieres:[[hemi, 0.32, 0.05], [jour, 1.5, 0.12], [plafonnier, 3.2, 0.2]], ombre:plafonnier, special:on => { matSemelle.opacity = on ? 0.6 : 0.32; },
    cavalier:(id, p) => { if(id === 'pesee' || id === 'tournevis') p.x = Math.min(p.x, LX - 0.3); if(id === 'fibres') p.set(-1.9, 0.004, -LZ + 0.25); if(id === 'verre-table') p.set(0.15, 0.762, 0.25); if(id === 'poignee') p.set(-LX + 0.9, 0.004, 0.9);
      if(id === 'semelle'){ semelles.children[2].getWorldPosition(p); p.x += 0.18; p.y = 0.004; } if(id === 'lettre') p.x += 0.15; } };
}
// ---------- textures des scènes 2 et 3 ----------
const texBeton = (base, taches) => { const t = toile(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h);
  for(let i = 0; i < 14000; i++){ const v = alea(); g.fillStyle = `rgba(${v < .5 ? '40,40,40' : '230,230,225'},${0.03 + alea() * 0.06})`; g.fillRect(alea() * w, alea() * h, 1 + alea() * 3, 1 + alea() * 3); }
  for(let i = 0; i < taches; i++){ const cx = alea() * w, cy = alea() * h, gr = g.createRadialGradient(cx, cy, 2, cx, cy, 40 + alea() * 90); gr.addColorStop(0, 'rgba(30,30,30,.12)'); gr.addColorStop(1, 'rgba(30,30,30,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
// Mur du local : cône de suie en V qui part d’un point bas (le foyer), noircissement au plafond.
const texSuie = toile(1024, 768, (g, w, h) => { g.fillStyle = '#7d776d'; g.fillRect(0, 0, w, h);
  for(let i = 0; i < 16000; i++){ g.fillStyle = `rgba(40,36,30,${alea() * 0.06})`; g.fillRect(alea() * w, alea() * h, 2, 2); }
  const cx = w * 0.38, by = h * 0.92; for(let k = 0; k < 60; k++){ const t = k / 60, half = 30 + t * w * 0.42, y = by - t * by; g.fillStyle = `rgba(12,10,8,${0.07 + (1 - t) * 0.1})`; g.beginPath(); g.ellipse(cx, y, half, 26, 0, 0, Math.PI * 2); g.fill(); }
  const gr = g.createLinearGradient(0, 0, 0, h * 0.45); gr.addColorStop(0, 'rgba(10,8,6,.85)'); gr.addColorStop(1, 'rgba(10,8,6,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h * 0.45);
  const fo = g.createRadialGradient(cx, by, 4, cx, by, 120); fo.addColorStop(0, 'rgba(5,4,3,.95)'); fo.addColorStop(1, 'rgba(5,4,3,0)'); g.fillStyle = fo; g.fillRect(0, 0, w, h); });
const texSemelleSuie = toile(160, 420, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(230,225,215,0.5)'; g.beginPath(); g.ellipse(w / 2, 120, 62, 112, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(w / 2, 335, 48, 72, 0, 0, Math.PI * 2); g.fill();
  g.globalCompositeOperation = 'destination-out'; g.strokeStyle = 'black'; g.lineWidth = 8; for(let y = 30; y < 400; y += 24){ g.beginPath(); g.moveTo(10, y + 6); g.lineTo(w - 10, y); g.stroke(); } });
const texMeule = toile(256, 96, (g, w, h) => { g.fillStyle = '#8d9196'; g.fillRect(0, 0, w, h); for(let i = 0; i < 400; i++){ g.strokeStyle = `rgba(${alea() < .5 ? '60,62,66' : '200,204,210'},.5)`; g.beginPath(); const y = alea() * h; g.moveTo(alea() * 40, y); g.lineTo(w - alea() * 40, y + (alea() - 0.5) * 10); g.stroke(); } });
const texTicket = toile(128, 256, (g, w, h) => { g.fillStyle = '#f4f1e6'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(30,30,30,.7)'; for(let y = 24; y < h - 20; y += 14) g.fillRect(14, y, 40 + alea() * 60, 5); });
const MV = { carrosserie:new THREE.MeshPhysicalMaterial({ color:0x1d3557, metalness:0.6, roughness:0.32, clearcoat:1, clearcoatRoughness:0.08 }), pneu:mat(0x151515, { roughness:0.92 }), jante:mat(0xb8bcc2, { metalness:1, roughness:0.25 }),
  chrome:mat(0xe4e6ea, { metalness:1, roughness:0.12 }), siege:mat(0x2a2a2e, { roughness:0.85 }), plastique:mat(0x232427, { roughness:0.6 }), tapis:mat(0x343438, { roughness:1 }), phare:mat(0xffffff, { emissive:0xfff3d0, emissiveIntensity:0.4, roughness:0.2 }),
  feu:mat(0x7a0e0e, { emissive:0x2a0000, roughness:0.3 }), moteur:mat(0x3b3f45, { metalness:0.5, roughness:0.5 }), meule:mat(0xffffff, { map:texMeule, metalness:0.6, roughness:0.5 }), ticket:mat(0xffffff, { map:texTicket, roughness:0.9, side:THREE.DoubleSide }),
  megot:mat(0xe8d6b0, { roughness:0.9 }), cheveu:mat(0x3a2414, { roughness:0.8 }), neon:mat(0xffffff, { emissive:0xeef6ff, emissiveIntensity:1.6 }), ligne:mat(0xf3f3ee, { roughness:0.8 }), jaune:mat(0xe6b422, { roughness:0.6 }),
  calcine:mat(0x161412, { roughness:1 }), bac:mat(0x3d5a45, { roughness:0.7 }), bacSuie:mat(0x2a2f2b, { roughness:0.9 }), rouge:mat(0x9c1b16, { roughness:0.5 }), eau:new THREE.MeshPhysicalMaterial({ color:0x202326, roughness:0.05, metalness:0, transparent:true, opacity:0.55 }),
  porteMetal:mat(0x5d646b, { metalness:0.7, roughness:0.45 }) };

// ---------- scène 2 : véhicule volé retrouvé dans un parking souterrain (9 × 7 m) ----------
function vehicule(){
  LX = 4.5; LZ = 3.5; H = 2.6;
  const bt = texBeton('#8a8a86', 18); bt.repeat.set(3, 2.4);
  const sol = plan(LX * 2, LZ * 2, mat(0xffffff, { map:bt, roughness:0.85 }), 0, 0, 0, -Math.PI / 2);
  plan(LX * 2, LZ * 2, mat(0x6f6f6c, { roughness:1 }), 0, H, 0, Math.PI / 2);
  const bm = texBeton('#9a9892', 6); bm.repeat.set(3, 1); const mm = mat(0xffffff, { map:bm, roughness:0.95 });
  plan(LX * 2, H, mm, 0, H / 2, -LZ); plan(LX * 2, H, mm, 0, H / 2, LZ, 0, Math.PI); plan(LZ * 2, H, mm, -LX, H / 2, 0, 0, Math.PI / 2); plan(LZ * 2, H, mm, LX, H / 2, 0, 0, -Math.PI / 2);
  for(const z of [-1.35, 1.35]){ const l = boite(4.8, 0.004, 0.1, MV.ligne, 0.1, 0.002, z); l.castShadow = false; }
  for(const x of [-3.6, 3.6]) for(const z of [-2.6, 2.6]){ boite(0.45, H, 0.45, mm, x, H / 2, z); boite(0.46, 0.5, 0.46, MV.jaune, x, 0.25, z); }
  for(const x of [-2.5, 2.5]){ boite(1.2, 0.05, 0.12, MV.neon, x, H - 0.05, 0); }
  boite(LX * 2, 0.12, 0.12, mat(0x8e3b2b, { roughness:0.6 }), 0, H - 0.25, -LZ + 0.4); boite(LX * 2, 0.08, 0.08, mat(0x9c9c9c, { metalness:0.7, roughness:0.4 }), 0, H - 0.35, -LZ + 0.6);
  // Voiture : longueur sur x (avant en +x), conducteur à gauche (z < 0).
  const v = new THREE.Group(); scene.add(v);
  boite(4.2, 0.12, 1.78, MV.carrosserie, 0, 0.3, 0, v);                         // plancher
  boite(1.2, 0.62, 1.8, MV.carrosserie, 1.5, 0.62, 0, v);                       // bloc avant
  boite(0.9, 0.66, 1.8, MV.carrosserie, -1.65, 0.64, 0, v);                     // coffre
  const porteC = boite(2.1, 0.6, 0.06, MV.carrosserie, -0.15, 0.65, -0.87, v); boite(2.1, 0.6, 0.06, MV.carrosserie, -0.15, 0.65, 0.87, v);
  boite(0.1, 0.08, 0.06, MV.plastique, 0.0, 0.95, -0.87, v);                    // joint de vitre brisée
  for(const [x, z] of [[1.35, -0.85], [1.35, 0.85], [-1.35, -0.85], [-1.35, 0.85]]){ const r = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.22, 32), MV.pneu); r.rotation.x = Math.PI / 2; r.position.set(x, 0.33, z); r.castShadow = true; v.add(r);
    const j = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.235, 20), MV.jante); j.rotation.x = Math.PI / 2; j.position.set(x, 0.33, z); v.add(j); }
  for(const z of [-0.6, 0.6]){ boite(0.04, 0.12, 0.32, MV.phare, 2.1, 0.75, z, v); boite(0.04, 0.1, 0.3, MV.feu, -2.1, 0.8, z, v); }
  boite(0.06, 0.2, 1.5, MV.plastique, 2.12, 0.5, 0, v); boite(0.06, 0.2, 1.5, MV.plastique, -2.12, 0.5, 0, v);
  // Toit, montants, vitres (la vitre du conducteur manque).
  boite(1.5, 0.05, 1.66, MV.carrosserie, -0.35, 1.46, 0, v);
  for(const z of [-0.84, 0.84]){ boite(0.06, 0.55, 0.06, MV.carrosserie, 0.62, 1.2, z, v).rotation.z = 0.75; boite(0.06, 0.5, 0.06, MV.carrosserie, -1.1, 1.2, z, v).rotation.z = -0.6; boite(0.05, 0.5, 0.05, MV.carrosserie, -0.3, 1.2, z, v); }
  const pare = plan(1.66, 0.7, M.verre, 0.68, 1.2, 0, 0, Math.PI / 2, v); pare.rotation.set(0, Math.PI / 2, 0); pare.rotateX(-0.85);
  const lunette = plan(1.66, 0.6, M.verre, -1.25, 1.2, 0, 0, -Math.PI / 2, v); lunette.rotateX(-0.7);
  plan(0.75, 0.42, M.verre, -0.7, 1.18, 0.86, 0, 0, v); plan(0.75, 0.42, M.verre, 0.12, 1.18, 0.86, 0, 0, v); plan(0.75, 0.42, M.verre, -0.7, 1.18, -0.86, 0, Math.PI, v);
  // Capot ouvert, moteur, numéro de série meulé sur la traverse avant.
  const capot = new THREE.Group(); capot.position.set(0.9, 0.95, 0); capot.rotation.z = 0.8; v.add(capot); boite(1.2, 0.04, 1.7, MV.carrosserie, 0.6, 0, 0, capot);
  boite(0.7, 0.35, 0.9, MV.moteur, 1.45, 1.05, 0, v); boite(0.25, 0.2, 0.3, MV.plastique, 1.35, 1.1, 0.55, v);
  const numero = boite(0.03, 0.09, 0.34, MV.meule, 2.02, 0.98, -0.25, v);
  // Habitacle : sièges, volant, tableau de bord, levier, rétroviseur, cendrier, ticket, cheveux, tapis.
  boite(0.5, 0.3, 1.6, MV.plastique, 0.7, 0.88, 0, v);
  for(const z of [-0.42, 0.42]){ boite(0.5, 0.12, 0.5, MV.siege, -0.1, 0.55, z, v); const d = boite(0.1, 0.6, 0.48, MV.siege, -0.38, 0.88, z, v); d.rotation.z = 0.15; boite(0.08, 0.18, 0.26, MV.siege, -0.45, 1.27, z, v); }
  boite(0.5, 0.12, 1.5, MV.siege, -0.95, 0.55, 0, v); boite(0.1, 0.55, 1.5, MV.siege, -1.18, 0.86, 0, v);
  const volant = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.022, 12, 40), MV.plastique); volant.position.set(0.38, 1.0, -0.42); volant.rotation.y = Math.PI / 2; volant.rotateX(0.35); volant.castShadow = true; v.add(volant);
  const colonne = boite(0.25, 0.06, 0.06, MV.plastique, 0.5, 0.95, -0.42, v); colonne.rotation.z = -0.35;
  const neiman = boite(0.08, 0.06, 0.07, mat(0x5a5b5f, { metalness:0.7, roughness:0.4 }), 0.45, 0.86, -0.3, v); boite(0.02, 0.012, 0.03, mat(0xd9d2c0), 0.405, 0.87, -0.3, v).castShadow = false;
  const cache = boite(0.12, 0.02, 0.15, MV.plastique, 0.2, 0.32, -0.55, v); cache.rotation.y = 0.6;
  const levier = new THREE.Group(); levier.position.set(0.25, 0.62, 0); v.add(levier); const tige = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.18, 8), MV.chrome); tige.position.y = 0.09; levier.add(tige); const pommeau = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), MV.plastique); pommeau.position.y = 0.2; levier.add(pommeau);
  const retro = boite(0.03, 0.07, 0.24, MV.plastique, 0.6, 1.36, 0, v); retro.rotation.y = 0.25; const miroir = plan(0.22, 0.06, MV.chrome, 0.583, 1.36, 0, 0, -Math.PI / 2 + 0.25, v);
  const cendrier = boite(0.08, 0.03, 0.1, MV.plastique, 0.42, 0.72, 0.0, v); const megot = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.035, 8), MV.megot); megot.position.set(0.42, 0.745, 0.01); megot.rotation.z = 1.3; v.add(megot);
  const ticket = plan(0.06, 0.12, MV.ticket, -0.1, 0.615, 0.45, -Math.PI / 2, 0, v); ticket.rotation.z = 0.5;
  const cheveux = new THREE.Group(); cheveux.position.set(-0.4, 1.3, -0.42); v.add(cheveux); for(let i = 0; i < 4; i++){ const c = new THREE.Mesh(new THREE.CylinderGeometry(0.0008, 0.0008, 0.12, 4), MV.cheveu); c.position.set(-0.02 + alea() * 0.02, alea() * 0.04, (alea() - 0.5) * 0.12); c.rotation.set(alea(), 0, 0.8 + alea()); cheveux.add(c); }
  const tapis = plan(0.45, 0.5, MV.tapis, 0.15, 0.37, -0.42, -Math.PI / 2, 0, v);
  const matSemV = new THREE.MeshStandardMaterial({ map:texSemelle, transparent:true, opacity:0.45, roughness:1, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2 });
  const semelle = plan(0.1, 0.26, matSemV, 0.15, 0.372, -0.42, -Math.PI / 2, 0, v); semelle.rotation.z = 0.2;
  const poignee = boite(0.14, 0.025, 0.03, MV.chrome, 0.35, 0.82, -0.905, v);
  // Éclats de verre trempé : sur le siège et au sol, sous la portière.
  const eclats = new THREE.Group(); v.add(eclats);
  for(let i = 0; i < 40; i++){ const s = 0.008 + alea() * 0.012, e = new THREE.Mesh(new THREE.BoxGeometry(s, s * 0.5, s), M.verre); const auSol = i < 26; e.position.set(-0.3 + alea() * 0.6, auSol ? 0.004 : 0.62, auSol ? -1.05 - alea() * 0.35 : -0.42 + (alea() - 0.5) * 0.3); e.rotation.y = alea() * 3; eclats.add(e); }
  // Traces latentes.
  const latRetro = latente(0.04, 0.05, v, 0.581, 1.37, 0.05, 0, -Math.PI / 2 + 0.25), latPoignee = latente(0.04, 0.04, v, 0.35, 0.83, -0.922, 0, Math.PI), latTicket = latente(0.04, 0.05, ticket, 0, 0, 0.001);
  // Éclairage : néons du parking, éclairage de secours.
  const hemi = new THREE.HemisphereLight(0xdfe7ff, 0x2a2a2a, 0.35); scene.add(hemi);
  const n1 = new THREE.PointLight(0xeef4ff, 6, 10, 2), n2 = n1.clone(); n1.position.set(-2.5, H - 0.25, 0); n2.position.set(2.5, H - 0.25, 0); n1.castShadow = true; n1.shadow.mapSize.set(1024, 1024); n1.shadow.bias = -0.002; scene.add(n1, n2);
  const proj = new THREE.SpotLight(0xffffff, 0, 9, 0.6, 0.5, 1.2); proj.position.set(3.8, 2.2, -3); proj.target.position.set(0, 0.6, 0); proj.castShadow = true; scene.add(proj, proj.target);
  const VUES = { ensemble:[[2.3, 1.8, -2.0], [0, 0.6, 0]], portiere:[[0.3, 1.25, -2.4], [0.1, 0.85, -0.9]], interieur:[[-0.05, 1.45, -1.75], [0.2, 0.85, -0.05]], capot:[[3.3, 1.75, 0.6], [1.7, 0.95, -0.1]], sol:[[0.4, 1.5, -2.6], [0, 0.05, -1.2]] };
  return { objets:{ 'v-verre':[eclats], 'v-neiman':[neiman, colonne], 'v-volant':[volant, levier], 'v-retro':[retro, miroir], 'v-poignee':[poignee], 'v-ticket':[ticket], 'v-megot':[megot, cendrier], 'v-semelle':[semelle, tapis], 'v-cheveux':[cheveux], 'v-numero':[numero] },
    latentes:{ 'v-retro':latRetro, 'v-poignee':latPoignee, 'v-ticket':latTicket }, autres:[], decor:[v], vues:VUES,
    decorTexte:'Cet élément ne semble pas avoir été touché. Concentre-toi sur ce que touche un conducteur : portière, volant, levier, rétroviseur, sièges.',
    lumieres:[[hemi, 0.35, 0.04], [n1, 6, 0.3], [n2, 6, 0.3]], ombre:n1, env:0.6, special:on => { matSemV.opacity = on ? 0.75 : 0.45; },
    cavalier:(id, p) => { const pos = { 'v-verre':[0.2, -1.2], 'v-neiman':[0.9, -1.15], 'v-volant':[0.6, -1.15], 'v-retro':[1.0, -1.15], 'v-poignee':[0.45, -1.15], 'v-ticket':[-0.2, 1.15], 'v-megot':[0.3, 1.15], 'v-semelle':[-0.1, -1.15], 'v-cheveux':[-0.5, -1.15], 'v-numero':[2.45, -0.3] }[id]; if(pos) p.set(pos[0], 0.004, pos[1]); } };
}

// ---------- scène 3 : départ de feu dans un local à poubelles (4 × 3,2 m) ----------
function incendie(){
  LX = 2.0; LZ = 1.6; H = 2.5;
  const bs = texBeton('#55524c', 24); bs.repeat.set(2, 1.6);
  plan(LX * 2, LZ * 2, mat(0xffffff, { map:bs, roughness:0.35, metalness:0.05 }), 0, 0, 0, -Math.PI / 2);
  plan(LX * 2, LZ * 2, mat(0x1d1b18, { roughness:1 }), 0, H, 0, Math.PI / 2);
  const bm = texBeton('#8d8880', 10); bm.repeat.set(2, 1); const mm = mat(0xffffff, { map:bm, roughness:0.95 });
  const murFond = plan(LX * 2, H, mat(0xffffff, { map:texSuie, roughness:1 }), 0, H / 2, -LZ);
  plan(LZ * 2, H, mm, -LX, H / 2, 0, 0, Math.PI / 2); plan(LZ * 2, H, mm, LX, H / 2, 0, 0, -Math.PI / 2);
  // Mur de la porte (z = +LZ) avec l’ouverture, la porte métallique entrouverte, l’imposte vitrée et l’interrupteur.
  plan(LX * 2 - 1.3, H, mm, -0.65, H / 2, LZ, 0, Math.PI); plan(0.3, H, mm, 1.85, H / 2, LZ, 0, Math.PI); plan(1.0, 0.25, mm, 1.2, H - 0.125, LZ, 0, Math.PI);
  const jour = plan(1.0, 2.0, new THREE.MeshBasicMaterial({ color:0xd7dde4 }), 1.2, 1.0, LZ + 0.6, 0, Math.PI);
  const porte = new THREE.Group(); porte.position.set(0.7, 0, LZ - 0.02); porte.rotation.y = -1.25; scene.add(porte); boite(0.95, 2.0, 0.05, MV.porteMetal, 0.475, 1.0, 0, porte);
  const imposte = plan(0.9, 0.18, mat(0x151311, { roughness:0.4, metalness:0.1, transparent:true, opacity:0.9 }), 1.2, 2.16, LZ - 0.01, 0, Math.PI);
  const inter = boite(0.08, 0.08, 0.02, mat(0xece8de, { roughness:0.5 }), 0.4, 1.1, LZ - 0.015);
  // Conteneurs : celui du foyer est calciné et affaissé.
  const conteneur = (x, z, m, ecrase) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); boite(0.7, 0.95 * ecrase, 0.6, m, 0, 0.475 * ecrase, 0, g); boite(0.74, 0.04, 0.64, m, 0, 0.95 * ecrase + 0.02, 0, g).rotation.z = ecrase < 1 ? 0.25 : 0;
    for(const dx of [-0.28, 0.28]){ const r = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 12), MV.pneu); r.rotation.x = Math.PI / 2; r.position.set(dx, 0.05, 0.3); g.add(r); } return g; };
  const bacFoyer = conteneur(-0.5, -1.15, MV.calcine, 0.62); conteneur(0.45, -1.15, MV.bacSuie, 1); conteneur(1.35, -1.15, MV.bac, 1);
  const debris = new THREE.Group(); debris.position.set(-0.5, 0, -0.75); scene.add(debris);
  for(let i = 0; i < 26; i++){ const s = 0.03 + alea() * 0.09; const d = boite(s, s * 0.4, s * 1.3, MV.calcine, (alea() - 0.5) * 0.7, s * 0.2, (alea() - 0.5) * 0.4, debris); d.rotation.set(alea(), alea() * 3, alea()); }
  const trainee = plan(0.35, 2.0, mat(0x0d0c0b, { roughness:1, transparent:true, opacity:0.85, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-1 }), 0.25, 0.003, 0.2, -Math.PI / 2); trainee.rotation.z = -0.5;
  for(const [x, z, r] of [[0.9, 0.5, 0.4], [-1.2, 0.3, 0.3], [0.1, 1.0, 0.25]]){ const f = new THREE.Mesh(new THREE.CircleGeometry(r, 32), MV.eau); f.rotation.x = -Math.PI / 2; f.position.set(x, 0.004, z); scene.add(f); }
  const jerrican = new THREE.Group(); jerrican.position.set(1.4, 0, 0.9); jerrican.rotation.y = 0.4; scene.add(jerrican); boite(0.18, 0.3, 0.32, MV.rouge, 0, 0.15, 0, jerrican).scale.set(1, 0.92, 1); boite(0.04, 0.05, 0.16, MV.rouge, 0, 0.34, 0, jerrican); boite(0.05, 0.06, 0.05, MV.plastique, 0, 0.33, 0.12, jerrican);
  const briquet = boite(0.025, 0.012, 0.07, mat(0x1f6fd1, { roughness:0.3 }), 0.95, 0.006, 1.2); briquet.rotation.y = 0.7;
  const matSemS = new THREE.MeshStandardMaterial({ map:texSemelleSuie, transparent:true, opacity:0.5, roughness:1, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2 });
  const semelles = new THREE.Group(); scene.add(semelles); for(let i = 0; i < 3; i++){ const s = plan(0.1, 0.27, matSemS, 0.2 + i * 0.12, 0.005, 1.25 - i * 0.32, -Math.PI / 2, 0, semelles); s.rotation.z = 0.3; }
  const cadenas = new THREE.Group(); cadenas.position.set(1.05, 0.02, LZ - 0.25); scene.add(cadenas); boite(0.05, 0.05, 0.025, MV.chrome, 0, 0, 0, cadenas); const anse = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.005, 8, 16, Math.PI * 1.4), MV.chrome); anse.position.set(0, 0.035, 0); cadenas.add(anse);
  const prise = new THREE.Group(); prise.position.set(-1.25, 0.06, -LZ + 0.08); scene.add(prise); boite(0.25, 0.04, 0.06, MV.calcine, 0, 0, 0, prise).rotation.y = 0.2; const fil = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.45, 6), MV.calcine); fil.rotation.x = Math.PI / 2 - 0.3; fil.position.set(0.1, 0.12, -0.05); prise.add(fil); boite(0.08, 0.08, 0.02, mat(0x2a2826), 0.25, 0.3, -0.07, prise);
  const zoneFoyer = plan(1.3, 1.6, new THREE.MeshBasicMaterial({ transparent:true, opacity:0, depthWrite:false }), -0.45, 1.0, -LZ + 0.01);
  const latVitre = latente(0.06, 0.05, imposte, 0.15, 0, -0.002, 0, Math.PI), latInter = latente(0.04, 0.04, inter, 0, 0, -0.012, 0, Math.PI);
  // Éclairage : jour par la porte, projecteur de chantier des pompiers, ampoule nue.
  const hemi = new THREE.HemisphereLight(0xd8dde6, 0x1a1816, 0.18); scene.add(hemi);
  const dehors = new THREE.SpotLight(0xf4f1ea, 3.2, 8, 0.7, 0.6, 1.2); dehors.position.set(1.3, 1.8, LZ + 1.2); dehors.target.position.set(0, 0, -0.6); dehors.castShadow = true; dehors.shadow.mapSize.set(1024, 1024); dehors.shadow.bias = -0.002; scene.add(dehors, dehors.target);
  const projecteur = new THREE.SpotLight(0xfff1cc, 2.6, 7, 0.55, 0.5, 1.2); projecteur.position.set(1.6, 1.9, 0.6); projecteur.target.position.set(-0.6, 0.6, -1.4); scene.add(projecteur, projecteur.target);
  const pied = new THREE.Group(); pied.position.set(1.7, 0, 0.7); scene.add(pied); for(const a of [0, 2.1, 4.2]){ const j = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.9, 6), mat(0x222222)); j.position.set(Math.cos(a) * 0.12, 0.95, Math.sin(a) * 0.12); j.rotation.set(Math.sin(a) * 0.06, 0, -Math.cos(a) * 0.06); pied.add(j); } boite(0.25, 0.18, 0.12, mat(0xf2c200, { roughness:0.5 }), -0.05, 1.95, -0.05, pied);
  const VUES = { ensemble:[[1.5, 1.85, 1.35], [-0.5, 0.5, -0.9]], mur:[[0.6, 1.45, 0.9], [-0.45, 1.1, -1.5]], foyer:[[0.4, 1.25, 0.25], [-0.5, 0.25, -1.0]], porte:[[-0.6, 1.55, -0.2], [0.8, 1.1, 1.5]], sol:[[-0.3, 1.8, -0.4], [0.5, 0, 0.8]] };
  return { objets:{ 'i-foyer':[zoneFoyer, murFond], 'i-debris':[debris, bacFoyer], 'i-trainee':[trainee], 'i-jerrican':[jerrican], 'i-briquet':[briquet], 'i-semelle':[semelles], 'i-cadenas':[cadenas], 'i-prise':[prise], 'i-vitre':[imposte], 'i-interrupteur':[inter] },
    latentes:{ 'i-vitre':latVitre, 'i-interrupteur':latInter }, autres:[], decor:[porte, pied], vues:VUES,
    decorTexte:'Cet élément ne semble pas avoir été touché. Concentre-toi sur le point de départ du feu, l’accès au local et ce que l’auteur a pu abandonner.',
    lumieres:[[hemi, 0.18, 0.03], [dehors, 3.2, 0.3], [projecteur, 2.6, 0.2]], ombre:dehors, env:0.35, special:on => { matSemS.opacity = on ? 0.8 : 0.5; },
    cavalier:(id, p) => { const pos = { 'i-foyer':[-0.9, -0.6], 'i-debris':[-0.05, -0.6], 'i-trainee':[0.55, -0.1], 'i-jerrican':[1.3, 0.6], 'i-briquet':[0.8, 1.05], 'i-semelle':[0.55, 0.85], 'i-cadenas':[1.25, 1.15], 'i-prise':[-1.4, -1.25], 'i-vitre':[1.5, 1.35], 'i-interrupteur':[0.4, 1.35] }[id]; if(pos) p.set(pos[0], 0.004, pos[1]); } };
}
const SCENES_3D = { appartement, vehicule, incendie };


const lampe = new THREE.SpotLight(0x8a6bff, 0, 6, 0.32, 0.5, 1.5); lampe.castShadow = false; cam.add(lampe); lampe.position.set(0, -0.05, 0); lampe.target.position.set(0, 0, -1); cam.add(lampe.target); scene.add(cam);

// ---------- cavaliers numérotés ----------
const cavaliers = new THREE.Group(); scene.add(cavaliers);
function poserCavalier(n, p){ const g = new THREE.Group(), tm = new THREE.MeshStandardMaterial({ map:texCavalier(n), roughness:0.5 });
  const a = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.06), tm), b = a.clone(); a.position.set(0, 0.026, 0.012); a.rotation.x = -0.35; b.position.set(0, 0.026, -0.012); b.rotation.x = 0.35; b.rotation.y = Math.PI;
  a.material.side = b.material.side = THREE.DoubleSide; g.add(a, b); g.position.copy(p); g.scale.setScalar(1.6); g.traverse(o => { if(o.isMesh) o.castShadow = true; }); cavaliers.add(g); return g; }

// ---------- traces : objets cliquables ----------
const POS = new THREE.Vector3();
const B = (SCENES_3D[CHOIX] || appartement)();
const objets = B.objets, LATENTES = B.latentes;
if(B.env != null) scene.traverse(o => { if(o.isMesh && o.material && 'envMapIntensity' in o.material) o.material.envMapIntensity = B.env; });
const cibles = [], parMesh = new Map();
for(const t of D.traces){ for(const o of (objets[t.id] || [])){ o.traverse(m => { if(m.isMesh){ cibles.push(m); parMesh.set(m, t.id); } }); } }
for(const [m, id] of (B.autres || [])){ cibles.push(m); parMesh.set(m, id); }
for(const m of (B.decor || [])){ m.traverse(x => { if(x.isMesh && !parMesh.has(x)){ cibles.push(x); parMesh.set(x, '-decor'); } }); }
const placeCavalier = id => { const o = (objets[id] || [])[0]; if(!o) return new THREE.Vector3(); o.getWorldPosition(POS); const p = POS.clone(); p.y = 0.004; if(B.cavalier) B.cavalier(id, p); return p; };

// ---------- état de la constatation ----------
const CLE = 'ami-pts-scene3d';
let E;
function neuf(examen){ E = { tenue:false, tenueAvant:null, ensemble:false, ensembleAvant:null, lumiere:false, traces:{}, ordre:[], erreurs:[], score:0, close:false, examen:!!examen, debut:Date.now(), rapportPts:null, texte:'' }; }
neuf();
const tr = id => D.traces.find(t => t.id === id);
function calcul(){ let s = 0; if(E.tenueAvant === true) s += 5; if(E.ensembleAvant === true) s += 5;
  for(const t of D.traces){ const x = E.traces[t.id]; if(!x || !x.fait) continue; s += x.photoAvant ? 3 : 0; s += E.examen ? (x.juste ? 6 : 0) : x.essais === 1 ? 6 : x.essais === 2 ? 3 : 1; }
  s = Math.min(100, s); return E.examen && E.rapportPts != null ? Math.round(s * 0.8) + E.rapportPts : s; }
function maj(){ E.score = calcul(); $('score').textContent = E.score; const n = D.traces.filter(t => E.traces[t.id] && E.traces[t.id].fait).length;
  $('nb-traces').textContent = n; $('tot-traces').textContent = D.traces.length; $('et-tenue').classList.toggle('ok', E.tenue); $('et-ensemble').classList.toggle('ok', E.ensemble); $('et-traces').classList.toggle('ok', n === D.traces.length); $('et-clore').classList.toggle('ok', E.close);
  $('b-tenue').classList.toggle('actif', E.tenue); $('b-ensemble').classList.toggle('actif', E.ensemble); $('b-lumiere').classList.toggle('actif', E.lumiere);
  $('nb-scelles').textContent = E.ordre.length; $('scelles').innerHTML = E.ordre.map(id => '<li>' + esc(T(tr(id).nom)) + '</li>').join('');
  const b = meilleurs()[CHOIX] || {}; $('meilleur').textContent = [b.normal != null ? T('Meilleur score : ') + b.normal + ' / 100' : '', b.examen != null ? T('Meilleur score en examen : ') + b.examen + ' / 100' : ''].filter(Boolean).join(' · ');
  $('b-examen').classList.toggle('actif', E.examen); }
function meilleurs(){ let o = null; try{ o = JSON.parse(localStorage.getItem(CLE) || 'null'); }catch(e){} if(!o || typeof o !== 'object') o = {}; if(o.score != null) o = { appartement:{ normal:o.score } }; return o; }
function garderMeilleur(){ const o = meilleurs(), b = o[CHOIX] || (o[CHOIX] = {}), k = E.examen ? 'examen' : 'normal'; if(b[k] == null || E.score > b[k]){ b[k] = E.score; try{ localStorage.setItem(CLE, JSON.stringify(o)); }catch(e){} } }
let msgT = 0; function message(t){ const m = $('message'); m.textContent = t; m.style.display = 'block'; clearTimeout(msgT); msgT = setTimeout(() => { m.style.display = 'none'; }, 3800); }
function premiereAction(){ if(E.tenueAvant === null){ E.tenueAvant = E.tenue; if(!E.tenue){ E.erreurs.push(T('Entrée sur la scène sans tenue de protection : risque de contamination.')); message(T('⚠️ Tu n’as pas mis ta tenue de protection : tu risques de contaminer la scène.')); } }
  if(E.ensembleAvant === null && !E.ensemble){ E.ensembleAvant = false; E.erreurs.push(T('Traces traitées avant la photo de la vue d’ensemble.')); } else if(E.ensembleAvant === null) E.ensembleAvant = true; }

// ---------- fiche d’une trace ----------
let courant = null;
function ouvrir(id){
  if(E.close) return;
  const info = $('info'), corps = $('info-corps');
  if(id === '-papier'){ corps.innerHTML = '<b class="nom">' + esc(T('Papiers éparpillés')) + '</b><p>' + esc(T('Des papiers sortis des tiroirs. Regarde-les tous : l’un d’eux peut porter des traces latentes.')) + '</p>'; info.style.display = 'block'; return; }
  if(id === '-decor'){ corps.innerHTML = '<b class="nom">' + esc(T('Rien de suspect ici')) + '</b><p>' + esc(T(B.decorTexte)) + '</p>'; info.style.display = 'block'; return; }
  const t = tr(id); if(!t) return; courant = id; const x = E.traces[id] || (E.traces[id] = { photo:false, photoAvant:false, essais:0, fait:false });
  if(t.latent && !E.lumiere && !x.fait){ corps.innerHTML = '<b class="nom">' + esc(T(t.nom)) + '</b><p>' + esc(T(t.vue)) + '</p><p class="note">' + esc(E.examen ? T('Rien de visible à l’œil nu.') : T('Rien de visible à l’œil nu. Essaie la lumière spécialisée 🔦.')) + '</p>'; info.style.display = 'block'; return; }
  premiereAction();
  let h = '<b class="nom">' + esc(T(t.nom)) + '</b><p>' + esc(T(t.latent ? t.vueLatente : t.vue)) + '</p>';
  if(x.fait){ h += '<p class="bien">✅ ' + esc(T('Trace traitée : scellé n° ')) + (E.ordre.indexOf(id) + 1) + '</p>' + (E.examen ? '<p class="note">' + esc(T('Mode examen : la correction apparaîtra dans le rapport.')) + '</p>' : '<p>' + esc(T(t.expl)) + '</p>'); }
  else {
    h += '<button class="btn large" id="b-photo"' + (x.photo ? ' disabled' : '') + '>' + esc(x.photo ? T('📷 Photo prise avec témoin métrique') : T('📷 Photographier en place avec un témoin métrique')) + '</button>';
    h += '<p class="note">' + esc(T('Quelle technique choisis-tu ?')) + '</p><div class="choix">';
    const opts = [t.bon, ...t.faux].map((o, i) => [o, i]); for(let i = opts.length - 1; i > 0; i--){ const j = (id.length * 7 + i * 3) % (i + 1); [opts[i], opts[j]] = [opts[j], opts[i]]; }
    h += opts.map(([o, i]) => '<button class="btn" data-o="' + i + '">' + esc(T(o)) + '</button>').join('') + '</div><p id="retour" aria-live="polite"></p>';
  }
  corps.innerHTML = h; info.style.display = 'block';
  const bp = $('b-photo'); if(bp) bp.onclick = () => { x.photo = true; x.photoAvant = true; bp.disabled = true; bp.textContent = T('📷 Photo prise avec témoin métrique'); flash(); };
  corps.querySelectorAll('[data-o]').forEach(b => b.onclick = () => choisir(id, +b.dataset.o));
}
function choisir(id, o){
  const t = tr(id), x = E.traces[id], r = $('retour'); if(!t || !x || x.fait || (t.latent && !E.lumiere)) return; x.essais++;
  if(E.examen){ if(!x.photo){ E.erreurs.push(T('Prélèvement sans photo préalable : ') + T(t.nom)); x.photoAvant = false; } x.juste = o === 0; if(o !== 0) E.erreurs.push(T('Mauvaise technique pour : ') + T(t.nom) + ' — ' + T(t.faux[o - 1]));
    x.fait = true; E.ordre.push(id); poserCavalier(E.ordre.length, placeCavalier(id)); maj(); ouvrir(id); message(T('Choix enregistré.')); return; }
  if(o === 0){ if(!x.photo){ E.erreurs.push(T('Prélèvement sans photo préalable : ') + T(t.nom)); x.photoAvant = false; }
    x.fait = true; E.ordre.push(id); poserCavalier(E.ordre.length, placeCavalier(id)); maj(); ouvrir(id);
    if(D.traces.every(z => E.traces[z.id] && E.traces[z.id].fait)) message(T('Toutes les traces sont traitées : tu peux clore la scène.')); return; }
  E.erreurs.push(T('Mauvaise technique pour : ') + T(t.nom) + ' — ' + T(t.faux[o - 1])); r.className = 'mal'; r.textContent = '❌ ' + T('Ce n’est pas la bonne technique. ') + T(t.expl).split('. ')[0] + '.'; maj();
}
function flash(){ const f = document.createElement('div'); Object.assign(f.style, { position:'fixed', inset:'0', background:'#fff', opacity:'0.7', zIndex:'7', pointerEvents:'none', transition:'opacity .35s' }); document.body.appendChild(f); requestAnimationFrame(() => { f.style.opacity = '0'; }); setTimeout(() => f.remove(), 400); }

// ---------- boutons ----------
$('fermer').onclick = () => { $('info').style.display = 'none'; courant = null; };
$('b-tenue').onclick = () => { if(E.tenue) return; E.tenue = true; message(T('🥼 Combinaison, gants, masque, charlotte et surchaussures : tu peux entrer.')); maj(); };
$('b-ensemble').onclick = () => { if(E.ensemble) return; if(E.tenueAvant === null){ E.tenueAvant = E.tenue; if(!E.tenue) E.erreurs.push(T('Entrée sur la scène sans tenue de protection : risque de contamination.')); }
  E.ensemble = true; if(E.ensembleAvant === null) E.ensembleAvant = true; aller('ensemble'); flash(); message(T('📷 Vue d’ensemble photographiée depuis l’entrée, avant tout déplacement.')); maj(); };
$('b-lumiere').onclick = () => { E.lumiere = !E.lumiere; for(const m of Object.values(LATENTES)) m.visible = E.lumiere;
  for(const [l, normal, special] of B.lumieres) l.intensity = E.lumiere ? special : normal; lampe.intensity = E.lumiere ? 26 : 0; rendu.toneMappingExposure = E.lumiere ? 1.2 : 0.92;
  scene.traverse(o => { if(o.isMesh && o.material && 'envMapIntensity' in o.material) o.material.envMapIntensity = E.lumiere ? 0.08 : (B.env ?? 1); });
  if(B.special) B.special(E.lumiere); message(E.lumiere ? T('🔦 Lumière spécialisée allumée : balaye la pièce, les traces latentes ressortent.') : T('💡 Éclairage normal.')); maj(); };
$('b-cavaliers').onclick = () => { cavaliers.visible = !cavaliers.visible; $('b-cavaliers').classList.toggle('actif', !cavaliers.visible); };
$('b-clore').onclick = () => rapport();
$('b-examen').onclick = () => { const ex = !E.examen; viderScene(); neuf(ex); if(ex){ lancerChrono(); message(T('🎓 Mode examen : 15 minutes, un seul essai par trace, aucune aide. La correction viendra dans le rapport.')); } else { arreterChrono(); $('chrono-examen').textContent = ''; } maj(); };
function viderScene(){ while(cavaliers.children.length) cavaliers.remove(cavaliers.children[0]); if(E.lumiere) $('b-lumiere').onclick(); for(const m of Object.values(LATENTES)) m.visible = false; $('info').style.display = 'none'; $('rapport').style.display = 'none'; }
$('b-recommencer').onclick = () => { const ex = E.examen; viderScene(); neuf(ex); if(ex) lancerChrono(); aller('ensemble'); maj(); };
$('plier').onclick = () => $('panneau').classList.toggle('replie');

// ---------- rapport ----------
function rapport(force){
  if(E.examen && E.rapportPts == null && !force) return redaction();
  E.close = true; arreterChrono(); maj(); const n = D.traces.filter(t => E.traces[t.id] && E.traces[t.id].fait).length;
  for(const t of D.traces) if(!(E.traces[t.id] && E.traces[t.id].fait)) E.erreurs.push(T('Trace non traitée : ') + T(t.nom));
  garderMeilleur();
  const appr = E.score >= 90 ? T('Constatation exemplaire : tu es prêt pour le terrain.') : E.score >= 70 ? T('Bonne constatation : quelques réflexes à affiner.') : E.score >= 50 ? T('Constatation incomplète : reprends l’ordre des gestes.') : T('Constatation à reprendre : relis les fiches et recommence.');
  const duree = Math.round((Date.now() - E.debut) / 1000), mmss = Math.floor(duree / 60) + ' min ' + String(duree % 60).padStart(2, '0') + ' s';
  $('rapport-corps').innerHTML = '<h2>' + esc(T('📋 Rapport de constatations')) + ' — ' + esc(T(D.court)) + '</h2><p><b>' + esc(T('Score : ')) + E.score + ' / 100</b> — ' + esc(appr) + '</p>'
    + (E.examen ? '<p>' + esc(T('Mode examen')) + ' · ' + esc(T('Gestes : ')) + Math.round(calculGestes() * 0.8) + ' / 80 · ' + esc(T('Compte rendu écrit : ')) + E.rapportPts + ' / 20 · ' + esc(T('Durée : ')) + mmss + '</p>' : '')
    + '<p>' + esc(T('Traces traitées : ')) + n + ' / ' + D.traces.length + '</p><h3>' + esc(T('Scellés')) + '</h3><table>' + E.ordre.map((id, i) => '<tr><td>n° ' + (i + 1) + '</td><td>' + esc(T(tr(id).nom)) + '</td><td>' + esc(T(tr(id).bon)) + '</td></tr>').join('') + '</table>'
    + (E.erreurs.length ? '<h3>' + esc(T('À retravailler')) + '</h3><ul>' + E.erreurs.map(e => '<li>' + esc(e) + '</li>').join('') + '</ul>' : '<p>' + esc(T('Aucune erreur : bravo !')) + '</p>')
    + (E.examen ? '<h3>' + esc(T('Correction')) + '</h3><ul>' + D.traces.map(t => '<li><b>' + esc(T(t.nom)) + '</b> — ' + esc(T(t.bon)) + '. ' + esc(T(t.expl)) + '</li>').join('') + '</ul>' : '')
    + '<h3>' + esc(T('Les bons réflexes')) + '</h3><ul>' + D.regles.map(r => '<li>' + esc(T(r)) + '</li>').join('') + '</ul>'
    + '<p><button class="btn" id="r-fermer">' + esc(T('Revoir la scène')) + '</button> <button class="btn" id="r-recommencer">' + esc(T('🔁 Recommencer')) + '</button></p>';
  $('rapport').style.display = 'block'; $('r-fermer').onclick = () => { $('rapport').style.display = 'none'; }; $('r-recommencer').onclick = () => $('b-recommencer').onclick();
}
// ---------- mode examen : 15 minutes, sans aide, compte rendu écrit noté sur 20 ----------
function calculGestes(){ const r = E.rapportPts; E.rapportPts = null; const s = calcul(); E.rapportPts = r; return s; }
const sansAcc = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function noterRapport(txt){ const t = sansAcc(txt); let p = 0;
  for(const tc of D.traces) if(E.traces[tc.id] && E.traces[tc.id].fait && (tc.mots || []).some(m => t.includes(sansAcc(m)))) p++;
  for(const re of [/photo/, /scelle/, /tenue|combinaison|gants/, /temoin|echelle|metrique/, /lumiere|latente/]) if(re.test(t)) p += 2;
  return Math.min(20, p); }
function redaction(){ arreterChrono();
  $('rapport-corps').innerHTML = '<h2>' + esc(T('✍️ Rédige ton compte rendu de constatations')) + '</h2><p class="note">' + esc(T('Décris dans l’ordre ce que tu as fait : protection, photographies, chaque trace (où, quelle technique, quel emballage), les scellés. Le compte rendu est noté sur 20.')) + '</p>'
    + '<textarea id="cr-texte" aria-label="' + esc(T('Compte rendu')) + '">' + esc(E.texte) + '</textarea><p><button class="btn" id="cr-rendre">' + esc(T('📤 Rendre le rapport')) + '</button></p>';
  $('rapport').style.display = 'block'; $('cr-rendre').onclick = () => { E.texte = $('cr-texte').value; E.rapportPts = noterRapport(E.texte); rapport(true); }; }
let chrono = 0;
function arreterChrono(){ clearInterval(chrono); chrono = 0; }
function lancerChrono(){ arreterChrono(); const fin = E.debut + 15 * 60000;
  const tic = () => { const r = Math.max(0, Math.round((fin - Date.now()) / 1000)); $('chrono-examen').textContent = '⏱️ ' + Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0'); if(r <= 0){ arreterChrono(); message(T('⏱️ Temps écoulé : rédige ton compte rendu.')); redaction(); } };
  tic(); chrono = setInterval(tic, 1000); }
// ---------- points de vue ----------
$('choix-scene').innerHTML = Object.entries(window.SCENES_PTS || {}).map(([k, S]) => '<a class="btn' + (k === CHOIX ? ' actif' : '') + '" href="?s=' + k + '"' + (k === CHOIX ? ' aria-current="page"' : '') + '>' + S.icone + ' ' + esc(T(S.court)) + '</a>').join('');
$('intro').textContent = T(D.intro); $('tot-traces').textContent = D.traces.length;
const VUES = B.vues, ICONES_VUES = { ensemble:'🏠', porte:'🚪', fenetre:'🪟', table:'🍽️', commode:'🗄️', sol:'👣', portiere:'🚪', interieur:'🪑', capot:'🔧', mur:'🧱', foyer:'🔥' };
let vol = null;
$('vues').innerHTML = Object.keys(D.vues).map(k => '<button class="btn" data-v="' + k + '">' + (ICONES_VUES[k] || '📍') + ' ' + esc(T(D.vues[k])) + '</button>').join('');
function aller(k){ const v = VUES[k]; if(!v) return; vol = { t0:performance.now(), p0:cam.position.clone(), c0:ctl.target.clone(), p1:new THREE.Vector3(...v[0]), c1:new THREE.Vector3(...v[1]) }; }
document.querySelectorAll('#vues [data-v]').forEach(b => b.onclick = () => aller(b.dataset.v));
cam.position.set(...VUES.ensemble[0]); ctl.target.set(...VUES.ensemble[1]); ctl.update();

// ---------- clic : examiner ----------
const ray = new THREE.Raycaster(), souris = new THREE.Vector2(); let bas = null;
rendu.domElement.addEventListener('pointerdown', e => { bas = [e.clientX, e.clientY]; });
rendu.domElement.addEventListener('pointerup', e => { if(!bas || Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) > 6) return; bas = null;
  souris.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(souris, cam);
  const h = ray.intersectObjects(cibles, false)[0]; if(h) ouvrir(parMesh.get(h.object)); });

// ---------- boucle ----------
const borne = v => { v.x = Math.max(-LX + 0.15, Math.min(LX - 0.15, v.x)); v.y = Math.max(0.1, Math.min(H - 0.1, v.y)); v.z = Math.max(-LZ + 0.15, Math.min(LZ - 0.15, v.z)); };
const qa = qualiteAuto({ max:rendu.getPixelRatio(), min:mobile ? 0.75 : 1, lire:() => rendu.getPixelRatio(), ecrire:r => { rendu.setPixelRatio(r); rendu.setSize(innerWidth, innerHeight); composeur.setPixelRatio(r); composeur.setSize(innerWidth, innerHeight); }, surBas:() => { if(B.ombre) B.ombre.castShadow = false; aoActif = false; } });
const composeur = new EffectComposer(rendu, new THREE.WebGLRenderTarget(innerWidth * rendu.getPixelRatio(), innerHeight * rendu.getPixelRatio(), { type:THREE.HalfFloatType, samples:4 }));
composeur.addPass(new RenderPass(scene, cam));
const ao = new GTAOPass(scene, cam, innerWidth, innerHeight); ao.updateGtaoMaterial({ radius:0.25, distanceExponent:1.4, thickness:1, scale:1 }); ao.blendIntensity = 0.85; aoDemiDefinition(ao); composeur.addPass(ao);
composeur.addPass(new OutputPass()); let aoActif = !window.MODE_LEGER_3D;
function boucle(t){ requestAnimationFrame(boucle);
  if(vol){ const k = Math.min(1, (t - vol.t0) / 900), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; cam.position.lerpVectors(vol.p0, vol.p1, e); ctl.target.lerpVectors(vol.c0, vol.c1, e); if(k >= 1) vol = null; }
  ctl.update(); borne(cam.position); borne(ctl.target); qa.tic(); if(aoActif) composeur.render(); else rendu.render(scene, cam); }
addEventListener('resize', () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); rendu.setSize(innerWidth, innerHeight); composeur.setPixelRatio(rendu.getPixelRatio()); composeur.setSize(innerWidth, innerHeight); });
maj(); requestAnimationFrame(boucle);
const ch = $('chargement'); if(ch) ch.remove();
window.SCENE_PTS_3D = { etat:() => E, ouvrir, choisir, rapport, aller, LATENTES, cibles, parMesh, noterRapport, choix:CHOIX, objets };
