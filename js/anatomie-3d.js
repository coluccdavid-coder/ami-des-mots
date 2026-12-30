// Ami des mots — v14.17 : atlas anatomique 3D des parties Médecine et Infirmier (page anatomie-3d.html).
// Three.js local (vendor/), modèles assets/anatomie/*.glb (Z-Anatomy, CC BY-SA 4.0). Contenus pédagogiques, sans posologie.
import * as THREE from 'three';
const D = window.ANATOMIE;
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {qualiteAuto, aoDemiDefinition} from './perf-3d.js';   // v14.46 : vitesse — définition adaptative, occlusion à mi-définition
import {deplacement3D} from './deplacement-3d.js';   // v14.56 : croix de déplacement sous le zoom
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {SMAAPass} from 'three/addons/postprocessing/SMAAPass.js';
import {CSS2DRenderer, CSS2DObject} from 'three/addons/renderers/CSS2DRenderer.js';
import {finitionModele3D, reglerRenduHauteQualite} from './realisme-3d.js';   // v14.73 : finition des couches anatomiques
import {eclairagePhoto} from './eclairage-photo-3d.js';
const T = s => { if(typeof s !== 'string' || !s) return s; (window.__T3D_VUS || (window.__T3D_VUS = new Set())).add(s); return window.T3D ? window.T3D(s) : s; };   // v15.48 : langue de l’appli (__T3D_VUS : textes vus, pour les tests)
const LANGUE_FR = !window.T3D || window.T3D('gauche') === 'gauche';

const SYS = {
  integumentary:{nom:T('Peau'), coul:0xd9a184}, muscular:{nom:T('Muscles'), coul:0x9c2e28}, skeletal:{nom:T('Squelette'), coul:0xe8dcc0},
  cardiovascular:{nom:T('Cœur et vaisseaux'), coul:0xb3121e}, nervous:{nom:T('Système nerveux'), coul:0xf0cf5e},
  respiratory:{nom:T('Appareil respiratoire'), coul:0xd98a96}, digestive:{nom:T('Appareil digestif'), coul:0xc97a62}, other:{nom:T('Autres organes (glandes, yeux, rate)'), coul:0x8a3040}
};
const FR = D.noms;
const INFO = D.infos;
function nomFr(n){ let cote=null, b=n; let m=n.match(/^(.*)-(left|right)$/); if(m){ b=m[1]; cote=m[2]; }
  m=b.match(/^(.*of-)(left|right)-(.*)$/); if(m){ b=m[1]+'X-'+m[3]; cote=m[2]; }
  const e=FR[b]; if(!e) return n; const [lib, genre]=e; let adj = cote==='left' ? 'gauche' : (genre[0]==='f' ? 'droite' : 'droit'); if(genre.endsWith('p')) adj+='s';
  if(!LANGUE_FR) adj = T(cote==='left' ? 'gauche' : 'droit');   // v15.48 : hors français, côté sans accord (« (left) »)
  if(!cote) return LANGUE_FR ? lib.replace(' {X}','') : lib.replace(/ ?\(\{X\}\)| ?\{X\}/,''); return lib.includes('{X}') ? lib.replace('{X}', adj) : (LANGUE_FR ? lib+' '+adj : lib+' ('+adj+')'); }
const base = n => n.replace(/-(left|right)$/,'').replace(/(of-)(left|right)-/,'$1X-');


// ---------- shaders : micro-relief de surface et circulation sanguine ----------
const U = { uTemps:{value:0}, uFlux:{value:0}, uCoeur:{value:new THREE.Vector3()}, uFluxT:{value:0}, uNerf:{value:0}, uMoelle:{value:new THREE.Vector3()}, uDigest:{value:0}, uAir:{value:0}, uAirT:{value:0}, uTissu:{value:1} };
const BRUIT = `
float h3(vec3 p){ p=fract(p*0.3183099+0.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float bruit(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`;
function ameliorer(mat, o){
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'varying vec3 vMonde;\n' + sh.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\n vMonde = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    let f = 'varying vec3 vMonde;\nuniform float uTemps; uniform float uFlux; uniform vec3 uCoeur; uniform float uFluxT; uniform float uNerf; uniform vec3 uMoelle; uniform float uDigest; uniform float uAir; uniform float uAirT; uniform float uTissu;\n' + BRUIT + '\n' + sh.fragmentShader;
    if(o.k){ f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec3 q = vMonde * ${o.f.toFixed(1)}; q.y *= ${(o.sy||1).toFixed(3)};
        float hh = ${o.k.toFixed(5)} * (bruit(q) * 0.65 + bruit(q * 2.7) * 0.35);
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
        float det = dot(sx, r1) * faceDirection; vec3 g = sign(det) * (dFdx(hh) * r1 + dFdy(hh) * r2);
        normal = normalize(abs(det) * normal - g); }`); }
    if(o.t){ const T = o.t;   // v14.24 : tissu vivant — vaisseaux, fibres, pores, sillons, en couleur ; brillance humide irrégulière
      f = f.replace('#include <color_fragment>', `#include <color_fragment>
      if(gl_FrontFacing && uTissu > 0.5){ vec3 q = vMonde * ${(o.f||300).toFixed(1)};
        ${T==='organe' ? `float r1 = 1.0 - abs(bruit(q * 0.22) * 2.0 - 1.0), r2 = 1.0 - abs(bruit(q * 0.55 + 7.3) * 2.0 - 1.0);
          float r3 = 1.0 - abs(bruit(q * 1.3 + 2.1) * 2.0 - 1.0);
          float vx = max(max(smoothstep(0.90, 0.985, r1), smoothstep(0.925, 0.99, r2) * 0.75), smoothstep(0.95, 0.995, r3) * 0.45);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.42, 0.20, 0.32), vx * 0.9);
          diffuseColor.rgb *= 0.93 + 0.14 * bruit(q * 0.08);` : ''}
        ${T==='coeur' ? `float g1 = 1.0 - abs(bruit(q * 0.16) * 2.0 - 1.0), g2 = 1.0 - abs(bruit(q * 0.45 + 5.7) * 2.0 - 1.0);
          float gras = smoothstep(0.66, 0.86, bruit(q * 0.09 + 1.7)) * smoothstep(-0.02, 0.06, vMonde.y - uCoeur.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.84, 0.68, 0.42), gras * 0.4);
          float cor = max(smoothstep(0.975, 0.996, g1), smoothstep(0.965, 0.995, g2) * 0.7); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.05, 0.07), cor * 0.85);
          diffuseColor.rgb *= 0.92 + 0.14 * bruit(q * 0.6);` : ''}
        ${T==='poumon' ? `float lb = 1.0 - abs(bruit(q * 0.3) * 2.0 - 1.0); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.72, 0.55, 0.6), smoothstep(0.9, 0.99, lb) * 0.6);
          diffuseColor.rgb *= 0.9 + 0.16 * bruit(q * 0.7); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.42, 0.36, 0.40), smoothstep(0.86, 0.97, bruit(q * 1.6 + 9.0)) * 0.3);` : ''}
        ${T==='muscle' ? `vec3 qf = q; qf.y *= 0.08; float fib = bruit(qf * 1.6) * 0.6 + bruit(qf * 4.1) * 0.4;
          diffuseColor.rgb *= 0.78 + 0.38 * fib;` : ''}
        ${T==='os' ? `float po = smoothstep(0.70, 0.9, bruit(q * 0.9)) * 0.6 + smoothstep(0.75, 0.95, bruit(q * 2.2)) * 0.4; diffuseColor.rgb *= 1.0 - po * 0.22;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.86, 0.76, 0.58), smoothstep(0.3, 0.8, bruit(q * 0.05)) * 0.6);` : ''}
        ${T==='cerveau' ? `float su = 1.0 - abs(bruit(q * 0.35) * 2.0 - 1.0); diffuseColor.rgb *= 1.0 - smoothstep(0.80, 0.99, su) * 0.55; diffuseColor.rgb *= 0.9 + 0.12 * bruit(q * 0.9);
          float vc = 1.0 - abs(bruit(q * 0.12 + 3.1) * 2.0 - 1.0); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.55, 0.12, 0.14), smoothstep(0.975, 0.997, vc) * 0.7);` : ''}
        ${T==='peau' ? `diffuseColor.rgb *= 0.95 + 0.08 * bruit(q * 0.03) + 0.04 * bruit(q * 1.3);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 0.88, 0.86), smoothstep(0.6, 0.9, bruit(q * 0.015)) * 0.25);` : ''}
      }`);
      f = f.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      if(uTissu > 0.5){ roughnessFactor = clamp(roughnessFactor * (${T==='os'||T==='peau' ? '0.85 + 0.35' : '0.55 + 0.75'} * bruit(vMonde * ${(T==='peau'?90:140).toFixed(1)})), 0.08, 1.0); }`);
      f = f.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      if(uTissu > 0.5 && gl_FrontFacing){ float ndv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
        float bord = pow(1.0 - ndv, 2.2);
        totalEmissiveRadiance += vec3(${T==='os' ? '0.55, 0.45, 0.30' : T==='peau' ? '0.85, 0.30, 0.22' : T==='cerveau' ? '0.70, 0.35, 0.35' : '0.75, 0.12, 0.10'}) * bord * ${T==='os' ? '0.06' : T==='muscle' || T==='peau' ? '0.07' : '0.16'} * diffuseColor.rgb * 3.0; }`); }
    f = f.replace('#include <color_fragment>', `#include <color_fragment>
      if(!gl_FrontFacing){ diffuseColor.rgb = ${o.inter ? `vec3(${o.inter.map(x=>x.toFixed(3)).join(',')})` : 'diffuseColor.rgb * 0.62 + vec3(0.10, 0.015, 0.02)'};
        float lob = 0.5 + 0.5 * sin(vMonde.x * 900.0 + sin(vMonde.y * 300.0) * 2.0) * sin(vMonde.y * 900.0) * sin(vMonde.z * 900.0 + sin(vMonde.x * 300.0) * 2.0); diffuseColor.rgb *= 0.86 + 0.24 * lob; }`);   // v14.37 : texture de tissu sur la coupe
    if(o.flux){ f = f.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      if(uFlux > 0.5){ float d = distance(vMonde, uCoeur); float w = pow(0.5 + 0.5 * sin(d * 28.0 ${o.flux > 0 ? '-' : '+'} uFluxT), 10.0);
        totalEmissiveRadiance += ${o.flux > 0 ? 'vec3(1.0, 0.25, 0.2)' : 'vec3(0.35, 0.55, 1.0)'} * w * 2.4; }`); }
    if(o.nerf){ f = f.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      if(uNerf > 0.5){ float d = length(vMonde.xz - uMoelle.xz) + abs(vMonde.y - uMoelle.y) * 0.15; float w = pow(0.5 + 0.5 * sin(d * 45.0 - uTemps * 9.0), 14.0);
        totalEmissiveRadiance += vec3(1.0, 0.85, 0.3) * w * 2.6; }`); }
    if(o.air){ f = f.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      if(uAir > 0.01){ float w = pow(0.5 + 0.5 * sin(vMonde.y * 55.0 + uAirT), 9.0);
        totalEmissiveRadiance += vec3(0.45, 0.85, 1.0) * w * uAir * 2.2; }`); }
    if(o.digest){ f = f.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      if(uDigest > 0.5){ float w = pow(0.5 + 0.5 * sin(vMonde.y * 70.0 + vMonde.x * 25.0 - uTemps * 2.2), 8.0);
        totalEmissiveRadiance += vec3(0.95, 0.45, 0.15) * w * 1.2; }`); }
    f = f.replace('#include <opaque_fragment>', 'if(!gl_FrontFacing) outgoingLight = diffuseColor.rgb * 0.9;\n#include <opaque_fragment>');   // v14.37 : la coupe apparaît comme une tranche pleine (commentaire hors du shader : pas d’accents en GLSL)
    sh.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => JSON.stringify(o);
  return mat;
}

// ---------- matériaux réalistes par tissu ----------
function materiau(sys, nom){ const m = materiau0(sys, nom); const sansRelief = /vein|vena|portal|arter|aorta|nerve|trunk|roots/.test(nom);
  const o = sys==='integumentary' ? {f:420, k:0.0009} : sys==='muscular' ? (/tendon/.test(nom)?{f:300,k:0.0006,sy:0.2}:{f:520, k:0.0016, sy:0.12}) : sys==='skeletal' ? {f:260, k:0.0011} : sansRelief ? {} : {f:300, k:0.0007};
  if(nom==='brain' || nom==='cerebellum') o.inter=[0.80,0.70,0.66];
  if(nom==='liver') o.inter=[0.46,0.13,0.11]; if(nom==='spleen') o.inter=[0.42,0.08,0.12]; if(/kidney/.test(nom)) o.inter=[0.62,0.24,0.2];   // v14.37 : parenchyme plein à la coupe   // v14.37 : coupe plus naturelle (substance blanche rosée)
  if(sys==='cardiovascular' && nom!=='heart') o.flux = /vein|vena|portal/.test(nom) ? -1 : 1;
  if(sys==='nervous' && /nerve|roots|plexus|trunk/.test(nom)) o.nerf = 1;
  if(nom==='trachea' || nom==='bronchi') o.air = 1;
  if(sys==='digestive' && /intestin|colon|stomach|oesoph|esoph|duoden|rect/.test(nom)) o.digest = 1;
  if(!sansRelief){ o.t = sys==='integumentary' ? 'peau' : sys==='muscular' ? (/tendon/.test(nom) ? '' : 'muscle') : sys==='skeletal' ? (/teeth|cartilage|discs/.test(nom) ? '' : 'os')
    : nom==='heart' ? 'coeur' : (nom==='brain' || nom==='cerebellum') ? 'cerveau' : /lung/.test(nom) ? 'poumon' : /eye|trachea|bronchi|spinal|nerve/.test(nom) ? '' : 'organe'; if(!o.t) delete o.t; else if(!o.f) o.f = 300; }
  return ameliorer(m, o); }
function materiau0(sys, nom){
  const P = (o)=>new THREE.MeshPhysicalMaterial(Object.assign({roughness:0.55, metalness:0}, o));
  if(sys==='integumentary') return P({color:0xd39b7c, roughness:0.48, sheen:0.6, sheenRoughness:0.6, sheenColor:new THREE.Color(0xff9a8a), clearcoat:0.06, clearcoatRoughness:0.6});
  if(sys==='muscular'){ if(/tendon/.test(nom)) return P({color:0xe7dcc8, roughness:0.4, clearcoat:0.5});
    return P({color:0x93282a, roughness:0.42, clearcoat:0.45, clearcoatRoughness:0.35, sheen:0.4, sheenColor:new THREE.Color(0xff6060)}); }
  if(sys==='skeletal'){ if(/cartilage|discs/.test(nom)) return P({color:0xc9dde3, roughness:0.35, clearcoat:0.6, transmission:0});
    if(/teeth/.test(nom)) return P({color:0xf4f1e6, roughness:0.2, clearcoat:0.8});
    return P({color:0xdcc9a3, roughness:0.68, clearcoat:0.08}); }
  if(sys==='cardiovascular'){ if(nom==='heart') return P({color:0x7a1517, roughness:0.38, clearcoat:0.6, clearcoatRoughness:0.25, sheen:0.25, sheenColor:new THREE.Color(0xff5050)});
    if(nom==='pulmonary-arteries') return P({color:0x3a5fb0, roughness:0.35, clearcoat:0.6});
    if(nom==='pulmonary-veins') return P({color:0xb5121d, roughness:0.32, clearcoat:0.7});
    if(/vein|vena|portal/.test(nom)) return P({color:0x2c4f9c, roughness:0.35, clearcoat:0.6});
    return P({color:0xb5121d, roughness:0.32, clearcoat:0.7}); }
  if(sys==='nervous'){ const cb={brain:0xbd8a82, cerebellum:0xb0807c, 'cerebrum-deep-structures':0x8e7488, brainstem:0xe6d2bd}[nom]; if(cb) return P({color:cb, roughness:0.5, clearcoat:0.45, sheen:0.4, sheenColor:new THREE.Color(0xffd8d8)});
    if(nom==='spinal-cord') return P({color:0xf2e2c6, roughness:0.45, clearcoat:0.4});
    return P({color:0xf1d064, roughness:0.4, clearcoat:0.4}); }
  if(sys==='respiratory'){ if(/lung/.test(nom)) return P({color:0xc4707c, roughness:0.55, sheen:0.35, sheenColor:new THREE.Color(0xffb0b8), clearcoat:0.25, clearcoatRoughness:0.4});
    if(nom==='diaphragm') return P({color:0x9a3030, roughness:0.45, clearcoat:0.4});
    return P({color:0xe9d6cf, roughness:0.45, clearcoat:0.4}); }
  if(sys==='digestive'){ const c={liver:0x6e2219, gallbladder:0x4c7a3b, pancreas:0xe1b07f, stomach:0xd28f78, 'small-intestine':0xd6907f, 'large-intestine':0xc98a72, esophagus:0xc77a70, tongue:0xc8606a, pharynx:0xc27470, 'salivary-glands':0xd6a184}[nom]||0xc97a62;
    return P({color:c, roughness:0.42, clearcoat:0.55, clearcoatRoughness:0.3}); }
  const c={spleen:0x5c1828, thyroid:0x9c3537, thymus:0xd9b49a, 'pituitary-gland':0xc98a80, 'pineal-gland':0xc98a80}[nom.replace(/-(left|right)$/,'')]||(/eye/.test(nom)?0xf3f1ea:/adrenal/.test(nom)?0xd9a03c:0x9a4050);
  return P({color:c, roughness:/eye/.test(nom)?0.15:0.45, clearcoat:0.6});
}

// ---------- scène ----------
const el=document.getElementById('scene');
const rendu=new THREE.WebGLRenderer({antialias:true, alpha:true}); rendu.setPixelRatio(Math.min(devicePixelRatio || 1, matchMedia('(max-width:700px)').matches ? 1.75 : 3)); rendu.setSize(innerWidth,innerHeight);
reglerRenduHauteQualite(rendu, { exposition:1.05, mobile:matchMedia('(max-width:700px)').matches });
rendu.outputColorSpace=THREE.SRGBColorSpace; rendu.toneMapping=THREE.ACESFilmicToneMapping; rendu.toneMappingExposure=1.05;
rendu.shadowMap.enabled=true; rendu.shadowMap.type=THREE.PCFSoftShadowMap; el.appendChild(rendu.domElement);
const etiquettes=new CSS2DRenderer(); etiquettes.setSize(innerWidth,innerHeight); Object.assign(etiquettes.domElement.style,{position:'fixed',inset:'0',pointerEvents:'none',zIndex:2}); document.body.appendChild(etiquettes.domElement);
const scene=new THREE.Scene();
const pmrem=new THREE.PMREMGenerator(rendu); scene.environment=pmrem.fromScene(new RoomEnvironment(rendu),0.04).texture; eclairagePhoto(rendu, scene, 'studio', { intensite:0.75 });   // v15.53 : reflets d’une vraie photo à 360° (CC0) scene.environmentIntensity=0.85;
const cle=new THREE.DirectionalLight(0xfff2e6,2.2); cle.position.set(1.6,3.2,2.6); cle.castShadow=true; cle.shadow.mapSize.set(2048,2048);
Object.assign(cle.shadow.camera,{left:-1.2,right:1.2,top:2.4,bottom:-0.2,near:0.5,far:8}); cle.shadow.bias=-0.0004; cle.shadow.normalBias=0.02; scene.add(cle);
const contre=new THREE.DirectionalLight(0x9ec2ff,1.1); contre.position.set(-2.2,2,-2.6); scene.add(contre);
scene.add(new THREE.HemisphereLight(0xdfe8ff,0x2a2018,0.35));
const liseré=new THREE.DirectionalLight(0xffd2b0,1.3); liseré.position.set(0.4,2.4,-3.2); scene.add(liseré);   // v14.24 : liseré chaud qui détache la silhouette
const sol=new THREE.Mesh(new THREE.CircleGeometry(1.6,64), new THREE.ShadowMaterial({opacity:0.35})); sol.rotation.x=-Math.PI/2; sol.receiveShadow=true; sol.visible=false; scene.add(sol);   // v14.20 : sol masqué (l’occlusion le noircissait sur le fond de scène)
const cam=new THREE.PerspectiveCamera(30,innerWidth/innerHeight,0.01,30);
const ctl=new OrbitControls(cam, rendu.domElement); ctl.enableDamping=true; ctl.dampingFactor=0.08; ctl.minDistance=0.15; ctl.maxDistance=7;
const composeur=new EffectComposer(rendu, new THREE.WebGLRenderTarget(innerWidth*rendu.getPixelRatio(), innerHeight*rendu.getPixelRatio(), {type:THREE.HalfFloatType, samples:4}));   // v14.38 : MSAA ×4, contours nets
composeur.addPass(new RenderPass(scene,cam));
const ao=new GTAOPass(scene,cam,innerWidth,innerHeight); ao.updateGtaoMaterial({radius:0.06, distanceExponent:1.5, thickness:1, scale:1}); ao.blendIntensity=0.9; aoDemiDefinition(ao); composeur.addPass(ao);
composeur.addPass(new SMAAPass(innerWidth*rendu.getPixelRatio(), innerHeight*rendu.getPixelRatio()));   // anticrénelage après les effets
composeur.addPass(new OutputPass());
// v14.24 : étalonnage cinéma — léger contraste, couleurs plus riches, vignettage doux (l’alpha est conservé)
const etal=new ShaderPass({ uniforms:{ tDiffuse:{value:null}, uForce:{value:1} }, vertexShader:'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader:`uniform sampler2D tDiffuse; uniform float uForce; varying vec2 vUv;
  void main(){ vec4 c=texture2D(tDiffuse,vUv); vec3 x=c.rgb; float l=dot(x,vec3(0.299,0.587,0.114));
    x=mix(vec3(l),x,1.0+0.06*uForce); x=mix(x,x*x*(3.0-2.0*x),0.18*uForce);
    float v=smoothstep(0.95,0.25,length(vUv-0.5)*1.25); x*=mix(1.0,0.82+0.18*v,uForce); gl_FragColor=vec4(x,c.a); }` });
composeur.addPass(etal);
let hq=!matchMedia('(max-width:700px)').matches; document.getElementById('hq').checked=hq; rendu.shadowMap.enabled=hq; if(!hq) rendu.setPixelRatio(Math.min(devicePixelRatio,1.5));   // téléphone : rendu allégé par défaut
document.getElementById('hq').onchange=e=>{ hq=e.target.checked; rendu.shadowMap.enabled=hq; if(!hq) document.getElementById('ultra').checked=false; majRatio(); scene.traverse(o=>{ if(o.material) o.material.needsUpdate=true; }); };
function ombres(t){ if(cle.shadow.mapSize.x===t) return; cle.shadow.mapSize.set(t,t); if(cle.shadow.map){ cle.shadow.map.dispose(); cle.shadow.map=null; } }
document.getElementById('tissu').onchange=e=>{ U.uTissu.value=e.target.checked?1:0; };
document.getElementById('ultra').onchange=e=>{ if(e.target.checked && !hq){ const h=document.getElementById('hq'); h.checked=true; h.onchange({target:h}); } ombres(e.target.checked?4096:2048); rendu.toneMappingExposure=rendu.toneMappingExposure; majRatio(); };
let fondCap=null; function fondCapture(){ if(fondCap) return fondCap; const c=document.createElement('canvas'); c.width=1024; c.height=576; const x=c.getContext('2d'), g=x.createRadialGradient(512,202,0,512,202,620);
  g.addColorStop(0,'#24304f'); g.addColorStop(0.55,'#111829'); g.addColorStop(1,'#090d18'); x.fillStyle=g; x.fillRect(0,0,1024,576); fondCap=new THREE.CanvasTexture(c); fondCap.colorSpace=THREE.SRGBColorSpace; return fondCap; }
document.getElementById('capture').onclick=()=>{ const W=3840, H=2160, r0=rendu.getPixelRatio(), a0=cam.aspect; ombres(4096); scene.background=fondCapture(); 
  rendu.setPixelRatio(1); composeur.setPixelRatio(1); rendu.setSize(W,H,false); composeur.setSize(W,H); cam.aspect=W/H; cam.updateProjectionMatrix();
  if(hq) composeur.render(); else rendu.render(scene,cam);
  rendu.domElement.toBlob(b=>{ if(!b) return; const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download='atlas-anatomique-4k.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); }, 'image/png');
  scene.background=null; cam.aspect=a0; cam.updateProjectionMatrix(); if(!document.getElementById('ultra').checked) ombres(2048); rendu.setPixelRatio(r0); composeur.setPixelRatio(r0); rendu.setSize(innerWidth,innerHeight); composeur.setSize(innerWidth,innerHeight); };
function ratio(){ return document.getElementById('ultra').checked ? Math.min(3, Math.max(devicePixelRatio, 3840/innerWidth)) : Math.min(autoR, hq ? Math.min(devicePixelRatio || 1, matchMedia('(max-width:700px)').matches ? 1.75 : 3) : Math.min(devicePixelRatio,1.5)); }
// v14.46 : qualité adaptative — si l’appareil peine, la définition baisse d’un cran ; au plus bas, l’occlusion ambiante s’éteint (sauf « ultra » et capture 4K)
let autoR=Infinity; const qa=qualiteAuto({ max:rendu.getPixelRatio(), min:matchMedia('(max-width:700px)').matches?0.75:1, lire:()=>rendu.getPixelRatio(), ecrire:r=>{ autoR=r; majRatio(); }, actif:()=>!document.getElementById('ultra').checked, surBas:()=>{ ao.enabled=false; } });
function majRatio(){ const r=ratio(); rendu.setPixelRatio(r); composeur.setPixelRatio(r); rendu.setSize(innerWidth,innerHeight); composeur.setSize(innerWidth,innerHeight); }
addEventListener('resize',()=>{ cam.aspect=innerWidth/innerHeight; cam.updateProjectionMatrix(); majRatio(); etiquettes.setSize(innerWidth,innerHeight); });

// animation douce de caméra
let anim=null;
function allerA(cible, pos, duree=900){ anim={t0:performance.now(), d:duree, c0:ctl.target.clone(), p0:cam.position.clone(), c1:cible.clone(), p1:pos.clone()}; }
function vue(az, dist=3.7, cible=new THREE.Vector3(0,0.95,0), haut=1.2){ allerA(cible, new THREE.Vector3(cible.x+Math.sin(az)*dist, haut, cible.z+Math.cos(az)*dist)); }
function placer(az, dist=3.7){ ctl.target.set(0,0.95,0); cam.position.set(Math.sin(az)*dist,1.2,Math.cos(az)*dist); ctl.update(); }
placer(0.3);

// ---------- chargement ----------
const groupes={}, meshes=[], parNom={};
// v14.28 : bouche les trous des maillages (bords ouverts : estomac, cœur, poumons, yeux…) avec des couvercles calculés hors ligne
function boucher(o){ const T=(window.ANATOMIE_TROUS||{})[o.name]; if(!T) return; const g=o.geometry, n0=g.attributes.position.count, K=3;
  let ajout=0, tri=0; for(const b of T){ ajout+=b.length*(K+1)+1; tri+=b.length*(2*K+1); }
  const GET=['getX','getY','getZ','getW'], neuf={};
  for(const k in g.attributes){ const a=g.attributes[k], t=a.itemSize, arr=new Float32Array((n0+ajout)*t); for(let i=0;i<n0;i++) for(let c=0;c<t;c++) arr[i*t+c]=a[GET[c]](i); neuf[k]={arr,t}; }   // attributs souvent entrelacés et quantifiés : copie en flottants
  const old=g.index ? Array.from(g.index.array) : Array.from({length:n0},(_, i)=>i), idx=new Uint32Array(old.length+tri*3); idx.set(old); let ni=old.length, nv=n0;
  const pos=neuf.position.arr, nor=neuf.normal&&neuf.normal.arr, v=new THREE.Vector3(), w=new THREE.Vector3(), N=new THREE.Vector3(), C=new THREE.Vector3();
  const copie=(src,dst)=>{ for(const k in neuf){ const {arr,t}=neuf[k]; for(let c=0;c<t;c++) arr[dst*t+c]=arr[src*t+c]; } };
  const capS=[];
  for(const b of T){ N.set(0,0,0); C.set(0,0,0); const L=b.length;
    for(let i=0;i<L;i++){ v.fromArray(pos,b[i]*3); w.fromArray(pos,b[(i+1)%L]*3); N.x+=(v.y-w.y)*(v.z+w.z); N.y+=(v.z-w.z)*(v.x+w.x); N.z+=(v.x-w.x)*(v.y+w.y); C.add(v); }
    C.divideScalar(L); N.normalize().negate(); let r=0; for(const q of b){ v.fromArray(pos,q*3); r+=v.distanceTo(C); } r/=L; const h=r*0.28;   // couvercle légèrement bombé
    const anneau=[]; for(let k=0;k<=K;k++){ const f=1-k/(K+1), z=h*(1-f*f), rg=[];
      for(let i=0;i<L;i++){ copie(b[i],nv); v.fromArray(pos,b[i]*3); v.sub(C).multiplyScalar(f).add(C).addScaledVector(N,z); v.toArray(pos,nv*3); rg.push(nv); capS.push(nv); nv++; } anneau.push(rg); }
    copie(b[0],nv); v.copy(C).addScaledVector(N,h); v.toArray(pos,nv*3); const c=nv++; capS.push(c);
    for(let k=0;k<K;k++) for(let i=0;i<L;i++){ const j=(i+1)%L, u=anneau[k][i], vv=anneau[k][j], u2=anneau[k+1][i], v2=anneau[k+1][j];
      idx[ni++]=vv; idx[ni++]=u; idx[ni++]=u2; idx[ni++]=vv; idx[ni++]=u2; idx[ni++]=v2; }
    for(let i=0;i<L;i++){ idx[ni++]=anneau[K][(i+1)%L]; idx[ni++]=anneau[K][i]; idx[ni++]=c; } }
  if(nor){ for(const q of capS) nor[q*3]=nor[q*3+1]=nor[q*3+2]=0; const a=new THREE.Vector3(), bb=new THREE.Vector3(), cc=new THREE.Vector3(), f=new THREE.Vector3(), cap=new Set(capS);
    for(let t=old.length;t<ni;t+=3){ a.fromArray(pos,idx[t]*3); bb.fromArray(pos,idx[t+1]*3); cc.fromArray(pos,idx[t+2]*3); f.subVectors(cc,bb).cross(a.sub(bb));
      for(let e=0;e<3;e++){ const q=idx[t+e]; if(cap.has(q)){ nor[q*3]+=f.x; nor[q*3+1]+=f.y; nor[q*3+2]+=f.z; } } }
    for(const q of capS){ v.fromArray(nor,q*3).normalize(); v.toArray(nor,q*3); } }
  for(const k in neuf) g.setAttribute(k,new THREE.BufferAttribute(neuf[k].arr,neuf[k].t)); g.setIndex(new THREE.BufferAttribute(idx,1)); g.computeBoundingBox(); g.computeBoundingSphere(); }
const chargeur=new GLTFLoader(); chargeur.setMeshoptDecoder(MeshoptDecoder);
let nCharges=0; const txtCharge=document.querySelector('#chargement .note');
await Promise.all(Object.keys(SYS).map(s => fetch('assets/anatomie/'+s+'.glb').then(r=>{ if(!r.ok) throw new Error(s); return r.arrayBuffer(); }).then(buf => new Promise((ok,ko)=>{
  chargeur.parse(buf, '', g=>{
    g.scene.traverse(o=>{ if(o.isMesh){ if(!o.name) o.name=o.parent.name; o.material=materiau(s,o.name); o.castShadow=true; o.receiveShadow=true;
      o.userData={sys:s}; boucher(o); meshes.push(o); parNom[o.name]=o; }}); finitionModele3D(g.scene, rendu, { intensiteEnvironnement:1.0 });
    groupes[s]=g.scene; scene.add(g.scene); nCharges++; if(txtCharge) txtCharge.textContent=nCharges+' / 8 '+T('systèmes chargés'); ok(); }, ko); }))));
scene.updateMatrixWorld(true);
document.getElementById('chargement').remove();

// côté gauche du sujet : signe de x
const gaucheX = Math.sign(new THREE.Box3().setFromObject(parNom['clavicle-left']).getCenter(new THREE.Vector3()).x) || 1;
const peauMesh=parNom['skin'];
function boite(n){ return new THREE.Box3().setFromObject(parNom[n]); }
function centre(n){ return boite(n).getCenter(new THREE.Vector3()); }
// extrémité d'un os long : centroïde des sommets proches du haut ou du bas
function bout(n, haut){ const o=parNom[n], g=o.geometry, p=g.attributes.position, v=new THREE.Vector3(), b=boite(n), lim=haut? b.max.y-(b.max.y-b.min.y)*0.06 : b.min.y+(b.max.y-b.min.y)*0.06;
  const s=new THREE.Vector3(); let k=0; for(let i=0;i<p.count;i+=3){ v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld); if(haut? v.y>lim : v.y<lim){ s.add(v); k++; } } return k? s.divideScalar(k) : b.getCenter(new THREE.Vector3()); }
function aHauteur(n, frac){ const o=parNom[n], p=o.geometry.attributes.position, v=new THREE.Vector3(), b=boite(n), y=b.min.y+(b.max.y-b.min.y)*frac, e=(b.max.y-b.min.y)*0.04;
  const s=new THREE.Vector3(); let k=0; for(let i=0;i<p.count;i+=2){ v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld); if(Math.abs(v.y-y)<e){ s.add(v); k++; } } return k? s.divideScalar(k) : b.getCenter(new THREE.Vector3()); }
// projette un point interne sur la peau, en venant de la direction donnée
const rayP=new THREE.Raycaster();
function surPeau(pt, dir){ const d=dir.clone().normalize(); rayP.set(pt.clone().add(d.clone().multiplyScalar(0.5)), d.clone().negate());
  const h=rayP.intersectObject(peauMesh,false); if(!h.length) return pt.clone(); let best=h[0]; for(const x of h) if(x.point.distanceTo(pt)<best.point.distanceTo(pt)) best=x; return best.point.clone().add(d.multiplyScalar(0.002)); }
const AV=new THREE.Vector3(0,0,1), AR=new THREE.Vector3(0,0,-1);
const lat=(cote)=>new THREE.Vector3(cote==='left'?gaucheX:-gaucheX,0,0);

// v14.46 : vraie veine superficielle du pli du coude — on cherche, dans le maillage des veines du membre supérieur, le point le plus
// en avant (sous la peau) au niveau du pli, puis la direction locale de la veine (axe principal des points voisins, orienté vers l’épaule)
const veineCoude={};
// v14.50 : on vise comme la caméra — des rayons tirés d’avant en arrière autour du pli du coude ; le premier vaisseau touché est la veine
// qu’on voit. Le centre et l’axe sont calculés sur CE vaisseau seulement (morceau de maillage relié au point touché), sans mélanger les voisins.
function pointVeineCoude(c){ if(veineCoude[c]) return veineCoude[c];
  const coude=bout('humerus-'+c,false).add(new THREE.Vector3(0,-0.015,0)), poignet=bout('radius-'+c,false), axe=coude.clone().sub(poignet).normalize(), o=parNom['veins-of-'+c+'-upper-limb'];
  let res={p:coude, d:axe, trouve:false}; if(!o) return veineCoude[c]=res;
  o.updateMatrixWorld(true); const lat=new THREE.Vector3().crossVectors(axe, AV).normalize(), rc=new THREE.Raycaster(), touches=[];
  for(let i=-6;i<=6;i++) for(let j=-4;j<=8;j++){ const dep=coude.clone().add(lat.clone().multiplyScalar(i*0.004)).add(axe.clone().multiplyScalar(j*0.005)).add(AV.clone().multiplyScalar(0.3));
    rc.set(dep, AV.clone().negate()); const hs=rc.intersectObject(o,false), h=hs[0]; if(!h) continue;
    const dia=hs[1] && hs[1].distance-h.distance<0.02 ? hs[1].distance-h.distance : 0; touches.push({h, dia, e:Math.hypot(i*0.004, j*0.005)}); }   // diamètre : entrée et sortie du rayon dans le même tube
  if(!touches.length) return veineCoude[c]=res;
    const note=t=>t.h.point.dot(AV)+4*t.dia-0.4*t.e; touches.sort((a,b)=>note(b)-note(a)); const h=touches[0].h;   // v14.50 : la veine la plus grosse et la plus en avant, comme la veine médiane du coude
  // morceau de maillage relié au triangle touché (sommets soudés par position)
  const P=o.geometry.attributes.position, I=o.geometry.index, v=new THREE.Vector3(), W=[];
  for(let i=0;i<P.count;i++){ v.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld); W.push(v.distanceTo(h.point)<0.03 ? v.clone() : null); }
  const par=W.map((_,i)=>i), f=i=>{ while(par[i]!==i){ par[i]=par[par[i]]; i=par[i]; } return i; }, cle={};
  W.forEach((p,i)=>{ if(!p) return; const k=Math.round(p.x*2e4)+','+Math.round(p.y*2e4)+','+Math.round(p.z*2e4); if(cle[k]!==undefined) par[f(i)]=f(cle[k]); else cle[k]=i; });
  const tri=k=>I ? I.getX(k) : k, n=I ? I.count : P.count;
  for(let t=0;t<n;t+=3){ const a=tri(t), b=tri(t+1), d=tri(t+2); if(W[a] && W[b] && W[d]){ par[f(b)]=f(a); par[f(d)]=f(a); } }
  const racine=f(tri(h.faceIndex*3)), pts=W.filter((p,i)=>p && f(i)===racine);
  if(pts.length<6) return veineCoude[c]=res;
  let d=axe.clone(); const m=new THREE.Vector3(); pts.forEach(p=>m.add(p)); m.divideScalar(pts.length);
  for(let it=0;it<12;it++){ const s=new THREE.Vector3(); for(const p of pts){ const q=p.clone().sub(m); s.add(q.multiplyScalar(q.dot(d))); } if(s.lengthSq()<1e-12) break; d=s.normalize(); }
  if(d.dot(axe)<0) d.negate(); if(Math.abs(d.dot(axe))<0.35) d=axe.clone();   // veine trop transversale : on garde l’axe du bras
  // centre du tube à hauteur du point touché : moyenne des sommets du même vaisseau dans une tranche de 4 mm
  const centre=new THREE.Vector3(); let nb=0; for(const p of pts) if(Math.abs(p.clone().sub(h.point).dot(d))<0.004){ centre.add(p); nb++; }
  res={p:nb>=3 ? centre.divideScalar(nb) : h.point.clone(), d, trouve:true, surface:h.point.clone()};
  return veineCoude[c]=res; }

// ---------- repères cliniques ----------
function R(cote){ return T(cote==='left'?'gauche':'droit'); }
function calculRepères(){
  const L={perfuser:[], pouls:[], coeur:[], injection:[]};
  for(const c of ['left','right']){
    const hum=bout('humerus-'+c,false), rad0=bout('radius-'+c,false), radM=aHauteur('radius-'+c,0.5), ulnM=aHauteur('ulna-'+c,0.5), main=centre('bones-of-'+c+'-hand');
    const coude=hum.clone().add(new THREE.Vector3(0,-0.015,0));
    L.perfuser.push({pos:surPeau(pointVeineCoude(c).p,AV), nom:T('Veine médiane du coude')+' ('+R(c)+')', coul:'#4f8cff', cle:'mediane'});
    L.perfuser.push({pos:surPeau(radM.clone().add(lat(c).multiplyScalar(0.008)), AV.clone().add(lat(c).multiplyScalar(0.6))), nom:T('Veine céphalique, avant-bras')+' ('+R(c)+')', coul:'#4f8cff', cle:'cephalique'});
    L.perfuser.push({pos:surPeau(ulnM, AV.clone().add(lat(c).multiplyScalar(-0.6))), nom:T('Veine basilique, avant-bras')+' ('+R(c)+')', coul:'#4f8cff', cle:'basilique'});
    L.perfuser.push({pos:surPeau(main, AR), nom:T('Veines du dos de la main')+' ('+R(c)+')', coul:'#4f8cff', cle:'main'});
    L.pouls.push({pos:surPeau(rad0.clone().add(new THREE.Vector3(0,0.025,0)), AV), nom:T('Pouls radial')+' ('+R(c)+')', coul:'#ff5a6a', cle:'radial'});
    L.pouls.push({pos:surPeau(hum.clone().add(lat(c).multiplyScalar(-0.02)).add(new THREE.Vector3(0,0.01,0)), AV.clone().add(lat(c).multiplyScalar(-0.4))), nom:T('Pouls huméral, pli du coude')+' ('+R(c)+')', coul:'#ff5a6a', cle:'humeral'});
    L.pouls.push({pos:surPeau(bout('femur-'+c,true).add(new THREE.Vector3(0,-0.03,0)).add(lat(c).multiplyScalar(-0.03)), AV), nom:T('Pouls fémoral')+' ('+R(c)+')', coul:'#ff5a6a', cle:'femoral'});
    L.pouls.push({pos:surPeau(bout('femur-'+c,false).add(new THREE.Vector3(0,0.02,0)), AR), nom:T('Pouls poplité')+' ('+R(c)+')', coul:'#ff5a6a', cle:'poplite'});
    const pied=boite('bones-of-'+c+'-foot'), dp=new THREE.Vector3((pied.min.x+pied.max.x)/2, pied.max.y, pied.min.z+(pied.max.z-pied.min.z)*0.6);
    L.pouls.push({pos:surPeau(dp, new THREE.Vector3(0,1,0.35)), nom:T('Pouls pédieux')+' ('+R(c)+')', coul:'#ff5a6a', cle:'pedieux'});
    L.pouls.push({pos:surPeau(bout('tibia-'+c,false).add(new THREE.Vector3(0,0.01,-0.015)), AR.clone().add(lat(c).multiplyScalar(-0.8))), nom:T('Pouls tibial postérieur')+' ('+R(c)+')', coul:'#ff5a6a', cle:'tibial'});
    const lar=centre('larynx'); L.pouls.push({pos:surPeau(lar.clone().add(lat(c).multiplyScalar(0.03)), AV.clone().add(lat(c).multiplyScalar(0.5))), nom:T('Pouls carotidien')+' ('+R(c)+')', coul:'#ff5a6a', cle:'carotidien'});
    L.injection.push({pos:surPeau(aHauteur('deltoid-'+c,0.62), lat(c).add(new THREE.Vector3(0,0,0.15))), nom:T('Deltoïde')+' ('+R(c)+')', coul:'#2ed3a3', cle:'deltoide'});
    const hb=boite('hip-bone-'+c); L.injection.push({pos:surPeau(new THREE.Vector3(c==='left'?hb.max.x*0+ (gaucheX>0?hb.max.x:hb.min.x) : (gaucheX>0?hb.min.x:hb.max.x), hb.min.y+(hb.max.y-hb.min.y)*0.72, (hb.min.z+hb.max.z)/2), lat(c)), nom:T('Ventro-glutéal, moyen fessier')+' ('+R(c)+')', coul:'#2ed3a3', cle:'ventrogluteal'});
    const fm=aHauteur('femur-'+c,0.5); L.injection.push({pos:surPeau(fm, lat(c).add(new THREE.Vector3(0,0,0.25))), nom:T('Vaste latéral, cuisse')+' ('+R(c)+')', coul:'#2ed3a3', cle:'vastelateral'});
  }
  const st=boite('sternum'), h=st.max.y-st.min.y, cx=(st.min.x+st.max.x)/2, z=st.max.z, w=(st.max.x-st.min.x)/2+0.012;
  const midClav=centre('clavicle-left').x;
  L.coeur.push({pos:surPeau(new THREE.Vector3(cx-gaucheX*w, st.max.y-h*0.27, z-0.01), AV), nom:T('Foyer aortique'), coul:'#ffb84d', cle:'aortique'});
  L.coeur.push({pos:surPeau(new THREE.Vector3(cx+gaucheX*w, st.max.y-h*0.27, z-0.01), AV), nom:T('Foyer pulmonaire'), coul:'#ffb84d', cle:'pulmonaire'});
  L.coeur.push({pos:surPeau(new THREE.Vector3(cx+gaucheX*w*0.6, st.min.y+h*0.12, z-0.01), AV), nom:T('Foyer tricuspide'), coul:'#ffb84d', cle:'tricuspide'});
  L.coeur.push({pos:surPeau(new THREE.Vector3(midClav, st.min.y+h*0.05, z-0.03), AV), nom:T('Foyer mitral (pointe)'), coul:'#ffb84d', cle:'mitral'});
  return L;
}
const REPERES=calculRepères();
const FICHES = D.fiches;
const objRep=[];
function viderRepères(){ for(const o of objRep){ o.parent.remove(o); o.element.remove(); } objRep.length=0; }
function poserRepères(liste){ viderRepères(); for(const r of liste){ const d=document.createElement('div'); d.className='repere'; d.style.color=r.coul; d.innerHTML=`<span class="pt"></span><span class="lb">${r.nom}</span>`;
  d.addEventListener('pointerup',e=>{ e.stopPropagation(); ficheRepère(r); }); const o=new CSS2DObject(d); o.position.copy(r.pos); scene.add(o); objRep.push(o); } }
const info=document.getElementById('info'), infoCorps=document.getElementById('info-corps');
document.getElementById('info-x').onclick=()=>{ info.style.display='none'; if(selection){ eteindre(selection); selection=null; } };
document.getElementById('info-plier').onclick=()=>{ info.classList.toggle('plie'); document.getElementById('info-plier').textContent=info.classList.contains('plie')?'▴':'▾'; };
new MutationObserver(()=>{ info.classList.remove('plie'); document.getElementById('info-plier').textContent='▾'; }).observe(infoCorps,{childList:true});
const MOBILE=matchMedia('(max-width:700px)').matches, panneau=document.getElementById('panneau');
if(MOBILE) panneau.classList.add('replie');
document.getElementById('options').onclick=e=>{ const r=panneau.classList.toggle('replie'); e.target.setAttribute('aria-expanded', String(!r)); e.target.textContent=T(r?'⚙️ Options et systèmes':'✕ Fermer les options'); };
// v15.95 : le menu du haut se réduit à un onglet (bouton « Réduire », ou dès qu’on touche la scène sur téléphone) ; toucher l’onglet le fait réapparaître.
const btnOuvrir=document.getElementById('panneau-ouvrir');
function menuMini(m){ panneau.classList.toggle('mini', m); document.body.classList.toggle('panneau-mini', m); btnOuvrir.setAttribute('aria-expanded', String(!m)); if(!m) panneau.scrollTop=0; }
document.getElementById('panneau-reduire').onclick=()=>menuMini(true);
btnOuvrir.onclick=()=>menuMini(false);
document.getElementById('scene').addEventListener('pointerdown',()=>{ if(MOBILE && !panneau.classList.contains('mini')) menuMini(true); });
function ficheRepère(r){ const f=FICHES[r.cle]||{}; info.style.display='block';
  infoCorps.innerHTML=`<b class="nom">${r.nom}</b><span class="sys">${f.cat||''}</span>${f.txt?`<p>${f.txt}</p>`:''}${f.pts?`<ul>${f.pts.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}<button class="btn" id="zr">${T('🔍 Zoomer')}</button> <button class="btn" id="fe">${T('Fermer')}</button>`;
  document.getElementById('zr').onclick=()=>{ const n=r.pos.clone(), dir=cam.position.clone().sub(ctl.target).normalize(); allerA(n, n.clone().add(dir.multiplyScalar(0.55))); };
  document.getElementById('fe').onclick=()=>info.style.display='none'; }

// ---------- systèmes, peau ----------
const blocSys=document.getElementById('systemes');
for(const [s,v] of Object.entries(SYS)){ const lab=document.createElement('label'); lab.className='sys'; lab.innerHTML=`<input type="checkbox" data-s="${s}" checked> <i style="background:#${v.coul.toString(16).padStart(6,'0')}"></i> ${v.nom}`; blocSys.appendChild(lab); }
const curseurPeau=document.getElementById('peau');
let corpsMasque=()=>false;   // v14.79 : vrai quand un organe est sorti du corps (défini plus bas avec l’atelier)
function appliquer(){ const peauOn=blocSys.querySelector('[data-s="integumentary"]').checked, opaque=peauOn && curseurPeau.value>=95;
  for(const s in groupes){ const c=blocSys.querySelector(`[data-s="${s}"]`).checked; groupes[s].visible = s==='integumentary' ? c : (c && !opaque); }
  if(corpsMasque()) for(const s in groupes) groupes[s].visible=false; }   // v14.79 : cocher Peau ou un autre système ne fait plus réapparaître le corps autour de l’organe sorti
blocSys.addEventListener('change',e=>{ if(e.target.dataset.s){ appliquer(); if(typeof majEtiquettes==='function') majEtiquettes(); } });
function montrer(liste){ for(const s in groupes) blocSys.querySelector(`[data-s="${s}"]`).checked=liste.includes(s); appliquer(); }
function opac(o, op){ o.material.transparent=op<1; o.material.opacity=op; o.material.depthWrite=op>=1; o.castShadow=op>=0.5; o.material.needsUpdate=true; }
function peau(op){ curseurPeau.value=Math.round(op*100); opac(peauMesh,op); appliquer(); }
curseurPeau.addEventListener('input',()=>peau(curseurPeau.value/100));
function transparent(s, op){ groupes[s].traverse(o=>{ if(o.isMesh) opac(o,op); }); }

// ---------- sélection ----------
const ray=new THREE.Raycaster(), souris=new THREE.Vector2(); let selection=null, depart=null;
function surligner(o, coul=0x2ed3a3, k=0.45){ if(selection&&selection!==o) eteindre(selection); selection=o; o.material.emissive=new THREE.Color(coul); o.material.emissiveIntensity=o===peauMesh?0.2:k; }
function eteindre(o){ o.material.emissive=new THREE.Color(0); }
function afficher(o){ if(o.userData.clone){ info.style.display='block'; infoCorps.innerHTML=`<b class="nom">${nomFr(o.name)}</b><span class="sys">${SYS[o.userData.sys].nom}</span>${INFO[base(o.name)]?`<p>${INFO[base(o.name)]}</p>`:''}`; return; } const i=INFO[base(o.name)]; info.style.display='block';
  infoCorps.innerHTML=`<b class="nom">${nomFr(o.name)}</b><span class="sys">${SYS[o.userData.sys].nom}</span>${i?`<p>${i}</p>`:''}<button class="btn" id="zr">${T('🔍 Zoomer dessus')}</button> <button class="btn" id="fe">${T('Fermer')}</button>`;
  document.getElementById('zr').onclick=()=>cadrer(o); document.getElementById('fe').onclick=()=>{ info.style.display='none'; if(selection){ eteindre(selection); selection=null; } }; }
function pointe(ev){ const r=rendu.domElement.getBoundingClientRect(); souris.set((ev.clientX-r.left)/r.width*2-1, -(ev.clientY-r.top)/r.height*2+1); ray.setFromCamera(souris,cam);
  const cibles=meshes.filter(m=>{ let p=m; while(p){ if(!p.visible) return false; p=p.parent; } return !(m.material.transparent && m.material.opacity<0.6); });
  const h=ray.intersectObjects(atelier? atelier.g.children.filter(o=>o.isMesh) : cibles,false).find(x=>!atelier || planAt.distanceToPoint(x.point)>=-1e-4); return h&&h.object; }
rendu.domElement.addEventListener('pointerdown',e=>depart=[e.clientX,e.clientY]);
rendu.domElement.addEventListener('pointerup',e=>{ if(!depart||Math.hypot(e.clientX-depart[0],e.clientY-depart[1])>6) return; const o=pointe(e); if(!o) return; if(mode==='quiz') return repondre(o); surligner(o); afficher(o); });
function cadrer(o, f=2.2){ const b=new THREE.Box3().setFromObject(o), c=b.getCenter(new THREE.Vector3()), t=b.getSize(new THREE.Vector3()).length(); const dir=cam.position.clone().sub(ctl.target).normalize(); allerA(c, c.clone().add(dir.multiplyScalar(Math.max(t*f,0.3)))); }

// ---------- modes ----------
let mode='explorer', bat=false;
const coeurMesh=parNom['heart']; let coeur;
{ const c=new THREE.Box3().setFromObject(coeurMesh).getCenter(new THREE.Vector3()); const pv=new THREE.Group(); coeurMesh.parent.add(pv); pv.position.copy(coeurMesh.parent.worldToLocal(c.clone())); pv.attach(coeurMesh); coeur=pv; }
const coeurBase=coeur.scale.clone(); U.uCoeur.value.copy(new THREE.Box3().setFromObject(coeurMesh).getCenter(new THREE.Vector3()));
if(parNom['spinal-cord']) U.uMoelle.value.copy(new THREE.Box3().setFromObject(parNom['spinal-cord']).getCenter(new THREE.Vector3()));
// pivots de respiration : les poumons se gonflent depuis l’apex, le diaphragme descend
function pivot(n, haut){ const m=parNom[n]; if(!m) return null; const b=new THREE.Box3().setFromObject(m), c=b.getCenter(new THREE.Vector3()); if(haut) c.y=b.max.y;
  const pv=new THREE.Group(); m.parent.add(pv); pv.position.copy(m.parent.worldToLocal(c.clone())); pv.attach(m); pv.userData={p0:pv.position.clone(), s0:pv.scale.clone()}; return pv; }
const RESP=['lung-left','lung-right','bronchi'].map(n=>pivot(n,true)).filter(Boolean), DIAPH=pivot('diaphragm',true);
const V={on:false, bpm:70, rpm:15, pr:0, pc:0};
function lueurs0(){ U.uAir.value=0; for(const n of ['lung-left','lung-right','heart']){ const o=parNom[n]; if(o){ o.material.emissive=new THREE.Color(0); o.material.emissiveIntensity=1; delete o.userData.lv; } } }
function repos(){ for(const pv of [...RESP, DIAPH].filter(Boolean)){ pv.position.copy(pv.userData.p0); pv.scale.copy(pv.userData.s0); } lueurs0(); }
function vivantPas(dt){ const lent=document.getElementById('viv-lent').checked?0.3:1; dt*=lent; const etat=[];
  V.pr=(V.pr+dt*V.rpm/60)%1; V.pc=(V.pc+dt*V.bpm/60)%1;
  if(document.getElementById('viv-resp').checked){ const ph=V.pr, b=ph<0.4 ? 0.5-0.5*Math.cos(ph/0.4*Math.PI) : 0.5+0.5*Math.cos((ph-0.4)/0.6*Math.PI);
    for(const pv of RESP){ const s=pv.userData.s0; pv.scale.set(s.x*(1+0.045*b), s.y*(1+0.085*b), s.z*(1+0.06*b)); }
    if(DIAPH){ DIAPH.position.copy(DIAPH.userData.p0); DIAPH.position.y-=0.022*b; const s=DIAPH.userData.s0; DIAPH.scale.set(s.x, s.y*(1-0.18*b), s.z); }
    U.uAir.value=0.9; U.uAirT.value += (ph<0.4 ? 1 : -0.67) * dt * 9;
    for(const n of ['lung-left','lung-right']){ const o=parNom[n]; if(o){ if(!o.userData.lv){ o.material.emissive=new THREE.Color(0x7fc8ff); o.userData.lv=1; } o.material.emissiveIntensity=0.02+0.07*b; } }
    etat.push(T(ph<0.4?'🫁 Inspiration : le diaphragme se contracte et descend, l’air entre':'🫁 Expiration : le diaphragme se relâche et remonte, l’air sort')); } else repos();
  if(document.getElementById('viv-bat').checked){ const ph=V.pc, k=ph<0.15?Math.sin(ph/0.15*Math.PI)*0.03:(ph<0.45?-Math.sin((ph-0.15)/0.3*Math.PI)*0.07:0); coeur.scale.setScalar(coeurBase.x*(1+k)); { const h=parNom['heart']; if(!h.userData.lv){ h.material.emissive=new THREE.Color(0xff2a2a); h.userData.lv=1; } h.material.emissiveIntensity=Math.max(0,-k)*3.2+Math.max(0,k)*2; }
    etat.push(T(ph<0.15?'🫀 Les oreillettes se contractent':(ph<0.45?'🫀 Systole : les ventricules se contractent et éjectent le sang':'🫀 Diastole : le cœur se relâche et se remplit'))); } else coeur.scale.copy(coeurBase);
  U.uFlux.value=document.getElementById('viv-sang').checked?1:0; U.uNerf.value=document.getElementById('viv-nerf').checked?1:0; U.uDigest.value=document.getElementById('viv-dig').checked?1:0;
  const txt=`<div class="vl1">${V.bpm} ${T('battements/min')} · ${V.rpm} ${T('respirations/min')}${lent<1?' · '+T('ralenti'):''}</div>`+etat.map(e=>'<div class="vl">'+e+'</div>').join('');   /* v14.31 : chaque ligne a une hauteur fixe, le panneau ne saute plus */ const el=document.getElementById('viv-etat'); if(el.innerHTML!==txt) el.innerHTML=txt; }
document.getElementById('viv-rythme').onchange=e=>{ const [b,r]=e.target.value.split('|').map(Number); V.bpm=b; V.rpm=r; };
const MODES = D.modes;
const MALADIES = D.maladies;
const ORGANES = D.organes;
const CHAPITRES = D.chapitres;
const legende=document.getElementById('legende'), avert=document.getElementById('avert');
function choisirMode(m){ lever();
  mode=m; document.querySelectorAll('.onglets button').forEach(b=>b.classList.toggle('actif',b.dataset.mode===m));
  const M=MODES[m]; document.getElementById('texte-mode').textContent=M.txt; avert.style.display=M.avert?'block':'none'; avert.textContent=M.avert||'';
  document.getElementById('bloc-quiz').style.display=m==='quiz'?'block':'none'; document.getElementById('bloc-organes').style.display=m==='organes'?'flex':'none'; document.getElementById('bloc-chap').style.display=m==='chapitres'?'block':'none'; document.getElementById('bloc-maladies').style.display=m==='maladies'?'flex':'none'; document.getElementById('bloc-vivant').style.display=m==='vivant'?'block':'none'; if(V.on){ V.on=false; repos(); U.uFlux.value=document.getElementById('flux').checked?1:0; U.uNerf.value=0; U.uDigest.value=0; } document.getElementById('bloc-gestes').style.display=m==='gestes'?'block':'none'; document.getElementById('bloc-atelier').style.display=m==='atelier'?'block':'none'; arreterGeste(); retirerMaladie(); fermerAtelier(); document.getElementById('bloc-coeur').style.display=m==='coeur'?'block':'none';
  info.style.display='none'; if(selection){ eteindre(selection); selection=null; }
  meshes.forEach(o=>{ o.material.emissive=new THREE.Color(0); opac(o,1); o.visible=true; }); bat=false; coeur.scale.copy(coeurBase); viderRepères(); legende.innerHTML='';
  if(m==='explorer'){ montrer(['integumentary','skeletal','cardiovascular','nervous','respiratory','digestive','other']); peau(0.3); vue(0.3); }
  if(m==='perfuser'){ montrer(['integumentary','skeletal','cardiovascular']); peau(0.55); transparent('skeletal',0.5); poserRepères(REPERES.perfuser);
    const bras=centre('radius-left'); allerA(bras.clone().add(new THREE.Vector3(0,0.12,0)), bras.clone().add(new THREE.Vector3(gaucheX*0.55,0.35,1.25))); }
  if(m==='pouls'){ montrer(['integumentary','skeletal','cardiovascular']); peau(0.5); transparent('skeletal',0.45); poserRepères(REPERES.pouls); vue(0.15,3.9); }
  if(m==='coeur'){ montrer(['integumentary','skeletal','cardiovascular','respiratory']); peau(0.15); transparent('skeletal',0.35); transparent('respiratory',0.22);
    bat=true; document.getElementById('bat').textContent=T('⏸ Arrêter le battement'); poserRepères(REPERES.coeur); const c=centre('heart'); allerA(c.clone().add(new THREE.Vector3(0,0.03,0)), c.clone().add(new THREE.Vector3(0.18,0.1,0.9))); }
  if(m==='injection'){ montrer(['integumentary','muscular','skeletal']); peau(0.3); poserRepères(REPERES.injection); vue(0.9,3.4);
    for(const n of ['deltoid-left','deltoid-right','gluteus-medius-left','gluteus-medius-right','quadriceps-femoris-left','quadriceps-femoris-right']){ const o=parNom[n]; o.material.emissive=new THREE.Color(0x1fd09a); o.material.emissiveIntensity=0.35; }
    for(const n of ['gluteus-maximus-left','gluteus-maximus-right']){ const o=parNom[n]; o.material.emissive=new THREE.Color(0x802020); o.material.emissiveIntensity=0.25; } }
  if(m==='organes'){ montrer(Object.keys(SYS).filter(s=>s!=='integumentary'&&s!=='muscular')); vue(0.3); organe(ORGANES[0][0]); }
  if(m==='atelier'){ sortir('coeur'); }
  if(m==='vivant'){ montrer(['skeletal','cardiovascular','respiratory','digestive','nervous']); peau(0); transparent('skeletal',0.18); { const dm=parNom['diaphragm']; if(dm && dm.userData.sys==='muscular'){ groupes.muscular.visible=true; groupes.muscular.traverse(o=>{ if(o.isMesh) o.visible=(o===dm); }); } } V.on=true; const c=centre('heart'); allerA(c.clone().add(new THREE.Vector3(0,-0.06,0)), c.clone().add(new THREE.Vector3(0.35,0.12,1.25)), 1100); }
  if(m==='maladies'){ maladie(0); }
  if(m==='gestes'){ geste('catheter'); }
  if(m==='chapitres'){ chapitre(+document.getElementById('chap').value||0); }
  if(m==='quiz'){ montrer(['skeletal','cardiovascular','respiratory','digestive','nervous','other']); vue(0); score=[0,0]; question(); }
  setTimeout(majEtiquettes,50);
  if(M.leg) for(const [c,t] of M.leg){ const d=document.createElement('div'); d.innerHTML=`<i style="background:${c}"></i><span>${t}</span>`; legende.appendChild(d); }
}
document.querySelectorAll('.onglets button').forEach(b=>b.onclick=()=>choisirMode(b.dataset.mode));
document.getElementById('bat').onclick=e=>{ bat=!bat; e.target.textContent=T(bat?'⏸ Arrêter le battement':'▶ Faire battre'); if(!bat) coeur.scale.copy(coeurBase); };
document.getElementById('coro').onclick=()=>{ const c=parNom['coronary-arteries']; surligner(c,0x2ed3a3,0.7); afficher(c); };
document.getElementById('face').onclick=()=>vue(0); document.getElementById('dos').onclick=()=>vue(Math.PI); document.getElementById('profil').onclick=()=>vue(Math.PI/2); document.getElementById('reinit').onclick=()=>choisirMode(mode);


// ---------- isoler des structures ----------
// v14.82 : « os » = opacité du reste du squelette (un chapitre sur l’appareil locomoteur garde le squelette entier lisible) ;
// « fantome » s’applique aux autres structures (les muscles très transparents ne s’empilent plus en une masse rouge opaque).
function isoler(noms, fantome=0.07, os=null){ const set=new Set(noms.filter(n=>parNom[n]));
  meshes.forEach(o=>{ if(o===peauMesh) return; if(set.has(o.name)){ o.visible=true; opac(o,1); o.material.emissive=new THREE.Color(0x2ed3a3); o.material.emissiveIntensity=0.035; } else { o.material.emissive=new THREE.Color(0); if(o.userData.sys==='skeletal' || fantome>0.1 || os!==null){ o.visible=true; opac(o,o.userData.sys==='skeletal'?(os!==null?os:Math.min(fantome,0.06)):fantome); } else o.visible=false; } });
  if(!set.size) return; const b=new THREE.Box3(); set.forEach(n=>b.expandByObject(parNom[n])); const c=b.getCenter(new THREE.Vector3()), t=b.getSize(new THREE.Vector3()).length();
  const dir=cam.position.clone().sub(ctl.target); dir.y=0; if(dir.length()<1e-3) dir.set(0,0,1); dir.normalize().multiplyScalar(Math.max(t*2.3,0.35)); allerA(c, c.clone().add(dir).add(new THREE.Vector3(0,t*0.25,0))); }
const blocOrg=document.getElementById('bloc-organes');
for(const [n,lib] of ORGANES){ const b=document.createElement('button'); b.className='btn'; b.textContent=lib; b.dataset.o=n; b.onclick=()=>organe(n); blocOrg.appendChild(b); }
function organe(n){ blocOrg.querySelectorAll('.btn').forEach(b=>b.classList.toggle('actif',b.dataset.o===n)); const [,lib,f]=ORGANES.find(x=>x[0]===n); if(selCoupe.value){ selCoupe.value=''; majCoupe(); }
  peau(n==='skin'?1:0); if(n==='skin'){ meshes.forEach(o=>{ if(o!==peauMesh) opac(o,1); }); cadrer(peauMesh,0.9); } else { groupes.integumentary.visible=false; isoler(n.startsWith('adrenal')?['adrenal-gland-left','adrenal-gland-right']:n.startsWith('eye')?['eye-left','eye-right']:[n]); }
  info.style.display='block'; infoCorps.innerHTML=`<b class="nom">${lib}</b><span class="sys">${SYS[parNom[n].userData.sys].nom}</span><h2>${T('Rôle')}</h2><ul>${f.r.map(x=>`<li>${x}</li>`).join('')}</ul><h2>${T('Examens')}</h2><ul>${f.e.map(x=>`<li>${x}</li>`).join('')}</ul><h2>${T('Maladies fréquentes')}</h2><ul>${f.p.map(x=>`<li>${x}</li>`).join('')}</ul><p class="note">${T('Tourne autour de l’organe pour le voir sous toutes ses faces. Le modèle montre sa forme extérieure, pas sa structure interne.')}</p>`; majEtiquettes(); }
const selChap=document.getElementById('chap'); { let g=null, cur=null; CHAPITRES.forEach((c,i)=>{ if(c.m!==cur){ g=document.createElement('optgroup'); g.label=c.m; selChap.appendChild(g); cur=c.m; } const op=document.createElement('option'); op.value=i; op.textContent=c.nom; g.appendChild(op); }); }
selChap.onchange=()=>chapitre(+selChap.value);
const NOM_MODES={perfuser:T('💉 Perfuser'),pouls:T('❤️ Pouls'),coeur:T('🫀 Cœur'),injection:T('💉 Injection IM')};
selChap.value=String(Math.max(0,CHAPITRES.findIndex(c=>/^Cardiologie/.test(c.nomFr||c.nom))));
// v14.82 : les systèmes des structures citées sont affichés (la moelle épinière était invisible, système nerveux décoché).
function chapitre(i){ const c=CHAPITRES[i]; montrer([...new Set([...c.sys, ...c.focus.filter(n=>parNom[n]).map(n=>parNom[n].userData.sys)])]); peau(c.sys.includes('integumentary')?0.35:0); viderRepères();
  if(c.focus.length) isoler(c.focus, 0.05, c.sys.includes('skeletal') ? 0.45 : null); else vue(0.3);
  const liste=c.focus.filter(n=>parNom[n]).map(n=>`<li><a href="#" data-z="${n}" style="color:#9fe8d2">${nomFr(n)}</a></li>`).join('');
  info.style.display='block'; infoCorps.innerHTML=`<span class="sys">${c.m}</span><b class="nom">${c.nom}</b>${liste?`<h2>${T('Structures concernées')}</h2><ul>${liste}</ul>`:''}${c.note?`<p class="note">${c.note}</p>`:''}${(c.modes||[]).length?`<h2>${T('Gestes associés')}</h2>${c.modes.map(m=>`<button class="btn" data-m="${m}">${NOM_MODES[m]}</button>`).join(' ')}`:''}`;
  info.querySelectorAll('[data-z]').forEach(a=>a.onclick=e=>{ e.preventDefault(); const o=parNom[a.dataset.z]; surligner(o,0x2ed3a3,0.6); cadrer(o,2.5); });
  info.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>choisirMode(b.dataset.m)); majEtiquettes(); }


// ---------- étiquettes ----------
const ETIQ=[...new Set([...ORGANES.map(o=>o[0]),'eye-right','lung-right','skull','sternum','ribs-left','femur-left','femur-right','humerus-left','humerus-right','hip-bone-left','hip-bone-right','scapula-left','clavicle-right','tibia-left','spleen','kidney-left'])].filter(n=>parNom[n] && n!=='skin');
const objEtiq=[];
function majEtiquettes(){ for(const o of objEtiq){ o.parent.remove(o); o.element.remove(); } objEtiq.length=0; if(atelier){ poserLabelsAt(); return; } if(!document.getElementById('etiq').checked) return;
  for(const n of ETIQ){ const m=parNom[n]; let p=m, vis=true; while(p){ if(!p.visible){ vis=false; break; } p=p.parent; } if(!vis || (m.material.transparent && m.material.opacity<0.3)) continue;
    const d=document.createElement('div'); d.className='repere'; d.style.color='#e8eefc'; d.innerHTML=`<span class="pt" style="width:8px;height:8px;inset:3px;border-width:1px"></span><span class="lb" style="font-size:11px">${nomFr(n)}</span>`;
    const o=new CSS2DObject(d); o.position.copy(new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3())); scene.add(o); objEtiq.push(o); } }
document.getElementById('etiq').onchange=majEtiquettes;
document.getElementById('flux').onchange=e=>{ U.uFlux.value=e.target.checked?1:0; };

// ---------- coupes ----------
rendu.localClippingEnabled=true;
const plan=new THREE.Plane(new THREE.Vector3(0,-1,0),1); const selCoupe=document.getElementById('coupe'), posCoupe=document.getElementById('coupe-pos');
const corpsBoite=new THREE.Box3().setFromObject(peauMesh);
function majCoupe(){ const a=selCoupe.value; posCoupe.disabled=!a; const k=posCoupe.value/1000; document.getElementById('coupe-pct').textContent = a ? Math.round(k*100)+' %' : '—';
  if(a==='h'){ plan.normal.set(0,-1,0); plan.constant=corpsBoite.min.y+(corpsBoite.max.y-corpsBoite.min.y)*k; }
  if(a==='f'){ plan.normal.set(0,0,-1); plan.constant=corpsBoite.min.z+(corpsBoite.max.z-corpsBoite.min.z)*k; }
  if(a==='s'){ plan.normal.set(-1,0,0); plan.constant=corpsBoite.min.x+(corpsBoite.max.x-corpsBoite.min.x)*k; }
  meshes.forEach(o=>{ o.material.clippingPlanes = a ? [plan] : null; o.material.clipShadows=true; o.material.side = a ? THREE.DoubleSide : THREE.FrontSide; o.material.needsUpdate=true; }); }
selCoupe.onchange=()=>{ if(selCoupe.value==='h') posCoupe.value=720; else posCoupe.value=500; majCoupe(); if(selCoupe.value==='h') allerA(new THREE.Vector3(0,1.25,0), new THREE.Vector3(0.6,2.6,1.4)); };
posCoupe.oninput=majCoupe;

// ---------- maladies : teinte d’une zone par couleurs de sommets ----------
const teintes=[];
function zone(n, centre, rayon, coul){ const m=parNom[n], g=m.geometry, p=g.attributes.position, v=new THREE.Vector3(), c0=m.material.color.clone(), c1=new THREE.Color(coul), cc=new THREE.Color();
  const col=new Float32Array(p.count*3); for(let i=0;i<p.count;i++){ v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld); const d=centre? v.distanceTo(centre) : 0;
    const w=centre? Math.max(0,Math.min(1,(rayon-d)/(rayon*0.45))) : 1; cc.copy(c0).lerp(c1,w); col[i*3]=cc.r; col[i*3+1]=cc.g; col[i*3+2]=cc.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col,3)); m.userData.c0=c0; m.material.color.set(0xffffff); m.material.vertexColors=true; m.material.needsUpdate=true; teintes.push(m); }
const ajouts=[];
function retirerMaladie(){ for(const m of teintes){ m.geometry.deleteAttribute('color'); m.material.vertexColors=false; m.material.color.copy(m.userData.c0); m.material.needsUpdate=true; } teintes.length=0;
  for(const o of ajouts) o.parent.remove(o); ajouts.length=0; meshes.forEach(o=>{ if(o.userData.s0){ o.scale.copy(o.userData.s0); o.position.copy(o.userData.p0); delete o.userData.s0; } }); }
function grossir(n, k){ const m=parNom[n], c=new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()), cl=m.parent.worldToLocal(c.clone()); m.userData.s0=m.scale.clone(); m.userData.p0=m.position.clone();
  m.scale.multiplyScalar(k); m.position.sub(cl).multiplyScalar(k).add(cl); m.position.copy(m.userData.p0.clone().sub(cl).multiplyScalar(k).add(cl)); }
function extreme(n, f){ const m=parNom[n], p=m.geometry.attributes.position, v=new THREE.Vector3(); let best=null, bv=-1e9; for(let i=0;i<p.count;i+=2){ v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld); const s=f(v); if(s>bv){ bv=s; best=v.clone(); } } return best; }
function caillou(pos, r, coul){ const o=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1), new THREE.MeshPhysicalMaterial({color:coul, roughness:0.35, clearcoat:0.6})); o.position.copy(pos); scene.add(o); ajouts.push(o); return o; }
const G=()=>gaucheX;
const EFFETS={
  infarctus:()=>{ const apex=extreme('heart', v=>G()*v.x*1.0 - v.y*1.2 + v.z*0.8); zone('heart', apex, 0.045, 0x3a0d10); zone('coronary-arteries', apex, 0.06, 0x111111); },
  avc:()=>{ const c=centre('brain'); const p=extreme('brain', v=>G()*v.x - Math.abs(v.y-c.y)*2); zone('brain', p, 0.05, 0x5a1020); },
  pneumonie:()=>{ const b=boite('lung-right'); zone('lung-right', new THREE.Vector3((b.min.x+b.max.x)/2, b.min.y+(b.max.y-b.min.y)*0.18, (b.min.z+b.max.z)/2), 0.08, 0xf2f0e8); },
  embolie:()=>{ zone('pulmonary-arteries', null, 0, 0x2a0a40); const b=boite('lung-left'); zone('lung-left', new THREE.Vector3((b.min.x+b.max.x)/2, b.min.y+(b.max.y-b.min.y)*0.25, b.min.z+(b.max.z-b.min.z)*0.3), 0.07, 0x4a1020); },
  cirrhose:()=>{ zone('liver', null, 0, 0x6e4a1c); },
  steatose:()=>{ zone('liver', null, 0, 0xc49a3e); },
  calculs:()=>{ const c=centre('gallbladder'); opac(parNom['gallbladder'],0.45); [[0,0,0],[0.007,0.006,0.002],[-0.006,0.004,-0.003]].forEach(d=>caillou(c.clone().add(new THREE.Vector3(...d)), 0.0055, 0xe8c040)); },
  appendicite:()=>{ const p=extreme('large-intestine', v=>-G()*v.x*1.2 - v.y*1.5); zone('large-intestine', p, 0.035, 0xc81818); },
  ulcere:()=>{ const c=centre('stomach'); zone('stomach', extreme('stomach', v=>-v.distanceTo(c.clone().add(new THREE.Vector3(-G()*0.02,0.01,0.03)))), 0.015, 0x701010); },
  femur:()=>{ const t=bout('femur-left', true); const p=t.clone().add(new THREE.Vector3(-G()*0.025,-0.03,0)); zone('femur-left', p, 0.03, 0xd01010); zone('hip-bone-left', p, 0.02, 0xd01010); },
  anevrisme:()=>{ const b=boite('aorta'); const p=new THREE.Vector3((b.min.x+b.max.x)/2, b.min.y+(b.max.y-b.min.y)*0.12, (b.min.z+b.max.z)/2); zone('aorta', p, 0.05, 0xff3030);
    const a=extreme('aorta', v=>-v.distanceTo(p)); const s=caillou(a, 0.022, 0xb5121d); s.material.transparent=true; s.material.opacity=0.85; },
  goitre:()=>{ grossir('thyroid', 1.7); zone('thyroid', null, 0, 0xc0484a); },
  splenomegalie:()=>{ grossir('spleen', 1.6); },
};
const blocMal=document.getElementById('bloc-maladies');
MALADIES.forEach((m,i)=>{ const b=document.createElement('button'); b.className='btn'; b.textContent=m.nom; b.onclick=()=>maladie(i); blocMal.appendChild(b); });
function maladie(i){ const M=MALADIES[i]; retirerMaladie(); blocMal.querySelectorAll('.btn').forEach((b,j)=>b.classList.toggle('actif',i===j));
  meshes.forEach(o=>{ o.material.emissive=new THREE.Color(0); opac(o,1); o.visible=true; }); montrer(M.sys); peau(M.sys.includes('integumentary')?0.3:0);
  if(M.trans) for(const [sname,op] of M.trans) transparent(sname,op);
  EFFETS[M.id](); if(M.focus) isoler(M.focus, 0.18);
  info.style.display='block'; infoCorps.innerHTML=`<span class="sys">${T('Maladie')}</span><b class="nom">${M.nom}</b><p>${M.txt}</p>${M.signes?`<h2>${T('Signes d’alerte')}</h2><ul>${M.signes.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${M.soins?`<h2>${T('Prise en charge et surveillance')}</h2><ul>${M.soins.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}<p class="note">${M.rendu}</p>`; majEtiquettes(); }

// ---------- gestes animés ----------
let gesteAnim=null; const objGeste=[];
function aiguille(longueur, coulEmbase){ const g=new THREE.Group();
  const met=new THREE.MeshPhysicalMaterial({color:0xd8dde4, metalness:1, roughness:0.18});
  const tige=new THREE.Mesh(new THREE.CylinderGeometry(0.0006,0.0006,longueur,12), met); tige.position.y=longueur/2; g.add(tige);
  const pointe=new THREE.Mesh(new THREE.ConeGeometry(0.0006,0.003,12), met); pointe.position.y=-0.0015; pointe.rotation.x=Math.PI; g.add(pointe);
  const emb=new THREE.Mesh(new THREE.CylinderGeometry(0.0035,0.0028,0.02,20), new THREE.MeshPhysicalMaterial({color:coulEmbase, roughness:0.3, transmission:0.3, transparent:true, opacity:0.95})); emb.position.y=longueur+0.01; g.add(emb);
  return g; }
function arreterGeste(){ gesteAnim=null; for(const o of objGeste) o.parent.remove(o); objGeste.length=0; }
function surPeauN(pt, dir){ const d=dir.clone().normalize(); rayP.set(pt.clone().add(d.clone().multiplyScalar(0.5)), d.clone().negate()); const h=rayP.intersectObject(peauMesh,false); if(!h.length) return null;
  let best=h[0]; for(const x of h) if(x.point.distanceTo(pt)<best.point.distanceTo(pt)) best=x; const n=best.face.normal.clone().transformDirection(peauMesh.matrixWorld); if(n.dot(d)<0) n.negate(); return {p:best.point.clone(), n}; }
const TXT_GESTES = D.gestes;
function geste(g){ arreterGeste(); document.querySelectorAll('#bloc-gestes .btn').forEach(b=>b.classList.toggle('actif',b.dataset.g===g));
  meshes.forEach(o=>{ o.material.emissive=new THREE.Color(0); opac(o,1); o.visible=true; });
  let cible, dirAxe, angle, profondeur, coul, camDir;
  if(g==='catheter'){ montrer(['integumentary','skeletal','cardiovascular','muscular']); peau(0.35); transparent('muscular',0.25); transparent('skeletal',0.6);
    const c='left', V=pointVeineCoude(c), s=surPeauN(V.p, AV);   // v14.46 : ponction au-dessus de la vraie veine, aiguille dans l’axe de la veine
    cible=s; dirAxe=V.d.clone(); angle=THREE.MathUtils.degToRad(25);
    profondeur=s ? Math.min(0.016, Math.max(0.004, s.p.distanceTo(V.p)/Math.sin(angle))) : 0.006; coul=0xf28cc0; camDir=new THREE.Vector3(G()*0.9,0.25,0.6); }
  else { montrer(['integumentary','skeletal','muscular']); peau(0.25);
    if(g==='im'){ const c='left'; cible=surPeauN(aHauteur('deltoid-'+c,0.62), lat(c).add(new THREE.Vector3(0,0,0.15))); camDir=new THREE.Vector3(G()*1,0.2,0.45); }
    else { const c='left'; cible=surPeauN(aHauteur('femur-'+c,0.5), lat(c).add(new THREE.Vector3(0,0,0.25))); camDir=new THREE.Vector3(G()*1,0.15,0.5); }
    angle=Math.PI/2; profondeur=0.025; coul=0x3fa0ff; for(const n of (g==='im'?['deltoid-left']:['quadriceps-femoris-left'])) opac(parNom[n],0.45); }
  if(!cible){ return; }
  const n=cible.n; let dirAig;
  if(angle===Math.PI/2) dirAig=n.clone().negate();
  else { const t=dirAxe.clone().sub(n.clone().multiplyScalar(dirAxe.dot(n))).normalize(); dirAig=t.clone().multiplyScalar(Math.cos(angle)).sub(n.clone().multiplyScalar(Math.sin(angle))).normalize(); }
  const L=angle===Math.PI/2?0.038:0.032, a=aiguille(L, coul); a.quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0), dirAig); scene.add(a); objGeste.push(a);
  const depart=cible.p.clone().sub(dirAig.clone().multiplyScalar(0.03)), fin=cible.p.clone().add(dirAig.clone().multiplyScalar(profondeur));
  gesteAnim={t0:performance.now(), depart, fin, a};
  const d=document.createElement('div'); d.className='repere'; d.style.color='#ffd166'; d.innerHTML=`<span class="pt"></span><span class="lb">${TXT_GESTES[g].etiquette}</span>`; const lab=new CSS2DObject(d); lab.position.copy(cible.p); scene.add(lab); objGeste.push(lab);
  if(g==='catheter'){ const perp=n.clone().cross(dirAxe).normalize(); if(perp.dot(AV)<0) perp.negate(); camDir=AV.clone().add(perp.multiplyScalar(0.12)).add(new THREE.Vector3(0,0.05,0)); }   // dans l’axe de projection du point sur la peau : le repère tombe pile sur la veine   // v14.46 : vue de face sur le pli du coude, légèrement de biais pour voir l’angle de l’aiguille
  if(g!=='catheter'){ const perp=n.clone().cross(new THREE.Vector3(0,1,0)); if(perp.z<0) perp.negate(); camDir=perp.normalize().multiplyScalar(0.9).add(n.clone().multiplyScalar(0.45)).add(new THREE.Vector3(0,0.15,0)); }
  allerA(cible.p, cible.p.clone().add(camDir.normalize().multiplyScalar(g==='catheter'?0.3:0.3)));
  const TG=TXT_GESTES[g]; info.style.display='block'; infoCorps.innerHTML=`<span class="sys">${T('Geste de soin (animation pédagogique)')}</span><b class="nom">${TG.nom}</b><ul>${TG.pts.map(x=>`<li>${x}</li>`).join('')}</ul><p class="note">${TG.note}</p>`; }
document.querySelectorAll('#bloc-gestes .btn').forEach(b=>b.onclick=()=>geste(b.dataset.g));


// ---------- atelier : sortir un organe du corps ----------
const ATELIER={
  coeur:{nom:T('Cœur'), noms:['heart','coronary-arteries','cardiac-veins'], txt:T('Coupé de face, le cœur montre ses quatre cavités : oreillettes en haut, ventricules en bas, séparés par les valves. La paroi du ventricule gauche est la plus épaisse : c’est lui qui envoie le sang dans tout le corps. Fais défiler la coupe pour voir les valves, les cordages et les piliers.')},
  poumons:{nom:T('Poumons'), noms:['lung-left','lung-right','trachea','bronchi','pulmonary-arteries','pulmonary-veins'], txt:T('La trachée se divise en deux bronches souches, qui se ramifient dans chaque poumon. Les artères pulmonaires (en bleu : ce sont des artères, mais elles portent du sang pauvre en dioxygène) et les veines pulmonaires (en rouge, sang riche en dioxygène) suivent cet arbre jusqu’aux alvéoles. Coupe les poumons pour voir l’arbre bronchique à l’intérieur.')},
  cerveau:{nom:T('Encéphale'), noms:['brain','cerebellum','brainstem','cerebrum-deep-structures','arteries-of-brain','pituitary-gland','pineal-gland'], txt:T('L’encéphale comprend le cerveau (deux hémisphères plissés de circonvolutions), le cervelet à l’arrière et le tronc cérébral qui le relie à la moelle. En coupe, on voit le cortex replié et les structures profondes (noyaux gris), ainsi que les artères qui l’irriguent.')},
  foie:{nom:T('Foie et vésicule'), noms:['liver','gallbladder'], txt:T('Le foie reçoit le sang de l’intestin par la veine porte, chargé des nutriments absorbés, pour les transformer et les stocker. Ses deux lobes principaux (droit, volumineux, et gauche) sont bien visibles. La vésicule biliaire, sous le foie, stocke la bile.')},
  estomac:{nom:T('Estomac et œsophage'), noms:['stomach','esophagus'], txt:T('L’œsophage débouche dans l’estomac par le cardia ; l’estomac se vide dans le duodénum par le pylore. Coupé, il montre sa poche creuse où les aliments sont brassés.')},
  pancreas:{nom:T('Pancréas et rate'), noms:['pancreas','spleen'], txt:T('Le pancréas, couché derrière l’estomac, fabrique le suc pancréatique et l’insuline. La rate, à son extrémité gauche, filtre le sang.')},
  intestins:{nom:T('Intestins'), noms:['small-intestine','large-intestine'], txt:T('L’intestin grêle, très long, est replié en anses au centre de l’abdomen ; le côlon l’encadre comme un cadre. Coupe-les pour voir leur lumière creuse.')},
  cou:{nom:T('Larynx, thyroïde, trachée'), noms:['larynx','thyroid','trachea','pharynx'], txt:T('Le larynx, qui contient les cordes vocales, surmonte la trachée ; la thyroïde, en forme de papillon, l’entoure en avant.')},
  oeil:{nom:T('Œil et ses muscles'), noms:['eye-left','extraocular-muscles-left'], txt:T('Le globe oculaire est mis en mouvement par six muscles. Coupé, il montre sa cavité.')},
  crane:{nom:T('Crâne'), noms:['skull','mandible','upper-teeth','lower-teeth'], txt:T('Le crâne protège l’encéphale ; la mandibule est le seul os mobile de la tête. Coupe-le pour voir la boîte crânienne et les sinus.')},
  bassin:{nom:T('Bassin'), noms:['hip-bone-left','hip-bone-right','sacrum','coccyx'], txt:T('Les deux os coxaux, le sacrum et le coccyx forment le bassin, qui transmet le poids du tronc aux jambes et protège les organes du petit bassin.')},
  genou:{nom:T('Fémur, rotule et tibia'), noms:['femur-left','patella-left','tibia-left','fibula-left'], txt:T('Le fémur, l’os le plus long du corps, s’articule avec le tibia au genou ; la rotule glisse en avant. Coupe-les pour voir l’intérieur des os.')},
};
const blocAt=document.getElementById('liste-atelier');
for(const [k,v] of Object.entries(ATELIER)){ const b=document.createElement('button'); b.className='btn'; b.textContent=v.nom; b.dataset.a=k; b.onclick=()=>sortir(k); blocAt.appendChild(b); }
let atelier=null; corpsMasque=()=>!!(atelier && !atelier.retour && performance.now()-atelier.t0>=450); const planAt=new THREE.Plane(); const SCENE_C=new THREE.Vector3(0,1.05,0.15);
function fermerAtelier(){ if(!atelier) return; scene.remove(atelier.g); atelier.labels.forEach(o=>{ o.parent && o.parent.remove(o); o.element.remove(); }); atelier=null; ctl.autoRotate=false; for(const s in groupes) groupes[s].visible=true; appliquer(); majEtiquettes(); }
function sortir(k){ fermerAtelier(); const A=ATELIER[k]; blocAt.querySelectorAll('.btn').forEach(b=>b.classList.toggle('actif',b.dataset.a===k));
  info.style.display='none'; viderRepères(); meshes.forEach(o=>{ o.material.emissive=new THREE.Color(0); opac(o,1); o.visible=true; o.material.clippingPlanes=null; o.material.side=THREE.FrontSide; });
  const g=new THREE.Group(), src=A.noms.filter(n=>parNom[n]); const b=new THREE.Box3(); src.forEach(n=>b.expandByObject(parNom[n])); const c=b.getCenter(new THREE.Vector3()), taille=b.getSize(new THREE.Vector3()).length();
  for(const n of src){ const m=parNom[n], cl=new THREE.Mesh(m.geometry, materiau(m.userData.sys, n)); cl.name=n; cl.userData={sys:m.userData.sys, clone:true};
    m.matrixWorld.decompose(cl.position, cl.quaternion, cl.scale); cl.position.sub(c); cl.castShadow=true; cl.receiveShadow=true; cl.material.side=THREE.DoubleSide; cl.material.clippingPlanes=[planAt]; cl.material.clipShadows=true; g.add(cl); }
  g.position.copy(c); scene.add(g);
  const echelle=Math.min(6, 0.42/taille); atelier={g, k, t0:performance.now(), de:c.clone(), vers:SCENE_C.clone(), echelle, taille, labels:[]};
  // le corps s’efface
  majEtiquettes(); setTimeout(()=>{ if(atelier && atelier.g===g) for(const s in groupes) groupes[s].visible=false; }, 450);
  const d=0.42*1.9; allerA(SCENE_C, SCENE_C.clone().add(new THREE.Vector3(0.25*d,0.12*d,d)), 1300);
  majCoupeAt(); poserLabelsAt();
  info.style.display='block'; infoCorps.innerHTML=`<span class="sys">${T('Organe sorti du corps (agrandi')} ×${echelle.toFixed(1)})</span><b class="nom">${A.nom}</b><p>${A.txt}</p><p class="note">${T('Tourne autour avec la souris ou le doigt, zoome, et fais défiler la coupe pour explorer l’intérieur. Touche une partie pour son nom.')}</p>`; }
function majCoupeAt(){ if(!atelier) return; const a=document.getElementById('at-axe').value, k=document.getElementById('at-pos').value/1000; document.getElementById('at-pct').textContent = a ? Math.round(k*100)+' %' : '—';
  const b=new THREE.Box3().setFromObject(atelier.g); if(!a){ planAt.set(new THREE.Vector3(0,-1,0), 1e3); return; }
  if(a==='f'){ planAt.normal.set(0,0,-1); planAt.constant=b.min.z+(b.max.z-b.min.z)*k; }
  if(a==='s'){ planAt.normal.set(-1,0,0); planAt.constant=b.min.x+(b.max.x-b.min.x)*k; }
  if(a==='h'){ planAt.normal.set(0,-1,0); planAt.constant=b.min.y+(b.max.y-b.min.y)*k; } }
document.getElementById('at-axe').onchange=()=>{ majCoupeAt(); poserLabelsAt(); }; document.getElementById('at-pos').oninput=majCoupeAt;
document.getElementById('at-tour').onchange=e=>{ ctl.autoRotate=e.target.checked; ctl.autoRotateSpeed=1.6; };
document.getElementById('at-etiq').onchange=()=>poserLabelsAt();
document.getElementById('at-retour').onclick=()=>{ if(!atelier) return; atelier.retour=performance.now(); };
// repères des cavités du cœur (approximatifs, placés par quadrants de la boîte englobante, vue de face)
// v14.37 : repères anatomiques détaillés sur les organes sortis du corps — [structure, nom, fx (côté droit du patient → côté gauche), fy (bas → haut), fz (arrière → avant)]
const REPERES_AT={
  cerveau:[['brain',T('Lobe frontal'),0.6,0.72,0.92],['brain',T('Lobe pariétal'),0.62,0.97,0.42],['brain',T('Lobe occipital'),0.6,0.55,0.04],['brain',T('Lobe temporal'),0.98,0.32,0.62],['brain',T('Scissure entre les hémisphères'),0.5,1.0,0.6],['brain',T('Sillon central'),0.75,0.95,0.58]],
  poumons:[['lung-right',T('Lobe supérieur droit'),0.45,0.82,0.6],['lung-right',T('Lobe moyen'),0.4,0.42,0.92],['lung-right',T('Lobe inférieur droit'),0.45,0.15,0.3],['lung-right',T('Apex'),0.6,1.0,0.55],['lung-right',T('Hile pulmonaire'),0.92,0.55,0.5],['lung-left',T('Lobe supérieur gauche'),0.55,0.78,0.65],['lung-left',T('Lobe inférieur gauche'),0.55,0.15,0.3],['lung-left',T('Incisure cardiaque'),0.12,0.32,0.92]],
  foie:[['liver',T('Lobe droit du foie'),0.25,0.6,0.7],['liver',T('Lobe gauche du foie'),0.85,0.62,0.75],['liver',T('Lobe caudé'),0.55,0.62,0.12],['liver',T('Ligament falciforme'),0.62,0.85,0.95]],
  estomac:[['stomach',T('Fundus'),0.7,0.96,0.45],['stomach',T('Corps de l’estomac'),0.7,0.55,0.85],['stomach',T('Antre'),0.32,0.25,0.85],['stomach',T('Pylore'),0.06,0.3,0.6],['stomach',T('Grande courbure'),0.98,0.35,0.6],['stomach',T('Cardia'),0.45,0.9,0.5]],
  crane:[['skull',T('Os frontal'),0.5,0.82,0.96],['skull',T('Os pariétal'),0.78,0.98,0.45],['skull',T('Os occipital'),0.5,0.55,0.02],['skull',T('Os temporal'),0.98,0.45,0.5],['skull',T('Orbite'),0.32,0.55,1.0],['skull',T('Os nasal'),0.5,0.48,1.0]],
  bassin:[['hip-bone-left',T('Aile iliaque'),0.65,0.92,0.4],['hip-bone-left',T('Acétabulum (cotyle)'),0.75,0.38,0.62],['hip-bone-left',T('Trou obturé'),0.45,0.18,0.75],['hip-bone-left',T('Symphyse pubienne'),0.02,0.15,0.95],['hip-bone-right',T('Épine iliaque antérosupérieure'),0.25,0.85,0.98]],
  genou:[['femur-left',T('Tête du fémur'),0.08,0.98,0.5],['femur-left',T('Col du fémur'),0.25,0.94,0.5],['femur-left',T('Grand trochanter'),0.95,0.96,0.4],['femur-left',T('Condyles du fémur'),0.5,0.02,0.35],['tibia-left',T('Plateau tibial'),0.5,0.98,0.5],['tibia-left',T('Malléole médiale'),0.1,0.02,0.5],['fibula-left',T('Malléole latérale'),0.6,0.02,0.4]],
  oeil:[['eye-left',T('Cornée'),0.5,0.5,1.0],['eye-left',T('Nerf optique (sortie)'),0.4,0.5,0.0]],
  pancreas:[['pancreas',T('Tête du pancréas'),0.08,0.4,0.6],['pancreas',T('Queue du pancréas'),0.97,0.7,0.4],['spleen',T('Rate'),0.5,0.6,0.5]] };
function poserLabelsAt(){ if(!atelier) return; atelier.labels.forEach(o=>{ o.parent && o.parent.remove(o); o.element.remove(); }); atelier.labels=[];
  if(!document.getElementById('at-etiq').checked && !document.getElementById('etiq').checked) return;
  // v14.37 : nom de chaque partie de l’organe sorti (poumons, trachée, bronches, vaisseaux…)
  { const vus=new Set(); for(const c of atelier.g.children){ if(!c.isMesh || !c.name || !FR[base(c.name)]) continue; const nm=nomFr(c.name); if(vus.has(nm)) continue; vus.add(nm);
      const p=new THREE.Box3().setFromObject(c).getCenter(new THREE.Vector3()); const d=document.createElement('div'); d.className='repere'; d.style.color='#e8eefc';
      d.innerHTML=`<span class="pt" style="width:8px;height:8px;inset:3px;border-width:1px"></span><span class="lb" style="font-size:11.5px">${nm}</span>`; const o=new CSS2DObject(d); atelier.g.worldToLocal(p); o.position.copy(p); atelier.g.add(o); atelier.labels.push(o); } }
  for(const [n,t,fx,fy,fz] of (REPERES_AT[atelier.k]||[])){ const m=atelier.g.children.find(o=>o.name===n); if(!m) continue; const b=new THREE.Box3().setFromObject(m), sx=b.max.x-b.min.x;
    const p=new THREE.Vector3(gaucheX>0 ? b.min.x+fx*sx : b.max.x-fx*sx, b.min.y+fy*(b.max.y-b.min.y), b.min.z+fz*(b.max.z-b.min.z)); const d=document.createElement('div'); d.className='repere'; d.style.color='#ffd166';
    d.innerHTML=`<span class="pt" style="width:9px;height:9px;inset:2px"></span><span class="lb" style="font-size:12px">${t}</span>`; const o=new CSS2DObject(d); atelier.g.worldToLocal(p); o.position.copy(p); atelier.g.add(o); atelier.labels.push(o); }
  if(atelier.k!=='coeur') return;
  const h=atelier.g.children.find(o=>o.name==='heart'), b=new THREE.Box3().setFromObject(h); const L=(x,y,z)=>new THREE.Vector3(x,y,z);
  const sx=b.max.x-b.min.x, sy=b.max.y-b.min.y, gx=gaucheX; const mx=(b.min.x+b.max.x)/2, z=(b.min.z+b.max.z)/2;
  const pts=[[T('Oreillette droite'), L(mx-gx*sx*0.28, b.min.y+sy*0.62, z)],[T('Ventricule droit'), L(mx-gx*sx*0.1, b.min.y+sy*0.3, z)],[T('Oreillette gauche'), L(mx+gx*sx*0.12, b.min.y+sy*0.7, z)],[T('Ventricule gauche'), L(mx+gx*sx*0.25, b.min.y+sy*0.28, z)]];
  for(const [t,p] of pts){ const d=document.createElement('div'); d.className='repere'; d.style.color='#ffd166'; d.innerHTML=`<span class="pt" style="width:10px;height:10px;inset:2px"></span><span class="lb">${t}</span>`;
    const o=new CSS2DObject(d); atelier.g.worldToLocal(p); o.position.copy(p); atelier.g.add(o); atelier.labels.push(o); } }
function animerAtelier(){ if(!atelier) return; const A=atelier;
  if(A.retour){ const k=Math.min(1,(performance.now()-A.retour)/900), e=k*k*(3-2*k); A.g.position.lerpVectors(A.vers, A.de, e); A.g.scale.setScalar(A.echelle+(1-A.echelle)*e); if(k>=0.5) for(const s in groupes) groupes[s].visible=true; if(k>=1){ fermerAtelier(); choisirMode('organes'); } return; }
  const k=Math.min(1,(performance.now()-A.t0)/1300), e=k<0.5?2*k*k:1-Math.pow(-2*k+2,2)/2; A.g.position.lerpVectors(A.de, A.vers, e); A.g.scale.setScalar(1+(A.echelle-1)*e); majCoupeAt(); }

// ---------- quiz ----------
let attendu=null, score=[0,0]; const repQuiz=document.getElementById('quiz-r');
function question(){ const vis=meshes.filter(o=>groupes[o.userData.sys].visible && o.userData.sys!=='integumentary' && FR[base(o.name)] && !/nerves|veins-of|arteries-of|sympathetic|nerve-roots|cardiac-veins/.test(o.name));
  lever(); if(selection) eteindre(selection); attendu=vis[Math.floor(Math.random()*vis.length)]; document.getElementById('quiz-q').textContent=T('Touche :')+' '+nomFr(attendu.name); repQuiz.textContent=''; majScore(); }
// v14.36 : en quiz, la bonne réponse devient visible même cachée derrière d’autres structures (les autres passent en transparence)
let voile=[];
function reveler(o){ lever(); meshes.forEach(m=>{ if(m!==o && m.visible && m.material.opacity>0.2){ voile.push([m,m.material.opacity]); opac(m,0.1); } }); o.visible=true; opac(o,1); o.material.emissive=new THREE.Color(0x19ff7a); o.material.emissiveIntensity=0.9; o.renderOrder=5; }
function lever(){ voile.forEach(([m,op])=>opac(m,op)); voile=[]; }
function majScore(){ document.getElementById('quiz-score').textContent=`${T('Score :')} ${score[0]} / ${score[1]}`; }
function repondre(o){ if(!attendu) return; score[1]++;
  if(o===attendu){ score[0]++; repQuiz.innerHTML='<span class="ok">'+T('Bravo, c’est bien ça ! ✅')+'</span>'; surligner(o); setTimeout(question,1200); }
  else { repQuiz.innerHTML=`<span class="ko">${T('Tu as touché :')} ${nomFr(o.name)}. ${T('La bonne réponse,')} ${nomFr(attendu.name)}${T(', brille en vert : les autres structures deviennent transparentes pour la montrer.')}</span>`; surligner(attendu); reveler(attendu); cadrer(attendu,4); attendu=null; } majScore(); }
document.getElementById('quiz-suiv').onclick=question;

{ const q=new URLSearchParams(location.search), chap=q.get('chap'), mid=q.get('m');
  let i=chap ? CHAPITRES.findIndex(c=>c.id===chap) : -1; if(i<0 && mid){ i=CHAPITRES.findIndex(c=>c.mid===mid && c.focus.length); if(i<0) i=CHAPITRES.findIndex(c=>c.mid===mid); }
  if(i>=0){ document.getElementById('chap').value=String(i); placer(0.3); anim=null; choisirMode('chapitres'); }
  else { const md=q.get('mode'); if(md && md!=='explorer' && document.querySelector('.onglets button[data-mode="'+md+'"]')){ placer(0.3); anim=null; choisirMode(md); } else { choisirMode('explorer'); placer(0.3); anim=null; } } }   // v14.46 : ?mode=gestes (liens directs)
const horloge=new THREE.Clock();
// ---------- zoom 0 à 100 % ----------
const zVal=document.getElementById('zoom-val'), zPct=document.getElementById('zoom-pct'); let zTouche=false;
const zLog=()=>[Math.log(ctl.maxDistance), Math.log(ctl.minDistance)];
function pctDe(d){ const [a,b]=zLog(); return Math.max(0,Math.min(100,Math.round(100*(a-Math.log(d))/(a-b)))); }
function zoomA(p){ p=Math.max(0,Math.min(100,p)); const [a,b]=zLog(), d=Math.exp(a-(a-b)*p/100); anim=null;
  const dir=cam.position.clone().sub(ctl.target); if(dir.length()<1e-6) dir.set(0,0,1); cam.position.copy(ctl.target).add(dir.normalize().multiplyScalar(d)); ctl.update(); zVal.value=String(Math.round(p)); zPct.textContent=Math.round(p)+' %'; }
zVal.addEventListener('input',()=>zoomA(+zVal.value)); zVal.addEventListener('pointerdown',()=>zTouche=true); addEventListener('pointerup',()=>zTouche=false);
document.getElementById('zoom-plus').onclick=()=>zoomA(+zVal.value+10); document.getElementById('zoom-moins').onclick=()=>zoomA(+zVal.value-10);
deplacement3D({ cam, ctl, ancre:document.getElementById('zoom') });   // v14.56 : déplacer la vue sans toucher au modèle
function majZoom(){ if(zCible !== null){ const c = pctF(cam.position.distanceTo(ctl.target)), s = zCible - c; if(Math.abs(s) < 0.4){ zoomA(zCible); zCible = null; } else zoomA(c + Math.max(-1.2, Math.min(1.2, s))); return; } if(zTouche) return; const p=pctDe(cam.position.distanceTo(ctl.target)); if(String(p)!==zVal.value){ zVal.value=String(Math.round(p)); zPct.textContent=Math.round(p)+' %'; } }
// v14.33 : molette de la souris maîtrisée — chaque cran avance d’environ 4 %, en douceur, même avec une molette libre ou un pavé tactile
let zCible = null; const pctF = d => { const [a, b] = zLog(); return Math.max(0, Math.min(100, 100 * (a - Math.log(d)) / (a - b))); };
addEventListener('wheel', e => { if(e.target !== rendu.domElement) return; e.preventDefault(); e.stopImmediatePropagation();
  const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY, pas = Math.max(-4, Math.min(4, d * 0.04));
  zCible = Math.max(0, Math.min(100, (zCible ?? pctF(cam.position.distanceTo(ctl.target))) - pas)); }, { capture:true, passive:false });
let tPrec=0; rendu.setAnimationLoop(()=>{ qa.tic(); const t=horloge.getElapsedTime(), dt=Math.min(0.1,t-tPrec); tPrec=t; U.uTemps.value=t; U.uFluxT.value+=dt*6*(V.on?V.bpm/72*(document.getElementById('viv-lent').checked?0.3:1):1); majZoom(); if(V.on) vivantPas(dt);
  if(anim){ const k=Math.min(1,(performance.now()-anim.t0)/anim.d), e=k<0.5?2*k*k:1-Math.pow(-2*k+2,2)/2; ctl.target.lerpVectors(anim.c0,anim.c1,e); cam.position.lerpVectors(anim.p0,anim.p1,e); if(k>=1) anim=null; }
  if(bat){ const ph=(t*1.2)%1, k=ph<0.15?Math.sin(ph/0.15*Math.PI)*0.06:(ph<0.35?Math.sin((ph-0.15)/0.2*Math.PI)*0.03:0); coeur.scale.setScalar(coeurBase.x*(1+k)); }
  if(gesteAnim){ const k=((performance.now()-gesteAnim.t0)/2600)%2.2, e=Math.min(1,k), ee=e<0.5?2*e*e:1-Math.pow(-2*e+2,2)/2; gesteAnim.a.position.lerpVectors(gesteAnim.depart, gesteAnim.fin, ee); }
  animerAtelier();
  ctl.update(); if(hq) composeur.render(); else rendu.render(scene,cam); etiquettes.render(scene,cam); });
window.__pret=true;
