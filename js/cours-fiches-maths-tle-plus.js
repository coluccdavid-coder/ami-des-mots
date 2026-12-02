// Ami des mots — v12.8 : fiches de cours des six notions de terminale ajoutées au coin maths (js/maths-2026-tle-plus.js).
// La vanne de Plumo taquine la confusion, jamais l’élève.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('maths/T-suites-comparaison', 'Suites : gendarmes, comparaison, convergence monotone',
    ['Théorème des gendarmes : si vₙ ≤ uₙ ≤ wₙ à partir d’un certain rang et si vₙ et wₙ tendent vers ℓ, alors uₙ tend vers ℓ.',
     'Comparaison : si uₙ ≥ vₙ et vₙ → +∞, alors uₙ → +∞ ; si uₙ ≤ vₙ et vₙ → −∞, alors uₙ → −∞.',
     'Convergence monotone : une suite croissante et majorée converge ; une suite décroissante et minorée converge.',
     'Une suite croissante non majorée tend vers +∞.',
     'La limite d’une suite croissante majorée par M vérifie ℓ ≤ M, sans être forcément égale à M.'],
    'Limite de uₙ = 3 + sin(n)/n ?', ['Pour tout n ≥ 1 : −1 ≤ sin(n) ≤ 1, donc 3 − 1/n ≤ uₙ ≤ 3 + 1/n.', '1/n tend vers 0 : les deux bornes tendent vers 3.', 'Théorème des gendarmes : uₙ tend vers 3.'],
    ['Encadre d’abord le terme qui « oscille » (sin, cos, (−1)ⁿ).', 'Vérifie que les deux bornes ont la même limite.', 'Pour +∞, une seule minoration suffit.'],
    ['Croire qu’une suite croissante tend forcément vers +∞.', 'Confondre majorant et limite.', 'Utiliser les gendarmes avec deux bornes de limites différentes.'],
    'Plumo pensait qu’une suite croissante finit toujours à l’infini. Puis il a rencontré un plafond. Aïe. 🦉');
  f('maths/T-ln-derivee', 'Dériver avec le logarithme : ln(u) et x ln(x)',
    ['(ln x)′ = 1/x sur ]0 ; +∞[.',
     'Si u est dérivable et strictement positive : (ln u)′ = u′/u.',
     'Exemple : (ln(3x + 1))′ = 3/(3x + 1).',
     'x ln(x) est un produit : (x ln x)′ = ln(x) + x × 1/x = ln(x) + 1.',
     'Le signe de u′/u est celui de u′ quand u > 0 : ln(u) varie comme u.'],
    'Dérivée de f(x) = ln(x² + 1) ?', ['u(x) = x² + 1 > 0, u′(x) = 2x.', 'f′(x) = u′(x)/u(x).', 'f′(x) = 2x/(x² + 1).', 'f est décroissante puis croissante, comme x² + 1.'],
    ['Repère la fonction u « à l’intérieur » du ln.', 'Vérifie que u > 0 sur l’intervalle.', 'Pour un produit, applique (uv)′ = u′v + uv′.'],
    ['Oublier u′ au numérateur.', 'Dériver ln en ln.', 'Dériver x ln(x) en 1/x.'],
    'Plumo a dérivé ln(5x) en 1/(5x). Le 5 a fait la tête tout le week-end. 🙃');
  f('maths/T-kuplets', 'Dénombrement : k-uplets, permutations, arrangements',
    ['k-uplets d’un ensemble à n éléments (ordre et répétitions) : nᵏ.',
     'Permutations de n éléments (tous rangés, sans répétition) : n! = n × (n − 1) × … × 1.',
     'Arrangements de k parmi n (ordre, sans répétition) : n!/(n − k)! = n × (n − 1) × … × (n − k + 1).',
     'Combinaisons de k parmi n (sans ordre) : (n parmi k) = n!/(k!(n − k)!).',
     'Principe multiplicatif : on multiplie les nombres de choix de chaque étape.'],
    'Combien de mots de passe de 4 lettres (26 lettres, répétitions permises) ?', ['L’ordre compte et les répétitions sont permises : 4-uplets.', 'Chaque position a 26 choix.', '26⁴ = 456 976.'],
    ['Demande-toi : l’ordre compte-t-il ? Les répétitions sont-elles permises ?', 'Ordre + répétitions : nᵏ ; ordre sans répétition : arrangements ; sans ordre : combinaisons.', 'Vérifie sur un petit cas que tu comptes bien.'],
    ['Additionner au lieu de multiplier.', 'Utiliser une combinaison quand l’ordre compte (podium).', 'Interdire les répétitions dans un code.'],
    'Plumo a compté les podiums sans l’ordre. Résultat : trois hiboux voulaient tous la médaille d’or. 🥇');
  f('maths/T-orthogonalite', 'Orthogonalité et normes dans l’espace',
    ['Dans un repère orthonormé : u→ · v→ = xx′ + yy′ + zz′.',
     'u→ et v→ sont orthogonaux si et seulement si u→ · v→ = 0.',
     'Norme : ‖u→‖ = √(x² + y² + z²) ; distance AB = √((xB − xA)² + (yB − yA)² + (zB − zA)²).',
     'Une droite est orthogonale à un plan si elle est orthogonale à deux droites sécantes de ce plan.',
     'Le projeté orthogonal d’un point sur un plan est le point du plan le plus proche.'],
    'u→(2 ; −1 ; 3) et v→(1 ; 5 ; 1) sont-ils orthogonaux ?', ['u→ · v→ = 2 × 1 + (−1) × 5 + 3 × 1.', '= 2 − 5 + 3 = 0.', 'Le produit scalaire est nul : oui, ils sont orthogonaux.'],
    ['Écris les trois produits avant d’additionner.', 'Attention aux parenthèses autour des nombres négatifs.', 'Pour une norme : carrés, somme, racine.'],
    ['Oublier la troisième coordonnée z.', 'Additionner les coordonnées pour trouver une norme.', 'Oublier la racine carrée.'],
    'Plumo a vérifié l’orthogonalité au rapporteur… dans l’espace. Le rapporteur a demandé une troisième dimension. 📐');
  f('maths/T-plan-cartesien', 'Équation cartésienne d’un plan',
    ['Un vecteur n→ non nul est normal à un plan s’il est orthogonal à deux vecteurs non colinéaires de ce plan.',
     'Si n→(a ; b ; c) est normal au plan, le plan a une équation ax + by + cz + d = 0.',
     'On trouve d avec un point A du plan : a xA + b yA + c zA + d = 0.',
     'Réciproquement, le plan d’équation ax + by + cz + d = 0 a pour vecteur normal n→(a ; b ; c).',
     'Un point appartient au plan si ses coordonnées vérifient l’équation.'],
    'Plan passant par A(1 ; 2 ; −1) de vecteur normal n→(3 ; −1 ; 2) ?', ['Équation : 3x − y + 2z + d = 0.', 'A est dans le plan : 3 × 1 − 2 + 2 × (−1) + d = 0.', '−1 + d = 0, donc d = 1.', 'P : 3x − y + 2z + 1 = 0.'],
    ['Recopie a, b, c depuis le vecteur normal.', 'Calcule d avec le point, puis vérifie en remplaçant.', 'Pour l’appartenance, remplace et regarde si tu trouves 0.'],
    ['Se tromper de signe sur d.', 'Prendre les coordonnées du point comme vecteur normal.', 'Oublier le d.'],
    'Plumo a construit un plan qui ne passait pas par A. A a dû prendre l’escalier. 🪜');
  f('maths/T-valeur-moyenne', 'Valeur moyenne d’une fonction',
    ['Pour f continue sur [a ; b] (a < b) : μ = (1/(b − a)) × ∫ₐᵇ f(x) dx.',
     'μ est la hauteur du rectangle de base [a ; b] qui a la même aire (algébrique) que la surface sous la courbe.',
     'Pour une fonction affine, μ = (f(a) + f(b))/2.',
     'On calcule d’abord l’intégrale avec une primitive, puis on divise par la longueur b − a.',
     'Encadrement : si m ≤ f ≤ M sur [a ; b], alors m ≤ μ ≤ M.'],
    'Valeur moyenne de f(x) = 3x² sur [0 ; 2] ?', ['Primitive : F(x) = x³.', '∫₀² 3x² dx = F(2) − F(0) = 8.', 'μ = 8 ÷ 2 = 4.'],
    ['Écris la formule avec 1/(b − a) avant de calculer.', 'Contrôle : μ doit être entre le minimum et le maximum de f.', 'Pour une fonction affine, vérifie avec (f(a) + f(b))/2.'],
    ['Oublier de diviser par b − a.', 'Donner f(b) au lieu de la moyenne.', 'Se tromper de primitive.'],
    'Plumo a calculé la valeur moyenne en prenant la valeur du bout. Il s’est posé sur la dernière branche, et elle a plié. 🌿');
})();
