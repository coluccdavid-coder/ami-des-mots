// Ami des mots — v13.12 : les classes de CM1 et de CM2 (cycle 3) rejoignent les matières, avant la 6e.
// Une matière n'affiche ces onglets que si elle a déjà des chapitres de CM (voir jeu.js) ; les maths de CM sont dans maths-primaire-cm1/cm2.js.
(function(){
  'use strict';
  const M = window.MATIERES; if(!M || !Array.isArray(M.NIVEAUX)) return;
  if(!M.NIVEAUX.includes('CM1')) M.NIVEAUX.unshift('CM1', 'CM2');
  // v13.94 : les classes de CE1 et de CE2 (cycle 2), avant le CM1 ; les maths de CE sont dans maths-primaire-ce.js, le français dans mat-francais-ce.js.
  if(!M.NIVEAUX.includes('CE1')) M.NIVEAUX.unshift('CE1', 'CE2');
  // v15.28 : la classe de CP (cycle 2), avant le CE1 ; une matière n’affiche l’onglet CP que si elle a des chapitres de CP.
  if(!M.NIVEAUX.includes('CP')) M.NIVEAUX.unshift('CP');
})();
