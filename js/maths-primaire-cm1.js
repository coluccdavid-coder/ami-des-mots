// Ami des mots — v13.12 : MATHS DE CM1 (programme du cycle 3 en vigueur en CM1 depuis la rentrée 2025).
// Ce fichier crée aussi les niveaux CM1 et CM2 du coin maths (avant la 6e). Douze chapitres : grands nombres, addition et
// soustraction, multiplication, division, calcul mental, fractions, nombres décimaux, problèmes, durées, mesures et
// périmètres, géométrie, données. Comme partout dans le coin maths : énoncés tirés au hasard, correction CALCULÉE,
// explication détaillée, une vanne par erreur classique (elle taquine l’erreur, jamais l’élève), 6 langues.
(function(){
  'use strict';
  const M = window.MATHS; if(!M || !M.ajouter || !M.PROGRAMME) return;
  const { Q, E, C, nb } = M.outils;
  // v13.20 : un type d’exercice peut être imposé (chapitres ciblés) : M.FORCE_CM[chapitre] = numéro du type.
  const CS = M.choixCM = (id, r, l) => { const k = M.FORCE_CM && M.FORCE_CM[id]; return k != null ? l[k % l.length] : C(r, l); };

  // ═════════ Les niveaux CM1 et CM2, avant la 6e ═════════
  const P = M.PROGRAMME;
  if(!P.niveaux.CM1){
    const neuf = {
      CM1:{ nom:'CM1', note:'Programme de mathématiques du cycle 3, en vigueur en CM1 depuis la rentrée 2025.', chapitres:[] },
      CM2:{ nom:'CM2', note:'Programme de mathématiques du cycle 3, en vigueur en CM2 depuis la rentrée 2026.', chapitres:[] } };
    P.niveaux = Object.assign(neuf, P.niveaux);
    M.NIVEAUX.unshift('CM1', 'CM2');
    const NOMS = { en:[['CM1 (Year 5, age 9)', 'French cycle 3 maths programme, in force in CM1 since September 2025.'], ['CM2 (Year 6, age 10)', 'French cycle 3 maths programme, in force in CM2 since September 2026.']],
      es:[['CM1 (4.º de primaria, 9 años)', 'Programa francés de matemáticas del ciclo 3, vigente en CM1 desde septiembre de 2025.'], ['CM2 (5.º de primaria, 10 años)', 'Programa francés de matemáticas del ciclo 3, vigente en CM2 desde septiembre de 2026.']],
      de:[['CM1 (4. Klasse, 9 Jahre)', 'Französischer Mathelehrplan Zyklus 3, in der CM1 seit September 2025 gültig.'], ['CM2 (5. Klasse, 10 Jahre)', 'Französischer Mathelehrplan Zyklus 3, in der CM2 seit September 2026 gültig.']],
      it:[['CM1 (4ª primaria, 9 anni)', 'Programma francese di matematica del ciclo 3, in vigore in CM1 da settembre 2025.'], ['CM2 (5ª primaria, 10 anni)', 'Programma francese di matematica del ciclo 3, in vigore in CM2 da settembre 2026.']],
      pt:[['CM1 (4.º ano, 9 anos)', 'Programa francês de matemática do ciclo 3, em vigor no CM1 desde setembro de 2025.'], ['CM2 (5.º ano, 10 anos)', 'Programa francês de matemática do ciclo 3, em vigor no CM2 desde setembro de 2026.']] };
    const L = window.MATHS_LANGUES || {};
    for(const l of Object.keys(NOMS)) if(L[l] && L[l].niveaux){ L[l].niveaux.CM1 = NOMS[l][0]; L[l].niveaux.CM2 = NOMS[l][1]; }
  }

  const T6 = (f, e, s, d, i, p) => [f, e, s, d, i, p];
  const t = M.tx({
    // Nombres
    rangQ:T6('Quel est le chiffre des {rang} dans {n} ?', 'What is the {rang} digit in {n}?', '¿Cuál es la cifra de las {rang} en {n}?', 'Welche Ziffer steht an der Stelle der {rang} in {n}?', 'Qual è la cifra delle {rang} in {n}?', 'Qual é o algarismo das {rang} em {n}?'),
    rangE:T6('{n} : on lit les rangs de droite à gauche (unités, dizaines, centaines, unités de mille, dizaines de mille, centaines de mille). Le chiffre des {rang} est {c}.',
      '{n}: read the places from right to left (ones, tens, hundreds, thousands, ten thousands, hundred thousands). The {rang} digit is {c}.',
      '{n}: se leen los órdenes de derecha a izquierda (unidades, decenas, centenas, unidades de millar, decenas de millar, centenas de millar). La cifra de las {rang} es {c}.',
      '{n}: Die Stellen von rechts nach links lesen (Einer, Zehner, Hunderter, Tausender, Zehntausender, Hunderttausender). Die Ziffer der {rang} ist {c}.',
      '{n}: si leggono le posizioni da destra a sinistra (unità, decine, centinaia, migliaia, decine di migliaia, centinaia di migliaia). La cifra delle {rang} è {c}.',
      '{n}: leem-se as ordens da direita para a esquerda (unidades, dezenas, centenas, milhares, dezenas de milhar, centenas de milhar). O algarismo das {rang} é {c}.'),
    r2:T6('centaines', 'hundreds', 'centenas', 'Hunderter', 'centinaia', 'centenas'),
    r3:T6('unités de mille', 'thousands', 'unidades de millar', 'Tausender', 'migliaia', 'unidades de milhar'),
    r4:T6('dizaines de mille', 'ten thousands', 'decenas de millar', 'Zehntausender', 'decine di migliaia', 'dezenas de milhar'),
    r5:T6('centaines de mille', 'hundred thousands', 'centenas de millar', 'Hunderttausender', 'centinaia di migliaia', 'centenas de milhar'),
    combQ:T6('Combien y a-t-il de centaines en tout dans {n} ?', 'How many hundreds are there altogether in {n}?', '¿Cuántas centenas hay en total en {n}?', 'Wie viele Hunderter stecken insgesamt in {n}?', 'Quante centinaia ci sono in tutto in {n}?', 'Quantas centenas há ao todo em {n}?'),
    combE:T6('On cache les deux derniers chiffres (dizaines et unités) : il reste {r}. Il y a {r} centaines en tout ; le chiffre des centaines, lui, n’est que {c}.',
      'Cover the last two digits (tens and ones): {r} is left. There are {r} hundreds altogether; the hundreds digit alone is only {c}.',
      'Se tapan las dos últimas cifras (decenas y unidades): queda {r}. Hay {r} centenas en total; la cifra de las centenas sola es solo {c}.',
      'Die letzten beiden Ziffern (Zehner und Einer) abdecken: Es bleibt {r}. Es sind insgesamt {r} Hunderter; die Hunderterziffer allein ist nur {c}.',
      'Si coprono le ultime due cifre (decine e unità): resta {r}. Ci sono {r} centinaia in tutto; la cifra delle centinaia da sola è solo {c}.',
      'Tapam-se os dois últimos algarismos (dezenas e unidades): fica {r}. Há {r} centenas ao todo; o algarismo das centenas sozinho é só {c}.'),
    grandQ:T6('Quel est le plus grand de ces nombres ?', 'Which of these numbers is the largest?', '¿Cuál de estos números es el mayor?', 'Welche dieser Zahlen ist die größte?', 'Qual è il più grande di questi numeri?', 'Qual destes números é o maior?'),
    grandE:T6('On compare d’abord le nombre de chiffres, puis les chiffres un à un en partant de la gauche. Le plus grand est {g}.',
      'First compare how many digits there are, then compare digit by digit from the left. The largest is {g}.',
      'Primero se compara el número de cifras y luego cifra a cifra empezando por la izquierda. El mayor es {g}.',
      'Zuerst die Anzahl der Ziffern vergleichen, dann Ziffer für Ziffer von links. Die größte ist {g}.',
      'Prima si confronta il numero di cifre, poi cifra per cifra partendo da sinistra. Il più grande è {g}.',
      'Primeiro compara-se o número de algarismos e depois algarismo a algarismo, a partir da esquerda. O maior é {g}.'),
    suivQ:T6('Quel nombre vient juste après {n} ?', 'Which number comes just after {n}?', '¿Qué número va justo después de {n}?', 'Welche Zahl kommt direkt nach {n}?', 'Quale numero viene subito dopo {n}?', 'Que número vem logo a seguir a {n}?'),
    suivE:T6('{n} + 1 = {s} : les 9 passent à 0 et on ajoute 1 au rang suivant, comme un compteur.', '{n} + 1 = {s}: the 9s turn into 0s and 1 is added to the next place, like a counter.',
      '{n} + 1 = {s}: los 9 pasan a 0 y se suma 1 al orden siguiente, como un contador.', '{n} + 1 = {s}: Die Neunen werden zu Nullen, und an der nächsten Stelle kommt 1 dazu, wie bei einem Zähler.',
      '{n} + 1 = {s}: i 9 diventano 0 e si aggiunge 1 alla posizione successiva, come un contatore.', '{n} + 1 = {s}: os 9 passam a 0 e soma-se 1 à ordem seguinte, como num contador.'),
    // Addition, soustraction
    addQ:T6('Calcule : {a} + {b}', 'Work out: {a} + {b}', 'Calcula: {a} + {b}', 'Rechne: {a} + {b}', 'Calcola: {a} + {b}', 'Calcula: {a} + {b}'),
    addE:T6('On pose l’addition en alignant les unités sous les unités, et on n’oublie aucune retenue : {a} + {b} = {s}.', 'Set out the sum with ones under ones, and do not forget any carry: {a} + {b} = {s}.',
      'Se coloca la suma alineando unidades bajo unidades y no se olvida ninguna llevada: {a} + {b} = {s}.', 'Schriftlich addieren, Einer unter Einer, und keinen Übertrag vergessen: {a} + {b} = {s}.',
      'Si incolonna l’addizione con le unità sotto le unità, senza dimenticare i riporti: {a} + {b} = {s}.', 'Arma-se a adição com unidades debaixo de unidades, sem esquecer nenhum transporte: {a} + {b} = {s}.'),
    subQ:T6('Calcule : {a} − {b}', 'Work out: {a} − {b}', 'Calcula: {a} − {b}', 'Rechne: {a} − {b}', 'Calcola: {a} − {b}', 'Calcula: {a} − {b}'),
    subE:T6('On pose la soustraction. Quand le chiffre du haut est trop petit, on ajoute une dizaine en haut et une en bas au rang suivant (retenue) : {a} − {b} = {s}. Vérification : {s} + {b} = {a}.',
      'Set out the subtraction. When the top digit is too small, add ten to it and add one to the next place below (borrowing): {a} − {b} = {s}. Check: {s} + {b} = {a}.',
      'Se coloca la resta. Cuando la cifra de arriba es menor, se le suman diez y se lleva una al orden siguiente: {a} − {b} = {s}. Comprobación: {s} + {b} = {a}.',
      'Schriftlich subtrahieren. Ist die obere Ziffer zu klein, nimmt man zehn dazu und rechnet beim nächsten Stellenwert eins mehr ab (Übertrag): {a} − {b} = {s}. Probe: {s} + {b} = {a}.',
      'Si incolonna la sottrazione. Se la cifra in alto è troppo piccola, si aggiunge una decina in alto e una in basso alla posizione successiva (prestito): {a} − {b} = {s}. Prova: {s} + {b} = {a}.',
      'Arma-se a subtração. Quando o algarismo de cima é menor, junta-se uma dezena em cima e uma em baixo na ordem seguinte (transporte): {a} − {b} = {s}. Prova: {s} + {b} = {a}.'),
    pbQ:T6('Une bibliothèque a {a} livres. Elle en achète {b}, puis en donne {c} à une autre école. Combien de livres a-t-elle maintenant ?',
      'A library has {a} books. It buys {b} more, then gives {c} to another school. How many books does it have now?',
      'Una biblioteca tiene {a} libros. Compra {b} más y luego regala {c} a otra escuela. ¿Cuántos libros tiene ahora?',
      'Eine Bibliothek hat {a} Bücher. Sie kauft {b} dazu und verschenkt dann {c} an eine andere Schule. Wie viele Bücher hat sie jetzt?',
      'Una biblioteca ha {a} libri. Ne compra {b} e poi ne regala {c} a un’altra scuola. Quanti libri ha adesso?',
      'Uma biblioteca tem {a} livros. Compra mais {b} e depois dá {c} a outra escola. Quantos livros tem agora?'),
    pbE:T6('Deux étapes : elle achète, donc on ajoute ({a} + {b} = {x}) ; elle donne, donc on enlève ({x} − {c} = {s}).', 'Two steps: it buys, so add ({a} + {b} = {x}); it gives away, so subtract ({x} − {c} = {s}).',
      'Dos pasos: compra, así que se suma ({a} + {b} = {x}); regala, así que se resta ({x} − {c} = {s}).', 'Zwei Schritte: Sie kauft, also addieren ({a} + {b} = {x}); sie verschenkt, also subtrahieren ({x} − {c} = {s}).',
      'Due passaggi: compra, quindi si aggiunge ({a} + {b} = {x}); regala, quindi si toglie ({x} − {c} = {s}).', 'Dois passos: compra, logo soma-se ({a} + {b} = {x}); dá, logo subtrai-se ({x} − {c} = {s}).'),
    // Multiplication
    mulQ:T6('Calcule : {a} × {b}', 'Work out: {a} × {b}', 'Calcula: {a} × {b}', 'Rechne: {a} × {b}', 'Calcola: {a} × {b}', 'Calcula: {a} × {b}'),
    tableE:T6('Table de {a} : {a} × {b} = {p}. Astuce : {a} × {b} = {a} × {b1} + {a} = {q} + {a}.', 'Times table of {a}: {a} × {b} = {p}. Tip: {a} × {b} = {a} × {b1} + {a} = {q} + {a}.',
      'Tabla del {a}: {a} × {b} = {p}. Truco: {a} × {b} = {a} × {b1} + {a} = {q} + {a}.', 'Einmaleins mit {a}: {a} × {b} = {p}. Tipp: {a} × {b} = {a} × {b1} + {a} = {q} + {a}.',
      'Tabellina del {a}: {a} × {b} = {p}. Trucco: {a} × {b} = {a} × {b1} + {a} = {q} + {a}.', 'Tabuada do {a}: {a} × {b} = {p}. Dica: {a} × {b} = {a} × {b1} + {a} = {q} + {a}.'),
    zeroE:T6('Multiplier par {b}, c’est rendre chaque chiffre {b} fois plus grand : on ajoute {z} zéro(s) à droite d’un nombre entier. {a} × {b} = {p}.', 'Multiplying by {b} makes each digit {b} times bigger: add {z} zero(s) to the right of a whole number. {a} × {b} = {p}.',
      'Multiplicar por {b} hace cada cifra {b} veces mayor: se añaden {z} cero(s) a la derecha de un número entero. {a} × {b} = {p}.', 'Mal {b} macht jede Ziffer {b}-mal so groß: Bei einer ganzen Zahl hängt man {z} Null(en) an. {a} × {b} = {p}.',
      'Moltiplicare per {b} rende ogni cifra {b} volte più grande: si aggiungono {z} zero a destra di un numero intero. {a} × {b} = {p}.', 'Multiplicar por {b} torna cada algarismo {b} vezes maior: juntam-se {z} zero(s) à direita de um número inteiro. {a} × {b} = {p}.'),
    poseeE:T6('On multiplie chaque chiffre de {a} par {b}, en commençant par les unités, et on ajoute les retenues au rang suivant : {a} × {b} = {p}.', 'Multiply each digit of {a} by {b}, starting with the ones, and add each carry to the next place: {a} × {b} = {p}.',
      'Se multiplica cada cifra de {a} por {b}, empezando por las unidades, y se suman las llevadas al orden siguiente: {a} × {b} = {p}.', 'Jede Ziffer von {a} mit {b} multiplizieren, bei den Einern beginnen, und Überträge zur nächsten Stelle addieren: {a} × {b} = {p}.',
      'Si moltiplica ogni cifra di {a} per {b}, partendo dalle unità, e si aggiungono i riporti alla posizione successiva: {a} × {b} = {p}.', 'Multiplica-se cada algarismo de {a} por {b}, começando pelas unidades, e somam-se os transportes à ordem seguinte: {a} × {b} = {p}.'),
    deuxE:T6('{a} × {b} = {a} × {u} + {a} × {d}0 = {p1} + {p2} = {p}. Attention au décalage : les dizaines de {b} valent {d}0, pas {d}.', '{a} × {b} = {a} × {u} + {a} × {d}0 = {p1} + {p2} = {p}. Mind the shift: the tens of {b} are worth {d}0, not {d}.',
      '{a} × {b} = {a} × {u} + {a} × {d}0 = {p1} + {p2} = {p}. Cuidado con el desplazamiento: las decenas de {b} valen {d}0, no {d}.', '{a} × {b} = {a} × {u} + {a} × {d}0 = {p1} + {p2} = {p}. Vorsicht beim Einrücken: Die Zehner von {b} sind {d}0 wert, nicht {d}.',
      '{a} × {b} = {a} × {u} + {a} × {d}0 = {p1} + {p2} = {p}. Attenzione allo spostamento: le decine di {b} valgono {d}0, non {d}.', '{a} × {b} = {a} × {u} + {a} × {d}0 = {p1} + {p2} = {p}. Atenção ao deslocamento: as dezenas de {b} valem {d}0, não {d}.'),
    // Division
    divQ:T6('Dans {n}, combien de fois {d} ? Donne le quotient et le reste.', 'How many times does {d} go into {n}? Give the quotient and the remainder.', '¿Cuántas veces cabe {d} en {n}? Da el cociente y el resto.',
      'Wie oft passt {d} in {n}? Gib Quotient und Rest an.', 'Quante volte sta {d} in {n}? Indica quoziente e resto.', 'Quantas vezes cabe {d} em {n}? Dá o quociente e o resto.'),
    qr:T6('{q} reste {r}', '{q} remainder {r}', '{q} resto {r}', '{q} Rest {r}', '{q} resto {r}', '{q} resto {r}'),
    divE:T6('{d} × {q} = {p} et {n} − {p} = {r}. Le reste doit être plus petit que {d}. Vérification : {d} × {q} + {r} = {n}.', '{d} × {q} = {p} and {n} − {p} = {r}. The remainder must be smaller than {d}. Check: {d} × {q} + {r} = {n}.',
      '{d} × {q} = {p} y {n} − {p} = {r}. El resto tiene que ser menor que {d}. Comprobación: {d} × {q} + {r} = {n}.', '{d} × {q} = {p} und {n} − {p} = {r}. Der Rest muss kleiner als {d} sein. Probe: {d} × {q} + {r} = {n}.',
      '{d} × {q} = {p} e {n} − {p} = {r}. Il resto deve essere più piccolo di {d}. Prova: {d} × {q} + {r} = {n}.', '{d} × {q} = {p} e {n} − {p} = {r}. O resto tem de ser menor do que {d}. Prova: {d} × {q} + {r} = {n}.'),
    partQ:T6('{n} cartes sont partagées également entre {d} enfants. Combien de cartes reçoit chaque enfant ?', '{n} cards are shared equally between {d} children. How many cards does each child get?',
      '{n} cartas se reparten por igual entre {d} niños. ¿Cuántas cartas recibe cada niño?', '{n} Karten werden gerecht an {d} Kinder verteilt. Wie viele Karten bekommt jedes Kind?',
      '{n} carte vengono divise in parti uguali tra {d} bambini. Quante carte riceve ogni bambino?', '{n} cartas são repartidas igualmente por {d} crianças. Quantas cartas recebe cada criança?'),
    partE:T6('Partager en parts égales, c’est diviser : {n} ÷ {d} = {q}, car {d} × {q} = {n}.', 'Sharing equally means dividing: {n} ÷ {d} = {q}, because {d} × {q} = {n}.', 'Repartir en partes iguales es dividir: {n} ÷ {d} = {q}, porque {d} × {q} = {n}.',
      'Gerecht verteilen heißt dividieren: {n} ÷ {d} = {q}, denn {d} × {q} = {n}.', 'Dividere in parti uguali è fare una divisione: {n} ÷ {d} = {q}, perché {d} × {q} = {n}.', 'Repartir em partes iguais é dividir: {n} ÷ {d} = {q}, porque {d} × {q} = {n}.'),
    boiteQ:T6('On range {n} œufs dans des boîtes de {d}. Combien de boîtes faut-il pour ranger TOUS les œufs ?', '{n} eggs are packed in boxes of {d}. How many boxes are needed to pack ALL the eggs?',
      'Se guardan {n} huevos en cajas de {d}. ¿Cuántas cajas hacen falta para guardar TODOS los huevos?', '{n} Eier kommen in Schachteln zu je {d}. Wie viele Schachteln braucht man für ALLE Eier?',
      'Si mettono {n} uova in scatole da {d}. Quante scatole servono per sistemare TUTTE le uova?', 'Arrumam-se {n} ovos em caixas de {d}. Quantas caixas são precisas para arrumar TODOS os ovos?'),
    boiteE:T6('{n} = {d} × {q} + {r} : {q} boîtes pleines, mais il reste {r} œuf(s). Il faut une boîte de plus : {q1} boîtes.', '{n} = {d} × {q} + {r}: {q} full boxes, but {r} egg(s) are left. One more box is needed: {q1} boxes.',
      '{n} = {d} × {q} + {r}: {q} cajas llenas, pero sobra(n) {r} huevo(s). Hace falta una caja más: {q1} cajas.', '{n} = {d} × {q} + {r}: {q} volle Schachteln, aber {r} Ei(er) bleiben übrig. Man braucht eine Schachtel mehr: {q1} Schachteln.',
      '{n} = {d} × {q} + {r}: {q} scatole piene, ma resta(no) {r} uovo/a. Serve una scatola in più: {q1} scatole.', '{n} = {d} × {q} + {r}: {q} caixas cheias, mas sobra(m) {r} ovo(s). É precisa mais uma caixa: {q1} caixas.'),
    // Calcul mental
    doubleQ:T6('Quel est le double de {n} ?', 'What is double {n}?', '¿Cuál es el doble de {n}?', 'Was ist das Doppelte von {n}?', 'Qual è il doppio di {n}?', 'Qual é o dobro de {n}?'),
    doubleE:T6('Double = × 2. On double les dizaines puis les unités : {d1} + {d2} = {r}.', 'Double = × 2. Double the tens, then the ones: {d1} + {d2} = {r}.', 'Doble = × 2. Se duplican las decenas y luego las unidades: {d1} + {d2} = {r}.',
      'Doppelt = × 2. Erst die Zehner, dann die Einer verdoppeln: {d1} + {d2} = {r}.', 'Doppio = × 2. Si raddoppiano le decine e poi le unità: {d1} + {d2} = {r}.', 'Dobro = × 2. Duplicam-se as dezenas e depois as unidades: {d1} + {d2} = {r}.'),
    moitieQ:T6('Quelle est la moitié de {n} ?', 'What is half of {n}?', '¿Cuál es la mitad de {n}?', 'Was ist die Hälfte von {n}?', 'Qual è la metà di {n}?', 'Qual é a metade de {n}?'),
    moitieE:T6('Moitié = ÷ 2 : {n} ÷ 2 = {r}, car {r} + {r} = {n}.', 'Half = ÷ 2: {n} ÷ 2 = {r}, because {r} + {r} = {n}.', 'Mitad = ÷ 2: {n} ÷ 2 = {r}, porque {r} + {r} = {n}.', 'Hälfte = ÷ 2: {n} ÷ 2 = {r}, denn {r} + {r} = {n}.', 'Metà = ÷ 2: {n} ÷ 2 = {r}, perché {r} + {r} = {n}.', 'Metade = ÷ 2: {n} ÷ 2 = {r}, porque {r} + {r} = {n}.'),
    complQ:T6('Combien faut-il ajouter à {n} pour obtenir 1 000 ?', 'How much must be added to {n} to make 1,000?', '¿Cuánto hay que sumar a {n} para obtener 1 000?', 'Wie viel muss man zu {n} addieren, um 1 000 zu erhalten?', 'Quanto bisogna aggiungere a {n} per ottenere 1 000?', 'Quanto é preciso somar a {n} para obter 1 000?'),
    complE:T6('On complète en deux sauts : {n} + {a} = {m} (dizaine ronde de centaine), puis {m} + {b} = 1 000. Total : {a} + {b} = {r}.', 'Fill the gap in two jumps: {n} + {a} = {m}, then {m} + {b} = 1,000. Total: {a} + {b} = {r}.',
      'Se completa en dos saltos: {n} + {a} = {m}, y luego {m} + {b} = 1 000. Total: {a} + {b} = {r}.', 'In zwei Sprüngen ergänzen: {n} + {a} = {m}, dann {m} + {b} = 1 000. Zusammen: {a} + {b} = {r}.',
      'Si completa in due salti: {n} + {a} = {m}, poi {m} + {b} = 1 000. In tutto: {a} + {b} = {r}.', 'Completa-se em dois saltos: {n} + {a} = {m} e depois {m} + {b} = 1 000. Total: {a} + {b} = {r}.'),
    cinqQ:T6('Calcule de tête : {n} × 5', 'Mental maths: {n} × 5', 'Calcula mentalmente: {n} × 5', 'Rechne im Kopf: {n} × 5', 'Calcola a mente: {n} × 5', 'Calcula de cabeça: {n} × 5'),
    cinqE:T6('× 5, c’est × 10 puis ÷ 2 : {n} × 10 = {d}, et {d} ÷ 2 = {r}.', '× 5 means × 10 then ÷ 2: {n} × 10 = {d}, and {d} ÷ 2 = {r}.', '× 5 es × 10 y luego ÷ 2: {n} × 10 = {d}, y {d} ÷ 2 = {r}.', '× 5 ist × 10 und dann ÷ 2: {n} × 10 = {d}, und {d} ÷ 2 = {r}.', '× 5 è × 10 e poi ÷ 2: {n} × 10 = {d}, e {d} ÷ 2 = {r}.', '× 5 é × 10 e depois ÷ 2: {n} × 10 = {d}, e {d} ÷ 2 = {r}.'),
    // Fractions
    colQ:T6('Une tablette de chocolat a {n} carrés égaux. Tom en mange {k}. Quelle fraction de la tablette a-t-il mangée ?', 'A chocolate bar has {n} equal squares. Tom eats {k}. What fraction of the bar did he eat?',
      'Una tableta de chocolate tiene {n} cuadraditos iguales. Tom se come {k}. ¿Qué fracción de la tableta se ha comido?', 'Eine Tafel Schokolade hat {n} gleiche Stücke. Tom isst {k}. Welchen Bruchteil der Tafel hat er gegessen?',
      'Una tavoletta di cioccolato ha {n} quadretti uguali. Tom ne mangia {k}. Che frazione della tavoletta ha mangiato?', 'Uma tablete de chocolate tem {n} quadrados iguais. O Tom come {k}. Que fração da tablete comeu?'),
    colE:T6('Le dénominateur (en bas) dit en combien de parts égales on coupe : {n}. Le numérateur (en haut) dit combien on en prend : {k}. Fraction : {k}/{n}.', 'The denominator (bottom) says how many equal parts: {n}. The numerator (top) says how many are taken: {k}. Fraction: {k}/{n}.',
      'El denominador (abajo) dice en cuántas partes iguales se corta: {n}. El numerador (arriba) dice cuántas se toman: {k}. Fracción: {k}/{n}.', 'Der Nenner (unten) sagt, in wie viele gleiche Teile geteilt wird: {n}. Der Zähler (oben) sagt, wie viele man nimmt: {k}. Bruch: {k}/{n}.',
      'Il denominatore (sotto) dice in quante parti uguali si divide: {n}. Il numeratore (sopra) dice quante se ne prendono: {k}. Frazione: {k}/{n}.', 'O denominador (em baixo) diz em quantas partes iguais se divide: {n}. O numerador (em cima) diz quantas se tiram: {k}. Fração: {k}/{n}.'),
    unQ:T6('La fraction {a}/{b} est-elle plus petite que 1, égale à 1 ou plus grande que 1 ?', 'Is the fraction {a}/{b} less than 1, equal to 1 or greater than 1?', '¿La fracción {a}/{b} es menor que 1, igual a 1 o mayor que 1?',
      'Ist der Bruch {a}/{b} kleiner als 1, gleich 1 oder größer als 1?', 'La frazione {a}/{b} è minore di 1, uguale a 1 o maggiore di 1?', 'A fração {a}/{b} é menor do que 1, igual a 1 ou maior do que 1?'),
    pp1:T6('plus petite que 1', 'less than 1', 'menor que 1', 'kleiner als 1', 'minore di 1', 'menor do que 1'),
    eg1:T6('égale à 1', 'equal to 1', 'igual a 1', 'gleich 1', 'uguale a 1', 'igual a 1'),
    pg1:T6('plus grande que 1', 'greater than 1', 'mayor que 1', 'größer als 1', 'maggiore di 1', 'maior do que 1'),
    unE:T6('Il faut {b} parts de 1/{b} pour faire 1 unité. Ici on en a {a} : {c}.', 'It takes {b} parts of 1/{b} to make 1 whole. Here there are {a}: {c}.', 'Hacen falta {b} partes de 1/{b} para formar 1 unidad. Aquí hay {a}: {c}.',
      'Man braucht {b} Teile von 1/{b} für 1 Ganzes. Hier sind es {a}: {c}.', 'Servono {b} parti di 1/{b} per fare 1 intero. Qui ce ne sono {a}: {c}.', 'São precisas {b} partes de 1/{b} para fazer 1 unidade. Aqui há {a}: {c}.'),
    decoQ:T6('Complète : {a}/{b} = 1 + …', 'Complete: {a}/{b} = 1 + …', 'Completa: {a}/{b} = 1 + …', 'Ergänze: {a}/{b} = 1 + …', 'Completa: {a}/{b} = 1 + …', 'Completa: {a}/{b} = 1 + …'),
    decoE:T6('1 = {b}/{b}. Il reste {a} − {b} = {k} parts : {a}/{b} = 1 + {k}/{b}.', '1 = {b}/{b}. {a} − {b} = {k} parts are left: {a}/{b} = 1 + {k}/{b}.', '1 = {b}/{b}. Quedan {a} − {b} = {k} partes: {a}/{b} = 1 + {k}/{b}.',
      '1 = {b}/{b}. Es bleiben {a} − {b} = {k} Teile: {a}/{b} = 1 + {k}/{b}.', '1 = {b}/{b}. Restano {a} − {b} = {k} parti: {a}/{b} = 1 + {k}/{b}.', '1 = {b}/{b}. Sobram {a} − {b} = {k} partes: {a}/{b} = 1 + {k}/{b}.'),
    // Décimaux
    dixQ:T6('Écris {a}/{b} sous forme de nombre décimal.', 'Write {a}/{b} as a decimal number.', 'Escribe {a}/{b} como número decimal.', 'Schreibe {a}/{b} als Dezimalzahl.', 'Scrivi {a}/{b} come numero decimale.', 'Escreve {a}/{b} como número decimal.'),
    dixE:T6('{a}/{b} = {a} {u} : le dernier chiffre de {a} va au rang des {u}. On obtient {r}.', '{a}/{b} = {a} {u}: the last digit of {a} goes in the {u} place. This gives {r}.', '{a}/{b} = {a} {u}: la última cifra de {a} va al lugar de las {u}. Se obtiene {r}.',
      '{a}/{b} = {a} {u}: Die letzte Ziffer von {a} kommt an die Stelle der {u}. Ergebnis: {r}.', '{a}/{b} = {a} {u}: l’ultima cifra di {a} va al posto dei {u}. Si ottiene {r}.', '{a}/{b} = {a} {u}: o último algarismo de {a} vai para a ordem das {u}. Obtém-se {r}.'),
    u10:T6('dixièmes', 'tenths', 'décimas', 'Zehntel', 'decimi', 'décimas'),
    u100:T6('centièmes', 'hundredths', 'centésimas', 'Hundertstel', 'centesimi', 'centésimas'),
    cmpQ:T6('Quel est le plus grand nombre : {a} ou {b} ?', 'Which number is larger: {a} or {b}?', '¿Qué número es mayor: {a} o {b}?', 'Welche Zahl ist größer: {a} oder {b}?', 'Qual è il numero più grande: {a} o {b}?', 'Qual é o maior número: {a} ou {b}?'),
    cmpE:T6('Même partie entière : on compare les dixièmes ({x} et {y}). On peut écrire {a2} et {b2} avec autant de chiffres après la virgule. Le plus grand est {g}.',
      'Same whole part: compare the tenths ({x} and {y}). You can write {a2} and {b2} with the same number of decimal places. The larger is {g}.',
      'Misma parte entera: se comparan las décimas ({x} y {y}). Se pueden escribir {a2} y {b2} con las mismas cifras decimales. El mayor es {g}.',
      'Gleicher ganzer Teil: Die Zehntel vergleichen ({x} und {y}). Man kann {a2} und {b2} mit gleich vielen Nachkommastellen schreiben. Größer ist {g}.',
      'Stessa parte intera: si confrontano i decimi ({x} e {y}). Si possono scrivere {a2} e {b2} con lo stesso numero di cifre decimali. Il più grande è {g}.',
      'Mesma parte inteira: comparam-se as décimas ({x} e {y}). Podem escrever-se {a2} e {b2} com o mesmo número de casas decimais. O maior é {g}.'),
    dixiemeQ:T6('Quel est le chiffre des dixièmes dans {n} ?', 'What is the tenths digit in {n}?', '¿Cuál es la cifra de las décimas en {n}?', 'Welche Ziffer steht an der Zehntelstelle von {n}?', 'Qual è la cifra dei decimi in {n}?', 'Qual é o algarismo das décimas em {n}?'),
    dixiemeE:T6('Juste après la virgule, ce sont les dixièmes ; ensuite les centièmes. Dans {n}, le chiffre des dixièmes est {c}.', 'Right after the decimal point come the tenths, then the hundredths. In {n}, the tenths digit is {c}.',
      'Justo después de la coma están las décimas y luego las centésimas. En {n}, la cifra de las décimas es {c}.', 'Direkt nach dem Komma stehen die Zehntel, dann die Hundertstel. In {n} ist die Zehntelziffer {c}.',
      'Subito dopo la virgola ci sono i decimi, poi i centesimi. In {n}, la cifra dei decimi è {c}.', 'Logo a seguir à vírgula estão as décimas e depois as centésimas. Em {n}, o algarismo das décimas é {c}.'),
    // Problèmes
    plusQ:T6('Léa a {a} €. Hugo a {b} € de plus que Léa. Combien d’argent ont-ils à eux deux ?', 'Lea has €{a}. Hugo has €{b} more than Lea. How much money do they have altogether?',
      'Lea tiene {a} €. Hugo tiene {b} € más que Lea. ¿Cuánto dinero tienen entre los dos?', 'Lea hat {a} €. Hugo hat {b} € mehr als Lea. Wie viel Geld haben beide zusammen?',
      'Lea ha {a} €. Hugo ha {b} € più di Lea. Quanti soldi hanno in tutto?', 'A Lea tem {a} €. O Hugo tem mais {b} € do que a Lea. Quanto dinheiro têm os dois juntos?'),
    plusE:T6('D’abord, ce que possède Hugo : {a} + {b} = {h} €. Puis le total : {a} + {h} = {s} €.', 'First, what Hugo has: {a} + {b} = €{h}. Then the total: {a} + {h} = €{s}.', 'Primero, lo que tiene Hugo: {a} + {b} = {h} €. Luego el total: {a} + {h} = {s} €.',
      'Zuerst, was Hugo hat: {a} + {b} = {h} €. Dann die Summe: {a} + {h} = {s} €.', 'Prima quello che ha Hugo: {a} + {b} = {h} €. Poi il totale: {a} + {h} = {s} €.', 'Primeiro, o que tem o Hugo: {a} + {b} = {h} €. Depois o total: {a} + {h} = {s} €.'),
    paqQ:T6('Un album contient {p} pages. Sur chaque page, on colle {k} images. On a déjà rempli {f} pages. Combien d’images a-t-on collées ?', 'An album has {p} pages. Each page holds {k} stickers. {f} pages are already full. How many stickers have been stuck in?',
      'Un álbum tiene {p} páginas. En cada página se pegan {k} cromos. Ya se han llenado {f} páginas. ¿Cuántos cromos se han pegado?', 'Ein Album hat {p} Seiten. Auf jede Seite kommen {k} Bilder. {f} Seiten sind schon voll. Wie viele Bilder sind eingeklebt?',
      'Un album ha {p} pagine. Su ogni pagina si incollano {k} figurine. Sono già piene {f} pagine. Quante figurine sono state incollate?', 'Um álbum tem {p} páginas. Em cada página colam-se {k} cromos. Já estão cheias {f} páginas. Quantos cromos foram colados?'),
    paqE:T6('Seules les pages remplies comptent : {f} × {k} = {r} images. Le nombre total de pages ({p}) est une donnée inutile ici.', 'Only the full pages count: {f} × {k} = {r} stickers. The total number of pages ({p}) is not needed here.',
      'Solo cuentan las páginas llenas: {f} × {k} = {r} cromos. El total de páginas ({p}) es un dato inútil aquí.', 'Nur die vollen Seiten zählen: {f} × {k} = {r} Bilder. Die Gesamtzahl der Seiten ({p}) braucht man hier nicht.',
      'Contano solo le pagine piene: {f} × {k} = {r} figurine. Il numero totale di pagine ({p}) qui non serve.', 'Só contam as páginas cheias: {f} × {k} = {r} cromos. O total de páginas ({p}) é um dado inútil aqui.'),
    busQ:T6('Un car contient {a} places. Il faut transporter {n} élèves. Combien de cars faut-il au minimum ?', 'A coach has {a} seats. {n} pupils must travel. How many coaches are needed at least?',
      'Un autocar tiene {a} plazas. Hay que llevar a {n} alumnos. ¿Cuántos autocares hacen falta como mínimo?', 'Ein Bus hat {a} Plätze. {n} Schüler müssen fahren. Wie viele Busse braucht man mindestens?',
      'Un pullman ha {a} posti. Bisogna trasportare {n} alunni. Quanti pullman servono come minimo?', 'Um autocarro tem {a} lugares. É preciso transportar {n} alunos. Quantos autocarros são precisos no mínimo?'),
    busE:T6('{n} = {a} × {q} + {r} : {q} cars pleins et {r} élève(s) qui attendent encore. Personne ne reste sur le trottoir : {q1} cars.', '{n} = {a} × {q} + {r}: {q} full coaches and {r} pupil(s) still waiting. Nobody is left behind: {q1} coaches.',
      '{n} = {a} × {q} + {r}: {q} autocares llenos y {r} alumno(s) esperando. Nadie se queda en la acera: {q1} autocares.', '{n} = {a} × {q} + {r}: {q} volle Busse und {r} Schüler, die noch warten. Niemand bleibt stehen: {q1} Busse.',
      '{n} = {a} × {q} + {r}: {q} pullman pieni e {r} alunno/i che aspettano ancora. Nessuno resta a piedi: {q1} pullman.', '{n} = {a} × {q} + {r}: {q} autocarros cheios e {r} aluno(s) ainda à espera. Ninguém fica no passeio: {q1} autocarros.'),
    // Durées
    finQ:T6('Un film commence à {h}. Il dure {d} min. À quelle heure se termine-t-il ?', 'A film starts at {h}. It lasts {d} min. What time does it end?', 'Una película empieza a las {h}. Dura {d} min. ¿A qué hora termina?',
      'Ein Film beginnt um {h}. Er dauert {d} min. Um wie viel Uhr endet er?', 'Un film inizia alle {h}. Dura {d} min. A che ora finisce?', 'Um filme começa às {h}. Dura {d} min. A que horas termina?'),
    finE:T6('{d} min = {dh} h {dm} min. {h} + {dh} h {dm} min : on ajoute les heures, puis les minutes ; 60 min font 1 h. Fin : {f}.', '{d} min = {dh} h {dm} min. {h} + {dh} h {dm} min: add the hours, then the minutes; 60 min make 1 h. End: {f}.',
      '{d} min = {dh} h {dm} min. {h} + {dh} h {dm} min: se suman las horas y luego los minutos; 60 min son 1 h. Fin: {f}.', '{d} min = {dh} h {dm} min. {h} + {dh} h {dm} min: Erst die Stunden, dann die Minuten addieren; 60 min sind 1 h. Ende: {f}.',
      '{d} min = {dh} h {dm} min. {h} + {dh} h {dm} min: si sommano le ore, poi i minuti; 60 min fanno 1 h. Fine: {f}.', '{d} min = {dh} h {dm} min. {h} + {dh} h {dm} min: somam-se as horas e depois os minutos; 60 min fazem 1 h. Fim: {f}.'),
    minQ:T6('Combien de minutes y a-t-il dans {h} h {m} min ?', 'How many minutes are there in {h} h {m} min?', '¿Cuántos minutos hay en {h} h {m} min?', 'Wie viele Minuten sind {h} h {m} min?', 'Quanti minuti ci sono in {h} h {m} min?', 'Quantos minutos há em {h} h {m} min?'),
    minE:T6('1 h = 60 min, pas 100 ! {h} × 60 = {x}, puis {x} + {m} = {r} min.', '1 h = 60 min, not 100! {h} × 60 = {x}, then {x} + {m} = {r} min.', '¡1 h = 60 min, no 100! {h} × 60 = {x}, y luego {x} + {m} = {r} min.', '1 h = 60 min, nicht 100! {h} × 60 = {x}, dann {x} + {m} = {r} min.', '1 h = 60 min, non 100! {h} × 60 = {x}, poi {x} + {m} = {r} min.', '1 h = 60 min, não 100! {h} × 60 = {x}, depois {x} + {m} = {r} min.'),
    dureeQ:T6('Le train part à {a} et arrive à {b}. Combien de temps dure le trajet ?', 'The train leaves at {a} and arrives at {b}. How long is the journey?', 'El tren sale a las {a} y llega a las {b}. ¿Cuánto dura el viaje?',
      'Der Zug fährt um {a} ab und kommt um {b} an. Wie lange dauert die Fahrt?', 'Il treno parte alle {a} e arriva alle {b}. Quanto dura il viaggio?', 'O comboio parte às {a} e chega às {b}. Quanto tempo dura a viagem?'),
    dureeE:T6('On avance par étapes : de {a} à {c} il y a {x} min, puis de {c} à {b} il y a {y}. Total : {r}.', 'Count on in steps: from {a} to {c} is {x} min, then from {c} to {b} is {y}. Total: {r}.', 'Se avanza por etapas: de {a} a {c} hay {x} min, y de {c} a {b} hay {y}. Total: {r}.',
      'Schrittweise weiterzählen: von {a} bis {c} sind es {x} min, dann von {c} bis {b} {y}. Zusammen: {r}.', 'Si avanza a tappe: da {a} a {c} ci sono {x} min, poi da {c} a {b} ci sono {y}. In tutto: {r}.', 'Avança-se por etapas: de {a} a {c} são {x} min, depois de {c} a {b} são {y}. Total: {r}.'),
    // Mesures
    convQ:T6('Complète : {v} {u1} = … {u2}', 'Complete: {v} {u1} = … {u2}', 'Completa: {v} {u1} = … {u2}', 'Ergänze: {v} {u1} = … {u2}', 'Completa: {v} {u1} = … {u2}', 'Completa: {v} {u1} = … {u2}'),
    convE:T6('1 {u1} = {k} {u2}. Donc {v} {u1} = {v} × {k} = {r} {u2}.', '1 {u1} = {k} {u2}. So {v} {u1} = {v} × {k} = {r} {u2}.', '1 {u1} = {k} {u2}. Así que {v} {u1} = {v} × {k} = {r} {u2}.', '1 {u1} = {k} {u2}. Also {v} {u1} = {v} × {k} = {r} {u2}.', '1 {u1} = {k} {u2}. Quindi {v} {u1} = {v} × {k} = {r} {u2}.', '1 {u1} = {k} {u2}. Logo {v} {u1} = {v} × {k} = {r} {u2}.'),
    perRQ:T6('Un rectangle mesure {L} cm de long et {l} cm de large. Quel est son périmètre ?', 'A rectangle is {L} cm long and {l} cm wide. What is its perimeter?', 'Un rectángulo mide {L} cm de largo y {l} cm de ancho. ¿Cuál es su perímetro?',
      'Ein Rechteck ist {L} cm lang und {l} cm breit. Wie groß ist sein Umfang?', 'Un rettangolo è lungo {L} cm e largo {l} cm. Qual è il suo perimetro?', 'Um retângulo mede {L} cm de comprimento e {l} cm de largura. Qual é o seu perímetro?'),
    perRE:T6('Le périmètre, c’est le tour de la figure : {L} + {l} + {L} + {l} = 2 × ({L} + {l}) = {p} cm.', 'The perimeter is the distance around the shape: {L} + {l} + {L} + {l} = 2 × ({L} + {l}) = {p} cm.',
      'El perímetro es la vuelta a la figura: {L} + {l} + {L} + {l} = 2 × ({L} + {l}) = {p} cm.', 'Der Umfang ist der Weg einmal rundherum: {L} + {l} + {L} + {l} = 2 × ({L} + {l}) = {p} cm.',
      'Il perimetro è il giro della figura: {L} + {l} + {L} + {l} = 2 × ({L} + {l}) = {p} cm.', 'O perímetro é a volta à figura: {L} + {l} + {L} + {l} = 2 × ({L} + {l}) = {p} cm.'),
    perCQ:T6('Quel est le périmètre d’un carré de {c} cm de côté ?', 'What is the perimeter of a square with sides of {c} cm?', '¿Cuál es el perímetro de un cuadrado de {c} cm de lado?', 'Wie groß ist der Umfang eines Quadrats mit {c} cm Seitenlänge?', 'Qual è il perimetro di un quadrato di {c} cm di lato?', 'Qual é o perímetro de um quadrado com {c} cm de lado?'),
    perCE:T6('Un carré a 4 côtés égaux : 4 × {c} = {p} cm.', 'A square has 4 equal sides: 4 × {c} = {p} cm.', 'Un cuadrado tiene 4 lados iguales: 4 × {c} = {p} cm.', 'Ein Quadrat hat 4 gleich lange Seiten: 4 × {c} = {p} cm.', 'Un quadrato ha 4 lati uguali: 4 × {c} = {p} cm.', 'Um quadrado tem 4 lados iguais: 4 × {c} = {p} cm.'),
    // Données
    venteQ:T6('Le marchand a vendu {a} glaces lundi, {b} mardi et {c} mercredi. Combien en a-t-il vendu en tout ces trois jours ?', 'The seller sold {a} ice creams on Monday, {b} on Tuesday and {c} on Wednesday. How many did he sell altogether over the three days?',
      'El vendedor vendió {a} helados el lunes, {b} el martes y {c} el miércoles. ¿Cuántos vendió en total esos tres días?', 'Der Verkäufer hat am Montag {a}, am Dienstag {b} und am Mittwoch {c} Eis verkauft. Wie viele waren es an den drei Tagen zusammen?',
      'Il gelataio ha venduto {a} gelati lunedì, {b} martedì e {c} mercoledì. Quanti ne ha venduti in tutto nei tre giorni?', 'O vendedor vendeu {a} gelados na segunda, {b} na terça e {c} na quarta. Quantos vendeu ao todo nesses três dias?'),
    venteE:T6('On additionne les trois valeurs du tableau : {a} + {b} + {c} = {s}.', 'Add the three values from the table: {a} + {b} + {c} = {s}.', 'Se suman los tres valores de la tabla: {a} + {b} + {c} = {s}.', 'Die drei Werte der Tabelle addieren: {a} + {b} + {c} = {s}.', 'Si sommano i tre valori della tabella: {a} + {b} + {c} = {s}.', 'Somam-se os três valores da tabela: {a} + {b} + {c} = {s}.'),
    ecartQ:T6('Dans un tableau, la classe A a récolté {a} bouchons et la classe B {b}. Combien de bouchons la classe A a-t-elle récoltés de plus que la classe B ?', 'In a table, class A collected {a} bottle tops and class B {b}. How many more did class A collect than class B?',
      'En una tabla, la clase A ha recogido {a} tapones y la clase B {b}. ¿Cuántos tapones más ha recogido la clase A que la B?', 'Laut Tabelle hat Klasse A {a} Deckel gesammelt und Klasse B {b}. Wie viele Deckel hat Klasse A mehr gesammelt?',
      'In una tabella, la classe A ha raccolto {a} tappi e la classe B {b}. Quanti tappi in più ha raccolto la classe A?', 'Numa tabela, a turma A recolheu {a} tampas e a turma B {b}. Quantas tampas a mais recolheu a turma A?'),
    ecartE:T6('« Combien de plus » : on cherche l’écart, donc une soustraction : {a} − {b} = {s}.', '“How many more”: we want the difference, so subtract: {a} − {b} = {s}.', '«¿Cuántos más?»: se busca la diferencia, así que se resta: {a} − {b} = {s}.',
      '„Wie viele mehr“: Gesucht ist der Unterschied, also subtrahieren: {a} − {b} = {s}.', '«Quanti in più»: si cerca la differenza, quindi una sottrazione: {a} − {b} = {s}.', '«Quantas a mais»: procura-se a diferença, logo subtrai-se: {a} − {b} = {s}.'),
    barQ:T6('Sur un diagramme en barres, chaque carreau vaut {v} élèves. La barre du foot monte à {k} carreaux. Combien d’élèves ont choisi le foot ?', 'On a bar chart, each square stands for {v} pupils. The football bar reaches {k} squares. How many pupils chose football?',
      'En un diagrama de barras, cada cuadradito vale {v} alumnos. La barra del fútbol llega a {k} cuadraditos. ¿Cuántos alumnos eligieron el fútbol?', 'In einem Säulendiagramm steht jedes Kästchen für {v} Schüler. Die Fußballsäule reicht bis {k} Kästchen. Wie viele Schüler haben Fußball gewählt?',
      'In un diagramma a barre, ogni quadretto vale {v} alunni. La barra del calcio arriva a {k} quadretti. Quanti alunni hanno scelto il calcio?', 'Num gráfico de barras, cada quadrícula vale {v} alunos. A barra do futebol chega a {k} quadrículas. Quantos alunos escolheram futebol?'),
    barE:T6('On lit l’échelle : {k} carreaux × {v} = {r} élèves.', 'Read the scale: {k} squares × {v} = {r} pupils.', 'Se lee la escala: {k} cuadraditos × {v} = {r} alumnos.', 'Den Maßstab ablesen: {k} Kästchen × {v} = {r} Schüler.', 'Si legge la scala: {k} quadretti × {v} = {r} alunni.', 'Lê-se a escala: {k} quadrículas × {v} = {r} alunos.')
  });

  // Questions de géométrie : énoncé, bonne réponse, pièges, explication, en 6 langues.
  const GEO = [
    [T6('Combien d’angles droits a un rectangle ?', 'How many right angles does a rectangle have?', '¿Cuántos ángulos rectos tiene un rectángulo?', 'Wie viele rechte Winkel hat ein Rechteck?', 'Quanti angoli retti ha un rettangolo?', 'Quantos ângulos retos tem um retângulo?'),
     T6('4', '4', '4', '4', '4', '4'), [[T6('2', '2', '2', '2', '2', '2'), 'cm-figure'], [T6('0', '0', '0', '0', '0', '0'), 'cm-figure']],
     T6('Un rectangle est un quadrilatère qui a 4 angles droits ; ses côtés opposés ont la même longueur.', 'A rectangle is a quadrilateral with 4 right angles; its opposite sides are the same length.', 'Un rectángulo es un cuadrilátero con 4 ángulos rectos; sus lados opuestos miden lo mismo.', 'Ein Rechteck ist ein Viereck mit 4 rechten Winkeln; gegenüberliegende Seiten sind gleich lang.', 'Un rettangolo è un quadrilatero con 4 angoli retti; i lati opposti hanno la stessa lunghezza.', 'Um retângulo é um quadrilátero com 4 ângulos retos; os lados opostos têm o mesmo comprimento.')],
    [T6('Comment s’appellent deux droites qui se coupent en formant un angle droit ?', 'What are two lines called that cross at a right angle?', '¿Cómo se llaman dos rectas que se cortan formando un ángulo recto?', 'Wie heißen zwei Geraden, die sich im rechten Winkel schneiden?', 'Come si chiamano due rette che si incontrano formando un angolo retto?', 'Como se chamam duas retas que se cortam formando um ângulo reto?'),
     T6('perpendiculaires', 'perpendicular', 'perpendiculares', 'senkrecht zueinander', 'perpendicolari', 'perpendiculares'), [[T6('parallèles', 'parallel', 'paralelas', 'parallel', 'parallele', 'paralelas'), 'cm-droites'], [T6('égales', 'equal', 'iguales', 'gleich', 'uguali', 'iguais'), 'cm-droites']],
     T6('Perpendiculaires : elles se coupent à angle droit (on vérifie à l’équerre). Parallèles : elles ne se coupent jamais, l’écart reste le même.', 'Perpendicular: they cross at a right angle (check with a set square). Parallel: they never meet, the gap stays the same.', 'Perpendiculares: se cortan en ángulo recto (se comprueba con la escuadra). Paralelas: no se cortan nunca, la distancia es siempre igual.', 'Senkrecht: Sie schneiden sich im rechten Winkel (mit dem Geodreieck prüfen). Parallel: Sie schneiden sich nie, der Abstand bleibt gleich.', 'Perpendicolari: si incontrano ad angolo retto (si verifica con la squadra). Parallele: non si incontrano mai, la distanza resta uguale.', 'Perpendiculares: cortam-se em ângulo reto (verifica-se com o esquadro). Paralelas: nunca se cortam, a distância mantém-se.')],
    [T6('Comment s’appellent deux droites qui ne se coupent jamais ?', 'What are two lines called that never meet?', '¿Cómo se llaman dos rectas que no se cortan nunca?', 'Wie heißen zwei Geraden, die sich nie schneiden?', 'Come si chiamano due rette che non si incontrano mai?', 'Como se chamam duas retas que nunca se cortam?'),
     T6('parallèles', 'parallel', 'paralelas', 'parallel', 'parallele', 'paralelas'), [[T6('perpendiculaires', 'perpendicular', 'perpendiculares', 'senkrecht zueinander', 'perpendicolari', 'perpendiculares'), 'cm-droites'], [T6('sécantes', 'intersecting', 'secantes', 'sich schneidend', 'incidenti', 'concorrentes'), 'cm-droites']],
     T6('Des droites parallèles gardent toujours le même écart : comme les rails d’un train.', 'Parallel lines always keep the same gap, like train rails.', 'Las rectas paralelas mantienen siempre la misma distancia, como los raíles del tren.', 'Parallele Geraden haben immer denselben Abstand, wie Eisenbahnschienen.', 'Le rette parallele mantengono sempre la stessa distanza, come i binari del treno.', 'As retas paralelas mantêm sempre a mesma distância, como os carris do comboio.')],
    [T6('Quel quadrilatère a 4 côtés de même longueur et 4 angles droits ?', 'Which quadrilateral has 4 equal sides and 4 right angles?', '¿Qué cuadrilátero tiene 4 lados iguales y 4 ángulos rectos?', 'Welches Viereck hat 4 gleich lange Seiten und 4 rechte Winkel?', 'Quale quadrilatero ha 4 lati uguali e 4 angoli retti?', 'Que quadrilátero tem 4 lados iguais e 4 ângulos retos?'),
     T6('le carré', 'the square', 'el cuadrado', 'das Quadrat', 'il quadrato', 'o quadrado'), [[T6('le losange', 'the rhombus', 'el rombo', 'die Raute', 'il rombo', 'o losango'), 'cm-figure'], [T6('le rectangle', 'the rectangle', 'el rectángulo', 'das Rechteck', 'il rettangolo', 'o retângulo'), 'cm-figure']],
     T6('Le carré est à la fois un losange (4 côtés égaux) et un rectangle (4 angles droits).', 'A square is both a rhombus (4 equal sides) and a rectangle (4 right angles).', 'El cuadrado es a la vez un rombo (4 lados iguales) y un rectángulo (4 ángulos rectos).', 'Ein Quadrat ist zugleich eine Raute (4 gleiche Seiten) und ein Rechteck (4 rechte Winkel).', 'Il quadrato è insieme un rombo (4 lati uguali) e un rettangolo (4 angoli retti).', 'O quadrado é ao mesmo tempo um losango (4 lados iguais) e um retângulo (4 ângulos retos).')],
    [T6('Comment s’appelle un triangle qui a deux côtés de même longueur ?', 'What is a triangle with two sides of the same length called?', '¿Cómo se llama un triángulo con dos lados iguales?', 'Wie heißt ein Dreieck mit zwei gleich langen Seiten?', 'Come si chiama un triangolo con due lati uguali?', 'Como se chama um triângulo com dois lados iguais?'),
     T6('isocèle', 'isosceles', 'isósceles', 'gleichschenklig', 'isoscele', 'isósceles'), [[T6('équilatéral', 'equilateral', 'equilátero', 'gleichseitig', 'equilatero', 'equilátero'), 'cm-figure'], [T6('rectangle', 'right-angled', 'rectángulo', 'rechtwinklig', 'rettangolo', 'retângulo'), 'cm-figure']],
     T6('Isocèle ÷ 2 côtés égaux. Équilatéral : 3 côtés égaux. Rectangle : un angle droit.', 'Isosceles: 2 equal sides. Equilateral: 3 equal sides. Right-angled: one right angle.', 'Isósceles: 2 lados iguales. Equilátero: 3 lados iguales. Rectángulo: un ángulo recto.', 'Gleichschenklig: 2 gleiche Seiten. Gleichseitig: 3 gleiche Seiten. Rechtwinklig: ein rechter Winkel.', 'Isoscele: 2 lati uguali. Equilatero: 3 lati uguali. Rettangolo: un angolo retto.', 'Isósceles: 2 lados iguais. Equilátero: 3 lados iguais. Retângulo: um ângulo reto.')],
    [T6('Combien de côtés a un hexagone ?', 'How many sides does a hexagon have?', '¿Cuántos lados tiene un hexágono?', 'Wie viele Seiten hat ein Sechseck?', 'Quanti lati ha un esagono?', 'Quantos lados tem um hexágono?'),
     T6('6', '6', '6', '6', '6', '6'), [[T6('5', '5', '5', '5', '5', '5'), 'cm-figure'], [T6('8', '8', '8', '8', '8', '8'), 'cm-figure']],
     T6('Tri- 3, quadri- 4, penta- 5, hexa- 6, octo- 8 : l’hexagone a 6 côtés, comme une alvéole d’abeille.', 'Tri- 3, quadri- 4, penta- 5, hexa- 6, octa- 8: a hexagon has 6 sides, like a bee’s cell.', 'Tri- 3, cuadri- 4, penta- 5, hexa- 6, octo- 8: el hexágono tiene 6 lados, como una celdilla de abeja.', 'Drei-, Vier-, Fünf-, Sechs-, Achteck: Das Sechseck hat 6 Seiten, wie eine Bienenwabe.', 'Tri- 3, quadri- 4, penta- 5, esa- 6, otta- 8: l’esagono ha 6 lati, come una cella d’ape.', 'Tri- 3, quadri- 4, penta- 5, hexa- 6, octo- 8: o hexágono tem 6 lados, como um alvéolo de abelha.')],
    [T6('Dans un cercle, comment s’appelle un segment qui va du centre à un point du cercle ?', 'In a circle, what is a segment from the centre to a point on the circle called?', 'En una circunferencia, ¿cómo se llama un segmento que va del centro a un punto de ella?', 'Wie heißt im Kreis eine Strecke vom Mittelpunkt zu einem Punkt der Kreislinie?', 'In una circonferenza, come si chiama un segmento che va dal centro a un punto della circonferenza?', 'Numa circunferência, como se chama um segmento que vai do centro a um ponto dela?'),
     T6('un rayon', 'a radius', 'un radio', 'ein Radius', 'un raggio', 'um raio'), [[T6('un diamètre', 'a diameter', 'un diámetro', 'ein Durchmesser', 'un diametro', 'um diâmetro'), 'cm-cercle'], [T6('un côté', 'a side', 'un lado', 'eine Seite', 'un lato', 'um lado'), 'cm-cercle']],
     T6('Rayon : du centre au cercle. Diamètre : d’un bord à l’autre en passant par le centre ; il mesure 2 rayons.', 'Radius: from the centre to the circle. Diameter: from one side to the other through the centre; it is 2 radii long.', 'Radio: del centro a la circunferencia. Diámetro: de un lado a otro pasando por el centro; mide 2 radios.', 'Radius: vom Mittelpunkt zur Kreislinie. Durchmesser: von Rand zu Rand durch den Mittelpunkt; er ist 2 Radien lang.', 'Raggio: dal centro alla circonferenza. Diametro: da un bordo all’altro passando per il centro; misura 2 raggi.', 'Raio: do centro à circunferência. Diâmetro: de um lado ao outro passando pelo centro; mede 2 raios.')]
  ];
  const lg = () => Math.max(0, ['fr', 'en', 'es', 'de', 'it', 'pt'].indexOf(M.outils.LANGUE()));
  const geo = r => { const g = C(r, GEO), i = lg(); return Q(g[0][i], g[1][i], g[2].map(([v, k]) => [v[i], k]), g[3][i]); };

  const uniq = (bon, l) => { const vu = new Set([String(bon)]); return l.filter(([v]) => !vu.has(String(v)) && vu.add(String(v))); };
  const h = m => { m = ((m % 1440) + 1440) % 1440; const l = M.outils.LANGUE(); return Math.floor(m / 60) + (l === 'fr' ? ' h ' : ':') + String(m % 60).padStart(2, '0'); };
  const duree = m => m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0') + ' min';
  const G = {};
  const RANGS = [null, null, 'r2', 'r3', 'r4', 'r5'];

  G['CM1-entiers'] = r => CS('CM1-entiers', r, [() => {
      const n = E(r, 100000, 999999), k = E(r, 2, 5), c = Math.floor(n / 10 ** k) % 10, ch = String(n).split('').reverse();
      return Q(t('rangQ', { rang:t(RANGS[k]), n:nb(n) }), String(c), uniq(c, [[ch[k - 1], 'cm-rang'], [ch[k + 1] != null ? ch[k + 1] : ch[0], 'cm-rang'], [ch[0], 'cm-rang']]), t('rangE', { n:nb(n), rang:t(RANGS[k]), c })); },
    () => {
      const n = E(r, 10000, 99999), x = Math.floor(n / 100), c = x % 10;
      return Q(t('combQ', { n:nb(n) }), nb(x), uniq(nb(x), [[nb(c), 'cm-nombre-de'], [nb(Math.floor(n / 10)), 'cm-nombre-de'], [nb(Math.floor(n / 1000)), 'cm-nombre-de']]), t('combE', { n:nb(n), r:nb(x), c })); },
    () => {
      const d = [E(r, 1, 9), E(r, 0, 9), E(r, 0, 9), E(r, 0, 9), E(r, 0, 9)], v = d.reduce((s, x) => s * 10 + x, 0);
      const autres = [v - 10000 * E(r, 0, 1) - 1000 * E(r, 1, 2), Math.floor(v / 10) * 10 + (v % 10 === 9 ? 8 : 9) - 10, v - 100 * E(r, 1, 9)].filter(x => x > 9999 && x !== v);
      const g = Math.max(v, ...autres);
      return Q(t('grandQ'), nb(g), uniq(nb(g), [v].concat(autres).filter(x => x !== g).map(x => [nb(x), 'cm-comparer'])), t('grandE', { g:nb(g) })); },
    () => {
      const base = E(r, 1, 98) * 1000 + 999, s = base + 1;
      return Q(t('suivQ', { n:nb(base) }), nb(s), uniq(nb(s), [[nb(base + 10), 'cm-suivant'], [nb(Math.floor(base / 1000) * 1000 + 1000 - 1000 + 100), 'cm-suivant'], [nb(base - 1), 'cm-suivant']]), t('suivE', { n:nb(base), s:nb(s) })); }])();

  // Retenue oubliée : on additionne chiffre à chiffre sans garder les retenues.
  const sansRetenue = (a, b) => { let r = 0, p = 1; while(a || b){ r += ((a % 10 + b % 10) % 10) * p; a = Math.floor(a / 10); b = Math.floor(b / 10); p *= 10; } return r; };
  const inverse = (a, b) => { let r = 0, p = 1; while(a || b){ r += Math.abs(a % 10 - b % 10) * p; a = Math.floor(a / 10); b = Math.floor(b / 10); p *= 10; } return r; };
  G['CM1-addsous'] = r => CS('CM1-addsous', r, [() => {
      let a, b; do{ a = E(r, 1000, 89999); b = E(r, 100, 9999); }while(sansRetenue(a, b) === a + b);
      return Q(t('addQ', { a:nb(a), b:nb(b) }), nb(a + b), uniq(nb(a + b), [[nb(sansRetenue(a, b)), 'cm-retenue'], [nb(a + b + 100), 'cm-retenue'], [nb(a + b - 10), 'cm-calcul']]), t('addE', { a:nb(a), b:nb(b), s:nb(a + b) })); },
    () => {
      let a, b; do{ a = E(r, 2000, 99999); b = E(r, 100, a - 500); }while(inverse(a, b) === a - b);
      return Q(t('subQ', { a:nb(a), b:nb(b) }), nb(a - b), uniq(nb(a - b), [[nb(inverse(a, b)), 'cm-soustraction'], [nb(a - b + 10), 'cm-soustraction'], [nb(a + b), 'cm-operation']]), t('subE', { a:nb(a), b:nb(b), s:nb(a - b) })); },
    () => {
      const a = E(r, 200, 2000), b = E(r, 20, 300), c = E(r, 20, 300), x = a + b, s = x - c;
      return Q(t('pbQ', { a:nb(a), b:nb(b), c:nb(c) }), nb(s), uniq(nb(s), [[nb(a + b + c), 'cm-probleme-etapes'], [nb(a - b - c), 'cm-probleme-etapes'], [nb(a - c), 'cm-probleme-etapes']]), t('pbE', { a:nb(a), b:nb(b), c:nb(c), x:nb(x), s:nb(s) })); }])();

  const sansRetMul = (a, b) => { let r = 0, p = 1; while(a){ r += ((a % 10) * b % 10) * p; a = Math.floor(a / 10); p *= 10; } return r; };
  G['CM1-multiplication'] = r => CS('CM1-multiplication', r, [() => {
      const a = E(r, 6, 9), b = E(r, 6, 9), p = a * b;
      return Q(t('mulQ', { a, b }), nb(p), uniq(nb(p), [[nb(a * (b + 1)), 'cm-table'], [nb(a * (b - 1)), 'cm-table'], [nb(a + b), 'cm-operation']]), t('tableE', { a, b, p, b1:b - 1, q:a * (b - 1) })); },
    () => {
      const a = E(r, 12, 950), z = E(r, 1, 3), b = 10 ** z, p = a * b;
      return Q(t('mulQ', { a:nb(a), b:nb(b) }), nb(p), uniq(nb(p), [[nb(a * b / 10), 'cm-zeros'], [nb(a * b * 10), 'cm-zeros'], [nb(a + b), 'cm-operation']]), t('zeroE', { a:nb(a), b:nb(b), z, p:nb(p) })); },
    () => {
      let a, b; do{ a = E(r, 102, 989); b = E(r, 3, 9); }while(sansRetMul(a, b) === a * b);
      return Q(t('mulQ', { a, b }), nb(a * b), uniq(nb(a * b), [[nb(sansRetMul(a, b)), 'cm-retenue'], [nb(a * b + b), 'cm-table'], [nb(a * b - 10 * b), 'cm-table']]), t('poseeE', { a, b, p:nb(a * b) })); },
    () => {
      const a = E(r, 23, 98), u = E(r, 2, 9), d = E(r, 1, 9), b = d * 10 + u, p1 = a * u, p2 = a * d * 10;
      return Q(t('mulQ', { a, b }), nb(a * b), uniq(nb(a * b), [[nb(p1 + a * d), 'cm-decalage'], [nb(a * u + a * d * 100), 'cm-decalage'], [nb(a * b + a), 'cm-table']]), t('deuxE', { a, b, u, d, p1:nb(p1), p2:nb(p2), p:nb(a * b) })); }])();

  G['CM1-division'] = r => CS('CM1-division', r, [() => {
      const d = E(r, 3, 9), q = E(r, 12, 120), rr = E(r, 1, d - 1), n = d * q + rr;
      const qr = (a, b) => t('qr', { q:nb(a), r:nb(b) });
      return Q(t('divQ', { n:nb(n), d }), qr(q, rr), uniq(qr(q, rr), [[qr(q - 1, rr + d), 'cm-reste-grand'], [qr(q + 1, 0), 'cm-reste-oublie'], [qr(q, d - rr), 'cm-reste-grand']]), t('divE', { d, q:nb(q), p:nb(d * q), n:nb(n), r:rr })); },
    () => {
      const d = E(r, 3, 9), q = E(r, 8, 60), n = d * q;
      return Q(t('partQ', { n:nb(n), d }), nb(q), uniq(nb(q), [[nb(n - d), 'cm-operation'], [nb(n * d), 'cm-operation'], [nb(q + 1), 'cm-table']]), t('partE', { n:nb(n), d, q:nb(q) })); },
    () => {
      const d = C(r, [6, 10, 12]), q = E(r, 3, 25), rr = E(r, 1, d - 1), n = d * q + rr;
      return Q(t('boiteQ', { n, d }), nb(q + 1), uniq(nb(q + 1), [[nb(q), 'cm-reste-oublie'], [nb(rr), 'cm-reste-oublie'], [nb(n - d), 'cm-operation']]), t('boiteE', { n, d, q, r:rr, q1:q + 1 })); }])();

  G['CM1-calcul-mental'] = r => CS('CM1-calcul-mental', r, [() => {
      const n = E(r, 26, 499), d1 = Math.floor(n / 10) * 20, d2 = (n % 10) * 2;
      return Q(t('doubleQ', { n }), nb(2 * n), uniq(nb(2 * n), [[nb(d1 + (n % 10)), 'cm-double'], [nb(n + 2), 'cm-double'], [nb(Math.floor(n / 2)), 'cm-double']]), t('doubleE', { d1:nb(d1), d2, r:nb(2 * n) })); },
    () => {
      const x = E(r, 13, 499), n = 2 * x;
      return Q(t('moitieQ', { n:nb(n) }), nb(x), uniq(nb(x), [[nb(n * 2), 'cm-double'], [nb(x + 5), 'cm-calcul'], [nb(n - 2), 'cm-double']]), t('moitieE', { n:nb(n), r:nb(x) })); },
    () => {
      const n = E(r, 11, 98) * 10 + C(r, [0, 0, 5]), m = Math.ceil((n + 1) / 100) * 100, a = m - n, b = 1000 - m;
      return Q(t('complQ', { n }), nb(1000 - n), uniq(nb(1000 - n), [[nb(1000 - n + 100), 'cm-complement'], [nb(1000 - n - 10), 'cm-complement'], [nb(900 - n + 10 < 0 ? 1000 - n + 10 : 1000 - n + 10), 'cm-complement']]), t('complE', { n, a, m, b, r:nb(1000 - n) })); },
    () => {
      const n = 2 * E(r, 7, 99), d = n * 10;
      return Q(t('cinqQ', { n }), nb(n * 5), uniq(nb(n * 5), [[nb(d), 'cm-calcul'], [nb(n + 5), 'cm-operation'], [nb(n * 5 + 5), 'cm-table']]), t('cinqE', { n, d:nb(d), r:nb(n * 5) })); }])();

  G['CM1-fractions'] = r => CS('CM1-fractions', r, [() => {
      const n = C(r, [4, 6, 8, 10, 12]), k = E(r, 1, n - 1);
      return Q(t('colQ', { n, k }), k + '/' + n, uniq(k + '/' + n, [[n + '/' + k, 'cm-fraction-inverse'], [k + '/' + (n - k), 'cm-fraction-parts'], [(n - k) + '/' + n, 'cm-fraction-parts']]), t('colE', { n, k })); },
    () => {
      const b = E(r, 2, 10), a = C(r, [E(r, 1, b - 1), b, E(r, b + 1, 3 * b)]), c = a < b ? t('pp1') : a === b ? t('eg1') : t('pg1');
      return Q(t('unQ', { a, b }), c, [t('pp1'), t('eg1'), t('pg1')].filter(x => x !== c).map(x => [x, 'cm-fraction-unite']), t('unE', { a, b, c })); },
    () => {
      const b = E(r, 3, 10), k = E(r, 1, b - 1), a = b + k;
      return Q(t('decoQ', { a, b }), k + '/' + b, uniq(k + '/' + b, [[a + '/' + b, 'cm-fraction-unite'], [k + '/' + a, 'cm-fraction-unite'], ['1/' + b, 'cm-fraction-unite']]), t('decoE', { a, b, k })); }])();

  const dec = (x, d) => nb(x, d);
  G['CM1-decimaux'] = r => CS('CM1-decimaux', r, [() => {
      const b = C(r, [10, 100]), a = b === 10 ? E(r, 11, 199) : E(r, 101, 1999), v = a / b, u = b === 10 ? t('u10') : t('u100');
      return Q(t('dixQ', { a, b }), dec(v), uniq(dec(v), [[dec(b === 10 ? v / 10 : v * 10), 'cm-virgule'], [nb(Math.floor(a / b)) + (M.outils.LANGUE() === 'en' ? '.' : ',') + b, 'cm-virgule'], [dec(v * b), 'cm-virgule']]), t('dixE', { a, b, u, r:dec(v) })); },
    () => {
      const e = E(r, 0, 9), x = E(r, 2, 8), y = E(r, 10, 99), A = e + x / 10, B = e + y / 100, g = A > B ? A : B;
      return Q(t('cmpQ', { a:dec(A), b:dec(B) }), dec(g), [[dec(g === A ? B : A), 'decimal-longueur']], t('cmpE', { x, y:Math.floor(y / 10), a2:dec(A) + '0', b2:dec(B), g:dec(g) })); },
    () => {
      const e = E(r, 1, 99), d1 = E(r, 1, 9), d2 = E(r, 1, 9), n = e + d1 / 10 + d2 / 100;
      return Q(t('dixiemeQ', { n:dec(n, 2) }), String(d1), uniq(d1, [[d2, 'cm-rang-decimal'], [e % 10, 'cm-rang-decimal'], [d1 + d2, 'cm-calcul']]), t('dixiemeE', { n:dec(n, 2), c:d1 })); }])();

  G['CM1-problemes'] = r => CS('CM1-problemes', r, [() => {
      const a = E(r, 12, 90), b = E(r, 5, 40), hh = a + b, s = a + hh;
      return Q(t('plusQ', { a, b }), nb(s), uniq(nb(s), [[nb(a + b), 'cm-probleme-etapes'], [nb(hh), 'cm-probleme-etapes'], [nb(2 * a), 'cm-probleme-etapes']]), t('plusE', { a, b, h:hh, s })); },
    () => {
      const p = E(r, 20, 60), k = E(r, 4, 12), f = E(r, 3, p - 5);
      return Q(t('paqQ', { p, k, f }), nb(f * k), uniq(nb(f * k), [[nb(p * k), 'cm-donnee-inutile'], [nb(f + k), 'cm-operation'], [nb((p - f) * k), 'cm-donnee-inutile']]), t('paqE', { p, k, f, r:nb(f * k) })); },
    () => {
      const a = C(r, [35, 40, 45, 50, 55]), q = E(r, 2, 6), rr = E(r, 1, a - 1), n = a * q + rr;
      return Q(t('busQ', { a, n }), nb(q + 1), uniq(nb(q + 1), [[nb(q), 'cm-reste-oublie'], [nb(q + 2), 'cm-calcul'], [nb(rr), 'cm-reste-oublie']]), t('busE', { a, n, q, r:rr, q1:q + 1 })); }])();

  G['CM1-durees'] = r => CS('CM1-durees', r, [() => {
      const debut = E(r, 9, 20) * 60 + C(r, [0, 15, 30, 40, 45, 50]), d = E(r, 70, 150), f = debut + d;
      const faux100 = Math.floor(debut / 60) * 60 + Math.floor(((debut % 60) + d) / 100) * 60 + ((debut % 60) + d) % 100;
      return Q(t('finQ', { h:h(debut), d }), h(f), uniq(h(f), [[h(faux100), 'cm-base60'], [h(debut + d - 60), 'cm-base60'], [h(f + 40), 'cm-base60']]), t('finE', { d, dh:Math.floor(d / 60), dm:d % 60, h:h(debut), f:h(f) })); },
    () => {
      const hh = E(r, 1, 5), m = E(r, 5, 55), x = hh * 60;
      return Q(t('minQ', { h:hh, m }), nb(x + m), uniq(nb(x + m), [[nb(hh * 100 + m), 'cm-base60'], [nb(hh + m), 'cm-base60'], [nb(x), 'cm-base60']]), t('minE', { h:hh, m, x, r:nb(x + m) })); },
    () => {
      const a = E(r, 7, 15) * 60 + C(r, [10, 20, 35, 40, 45, 50]), d = E(r, 40, 200), b = a + d, c = Math.ceil(a / 60) * 60;
      return Q(t('dureeQ', { a:h(a), b:h(b) }), duree(d), uniq(duree(d), [[duree(Math.floor(b / 60) * 60 - Math.floor(a / 60) * 60 + ((b % 60) - (a % 60) + 100) % 100), 'cm-base60'], [duree(d + 40), 'cm-base60'], [duree(d - 20 > 0 ? d - 20 : d + 20), 'cm-base60']]),
        t('dureeE', { a:h(a), b:h(b), c:h(c), x:c - a, y:duree(b - c), r:duree(d) })); }])();

  const UNITES = [['km', 'm', 1000], ['m', 'cm', 100], ['m', 'mm', 1000], ['cm', 'mm', 10], ['kg', 'g', 1000], ['L', 'cL', 100], ['L', 'mL', 1000]];
  G['CM1-mesures'] = r => CS('CM1-mesures', r, [() => {
      const [u1, u2, k] = C(r, UNITES), v = E(r, 2, 9), res = v * k;
      return Q(t('convQ', { v, u1, u2 }), nb(res), uniq(nb(res), [[nb(res / 10), 'cm-conversion'], [nb(res * 10), 'cm-conversion'], [nb(v + k), 'cm-operation']]), t('convE', { u1, u2, k:nb(k), v, r:nb(res) })); },
    () => {
      const L = E(r, 6, 25), l = E(r, 2, L - 1), p = 2 * (L + l);
      return Q(t('perRQ', { L, l }), p + ' cm', uniq(p + ' cm', [[L * l + ' cm', 'cm-perimetre-aire'], [L + l + ' cm', 'cm-perimetre-moitie'], [(2 * L + l) + ' cm', 'cm-perimetre-moitie']]), t('perRE', { L, l, p })); },
    () => {
      const c = E(r, 3, 15), p = 4 * c;
      return Q(t('perCQ', { c }), p + ' cm', uniq(p + ' cm', [[c * c + ' cm', 'cm-perimetre-aire'], [2 * c + ' cm', 'cm-perimetre-moitie'], [c + 4 + ' cm', 'cm-operation']]), t('perCE', { c, p })); }])();

  G['CM1-geometrie'] = geo;

  G['CM1-donnees'] = r => CS('CM1-donnees', r, [() => {
      const a = E(r, 12, 60), b = E(r, 12, 60), c = E(r, 12, 60), s = a + b + c;
      return Q(t('venteQ', { a, b, c }), nb(s), uniq(nb(s), [[nb(a + b), 'cm-donnees-lecture'], [nb(Math.max(a, b, c)), 'cm-donnees-lecture'], [nb(s + 10), 'cm-calcul']]), t('venteE', { a, b, c, s })); },
    () => {
      const b = E(r, 40, 300), a = b + E(r, 12, 150);
      return Q(t('ecartQ', { a, b }), nb(a - b), uniq(nb(a - b), [[nb(a + b), 'cm-operation'], [nb(a), 'cm-donnees-lecture'], [nb(a - b + 10), 'cm-calcul']]), t('ecartE', { a, b, s:nb(a - b) })); },
    () => {
      const v = C(r, [2, 5, 10]), k = E(r, 3, 12);
      return Q(t('barQ', { v, k }), nb(k * v), uniq(nb(k * v), [[nb(k), 'cm-echelle'], [nb(k + v), 'cm-echelle'], [nb(k * v + v), 'cm-echelle']]), t('barE', { k, v, r:nb(k * v) })); }])();

  // ═════════ Erreurs classiques (CM1 et CM2) ═════════
  const L6 = (fr, en, es, de, it, pt) => ({ fr, en, es, de, it, pt });
  const err = (e, s, v) => [e, s, v];
  const erreurs = {
    'cm-rang':L6(err('Les rangs se lisent de droite à gauche : unités, dizaines, centaines, puis la classe des mille. Écris le nombre dans un tableau de numération pour ne pas glisser.', 'Ce chiffre habite juste à côté !', 'Le bon chiffre était sur le palier voisin.'),
      err('Read the places from right to left: ones, tens, hundreds, then the thousands. Write the number in a place-value chart so you do not slip.', 'That digit lives next door!', 'The right digit was on the next landing.'),
      err('Los órdenes se leen de derecha a izquierda: unidades, decenas, centenas y luego los millares. Escribe el número en una tabla de valor posicional.', '¡Esa cifra vive en la puerta de al lado!', 'La cifra buena estaba en el rellano de al lado.'),
      err('Die Stellen liest man von rechts nach links: Einer, Zehner, Hunderter, dann die Tausender. Schreib die Zahl in eine Stellenwerttafel.', 'Diese Ziffer wohnt nebenan!', 'Die richtige Ziffer stand eine Etage weiter.'),
      err('Le posizioni si leggono da destra a sinistra: unità, decine, centinaia, poi le migliaia. Scrivi il numero in una tabella delle posizioni.', 'Quella cifra abita nella porta accanto!', 'La cifra giusta era al piano accanto.'),
      err('As ordens leem-se da direita para a esquerda: unidades, dezenas, centenas e depois os milhares. Escreve o número num quadro de ordens.', 'Esse algarismo mora mesmo ao lado!', 'O algarismo certo estava no patamar ao lado.')),
    'cm-nombre-de':L6(err('« Combien de centaines EN TOUT » : on garde tout ce qui est à gauche du chiffre des centaines, lui compris. Ce n’est pas seulement le chiffre des centaines.', 'Tu as compté une seule rangée de la bibliothèque !', 'Il manque les centaines cachées dans les milliers.'),
      err('“How many hundreds ALTOGETHER”: keep everything to the left of the hundreds digit, including it. It is not just the hundreds digit.', 'You counted only one shelf of the bookcase!', 'The hundreds hidden in the thousands went missing.'),
      err('«¿Cuántas centenas EN TOTAL?»: se toma todo lo que está a la izquierda de la cifra de las centenas, incluida ella. No es solo la cifra de las centenas.', '¡Contaste un solo estante de la librería!', 'Faltan las centenas escondidas en los millares.'),
      err('„Wie viele Hunderter INSGESAMT“: Alles links von der Hunderterziffer zählt mit, sie selbst eingeschlossen. Es ist nicht nur die Hunderterziffer.', 'Du hast nur ein Regalbrett gezählt!', 'Die Hunderter in den Tausendern fehlen.'),
      err('«Quante centinaia IN TUTTO»: si tiene tutto ciò che sta a sinistra della cifra delle centinaia, compresa. Non è solo la cifra delle centinaia.', 'Hai contato un solo ripiano della libreria!', 'Mancano le centinaia nascoste nelle migliaia.'),
      err('«Quantas centenas AO TODO»: fica tudo o que está à esquerda do algarismo das centenas, incluindo-o. Não é só o algarismo das centenas.', 'Contaste só uma prateleira da estante!', 'Faltam as centenas escondidas nos milhares.')),
    'cm-comparer':L6(err('Pour comparer, on regarde d’abord le nombre de chiffres, puis le premier chiffre à gauche ; s’ils sont égaux, le suivant.', 'Ce nombre s’est mis sur la pointe des pieds, mais il est plus petit !', 'Raté : le plus grand était juste à côté.'),
      err('To compare, first look at how many digits, then the first digit on the left; if they are equal, the next one.', 'That number stood on tiptoe, but it is smaller!', 'Missed: the largest was right next to it.'),
      err('Para comparar, mira primero cuántas cifras hay, luego la primera de la izquierda; si son iguales, la siguiente.', '¡Ese número se puso de puntillas, pero es más pequeño!', 'Fallo: el mayor estaba justo al lado.'),
      err('Zum Vergleichen erst die Anzahl der Ziffern, dann die erste Ziffer links; sind sie gleich, die nächste.', 'Diese Zahl hat sich auf die Zehenspitzen gestellt, ist aber kleiner!', 'Daneben: Die größte stand gleich daneben.'),
      err('Per confrontare si guarda prima il numero di cifre, poi la prima cifra a sinistra; se sono uguali, la successiva.', 'Quel numero si è messo in punta di piedi, ma è più piccolo!', 'Mancato: il più grande era lì accanto.'),
      err('Para comparar, olha primeiro para o número de algarismos e depois para o primeiro à esquerda; se forem iguais, o seguinte.', 'Esse número pôs-se em bicos de pés, mas é mais pequeno!', 'Falhou: o maior estava mesmo ao lado.')),
    'cm-suivant':L6(err('Ajouter 1 à un nombre qui finit par 999 : comme un compteur, les 9 deviennent 0 et le rang suivant augmente de 1.', 'Le compteur de la voiture n’a pas tourné comme ça !', 'Tu as sauté plus d’une case.'),
      err('Adding 1 to a number ending in 999: like a counter, the 9s become 0s and the next place goes up by 1.', 'A car’s counter does not roll over like that!', 'You jumped more than one square.'),
      err('Sumar 1 a un número que termina en 999: como un contador, los 9 pasan a 0 y el orden siguiente aumenta en 1.', '¡El cuentakilómetros no gira así!', 'Saltaste más de una casilla.'),
      err('1 zu einer Zahl mit 999 am Ende addieren: wie ein Zähler werden die Neunen zu Nullen, und die nächste Stelle steigt um 1.', 'So dreht kein Kilometerzähler!', 'Du bist mehr als ein Feld gesprungen.'),
      err('Aggiungere 1 a un numero che finisce con 999: come un contatore, i 9 diventano 0 e la posizione successiva aumenta di 1.', 'Il contachilometri non gira così!', 'Hai saltato più di una casella.'),
      err('Somar 1 a um número que acaba em 999: como um contador, os 9 passam a 0 e a ordem seguinte aumenta 1.', 'O conta-quilómetros não roda assim!', 'Saltaste mais do que uma casa.')),
    'cm-retenue':L6(err('Quand un résultat dépasse 9 dans une colonne, on écrit les unités et on reporte la retenue dans la colonne suivante.', 'Une retenue s’est fait la malle !', 'La retenue est restée au vestiaire.'),
      err('When a column adds up to more than 9, write the ones and carry the rest to the next column.', 'A carry has done a runner!', 'The carry stayed in the changing room.'),
      err('Cuando una columna pasa de 9, se escriben las unidades y se lleva el resto a la columna siguiente.', '¡Una llevada se ha escapado!', 'La llevada se quedó en el vestuario.'),
      err('Wenn eine Spalte mehr als 9 ergibt, schreibt man die Einer und überträgt den Rest in die nächste Spalte.', 'Ein Übertrag hat sich aus dem Staub gemacht!', 'Der Übertrag ist in der Umkleide geblieben.'),
      err('Quando una colonna supera 9, si scrivono le unità e si riporta il resto nella colonna successiva.', 'Un riporto se l’è svignata!', 'Il riporto è rimasto negli spogliatoi.'),
      err('Quando uma coluna passa de 9, escrevem-se as unidades e transporta-se o resto para a coluna seguinte.', 'Um transporte pôs-se a andar!', 'O transporte ficou no balneário.')),
    'cm-soustraction':L6(err('En soustraction, on ne retourne pas les chiffres : si le chiffre du haut est trop petit, on ajoute une dizaine en haut et une en bas au rang suivant.', 'Tu as retiré le petit au grand dans chaque colonne : la soustraction n’aime pas ça !', 'Ta soustraction a fait demi-tour en plein milieu.'),
      err('In a subtraction, do not swap the digits: if the top digit is too small, add ten to it and one more to the next place below.', 'You took the small from the big in every column: subtraction does not like that!', 'Your subtraction turned round halfway.'),
      err('En la resta no se dan la vuelta las cifras: si la de arriba es menor, se le suman diez y se lleva una al orden siguiente.', '¡Restaste el pequeño al grande en cada columna: a la resta no le gusta!', 'Tu resta dio media vuelta a mitad de camino.'),
      err('Beim Subtrahieren tauscht man die Ziffern nicht: Ist die obere zu klein, nimmt man zehn dazu und rechnet beim nächsten Stellenwert eins mehr ab.', 'Du hast in jeder Spalte das Kleine vom Großen abgezogen: Das mag die Subtraktion nicht!', 'Deine Subtraktion hat mittendrin kehrtgemacht.'),
      err('Nella sottrazione non si scambiano le cifre: se quella in alto è troppo piccola, si aggiunge una decina in alto e una in basso alla posizione successiva.', 'Hai tolto il piccolo dal grande in ogni colonna: alla sottrazione non piace!', 'La tua sottrazione ha fatto dietrofront a metà.'),
      err('Na subtração não se trocam os algarismos: se o de cima for menor, junta-se uma dezena em cima e uma em baixo na ordem seguinte.', 'Tiraste o pequeno ao grande em cada coluna: a subtração não gosta disso!', 'A tua subtração deu meia-volta a meio.')),
    'cm-operation':L6(err('Choisis l’opération selon la situation : ajouter, enlever, répéter (×) ou partager (÷). Relis la question avant de calculer.', 'Bonne opération… pour un autre problème !', 'Tu as pris le mauvais outil dans la trousse.'),
      err('Choose the operation from the situation: add, take away, repeat (×) or share (÷). Read the question again before calculating.', 'Right operation… for a different problem!', 'You took the wrong tool from the pencil case.'),
      err('Elige la operación según la situación: sumar, quitar, repetir (×) o repartir (÷). Vuelve a leer la pregunta antes de calcular.', '¡Buena operación… para otro problema!', 'Sacaste la herramienta equivocada del estuche.'),
      err('Wähle die Rechenart nach der Situation: dazutun, wegnehmen, wiederholen (×) oder verteilen (÷). Lies die Frage noch einmal, bevor du rechnest.', 'Richtige Rechnung… für eine andere Aufgabe!', 'Du hast das falsche Werkzeug aus dem Mäppchen genommen.'),
      err('Scegli l’operazione in base alla situazione: aggiungere, togliere, ripetere (×) o dividere (÷). Rileggi la domanda prima di calcolare.', 'Operazione giusta… per un altro problema!', 'Hai preso l’attrezzo sbagliato dall’astuccio.'),
      err('Escolhe a operação conforme a situação: juntar, tirar, repetir (×) ou repartir (÷). Relê a pergunta antes de calcular.', 'Boa operação… para outro problema!', 'Tiraste a ferramenta errada do estojo.')),
    'cm-calcul':L6(err('Le raisonnement est bon, mais une erreur de calcul s’est glissée : refais le calcul en posant l’opération ou en vérifiant par l’opération inverse.', 'Presque ! Un petit caillou dans le calcul.', 'Le chemin était bon, la dernière marche a glissé.'),
      err('The reasoning is right, but a calculation slip crept in: redo it in columns or check with the inverse operation.', 'Almost! A little pebble in the sum.', 'The path was right, the last step slipped.'),
      err('El razonamiento es bueno, pero se coló un error de cálculo: rehaz la operación o compruébala con la operación inversa.', '¡Casi! Una piedrecita en el cálculo.', 'El camino era bueno, el último escalón resbaló.'),
      err('Der Gedanke stimmt, aber ein Rechenfehler hat sich eingeschlichen: Rechne schriftlich nach oder mach die Probe mit der Umkehraufgabe.', 'Fast! Ein kleines Steinchen in der Rechnung.', 'Der Weg war richtig, die letzte Stufe ist gerutscht.'),
      err('Il ragionamento è giusto, ma si è infilato un errore di calcolo: rifai l’operazione in colonna o verifica con l’operazione inversa.', 'Quasi! Un sassolino nel calcolo.', 'La strada era giusta, l’ultimo gradino è scivolato.'),
      err('O raciocínio está certo, mas escapou um erro de cálculo: refaz a conta ou verifica com a operação inversa.', 'Quase! Uma pedrinha no cálculo.', 'O caminho era bom, o último degrau escorregou.')),
    'cm-probleme-etapes':L6(err('Ce problème a plusieurs étapes : cherche d’abord le résultat intermédiaire, puis utilise-le pour répondre à la vraie question.', 'Tu t’es arrêté à la première gare !', 'Une étape a été sautée en route.'),
      err('This problem has several steps: find the intermediate result first, then use it to answer the real question.', 'You got off at the first station!', 'A step was skipped on the way.'),
      err('Este problema tiene varias etapas: busca primero el resultado intermedio y luego úsalo para responder a la verdadera pregunta.', '¡Te bajaste en la primera estación!', 'Se saltó una etapa por el camino.'),
      err('Diese Aufgabe hat mehrere Schritte: Erst das Zwischenergebnis suchen, dann damit die eigentliche Frage beantworten.', 'Du bist am ersten Bahnhof ausgestiegen!', 'Unterwegs wurde ein Schritt übersprungen.'),
      err('Questo problema ha più passaggi: cerca prima il risultato intermedio, poi usalo per rispondere alla vera domanda.', 'Sei sceso alla prima stazione!', 'Un passaggio è stato saltato per strada.'),
      err('Este problema tem várias etapas: procura primeiro o resultado intermédio e depois usa-o para responder à verdadeira pergunta.', 'Saíste na primeira estação!', 'Saltou-se uma etapa pelo caminho.')),
    'cm-table':L6(err('Revois la table : un produit voisin n’est pas le bon. Astuce : pars d’un résultat connu et ajoute ou retire une fois le nombre.', 'Tu es tombé sur la case d’à côté de la table !', 'La table a bégayé.'),
      err('Go over the times table again: a neighbouring product is not the right one. Tip: start from a fact you know and add or take away the number once.', 'You landed on the square next door in the table!', 'The times table stuttered.'),
      err('Repasa la tabla: un producto vecino no es el bueno. Truco: parte de un resultado conocido y suma o resta una vez el número.', '¡Caíste en la casilla de al lado de la tabla!', 'La tabla tartamudeó.'),
      err('Wiederhole das Einmaleins: Ein Nachbarprodukt ist nicht das richtige. Tipp: Von einer bekannten Aufgabe ausgehen und die Zahl einmal dazu oder weg rechnen.', 'Du bist im Einmaleins aufs Nachbarfeld gerutscht!', 'Das Einmaleins hat gestottert.'),
      err('Ripassa la tabellina: un prodotto vicino non è quello giusto. Trucco: parti da un risultato che conosci e aggiungi o togli una volta il numero.', 'Sei finito nella casella accanto della tabellina!', 'La tabellina ha balbettato.'),
      err('Revê a tabuada: um produto vizinho não é o certo. Dica: parte de um resultado que sabes e soma ou tira uma vez o número.', 'Caíste na casa ao lado da tabuada!', 'A tabuada gaguejou.')),
    'cm-zeros':L6(err('× 10 : un zéro de plus ; × 100 : deux zéros ; × 1 000 : trois zéros (pour un nombre entier).', 'Les zéros ont fait la fête sans être invités !', 'Un zéro de trop ou de moins, et tout change d’étage.'),
      err('× 10: one more zero; × 100: two zeros; × 1,000: three zeros (for a whole number).', 'The zeros threw a party without an invitation!', 'One zero too many or too few, and everything changes floor.'),
      err('× 10: un cero más; × 100: dos ceros; × 1 000: tres ceros (para un número entero).', '¡Los ceros hicieron una fiesta sin invitación!', 'Un cero de más o de menos y todo cambia de piso.'),
      err('× 10: eine Null mehr; × 100: zwei Nullen; × 1 000: drei Nullen (bei ganzen Zahlen).', 'Die Nullen haben ungebeten gefeiert!', 'Eine Null zu viel oder zu wenig, und alles wechselt das Stockwerk.'),
      err('× 10: uno zero in più; × 100: due zeri; × 1 000: tre zeri (per un numero intero).', 'Gli zeri hanno fatto festa senza invito!', 'Uno zero di troppo o di meno e tutto cambia piano.'),
      err('× 10: mais um zero; × 100: dois zeros; × 1 000: três zeros (para um número inteiro).', 'Os zeros fizeram uma festa sem convite!', 'Um zero a mais ou a menos e tudo muda de andar.')),
    'cm-decalage':L6(err('Multiplier par un nombre à deux chiffres : la ligne des dizaines se décale d’un rang (on multiplie par 10 × le chiffre des dizaines).', 'La deuxième ligne a oublié de se pousser !', 'Sans décalage, les dizaines se prennent pour des unités.'),
      err('Multiplying by a two-digit number: the tens line shifts one place (you multiply by 10 × the tens digit).', 'The second line forgot to move over!', 'Without the shift, the tens think they are ones.'),
      err('Multiplicar por un número de dos cifras: la línea de las decenas se desplaza un lugar (se multiplica por 10 × la cifra de las decenas).', '¡La segunda línea se olvidó de correrse!', 'Sin desplazamiento, las decenas se creen unidades.'),
      err('Mit einer zweistelligen Zahl multiplizieren: Die Zehnerzeile rückt eine Stelle ein (man multipliziert mit 10 × Zehnerziffer).', 'Die zweite Zeile hat vergessen einzurücken!', 'Ohne Einrücken halten sich die Zehner für Einer.'),
      err('Moltiplicare per un numero di due cifre: la riga delle decine si sposta di una posizione (si moltiplica per 10 × la cifra delle decine).', 'La seconda riga si è scordata di spostarsi!', 'Senza spostamento, le decine si credono unità.'),
      err('Multiplicar por um número de dois algarismos: a linha das dezenas desloca-se uma ordem (multiplica-se por 10 × o algarismo das dezenas).', 'A segunda linha esqueceu-se de chegar para o lado!', 'Sem deslocamento, as dezenas julgam-se unidades.')),
    'cm-reste-grand':L6(err('Le reste doit toujours être plus petit que le diviseur ; sinon, on peut encore mettre une fois le diviseur dans le quotient.', 'Ton reste est plus gros que le diviseur : il reste de la place dans le quotient !', 'Un reste aussi gros, c’est une part oubliée.'),
      err('The remainder must always be smaller than the divisor; otherwise the divisor still fits once more in the quotient.', 'Your remainder is bigger than the divisor: there is room left in the quotient!', 'A remainder that big is a forgotten share.'),
      err('El resto siempre tiene que ser menor que el divisor; si no, el divisor aún cabe una vez más en el cociente.', '¡Tu resto es más grande que el divisor: queda sitio en el cociente!', 'Un resto tan grande es una parte olvidada.'),
      err('Der Rest muss immer kleiner als der Teiler sein; sonst passt der Teiler noch einmal in den Quotienten.', 'Dein Rest ist größer als der Teiler: Im Quotienten ist noch Platz!', 'So ein großer Rest ist ein vergessener Anteil.'),
      err('Il resto deve sempre essere più piccolo del divisore; altrimenti il divisore ci sta ancora una volta nel quoziente.', 'Il tuo resto è più grande del divisore: c’è ancora posto nel quoziente!', 'Un resto così grande è una parte dimenticata.'),
      err('O resto tem sempre de ser menor do que o divisor; senão, o divisor ainda cabe mais uma vez no quociente.', 'O teu resto é maior do que o divisor: ainda há lugar no quociente!', 'Um resto tão grande é uma parte esquecida.')),
    'cm-reste-oublie':L6(err('Attention au reste : s’il en reste, il faut parfois une boîte (ou un car) de plus pour que tout le monde soit servi.', 'Et les derniers, on les laisse sur le trottoir ?', 'Le reste a été oublié dans le placard.'),
      err('Watch the remainder: if something is left over, you sometimes need one more box (or coach) so that everyone fits.', 'And the last ones are left on the pavement?', 'The remainder was forgotten in the cupboard.'),
      err('Cuidado con el resto: si sobra algo, a veces hace falta una caja (o un autocar) más para que quepan todos.', '¿Y a los últimos los dejamos en la acera?', 'El resto se quedó olvidado en el armario.'),
      err('Achte auf den Rest: Bleibt etwas übrig, braucht man manchmal eine Schachtel (oder einen Bus) mehr, damit alles Platz findet.', 'Und die Letzten lassen wir am Straßenrand stehen?', 'Der Rest wurde im Schrank vergessen.'),
      err('Attenzione al resto: se avanza qualcosa, a volte serve una scatola (o un pullman) in più perché tutto ci stia.', 'E gli ultimi li lasciamo sul marciapiede?', 'Il resto è stato dimenticato nell’armadio.'),
      err('Atenção ao resto: se sobrar alguma coisa, às vezes é precisa mais uma caixa (ou um autocarro) para caber tudo.', 'E os últimos ficam no passeio?', 'O resto ficou esquecido no armário.')),
    'cm-double':L6(err('Double = × 2 ; moitié = ÷ 2. On double (ou on partage) les dizaines, puis les unités, et on ajoute.', 'Le double et la moitié ont échangé leurs maillots !', 'Il manque un morceau au double.'),
      err('Double = × 2; half = ÷ 2. Double (or halve) the tens, then the ones, and add them.', 'Double and half swapped shirts!', 'A piece of the double is missing.'),
      err('Doble = × 2; mitad = ÷ 2. Se duplica (o se reparte) las decenas, luego las unidades, y se suma.', '¡El doble y la mitad se cambiaron la camiseta!', 'Le falta un trozo al doble.'),
      err('Doppelt = × 2; Hälfte = ÷ 2. Erst die Zehner, dann die Einer verdoppeln (oder halbieren) und addieren.', 'Doppeltes und Hälfte haben die Trikots getauscht!', 'Dem Doppelten fehlt ein Stück.'),
      err('Doppio = × 2; metà = ÷ 2. Si raddoppiano (o si dimezzano) le decine, poi le unità, e si somma.', 'Il doppio e la metà si sono scambiati la maglia!', 'Al doppio manca un pezzo.'),
      err('Dobro = × 2; metade = ÷ 2. Duplicam-se (ou dividem-se) as dezenas, depois as unidades, e soma-se.', 'O dobro e a metade trocaram de camisola!', 'Falta um pedaço ao dobro.')),
    'cm-complement':L6(err('Pour aller jusqu’à 1 000, fais deux sauts : d’abord jusqu’à la centaine suivante, puis jusqu’à 1 000. Vérifie en additionnant.', 'Tu t’es arrêté une marche trop tôt (ou trop tard) !', 'Le saut est tombé à côté du 1 000.'),
      err('To reach 1,000, make two jumps: first to the next hundred, then to 1,000. Check by adding.', 'You stopped one step too early (or too late)!', 'The jump landed beside 1,000.'),
      err('Para llegar a 1 000, da dos saltos: primero hasta la centena siguiente y luego hasta 1 000. Comprueba sumando.', '¡Te paraste un escalón antes (o después)!', 'El salto cayó al lado del 1 000.'),
      err('Bis 1 000 in zwei Sprüngen: erst bis zum nächsten Hunderter, dann bis 1 000. Mit einer Addition prüfen.', 'Du hast eine Stufe zu früh (oder zu spät) angehalten!', 'Der Sprung ist neben der 1 000 gelandet.'),
      err('Per arrivare a 1 000 fai due salti: prima fino al centinaio successivo, poi fino a 1 000. Verifica con un’addizione.', 'Ti sei fermato un gradino troppo presto (o troppo tardi)!', 'Il salto è atterrato accanto al 1 000.'),
      err('Para chegar a 1 000, dá dois saltos: primeiro até à centena seguinte e depois até 1 000. Verifica somando.', 'Paraste um degrau cedo (ou tarde) demais!', 'O salto caiu ao lado do 1 000.')),
    'cm-fraction-inverse':L6(err('Le dénominateur (en bas) = nombre de parts égales ; le numérateur (en haut) = nombre de parts prises.', 'La fraction a fait le poirier !', 'Le haut et le bas ont échangé leur place.'),
      err('Denominator (bottom) = number of equal parts; numerator (top) = number of parts taken.', 'The fraction did a headstand!', 'Top and bottom swapped places.'),
      err('Denominador (abajo) = número de partes iguales; numerador (arriba) = número de partes tomadas.', '¡La fracción hizo el pino!', 'Arriba y abajo se cambiaron el sitio.'),
      err('Nenner (unten) = Anzahl gleicher Teile; Zähler (oben) = Anzahl genommener Teile.', 'Der Bruch macht einen Kopfstand!', 'Oben und unten haben die Plätze getauscht.'),
      err('Denominatore (sotto) = numero di parti uguali; numeratore (sopra) = numero di parti prese.', 'La frazione ha fatto la verticale!', 'Sopra e sotto si sono scambiati il posto.'),
      err('Denominador (em baixo) = número de partes iguais; numerador (em cima) = número de partes tiradas.', 'A fração fez o pino!', 'Em cima e em baixo trocaram de lugar.')),
    'cm-fraction-parts':L6(err('En bas, on écrit le nombre TOTAL de parts, pas le nombre de parts restantes.', 'Tu as compté les carrés qui restent au lieu de toute la tablette !', 'La tablette a rétréci en cours de route.'),
      err('At the bottom, write the TOTAL number of parts, not the number of parts left.', 'You counted the squares left instead of the whole bar!', 'The bar shrank on the way.'),
      err('Abajo se escribe el número TOTAL de partes, no las que quedan.', '¡Contaste los cuadraditos que quedan en vez de toda la tableta!', 'La tableta encogió por el camino.'),
      err('Unten steht die GESAMTzahl der Teile, nicht die Zahl der übrigen Teile.', 'Du hast die übrigen Stücke statt der ganzen Tafel gezählt!', 'Die Tafel ist unterwegs geschrumpft.'),
      err('Sotto si scrive il numero TOTALE di parti, non quelle rimaste.', 'Hai contato i quadretti rimasti invece di tutta la tavoletta!', 'La tavoletta si è ristretta per strada.'),
      err('Em baixo escreve-se o número TOTAL de partes, não as que sobram.', 'Contaste os quadrados que sobram em vez da tablete toda!', 'A tablete encolheu pelo caminho.')),
    'cm-fraction-unite':L6(err('Une fraction vaut 1 quand le numérateur est égal au dénominateur ; elle est plus grande que 1 quand le numérateur est plus grand.', 'Ta fraction se croit plus petite (ou plus grande) qu’elle n’est !', 'L’unité a été mal découpée.'),
      err('A fraction equals 1 when the numerator equals the denominator; it is greater than 1 when the numerator is greater.', 'Your fraction thinks it is smaller (or bigger) than it is!', 'The whole was cut up wrongly.'),
      err('Una fracción vale 1 cuando el numerador es igual al denominador; es mayor que 1 cuando el numerador es mayor.', '¡Tu fracción se cree más pequeña (o más grande) de lo que es!', 'La unidad se cortó mal.'),
      err('Ein Bruch ist 1, wenn Zähler und Nenner gleich sind; er ist größer als 1, wenn der Zähler größer ist.', 'Dein Bruch hält sich für kleiner (oder größer), als er ist!', 'Das Ganze wurde falsch zerschnitten.'),
      err('Una frazione vale 1 quando il numeratore è uguale al denominatore; è maggiore di 1 quando il numeratore è più grande.', 'La tua frazione si crede più piccola (o più grande) di quanto sia!', 'L’intero è stato tagliato male.'),
      err('Uma fração vale 1 quando o numerador é igual ao denominador; é maior do que 1 quando o numerador é maior.', 'A tua fração julga-se mais pequena (ou maior) do que é!', 'A unidade foi mal cortada.')),
    'cm-virgule':L6(err('Dixièmes : 1 chiffre après la virgule ; centièmes ÷ 2 chiffres ; millièmes : 3. Le dernier chiffre du numérateur se place au rang indiqué par le dénominateur.', 'La virgule s’est garée à la mauvaise place !', 'Ta virgule a glissé d’un cran.'),
      err('Tenths: 1 digit after the point; hundredths: 2 digits; thousandths: 3. The last digit of the numerator goes in the place given by the denominator.', 'The decimal point parked in the wrong spot!', 'Your decimal point slipped one notch.'),
      err('Décimas: 1 cifra tras la coma; centésimas: 2; milésimas: 3. La última cifra del numerador va al lugar que indica el denominador.', '¡La coma aparcó en el sitio equivocado!', 'Tu coma se deslizó un puesto.'),
      err('Zehntel: 1 Ziffer nach dem Komma; Hundertstel: 2; Tausendstel: 3. Die letzte Ziffer des Zählers kommt an die Stelle, die der Nenner angibt.', 'Das Komma hat falsch geparkt!', 'Dein Komma ist um eine Stelle verrutscht.'),
      err('Decimi: 1 cifra dopo la virgola; centesimi: 2; millesimi: 3. L’ultima cifra del numeratore va al posto indicato dal denominatore.', 'La virgola ha parcheggiato nel posto sbagliato!', 'La tua virgola è scivolata di una posizione.'),
      err('Décimas: 1 algarismo depois da vírgula; centésimas: 2; milésimas: 3. O último algarismo do numerador vai para a ordem indicada pelo denominador.', 'A vírgula estacionou no lugar errado!', 'A tua vírgula escorregou uma casa.')),
    'cm-rang-decimal':L6(err('Après la virgule : dixièmes, puis centièmes, puis millièmes. Avant la virgule : la partie entière.', 'Ce chiffre est bien dans le nombre, mais pas au bon étage !', 'Tu as frappé à la porte des centièmes.'),
      err('After the point: tenths, then hundredths, then thousandths. Before the point: the whole part.', 'That digit is in the number, but on the wrong floor!', 'You knocked on the hundredths’ door.'),
      err('Tras la coma: décimas, luego centésimas, luego milésimas. Antes de la coma: la parte entera.', '¡Esa cifra está en el número, pero no en el piso correcto!', 'Llamaste a la puerta de las centésimas.'),
      err('Nach dem Komma: Zehntel, dann Hundertstel, dann Tausendstel. Vor dem Komma: der ganze Teil.', 'Die Ziffer steckt in der Zahl, aber im falschen Stockwerk!', 'Du hast bei den Hundertsteln geklopft.'),
      err('Dopo la virgola: decimi, poi centesimi, poi millesimi. Prima della virgola: la parte intera.', 'Quella cifra è nel numero, ma al piano sbagliato!', 'Hai bussato alla porta dei centesimi.'),
      err('Depois da vírgula: décimas, depois centésimas, depois milésimas. Antes da vírgula: a parte inteira.', 'Esse algarismo está no número, mas no andar errado!', 'Bateste à porta das centésimas.')),
    'cm-donnee-inutile':L6(err('Un énoncé peut contenir des nombres qui ne servent pas. Demande-toi : qu’est-ce que je cherche, et de quoi ai-je besoin ?', 'Tu as utilisé un nombre qui passait juste par là !', 'Ce nombre était un figurant, pas un acteur.'),
      err('A problem can contain numbers you do not need. Ask yourself: what am I looking for, and what do I need?', 'You used a number that was just passing by!', 'That number was an extra, not an actor.'),
      err('Un enunciado puede tener números que no sirven. Pregúntate: ¿qué busco y qué necesito?', '¡Usaste un número que solo pasaba por ahí!', 'Ese número era un figurante, no un actor.'),
      err('Eine Aufgabe kann Zahlen enthalten, die man nicht braucht. Frag dich: Was suche ich, und was brauche ich dafür?', 'Du hast eine Zahl benutzt, die nur vorbeikam!', 'Diese Zahl war Statist, kein Schauspieler.'),
      err('Un testo può contenere numeri che non servono. Chiediti: che cosa cerco e di che cosa ho bisogno?', 'Hai usato un numero che passava solo di lì!', 'Quel numero era una comparsa, non un attore.'),
      err('Um enunciado pode ter números que não servem. Pergunta-te: o que procuro e de que preciso?', 'Usaste um número que só ia a passar!', 'Esse número era figurante, não ator.')),
    'cm-base60':L6(err('1 h = 60 min (et 1 min = 60 s), pas 100. Quand on dépasse 60 minutes, on ajoute 1 heure.', 'Ta montre a cru que l’heure avait 100 minutes !', 'Le temps ne compte pas en centaines.'),
      err('1 h = 60 min (and 1 min = 60 s), not 100. When you go past 60 minutes, add 1 hour.', 'Your watch thought an hour has 100 minutes!', 'Time does not count in hundreds.'),
      err('1 h = 60 min (y 1 min = 60 s), no 100. Cuando se pasa de 60 minutos, se suma 1 hora.', '¡Tu reloj creyó que la hora tiene 100 minutos!', 'El tiempo no cuenta de cien en cien.'),
      err('1 h = 60 min (und 1 min = 60 s), nicht 100. Über 60 Minuten kommt 1 Stunde dazu.', 'Deine Uhr dachte, eine Stunde hat 100 Minuten!', 'Die Zeit rechnet nicht in Hundertern.'),
      err('1 h = 60 min (e 1 min = 60 s), non 100. Quando si superano 60 minuti, si aggiunge 1 ora.', 'Il tuo orologio pensava che l’ora avesse 100 minuti!', 'Il tempo non conta a centinaia.'),
      err('1 h = 60 min (e 1 min = 60 s), não 100. Quando se passa dos 60 minutos, junta-se 1 hora.', 'O teu relógio pensou que a hora tem 100 minutos!', 'O tempo não conta às centenas.')),
    'cm-conversion':L6(err('Retiens les rapports : 1 km = 1 000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1 000 g, 1 L = 100 cL = 1 000 mL. Pour passer à une unité plus petite, on multiplie.', 'Un zéro s’est perdu dans le tableau de conversion !', 'Ta conversion a pris l’ascenseur du mauvais côté.'),
      err('Remember: 1 km = 1,000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1,000 g, 1 L = 100 cL = 1,000 mL. To go to a smaller unit, multiply.', 'A zero got lost in the conversion table!', 'Your conversion took the lift the wrong way.'),
      err('Recuerda: 1 km = 1 000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1 000 g, 1 L = 100 cL = 1 000 mL. Para pasar a una unidad más pequeña, se multiplica.', '¡Un cero se perdió en la tabla de conversión!', 'Tu conversión tomó el ascensor al revés.'),
      err('Merke: 1 km = 1 000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1 000 g, 1 L = 100 cL = 1 000 mL. Zur kleineren Einheit wird multipliziert.', 'Eine Null ist in der Umrechnungstabelle verloren gegangen!', 'Deine Umrechnung ist in die falsche Richtung Aufzug gefahren.'),
      err('Ricorda: 1 km = 1 000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1 000 g, 1 L = 100 cL = 1 000 mL. Per passare a un’unità più piccola si moltiplica.', 'Uno zero si è perso nella tabella di conversione!', 'La tua conversione ha preso l’ascensore al contrario.'),
      err('Lembra-te: 1 km = 1 000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1 000 g, 1 L = 100 cL = 1 000 mL. Para passar a uma unidade mais pequena, multiplica-se.', 'Um zero perdeu-se no quadro de conversão!', 'A tua conversão apanhou o elevador ao contrário.')),
    'cm-perimetre-aire':L6(err('Périmètre = longueur du tour (on additionne les côtés). Aire = surface à l’intérieur (longueur × largeur, en cm²).', 'Tu as mesuré le jardin au lieu de la clôture !', 'Aire et périmètre ont échangé leurs étiquettes.'),
      err('Perimeter = length of the way round (add the sides). Area = surface inside (length × width, in cm²).', 'You measured the garden instead of the fence!', 'Area and perimeter swapped labels.'),
      err('Perímetro = longitud de la vuelta (se suman los lados). Área = superficie de dentro (largo × ancho, en cm²).', '¡Mediste el jardín en vez de la valla!', 'Área y perímetro se cambiaron las etiquetas.'),
      err('Umfang = Länge des Wegs rundherum (Seiten addieren). Flächeninhalt = Fläche innen (Länge × Breite, in cm²).', 'Du hast den Garten statt des Zauns gemessen!', 'Fläche und Umfang haben die Etiketten getauscht.'),
      err('Perimetro = lunghezza del giro (si sommano i lati). Area = superficie interna (lunghezza × larghezza, in cm²).', 'Hai misurato il giardino invece del recinto!', 'Area e perimetro si sono scambiati le etichette.'),
      err('Perímetro = comprimento da volta (somam-se os lados). Área = superfície de dentro (comprimento × largura, em cm²).', 'Mediste o jardim em vez da vedação!', 'Área e perímetro trocaram de etiqueta.')),
    'cm-perimetre-moitie':L6(err('Le tour d’un rectangle passe par 4 côtés ÷ 2 longueurs et 2 largeurs. N’en oublie aucun.', 'Ton tour du rectangle s’est arrêté à mi-chemin !', 'Il manque des côtés à ta clôture.'),
      err('The way round a rectangle goes along 4 sides: 2 lengths and 2 widths. Do not forget any.', 'Your walk round the rectangle stopped halfway!', 'Your fence is missing some sides.'),
      err('La vuelta a un rectángulo pasa por 4 lados: 2 largos y 2 anchos. No olvides ninguno.', '¡Tu vuelta al rectángulo se paró a medio camino!', 'A tu valla le faltan lados.'),
      err('Der Weg um ein Rechteck führt über 4 Seiten: 2 Längen und 2 Breiten. Vergiss keine.', 'Deine Runde ums Rechteck hat auf halbem Weg aufgehört!', 'Deinem Zaun fehlen Seiten.'),
      err('Il giro di un rettangolo passa per 4 lati: 2 lunghezze e 2 larghezze. Non dimenticarne nessuno.', 'Il tuo giro del rettangolo si è fermato a metà!', 'Al tuo recinto mancano dei lati.'),
      err('A volta a um retângulo passa por 4 lados: 2 comprimentos e 2 larguras. Não te esqueças de nenhum.', 'A tua volta ao retângulo parou a meio!', 'Faltam lados à tua vedação.')),
    'cm-figure':L6(err('Revois les propriétés des figures : nombre de côtés, côtés égaux, angles droits. Une figure se reconnaît à ses propriétés, pas à son orientation.', 'Cette figure s’est déguisée, mais Plumo l’a reconnue !', 'Ce n’est pas la bonne figure dans l’album.'),
      err('Go over the properties of shapes: number of sides, equal sides, right angles. A shape is recognised by its properties, not by how it is turned.', 'That shape was in disguise, but Plumo recognised it!', 'That is not the right shape in the album.'),
      err('Repasa las propiedades de las figuras: número de lados, lados iguales, ángulos rectos. Una figura se reconoce por sus propiedades, no por su posición.', '¡Esa figura iba disfrazada, pero Plumo la reconoció!', 'No es la figura correcta del álbum.'),
      err('Wiederhole die Eigenschaften der Figuren: Anzahl der Seiten, gleiche Seiten, rechte Winkel. Eine Figur erkennt man an ihren Eigenschaften, nicht an ihrer Lage.', 'Diese Figur war verkleidet, aber Plumo hat sie erkannt!', 'Das ist nicht die richtige Figur im Album.'),
      err('Ripassa le proprietà delle figure: numero di lati, lati uguali, angoli retti. Una figura si riconosce dalle sue proprietà, non dalla posizione.', 'Quella figura era travestita, ma Plumo l’ha riconosciuta!', 'Non è la figura giusta dell’album.'),
      err('Revê as propriedades das figuras: número de lados, lados iguais, ângulos retos. Uma figura reconhece-se pelas propriedades, não pela posição.', 'Essa figura estava disfarçada, mas o Plumo reconheceu-a!', 'Não é a figura certa do álbum.')),
    'cm-droites':L6(err('Perpendiculaires : elles se coupent à angle droit. Parallèles : elles ne se coupent jamais. Sécantes : elles se coupent.', 'Ces deux droites n’ont pas du tout le même caractère !', 'Les rails et la croix ont été confondus.'),
      err('Perpendicular: they cross at a right angle. Parallel: they never meet. Intersecting: they cross.', 'Those two lines have very different personalities!', 'The rails and the cross got mixed up.'),
      err('Perpendiculares: se cortan en ángulo recto. Paralelas: no se cortan nunca. Secantes: se cortan.', '¡Esas dos rectas no tienen nada que ver!', 'Se confundieron los raíles y la cruz.'),
      err('Senkrecht: Sie schneiden sich im rechten Winkel. Parallel: Sie schneiden sich nie. Schneidend: Sie kreuzen sich.', 'Diese beiden Geraden haben ganz verschiedene Charaktere!', 'Schienen und Kreuz wurden verwechselt.'),
      err('Perpendicolari: si incontrano ad angolo retto. Parallele: non si incontrano mai. Incidenti: si incontrano.', 'Queste due rette hanno un carattere tutto diverso!', 'Si sono confusi i binari e la croce.'),
      err('Perpendiculares: cortam-se em ângulo reto. Paralelas: nunca se cortam. Concorrentes: cortam-se.', 'Essas duas retas têm feitios muito diferentes!', 'Confundiram-se os carris e a cruz.')),
    'cm-cercle':L6(err('Rayon : du centre au cercle. Diamètre : d’un bord à l’autre en passant par le centre (2 rayons).', 'Le rayon et le diamètre ne font pas la même taille !', 'Tu as traversé tout le cercle au lieu de t’arrêter au centre.'),
      err('Radius: from the centre to the circle. Diameter: from side to side through the centre (2 radii).', 'Radius and diameter are not the same size!', 'You crossed the whole circle instead of stopping at the centre.'),
      err('Radio: del centro a la circunferencia. Diámetro: de lado a lado pasando por el centro (2 radios).', '¡El radio y el diámetro no tienen la misma talla!', 'Cruzaste todo el círculo en vez de pararte en el centro.'),
      err('Radius: vom Mittelpunkt zur Kreislinie. Durchmesser: von Rand zu Rand durch den Mittelpunkt (2 Radien).', 'Radius und Durchmesser sind nicht gleich groß!', 'Du hast den ganzen Kreis durchquert, statt in der Mitte anzuhalten.'),
      err('Raggio: dal centro alla circonferenza. Diametro: da bordo a bordo passando per il centro (2 raggi).', 'Raggio e diametro non hanno la stessa misura!', 'Hai attraversato tutto il cerchio invece di fermarti al centro.'),
      err('Raio: do centro à circunferência. Diâmetro: de lado a lado passando pelo centro (2 raios).', 'O raio e o diâmetro não têm o mesmo tamanho!', 'Atravessaste o círculo todo em vez de parar no centro.')),
    'cm-donnees-lecture':L6(err('Relis la question : faut-il une seule valeur du tableau, une somme, ou un écart ?', 'Tu as lu une seule case alors qu’il fallait tout le tableau !', 'Le tableau avait plus à dire.'),
      err('Read the question again: do you need one value from the table, a total, or a difference?', 'You read one cell when you needed the whole table!', 'The table had more to say.'),
      err('Vuelve a leer la pregunta: ¿hace falta un solo valor de la tabla, una suma o una diferencia?', '¡Leíste una sola casilla cuando hacía falta toda la tabla!', 'La tabla tenía más que decir.'),
      err('Lies die Frage noch einmal: Brauchst du einen Wert aus der Tabelle, eine Summe oder einen Unterschied?', 'Du hast nur ein Feld gelesen, gebraucht wurde die ganze Tabelle!', 'Die Tabelle hatte mehr zu sagen.'),
      err('Rileggi la domanda: serve un solo valore della tabella, una somma o una differenza?', 'Hai letto una sola casella quando serviva tutta la tabella!', 'La tabella aveva altro da dire.'),
      err('Relê a pergunta: é preciso um só valor da tabela, uma soma ou uma diferença?', 'Leste uma só casa quando era precisa a tabela toda!', 'A tabela tinha mais a dizer.')),
    'cm-echelle':L6(err('Sur un graphique, regarde la valeur d’un carreau (l’échelle) et multiplie par le nombre de carreaux.', 'Tu as compté les carreaux, mais oublié ce qu’ils valent !', 'L’échelle est restée en bas de l’affiche.'),
      err('On a chart, look at the value of one square (the scale) and multiply by the number of squares.', 'You counted the squares but forgot what they are worth!', 'The scale stayed at the bottom of the poster.'),
      err('En un gráfico, mira cuánto vale un cuadradito (la escala) y multiplica por el número de cuadraditos.', '¡Contaste los cuadraditos pero olvidaste cuánto valen!', 'La escala se quedó al pie del cartel.'),
      err('Schau im Diagramm, was ein Kästchen wert ist (der Maßstab), und multipliziere mit der Anzahl der Kästchen.', 'Du hast die Kästchen gezählt, aber vergessen, was sie wert sind!', 'Der Maßstab ist unten am Plakat geblieben.'),
      err('In un grafico, guarda quanto vale un quadretto (la scala) e moltiplica per il numero di quadretti.', 'Hai contato i quadretti ma dimenticato quanto valgono!', 'La scala è rimasta in fondo al cartellone.'),
      err('Num gráfico, vê quanto vale uma quadrícula (a escala) e multiplica pelo número de quadrículas.', 'Contaste as quadrículas, mas esqueceste quanto valem!', 'A escala ficou no fundo do cartaz.'))
  };

  const chapitres = {
    CM1:[
      ['CM1-entiers', 'Nombres', 'Les nombres jusqu’à 999 999', 'Numbers up to 999,999', 'Los números hasta 999 999', 'Zahlen bis 999 999', 'I numeri fino a 999 999', 'Os números até 999 999'],
      ['CM1-addsous', 'Calcul', 'Additionner et soustraire', 'Adding and subtracting', 'Sumar y restar', 'Addieren und subtrahieren', 'Addizionare e sottrarre', 'Somar e subtrair'],
      ['CM1-multiplication', 'Calcul', 'Multiplier : tables et multiplication posée', 'Multiplying: times tables and long multiplication', 'Multiplicar: tablas y multiplicación en columna', 'Multiplizieren: Einmaleins und schriftliche Multiplikation', 'Moltiplicare: tabelline e moltiplicazione in colonna', 'Multiplicar: tabuada e multiplicação em coluna'],
      ['CM1-division', 'Calcul', 'Diviser : quotient et reste', 'Dividing: quotient and remainder', 'Dividir: cociente y resto', 'Dividieren: Quotient und Rest', 'Dividere: quoziente e resto', 'Dividir: quociente e resto'],
      ['CM1-calcul-mental', 'Calcul', 'Calcul mental : doubles, moitiés, compléments', 'Mental maths: doubles, halves, number bonds', 'Cálculo mental: dobles, mitades, complementos', 'Kopfrechnen: Verdoppeln, Halbieren, Ergänzen', 'Calcolo mentale: doppi, metà, complementi', 'Cálculo mental: dobros, metades, complementos'],
      ['CM1-fractions', 'Nombres', 'Les fractions simples', 'Simple fractions', 'Las fracciones sencillas', 'Einfache Brüche', 'Le frazioni semplici', 'As frações simples'],
      ['CM1-decimaux', 'Nombres', 'Les nombres décimaux : dixièmes et centièmes', 'Decimals: tenths and hundredths', 'Los números decimales: décimas y centésimas', 'Dezimalzahlen: Zehntel und Hundertstel', 'I numeri decimali: decimi e centesimi', 'Os números decimais: décimas e centésimas'],
      ['CM1-problemes', 'Problèmes', 'Résoudre des problèmes en plusieurs étapes', 'Solving multi-step problems', 'Resolver problemas de varias etapas', 'Mehrschrittige Sachaufgaben lösen', 'Risolvere problemi in più passaggi', 'Resolver problemas com várias etapas'],
      ['CM1-durees', 'Grandeurs', 'Heures et durées', 'Times and durations', 'Horas y duraciones', 'Uhrzeiten und Zeitspannen', 'Ore e durate', 'Horas e durações'],
      ['CM1-mesures', 'Grandeurs', 'Mesures et périmètres', 'Measures and perimeters', 'Medidas y perímetros', 'Maße und Umfang', 'Misure e perimetri', 'Medidas e perímetros'],
      ['CM1-geometrie', 'Géométrie', 'Droites, figures et cercle', 'Lines, shapes and the circle', 'Rectas, figuras y circunferencia', 'Geraden, Figuren und Kreis', 'Rette, figure e cerchio', 'Retas, figuras e circunferência'],
      ['CM1-donnees', 'Données', 'Lire des tableaux et des graphiques', 'Reading tables and charts', 'Leer tablas y gráficos', 'Tabellen und Diagramme lesen', 'Leggere tabelle e grafici', 'Ler tabelas e gráficos']]
  };
  M.ajouter({ G, erreurs, chapitres, domaines:{ 'Calcul':['Calculation', 'Cálculo', 'Rechnen', 'Calcolo', 'Cálculo'], 'Problèmes':['Problem solving', 'Problemas', 'Sachaufgaben', 'Problemi', 'Problemas'] } });
  // Pour le fichier du CM2 : outils communs.
  M.primaire = { t, uniq, h, duree, geo, T6, L6, err, sansRetenue };
})();
