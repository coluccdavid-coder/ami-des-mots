// Ami des mots — v13.12 : les classes de CM1 et de CM2 (cycle 3) rejoignent les matières, avant la 6e.
// Une matière n'affiche ces onglets que si elle a déjà des chapitres de CM (voir jeu.js) ; les maths de CM sont dans maths-primaire-cm1/cm2.js.
(function(){
  'use strict';
  const M = window.MATIERES; if(!M || !Array.isArray(M.NIVEAUX)) return;
  if(!M.NIVEAUX.includes('CM1')) M.NIVEAUX.unshift('CM1', 'CM2');
})();
