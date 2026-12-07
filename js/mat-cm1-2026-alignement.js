// Ami des mots — v13.21 : alignement du CM1 sur les programmes 2026 (cycle 3, en vigueur au CM1 à la rentrée 2026 ; CM2 à la rentrée 2027).
// Rien n’est supprimé : les contenus de l’ancien programme restent disponibles, au CM2 ou sous l’étiquette « ancien programme ».
(function(){
  'use strict';
  const M = window.MATIERES; if(!M || !M.trouver) return;
  const ch = (mid, id) => { const m = M.trouver(mid); return m && m.chapitres.find(c => c.id === id); };
  // 1. Géographie de la France (ancien programme du CM1) et anciens chapitres de sciences : au CM2 seulement.
  //    « Le vivant » reste aux deux niveaux (classification et régimes alimentaires servent aussi au CM1 2026).
  const VERS_CM2 = [['histoire', 'cm-geo'], ['svt', 'cm-corps'], ['svt', 'cm-terre'], ['physique', 'cm-matiere'], ['physique', 'cm-energie'], ['techno', 'cm-objets']];
  const parents = new Set(VERS_CM2.map(([m, i]) => m + '/' + i));
  for(const [mid, id] of VERS_CM2){ const c = ch(mid, id); if(c) c.niv = ['CM2']; }
  for(const mid of new Set(VERS_CM2.map(x => x[0]))){
    const m = M.trouver(mid); if(!m) continue;
    for(const c of m.chapitres) if(c.cible && parents.has(mid + '/' + c.cible)) c.niv = ['CM2'];
  }
  // 2. L’ancien chapitre d’histoire du CM1 (Préhistoire → Empire) reste accessible, marqué « ancien programme ».
  const h = ch('histoire', 'cm1-histoire');
  if(h) h.ancienProgramme = true;
  // Le programme 2026 passe d’abord : l’ancien chapitre et ses exercices ciblés (dates, frise, siècles) se rangent après les nouveaux.
  const mh = M.trouver('histoire');
  if(mh && h){ const anciens = mh.chapitres.filter(c => c === h || c.cible === 'cm1-histoire');
    const reste = mh.chapitres.filter(c => !anciens.includes(c)), apres = reste.reduce((k, c, i) => c.prog2026 ? i : k, -1);
    if(apres >= 0){ reste.splice(apres + 1, 0, ...anciens); mh.chapitres.splice(0, mh.chapitres.length, ...reste); } }
  window.AMI_CM1_2026 = Object.assign(window.AMI_CM1_2026 || {}, { VERS_CM2:VERS_CM2.slice() });
})();
