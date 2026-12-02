// Ami des mots — v10.95 : fiches de cours des six nouveaux chapitres du NIVEAU MATHÉMATICIEN (js/mat-mathematicien-plus.js),
// en français, puis en anglais (C.traduire), comme les autres fiches des niveaux experts.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('mathematicien/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const t = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.traduire && C.traduire('en', 'mathematicien/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('inegalites', 'Inégalités et majorations',
    ['Un carré est positif : (a − b)² ≥ 0 donne a² + b² ≥ 2ab.', 'Moyennes : √(ab) ≤ (a + b)/2 pour a, b ≥ 0 ; x + 1/x ≥ 2 pour x > 0.', 'Inégalité triangulaire : |a + b| ≤ |a| + |b|.', 'Convexité : eˣ ≥ 1 + x ; ln x ≤ x − 1 ; sin x ≤ x pour x ≥ 0.', 'Multiplier par un négatif ou passer à l’inverse (même signe) renverse le sens.'],
    'Montrer que pour tout x > 0, x + 1/x ≥ 2.',
    ['On étudie la différence : x + 1/x − 2 = (x² − 2x + 1)/x.', 'Le numérateur vaut (x − 1)², positif ; le dénominateur x est positif.', 'Donc x + 1/x − 2 ≥ 0, avec égalité si et seulement si x = 1.'],
    ['Étudier le signe de la différence plutôt que de « bricoler » les deux membres.', 'Faire apparaître un carré, ou étudier les variations de f − g.', 'Toujours chercher le cas d’égalité : il vérifie la preuve.'],
    ['Multiplier par un nombre de signe inconnu.', 'Passer à l’inverse entre deux nombres de signes contraires.', 'Croire que trois valeurs testées prouvent une inégalité.'],
    'Plumo a voulu majorer son temps de sieste. Il a trouvé un majorant : +∞. Le jury a demandé une borne plus fine. 😴');

  f('polynomes', 'Polynômes : racines, factorisation, coefficients',
    ['deg(PQ) = deg P + deg Q ; un polynôme non nul de degré n a au plus n racines.', 'a est racine de P si et seulement si (X − a) divise P ; le reste de P par X − a vaut P(a).', 'Second degré : x₁ + x₂ = −b/a et x₁x₂ = c/a.', 'Un polynôme réel de degré impair a au moins une racine réelle ; ses racines non réelles vont par paires conjuguées.', 'Racine de multiplicité k : P, P′, …, P⁽ᵏ⁻¹⁾ s’annulent en a.'],
    'Factoriser P = X³ − 6X² + 11X − 6.',
    ['On cherche une racine évidente : P(1) = 1 − 6 + 11 − 6 = 0.', 'On divise par X − 1 : P = (X − 1)(X² − 5X + 6).', 'X² − 5X + 6 a pour racines 2 et 3 (somme 5, produit 6) : P = (X − 1)(X − 2)(X − 3).'],
    ['Tester les racines évidentes (0, ±1, ±2) avant tout calcul.', 'Diviser par (X − a) dès qu’une racine est trouvée.', 'Utiliser somme et produit des racines pour aller vite.'],
    ['Confondre (X − a) et (X + a).', 'Oublier qu’un polynôme réel peut n’avoir aucune racine réelle (X² + 1).', 'Additionner les degrés d’une somme : deg(P + Q) ≤ max(deg P, deg Q).'],
    'Plumo cherchait les racines de X² + 1 dans le jardin. Il a creusé jusqu’aux nombres complexes. 🌱');

  f('geometrie', 'Géométrie : produit scalaire, droites, cercles, espace',
    ['u·v = ‖u‖ ‖v‖ cos θ = xx′ + yy′ (+ zz′ dans l’espace) ; u ⊥ v ⟺ u·v = 0.', 'Al-Kashi : BC² = AB² + AC² − 2 AB × AC × cos Â.', 'Droite ax + by + c = 0 : n(a ; b) normal, u(−b ; a) directeur ; distance d’un point : |ax₀ + by₀ + c| / √(a² + b²).', 'Cercle de centre Ω(a ; b) et rayon r : (x − a)² + (y − b)² = r².', 'Espace : plan ax + by + cz = d, droite M = A + t u, sphère x² + y² + z² = r².'],
    'Dans un triangle ABC, AB = 5, AC = 3 et Â = 60°. Calculer BC.',
    ['Al-Kashi : BC² = 25 + 9 − 2 × 5 × 3 × cos 60°.', 'cos 60° = 1/2, donc BC² = 34 − 15 = 19.', 'BC = √19 ≈ 4,36.'],
    ['Choisir la bonne écriture du produit scalaire : coordonnées, normes et angle, ou projeté orthogonal.', 'Traduire chaque propriété géométrique en calcul (alignement : déterminant nul ; orthogonalité : produit scalaire nul).', 'Faire une figure pour vérifier l’ordre de grandeur.'],
    ['Oublier le carré du rayon dans l’équation d’un cercle.', 'Confondre vecteur normal et vecteur directeur.', 'Croire que deux droites de l’espace non parallèles se coupent toujours.'],
    'Plumo a voulu prouver que son nid est rond avec un rapporteur. Le produit scalaire l’a gentiment ramené à l’équation du cercle. 🪺');

  f('denombrement', 'Dénombrement et combinatoire',
    ['Principe multiplicatif : si on fait des choix successifs, on multiplie les nombres de possibilités.', 'Listes de k éléments parmi n, avec répétition : nᵏ ; sans répétition (arrangements) : n!/(n − k)!.', 'Permutations de n objets : n! ; avec des objets identiques, on divise par les factorielles des répétitions.', 'Combinaisons : « k parmi n » = n!/(k!(n − k)!) ; formule de Pascal ; somme sur k = 2ⁿ.', 'Crible : card(A ∪ B) = card A + card B − card(A ∩ B).'],
    'Combien de comités de 3 personnes avec au moins une fille, dans un groupe de 5 filles et 4 garçons ?',
    ['Nombre total de comités : « 3 parmi 9 » = 84.', 'Comités sans fille (que des garçons) : « 3 parmi 4 » = 4.', 'Avec au moins une fille : 84 − 4 = 80 (on passe par le contraire).'],
    ['Se demander : l’ordre compte-t-il ? Les répétitions sont-elles permises ?', 'Passer par le complémentaire pour « au moins un ».', 'Vérifier sur un petit cas qu’on ne compte rien deux fois.'],
    ['Compter des paires ordonnées quand l’ordre ne compte pas (il faut diviser par k!).', 'Oublier les lettres répétées dans les anagrammes.', 'Additionner des cardinaux d’ensembles qui se chevauchent.'],
    'Plumo a compté ses plumes en les rangeant dans tous les ordres possibles. Il en est à la permutation numéro 4. Il reste un peu de travail. 🪶');

  f('integration', 'Intégration : primitives, par parties, sommes de Riemann',
    ['Si F est une primitive de f continue : ∫ₐᵇ f = F(b) − F(a).', 'Linéarité, relation de Chasles, positivité : f ≤ g ⇒ ∫f ≤ ∫g (a ≤ b).', 'Par parties : ∫ₐᵇ u′v = [uv]ₐᵇ − ∫ₐᵇ uv′.', 'Valeur moyenne : (1/(b − a)) ∫ₐᵇ f ; x ↦ ∫ₐˣ f a pour dérivée f.', 'Sommes de Riemann : (1/n) Σ f(k/n) → ∫₀¹ f.'],
    'Calculer I = ∫₀¹ x eˣ dx.',
    ['On pose u′ = eˣ (u = eˣ) et v = x (v′ = 1).', 'I = [x eˣ]₀¹ − ∫₀¹ eˣ dx = e − (e − 1).', 'I = 1.'],
    ['Reconnaître une forme connue : u′/u, u′eᵘ, u′uⁿ.', 'Par parties : dériver le facteur qui se simplifie (un polynôme), intégrer l’autre.', 'Vérifier le signe : une fonction positive a une intégrale positive.'],
    ['Oublier le signe moins de l’intégration par parties.', 'Croire que l’intégrale d’un produit est le produit des intégrales.', 'Inverser les bornes sans changer le signe.'],
    'Plumo a calculé l’aire sous sa courbe de sommeil. Résultat : une très grande aire, entièrement positive. 💤');

  f('matrices', 'Matrices, systèmes et chaînes de Markov',
    ['(n × p) × (p × q) donne n × q ; en général AB ≠ BA.', 'Matrice 2 × 2 : det = ad − bc ; inversible ⟺ det ≠ 0 ; inverse = (1/det) × (d, −b ; −c, a).', 'Système AX = B : si A est inversible, X = A⁻¹B.', 'Puissances : Uₙ₊₁ = AUₙ ⇒ Uₙ = AⁿU₀ ; une matrice diagonale s’élève coefficient par coefficient.', 'Chaîne de Markov : chaque ligne de P a pour somme 1 ; πₙ₊₁ = πₙP ; état stable : π = πP.'],
    'Résoudre 2x + y = 5 et x − y = 1 avec une matrice.',
    ['A a pour lignes (2, 1) et (1, −1) ; det A = −2 − 1 = −3 ≠ 0.', 'A⁻¹ = (1/(−3)) × la matrice de lignes (−1, −1) et (−1, 2).', 'X = A⁻¹B = (1/(−3)) × (−5 − 1 ; −5 + 2) = (2 ; 1) : x = 2, y = 1.'],
    ['Vérifier les tailles avant de multiplier.', 'Calculer le déterminant avant de chercher l’inverse.', 'Pour Aⁿ, calculer A², A³ et conjecturer, puis démontrer par récurrence.'],
    ['Écrire AB = BA sans le vérifier.', 'Inverser une matrice coefficient par coefficient.', 'Oublier que (AB)⁻¹ = B⁻¹A⁻¹.'],
    'Plumo a rangé ses graines dans une matrice 3 × 3. Il a essayé de la multiplier par une matrice 2 × 2 : les graines ont refusé. 🌰');

  // ── English versions (interface in English) ──
  t('inegalites', 'Inequalities and bounds',
    ['A square is non-negative: (a − b)² ≥ 0 gives a² + b² ≥ 2ab.', 'Means: √(ab) ≤ (a + b)/2 for a, b ≥ 0; x + 1/x ≥ 2 for x > 0.', 'Triangle inequality: |a + b| ≤ |a| + |b|.', 'Convexity: eˣ ≥ 1 + x; ln x ≤ x − 1; sin x ≤ x for x ≥ 0.', 'Multiplying by a negative number, or taking reciprocals (same sign), reverses the inequality.'],
    'Show that x + 1/x ≥ 2 for every x > 0.',
    ['Study the difference: x + 1/x − 2 = (x² − 2x + 1)/x.', 'The numerator is (x − 1)², non-negative; the denominator x is positive.', 'So x + 1/x − 2 ≥ 0, with equality if and only if x = 1.'],
    ['Study the sign of the difference rather than tinkering with both sides.', 'Make a square appear, or study the variations of f − g.', 'Always look for the equality case: it checks the proof.'],
    ['Multiplying by a number of unknown sign.', 'Taking reciprocals of two numbers of opposite signs.', 'Believing that three tested values prove an inequality.'],
    'Plumo tried to bound his nap time. He found an upper bound: +∞. The examiners asked for a sharper one. 😴');
  t('polynomes', 'Polynomials: roots, factorisation, coefficients',
    ['deg(PQ) = deg P + deg Q; a non-zero polynomial of degree n has at most n roots.', 'a is a root of P if and only if (X − a) divides P; the remainder of P divided by X − a is P(a).', 'Quadratics: x₁ + x₂ = −b/a and x₁x₂ = c/a.', 'A real polynomial of odd degree has at least one real root; its non-real roots come in conjugate pairs.', 'Root of multiplicity k: P, P′, …, P⁽ᵏ⁻¹⁾ all vanish at a.'],
    'Factorise P = X³ − 6X² + 11X − 6.',
    ['Look for an obvious root: P(1) = 1 − 6 + 11 − 6 = 0.', 'Divide by X − 1: P = (X − 1)(X² − 5X + 6).', 'X² − 5X + 6 has roots 2 and 3 (sum 5, product 6): P = (X − 1)(X − 2)(X − 3).'],
    ['Test the obvious roots (0, ±1, ±2) before any calculation.', 'Divide by (X − a) as soon as a root is found.', 'Use the sum and product of the roots to save time.'],
    ['Mixing up (X − a) and (X + a).', 'Forgetting that a real polynomial may have no real root (X² + 1).', 'Adding the degrees of a sum: deg(P + Q) ≤ max(deg P, deg Q).'],
    'Plumo looked for the roots of X² + 1 in the garden. He dug all the way to the complex numbers. 🌱');
  t('geometrie', 'Geometry: dot product, lines, circles, space',
    ['u·v = ‖u‖ ‖v‖ cos θ = xx′ + yy′ (+ zz′ in space); u ⊥ v ⟺ u·v = 0.', 'Law of cosines: BC² = AB² + AC² − 2 AB × AC × cos Â.', 'Line ax + by + c = 0: n(a ; b) is normal, u(−b ; a) is a direction vector; distance from a point: |ax₀ + by₀ + c| / √(a² + b²).', 'Circle with centre Ω(a ; b) and radius r: (x − a)² + (y − b)² = r².', 'Space: plane ax + by + cz = d, line M = A + t u, sphere x² + y² + z² = r².'],
    'In a triangle ABC, AB = 5, AC = 3 and Â = 60°. Find BC.',
    ['Law of cosines: BC² = 25 + 9 − 2 × 5 × 3 × cos 60°.', 'cos 60° = 1/2, so BC² = 34 − 15 = 19.', 'BC = √19 ≈ 4.36.'],
    ['Choose the right form of the dot product: coordinates, lengths and angle, or orthogonal projection.', 'Turn each geometric property into a calculation (collinear: zero determinant; perpendicular: zero dot product).', 'Draw a figure to check the order of magnitude.'],
    ['Forgetting to square the radius in the equation of a circle.', 'Mixing up normal and direction vectors.', 'Believing that two non-parallel lines in space always meet.'],
    'Plumo tried to prove his nest is round with a protractor. The dot product kindly led him back to the equation of a circle. 🪺');
  t('denombrement', 'Counting and combinatorics',
    ['Multiplication principle: for successive choices, multiply the numbers of possibilities.', 'Lists of k items from n, with repetition: nᵏ; without repetition (arrangements): n!/(n − k)!.', 'Permutations of n objects: n!; with identical objects, divide by the factorials of the repetitions.', 'Combinations: “n choose k” = n!/(k!(n − k)!); Pascal’s rule; the sum over k is 2ⁿ.', 'Inclusion-exclusion: |A ∪ B| = |A| + |B| − |A ∩ B|.'],
    'How many committees of 3 people with at least one girl can be formed from 5 girls and 4 boys?',
    ['Total number of committees: “9 choose 3” = 84.', 'Committees with no girl (boys only): “4 choose 3” = 4.', 'With at least one girl: 84 − 4 = 80 (count the complement).'],
    ['Ask yourself: does order matter? Are repetitions allowed?', 'Use the complement for “at least one”.', 'Check on a small case that nothing is counted twice.'],
    ['Counting ordered pairs when order does not matter (divide by k!).', 'Forgetting repeated letters in anagrams.', 'Adding the sizes of overlapping sets.'],
    'Plumo counted his feathers by arranging them in every possible order. He has reached permutation number 4. There is a little work left. 🪶');
  t('integration', 'Integration: antiderivatives, by parts, Riemann sums',
    ['If F is an antiderivative of a continuous f: ∫ₐᵇ f = F(b) − F(a).', 'Linearity, Chasles’ relation, positivity: f ≤ g ⇒ ∫f ≤ ∫g (a ≤ b).', 'By parts: ∫ₐᵇ u′v = [uv]ₐᵇ − ∫ₐᵇ uv′.', 'Mean value: (1/(b − a)) ∫ₐᵇ f; x ↦ ∫ₐˣ f has derivative f.', 'Riemann sums: (1/n) Σ f(k/n) → ∫₀¹ f.'],
    'Compute I = ∫₀¹ x eˣ dx.',
    ['Set u′ = eˣ (u = eˣ) and v = x (v′ = 1).', 'I = [x eˣ]₀¹ − ∫₀¹ eˣ dx = e − (e − 1).', 'I = 1.'],
    ['Recognise a known form: u′/u, u′eᵘ, u′uⁿ.', 'By parts: differentiate the factor that simplifies (a polynomial), integrate the other one.', 'Check the sign: a non-negative function has a non-negative integral.'],
    ['Forgetting the minus sign in integration by parts.', 'Believing that the integral of a product is the product of the integrals.', 'Swapping the bounds without changing the sign.'],
    'Plumo computed the area under his sleep curve. Result: a very large area, entirely positive. 💤');
  t('matrices', 'Matrices, systems and Markov chains',
    ['(n × p) × (p × q) gives n × q; in general AB ≠ BA.', '2 × 2 matrix: det = ad − bc; invertible ⟺ det ≠ 0; inverse = (1/det) × (d, −b ; −c, a).', 'System AX = B: if A is invertible, X = A⁻¹B.', 'Powers: Uₙ₊₁ = AUₙ ⇒ Uₙ = AⁿU₀; a diagonal matrix is raised to a power entry by entry.', 'Markov chain: each row of P sums to 1; πₙ₊₁ = πₙP; steady state: π = πP.'],
    'Solve 2x + y = 5 and x − y = 1 with a matrix.',
    ['A has rows (2, 1) and (1, −1); det A = −2 − 1 = −3 ≠ 0.', 'A⁻¹ = (1/(−3)) × the matrix with rows (−1, −1) and (−1, 2).', 'X = A⁻¹B = (1/(−3)) × (−5 − 1 ; −5 + 2) = (2 ; 1): x = 2, y = 1.'],
    ['Check the sizes before multiplying.', 'Compute the determinant before looking for the inverse.', 'For Aⁿ, compute A², A³, make a conjecture, then prove it by induction.'],
    ['Writing AB = BA without checking.', 'Inverting a matrix entry by entry.', 'Forgetting that (AB)⁻¹ = B⁻¹A⁻¹.'],
    'Plumo stored his seeds in a 3 × 3 matrix. He tried to multiply it by a 2 × 2 matrix: the seeds refused. 🌰');
})();
