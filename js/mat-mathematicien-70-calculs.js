// Ami des mots — v14.81 : mathématicien — calculs « à l’infini » pour les chapitres approfondis (v14.80).
// Chaque chapitre garde sa banque de 20 questions ; en français, une série mélange questions écrites et calculs générés
// (énoncé tiré au hasard, correction calculée, erreurs typiques vannées avec bienveillance, toujours 4 choix).
(function(){
  'use strict';
  const MT = window.MATIERES; if(!MT || !MT.trouver) return;
  const m = MT.trouver('mathematicien'); if(!m) return;
  const C = (r, l) => l[Math.floor(r() * l.length)];
  const E = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const MOINS = '−';
  const nb = x => { let s = String(Math.round(x * 1000) / 1000); const neg = s.startsWith('-'); s = s.replace('-', '');
    const [e, d] = s.split('.'); const ent = e.length > 4 ? e.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : e; return (neg ? MOINS : '') + ent + (d ? ',' + d : ''); };
  const VA = {
    calc:'Le calcul a dérapé en route : reprends-le posément, étape par étape. 🧮',
    def:'Deux notions voisines se sont mélangées : relis bien la définition. 📖',
    oubli:'Il manque une étape : la réponse s’est arrêtée en chemin. 🚧',
    add:'Additionner n’est pas la bonne opération ici. ➕',
    mult:'Multiplier au lieu de diviser (ou l’inverse) : vérifie l’opération. ✖️',
    carre:'Le carré (ou la racine) a été oublié ou ajouté : relis la formule. ²',
    inv:'C’est l’inverse de ce qui est demandé : regarde bien le sens de la question. 🔄',
    ordre:'L’ordre compte ici (ou justement ne compte pas) : relis la situation. 🔀',
    mod:'Pense à prendre le reste de la division : on calcule « modulo ». 🕐',
    dix:'L’ordre de grandeur ne colle pas : compare avec les données. 🔟',
  };
  // Une question générée : énoncé, bonne réponse, erreurs typiques [valeur, type], règle (correction expliquée).
  const Q = (enonce, bon, err, regle) => { const vu = new Set([bon]);
    let faux = err.filter(([e]) => e != null && e !== '' && !/NaN|Infinity/.test(e)).map(([e, k]) => ({ en:e, vanne:VA[k] })).filter(f => !vu.has(f.en) && vu.add(f.en));
    const mm = /^(−?[\d ]+(?:,\d+)?)(.*)$/.exec(bon);
    if(mm){ const x = +mm[1].replace(/ /g, '').replace(',', '.').replace(MOINS, '-'), suite = mm[2];
      for(const [k, v] of [[2, 'calc'], [0.5, 'calc'], [10, 'dix'], [-1, 'calc'], [3, 'calc']]){ if(faux.length >= 3) break; const y = x * k; const e = nb(y) + suite; if(y !== x && !vu.has(e)){ vu.add(e); faux.push({ en:e, vanne:VA[v] }); } }
      for(const y of [1, 2, -1]){ if(faux.length >= 3 || x !== 0) break; const e = nb(y) + suite; if(!vu.has(e)){ vu.add(e); faux.push({ en:e, vanne:VA.calc }); } } }
    return { consigne:'Calcul', enonce, bon, faux:faux.slice(0, 3), regle, lang:'fr' }; };
  const pg = (a, b) => b ? pg(b, a % b) : a;
  const fa = n => n <= 1 ? 1 : n * fa(n - 1), Cb = (n, k) => Math.round(fa(n) / (fa(k) * fa(n - k)));
  const premier = n => { if(n < 2) return false; for(let d = 2; d * d <= n; d++) if(n % d === 0) return false; return true; };
  const piX = n => { let c = 0; for(let k = 2; k <= n; k++) if(premier(k)) c++; return c; };
  const PR = [3, 5, 7, 11, 13, 17, 19, 23];
  const powmod = (a, e, p) => { let x = 1; a %= p; while(e > 0){ if(e & 1) x = x * a % p; a = a * a % p; e >>= 1; } return x; };
  const invmod = (a, p) => { for(let x = 1; x < p; x++) if(a * x % p === 1) return x; return null; };
  const TRIPLETS = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [20, 21, 29]];
  // Un vrai graphe simple et connexe tiré au hasard (arbre couvrant + arêtes en plus) : ses degrés sont toujours réalisables.
  const grapheAuHasard = (r, n, plus) => { const ar = new Set(); for(let v = 1; v < n; v++){ const u = E(r, 0, v - 1); ar.add(u + '-' + v); }
    for(let k = 0; k < plus; k++){ const a = E(r, 0, n - 1), b = E(r, 0, n - 1); if(a !== b) ar.add(Math.min(a, b) + '-' + Math.max(a, b)); }
    const d = Array(n).fill(0); for(const e of ar){ const [a, b] = e.split('-'); d[a]++; d[b]++; } return { d, a:ar.size }; };

  const T = {
    'math70-premiers':[
      r => { const [p, q] = [C(r, PR), C(r, PR)]; const v = (p - 1) * (q - 1), n = p * q; if(p === q) return Q('Calcule φ(' + p * p + '), où ' + p * p + ' = ' + p + '².', String(p * (p - 1)), [[String((p - 1) * (p - 1)), 'def'], [String(p * p - 1), 'oubli'], [String(p - 1), 'carre']], 'φ(p²) = p(p − 1) = ' + p + ' × ' + (p - 1) + ' = ' + p * (p - 1) + '.');
        return Q('Calcule φ(' + n + '), où ' + n + ' = ' + p + ' × ' + q + ' (indicatrice d’Euler).', String(v), [[String(n - 1), 'def'], [String(p * q - p - q), 'calc'], [String(p + q), 'add']], 'φ(pq) = (p − 1)(q − 1) = ' + (p - 1) + ' × ' + (q - 1) + ' = ' + v + '.'); },
      r => { const n = C(r, [10, 20, 30, 40, 50, 60, 100]); const v = piX(n); return Q('Combien y a-t-il de nombres premiers inférieurs ou égaux à ' + n + ' ?', String(v), [[String(Math.round(n / 2)), 'def'], [String(v + 1), 'calc'], [String(Math.round(n / Math.log(n))), 'oubli']], 'On compte les premiers de 2 à ' + n + ' : π(' + n + ') = ' + v + ' ; la formule n/ln n ≈ ' + Math.round(n / Math.log(n)) + ' n’est qu’une approximation.'); },
      r => { const p = C(r, [5, 7, 11, 13]); return Q('Quel est le reste de ' + (p - 1) + '! dans la division par ' + p + ' ?', String(p - 1), [['1', 'inv'], ['0', 'def'], [String(p - 2), 'calc']], 'Théorème de Wilson : pour p premier, (p − 1)! a pour reste p − 1, soit ' + (p - 1) + '.'); },
      r => { const [p, q] = [C(r, [7, 11, 13, 17]), C(r, [19, 23, 29, 31])]; const n = p * q; return Q('Quel est le plus petit facteur premier de ' + n + ' ?', String(p), [[String(q), 'inv'], ['1', 'def'], [String(n), 'def']], n + ' = ' + p + ' × ' + q + ' ; son plus petit facteur premier est ' + p + '.'); },
      r => { const p = C(r, [5, 7, 11, 13]), a = C(r, [2, 3]); return Q('p = ' + p + ' est premier. Reste de ' + a + '^' + (p - 1) + ' dans la division par ' + p + ' ?', '1', [['0', 'def'], [String(a), 'oubli'], [String(p - 1), 'calc']], 'Petit théorème de Fermat : ' + a + '^' + (p - 1) + ' a pour reste 1 modulo ' + p + '.'); },
    ],
    'math70-dioph':[
      r => { const [a, b, c] = C(r, TRIPLETS); return Q('Triplet pythagoricien : ' + a + '² + ' + b + '² = c². Que vaut c ?', String(c), [[String(a + b), 'add'], [String(a * a + b * b), 'carre'], [String(c + 1), 'calc']], a + '² + ' + b + '² = ' + (a * a + b * b) + ' = ' + c + '².'); },
      r => { const g = C(r, [2, 3, 4, 6, 7]), a = g * C(r, [5, 7, 9]), b = g * C(r, [4, 8, 11]); const d = pg(a, b); return Q('Calcule PGCD(' + a + ', ' + b + ') avec l’algorithme d’Euclide.', String(d), [[String(a * b / d), 'def'], ['1', 'oubli'], [String(Math.min(a, b)), 'calc']], 'Divisions successives : PGCD(' + a + ', ' + b + ') = ' + d + '.'); },
      r => { const k = C(r, [1, 2, 3, -1, -2]); return Q('Les solutions de 3x + 5y = 1 sont x = 2 + 5k, y = −1 − 3k. Que vaut x pour k = ' + (k < 0 ? MOINS + -k : k) + ' ?', nb(2 + 5 * k), [[nb(2 + 3 * k), 'def'], [nb(-1 - 3 * k), 'inv'], [nb(5 * k), 'oubli']], 'x = 2 + 5 × ' + (k < 0 ? '(' + MOINS + -k + ')' : k) + ' = ' + nb(2 + 5 * k) + '.'); },
      r => { const [n, a, b] = C(r, [[13, 2, 3], [29, 2, 5], [41, 4, 5], [61, 5, 6], [37, 1, 6], [53, 2, 7]]); return Q(n + ' est premier et vaut ' + a + '² + b². Que vaut b (entier positif) ?', String(b), [[String(n - a * a), 'carre'], [String(n - a), 'add'], [String(b + 1), 'calc']], n + ' − ' + a + '² = ' + (b * b) + ' = ' + b + '².'); },
      r => { const a = C(r, [6, 10, 14, 15]), b = C(r, [9, 4, 21, 25]); const d = pg(a, b), c = d * C(r, [1, 2, 3]); return Q('L’équation ' + a + 'x + ' + b + 'y = c a des solutions entières si c est multiple de quel nombre ?', String(d), [[String(a * b), 'def'], [String(a + b), 'add'], ['1', 'oubli']], 'Il faut que PGCD(' + a + ', ' + b + ') = ' + d + ' divise c (Bézout), comme c = ' + c + '.'); },
    ],
    'math70-groupes':[
      r => { const n = C(r, [3, 4, 5, 6, 7]); return Q('Combien y a-t-il de permutations de ' + n + ' objets ?', String(fa(n)), [[String(n * n), 'carre'], [String(n), 'oubli'], [String(fa(n - 1)), 'calc']], n + '! = ' + Array.from({ length:n }, (_, i) => n - i).join(' × ') + ' = ' + fa(n) + '.'); },
      r => { const n = C(r, [3, 4, 5, 6, 8, 10]); return Q('Combien de symétries (rotations et réflexions) possède un polygone régulier à ' + n + ' côtés ?', String(2 * n), [[String(n), 'oubli'], [String(fa(Math.min(n, 5))), 'def'], [String(n * n), 'carre']], n + ' rotations + ' + n + ' réflexions = ' + 2 * n + ' (groupe diédral).'); },
      r => { const n = C(r, [6, 8, 10, 12]), k = C(r, [2, 3, 4, 5]); const o = n / pg(n, k); return Q('Dans le groupe des rotations d’un polygone à ' + n + ' côtés, quel est l’ordre de la rotation de ' + k + ' crans ?', String(o), [[String(n), 'oubli'], [String(k), 'inv'], [String(n * k), 'mult']], 'Ordre = ' + n + ' ÷ PGCD(' + n + ', ' + k + ') = ' + n + ' ÷ ' + pg(n, k) + ' = ' + o + '.'); },
      r => { const a = E(r, 7, 11), b = E(r, 3, 9); const v = (a + b) % 12 || 12; return Q('Sur une horloge de 12 heures, combien font ' + a + ' h + ' + b + ' h ?', v + ' h', [[(a + b) + ' h', 'mod'], [Math.abs(a - b) + ' h', 'calc'], [((a + b) % 12 + 1) + ' h', 'calc']], a + ' + ' + b + ' = ' + (a + b) + ', et ' + (a + b) + ' − 12 = ' + v + ' (calcul modulo 12).'); },
      r => { const n = C(r, [12, 15, 20, 24, 30]); const div = Array.from({ length:n }, (_, i) => i + 1).filter(d => n % d === 0); const bad = C(r, [7, 9, 11, 8, 13].filter(d => n % d !== 0)); return Q('Un groupe a ' + n + ' éléments. Lequel de ces nombres peut être l’ordre d’un de ses sous-groupes ?', String(C(r, div.filter(d => d > 1 && d < n))), [[String(bad), 'def'], [String(n + 1), 'calc'], [String(2 * n), 'calc']], 'Théorème de Lagrange : l’ordre d’un sous-groupe divise ' + n + ' (diviseurs : ' + div.join(', ') + ').'); },
    ],
    'math70-corps':[
      r => { const p = C(r, [5, 7, 11, 13]), a = E(r, 2, p - 1); const x = invmod(a, p); return Q('Quel est l’inverse de ' + a + ' modulo ' + p + ' (le nombre x de 1 à ' + (p - 1) + ' tel que ' + a + 'x ait pour reste 1) ?', String(x), [[String(p - a), 'inv'], [String(a), 'def'], ['1', 'oubli']], a + ' × ' + x + ' = ' + a * x + ' = ' + Math.floor(a * x / p) + ' × ' + p + ' + 1.'); },
      r => { const p = C(r, [5, 7, 11, 13]), a = E(r, 2, p - 1), b = E(r, 2, p - 1); return Q('Dans Z/' + p + 'Z, combien vaut ' + a + ' × ' + b + ' ?', String(a * b % p), [[String(a * b), 'mod'], [String((a + b) % p), 'add'], [String(a * b % p + 1), 'calc']], a + ' × ' + b + ' = ' + a * b + ', dont le reste par ' + p + ' est ' + a * b % p + '.'); },
      r => { const p = C(r, [5, 7, 11]), a = E(r, 2, p - 1), e = E(r, 2, 4); return Q('Calcule ' + a + '^' + e + ' modulo ' + p + '.', String(powmod(a, e, p)), [[String(a ** e), 'mod'], [String(a * e % p), 'mult'], [String((powmod(a, e, p) + 1) % p), 'calc']], a + '^' + e + ' = ' + a ** e + ', dont le reste par ' + p + ' est ' + powmod(a, e, p) + '.'); },
      r => { const [n, ok] = C(r, [[5, 'oui'], [7, 'non'], [9, 'non'], [15, 'oui'], [17, 'oui'], [11, 'non'], [12, 'oui'], [13, 'non']]); return Q('Le polygone régulier à ' + n + ' côtés est-il constructible à la règle et au compas ?', ok, [[ok === 'oui' ? 'non' : 'oui', 'def'], ['seulement avec une équerre', 'def'], ['seulement si n est pair', 'def']], 'Gauss-Wantzel : constructible si n est une puissance de 2 fois des premiers de Fermat distincts (3, 5, 17, 257, 65 537) ; ' + n + ' → ' + ok + '.'); },
    ],
    'math70-combinatoire':[
      r => { const n = C(r, [5, 6, 7, 8, 10]), k = C(r, [2, 3]); return Q('Combien de façons de choisir ' + k + ' objets parmi ' + n + ', sans tenir compte de l’ordre ?', String(Cb(n, k)), [[String(fa(n) / fa(n - k)), 'ordre'], [String(n * k), 'mult'], [String(n ** k), 'ordre']], 'C(' + n + ', ' + k + ') = ' + n + '! ÷ (' + k + '! × ' + (n - k) + '!) = ' + Cb(n, k) + '.'); },
      r => { const [mot, tot, rep] = C(r, [['ANANAS', 6, [3, 2]], ['RADAR', 5, [2, 2]], ['ELLE', 4, [2, 2]], ['PAPA', 4, [2, 2]], ['BANANE', 6, [2, 2]], ['ARBRE', 5, [2]]]); const v = fa(tot) / rep.reduce((x, k) => x * fa(k), 1); return Q('Combien d’anagrammes différentes du mot ' + mot + ' peut-on former ?', String(v), [[String(fa(tot)), 'ordre'], [String(tot), 'oubli'], [String(v * 2), 'calc']], tot + '! ÷ (' + rep.map(k => k + '!').join(' × ') + ') = ' + v + ', car des lettres se répètent.'); },
      r => { const N = C(r, [30, 60, 90, 120]); const a = Math.floor(N / 2), b = Math.floor(N / 3), c = Math.floor(N / 6); return Q('Combien d’entiers de 1 à ' + N + ' sont divisibles par 2 ou par 3 ?', String(a + b - c), [[String(a + b), 'oubli'], [String(c), 'def'], [String(N - a - b + c), 'inv']], a + ' + ' + b + ' − ' + c + ' = ' + (a + b - c) + ' (inclusion-exclusion).'); },
      r => { const a = E(r, 2, 4), b = E(r, 2, 4); return Q('Combien de chemins vont d’un coin à l’autre d’une grille de ' + a + ' × ' + b + ' cases, en allant seulement à droite ou en haut ?', String(Cb(a + b, a)), [[String(a * b), 'mult'], [String(a + b), 'add'], [String(2 ** (a + b)), 'def']], 'On choisit ' + a + ' pas « droite » parmi ' + (a + b) + ' : C(' + (a + b) + ', ' + a + ') = ' + Cb(a + b, a) + '.'); },
      r => { const k = C(r, [4, 7, 12, 26, 52]); return Q('Combien d’objets faut-il au minimum ranger dans ' + k + ' tiroirs pour être sûr qu’un tiroir en contienne deux ?', String(k + 1), [[String(k), 'oubli'], [String(2 * k), 'calc'], [String(k + 2), 'calc']], 'Principe des tiroirs : avec ' + k + ' + 1 = ' + (k + 1) + ' objets, un tiroir en reçoit au moins deux.'); },
    ],
    'math70-complexe':[
      r => { const [a, b, c] = C(r, TRIPLETS); return Q('Quel est le module de z = ' + a + ' + ' + b + 'i ?', String(c), [[String(a + b), 'add'], [String(a * a + b * b), 'carre'], [String(Math.abs(a - b)), 'calc']], '|z| = √(' + a + '² + ' + b + '²) = √' + (a * a + b * b) + ' = ' + c + '.'); },
      r => { const n = E(r, 2, 15); const v = ['1', 'i', MOINS + '1', MOINS + 'i'][n % 4]; return Q('Combien vaut i^' + n + ' ?', v, [['i', 'calc'], ['1', 'calc'], [MOINS + '1', 'calc'], [MOINS + 'i', 'calc']], 'Les puissances de i se répètent tous les 4 : i^' + n + ' = i^' + n % 4 + ' = ' + v + '.'); },
      r => { const a = E(r, 1, 5), b = E(r, 1, 5), c = E(r, 1, 5), d = E(r, 1, 5); return Q('Partie réelle de (' + a + ' + ' + b + 'i)(' + c + ' + ' + d + 'i) ?', nb(a * c - b * d), [[nb(a * c + b * d), 'carre'], [nb(a * c), 'oubli'], [nb(a * d + b * c), 'def']], a + ' × ' + c + ' − ' + b + ' × ' + d + ' = ' + nb(a * c - b * d) + ', car i² = −1.'); },
      r => { const a = E(r, 1, 6), b = E(r, 1, 6); return Q('Quel est le conjugué de z = ' + a + ' + ' + b + 'i ?', a + ' − ' + b + 'i', [[MOINS + a + ' + ' + b + 'i', 'def'], [MOINS + a + ' − ' + b + 'i', 'def'], [b + ' + ' + a + 'i', 'inv']], 'Le conjugué change le signe de la partie imaginaire : ' + a + ' − ' + b + 'i.'); },
    ],
    'math70-fourier':[
      r => { const f = C(r, [1000, 4000, 8000, 20000, 15000]); return Q('Un signal contient des fréquences jusqu’à ' + nb(f) + ' Hz. Fréquence d’échantillonnage minimale (Nyquist-Shannon), en Hz ?', nb(2 * f) + ' Hz', [[nb(f) + ' Hz', 'oubli'], [nb(f / 2) + ' Hz', 'inv'], [nb(4 * f) + ' Hz', 'calc']], 'Il faut échantillonner à plus de 2 × ' + nb(f) + ' = ' + nb(2 * f) + ' Hz.'); },
      r => { const f = C(r, [110, 220, 440, 100]), k = E(r, 2, 5); return Q('Une note a pour fréquence fondamentale ' + f + ' Hz. Fréquence de son harmonique de rang ' + k + ', en Hz ?', nb(k * f) + ' Hz', [[nb(f + k) + ' Hz', 'add'], [nb(f / k) + ' Hz', 'inv'], [nb(f * (k + 1)) + ' Hz', 'calc']], 'Les harmoniques sont des multiples entiers : ' + k + ' × ' + f + ' = ' + nb(k * f) + ' Hz.'); },
      r => { const f = C(r, [2, 4, 5, 10, 50]); return Q('Un signal a une fréquence de ' + f + ' Hz. Quelle est sa période, en secondes ?', nb(1 / f) + ' s', [[nb(f) + ' s', 'inv'], [nb(2 / f) + ' s', 'calc'], [nb(1 / (2 * f)) + ' s', 'calc']], 'Période = 1 ÷ fréquence = 1 ÷ ' + f + ' = ' + nb(1 / f) + ' s.'); },
      r => { const f = C(r, [110, 220, 440, 50, 1000]), t = C(r, [0.5, 2, 3, 0.1]); return Q('Un son de ' + nb(f) + ' Hz dure ' + nb(t) + ' s. Combien d’oscillations complètes fait-il ?', nb(f * t), [[nb(f / t), 'inv'], [nb(f + t), 'add'], [nb(f), 'oubli']], nb(f) + ' oscillations par seconde × ' + nb(t) + ' s = ' + nb(f * t) + '.'); },
    ],
    'math70-numerique':[
      r => { const a = C(r, [2, 3, 5, 10]), x0 = C(r, [1, 2, 3]); const x1 = (x0 + a / x0) / 2; return Q('Méthode de Newton pour √' + a + ' : x₁ = (x₀ + ' + a + '/x₀) ÷ 2 avec x₀ = ' + x0 + '. Que vaut x₁ ?', nb(x1), [[nb(x0 + a / x0), 'oubli'], [nb(a / x0), 'def'], [nb(Math.sqrt(a)), 'def']], '(' + x0 + ' + ' + nb(a / x0) + ') ÷ 2 = ' + nb(x1) + '.'); },
      r => { const a = E(r, 0, 3), b = a + C(r, [1, 2, 4]); return Q('Dichotomie sur [' + a + ' ; ' + b + '] : quel est le milieu testé en premier ?', nb((a + b) / 2), [[nb(b - a), 'def'], [nb(a + b), 'oubli'], [nb((b - a) / 2), 'calc']], '(' + a + ' + ' + b + ') ÷ 2 = ' + nb((a + b) / 2) + '.'); },
      r => { const y0 = C(r, [1, 2, 3]), h = C(r, [0.1, 0.5]), k = C(r, [2, 3]); const y1 = y0 + h * k * y0; return Q('Méthode d’Euler pour y′ = ' + k + 'y, y(0) = ' + y0 + ', pas h = ' + nb(h) + '. Que vaut y₁ = y₀ + h × ' + k + 'y₀ ?', nb(y1), [[nb(y0 + h), 'oubli'], [nb(h * k * y0), 'oubli'], [nb(y0 * k), 'def']], nb(y0) + ' + ' + nb(h) + ' × ' + k + ' × ' + y0 + ' = ' + nb(y1) + '.'); },
      r => { const a = E(r, 1, 4), b = a + E(r, 1, 3), fa_ = E(r, 1, 5), fb = E(r, 2, 8); return Q('Méthode des trapèzes avec un seul trapèze sur [' + a + ' ; ' + b + '], f(' + a + ') = ' + fa_ + ' et f(' + b + ') = ' + fb + '. Valeur approchée de l’intégrale ?', nb((b - a) * (fa_ + fb) / 2), [[nb((b - a) * (fa_ + fb)), 'oubli'], [nb((fa_ + fb) / 2), 'oubli'], [nb((b - a) * fa_), 'def']], '(' + b + ' − ' + a + ') × (' + fa_ + ' + ' + fb + ') ÷ 2 = ' + nb((b - a) * (fa_ + fb) / 2) + '.'); },
    ],
    'math70-coniques':[
      r => { const a = E(r, 2, 9), b = E(r, 1, a - 1); return Q('Aire d’une ellipse de demi-axes ' + a + ' et ' + b + ' (en fonction de π) ?', (a * b) + 'π', [[(a + b) + 'π', 'add'], [(a * a) + 'π', 'carre'], [(2 * a * b) + 'π', 'calc']], 'Aire = πab = π × ' + a + ' × ' + b + ' = ' + a * b + 'π.'); },
      r => { const [a, b, c] = C(r, [[5, 4, 3], [10, 8, 6], [13, 12, 5], [25, 24, 7], [17, 15, 8]]); return Q('Ellipse de demi-grand axe a = ' + a + ' et demi-petit axe b = ' + b + '. Distance c du centre à un foyer (c² = a² − b²) ?', String(c), [[String(a - b), 'carre'], [String(a * a - b * b), 'carre'], [String(a + b), 'add']], 'c² = ' + a + '² − ' + b + '² = ' + (a * a - b * b) + ', donc c = ' + c + '.'); },
      r => { const [a, c] = C(r, [[5, 3], [10, 6], [13, 5], [4, 2], [10, 5]]); return Q('Ellipse avec a = ' + a + ' et c = ' + c + '. Excentricité e = c ÷ a ?', nb(c / a), [[nb(a / c), 'inv'], [nb(c * a), 'mult'], [nb(1 - c / a), 'def']], 'e = ' + c + ' ÷ ' + a + ' = ' + nb(c / a) + ' (entre 0 et 1 pour une ellipse).'); },
    ],
    'math70-pavages':[
      r => { const [nom, v, a, f] = C(r, [['un cube', 8, 12, 6], ['un tétraèdre', 4, 6, 4], ['un octaèdre', 6, 12, 8], ['une pyramide à base carrée', 5, 8, 5], ['un prisme triangulaire', 6, 9, 5], ['un dodécaèdre', 20, 30, 12]]); const cache = C(r, ['S', 'A', 'F']);
        if(cache === 'S') return Q('Pour ' + nom + ' : ' + a + ' arêtes et ' + f + ' faces. Combien de sommets (V − A + F = 2) ?', String(v), [[String(a - f), 'calc'], [String(a + f - 2), 'calc'], [String(v + 2), 'calc']], 'V = 2 + A − F = 2 + ' + a + ' − ' + f + ' = ' + v + '.');
        if(cache === 'A') return Q('Pour ' + nom + ' : ' + v + ' sommets et ' + f + ' faces. Combien d’arêtes (V − A + F = 2) ?', String(a), [[String(v + f), 'oubli'], [String(v + f + 2), 'calc'], [String(v * f), 'mult']], 'A = V + F − 2 = ' + v + ' + ' + f + ' − 2 = ' + a + '.');
        return Q('Pour ' + nom + ' : ' + v + ' sommets et ' + a + ' arêtes. Combien de faces (V − A + F = 2) ?', String(f), [[String(a - v), 'oubli'], [String(a - v + 4), 'calc'], [String(v + a), 'add']], 'F = 2 − V + A = 2 − ' + v + ' + ' + a + ' = ' + f + '.'); },
      r => { const n = C(r, [3, 4, 5, 6, 8, 10, 12]); const ang = (n - 2) * 180 / n; return Q('Quelle est la mesure d’un angle d’un polygone régulier à ' + n + ' côtés ?', nb(ang) + '°', [[nb(360 / n) + '°', 'def'], [nb((n - 2) * 180) + '°', 'oubli'], [nb(180 / n) + '°', 'calc']], '(' + n + ' − 2) × 180 ÷ ' + n + ' = ' + nb(ang) + '°.'); },
      r => { const n = C(r, [3, 4, 5, 6, 8]); const ang = (n - 2) * 180 / n, ok = 360 % ang === 0 ? 'oui' : 'non'; return Q('Peut-on paver le plan avec des polygones réguliers à ' + n + ' côtés tous identiques ?', ok, [[ok === 'oui' ? 'non' : 'oui', 'def'], ['seulement en trois dimensions', 'def'], ['seulement avec des cercles', 'def']], 'Angle : ' + nb(ang) + '° ; ' + (ok === 'oui' ? 'il divise 360°, donc oui.' : 'il ne divise pas 360°, donc non.')); },
    ],
    'math70-graphes':[
      r => { const { d } = grapheAuHasard(r, E(r, 4, 6), E(r, 1, 4)); const s = d.reduce((a, b) => a + b, 0); return Q('Un graphe a des sommets de degrés ' + d.join(', ') + '. Combien a-t-il d’arêtes ?', String(s / 2), [[String(s), 'oubli'], [String(d.length), 'def'], [String(s / 2 + 1), 'calc']], 'Somme des degrés = ' + s + ' = 2 × arêtes, donc ' + s / 2 + ' arêtes.'); },
      r => { const n = E(r, 4, 12); return Q('Combien d’arêtes a le graphe complet K' + n + ' (tous les sommets reliés deux à deux) ?', String(n * (n - 1) / 2), [[String(n * (n - 1)), 'oubli'], [String(n * n), 'carre'], [String(n - 1), 'def']], n + ' × ' + (n - 1) + ' ÷ 2 = ' + n * (n - 1) / 2 + '.'); },
      r => { const n = E(r, 5, 40); return Q('Un arbre a ' + n + ' sommets. Combien a-t-il d’arêtes ?', String(n - 1), [[String(n), 'oubli'], [String(n + 1), 'calc'], [String(n * (n - 1) / 2), 'def']], 'Un arbre à n sommets a exactement n − 1 = ' + (n - 1) + ' arêtes.'); },
      r => { const { d } = grapheAuHasard(r, 5, E(r, 1, 5)); const imp = d.filter(x => x % 2).length; const ok = imp === 0 || imp === 2 ? 'oui' : 'non'; return Q('Un graphe connexe a des sommets de degrés ' + d.join(', ') + '. Possède-t-il un chemin passant une fois par chaque arête ?', ok, [[ok === 'oui' ? 'non' : 'oui', 'def'], ['seulement s’il a 10 sommets', 'def'], ['on ne peut pas savoir', 'def']], imp + ' sommet(s) de degré impair : chemin eulérien possible si et seulement s’il y en a 0 ou 2 → ' + ok + '.'); },
    ],
    'math70-dimensions':[
      r => { const n = E(r, 2, 7); return Q('Combien de sommets a un hypercube de dimension ' + n + ' ?', String(2 ** n), [[String(2 * n), 'mult'], [String(n * n), 'carre'], [String(2 ** (n - 1)), 'calc']], '2^' + n + ' = ' + 2 ** n + ' sommets.'); },
      r => { const n = E(r, 2, 6); return Q('Combien d’arêtes a un hypercube de dimension ' + n + ' (n × 2^(n − 1)) ?', String(n * 2 ** (n - 1)), [[String(2 ** n), 'def'], [String(n * 2 ** n), 'calc'], [String(2 * n), 'mult']], n + ' × 2^' + (n - 1) + ' = ' + n * 2 ** (n - 1) + '.'); },
      r => { const n = E(r, 3, 6); const v = Cb(n, 2) * 2 ** (n - 2); return Q('Combien de faces carrées a un hypercube de dimension ' + n + ' (C(n, 2) × 2^(n − 2)) ?', String(v), [[String(2 * n), 'def'], [String(Cb(n, 2)), 'oubli'], [String(2 ** n), 'def']], 'C(' + n + ', 2) × 2^' + (n - 2) + ' = ' + Cb(n, 2) + ' × ' + 2 ** (n - 2) + ' = ' + v + ' (un cube en a 6).'); },
      r => { const [dx, dy, dz, dw, d] = C(r, [[1, 2, 2, 4, 5], [2, 4, 4, 1, 1], [1, 1, 1, 1, 2], [2, 3, 6, 0, 7], [4, 4, 2, 1, 1]]); const D = Math.sqrt(dx * dx + dy * dy + dz * dz + dw * dw); return Q('En dimension 4, deux points diffèrent de ' + [dx, dy, dz, dw].join(', ') + ' selon chaque coordonnée. Distance entre eux ?', nb(D), [[nb(dx + dy + dz + dw), 'add'], [nb(D * D), 'carre'], [nb(Math.sqrt(dx * dx + dy * dy + dz * dz)), 'oubli']], '√(' + [dx, dy, dz, dw].map(x => x + '²').join(' + ') + ') = √' + D * D + ' = ' + nb(D) + '.'); },
    ],
    'math70-probas':[
      r => { const n = C(r, [4, 6, 8, 10, 12, 20]); return Q('Un dé équilibré à ' + n + ' faces, numérotées de 1 à ' + n + '. Espérance du résultat ?', nb((n + 1) / 2), [[nb(n / 2), 'oubli'], [nb(n), 'def'], [nb(1 / n), 'inv']], '(1 + ' + n + ') ÷ 2 = ' + nb((n + 1) / 2) + '.'); },
      r => { const n = C(r, [10, 20, 50, 100]), p = C(r, [0.1, 0.2, 0.5]); return Q('X suit une loi binomiale de paramètres n = ' + n + ' et p = ' + nb(p) + '. Écart-type √(np(1 − p)) arrondi au centième ?', nb(Math.round(Math.sqrt(n * p * (1 - p)) * 100) / 100), [[nb(n * p * (1 - p)), 'carre'], [nb(n * p), 'def'], [nb(Math.round(Math.sqrt(n * p) * 100) / 100), 'oubli']], '√(' + n + ' × ' + nb(p) + ' × ' + nb(1 - p) + ') ≈ ' + nb(Math.round(Math.sqrt(n * p * (1 - p)) * 100) / 100) + '.'); },
      r => { const [pa, pba, pb] = C(r, [[0.01, 0.9, 0.1], [0.02, 0.9, 0.06], [0.1, 0.8, 0.2], [0.05, 0.6, 0.1]]); const v = Math.round(pba * pa / pb * 1000) / 1000; return Q('P(A) = ' + nb(pa) + ', P(B | A) = ' + nb(pba) + ', P(B) = ' + nb(pb) + '. Calcule P(A | B) avec la formule de Bayes.', nb(v), [[nb(pba), 'inv'], [nb(Math.round(pba * pa * 1000) / 1000), 'oubli'], [nb(Math.round(pa / pb * 1000) / 1000), 'oubli']], nb(pba) + ' × ' + nb(pa) + ' ÷ ' + nb(pb) + ' = ' + nb(v) + '.'); },
      r => { const k = E(r, 1, 3); return Q('Une marche aléatoire fait ' + 2 * k + ' pas de +1 ou −1. Combien de chemins reviennent exactement à 0 ?', String(Cb(2 * k, k)), [[String(2 ** (2 * k)), 'def'], [String(2 * k), 'oubli'], [String(Cb(2 * k, k) * 2), 'calc']], 'Il faut ' + k + ' pas +1 parmi ' + 2 * k + ' : C(' + 2 * k + ', ' + k + ') = ' + Cb(2 * k, k) + '.'); },
    ],
    'math70-stats':[
      r => { const L = Array.from({ length:C(r, [5, 7]) }, () => E(r, 2, 20)); const s = [...L].sort((a, b) => a - b); const med = s[(s.length - 1) / 2]; return Q('Médiane de la série ' + L.join(' ; ') + ' ?', nb(med), [[nb(Math.round(L.reduce((a, b) => a + b, 0) / L.length * 10) / 10), 'def'], [nb(L[(L.length - 1) / 2]), 'oubli'], [nb(s[s.length - 1] - s[0]), 'def']], 'On range : ' + s.join(' ; ') + ' ; la valeur du milieu est ' + med + '.'); },
      r => { const L = Array.from({ length:4 }, () => E(r, 5, 20)); const s = L.reduce((a, b) => a + b, 0); return Q('Moyenne de la série ' + L.join(' ; ') + ' ?', nb(s / 4), [[nb(s), 'oubli'], [nb([...L].sort((a, b) => a - b)[1]), 'def'], [nb(s / 3), 'calc']], '(' + L.join(' + ') + ') ÷ 4 = ' + nb(s / 4) + '.'); },
      r => { const L = Array.from({ length:6 }, () => E(r, 1, 30)); const e = Math.max(...L) - Math.min(...L); return Q('Étendue de la série ' + L.join(' ; ') + ' ?', String(e), [[String(Math.max(...L)), 'oubli'], [String(Math.max(...L) + Math.min(...L)), 'add'], [String(Math.round(L.reduce((a, b) => a + b, 0) / 6)), 'def']], Math.max(...L) + ' − ' + Math.min(...L) + ' = ' + e + '.'); },
      r => { const n = C(r, [100, 400, 900, 2500]); return Q('Marge d’erreur approchée d’un sondage aléatoire de ' + nb(n) + ' personnes (1 ÷ √n), en pourcentage ?', nb(100 / Math.sqrt(n)) + ' %', [[nb(100 / n) + ' %', 'carre'], [nb(Math.sqrt(n)) + ' %', 'inv'], [nb(50 / Math.sqrt(n)) + ' %', 'calc']], '1 ÷ √' + nb(n) + ' = 1 ÷ ' + Math.sqrt(n) + ' ≈ ' + nb(100 / Math.sqrt(n)) + ' %.'); },
    ],
    'math70-optim':[
      r => { const P = C(r, [8, 12, 20, 24, 40]); return Q('Parmi les rectangles de périmètre ' + P + ', quelle est l’aire maximale ?', nb((P / 4) ** 2), [[nb(P * P / 2), 'calc'], [nb(P / 4), 'carre'], [nb((P / 2) ** 2), 'oubli']], 'Le maximum est atteint pour le carré de côté ' + nb(P / 4) + ', d’aire ' + nb((P / 4) ** 2) + '.'); },
      r => { const a = C(r, [1, 2, 3]), b = 2 * a * C(r, [1, 2, 3, 4]); return Q('Pour quelle valeur de x la fonction f(x) = ' + (a === 1 ? '' : a) + 'x² − ' + b + 'x + 1 est-elle minimale ?', nb(b / (2 * a)), [[nb(b / a), 'oubli'], [nb(-b / (2 * a)), 'inv'], [nb(b * 2 * a), 'mult']], 'f′(x) = ' + 2 * a + 'x − ' + b + ' = 0 donne x = ' + nb(b / (2 * a)) + '.'); },
      r => { const S = C(r, [10, 16, 20, 30]); return Q('Deux nombres positifs ont pour somme ' + S + '. Quel est leur produit maximal ?', nb(S * S / 4), [[nb(S * S / 2), 'calc'], [nb(S / 2), 'oubli'], [nb(S * S), 'carre']], 'Le produit est maximal quand les deux nombres valent ' + nb(S / 2) + ' : ' + nb(S / 2) + ' × ' + nb(S / 2) + ' = ' + nb(S * S / 4) + '.'); },
    ],
  };
  for(const [cid, types] of Object.entries(T)){
    const ch = m.chapitres.find(c => c.id === cid); if(!ch || ch.gen) continue;
    ch.typesCalcul = types.length;
    ch.gen = (r) => types[Math.floor(r() * types.length)](r);
  }
  window.AMI_MATH70_CALC = Object.fromEntries(Object.entries(T).map(([k, v]) => [k, v.length]));
})();
