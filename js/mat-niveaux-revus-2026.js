// Ami des mots — v10.95 : niveaux revus après relecture des écrans (aucune question supprimée).
// Des chapitres du programme de 1re s'affichaient aussi en terminale, à côté des chapitres de terminale :
//  · SES « Marchés, monnaie, socialisation », HGGSP « Puissance, frontières, ONU », HLP « Les pouvoirs de la parole,
//    les représentations du monde » (programmes de 1re) ;
//  · ST2S « Physique-chimie pour la santé », enseignement de spécialité de 1re seulement.
// Ils restent en 1re, et dans le « Cours de l'année » et les révisions mélangées de leur matière.
// Chargé avant js/themes.js, pour que les chapitres « Par thème » reprennent ces niveaux.
(function(){
  'use strict';
  const M = window.MATIERES; if(!M) return;
  const SEULEMENT_1RE = [['ses', 'ses-1re'], ['hggsp', 'hggsp-1re'], ['hlp', 'hlp-1re'], ['st2s', 'st2s-pcs']];
  for(const [mid, cid] of SEULEMENT_1RE){ const m = M.trouver(mid), c = m && m.chapitres.find(x => x.id === cid); if(c) c.niv = ['1re']; }
  M.NIVEAUX_REVUS = (M.NIVEAUX_REVUS || []).concat(SEULEMENT_1RE.map(x => x[1]));
  M.SEULEMENT_1RE = SEULEMENT_1RE;
})();
