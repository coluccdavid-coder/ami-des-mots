// Ami des mots — v10.95 : en 1re et en terminale, la matière du tronc commun renvoie vers sa spécialité,
// qui contient le programme complet de la classe (physique-chimie → spécialité physique-chimie, SVT → spécialité SVT).
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  if(!M.cartes['matiere-ecran']) M.cartes['matiere-ecran'] = [];
  M.textes({
    '🎓 Le programme de spécialité':['🎓 The specialty programme', '🎓 El programa de la especialidad', '🎓 Das Programm des Schwerpunktfachs', '🎓 Il programma di specialità', '🎓 O programa da especialidade'],
    'Tous les chapitres de spécialité de {0}, avec fiches de cours, contrôles et sujets de bac':['All the {0} specialty chapters, with revision sheets, tests and baccalauréat papers', 'Todos los capítulos de especialidad de {0}, con fichas, controles y temas del bac', 'Alle Kapitel des Schwerpunktfachs in der {0}, mit Lernkarten, Tests und Abiturthemen', 'Tutti i capitoli di specialità di {0}, con schede, verifiche e tracce del bac', 'Todos os capítulos da especialidade de {0}, com fichas, testes e temas do bac']
  });
  const LIENS = { physique:'physique-spe', svt:'svt-spe' };
  M.cartes['matiere-ecran'].push(() => {
    const A = api(), e = A.etatMatieres(), cible = LIENS[e.derniere], MT = window.MATIERES;
    if(!cible || !['1re', 'Tle'].includes(e.niveau) || !MT || !MT.trouver(cible) || !MT.chapitres(cible, e.niveau).length) return '';
    return '<div class="cartes-anglais"><button class="carte-anglais lien-spe" data-a="matiere" data-v="' + cible + '"><span class="ic">🎓</span><strong>' + A.esc(tx('🎓 Le programme de spécialité').replace(/^🎓 /, '')) + ' · ' + A.esc(MT.nom(MT.trouver(cible))) + '</strong><small>' + A.esc(tx('Tous les chapitres de spécialité de {0}, avec fiches de cours, contrôles et sujets de bac', e.niveau)) + '</small></button></div>';
  });
  window.AMI_LIENS_SPE = { LIENS };
})();
