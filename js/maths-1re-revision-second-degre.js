// Ami des mots — v13.26 : maths de 1re, « Révision : évaluation sur le second degré ».
// Un chapitre de révision qui mélange, comme un contrôle de fin de chapitre, les types d’exercices déjà corrigés de 5 chapitres :
// racines et forme factorisée, résolution d’équations, signe du trinôme et inéquations, signe d’un produit ou d’un quotient,
// problèmes. Corrections calculées et vannes de ces chapitres, 6 langues, fiche de révision complète.
(function(){
  'use strict';
  const M = window.MATHS, C = window.AMI_COURS; if(!M || !M.ajouter || !M.G) return;
  // Poids : exercice 1 (racines, signe, inéquation, forme factorisée), 2 (équations), 3 (produit, quotient), 4 (problème).
  const SOURCES = [['1-second-degre', 3], ['1-signe-trinome', 3], ['1-signe-produit-quotient', 3], ['1-nb-solutions', 1], ['1-problemes-second-degre', 2]];
  // Tous les types d’exercices des chapitres sources (10 chacun) deviennent les types du chapitre de révision.
  const types = []; for(const [id, p] of SOURCES){ const l = (M.VARIANTES && M.VARIANTES[id]) || (M.G[id] ? [M.G[id]] : []); for(let i = 0; i < p; i++) types.push(...l); }
  M.ajouter({ variantes:{ '1-revision-second-degre':types }, chapitres:{ '1re':[['1-revision-second-degre', 'Algèbre', 'Révision : évaluation sur le second degré (racines, équations, signes, inéquations, problèmes)',
    'Revision: quadratics test (roots, equations, signs, inequalities, problems)', 'Repaso: evaluación de segundo grado (raíces, ecuaciones, signos, inecuaciones, problemas)', 'Wiederholung: Test quadratische Funktionen (Nullstellen, Gleichungen, Vorzeichen, Ungleichungen, Aufgaben)',
    'Ripasso: verifica sul secondo grado (radici, equazioni, segni, disequazioni, problemi)', 'Revisão: avaliação do segundo grau (raízes, equações, sinais, inequações, problemas)']] } });
  // Rangé avec le second degré dans les trimestres de 1re.
  const T = window.AMI_TRIMESTRES && window.AMI_TRIMESTRES.TRIMESTRES && window.AMI_TRIMESTRES.TRIMESTRES['1re'];
  if(T){ const t = T.find(x => x.chap.includes('1-second-degre')); if(t && !t.chap.includes('1-revision-second-degre')) t.chap.push('1-revision-second-degre'); }
  window.AMI_REVISION_1RE = { id:'1-revision-second-degre', sources:SOURCES.map(s => s[0]) };
  if(!C || !C.ajouter) return;
  C.ajouter('maths/1-revision-second-degre', { titre:'Révision : évaluation sur le second degré',
    essentiel:['f(x) = ax² + bx + c (a ≠ 0). Discriminant : Δ = b² − 4ac.',
      'Δ > 0 : deux racines x₁ = (−b − √Δ) / (2a) et x₂ = (−b + √Δ) / (2a) ; forme factorisée a(x − x₁)(x − x₂).',
      'Δ = 0 : une racine double x₀ = −b / (2a) ; forme factorisée a(x − x₀)². Δ < 0 : aucune racine, pas de forme factorisée.',
      'Signe : « f(x) est du signe de a, sauf entre les racines ». Si Δ ≤ 0, f(x) est du signe de a partout (nul en x₀ si Δ = 0).',
      'Fonction affine mx + p : nulle en x = −p / m, du signe de m à droite de cette valeur, du signe contraire à gauche.',
      'Produit ou quotient : une ligne par facteur, puis la règle des signes. Une valeur qui annule le dénominateur est interdite (double barre ‖) et jamais solution.',
      'Inéquation : on lit le tableau de signes ; crochet fermé sur une racine si l’inégalité est large (≤, ≥), toujours ouvert en ±∞ et sur une valeur interdite.',
      'Problème : nommer l’inconnue et son domaine, traduire en équation ou inéquation, résoudre, conclure par une phrase.'],
    exemple:{ enonce:'f(x) = 2x² − 2x − 12 : racines, tableau de signes, résoudre f(x) ≤ 0, forme factorisée.',
      etapes:['a = 2, b = −2, c = −12, donc Δ = 4 + 96 = 100 > 0 et √Δ = 10.', 'x₁ = (2 − 10) / 4 = −2 et x₂ = (2 + 10) / 4 = 3.',
        'a = 2 > 0 : f(x) est positif avant −2, négatif entre −2 et 3, positif après 3.', 'f(x) ≤ 0 pour S = [−2 ; 3].', 'Forme factorisée : f(x) = 2(x + 2)(x − 3).'] },
    methode:['Écrire a, b, c avec leurs signes avant de calculer Δ.', 'Si b = 0 ou c = 0, factoriser directement (x² = k, ou x(ax + b) = 0) sans Δ.',
      'Toujours passer tout du même côté avant de résoudre : x² = 3x + 10 devient x² − 3x − 10 = 0.', 'Ranger toutes les valeurs remarquables dans l’ordre croissant sur la première ligne du tableau.',
      'Vérifier une solution en la remplaçant dans l’équation de départ.', 'Dans un problème, éliminer les solutions impossibles (longueur négative, nombre non entier…).'],
    pieges:['(−3)² = 9, pas −9 : parenthèses autour de b négatif.', 'Oublier le a devant la forme factorisée : 2x² − 2x − 12 = 2(x + 2)(x − 3).', 'Confondre le signe de a et le signe entre les racines.',
      'Ne pas inverser l’inégalité en multipliant ou divisant par un nombre négatif.', 'Mettre un crochet fermé sur une valeur interdite ou en ±∞.', 'Oublier la phrase de conclusion dans un problème.'],
    vanne:'Prof Pi a calculé Δ = −9 pour (−3)² − 0. Il a révisé ses parenthèses toute la nuit, et maintenant il les met même autour de son café. ☕' });
})();
