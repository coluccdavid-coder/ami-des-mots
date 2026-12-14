// Ami des mots — v14.29 : niveaux ouverts. Les matières expertes et métiers ci-dessous proposent tous leurs chapitres
// de la 3e au supérieur (on garde le niveau conseillé de chaque chapitre dans ch.niv). Chargé après toutes les matières.
(function(){
  'use strict';
  const M = window.MATIERES; if(!M || !M.trouver) return;
  for(const id of ['astrophysicien', 'prototypiste-aero', 'aerospatial']){ const m = M.trouver(id); if(m) m.ouvert = true; }
})();
