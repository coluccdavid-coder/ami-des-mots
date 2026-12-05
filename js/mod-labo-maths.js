// Ami des mots — v12.69 : la carte « 📐 Labo maths » (grapheur, géométrie, programmes à construire, GeoGebra) dans les outils des matières et dans le coin maths.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.carte) return;
  const tx = (...a) => M.tx(...a), esc = s => M.api ? M.api.esc(s) : String(s);
  M.textes({
    'Labo maths : grapheur et géométrie':['Maths lab: graph plotter and geometry', 'Laboratorio de mates: graficador y geometría', 'Mathe-Labor: Funktionsplotter und Geometrie', 'Laboratorio di matematica: grafici e geometria', 'Laboratório de matemática: gráficos e geometria'],
    'Fonctions, figures, programmes de construction, de calcul et algorithmes ; GeoGebra':['Functions, figures, construction and calculation programs, algorithms; GeoGebra', 'Funciones, figuras, programas de construcción y de cálculo, algoritmos; GeoGebra', 'Funktionen, Figuren, Konstruktions- und Rechenprogramme, Algorithmen; GeoGebra', 'Funzioni, figure, programmi di costruzione e di calcolo, algoritmi; GeoGebra', 'Funções, figuras, programas de construção e de cálculo, algoritmos; GeoGebra'],
    'Fonctions, figures, programmes de construction, de calcul et algorithmes':['Functions, figures, construction and calculation programs, algorithms', 'Funciones, figuras, programas de construcción y de cálculo, algoritmos', 'Funktionen, Figuren, Konstruktions- und Rechenprogramme, Algorithmen', 'Funzioni, figure, programmi di costruzione e di calcolo, algoritmi', 'Funções, figuras, programas de construção e de cálculo, algoritmos']
  });
  const CF = () => window.CONFIG_JEU || {}, OF = () => window.OFFRE_AMI || {};
  const ggb = () => CF().GEOGEBRA !== false && (!(CF().MODE_PAYANT || OF().MODE_PAYANT) || CF().GEOGEBRA_LICENCE === true);
  const carte = () => M.carte('labo-maths', '', '📐', esc(tx('Labo maths : grapheur et géométrie')), esc(tx(ggb() ? 'Fonctions, figures, programmes de construction, de calcul et algorithmes ; GeoGebra' : 'Fonctions, figures, programmes de construction, de calcul et algorithmes')));
  M.cartes.matiere.push(carte);
  M.cartes.maths.push(() => '<div class="cartes-anglais">' + carte() + '</div>');
  M.actions['labo-maths'] = v => { location.href = 'labo-maths.html' + (/^(graph|geo|3d|prog|ggb)$/.test(v || '') ? '#onglet=' + v : ''); };
  window.AMI_LABO_MATHS = { geogebraPermis:ggb };
})();
