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
  const SORTES = { spemaths:MATHS, spepc:PC, spesvt:SVT };
  const BAREME = { spemaths:'4 h · 4 exercices · 20 points', spepc:'3 h 30 · 3 exercices · 20 points', spesvt:'3 h 30 · 6 + 7 + 2 = 15 points' };
  const tous = () => Object.entries(SORTES).flatMap(([s, l]) => l.map(x => Object.assign({ sorte:s }, x)));
  window.SUJETS_SPE = { MATHS, PC, SVT, SORTES, tous };
  if(!M) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  M.textes({
    '🖊️ Sujets rédigés de spécialité (bac 2027)':['🖊️ Specialty written papers (2027 exam)', '🖊️ Temas redactados de especialidad (bac 2027)', '🖊️ Prüfungsaufgaben der Vertiefungsfächer (Abitur 2027)', '🖊️ Prove scritte di specialità (maturità 2027)', '🖊️ Provas escritas de especialidade (bac 2027)'],
    'Maths, physique-chimie et SVT : rédige, vérifie ta méthode, puis compare avec le corrigé et son barème.':['Maths, physics-chemistry and biology: write, check your method, then compare with the model answer and its marking scheme.', 'Matemáticas, física-química y biología: redacta, revisa tu método y compara con la corrección y su baremo.', 'Mathe, Physik-Chemie und Biologie: Schreib, prüfe deine Methode und vergleiche dann mit der Musterlösung und ihrer Punkteverteilung.', 'Matematica, fisica-chimica e scienze: scrivi, controlla il tuo metodo, poi confronta con la correzione e il punteggio.', 'Matemática, física-química e biologia: escreve, verifica o teu método e compara com a correção e a pontuação.']
  });
  function ecran(){
    const A = api(), esc = A.esc, grp = (t, s) => '<h3>' + esc(t) + '</h3><ul class="liste-chap">' + tous().filter(x => x.sorte === s).map(x => '<li><button class="chap" data-a="spe-sujet" data-v="' + esc(x.id) + '"><span>' + esc(x.titre) + '</span><em>' + esc(BAREME[x.sorte]) + '</em></button></li>').join('') + '</ul>';
    A.poser(A.barre('matiere') + '<main class="coin-anglais copie-ecran"><h2>' + esc(tx('🖊️ Sujets rédigés de spécialité (bac 2027)')) + '</h2><p class="pieges-intro">' + esc(tx('Maths, physique-chimie et SVT : rédige, vérifie ta méthode, puis compare avec le corrigé et son barème.')) + '</p>' +
      grp('Mathématiques', 'spemaths') + grp('Physique-chimie', 'spepc') + grp('SVT', 'spesvt') + '</main>');
  }
  M.actions['spe-sujets'] = () => ecran();
  M.actions['spe-sujet'] = v => { const x = tous().find(s => s.id === v); if(!x || !M.copieOuvrir) return ecran();
    return M.copieOuvrir({ key:'spe:' + x.id, sorte:x.sorte, titre:x.titre, sujet:x.sujet, texteSujet:x.texteSujet, duree:x.duree, corrige:x.corrige }); };
  // La carte apparaît dans les matières concernées, au lycée.
  const PROCHES = ['maths', 'mathematicien', 'physique', 'svt'];
  if(!M.cartes['matiere-ecran']) M.cartes['matiere-ecran'] = [];
  M.cartes['matiere-ecran'].push(() => { const A = api(); if(!PROCHES.includes(A.etatMatieres().derniere)) return '';
    return '<div class="cartes-anglais">' + M.carte('spe-sujets', '', '🖊️', A.esc(tx('🖊️ Sujets rédigés de spécialité (bac 2027)')).replace(/^🖊️ /, ''), A.esc(tx('Maths, physique-chimie et SVT : rédige, vérifie ta méthode, puis compare avec le corrigé et son barème.'))) + '</div>'; });
})();
