// Ami des mots — v14.56 : déplacer la vue 3D sans toucher au modèle (atelier, atlas du corps humain, galerie, univers).
// Une croix de déplacement s’ajoute sous le zoom : ↑ ← → ↓ font glisser la vue (caméra et point visé ensemble),
// tant que le bouton reste enfoncé ; ⌖ recentre sur le point visé d’origine. Les flèches du clavier font de même
// (sauf quand une case, une liste ou un curseur a le focus). Le pas suit la distance : on se déplace aussi finement de près que de loin.
import * as THREE from 'three';

const CSS = `
.dpad{display:grid;grid-template-columns:repeat(3,30px);grid-template-rows:repeat(3,30px);gap:3px;margin-top:4px}
.dpad button{width:30px!important;height:30px!important;font-size:15px!important;border-radius:8px!important;touch-action:none;user-select:none;-webkit-user-select:none}
.dpad .vide{visibility:hidden}
.dpad-t{font-size:11px;opacity:.8;letter-spacing:.04em;margin-top:6px}
@media (max-width:700px){.dpad{grid-template-columns:repeat(3,26px);grid-template-rows:repeat(3,26px);gap:2px}.dpad button{width:26px!important;height:26px!important;font-size:13px!important}.dpad-t{display:none}}
.dpad-bascule{display:none}
/* v14.83 : sur téléphone, le bloc de zoom devient compact (+, −, ✥) : plus de grand curseur vertical ni de croix posés sur les panneaux.
   Le zoom à deux doigts reste possible ; ✥ ouvre la croix de déplacement quand on en a besoin. */
@media (max-width:700px){
  #zoom{padding:4px!important;gap:4px!important;border-radius:12px!important;background:rgba(20,26,46,.78)!important}
  #zoom .zr,#zoom-pct,#zoom .zt,#zoom .dpad-t{display:none!important}
  #zoom button{width:38px!important;height:38px!important;font-size:20px!important}
  #zoom .dpad{display:none;margin-top:2px}
  #zoom.dpad-ouvert .dpad{display:grid}
  #zoom.dpad-ouvert .dpad button{width:30px!important;height:30px!important;font-size:14px!important}
  #zoom .dpad-bascule{display:block}
}`;

export function deplacement3D({ cam, ctl, ancre, onDeplace, onRecentrer }){   // onDeplace(vecteur) / onRecentrer() : pour les vues qui suivent un objet (univers)
  if(!cam || !ctl || !ancre) return null;
  if(!document.getElementById('dpad-css')){ const s = document.createElement('style'); s.id = 'dpad-css'; s.textContent = CSS; document.head.appendChild(s); }
  const t = document.createElement('span'); t.className = 'dpad-t'; t.textContent = 'DÉPLACER';
  const pad = document.createElement('div'); pad.className = 'dpad'; pad.setAttribute('role', 'group'); pad.setAttribute('aria-label', 'Déplacer la vue');
  const B = [['', '', ''], ['haut', '↑', 'Déplacer la vue vers le haut'], ['', '', ''],
             ['gauche', '←', 'Déplacer la vue vers la gauche'], ['centre', '⌖', 'Recentrer la vue'], ['droite', '→', 'Déplacer la vue vers la droite'],
             ['', '', ''], ['bas', '↓', 'Déplacer la vue vers le bas'], ['', '', '']];
  for(const [k, txt, aide] of B){
    const b = document.createElement('button'); b.type = 'button';
    if(!k){ b.className = 'vide'; b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); }
    else { b.dataset.dir = k; b.textContent = txt; b.title = aide; b.setAttribute('aria-label', aide); }
    pad.appendChild(b);
  }
  ancre.appendChild(t); ancre.appendChild(pad);
  // v14.83 : bouton ✥ (téléphone seulement, masqué par le CSS sur ordinateur) qui montre ou cache la croix de déplacement
  const bas = document.createElement('button'); bas.type = 'button'; bas.className = 'dpad-bascule'; bas.textContent = '✥'; bas.title = 'Déplacer la vue'; bas.setAttribute('aria-label', 'Afficher ou masquer les flèches de déplacement'); bas.setAttribute('aria-expanded', 'false');
  bas.addEventListener('click', () => { const o = ancre.classList.toggle('dpad-ouvert'); bas.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  ancre.appendChild(bas);

  const droite = new THREE.Vector3(), haut = new THREE.Vector3(), dep = new THREE.Vector3();
  let dir = null, origine = null, dernier = null, boucle = 0, tPrec = 0;
  const VECT = { gauche:[-1, 0], droite:[1, 0], haut:[0, 1], bas:[0, -1] };
  // Le point visé d’origine est noté au premier déplacement, et de nouveau si la page a changé de vue entre-temps (autre modèle, autre organe…).
  function noterOrigine(){ if(!origine || !dernier || ctl.target.distanceTo(dernier) > 1e-6) origine = ctl.target.clone(); }
  function deplacer(dx, dy, facteur){
    cam.updateMatrixWorld(); droite.setFromMatrixColumn(cam.matrixWorld, 0); haut.setFromMatrixColumn(cam.matrixWorld, 1);
    const pas = cam.position.distanceTo(ctl.target) * facteur;
    dep.copy(droite).multiplyScalar(dx * pas).addScaledVector(haut, dy * pas);
    cam.position.add(dep); ctl.target.add(dep); if(onDeplace) onDeplace(dep); ctl.update(); dernier = ctl.target.clone();
  }
  function recentrer(){ if(onRecentrer && onRecentrer()) return; noterOrigine(); dep.copy(origine).sub(ctl.target); cam.position.add(dep); ctl.target.add(dep); ctl.update(); dernier = ctl.target.clone(); }
  function tic(t){
    if(!dir){ boucle = 0; return; }
    const dt = Math.min(0.05, tPrec ? (t - tPrec) / 1000 : 0.016); tPrec = t;
    const [dx, dy] = VECT[dir]; deplacer(dx, dy, 0.6 * dt);   // environ 60 % de la distance par seconde : assez rapide, mais précis
    boucle = requestAnimationFrame(tic);
  }
  function demarrer(d){ if(d === 'centre'){ recentrer(); return; } noterOrigine(); if(dir === d) return; dir = d; tPrec = 0; if(!boucle) boucle = requestAnimationFrame(tic); }
  function arreter(){ dir = null; }

  pad.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-dir]'); if(!b) return; e.preventDefault(); try{ b.setPointerCapture(e.pointerId); }catch(_){} demarrer(b.dataset.dir); });
  for(const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(ev, arreter);
  pad.addEventListener('contextmenu', e => e.preventDefault());
  // Clavier sur les boutons (Entrée, Espace) : un pas net à chaque appui.
  pad.addEventListener('keydown', e => { const b = e.target.closest('button[data-dir]'); if(!b || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); const d = b.dataset.dir; if(d === 'centre') recentrer(); else { noterOrigine(); deplacer(...VECT[d], 0.12); } });
  // Flèches du clavier n’importe où dans la page, sauf dans les champs et curseurs.
  const FL = { ArrowLeft:'gauche', ArrowRight:'droite', ArrowUp:'haut', ArrowDown:'bas' };
  const champ = el => el && (el.closest('input, select, textarea, [contenteditable="true"]'));
  addEventListener('keydown', e => { const d = FL[e.key]; if(!d || e.altKey || e.ctrlKey || e.metaKey || champ(document.activeElement)) return; e.preventDefault(); demarrer(d); });
  addEventListener('keyup', e => { if(FL[e.key] === dir) arreter(); });
  addEventListener('blur', arreter);
  return { deplacer, recentrer, arreter, pad };
}
