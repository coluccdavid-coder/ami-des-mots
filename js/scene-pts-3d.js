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
// visibilité réglable de 0 à 100 % (50 % = réglage d'origine)
let VISI = 50; try{ const v = parseInt(localStorage.getItem('ami-pts-visi'), 10); if(v >= 0 && v <= 100) VISI = v; }catch(e){}
const facteurVisi = v => v <= 50 ? 0.25 + 0.75 * v / 50 : 1 + 1.4 * (v - 50) / 50;
const ambVisi = new THREE.AmbientLight(0xffffff, 0); scene.add(ambVisi);
function expo(base){ return base * facteurVisi(VISI); }
function appliquerVisi(){ rendu.toneMappingExposure = expo(typeof E !== 'undefined' && E.lumiere ? 1.2 : 0.92); ambVisi.intensity = (typeof E !== 'undefined' && E.lumiere) ? 0 : Math.max(0, (VISI - 50) / 50) * 0.8; }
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
// v15.70 : volume aux arêtes arrondies d’un rayon choisi (coussins, plateaux, pare-chocs), et extrusion d’un profil.
const CACHE_R = new Map();
function geoArrondie(l, h, p, r){ const k = [l, h, p, r].map(v => v.toFixed(3)).join('|'); if(CACHE_R.has(k)) return CACHE_R.get(k);
  r = Math.max(0.002, Math.min(r, l / 2 - 0.001, h / 2 - 0.001, p / 2 - 0.001)); const f = new THREE.Shape(), w = l / 2 - r, hh = h / 2 - r;
  f.moveTo(-w, -h / 2); f.lineTo(w, -h / 2); f.absarc(w, -hh, r, -Math.PI / 2, 0, false); f.lineTo(l / 2, hh); f.absarc(w, hh, r, 0, Math.PI / 2, false); f.lineTo(-w, h / 2); f.absarc(-w, hh, r, Math.PI / 2, Math.PI, false); f.lineTo(-l / 2, -hh); f.absarc(-w, -hh, r, Math.PI, Math.PI * 1.5, false);
  const b = Math.max(0.001, Math.min(r, p / 2 - 0.001, Math.min(l, h) * 0.3));
  const g = new THREE.ExtrudeGeometry(f, { depth:Math.max(0.001, p - 2 * b), bevelEnabled:true, bevelThickness:b, bevelSize:b, bevelOffset:-b, bevelSegments:5, curveSegments:6 }); g.translate(0, 0, -(p - 2 * b) / 2); g.computeVertexNormals(); CACHE_R.set(k, g); return g; }
const boiteR = (l, h, p, r, m, x, y, z, parent = scene) => { const o = new THREE.Mesh(geoArrondie(l, h, p, r), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
const extrude = (forme, prof, biseau, m, parent, z = 0) => { const g = new THREE.ExtrudeGeometry(forme, { depth:prof, bevelEnabled:biseau > 0, bevelThickness:biseau, bevelSize:biseau, bevelSegments:6, curveSegments:28 }); g.translate(0, 0, -prof / 2); g.computeVertexNormals();
  const o = new THREE.Mesh(g, m); o.position.z = z; o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
const poly = (pts, trous = []) => { const f = new THREE.Shape(); pts.forEach(([x, y], i) => i ? f.lineTo(x, y) : f.moveTo(x, y)); for(const t of trous){ const h = new THREE.Path(); t.forEach(([x, y], i) => i ? h.lineTo(x, y) : h.moveTo(x, y)); f.holes.push(h); } return f; };
const cyl = (rh, rb, h, m, x, y, z, parent = scene, seg = 20) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rh, rb, h, seg), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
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
  const matPorte = mat(0x8f6a46, { roughness:0.42 });
  boiteR(0.045, 2.04, 0.86, 0.006, matPorte, 0, 1.03, 0.43, battant);
  for(const sx of [-1, 1]) for(const [py, ph] of [[1.52, 0.78], [0.55, 0.78]]) for(const pz of [0.22, 0.64]){ boiteR(0.012, ph, 0.3, 0.004, matPorte, sx * 0.026, py, pz, battant); boiteR(0.008, ph - 0.06, 0.24, 0.003, matPorte, sx * 0.031, py, pz, battant); }
  for(const hy of [0.25, 1.03, 1.8]) cyl(0.011, 0.011, 0.1, M.laiton, 0, hy, 0.005, battant, 12);
  cyl(0.022, 0.022, 0.012, M.laiton, -0.03, 1.02, 0.78, battant, 20).rotation.z = Math.PI / 2;
  const poignee = boiteR(0.03, 0.022, 0.14, 0.009, M.laiton, -0.05, 1.02, 0.73, battant);
  boiteR(0.008, 0.16, 0.035, 0.004, M.laiton, -0.026, 0.9, 0.78, battant); cyl(0.006, 0.006, 0.012, M.noir, -0.03, 0.86, 0.78, battant, 10).rotation.z = Math.PI / 2;
  // interrupteur et prise à côté de la porte
  boiteR(0.012, 0.085, 0.085, 0.008, M.plinthe, LX - 0.012, 1.1, 0.55); boiteR(0.008, 0.05, 0.03, 0.006, mat(0xe9e6df), LX - 0.02, 1.1, 0.55);
  boiteR(0.012, 0.075, 0.075, 0.008, M.plinthe, LX - 0.012, 0.3, -0.6); for(const dz of [-0.012, 0.012]) cyl(0.004, 0.004, 0.02, M.noir, LX - 0.018, 0.3, -0.6 + dz, scene, 8).rotation.z = Math.PI / 2;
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
  boiteR(1.42, 0.035, 0.2, 0.012, M.plinthe, 0, 0.885, 0.09, fen);
  const radiateur = new THREE.Group(); radiateur.position.set(0, 0.2, 0.1); fen.add(radiateur); const matRad = mat(0xf2f0ea, { roughness:0.35, metalness:0.2 });
  for(let i = 0; i < 16; i++) boiteR(0.05, 0.56, 0.07, 0.02, matRad, -0.45 + i * 0.06, 0.32, 0, radiateur);
  for(const y of [0.06, 0.58]) cyl(0.014, 0.014, 0.98, matRad, 0, y, 0, radiateur, 12).rotation.z = Math.PI / 2;
  cyl(0.016, 0.016, 0.05, M.metal, 0.52, 0.06, 0, radiateur, 12); cyl(0.022, 0.022, 0.045, mat(0xffffff, { roughness:0.4 }), 0.52, 0.12, 0, radiateur, 16);
  const matRideau = mat(0xd9cdb6, { roughness:0.95, side:THREE.DoubleSide });
  for(const sx of [-1, 1]){ const g = new THREE.PlaneGeometry(0.42, 2.25, 40, 1), pa = g.attributes.position; for(let i = 0; i < pa.count; i++){ const x = pa.getX(i); pa.setZ(i, Math.sin((x + 0.21) * 38) * 0.035 + 0.035); } g.computeVertexNormals();
    const r = new THREE.Mesh(g, matRideau); r.position.set(sx * 0.86, 1.27, 0.1); r.castShadow = r.receiveShadow = true; fen.add(r); }
  cyl(0.012, 0.012, 2.1, M.metal, 0, 2.43, 0.16, fen, 12).rotation.z = Math.PI / 2; for(const sx of [-1, 1]) cyl(0.022, 0.022, 0.03, M.metal, sx * 1.06, 2.43, 0.16, fen, 14).rotation.z = Math.PI / 2;
  const fibres = new THREE.Group(); fen.add(fibres); fibres.position.set(-0.6, 1.42, 0.085);
  for(let i = 0; i < 6; i++){ const f = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.03 + alea() * 0.03, 4), M.fibre); f.position.set(alea() * 0.03, alea() * 0.08, 0); f.rotation.z = alea() * 3; fibres.add(f); }
  const eclats = new THREE.Group(); eclats.position.set(-1.45, 0.003, -LZ + 0.35); scene.add(eclats);
  for(let i = 0; i < 22; i++){ const s = 0.015 + alea() * 0.05, e = new THREE.Mesh(new THREE.CircleGeometry(s, 3), M.verre); e.rotation.x = -Math.PI / 2; e.rotation.z = alea() * 6; e.position.set((alea() - 0.5) * 0.7, 0.001 + i * 0.0002, (alea() - 0.5) * 0.45); eclats.add(e); }

  // Tapis, table, chaises, verre.
  const tapis = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.6), M.tapis); tapis.rotation.x = -Math.PI / 2; tapis.position.set(0.4, 0.004, 0.3); tapis.receiveShadow = true; scene.add(tapis);
  const table = new THREE.Group(); table.position.set(0.4, 0, 0.3); scene.add(table);
  boiteR(1.3, 0.04, 0.8, 0.016, M.boisClair, 0, 0.74, 0, table);
  boite(1.12, 0.08, 0.025, M.boisClair, 0, 0.68, -0.33, table); boite(1.12, 0.08, 0.025, M.boisClair, 0, 0.68, 0.33, table); boite(0.025, 0.08, 0.62, M.boisClair, -0.56, 0.68, 0, table); boite(0.025, 0.08, 0.62, M.boisClair, 0.56, 0.68, 0, table);
  for(const [x, z] of [[-0.58, -0.33], [0.58, -0.33], [-0.58, 0.33], [0.58, 0.33]]) cyl(0.024, 0.015, 0.72, M.boisClair, x, 0.36, z, table, 16);
  const matAssise = mat(0x5d6b5a, { roughness:0.9 });
  function chaise(x, z, ry, renversee){ const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry; scene.add(c);
    boiteR(0.44, 0.035, 0.42, 0.012, M.bois, 0, 0.445, 0, c); boiteR(0.4, 0.04, 0.38, 0.018, matAssise, 0, 0.48, 0.01, c);
    for(const [a, b] of [[-0.19, 0.18], [0.19, 0.18]]) cyl(0.018, 0.013, 0.43, M.bois, a, 0.215, b, c, 12);
    for(const a of [-0.19, 0.19]){ const pm = cyl(0.018, 0.014, 0.9, M.bois, a, 0.45, -0.19, c, 12); pm.rotation.x = -0.06; }
    for(const y of [0.62, 0.78]){ const tr = boiteR(0.38, 0.07, 0.022, 0.01, M.bois, 0, y, -0.2, c); tr.rotation.x = -0.06; }
    boite(0.36, 0.02, 0.02, M.bois, 0, 0.14, 0, c).rotation.y = Math.PI / 2;
    if(renversee){ c.rotation.x = -Math.PI / 2; c.position.y = 0.2; } return c; }
  chaise(0.4, -0.35, 0, false); chaise(1.35, 0.95, -2.2, true);
  const verreTable = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.11, 24, 1, true), M.verre); verreTable.position.set(0.15, 0.815, 0.4); scene.add(verreTable);
  const fondVerre = new THREE.Mesh(new THREE.CircleGeometry(0.03, 24), M.verre); fondVerre.rotation.x = -Math.PI / 2; fondVerre.position.set(0.15, 0.762, 0.4); scene.add(fondVerre);

  // Commode fouillée (mur gauche) : tiroirs tirés, un tiroir au sol, papiers.
  const commode = new THREE.Group(); commode.position.set(-LX + 0.3, 0, 0.9); commode.rotation.y = Math.PI / 2; scene.add(commode);
  boite(1.06, 0.06, 0.46, M.noir, 0, 0.03, -0.01, commode);
  boite(1.1, 0.86, 0.04, M.vernis, 0, 0.49, -0.23, commode); for(const sx of [-0.53, 0.53]) boiteR(0.04, 0.86, 0.5, 0.008, M.vernis, sx, 0.49, 0, commode);
  boiteR(1.16, 0.035, 0.54, 0.014, M.vernis, 0, 0.935, 0.005, commode); boite(1.02, 0.02, 0.46, M.vernis, 0, 0.07, 0, commode);
  for(const [x, z] of [[-0.5, 0.21], [0.5, 0.21], [-0.5, -0.21], [0.5, -0.21]]) cyl(0.022, 0.016, 0.06, M.noir, x, 0.03, z, commode, 12);
  const poignees = [];
  [[0.72, 0.28], [0.44, 0.12], [0.18, 0]].forEach(([y, sortie], i) => { const t = new THREE.Group(); t.position.set(0, y, 0.02 + sortie); commode.add(t);
    boiteR(1.0, 0.24, 0.02, 0.006, M.vernis, 0, 0, 0.23, t); boiteR(0.86, 0.15, 0.012, 0.004, M.vernis, 0, 0, 0.243, t);
    for(const sx of [-0.49, 0.49]) boite(0.015, 0.2, 0.44, M.boisClair, sx, -0.01, 0, t); boite(0.98, 0.012, 0.44, M.boisClair, 0, -0.105, 0, t); boite(0.98, 0.18, 0.012, M.boisClair, 0, -0.02, -0.215, t);
    if(sortie > 0) for(let k = 0; k < 3; k++){ const v = boite(0.2 + alea() * 0.15, 0.02, 0.18, M.livre[k % M.livre.length], -0.3 + k * 0.28, -0.085, -0.05 + alea() * 0.1, t); v.rotation.y = alea() - 0.5; }
    t.material = t.children[0].material;
    const p = new THREE.Group(); p.position.set(0, y, 0.27 + sortie); commode.add(p);
    const barre = cyl(0.006, 0.006, 0.16, M.laiton, 0, 0, 0.012, p, 12); barre.rotation.z = Math.PI / 2; for(const sx of [-0.07, 0.07]) cyl(0.006, 0.006, 0.024, M.laiton, sx, 0, 0, p, 10).rotation.x = Math.PI / 2;
    const zoneP = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.03), new THREE.MeshBasicMaterial({ visible:false })); p.add(zoneP); poignees.push(p); if(i === 0) t.children[0].material = t.children[1].material = mat(0x6a4429, { roughness:0.3 }); });
  const tiroirSol = new THREE.Group(); tiroirSol.position.set(0.3, 0.1, 0.9); tiroirSol.rotation.y = 0.35; commode.add(tiroirSol);
  boiteR(1.0, 0.22, 0.02, 0.006, M.vernis, 0, 0, 0.23, tiroirSol); boiteR(0.86, 0.13, 0.012, 0.004, M.vernis, 0, 0, 0.243, tiroirSol); for(const sx of [-0.49, 0.49]) boite(0.015, 0.18, 0.44, M.boisClair, sx, -0.01, 0, tiroirSol); boite(0.98, 0.012, 0.44, M.boisClair, 0, -0.1, 0, tiroirSol); boite(0.98, 0.16, 0.012, M.boisClair, 0, -0.02, -0.215, tiroirSol);
  const papiers = []; for(let i = 0; i < 6; i++){ const p = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.28), M.papier); p.rotation.x = -Math.PI / 2; p.rotation.z = alea() * 6; p.position.set(-LX + 0.9 + alea() * 0.8, 0.006 + i * 0.001, 0.4 + alea() * 1.2); p.receiveShadow = true; scene.add(p); papiers.push(p); }
  const lettre = papiers[2];

  // Canapé, bibliothèque, plafonnier, cadre.
  const canape = new THREE.Group(); canape.position.set(1.7, 0, -LZ + 0.55); scene.add(canape);
  boiteR(1.86, 0.26, 0.84, 0.05, M.tissu, 0, 0.21, 0, canape); boiteR(1.86, 0.56, 0.2, 0.08, M.tissu, 0, 0.6, -0.33, canape);
  for(const sx of [-0.92, 0.92]) boiteR(0.2, 0.6, 0.86, 0.09, M.tissu, sx, 0.36, 0.005, canape);
  for(const [x, z] of [[-0.85, 0.36], [0.85, 0.36], [-0.85, -0.36], [0.85, -0.36]]) cyl(0.022, 0.014, 0.08, M.boisClair, x, 0.04, z, canape, 12);
  for(const sx of [-0.41, 0.41]){ boiteR(0.8, 0.16, 0.64, 0.07, M.tissu2, sx, 0.42, 0.06, canape); const d = boiteR(0.78, 0.4, 0.16, 0.08, M.tissu2, sx, 0.66, -0.2, canape); d.rotation.x = -0.18; }
  const cous1 = boiteR(0.4, 0.38, 0.13, 0.08, mat(0xc4884d, { roughness:0.95 }), -0.66, 0.68, -0.05, canape); cous1.rotation.set(-0.25, 0.35, 0.12);
  const cous2 = boiteR(0.36, 0.34, 0.12, 0.08, mat(0x40566b, { roughness:0.95 }), 0.7, 0.66, -0.06, canape); cous2.rotation.set(-0.25, -0.3, -0.1);
  const plaid = boiteR(0.55, 0.025, 0.7, 0.012, mat(0x9a8c7a, { roughness:1 }), 0.55, 0.51, 0.08, canape); plaid.rotation.z = 0.04;
  // table basse, plante, lampadaire
  const tb = new THREE.Group(); tb.position.set(1.7, 0, -LZ + 1.45); scene.add(tb); boiteR(0.9, 0.035, 0.5, 0.015, M.boisClair, 0, 0.42, 0, tb); boite(0.84, 0.02, 0.44, M.boisClair, 0, 0.12, 0, tb); for(const [x, z] of [[-0.41, -0.21], [0.41, -0.21], [-0.41, 0.21], [0.41, 0.21]]) cyl(0.018, 0.013, 0.42, M.noir, x, 0.21, z, tb, 10);
  const mag = boite(0.22, 0.01, 0.3, M.papier, -0.2, 0.443, 0.03, tb); mag.rotation.y = 0.3; const tasse = cyl(0.04, 0.035, 0.08, mat(0xf3efe6, { roughness:0.3 }), 0.2, 0.478, -0.05, tb, 20);
  const plante = new THREE.Group(); plante.position.set(LX - 0.35, 0, -LZ + 0.35); scene.add(plante); cyl(0.17, 0.13, 0.36, mat(0xb9693f, { roughness:0.8 }), 0, 0.18, 0, plante, 24); cyl(0.155, 0.155, 0.02, mat(0x3b2a1d, { roughness:1 }), 0, 0.35, 0, plante, 24);
  const matFeuille = mat(0x2f6b35, { roughness:0.6, side:THREE.DoubleSide });
  for(let i = 0; i < 14; i++){ const a = i * 2.4, hgt = 0.5 + alea() * 0.6; const tige = cyl(0.006, 0.008, hgt, mat(0x4d6b2e), Math.cos(a) * 0.04, 0.36 + hgt / 2, Math.sin(a) * 0.04, plante, 6); tige.rotation.set(Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25);
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), matFeuille); f.scale.set(0.5, 0.05, 1.2); f.position.set(Math.cos(a) * (0.05 + hgt * 0.25), 0.36 + hgt, Math.sin(a) * (0.05 + hgt * 0.25)); f.rotation.set(0.5 * Math.sin(a), -a, 0.6); f.castShadow = true; plante.add(f); }
  const lampad = new THREE.Group(); lampad.position.set(0.55, 0, -LZ + 0.3); scene.add(lampad); cyl(0.16, 0.17, 0.025, M.noir, 0, 0.012, 0, lampad, 28); cyl(0.012, 0.012, 1.5, M.noir, 0, 0.77, 0, lampad, 10);
  const abatL = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.26, 32, 1, true), mat(0xeee3cf, { side:THREE.DoubleSide, emissive:0x8a7450, emissiveIntensity:0.5 })); abatL.position.y = 1.6; lampad.add(abatL);
  const biblio = new THREE.Group(); biblio.position.set(-0.2, 0, LZ - 0.2); biblio.rotation.y = Math.PI; scene.add(biblio);
  const matBib = mat(0x6b4a30, { roughness:0.6 }); boite(1.4, 1.9, 0.02, matBib, 0, 0.95, -0.15, biblio); for(const sx of [-0.69, 0.69]) boiteR(0.025, 1.9, 0.32, 0.005, matBib, sx, 0.95, 0, biblio); boiteR(1.42, 0.03, 0.33, 0.008, matBib, 0, 1.9, 0, biblio); boite(1.36, 0.08, 0.3, matBib, 0, 0.05, 0.005, biblio);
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
  calcine:mat(0x161412, { roughness:1 }), bac:mat(0x3d5a45, { roughness:0.7 }), bacSuie:mat(0x2a2f2b, { roughness:0.9 }), rouge:mat(0x9c1b16, { roughness:0.5 }), eau:new THREE.MeshPhysicalMaterial({ color:0x202326, roughness:0.04, metalness:0, transparent:true, opacity:0.32 }),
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
  { const jaune = mat(0xe0b419, { roughness:0.6 }), gris = mat(0xb9b6ae, { roughness:0.9 });
    for(const [px, pz] of [[-3.2, -1.9], [3.2, -1.9], [-3.2, 1.9], [3.2, 1.9]]){ if(Math.abs(px) > LX - 0.1 || Math.abs(pz) > LZ - 0.1) continue; boiteR(0.4, H, 0.4, 0.02, gris, px, H / 2, pz); for(let k = 0; k < 4; k++) boite(0.41, 0.12, 0.41, k % 2 ? M.noir : jaune, px, 0.1 + k * 0.12, pz); }
    const num = toile(256, 128, (g, w, h) => { g.fillStyle = 'rgba(0,0,0,0)'; g.clearRect(0, 0, w, h); g.fillStyle = '#e8e6df'; g.font = 'bold 96px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('B 27', w / 2, h / 2); });
    const pn = plan(0.7, 0.35, new THREE.MeshStandardMaterial({ map:num, transparent:true, roughness:0.9, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-1 }), -2.15, 0.003, 0, -Math.PI / 2); pn.rotation.z = -Math.PI / 2;
    for(const z of [-0.55, 0.55]) boiteR(0.12, 0.1, 0.5, 0.03, jaune, -2.55, 0.05, z);
    const flecheT = toile(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#e8e6df'; g.beginPath(); g.moveTo(128, 20); g.lineTo(220, 130); g.lineTo(160, 130); g.lineTo(160, 236); g.lineTo(96, 236); g.lineTo(96, 130); g.lineTo(36, 130); g.closePath(); g.fill(); });
    const fl = plan(0.6, 0.6, new THREE.MeshStandardMaterial({ map:flecheT, transparent:true, roughness:0.9, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-1 }), 2.6, 0.003, -1.9, -Math.PI / 2); if(Math.abs(-1.9) > LZ - 0.2) fl.visible = false; }
  boite(LX * 2, 0.12, 0.12, mat(0x8e3b2b, { roughness:0.6 }), 0, H - 0.25, -LZ + 0.4); boite(LX * 2, 0.08, 0.08, mat(0x9c9c9c, { metalness:0.7, roughness:0.4 }), 0, H - 0.35, -LZ + 0.6);
  // Voiture (v15.84) : carrosserie lissée par sections (loft) — longueur sur x (avant en +x), conducteur à gauche (z < 0).
  // Chaque section est un rectangle aux angles arrondis (bas de caisse, flancs bombés, épaules, dessus galbé) qui s’affine vers l’avant
  // et l’arrière ; les passages de roue sont découpés en repoussant les sommets sur un arc. Portières, capot et coffre sont des pièces
  // séparées, montées sur charnières, qui s’ouvrent et se ferment au toucher ; le moteur loge sous la ligne du capot.
  const v = new THREE.Group(); scene.add(v); const mC = MV.carrosserie.clone(); mC.side = THREE.DoubleSide;
  const mInt = mat(0x1e1f22, { roughness:0.8, side:THREE.DoubleSide }), mBaie = mat(0x16171a, { roughness:0.9, side:THREE.DoubleSide });
  const ROUES = [1.35, -1.35], RA = 0.44, YR = 0.335, RB = 0.07, RT = 0.11, BOMBE = 0.035, GALBE = 0.03, US0 = 0.26, US1 = 0.8;
  const larg = x => 0.86 - 0.4 * Math.max(0, x - 1.55) ** 2 - 0.35 * Math.max(0, -x - 1.6) ** 2;
  const haut = x => x >= 0.98 ? 0.88 - 0.12 * Math.pow(Math.min(1.2, (x - 0.98) / 1.06), 1.4) : x >= -1.3 ? 0.88 + 0.09 * (0.98 - x) / 2.28 : 0.97 - 0.05 * ((-1.3 - x) / 0.86) ** 2;
  const XAV = 2.17, XAR = -2.17, XF = 0.93, XB = -0.28, XR = -1.27, J = 0.004;
  function section(x){ const u = x > 2.05 ? (x - 2.05) / 0.12 : x < -2.05 ? (-2.05 - x) / 0.12 : 0, b = Math.sqrt(Math.max(0, 1 - Math.min(1, u) ** 2));
    return { w:larg(x) * (0.84 + 0.16 * b), y0:0.24 + 0.035 * (1 - b), yt:haut(x) - 0.05 * (1 - b) }; }
  // Point de la section en x, au paramètre u : 0 = milieu du dessous, 1 = milieu du dessus (côté droit, z > 0), 2 = retour par la gauche.
  function point(x, u, P, retrait = 0){ const { w, y0, yt } = section(x), s = u > 1 ? -1 : 1, t = u > 1 ? 2 - u : u, zc = w - BOMBE - retrait; let z, y;
    if(t < 0.2){ z = t / 0.2 * (zc - RB); y = y0 + retrait; }
    else if(t < 0.32){ const a = -Math.PI / 2 + (t - 0.2) / 0.12 * Math.PI / 2; z = zc - RB + RB * Math.cos(a); y = y0 + RB + RB * Math.sin(a); }
    else if(t < 0.7){ const k = (t - 0.32) / 0.38, m = 2 * k - 1; z = zc + BOMBE * (1 - m * m); y = y0 + RB + k * (yt - RT - y0 - RB); }
    else if(t < 0.82){ const a = (t - 0.7) / 0.12 * Math.PI / 2; z = zc - RT + RT * Math.cos(a); y = yt - RT + RT * Math.sin(a); }
    else { const k = (1 - t) / 0.18; z = k * (zc - RT); y = yt + GALBE * (1 - k * k) - retrait; }
    for(const xr of ROUES){ const dx = x - xr, dy = y - YR; if(Math.abs(dx) < RA && dy < RA){ if(dy >= 0){ const d = Math.hypot(dx, dy); if(d < RA){ const k = RA / Math.max(d, 1e-4); x = xr + dx * k; y = YR + dy * k; } } else x = xr + (dx < 0 ? -RA : RA); } }
    return P.set(x, y, s * z); }
  const zFlanc = (x, y) => { const { w, y0, yt } = section(x), k = Math.max(0, Math.min(1, (y - y0 - RB) / (yt - RT - y0 - RB))), m = 2 * k - 1; return w - BOMBE + BOMBE * (1 - m * m); };
  const maille = (pos, idx, m, parent) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
  // Nappe de carrosserie entre x0 et x1 et entre les paramètres u0 et u1 ; pivot : pièce mobile ; retrait : doublure intérieure.
  function nappe(x0, x1, u0, u1, m, parent = v, pivot = null, retrait = 0){ const nx = Math.max(2, Math.ceil(Math.abs(x1 - x0) / 0.02)), nu = Math.max(2, Math.ceil(Math.abs(u1 - u0) * 70)), pos = [], idx = [], P = new THREE.Vector3();
    for(let i = 0; i <= nx; i++){ const x = x0 + (x1 - x0) * i / nx; for(let j = 0; j <= nu; j++){ point(x, u0 + (u1 - u0) * j / nu, P, retrait); if(pivot) P.sub(pivot); pos.push(P.x, P.y, P.z); } }
    for(let i = 0; i < nx; i++) for(let j = 0; j < nu; j++){ const a = i * (nu + 1) + j, b = a + nu + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    return maille(pos, idx, m, parent); }
  // Chant : bande qui ferme l’épaisseur d’un ouvrant (entre la peau et la doublure), le long d’un bord à x fixe ou à u fixe.
  function chant(pts, m, parent, pivot){ const pos = [], idx = [], P = new THREE.Vector3(), Q = new THREE.Vector3();
    pts.forEach(([x, u], i) => { point(x, u, P); point(x, u, Q, 0.045); if(pivot){ P.sub(pivot); Q.sub(pivot); } pos.push(P.x, P.y, P.z, Q.x, Q.y, Q.z); if(i){ const a = 2 * i - 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } });
    return maille(pos, idx, m, parent); }
  const bord = (x0, x1, u0, u1, n = 24) => { const L = []; for(let i = 0; i <= n; i++) L.push([x0, u0 + (u1 - u0) * i / n]); for(let i = 1; i <= n; i++) L.push([x0 + (x1 - x0) * i / n, u1]); for(let i = 1; i <= n; i++) L.push([x1, u1 + (u0 - u1) * i / n]); return L; };
  function bout(x, m){ const pos = [], idx = [], P = new THREE.Vector3(), n = 140, { y0, yt } = section(x); pos.push(x, (y0 + yt) / 2, 0);
    for(let j = 0; j <= n; j++){ point(x, 2 * j / n, P); pos.push(P.x, P.y, P.z); if(j) idx.push(0, j, j + 1); } return maille(pos, idx, m, v); }
  // Caisse fixe : nez, ailes avant, bas de caisse, custodes arrière, jupe arrière, baie de pare-brise et seuil de lunette.
  nappe(2.02, XAV, 0, 2, mC); bout(XAV, mC); nappe(XAR, -2.02, 0, 2, mC); bout(XAR, mC);
  for(const [u0, u1] of [[US0, US1], [2 - US1, 2 - US0]]){ nappe(XF + J, 2.02, u0, u1, mC); nappe(-2.02, XR - J, u0, u1, mC); }
  nappe(-2.02, 2.02, 0, US0, mC); nappe(-2.02, 2.02, 2 - US0, 2, mC);
  nappe(XF - 0.06, 0.98, US1, 2 - US1, mC); nappe(-1.34, XR - 0.02, US1, 2 - US1, mC);
  const flanc = { av:[XF, XB], ar:[XB, XR] };   // découpe des portières (bord avant, bord arrière)
  // Doublures noires des passages de roue, baie moteur (tablier, joues, fond) et fond de coffre.
  for(const x of ROUES){ const d = new THREE.Mesh(new THREE.CylinderGeometry(RA - 0.01, RA - 0.01, 1.64, 32, 1, true, Math.PI / 2, Math.PI), mat(0x0c0c0d, { roughness:1, side:THREE.DoubleSide })); d.rotation.x = Math.PI / 2; d.position.set(x, YR, 0); v.add(d); }
  boite(0.02, 0.5, 1.4, mBaie, 0.99, 0.6, 0, v); boite(0.9, 0.02, 1.3, mBaie, 1.5, 0.32, 0, v);
  for(const z of [-0.66, 0.66]) boite(1.0, 0.36, 0.02, mBaie, 1.5, 0.55, z, v);
  boite(0.6, 0.02, 1.3, mBaie, -1.7, 0.45, 0, v); boite(1.86, 0.06, 1.5, MV.plastique, -0.17, 0.3, 0, v);
  // Pare-brise, lunette (verres bombés) et pavillon galbé.
  const verreD = M.verre.clone(); verreD.side = THREE.DoubleSide; verreD.color = new THREE.Color(0x9fb3bd);
  function vitreBombee(b0, b1, zb, zh, fleche, m){ const pos = [], idx = [], n = 16;
    for(let j = 0; j <= n; j++){ const k = j / n, x = b0[0] + (b1[0] - b0[0]) * k, y = b0[1] + (b1[1] - b0[1]) * k, zm = zb + (zh - zb) * k;
      for(let i = 0; i <= n; i++){ const zn = 2 * i / n - 1; pos.push(x + fleche * (1 - zn * zn), y, zn * zm); } }
    for(let j = 0; j < n; j++) for(let i = 0; i < n; i++){ const a = j * (n + 1) + i, b = a + n + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const o = maille(pos, idx, m, v); o.castShadow = false; return o; }
  const pare = vitreBombee([0.98, haut(0.98) + 0.005], [0.34, 1.445], 0.72, 0.62, 0.035, verreD);
  const lunette = vitreBombee([-0.96, 1.445], [-1.33, haut(-1.33) + 0.01], 0.62, 0.71, -0.03, verreD);
  { const pos = [], idx = [], n = 24; for(let i = 0; i <= n; i++){ const x = 0.36 - 1.34 * i / n; for(let j = 0; j <= n; j++){ const zn = 2 * j / n - 1, a = Math.abs(zn);
        pos.push(x, 1.452 + 0.035 * (1 - zn * zn) - 0.012 * ((x + 0.31) / 0.67) ** 2 - (a > 0.86 ? 0.05 * ((a - 0.86) / 0.14) ** 2 : 0), zn * 0.645); } }
    for(let i = 0; i < n; i++) for(let j = 0; j < n; j++){ const a = i * (n + 1) + j, b = a + n + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); } maille(pos, idx, mC, v); }
  // Montants (A, B, C) inclinés vers l’intérieur ; les vitres latérales sont portées par les portières.
  const YB = 0.9, ZB = 0.738, PENTE = 0.2, plaque = (geo, s) => { const p = geo.attributes.position; for(let i = 0; i < p.count; i++){ const y = p.getY(i); p.setZ(i, s * (ZB - (y - YB) * PENTE + p.getZ(i))); } geo.computeVertexNormals(); return geo; };
  const vitreAv = [[XF - 0.07, haut(XF - 0.07) + 0.01], [0.33, 1.41], [XB + 0.035, 1.41], [XB + 0.035, haut(XB) + 0.01]], vitreAr = [[XB - 0.035, haut(XB) + 0.01], [XB - 0.035, 1.41], [-0.93, 1.41], [-1.2, haut(-1.2) + 0.01]];
  const cadre = poly([[1.0, haut(1.0) - 0.01], [0.34, 1.47], [-1.0, 1.47], [-1.36, haut(-1.36) - 0.01], [-1.2, haut(-1.2) - 0.01], [-0.93, 1.405], [XB - 0.03, 1.405], [XB - 0.03, haut(XB) - 0.01], [XB + 0.03, haut(XB) - 0.01], [XB + 0.03, 1.405], [0.33, 1.405], [XF - 0.06, haut(XF - 0.06) - 0.01]]);
  for(const s of [-1, 1]){ const g = new THREE.ExtrudeGeometry(cadre, { depth:0.03, bevelEnabled:true, bevelThickness:0.008, bevelSize:0.008, bevelSegments:3, curveSegments:12 }); g.translate(0, 0, -0.015); const o = new THREE.Mesh(plaque(g, s), mC); o.castShadow = o.receiveShadow = true; v.add(o); }
  const verreT = verreD.clone(); verreT.color = new THREE.Color(0x3c4a52); verreT.opacity = Math.min(0.85, (verreD.opacity || 0.3) + 0.35); verreT.transparent = true;
  // Ouvrants : portières (charnière au bord avant), capot (charnière au pied du pare-brise), coffre (charnière sous la lunette).
  const ouvrants = [], ligneMat = mat(0x0a0a0b, { roughness:0.8 });
  function porte(x0, x1, s, vitre, verre, nom){ const piv = new THREE.Vector3(x0, 0.6, s * zFlanc(x0, 0.6)), g = new THREE.Group(); g.position.copy(piv); v.add(g);
    const [u0, u1] = s > 0 ? [US0, US1] : [2 - US1, 2 - US0]; nappe(x1 + J, x0 - J, u0, u1, mC, g, piv); nappe(x1 + J, x0 - J, u0, u1, mInt, g, piv, 0.045);
    chant(bord(x1 + J, x0 - J, s > 0 ? u0 : u1, s > 0 ? u1 : u0), mInt, g, piv);
    if(vitre){ const geo = plaque(new THREE.ShapeGeometry(poly(vitre)), s); geo.translate(-piv.x, -piv.y, -piv.z); const o = new THREE.Mesh(geo, verre); o.castShadow = false; g.add(o); }
    ouvrants.push({ g, axe:'y', angle:s * 1.05, ouvert:false, nom }); return g; }
  const porteAvG = porte(XF, XB, -1, null, null, 'portière avant gauche'), porteAvD = porte(XF, XB, 1, vitreAv, verreD, 'portière avant droite');
  const porteArG = porte(XB, XR, -1, vitreAr, verreT, 'portière arrière gauche'), porteArD = porte(XB, XR, 1, vitreAr, verreT, 'portière arrière droite');
  const joint = boite(0.1, 0.012, 0.03, MV.plastique, 0.2 - XF, haut(0.2) + 0.005 - 0.6, -(ZB - (haut(0.2) - YB) * PENTE) + zFlanc(XF, 0.6), porteAvG); joint.castShadow = false;   // reste de vitre dans le joint
  // Poignées extérieures et rétroviseurs, portés par les portières.
  const surPorte = (g, s, x0, x, y) => new THREE.Vector3(x - x0, y - 0.6, s * (zFlanc(x, y) + 0.012) - s * zFlanc(x0, 0.6));
  const poignees = {};
  for(const [g, s, x0, x] of [[porteAvG, -1, XF, -0.1], [porteAvD, 1, XF, -0.1], [porteArG, -1, XB, -1.05], [porteArD, 1, XB, -1.05]]){ const p = surPorte(g, s, x0, x, 0.8); poignees[g.uuid] = boiteR(0.13, 0.024, 0.03, 0.01, MV.chrome, p.x, p.y, p.z, g); }
  for(const [g, s] of [[porteAvG, -1], [porteAvD, 1]]){ const y = haut(0.8) + 0.06, p = surPorte(g, s, XF, 0.8, y); const r = new THREE.Group(); r.position.copy(p); g.add(r);
    boiteR(0.08, 0.03, 0.1, 0.012, mC, 0, -0.03, s * 0.02, r); boiteR(0.13, 0.1, 0.17, 0.045, mC, -0.03, 0.01, s * 0.1, r); plan(0.1, 0.07, MV.chrome, -0.1, 0.01, s * 0.1, 0, -Math.PI / 2, r); }
  const hCap = new THREE.Vector3(0.98, haut(0.98) + 0.01, 0), capot = new THREE.Group(); capot.position.copy(hCap); v.add(capot);
  nappe(0.98 + J, 2.02 - J, US1 - 0.02, 2 - US1 + 0.02, mC, capot, hCap); nappe(1.06, 1.94, US1 + 0.03, 2 - US1 - 0.03, mat(0x2b2c30, { roughness:1, side:THREE.DoubleSide }), capot, hCap, 0.02);
  capot.rotation.z = 0.95; ouvrants.push({ g:capot, axe:'z', angle:0.95, ouvert:true, nom:'capot' });
  const hCof = new THREE.Vector3(-1.34, haut(-1.34) + 0.01, 0), coffre = new THREE.Group(); coffre.position.copy(hCof); v.add(coffre);
  nappe(-2.02 + J, -1.34 - J, US1 - 0.02, 2 - US1 + 0.02, mC, coffre, hCof); ouvrants.push({ g:coffre, axe:'z', angle:-1.0, ouvert:false, nom:'coffre' });
  // Béquille du capot : visible seulement capot ouvert.
  const bequille = cyl(0.006, 0.006, 1, MV.chrome, 0, 0, 0, v, 8), A0 = new THREE.Vector3(1.9, 0.66, 0.55), HAUT = new THREE.Vector3(0, 1, 0);
  const majBequille = () => { const ouvert = capot.rotation.z > 0.9; bequille.visible = ouvert; if(!ouvert) return; const B1 = new THREE.Vector3(1.72 - hCap.x, haut(1.72) - hCap.y - 0.02, 0.55).applyAxisAngle(new THREE.Vector3(0, 0, 1), capot.rotation.z).add(hCap);
    const d = B1.clone().sub(A0); bequille.scale.set(1, d.length(), 1); bequille.position.copy(A0).addScaledVector(d, 0.5); bequille.quaternion.setFromUnitVectors(HAUT, d.normalize()); };
  majBequille();
  // Face avant et arrière : calandre, optiques, boucliers, plaques.
  boiteR(0.04, 0.12, 0.64, 0.03, mat(0x0e0f11, { roughness:0.5 }), 2.172, 0.57, 0, v); for(let k = 0; k < 3; k++) boite(0.012, 0.012, 0.6, MV.chrome, 2.193, 0.53 + k * 0.04, 0, v);
  boiteR(0.04, 0.06, 0.8, 0.025, mat(0x0e0f11, { roughness:0.5 }), 2.17, 0.35, 0, v); boiteR(0.06, 0.05, 1.3, 0.025, MV.plastique, 2.14, 0.285, 0, v); boiteR(0.06, 0.05, 1.3, 0.025, MV.plastique, -2.14, 0.29, 0, v);
  const verrePhare = new THREE.MeshPhysicalMaterial({ color:0xffffff, roughness:0.02, transmission:0.9, thickness:0.02, transparent:true, opacity:0.35 });
  const orange = mat(0xff8a1c, { emissive:0x7a3300, emissiveIntensity:0.4, roughness:0.25 }), blancFeu = mat(0xf4f4f4, { roughness:0.2 });
  for(const z of [-0.5, 0.5]){ const s = z > 0 ? 1 : -1, ph = new THREE.Group(); ph.position.set(2.15, 0.66, z * 0.9); ph.rotation.y = -s * 0.2; v.add(ph);
    boiteR(0.06, 0.12, 0.34, 0.03, MV.plastique, -0.01, 0, 0, ph); boiteR(0.02, 0.1, 0.31, 0.025, MV.chrome, 0.015, 0, 0, ph);
    const lentille = new THREE.Mesh(new THREE.SphereGeometry(0.036, 20, 12, 0, Math.PI), MV.phare); lentille.rotation.y = Math.PI / 2; lentille.position.set(0.025, 0, s * -0.06); ph.add(lentille);
    const anneau = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.006, 8, 24), MV.chrome); anneau.rotation.y = Math.PI / 2; anneau.position.set(0.026, 0, s * -0.06); ph.add(anneau);
    boiteR(0.012, 0.018, 0.18, 0.008, MV.phare, 0.03, -0.042, s * 0.05, ph); boiteR(0.02, 0.055, 0.07, 0.02, orange, 0.022, 0.01, s * 0.11, ph);
    const verreP = boiteR(0.03, 0.12, 0.33, 0.03, verrePhare, 0.04, 0, 0, ph); verreP.castShadow = false;
    const fr = new THREE.Group(); fr.position.set(-2.15, 0.8, z); fr.rotation.y = s * 0.2; v.add(fr); boiteR(0.05, 0.13, 0.32, 0.035, MV.plastique, 0.01, 0, 0, fr);
    boiteR(0.02, 0.065, 0.3, 0.03, MV.feu, -0.02, 0.03, 0, fr); boiteR(0.02, 0.04, 0.11, 0.015, orange, -0.02, -0.032, s * 0.09, fr); boiteR(0.02, 0.04, 0.09, 0.015, blancFeu, -0.02, -0.032, -s * 0.05, fr);
    const verreF = boiteR(0.025, 0.13, 0.31, 0.03, verrePhare, -0.035, 0, 0, fr); verreF.castShadow = false; }
  boiteR(0.02, 0.025, 0.5, 0.01, MV.feu, -1.36, haut(-1.36) + 0.035, 0, v);   // troisième feu stop
  const antenne = cyl(0.004, 0.008, 0.3, M.noir, -0.8, 1.6, 0, v, 8); antenne.rotation.z = 0.35;
  const texPlaque = toile(256, 56, (g, w, h) => { g.fillStyle = '#f5f5f2'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f4fb4'; g.fillRect(0, 0, 22, h); g.fillRect(w - 22, 0, 22, h); g.fillStyle = '#111'; g.font = 'bold 34px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('AB-123-CD', w / 2, h / 2 + 2); });
  const mPlaque = mat(0xffffff, { map:texPlaque, roughness:0.5 }); plan(0.5, 0.11, mPlaque, XAV + 0.004, 0.43, 0, 0, Math.PI / 2, v); plan(0.5, 0.11, mPlaque, XAR - 0.004, 0.52, 0, 0, -Math.PI / 2, v);
  // Roues : pneus profilés (révolution), jantes à 5 branches, moyeu, disque de frein.
  const profil = [[0.2, -0.11], [0.29, -0.118], [0.322, -0.095], [0.335, -0.04], [0.336, 0], [0.335, 0.04], [0.322, 0.095], [0.29, 0.118], [0.2, 0.11]].map(([r, y]) => new THREE.Vector2(r, y));
  const geoPneu = new THREE.LatheGeometry(profil, 48), mBranche = mat(0xc9ccd1, { metalness:0.5, roughness:0.35 });
  for(const [x, z] of [[1.35, -0.72], [1.35, 0.72], [-1.35, -0.72], [-1.35, 0.72]]){ const roue = new THREE.Group(); roue.position.set(x, 0.335, z); roue.rotation.x = Math.PI / 2; v.add(roue);
    const pneu = new THREE.Mesh(geoPneu, MV.pneu); pneu.castShadow = true; roue.add(pneu);
    const s = Math.sign(z), jante = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.2, 40, 1, true), MV.jante); roue.add(jante);
    const fond = new THREE.Mesh(new THREE.CircleGeometry(0.2, 40), mat(0x9ea2a8, { metalness:0.3, roughness:0.55, side:THREE.DoubleSide })); fond.rotation.x = -Math.PI / 2; fond.position.y = s * 0.04; roue.add(fond);
    const disque = cyl(0.15, 0.15, 0.02, mat(0x6b6d70, { metalness:0.8, roughness:0.45 }), 0, s * 0.02, 0, roue, 32);
    const levre = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.014, 10, 40), MV.jante); levre.rotation.x = Math.PI / 2; levre.position.y = s * 0.1; roue.add(levre);
    for(let k = 0; k < 5; k++){ const b = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.03, 0.17), mBranche); const a = k * Math.PI * 2 / 5; b.position.set(Math.sin(a) * 0.1, s * 0.085, Math.cos(a) * 0.1); b.rotation.y = a; roue.add(b); }
    cyl(0.045, 0.045, 0.03, MV.chrome, 0, s * 0.095, 0, roue, 24); }
  // Moteur logé SOUS la ligne du capot (haut à 0,74 m, capot à 0,77–0,88 m) : bloc, couvre-culasse, bouchon, filtre à air, batterie,
  // vase d’expansion, radiateur, durites ; numéro de série meulé sur la traverse avant.
  const mAlu = mat(0x8a8f96, { metalness:0.8, roughness:0.35 });
  boiteR(0.52, 0.24, 0.66, 0.04, MV.moteur, 1.42, 0.5, -0.02, v); boiteR(0.46, 0.06, 0.4, 0.02, mAlu, 1.42, 0.65, -0.04, v);
  cyl(0.045, 0.045, 0.05, mat(0xd9a400, { roughness:0.5 }), 1.3, 0.7, 0.05, v, 20);
  boiteR(0.3, 0.12, 0.24, 0.03, mat(0x1d1e21, { roughness:0.6 }), 1.2, 0.6, -0.45, v); cyl(0.05, 0.05, 0.28, mat(0x111113, { roughness:0.7 }), 1.42, 0.62, -0.42, v, 16).rotation.z = Math.PI / 2;
  boiteR(0.24, 0.17, 0.17, 0.02, mat(0x141518, { roughness:0.5 }), 1.25, 0.5, 0.5, v); for(const z of [0.46, 0.54]) cyl(0.012, 0.012, 0.02, z < 0.5 ? MV.feu : M.noir, 1.2, 0.595, z, v, 10);
  cyl(0.06, 0.06, 0.12, mat(0xe9e6dc, { roughness:0.4, transparent:true, opacity:0.85 }), 1.7, 0.58, 0.45, v, 20);
  boiteR(0.04, 0.3, 1.1, 0.015, mat(0x2e3135, { metalness:0.5, roughness:0.5 }), 1.92, 0.5, 0, v);
  for(const z of [-0.2, 0.18]){ const durite = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.016, 10, 24, Math.PI), mat(0x111113, { roughness:0.7 })); durite.position.set(1.78, 0.52, z); durite.rotation.y = Math.PI / 2; v.add(durite); }
  boiteR(0.06, 0.06, 1.24, 0.02, mBaie, 1.99, 0.7, 0, v);
  const numero = boite(0.09, 0.012, 0.34, MV.meule, 1.99, 0.735, -0.25, v);
  // Habitacle : planche de bord, sièges galbés, volant, levier, rétroviseur, cendrier, ticket, cheveux, tapis.
  boiteR(0.46, 0.27, 1.4, 0.05, MV.plastique, 0.62, 0.86, 0, v); boiteR(0.2, 0.06, 1.36, 0.025, mat(0x34363b, { roughness:0.5 }), 0.47, 0.96, 0, v);
  for(const z of [-0.42, 0.42]){ boiteR(0.52, 0.13, 0.5, 0.05, MV.siege, -0.1, 0.55, z, v); const d = boiteR(0.12, 0.62, 0.48, 0.05, MV.siege, -0.38, 0.88, z, v); d.rotation.z = 0.15; boiteR(0.09, 0.18, 0.27, 0.04, MV.siege, -0.46, 1.27, z, v); }
  boiteR(0.52, 0.13, 1.36, 0.05, MV.siege, -0.95, 0.55, 0, v); boiteR(0.12, 0.56, 1.36, 0.05, MV.siege, -1.18, 0.86, 0, v);
  const volant = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.022, 14, 48), MV.plastique); volant.position.set(0.38, 1.0, -0.42); volant.rotation.y = Math.PI / 2; volant.rotateX(0.35); volant.castShadow = true; v.add(volant);
  const moyeu = cyl(0.05, 0.05, 0.04, MV.plastique, 0.38, 1.0, -0.42, v, 20); moyeu.rotation.z = Math.PI / 2 + 0.35;
  const colonne = boite(0.25, 0.06, 0.06, MV.plastique, 0.5, 0.95, -0.42, v); colonne.rotation.z = -0.35;
  const neiman = boite(0.08, 0.06, 0.07, mat(0x5a5b5f, { metalness:0.7, roughness:0.4 }), 0.45, 0.86, -0.3, v); boite(0.02, 0.012, 0.03, mat(0xd9d2c0), 0.405, 0.87, -0.3, v).castShadow = false;
  const cache = boite(0.12, 0.02, 0.15, MV.plastique, 0.2, 0.32, -0.55, v); cache.rotation.y = 0.6;
  const levier = new THREE.Group(); levier.position.set(0.25, 0.62, 0); v.add(levier); const tige = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.18, 8), MV.chrome); tige.position.y = 0.09; levier.add(tige); const pommeau = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), MV.plastique); pommeau.position.y = 0.2; levier.add(pommeau);
  boiteR(0.5, 0.12, 0.2, 0.03, MV.plastique, 0.15, 0.4, 0, v);   // console centrale
  const retro = boiteR(0.03, 0.07, 0.24, 0.012, MV.plastique, 0.4, 1.36, 0, v); retro.rotation.y = 0.25; const miroir = plan(0.22, 0.06, MV.chrome, 0.383, 1.36, 0, 0, -Math.PI / 2 + 0.25, v);
  const cendrier = boite(0.08, 0.03, 0.1, MV.plastique, 0.42, 0.72, 0.0, v); const megot = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.035, 8), MV.megot); megot.position.set(0.42, 0.745, 0.01); megot.rotation.z = 1.3; v.add(megot);
  const ticket = plan(0.06, 0.12, MV.ticket, -0.1, 0.62, 0.45, -Math.PI / 2, 0, v); ticket.rotation.z = 0.5;
  const cheveux = new THREE.Group(); cheveux.position.set(-0.41, 1.3, -0.42); v.add(cheveux); for(let i = 0; i < 4; i++){ const c = new THREE.Mesh(new THREE.CylinderGeometry(0.0008, 0.0008, 0.12, 4), MV.cheveu); c.position.set(-0.02 + alea() * 0.02, alea() * 0.04, (alea() - 0.5) * 0.12); c.rotation.set(alea(), 0, 0.8 + alea()); cheveux.add(c); }
  const tapis = plan(0.45, 0.5, MV.tapis, 0.15, 0.335, -0.42, -Math.PI / 2, 0, v);
  const matSemV = new THREE.MeshStandardMaterial({ map:texSemelle, transparent:true, opacity:0.45, roughness:1, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2 });
  const semelle = plan(0.1, 0.26, matSemV, 0.15, 0.337, -0.42, -Math.PI / 2, 0, v); semelle.rotation.z = 0.2;
  const poignee = poignees[porteAvG.uuid];
  // Éclats de verre trempé : sur le siège et au sol, sous la portière.
  const eclats = new THREE.Group(); v.add(eclats);
  for(let i = 0; i < 40; i++){ const s = 0.008 + alea() * 0.012, e = new THREE.Mesh(new THREE.BoxGeometry(s, s * 0.5, s), M.verre); const auSol = i < 26; e.position.set(-0.3 + alea() * 0.6, auSol ? 0.004 : 0.62, auSol ? -1.05 - alea() * 0.35 : -0.42 + (alea() - 0.5) * 0.3); e.rotation.y = alea() * 3; eclats.add(e); }
  // Traces latentes.
  const latRetro = latente(0.04, 0.05, v, 0.381, 1.37, 0.05, 0, -Math.PI / 2 + 0.25), latPoignee = latente(0.04, 0.04, porteAvG, poignee.position.x, poignee.position.y + 0.01, poignee.position.z - 0.018, 0, Math.PI), latTicket = latente(0.04, 0.05, ticket, 0, 0, 0.001);
  // Éclairage : néons du parking, éclairage de secours.
  const hemi = new THREE.HemisphereLight(0xdfe7ff, 0x2a2a2a, 0.35); scene.add(hemi);
  const n1 = new THREE.PointLight(0xeef4ff, 6, 10, 2), n2 = n1.clone(); n1.position.set(-2.5, H - 0.25, 0); n2.position.set(2.5, H - 0.25, 0); n1.castShadow = true; n1.shadow.mapSize.set(1024, 1024); n1.shadow.bias = -0.002; scene.add(n1, n2);
  const proj = new THREE.SpotLight(0xffffff, 0, 9, 0.6, 0.5, 1.2); proj.position.set(3.8, 2.2, -3); proj.target.position.set(0, 0.6, 0); proj.castShadow = true; scene.add(proj, proj.target);
  const VUES = { ensemble:[[2.3, 1.8, -2.0], [0, 0.6, 0]], portiere:[[0.3, 1.25, -2.4], [0.1, 0.85, -0.9]], interieur:[[-0.05, 1.45, -1.75], [0.2, 0.85, -0.05]], capot:[[3.3, 1.75, 0.6], [1.7, 0.95, -0.1]], sol:[[0.4, 1.5, -2.6], [0, 0.05, -1.2]] };
  return { objets:{ 'v-verre':[eclats], 'v-neiman':[neiman, colonne], 'v-volant':[volant, levier], 'v-retro':[retro, miroir], 'v-poignee':[poignee], 'v-ticket':[ticket], 'v-megot':[megot, cendrier], 'v-semelle':[semelle, tapis], 'v-cheveux':[cheveux], 'v-numero':[numero] },
    latentes:{ 'v-retro':latRetro, 'v-poignee':latPoignee, 'v-ticket':latTicket }, autres:[], decor:[v], ouvrants, majOuvrants:majBequille, vues:VUES,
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
  // Conteneurs roulants moulés : cuve effilée à bords arrondis, rebord, couvercle à charnière et poignée, nervures, essieu et roues.
  // Celui du foyer a fondu : cuve affaissée et déformée, couvercle tombé, roues noircies.
  const conteneur = (x, z, m, ecrase, couvercle) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    const hh = 0.92, geo = geoArrondie(0.66, hh, 0.58, 0.05).clone(), pa = geo.attributes.position;
    for(let i = 0; i < pa.count; i++){ const yy = pa.getY(i), t = (yy + hh / 2) / hh, f = 0.84 + 0.16 * t; let px = pa.getX(i) * f, pz = pa.getZ(i) * f, py = yy;
      if(ecrase < 1){ const fonte = Math.max(0, t - 0.35); py = yy - fonte * hh * (1 - ecrase) * 1.5 + Math.sin(px * 11 + pz * 7) * 0.06 * fonte + Math.cos(pz * 13) * 0.03 * fonte; px *= 1 + fonte * 0.35 * Math.sin(pz * 6 + 1); pz *= 1 - fonte * 0.25 + 0.08 * Math.sin(px * 9); }
      pa.setXYZ(i, px, py, pz); }
    geo.computeVertexNormals(); const cuve = new THREE.Mesh(geo, m); cuve.position.y = hh / 2 + 0.07; cuve.castShadow = cuve.receiveShadow = true; g.add(cuve);
    const haut = ecrase < 1 ? hh * (0.35 + 0.65 * ecrase) : hh;
    if(ecrase >= 1){ boiteR(0.7, 0.035, 0.62, 0.015, m, 0, hh + 0.07, 0, g); for(const dx of [-0.2, 0, 0.2]) boiteR(0.05, hh * 0.7, 0.012, 0.005, m, dx, hh * 0.5 + 0.06, 0.25, g); }
    if(couvercle){ const lid = new THREE.Group(); lid.position.set(0, haut + 0.09, -0.31); g.add(lid); lid.rotation.x = couvercle;
      boiteR(0.72, 0.04, 0.64, 0.02, m, 0, 0, 0.32, lid); boiteR(0.3, 0.025, 0.04, 0.012, m, 0, 0.02, 0.62, lid);
      for(const dx of [-0.25, 0.25]) cyl(0.018, 0.018, 0.08, MV.plastique, dx, 0, 0, lid, 10).rotation.z = Math.PI / 2; }
    cyl(0.012, 0.012, 0.62, MV.chrome, 0, 0.065, -0.24, g, 8).rotation.z = Math.PI / 2;
    for(const dx of [-0.27, 0.27]){ const r = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.045, 20), ecrase < 1 ? MV.calcine : MV.pneu); r.rotation.z = Math.PI / 2; r.position.set(dx, 0.065, -0.24); r.castShadow = true; g.add(r);
      const moy = cyl(0.03, 0.03, 0.05, mat(0x6b6b6b, { metalness:0.6, roughness:0.4 }), dx, 0.065, -0.24, g, 12); moy.rotation.z = Math.PI / 2; }
    boiteR(0.42, 0.05, 0.05, 0.02, m, 0, haut + 0.03, -0.3, g); return g; };
  const bacFoyer = conteneur(-0.5, -1.15, MV.calcine, 0.62, 0); const lidSol = boiteR(0.7, 0.035, 0.6, 0.015, MV.calcine, -0.85, 0.02, -0.55); lidSol.rotation.set(0.05, 0.6, 0.12);
  conteneur(0.45, -1.15, MV.bacSuie, 1, 0); conteneur(1.35, -1.15, MV.bac, 1, -0.35);
  // Équipements du local : extincteur, gaine et tuyaux au plafond, hublot grillagé, grille de ventilation, cartons à demi brûlés, boîte de dérivation.
  const ext = new THREE.Group(); ext.position.set(-LX + 0.12, 0, 0.9); scene.add(ext); cyl(0.075, 0.075, 0.5, MV.rouge, 0, 0.75, 0, ext, 24); const domeE = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), MV.rouge); domeE.position.y = 1.0; ext.add(domeE);
  cyl(0.02, 0.02, 0.06, M.noir, 0, 1.08, 0, ext, 10); boiteR(0.09, 0.02, 0.03, 0.008, M.noir, 0.03, 1.12, 0, ext); const tuyau = cyl(0.01, 0.01, 0.4, M.noir, 0.06, 0.88, 0.04, ext, 8); tuyau.rotation.z = 0.15; boiteR(0.12, 0.08, 0.005, 0.004, mat(0xf2efe6), 0, 0.72, 0.076, ext); boite(0.02, 0.12, 0.16, MV.chrome, -0.08, 0.92, 0, ext);
  for(const [zz, rr] of [[-0.9, 0.06], [-0.6, 0.035]]){ const t = cyl(rr, rr, LX * 2, mat(0x8f8b84, { metalness:0.5, roughness:0.5 }), 0, H - 0.12 - rr, zz, scene, 16); t.rotation.z = Math.PI / 2; for(const xx of [-1.4, 0, 1.4]) boite(0.03, 0.12, 0.03, M.noir, xx, H - 0.06, zz); }
  const hublot = new THREE.Group(); hublot.position.set(0.3, H - 0.05, 0.3); scene.add(hublot); cyl(0.16, 0.16, 0.06, mat(0x2c2c2c, { roughness:0.6 }), 0, 0, 0, hublot, 24); const globe = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat(0xfff4d6, { emissive:0xffe9b0, emissiveIntensity:0.6, roughness:0.3, transparent:true, opacity:0.9 })); globe.position.y = -0.03; hublot.add(globe);
  for(let k = -2; k <= 2; k++) boite(0.006, 0.01, 0.26, M.noir, k * 0.05, -0.1, 0, hublot);
  const grille = new THREE.Group(); grille.position.set(LX - 0.012, H - 0.45, -0.6); scene.add(grille); boiteR(0.02, 0.3, 0.42, 0.006, mat(0x9a968e, { metalness:0.4, roughness:0.5 }), 0, 0, 0, grille); for(let k = 0; k < 8; k++) boite(0.025, 0.012, 0.38, M.noir, -0.004, -0.12 + k * 0.034, 0, grille);
  const matCarton = mat(0x9b7a4f, { roughness:0.95 }), matCartonB = mat(0x2a2118, { roughness:1 });
  for(const [cx, cz, ry, br] of [[1.45, -0.35, 0.3, false], [1.5, 0.1, -0.2, false], [-1.4, -0.65, 0.5, true]]){ const c = new THREE.Group(); c.position.set(cx, 0, cz); c.rotation.y = ry; scene.add(c); boiteR(0.42, 0.32, 0.34, 0.01, br ? matCartonB : matCarton, 0, 0.16, 0, c);
    if(!br){ boite(0.42, 0.004, 0.06, mat(0xc9b48a, { roughness:0.6 }), 0, 0.322, 0, c); } else { const rab = boite(0.42, 0.01, 0.17, matCartonB, 0, 0.33, 0.2, c); rab.rotation.x = 0.9; } }
  boiteR(0.12, 0.12, 0.05, 0.01, mat(0x5a5650, { roughness:0.7 }), -1.25, 1.9, -LZ + 0.03); const gaine = cyl(0.012, 0.012, 1.8, MV.calcine, -1.25, 0.95, -LZ + 0.03, scene, 8);
  // Suie en V au-dessus du foyer et coulures sur le mur du fond.
  const matV = new THREE.MeshBasicMaterial({ color:0x060504, transparent:true, opacity:0.55, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-1 });
  const formeV = poly([[-0.25, 0], [0.25, 0], [0.75, 1.75], [-0.85, 1.75]]); const v = new THREE.Mesh(new THREE.ShapeGeometry(formeV), matV); v.position.set(-0.5, 0.5, -LZ + 0.006); scene.add(v);
  const matV2 = matV.clone(); matV2.opacity = 0.3; const v2 = new THREE.Mesh(new THREE.ShapeGeometry(poly([[-0.45, 0], [0.45, 0], [1.1, 2.0], [-1.25, 2.0]])), matV2); v2.position.set(-0.5, 0.4, -LZ + 0.004); scene.add(v2);
  const plafSuie = plan(1.8, 1.4, new THREE.MeshBasicMaterial({ color:0x050403, transparent:true, opacity:0.6, depthWrite:false }), -0.5, H - 0.005, -0.9, Math.PI / 2);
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
  const dehors = new THREE.SpotLight(0xf4f1ea, 3.2, 8, 0.7, 0.6, 1.2); dehors.position.set(1.3, 1.8, LZ + 1.2); dehors.target.position.set(0, 0, -0.6); dehors.castShadow = true; dehors.shadow.mapSize.set(2048, 2048); dehors.shadow.bias = -0.0002; dehors.shadow.normalBias = 0.06; dehors.shadow.radius = 3; scene.add(dehors, dehors.target);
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
// v15.84 : ouvrants (portières, capot, coffre) — un toucher ouvre ou ferme, avec une rotation douce sur la charnière.
const OUVRANTS = B.ouvrants || [], parOuvrant = new Map();
for(const o of OUVRANTS){ o.cible = o.ouvert ? o.angle : 0; o.g.traverse(m => { if(m.isMesh && parMesh.get(m) === '-decor') parOuvrant.set(m, o); }); }
function basculer(o){ if(typeof o === 'number') o = OUVRANTS[o]; if(!o) return; o.ouvert = !o.ouvert; o.cible = o.ouvert ? o.angle : 0; }
if(OUVRANTS.length){ const n = document.querySelector('#vues'); if(n && n.parentNode){ const p = document.createElement('p'); p.className = 'note'; p.textContent = T('Touche une portière, le capot ou le coffre pour l’ouvrir ou le fermer.'); n.parentNode.insertBefore(p, n); } }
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
  for(const [l, normal, special] of B.lumieres) l.intensity = E.lumiere ? special : normal; lampe.intensity = E.lumiere ? 26 : 0; appliquerVisi();
  scene.traverse(o => { if(o.isMesh && o.material && 'envMapIntensity' in o.material) o.material.envMapIntensity = E.lumiere ? 0.08 : (B.env ?? 1); });
  if(B.special) B.special(E.lumiere); message(E.lumiere ? T('🔦 Lumière spécialisée allumée : balaye la pièce, les traces latentes ressortent.') : T('💡 Éclairage normal.')); maj(); };
$('b-cavaliers').onclick = () => { cavaliers.visible = !cavaliers.visible; $('b-cavaliers').classList.toggle('actif', !cavaliers.visible); };
$('b-clore').onclick = () => rapport();
$('b-examen').onclick = () => { const ex = !E.examen; viderScene(); neuf(ex); if(ex){ lancerChrono(); message(sansLimite() ? T('🎓 Mode examen sans limite de temps (Lecture facile) : un seul essai par trace, aucune aide. La correction viendra dans le rapport.') : T('🎓 Mode examen : 15 minutes, un seul essai par trace, aucune aide. La correction viendra dans le rapport.')); } else { arreterChrono(); $('chrono-examen').textContent = ''; } maj(); };
function viderScene(){ while(cavaliers.children.length) cavaliers.remove(cavaliers.children[0]); if(E.lumiere) $('b-lumiere').onclick(); for(const m of Object.values(LATENTES)) m.visible = false; $('info').style.display = 'none'; $('rapport').style.display = 'none'; }
$('b-recommencer').onclick = () => { const ex = E.examen; viderScene(); neuf(ex); if(ex) lancerChrono(); aller('ensemble'); maj(); };
$('plier').onclick = () => $('panneau').classList.toggle('replie');
{ const r = $('visibilite'), o = $('v-visi'); if(r){ r.value = VISI; o.textContent = VISI + ' %'; appliquerVisi();
  r.oninput = () => { VISI = Math.max(0, Math.min(100, parseInt(r.value, 10) || 0)); o.textContent = VISI + ' %'; appliquerVisi(); try{ localStorage.setItem('ami-pts-visi', String(VISI)); }catch(e){} }; } }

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
// v15.73 : en Lecture facile (profil dys), l’examen garde ses règles mais sans limite de temps : le chrono compte le temps passé.
const sansLimite = () => !!(window.AMI_DYS && window.AMI_DYS.facile());
function lancerChrono(){ arreterChrono(); const fin = E.debut + 15 * 60000;
  if(sansLimite()){ const tac = () => { const r = Math.round((Date.now() - E.debut) / 1000); $('chrono-examen').textContent = '⏱️ ' + T('temps libre') + ' ' + Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0'); }; tac(); chrono = setInterval(tac, 1000); return; }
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
  const h = ray.intersectObjects(cibles, false)[0]; if(!h) return; const o = parOuvrant.get(h.object); if(o) basculer(o); else ouvrir(parMesh.get(h.object)); });

// ---------- boucle ----------
const borne = v => { v.x = Math.max(-LX + 0.15, Math.min(LX - 0.15, v.x)); v.y = Math.max(0.1, Math.min(H - 0.1, v.y)); v.z = Math.max(-LZ + 0.15, Math.min(LZ - 0.15, v.z)); };
const qa = qualiteAuto({ max:rendu.getPixelRatio(), min:mobile ? 0.75 : 1, lire:() => rendu.getPixelRatio(), ecrire:r => { rendu.setPixelRatio(r); rendu.setSize(innerWidth, innerHeight); composeur.setPixelRatio(r); composeur.setSize(innerWidth, innerHeight); }, surBas:() => { if(B.ombre) B.ombre.castShadow = false; aoActif = false; } });
const composeur = new EffectComposer(rendu, new THREE.WebGLRenderTarget(innerWidth * rendu.getPixelRatio(), innerHeight * rendu.getPixelRatio(), { type:THREE.HalfFloatType, samples:4 }));
composeur.addPass(new RenderPass(scene, cam));
const ao = new GTAOPass(scene, cam, innerWidth, innerHeight); ao.updateGtaoMaterial({ radius:0.25, distanceExponent:1.4, thickness:1, scale:1 }); ao.blendIntensity = 0.85; aoDemiDefinition(ao); composeur.addPass(ao);
composeur.addPass(new OutputPass()); let aoActif = !window.MODE_LEGER_3D;
// v15.73 : zoom de 0 à 100 % — barre, boutons + et − (pas de 5 %), et molette maîtrisée : chaque cran avance d’environ 3 %, en douceur,
// au lieu de passer d’un coup du plus loin au plus près. Le pincement à deux doigts reste géré par les contrôles d’orbite.
const zVal = $('zoom-val'), zPct = $('zoom-pct'); let zTouche = false, zCible = null;
const zLog = () => [Math.log(ctl.maxDistance), Math.log(ctl.minDistance)];
const pctF = d => { const [a, b] = zLog(); return Math.max(0, Math.min(100, 100 * (a - Math.log(d)) / (a - b))); };
function zoomA(p){ p = Math.max(0, Math.min(100, p)); const [a, b] = zLog(), d = Math.exp(a - (a - b) * p / 100); vol = null;
  const dir = cam.position.clone().sub(ctl.target); if(dir.length() < 1e-6) dir.set(0, 0, 1); cam.position.copy(ctl.target).add(dir.normalize().multiplyScalar(d)); ctl.update();
  zVal.value = String(Math.round(p)); zPct.textContent = Math.round(p) + ' %'; }
if(zVal){ zVal.addEventListener('input', () => { zCible = null; zoomA(+zVal.value); }); zVal.addEventListener('pointerdown', () => zTouche = true); addEventListener('pointerup', () => zTouche = false);
  $('zoom-plus').onclick = () => { zCible = Math.min(100, Math.round(pctF(cam.position.distanceTo(ctl.target))) + 5); }; $('zoom-moins').onclick = () => { zCible = Math.max(0, Math.round(pctF(cam.position.distanceTo(ctl.target))) - 5); };
  addEventListener('wheel', e => { if(e.target !== rendu.domElement) return; e.preventDefault(); e.stopImmediatePropagation();
    const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY, pas = Math.max(-3, Math.min(3, d * 0.03));
    zCible = Math.max(0, Math.min(100, (zCible ?? pctF(cam.position.distanceTo(ctl.target))) - pas)); }, { capture:true, passive:false }); }
function majZoom(){ if(!zVal) return; if(zCible !== null){ const c = pctF(cam.position.distanceTo(ctl.target)), s = zCible - c; if(Math.abs(s) < 0.3){ zoomA(zCible); zCible = null; } else zoomA(c + Math.max(-1, Math.min(1, s))); return; }
  if(zTouche) return; const p = Math.round(pctF(cam.position.distanceTo(ctl.target))); if(String(p) !== zVal.value){ zVal.value = String(p); zPct.textContent = p + ' %'; } }
window.__zoomPts = { zoomA, pct:() => pctF(cam.position.distanceTo(ctl.target)) };
function boucle(t){ requestAnimationFrame(boucle); majZoom();
  for(const o of OUVRANTS){ const r = o.g.rotation, d = o.cible - r[o.axe]; if(Math.abs(d) > 1e-4){ r[o.axe] += Math.abs(d) < 0.003 ? d : d * 0.12; if(B.majOuvrants) B.majOuvrants(); } }
  if(vol){ const k = Math.min(1, (t - vol.t0) / 900), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; cam.position.lerpVectors(vol.p0, vol.p1, e); ctl.target.lerpVectors(vol.c0, vol.c1, e); if(k >= 1) vol = null; }
  ctl.update(); borne(cam.position); borne(ctl.target); qa.tic(); if(aoActif) composeur.render(); else rendu.render(scene, cam); }
addEventListener('resize', () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); rendu.setSize(innerWidth, innerHeight); composeur.setPixelRatio(rendu.getPixelRatio()); composeur.setSize(innerWidth, innerHeight); });
maj(); requestAnimationFrame(boucle);
const ch = $('chargement'); if(ch) ch.remove();
window.SCENE_PTS_3D = { etat:() => E, ouvrir, choisir, rapport, aller, LATENTES, cibles, parMesh, noterRapport, choix:CHOIX, objets, ouvrants:OUVRANTS, basculer, cam, ctl };
