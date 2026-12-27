// Ami des mots — v14.26 : système solaire et univers en 3D. Aucune image externe : toutes les textures sont générées ici.
// Cinq échelles : système solaire (orbites, rotations, lunes, anneaux, ceintures), étoiles voisines, Voie lactée, Groupe local,
// univers observable (toile cosmique). Clic sur un astre : vol de caméra et fiche.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {qualiteAuto} from './perf-3d.js';   // v14.46 : vitesse — définition adaptative
import {deplacement3D} from './deplacement-3d.js';   // v14.56 : croix de déplacement sous le zoom
import {finitionModele3D, reglerRenduHauteQualite} from './realisme-3d.js';   // v14.78 : finition 3D partagée (reprise de la v14.77)
import {CSS2DRenderer, CSS2DObject} from 'three/addons/renderers/CSS2DRenderer.js';
import {ultraVoulu, retenirUltra, rendreUltra} from './ultra-3d.js';   // v15.39 : ✨ Ultra (halo du Soleil, SMAA)
const D = window.UNIVERS3D;
const T = s => (window.T3D ? window.T3D(s) : s);   // v15.42 : textes composés dans la langue de l’appli
const dec = n => window.LANGUE_3D === 'en' ? String(n) : String(n).replace('.', ',');

// ---------- hasard reproductible et bruit ----------
let graine = 12345; const rnd = () => (graine = (graine * 16807) % 2147483647) / 2147483647;
const P = new Uint8Array(512); { const p = [...Array(256).keys()]; for(let i = 255; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } for(let i = 0; i < 512; i++) P[i] = p[i & 255]; }
const fade = t => t * t * t * (t * (t * 6 - 15) + 10), lerp = (a, b, t) => a + (b - a) * t;
const grad = (h, x, y, z) => { const u = h < 8 ? x : y, v = h < 4 ? y : (h === 12 || h === 14 ? x : z); return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); };
function bruit(x, y, z){ const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255; x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
  const u = fade(x), v = fade(y), w = fade(z), A = P[X] + Y, AA = P[A] + Z, AB = P[A + 1] + Z, B = P[X + 1] + Y, BA = P[B] + Z, BB = P[B + 1] + Z;
  return lerp(lerp(lerp(grad(P[AA] & 15, x, y, z), grad(P[BA] & 15, x - 1, y, z), u), lerp(grad(P[AB] & 15, x, y - 1, z), grad(P[BB] & 15, x - 1, y - 1, z), u), v),
    lerp(lerp(grad(P[AA + 1] & 15, x, y, z - 1), grad(P[BA + 1] & 15, x - 1, y, z - 1), u), lerp(grad(P[AB + 1] & 15, x, y - 1, z - 1), grad(P[BB + 1] & 15, x - 1, y - 1, z - 1), u), v), w); }
const fbm = (x, y, z, o = 5) => { let s = 0, a = 0.5, f = 1; for(let i = 0; i < o; i++){ s += a * bruit(x * f, y * f, z * f); a *= 0.5; f *= 2; } return s; };

// ---------- textures procédurales (sphère : on échantillonne le bruit en 3D pour éviter les coutures) ----------
// v14.78 : textures calculées en 1024 (512 sur téléphone) pour un affichage aussi rapide qu’en v14.72 ; sur ordinateur, les planètes sans photo réelle passent ensuite en 2048, en arrière-plan.
const mobile = matchMedia('(max-width:700px)').matches, TW_HD = mobile ? 512 : 2048; let TW = mobile ? 512 : 1024, TH = TW / 2;
function texture(fn){ const c = document.createElement('canvas'); c.width = TW; c.height = TH; const g = c.getContext('2d'), im = g.createImageData(TW, TH);
  for(let j = 0; j < TH; j++){ const lat = (j / TH - 0.5) * Math.PI, cl = Math.cos(lat), y = Math.sin(lat);
    for(let i = 0; i < TW; i++){ const lon = i / TW * Math.PI * 2, x = cl * Math.cos(lon), z = cl * Math.sin(lon); const [r, gg, b] = fn(x, y, z, lat); const k = (j * TW + i) * 4;
      im.data[k] = Math.max(0, Math.min(255, r * 255)); im.data[k + 1] = Math.max(0, Math.min(255, gg * 255)); im.data[k + 2] = Math.max(0, Math.min(255, b * 255)); im.data[k + 3] = 255; } }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const GEN = {
  // v14.84 : cratères ronds. Avant, on assombrissait les endroits où le bruit était proche de zéro, qui forment des lignes : Cérès ressemblait à une carte en courbes de niveau.
  // Maintenant, deux tailles de cratères : fond sombre là où le bruit dépasse un seuil (taches isolées), rebord un peu plus clair autour.
  crateres:(c) => (x, y, z) => { let n = fbm(x * 3, y * 3, z * 3) * 0.5 + 0.5;
    for(const [f, s0, s1, prof] of [[7, 0.42, 0.55, 0.2], [17, 0.5, 0.62, 0.12]]){ const v = bruit(x * f + 31, y * f - 17, z * f + 5), lis = (a, b, t) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
      const fond = lis(s0, s1, v), bord = lis(s0 - 0.1, s0, v) - fond; n += bord * prof * 0.45 - fond * prof; }
    const k = 0.7 + n * 0.5; return [c[0] * k, c[1] * k, c[2] * k]; },
  nuages:(c) => (x, y, z) => { const n = fbm(x * 2 + fbm(x, y, z) * 2, y * 6, z * 2) * 0.5 + 0.5; return mix([0.85, 0.7, 0.45], [1, 0.92, 0.72], n); },
  terre:() => (x, y, z, lat) => { const n = fbm(x * 1.6, y * 1.6, z * 1.6, 6); const glace = Math.abs(lat) > 1.22;
    if(glace) return [0.93, 0.95, 0.98];
    if(n < 0.04){ const p = Math.min(1, (0.04 - n) * 6); return mix([0.12, 0.35, 0.62], [0.04, 0.12, 0.34], p); }
    const h = n - 0.04, sec = fbm(x * 4 + 7, y * 4, z * 4) * 0.5 + 0.5, des = Math.abs(lat) < 0.5 && sec > 0.55;
    const base = des ? mix([0.72, 0.6, 0.38], [0.85, 0.74, 0.5], sec) : mix([0.2, 0.42, 0.16], [0.36, 0.5, 0.24], sec);
    return h > 0.28 ? mix(base, [0.5, 0.46, 0.42], Math.min(1, (h - 0.28) * 4)) : base; },
  villes:() => (x, y, z, lat) => { const n = fbm(x * 1.6, y * 1.6, z * 1.6, 6); if(n < 0.06 || Math.abs(lat) > 1.1) return [0, 0, 0];   // v14.35 : lumières des villes (côté nuit)
    const v = fbm(x * 18 + 5, y * 18, z * 18, 3) * 0.5 + 0.5, w = fbm(x * 60, y * 60, z * 60, 2) * 0.5 + 0.5, k = v > 0.62 && w > 0.55 ? Math.min(1, (v - 0.62) * 6) * (0.5 + w) : 0; return [k, k * 0.78, k * 0.45]; },
  nuagesTerre:() => (x, y, z) => { const n = fbm(x * 3 + 3, y * 5, z * 3, 6); const a = Math.max(0, Math.min(1, (n - 0.02) * 3)); return [a, a, a]; },
  mars:() => (x, y, z, lat) => { if(Math.abs(lat) > 1.32) return [0.92, 0.9, 0.88]; const n = fbm(x * 2.5, y * 2.5, z * 2.5) * 0.5 + 0.5, s = fbm(x * 8, y * 8, z * 8) * 0.5 + 0.5;
    return mix([0.55, 0.22, 0.12], [0.85, 0.5, 0.3], n * 0.8 + s * 0.2); },
  bandes:(c, teintes) => (x, y, z, lat) => { const t = fbm(x * 1.5, y * 1.5, z * 1.5) * 0.35; const b = Math.sin((y + t * 0.25) * 22) * 0.5 + 0.5; const fin = fbm(x * 6, y * 30, z * 6) * 0.5 + 0.5;
    let col = mix(teintes[0], teintes[1], b * 0.8 + fin * 0.2);
    if(teintes[2]){ const dx = Math.atan2(z, x) - 0.9, dy = lat + 0.38; const d = Math.sqrt(dx * dx * 0.5 + dy * dy * 9); if(d < 0.16) col = mix(teintes[2], col, d / 0.16); }
    return col; },
  lisse:(c) => (x, y, z) => { const n = fbm(x * 1.2, y * 9, z * 1.2) * 0.08; return [c[0] + n, c[1] + n, c[2] + n]; },
  pluton:() => (x, y, z) => { const n = fbm(x * 3, y * 3, z * 3) * 0.5 + 0.5; const coeur = Math.hypot(x - 0.75, y + 0.05, z - 0.55) < 0.45; return coeur ? mix([0.92, 0.88, 0.82], [1, 0.97, 0.92], n) : mix([0.45, 0.3, 0.2], [0.78, 0.62, 0.46], n); }
};
function texPlanete(p){ const c = p.coul;
  switch(p.tex){ case 'crateres': return texture(GEN.crateres(c)); case 'nuages': return texture(GEN.nuages(c)); case 'terre': return texture(GEN.terre()); case 'mars': return texture(GEN.mars());
    case 'bandes': return texture(GEN.bandes(c, [[0.62, 0.47, 0.34], [0.93, 0.86, 0.74], [0.78, 0.33, 0.22]])); case 'bandes-pales': return texture(GEN.bandes(c, [[0.78, 0.68, 0.48], [0.96, 0.9, 0.72]]));
    case 'bandes-bleues': return texture(GEN.bandes(c, [[0.16, 0.3, 0.75], [0.35, 0.55, 0.95]])); case 'pluton': return texture(GEN.pluton()); default: return texture(GEN.lisse(c)); } }

// v14.38 : vraies cartes des planètes (Terre : Natural Earth II, domaine public, tuiles de CesiumJS ; autres : NASA 3D Resources).
// La texture calculée s'affiche tout de suite et sert de secours hors ligne ; la carte réelle la remplace dès qu'elle est chargée.
const CARTES = { terre:'terre', mars:'mars', jupiter:'jupiter', saturne:'saturne', neptune:'neptune', pluton:'pluton' };
function villesReelles(img){ const w = TW, h = TH, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(img, 0, 0, w, h);
  const im = g.getImageData(0, 0, w, h), d = im.data;
  for(let j = 0; j < h; j++){ const lat = (0.5 - j / h) * Math.PI, cl = Math.cos(lat), y = Math.sin(lat);
    for(let i = 0; i < w; i++){ const k = (j * w + i) * 4, r = d[k] / 255, gg = d[k + 1] / 255, b = d[k + 2] / 255;
      const terre = !(b > r * 1.12 && b > gg * 0.92) && (r + gg + b) / 3 < 0.78 && Math.abs(lat) < 1.15;   // ni océan, ni glace
      let v = 0; if(terre){ const lon = i / w * Math.PI * 2, x = cl * Math.cos(lon), z = cl * Math.sin(lon); const n = fbm(x * 18 + 5, y * 18, z * 18, 3) * 0.5 + 0.5, m = fbm(x * 60, y * 60, z * 60, 2) * 0.5 + 0.5;
        const vert = gg > r * 0.95 ? 1 : 0.35;   // moins de lumières dans les déserts
        v = n > 0.6 && m > 0.5 ? Math.min(1, (n - 0.6) * 5) * (0.5 + m) * vert : 0; }
      d[k] = v * 255; d[k + 1] = v * 0.78 * 255; d[k + 2] = v * 0.45 * 255; d[k + 3] = 255; } }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
// v15.53 : photos haute définition de Solar System Scope (CC BY 4.0), avec cartes de relief (normal maps) ; Terre : océans brillants,
// vrais nuages, vraies lumières des villes (NASA). Si une photo HD manque (hors ligne), on reprend l’ancienne carte, puis la texture calculée.
const HD = { mercure:{ map:'hd-mercure', relief:'hd-mercure-relief' }, terre:{ map:'hd-terre', relief:'hd-terre-relief', rugosite:'hd-terre-rugosite', nuit:'hd-terre-nuit', nuages:'hd-terre-nuages' },
  mars:{ map:'hd-mars', relief:'hd-mars-relief' }, jupiter:{ map:'hd-jupiter' }, saturne:{ map:'hd-saturne', anneaux:'hd-anneaux-saturne' }, uranus:{ map:'hd-uranus' }, neptune:{ map:'hd-neptune' },
  lune:{ map:'hd-lune', relief:'hd-lune-relief' } };
const chargeur = new THREE.TextureLoader();
const photo = (f, srgb, ok, ko) => chargeur.load('assets/planetes/' + f, t => { if(srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = rendu.capabilities.getMaxAnisotropy ? Math.min(16, rendu.capabilities.getMaxAnisotropy()) : 8; ok(t); }, undefined, ko || (() => {}));
function habiller(m, cle, h){ const mat = m.material;
  if(h.relief) photo(h.relief + '.jpg', false, t => { mat.normalMap = t; mat.normalScale = new THREE.Vector2(cle === 'terre' ? 0.6 : 1.1, cle === 'terre' ? 0.6 : 1.1); if(mat.bumpMap){ mat.bumpMap = null; } mat.needsUpdate = true; });
  if(h.rugosite) photo(h.rugosite + '.jpg', false, t => { mat.roughnessMap = t; mat.roughness = 1; mat.needsUpdate = true; });
  if(h.nuit) photo(h.nuit + '.jpg', true, t => { const e = mat.emissiveMap; mat.emissiveMap = t; mat.emissiveIntensity = 1.6; mat.needsUpdate = true; if(e && e !== t) e.dispose(); });
  if(h.nuages && m.userData.nuages) photo(h.nuages + '.jpg', false, t => { const n = m.userData.nuages.material, e = n.alphaMap; n.alphaMap = t; n.needsUpdate = true; if(e) e.dispose(); });
}
function carteReelle(m, p, cle){ cle = cle || p.id; const h = HD[cle], f = CARTES[cle]; if(!h && !f) return;
  const poser = (t, nom, hd) => { const ancien = m.material.map;
    m.material.map = t; if(m.material.bumpMap === ancien){ m.material.bumpMap = t; m.material.bumpScale = cle === 'terre' ? 0.25 : 1.2; }
    if(cle === 'terre' && !hd){ const e = m.material.emissiveMap; m.material.emissiveMap = villesReelles(t.image); if(e) e.dispose(); }
    m.material.needsUpdate = true; if(ancien) ancien.dispose(); m.userData.carte = nom; if(hd) habiller(m, cle, h); };
  const ancienne = () => { if(f) photo(f + '.jpg', true, t => poser(t, f, false)); };   // hors ligne : ancienne carte, sinon la texture calculée reste
  if(h) photo(h.map + '.jpg', true, t => poser(t, h.map, true), ancienne); else ancienne();
}

// ---------- scène ----------
const el = document.getElementById('scene');
const rendu = new THREE.WebGLRenderer({ antialias:true, alpha:false, powerPreference:'high-performance' });
rendu.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.75 : 3));
rendu.setSize(innerWidth, innerHeight);
reglerRenduHauteQualite(rendu, { exposition:1.08, mobile });   // v14.78 : profil mobile conservé (résolution plafonnée à 1,75)
rendu.outputColorSpace = THREE.SRGBColorSpace; rendu.toneMapping = THREE.ACESFilmicToneMapping; rendu.toneMappingExposure = 1.1; el.appendChild(rendu.domElement);
const etiq = new CSS2DRenderer(); etiq.setSize(innerWidth, innerHeight); Object.assign(etiq.domElement.style, { position:'fixed', inset:'0', pointerEvents:'none', zIndex:2 }); (document.getElementById('page-3d') || document.body).appendChild(etiq.domElement);
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.01, 1e7);
const ctl = new OrbitControls(cam, rendu.domElement); ctl.enableDamping = true; ctl.dampingFactor = 0.07;
scene.add(new THREE.AmbientLight(0x404a66, 0.25));
const soleilLum = new THREE.PointLight(0xfff4e0, 3.2, 0, 0); scene.add(soleilLum);

// fond d’étoiles (commun)
let POINT_ROND = null;
function pointRond(){ if(POINT_ROND) return POINT_ROND; const cv = document.createElement('canvas'); cv.width = cv.height = 32; const x = cv.getContext('2d'), g = x.createRadialGradient(13, 13, 1, 16, 16, 15);
  g.addColorStop(0, '#fff'); g.addColorStop(0.7, '#cfcfcf'); g.addColorStop(1, 'rgba(160,160,160,0)'); x.fillStyle = g; x.beginPath(); x.arc(16, 16, 15, 0, Math.PI * 2); x.fill();
  POINT_ROND = new THREE.CanvasTexture(cv); POINT_ROND.colorSpace = THREE.SRGBColorSpace; return POINT_ROND; }
function ciel(n, rayon, taille){ const g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  for(let i = 0; i < n; i++){ const u = rnd() * 2 - 1, t = rnd() * Math.PI * 2, s = Math.sqrt(1 - u * u); pos.set([rayon * s * Math.cos(t), rayon * u, rayon * s * Math.sin(t)], i * 3);
    const k = rnd(); const c = k < 0.15 ? [0.7, 0.8, 1] : k < 0.3 ? [1, 0.85, 0.7] : [1, 1, 1]; const b = 0.4 + rnd() * 0.6; col.set([c[0] * b, c[1] * b, c[2] * b], i * 3); }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ size:taille, sizeAttenuation:false, map:pointRond(), alphaTest:0.2, vertexColors:true, transparent:true, opacity:0.9, depthWrite:false })); }
const fond = ciel(mobile ? 5000 : 9000, 5e6, 1.6); scene.add(fond);
// v15.53 : vraie carte du ciel (Voie lactée, Solar System Scope, CC BY 4.0) derrière les étoiles brillantes, inclinée de 60° comme le plan
// de la Galaxie par rapport à celui des planètes. Seulement au niveau « Système solaire » (les autres niveaux montrent la Galaxie de l’extérieur).
const voieLactee = new THREE.Mesh(new THREE.SphereGeometry(4e6, 64, 32), new THREE.MeshBasicMaterial({ side:THREE.BackSide, depthWrite:false, toneMapped:false, color:0xb8b8c4, transparent:true, opacity:0 }));
voieLactee.rotation.x = THREE.MathUtils.degToRad(60.2); voieLactee.renderOrder = -2; voieLactee.visible = false; scene.add(voieLactee);
if(!window.MODE_LEGER_3D) photo('voie-lactee.jpg', true, t => { const m = voieLactee.material; m.map = t; m.opacity = 1; m.transparent = false; m.needsUpdate = true; voieLactee.visible = niveau === 'solaire'; document.documentElement.dataset.voieLactee = '1'; });

// halo doux (sprite)
function halo(c1, c2, taille){ const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, c1); gr.addColorStop(0.25, c2); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map:new THREE.CanvasTexture(cv), blending:THREE.AdditiveBlending, depthWrite:false, transparent:true })); s.scale.setScalar(taille); return s; }
function label(txt, petit, fn){ const d = document.createElement('div'); d.className = 'etiq' + (petit ? ' petite' : ''); d.textContent = txt; if(fn) d.addEventListener('click', fn); return new CSS2DObject(d); }

// ---------- niveau 1 : système solaire ----------
const SOL = new THREE.Group(); scene.add(SOL);
const echelleRayon = r => Math.pow(r / 6371, 0.55) * 0.42;   // tailles exagérées mais ordonnées
let reel = false; const distance = a => reel ? a * 60 : (a < 2 ? 3 + a * 12 : 27 + Math.pow(a - 2, 0.72) * 12);
const soleilMat = new THREE.ShaderMaterial({ uniforms:{ t:{ value:0 }, carte:{ value:null }, aCarte:{ value:0 } },
  vertexShader:'varying vec3 vP; varying vec3 vN; varying vec2 vU; void main(){ vP = position; vU = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader:`uniform float t; uniform sampler2D carte; uniform float aCarte; varying vec3 vP; varying vec3 vN; varying vec2 vU;
    float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
    float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
    void main(){ vec3 p = normalize(vP) * 4.0; float n = n3(p + t * 0.05) * 0.5 + n3(p * 2.3 - t * 0.08) * 0.3 + n3(p * 6.0 + t * 0.1) * 0.2;
      float bord = pow(max(dot(vN, vec3(0,0,1)), 0.0), 0.45);
      vec3 c = mix(vec3(1.0, 0.45, 0.08), vec3(1.0, 0.9, 0.55), n) * (0.55 + 0.6 * bord);
      if(aCarte > 0.0){ vec3 ph = texture2D(carte, vU + vec2(t * 0.002, 0.0)).rgb * (0.8 + 0.4 * n) * (0.5 + 0.65 * bord) * 1.05; c = mix(c, ph, aCarte * 0.82); }   // v15.53 : vraie photosphère
      gl_FragColor = vec4(c * 1.6, 1.0); }` });
photo('hd-soleil.jpg', false, t => { t.wrapS = THREE.RepeatWrapping; soleilMat.uniforms.carte.value = t; soleilMat.uniforms.aCarte.value = 1; });
const soleil = new THREE.Mesh(new THREE.SphereGeometry(2.4, 64, 48), soleilMat); soleil.userData = { astre:D.soleil }; SOL.add(soleil);
SOL.add(halo('rgba(255,240,200,0.9)', 'rgba(255,170,60,0.35)', 16)); SOL.add(halo('rgba(255,200,120,0.25)', 'rgba(255,120,40,0.08)', 40));
const lSoleil = label('Soleil', false, () => choisir(soleil)); lSoleil.position.set(0, 3.2, 0); soleil.add(lSoleil);
const astres = [soleil], planetes = [], orbites = new THREE.Group(), lunes = []; SOL.add(orbites);
const J0 = (Date.now() - Date.UTC(2000, 0, 1, 12)) / 864e5;
// v14.35 : halo d’atmosphère réutilisable (Terre, Vénus, Mars) et position du Soleil vue par la caméra (lumières de la face nuit)
const uSoleilVue = { value:new THREE.Vector3() };
function atmosphere(r, c, k){ return new THREE.Mesh(new THREE.SphereGeometry(r * 1.045, mobile ? 64 : 128, mobile ? 48 : 96), new THREE.ShaderMaterial({ transparent:true, depthWrite:false, side:THREE.BackSide, blending:THREE.AdditiveBlending,
  uniforms:{ uSoleil:uSoleilVue },
  vertexShader:'varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vP = mv.xyz; vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
  // v15.53 : liseré fin, vif côté jour, presque éteint côté nuit, légèrement orangé au terminateur (diffusion de Rayleigh, version simple).
  fragmentShader:'uniform vec3 uSoleil; varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ float k = pow(1.0 - abs(dot(vN, vV)), 4.5); float j = dot(vN, normalize(uSoleil - vP)); float jour = smoothstep(-0.35, 0.3, j);' +
    ' vec3 c = mix(vec3(1.0, 0.55, 0.3), vec3(' + c.map(x => x.toFixed(2)).join(', ') + '), smoothstep(-0.1, 0.35, j)); gl_FragColor = vec4(c, 1.0) * k * (0.12 + 0.88 * jour) * ' + (k * 1.25).toFixed(2) + '; }' })); }   // v14.28 : jours depuis J2000, pour placer les planètes à la date affichée
const hdAFaire = [];   // v14.78 : planètes à passer en haute définition après l’affichage
D.planetes.forEach(p => {
  const pivot = new THREE.Group(); SOL.add(pivot);
  const corps = new THREE.Group(); corps.rotation.z = THREE.MathUtils.degToRad(p.incl > 90 ? 180 - p.incl : p.incl) * (p.incl > 90 ? -1 : 1); pivot.add(corps);
  const r = echelleRayon(p.r);
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, mobile ? 96 : 192, mobile ? 64 : 128), new THREE.MeshStandardMaterial({ map:texPlanete(p), roughness:p.tex === 'terre' ? 0.65 : 0.9, metalness:0 }));
  finitionModele3D(m, rendu, { ombres:false, environnement:false });
  m.userData = { astre:p }; corps.add(m); astres.push(m);
  if(p.tex === 'terre'){ const nu = new THREE.Mesh(new THREE.SphereGeometry(r * 1.012, mobile ? 96 : 192, mobile ? 64 : 128), new THREE.MeshStandardMaterial({ alphaMap:texture(GEN.nuagesTerre()), color:0xffffff, transparent:true, depthWrite:false, roughness:1 }));
    m.add(nu); m.userData.nuages = nu;
    m.add(atmosphere(r, [0.35, 0.6, 1.0], 1.4));
    // v14.35 : lumières des villes, visibles seulement du côté nuit
    m.material.emissiveMap = texture(GEN.villes()); m.material.emissive = new THREE.Color(0xffc477); m.material.emissiveIntensity = 1.2;
    m.material.onBeforeCompile = sh => { sh.uniforms.uSoleil = uSoleilVue; sh.fragmentShader = 'uniform vec3 uSoleil;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>',
      '#include <emissivemap_fragment>\n totalEmissiveRadiance *= smoothstep(0.05, -0.25, dot(normal, normalize(uSoleil + vViewPosition)));'); }; }
  if(p.id === 'venus') m.add(atmosphere(r, [1.0, 0.85, 0.55], 1.1)); if(p.id === 'mars') m.add(atmosphere(r, [1.0, 0.6, 0.45], 0.7));
  if(['crateres', 'mars', 'pluton', 'terre'].includes(p.tex)){ m.material.bumpMap = m.material.map; m.material.bumpScale = p.tex === 'terre' ? 0.6 : 2.2; }   // v14.35 : relief des surfaces rocheuses
  carteReelle(m, p);   // v14.38
  hdAFaire.push([m, p]);   // v14.78
  if(p.anneaux || p.anneauxFins){ const ri = r * 1.25, re = r * (p.anneaux ? 2.3 : 1.7), g = new THREE.RingGeometry(ri, re, mobile ? 160 : 320, 1);
    const uv = g.attributes.uv, pos = g.attributes.position; for(let i = 0; i < uv.count; i++){ const v = new THREE.Vector3().fromBufferAttribute(pos, i); uv.setXY(i, (v.length() - ri) / (re - ri), 0.5); }
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 4; const gc = cv.getContext('2d');
    for(let i = 0; i < 1024; i++){ const t = i / 1024, R0 = 1.25 + t * 1.05, fin = bruit(t * 160, 0.3, 0.7) * 0.5 + 0.5; let a, c;   // v14.35 : anneaux C, B, A, division de Cassini et division d’Encke
      if(!p.anneaux){ a = 0.25; c = [170, 200, 210]; }
      else if(R0 < 1.53){ a = 0.12 + 0.12 * fin; c = [150, 140, 125]; }
      else if(R0 < 1.95){ a = 0.72 + 0.25 * fin; c = [232, 214, 176]; }
      else if(R0 < 2.03){ a = 0.04; c = [120, 110, 95]; }
      else if(R0 < 2.27){ a = Math.abs(R0 - 2.214) < 0.006 ? 0.05 : 0.48 + 0.18 * fin; c = [212, 196, 160]; }
      else { a = Math.max(0, 0.3 - (R0 - 2.27) * 8); c = [200, 186, 155]; }
      gc.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`; gc.fillRect(i, 0, 1, 4); }
    const an = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map:new THREE.CanvasTexture(cv), transparent:true, side:THREE.DoubleSide, depthWrite:false, roughness:1 }));
    an.rotation.x = Math.PI / 2; corps.add(an);
    if(HD[p.id] && HD[p.id].anneaux) photo(HD[p.id].anneaux + '.png', true, t => { const e = an.material.map; an.material.map = t; an.material.needsUpdate = true; if(e) e.dispose(); });   // v15.53 : vrais anneaux (Cassini)
  }
  const lab = label(p.nom, p.naine, () => choisir(m)); lab.position.set(0, r + 0.5, 0); m.add(lab); m.userData.label = lab;
  const pl = { p, pivot, corps, m, r, phase:p.l0 != null ? THREE.MathUtils.degToRad(p.l0) + 2 * Math.PI * J0 / p.rev : rnd() * Math.PI * 2 }; planetes.push(pl);
  const pts = []; for(let i = 0; i <= 256; i++){ const a = i / 256 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a), 0, Math.sin(a))); }
  const orb = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color:p.naine ? 0x6b5c4a : 0x3d5a8a, transparent:true, opacity:0.55 })); orb.userData.a = p.d; orbites.add(orb);
});
// lunes principales (distances lunaires exagérées pour être visibles)
const rayonLune = l => Math.max(0.05, echelleRayon(l.r) * 0.9);
const DIST_LUNES = new Map();
function distanceLune(l, hote){ if(!DIST_LUNES.has(hote)){ const soeurs = D.lunes.filter(x => x.de === l.de).sort((x, y) => x.a - y.a), m = new Map();
    const base = hote.r * (hote.p.anneaux ? 2.45 : hote.p.anneauxFins ? 1.85 : 1.8) + 0.35; let prec = null;
    for(const x of soeurs){ const r = rayonLune(x); let d = base + Math.log10(x.a / 1e5 + 1) * 0.9; if(prec) d = Math.max(d, prec.d + prec.r + r + 0.3); m.set(x, d); prec = { d, r }; }
    DIST_LUNES.set(hote, m); }
  return DIST_LUNES.get(hote).get(l); }
D.lunes.forEach(l => { const hote = planetes.find(x => x.p.id === l.de); if(!hote) return; const piv = new THREE.Group(); hote.corps.add(piv);
  const r = rayonLune(l), mm = new THREE.Mesh(new THREE.SphereGeometry(r, mobile ? 32 : 64, mobile ? 24 : 48), (() => { const t = texture(GEN.crateres(l.coul)); return new THREE.MeshStandardMaterial({ map:t, bumpMap:t, bumpScale:2, roughness:1 }); })());
  // v14.84 : les lunes sont rangées dans l’ordre réel de leur distance, au-delà des anneaux, sans que deux orbites se touchent.
  // Avant, Titan et Encelade étaient dans les anneaux de Saturne, presque à la même distance et dans le mauvais ordre : Encelade traversait Titan.
  mm.position.x = distanceLune(l, hote); piv.add(mm);
  if(l.de === 'terre' && l.nom === 'Lune') carteReelle(mm, null, 'lune');   // v15.53 : vraie Lune, relief compris
  mm.userData = { astre:{ nom:l.nom, type:T('Lune de') + ' ' + hote.p.nom, tab:[[T('Rayon'), String(l.r).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' km'], [T('Distance à sa planète'), String(l.a).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' km'], [T('Révolution'), dec(Math.abs(l.rev)) + ' ' + T('jours') + (l.rev < 0 ? T(', sens rétrograde') : '')]], faits:[l.fait] } };
  const lb = label(l.nom, true, () => choisir(mm)); lb.position.set(0, r + 0.25, 0); mm.add(lb); astres.push(mm); lunes.push({ l, piv, mm, lb }); });
// ceintures : astéroïdes (entre Mars et Jupiter) et Kuiper (au-delà de Neptune)
function ceinture(n, a1, a2, ep, coul, taille){ const g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), aa = new Float32Array(n), ph = new Float32Array(n);
  for(let i = 0; i < n; i++){ aa[i] = a1 + rnd() * (a2 - a1); ph[i] = rnd() * Math.PI * 2; pos[i * 3 + 1] = (rnd() - 0.5) * ep; }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const pts = new THREE.Points(g, new THREE.PointsMaterial({ color:coul, size:taille, sizeAttenuation:false, map:pointRond(), alphaTest:0.3, transparent:true, opacity:0.85, depthWrite:false }));   // v14.84 : points ronds de taille fixe (de près, c’étaient de grands carrés gris)
  pts.userData = { aa, ph }; return pts; }
const ceintures = [ceinture(mobile ? 1500 : 3500, 2.2, 3.3, 0.5, 0x9a8f80, 2.6), ceinture(mobile ? 1500 : 3500, 30, 50, 3, 0x7f8aa0, 3)];   // tailles en pixels ceintures.forEach(c => SOL.add(c));
// v14.28 : comète de Halley — orbite de Kepler (excentricité 0,967), chevelure et queues tournées à l’opposé du Soleil
const C = D.comete, cometeM = new THREE.Mesh(new THREE.SphereGeometry(0.09, 20, 14), new THREE.MeshStandardMaterial({ color:0x8a847c, roughness:1 })); cometeM.userData = { astre:C }; SOL.add(cometeM); astres.push(cometeM);
const coma = halo('rgba(200,235,255,0.9)', 'rgba(120,180,255,0.15)', 1); cometeM.add(coma);
function queue(c1, c2){ const g = new THREE.ConeGeometry(0.5, 1, 32, 1, true); g.translate(0, -0.5, 0); g.rotateX(-Math.PI / 2);
  return new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent:true, depthWrite:false, side:THREE.DoubleSide, blending:THREE.AdditiveBlending, uniforms:{ c:{ value:new THREE.Color(c1) }, a:{ value:0 } },
    vertexShader:'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader:'uniform vec3 c; uniform float a; varying vec2 vU; void main(){ gl_FragColor = vec4(c * a * pow(vU.y, 2.2) * 0.9, 1.0); }' })); }
const queueIons = queue(0x7fb8ff), queuePoussiere = queue(0xffe2a8); SOL.add(queueIons); SOL.add(queuePoussiere);
const lComete = label('☄️ Halley', true, () => choisir(cometeM)); lComete.position.set(0, 0.5, 0); cometeM.add(lComete);
const orbComete = new THREE.LineLoop(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color:0x6fa8c8, transparent:true, opacity:0.45 })); SOL.add(orbComete); let orbReel = null;
const OMEGA = THREE.MathUtils.degToRad(111), sens = C.retrograde ? -1 : 1, T0 = Date.UTC(1986, 1, 9);
function surOrbite(nu, r){ const a = OMEGA + sens * nu, d = distance(r); return new THREE.Vector3(Math.cos(a) * d, 0, -Math.sin(a) * d); }
function placerComete(dateMs){ if(orbReel !== reel){ orbReel = reel; const pts = []; for(let i = 0; i <= 400; i++){ const E = i / 400 * Math.PI * 2, r = C.a * (1 - C.e * Math.cos(E)), nu = 2 * Math.atan2(Math.sqrt(1 + C.e) * Math.sin(E / 2), Math.sqrt(1 - C.e) * Math.cos(E / 2)); pts.push(surOrbite(nu, r)); }
    orbComete.geometry.dispose(); orbComete.geometry = new THREE.BufferGeometry().setFromPoints(pts); }
  const M = 2 * Math.PI * (((dateMs - T0) / 864e5 / (C.periode * 365.25)) % 1); let E = M; for(let k = 0; k < 30; k++) E -= (E - C.e * Math.sin(E) - M) / (1 - C.e * Math.cos(E));
  const r = C.a * (1 - C.e * Math.cos(E)), nu = 2 * Math.atan2(Math.sqrt(1 + C.e) * Math.sin(E / 2), Math.sqrt(1 - C.e) * Math.cos(E / 2)), p = surOrbite(nu, r);
  cometeM.position.copy(p); const act = Math.min(1, 1.2 / (r * r)), L = 2 + 22 * act; coma.scale.setScalar(0.4 + 3.5 * act); cometeM.userData.r = r;
  const loin = p.clone().add(p.clone().normalize());
  for(const [q, w, dev] of [[queueIons, 0.35, 0], [queuePoussiere, 0.7, 0.18]]){ q.position.copy(p); const t = loin.clone(); if(dev) t.add(new THREE.Vector3(-p.z, 0, p.x).normalize().multiplyScalar(dev * sens)); q.lookAt(t);
    q.scale.set(w * (0.3 + act), w * (0.3 + act), L * (dev ? 0.7 : 1)); q.material.uniforms.a.value = act; q.visible = act > 0.01; } }
function placerCeintures(){ for(const c of ceintures){ const { aa, ph } = c.userData, pos = c.geometry.attributes.position; for(let i = 0; i < aa.length; i++){ const d = distance(aa[i]), a = ph[i] + jours * 2 * Math.PI / (365.25 * Math.pow(aa[i], 1.5));
  pos.array[i * 3] = Math.cos(a) * d; pos.array[i * 3 + 2] = Math.sin(a) * d; } pos.needsUpdate = true; } }

// ---------- niveaux suivants ----------
const VOIS = new THREE.Group(), GAL = new THREE.Group(), GRP = new THREE.Group(), UNI = new THREE.Group(); [VOIS, GAL, GRP, UNI].forEach(g => { g.visible = false; scene.add(g); });
// étoiles voisines : distance réelle en années-lumière, direction arbitraire mais fixe
{ const s0 = halo('rgba(255,245,210,1)', 'rgba(255,200,120,0.4)', 1.6); VOIS.add(s0); const l0 = label('Soleil (nous)', false); l0.position.set(0, 0.9, 0); s0.add(l0);
  D.voisinage.forEach(([nom, al, type, fait], i) => { const t = i * 2.399, u = Math.sin(i * 1.7) * 0.6; const pos = new THREE.Vector3(Math.cos(t) * Math.sqrt(1 - u * u), u, Math.sin(t) * Math.sqrt(1 - u * u)).multiplyScalar(al);
    const rouge = /rouge/.test(type), s = halo(rouge ? 'rgba(255,170,130,1)' : /orang/.test(type) ? 'rgba(255,205,150,1)' : 'rgba(220,235,255,1)', rouge ? 'rgba(255,90,60,0.3)' : 'rgba(150,180,255,0.3)', rouge ? 0.9 : 1.5);
    s.position.copy(pos); VOIS.add(s); const astre = { nom, type:T('Étoile —') + ' ' + type, tab:[[T('Distance'), dec(al) + ' ' + T('années-lumière')], [T('Temps de la lumière'), T('environ') + ' ' + dec(al) + ' ' + T('ans')]], faits:[fait] };
    const lb = label(nom + ' · ' + String(al).replace('.', ',') + ' al', true, () => fiche(astre)); lb.position.set(0, 0.8, 0); s.add(lb);
    const ligne = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), pos]), new THREE.LineBasicMaterial({ color:0x334466, transparent:true, opacity:0.5 })); VOIS.add(ligne); });
  const g = new THREE.Group(); for(const rr of [5, 10, 20, 30, 40]){ const pts = []; for(let i = 0; i <= 128; i++){ const a = i / 128 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * rr, 0, Math.sin(a) * rr)); }
    g.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color:0x26324f }))); const lb = label(rr + ' al', true); lb.position.set(rr, 0, 0); g.add(lb); } VOIS.add(g); }
// Voie lactée : spirale barrée de particules (unités : milliers d’années-lumière)
function galaxie(n, rayon, bras, couleurs, epais, taille = 0.24, opa = 0.3){ const g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  for(let i = 0; i < n; i++){ let x, y, z; const k = rnd();
    if(k < 0.18){ const r = Math.pow(rnd(), 1.5) * rayon * 0.12; const a = rnd() * Math.PI * 2; x = Math.cos(a) * r * 1.8; z = Math.sin(a) * r * 0.7; y = (rnd() - 0.5) * epais * 2.2; }   // bulbe et barre
    else { const b = Math.floor(rnd() * bras), r = rayon * (0.12 + Math.pow(rnd(), 0.8) * 0.88), a = b / bras * Math.PI * 2 + Math.log(r / (rayon * 0.12)) * 2.4 + (rnd() - 0.5) * 0.45;
      x = Math.cos(a) * r + (rnd() - 0.5) * rayon * 0.05; z = Math.sin(a) * r + (rnd() - 0.5) * rayon * 0.05; y = (rnd() - 0.5) * epais * (1 - r / rayon * 0.6); }
    pos.set([x, y, z], i * 3); const d = Math.hypot(x, z) / rayon, c = mix(couleurs[0], couleurs[1], Math.min(1, d * 1.4)), b = 0.5 + rnd() * 0.5; col.set([c[0] * b, c[1] * b, c[2] * b], i * 3); }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ size:taille, vertexColors:true, transparent:true, opacity:opa, depthWrite:false, blending:THREE.AdditiveBlending })); }
{ const vl = galaxie(mobile ? 40000 : 120000, 50, 4, [[1, 0.85, 0.6], [0.55, 0.7, 1]], 1.2); GAL.add(vl); GAL.add(halo('rgba(255,230,180,0.9)', 'rgba(255,190,120,0.25)', 22));
  const ici = halo('rgba(120,255,200,1)', 'rgba(60,220,160,0.4)', 2.5); ici.position.set(26, 0, 0); GAL.add(ici); const li = label('☀️ Soleil, à environ 26 000 al du centre', false); li.position.set(0, 1.5, 0); ici.add(li);
  const bh = D.galaxie.find(o => o.centre), trou = new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 24), new THREE.MeshBasicMaterial({ color:0x000000, depthTest:false })); trou.renderOrder = 12; GAL.add(trou);
  { const ri = 0.7, re = 2.6, g = new THREE.RingGeometry(ri, re, 128, 1), uv = g.attributes.uv, pos = g.attributes.position; for(let i = 0; i < uv.count; i++){ const v = new THREE.Vector3().fromBufferAttribute(pos, i); uv.setXY(i, (v.length() - ri) / (re - ri), 0.5); }
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 4; const gc = cv.getContext('2d'), gr = gc.createLinearGradient(0, 0, 256, 0); gr.addColorStop(0, 'rgba(255,250,220,1)'); gr.addColorStop(0.25, 'rgba(255,170,60,0.9)'); gr.addColorStop(1, 'rgba(255,60,0,0)'); gc.fillStyle = gr; gc.fillRect(0, 0, 256, 4);
    const disque = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map:new THREE.CanvasTexture(cv), transparent:true, side:THREE.DoubleSide, depthWrite:false, depthTest:false, blending:THREE.AdditiveBlending })); disque.rotation.x = 1.25; disque.renderOrder = 11; GAL.add(disque); GAL.userData.disque = disque; }
  const lc = label('⚫ Sagittarius A* (taille exagérée)', true, () => fiche(bh)); lc.position.set(0, 3, 0); GAL.add(lc);
  for(const o of D.galaxie.filter(x => !x.centre)){ const dv = new THREE.Vector3(...o.dir).normalize().multiplyScalar(o.d), h = halo('rgba(' + o.coul + ',0.95)', 'rgba(' + o.coul + ',0.18)', 2.2); h.position.set(26, 0, 0).add(dv); GAL.add(h);
    const l = label(o.nom, true, () => fiche(o)); l.position.set(0, 1.2, 0); h.add(l); } }
// Groupe local (unités : dizaines de milliers d’années-lumière ; 1 unité = 10 000 al, tailles et distances à la même échelle)
// v14.84 : les galaxies sont peintes comme sur une photo (noyau doré, bras bleutés semés de nébuleuses roses, bandes de poussière),
// au lieu de quelques milliers de points qui dessinaient une spirale au trait. Chaque galaxie est cliquable et a sa fiche.
function peindreGalaxie(type, o = {}){ const T = mobile ? 512 : 1024, cv = document.createElement('canvas'); cv.width = cv.height = T; const g = cv.getContext('2d'), C = T / 2;
  const tache = (x, y, r, coul, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(' + coul + ',' + a + ')'); gr.addColorStop(1, 'rgba(' + coul + ',0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  g.globalCompositeOperation = 'lighter';
  if(type === 'spirale'){ const bras = o.bras || 2, enr = o.enroulement || 0.28, flou = o.flou || 0.5;
    tache(C, C, T * 0.48, '120,150,255', 0.16); tache(C, C, T * 0.34, '210,200,255', 0.2); tache(C, C, T * 0.22, '255,225,190', 0.25);
    const n = mobile ? 5000 : 14000;
    for(let i = 0; i < n; i++){ const b = i % bras, t = Math.pow(rnd(), 0.75), rr = T * (0.05 + t * 0.42), a = b / bras * Math.PI * 2 + Math.log(rr / (T * 0.05)) / enr + (rnd() - 0.5) * flou * (0.6 + t);
      const ec = T * (0.02 + t * 0.05), x = C + Math.cos(a) * rr + (rnd() - 0.5) * ec, y = C + Math.sin(a) * rr + (rnd() - 0.5) * ec, k = rnd();
      if(k < 0.035) tache(x, y, T * (0.005 + rnd() * 0.008), '255,110,170', 0.3);          // nébuleuses (régions HII)
      else if(k < 0.6) tache(x, y, T * (0.006 + rnd() * 0.014), '150,185,255', 0.06);       // jeunes étoiles bleues
      else tache(x, y, T * (0.008 + rnd() * 0.016), '255,235,210', 0.04); }                  // vieilles étoiles
    if(o.barre){ g.save(); g.translate(C, C); g.rotate(0.5); g.scale(2.6, 1); tache(0, 0, T * 0.06, '255,215,160', 0.55); g.restore(); }
    tache(C, C, T * 0.16, '255,220,160', 0.55); tache(C, C, T * 0.07, '255,245,225', 0.9);   // bulbe
    g.globalCompositeOperation = 'destination-out';                                          // bandes de poussière le long des bras
    for(let i = 0; i < (mobile ? 1200 : 3000); i++){ const b = i % bras, t = Math.pow(rnd(), 0.8), rr = T * (0.09 + t * 0.36), a = b / bras * Math.PI * 2 + Math.log(rr / (T * 0.05)) / enr - 0.22;
      tache(C + Math.cos(a) * rr + (rnd() - 0.5) * T * 0.03, C + Math.sin(a) * rr + (rnd() - 0.5) * T * 0.03, T * (0.008 + rnd() * 0.014), '0,0,0', 0.12); } }
  else if(type === 'elliptique'){ g.save(); g.translate(C, C); g.scale(1, o.aplat || 0.7); tache(0, 0, T * 0.48, '255,225,190', 0.25); tache(0, 0, T * 0.25, '255,235,205', 0.45); tache(0, 0, T * 0.08, '255,248,235', 0.9); g.restore(); }
  else { for(let i = 0; i < (mobile ? 900 : 2200); i++){ const a = rnd() * Math.PI * 2, rr = Math.pow(rnd(), 0.6) * T * 0.38, x = C + Math.cos(a) * rr * 1.25, y = C + Math.sin(a) * rr * 0.8, k = rnd();   // irrégulière
      tache(x, y, T * (0.01 + rnd() * 0.025), k < 0.06 ? '255,120,180' : k < 0.6 ? '170,195,255' : '255,235,215', k < 0.06 ? 0.22 : 0.06); }
    if(o.barre){ g.save(); g.translate(C, C); g.rotate(-0.3); g.scale(3, 1); tache(0, 0, T * 0.07, '230,225,255', 0.5); g.restore(); } }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
function galaxiePeinte(id, type, diam, pos, rot, o){ const fi = D.groupe.find(x => x.id === id), m = new THREE.Mesh(new THREE.PlaneGeometry(diam, diam),
    new THREE.MeshBasicMaterial({ map:peindreGalaxie(type, o), transparent:true, depthWrite:false, side:THREE.DoubleSide, blending:THREE.AdditiveBlending }));
  m.position.set(...pos); m.rotation.set(...rot); m.userData = { astre:fi, rayonVue:diam * 0.45 }; GRP.add(m); astres.push(m);
  const l = label(fi.nom + (o && o.dist ? ' · ' + o.dist : ''), !(o && o.gros), () => choisir(m)); l.position.set(pos[0], pos[1] + diam * 0.45 + 1.5, pos[2]); GRP.add(l); return m; }
{ galaxiePeinte('voie-lactee', 'spirale', 10, [0, 0, 0], [-1.35, 0, 0.3], { bras:4, barre:true, enroulement:0.3, gros:true });
  galaxiePeinte('andromede', 'spirale', 16, [250, 20, -10], [-0.35, 0.5, 0.6], { bras:2, enroulement:0.22, flou:0.35, gros:true, dist:'environ 2,5 millions al' });   // vue très inclinée, comme depuis la Terre
  galaxiePeinte('m32', 'elliptique', 1.2, [252, 17, -2], [0, 0, 0], { aplat:0.85 });
  galaxiePeinte('m110', 'elliptique', 2.2, [241, 29, -14], [0, 0, 0.4], { aplat:0.55 });
  galaxiePeinte('triangle', 'spirale', 6, [270, -45, 60], [-0.9, 0.2, 0.9], { bras:2, enroulement:0.3, flou:0.9 });
  galaxiePeinte('gnm', 'irreguliere', 3, [16, -6, 4], [-1.1, 0, 0], { barre:true });
  galaxiePeinte('pnm', 'irreguliere', 1.9, [18, -11, -6], [-0.9, 0.3, 0], {});
  for(let i = 0; i < 40; i++){ const g = halo('rgba(220,220,255,0.6)', 'rgba(150,150,255,0.1)', 1 + rnd() * 2); g.position.set((rnd() - 0.3) * 400, (rnd() - 0.5) * 200, (rnd() - 0.5) * 300); GRP.add(g); } }
// v14.84 : voile sphérique (effet de bord) : presque transparent au centre, lumineux sur le contour, comme une bulle
function voile(couleur, force){ return new THREE.ShaderMaterial({ transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, side:THREE.FrontSide,
  uniforms:{ c:{ value:new THREE.Color(couleur) }, f:{ value:force } },
  vertexShader:'varying vec3 vN; varying vec3 vV; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }',
  fragmentShader:'uniform vec3 c; uniform float f; varying vec3 vN; varying vec3 vV; void main(){ float r = 1.0 - abs(dot(normalize(vN), normalize(vV))); float a = pow(r, 3.0) * f; gl_FragColor = vec4(c * a, a); }' }); }
// univers observable : toile cosmique (filaments entre nœuds = amas)
{ const noeuds = []; for(let i = 0; i < 70; i++) noeuds.push(new THREE.Vector3((rnd() - 0.5) * 900, (rnd() - 0.5) * 900, (rnd() - 0.5) * 900).multiplyScalar(Math.cbrt(rnd()) * 1.2));
  const n = mobile ? 50000 : 140000, g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  for(let i = 0; i < n; i++){ const a = noeuds[Math.floor(rnd() * noeuds.length)]; let b = a, best = 1e9; for(let k = 0; k < 4; k++){ const c = noeuds[Math.floor(rnd() * noeuds.length)]; const d = a.distanceTo(c); if(c !== a && d < best){ best = d; b = c; } }
    const t = rnd(), p = a.clone().lerp(b, t), s = rnd() < 0.3 ? 4 : 14; p.x += (rnd() - 0.5) * s; p.y += (rnd() - 0.5) * s; p.z += (rnd() - 0.5) * s; pos.set([p.x, p.y, p.z], i * 3);
    const c = rnd() < 0.5 ? [0.75, 0.6, 1] : [0.55, 0.75, 1], br = 0.4 + rnd() * 0.6; col.set([c[0] * br, c[1] * br, c[2] * br], i * 3); }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  UNI.add(new THREE.Points(g, new THREE.PointsMaterial({ size:mobile ? 1.3 : 1.6, sizeAttenuation:false, map:pointRond(), alphaTest:0.05, vertexColors:true, transparent:true, opacity:0.28, depthWrite:false, blending:THREE.AdditiveBlending })));   // v14.84 : points ronds de taille fixe (de près, de grands carrés gris)
  noeuds.forEach(v => { const h = halo('rgba(255,225,210,0.45)', 'rgba(180,130,255,0.08)', 26); h.position.copy(v); UNI.add(h); });
  // v14.84 : les deux sphères (univers observable, Laniakea) sont des voiles lumineux plus marqués sur les bords, au lieu d’un maillage en fil de fer
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(700, 96, 64), voile(0x7b5ad0, 0.55)); UNI.add(sphere);
  const lb = label('Limite de l’univers observable (fond diffus cosmologique)', true); lb.position.set(0, 710, 0); UNI.add(lb);
  const ici = label('📍 Nous sommes ici (Groupe local)', false); ici.position.set(0, 0, 0); UNI.add(ici);
  const lan = new THREE.Mesh(new THREE.SphereGeometry(40, 64, 48), voile(0x4ad0a0, 0.7)); UNI.add(lan);   // v14.28 (taille exagérée)
  const ll = label('Laniakea, notre superamas (identifié en 2014, environ 500 millions al)', true); ll.position.set(0, 75, 0); UNI.add(ll);
  const vi = label('Amas de la Vierge · environ 54 millions al', true); vi.position.set(30, -36, 8); UNI.add(vi);
  const jw = label('🔭 Galaxies les plus lointaines vues par James Webb : lumière partie moins de 300 millions d’années après le Big Bang', true); jw.position.set(480, -470, 0); UNI.add(jw); }

// ---------- interface ----------
const $ = id => document.getElementById(id);
const blocAstres = $('astres'); [D.soleil].concat(D.planetes).forEach((a, i) => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = a.nom; b.onclick = () => choisir(astres[i]); blocAstres.appendChild(b); });
{ const b = document.createElement('button'); b.className = 'btn'; b.textContent = '☄️ Halley'; b.onclick = () => choisir(cometeM); blocAstres.appendChild(b); }
// v14.39 : voir l’intérieur d’un astre — vue en coupe (un quart retiré), couches colorées, composition et explication
const cleInt = a => a === D.soleil ? 'soleil' : a.id || ((a.nomFr || a.nom) === 'Lune' ? 'lune' : null);
let coupeAstre = null;   // { m, g }
function fermerInterieur(){ if(!coupeAstre) return; coupeAstre.m.material.visible = true; coupeAstre.m.children.forEach(c => { if(c.userData.cache) c.visible = true; });
  coupeAstre.g.traverse(o => { if(o.isCSS2DObject) o.element.remove(); }); coupeAstre.g.parent.remove(coupeAstre.g); coupeAstre.g.traverse(o => { if(o.geometry) o.geometry.dispose(); if(o.material) o.material.dispose(); }); coupeAstre = null; }
function ouvrirInterieur(m){ fermerInterieur(); const I = D.interieurs[cleInt(m.userData.astre)]; if(!I) return;
  const R = m.geometry.parameters.radius || 1, g = new THREE.Group(); let r0 = 0;
  I.couches.forEach((c, i) => { const ext = i === I.couches.length - 1, rv = R * Math.max(c.r, r0 + 0.025);   // une couche très fine reste visible
    const col = new THREE.Color(...c.coul).convertSRGBToLinear();
    if(ext){ const peau = m === soleil ? m.material.clone() : new THREE.MeshStandardMaterial({ map:m.material.map, roughness:0.85 });   // la surface garde son vrai visage
      g.add(new THREE.Mesh(new THREE.SphereGeometry(rv, 64, 40, Math.PI / 2, Math.PI * 1.5), peau)); }
    const face = new THREE.MeshBasicMaterial({ color:col, side:THREE.DoubleSide });   // la tranche : couleurs franches, sans reflets
    const ri = R * r0, f1 = new THREE.Mesh(new THREE.RingGeometry(ri, rv, 96, 1, Math.PI / 2, Math.PI), face), f2 = f1.clone(); f2.rotation.y = Math.PI / 2; g.add(f1, f2);
    const mid = (ri + rv) / 2, lb = label(c.nom, true); lb.position.set(-mid * 0.7071, mid * 0.7071, 0.001); g.add(lb);   // nom de la couche sur la tranche
    r0 = rv / R; });
  m.material.visible = false; m.children.forEach(c => { if(c.visible && !c.isCSS2DObject){ c.userData.cache = true; c.visible = false; } });
  m.add(g); coupeAstre = { m, g, I }; orienterCoupe(); }
function orienterCoupe(){ if(!coupeAstre) return; const { m, g } = coupeAstre; const loc = m.worldToLocal(cam.position.clone()); g.rotation.y = Math.atan2(loc.x, loc.z) + Math.PI / 4; }   // le quart ouvert regarde la caméra
function blocInterieur(a){ const I = D.interieurs[cleInt(a)]; if(!I) return '';
  return '<button class="btn" id="int-btn" style="width:100%;margin:6px 0;font-weight:700">' + (coupeAstre && coupeAstre.m.userData.astre === a ? '↩ Refermer' : '🔎 Voir l’intérieur') + '</button><div id="int-liste"></div>'; }
function listeInterieur(a){ const I = D.interieurs[cleInt(a)], el = $('int-liste'); if(!I || !el) return;
  el.innerHTML = coupeAstre ? '<b>Du centre vers la surface</b>' + I.couches.map(c => '<div class="couche"><span class="pastille" style="background:rgb(' + c.coul.map(x => Math.round(x * 255)).join(',') + ')"></span><b>' + c.nom + '</b><div class="type">' + c.etat + ' · ' + c.compo + '</div><p>' + c.txt + '</p></div>').join('') +
    (I.estime ? '<p class="type">⚠️ Intérieur connu surtout par des modèles : proportions approximatives.</p>' : '<p class="type">Proportions des couches respectées (la croûte est un peu grossie pour rester visible).</p>') : ''; }
function fiche(a){ $('info').style.display = 'block'; $('info-corps').innerHTML = '<b class="nom">' + a.nom + '</b><span class="type">' + a.type + '</span>' + blocInterieur(a) + '<table>' + (a.tab || []).map(([k, v]) => '<tr><td>' + k + '</td><td>' + v + '</td></tr>').join('') + '</table><ul>' + (a.faits || []).map(f => '<li>' + f + '</li>').join('') + '</ul>';
  listeInterieur(a); const b = $('int-btn'); if(b) b.onclick = () => { const m = astres.find(x => x.userData.astre === a); if(coupeAstre && coupeAstre.m === m) fermerInterieur(); else if(m) ouvrirInterieur(m); fiche(a); }; }
$('fermer').onclick = () => { $('info').style.display = 'none'; suivi = null; fermerInterieur(); };
let suivi = null, vol = null; const decal = new THREE.Vector3();   // v14.56 : décalage choisi avec la croix pendant le suivi d’un astre
function choisir(m){ if(quiz && !quiz.montre){ quizRepondre(m); return; } decal.set(0, 0, 0); if(coupeAstre && coupeAstre.m !== m) fermerInterieur(); fiche(m.userData.astre); suivi = m; const p = m.getWorldPosition(new THREE.Vector3()), r = m === cometeM ? 2.2 : m.userData.rayonVue || m.geometry.parameters.radius || 1;   // la comète : on recule pour voir la chevelure et les queues
  vol = { t0:performance.now(), d:1200, c0:ctl.target.clone(), p0:cam.position.clone(), r }; }
const raycast = new THREE.Raycaster(), souris = new THREE.Vector2(); let bas = null;
rendu.domElement.addEventListener('pointerdown', e => { bas = [e.clientX, e.clientY]; });
rendu.domElement.addEventListener('pointerup', e => { if(!bas || Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) > 6 || niveau !== 'solaire') return;
  souris.set(e.clientX / innerWidth * 2 - 1, -e.clientY / innerHeight * 2 + 1); raycast.setFromCamera(souris, cam); const h = raycast.intersectObjects(astres, false)[0]; if(h) choisir(h.object); });
let niveau = 'solaire';
const CAM = { solaire:[0, 45, 85], voisinage:[0, 18, 40], galaxie:[0, 70, 90], groupe:[125, 95, 275], univers:[0, 600, 1500] };
const montrer = (g, v) => { g.visible = v; g.traverse(o => { if(o.isCSS2DObject){ o.visible = v; o.element.style.display = v ? '' : 'none'; } }); };
function changerNiveau(n){ niveau = n; montrer(SOL, n === 'solaire'); voieLactee.visible = n === 'solaire' && !!voieLactee.material.map; montrer(VOIS, n === 'voisinage'); montrer(GAL, n === 'galaxie'); montrer(GRP, n === 'groupe'); montrer(UNI, n === 'univers');
  document.querySelectorAll('#niveaux button').forEach(b => b.classList.toggle('actif', b.dataset.n === n)); $('bloc-solaire').style.display = n === 'solaire' ? '' : 'none';
  $('niv-note').textContent = D.niveaux[n]; $('faits').innerHTML = '<ul style="margin:0 0 0 16px;padding:0">' + D.faits[n].map(f => '<li>' + f + '</li>').join('') + '</ul>';
  suivi = null; vol = null; decal.set(0, 0, 0); $('info').style.display = 'none'; ctl.target.set(n === 'groupe' ? 100 : 0, 0, 0); cam.position.set(...CAM[n]); ctl.maxDistance = CAM[n][2] * 4; ctl.minDistance = n === 'solaire' ? 0.3 : 1; soleilLum.visible = n === 'solaire'; }
document.querySelectorAll('#niveaux button').forEach(b => b.onclick = () => changerNiveau(b.dataset.n));
$('orbites').onchange = e => orbites.visible = e.target.checked;
$('noms').onchange = e => { etiq.domElement.style.display = e.target.checked ? '' : 'none'; };
// v15.38 : 🎯 quiz « trouve l’astre » (système solaire) — un astre est demandé, on le touche (les noms sont masqués pendant le quiz).
// Erreur : on explique la confusion (jamais la personne), puis la caméra vole jusqu’au bon astre.
let quiz = null;
function quizMelanger(t){ for(let i = t.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; }
function quizScore(){ $('quiz-score').textContent = quiz ? 'Score : ' + quiz.score[0] + ' / ' + quiz.score[1] : ''; }
function quizQuestion(){ if(!quiz) return; if(!quiz.restants.length) quiz.restants = quizMelanger(astres.slice(0, D.planetes.length + 1)); quiz.attendu = quiz.restants.pop();
  $('info').style.display = 'none'; $('quiz-q').textContent = '👉 Touche : ' + quiz.attendu.userData.astre.nom; $('quiz-r').textContent = ''; quizScore(); }
function quizMontrer(m){ quiz.montre = true; choisir(m); quiz.montre = false; }
function quizRepondre(m){ if(!quiz.attendu) return; const a = quiz.attendu, A = a.userData.astre, B = (m.userData && m.userData.astre) || { nom:T('cet objet'), type:T('autre astre') }; quiz.score[1]++; quiz.attendu = null;
  if(m === a){ quiz.score[0]++; $('quiz-r').textContent = T('✅ Exact :') + ' ' + A.nom + ' (' + A.type + ').'; quizMontrer(a); setTimeout(quizQuestion, 2200); }
  else { $('quiz-r').textContent = T('😅 Presque : ça, c’est') + ' ' + B.nom + ' (' + B.type + ')' + T('. On file vers') + ' ' + A.nom + '.'; quizMontrer(a); setTimeout(quizQuestion, 4200); }
  quizScore(); }
function basculerQuiz(){ quiz = quiz ? null : { score:[0, 0], restants:[], attendu:null, montre:false };
  $('quiz-btn').textContent = quiz ? '⏹️ Arrêter le quiz' : '🎯 Lancer le quiz : trouve l’astre'; $('quiz-btn').classList.toggle('actif', !!quiz);
  $('astres').style.display = quiz ? 'none' : ''; $('noms').checked = !quiz; etiq.domElement.style.display = quiz ? 'none' : '';
  if(quiz) quizQuestion(); else { $('quiz-q').textContent = ''; $('quiz-r').textContent = ''; quizScore(); } }
$('quiz-btn').addEventListener('click', basculerQuiz);
window.QUIZ_3D = { etat:() => quiz, attendu:() => quiz && quiz.attendu && quiz.attendu.userData.astre.nom, cles:() => astres.slice(0, D.planetes.length + 1).map(m => m.userData.astre.nom), repondre:n => { const m = astres.find(x => x.userData.astre && x.userData.astre.nom === n); if(m) choisir(m); } };   // v15.38 : pour les tests navigateur
$('lunes').onchange = e => lunes.forEach(x => montrer(x.piv, e.target.checked));
$('ceinture').onchange = e => ceintures.forEach(c => c.visible = e.target.checked);
$('reel').onchange = e => { reel = e.target.checked; cam.position.set(...(reel ? [0, 600, 1500] : CAM.solaire)); ctl.maxDistance = reel ? 8000 : 280; };
$('plier').onclick = () => $('panneau').classList.toggle('replie'); if(mobile) $('panneau').classList.add('replie');
const vitesse = () => { const v = +$('vitesse').value; return v === 0 ? 0 : Math.pow(10, v / 25 - 1.6); };   // jours simulés par seconde
const txtVit = () => { const j = vitesse(); $('vit-txt').textContent = j < 1 ? T('1 seconde =') + ' ' + dec(Math.round(j * 24 * 10) / 10) + ' h' : j < 60 ? T('1 seconde =') + ' ' + dec(Math.round(j * 10) / 10) + ' ' + T('jours') : T('1 seconde =') + ' ' + Math.round(j / 30.4) + ' ' + T('mois'); };
$('vitesse').oninput = txtVit; txtVit();

// ---------- zoom de 0 à 100 % (comme l’atlas du corps humain) — v14.29 ----------
const zVal = $('zoom-val'), zPct = $('zoom-pct'); let zTouche = false;
const zLog = () => [Math.log(ctl.maxDistance), Math.log(Math.max(0.05, ctl.minDistance))];
function pctDe(d){ const [a, b] = zLog(); return Math.max(0, Math.min(100, Math.round(100 * (a - Math.log(d)) / (a - b)))); }
function zoomA(p){ p = Math.max(0, Math.min(100, p)); const [a, b] = zLog(), d = Math.exp(a - (a - b) * p / 100); vol = null;
  const dir = cam.position.clone().sub(ctl.target); if(dir.length() < 1e-6) dir.set(0, 0, 1); cam.position.copy(ctl.target).add(dir.normalize().multiplyScalar(d)); ctl.update(); zVal.value = String(Math.round(p)); zPct.textContent = Math.round(p) + ' %'; }
zVal.addEventListener('input', () => zoomA(+zVal.value)); zVal.addEventListener('pointerdown', () => zTouche = true); addEventListener('pointerup', () => zTouche = false);
$('zoom-plus').onclick = () => zoomA(+zVal.value + 10); $('zoom-moins').onclick = () => zoomA(+zVal.value - 10);
deplacement3D({ cam, ctl, ancre:$('zoom'), onDeplace:d => { if(suivi && !vol) decal.add(d); }, onRecentrer:() => { if(!suivi) return false; decal.set(0, 0, 0); return true; } });   // v14.56
function majZoom(){ if(zCible !== null){ const c = pctF(cam.position.distanceTo(ctl.target)), s = zCible - c; if(Math.abs(s) < 0.4){ zoomA(zCible); zCible = null; } else zoomA(c + Math.max(-1.2, Math.min(1.2, s))); return; } if(zTouche) return; const p = pctDe(cam.position.distanceTo(ctl.target)); if(String(p) !== zVal.value){ zVal.value = String(Math.round(p)); zPct.textContent = Math.round(p) + ' %'; } }
// v14.33 : molette de la souris maîtrisée — chaque cran avance d’environ 4 %, en douceur, même avec une molette libre ou un pavé tactile
let zCible = null; const pctF = d => { const [a, b] = zLog(); return Math.max(0, Math.min(100, 100 * (a - Math.log(d)) / (a - b))); };
addEventListener('wheel', e => { if(e.target !== rendu.domElement) return; e.preventDefault(); e.stopImmediatePropagation();
  const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY, pas = Math.max(-4, Math.min(4, d * 0.04));
  zCible = Math.max(0, Math.min(100, (zCible ?? pctF(cam.position.distanceTo(ctl.target))) - pas)); }, { capture:true, passive:false });

// ---------- animation ----------
const VL1 = new THREE.Vector3(), VL2 = new THREE.Vector3();
let jours = 0; const debut = new Date(); const horloge = new THREE.Clock();
function placer(){ planetes.forEach(pl => { const a = pl.phase + jours * 2 * Math.PI / pl.p.rev, d = distance(pl.p.d); pl.pivot.position.set(Math.cos(a) * d, 0, -Math.sin(a) * d);
    pl.m.rotation.y = jours * 24 / pl.p.rot * 2 * Math.PI; if(pl.m.userData.nuages) pl.m.userData.nuages.rotation.y = jours * 0.3; });
  orbites.children.forEach(o => o.scale.setScalar(distance(o.userData.a)));
  lunes.forEach(x => x.piv.rotation.y = jours * 2 * Math.PI / x.l.rev);
  // v14.83 : le nom d’une lune n’apparaît que si elle se détache assez de sa planète à l’écran (plus d’« Encelade » et de « Titan » empilés sur « Saturne »)
  lunes.forEach(x => { x.mm.getWorldPosition(VL1); x.piv.parent.getWorldPosition(VL2); x.lb.visible = suivi === x.mm || VL1.distanceTo(VL2) / Math.max(cam.position.distanceTo(VL1), 1e-6) > 0.05; });
  placerCeintures(); placerComete(debut.getTime() + jours * 864e5); }
// v14.46 : qualité adaptative — si l’appareil peine, la définition de rendu baisse d’un cran, puis remonte quand tout redevient fluide
const ultra = rendreUltra(rendu, scene, cam, { force:0.4, rayon:0.55, seuil:0.95 });   // v15.39
const qa = qualiteAuto({ max:rendu.getPixelRatio(), min:mobile ? 0.75 : 1, lire:() => rendu.getPixelRatio(), ecrire:r => { rendu.setPixelRatio(r); rendu.setSize(innerWidth, innerHeight); ultra.taille(); },
  surBas:() => { ultra.regler(false); $('ultra').checked = false; } });
ultra.regler(ultraVoulu(mobile)); $('ultra').checked = ultra.actif; $('ultra').addEventListener('change', e => { ultra.regler(e.target.checked); ultra.taille(); retenirUltra(ultra.actif); });
rendu.setAnimationLoop(() => { qa.tic(); const dt = Math.min(0.1, horloge.getDelta()); if(!$('pause').checked) jours += dt * vitesse(); soleilMat.uniforms.t.value += dt;
  if(niveau === 'solaire'){ placer(); const dt2 = new Date(debut.getTime() + jours * 864e5); $('date').textContent = '📅 ' + dt2.toLocaleDateString('fr-FR', { day:'numeric', month:'long', year:'numeric' }); }
  else { $('date').textContent = { voisinage:'Échelle : années-lumière', galaxie:'Échelle : milliers d’années-lumière', groupe:'Échelle : millions d’années-lumière', univers:'Échelle : milliards d’années-lumière' }[niveau]; GAL.rotation.y += dt * 0.01; if(GAL.userData.disque) GAL.userData.disque.rotation.z += dt * 0.6; GRP.children[0].rotation.y += dt * 0.02; }
  if(suivi){ const p = suivi.getWorldPosition(new THREE.Vector3()), r = vol ? vol.r : 1;
    if(vol){ const k = Math.min(1, (performance.now() - vol.t0) / vol.d), e = k * k * (3 - 2 * k), dest = p.clone().add(new THREE.Vector3(r * 3.2, r * 3.4, r * 4.4));
      ctl.target.lerpVectors(vol.c0, p, e); cam.position.lerpVectors(vol.p0, dest, e); if(k >= 1) vol = null; }
    else { const delta = p.clone().add(decal).sub(ctl.target); ctl.target.add(delta); cam.position.add(delta); } }
  ctl.update(); majZoom(); cam.updateMatrixWorld(); orienterCoupe(); uSoleilVue.value.setFromMatrixPosition(soleil.matrixWorld).applyMatrix4(cam.matrixWorldInverse); ultra.rendre(); etiq.render(scene, cam); });
addEventListener('resize', () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); rendu.setSize(innerWidth, innerHeight); etiq.setSize(innerWidth, innerHeight); ultra.taille(); });
const q = new URLSearchParams(location.search); if(q.get('date')){ const t = Date.parse(q.get('date')); if(!isNaN(t)) jours = (t - debut.getTime()) / 864e5; }
if(q.get('astre') === 'halley'){ $('pause').checked = true; }
changerNiveau(D.niveaux[q.get('n')] ? q.get('n') : 'solaire'); if(q.get('astre')){ const i = D.planetes.findIndex(p => p.id === q.get('astre')); if(i >= 0) choisir(astres[i + 1]); else if(q.get('astre') === 'halley') choisir(cometeM); else if(q.get('astre') === 'soleil') choisir(soleil); }   // v14.40 : le Soleil aussi
if(q.get('interieur') === '1' && suivi){ ouvrirInterieur(suivi); fiche(suivi.userData.astre); }   // v14.39 : lien direct vers la vue en coupe
$('chargement').remove(); window.__pret = true;

// v14.78 : haute définition progressive — une planète à la fois, quand le navigateur est libre ; les planètes qui ont reçu une photo réelle sont laissées telles quelles.
if(TW_HD > TW){ const libre = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout:4000 }) : setTimeout(f, 300));
  const suivante = () => { const e = hdAFaire.shift(); if(!e) return; const [m, p] = e;
    if(!m.userData.carte){ const ancien = m.material.map, w = TW, h = TH; TW = TW_HD; TH = TW_HD / 2; const t = texPlanete(p); TW = w; TH = h;
      if(!m.userData.carte){ m.material.map = t; if(m.material.bumpMap === ancien) m.material.bumpMap = t; m.material.needsUpdate = true; if(ancien) ancien.dispose(); } else t.dispose(); }
    libre(suivante); };
  setTimeout(() => libre(suivante), 4000); }
// v14.83 : sur téléphone, la fiche se plie en touchant son titre (elle couvrait le haut de l’écran et passait sous le zoom).
{ const i = document.getElementById('info'), c = document.getElementById('info-corps'); if(i && c){ c.addEventListener('click', e => { if(innerWidth <= 700 && e.target.closest('b.nom')) i.classList.toggle('plie'); });
  new MutationObserver(() => i.classList.remove('plie')).observe(c, { childList:true }); } }
