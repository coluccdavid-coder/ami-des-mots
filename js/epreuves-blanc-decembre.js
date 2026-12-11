// Ami des mots — v13.73 : BREVET BLANC DE MATHS DE DÉCEMBRE « comme en vrai » — jumeau d’un vrai brevet blanc de collège
// (session de décembre 2026, 2 h : automatismes 6 pts sans calculatrice, puis problèmes). Même construction, mêmes types de
// questions, nombres changés : priorités avec des relatifs, fractions, écriture scientifique, puissances (pièges −3² et (−3)²),
// Pythagore et sa réciproque, périmètres ; problèmes : quadrilatère et droites parallèles, programme de calcul (avec ses deux
// nombres de départ possibles !), statistiques des médailles olympiques, fractions d’une quantité.
// v13.74 : l’exercice Scratch est jouable aussi (programmes décrits, figure dessinée).
(function(){
  'use strict';
  const E = window.EPREUVES; if(!E || !E.EPREUVES || !E.outils) return;
  const { Q, nb, frac, ent, un } = E.outils;
  const M = '−', rel = x => (x < 0 ? M : '') + nb(Math.abs(x)), par = x => x < 0 ? '(' + M + Math.abs(x) + ')' : String(x);
  const sci = (m, k) => nb(m, 3) + ' × 10^' + (k < 0 ? M + Math.abs(k) : k);

  // ───── Partie 1 : automatismes (sans calculatrice) ─────
  const AUTO = [
    // A = −a × b + (c − d) ÷ (−e)
    r => { const a = ent(r, 2, 7), b = ent(r, 2, 6), e = ent(r, 2, 6), q = ent(r, 1, 4), c = ent(r, 1, 9), d = c + e * q, A = -a * b + q;
      return Q('Calculer A = ' + M + a + ' × ' + b + ' + (' + c + ' ' + M + ' ' + d + ') ÷ (' + M + e + ').', rel(A),
        [[rel(-a * b - q), 'Moins par moins donne plus : (' + M + (d - c) + ') ÷ (' + M + e + ') = +' + q + '. Le signe a raté son train.'], [rel((-a * b + c - d) / -e), 'Priorités ! La multiplication et la parenthèse passent avant le reste : on ne divise pas tout par (' + M + e + ').'], [rel(a * b + q), 'Le ' + M + a + ' du début a perdu son signe en route.']],
        M + a + ' × ' + b + ' = ' + M + (a * b) + ' ; (' + c + ' ' + M + ' ' + d + ') ÷ (' + M + e + ') = ' + par(c - d) + ' ÷ (' + M + e + ') = ' + q + ' ; A = ' + M + (a * b) + ' + ' + q + ' = ' + rel(A) + '.'); },
    // B = −a/5 + b/5 × c/3, priorité à la multiplication, fraction irréductible
    r => { const [d1, d2] = un(r, [[5, 3], [7, 2], [4, 3], [6, 5]]), a = ent(r, 1, 9), b = ent(r, 2, 9), c = d2 * ent(r, 1, 3), prod = b * c / d2, num = -a + prod;
      return Q('Calculer B = ' + M + a + '/' + d1 + ' + ' + b + '/' + d1 + ' × ' + c + '/' + d2 + ' et donner le résultat sous forme irréductible.', frac(num, d1),
        [[frac((-a + b) * c, d1 * d2), 'Priorités ! On multiplie d’abord ' + b + '/' + d1 + ' × ' + c + '/' + d2 + ', puis on additionne. Tu as additionné trop tôt.'], [frac(-a + b * c, d1 + d2), 'On n’additionne jamais les dénominateurs. La fraction a pris du poids.'], [frac(a + prod, d1), 'Le signe moins de ' + M + a + '/' + d1 + ' a disparu.']],
        b + '/' + d1 + ' × ' + c + '/' + d2 + ' = ' + (b * c) + '/' + (d1 * d2) + ' = ' + frac(prod, d1) + ' ; B = ' + M + a + '/' + d1 + ' + ' + frac(prod, d1) + ' = ' + frac(num, d1) + '.'); },
    // écriture scientifique d’un grand nombre
    r => { const m = ent(r, 101, 999) / 100, k = ent(r, 5, 9), n = Math.round(m * 10 ** k);
      return Q('Donner l’écriture scientifique de ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + '.', sci(m, k),
        [[sci(m * 10, k - 1), 'Le nombre devant la puissance de 10 doit être entre 1 et 10 (10 exclu). Ici il dépasse.'], [sci(m, k + 1), 'Compte les rangs : la virgule s’est décalée d’un rang de trop.'], [sci(m, -k), 'Un grand nombre a une puissance POSITIVE. Le signe moins s’est invité.']],
        'On place la virgule après le premier chiffre : ' + nb(m, 3) + ', puis on compte ' + k + ' rangs : ' + sci(m, k) + '.'); },
    // écriture scientifique d’un petit nombre (0,000 37 = 3,7 × 10^−4)
    r => { const m = ent(r, 11, 99) / 10, k = ent(r, 2, 5), s = '0,' + '0'.repeat(k - 1) + String(Math.round(m * 10)).replace(/0$/, '');
      return Q('Donner l’écriture scientifique de ' + s.replace(/(\d{3})(?=\d)/g, '$1 ') + '.', sci(m, -k),
        [[sci(m, k), 'Un nombre plus petit que 1 a une puissance NÉGATIVE.'], [sci(m, -(k + 1)), 'Compte les rangs jusqu’au premier chiffre non nul : un de trop.'], [sci(m * 10, -(k + 1)), 'Le nombre devant doit être entre 1 et 10.']],
        'Premier chiffre non nul : ' + nb(m, 1) + ' ; la virgule s’est décalée de ' + k + ' rangs vers la droite, donc 10^' + M + k + '.'); },
    // puissances : (−a)ⁿ et −aⁿ
    r => { const a = ent(r, 2, 4), n = un(r, [2, 3]), avec = r() < 0.5, v = avec ? (-a) ** n : -(a ** n), ecr = avec ? '(' + M + a + ')' + (n === 2 ? '²' : '³') : M + a + (n === 2 ? '²' : '³');
      return Q('Calculer de tête ' + ecr + '.', rel(v), [[rel(-v), avec ? 'Avec les parenthèses, c’est le nombre négatif qu’on multiplie ' + n + ' fois : regarde le signe du résultat.' : 'Sans parenthèses, la puissance ne s’applique qu’au ' + a + ' : le moins reste devant.'], [rel(a * n), 'Une puissance n’est pas une multiplication par ' + n + ' : ' + a + (n === 2 ? '²' : '³') + ' = ' + Array(n).fill(a).join(' × ') + '.'], [rel(-a * n), 'Une puissance n’est pas une multiplication par l’exposant.'], [rel(a + n), 'Une puissance n’est pas une addition : on multiplie le nombre par lui-même.'], [rel(v * a), 'Compte les facteurs : l’exposant ' + n + ' veut dire ' + n + ' facteurs, pas un de plus.']],
        avec ? '(' + M + a + ')' + (n === 2 ? '²' : '³') + ' = ' + Array(n).fill(par(-a)).join(' × ') + ' = ' + rel(v) + '.' : M + a + (n === 2 ? '²' : '³') + ' = ' + M + '(' + Array(n).fill(a).join(' × ') + ') = ' + rel(v) + '.'); },
    // a⁰, 10⁻ⁿ en décimal
    r => { if(r() < 0.5){ const a = ent(r, 2, 99); return Q('Calculer de tête ' + a + '⁰.', '1', [['0', 'Tout nombre non nul à la puissance 0 vaut 1, pas 0.'], [String(a), 'La puissance 0 ne laisse pas le nombre tel quel : ' + a + '⁰ = 1.'], ['Impossible', 'C’est tout à fait possible : par convention, ' + a + '⁰ = 1.']], 'Pour tout nombre a non nul, a⁰ = 1.'); }
      const n = ent(r, 2, 5), d = '0,' + '0'.repeat(n - 1) + '1';
      return Q('Donner l’écriture décimale de 10^' + M + n + '.', d, [[M + '1' + '0'.repeat(n), 'Une puissance négative de 10 ne donne pas un nombre négatif : c’est un petit nombre positif.'], ['0,' + '0'.repeat(n) + '1', 'Compte les zéros : le 1 est au ' + n + 'e rang après la virgule.'], ['0,' + '0'.repeat(n - 2) + '1', 'Il manque un zéro : le 1 doit être au ' + n + 'e rang après la virgule.']], '10^' + M + n + ' = 1 ÷ 10^' + n + ' = ' + d + '.'); },
    // produit de puissances de 10
    r => { let a, b; do { a = ent(r, -6, 9); b = ent(r, -6, 6); } while(!a || !b || new Set([a + b, a * b, a - b]).size < 3); const s = a + b, p = x => '10^' + (x < 0 ? M + Math.abs(x) : x);
      return Q('Écrire sous la forme d’une seule puissance de 10 : ' + p(a) + ' × ' + p(b) + '.', p(s), [[p(a * b), 'On ADDITIONNE les exposants quand on multiplie des puissances de même base, on ne les multiplie pas.'], [p(a - b), 'Pour un produit, on additionne les exposants (on les soustrait pour un quotient).'], ['100^' + (s < 0 ? M + Math.abs(s) : s), 'La base reste 10 : on ne multiplie pas les 10 entre eux.']],
        '10^a × 10^b = 10^(a + b) : ' + (a < 0 ? M + Math.abs(a) : a) + ' + ' + par(b) + ' = ' + rel(s) + '.'); },
    // Pythagore direct
    r => { const [a, b, c] = un(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]);
      return Q('ABC est rectangle en A avec AB = ' + a + ' cm et AC = ' + b + ' cm. Calculer BC.', c + ' cm', [[(a + b) + ' cm', 'Pythagore additionne les CARRÉS, pas les longueurs : BC² = ' + a + '² + ' + b + '².'], [nb(Math.sqrt(b * b - a * a), 1) + ' cm', 'BC est l’hypoténuse (en face de l’angle droit) : on additionne les carrés, on ne les soustrait pas.'], [(a * a + b * b) + ' cm', 'Il manque la racine carrée à la fin : ' + (a * a + b * b) + ' est BC², pas BC.']],
        'On sait que ABC est rectangle en A. On utilise le théorème de Pythagore : BC² = AB² + AC² = ' + (a * a) + ' + ' + (b * b) + ' = ' + (c * c) + ', donc BC = √' + (c * c) + ' = ' + c + ' cm.'); },
    // Périmètre d’un rectangle ou d’un carré (attention aux unités)
    r => { if(r() < 0.5){ const L = ent(r, 5, 12), l = ent(r, 2, L - 1);
        return Q('Calculer le périmètre d’un rectangle de longueur ' + L + ' cm et de largeur ' + l + ' cm.', (2 * (L + l)) + ' cm', [[(L * l) + ' cm', 'Ça, c’est l’aire (en cm², d’ailleurs). Le périmètre fait le tour.'], [(L + l) + ' cm', 'Tu n’as fait que la moitié du tour : il y a deux longueurs et deux largeurs.'], [(2 * L + l) + ' cm', 'Il manque une largeur : le tour complet compte 2 longueurs ET 2 largeurs.']], 'P = 2 × (' + L + ' + ' + l + ') = ' + (2 * (L + l)) + ' cm.'); }
      const c = ent(r, 3, 9);
      return Q('Calculer le périmètre d’un carré de ' + c + ' dm de côté.', (4 * c) + ' dm', [[(c * c) + ' dm', 'C’est l’aire (en dm²). Le périmètre, c’est 4 côtés.'], [(2 * c) + ' dm', 'Un carré a 4 côtés, pas 2.'], [(4 * c) + ' cm', 'Attention à l’unité : le côté est en dm, le périmètre aussi.']], 'P = 4 × ' + c + ' = ' + (4 * c) + ' dm.'); }
  ];

  // ───── Partie 2 : problèmes ─────
  // Quadrilatère IJML : Pythagore, réciproque, droites parallèles (exercice 1 du sujet).
  function exoQuadri(r){
    const [JI, IL, JL, LM, JM] = un(r, [[4.2, 15, 14.4, 6, 15.6], [6, 10, 8, 6, 10], [5, 13, 12, 9, 15], [9, 15, 12, 5, 13], [7, 25, 24, 10, 26], [4.5, 7.5, 6, 4.5, 7.5]]);
    const c = x => nb(x * x, 2);
    return { titre:'Géométrie : Pythagore et droites parallèles', pts:4, contexte:'Quadrilatère IJML : le triangle IJL est rectangle en J ; IJ = ' + nb(JI) + ' cm, IL = ' + nb(IL) + ' cm, LM = ' + nb(LM) + ' cm et JM = ' + nb(JM) + ' cm.',
      questions:[
        Q('Calculer la longueur de la diagonale [JL].', nb(JL) + ' cm', [[nb(Math.sqrt(IL * IL + JI * JI), 1) + ' cm', 'IL est l’hypoténuse (en face de l’angle droit en J) : on SOUSTRAIT, JL² = IL² − IJ².'], [nb(IL - JI) + ' cm', 'Pythagore travaille avec les carrés, pas avec les longueurs.'], [c(JL) + ' cm', 'Il manque la racine carrée : ' + c(JL) + ' est JL².']],
          'On sait que IJL est rectangle en J. On utilise le théorème de Pythagore : IL² = IJ² + JL², donc JL² = ' + c(IL) + ' − ' + c(JI) + ' = ' + c(JL) + ' et JL = ' + nb(JL) + ' cm.'),
        Q('Le triangle JML est-il rectangle ?', 'Oui, rectangle en L, car JL² + LM² = JM²', [['Oui, rectangle en J', 'L’angle droit est en face du plus grand côté [JM] : c’est en L.'], ['Non, car JL ≠ LM', 'La réciproque de Pythagore compare des CARRÉS : JM² = ' + c(JM) + ' et JL² + LM² = ' + c(JL) + ' + ' + c(LM) + '.'], ['On ne peut pas savoir sans rapporteur', 'Le calcul suffit : c’est tout l’intérêt de la réciproque.']],
          'On calcule séparément : JM² = ' + c(JM) + ' et JL² + LM² = ' + c(JL) + ' + ' + c(LM) + ' = ' + c(JM) + '. Égalité : d’après la réciproque du théorème de Pythagore, JML est rectangle en L.'),
        Q('Les droites (IJ) et (LM) sont-elles parallèles ?', 'Oui : elles sont toutes deux perpendiculaires à (JL)', [['Non : elles ne se coupent pas sur la figure', 'Ne pas se couper sur un dessin ne prouve rien ; c’est la propriété qui compte.'], ['Oui, car IJ = LM', 'Des longueurs égales ne rendent pas des droites parallèles.'], ['Non, car le quadrilatère n’est pas un rectangle', 'Pas besoin d’un rectangle : deux droites perpendiculaires à une même troisième suffisent.']],
          'On sait que (IJ) ⟂ (JL) et (LM) ⟂ (JL). Propriété : si deux droites sont perpendiculaires à une même troisième, elles sont parallèles entre elles. Donc (IJ) // (LM).')
      ] };
  }
  // Programme de calcul : carré, × 5, + 4, × 2, − 8 (exercice 3 du sujet) — le résultat vaut 10x².
  function exoProgCarre(r){
    const x0 = ent(r, 2, 6), y = ent(r, 2, 9), R = 10 * y * y, f = x => 10 * x * x;
    return { titre:'Programme de calcul', pts:2, contexte:'Choisir un nombre ; le mettre au carré ; multiplier par 5 ; ajouter 4 ; multiplier par 2 ; soustraire 8.',
      questions:[
        Q('Quel résultat obtient-on avec ' + x0 + ' comme nombre de départ ?', String(f(x0)), [[String(2 * (5 * 2 * x0 + 4) - 8), 'Mettre au carré, ce n’est pas multiplier par 2 : ' + x0 + '² = ' + x0 + ' × ' + x0 + '.'], [String(2 * (5 * x0 * x0 + 4)), 'La dernière étape (− 8) a été oubliée.'], [String(5 * x0 * x0 + 4 * 2 - 8), 'Multiplier par 2 s’applique à tout le résultat précédent : (' + (5 * x0 * x0) + ' + 4) × 2.']],
          x0 + '² = ' + (x0 * x0) + ' ; × 5 = ' + (5 * x0 * x0) + ' ; + 4 = ' + (5 * x0 * x0 + 4) + ' ; × 2 = ' + (2 * (5 * x0 * x0 + 4)) + ' ; − 8 = ' + f(x0) + '.'),
        Q('Deux élèves choisissent ' + x0 + ' et ' + M + x0 + '. Que constatent-ils ?', 'Ils obtiennent le même résultat', [['Le résultat de ' + M + x0 + ' est négatif', 'Le carré d’un nombre négatif est positif : (' + M + x0 + ')² = ' + (x0 * x0) + '.'], ['Les résultats sont opposés', 'Après le carré, le signe disparaît : la suite des calculs est identique.'], ['On ne peut pas partir d’un nombre négatif', 'Bien sûr que si : (' + M + x0 + ')² se calcule très bien.']],
          '(' + M + x0 + ')² = ' + x0 + '² = ' + (x0 * x0) + ' : après la première étape, les deux calculs sont les mêmes. Ils obtiennent tous deux ' + f(x0) + '.'),
        Q('Un élève obtient ' + R + '. Quel nombre a-t-il pu choisir au départ ?', y + ' ou ' + M + y, [[String(y) + ' seulement', 'Il y a DEUX nombres dont le carré vaut ' + (y * y) + ' : ' + y + ' et ' + M + y + '. N’en oublie pas un !'], [nb((R + 8) / 2 / 5 - 4), 'On remonte le programme à l’envers : + 8, ÷ 2, − 4, ÷ 5, puis la racine. L’ordre compte !'], [String(y * y), 'Tu t’es arrêté avant la racine carrée : ' + (y * y) + ' est le carré du nombre de départ.']],
          'On remonte : ' + R + ' + 8 = ' + (R + 8) + ' ; ÷ 2 = ' + ((R + 8) / 2) + ' ; − 4 = ' + ((R + 8) / 2 - 4) + ' ; ÷ 5 = ' + (y * y) + '. Deux nombres ont pour carré ' + (y * y) + ' : ' + y + ' et ' + M + y + '. (Le programme revient à calculer 10x².)')
      ] };
  }
  // Statistiques : médailles de la France aux Jeux olympiques d’été (exercice 4 du sujet ; données réelles).
  function exoMedailles(){
    const l = [['2008', 'Pékin', 43], ['2012', 'Londres', 35], ['2016', 'Rio', 42], ['2020', 'Tokyo', 33]], or = 16, ar = 26, br = 22, tot = or + ar + br, moy = (43 + 35 + 42 + 33 + tot) / 5;
    return { titre:'Statistiques : les médailles olympiques', pts:3, contexte:'Nombre total de médailles de la France aux Jeux d’été : ' + l.map(x => x[1] + ' ' + x[0] + ' : ' + x[2]).join(' ; ') + '. À Paris en 2024 : ' + or + ' médailles d’or, ' + ar + ' d’argent et ' + br + ' de bronze.',
      questions:[
        Q('Combien de médailles la France a-t-elle remportées à Paris en 2024 ?', String(tot), [[String(or + ar), 'Le bronze compte aussi !'], [String(or), 'Ça, c’est seulement l’or.'], [String(or * 3), 'On additionne les trois couleurs, on ne multiplie pas l’or par 3.']], or + ' + ' + ar + ' + ' + br + ' = ' + tot + ' médailles.'),
        Q('Quel est le nombre moyen de médailles par édition, de 2008 à 2024 ?', nb(moy, 1), [[nb((43 + 35 + 42 + 33) / 4, 2), 'Il faut inclure Paris 2024 : 5 éditions, pas 4.'], [String(43 + 35 + 42 + 33 + tot), 'C’est la somme : il manque la division par 5.'], ['42', 'C’est la médiane, pas la moyenne.']], '(43 + 35 + 42 + 33 + ' + tot + ') ÷ 5 = ' + (43 + 35 + 42 + 33 + tot) + ' ÷ 5 = ' + nb(moy, 1) + '.'),
        Q('« À Paris, un quart des médailles françaises étaient en or. » Est-ce vrai ?', 'Vrai : 16 = 64 ÷ 4', [['Faux : 16 n’est pas égal à 25', 'Un quart de 64, ce n’est pas 25 : c’est 64 ÷ 4.'], ['Faux : il y a plus de médailles d’argent', 'Ça ne change rien à la part de l’or.'], ['On ne peut pas savoir', 'Le calcul suffit : 1/4 × 64.']], '1/4 × ' + tot + ' = ' + (tot / 4) + ' : l’affirmation est correcte.')
      ] };
  }
  // Fractions d’une quantité : la sortie de fin d’année (exercice 5 du sujet).
  function exoSortie(r){
    const [a, b] = un(r, [[1, 3], [1, 4], [1, 5], [2, 5]]), [c, d] = un(r, [[2, 5], [1, 3], [1, 2], [3, 4]]), N = b * d * ent(r, 2, 4) * (un(r, [1, 2])), x = N * a / b, reste = N - x, y = reste * c / d, z = N - x - y;
    return { titre:'Fractions : la sortie de fin d’année', pts:3, contexte:'Les ' + N + ' élèves de 3e choisissent une activité. ' + a + '/' + b + ' des élèves choisissent l’accrobranche ; ' + c + '/' + d + ' des élèves RESTANTS choisissent le canoë ; les autres prennent le paddle.',
      questions:[
        Q('Combien d’élèves choisissent l’accrobranche ?', String(x), [[String(N - x), 'Ça, ce sont les élèves restants.'], [nb(N / a / b), 'Prendre ' + a + '/' + b + ' de ' + N + ', c’est ' + N + ' × ' + a + ' ÷ ' + b + '.'], [nb(N * b / a), 'La fraction est à l’envers.']], a + '/' + b + ' × ' + N + ' = ' + x + ' élèves.'),
        Q('Combien d’élèves choisissent le canoë ?', String(y), [[String(N * c / d), c + '/' + d + ' des élèves RESTANTS, pas de tous les élèves : il faut d’abord enlever les ' + x + '.'], [String(reste), 'Ça, ce sont tous les élèves restants.'], [String(reste - y), 'Ça, ce sont ceux du paddle.']], 'Restants : ' + N + ' − ' + x + ' = ' + reste + ' ; ' + c + '/' + d + ' × ' + reste + ' = ' + y + ' élèves.'),
        Q('Quelle fraction des élèves a choisi le paddle (forme irréductible) ?', frac(z, N), [[frac(N - z, N), 'C’est la fraction des élèves qui n’ont PAS choisi le paddle.'], [z + '/' + reste, 'On demande la fraction de TOUS les élèves (' + N + '), pas des restants.'], [String(z), 'C’est un nombre d’élèves, pas une fraction.']], 'Paddle : ' + N + ' − (' + x + ' + ' + y + ') = ' + z + ' élèves, soit ' + z + '/' + N + ' = ' + frac(z, N) + '.')
      ] };
  }

  // Scratch : un triangle équilatéral et un carré identiques, tracés par trois programmes (exercice 2 du sujet).
  // Le lutin part vers la droite ; « tourner ↺ » = vers la gauche. Le carré a le MÊME côté que le triangle, ce que montrent les figures.
  function exoScratch(r){
    const L = un(r, [60, 80, 100, 120]), h = L * Math.sqrt(3) / 2, k = 2 / L;
    const P = (x, y) => [Math.round(x * k * 1000) / 1000, Math.round(y * k * 1000) / 1000];
    const prog = (n, l6) => 'Programme ' + n + ' : répéter 3 fois (avancer de ' + L + ' pas ; tourner ↺ de 120 degrés) ; ' + l6 + ' ; répéter 4 fois (avancer de ? pas ; tourner ↺ de 90 degrés).';
    const figB = { t:'geo', alt:'', pts:{ A:P(0, 0), B:P(L, 0), C:P(L / 2, h), D:P(L / 2, 0), E:P(3 * L / 2, 0), F:P(3 * L / 2, L), G:P(L / 2, L) }, poly:[['A', 'B', 'C'], ['D', 'E', 'F', 'G']], seg:[], cache:['A', 'B', 'C', 'D', 'E', 'F', 'G'] };
    const desc = [['Programme 1', 'le carré commence au MILIEU de la base du triangle', 'avancer de ' + (L / 2)], ['Programme 2', 'le carré commence au bout de la base du triangle, sans le toucher ailleurs', 'avancer de ' + L], ['Programme 3', 'le carré est collé contre un côté oblique du triangle', 'tourner ↺ de 60 degrés']];
    const [pn, d, l6] = un(r, desc), autres = desc.filter(x => x[0] !== pn).map(x => x[0]);
    const q3 = Q('Sur la figure, le carré a des côtés de même longueur que ceux du triangle. Quelle valeur manque à la ligne « avancer de ? pas » ?', String(L),
      [[String(L / 2), 'Le ' + (L / 2) + ' de la ligne 6 sert seulement à déplacer le lutin jusqu’au milieu de la base : ce n’est pas le côté du carré.'], ['90', '90, c’est l’angle dont le lutin tourne, pas la longueur du côté.'], ['4', '4, c’est le nombre de côtés (de répétitions), pas leur longueur.']],
      'Triangle et carré sont identiques sur les trois figures : le carré a pour côté celui du triangle, ' + L + ' pas.');
    q3.figure = figB;
    return { titre:'Programmation (Scratch)', pts:2, contexte:prog(1, 'avancer de ' + (L / 2) + ' pas') + '\n' + prog(2, 'avancer de ' + L + ' pas') + '\n' + prog(3, 'tourner ↺ de 60 degrés') + '\nLes trois figures sont faites de triangles et de carrés identiques.',
      questions:[
        Q('Quelle est la nature du triangle tracé par « répéter 3 fois (avancer de ' + L + ' ; tourner de 120°) » ?', 'un triangle équilatéral', [['un triangle rectangle', 'Aucun angle droit : le lutin tourne de 120°, pas de 90°.'], ['un triangle isocèle non équilatéral', 'Les trois côtés mesurent ' + L + ' pas : il est même équilatéral.'], ['un triangle quelconque', 'Trois côtés égaux, ce n’est pas quelconque du tout.']],
          'Trois côtés de ' + L + ' pas et un virage de 120° (angle extérieur) à chaque sommet : angles intérieurs de 60°, triangle équilatéral.'),
        Q('Quelle est la nature du quadrilatère tracé par « répéter 4 fois (avancer de ? ; tourner de 90°) » ?', 'un carré', [['un rectangle non carré', 'Les quatre côtés valent tous la même longueur « ? » : c’est un carré.'], ['un losange non carré', 'Les virages de 90° donnent quatre angles droits.'], ['un trapèze', 'Quatre côtés égaux et quatre angles droits : c’est un carré.']],
          'Quatre côtés de même longueur et quatre angles droits : un carré.'),
        q3,
        Q('Quel programme trace la figure où ' + d + ' ?', pn, [[autres[0], 'Regarde la ligne 6 : c’est elle qui place le carré par rapport au triangle.'], [autres[1], 'Regarde la ligne 6 : c’est elle qui place le carré par rapport au triangle.'], ['aucun des trois', 'Chaque figure correspond à un programme : regarde la ligne 6.']],
          'Ligne 6 du ' + pn + ' : « ' + l6 + ' ». ' + (pn === 'Programme 3' ? 'Le lutin pivote de 60° et longe le côté du triangle.' : pn === 'Programme 1' ? 'Le lutin s’arrête au milieu de la base avant de tracer le carré.' : 'Le lutin va au bout de la base avant de tracer le carré.'))
      ] };
  }

  E.EPREUVES['dnb-maths-dec'] = { titre:'Mathématiques · brevet blanc de décembre', matiere:'maths', duree:'2 h (20 min sans calculatrice + 1 h 40)',
    officiel:'Jumeau d’un vrai brevet blanc de collège (décembre 2026) : automatismes 6 pts sans calculatrice · problèmes 14 pts : Pythagore et parallèles, Scratch, programme de calcul, statistiques, fractions.',
    faire:r => [{ titre:'Automatismes', pts:6, contexte:'', questions:AUTO.slice().sort(() => r() - 0.5).slice(0, 7).map(g => g(r)) }, exoQuadri(r), exoScratch(r), exoProgCarre(r), exoMedailles(r), exoSortie(r)] };
  E.BLANCS['brevet-maths-dec'] = { titre:'Brevet blanc de décembre · maths', ic:'🧮', niveau:'3e', epreuves:[['dnb-maths-dec', 1]] };
  E._test = Object.assign(E._test || {}, { AUTO_DEC:AUTO, exoQuadri, exoScratch, exoProgCarre, exoMedailles, exoSortie });
})();
