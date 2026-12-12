// Ami des mots — v14.01 : ENCORE PLUS DE MATHS DE CE1 ET DE CE2.
// CE1 : compter la monnaie (billets et pièces), les suites de nombres (de 2 en 2, de 5 en 5, de 10 en 10, de 100 en 100, à l’envers),
// le calcul en ligne (ajouter ou enlever des dizaines, des unités). CE2 : le calcul mental (× 10, × 100, compléments à 1 000, doubles et
// moitiés de grands nombres), la longueur d’une ligne brisée et le tour d’une figure, les contenances (L, dL, cL).
// Corrections CALCULÉES, explications pas à pas, vannes par erreur classique, 6 langues.
(function(){
  'use strict';
  const M = window.MATHS; if(!M || !M.ajouter || !M.primaire || !M.PROGRAMME || !M.PROGRAMME.niveaux.CE1) return;
  const { Q, E, C, nb } = M.outils, { uniq, T6 } = M.primaire;
  const t = M.tx({
    // Monnaie
    argQ:T6('Tu as {liste}. Combien d’argent as-tu ?', 'You have {liste}. How much money do you have?', 'Tienes {liste}. ¿Cuánto dinero tienes?', 'Du hast {liste}. Wie viel Geld hast du?', 'Hai {liste}. Quanti soldi hai?', 'Tens {liste}. Quanto dinheiro tens?'),
    argB:T6('{n} billet(s) de {v} €', '{n} note(s) of {v} €', '{n} billete(s) de {v} €', '{n} Schein(e) zu {v} €', '{n} banconota/e da {v} €', '{n} nota(s) de {v} €'),
    argP:T6('{n} pièce(s) de {v} €', '{n} coin(s) of {v} €', '{n} moneda(s) de {v} €', '{n} Münze(n) zu {v} €', '{n} moneta/e da {v} €', '{n} moeda(s) de {v} €'),
    et:T6(' et ', ' and ', ' y ', ' und ', ' e ', ' e '),
    argE:T6('On compte chaque sorte, puis on ajoute : {calc} = {r} €.', 'Count each kind, then add: {calc} = {r} €.', 'Se cuenta cada tipo y luego se suma: {calc} = {r} €.', 'Zähle jede Sorte und addiere dann: {calc} = {r} €.', 'Si conta ogni tipo, poi si somma: {calc} = {r} €.', 'Conta-se cada tipo e depois soma-se: {calc} = {r} €.'),
    // Suites
    suiQ:T6('Continue la suite : {s}, …', 'Continue the sequence: {s}, …', 'Continúa la serie: {s}, …', 'Setze die Folge fort: {s}, …', 'Continua la sequenza: {s}, …', 'Continua a sequência: {s}, …'),
    suiE:T6('On {sens} de {p} en {p} : {d} {op} {p} = {r}.', 'The sequence {sens} in steps of {p}: {d} {op} {p} = {r}.', 'Se {sens} de {p} en {p}: {d} {op} {p} = {r}.', 'Die Folge {sens} in {p}er-Schritten: {d} {op} {p} = {r}.', 'Si {sens} di {p} in {p}: {d} {op} {p} = {r}.', '{sens} de {p} em {p}: {d} {op} {p} = {r}.'),
    monte:T6('avance', 'goes up', 'avanza', 'steigt', 'va avanti', 'Avança-se'), descend:T6('recule', 'goes down', 'retrocede', 'fällt', 'va indietro', 'Recua-se'),
    // Calcul en ligne
    ligQ:T6('Calcule dans ta tête : {a} {op} {b}', 'Work out in your head: {a} {op} {b}', 'Calcula mentalmente: {a} {op} {b}', 'Rechne im Kopf: {a} {op} {b}', 'Calcola a mente: {a} {op} {b}', 'Calcula de cabeça: {a} {op} {b}'),
    ligE10:T6('On {v} seulement des dizaines : le chiffre des dizaines change, les unités restent. {a} {op} {b} = {r}.', 'Only tens are {v2}: the tens digit changes, the ones stay. {a} {op} {b} = {r}.', 'Solo se {v} decenas: cambia la cifra de las decenas, las unidades se quedan. {a} {op} {b} = {r}.', 'Es werden nur Zehner {v2}: Die Zehnerziffer ändert sich, die Einer bleiben. {a} {op} {b} = {r}.', 'Si {v} solo decine: cambia la cifra delle decine, le unità restano. {a} {op} {b} = {r}.', 'Só se {v} dezenas: muda o algarismo das dezenas, as unidades ficam. {a} {op} {b} = {r}.'),
    ligE1:T6('On passe par la dizaine : {a} {op} {x} = {d}, puis {d} {op} {y} = {r}.', 'Go through the ten: {a} {op} {x} = {d}, then {d} {op} {y} = {r}.', 'Se pasa por la decena: {a} {op} {x} = {d}, luego {d} {op} {y} = {r}.', 'Über den Zehner: {a} {op} {x} = {d}, dann {d} {op} {y} = {r}.', 'Si passa per la decina: {a} {op} {x} = {d}, poi {d} {op} {y} = {r}.', 'Passa-se pela dezena: {a} {op} {x} = {d}, depois {d} {op} {y} = {r}.'),
    ajoute:T6('ajoute', 'added', 'suman', 'addiert', 'aggiungono', 'somam'), enleve:T6('enlève', 'taken away', 'restan', 'abgezogen', 'tolgono', 'tiram'),
    // Calcul mental de CE2
    mulQ:T6('Calcule dans ta tête : {a} × {b}', 'Work out in your head: {a} × {b}', 'Calcula mentalmente: {a} × {b}', 'Rechne im Kopf: {a} × {b}', 'Calcola a mente: {a} × {b}', 'Calcula de cabeça: {a} × {b}'),
    mulE:T6('Multiplier par {b}, c’est écrire {z} zéro(s) à droite du nombre : {a} × {b} = {r}.', 'Multiplying by {b} means writing {z} zero(s) on the right: {a} × {b} = {r}.', 'Multiplicar por {b} es escribir {z} cero(s) a la derecha: {a} × {b} = {r}.', 'Mal {b} heißt {z} Null(en) rechts anhängen: {a} × {b} = {r}.', 'Moltiplicare per {b} è scrivere {z} zero/i a destra: {a} × {b} = {r}.', 'Multiplicar por {b} é escrever {z} zero(s) à direita: {a} × {b} = {r}.'),
    c1000Q:T6('Combien faut-il ajouter à {n} pour obtenir 1 000 ?', 'What must you add to {n} to make 1,000?', '¿Cuánto hay que sumar a {n} para obtener 1000?', 'Wie viel fehlt von {n} bis 1000?', 'Quanto bisogna aggiungere a {n} per ottenere 1000?', 'Quanto é preciso somar a {n} para obter 1000?'),
    c1000E:T6('On complète d’abord jusqu’à la centaine suivante ({c}), puis jusqu’à 1 000 : {x} + {y} = {r}. Vérification : {n} + {r} = 1 000.', 'First go up to the next hundred ({c}), then to 1,000: {x} + {y} = {r}. Check: {n} + {r} = 1,000.', 'Primero se completa hasta la centena siguiente ({c}) y luego hasta 1000: {x} + {y} = {r}. Comprobación: {n} + {r} = 1000.', 'Erst bis zum nächsten Hunderter ({c}), dann bis 1000: {x} + {y} = {r}. Probe: {n} + {r} = 1000.', 'Prima fino alla centinaia successiva ({c}), poi fino a 1000: {x} + {y} = {r}. Verifica: {n} + {r} = 1000.', 'Primeiro até à centena seguinte ({c}), depois até 1000: {x} + {y} = {r}. Verificação: {n} + {r} = 1000.'),
    dblQ:T6('Quel est le double de {n} ?', 'What is double {n}?', '¿Cuál es el doble de {n}?', 'Was ist das Doppelte von {n}?', 'Qual è il doppio di {n}?', 'Qual é o dobro de {n}?'),
    dblE:T6('On double les centaines puis le reste : double de {c} = {c2}, double de {u} = {u2}, et {c2} + {u2} = {r}.', 'Double the hundreds, then the rest: double {c} = {c2}, double {u} = {u2}, and {c2} + {u2} = {r}.', 'Se dobla las centenas y luego el resto: doble de {c} = {c2}, doble de {u} = {u2}, y {c2} + {u2} = {r}.', 'Erst die Hunderter verdoppeln, dann den Rest: {c} → {c2}, {u} → {u2}, und {c2} + {u2} = {r}.', 'Si raddoppiano le centinaia, poi il resto: doppio di {c} = {c2}, doppio di {u} = {u2}, e {c2} + {u2} = {r}.', 'Dobram-se as centenas e depois o resto: dobro de {c} = {c2}, dobro de {u} = {u2}, e {c2} + {u2} = {r}.'),
    mtQ:T6('Quelle est la moitié de {n} ?', 'What is half of {n}?', '¿Cuál es la mitad de {n}?', 'Was ist die Hälfte von {n}?', 'Qual è la metà di {n}?', 'Qual é a metade de {n}?'),
    mtE:T6('On partage en deux : moitié de {c} = {c2}, moitié de {u} = {u2}, et {c2} + {u2} = {r}. Vérification : {r} + {r} = {n}.', 'Split in two: half of {c} = {c2}, half of {u} = {u2}, and {c2} + {u2} = {r}. Check: {r} + {r} = {n}.', 'Se reparte en dos: mitad de {c} = {c2}, mitad de {u} = {u2}, y {c2} + {u2} = {r}. Comprobación: {r} + {r} = {n}.', 'In zwei teilen: Hälfte von {c} = {c2}, Hälfte von {u} = {u2}, und {c2} + {u2} = {r}. Probe: {r} + {r} = {n}.', 'Si divide in due: metà di {c} = {c2}, metà di {u} = {u2}, e {c2} + {u2} = {r}. Verifica: {r} + {r} = {n}.', 'Reparte-se em dois: metade de {c} = {c2}, metade de {u} = {u2}, e {c2} + {u2} = {r}. Verificação: {r} + {r} = {n}.'),
    // Longueurs
    lbQ:T6('Une ligne brisée est faite de segments de {l} cm. Quelle est sa longueur totale ?', 'A broken line is made of segments of {l} cm. What is its total length?', 'Una línea quebrada tiene segmentos de {l} cm. ¿Cuál es su longitud total?', 'Ein Streckenzug besteht aus Strecken von {l} cm. Wie lang ist er insgesamt?', 'Una linea spezzata è fatta di segmenti di {l} cm. Qual è la sua lunghezza totale?', 'Uma linha quebrada tem segmentos de {l} cm. Qual é o seu comprimento total?'),
    lbE:T6('On ajoute les longueurs de tous les segments : {l} = {r} cm.', 'Add the lengths of all the segments: {l} = {r} cm.', 'Se suman las longitudes de todos los segmentos: {l} = {r} cm.', 'Addiere die Längen aller Strecken: {l} = {r} cm.', 'Si sommano le lunghezze di tutti i segmenti: {l} = {r} cm.', 'Somam-se os comprimentos de todos os segmentos: {l} = {r} cm.'),
    carQ:T6('Un carré a des côtés de {c} cm. Quelle est la longueur de son tour (son périmètre) ?', 'A square has sides of {c} cm. How long is the way round it (its perimeter)?', 'Un cuadrado tiene lados de {c} cm. ¿Cuánto mide su contorno (su perímetro)?', 'Ein Quadrat hat Seiten von {c} cm. Wie lang ist sein Umfang?', 'Un quadrato ha lati di {c} cm. Quanto misura il suo contorno (il perimetro)?', 'Um quadrado tem lados de {c} cm. Quanto mede a sua volta (o perímetro)?'),
    carE:T6('Le carré a 4 côtés égaux : {c} + {c} + {c} + {c} = 4 × {c} = {r} cm.', 'A square has 4 equal sides: {c} + {c} + {c} + {c} = 4 × {c} = {r} cm.', 'El cuadrado tiene 4 lados iguales: {c} + {c} + {c} + {c} = 4 × {c} = {r} cm.', 'Ein Quadrat hat 4 gleiche Seiten: {c} + {c} + {c} + {c} = 4 × {c} = {r} cm.', 'Il quadrato ha 4 lati uguali: {c} + {c} + {c} + {c} = 4 × {c} = {r} cm.', 'O quadrado tem 4 lados iguais: {c} + {c} + {c} + {c} = 4 × {c} = {r} cm.'),
    recQ:T6('Un rectangle mesure {a} cm de long et {b} cm de large. Quelle est la longueur de son tour ?', 'A rectangle is {a} cm long and {b} cm wide. How long is the way round it?', 'Un rectángulo mide {a} cm de largo y {b} cm de ancho. ¿Cuánto mide su contorno?', 'Ein Rechteck ist {a} cm lang und {b} cm breit. Wie lang ist sein Umfang?', 'Un rettangolo è lungo {a} cm e largo {b} cm. Quanto misura il suo contorno?', 'Um retângulo mede {a} cm de comprimento e {b} cm de largura. Quanto mede a sua volta?'),
    recE:T6('On fait le tour : {a} + {b} + {a} + {b} = {r} cm (deux longueurs et deux largeurs).', 'Go all the way round: {a} + {b} + {a} + {b} = {r} cm (two lengths and two widths).', 'Se da la vuelta: {a} + {b} + {a} + {b} = {r} cm (dos largos y dos anchos).', 'Einmal herum: {a} + {b} + {a} + {b} = {r} cm (zwei Längen und zwei Breiten).', 'Si fa il giro: {a} + {b} + {a} + {b} = {r} cm (due lunghezze e due larghezze).', 'Dá-se a volta: {a} + {b} + {a} + {b} = {r} cm (dois comprimentos e duas larguras).'),
    // Contenances
    lQ:T6('Combien de {u} y a-t-il dans {n} L ?', 'How many {u} are there in {n} L?', '¿Cuántos {u} hay en {n} L?', 'Wie viele {u} sind {n} L?', 'Quanti {u} ci sono in {n} L?', 'Quantos {u} há em {n} L?'),
    lE:T6('1 L = {f} {u}, donc {n} L = {n} × {f} = {r} {u}.', '1 L = {f} {u}, so {n} L = {n} × {f} = {r} {u}.', '1 L = {f} {u}, así que {n} L = {n} × {f} = {r} {u}.', '1 L = {f} {u}, also {n} L = {n} × {f} = {r} {u}.', '1 L = {f} {u}, quindi {n} L = {n} × {f} = {r} {u}.', '1 L = {f} {u}, logo {n} L = {n} × {f} = {r} {u}.'),
    verQ:T6('Une bouteille de {n} L sert à remplir des verres de {v} cL. Combien de verres peut-on remplir ?', 'A {n} L bottle fills glasses of {v} cL. How many glasses can you fill?', 'Una botella de {n} L sirve para llenar vasos de {v} cL. ¿Cuántos vasos se pueden llenar?', 'Mit einer {n}-L-Flasche füllt man Gläser zu {v} cL. Wie viele Gläser kann man füllen?', 'Una bottiglia da {n} L riempie bicchieri da {v} cL. Quanti bicchieri si possono riempire?', 'Uma garrafa de {n} L enche copos de {v} cL. Quantos copos se podem encher?'),
    verE:T6('{n} L = {c} cL, et {c} ÷ {v} = {r} : on remplit {r} verres.', '{n} L = {c} cL, and {c} ÷ {v} = {r}: you fill {r} glasses.', '{n} L = {c} cL, y {c} ÷ {v} = {r}: se llenan {r} vasos.', '{n} L = {c} cL, und {c} : {v} = {r}: Man füllt {r} Gläser.', '{n} L = {c} cL, e {c} ÷ {v} = {r}: si riempiono {r} bicchieri.', '{n} L = {c} cL, e {c} ÷ {v} = {r}: enchem-se {r} copos.')
  });
  const G = {};
  // ═════════ CE1 : compter la monnaie ═════════
  G['CE1-monnaie'] = r => {
    const sortes = [[20, 'B'], [10, 'B'], [5, 'B'], [2, 'P'], [1, 'P']].filter(() => r() < .75).slice(0, 3);
    if(sortes.length < 2) sortes.splice(0, sortes.length, [10, 'B'], [2, 'P']);
    const l = sortes.map(([v, k]) => [v, k, E(r, 1, 4)]), total = l.reduce((s, [v, , n]) => s + v * n, 0);
    const liste = l.map(([v, k, n]) => t(k === 'B' ? 'argB' : 'argP', { n, v })).join(t('et')), nbPieces = l.reduce((s, x) => s + x[2], 0), somVal = l.reduce((s, x) => s + x[0], 0);
    const calc = l.map(([v, , n]) => n + ' × ' + v).join(' + ');
    return Q(t('argQ', { liste }), total + ' €', uniq(total + ' €', [[nbPieces + ' €', 'cm-operation'], [somVal + ' €', 'cm-operation'], [(total + l[0][0]) + ' €', 'cm-calcul'], [(total - l[l.length - 1][0]) + ' €', 'cm-calcul']]), t('argE', { calc, r:total }));
  };
  // ═════════ CE1 : suites de nombres ═════════
  G['CE1-suites'] = r => {
    const p = C(r, [2, 5, 10, 100, 3, 4]), monte = r() < .7, d0 = p === 100 ? E(r, 1, 6) * 100 + E(r, 0, 9) * 10 : E(r, 10, 300 - 5 * p);
    const s = [0, 1, 2, 3].map(i => monte ? d0 + i * p : d0 + 4 * p - i * p), d = s[3], res = monte ? d + p : d - p;
    return Q(t('suiQ', { s:s.map(nb).join(', ') }), nb(res), uniq(nb(res), [[nb(monte ? d + 1 : d - 1), 'cm-suite'], [nb(monte ? d - p : d + p), 'cm-suite'], [nb(monte ? d + 2 * p : d - 2 * p), 'cm-suite'], [nb(monte ? d + 10 : d - 10), 'cm-suite']]),
      t('suiE', { sens:t(monte ? 'monte' : 'descend'), p, d:nb(d), op:monte ? '+' : '−', r:nb(res) }));
  };
  // ═════════ CE1 : calcul en ligne ═════════
  G['CE1-calcul-ligne'] = r => {
    const plus = r() < .5, k = r() < .5;
    if(k){ const a = E(r, 21, 79), b = E(r, 1, plus ? Math.floor((99 - a) / 10) || 1 : Math.floor(a / 10)) * 10, res = plus ? a + b : a - b;
      if(res < 1 || res > 99) return G['CE1-calcul-ligne'](r);
      return Q(t('ligQ', { a, op:plus ? '+' : '−', b }), String(res), uniq(String(res), [[String(plus ? a + b / 10 : a - b / 10), 'cm-rang'], [String(plus ? res + 10 : res - 10), 'cm-calcul'], [String(plus ? a - b : a + b), 'cm-operation']]),
        t('ligE10', { v:t(plus ? 'ajoute' : 'enleve'), v2:t(plus ? 'ajoute' : 'enleve'), a, op:plus ? '+' : '−', b, r:res })); }
    // passer la dizaine : 47 + 8, 52 − 7
    let a, b; do{ a = E(r, 12, 88); b = E(r, 3, 9); }while(plus ? a % 10 + b <= 10 : a % 10 >= b || a % 10 === 0);
    const res = plus ? a + b : a - b, x = plus ? 10 - a % 10 : a % 10, y = b - x, d = plus ? a + x : a - x;
    return Q(t('ligQ', { a, op:plus ? '+' : '−', b }), String(res), uniq(String(res), [[String(plus ? res - 10 : res + 10), 'cm-retenue'], [String(plus ? res + 1 : res - 1), 'cm-calcul'], [String(plus ? a - b : a + b), 'cm-operation']]),
      t('ligE1', { a, op:plus ? '+' : '−', x, d, y, r:res }));
  };
  // ═════════ CE2 : calcul mental ═════════
  G['CE2-calcul-mental'] = r => {
    const k = E(r, 0, 3);
    if(k === 0){ const a = E(r, 3, 99), z = E(r, 1, 2), b = 10 ** z, res = a * b;
      return Q(t('mulQ', { a, b }), nb(res), uniq(nb(res), [[nb(a * b * 10), 'cm-zeros'], [nb(z === 2 ? a * 10 : a * 100), 'cm-zeros'], [nb(a + b), 'cm-operation']]), t('mulE', { a, b, z, r:nb(res) })); }
    if(k === 1){ const n = E(r, 1, 9) * 100 + E(r, 1, 9) * 10, c = Math.ceil(n / 100) * 100 === n ? n + 100 : Math.ceil(n / 100) * 100, x = c - n, y = 1000 - c, res = 1000 - n;
      return Q(t('c1000Q', { n:nb(n) }), nb(res), uniq(nb(res), [[nb(res + 100), 'cm-complement'], [nb(res + 10), 'cm-complement'], [nb(1000 + n), 'cm-operation']]),
        t('c1000E', { n:nb(n), c:nb(c), x, y:nb(y), r:nb(res) })); }
    if(k === 2){ const c = E(r, 1, 4) * 100, u = E(r, 1, 4) * 10 + E(r, 0, 4), n = c + u, res = 2 * n;
      return Q(t('dblQ', { n }), nb(res), uniq(nb(res), [[nb(n + 2), 'cm-double'], [nb(2 * c + u), 'cm-double'], [nb(n / 2 | 0), 'cm-double']]), t('dblE', { n, c, u, c2:2 * c, u2:2 * u, r:nb(res) })); }
    const c = E(r, 1, 4) * 200, u = E(r, 1, 4) * 20 + E(r, 0, 4) * 2, n = c + u, res = n / 2;
    return Q(t('mtQ', { n }), nb(res), uniq(nb(res), [[nb(n * 2), 'cm-double'], [nb(c / 2 + u), 'cm-double'], [nb(res + 10), 'cm-calcul']]), t('mtE', { n:nb(n), c, u, c2:c / 2, u2:u / 2, r:nb(res) }));
  };
  // ═════════ CE2 : longueurs — ligne brisée, tour d’un carré, d’un rectangle ═════════
  G['CE2-longueurs'] = r => {
    const k = E(r, 0, 2);
    if(k === 0){ const l = Array.from({ length:E(r, 3, 5) }, () => E(r, 2, 15)), res = l.reduce((a, b) => a + b, 0);
      return Q(t('lbQ', { l:l.join(' cm, ') }), res + ' cm', uniq(res + ' cm', [[(res - l[l.length - 1]) + ' cm', 'cm-calcul'], [(res + 10) + ' cm', 'cm-calcul'], [Math.max(...l) + ' cm', 'cm-operation']]), t('lbE', { l:l.join(' + '), r:res })); }
    if(k === 1){ const c = E(r, 3, 25), res = 4 * c;
      return Q(t('carQ', { c }), res + ' cm', uniq(res + ' cm', [[2 * c + ' cm', 'cm-perimetre-moitie'], [c * c + ' cm', 'cm-perimetre-aire'], [3 * c + ' cm', 'cm-calcul']]), t('carE', { c, r:res })); }
    const a = E(r, 6, 30), b = E(r, 2, a - 1), res = 2 * (a + b);
    return Q(t('recQ', { a, b }), res + ' cm', uniq(res + ' cm', [[(a + b) + ' cm', 'cm-perimetre-moitie'], [a * b + ' cm', 'cm-perimetre-aire'], [(2 * a + b) + ' cm', 'cm-calcul']]), t('recE', { a, b, r:res }));
  };
  // ═════════ CE2 : contenances (L, dL, cL) ═════════
  G['CE2-contenances'] = r => {
    if(r() < .6){ const dl = r() < .5, n = E(r, 2, 19), f = dl ? 10 : 100, u = dl ? 'dL' : 'cL', res = n * f;
      return Q(t('lQ', { u, n }), res + ' ' + u, uniq(res + ' ' + u, [[n * (dl ? 100 : 10) + ' ' + u, 'cm-conversion'], [n * 1000 + ' ' + u, 'cm-conversion'], [(n + f) + ' ' + u, 'cm-operation']]), t('lE', { f, u, n, r:res })); }
    const n = E(r, 1, 3), v = C(r, [10, 20, 25, 50]), c = n * 100, res = c / v;
    return Q(t('verQ', { n, v }), String(res), uniq(String(res), [[String(n * v), 'cm-operation'], [String(Math.round(n * 10 / v) || res + 1), 'cm-conversion'], [String(res + 2), 'cm-calcul']]), t('verE', { n, c, v, r:res }));
  };
  const chapitres = {
    CE1:[['CE1-monnaie', 'Grandeurs', 'Compter la monnaie : billets et pièces', 'Counting money: notes and coins', 'Contar el dinero: billetes y monedas', 'Geld zählen: Scheine und Münzen', 'Contare i soldi: banconote e monete', 'Contar o dinheiro: notas e moedas'],
      ['CE1-suites', 'Nombres', 'Les suites de nombres', 'Number sequences', 'Las series de números', 'Zahlenfolgen', 'Le sequenze di numeri', 'As sequências de números'],
      ['CE1-calcul-ligne', 'Calcul', 'Le calcul en ligne : dizaines et passage de la dizaine', 'Mental calculation: tens and bridging ten', 'El cálculo en línea: decenas y paso de la decena', 'Rechnen im Kopf: Zehner und Zehnerübergang', 'Il calcolo in riga: decine e passaggio della decina', 'O cálculo em linha: dezenas e passagem da dezena']],
    CE2:[['CE2-calcul-mental', 'Calcul', 'Calcul mental : × 10, × 100, compléments à 1 000, doubles et moitiés', 'Mental maths: × 10, × 100, bonds to 1,000, doubles and halves', 'Cálculo mental: × 10, × 100, complementos a 1000, dobles y mitades', 'Kopfrechnen: × 10, × 100, Ergänzen bis 1000, Verdoppeln und Halbieren', 'Calcolo mentale: × 10, × 100, complementi a 1000, doppi e metà', 'Cálculo mental: × 10, × 100, complementos para 1000, dobros e metades'],
      ['CE2-longueurs', 'Grandeurs', 'Longueurs : ligne brisée et tour d’une figure', 'Lengths: broken lines and the way round a shape', 'Longitudes: línea quebrada y contorno de una figura', 'Längen: Streckenzug und Umfang einer Figur', 'Lunghezze: linea spezzata e contorno di una figura', 'Comprimentos: linha quebrada e volta de uma figura'],
      ['CE2-contenances', 'Grandeurs', 'Les contenances : litres, décilitres, centilitres', 'Capacity: litres, decilitres, centilitres', 'La capacidad: litros, decilitros, centilitros', 'Hohlmaße: Liter, Deziliter, Zentiliter', 'Le capacità: litri, decilitri, centilitri', 'As capacidades: litros, decilitros, centilitros']]
  };
  M.ajouter({ G, chapitres });
})();
