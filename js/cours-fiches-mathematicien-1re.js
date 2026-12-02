// Ami des mots — v12.12 : fiches de cours des 5 chapitres du niveau mathématicien ajoutés pour la première
// (js/mat-mathematicien-1re.js), en français et en anglais.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('mathematicien/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const t = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.traduire && C.traduire('en', 'mathematicien/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('suites-recurrence', 'Suites : récurrence, sommes, arithmético-géométriques',
    ['Suite arithmétique de raison r : uₙ₊₁ = uₙ + r et uₙ = u₀ + n r.',
     'Suite géométrique de raison q : vₙ₊₁ = q vₙ et vₙ = v₀ qⁿ.',
     'Sommes : 1 + 2 + … + n = n(n + 1)/2 et 1 + q + … + qⁿ = (1 − qⁿ⁺¹)/(1 − q) si q ≠ 1.',
     'Récurrence : initialisation au premier rang, puis hérédité (vrai au rang n ⇒ vrai au rang n + 1).',
     'Suite arithmético-géométrique uₙ₊₁ = a uₙ + b : avec le point fixe ℓ, la suite uₙ − ℓ est géométrique de raison a.'],
    'u₀ = 2 et uₙ₊₁ = 0,5 uₙ + 3. Donne uₙ en fonction de n.', ['Point fixe : ℓ = 0,5ℓ + 3, donc ℓ = 6.', 'On pose vₙ = uₙ − 6 : vₙ₊₁ = 0,5 vₙ, suite géométrique.', 'v₀ = 2 − 6 = −4, donc vₙ = −4 × 0,5ⁿ.', 'uₙ = 6 − 4 × 0,5ⁿ, qui tend vers 6.'],
    ['Repère d’abord la nature de la suite : on ajoute (arithmétique) ou on multiplie (géométrique) ?', 'Compte les termes d’une somme : de u₀ à uₙ, il y en a n + 1.', 'Pour une récurrence, rédige les deux étapes en entier.'],
    ['Confondre uₙ = u₀ + n r et uₙ = u₁ + n r.', 'Oublier un terme dans une somme géométrique.', 'Vérifier trois cas et croire avoir prouvé une propriété.'],
    'Plumo a vérifié sa formule pour n = 1, 2 et 3, puis a crié « démontré ! ». La récurrence lui a gentiment rendu sa copie. 🦉');
  t('suites-recurrence', 'Sequences: induction, sums, arithmetic-geometric',
    ['Arithmetic sequence with common difference r: uₙ₊₁ = uₙ + r and uₙ = u₀ + n r.',
     'Geometric sequence with ratio q: vₙ₊₁ = q vₙ and vₙ = v₀ qⁿ.',
     'Sums: 1 + 2 + … + n = n(n + 1)/2 and 1 + q + … + qⁿ = (1 − qⁿ⁺¹)/(1 − q) if q ≠ 1.',
     'Induction: base case at the first index, then the inductive step (true for n ⇒ true for n + 1).',
     'Arithmetic-geometric sequence uₙ₊₁ = a uₙ + b: with the fixed point ℓ, the sequence uₙ − ℓ is geometric with ratio a.'],
    'u₀ = 2 and uₙ₊₁ = 0.5 uₙ + 3. Give uₙ in terms of n.', ['Fixed point: ℓ = 0.5ℓ + 3, so ℓ = 6.', 'Let vₙ = uₙ − 6: vₙ₊₁ = 0.5 vₙ, a geometric sequence.', 'v₀ = 2 − 6 = −4, so vₙ = −4 × 0.5ⁿ.', 'uₙ = 6 − 4 × 0.5ⁿ, which tends to 6.'],
    ['First identify the type: do you add (arithmetic) or multiply (geometric)?', 'Count the terms of a sum: from u₀ to uₙ there are n + 1.', 'For induction, write out both steps in full.'],
    ['Mixing up uₙ = u₀ + n r and uₙ = u₁ + n r.', 'Forgetting a term in a geometric sum.', 'Checking three cases and thinking a property is proved.'],
    'Plumo checked his formula for n = 1, 2 and 3, then shouted "proved!". Induction kindly handed his work back. 🦉');

  f('derivation', 'Dérivation et étude de fonctions',
    ['Nombre dérivé : f′(a) = lim quand h → 0 de (f(a + h) − f(a))/h, pente de la tangente en a.',
     'Dérivées usuelles : (xⁿ)′ = n xⁿ⁻¹, (1/x)′ = −1/x², (√x)′ = 1/(2√x), (eˣ)′ = eˣ.',
     'Opérations : (uv)′ = u′v + uv′, (u/v)′ = (u′v − uv′)/v², (u(ax + b))′ = a u′(ax + b).',
     'Tangente en a : y = f′(a)(x − a) + f(a).',
     'Signe de f′ → variations de f ; un extremum local est là où f′ s’annule en changeant de signe.'],
    'Étudie les variations de f(x) = x³ − 3x.', ['f′(x) = 3x² − 3 = 3(x − 1)(x + 1).', 'f′ est positive sur ]−∞ ; −1[ et ]1 ; +∞[, négative sur ]−1 ; 1[.', 'f est croissante, puis décroissante, puis croissante.', 'Maximum local f(−1) = 2, minimum local f(1) = −2.'],
    ['Factorise f′(x) pour lire son signe.', 'Dresse un tableau de signes, puis de variations.', 'Vérifie un extremum par le changement de signe de f′.'],
    ['Croire que la dérivée d’un produit est le produit des dérivées.', 'Oublier la dérivée de l’intérieur dans (2x + 1)⁵.', 'Confondre le signe de f et le signe de f′.'],
    'Plumo a dérivé un produit en multipliant les dérivées. Le résultat était tellement simple qu’il aurait dû se méfier. 🧐');
  t('derivation', 'Differentiation and the study of functions',
    ['Derivative at a: f′(a) = limit as h → 0 of (f(a + h) − f(a))/h, the slope of the tangent at a.',
     'Standard derivatives: (xⁿ)′ = n xⁿ⁻¹, (1/x)′ = −1/x², (√x)′ = 1/(2√x), (eˣ)′ = eˣ.',
     'Rules: (uv)′ = u′v + uv′, (u/v)′ = (u′v − uv′)/v², (u(ax + b))′ = a u′(ax + b).',
     'Tangent at a: y = f′(a)(x − a) + f(a).',
     'Sign of f′ → how f varies; a local extremum is where f′ is zero and changes sign.'],
    'Study how f(x) = x³ − 3x varies.', ['f′(x) = 3x² − 3 = 3(x − 1)(x + 1).', 'f′ is positive on ]−∞ ; −1[ and ]1 ; +∞[, negative on ]−1 ; 1[.', 'f increases, then decreases, then increases.', 'Local maximum f(−1) = 2, local minimum f(1) = −2.'],
    ['Factorise f′(x) to read its sign.', 'Draw a sign table, then a variation table.', 'Confirm an extremum by the change of sign of f′.'],
    ['Thinking the derivative of a product is the product of the derivatives.', 'Forgetting the inner derivative in (2x + 1)⁵.', 'Mixing up the sign of f and the sign of f′.'],
    'Plumo differentiated a product by multiplying the derivatives. The answer was so simple he should have been suspicious. 🧐');

  f('exponentielle', 'Fonction exponentielle',
    ['exp est l’unique fonction dérivable égale à sa dérivée et valant 1 en 0 ; on note exp(x) = eˣ, avec e ≈ 2,718.',
     'Règles : eᵃ⁺ᵇ = eᵃ eᵇ, eᵃ⁻ᵇ = eᵃ/eᵇ, e⁻ᵃ = 1/eᵃ, (eᵃ)ⁿ = eⁿᵃ.',
     'eˣ > 0 pour tout x ; exp est strictement croissante.',
     'eᵃ = eᵇ ⟺ a = b et eᵃ < eᵇ ⟺ a < b.',
     'Limites : eˣ → 0 en −∞, eˣ → +∞ en +∞ ; (eᵘ)′ = u′ eᵘ.'],
    'Résous e²ˣ − eˣ = 0.', ['Factorise : eˣ(eˣ − 1) = 0.', 'eˣ ne s’annule jamais.', 'Donc eˣ − 1 = 0, soit eˣ = e⁰.', 'Solution : x = 0.'],
    ['Pour une équation, ramène-toi à eᵃ = eᵇ.', 'Pour un signe, utilise eˣ > 0 : il ne change rien au signe d’un produit.', 'Pour dériver eᵘ, n’oublie pas le facteur u′.'],
    ['Écrire eᵃ × eᵇ = eᵃᵇ.', 'Croire que eˣ peut être négatif ou nul.', 'Confondre (eˣ)² = e²ˣ et eˣ².'],
    'Plumo a cherché pendant une heure où eˣ s’annulait. L’exponentielle, elle, reste positive en toutes circonstances. ✨');
  t('exponentielle', 'The exponential function',
    ['exp is the only differentiable function equal to its own derivative with value 1 at 0; we write exp(x) = eˣ, with e ≈ 2.718.',
     'Rules: eᵃ⁺ᵇ = eᵃ eᵇ, eᵃ⁻ᵇ = eᵃ/eᵇ, e⁻ᵃ = 1/eᵃ, (eᵃ)ⁿ = eⁿᵃ.',
     'eˣ > 0 for every x; exp is strictly increasing.',
     'eᵃ = eᵇ ⟺ a = b and eᵃ < eᵇ ⟺ a < b.',
     'Limits: eˣ → 0 at −∞, eˣ → +∞ at +∞; (eᵘ)′ = u′ eᵘ.'],
    'Solve e²ˣ − eˣ = 0.', ['Factorise: eˣ(eˣ − 1) = 0.', 'eˣ is never zero.', 'So eˣ − 1 = 0, i.e. eˣ = e⁰.', 'Solution: x = 0.'],
    ['For an equation, rewrite it as eᵃ = eᵇ.', 'For a sign, use eˣ > 0: it does not change the sign of a product.', 'To differentiate eᵘ, remember the factor u′.'],
    ['Writing eᵃ × eᵇ = eᵃᵇ.', 'Thinking eˣ can be negative or zero.', 'Mixing up (eˣ)² = e²ˣ and eˣ².'],
    'Plumo spent an hour looking for where eˣ equals zero. The exponential stays positive whatever happens. ✨');

  f('trigonometrie', 'Trigonométrie : cercle, formules, équations',
    ['π rad = 180° ; sur le cercle trigonométrique, le point d’angle x a pour coordonnées (cos x ; sin x).',
     'cos²x + sin²x = 1 ; cos et sin sont 2π-périodiques, à valeurs dans [−1 ; 1].',
     'Valeurs : cos 0 = 1, cos(π/6) = √3/2, cos(π/4) = √2/2, cos(π/3) = 1/2, cos(π/2) = 0 (et sin dans l’ordre inverse).',
     'Symétries : cos(−x) = cos x, sin(−x) = −sin x, cos(π − x) = −cos x, sin(π − x) = sin x.',
     'Formules : cos(a + b) = cos a cos b − sin a sin b, sin(2x) = 2 sin x cos x ; sin′ = cos, cos′ = −sin.'],
    'Résous sin x = √3/2 sur [0 ; 2π[.', ['On connaît sin(π/3) = √3/2.', 'sin x = sin a ⟺ x = a ou x = π − a (modulo 2π).', 'x = π/3 ou x = π − π/3 = 2π/3.', 'Les deux sont dans [0 ; 2π[ : S = {π/3 ; 2π/3}.'],
    ['Dessine le cercle et place les points.', 'Pour une équation, cherche toutes les solutions du tour.', 'Ramène un angle à sa mesure principale en ajoutant ou retirant 2π.'],
    ['Oublier la deuxième solution d’une équation.', 'Confondre les valeurs de cos et de sin en π/6 et π/3.', 'Croire que cos(a + b) = cos a + cos b.'],
    'Plumo a trouvé une seule solution à cos x = 1/2. L’autre attendait patiemment de l’autre côté du cercle. 🔁');
  t('trigonometrie', 'Trigonometry: circle, formulas, equations',
    ['π rad = 180°; on the unit circle, the point at angle x has coordinates (cos x ; sin x).',
     'cos²x + sin²x = 1; cos and sin are 2π-periodic, with values in [−1 ; 1].',
     'Values: cos 0 = 1, cos(π/6) = √3/2, cos(π/4) = √2/2, cos(π/3) = 1/2, cos(π/2) = 0 (and sin in reverse order).',
     'Symmetries: cos(−x) = cos x, sin(−x) = −sin x, cos(π − x) = −cos x, sin(π − x) = sin x.',
     'Formulas: cos(a + b) = cos a cos b − sin a sin b, sin(2x) = 2 sin x cos x; sin′ = cos, cos′ = −sin.'],
    'Solve sin x = √3/2 on [0 ; 2π[.', ['We know sin(π/3) = √3/2.', 'sin x = sin a ⟺ x = a or x = π − a (modulo 2π).', 'x = π/3 or x = π − π/3 = 2π/3.', 'Both are in [0 ; 2π[: S = {π/3 ; 2π/3}.'],
    ['Draw the circle and mark the points.', 'For an equation, find every solution in one turn.', 'Bring an angle to its principal measure by adding or subtracting 2π.'],
    ['Forgetting the second solution of an equation.', 'Mixing up the values of cos and sin at π/6 and π/3.', 'Thinking cos(a + b) = cos a + cos b.'],
    'Plumo found only one solution to cos x = 1/2. The other one was waiting calmly on the other side of the circle. 🔁');

  f('probas-conditionnelles', 'Probabilités conditionnelles et variables aléatoires',
    ['P_A(B) = P(A ∩ B)/P(A), avec P(A) ≠ 0 ; dans un arbre, on multiplie le long d’un chemin.',
     'Probabilités totales : P(B) = P(A)P_A(B) + P(Ā)P_Ā(B).',
     'A et B indépendants ⟺ P(A ∩ B) = P(A)P(B) ; incompatibles ⟺ A ∩ B = ∅ (ce n’est pas pareil).',
     'Espérance : E(X) = Σ xᵢ P(X = xᵢ) ; E(aX + b) = a E(X) + b.',
     'Variance : V(X) = E((X − E(X))²), V(aX + b) = a² V(X), écart type σ = √V(X).'],
    '1 % de malades ; test positif chez 99 % des malades et 2 % des autres. P(malade sachant positif) ?', ['Arbre : M (0,01) puis T (0,99) ; M̄ (0,99) puis T (0,02).', 'P(M ∩ T) = 0,01 × 0,99 = 0,0099.', 'P(T) = 0,0099 + 0,99 × 0,02 = 0,0297.', 'P_T(M) = 0,0099/0,0297 ≈ 0,33 : un positif sur trois seulement est malade.'],
    ['Fais toujours un arbre pondéré.', 'Vérifie que les branches issues d’un même nœud ont une somme de 1.', 'Ne confonds pas P_A(B) et P_B(A).'],
    ['Confondre indépendants et incompatibles.', 'Additionner les probabilités le long d’un chemin.', 'Oublier de pondérer les valeurs dans l’espérance.'],
    'Plumo a pensé que « 99 % fiable » voulait dire « 99 % de chances d’être malade ». La formule de Bayes l’a rassuré. 🌳');
  t('probas-conditionnelles', 'Conditional probability and random variables',
    ['P_A(B) = P(A ∩ B)/P(A), with P(A) ≠ 0; in a tree, multiply along a path.',
     'Law of total probability: P(B) = P(A)P_A(B) + P(Ā)P_Ā(B).',
     'A and B independent ⟺ P(A ∩ B) = P(A)P(B); mutually exclusive ⟺ A ∩ B = ∅ (not the same thing).',
     'Expected value: E(X) = Σ xᵢ P(X = xᵢ); E(aX + b) = a E(X) + b.',
     'Variance: V(X) = E((X − E(X))²), V(aX + b) = a² V(X), standard deviation σ = √V(X).'],
    '1 % of people are ill; a test is positive for 99 % of ill people and 2 % of others. P(ill given positive)?', ['Tree: M (0.01) then T (0.99); M̄ (0.99) then T (0.02).', 'P(M ∩ T) = 0.01 × 0.99 = 0.0099.', 'P(T) = 0.0099 + 0.99 × 0.02 = 0.0297.', 'P_T(M) = 0.0099/0.0297 ≈ 0.33: only one positive in three is ill.'],
    ['Always draw a weighted tree.', 'Check that the branches from one node add up to 1.', 'Do not mix up P_A(B) and P_B(A).'],
    ['Mixing up independent and mutually exclusive.', 'Adding probabilities along a path.', 'Forgetting to weight the values in an expected value.'],
    'Plumo thought "99 % reliable" meant "99 % chance of being ill". Bayes’ formula reassured him. 🌳');
})();
