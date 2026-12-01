// Ami des mots — v10.70 : la SVT de SPÉCIALITÉ devient une matière à part, au même niveau que SES, HGGSP, HLP et NSI.
// Les 9 chapitres de première (js/mat-svt-premiere.js) et les 13 de terminale (js/mat-svt-programme.js) quittent la matière
// « SVT » pour « SVT (spécialité) ». Rien n'est supprimé : les chapitres gardent leur identifiant, leurs fiches de cours et
// leurs traductions (rangées sous « svt/… », retrouvées grâce à ch.src = 'svt'). La progression déjà faite suit
// (jeu.js : les clés « svt:svt-p-… » deviennent « svt-spe:svt-p-… »).
(function(){
  'use strict';
  const M = window.MATIERES; if(!M) return;
  const svt = M.trouver('svt'); if(!svt || M.trouver('svt-spe')) return;
  const SPE = /^svt-[pt]-/;
  const chapitres = svt.chapitres.filter(c => SPE.test(c.id));
  if(!chapitres.length) return;
  for(const c of chapitres) c.src = 'svt';
  svt.chapitres = svt.chapitres.filter(c => !SPE.test(c.id));
  M.ajouter({ id:'svt-spe', alias:'svt', nom:'SVT (spécialité)', ic:'🧬',
    noms:{ en:'Biology and geology (specialty)', es:'SVT (especialidad)', de:'Biologie und Geowissenschaften (Profilfach)', it:'Scienze della vita e della Terra (specialità)', pt:'Ciências da vida e da Terra (especialidade)' },
    examens:{ '1re':'Évaluation de SVT de spécialité · 1re', 'Tle':'Bac blanc de SVT (connaissances)' },
    chapitres });
})();
