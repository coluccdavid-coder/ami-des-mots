// Ami des mots — v15.53 : éclairage photographique des espaces 3D (reflets et lumière d’ambiance tirés de vraies photos à 360°).
// Les fichiers assets/hdri/*.exr sont des HDRI de Poly Haven (domaine public, CC0), réduits à 512 × 256 par pmndrs/assets (MIT).
// Le métal, le verre, les panneaux solaires et les organes reflètent alors une vraie pièce au lieu d’une boîte grise calculée.
// Sans réseau, sur un appareil trop faible ou en mode léger, on garde l’éclairage d’avant (RoomEnvironment) : rien ne casse.
import * as THREE from 'three';
import {EXRLoader} from 'three/addons/loaders/EXRLoader.js';

export const HDRI = ['studio', 'warehouse', 'lab', 'park'];

// rendu, scene, nom ('studio'…) ; o : { intensite (1 par défaut, appliquée aux pixels), fond (false), surPret(texture) }
export function eclairagePhoto(rendu, scene, nom, o = {}){
  if(!HDRI.includes(nom) || window.MODE_LEGER_3D) return Promise.resolve(null);
  return new Promise(ok => {
    const L = new EXRLoader(); L.setDataType(THREE.FloatType);
    L.load('assets/hdri/' + nom + '.exr', tex => {
      try{
        // Intensité appliquée aux pixels eux-mêmes (three r160 n’a pas scene.environmentIntensity) : vaut aussi pour les modèles chargés après.
        const k = o.intensite ?? 1, d = tex.image && tex.image.data; if(k !== 1 && d) for(let i = 0; i < d.length; i++) if((i & 3) !== 3) d[i] *= k;
        tex.needsUpdate = true; tex.mapping = THREE.EquirectangularReflectionMapping;
        const pm = new THREE.PMREMGenerator(rendu), env = pm.fromEquirectangular(tex).texture; pm.dispose();
        const ancien = scene.environment; scene.environment = env;
        if(o.fond){ scene.background = tex; } else tex.dispose();
        if(ancien && ancien !== env && ancien.dispose) ancien.dispose();
        document.documentElement.dataset.eclairage = nom;   // repère pour les tests et le débogage
        if(o.surPret) o.surPret(env);
        ok(env);
      }catch(e){ ok(null); }
    }, undefined, () => ok(null));
  });
}
