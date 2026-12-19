// v15.03 : rotors, hélices et soufflantes des modèles vinish.dev — chacun tourne autour de son VRAI moyeu et de son VRAI arbre.
// Pourquoi : les modèles compressés (gltfpack, positions quantifiées) placent l’origine de chaque pièce au centre de sa boîte englobante.
// Pour un rotor à 3, 4 ou 5 pales, ce centre n’est pas le moyeu : le rotor tournait « en orbite » (rotors coaxiaux décalés, pales de travers).
// Et l’axe « plus petite dimension » se trompait sur les hélices bipales (l’hélice du biplan tournait à la verticale, de travers).
// Ici : moyeu = barycentre des sommets (les pales sont identiques, il tombe sur l’axe) ; arbre = donné par le nom de la pièce,
// dans le repère des modèles (avant +Z, haut +Y, côté +X) : rotor principal vertical, rotor de queue latéral, hélice et soufflante longitudinales.
import * as THREE from 'three';

const AXES = [
  [/^(Main_Rotor|Upper_Rotor|Lower_Rotor|Front_Rotor|Rear_Rotor|Rotor_(FL|FR|RL|RR))$/, 'y'],
  [/^Tail_Rotor$/, 'x'],
  [/^(Propeller|Fan_L|Fan_R)$/, 'z'],
];
export function axeRotor(nom){ for(const [rx, a] of AXES) if(rx.test(nom || '')) return a; return null; }

// Remplace chaque rotor par un pivot placé sur son moyeu ; renvoie [{ pivot, noeud, nom, axe, rayon }].
// Seul le nœud le plus haut portant un nom de rotor est pris (ses sous-nœuds tournent avec lui, jamais en plus).
export function preparerRotors(racine){
  racine.updateMatrixWorld(true);
  const trouves = [];
  racine.traverse(n => { if(!axeRotor(n.name)) return; for(let p = n.parent; p; p = p.parent) if(axeRotor(p.name)) return; trouves.push(n); });
  const sortie = [], v = new THREE.Vector3();
  for(const n of trouves){
    const parent = n.parent; if(!parent) continue;
    const axe = axeRotor(n.name), inv = new THREE.Matrix4().copy(parent.matrixWorld).invert();
    const somme = new THREE.Vector3(); let nb = 0; const pts = [];
    n.traverse(m => { if(!m.isMesh || !m.geometry.attributes.position) return; const P = m.geometry.attributes.position, rel = new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld);
      const pas = Math.max(1, Math.floor(P.count / 4000));
      for(let i = 0; i < P.count; i += pas){ v.fromBufferAttribute(P, i).applyMatrix4(rel); somme.add(v); pts.push(v.clone()); nb++; } });
    if(!nb) continue;
    const moyeu = somme.multiplyScalar(1 / nb);   // dans le repère du parent
    let rayon = 0; for(const p of pts){ const d = p.clone().sub(moyeu); d[axe] = 0; rayon = Math.max(rayon, d.length()); }
    const pivot = new THREE.Group(); pivot.name = 'pivot_' + n.name; pivot.position.copy(moyeu);
    parent.add(pivot); n.position.sub(moyeu); pivot.add(n); pivot.updateMatrixWorld(true);
    sortie.push({ pivot, noeud:n, nom:n.name, axe, rayon });
  }
  return sortie;
}
