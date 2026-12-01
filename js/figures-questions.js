// Ami des mots — v10.86 : figures des questions écrites à la main (banques des matières).
// Clé = énoncé d'origine, tel qu'il est écrit dans la banque (français, ou anglais / espagnol pour les banques déjà rédigées dans ces langues).
// La figure reste la même quand la question est traduite (italien, portugais, allemand…), car on la retrouve par l'énoncé d'origine.
// Règle : la figure montre la situation, jamais la réponse (pas de figure pour « comment branche-t-on un ampèremètre ? », par exemple).
(function(){
  'use strict';
  const serie3 = { t:'circuit', serie:['pile', 'L1', 'L2', 'L3'] };
  const derivation3 = { t:'circuit', branches:[['L1'], ['L2'], ['L3']] };
  const serie2 = { t:'circuit', serie:['pile', 'L1', 'L2'] };
  const derivation2 = { t:'circuit', branches:[['L1'], ['L2']] };
  const derivationA = { t:'circuit', branches:[['L1'], ['L2']], avant:['A'], labels:{ A:'' } };
  const ohm = { t:'circuit', serie:['pile', 'R', 'A'], labels:{ R:'10 Ω', A:'0,2 A' }, mesureU:'R' };
  window.FIGURES_QUESTIONS = Object.assign(window.FIGURES_QUESTIONS || {}, {
    // Montages en série et en dérivation (collège, cours de physique)
    'Dans un circuit en série, une lampe grille. Que deviennent les autres ?':serie3,
    'In a series circuit, one bulb blows. What happens to the others?':serie3,
    'En un circuito en serie se funde una bombilla. ¿Qué pasa con las demás?':serie3,
    'Dans un circuit en série, si une lampe grille, les autres :':serie3,
    'Dans un circuit en dérivation, une lampe grille. Que deviennent les autres ?':derivation3,
    'In a parallel circuit, one bulb blows. What happens to the others?':derivation3,
    'En un circuito en paralelo se funde una bombilla. ¿Qué pasa con las demás?':derivation3,
    'Dans un circuit en série, comment est l’intensité ?':serie2,
    'In a series circuit, how does the current behave?':serie2,
    'En un circuito en serie, ¿cómo es la intensidad?':serie2,
    'Dans un circuit en dérivation, comment s’ajoutent les intensités ?':derivationA,
    'In a parallel circuit, how do the currents add up?':derivationA,
    'En un circuito en paralelo, ¿cómo se suman las intensidades?':derivationA,
    'Deux lampes identiques branchées en dérivation sur une pile brillent-elles normalement ?':derivation2,
    // Loi d'Ohm
    'Une résistance de 10 Ω est traversée par un courant de 0,2 A. Quelle est la tension à ses bornes ?':ohm
  });
})();
