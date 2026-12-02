// Ami des mots — v12.8 : spécialité mathématiques de terminale complétée (programme en vigueur, BO spécial n° 8 du 25 juillet 2019).
// Six notions de plus : équation cartésienne d’un plan, orthogonalité et normes dans l’espace, suites (gendarmes,
// comparaison, convergence monotone), valeur moyenne d’une fonction, dérivées avec ln, dénombrement (k-uplets,
// permutations, arrangements). Comme partout dans le coin maths : énoncés tirés au hasard, correction CALCULÉE,
// explication détaillée, une vanne par erreur classique, 6 langues.
(function(){
  'use strict';
  const M = window.MATHS; if(!M || !M.ajouter) return;
  const { Q, E, C, S, nb, poly, MOINS } = M.outils;
  const T6 = (f, e, s, d, i, p) => [f, e, s, d, i, p];
  const t = M.tx({
    oui:T6('Oui', 'Yes', 'Sí', 'Ja', 'Sì', 'Sim'), non:T6('Non', 'No', 'No', 'Nein', 'No', 'Não'),
    planQ:T6('Équation cartésienne du plan passant par A{a} et de vecteur normal n→{n} ?',
      'Cartesian equation of the plane through A{a} with normal vector n→{n}?',
      '¿Ecuación cartesiana del plano que pasa por A{a} con vector normal n→{n}?',
      'Koordinatengleichung der Ebene durch A{a} mit Normalenvektor n→{n}?',
      'Equazione cartesiana del piano passante per A{a} con vettore normale n→{n}?',
      'Equação cartesiana do plano que passa por A{a} com vetor normal n→{n}?'),
    planE:T6('Le plan a une équation {abc} + d = 0. A est dans le plan : {calc} + d = 0, donc d = {d}.',
      'The plane has an equation {abc} + d = 0. A lies in the plane: {calc} + d = 0, so d = {d}.',
      'El plano tiene una ecuación {abc} + d = 0. A está en el plano: {calc} + d = 0, luego d = {d}.',
      'Die Ebene hat eine Gleichung {abc} + d = 0. A liegt in der Ebene: {calc} + d = 0, also d = {d}.',
      'Il piano ha un’equazione {abc} + d = 0. A sta nel piano: {calc} + d = 0, quindi d = {d}.',
      'O plano tem uma equação {abc} + d = 0. A pertence ao plano: {calc} + d = 0, logo d = {d}.'),
    appQ:T6('Le point M{m} appartient-il au plan P : {eq} ?', 'Does the point M{m} lie in the plane P: {eq}?', '¿Pertenece el punto M{m} al plano P: {eq}?',
      'Liegt der Punkt M{m} in der Ebene P: {eq}?', 'Il punto M{m} appartiene al piano P: {eq}?', 'O ponto M{m} pertence ao plano P: {eq}?'),
    appE:T6('On remplace x, y, z par les coordonnées de M : {calc} = {v}. {c}', 'Substitute the coordinates of M for x, y, z: {calc} = {v}. {c}',
      'Se sustituyen x, y, z por las coordenadas de M: {calc} = {v}. {c}', 'Setze die Koordinaten von M für x, y, z ein: {calc} = {v}. {c}',
      'Si sostituiscono x, y, z con le coordinate di M: {calc} = {v}. {c}', 'Substituem-se x, y, z pelas coordenadas de M: {calc} = {v}. {c}'),
    appOui:T6('On trouve 0 : M est dans le plan.', 'The result is 0: M lies in the plane.', 'Da 0: M está en el plano.', 'Es ergibt 0: M liegt in der Ebene.', 'Si ottiene 0: M sta nel piano.', 'Dá 0: M pertence ao plano.'),
    appNon:T6('Ce n’est pas 0 : M n’est pas dans le plan.', 'It is not 0: M does not lie in the plane.', 'No da 0: M no está en el plano.', 'Es ergibt nicht 0: M liegt nicht in der Ebene.', 'Non si ottiene 0: M non sta nel piano.', 'Não dá 0: M não pertence ao plano.'),
    orthoQ:T6('Les vecteurs u→{u} et v→{v} sont-ils orthogonaux ?', 'Are the vectors u→{u} and v→{v} orthogonal?', '¿Son ortogonales los vectores u→{u} y v→{v}?',
      'Sind die Vektoren u→{u} und v→{v} orthogonal?', 'I vettori u→{u} e v→{v} sono ortogonali?', 'Os vetores u→{u} e v→{v} são ortogonais?'),
    orthoE:T6('u→ · v→ = {calc} = {s}. Orthogonaux si et seulement si le produit scalaire est nul.', 'u→ · v→ = {calc} = {s}. Orthogonal if and only if the dot product is zero.',
      'u→ · v→ = {calc} = {s}. Ortogonales si y solo si el producto escalar es nulo.', 'u→ · v→ = {calc} = {s}. Orthogonal genau dann, wenn das Skalarprodukt null ist.',
      'u→ · v→ = {calc} = {s}. Ortogonali se e solo se il prodotto scalare è nullo.', 'u→ · v→ = {calc} = {s}. Ortogonais se e só se o produto escalar for nulo.'),
    normeQ:T6('Norme du vecteur u→{u} ?', 'Magnitude of the vector u→{u}?', '¿Norma del vector u→{u}?', 'Betrag des Vektors u→{u}?', 'Norma del vettore u→{u}?', 'Norma do vetor u→{u}?'),
    normeE:T6('‖u→‖ = √(x² + y² + z²) = √({s}) = {n}.', '‖u→‖ = √(x² + y² + z²) = √({s}) = {n}.', '‖u→‖ = √(x² + y² + z²) = √({s}) = {n}.', '‖u→‖ = √(x² + y² + z²) = √({s}) = {n}.', '‖u→‖ = √(x² + y² + z²) = √({s}) = {n}.', '‖u→‖ = √(x² + y² + z²) = √({s}) = {n}.'),
    gendQ:T6('Pour tout n ≥ 1 : {a} − {k}/n ≤ uₙ ≤ {a} + {k}/n. Limite de (uₙ) ?', 'For every n ≥ 1: {a} − {k}/n ≤ uₙ ≤ {a} + {k}/n. Limit of (uₙ)?',
      'Para todo n ≥ 1: {a} − {k}/n ≤ uₙ ≤ {a} + {k}/n. ¿Límite de (uₙ)?', 'Für alle n ≥ 1 gilt: {a} − {k}/n ≤ uₙ ≤ {a} + {k}/n. Grenzwert von (uₙ)?',
      'Per ogni n ≥ 1: {a} − {k}/n ≤ uₙ ≤ {a} + {k}/n. Limite di (uₙ)?', 'Para todo n ≥ 1: {a} − {k}/n ≤ uₙ ≤ {a} + {k}/n. Limite de (uₙ)?'),
    gendE:T6('{k}/n tend vers 0 : les deux bornes tendent vers {a}. Théorème des gendarmes : uₙ tend aussi vers {a}.', '{k}/n tends to 0: both bounds tend to {a}. Squeeze theorem: uₙ also tends to {a}.',
      '{k}/n tiende a 0: las dos cotas tienden a {a}. Teorema del sándwich: uₙ también tiende a {a}.', '{k}/n strebt gegen 0: Beide Schranken streben gegen {a}. Einschließungssatz: Auch uₙ strebt gegen {a}.',
      '{k}/n tende a 0: i due estremi tendono a {a}. Teorema dei carabinieri: anche uₙ tende a {a}.', '{k}/n tende para 0: os dois limites tendem para {a}. Teorema das sucessões enquadradas: uₙ também tende para {a}.'),
    compQ:T6('Pour tout n : uₙ {s} {f}. Limite de (uₙ) ?', 'For every n: uₙ {s} {f}. Limit of (uₙ)?', 'Para todo n: uₙ {s} {f}. ¿Límite de (uₙ)?', 'Für alle n gilt: uₙ {s} {f}. Grenzwert von (uₙ)?', 'Per ogni n: uₙ {s} {f}. Limite di (uₙ)?', 'Para todo n: uₙ {s} {f}. Limite de (uₙ)?'),
    compE:T6('{f} tend vers {l} et uₙ {s} {f} : par comparaison, uₙ tend vers {l}.', '{f} tends to {l} and uₙ {s} {f}: by comparison, uₙ tends to {l}.', '{f} tiende a {l} y uₙ {s} {f}: por comparación, uₙ tiende a {l}.',
      '{f} strebt gegen {l} und uₙ {s} {f}: Nach dem Vergleichssatz strebt uₙ gegen {l}.', '{f} tende a {l} e uₙ {s} {f}: per confronto, uₙ tende a {l}.', '{f} tende para {l} e uₙ {s} {f}: por comparação, uₙ tende para {l}.'),
    cvQ:T6('La suite (uₙ) est croissante et majorée par {M}. Que peut-on affirmer ?', 'The sequence (uₙ) is increasing and bounded above by {M}. What can we say?', 'La sucesión (uₙ) es creciente y está acotada superiormente por {M}. ¿Qué se puede afirmar?',
      'Die Folge (uₙ) ist monoton steigend und nach oben durch {M} beschränkt. Was folgt daraus?', 'La successione (uₙ) è crescente e limitata superiormente da {M}. Che cosa si può affermare?', 'A sucessão (uₙ) é crescente e majorada por {M}. O que se pode afirmar?'),
    cvOK:T6('elle converge vers une limite ℓ ≤ {M}', 'it converges to a limit ℓ ≤ {M}', 'converge hacia un límite ℓ ≤ {M}', 'sie konvergiert gegen einen Grenzwert ℓ ≤ {M}', 'converge verso un limite ℓ ≤ {M}', 'converge para um limite ℓ ≤ {M}'),
    cvInf:T6('elle tend vers +∞', 'it tends to +∞', 'tiende a +∞', 'sie strebt gegen +∞', 'tende a +∞', 'tende para +∞'),
    cvM:T6('elle converge forcément vers {M}', 'it must converge to {M}', 'converge obligatoriamente hacia {M}', 'sie konvergiert zwingend gegen {M}', 'converge per forza verso {M}', 'converge obrigatoriamente para {M}'),
    cvRien:T6('on ne peut rien dire', 'nothing can be said', 'no se puede decir nada', 'man kann nichts sagen', 'non si può dire nulla', 'não se pode dizer nada'),
    cvE:T6('Théorème de convergence monotone : croissante et majorée ⇒ convergente, et la limite ℓ vérifie ℓ ≤ {M}. Exemple : 1 − 1/n est croissante, majorée par {M2} et tend vers 1.',
      'Monotone convergence theorem: increasing and bounded above ⇒ convergent, and the limit ℓ satisfies ℓ ≤ {M}. Example: 1 − 1/n is increasing, bounded above by {M2} and tends to 1.',
      'Teorema de convergencia monótona: creciente y acotada superiormente ⇒ convergente, y el límite ℓ cumple ℓ ≤ {M}. Ejemplo: 1 − 1/n es creciente, acotada por {M2} y tiende a 1.',
      'Satz von der monotonen Konvergenz: monoton steigend und nach oben beschränkt ⇒ konvergent, und für den Grenzwert gilt ℓ ≤ {M}. Beispiel: 1 − 1/n ist steigend, durch {M2} beschränkt und strebt gegen 1.',
      'Teorema della convergenza monotona: crescente e limitata superiormente ⇒ convergente, e il limite ℓ verifica ℓ ≤ {M}. Esempio: 1 − 1/n è crescente, limitata da {M2} e tende a 1.',
      'Teorema da convergência monótona: crescente e majorada ⇒ convergente, e o limite ℓ verifica ℓ ≤ {M}. Exemplo: 1 − 1/n é crescente, majorada por {M2} e tende para 1.'),
    moyQ:T6('Valeur moyenne de f(x) = {f} sur [0 ; {k}] ?', 'Mean value of f(x) = {f} on [0 ; {k}]?', '¿Valor medio de f(x) = {f} en [0 ; {k}]?', 'Mittelwert von f(x) = {f} auf [0 ; {k}]?', 'Valore medio di f(x) = {f} su [0 ; {k}]?', 'Valor médio de f(x) = {f} em [0 ; {k}]?'),
    moyE:T6('μ = (1/{k}) × ∫₀^{k} f(x) dx ; une primitive est F(x) = {F}, donc ∫ = F({k}) − F(0) = {I}, puis μ = {I} ÷ {k} = {m}.',
      'μ = (1/{k}) × ∫₀^{k} f(x) dx; an antiderivative is F(x) = {F}, so ∫ = F({k}) − F(0) = {I}, then μ = {I} ÷ {k} = {m}.',
      'μ = (1/{k}) × ∫₀^{k} f(x) dx; una primitiva es F(x) = {F}, luego ∫ = F({k}) − F(0) = {I}, y μ = {I} ÷ {k} = {m}.',
      'μ = (1/{k}) × ∫₀^{k} f(x) dx; eine Stammfunktion ist F(x) = {F}, also ∫ = F({k}) − F(0) = {I}, dann μ = {I} : {k} = {m}.',
      'μ = (1/{k}) × ∫₀^{k} f(x) dx; una primitiva è F(x) = {F}, quindi ∫ = F({k}) − F(0) = {I}, poi μ = {I} : {k} = {m}.',
      'μ = (1/{k}) × ∫₀^{k} f(x) dx; uma primitiva é F(x) = {F}, logo ∫ = F({k}) − F(0) = {I}, e μ = {I} : {k} = {m}.'),
    derQ:T6('Dérivée de f(x) = {f} ?', 'Derivative of f(x) = {f}?', '¿Derivada de f(x) = {f}?', 'Ableitung von f(x) = {f}?', 'Derivata di f(x) = {f}?', 'Derivada de f(x) = {f}?'),
    lnuE:T6('(ln u)′ = u′/u avec u(x) = {u} et u′(x) = {a}.', '(ln u)′ = u′/u with u(x) = {u} and u′(x) = {a}.', '(ln u)′ = u′/u con u(x) = {u} y u′(x) = {a}.', '(ln u)′ = u′/u mit u(x) = {u} und u′(x) = {a}.', '(ln u)′ = u′/u con u(x) = {u} e u′(x) = {a}.', '(ln u)′ = u′/u com u(x) = {u} e u′(x) = {a}.'),
    xlnE:T6('Produit : (uv)′ = u′v + uv′ avec u = {k}x, v = ln(x) : {k} × ln(x) + {k}x × 1/x = {r}.', 'Product rule: (uv)′ = u′v + uv′ with u = {k}x, v = ln(x): {k} × ln(x) + {k}x × 1/x = {r}.',
      'Producto: (uv)′ = u′v + uv′ con u = {k}x, v = ln(x): {k} × ln(x) + {k}x × 1/x = {r}.', 'Produktregel: (uv)′ = u′v + uv′ mit u = {k}x, v = ln(x): {k} × ln(x) + {k}x × 1/x = {r}.',
      'Prodotto: (uv)′ = u′v + uv′ con u = {k}x, v = ln(x): {k} × ln(x) + {k}x × 1/x = {r}.', 'Produto: (uv)′ = u′v + uv′ com u = {k}x, v = ln(x): {k} × ln(x) + {k}x × 1/x = {r}.'),
    codeQ:T6('Combien de codes de {k} chiffres (de 0 à 9, répétitions permises) peut-on former ?', 'How many {k}-digit codes (0 to 9, repetition allowed) can be made?',
      '¿Cuántos códigos de {k} cifras (de 0 a 9, con repetición) se pueden formar?', 'Wie viele {k}-stellige Codes (Ziffern 0 bis 9, Wiederholung erlaubt) gibt es?',
      'Quanti codici di {k} cifre (da 0 a 9, ripetizioni ammesse) si possono formare?', 'Quantos códigos de {k} algarismos (de 0 a 9, com repetição) se podem formar?'),
    codeE:T6('Chaque position a 10 choix, indépendamment : c’est un {k}-uplet, 10^{k} = {r}.', 'Each position has 10 choices, independently: it is a {k}-tuple, 10^{k} = {r}.', 'Cada posición tiene 10 opciones, independientes: es una {k}-tupla, 10^{k} = {r}.',
      'Jede Stelle hat unabhängig 10 Möglichkeiten: ein {k}-Tupel, 10^{k} = {r}.', 'Ogni posizione ha 10 scelte, indipendenti: è una {k}-upla, 10^{k} = {r}.', 'Cada posição tem 10 escolhas, independentes: é um {k}-uplo, 10^{k} = {r}.'),
    permQ:T6('De combien de façons peut-on ranger {n} livres différents sur une étagère ?', 'In how many ways can {n} different books be arranged on a shelf?', '¿De cuántas maneras se pueden colocar {n} libros distintos en una estantería?',
      'Auf wie viele Arten kann man {n} verschiedene Bücher in ein Regal stellen?', 'In quanti modi si possono sistemare {n} libri diversi su uno scaffale?', 'De quantas maneiras se podem arrumar {n} livros diferentes numa prateleira?'),
    permE:T6('Permutation : {n} choix pour la 1re place, {n1} pour la 2e… soit {n}! = {r}.', 'Permutation: {n} choices for the 1st place, {n1} for the 2nd… so {n}! = {r}.', 'Permutación: {n} opciones para el 1.er lugar, {n1} para el 2.º… o sea {n}! = {r}.',
      'Permutation: {n} Möglichkeiten für den 1. Platz, {n1} für den 2.… also {n}! = {r}.', 'Permutazione: {n} scelte per il 1º posto, {n1} per il 2º… cioè {n}! = {r}.', 'Permutação: {n} escolhas para o 1.º lugar, {n1} para o 2.º… ou seja {n}! = {r}.'),
    podQ:T6('Une course compte {n} coureurs. Combien de podiums (1er, 2e, 3e) différents sont possibles ?', 'A race has {n} runners. How many different podiums (1st, 2nd, 3rd) are possible?',
      'Una carrera tiene {n} corredores. ¿Cuántos podios (1.º, 2.º, 3.º) distintos son posibles?', 'An einem Rennen nehmen {n} Läufer teil. Wie viele verschiedene Siegerpodeste (1., 2., 3.) sind möglich?',
      'Una gara ha {n} corridori. Quanti podi (1º, 2º, 3º) diversi sono possibili?', 'Uma corrida tem {n} corredores. Quantos pódios (1.º, 2.º, 3.º) diferentes são possíveis?'),
    podE:T6('L’ordre compte et sans répétition : arrangement de 3 parmi {n} = {n} × {n1} × {n2} = {r}.', 'Order matters, no repetition: arrangements of 3 out of {n} = {n} × {n1} × {n2} = {r}.',
      'El orden cuenta y sin repetición: variación de 3 entre {n} = {n} × {n1} × {n2} = {r}.', 'Reihenfolge zählt, ohne Wiederholung: Variation von 3 aus {n} = {n} × {n1} × {n2} = {r}.',
      'L’ordine conta, senza ripetizioni: disposizioni di 3 su {n} = {n} × {n1} × {n2} = {r}.', 'A ordem conta, sem repetição: arranjos de 3 entre {n} = {n} × {n1} × {n2} = {r}.')
  });

  const coord = v => '(' + v.map(nb).join(' ; ') + ')';
  // ax + by + cz + d = 0, coefficients entiers, sans « 1x » ni « + −3 ».
  const terme = (k, x, premier) => { if(k === 0) return ''; const s = k < 0 ? MOINS : '+', v = Math.abs(k), c = (x && v === 1 ? '' : nb(v)) + x;
    return premier ? (k < 0 ? MOINS : '') + c : ' ' + s + ' ' + c; };
  const lin3 = (a, b, c) => { let s = '', p = true; for(const [k, x] of [[a, 'x'], [b, 'y'], [c, 'z']]){ if(!k) continue; s += terme(k, x, p); p = false; } return s; };
  const plan = (a, b, c, d) => lin3(a, b, c) + terme(d, '', false) + ' = 0';
  const pn = x => x < 0 ? '(' + nb(x) + ')' : nb(x);
  const fact = n => n <= 1 ? 1 : n * fact(n - 1), comb = (n, k) => fact(n) / (fact(k) * fact(n - k));
  // Options distinctes : on écarte les pièges qui tombent sur la bonne réponse ou sur un autre piège.
  const uniq = (bon, l) => { const vu = new Set([bon]); return l.filter(([v]) => !vu.has(v) && vu.add(v)); };
  const G = {};

  G['T-plan-cartesien'] = r => C(r, [() => {
      let a, b, c, x0, y0, z0, d;
      do { a = S(r, -5, 5); b = S(r, -5, 5); c = S(r, -5, 5); x0 = S(r, -4, 4); y0 = S(r, -4, 4); z0 = S(r, -4, 4); d = -(a * x0 + b * y0 + c * z0); }
      while(d === 0 || (a === x0 && b === y0 && c === z0));
      const calc = nb(a) + ' × ' + pn(x0) + ' + ' + pn(b) + ' × ' + pn(y0) + ' + ' + pn(c) + ' × ' + pn(z0);
      return Q(t('planQ', { a:coord([x0, y0, z0]), n:coord([a, b, c]) }), plan(a, b, c, d),
        uniq(plan(a, b, c, d), [[plan(a, b, c, -d), 'plan-cartesien'], [plan(x0, y0, z0, -(x0 * a + y0 * b + z0 * c)), 'plan-cartesien'], [lin3(a, b, c) + ' = 0', 'plan-cartesien']]),
        t('planE', { abc:lin3(a, b, c), calc, d:nb(d) })); },
    () => {
      const a = S(r, -4, 4), b = S(r, -4, 4), c = C(r, [-1, 1]), x = E(r, -3, 3), y = E(r, -3, 3), z = E(r, -3, 3), d = -(a * x + b * y + c * z);
      const dedans = r() < 0.5, zz = dedans ? z : z + C(r, [-2, -1, 1, 2]), v = a * x + b * y + c * zz + d;
      const calc = nb(a) + ' × ' + pn(x) + ' + ' + pn(b) + ' × ' + pn(y) + ' + ' + pn(c) + ' × ' + pn(zz) + ' + ' + pn(d);
      return Q(t('appQ', { m:coord([x, y, zz]), eq:plan(a, b, c, d) }), dedans ? t('oui') : t('non'), [[dedans ? t('non') : t('oui'), 'plan-appartenance']],
        t('appE', { calc, v:nb(v), c:dedans ? t('appOui') : t('appNon') })); }])();

  const QUAD = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 5, 14, 15], [2, 10, 11, 15]];
  G['T-orthogonalite'] = r => C(r, [() => {
      const a = S(r, -4, 4), b = S(r, -4, 4), c = C(r, [-1, 1]), p = S(r, -4, 4), q = S(r, -4, 4), ortho = r() < 0.5;
      let w = -(a * p + b * q) * c; if(!ortho) w += C(r, [-2, -1, 1, 2]);
      const s = a * p + b * q + c * w, calc = pn(a) + ' × ' + pn(p) + ' + ' + pn(b) + ' × ' + pn(q) + ' + ' + pn(c) + ' × ' + pn(w);
      return Q(t('orthoQ', { u:coord([a, b, c]), v:coord([p, q, w]) }), ortho ? t('oui') : t('non'), [[ortho ? t('non') : t('oui'), 'ortho-scalaire']], t('orthoE', { calc, s:nb(s) })); },
    () => {
      const [x, y, z, n] = C(r, QUAD), u = [x, y, z].map(v => r() < 0.5 ? -v : v), i = E(r, 0, 2); [u[0], u[i]] = [u[i], u[0]];
      return Q(t('normeQ', { u:coord(u) }), nb(n), uniq(nb(n), [[nb(x + y + z), 'norme-espace'], [nb(n * n), 'norme-espace'], ['√' + nb(x + y + z), 'norme-espace']]), t('normeE', { s:nb(n * n), n:nb(n) })); }])();

  G['T-suites-comparaison'] = r => C(r, [() => {
      const a = S(r, -9, 9), k = E(r, 1, 5);
      return Q(t('gendQ', { a:nb(a), k }), nb(a), uniq(nb(a), [[nb(a + k), 'gendarmes'], [nb(a - k), 'gendarmes'], ['+∞', 'gendarmes']]), t('gendE', { a:nb(a), k })); },
    () => {
      const k = E(r, 2, 9), c = E(r, 1, 20), haut = r() < 0.5;
      const f = haut ? k + 'n ' + MOINS + ' ' + c : MOINS + k + 'n + ' + c, l = haut ? '+∞' : MOINS + '∞', s = haut ? '≥' : '≤';
      return Q(t('compQ', { s, f }), l, [[haut ? MOINS + '∞' : '+∞', 'comparaison-suite'], ['0', 'comparaison-suite'], [haut ? nb(k) : nb(c), 'comparaison-suite']], t('compE', { f, l, s })); },
    () => {
      const Mx = E(r, 2, 20);
      return Q(t('cvQ', { M:nb(Mx) }), t('cvOK', { M:nb(Mx) }), [[t('cvInf'), 'convergence-monotone'], [t('cvM', { M:nb(Mx) }), 'convergence-monotone'], [t('cvRien'), 'convergence-monotone']],
        t('cvE', { M:nb(Mx), M2:nb(Mx) })); }])();

  G['T-valeur-moyenne'] = r => C(r, [() => {
      const a = 2 * S(r, -4, 4), b = E(r, -5, 9), k = E(r, 2, 6), I = a * k * k / 2 + b * k, m = I / k;
      return Q(t('moyQ', { f:poly([a, b]), k }), nb(m), uniq(nb(m), [[nb(a * k + b), 'valeur-moyenne'], [nb(I), 'valeur-moyenne'], [nb(b), 'valeur-moyenne']]),
        t('moyE', { k, F:poly([a / 2, b, 0]), I:nb(I), m:nb(m) })); },
    () => {
      const c = 3 * E(r, 1, 3), k = E(r, 2, 5), I = c * k ** 3 / 3, m = I / k;
      return Q(t('moyQ', { f:poly([c, 0, 0]), k }), nb(m), uniq(nb(m), [[nb(I), 'valeur-moyenne'], [nb(c * k * k), 'valeur-moyenne'], [nb(c * k * k / 2), 'valeur-moyenne']]),
        t('moyE', { k, F:poly([c / 3, 0, 0, 0]), I:nb(I), m:nb(m) })); }])();

  G['T-ln-derivee'] = r => C(r, [() => {
      const a = E(r, 2, 7), b = S(r, -9, 9), u = poly([a, b]);
      return Q(t('derQ', { f:'ln(' + u + ')' }), 'f′(x) = ' + a + '/(' + u + ')', [['f′(x) = 1/(' + u + ')', 'ln-compose'], ['f′(x) = ' + a + ' ln(' + u + ')', 'ln-compose'], ['f′(x) = 1/' + a + 'x', 'ln-compose']],
        t('lnuE', { u, a })); },
    () => {
      const k = E(r, 1, 6), K = k === 1 ? '' : String(k), res = K + 'ln(x) + ' + k;
      return Q(t('derQ', { f:K + 'x ln(x)' }), 'f′(x) = ' + res, [['f′(x) = ' + k + '/x', 'ln-produit'], ['f′(x) = ' + K + 'ln(x)', 'ln-produit'], ['f′(x) = ' + (k + 1) + 'ln(x)', 'ln-produit']],
        t('xlnE', { k, r:res })); }])();

  G['T-kuplets'] = r => C(r, [() => {
      const k = E(r, 2, 5), res = 10 ** k;
      return Q(t('codeQ', { k }), nb(res), uniq(nb(res), [[nb(10 * k), 'kuplet'], [nb(fact(10) / fact(10 - k)), 'kuplet'], [nb(comb(10, k)), 'kuplet']]), t('codeE', { k, r:nb(res) })); },
    () => {
      const n = E(r, 4, 8), res = fact(n);
      return Q(t('permQ', { n }), nb(res), uniq(nb(res), [[nb(n * n), 'permutation'], [nb(n ** n), 'permutation'], [nb(n * (n - 1) / 2), 'permutation']]), t('permE', { n, n1:n - 1, r:nb(res) })); },
    () => {
      const n = E(r, 5, 12), res = n * (n - 1) * (n - 2);
      return Q(t('podQ', { n }), nb(res), uniq(nb(res), [[nb(comb(n, 3)), 'arrangement'], [nb(n ** 3), 'arrangement'], [nb(3 * n), 'arrangement']]), t('podE', { n, n1:n - 1, n2:n - 2, r:nb(res) })); }])();

  // Erreurs classiques : explication, vanne taquine, vanne sans pitié — dans les 6 langues.
  const L6 = (fr, en, es, de, it, pt) => ({ fr, en, es, de, it, pt });
  const err = (e, s, v) => [e, s, v];
  const erreurs = {
    'plan-cartesien':L6(
      err('Un vecteur normal n→(a ; b ; c) donne directement les coefficients de x, y, z ; on trouve d en écrivant que A est dans le plan : a xA + b yA + c zA + d = 0.', 'Ton plan a décollé : il ne passe plus par A !', 'Remplace x, y, z par les coordonnées de A : ça ne fait pas 0.'),
      err('A normal vector n→(a ; b ; c) gives the coefficients of x, y, z directly; find d by writing that A is in the plane: a xA + b yA + c zA + d = 0.', 'Your plane took off: it no longer goes through A!', 'Put the coordinates of A in for x, y, z: you do not get 0.'),
      err('Un vector normal n→(a ; b ; c) da directamente los coeficientes de x, y, z; d se obtiene escribiendo que A está en el plano: a xA + b yA + c zA + d = 0.', '¡Tu plano despegó: ya no pasa por A!', 'Sustituye x, y, z por las coordenadas de A: no da 0.'),
      err('Ein Normalenvektor n→(a ; b ; c) liefert direkt die Koeffizienten von x, y, z; d erhält man, weil A in der Ebene liegt: a xA + b yA + c zA + d = 0.', 'Deine Ebene ist abgehoben: Sie geht nicht mehr durch A!', 'Setze die Koordinaten von A ein: Es ergibt nicht 0.'),
      err('Un vettore normale n→(a ; b ; c) dà direttamente i coefficienti di x, y, z; d si trova scrivendo che A sta nel piano: a xA + b yA + c zA + d = 0.', 'Il tuo piano è decollato: non passa più per A!', 'Sostituisci x, y, z con le coordinate di A: non fa 0.'),
      err('Um vetor normal n→(a ; b ; c) dá diretamente os coeficientes de x, y, z; obtém-se d escrevendo que A pertence ao plano: a xA + b yA + c zA + d = 0.', 'O teu plano descolou: já não passa por A!', 'Substitui x, y, z pelas coordenadas de A: não dá 0.')),
    'plan-appartenance':L6(
      err('Un point appartient au plan si et seulement si ses coordonnées vérifient l’équation : le calcul doit donner exactement 0.', 'Le point flotte à côté du plan, ou il est bien assis dessus : refais le calcul !', 'Un seul signe oublié et le point change de camp.'),
      err('A point lies in the plane if and only if its coordinates satisfy the equation: the calculation must give exactly 0.', 'The point is either floating next to the plane or sitting right on it: redo the sum!', 'One forgotten sign and the point switches sides.'),
      err('Un punto pertenece al plano si y solo si sus coordenadas cumplen la ecuación: el cálculo debe dar exactamente 0.', 'El punto flota junto al plano o está sentado encima: ¡rehaz la cuenta!', 'Un solo signo olvidado y el punto cambia de bando.'),
      err('Ein Punkt liegt genau dann in der Ebene, wenn seine Koordinaten die Gleichung erfüllen: Die Rechnung muss genau 0 ergeben.', 'Der Punkt schwebt neben der Ebene oder sitzt genau darauf: Rechne nach!', 'Ein vergessenes Vorzeichen, und der Punkt wechselt die Seite.'),
      err('Un punto appartiene al piano se e solo se le sue coordinate verificano l’equazione: il calcolo deve dare esattamente 0.', 'Il punto galleggia accanto al piano o ci sta seduto sopra: rifai il conto!', 'Un solo segno dimenticato e il punto cambia squadra.'),
      err('Um ponto pertence ao plano se e só se as suas coordenadas verificam a equação: o cálculo tem de dar exatamente 0.', 'O ponto flutua ao lado do plano ou está mesmo sentado nele: refaz a conta!', 'Um só sinal esquecido e o ponto muda de lado.')),
    'ortho-scalaire':L6(
      err('Dans l’espace, u→ · v→ = xx′ + yy′ + zz′ ; u→ et v→ sont orthogonaux si et seulement si ce produit vaut 0.', 'Ton équerre a glissé : calcule le produit scalaire !', 'Les coordonnées ne se regardent pas, elles se multiplient.'),
      err('In space, u→ · v→ = xx′ + yy′ + zz′; u→ and v→ are orthogonal if and only if this product is 0.', 'Your set square slipped: work out the dot product!', 'Coordinates are not for staring at, they are for multiplying.'),
      err('En el espacio, u→ · v→ = xx′ + yy′ + zz′; u→ y v→ son ortogonales si y solo si ese producto vale 0.', '¡Se te resbaló la escuadra: calcula el producto escalar!', 'Las coordenadas no se miran, se multiplican.'),
      err('Im Raum gilt u→ · v→ = xx′ + yy′ + zz′; u→ und v→ sind genau dann orthogonal, wenn dieses Produkt 0 ist.', 'Dein Geodreieck ist verrutscht: Berechne das Skalarprodukt!', 'Koordinaten schaut man nicht an, man multipliziert sie.'),
      err('Nello spazio, u→ · v→ = xx′ + yy′ + zz′; u→ e v→ sono ortogonali se e solo se questo prodotto vale 0.', 'Ti è scivolata la squadra: calcola il prodotto scalare!', 'Le coordinate non si guardano, si moltiplicano.'),
      err('No espaço, u→ · v→ = xx′ + yy′ + zz′; u→ e v→ são ortogonais se e só se esse produto valer 0.', 'O teu esquadro escorregou: calcula o produto escalar!', 'As coordenadas não são para olhar, são para multiplicar.')),
    'norme-espace':L6(
      err('‖u→‖ = √(x² + y² + z²) : on élève au carré, on additionne, puis on prend la racine carrée.', 'Ta racine carrée a sauté une étape !', 'Additionner les coordonnées ne donne pas une longueur.'),
      err('‖u→‖ = √(x² + y² + z²): square, add, then take the square root.', 'Your square root skipped a step!', 'Adding the coordinates does not give a length.'),
      err('‖u→‖ = √(x² + y² + z²): se eleva al cuadrado, se suma y luego se saca la raíz cuadrada.', '¡Tu raíz cuadrada se saltó un paso!', 'Sumar las coordenadas no da una longitud.'),
      err('‖u→‖ = √(x² + y² + z²): quadrieren, addieren, dann die Wurzel ziehen.', 'Deine Wurzel hat einen Schritt übersprungen!', 'Koordinaten addieren ergibt keine Länge.'),
      err('‖u→‖ = √(x² + y² + z²): si eleva al quadrato, si somma, poi si fa la radice quadrata.', 'La tua radice quadrata ha saltato un passaggio!', 'Sommare le coordinate non dà una lunghezza.'),
      err('‖u→‖ = √(x² + y² + z²): eleva-se ao quadrado, soma-se e depois tira-se a raiz quadrada.', 'A tua raiz quadrada saltou um passo!', 'Somar as coordenadas não dá um comprimento.')),
    'gendarmes':L6(
      err('Théorème des gendarmes : si vₙ ≤ uₙ ≤ wₙ et si vₙ et wₙ ont la même limite ℓ, alors uₙ tend vers ℓ. Ici k/n tend vers 0.', 'Les deux gendarmes vont au même endroit : la suite les suit !', 'Le k/n disparaît à l’infini : il ne reste que la limite commune.'),
      err('Squeeze theorem: if vₙ ≤ uₙ ≤ wₙ and vₙ and wₙ have the same limit ℓ, then uₙ tends to ℓ. Here k/n tends to 0.', 'Both bounds head to the same place: the sequence tags along!', 'The k/n vanishes at infinity: only the common limit is left.'),
      err('Teorema del sándwich: si vₙ ≤ uₙ ≤ wₙ y vₙ y wₙ tienen el mismo límite ℓ, entonces uₙ tiende a ℓ. Aquí k/n tiende a 0.', '¡Las dos cotas van al mismo sitio: la sucesión las sigue!', 'El k/n desaparece en el infinito: solo queda el límite común.'),
      err('Einschließungssatz: Gilt vₙ ≤ uₙ ≤ wₙ und haben vₙ und wₙ denselben Grenzwert ℓ, so strebt uₙ gegen ℓ. Hier strebt k/n gegen 0.', 'Beide Schranken laufen zum selben Ort: Die Folge läuft mit!', 'Das k/n verschwindet im Unendlichen: Übrig bleibt der gemeinsame Grenzwert.'),
      err('Teorema dei carabinieri: se vₙ ≤ uₙ ≤ wₙ e vₙ e wₙ hanno lo stesso limite ℓ, allora uₙ tende a ℓ. Qui k/n tende a 0.', 'I due carabinieri vanno nello stesso posto: la successione li segue!', 'Il k/n sparisce all’infinito: resta solo il limite comune.'),
      err('Teorema das sucessões enquadradas: se vₙ ≤ uₙ ≤ wₙ e vₙ e wₙ têm o mesmo limite ℓ, então uₙ tende para ℓ. Aqui k/n tende para 0.', 'Os dois limites vão para o mesmo sítio: a sucessão vai atrás!', 'O k/n desaparece no infinito: só fica o limite comum.')),
    'comparaison-suite':L6(
      err('Comparaison : si uₙ ≥ vₙ et vₙ → +∞, alors uₙ → +∞ ; si uₙ ≤ vₙ et vₙ → −∞, alors uₙ → −∞.', 'Ta suite est poussée par une autre qui file à l’infini !', 'Regarde le signe du coefficient de n : il décide de la direction.'),
      err('Comparison: if uₙ ≥ vₙ and vₙ → +∞, then uₙ → +∞; if uₙ ≤ vₙ and vₙ → −∞, then uₙ → −∞.', 'Your sequence is being pushed by another one racing off to infinity!', 'Look at the sign of the coefficient of n: it decides the direction.'),
      err('Comparación: si uₙ ≥ vₙ y vₙ → +∞, entonces uₙ → +∞; si uₙ ≤ vₙ y vₙ → −∞, entonces uₙ → −∞.', '¡Tu sucesión va empujada por otra que se escapa al infinito!', 'Mira el signo del coeficiente de n: decide la dirección.'),
      err('Vergleich: Ist uₙ ≥ vₙ und vₙ → +∞, so gilt uₙ → +∞; ist uₙ ≤ vₙ und vₙ → −∞, so gilt uₙ → −∞.', 'Deine Folge wird von einer anderen geschoben, die ins Unendliche rast!', 'Schau auf das Vorzeichen vor n: Es bestimmt die Richtung.'),
      err('Confronto: se uₙ ≥ vₙ e vₙ → +∞, allora uₙ → +∞; se uₙ ≤ vₙ e vₙ → −∞, allora uₙ → −∞.', 'La tua successione è spinta da un’altra che vola all’infinito!', 'Guarda il segno del coefficiente di n: decide la direzione.'),
      err('Comparação: se uₙ ≥ vₙ e vₙ → +∞, então uₙ → +∞; se uₙ ≤ vₙ e vₙ → −∞, então uₙ → −∞.', 'A tua sucessão é empurrada por outra que dispara para o infinito!', 'Olha para o sinal do coeficiente de n: decide a direção.')),
    'convergence-monotone':L6(
      err('Croissante et majorée ⇒ convergente ; la limite est inférieure ou égale au majorant, mais pas forcément égale à lui.', 'Un plafond n’oblige pas à le toucher !', 'Croissante ne veut pas dire « file à l’infini » quand il y a un plafond.'),
      err('Increasing and bounded above ⇒ convergent; the limit is at most the upper bound, but not necessarily equal to it.', 'A ceiling does not mean you have to touch it!', 'Increasing does not mean racing to infinity when there is a ceiling.'),
      err('Creciente y acotada superiormente ⇒ convergente; el límite es menor o igual que la cota, pero no tiene por qué ser igual.', '¡Un techo no obliga a tocarlo!', 'Creciente no significa escaparse al infinito cuando hay un techo.'),
      err('Monoton steigend und nach oben beschränkt ⇒ konvergent; der Grenzwert ist höchstens die Schranke, aber nicht unbedingt gleich ihr.', 'Eine Decke muss man nicht berühren!', 'Steigend heißt nicht, ins Unendliche zu rasen, wenn es eine Decke gibt.'),
      err('Crescente e limitata superiormente ⇒ convergente; il limite è minore o uguale al maggiorante, ma non per forza uguale.', 'Un soffitto non obbliga a toccarlo!', 'Crescente non vuol dire volare all’infinito quando c’è un soffitto.'),
      err('Crescente e majorada ⇒ convergente; o limite é menor ou igual ao majorante, mas não obrigatoriamente igual.', 'Um teto não obriga a tocar-lhe!', 'Crescente não quer dizer disparar para o infinito quando há um teto.')),
    'valeur-moyenne':L6(
      err('Valeur moyenne sur [a ; b] : μ = (1/(b − a)) × ∫ₐᵇ f(x) dx. On calcule l’intégrale, puis on divise par la longueur de l’intervalle.', 'Ton intégrale a oublié de se diviser par la longueur !', 'La moyenne n’est pas la valeur au bout de l’intervalle.'),
      err('Mean value on [a ; b]: μ = (1/(b − a)) × ∫ₐᵇ f(x) dx. Work out the integral, then divide by the length of the interval.', 'Your integral forgot to divide by the length!', 'The mean is not the value at the end of the interval.'),
      err('Valor medio en [a ; b]: μ = (1/(b − a)) × ∫ₐᵇ f(x) dx. Se calcula la integral y luego se divide por la longitud del intervalo.', '¡Tu integral se olvidó de dividir por la longitud!', 'La media no es el valor al final del intervalo.'),
      err('Mittelwert auf [a ; b]: μ = (1/(b − a)) × ∫ₐᵇ f(x) dx. Integral berechnen, dann durch die Intervalllänge teilen.', 'Dein Integral hat vergessen, durch die Länge zu teilen!', 'Der Mittelwert ist nicht der Wert am Intervallende.'),
      err('Valore medio su [a ; b]: μ = (1/(b − a)) × ∫ₐᵇ f(x) dx. Si calcola l’integrale, poi si divide per la lunghezza dell’intervallo.', 'Il tuo integrale si è scordato di dividere per la lunghezza!', 'La media non è il valore in fondo all’intervallo.'),
      err('Valor médio em [a ; b]: μ = (1/(b − a)) × ∫ₐᵇ f(x) dx. Calcula-se o integral e depois divide-se pelo comprimento do intervalo.', 'O teu integral esqueceu-se de dividir pelo comprimento!', 'A média não é o valor no fim do intervalo.')),
    'ln-compose':L6(
      err('(ln u)′ = u′/u : on n’oublie pas la dérivée u′ au numérateur.', 'Le u′ est resté sur le quai !', 'ln ne se dérive pas en ln : c’est 1/u, multiplié par u′.'),
      err('(ln u)′ = u′/u: do not forget the derivative u′ on top.', 'The u′ got left on the platform!', 'ln does not differentiate into ln: it is 1/u, times u′.'),
      err('(ln u)′ = u′/u: no olvides la derivada u′ en el numerador.', '¡La u′ se quedó en el andén!', 'ln no se deriva en ln: es 1/u, multiplicado por u′.'),
      err('(ln u)′ = u′/u: Vergiss die Ableitung u′ im Zähler nicht.', 'Das u′ ist am Bahnsteig geblieben!', 'ln wird nicht zu ln abgeleitet: Es ist 1/u, mal u′.'),
      err('(ln u)′ = u′/u: non dimenticare la derivata u′ al numeratore.', 'La u′ è rimasta sul binario!', 'ln non si deriva in ln: è 1/u, moltiplicato per u′.'),
      err('(ln u)′ = u′/u: não te esqueças da derivada u′ no numerador.', 'O u′ ficou no cais!', 'ln não se deriva em ln: é 1/u, vezes u′.')),
    'ln-produit':L6(
      err('x ln(x) est un produit : (uv)′ = u′v + uv′, avec (ln x)′ = 1/x ; le terme x × 1/x donne 1.', 'Tu as dérivé chaque morceau dans son coin : c’est un produit !', 'La moitié de la formule du produit s’est perdue.'),
      err('x ln(x) is a product: (uv)′ = u′v + uv′, with (ln x)′ = 1/x; the term x × 1/x gives 1.', 'You differentiated each piece in its own corner: it is a product!', 'Half of the product rule went missing.'),
      err('x ln(x) es un producto: (uv)′ = u′v + uv′, con (ln x)′ = 1/x; el término x × 1/x da 1.', '¡Derivaste cada trozo por su lado: es un producto!', 'Se perdió la mitad de la fórmula del producto.'),
      err('x ln(x) ist ein Produkt: (uv)′ = u′v + uv′, mit (ln x)′ = 1/x; der Term x × 1/x ergibt 1.', 'Du hast jedes Stück für sich abgeleitet: Es ist ein Produkt!', 'Die halbe Produktregel ist verloren gegangen.'),
      err('x ln(x) è un prodotto: (uv)′ = u′v + uv′, con (ln x)′ = 1/x; il termine x × 1/x dà 1.', 'Hai derivato ogni pezzo per conto suo: è un prodotto!', 'Metà della regola del prodotto si è persa.'),
      err('x ln(x) é um produto: (uv)′ = u′v + uv′, com (ln x)′ = 1/x; o termo x × 1/x dá 1.', 'Derivaste cada pedaço no seu canto: é um produto!', 'Metade da regra do produto perdeu-se.')),
    'kuplet':L6(
      err('Avec répétition et ordre : k-uplets, nᵏ possibilités. Sans répétition : arrangements n!/(n − k)!. Sans ordre : combinaisons.', 'Ton code a interdit les doublons, alors que 0000 est permis !', 'Chaque chiffre a 10 choix : on multiplie, on n’additionne pas.'),
      err('With repetition and order: k-tuples, nᵏ possibilities. Without repetition: arrangements n!/(n − k)!. Without order: combinations.', 'Your code banned repeats, yet 0000 is allowed!', 'Each digit has 10 choices: multiply, do not add.'),
      err('Con repetición y orden: k-tuplas, nᵏ posibilidades. Sin repetición: variaciones n!/(n − k)!. Sin orden: combinaciones.', '¡Tu código prohibió las repeticiones, y 0000 está permitido!', 'Cada cifra tiene 10 opciones: se multiplica, no se suma.'),
      err('Mit Wiederholung und Reihenfolge: k-Tupel, nᵏ Möglichkeiten. Ohne Wiederholung: Variationen n!/(n − k)!. Ohne Reihenfolge: Kombinationen.', 'Dein Code hat Wiederholungen verboten, dabei ist 0000 erlaubt!', 'Jede Ziffer hat 10 Möglichkeiten: multiplizieren, nicht addieren.'),
      err('Con ripetizione e ordine: k-uple, nᵏ possibilità. Senza ripetizione: disposizioni n!/(n − k)!. Senza ordine: combinazioni.', 'Il tuo codice ha vietato le ripetizioni, eppure 0000 è ammesso!', 'Ogni cifra ha 10 scelte: si moltiplica, non si somma.'),
      err('Com repetição e ordem: k-uplos, nᵏ possibilidades. Sem repetição: arranjos n!/(n − k)!. Sem ordem: combinações.', 'O teu código proibiu repetições, e 0000 é permitido!', 'Cada algarismo tem 10 escolhas: multiplica-se, não se soma.')),
    'permutation':L6(
      err('Ranger n objets distincts : n choix, puis n − 1, puis n − 2… soit n! = n × (n − 1) × … × 1.', 'Tes livres ont été rangés en vrac !', 'Chaque livre placé laisse une place de moins : la factorielle était là.'),
      err('Arranging n distinct objects: n choices, then n − 1, then n − 2… so n! = n × (n − 1) × … × 1.', 'Your books got shelved any old how!', 'Each book placed leaves one spot fewer: the factorial was right there.'),
      err('Colocar n objetos distintos: n opciones, luego n − 1, luego n − 2… o sea n! = n × (n − 1) × … × 1.', '¡Tus libros se colocaron a lo loco!', 'Cada libro colocado deja un hueco menos: el factorial estaba ahí.'),
      err('n verschiedene Objekte anordnen: n Möglichkeiten, dann n − 1, dann n − 2… also n! = n × (n − 1) × … × 1.', 'Deine Bücher wurden kreuz und quer einsortiert!', 'Jedes eingestellte Buch lässt einen Platz weniger: Die Fakultät lag auf der Hand.'),
      err('Sistemare n oggetti distinti: n scelte, poi n − 1, poi n − 2… cioè n! = n × (n − 1) × … × 1.', 'I tuoi libri sono finiti alla rinfusa!', 'Ogni libro sistemato lascia un posto in meno: il fattoriale era lì.'),
      err('Arrumar n objetos distintos: n escolhas, depois n − 1, depois n − 2… ou seja n! = n × (n − 1) × … × 1.', 'Os teus livros ficaram arrumados ao calhas!', 'Cada livro arrumado deixa um lugar a menos: o fatorial estava ali.')),
    'arrangement':L6(
      err('Podium : l’ordre compte et un coureur ne monte qu’une fois : n × (n − 1) × (n − 2). Les combinaisons, elles, ignorent l’ordre.', 'Ton podium a oublié qui est premier !', 'Un coureur ne peut pas être 1er, 2e et 3e en même temps.'),
      err('Podium: order matters and a runner can only stand once: n × (n − 1) × (n − 2). Combinations ignore order.', 'Your podium forgot who came first!', 'A runner cannot be 1st, 2nd and 3rd at the same time.'),
      err('Podio: el orden cuenta y un corredor solo sube una vez: n × (n − 1) × (n − 2). Las combinaciones no tienen en cuenta el orden.', '¡Tu podio olvidó quién quedó primero!', 'Un corredor no puede ser 1.º, 2.º y 3.º a la vez.'),
      err('Siegerpodest: Reihenfolge zählt, und ein Läufer steht nur einmal oben: n × (n − 1) × (n − 2). Kombinationen beachten keine Reihenfolge.', 'Dein Podest hat vergessen, wer Erster ist!', 'Ein Läufer kann nicht gleichzeitig 1., 2. und 3. sein.'),
      err('Podio: l’ordine conta e un corridore sale una volta sola: n × (n − 1) × (n − 2). Le combinazioni ignorano l’ordine.', 'Il tuo podio ha dimenticato chi è arrivato primo!', 'Un corridore non può essere 1º, 2º e 3º insieme.'),
      err('Pódio: a ordem conta e um corredor só sobe uma vez: n × (n − 1) × (n − 2). As combinações ignoram a ordem.', 'O teu pódio esqueceu-se de quem ficou em primeiro!', 'Um corredor não pode ser 1.º, 2.º e 3.º ao mesmo tempo.'))
  };

  const chapitres = {
    'Tle':[
      ['T-suites-comparaison', 'Suites', 'Suites : gendarmes, comparaison, convergence monotone', 'Sequences: squeeze, comparison, monotone convergence', 'Sucesiones: sándwich, comparación, convergencia monótona', 'Folgen: Einschließung, Vergleich, monotone Konvergenz', 'Successioni: carabinieri, confronto, convergenza monotona', 'Sucessões: enquadramento, comparação, convergência monótona'],
      ['T-ln-derivee', 'Analyse', 'Dériver avec ln : ln(u) et x ln(x)', 'Differentiating with ln: ln(u) and x ln(x)', 'Derivar con ln: ln(u) y x ln(x)', 'Ableiten mit ln: ln(u) und x ln(x)', 'Derivare con ln: ln(u) e x ln(x)', 'Derivar com ln: ln(u) e x ln(x)'],
      ['T-kuplets', 'Combinatoire', 'k-uplets, permutations, arrangements', 'k-tuples, permutations, arrangements', 'k-tuplas, permutaciones, variaciones', 'k-Tupel, Permutationen, Variationen', 'k-uple, permutazioni, disposizioni', 'k-uplos, permutações, arranjos'],
      ['T-orthogonalite', 'Géométrie', 'Orthogonalité et normes dans l’espace', 'Orthogonality and magnitudes in space', 'Ortogonalidad y normas en el espacio', 'Orthogonalität und Beträge im Raum', 'Ortogonalità e norme nello spazio', 'Ortogonalidade e normas no espaço'],
      ['T-plan-cartesien', 'Géométrie', 'Équation cartésienne d’un plan', 'Cartesian equation of a plane', 'Ecuación cartesiana de un plano', 'Koordinatengleichung einer Ebene', 'Equazione cartesiana di un piano', 'Equação cartesiana de um plano'],
      ['T-valeur-moyenne', 'Analyse', 'Valeur moyenne d’une fonction', 'Mean value of a function', 'Valor medio de una función', 'Mittelwert einer Funktion', 'Valore medio di una funzione', 'Valor médio de uma função']]
  };
  M.ajouter({ G, erreurs, chapitres });
})();
