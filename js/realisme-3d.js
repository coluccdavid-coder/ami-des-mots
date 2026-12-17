// Ami des mots — v14.75 : finition PBR non destructive des modèles 3D.
import * as THREE from 'three';

export function finitionModele3D(root, renderer, options = {}){
  if(!root) return { meshes:0, textures:0 };
  const maxAniso = Math.max(1, Math.min(16, renderer?.capabilities?.getMaxAnisotropy?.() || 4));
  const meshes = new Set(), textures = new Set();
  root.traverse(obj => {
    if(!obj.isMesh) return;
    meshes.add(obj);
    if(options.ombres !== false){ obj.castShadow = true; obj.receiveShadow = true; }
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for(const mat of mats){
      if(!mat) continue;
      for(const key of ['map','normalMap','roughnessMap','metalnessMap','aoMap','emissiveMap','bumpMap','alphaMap']){
        const tex = mat[key];
        if(tex?.isTexture){
          tex.anisotropy = maxAniso;
          textures.add(tex);
        }
      }
      // Renforce les reflets d'environnement des matériaux PBR sans remplacer leurs textures ni leurs couleurs.
      if('envMapIntensity' in mat && options.environnement !== false){
        mat.envMapIntensity = Math.max(Number(mat.envMapIntensity) || 0, options.intensiteEnvironnement ?? 1.35);
      }
      // Active le dithering pour limiter les bandes dans les dégradés d'éclairage.
      if('dithering' in mat) mat.dithering = true;
      if(mat.isMeshStandardMaterial || mat.isMeshPhysicalMaterial){
        if(mat.roughness == null) mat.roughness = 0.68;
        if(mat.metalness == null) mat.metalness = 0;
      }
    }
  });
  return { meshes:meshes.size, textures:textures.size };
}

export function reglerRenduHauteQualite(renderer, options = {}){
  if(!renderer) return;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = options.exposition ?? 1.0;
  renderer.setClearColor?.(0x000000, options.alpha ? 0 : 1);
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, options.mobile ? 1.75 : 3));
  if(options.ombres){
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }
}
