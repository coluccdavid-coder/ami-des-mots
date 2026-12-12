// Ami des mots — v14.00 : NOUVEAUX CHAPITRES DE MATHS DE CE1 ET DE CE2 (cycle 2).
// Une table de multiplication par chapitre (CE1 : 2, 3, 4, 5, 10 ; CE2 : 6, 7, 8, 9), lire l’heure (CE1 : heures et demies ;
// CE2 : quarts et minutes), pair ou impair et comparer avec <, > ou = (CE1), encadrer entre deux dizaines ou deux centaines (CE2).
// Comme partout dans le coin maths : énoncés tirés au hasard, correction CALCULÉE, explication pas à pas, une vanne par erreur
// classique (elle taquine l’erreur, jamais l’élève), 6 langues. Les chapitres ciblés tirés des chapitres de CE sont dans js/maths-ce-chapitres.js.
(function(){
  'use strict';
  const M = window.MATHS; if(!M || !M.ajouter || !M.primaire || !M.PROGRAMME || !M.PROGRAMME.niveaux.CE1) return;
  const { Q, E, C, nb } = M.outils, { uniq, T6, L6 } = M.primaire;
  const t = M.tx({
    tabQ:T6('Calcule : {a} × {b}', 'Work out: {a} × {b}', 'Calcula: {a} × {b}', 'Rechne: {a} × {b}', 'Calcola: {a} × {b}', 'Calcula: {a} × {b}'),
    tabE:T6('Dans la table de {a} : {a} × {b} = {p}. On peut compter de {a} en {a} : {suite}.', 'In the {a} times table: {a} × {b} = {p}. Count in {a}s: {suite}.', 'En la tabla del {a}: {a} × {b} = {p}. Se cuenta de {a} en {a}: {suite}.', 'Im Einmaleins mit {a}: {a} × {b} = {p}. Zähle in {a}er-Schritten: {suite}.', 'Nella tabellina del {a}: {a} × {b} = {p}. Si conta di {a} in {a}: {suite}.', 'Na tabuada do {a}: {a} × {b} = {p}. Conta-se de {a} em {a}: {suite}.'),
    trouQ:T6('Complète : {a} × … = {p}', 'Fill in: {a} × … = {p}', 'Completa: {a} × … = {p}', 'Ergänze: {a} × … = {p}', 'Completa: {a} × … = {p}', 'Completa: {a} × … = {p}'),
    trouE:T6('On cherche combien de fois {a} dans {p} : {a} × {b} = {p}.', 'How many times does {a} go into {p}? {a} × {b} = {p}.', 'Se busca cuántas veces cabe {a} en {p}: {a} × {b} = {p}.', 'Wie oft passt {a} in {p}? {a} × {b} = {p}.', 'Quante volte sta {a} in {p}? {a} × {b} = {p}.', 'Quantas vezes cabe {a} em {p}? {a} × {b} = {p}.'),
    suiteQ:T6('Quel nombre continue la suite : {s}, … ?', 'Which number comes next: {s}, …?', '¿Qué número sigue la serie: {s}, …?', 'Welche Zahl setzt die Folge fort: {s}, …?', 'Quale numero continua la sequenza: {s}, …?', 'Que número continua a sequência: {s}, …?'),
    suiteE:T6('On avance de {a} en {a} : c’est la table de {a}. Après {d}, on trouve {d} + {a} = {r}.', 'It goes up in {a}s: the {a} times table. After {d} comes {d} + {a} = {r}.', 'Se avanza de {a} en {a}: es la tabla del {a}. Después de {d} viene {d} + {a} = {r}.', 'Es geht in {a}er-Schritten: das Einmaleins mit {a}. Nach {d} kommt {d} + {a} = {r}.', 'Si va avanti di {a} in {a}: è la tabellina del {a}. Dopo {d} viene {d} + {a} = {r}.', 'Avança-se de {a} em {a}: é a tabuada do {a}. Depois de {d} vem {d} + {a} = {r}.'),
    lotsQ:T6('{k} sachets de {a} billes : combien de billes en tout ?', '{k} bags of {a} marbles: how many marbles altogether?', '{k} bolsitas de {a} canicas: ¿cuántas canicas en total?', '{k} Beutel mit je {a} Murmeln: Wie viele Murmeln insgesamt?', '{k} sacchetti da {a} biglie: quante biglie in tutto?', '{k} saquinhos de {a} berlindes: quantos berlindes ao todo?'),
    lotsE:T6('{k} fois {a}, c’est {k} × {a} = {p}.', '{k} times {a} is {k} × {a} = {p}.', '{k} veces {a} es {k} × {a} = {p}.', '{k}-mal {a} ist {k} × {a} = {p}.', '{k} volte {a} fa {k} × {a} = {p}.', '{k} vezes {a} é {k} × {a} = {p}.'),
    // L’heure
    hQ:T6('La petite aiguille montre le {h} et la grande aiguille montre le {g}. Quelle heure est-il ?', 'The short hand points to {h} and the long hand points to {g}. What time is it?', 'La aguja pequeña señala el {h} y la grande señala el {g}. ¿Qué hora es?', 'Der kleine Zeiger zeigt auf die {h} und der große Zeiger auf die {g}. Wie spät ist es?', 'La lancetta corta indica il {h} e quella lunga indica il {g}. Che ore sono?', 'O ponteiro pequeno aponta para o {h} e o grande para o {g}. Que horas são?'),
    hQ2:T6('La petite aiguille est entre le {h} et le {h1}, et la grande aiguille montre le {g}. Quelle heure est-il ?', 'The short hand is between {h} and {h1}, and the long hand points to {g}. What time is it?', 'La aguja pequeña está entre el {h} y el {h1}, y la grande señala el {g}. ¿Qué hora es?', 'Der kleine Zeiger steht zwischen der {h} und der {h1}, der große Zeiger zeigt auf die {g}. Wie spät ist es?', 'La lancetta corta è tra il {h} e il {h1}, e quella lunga indica il {g}. Che ore sono?', 'O ponteiro pequeno está entre o {h} e o {h1}, e o grande aponta para o {g}. Que horas são?'),
    hE:T6('La petite aiguille donne les heures, la grande les minutes. La grande sur le {g}, c’est {m} minutes (on compte de 5 en 5 : {g} × 5 = {m}). Il est {r}.', 'The short hand shows the hours, the long hand the minutes. The long hand on {g} means {m} minutes (count in fives: {g} × 5 = {m}). It is {r}.', 'La aguja pequeña marca las horas y la grande los minutos. La grande en el {g} son {m} minutos (se cuenta de 5 en 5: {g} × 5 = {m}). Son las {r}.', 'Der kleine Zeiger zeigt die Stunden, der große die Minuten. Der große auf der {g} heißt {m} Minuten (in 5er-Schritten: {g} × 5 = {m}). Es ist {r}.', 'La lancetta corta indica le ore, quella lunga i minuti. La lunga sul {g} vuol dire {m} minuti (si conta di 5 in 5: {g} × 5 = {m}). Sono le {r}.', 'O ponteiro pequeno indica as horas, o grande os minutos. O grande no {g} são {m} minutos (conta-se de 5 em 5: {g} × 5 = {m}). São {r}.'),
    hE0:T6('La grande aiguille sur le 12, c’est « heure pile » : 0 minute. La petite aiguille sur le {h} : il est {r}.', 'The long hand on 12 means o’clock: 0 minutes. The short hand on {h}: it is {r}.', 'La aguja grande en el 12 indica la hora en punto: 0 minutos. La pequeña en el {h}: son las {r}.', 'Der große Zeiger auf der 12 zeigt die volle Stunde: 0 Minuten. Der kleine auf der {h}: Es ist {r}.', 'La lancetta lunga sul 12 indica l’ora esatta: 0 minuti. La corta sul {h}: sono le {r}.', 'O ponteiro grande no 12 indica a hora certa: 0 minutos. O pequeno no {h}: são {r}.'),
    hR:T6('{h} h {m}', '{h}:{m}', '{h}:{m}', '{h}:{m} Uhr', '{h}:{m}', '{h}h{m}'),
    hR0:T6('{h} h', '{h}:00', '{h}:00', '{h}:00 Uhr', '{h}:00', '{h}h00'),
    apresQ:T6('Il est {d}. Quelle heure sera-t-il dans {x} minutes ?', 'It is {d}. What time will it be in {x} minutes?', 'Son las {d}. ¿Qué hora será dentro de {x} minutos?', 'Es ist {d}. Wie spät ist es in {x} Minuten?', 'Sono le {d}. Che ore saranno tra {x} minuti?', 'São {d}. Que horas serão daqui a {x} minutos?'),
    apresE:T6('{m} + {x} = {s} minutes{plus}. Il sera {r}.', '{m} + {x} = {s} minutes{plus}. It will be {r}.', '{m} + {x} = {s} minutos{plus}. Serán las {r}.', '{m} + {x} = {s} Minuten{plus}. Es wird {r} sein.', '{m} + {x} = {s} minuti{plus}. Saranno le {r}.', '{m} + {x} = {s} minutos{plus}. Serão {r}.'),
    apresP:T6(' ; 60 minutes font 1 heure, on passe à l’heure suivante', '; 60 minutes make 1 hour, so move on to the next hour', '; 60 minutos son 1 hora, se pasa a la hora siguiente', '; 60 Minuten sind 1 Stunde, also zur nächsten Stunde', '; 60 minuti fanno 1 ora, si passa all’ora successiva', '; 60 minutos são 1 hora, passa-se à hora seguinte'),
    // Pair, impair, comparer, encadrer
    pairQ:T6('Le nombre {n} est-il pair ou impair ?', 'Is the number {n} even or odd?', '¿El número {n} es par o impar?', 'Ist die Zahl {n} gerade oder ungerade?', 'Il numero {n} è pari o dispari?', 'O número {n} é par ou ímpar?'),
    pairR:T6('pair|impair', 'even|odd', 'par|impar', 'gerade|ungerade', 'pari|dispari', 'par|ímpar'),
    pairE:T6('On regarde le chiffre des unités : {u}. Un nombre est pair s’il se termine par 0, 2, 4, 6 ou 8 (on peut le partager en deux parts égales) ; sinon il est impair. {n} est {r}.', 'Look at the ones digit: {u}. A number is even if it ends in 0, 2, 4, 6 or 8 (it can be shared into two equal parts); otherwise it is odd. {n} is {r}.', 'Se mira la cifra de las unidades: {u}. Un número es par si termina en 0, 2, 4, 6 u 8 (se puede repartir en dos partes iguales); si no, es impar. {n} es {r}.', 'Schau auf die Einerziffer: {u}. Eine Zahl ist gerade, wenn sie auf 0, 2, 4, 6 oder 8 endet (man kann sie in zwei gleiche Teile teilen); sonst ist sie ungerade. {n} ist {r}.', 'Si guarda la cifra delle unità: {u}. Un numero è pari se finisce con 0, 2, 4, 6 o 8 (si può dividere in due parti uguali); altrimenti è dispari. {n} è {r}.', 'Olha-se para o algarismo das unidades: {u}. Um número é par se termina em 0, 2, 4, 6 ou 8 (pode repartir-se em duas partes iguais); senão é ímpar. {n} é {r}.'),
    cmpQ:T6('Quel signe faut-il mettre ? {a} … {b}', 'Which sign goes here? {a} … {b}', '¿Qué signo hay que poner? {a} … {b}', 'Welches Zeichen gehört hierher? {a} … {b}', 'Quale segno bisogna mettere? {a} … {b}', 'Que sinal se deve pôr? {a} … {b}'),
    cmpE:T6('On compare d’abord les centaines, puis les dizaines, puis les unités : {a} {s} {b}. La pointe du signe montre toujours le plus petit nombre.', 'Compare the hundreds first, then the tens, then the ones: {a} {s} {b}. The point of the sign always faces the smaller number.', 'Se comparan primero las centenas, luego las decenas y luego las unidades: {a} {s} {b}. La punta del signo señala siempre el número menor.', 'Vergleiche zuerst die Hunderter, dann die Zehner, dann die Einer: {a} {s} {b}. Die Spitze des Zeichens zeigt immer auf die kleinere Zahl.', 'Si confrontano prima le centinaia, poi le decine, poi le unità: {a} {s} {b}. La punta del segno indica sempre il numero più piccolo.', 'Comparam-se primeiro as centenas, depois as dezenas e depois as unidades: {a} {s} {b}. A ponta do sinal aponta sempre para o número menor.'),
    encQ:T6('Entre quelles {u} se trouve {n} ?', 'Between which {u} is {n}?', '¿Entre qué {u} está {n}?', 'Zwischen welchen {u} liegt {n}?', 'Tra quali {u} si trova {n}?', 'Entre que {u} está {n}?'),
    encU:T6('dizaines|centaines', 'tens|hundreds', 'decenas|centenas', 'Zehnerzahlen|Hunderterzahlen', 'decine|centinaia', 'dezenas|centenas'),
    encR:T6('entre {a} et {b}', 'between {a} and {b}', 'entre {a} y {b}', 'zwischen {a} und {b}', 'tra {a} e {b}', 'entre {a} e {b}'),
    encE:T6('On garde les chiffres de gauche jusqu’au rang des {u} et on remplace la fin par des zéros : {a}. La {u1} suivante est {b}. Donc {a} < {n} < {b}.', 'Keep the digits on the left up to the {u} and put zeros after them: {a}. The next one is {b}. So {a} < {n} < {b}.', 'Se guardan las cifras de la izquierda hasta las {u} y se completa con ceros: {a}. La siguiente es {b}. Así que {a} < {n} < {b}.', 'Behalte die Ziffern links bis zu den {u} und ersetze den Rest durch Nullen: {a}. Die nächste ist {b}. Also {a} < {n} < {b}.', 'Si tengono le cifre a sinistra fino alle {u} e si mettono zeri dopo: {a}. La successiva è {b}. Quindi {a} < {n} < {b}.', 'Mantêm-se os algarismos da esquerda até às {u} e completa-se com zeros: {a}. A seguinte é {b}. Logo {a} < {n} < {b}.'),
    encU1:T6('dizaine|centaine', 'ten|hundred', 'decena|centena', 'Zehnerzahl|Hunderterzahl', 'decina|centinaia', 'dezena|centena')
  });
  const erreurs = {
    'ce-aiguilles':L6(['La petite aiguille donne l’heure, la grande donne les minutes. Ici, les deux ont été échangées.', 'Les aiguilles ont fait un échange de poste !', 'Petite et grande aiguille ont inversé leurs rôles.'],
      ['The short hand gives the hour, the long hand the minutes. Here the two were swapped.', 'The hands swapped jobs!', 'Short and long hand switched roles.'],
      ['La aguja pequeña da la hora y la grande los minutos. Aquí se han intercambiado.', '¡Las agujas se cambiaron el puesto!', 'Aguja pequeña y grande cambiaron de papel.'],
      ['Der kleine Zeiger zeigt die Stunde, der große die Minuten. Hier wurden sie vertauscht.', 'Die Zeiger haben die Plätze getauscht!', 'Kleiner und großer Zeiger haben die Rollen getauscht.'],
      ['La lancetta corta indica l’ora, quella lunga i minuti. Qui sono state scambiate.', 'Le lancette si sono scambiate il posto!', 'Lancetta corta e lunga hanno invertito i ruoli.'],
      ['O ponteiro pequeno dá a hora e o grande os minutos. Aqui foram trocados.', 'Os ponteiros trocaram de lugar!', 'Ponteiro pequeno e grande trocaram de papel.']),
    'ce-minutes':L6(['La grande aiguille sur un chiffre, ce sont des minutes de 5 en 5 : sur le 3, c’est 15 minutes, pas 3.', 'Le chiffre du cadran n’est pas le nombre de minutes !', 'Chaque chiffre du cadran vaut 5 minutes.'],
      ['The long hand on a number counts minutes in fives: on 3 it is 15 minutes, not 3.', 'The number on the clock face is not the number of minutes!', 'Each number on the clock is worth 5 minutes.'],
      ['La aguja grande en un número cuenta minutos de 5 en 5: en el 3 son 15 minutos, no 3.', '¡El número de la esfera no es el número de minutos!', 'Cada número de la esfera vale 5 minutos.'],
      ['Der große Zeiger zählt die Minuten in 5er-Schritten: auf der 3 sind es 15 Minuten, nicht 3.', 'Die Zahl auf dem Zifferblatt ist nicht die Minutenzahl!', 'Jede Zahl auf der Uhr ist 5 Minuten wert.'],
      ['La lancetta lunga su un numero conta i minuti di 5 in 5: sul 3 sono 15 minuti, non 3.', 'Il numero del quadrante non è il numero di minuti!', 'Ogni numero del quadrante vale 5 minuti.'],
      ['O ponteiro grande num número conta os minutos de 5 em 5: no 3 são 15 minutos, não 3.', 'O número do mostrador não é o número de minutos!', 'Cada número do mostrador vale 5 minutos.']),
    'ce-pair':L6(['Pair ou impair, cela se lit au chiffre des unités seulement : 0, 2, 4, 6, 8 → pair ; 1, 3, 5, 7, 9 → impair.', 'Seul le chiffre des unités décide !', 'Regarde le dernier chiffre, il a le dernier mot.'],
      ['Even or odd depends only on the ones digit: 0, 2, 4, 6, 8 → even; 1, 3, 5, 7, 9 → odd.', 'Only the ones digit decides!', 'Look at the last digit: it has the last word.'],
      ['Par o impar depende solo de la cifra de las unidades: 0, 2, 4, 6, 8 → par; 1, 3, 5, 7, 9 → impar.', '¡Solo decide la cifra de las unidades!', 'Mira la última cifra: tiene la última palabra.'],
      ['Gerade oder ungerade hängt nur von der Einerziffer ab: 0, 2, 4, 6, 8 → gerade; 1, 3, 5, 7, 9 → ungerade.', 'Nur die Einerziffer entscheidet!', 'Schau auf die letzte Ziffer: Sie hat das letzte Wort.'],
      ['Pari o dispari dipende solo dalla cifra delle unità: 0, 2, 4, 6, 8 → pari; 1, 3, 5, 7, 9 → dispari.', 'Decide solo la cifra delle unità!', 'Guarda l’ultima cifra: ha l’ultima parola.'],
      ['Par ou ímpar depende só do algarismo das unidades: 0, 2, 4, 6, 8 → par; 1, 3, 5, 7, 9 → ímpar.', 'Só decide o algarismo das unidades!', 'Olha para o último algarismo: tem a última palavra.']),
    'ce-signe':L6(['Le signe est retourné : la pointe montre le plus petit nombre, l’ouverture le plus grand.', 'Le crocodile s’est trompé de côté !', 'La bouche du signe s’ouvre vers le plus grand.'],
      ['The sign is the wrong way round: the point faces the smaller number, the open side the bigger one.', 'The crocodile turned the wrong way!', 'The open side of the sign faces the bigger number.'],
      ['El signo está al revés: la punta señala el número menor y la abertura el mayor.', '¡El cocodrilo se giró hacia el lado equivocado!', 'La boca del signo se abre hacia el mayor.'],
      ['Das Zeichen ist verkehrt herum: Die Spitze zeigt auf die kleinere Zahl, die Öffnung auf die größere.', 'Das Krokodil hat sich falsch herum gedreht!', 'Die Öffnung des Zeichens zeigt zur größeren Zahl.'],
      ['Il segno è al contrario: la punta indica il numero più piccolo, l’apertura il più grande.', 'Il coccodrillo si è girato dalla parte sbagliata!', 'La bocca del segno si apre verso il più grande.'],
      ['O sinal está ao contrário: a ponta aponta para o número menor e a abertura para o maior.', 'O crocodilo virou-se para o lado errado!', 'A boca do sinal abre-se para o maior.'])
  };
  const G = {};
  // ═════════ Une table de multiplication par chapitre ═════════
  const table = a => r => {
    const b = E(r, 2, 10), p = a * b, k = E(r, 0, 3), suite = Array.from({ length:Math.min(b, 5) }, (_, i) => nb(a * (b - Math.min(b, 5) + 1 + i))).join(', ');
    if(k === 0) return Q(t('tabQ', { a, b }), String(p), uniq(String(p), [[String(a * (b + 1)), 'cm-table'], [String(a * (b - 1)), 'cm-table'], [String(a + b), 'cm-operation']]), t('tabE', { a, b, p, suite }));
    if(k === 1) return Q(t('tabQ', { a:b, b:a }), String(p), uniq(String(p), [[String(b * (a + 1)), 'cm-table'], [String(p - b > 0 ? p - b : p + 2 * b), 'cm-table'], [String(a + b), 'cm-operation']]), t('tabE', { a, b, p, suite }));
    if(k === 2) return Q(t('trouQ', { a, p }), String(b), uniq(String(b), [[String(b + 1), 'cm-table'], [String(b - 1), 'cm-table'], [String(p - a), 'cm-operation']]), t('trouE', { a, b, p }));
    const d0 = E(r, 1, 6), s = [0, 1, 2].map(i => a * (d0 + i)), d = s[2], rr = d + a;
    if(r() < .5) return Q(t('suiteQ', { s:s.map(nb).join(', ') }), String(rr), uniq(String(rr), [[String(d + 1), 'cm-suite'], [String(d + a + a), 'cm-suite'], [String(d + 2), 'cm-suite']]), t('suiteE', { a, d, r:rr }));
    return Q(t('lotsQ', { k:b, a }), String(p), uniq(String(p), [[String(a + b), 'cm-operation'], [String(p + a), 'cm-table'], [String(p - a), 'cm-table']]), t('lotsE', { k:b, a, p }));
  };
  for(const a of [2, 3, 4, 5, 10]) G['CE1-table-' + a] = table(a);
  for(const a of [6, 7, 8, 9]) G['CE2-table-' + a] = table(a);
  // ═════════ Lire l’heure ═════════
  const deux = m => (m < 10 ? '0' : '') + m;
  const heure = (h, m) => m === 0 ? t('hR0', { h }) : t('hR', { h, m:deux(m) });
  const lireHeure = ce2 => r => {
    if(ce2 && r() < .35){   // CE2 : quelle heure sera-t-il dans … minutes ?
      const h = E(r, 7, 18), m = C(r, [10, 15, 20, 30, 40, 45, 50]), x = C(r, [10, 15, 20, 25, 30, 40]), s = m + x, h2 = s >= 60 ? h + 1 : h, m2 = s % 60;
      return Q(t('apresQ', { d:heure(h, m), x }), heure(h2, m2), uniq(heure(h2, m2), [[heure(h, s % 60), 'cm-calcul'], [heure(h + 1, m), 'cm-operation'], [heure(h2, (m2 + 10) % 60), 'cm-calcul']]),
        t('apresE', { m, x, s, plus:s >= 60 ? t('apresP') : '', r:heure(h2, m2) }));
    }
    const h = E(r, 1, 11), g = ce2 ? C(r, [12, 3, 6, 9, 1, 2, 4, 5, 7, 8, 10, 11]) : C(r, [12, 6, 12, 6]), m = g === 12 ? 0 : g * 5, bon = heure(h, m);
    const faux = [[heure(g === 12 ? 12 : g, h * 5 % 60), 'ce-aiguilles']];
    if(g !== 12) faux.push([heure(h, g), 'ce-minutes']);
    faux.push([heure(h === 12 ? 1 : h + 1, m), 'cm-calcul'], [heure(h, (m + 30) % 60), 'ce-minutes']);
    // Dès que la grande aiguille a quitté le 12, la petite avance vers l’heure suivante : on la décrit « entre » deux chiffres.
    const hq = m === 0 ? t('hQ', { h, g }) : t('hQ2', { h, h1:h === 12 ? 1 : h + 1, g });
    return Q(hq, bon, uniq(bon, faux).slice(0, 3), m === 0 ? t('hE0', { h, r:bon }) : t('hE', { g, m, r:bon }));
  };
  G['CE1-heure'] = lireHeure(false);
  G['CE2-heure'] = lireHeure(true);
  // ═════════ Pair ou impair ; comparer (CE1) ═════════
  G['CE1-pair-comparer'] = r => {
    if(r() < .5){ const n = E(r, 11, 999), u = n % 10, R = t('pairR').split('|'), bon = R[u % 2];
      return Q(t('pairQ', { n:nb(n) }), bon, [[R[1 - u % 2], 'ce-pair']], t('pairE', { n:nb(n), u, r:bon })); }
    let a = E(r, 100, 999), b; const k = E(r, 0, 3);
    b = k === 0 ? a : k === 1 ? a + E(r, 1, 9) * (r() < .5 ? 1 : 10) : k === 2 ? a - E(r, 1, 9) * (r() < .5 ? 1 : 10) : Number(String(a).split('').reverse().join(''));
    if(b < 100 || b > 999) b = a + 1;
    const s = a < b ? '<' : a > b ? '>' : '=';
    return Q(t('cmpQ', { a:nb(a), b:nb(b) }), s, ['<', '>', '='].filter(x => x !== s).map(x => [x, x === '=' ? 'cm-comparer' : 'ce-signe']), t('cmpE', { a:nb(a), b:nb(b), s }));
  };
  // ═════════ Encadrer entre deux dizaines ou deux centaines (CE2) ═════════
  G['CE2-encadrer'] = r => {
    const c = r() < .5 ? 1 : 0, pas = c ? 100 : 10, n = (() => { let x; do{ x = E(r, 120, 9980); }while(x % pas === 0); return x; })();
    const a = Math.floor(n / pas) * pas, b = a + pas, U = t('encU').split('|')[c], U1 = t('encU1').split('|')[c], R = (x, y) => t('encR', { a:nb(x), b:nb(y) });
    const autre = c ? 10 : 100, a2 = Math.floor(n / autre) * autre;
    return Q(t('encQ', { u:U, n:nb(n) }), R(a, b), uniq(R(a, b), [[R(a - pas, a), 'cm-arrondi'], [R(b, b + pas), 'cm-arrondi'], [R(a2, a2 + autre), 'cm-rang']]), t('encE', { u:U, u1:U1, a:nb(a), b:nb(b), n:nb(n) }));
  };
  const T = (id, dom, ...noms) => [id, dom].concat(noms);
  const chapitres = {
    CE1:[2, 3, 4, 5, 10].map(a => T('CE1-table-' + a, 'Calcul', 'La table de ' + a, 'The ' + a + ' times table', 'La tabla del ' + a, 'Das Einmaleins mit ' + a, 'La tabellina del ' + a, 'A tabuada do ' + a))
      .concat([T('CE1-heure', 'Grandeurs', 'Lire l’heure : heures pile et demies', 'Telling the time: o’clock and half past', 'Leer la hora: en punto y media', 'Die Uhr lesen: volle und halbe Stunden', 'Leggere l’ora: ore esatte e mezz’ore', 'Ler as horas: horas certas e meias'),
        T('CE1-pair-comparer', 'Nombres', 'Pair ou impair ? Comparer avec <, > ou =', 'Even or odd? Comparing with <, > or =', '¿Par o impar? Comparar con <, > o =', 'Gerade oder ungerade? Vergleichen mit <, > oder =', 'Pari o dispari? Confrontare con <, > o =', 'Par ou ímpar? Comparar com <, > ou =')]),
    CE2:[6, 7, 8, 9].map(a => T('CE2-table-' + a, 'Calcul', 'La table de ' + a, 'The ' + a + ' times table', 'La tabla del ' + a, 'Das Einmaleins mit ' + a, 'La tabellina del ' + a, 'A tabuada do ' + a))
      .concat([T('CE2-heure', 'Grandeurs', 'Lire l’heure : quarts, minutes et durées', 'Telling the time: quarters, minutes and durations', 'Leer la hora: cuartos, minutos y duraciones', 'Die Uhr lesen: Viertel, Minuten und Zeitspannen', 'Leggere l’ora: quarti, minuti e durate', 'Ler as horas: quartos, minutos e durações'),
        T('CE2-encadrer', 'Nombres', 'Encadrer entre deux dizaines ou deux centaines', 'Placing a number between two tens or two hundreds', 'Encuadrar entre dos decenas o dos centenas', 'Zwischen zwei Zehner- oder Hunderterzahlen einordnen', 'Inquadrare tra due decine o due centinaia', 'Enquadrar entre duas dezenas ou duas centenas')])
  };
  M.ajouter({ G, chapitres, erreurs });
})();
