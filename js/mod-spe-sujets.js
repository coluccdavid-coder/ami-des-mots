// Ami des mots — v10.22 : SPÉCIALITÉS DU BAC GÉNÉRAL — SUJETS RÉDIGÉS type bac 2027 (maths, physique-chimie, SVT), avec corrigé
// détaillé et barème. Format des épreuves : BO spécial n° 4 du 17 septembre 2026 (notes de service du 11-09-2026), session 2027.
// • Mathématiques : 4 h, quatre exercices indépendants (4 à 8 points chacun), 2 points sur 20 de maîtrise de la langue.
// • Physique-chimie, partie écrite : 3 h 30, trois exercices indépendants, sur 20 dont 2 points de maîtrise de la langue
//   (la note finale = 0,8 × écrit + 0,2 × partie pratique d'une heure).
// • SVT, partie écrite : 3 h 30, sur 15 : exercice 1 sur 6 points, exercice 2 sur 7 points, 2 points de maîtrise de la langue
//   (l'ECE d'une heure, sur 5, complète la note).
// La répartition des points entre exercices est celle de ces sujets d'entraînement, dans le cadre fixé par le BO.
// Les situations et les données sont INVENTÉES pour l'exercice (c'est écrit sur chaque document).
// L'élève rédige dans « Ma copie », vérifie sa méthode sans IA, puis compare avec le corrigé question par question.
(function(){
  'use strict';
  const M = window.AMI_MODULES;
  const LANGUE = ['Maîtrise de la langue (2 points)', ['Raisonnements rédigés en phrases complètes, avec les mots justes (fonction dérivée, limite, probabilité conditionnelle, vecteur normal…).', 'Notations correctes, résultats encadrés, orthographe et syntaxe soignées.']];
  const MATHS = [
    { id:'maths-a', titre:'Mathématiques — sujet A (probabilités, suites, fonction exponentielle, espace)', duree:240,
      sujet:'Le sujet comporte quatre exercices indépendants. Toute réponse doit être justifiée. La calculatrice en mode examen est autorisée. 2 points sur 20 évaluent la maîtrise de la langue.',
      texteSujet:[
        'EXERCICE 1 (5 points) — Un test de dépistage (situation inventée)',
        'Dans une population, 2 % des personnes sont porteuses d’une maladie M. Un test est positif chez 95 % des personnes malades et négatif chez 98 % des personnes non malades. On choisit une personne au hasard. On note M l’évènement « la personne est malade » et T « le test est positif ».',
        '1. Construire un arbre pondéré décrivant la situation.',
        '2. Calculer P(M ∩ T).',
        '3. Montrer que P(T) = 0,0386.',
        '4. Calculer la probabilité qu’une personne au test positif soit malade (arrondie au millième), puis interpréter ce résultat.',
        '5. On teste 20 personnes choisies au hasard, de façon indépendante ; X est le nombre de tests positifs. Justifier que X suit une loi binomiale, puis calculer P(X ≥ 1) arrondie au millième.',
        '6. Calculer l’espérance de X et l’interpréter.',
        'EXERCICE 2 (4 points) — Une suite arithmético-géométrique',
        'On considère la suite (uₙ) définie par u₀ = 2 et, pour tout entier naturel n, uₙ₊₁ = 0,8 uₙ + 3.',
        '7. Calculer u₁ et u₂.',
        '8. On pose vₙ = uₙ − 15. Montrer que (vₙ) est géométrique ; préciser sa raison et son premier terme.',
        '9. En déduire l’expression de uₙ en fonction de n, puis la limite de la suite (uₙ).',
        '10. Déterminer le plus petit entier n tel que uₙ > 14, par le calcul, puis écrire une fonction Python qui renvoie cet entier.',
        'EXERCICE 3 (5 points) — Étude d’une fonction',
        'Soit f la fonction définie sur [0 ; +∞[ par f(x) = (2x − 1)e^(−x).',
        '11. Montrer que f′(x) = (3 − 2x)e^(−x).',
        '12. Dresser le tableau de variations de f et donner la valeur exacte de son maximum.',
        '13. Déterminer la limite de f en +∞.',
        '14. Résoudre f(x) = 0 sur [0 ; +∞[.',
        '15. Vérifier que F(x) = (−2x − 1)e^(−x) définit une primitive de f.',
        '16. Calculer la valeur exacte, puis une valeur approchée au millième, de l’intégrale de f entre 0,5 et 3.',
        'EXERCICE 4 (4 points) — Géométrie dans l’espace',
        'Dans un repère orthonormé, on donne A(1 ; 0 ; 2), B(3 ; 1 ; 0), C(0 ; 2 ; 1) et D(4 ; 4 ; 5).',
        '17. Montrer que A, B et C définissent un plan.',
        '18. Montrer que le vecteur n(3 ; 4 ; 5) est normal au plan (ABC) et en déduire une équation cartésienne du plan.',
        '19. Déterminer les coordonnées du projeté orthogonal H de D sur le plan (ABC).',
        '20. En déduire la distance du point D au plan (ABC).'
      ].join('\n'),
      corrige:[
        ['1. Arbre (0,5 point)', ['Premier niveau : P(M) = 0,02 et P(M̄) = 0,98 ; second niveau : P_M(T) = 0,95, P_M(T̄) = 0,05, P_M̄(T) = 0,02, P_M̄(T̄) = 0,98 (0,5).']],
        ['2. P(M ∩ T) (0,5 point)', ['P(M ∩ T) = P(M) × P_M(T) = 0,02 × 0,95 = 0,019 (0,5).']],
        ['3. P(T) (1 point)', ['Formule des probabilités totales : P(T) = P(M ∩ T) + P(M̄ ∩ T) (0,5).', 'P(T) = 0,019 + 0,98 × 0,02 = 0,019 + 0,0196 = 0,0386 (0,5).']],
        ['4. Probabilité conditionnelle (1 point)', ['P_T(M) = P(M ∩ T) ÷ P(T) = 0,019 ÷ 0,0386 ≈ 0,492 (0,5).', 'Interprétation : moins d’une personne sur deux au test positif est réellement malade ; il faut un second examen pour confirmer (0,5).']],
        ['5. Loi binomiale (1,5 point)', ['Répétition de 20 épreuves identiques et indépendantes à deux issues, succès « test positif » de probabilité p = 0,0386 : X suit la loi B(20 ; 0,0386) (0,5).', 'P(X ≥ 1) = 1 − P(X = 0) = 1 − 0,9614²⁰ (0,5).', 'P(X ≥ 1) ≈ 0,545 (0,5).']],
        ['6. Espérance (0,5 point)', ['E(X) = n × p = 20 × 0,0386 = 0,772 : en moyenne, environ 0,8 test positif par groupe de 20 personnes (0,5).']],
        ['7. Premiers termes (0,5 point)', ['u₁ = 0,8 × 2 + 3 = 4,6 et u₂ = 0,8 × 4,6 + 3 = 6,68 (0,5).']],
        ['8. Suite géométrique (1 point)', ['vₙ₊₁ = uₙ₊₁ − 15 = 0,8 uₙ − 12 = 0,8 (uₙ − 15) = 0,8 vₙ (0,5).', '(vₙ) est géométrique de raison 0,8 et de premier terme v₀ = 2 − 15 = −13 (0,5).']],
        ['9. Expression et limite (1 point)', ['vₙ = −13 × 0,8ⁿ donc uₙ = 15 − 13 × 0,8ⁿ (0,5).', 'Comme 0 < 0,8 < 1, 0,8ⁿ tend vers 0 : la suite (uₙ) converge vers 15 (0,5).']],
        ['10. Seuil et algorithme (1,5 point)', ['uₙ > 14 ⟺ 13 × 0,8ⁿ < 1 ⟺ 0,8ⁿ < 1/13 ⟺ n > ln(1/13) ÷ ln(0,8) ≈ 11,49 (le sens change car ln(0,8) < 0) ; donc n = 12 (1).', 'def seuil():\n    n, u = 0, 2\n    while u <= 14:\n        u = 0.8 * u + 3\n        n = n + 1\n    return n   (0,5)']],
        ['11. Dérivée (1 point)', ['f = u × v avec u(x) = 2x − 1, v(x) = e^(−x) ; f′(x) = 2e^(−x) − (2x − 1)e^(−x) (0,5).', 'f′(x) = (2 − 2x + 1)e^(−x) = (3 − 2x)e^(−x) (0,5).']],
        ['12. Variations (1 point)', ['e^(−x) > 0, donc f′(x) a le signe de 3 − 2x : f est croissante sur [0 ; 1,5] et décroissante sur [1,5 ; +∞[ (0,5).', 'Maximum : f(1,5) = 2e^(−1,5) ≈ 0,446 ; f(0) = −1 (0,5).']],
        ['13. Limite en +∞ (0,5 point)', ['f(x) = 2x e^(−x) − e^(−x) ; par croissances comparées, x e^(−x) tend vers 0, et e^(−x) tend vers 0 : la limite est 0 (0,5).']],
        ['14. Équation (0,5 point)', ['e^(−x) ≠ 0, donc f(x) = 0 ⟺ 2x − 1 = 0 ⟺ x = 0,5 (0,5).']],
        ['15. Primitive (1 point)', ['F′(x) = −2e^(−x) − (−2x − 1)e^(−x) = (−2 + 2x + 1)e^(−x) = (2x − 1)e^(−x) = f(x) (1).']],
        ['16. Intégrale (1 point)', ['Intégrale = F(3) − F(0,5) = −7e^(−3) + 2e^(−0,5) (0,5).', 'Valeur approchée : 2 × 0,6065 − 7 × 0,0498 ≈ 0,865 ; f est positive sur [0,5 ; 3], c’est l’aire sous la courbe en unités d’aire (0,5).']],
        ['17. Plan (0,5 point)', ['AB(2 ; 1 ; −2) et AC(−1 ; 2 ; −1) ne sont pas colinéaires (2 ÷ (−1) ≠ 1 ÷ 2) : A, B, C ne sont pas alignés et définissent un plan (0,5).']],
        ['18. Vecteur normal et équation (1 point)', ['n · AB = 6 + 4 − 10 = 0 et n · AC = −3 + 8 − 5 = 0 : n est orthogonal à deux vecteurs non colinéaires du plan (0,5).', 'Équation 3x + 4y + 5z + d = 0 ; A appartient au plan : 3 + 10 + d = 0, d = −13 ; (ABC) : 3x + 4y + 5z − 13 = 0 (0,5).']],
        ['19. Projeté orthogonal (1,5 point)', ['Droite passant par D et dirigée par n : x = 4 + 3t, y = 4 + 4t, z = 5 + 5t (0,5).', 'On remplace dans l’équation du plan : 12 + 9t + 16 + 16t + 25 + 25t − 13 = 0, soit 40 + 50t = 0, t = −0,8 (0,5).', 'H(1,6 ; 0,8 ; 1) (0,5).']],
        ['20. Distance (1 point)', ['DH = |t| × ‖n‖ = 0,8 × √50 = 4√2 ≈ 5,66 (1).']],
        LANGUE
      ] },
    { id:'maths-b', titre:'Mathématiques — sujet B (équation différentielle, dénombrement, récurrence, variables aléatoires)', duree:240,
      sujet:'Le sujet comporte quatre exercices indépendants. Toute réponse doit être justifiée. La calculatrice en mode examen est autorisée. 2 points sur 20 évaluent la maîtrise de la langue.',
      texteSujet:[
        'EXERCICE 1 (5 points) — Le refroidissement d’une tasse de thé (situation inventée)',
        'Un thé est servi à 90 °C dans une pièce à 20 °C. Sa température θ(t), en °C, après t minutes vérifie θ′(t) = −0,05 θ(t) + 1.',
        '1. Résoudre l’équation différentielle y′ = −0,05 y + 1.',
        '2. En déduire θ(t), sachant que θ(0) = 90.',
        '3. Calculer la température du thé au bout de 10 minutes (au dixième).',
        '4. Au bout de combien de minutes le thé atteint-il 40 °C ? Donner la valeur exacte puis arrondie à la minute.',
        '5. Déterminer la limite de θ(t) quand t tend vers +∞ et l’interpréter.',
        'EXERCICE 2 (4 points) — Dénombrement',
        '6. Combien de codes à 4 chiffres (de 0 à 9) peut-on former ?',
        '7. Combien de ces codes ont leurs 4 chiffres tous différents ?',
        '8. Combien de codes contiennent au moins une fois le chiffre 7 ?',
        '9. Dans un club de 12 membres, combien de façons y a-t-il de choisir un groupe de 3 personnes ? puis un président et deux autres membres du bureau ?',
        'EXERCICE 3 (4 points) — Suite et récurrence',
        'On considère la suite définie par u₀ = 1 et uₙ₊₁ = √(2uₙ + 3), et la fonction g(x) = √(2x + 3) sur [0 ; 3].',
        '10. Calculer u₁.',
        '11. Démontrer par récurrence que, pour tout n, 0 ≤ uₙ ≤ uₙ₊₁ ≤ 3.',
        '12. En déduire que la suite converge.',
        '13. Déterminer sa limite.',
        'EXERCICE 4 (5 points) — Un jeu de dé',
        'Un joueur lance un dé équilibré à six faces. S’il obtient 6, il gagne 10 € ; s’il obtient 4 ou 5, il gagne 2 € ; sinon, il perd 3 €. X est son gain algébrique.',
        '14. Donner la loi de probabilité de X.',
        '15. Calculer E(X). Le jeu est-il favorable au joueur ?',
        '16. Calculer V(X) et l’écart type de X (au centième).',
        '17. Il joue 50 parties indépendantes ; S est la somme de ses gains. Calculer E(S) et V(S).',
        '18. À l’aide de l’inégalité de Bienaymé-Tchebychev, majorer la probabilité que S s’écarte de son espérance d’au moins 100 €.'
      ].join('\n'),
      corrige:[
        ['1. Résolution (1,5 point)', ['Solution constante : y = 1 ÷ 0,05 = 20 (0,5).', 'Solutions de y′ = −0,05 y : y = C e^(−0,05t) (0,5).', 'Solutions générales : y(t) = 20 + C e^(−0,05t), C réel (0,5).']],
        ['2. Condition initiale (0,5 point)', ['θ(0) = 20 + C = 90, donc C = 70 et θ(t) = 20 + 70 e^(−0,05t) (0,5).']],
        ['3. Température à 10 min (1 point)', ['θ(10) = 20 + 70 e^(−0,5) ≈ 20 + 42,5 = 62,5 °C (1).']],
        ['4. Temps pour atteindre 40 °C (1,5 point)', ['20 + 70 e^(−0,05t) = 40 ⟺ e^(−0,05t) = 2/7 (0,5).', 't = −ln(2/7) ÷ 0,05 = 20 ln(3,5) (0,5).', 't ≈ 25 minutes (0,5).']],
        ['5. Limite (0,5 point)', ['e^(−0,05t) tend vers 0 : θ(t) tend vers 20 ; le thé finit à la température de la pièce (0,5).']],
        ['6. Nombre de codes (0,5 point)', ['4-uplets de {0, …, 9} : 10⁴ = 10 000 codes (0,5).']],
        ['7. Chiffres distincts (1 point)', ['Arrangements : 10 × 9 × 8 × 7 = 5 040 codes (1).']],
        ['8. Au moins un 7 (1 point)', ['Complémentaire : codes sans 7 : 9⁴ = 6 561 ; donc 10 000 − 6 561 = 3 439 codes (1).']],
        ['9. Combinaisons (1,5 point)', ['Groupe de 3 : (12 parmi 3) = 12 × 11 × 10 ÷ 6 = 220 (0,5).', 'Président puis 2 membres parmi les 11 autres : 12 × (11 parmi 2) = 12 × 55 = 660 (1).']],
        ['10. Premier terme (0,5 point)', ['u₁ = √(2 + 3) = √5 ≈ 2,24 (0,5).']],
        ['11. Récurrence (1,5 point)', ['Initialisation : 0 ≤ u₀ = 1 ≤ u₁ = √5 ≤ 3 (0,5).', 'Hérédité : g est croissante sur [0 ; 3] (composée de fonctions croissantes) ; si 0 ≤ uₙ ≤ uₙ₊₁ ≤ 3, alors g(0) ≤ g(uₙ) ≤ g(uₙ₊₁) ≤ g(3), soit √3 ≤ uₙ₊₁ ≤ uₙ₊₂ ≤ 3, donc 0 ≤ uₙ₊₁ ≤ uₙ₊₂ ≤ 3 (0,5).', 'Conclusion : la propriété est vraie pour tout entier n (0,5).']],
        ['12. Convergence (0,5 point)', ['La suite est croissante et majorée par 3 : elle converge (théorème de la limite monotone) (0,5).']],
        ['13. Limite (1,5 point)', ['g est continue, donc la limite ℓ vérifie ℓ = √(2ℓ + 3), avec 0 ≤ ℓ ≤ 3 (0,5).', 'ℓ² = 2ℓ + 3 ⟺ ℓ² − 2ℓ − 3 = 0 ⟺ ℓ = 3 ou ℓ = −1 (0,5).', 'Comme ℓ ≥ 0, la suite converge vers 3 (0,5).']],
        ['14. Loi de X (1 point)', ['P(X = 10) = 1/6 ; P(X = 2) = 2/6 = 1/3 ; P(X = −3) = 3/6 = 1/2 ; la somme vaut 1 (1).']],
        ['15. Espérance (1 point)', ['E(X) = 10 × 1/6 + 2 × 1/3 − 3 × 1/2 = (10 + 4 − 9) ÷ 6 = 5/6 ≈ 0,83 € (0,5).', 'E(X) > 0 : le jeu est favorable au joueur, il gagne en moyenne environ 0,83 € par partie (0,5).']],
        ['16. Variance et écart type (1 point)', ['E(X²) = 100/6 + 4 × 2/6 + 9 × 3/6 = 135/6 = 22,5 (0,5).', 'V(X) = 22,5 − (5/6)² ≈ 21,81 et σ(X) ≈ 4,67 € (0,5).']],
        ['17. Somme de variables indépendantes (1 point)', ['E(S) = 50 × 5/6 ≈ 41,67 € (0,5).', 'Parties indépendantes : V(S) = 50 × V(X) ≈ 1 090,3 (0,5).']],
        ['18. Bienaymé-Tchebychev (1 point)', ['P(|S − E(S)| ≥ 100) ≤ V(S) ÷ 100² ≈ 1 090,3 ÷ 10 000 ≈ 0,109 (1).']],
        LANGUE
      ] }
  ];
  const LANGUE_PC = ['Maîtrise de la langue (2 points)', ['Démarches rédigées : formule littérale, application numérique, résultat avec unité et nombre de chiffres significatifs adapté, phrase de conclusion.', 'Vocabulaire exact (équivalence, demi-vie, rendement…), orthographe et syntaxe soignées.']];
  const PC = [
    { id:'pc-a', titre:'Physique-chimie — sujet A (titrage d’un vinaigre, mouvement d’un ballon, diffraction)', duree:210,
      sujet:'Le sujet comporte trois exercices indépendants. Les réponses doivent être rédigées et justifiées. La calculatrice est autorisée. 2 points sur 20 évaluent la maîtrise de la langue.',
      texteSujet:[
        'EXERCICE 1 (9 points) — L’acidité d’un vinaigre (données inventées)',
        'L’étiquette d’un vinaigre indique « 8° ». On dilue ce vinaigre 10 fois, puis on titre Vₐ = 10,0 mL de la solution diluée par une solution d’hydroxyde de sodium de concentration c_b = 0,100 mol·L⁻¹. Le volume à l’équivalence est V_E = 14,0 mL. Données : M(CH₃COOH) = 60,0 g·mol⁻¹ ; masse volumique du vinaigre : 1 010 g·L⁻¹ ; pKₐ(CH₃COOH/CH₃COO⁻) = 4,76. Le degré d’un vinaigre est la masse (en g) d’acide éthanoïque dans 100 g de vinaigre.',
        '1. Écrire l’équation de la réaction support du titrage.',
        '2. Définir l’équivalence et en déduire la concentration c de la solution diluée.',
        '3. En déduire la concentration en quantité de matière du vinaigre.',
        '4. Calculer sa concentration en masse.',
        '5. Calculer le degré du vinaigre et le comparer à l’étiquette.',
        '6. Que vaut le pH à la demi-équivalence ? Justifier.',
        '7. Choisir un indicateur coloré parmi : hélianthine (3,1 – 4,4), bleu de bromothymol (6,0 – 7,6), phénolphtaléine (8,2 – 10,0). Justifier.',
        '8. On suit le titrage par conductimétrie. Expliquer pourquoi la conductivité augmente fortement après l’équivalence.',
        '9. Tracer le diagramme de prédominance du couple et indiquer l’espèce prédominante dans le vinaigre, dont le pH vaut environ 2,5.',
        'EXERCICE 2 (5 points) — Un lancer de ballon',
        'Un ballon est lancé depuis une hauteur h = 2,0 m avec une vitesse v₀ = 10 m·s⁻¹ faisant un angle α = 45° avec l’horizontale. On néglige les frottements ; g = 9,81 m·s⁻².',
        '10. Appliquer la deuxième loi de Newton au ballon dans le référentiel terrestre, supposé galiléen.',
        '11. Établir les équations horaires x(t) et z(t).',
        '12. En déduire l’équation de la trajectoire.',
        '13. Calculer la hauteur maximale atteinte par le ballon.',
        'EXERCICE 3 (4 points) — Mesurer une longueur d’onde',
        'Un laser éclaire une fente de largeur a = 0,10 mm. Sur un écran placé à D = 2,00 m, la tache centrale mesure L = 2,6 cm.',
        '14. Nommer le phénomène observé.',
        '15. Donner la relation entre l’écart angulaire θ, la longueur d’onde λ et a, puis exprimer θ en fonction de L et D (petits angles).',
        '16. Calculer λ et indiquer la couleur du laser.',
        '17. Comment évolue L si l’on utilise une fente deux fois plus fine ? Justifier.'
      ].join('\n'),
      corrige:[
        ['1. Équation (1 point)', ['CH₃COOH(aq) + HO⁻(aq) → CH₃COO⁻(aq) + H₂O(l) (1).']],
        ['2. Équivalence (1,5 point)', ['À l’équivalence, les réactifs ont été introduits dans les proportions stœchiométriques : n(acide) = n(HO⁻ versés) (0,5).', 'c × Vₐ = c_b × V_E, donc c = c_b × V_E ÷ Vₐ (0,5).', 'c = 0,100 × 14,0 ÷ 10,0 = 0,140 mol·L⁻¹ (0,5).']],
        ['3. Concentration du vinaigre (0,5 point)', ['Dilution par 10 : c₀ = 10 × c = 1,40 mol·L⁻¹ (0,5).']],
        ['4. Concentration en masse (1 point)', ['t = c₀ × M = 1,40 × 60,0 = 84,0 g·L⁻¹ (1).']],
        ['5. Degré (1 point)', ['Dans 1 L, soit 1 010 g de vinaigre, il y a 84,0 g d’acide : degré = 84,0 ÷ 1 010 × 100 ≈ 8,3 (0,5).', 'Valeur proche de l’étiquette (8°) : écart d’environ 4 %, compatible avec les incertitudes de mesure (0,5).']],
        ['6. Demi-équivalence (1 point)', ['À la demi-équivalence, [CH₃COOH] = [CH₃COO⁻], donc pH = pKₐ + log(1) = pKₐ = 4,76 (1).']],
        ['7. Indicateur coloré (1 point)', ['À l’équivalence, la solution contient la base CH₃COO⁻ : le pH est basique (environ 8 à 9) (0,5).', 'Il faut un indicateur dont la zone de virage contient ce pH : la phénolphtaléine (0,5).']],
        ['8. Conductimétrie (1 point)', ['Avant l’équivalence, les ions HO⁻ versés sont consommés et remplacés par des ions CH₃COO⁻ : la conductivité augmente peu (0,5).', 'Après, les ions HO⁻ et Na⁺ s’accumulent ; HO⁻ a une conductivité ionique molaire élevée : la conductivité augmente fortement (0,5).']],
        ['9. Prédominance (1 point)', ['Diagramme : CH₃COOH prédomine pour pH < 4,76, CH₃COO⁻ pour pH > 4,76 (0,5).', 'pH ≈ 2,5 < pKₐ : l’acide éthanoïque CH₃COOH prédomine dans le vinaigre (0,5).']],
        ['10. Deuxième loi de Newton (1 point)', ['Système : le ballon ; seule force : le poids P = m g (0,5).', 'm a = m g, donc a = g : vecteur vertical, vers le bas, de norme 9,81 m·s⁻² (0,5).']],
        ['11. Équations horaires (1,5 point)', ['aₓ = 0 et a_z = −g ; on intègre avec v₀ₓ = v₀ cos α et v₀_z = v₀ sin α (0,5).', 'x(t) = v₀ cos α × t (0,5).', 'z(t) = −½ g t² + v₀ sin α × t + h (0,5).']],
        ['12. Trajectoire (1 point)', ['t = x ÷ (v₀ cos α), donc z(x) = −g x² ÷ (2 v₀² cos² α) + x tan α + h : une parabole (1).']],
        ['13. Hauteur maximale (1,5 point)', ['Au sommet, v_z = 0 : t = v₀ sin α ÷ g = 10 × 0,707 ÷ 9,81 ≈ 0,72 s (0,5).', 'z_max = h + (v₀ sin α)² ÷ (2g) = 2,0 + 50 ÷ 19,62 (0,5).', 'z_max ≈ 4,5 m (0,5).']],
        ['14. Phénomène (0,5 point)', ['Diffraction de la lumière par la fente (0,5).']],
        ['15. Relations (1 point)', ['θ = λ ÷ a (0,5).', 'tan θ = (L/2) ÷ D ≈ θ, donc θ = L ÷ (2D) (0,5).']],
        ['16. Longueur d’onde (1,5 point)', ['λ = a × L ÷ (2D) (0,5).', 'λ = 0,10 × 10⁻³ × 2,6 × 10⁻² ÷ 4,00 = 6,5 × 10⁻⁷ m = 650 nm (0,5).', 'Lumière rouge (0,5).']],
        ['17. Fente plus fine (1 point)', ['L = 2λD ÷ a : L est inversement proportionnelle à a ; si a est divisée par 2, la tache centrale est deux fois plus large (5,2 cm) (1).']],
        LANGUE_PC
      ] },
    { id:'pc-b', titre:'Physique-chimie — sujet B (cinétique de l’eau oxygénée, bouilloire, condensateur)', duree:210,
      sujet:'Le sujet comporte trois exercices indépendants. Les réponses doivent être rédigées et justifiées. La calculatrice est autorisée. 2 points sur 20 évaluent la maîtrise de la langue.',
      texteSujet:[
        'EXERCICE 1 (8 points) — La décomposition de l’eau oxygénée (données inventées)',
        'L’eau oxygénée se décompose lentement selon 2 H₂O₂(aq) → 2 H₂O(l) + O₂(g). À 20 °C, en présence d’ions fer(III), la réaction suit une loi de vitesse d’ordre 1 par rapport à H₂O₂, de constante k = 0,035 min⁻¹. À t = 0, [H₂O₂]₀ = 0,80 mol·L⁻¹.',
        '1. Identifier les deux couples oxydant-réducteur mis en jeu et nommer ce type de réaction.',
        '2. Définir la vitesse volumique de disparition de H₂O₂.',
        '3. Établir l’expression de [H₂O₂](t).',
        '4. Définir et calculer le temps de demi-réaction.',
        '5. Calculer [H₂O₂] au bout d’une heure.',
        '6. Quel est le rôle des ions fer(III) ? Justifier.',
        '7. Citer un autre facteur cinétique et son effet.',
        'EXERCICE 2 (5 points) — Une bouilloire',
        'Une bouilloire de puissance P = 2 000 W chauffe 1,0 L d’eau de 20 °C à 100 °C en 3 min. Capacité thermique massique de l’eau : c = 4 180 J·kg⁻¹·K⁻¹ ; 1,0 L d’eau a une masse de 1,0 kg.',
        '8. Calculer l’énergie reçue par l’eau.',
        '9. Calculer l’énergie électrique consommée.',
        '10. Calculer le rendement de la bouilloire.',
        '11. Expliquer d’où viennent les pertes et nommer les modes de transfert thermique.',
        '12. Écrire le premier principe de la thermodynamique pour l’eau.',
        'EXERCICE 3 (5 points) — Charge d’un condensateur',
        'Un condensateur de capacité C = 100 µF, initialement déchargé, est chargé à travers un conducteur ohmique R = 10 kΩ par un générateur de tension E = 5,0 V.',
        '13. Calculer la constante de temps τ.',
        '14. Établir l’équation différentielle vérifiée par u_C(t).',
        '15. Donner la solution u_C(t).',
        '16. Calculer u_C au bout de 5 s et conclure.',
        '17. Calculer l’énergie stockée dans le condensateur chargé.'
      ].join('\n'),
      corrige:[
        ['1. Couples (1 point)', ['H₂O₂/H₂O (H₂O₂ oxydant) et O₂/H₂O₂ (H₂O₂ réducteur) (0,5).', 'H₂O₂ joue les deux rôles : c’est une dismutation (0,5).']],
        ['2. Vitesse (1 point)', ['v = −d[H₂O₂]/dt, en mol·L⁻¹·min⁻¹ (1).']],
        ['3. Loi d’ordre 1 (1,5 point)', ['Ordre 1 : −d[H₂O₂]/dt = k[H₂O₂] (0,5).', 'Solution : [H₂O₂](t) = [H₂O₂]₀ e^(−kt) (0,5).', '[H₂O₂](t) = 0,80 e^(−0,035t) (0,5).']],
        ['4. Temps de demi-réaction (1,5 point)', ['Durée au bout de laquelle la moitié du réactif limitant a disparu (0,5).', 'Ordre 1 : t₁/₂ = ln 2 ÷ k (0,5).', 't₁/₂ = 0,693 ÷ 0,035 ≈ 20 min (0,5).']],
        ['5. Concentration à 60 min (1 point)', ['[H₂O₂] = 0,80 e^(−2,1) ≈ 0,80 × 0,122 ≈ 0,098 mol·L⁻¹ (1).']],
        ['6. Catalyseur (1 point)', ['Les ions fer(III) sont un catalyseur : ils accélèrent la réaction (0,5).', 'Ils n’apparaissent pas dans l’équation bilan et ne modifient pas l’état final (0,5).']],
        ['7. Facteur cinétique (1 point)', ['La température : plus elle est élevée, plus la réaction est rapide (ou : la concentration initiale du réactif) (1).']],
        ['8. Énergie reçue (1,5 point)', ['Q = m × c × ΔT (0,5).', 'Q = 1,0 × 4 180 × 80 = 3,3 × 10⁵ J (1).']],
        ['9. Énergie électrique (1 point)', ['E = P × Δt = 2 000 × 180 = 3,6 × 10⁵ J (1).']],
        ['10. Rendement (1 point)', ['η = Q ÷ E = 334 400 ÷ 360 000 ≈ 0,93, soit 93 % (1).']],
        ['11. Pertes (1 point)', ['Une partie de l’énergie chauffe la bouilloire et l’air : transferts thermiques par conduction, convection et rayonnement (1).']],
        ['12. Premier principe (0,5 point)', ['ΔU = W + Q ; pour l’eau, sans travail, ΔU = Q = m c ΔT (0,5).']],
        ['13. Constante de temps (1 point)', ['τ = R × C = 10 × 10³ × 100 × 10⁻⁶ = 1,0 s (1).']],
        ['14. Équation différentielle (1,5 point)', ['Loi des mailles : E = u_R + u_C = R i + u_C (0,5).', 'i = C du_C/dt (0,5).', 'Donc RC du_C/dt + u_C = E (0,5).']],
        ['15. Solution (1 point)', ['u_C(t) = E (1 − e^(−t/τ)) = 5,0 (1 − e^(−t)) (1).']],
        ['16. Fin de charge (1 point)', ['u_C(5 s) = 5,0 (1 − e^(−5)) ≈ 4,97 V, soit plus de 99 % de E : à 5τ, on considère le condensateur chargé (1).']],
        ['17. Énergie (0,5 point)', ['W = ½ C E² = 0,5 × 100 × 10⁻⁶ × 5,0² = 1,25 × 10⁻³ J (0,5).']],
        LANGUE_PC
      ] }
  ];
  const LANGUE_SVT = ['Maîtrise de la langue (2 points)', ['Textes construits (introduction, paragraphes liés, conclusion), vocabulaire scientifique exact, schémas titrés et légendés.', 'Orthographe et syntaxe soignées.']];
  const SVT = [
    { id:'svt-a', titre:'SVT — sujet A (méiose et fécondation ; climats du passé)', duree:210,
      sujet:'Partie écrite sur 15 points : exercice 1 (6 points), exercice 2 (7 points), maîtrise de la langue (2 points). Exercice 1 : réponse rédigée et structurée, avec un schéma. Exercice 2 : exploitez les documents et vos connaissances.',
      texteSujet:[
        'EXERCICE 1 (6 points) — Génétique et évolution',
        '1. Expliquer comment la méiose et la fécondation assurent à la fois la stabilité du caryotype d’une génération à l’autre et la diversité génétique des individus. Votre exposé comportera une introduction, un développement structuré, une conclusion et au moins un schéma.',
        'EXERCICE 2 (7 points) — Les climats de la Terre (données simplifiées)',
        'Document 1 — Dans une carotte de glace de l’Antarctique, le δ¹⁸O de la glace varie entre environ −58 ‰ (au plus froid) et −50 ‰ (au plus chaud) ; les valeurs basses se retrouvent vers −20 000 ans et −140 000 ans, les valeurs hautes vers −125 000 ans et aujourd’hui. Plus le δ¹⁸O de la glace est faible, plus la température était basse.',
        'Document 2 — Les bulles d’air piégées dans la même glace contiennent environ 180 ppm de CO₂ vers −20 000 ans et environ 280 ppm vers −125 000 ans et avant la révolution industrielle.',
        'Document 3 — Mesures atmosphériques récentes : la concentration en CO₂ dépasse aujourd’hui 420 ppm ; elle augmente d’environ 2 ppm par an.',
        '2. À partir du document 1, identifier les périodes glaciaires et interglaciaires.',
        '3. À partir des documents 1 et 2, décrire la relation entre la concentration en CO₂ et la température.',
        '4. Expliquer le mécanisme par lequel le CO₂ peut modifier la température moyenne de la Terre.',
        '5. À l’aide du document 3 et de vos connaissances, montrer que la situation actuelle est sans équivalent dans les variations naturelles enregistrées et en indiquer l’origine.'
      ].join('\n'),
      corrige:[
        ['1. Synthèse : méiose et fécondation (6 points)', ['Introduction : l’espèce humaine a 2n = 46 chromosomes ; la reproduction sexuée conserve ce nombre tout en produisant des individus tous différents. Problème posé (0,5).', 'Méiose, réduction chromosomique : une réplication puis deux divisions ; la division I sépare les chromosomes homologues, d’où des cellules à n = 23 chromosomes (1).', 'Brassage interchromosomique : en anaphase I, chaque paire d’homologues se répartit au hasard, indépendamment des autres : 2²³ combinaisons (1,5).', 'Brassage intrachromosomique : en prophase I, des crossing-over entre chromatides d’homologues appariés échangent des segments et créent de nouvelles associations d’allèles (1,5).', 'Fécondation : la réunion de deux gamètes à n rétablit 2n ; la rencontre au hasard des gamètes amplifie la diversité (1).', 'Conclusion et schéma : méiose et fécondation alternent, assurent stabilité et diversité ; schéma titré et légendé d’une cellule à 2n = 4 en anaphase I avec un crossing-over (0,5).']],
        ['2. Périodes glaciaires (1,5 point)', ['Valeurs basses de δ¹⁸O (vers −58 ‰) : périodes froides, glaciaires, vers −20 000 et −140 000 ans (0,75).', 'Valeurs hautes (vers −50 ‰) : interglaciaires, vers −125 000 ans et aujourd’hui (0,75).']],
        ['3. CO₂ et température (1,5 point)', ['Les variations sont parallèles : 180 ppm pendant le glaciaire, 280 ppm pendant les interglaciaires (doc. 1 et 2) (1).', 'Corrélation positive : plus de CO₂ va avec des températures plus élevées (une corrélation ne suffit pas à prouver la cause) (0,5).']],
        ['4. Effet de serre (1,5 point)', ['La surface terrestre, chauffée par le rayonnement solaire, émet un rayonnement infrarouge (0,5).', 'Le CO₂ absorbe une partie de cet infrarouge et en réémet vers le sol : la surface se réchauffe davantage (0,5).', 'Plus de CO₂ renforce l’effet de serre ; les variations orbitales déclenchent les cycles, le CO₂ les amplifie (rétroaction) (0,5).']],
        ['5. Situation actuelle (2,5 points)', ['Plus de 420 ppm : très au-dessus du maximum naturel de 280 ppm enregistré dans la glace (doc. 2 et 3) (1).', 'Vitesse : environ 2 ppm par an, alors que le passage de 180 à 280 ppm a pris des milliers d’années (0,5).', 'Origine : la combustion des énergies fossiles (charbon, pétrole, gaz) et la déforestation depuis la révolution industrielle, soit une origine humaine (0,5).', 'Conséquence : renforcement de l’effet de serre et réchauffement climatique actuel (0,5).']],
        LANGUE_SVT
      ] },
    { id:'svt-b', titre:'SVT — sujet B (réflexe myotatique ; datation d’un granite)', duree:210,
      sujet:'Partie écrite sur 15 points : exercice 1 (6 points), exercice 2 (7 points), maîtrise de la langue (2 points). Exercice 1 : réponse rédigée et structurée, avec un schéma. Exercice 2 : exploitez les documents et vos connaissances.',
      texteSujet:[
        'EXERCICE 1 (6 points) — Comportements, mouvement et système nerveux',
        '1. Expliquer comment le réflexe myotatique participe au maintien de la posture, de l’étirement du muscle jusqu’à sa contraction. Votre exposé comportera une introduction, un développement structuré, une conclusion et un schéma du circuit nerveux.',
        'EXERCICE 2 (7 points) — À la recherche du passé géologique (données inventées)',
        'Document 1 — Une coupe montre trois couches sédimentaires horizontales, de bas en haut S1, S2 et S3. Un granite G traverse S1 et S2 mais est recouvert par S3, qui n’est pas traversée. Une faille F décale S1, S2, S3 et le granite.',
        'Document 2 — Datation du granite par le couple potassium 40 / argon 40 : il reste 80 % du potassium 40 présent lors de la cristallisation. Demi-vie du potassium 40 : 1,25 milliard d’années. L’argon est un gaz qui s’échappe du magma tant qu’il est liquide.',
        'Document 3 — La couche S3 contient des nummulites, fossiles fréquents à l’Éocène (environ −56 à −34 millions d’années).',
        '2. À partir du document 1, établir la chronologie relative des évènements en nommant les principes utilisés.',
        '3. Calculer l’âge du granite (document 2), en détaillant le calcul.',
        '4. En utilisant les documents 1 à 3, encadrer l’âge de la couche S3 et de la faille F.',
        '5. Expliquer pourquoi l’« horloge » potassium-argon démarre au moment de la cristallisation du granite.'
      ].join('\n'),
      corrige:[
        ['1. Synthèse : le réflexe myotatique (6 points)', ['Introduction : réflexe = réponse involontaire et rapide à un stimulus ; la contraction d’un muscle en réponse à son propre étirement maintient la posture. Problème posé (0,5).', 'Récepteur : les fuseaux neuromusculaires détectent l’étirement et produisent un message nerveux codé en fréquence de potentiels d’action (1).', 'Voie sensitive : le neurone sensoriel, dont le corps cellulaire est dans le ganglion rachidien, conduit le message jusqu’à la moelle épinière (centre nerveux) (1).', 'Synapse : dans la substance grise de la moelle, le neurone sensoriel fait synapse directement avec le motoneurone ; un neurotransmetteur transmet le message (circuit monosynaptique) (1,5).', 'Voie motrice : le motoneurone conduit le message au muscle ; à la jonction neuromusculaire, l’acétylcholine déclenche la contraction du muscle étiré (1).', 'Muscle antagoniste et conclusion : par un interneurone inhibiteur, le muscle antagoniste se relâche ; schéma légendé du circuit (récepteur, neurone sensoriel, moelle, motoneurone, effecteur) (1).']],
        ['2. Chronologie relative (2,5 points)', ['Superposition : S1 est plus ancienne que S2 (0,5).', 'Recoupement : le granite G, qui traverse S1 et S2, leur est postérieur (0,5).', 'S3 recouvre le granite sans être traversée : elle s’est déposée après sa mise en place (0,5).', 'La faille F décale toutes les formations : elle est la plus récente (recoupement) (0,5).', 'Ordre : S1 → S2 → G → S3 → F (0,5).']],
        ['3. Âge du granite (2 points)', ['N = N₀ × (1/2)^(t/T), donc t = T × ln(N₀/N) ÷ ln 2 (0,5).', 'N/N₀ = 0,80, donc t = 1,25 × ln(1/0,80) ÷ ln 2 (0,5).', 't = 1,25 × 0,223 ÷ 0,693 ≈ 0,40 milliard d’années, soit environ 400 millions d’années (1).']],
        ['4. Encadrer S3 et F (1,5 point)', ['S3 est postérieure au granite (moins de 400 Ma) et contient des nummulites : elle date de l’Éocène, entre environ −56 et −34 Ma (1).', 'La faille, qui décale S3, est plus récente que −56 Ma au moins (0,5).']],
        ['5. Démarrage de l’horloge (1 point)', ['Tant que le magma est liquide, l’argon 40 formé s’échappe : il n’en reste pas (0,5).', 'Après la cristallisation, le minéral est un système fermé : l’argon produit s’accumule, l’horloge démarre (0,5).']],
        LANGUE_SVT
      ] }
  ];
  // v10.26 : NSI, partie écrite (3 h 30, trois exercices indépendants, sur 20 ; la partie pratique d'1 h compte à part pour 25 %).
  // Situations et données inventées. Le code Python s'écrit sur la copie, avec une indentation visible.
  const NSI = [
    { id:'nsi-a', titre:'NSI — sujet A (SQL, piles et POO, routage et HTTPS)', duree:210,
      sujet:'Le sujet comporte trois exercices indépendants, sur 20 points. Les réponses en Python doivent être indentées clairement. La calculatrice n’est pas autorisée.',
      texteSujet:[
        'EXERCICE 1 (6 points) — Bases de données : une médiathèque (données inventées)',
        'Schéma relationnel : Adherent(id, nom, ville) ; Livre(id, titre, auteur, annee) ; Emprunt(#id_adherent, #id_livre, date_retour). Les clés primaires sont id ; # signale une clé étrangère.',
        '1. Donner la clé primaire de la relation Livre et les clés étrangères de la relation Emprunt, en précisant la table à laquelle chacune fait référence.',
        '2. Écrire une requête qui renvoie les titres des livres parus en 2020 ou après, classés par ordre alphabétique.',
        '3. Écrire une requête qui renvoie le nombre d’emprunts de l’adhérent dont l’id vaut 12.',
        '4. Écrire une requête qui renvoie les noms des adhérents ayant emprunté le livre intitulé « Dune ».',
        '5. Écrire une requête qui ajoute le livre d’id 301, intitulé « Fondation », d’Isaac Asimov, paru en 1951.',
        '6. La requête DELETE FROM Livre WHERE id = 7; est refusée par le SGBD alors que le livre 7 existe. Expliquer pourquoi.',
        'EXERCICE 2 (6 points) — Piles et programmation orientée objet',
        'On dispose du début de classe suivant : class Pile: def __init__(self): self.contenu = []',
        '7. Écrire les méthodes est_vide, empiler(x) et depiler() de la classe Pile (depiler renvoie l’élément retiré).',
        '8. On exécute : p = Pile() ; p.empiler(5) ; p.empiler(2) ; p.empiler(9) ; a = p.depiler() ; p.empiler(4) ; b = p.depiler() ; c = p.depiler(). Donner les valeurs de a, b, c et le contenu final de la pile.',
        '9. Écrire une fonction inverser(mot) qui renvoie le mot écrit à l’envers en utilisant uniquement une Pile.',
        '10. Écrire une fonction bien_parenthesee(texte) qui renvoie True si les parenthèses ( et ) de texte sont correctement imbriquées, en utilisant une Pile.',
        '11. Quelle est la complexité de bien_parenthesee en fonction de la longueur n du texte ? Justifier.',
        'EXERCICE 3 (8 points) — Routage et sécurisation des communications',
        'Un réseau relie cinq routeurs par les liaisons suivantes : R1–R2 à 100 Mbit/s ; R2–R5 à 10 Mbit/s ; R1–R3 à 1 Gbit/s ; R3–R4 à 1 Gbit/s ; R4–R5 à 1 Gbit/s. Pour OSPF, le coût d’une liaison vaut 10⁸ / débit (débit en bit/s). Pour RIP, la distance est le nombre de liaisons traversées.',
        '12. Donner la table de routage RIP de R1 (destination, passerelle, distance) une fois les échanges stabilisés.',
        '13. Quel chemin un paquet de R1 vers R5 suit-il avec RIP ? Justifier.',
        '14. Calculer le coût OSPF de chaque liaison.',
        '15. Quel chemin un paquet de R1 vers R5 suit-il avec OSPF ? Donner son coût.',
        '16. La liaison R3–R4 tombe en panne. Quel est le nouveau chemin OSPF de R1 vers R5 et son coût ?',
        '17. Un client se connecte en HTTPS à un serveur web placé derrière R5. Expliquer pourquoi HTTPS utilise à la fois un chiffrement asymétrique et un chiffrement symétrique, et à quoi sert le certificat du serveur.'
      ].join('\n'),
      corrige:[
        ['1. Clés (1 point)', ['Clé primaire de Livre : id (0,5).', 'Clés étrangères d’Emprunt : id_adherent, qui référence Adherent.id, et id_livre, qui référence Livre.id (0,5).']],
        ['2. Livres récents (1 point)', ['SELECT titre FROM Livre WHERE annee >= 2020 (0,5).', 'ORDER BY titre; (ASC par défaut) (0,5).']],
        ['3. Nombre d’emprunts (1 point)', ['SELECT COUNT(*) FROM Emprunt (0,5).', 'WHERE id_adherent = 12; (0,5).']],
        ['4. Jointure (1,5 point)', ['SELECT Adherent.nom FROM Adherent (0,25).', 'JOIN Emprunt ON Emprunt.id_adherent = Adherent.id JOIN Livre ON Emprunt.id_livre = Livre.id (1).', 'WHERE Livre.titre = \'Dune\'; (0,25).']],
        ['5. Insertion (0,5 point)', ['INSERT INTO Livre (id, titre, auteur, annee) VALUES (301, \'Fondation\', \'Isaac Asimov\', 1951); (0,5).']],
        ['6. Intégrité référentielle (1 point)', ['Le livre 7 est encore référencé dans Emprunt par une clé étrangère (0,5).', 'Le supprimer violerait la contrainte d’intégrité référentielle : il faut d’abord supprimer ou modifier les emprunts correspondants (0,5).']],
        ['7. Méthodes de Pile (1,5 point)', ['def est_vide(self): return self.contenu == [] (0,5).', 'def empiler(self, x): self.contenu.append(x) (0,5).', 'def depiler(self): assert not self.est_vide() ; return self.contenu.pop() (0,5).']],
        ['8. Trace (1 point)', ['a = 9 (le sommet après les trois empilements) (0,25).', 'b = 4 (dernier empilé) (0,25).', 'c = 2 (0,25).', 'Il reste [5] dans la pile (0,25).']],
        ['9. Inverser (1,5 point)', ['Créer une pile et empiler chaque lettre du mot (0,5).', 'Dépiler tant que la pile n’est pas vide en concaténant les lettres dans une chaîne résultat (0,75).', 'Renvoyer la chaîne (return) (0,25).']],
        ['10. Parenthèses (1,5 point)', ['Parcourir le texte ; empiler à chaque « ( » (0,5).', 'À chaque « ) » : si la pile est vide, renvoyer False ; sinon dépiler (0,5).', 'À la fin, renvoyer True seulement si la pile est vide (0,5).']],
        ['11. Complexité (0,5 point)', ['Linéaire, O(n) : un seul parcours, chaque opération de pile en temps constant (0,5).']],
        ['12. Table RIP de R1 (1,5 point)', ['R2 : passerelle R2 (direct), distance 1 ; R3 : passerelle R3 (direct), distance 1 (0,5).', 'R4 : passerelle R3, distance 2 (0,5).', 'R5 : passerelle R2, distance 2 (0,5).']],
        ['13. Chemin RIP (1 point)', ['R1 → R2 → R5 (0,5).', 'Il ne traverse que 2 liaisons, contre 3 par R3 et R4 : RIP ignore les débits (0,5).']],
        ['14. Coûts OSPF (2 points)', ['R1–R2 : 10⁸ / 10⁸ = 1 (0,5).', 'R2–R5 : 10⁸ / 10⁷ = 10 (0,5).', 'R1–R3, R3–R4 et R4–R5 : 10⁸ / 10⁹ = 0,1 chacune (1).']],
        ['15. Chemin OSPF (1 point)', ['Par R2 : 1 + 10 = 11 ; par R3 et R4 : 0,1 + 0,1 + 0,1 = 0,3 (0,5).', 'OSPF choisit R1 → R3 → R4 → R5, de coût 0,3 (0,5).']],
        ['16. Panne (1 point)', ['R3 n’est plus relié à R5 que par R4 : le chemin par R3 est coupé (0,5).', 'Nouveau chemin : R1 → R2 → R5, coût 11 (0,5).']],
        ['17. HTTPS (1,5 point)', ['Le chiffrement asymétrique (clé publique du serveur) permet d’échanger une clé de session secrète sans qu’elle puisse être lue en route (0,5).', 'Ensuite, le chiffrement symétrique, beaucoup plus rapide, chiffre les données avec cette clé de session (0,5).', 'Le certificat, signé par une autorité reconnue, prouve que la clé publique appartient bien au serveur visité (contre l’homme du milieu) (0,5).']]
      ] },
    { id:'nsi-b', titre:'NSI — sujet B (arbres binaires de recherche, graphes, programmation dynamique)', duree:210,
      sujet:'Le sujet comporte trois exercices indépendants, sur 20 points. Les réponses en Python doivent être indentées clairement. La calculatrice n’est pas autorisée.',
      texteSujet:[
        'EXERCICE 1 (6 points) — Arbres binaires de recherche',
        'On insère successivement, dans un arbre binaire de recherche initialement vide, les clés : 15, 8, 20, 4, 11, 17, 25, 9. On utilise la classe Noeud, dont les attributs sont v (la clé), g et d (les sous-arbres gauche et droit, None s’ils sont vides). Convention : un arbre réduit à sa racine a une hauteur de 1.',
        '1. Dessiner l’arbre obtenu.',
        '2. Donner la taille et la hauteur de cet arbre.',
        '3. Donner les parcours infixe et préfixe de cet arbre. Que remarque-t-on pour le parcours infixe ?',
        '4. Écrire une fonction récursive rechercher(a, x) qui renvoie True si la clé x est présente dans l’arbre a, False sinon.',
        '5. Quelle est la complexité de rechercher dans un arbre équilibré de n nœuds ? Et dans le pire cas ? Donner un ordre d’insertion qui produit ce pire cas.',
        'EXERCICE 2 (6 points) — Graphes : un réseau d’amis (données inventées)',
        'Six personnes A, B, C, D, E, F. Relations d’amitié (non orientées) : A–B, A–C, B–D, C–D, D–E, E–F.',
        '6. Représenter ce graphe par un dictionnaire de listes d’adjacence en Python, voisins classés par ordre alphabétique.',
        '7. Donner l’ordre de visite d’un parcours en largeur depuis A.',
        '8. Donner l’ordre de visite d’un parcours en profondeur depuis A.',
        '9. Quelle est la distance (en nombre de relations) entre A et F ? Quel parcours permet de la calculer ?',
        '10. Écrire une fonction distances(G, s) qui renvoie un dictionnaire associant à chaque sommet sa distance à s, à l’aide d’un parcours en largeur.',
        'EXERCICE 3 (8 points) — Programmation dynamique : rendre la monnaie',
        'On dispose de pièces de valeurs 1, 6 et 10 (en nombre illimité). On veut rendre une somme s avec le moins de pièces possible.',
        '11. L’algorithme glouton prend toujours la plus grande pièce possible. Quel rendu donne-t-il pour s = 12 ? Est-il optimal ?',
        '12. On note nb(x) le nombre minimal de pièces pour rendre x. Justifier que nb(0) = 0 et que, pour x ≥ 1, nb(x) = 1 + min(nb(x − p)) pour les pièces p ≤ x.',
        '13. Calculer nb(x) pour x allant de 0 à 12 et en déduire nb(12).',
        '14. Écrire une fonction rendu(pieces, s) qui calcule nb(s) de bas en haut avec une liste.',
        '15. Une version récursive directe de nb, sans mémorisation, est très lente. Expliquer pourquoi et nommer la technique qui y remédie.',
        '16. Donner la complexité de rendu en fonction de s et du nombre k de pièces.'
      ].join('\n'),
      corrige:[
        ['1. Arbre (1 point)', ['Racine 15 ; à gauche 8 (fils 4 et 11, avec 9 fils gauche de 11) ; à droite 20 (fils 17 et 25) (1).']],
        ['2. Taille et hauteur (1 point)', ['Taille : 8 nœuds (0,5).', 'Hauteur : 4, par le chemin 15 → 8 → 11 → 9 (0,5).']],
        ['3. Parcours (1,5 point)', ['Infixe : 4, 8, 9, 11, 15, 17, 20, 25 (0,5).', 'Préfixe : 15, 8, 4, 11, 9, 20, 17, 25 (0,5).', 'Le parcours infixe d’un ABR donne les clés dans l’ordre croissant (0,5).']],
        ['4. Recherche (1,5 point)', ['Cas de base : si a is None, renvoyer False (0,5).', 'Si x == a.v, renvoyer True (0,25).', 'Si x < a.v, renvoyer rechercher(a.g, x), sinon rechercher(a.d, x) (0,75).']],
        ['5. Complexité (1 point)', ['Arbre équilibré : O(log n), car la hauteur est proche de log₂ n (0,5).', 'Pire cas O(n), arbre filiforme, obtenu par exemple en insérant les clés dans l’ordre croissant 4, 8, 9, 11… (0,5).']],
        ['6. Liste d’adjacence (1 point)', ['G = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C", "E"], "E": ["D", "F"], "F": ["E"]} (1).']],
        ['7. Largeur (1 point)', ['A, B, C, D, E, F (1).']],
        ['8. Profondeur (1 point)', ['A, B, D, C, E, F : depuis D on va à C (non visité), on revient, puis E et F (1).']],
        ['9. Distance (1 point)', ['A → B → D → E → F : 4 relations (0,5).', 'Le parcours en largeur, qui visite les sommets par distance croissante (0,5).']],
        ['10. Fonction distances (2 points)', ['Initialiser dist = {s: 0} et une file contenant s (0,5).', 'Tant que la file n’est pas vide, défiler un sommet u (0,5).', 'Pour chaque voisin v de u absent de dist : dist[v] = dist[u] + 1 et enfiler v (0,75).', 'Renvoyer dist (0,25).']],
        ['11. Glouton (1 point)', ['10 + 1 + 1 : 3 pièces (0,5).', 'Non optimal : 6 + 6 utilise 2 pièces (0,5).']],
        ['12. Relation de récurrence (1,5 point)', ['Rendre 0 ne demande aucune pièce : nb(0) = 0 (0,5).', 'Un rendu optimal de x commence par une pièce p ; il reste x − p à rendre de façon optimale (0,5).', 'On essaie toutes les pièces possibles et on garde la meilleure : 1 + min(nb(x − p)) (0,5).']],
        ['13. Tableau (1,5 point)', ['nb : 0, 1, 2, 3, 4, 5, 1, 2, 3, 4, 1, 2, 2 pour x = 0 à 12 (1).', 'nb(12) = 2 (0,5).']],
        ['14. Fonction rendu (1,5 point)', ['nb = [0] + [une très grande valeur] * s (0,5).', 'Pour x de 1 à s, pour chaque pièce p ≤ x : nb[x] = min(nb[x], nb[x − p] + 1) (0,75).', 'Renvoyer nb[s] (0,25).']],
        ['15. Récursivité naïve (1,5 point)', ['Les mêmes sous-problèmes nb(x) sont recalculés de très nombreuses fois (0,5).', 'Le nombre d’appels croît de façon exponentielle (0,5).', 'Mémoïsation : stocker chaque nb(x) calculé dans un dictionnaire (programmation dynamique) (0,5).']],
        ['16. Complexité (1 point)', ['Deux boucles imbriquées : O(s × k) (1).']]
      ] },
    { id:'nsi-c', titre:'NSI — sujet C (chiffrement, sécurité d’une application web, processus)', duree:210,
      sujet:'Le sujet comporte trois exercices indépendants, sur 20 points. Les réponses en Python doivent être indentées clairement. La calculatrice n’est pas autorisée. Les situations sont inventées ; on se place du point de vue de l’équipe qui protège son propre système.',
      texteSujet:[
        'EXERCICE 1 (6 points) — Chiffrement',
        'On rappelle que ord("A") vaut 65 et chr(65) vaut "A".',
        '1. Le chiffrement de César de clé k décale chaque lettre majuscule de k rangs dans l’alphabet, de façon circulaire. Chiffrer « NSI » avec k = 3.',
        '2. Écrire une fonction cesar(texte, k) qui chiffre un texte en majuscules et laisse les autres caractères inchangés.',
        '3. Expliquer pourquoi ce chiffrement est symétrique et pourquoi il est facile à casser.',
        '4. Dans un chiffrement asymétrique, Alice publie sa clé publique et garde sa clé privée. Bob veut envoyer un message confidentiel à Alice : quelle clé utilise-t-il ? Avec quelle clé Alice déchiffre-t-elle ?',
        '5. Alice veut signer un document. Quelle clé utilise-t-elle, et comment Bob vérifie-t-il la signature ? Que garantit-elle ?',
        'EXERCICE 2 (6 points) — Protéger une application web (point de vue du développeur)',
        'Le site d’un club enregistre ses membres dans une base SQLite. Un audit, demandé par le club, révèle que les mots de passe sont stockés en clair et que la requête de connexion est construite ainsi : requete = "SELECT * FROM Membre WHERE nom = \'" + nom + "\'".',
        '6. Expliquer le risque lié au stockage des mots de passe en clair et proposer une façon correcte de les stocker. Préciser le rôle du sel.',
        '7. Expliquer le risque de la construction de la requête par concaténation (injection SQL), sans donner d’exemple d’attaque.',
        '8. Réécrire l’appel avec une requête paramétrée en Python (module sqlite3).',
        '9. Le site affiche les commentaires des membres. Quel risque y a-t-il à les afficher tels quels ? Quelle protection appliquer ?',
        '10. Pourquoi les vérifications des saisies faites en JavaScript dans le navigateur ne suffisent-elles pas ?',
        'EXERCICE 3 (8 points) — Processus et ordonnancement',
        'Trois processus arrivent au temps 0 dans l’ordre P1, P2, P3, avec des durées d’exécution de 5, 2 et 3 unités de temps.',
        '11. Rappeler les trois états principaux d’un processus et une raison de passer de l’état « élu » à l’état « bloqué ».',
        '12. Avec l’ordonnancement « premier arrivé, premier servi », donner le temps de fin de chaque processus et le temps moyen de fin.',
        '13. Avec l’ordonnancement du tourniquet, quantum de 2 unités, donner l’ordre d’exécution unité par unité et le temps de fin de chaque processus.',
        '14. Avec l’ordonnancement « le plus court d’abord » (sans préemption), donner le temps de fin de chaque processus et le temps moyen de fin. Comparer.',
        '15. P1 a obtenu le verrou du fichier F et attend l’imprimante I ; P2 a obtenu I et attend F. Nommer la situation et proposer une règle qui l’empêche.',
        '16. Citer deux commandes Linux utiles pour observer ou arrêter un processus, avec leur rôle.'
      ].join('\n'),
      corrige:[
        ['1. César (0,5 point)', ['N → Q, S → V, I → L : « QVL » (0,5).']],
        ['2. Fonction cesar (1,5 point)', ['Parcourir le texte et construire une chaîne résultat (0,25).', 'Pour une majuscule c : chr((ord(c) − 65 + k) % 26 + 65), le modulo assure le décalage circulaire (1).', 'Les autres caractères sont recopiés ; renvoyer le résultat (0,25).']],
        ['3. Symétrique et faible (1,5 point)', ['La même clé k sert à chiffrer et à déchiffrer (avec −k) : c’est symétrique (0,5).', 'Il n’y a que 25 clés utiles : on les essaie toutes (force brute) (0,5).', 'L’analyse de fréquences des lettres permet aussi de retrouver la clé (0,5).']],
        ['4. Confidentialité (1 point)', ['Bob chiffre avec la clé publique d’Alice (0,5).', 'Alice déchiffre avec sa clé privée, qu’elle seule possède (0,5).']],
        ['5. Signature (1,5 point)', ['Alice signe (l’empreinte du document) avec sa clé privée (0,5).', 'Bob vérifie avec la clé publique d’Alice (0,5).', 'La signature garantit l’authenticité de l’auteur et l’intégrité du document (0,5).']],
        ['6. Mots de passe (1,5 point)', ['En cas de fuite de la base, tous les mots de passe sont lisibles, et souvent réutilisés ailleurs (0,5).', 'On stocke une empreinte obtenue par une fonction de hachage lente et adaptée (bcrypt, Argon2, PBKDF2) ; à la connexion, on hache la saisie et on compare (0,5).', 'Le sel, aléatoire et propre à chaque compte, rend différentes les empreintes de mots de passe identiques et empêche les tables précalculées (0,5).']],
        ['7. Injection SQL (1 point)', ['La saisie de l’utilisateur est insérée dans le texte de la requête : des caractères spéciaux peuvent être interprétés comme du code SQL (0,5).', 'On risque la lecture, la modification ou la suppression de données non autorisées (0,5).']],
        ['8. Requête paramétrée (1 point)', ['cur.execute("SELECT * FROM Membre WHERE nom = ?", (nom,)) (0,75).', 'La saisie est transmise comme une valeur et n’est jamais interprétée comme du code (0,25).']],
        ['9. XSS (1,5 point)', ['Un commentaire contenant du code HTML ou JavaScript serait exécuté dans le navigateur des autres visiteurs (XSS) (0,75).', 'Échapper les caractères spéciaux (<, >, &, guillemets), par exemple avec html.escape, et valider les saisies (0,75).']],
        ['10. Vérification côté serveur (1 point)', ['Tout ce qui s’exécute dans le navigateur peut être modifié ou contourné par l’utilisateur (0,5).', 'Les vérifications doivent donc être refaites sur le serveur ; celles du navigateur ne servent qu’au confort (0,5).']],
        ['11. États (1 point)', ['Prêt, élu, bloqué (0,5).', 'Passage à « bloqué » : attente d’une entrée-sortie ou d’une ressource (lecture d’un fichier, clavier…) (0,5).']],
        ['12. Premier arrivé, premier servi (1,5 point)', ['P1 de 0 à 5, P2 de 5 à 7, P3 de 7 à 10 : fins 5, 7, 10 (1).', 'Temps moyen de fin : (5 + 7 + 10) ÷ 3 ≈ 7,3 (0,5).']],
        ['13. Tourniquet (2 points)', ['Ordre : P1, P1, P2, P2, P3, P3, P1, P1, P3, P1 (1).', 'Fins : P2 à 4, P3 à 9, P1 à 10 (1).']],
        ['14. Le plus court d’abord (1,5 point)', ['P2 de 0 à 2, P3 de 2 à 5, P1 de 5 à 10 : fins 2, 5, 10 (0,75).', 'Temps moyen (2 + 5 + 10) ÷ 3 ≈ 5,7 : meilleur que le premier arrivé, premier servi, mais un long processus peut attendre longtemps (0,75).']],
        ['15. Interblocage (1 point)', ['C’est un interblocage : chacun attend une ressource tenue par l’autre (0,5).', 'Règle : demander toujours les ressources dans le même ordre (par exemple F avant I) (0,5).']],
        ['16. Commandes (1 point)', ['ps ou top : lister ou observer les processus et leur PID (0,5).', 'kill PID : envoyer un signal pour arrêter un processus (0,5).']]
      ] }
  ];
  // v10.27 : NSI, partie pratique (1 h sur ordinateur, sur 20, coefficient 0,25). Sujets d'entraînement : on programme
  // à partir d'un document fourni (énoncé, squelette de code à compléter, tests). Répartition des points propre à ces sujets.
  const NSI_PRAT = [
    { id:'nsi-pratique-a', titre:'NSI pratique — sujet A (chaînes, dictionnaire de stock)', duree:60,
      sujet:'Partie pratique : 1 heure sur ordinateur. Écris ton code dans un éditeur Python (par exemple Thonny), exécute-le, vérifie les tests, puis recopie ici ton programme final et tes explications. Sujet en deux parties, sur 20 points.',
      texteSujet:[
        'PARTIE 1 (8 points) — Compter des caractères',
        '1. Écrire une fonction occurrences(c, mot) qui renvoie le nombre de fois où le caractère c apparaît dans la chaîne mot, sans utiliser la méthode count.',
        '2. Écrire au moins quatre tests avec assert, dont un avec une chaîne vide et un avec un caractère absent. Exemple : occurrences("a", "banana") vaut 3.',
        'PARTIE 2 (12 points) — Gérer un stock (programme à compléter)',
        'Le stock d’un magasin est un dictionnaire qui associe à chaque produit sa quantité, par exemple : stock = {"stylo": 12, "cahier": 0, "gomme": 5}.',
        'Squelette fourni :',
        'def ajouter(stock, produit, q):\n    """Ajoute q unités du produit (le crée s’il n’existe pas)."""\n    ...\n\ndef retirer(stock, produit, q):\n    """Retire q unités si c’est possible ; renvoie True si le retrait a eu lieu, False sinon."""\n    ...\n\ndef ruptures(stock):\n    """Renvoie la liste triée des produits dont la quantité vaut 0."""\n    ...',
        '3. Compléter la fonction ajouter.',
        '4. Compléter la fonction retirer : on ne retire rien si le produit est absent ou si la quantité est insuffisante.',
        '5. Compléter la fonction ruptures.',
        '6. Vérifier avec le stock ci-dessus : après ajouter(stock, "règle", 3) et retirer(stock, "gomme", 5), ruptures(stock) doit valoir ["cahier", "gomme"]. Écrire les assert correspondants.'
      ].join('\n'),
      corrige:[
        ['1. Fonction occurrences (5 points)', ['Un compteur initialisé à 0 (1).', 'Un parcours de toute la chaîne : for lettre in mot (1,5).', 'Le test if lettre == c et l’incrémentation n = n + 1 (1,5).', 'return n à la fin, après la boucle (1).']],
        ['2. Tests (3 points)', ['assert occurrences("a", "banana") == 3 (0,75).', 'Chaîne vide : assert occurrences("a", "") == 0 (0,75).', 'Caractère absent : assert occurrences("z", "banana") == 0 (0,75).', 'Un quatrième cas, par exemple une majuscule : assert occurrences("B", "banana") == 0 (0,75).']],
        ['3. ajouter (3 points)', ['Si le produit est dans le stock : stock[produit] = stock[produit] + q (1,5).', 'Sinon : stock[produit] = q (1,5).']],
        ['4. retirer (3 points)', ['Test de présence et de quantité : if produit in stock and stock[produit] >= q (1,5).', 'Dans ce cas, on retire q et on renvoie True (1).', 'Sinon on renvoie False sans rien modifier (0,5).']],
        ['5. ruptures (3 points)', ['Sélection des produits de quantité nulle : [p for p in stock if stock[p] == 0] (2).', 'Résultat trié avec sorted (1).']],
        ['6. Vérification (3 points)', ['assert retirer(stock, "gomme", 5) == True, puis stock["gomme"] vaut 0 (1).', 'assert stock["règle"] == 3 après l’ajout (1).', 'assert ruptures(stock) == ["cahier", "gomme"] (1).']]
      ] },
    { id:'nsi-pratique-b', titre:'NSI pratique — sujet B (moyenne pondérée, tri et recherche)', duree:60,
      sujet:'Partie pratique : 1 heure sur ordinateur. Écris ton code dans un éditeur Python, exécute-le, vérifie les tests, puis recopie ici ton programme final. Sujet en deux parties, sur 20 points.',
      texteSujet:[
        'PARTIE 1 (8 points) — Moyenne pondérée',
        '1. Écrire une fonction moyenne_ponderee(notes, coefs) qui renvoie la moyenne des notes pondérées par les coefficients (deux listes de même longueur, la somme des coefficients étant non nulle).',
        '2. Écrire des tests : moyenne_ponderee([10, 16], [1, 2]) vaut 14 ; prévoir aussi un test avec une seule note et un assert qui vérifie la précondition sur les longueurs.',
        'PARTIE 2 (12 points) — Trier puis chercher (programme à compléter)',
        'Squelette fourni :',
        'def tri_insertion(t):\n    """Trie la liste t sur place par ordre croissant et la renvoie."""\n    for i in range(1, len(t)):\n        x = t[i]\n        j = i\n        while ... :\n            t[j] = t[j - 1]\n            j = j - 1\n        ...\n    return t\n\ndef dichotomie(t, x):\n    """t est triée ; renvoie True si x est dans t, False sinon."""\n    g, d = 0, len(t) - 1\n    while g <= d:\n        m = ...\n        ...\n    return False',
        '3. Compléter la condition de la boucle while du tri par insertion.',
        '4. Compléter la ligne qui place x à sa position.',
        '5. Compléter la fonction dichotomie.',
        '6. Écrire un programme principal qui trie [17, 3, 11, 8, 1], affiche le résultat, puis teste la présence de 11 et de 4. Donner la complexité de chaque fonction.'
      ].join('\n'),
      corrige:[
        ['1. moyenne_ponderee (5 points)', ['Deux accumulateurs : somme des produits note × coef et somme des coefficients (1,5).', 'Un parcours par indice : for i in range(len(notes)) (1,5).', 'return somme_produits / somme_coefs (1,5).', 'Précondition vérifiée : assert len(notes) == len(coefs) (0,5).']],
        ['2. Tests (3 points)', ['assert moyenne_ponderee([10, 16], [1, 2]) == 14 (1).', 'assert moyenne_ponderee([12], [3]) == 12 (1).', 'Un test de cas limite ou un message clair si les longueurs diffèrent (1).']],
        ['3. Condition du tri (3 points)', ['while j > 0 and t[j - 1] > x (2).', 'Le test j > 0 est placé en premier pour ne pas lire t[−1] (1).']],
        ['4. Placement de x (2 points)', ['t[j] = x, après la boucle while, dans la boucle for (2).']],
        ['5. dichotomie (4 points)', ['m = (g + d) // 2 (1).', 'Si t[m] == x : return True (1).', 'Si t[m] < x : g = m + 1, sinon d = m − 1 (2).']],
        ['6. Programme principal et complexité (3 points)', ['t = tri_insertion([17, 3, 11, 8, 1]) affiche [1, 3, 8, 11, 17] ; dichotomie(t, 11) vaut True, dichotomie(t, 4) vaut False (1,5).', 'Tri par insertion : O(n²) dans le pire cas ; dichotomie : O(log n) (1,5).']]
      ] },
    { id:'nsi-pratique-c', titre:'NSI pratique — sujet C (maximum, pile et notation polonaise inverse)', duree:60,
      sujet:'Partie pratique : 1 heure sur ordinateur. Écris ton code dans un éditeur Python, exécute-le, vérifie les tests, puis recopie ici ton programme final. Sujet en deux parties, sur 20 points.',
      texteSujet:[
        'PARTIE 1 (8 points) — Maximum et position',
        '1. Écrire une fonction max_et_indice(t) qui renvoie le couple (maximum, indice de sa première apparition) d’une liste non vide d’entiers, sans utiliser max ni index.',
        '2. Écrire des tests : max_et_indice([1, 5, 3, 5]) vaut (5, 1) ; max_et_indice([-4]) vaut (-4, 0) ; ajouter un test avec des nombres tous négatifs.',
        'PARTIE 2 (12 points) — Évaluer une expression en notation polonaise inverse',
        'En notation polonaise inverse, l’opérateur suit ses opérandes : « 3 4 + 2 * » vaut (3 + 4) × 2 = 14. On évalue avec une pile : chaque nombre est empilé ; pour un opérateur, on dépile deux nombres, on calcule et on empile le résultat.',
        'Squelette fourni :',
        'class Pile:\n    def __init__(self):\n        self.contenu = []\n    def est_vide(self):\n        ...\n    def empiler(self, x):\n        ...\n    def depiler(self):\n        ...\n\ndef evaluer(expression):\n    """expression : chaîne de nombres entiers et d’opérateurs + - * séparés par des espaces."""\n    p = Pile()\n    for element in expression.split():\n        ...\n    return p.depiler()',
        '3. Compléter les trois méthodes de la classe Pile.',
        '4. Compléter la boucle de la fonction evaluer.',
        '5. Attention à l’ordre des opérandes pour la soustraction : vérifier que evaluer("10 4 -") vaut 6.',
        '6. Tester evaluer("3 4 + 2 *") et evaluer("5 1 2 + 4 * + 3 -"), puis indiquer ce qui se passe si l’expression est mal formée (par exemple « 3 + »).'
      ].join('\n'),
      corrige:[
        ['1. max_et_indice (5 points)', ['Initialiser avec le premier élément : m = t[0] et im = 0 (1,5).', 'Parcourir les indices : for i in range(1, len(t)) (1).', 'Mise à jour seulement si t[i] > m (strictement, pour garder la première apparition) (1,5).', 'return (m, im) (1).']],
        ['2. Tests (3 points)', ['assert max_et_indice([1, 5, 3, 5]) == (5, 1) (1).', 'assert max_et_indice([-4]) == (-4, 0) (1).', 'Liste de négatifs : assert max_et_indice([-3, -1, -2]) == (-1, 1) (1).']],
        ['3. Pile (3 points)', ['est_vide : return self.contenu == [] (1).', 'empiler : self.contenu.append(x) (1).', 'depiler : return self.contenu.pop() (1).']],
        ['4. Boucle d’évaluation (4 points)', ['Si l’élément est un opérateur (+, -, *) : b = p.depiler() puis a = p.depiler() (1,5).', 'On calcule a + b, a − b ou a × b selon l’opérateur et on empile le résultat (1,5).', 'Sinon, on empile int(element) (1).']],
        ['5. Ordre des opérandes (1 point)', ['Le premier dépilé est le second opérande : a − b avec a = 10 et b = 4 donne 6 (1).']],
        ['6. Tests et erreurs (4 points)', ['evaluer("3 4 + 2 *") vaut 14 (1).', 'evaluer("5 1 2 + 4 * + 3 -") vaut 14 (1).', 'Avec « 3 + », on dépile une pile vide : erreur (IndexError) (1).', 'Amélioration : tester est_vide avant de dépiler et signaler une expression mal formée (1).']]
      ] },
    { id:'nsi-pratique-d', titre:'NSI pratique — sujet D (palindromes, distances dans un graphe)', duree:60,
      sujet:'Partie pratique : 1 heure sur ordinateur. Écris ton code dans un éditeur Python, exécute-le, vérifie les tests, puis recopie ici ton programme final. Sujet en deux parties, sur 20 points.',
      texteSujet:[
        'PARTIE 1 (8 points) — Palindromes',
        '1. Écrire une fonction est_palindrome(mot) qui renvoie True si le mot se lit de la même façon dans les deux sens, sans utiliser mot[::-1].',
        '2. Écrire des tests : "radar" et "elle" sont des palindromes, "nsi" non ; tester aussi la chaîne vide et un mot d’une seule lettre.',
        'PARTIE 2 (12 points) — Distances dans un réseau (programme à compléter)',
        'Un réseau est un graphe non orienté donné par ses listes d’adjacence, par exemple : G = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C", "E"], "E": ["D"]}.',
        'Squelette fourni :',
        'from collections import deque\n\ndef distances(G, depart):\n    """Renvoie un dictionnaire sommet -> nombre minimal d’arêtes depuis depart."""\n    dist = {depart: 0}\n    file = deque([depart])\n    while ...:\n        s = ...\n        for v in G[s]:\n            ...\n    return dist',
        '3. Compléter la condition de la boucle while et la ligne qui défile le sommet s.',
        '4. Compléter la boucle sur les voisins.',
        '5. Vérifier que distances(G, "A") vaut {"A": 0, "B": 1, "C": 1, "D": 2, "E": 3}.',
        '6. Écrire une fonction plus_loin(G, depart) qui renvoie un sommet le plus éloigné de depart, et expliquer pourquoi on utilise une file et non une pile.'
      ].join('\n'),
      corrige:[
        ['1. est_palindrome (5 points)', ['Deux indices, l’un au début (i = 0), l’autre à la fin (j = len(mot) − 1) (1,5).', 'Tant que i < j : si mot[i] != mot[j], renvoyer False (1,5).', 'Sinon, rapprocher les indices : i = i + 1 et j = j − 1 (1).', 'Après la boucle, renvoyer True (1).']],
        ['2. Tests (3 points)', ['assert est_palindrome("radar") et assert est_palindrome("elle") (1).', 'assert not est_palindrome("nsi") (1).', 'Cas limites : assert est_palindrome("") et assert est_palindrome("a") (1).']],
        ['3. Boucle et défilement (2 points)', ['while file: (la file n’est pas vide) (1).', 's = file.popleft() (1).']],
        ['4. Voisins (4 points)', ['Tester si le voisin n’a pas encore de distance : if v not in dist (1,5).', 'dist[v] = dist[s] + 1 (1,5).', 'file.append(v) pour l’explorer plus tard (1).']],
        ['5. Vérification (2 points)', ['assert distances(G, "A") == {"A": 0, "B": 1, "C": 1, "D": 2, "E": 3} (2).']],
        ['6. plus_loin et choix de la file (4 points)', ['d = distances(G, depart) puis renvoyer un sommet de distance maximale, par exemple max(d, key=d.get) (2).', 'La file traite les sommets dans l’ordre de leur découverte, donc par distance croissante : c’est le parcours en largeur (1).', 'Avec une pile, on ferait un parcours en profondeur qui ne donne pas les plus courtes distances (1).']]
      ] }
  ];
  const SORTES = { spemaths:MATHS, spepc:PC, spesvt:SVT, spensi:NSI, nsiprat:NSI_PRAT };
  const BAREME = { spemaths:'4 h · 4 exercices · 20 points', spepc:'3 h 30 · 3 exercices · 20 points', spesvt:'3 h 30 · 6 + 7 + 2 = 15 points', spensi:'3 h 30 · 3 exercices · 20 points (partie écrite)', nsiprat:'1 h sur ordinateur · 20 points (partie pratique, 25 % de la note)' };
  const tous = () => Object.entries(SORTES).flatMap(([s, l]) => l.map(x => Object.assign({ sorte:s }, x)));
  window.SUJETS_SPE = { MATHS, PC, SVT, NSI, NSI_PRAT, SORTES, tous };
  if(!M) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  M.textes({
    '🖊️ Sujets rédigés de spécialité (bac 2027)':['🖊️ Specialty written papers (2027 exam)', '🖊️ Temas redactados de especialidad (bac 2027)', '🖊️ Prüfungsaufgaben der Vertiefungsfächer (Abitur 2027)', '🖊️ Prove scritte di specialità (maturità 2027)', '🖊️ Provas escritas de especialidade (bac 2027)'],
    'Maths, physique-chimie, SVT et NSI : rédige, vérifie ta méthode, puis compare avec le corrigé et son barème.':['Maths, physics-chemistry, biology and computer science: write, check your method, then compare with the model answer and its marking scheme.', 'Matemáticas, física-química, biología e informática: redacta, revisa tu método y compara con la corrección y su baremo.', 'Mathe, Physik-Chemie, Biologie und Informatik: Schreib, prüfe deine Methode und vergleiche dann mit der Musterlösung und ihrer Punkteverteilung.', 'Matematica, fisica-chimica, scienze e informatica: scrivi, controlla il tuo metodo, poi confronta con la correzione e il punteggio.', 'Matemática, física-química, biologia e informática: escreve, verifica o teu método e compara com a correção e a pontuação.']
  });
  function ecran(){
    const A = api(), esc = A.esc, grp = (t, s) => '<h3>' + esc(t) + '</h3><ul class="liste-chap">' + tous().filter(x => x.sorte === s).map(x => '<li><button class="chap" data-a="spe-sujet" data-v="' + esc(x.id) + '"><span>' + esc(x.titre) + '</span><em>' + esc(BAREME[x.sorte]) + '</em></button></li>').join('') + '</ul>';
    A.poser(A.barre('matiere') + '<main class="coin-anglais copie-ecran"><h2>' + esc(tx('🖊️ Sujets rédigés de spécialité (bac 2027)')) + '</h2><p class="pieges-intro">' + esc(tx('Maths, physique-chimie, SVT et NSI : rédige, vérifie ta méthode, puis compare avec le corrigé et son barème.')) + '</p>' +
      grp('Mathématiques', 'spemaths') + grp('Physique-chimie', 'spepc') + grp('SVT', 'spesvt') + grp('NSI', 'spensi') + grp('NSI — partie pratique', 'nsiprat') + '</main>');
  }
  M.actions['spe-sujets'] = () => ecran();
  M.actions['spe-sujet'] = v => { const x = tous().find(s => s.id === v); if(!x || !M.copieOuvrir) return ecran();
    return M.copieOuvrir({ key:'spe:' + x.id, sorte:x.sorte, titre:x.titre, sujet:x.sujet, texteSujet:x.texteSujet, duree:x.duree, corrige:x.corrige }); };
  // La carte apparaît dans les matières concernées, au lycée.
  const PROCHES = ['maths', 'mathematicien', 'physique', 'svt', 'svt-spe', 'physique-spe', 'nsi', 'si'];
  if(!M.cartes['matiere-ecran']) M.cartes['matiere-ecran'] = [];
  M.cartes['matiere-ecran'].push(() => { const A = api(); const e = A.etatMatieres(); if(!PROCHES.includes(e.derniere) || (e.derniere !== 'mathematicien' && !['1re', 'Tle', 'Sup'].includes(e.niveau))) return '';   // v10.48 : spécialités, en 1re et en terminale seulement
    return '<div class="cartes-anglais">' + M.carte('spe-sujets', '', '🖊️', A.esc(tx('🖊️ Sujets rédigés de spécialité (bac 2027)')).replace(/^🖊️ /, ''), A.esc(tx('Maths, physique-chimie, SVT et NSI : rédige, vérifie ta méthode, puis compare avec le corrigé et son barème.'))) + '</div>'; });
})();
