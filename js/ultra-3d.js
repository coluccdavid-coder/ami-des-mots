// Ami des mots — v15.39 : « ✨ Ultra », rendu cinéma partagé par les vues 3D (atelier du bâtiment, système solaire, galerie NASA).
// - Halo lumineux (bloom) seulement sur ce qui brille vraiment (Soleil, flammes, voyants, réacteurs) : seuil haut, rien de délavé.
// - Anticrénelage SMAA par-dessus, sortie couleur correcte (OutputPass : tone mapping ACES et sRGB appliqués une seule fois).
// - Arrivée de caméra cinématique (courbe douce, ralentie à l’arrivée) quand on ouvre un modèle.
// Ultra est allumé par défaut sur ordinateur, éteint sur téléphone ; le choix est gardé. Si l’appareil n’arrive plus à suivre,
// la qualité adaptative (perf-3d.js) l’éteint d’elle-même. « ?ultra=0 » ou « ?ultra=1 » dans l’adresse force le choix (captures).
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {SMAAPass} from 'three/addons/postprocessing/SMAAPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';

// v15.53 : garde-fou avant le halo. Un reflet très intense (Soleil sur l’océan, métal poli) peut dépasser ce que l’image intermédiaire
// sait stocker (valeur infinie) ou donner un calcul invalide sur un pixel ; le flou du halo l’étalait alors en grand carré blanc ou en
// tache noire qui avalait la Terre. On remplace les pixels invalides par du noir et on plafonne la lumière à 48 avant le halo.
export const ASSAINIR = { uniforms:{ tDiffuse:{ value:null } },
  vertexShader:'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv);
      #if __VERSION__ >= 300
      if(any(isnan(c)) || any(isinf(c.rgb))) c = vec4(clamp(c.rgb, 0.0, 48.0) * 0.0, 1.0);
      #endif
      gl_FragColor = vec4(clamp(c.rgb, 0.0, 48.0), clamp(c.a, 0.0, 1.0)); }` };

const CLE = 'ami3d-ultra';
export function ultraVoulu(mobile){
  const q = new URLSearchParams(location.search).get('ultra'); if(q === '0' || q === '1') return q === '1';
  if(window.MODE_LEGER_3D) return false;   // v15.49 : mode léger (js/secours-3d.js)
  try{ const v = localStorage.getItem(CLE); if(v === '0' || v === '1') return v === '1'; }catch(e){}
  return !mobile;
}
export function retenirUltra(v){ try{ localStorage.setItem(CLE, v ? '1' : '0'); }catch(e){} }

// o : { force (intensité du halo, 0,35 par défaut), rayon (0,5), seuil (0,82), post (false : pas de post-traitement, utile quand la scène
// a beaucoup de pièces transparentes, qui se mélangent autrement dans une image intermédiaire), surActif (réglages propres à la scène) }
export function rendreUltra(rendu, scene, cam, o = {}){
  let composeur = null, actif = false, bloom = null;
  function construire(){
    const t = new THREE.Vector2(); rendu.getDrawingBufferSize(t);
    composeur = new EffectComposer(rendu, new THREE.WebGLRenderTarget(t.x, t.y, { type:THREE.HalfFloatType, samples:4 }));
    composeur.addPass(new RenderPass(scene, cam));
    composeur.addPass(new ShaderPass(ASSAINIR));
    bloom = new UnrealBloomPass(new THREE.Vector2(t.x, t.y), o.force ?? 0.35, o.rayon ?? 0.5, o.seuil ?? 0.82); composeur.addPass(bloom);
    composeur.addPass(new SMAAPass(t.x, t.y));
    composeur.addPass(new OutputPass());
  }
  return {
    get actif(){ return actif; },
    regler(v){ actif = !!v; if(actif && !composeur && o.post !== false){ try{ construire(); }catch(e){ actif = false; composeur = null; } } if(o.surActif) o.surActif(actif); },
    taille(){ if(!composeur) return; composeur.setPixelRatio(rendu.getPixelRatio()); composeur.setSize(innerWidth, innerHeight); },
    rendre(){ if(actif && composeur) composeur.render(); else rendu.render(scene, cam); },
    liberer(){ if(composeur){ composeur.dispose(); composeur = null; } actif = false; }
  };
}

// Arrivée cinématique : la caméra part de plus loin et un peu plus haut, puis se pose sur la vue finale en tournant légèrement.
// Renvoie une fonction à appeler à chaque image ; elle rend false quand l’arrivée est finie (ou si l’on touche la vue).
export function arriveeCinema(cam, ctl, cible, finale, duree = 1800){
  if(matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches){ cam.position.copy(finale); ctl.target.copy(cible); return () => false; }
  const t0 = performance.now(), dep = finale.clone().sub(cible), r = dep.length(), a0 = Math.atan2(dep.x, dep.z);
  let fini = false; const stop = () => { fini = true; }; ctl.addEventListener('start', stop);
  return () => {
    if(fini) return false;
    const k = Math.min(1, (performance.now() - t0) / duree), e = 1 - Math.pow(1 - k, 3);   // départ rapide, arrivée douce
    const a = a0 - (1 - e) * 0.9, rr = r * (1 + (1 - e) * 1.6), h = dep.y + (1 - e) * r * 0.5, horiz = Math.hypot(dep.x, dep.z) * rr / r;
    cam.position.set(cible.x + Math.sin(a) * horiz, cible.y + h, cible.z + Math.cos(a) * horiz); ctl.target.copy(cible); cam.lookAt(cible);
    if(k >= 1){ fini = true; ctl.removeEventListener('start', stop); cam.position.copy(finale); return false; }
    return true; };
}
