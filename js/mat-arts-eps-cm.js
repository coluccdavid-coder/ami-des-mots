// Ami des mots — v13.18 : ARTS et EPS en CM1 et en CM2.
// Les arts plastiques, l’éducation musicale et l’EPS ont un programme commun au cycle 3 (CM1, CM2, 6e) :
// les chapitres qui portent sur ce programme s’ouvrent donc aussi en CM1 et en CM2, avec leurs questions déjà traduites dans les 6 langues.
// En EPS, on garde ceux qui conviennent à l’école primaire (savoir nager, règles, santé et sécurité, olympisme, rôles sociaux).
(function(){
  'use strict';
  const M = window.MATIERES; if(!M || !M.trouver) return;
  const OUVRIR = { arts:['ap-cycle3', 'mu-ecoute', 'mu-pratique'], eps:['eps-nager', 'eps-regles', 'eps-sante', 'eps-olympisme', 'eps-roles'] };
  for(const [mid, ids] of Object.entries(OUVRIR)){
    const m = M.trouver(mid); if(!m) continue;
    for(const id of ids){ const c = m.chapitres.find(x => x.id === id); if(c && !c.niv.includes('CM1')) c.niv = ['CM1', 'CM2'].concat(c.niv); }
  }
  window.AMI_CYCLE3_CM = OUVRIR;
})();
