// Ami des mots — v15.57 : 🔬 police scientifique — exercices de sciences générés à l’infini, comme à l’épreuve scientifique du concours.
// Chaque chapitre scientifique garde sa banque de 20 questions et reçoit un générateur : de nouvelles valeurs à chaque série,
// une correction calculée, et des mauvaises réponses qui sont de vraies erreurs de calcul (formule inversée, oubli d’un facteur…).
// Chapitres : suites, fonctions, intégrales, statistiques, génétique moléculaire, hérédité, matière et solutions,
// réactions et radioactivité, analyses chimiques. Questions en français (frSeul), comme le reste de la matière.
(function(){
  'use strict';
  const M = window.MATIERES; if(!M || !M.trouver) return;
  const m = M.trouver('police-scientifique'); if(!m || !m.chapitres) return;
  const E = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const C = (r, t) => t[Math.floor(r() * t.length)];
  const fr = (x, d = 3) => { const v = Math.round(x * 10 ** d) / 10 ** d; return String(v).replace('-', '−').replace('.', ','); };
  // Fabrique une question : faux = [[texte, explication de l’erreur]…], doublons et réponse juste écartés.
  const Q = (enonce, bon, faux, regle) => {
    const vus = new Set([bon]), f = [];
    for(const [en, vanne] of faux){ if(!vus.has(en)){ vus.add(en); f.push({ en, vanne }); } }
    return f.length >= 3 ? { enonce, bon, faux:f.slice(0, 3), regle } : null;
  };
  const G = {};

  G['pts-suites'] = [
    r => { const u0 = E(r, 2, 9), q = C(r, [2, 3]), n = E(r, 3, 6), un = u0 * q ** n;
      return Q('Une suite géométrique a pour premier terme u₀ = ' + u0 + ' et pour raison q = ' + q + '. Que vaut u' + ['₀', '₁', '₂', '₃', '₄', '₅', '₆'][n] + ' ?', fr(un),
        [[fr(u0 * q ** (n - 1)), 'Il manque un facteur q : uₙ = u₀ × qⁿ, avec n facteurs. 🔢'], [fr(u0 + n * q), 'Ça, c’est une suite arithmétique : uₙ = u₀ + nq. ➕'], [fr(u0 * q * n), 'Il faut une puissance, pas un produit par n. 🔢'], [fr(q ** n), 'N’oublie pas de multiplier par u₀. 🔢'], [fr(u0 * q ** (n + 1)), 'Un facteur q de trop : il y en a n. 🔢']],
        'Pour une suite géométrique, uₙ = u₀ × qⁿ : ici ' + u0 + ' × ' + q + '^' + n + ' = ' + fr(un) + '.'); },
    r => { const t = C(r, [5, 10, 15, 20, 25, 30, 40]), q = 1 - t / 100;
      return Q('Une quantité diminue de ' + t + ' % chaque année. Quelle est la raison de la suite géométrique qui modélise cette quantité ?', fr(q, 2),
        [[fr(t / 100, 2), 'Ça, c’est la baisse ; la raison est 1 − t/100. 📉'], [fr(1 + t / 100, 2), 'Une hausse de ' + t + ' % donnerait cette raison. 📈'], ['−' + fr(t / 100, 2), 'Une raison négative ferait alterner les signes. 📉']],
        'Diminuer de ' + t + ' %, c’est multiplier par 1 − ' + fr(t / 100, 2) + ' = ' + fr(q, 2) + '.'); },
    r => { const h = C(r, [2, 3, 4, 5, 6, 8]), k = E(r, 2, 5), d = h * k;
      return Q('Une substance perd la moitié de sa quantité toutes les ' + h + ' heures. Quelle fraction de la quantité initiale reste-t-il après ' + d + ' heures ?', '1/' + 2 ** k,
        [['1/' + 2 * k, 'On divise par 2 à chaque demi-vie : (1/2)^' + k + ', pas 1/(2 × ' + k + '). ➗'], ['1/' + d, 'Il faut compter le nombre de demi-vies : ' + d + ' ÷ ' + h + ' = ' + k + '. ➗'], ['1/' + 2 ** (k - 1), 'Il y a ' + k + ' demi-vies, donc ' + k + ' divisions par 2. ➗'], ['1/' + 2 ** (k + 1), 'Il y a ' + k + ' demi-vies, pas ' + (k + 1) + '. ➗'], [(2 ** k - 1) + '/' + 2 ** k, 'Ça, c’est la fraction qui a disparu, pas celle qui reste. ➗']],
        d + ' heures = ' + k + ' demi-vies de ' + h + ' heures : il reste (1/2)^' + k + ' = 1/' + 2 ** k + '.'); },
    r => { const a = E(r, 1, 5), q = 2, n = E(r, 4, 8), s = a * (q ** n - 1);
      return Q('Que vaut la somme S = ' + a + ' + ' + a * 2 + ' + ' + a * 4 + ' + … + ' + a * 2 ** (n - 1) + ' (' + n + ' termes) ?', fr(s),
        [[fr(a * 2 ** n), 'La somme vaut u₀ × (qⁿ − 1)/(q − 1) : il manque le « − 1 ». ➕'], [fr(a * 2 ** (n - 1)), 'Ça, c’est le dernier terme, pas la somme. ➕'], [fr(a * (2 ** (n + 1) - 1)), 'Il y a ' + n + ' termes, pas ' + (n + 1) + '. ➕']],
        'S = u₀ × (qⁿ − 1)/(q − 1) = ' + a + ' × (2^' + n + ' − 1)/1 = ' + fr(s) + '.'); }
  ];

  G['pts-fonctions'] = [
    r => { const a = E(r, 2, 9), k = E(r, 2, 6);
      return Q('Quelle est la dérivée de f(x) = ' + a + 'e^(' + k + 'x) ?', 'f′(x) = ' + a * k + 'e^(' + k + 'x)',
        [['f′(x) = ' + a + 'e^(' + k + 'x)', 'N’oublie pas la dérivée de ' + k + 'x : (e^u)′ = u′e^u. 🔗'], ['f′(x) = ' + k + 'e^(' + k + 'x)', 'Le coefficient ' + a + ' reste en facteur. 🔗'], ['f′(x) = ' + a * k + 'x e^(' + (k - 1) + 'x)', 'L’exponentielle ne se dérive pas comme une puissance. 🔗'], ['f′(x) = ' + (a + k) + 'e^(' + k + 'x)', 'On multiplie le coefficient par ' + k + ', on n’additionne pas. 🔗']],
        '(e^u)′ = u′e^u : f′(x) = ' + a + ' × ' + k + ' × e^(' + k + 'x) = ' + a * k + 'e^(' + k + 'x).'); },
    r => { const a = E(r, 2, 9), b = E(r, 1, 9);
      return Q('Quelle est la dérivée de f(x) = ln(' + a + 'x + ' + b + ') sur l’intervalle où ' + a + 'x + ' + b + ' > 0 ?', 'f′(x) = ' + a + ' / (' + a + 'x + ' + b + ')',
        [['f′(x) = 1 / (' + a + 'x + ' + b + ')', 'Il manque u′ = ' + a + ' : (ln u)′ = u′/u. 🔗'], ['f′(x) = ' + a + ' ln(' + a + 'x + ' + b + ')', 'La dérivée de ln u est u′/u, pas u′ ln u. 🔗'], ['f′(x) = ' + a + 'x + ' + b, 'La dérivée de ln u est u′/u. 🔗']],
        '(ln u)′ = u′/u avec u = ' + a + 'x + ' + b + ' et u′ = ' + a + '.'); },
    r => { const a = E(r, 2, 30);
      return Q('Résous l’équation e^x = ' + a + '.', 'x = ln ' + a,
        [['x = e^' + a, 'C’est l’inverse : on applique ln aux deux membres. 🔁'], ['x = ' + a + ' / e', 'On ne divise pas par e : x = ln ' + a + '. 🔁'], ['x = log ' + a, 'Il faut le logarithme népérien ln. 🔁']],
        'La fonction ln est la réciproque de l’exponentielle : e^x = ' + a + ' ⇔ x = ln ' + a + '.'); },
    r => { const a = E(r, 2, 9), b = E(r, 2, 9);
      return Q('Simplifie ln(' + a + ') + ln(' + b + ').', 'ln(' + a * b + ')',
        [['ln(' + (a + b) + ')', 'ln a + ln b = ln(ab), pas ln(a + b). ✖️'], ['ln(' + a + ') × ln(' + b + ')', 'La somme des ln donne le ln du produit. ✖️'], [String(a * b), 'Il reste le logarithme : ln(' + a * b + '). ✖️']],
        'ln a + ln b = ln(a × b) : ici ln(' + a * b + ').'); }
  ];

  G['pts-integrales'] = [
    r => { const a = E(r, 1, 6), c = E(r, 0, 9), b = E(r, 2, 5), v = a * b * b / 2 + c * b;
      return Q('Que vaut l’intégrale de 0 à ' + b + ' de f(x) = ' + a + 'x' + (c ? ' + ' + c : '') + ' ?', fr(v),
        [[fr(a * b + c), 'Il faut une primitive (' + a + 'x²/2' + (c ? ' + ' + c + 'x' : '') + '), pas f(' + b + '). 📐'], [fr(a * b * b + c * b), 'N’oublie pas de diviser x² par 2 dans la primitive. 📐'], [fr(-(a * b * b / 2 + c * b)), 'C’est F(b) − F(a), pas F(a) − F(b). 📐'], [fr(a * b ** 3 / 3 + c * b), 'La primitive de x est x²/2, pas x³/3. 📐']],
        'Une primitive est F(x) = ' + a + 'x²/2' + (c ? ' + ' + c + 'x' : '') + ' ; ∫₀^' + b + ' f = F(' + b + ') − F(0) = ' + fr(v) + '.'); },
    r => { const k = E(r, 2, 6) * C(r, [1, -1]), y0 = E(r, 2, 9), ks = k < 0 ? '−' + -k : String(k);
      return Q('Quelle est la solution de y′ = ' + ks + 'y vérifiant y(0) = ' + y0 + ' ?', 'y(x) = ' + y0 + 'e^(' + ks + 'x)',
        [['y(x) = ' + (k < 0 ? -k : k) + 'e^(' + y0 + 'x)', 'La constante vient de y(0) = ' + y0 + ', l’exposant de k = ' + ks + '. 🔁'], ['y(x) = ' + y0 + ' + ' + ks + 'x', 'y′ = ky donne une exponentielle, pas une fonction affine. 📈'], ['y(x) = e^(' + ks + 'x) + ' + y0, 'C’est C e^(kx) avec C = y(0). 📈'], ['y(x) = ' + y0 + 'e^(x)', 'L’exposant est kx, avec k = ' + ks + '. 📈']],
        'Les solutions de y′ = ky sont y = Ce^(kx) ; y(0) = C = ' + y0 + '.'); },
    r => { const a = E(r, 2, 6), b = E(r, 2, 6);
      return Q('Quelle est une primitive de f(x) = ' + a * 3 + 'x² + ' + b * 2 + 'x ?', 'F(x) = ' + a + 'x³ + ' + b + 'x²',
        [['F(x) = ' + a * 6 + 'x + ' + b * 2, 'Ça, c’est la dérivée, pas une primitive. 🔁'], ['F(x) = ' + a * 3 + 'x³ + ' + b * 2 + 'x²', 'Il faut diviser par le nouvel exposant : x³/3 et x²/2. 📐'], ['F(x) = ' + a + 'x² + ' + b + 'x', 'On augmente l’exposant d’une unité. 📐']],
        'Une primitive de xⁿ est xⁿ⁺¹/(n + 1) : ' + a * 3 + 'x³/3 + ' + b * 2 + 'x²/2 = ' + a + 'x³ + ' + b + 'x².'); }
  ];

  G['pts-stats'] = [
    r => { const n = C(r, [20, 25, 40, 50, 80, 100, 200]), p = C(r, [0.1, 0.2, 0.25, 0.3, 0.4, 0.5]);
      return Q('Une variable aléatoire X suit la loi binomiale B(' + n + ' ; ' + fr(p, 2) + '). Quelle est son espérance ?', fr(n * p),
        [[fr(n * p * (1 - p)), 'Ça, c’est la variance np(1 − p). 📊'], [fr(p, 2), 'L’espérance vaut np, pas p. 📊'], [fr(n * (1 - p)), 'C’est np, pas n(1 − p). 📊'], [fr(n * p * p), 'C’est np, pas np². 📊'], [fr(n / p), 'On multiplie par p, on ne divise pas. 📊']],
        'Pour une loi binomiale, E(X) = np = ' + n + ' × ' + fr(p, 2) + ' = ' + fr(n * p) + '.'); },
    r => { const n = C(r, [20, 25, 40, 50, 100]), p = C(r, [0.2, 0.4, 0.5]);
      return Q('Une variable aléatoire X suit la loi binomiale B(' + n + ' ; ' + fr(p, 2) + '). Quelle est sa variance ?', fr(n * p * (1 - p)),
        [[fr(n * p), 'Ça, c’est l’espérance. 📊'], [fr(p * (1 - p)), 'Il manque le facteur n. 📊'], [fr(Math.sqrt(n * p * (1 - p))), 'Ça, c’est l’écart type. 📊']],
        'V(X) = np(1 − p) = ' + n + ' × ' + fr(p, 2) + ' × ' + fr(1 - p, 2) + ' = ' + fr(n * p * (1 - p)) + '.'); },
    r => { const [n, e] = C(r, [[100, 0.1], [400, 0.05], [625, 0.04], [2500, 0.02]]), f = E(r, 20, 70) / 100;
      const I = (u, v) => '[' + fr(u, 2) + ' ; ' + fr(v, 2) + ']';
      return Q('Sur un échantillon de ' + n + ' traces analysées, la fréquence observée d’un caractère vaut ' + fr(f, 2) + '. Quel est l’intervalle de confiance au niveau 95 %, avec la formule f ± 1/√n ?', I(f - e, f + e),
        [[I(f - 2 * e, f + 2 * e), 'On ajoute et retire 1/√n, pas 2/√n. 📊'], [I(f - 1 / n, f + 1 / n), 'C’est 1/√n, pas 1/n. 📊'], [I(f - e / 2, f + e / 2), '1/√' + n + ' = ' + fr(e, 2) + '. 📊']],
        '1/√' + n + ' = ' + fr(e, 2) + ' : l’intervalle est [' + fr(f, 2) + ' − ' + fr(e, 2) + ' ; ' + fr(f, 2) + ' + ' + fr(e, 2) + '].'); },
    r => { const v = []; while(v.length < 5) v.push(E(r, 2, 20)); let s = v.reduce((a, b) => a + b, 0); if(s % 5){ v[4] += 5 - s % 5; s += 5 - s % 5; }
      const t = [...v].sort((a, b) => a - b), med = t[2];
      const faux = [[fr(s), 'Il faut diviser la somme par l’effectif. ➗'], [fr(s / 4, 2), 'Il y a 5 valeurs. ➗']]; if(med !== s / 5) faux.push([fr(med), 'Ça, c’est la médiane. ⚖️']); faux.push([fr((t[0] + t[4]) / 2, 2), 'Ça, c’est le milieu de l’étendue. ⚖️']);
      return Q('Quelle est la moyenne de la série ' + v.join(' ; ') + ' ?', fr(s / 5), faux, 'Moyenne = (' + v.join(' + ') + ') ÷ 5 = ' + s + ' ÷ 5 = ' + fr(s / 5) + '.'); }
  ];

  G['pts-genetique'] = [
    r => { const b = 'ATCG'.split(''), comp = { A:'T', T:'A', C:'G', G:'C' }, s = Array.from({ length:6 }, () => C(r, b)).join(''), c = s.split('').map(x => comp[x]).join('');
      const rev = s.split('').reverse().join('');
      return Q('Quel brin d’ADN est complémentaire de la séquence 5′-' + s + '-3′ ?', '3′-' + c + '-5′',
        [['3′-' + s + '-5′', 'Il faut apparier A–T et C–G, pas recopier. 🧬'], ['3′-' + c.replace(/T/g, 'U') + '-5′', 'L’uracile appartient à l’ARN, pas à l’ADN. 🧬'], ['3′-' + rev + '-5′', 'On apparie base à base, sans inverser la séquence. 🧬'], ['5′-' + c + '-3′', 'Les brins sont antiparallèles : le 3′ fait face au 5′. 🧬'], ['3′-' + c.split('').reverse().join('') + '-5′', 'On garde l’ordre des bases face à face. 🧬']],
        'A s’apparie avec T, C avec G : sous 5′-' + s + '-3′ on lit 3′-' + c + '-5′.'); },
    r => { const n = E(r, 5, 15), k = C(r, [1, 2, 3]);
      return Q('En théorie, combien de copies d’un fragment d’ADN obtient-on après ' + n + ' cycles de PCR, en partant de ' + k + ' molécule' + (k > 1 ? 's' : '') + ' ?', fr(k * 2 ** n),
        [[fr(k * 2 * n), 'Chaque cycle double : 2ⁿ, pas 2 × n. ✖️'], [fr(k * 2 ** (n - 1)), 'Il y a ' + n + ' doublements. ✖️'], [fr(k + 2 ** n), 'On multiplie par le nombre de molécules de départ. ✖️']],
        'Chaque cycle double la quantité : ' + k + ' × 2^' + n + ' = ' + fr(k * 2 ** n) + ' copies en théorie.'); },
    r => { const n = C(r, [30, 45, 60, 90, 120, 150, 300]);
      return Q('Une séquence codante de ' + n + ' nucléotides, sans le codon stop, code combien d’acides aminés ?', String(n / 3),
        [[String(n), 'Un acide aminé correspond à trois nucléotides. 🔤'], [String(n / 2), 'Un codon compte trois bases, pas deux. 🔤'], [String(n * 3), 'On divise par 3, on ne multiplie pas. 🔤']],
        'Un codon = 3 nucléotides = 1 acide aminé : ' + n + ' ÷ 3 = ' + n / 3 + '.'); }
  ];

  G['pts-heredite'] = [
    r => { const cas = C(r, [['Aa × Aa', 'aa', '1/4', [['1/2', 'Dans Aa × Aa, chaque parent transmet a avec la probabilité 1/2 : 1/2 × 1/2. 🧬'], ['3/4', 'Ça, c’est la probabilité du phénotype dominant. 🧬'], ['0', 'Deux hétérozygotes peuvent avoir un enfant aa. 🧬']]],
      ['Aa × aa', 'aa', '1/2', [['1/4', 'Le parent aa transmet toujours a : seule la probabilité 1/2 de l’autre compte. 🧬'], ['1', 'Le parent Aa peut aussi transmettre A. 🧬'], ['3/4', 'C’est 1/2 × 1. 🧬']]],
      ['AA × aa', 'Aa', '1', [['1/2', 'AA transmet toujours A, aa toujours a. 🧬'], ['1/4', 'Tous les enfants sont Aa. 🧬'], ['0', 'Tous les enfants sont Aa. 🧬']]],
      ['Aa × Aa', 'Aa', '1/2', [['1/4', 'Aa peut venir de A du père et a de la mère, ou l’inverse : 2 × 1/4. 🧬'], ['3/4', 'Ça, c’est le phénotype dominant. 🧬'], ['1', 'Il y a aussi AA et aa. 🧬']]]]);
      return Q('Pour un gène à deux allèles A (dominant) et a (récessif), quelle est la probabilité d’obtenir un enfant ' + cas[1] + ' avec le croisement ' + cas[0] + ' ?', cas[2], cas[3],
        'On écrit l’échiquier de croisement des gamètes : chaque parent transmet un allèle avec une probabilité égale ; on compte les cases ' + cas[1] + '.'); },
    r => { const g = C(r, [['A', 'B', 'A, B, AB ou O', 'avec deux parents hétérozygotes AO et BO'], ['AB', 'O', 'A ou B', ''], ['O', 'O', 'O uniquement', '']]);
      const tous = ['A, B, AB ou O', 'A ou B', 'O uniquement', 'AB uniquement', 'A, B ou AB'];
      return Q('Un père de groupe ' + g[0] + ' et une mère de groupe ' + g[1] + (g[3] ? ', ' + g[3] : '') + ' : quels groupes peuvent avoir leurs enfants ?', g[2],
        tous.filter(x => x !== g[2]).slice(0, 3).map(x => [x, 'Écris les génotypes et les gamètes : A et B sont codominants, O est récessif. 🧬']),
        'A et B sont codominants, O est récessif ; on combine les allèles transmis par chaque parent.'); }
  ];

  G['pts-matiere'] = [
    r => { const c = C(r, [5, 10, 20, 25, 40, 50]), v = C(r, [100, 200, 250, 500]), mm = c * v / 1000;
      return Q('Quelle masse de soluté faut-il pour préparer ' + v + ' mL d’une solution de concentration en masse ' + c + ' g/L ?', fr(mm) + ' g',
        [[fr(c * v) + ' g', 'Convertis le volume en litres : ' + v + ' mL = ' + fr(v / 1000) + ' L. 💧'], [fr(c / (v / 1000)) + ' g', 'm = Cm × V, pas Cm ÷ V. ⚗️'], [fr(c) + ' g', 'Il faut tenir compte du volume. ⚗️']],
        'm = Cm × V = ' + c + ' g/L × ' + fr(v / 1000) + ' L = ' + fr(mm) + ' g.'); },
    r => { const [nom, Mm] = C(r, [['de l’eau H₂O', 18], ['du glucose C₆H₁₂O₆', 180], ['du chlorure de sodium NaCl', 58.5], ['de l’éthanol C₂H₆O', 46]]), mm = Mm * C(r, [0.1, 0.2, 0.5, 2]), n = mm / Mm;
      return Q('Quelle quantité de matière contient ' + fr(mm) + ' g ' + nom + ' (M = ' + fr(Mm) + ' g/mol) ?', fr(n) + ' mol',
        [[fr(mm * Mm) + ' mol', 'n = m / M, pas m × M. ⚗️'], [fr(Mm / mm) + ' mol', 'C’est m / M, pas M / m. ⚗️'], [fr(mm) + ' mol', 'Il faut diviser par la masse molaire. ⚗️']],
        'n = m / M = ' + fr(mm) + ' ÷ ' + fr(Mm) + ' = ' + fr(n) + ' mol.'); },
    r => { const c1 = C(r, [1, 0.5, 2, 0.1]), f = C(r, [2, 4, 5, 10, 20]), v2 = C(r, [50, 100, 200, 250]), c2 = c1 / f, v1 = v2 / f;
      return Q('Quel volume de solution mère à ' + fr(c1) + ' mol/L faut-il prélever pour préparer ' + v2 + ' mL de solution à ' + fr(c2) + ' mol/L ?', fr(v1) + ' mL',
        [[fr(v2 * f) + ' mL', 'C₁V₁ = C₂V₂ donne V₁ = C₂V₂/C₁ : le volume prélevé est plus petit. 💧'], [fr(v2) + ' mL', 'On prélève une partie seulement, puis on complète. 💧'], [fr(v2 - v1) + ' mL', 'Ça, c’est le volume d’eau à ajouter. 💧'], [fr(v1 / 2) + ' mL', 'V₁ = C₂V₂/C₁ : refais le calcul. 💧'], [fr(v1 * 2) + ' mL', 'V₁ = C₂V₂/C₁ : refais le calcul. 💧']],
        'C₁V₁ = C₂V₂ : V₁ = ' + fr(c2) + ' × ' + v2 + ' ÷ ' + fr(c1) + ' = ' + fr(v1) + ' mL.'); },
    r => { const [el, z, a] = C(r, [['carbone 14', 6, 14], ['carbone 12', 6, 12], ['oxygène 16', 8, 16], ['sodium 23', 11, 23], ['chlore 35', 17, 35], ['fer 56', 26, 56], ['uranium 238', 92, 238]]);
      return Q('Combien de neutrons possède un noyau de ' + el + ', de numéro atomique Z = ' + z + ' ?', String(a - z),
        [[String(a), 'A est le nombre de nucléons ; neutrons = A − Z. ⚛️'], [String(z), 'Z est le nombre de protons. ⚛️'], [String(a + z), 'On soustrait Z, on n’ajoute pas. ⚛️'], [String(a - z + 1), 'Neutrons = A − Z exactement. ⚛️'], [String(a - z - 1), 'Neutrons = A − Z exactement. ⚛️']],
        'Nombre de neutrons = A − Z = ' + a + ' − ' + z + ' = ' + (a - z) + '.'); }
  ];

  G['pts-reactions'] = [
    r => { const k = E(r, 1, 6);
      return Q('Quel est le pH d’une solution dont la concentration en ions H₃O⁺ vaut 10⁻' + '⁰¹²³⁴⁵⁶'[k] + ' mol/L ?', String(k),
        [['−' + k, 'pH = −log[H₃O⁺] : le signe moins rend le pH positif. 🧪'], [String(14 - k), 'Ça, ce serait le pOH. 🧪'], [fr(10 ** -k, 6), 'Le pH est le logarithme, pas la concentration. 🧪']],
        'pH = −log(10⁻' + k + ') = ' + k + '.'); },
    r => { const p = E(r, 1, 4), f = C(r, [10, 100]), d = f === 10 ? 1 : 2;
      return Q('On dilue ' + f + ' fois une solution d’acide fort de pH ' + p + '. Quel est le nouveau pH ?', String(p + d),
        [[String(p - d), 'Diluer un acide rend la solution moins acide : le pH augmente. 💧'], [String(p * f), 'Le pH n’est pas multiplié par le facteur de dilution. 💧'], [String(p), 'La dilution modifie la concentration en H₃O⁺, donc le pH. 💧']],
        'Diluer ' + f + ' fois divise [H₃O⁺] par ' + f + ' : le pH augmente de ' + d + ', soit ' + (p + d) + '.'); },
    r => { const n0 = C(r, [800, 1600, 2400, 3200, 6400]), t = C(r, [5, 8, 10, 30]), k = E(r, 2, 4);
      return Q('Un échantillon contient ' + n0 + ' noyaux radioactifs de demi-vie ' + t + ' ans. Combien en reste-t-il après ' + t * k + ' ans ?', fr(n0 / 2 ** k),
        [[fr(n0 / (2 * k), 0), 'Après k demi-vies, il reste N₀/2^k, pas N₀/(2k). 📉'], [fr(n0 - n0 / 2 ** k), 'Ça, c’est le nombre de noyaux désintégrés. 📉'], [fr(n0 / 2 ** (k - 1)), 'Il y a ' + k + ' demi-vies. 📉'], [fr(n0 / 2 ** (k + 1)), 'Il y a ' + k + ' demi-vies, pas ' + (k + 1) + '. 📉']],
        t * k + ' ans = ' + k + ' demi-vies : N = ' + n0 + ' ÷ 2^' + k + ' = ' + n0 / 2 ** k + '.'); }
  ];

  G['pts-analyses'] = [
    r => { const d = E(r, 10, 60) / 10, h = E(r, Math.ceil(d * 10) + 5, 90) / 10;
      return Q('Sur une plaque de chromatographie, une tache a migré de ' + fr(d, 1) + ' cm et le front de l’éluant de ' + fr(h, 1) + ' cm. Que vaut le rapport frontal Rf ?', fr(d / h, 2),
        [[fr(h / d, 2), 'Rf = distance de la tache ÷ distance de l’éluant ; il ne dépasse jamais 1. 🔄'], [fr(h - d, 1), 'Rf est un quotient, pas une différence. 🔢'], [fr(d * h, 1), 'Rf est un quotient. 🔢']],
        'Rf = ' + fr(d, 1) + ' ÷ ' + fr(h, 1) + ' ≈ ' + fr(d / h, 2) + '.'); },
    r => { const ce = C(r, [1, 2, 5, 10]), ae = C(r, [0.2, 0.25, 0.4, 0.5]), k = C(r, [0.5, 1.5, 2, 3]), ax = ae * k, cx = ce * k;
      return Q('Une solution étalon à ' + fr(ce) + ' mg/L a une absorbance de ' + fr(ae, 2) + '. L’échantillon, mesuré dans les mêmes conditions, a une absorbance de ' + fr(ax, 3) + '. Quelle est sa concentration ?', fr(cx) + ' mg/L',
        [[fr(ce / k) + ' mg/L', 'L’absorbance est proportionnelle à la concentration : plus A est grande, plus c l’est. 📐'], [fr(ax) + ' mg/L', 'L’absorbance n’est pas une concentration. 📐'], [fr(ce + ax - ae) + ' mg/L', 'C’est une proportionnalité, pas une différence. 📐']],
        'Beer-Lambert : c = c_étalon × A / A_étalon = ' + fr(ce) + ' × ' + fr(ax, 3) + ' ÷ ' + fr(ae, 2) + ' = ' + fr(cx) + ' mg/L.'); }
  ];

  let n = 0;
  for(const [id, gens] of Object.entries(G)){
    const ch = m.chapitres.find(c => c.id === id); if(!ch) continue;
    ch.gen = (r) => { for(let i = 0; i < 30; i++){ const q = gens[Math.floor(r() * gens.length)](r); if(q) return q; } return null; };
    ch.genTypes = gens.length; n += gens.length;
  }
  window.AMI_PTS_EXOS = { chapitres:Object.keys(G), types:n, G };
})();
