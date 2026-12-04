// Ami des mots — v12.44 : maths de 5e — division par un décimal, nombres premiers, décomposition en facteurs premiers,
// puissances, développer et réduire : 10 types d'exercices par chapitre, donc 10 exemples corrigés.
// Questions fabriquées, corrections CALCULÉES, chaque mauvaise réponse est une erreur classique vannée, 6 langues.
(function(){
  'use strict';
  const M = window.MATHS; if(!M || !M.ajouter || !M.outils) return;
  const { Q, E, C, nb, poly, MOINS } = M.outils;
  const MO = MOINS || '−';
  const L6 = (fr, en, es, de, it, pt) => ({ fr, en, es, de, it, pt });
  const sans = (l, bon) => { const vu = new Set([bon]); return l.filter(x => !vu.has(x[0]) && vu.add(x[0])); };
  const premier = n => { if(n < 2) return false; for(let d = 2; d * d <= n; d++) if(n % d === 0) return false; return true; };
  const facteurs = n => { const f = []; for(let d = 2; n > 1; d++) while(n % d === 0){ f.push(d); n /= d; } return f; };
  const EXP = { 2:'²', 3:'³', 4:'⁴', 5:'⁵', 6:'⁶' };
  const puis = f => { const c = {}; f.forEach(x => { c[x] = (c[x] || 0) + 1; }); return Object.keys(c).map(Number).sort((a, b) => a - b).map(p => p + (c[p] > 1 ? EXP[c[p]] : '')).join(' × '); };
  const ndiv = n => { let k = 0; for(let d = 1; d <= n; d++) if(n % d === 0) k++; return k; };
  const sg = x => x < 0 ? ' ' + MO + ' ' + nb(-x) : ' + ' + nb(x);
  const t = M.tx({
    calc:['Calcule : {e}', 'Work out: {e}', 'Calcula: {e}', 'Berechne: {e}', 'Calcola: {e}', 'Calcula: {e}'],
    egal:['{e} = {r}.', '{e} = {r}.', '{e} = {r}.', '{e} = {r}.', '{e} = {r}.', '{e} = {r}.'],
    // Division décimale
    div01E:['Diviser par 0,1, c’est multiplier par 10 : {a} × 10 = {r}.', 'Dividing by 0.1 is multiplying by 10: {a} × 10 = {r}.', 'Dividir entre 0,1 es multiplicar por 10: {a} × 10 = {r}.', 'Durch 0,1 teilen heißt mit 10 multiplizieren: {a} × 10 = {r}.', 'Dividere per 0,1 è moltiplicare per 10: {a} × 10 = {r}.', 'Dividir por 0,1 é multiplicar por 10: {a} × 10 = {r}.'],
    div05E:['Diviser par 0,5, c’est multiplier par 2 (il y a deux moitiés dans 1) : {a} × 2 = {r}.', 'Dividing by 0.5 is multiplying by 2 (there are two halves in 1): {a} × 2 = {r}.', 'Dividir entre 0,5 es multiplicar por 2 (hay dos mitades en 1): {a} × 2 = {r}.', 'Durch 0,5 teilen heißt mit 2 multiplizieren (in 1 stecken zwei Hälften): {a} × 2 = {r}.', 'Dividere per 0,5 è moltiplicare per 2 (in 1 ci sono due metà): {a} × 2 = {r}.', 'Dividir por 0,5 é multiplicar por 2 (há duas metades em 1): {a} × 2 = {r}.'],
    div025E:['Diviser par 0,25, c’est multiplier par 4 (il y a quatre quarts dans 1) : {a} × 4 = {r}.', 'Dividing by 0.25 is multiplying by 4 (there are four quarters in 1): {a} × 4 = {r}.', 'Dividir entre 0,25 es multiplicar por 4 (hay cuatro cuartos en 1): {a} × 4 = {r}.', 'Durch 0,25 teilen heißt mit 4 multiplizieren (in 1 stecken vier Viertel): {a} × 4 = {r}.', 'Dividere per 0,25 è moltiplicare per 4 (in 1 ci sono quattro quarti): {a} × 4 = {r}.', 'Dividir por 0,25 é multiplicar por 4 (há quatro quartos em 1): {a} × 4 = {r}.'],
    demiQ:['Combien y a-t-il de moitiés (0,5) dans {a} ?', 'How many halves (0.5) are there in {a}?', '¿Cuántas mitades (0,5) hay en {a}?', 'Wie viele Hälften (0,5) stecken in {a}?', 'Quante metà (0,5) ci sono in {a}?', 'Quantas metades (0,5) há em {a}?'],
    quartsQ:['Combien y a-t-il de quarts (0,25) dans {a} ?', 'How many quarters (0.25) are there in {a}?', '¿Cuántos cuartos (0,25) hay en {a}?', 'Wie viele Viertel (0,25) stecken in {a}?', 'Quanti quarti (0,25) ci sono in {a}?', 'Quantos quartos (0,25) há em {a}?'],
    partageQ:['{a} € sont partagés équitablement entre {b} amis. Combien chacun reçoit-il ?', '{a} € is shared equally between {b} friends. How much does each one get?', 'Se reparten {a} € a partes iguales entre {b} amigos. ¿Cuánto recibe cada uno?', '{a} € werden gerecht unter {b} Freunden aufgeteilt. Wie viel bekommt jeder?', '{a} € vengono divisi equamente tra {b} amici. Quanto riceve ciascuno?', '{a} € são repartidos igualmente por {b} amigos. Quanto recebe cada um?'],
    carreDecQ:['{n} est un carré parfait. Écris sa décomposition en facteurs premiers.', '{n} is a perfect square. Write its prime factorisation.', '{n} es un cuadrado perfecto. Escribe su descomposición en factores primos.', '{n} ist eine Quadratzahl. Schreibe ihre Primfaktorzerlegung.', '{n} è un quadrato perfetto. Scrivi la sua scomposizione in fattori primi.', '{n} é um quadrado perfeito. Escreve a sua decomposição em fatores primos.'],
    p10DecQ:['Le nombre {n} s’écrit avec un 1 et des zéros. Quelle est sa décomposition en facteurs premiers ?', 'The number {n} is written with a 1 and zeros. What is its prime factorisation?', 'El número {n} se escribe con un 1 y ceros. ¿Cuál es su descomposición en factores primos?', 'Die Zahl {n} besteht aus einer 1 und Nullen. Wie lautet ihre Primfaktorzerlegung?', 'Il numero {n} si scrive con un 1 e degli zeri. Qual è la sua scomposizione in fattori primi?', 'O número {n} escreve-se com um 1 e zeros. Qual é a sua decomposição em fatores primos?'],
    rubanQ:['On découpe un ruban de {L} m en morceaux de {d} m. Combien de morceaux obtient-on ?', 'A ribbon {L} m long is cut into pieces of {d} m. How many pieces do you get?', 'Se corta una cinta de {L} m en trozos de {d} m. ¿Cuántos trozos se obtienen?', 'Ein {L} m langes Band wird in Stücke von {d} m geschnitten. Wie viele Stücke erhält man?', 'Si taglia un nastro di {L} m in pezzi da {d} m. Quanti pezzi si ottengono?', 'Corta-se uma fita de {L} m em pedaços de {d} m. Quantos pedaços se obtêm?'],
    morceaux:['{n} morceaux', '{n} pieces', '{n} trozos', '{n} Stücke', '{n} pezzi', '{n} pedaços'],
    divE:['{a} ÷ {d} = {a10} ÷ {d10} = {r} (on multiplie les deux nombres par {k}).', '{a} ÷ {d} = {a10} ÷ {d10} = {r} (multiply both numbers by {k}).', '{a} ÷ {d} = {a10} ÷ {d10} = {r} (se multiplican los dos números por {k}).', '{a} ÷ {d} = {a10} ÷ {d10} = {r} (beide Zahlen mit {k} multiplizieren).', '{a} ÷ {d} = {a10} ÷ {d10} = {r} (si moltiplicano i due numeri per {k}).', '{a} ÷ {d} = {a10} ÷ {d10} = {r} (multiplicam-se os dois números por {k}).'],
    kgQ:['{m} kg de pommes coûtent {P} €. Quel est le prix d’un kilogramme ?', '{m} kg of apples cost {P} €. What is the price of one kilogram?', '{m} kg de manzanas cuestan {P} €. ¿Cuál es el precio de un kilo?', '{m} kg Äpfel kosten {P} €. Was kostet ein Kilogramm?', '{m} kg di mele costano {P} €. Qual è il prezzo di un chilo?', '{m} kg de maçãs custam {P} €. Qual é o preço de um quilo?'],
    entQ:['Calcule : {a} ÷ {b}', 'Work out: {a} ÷ {b}', 'Calcula: {a} ÷ {b}', 'Berechne: {a} ÷ {b}', 'Calcola: {a} ÷ {b}', 'Calcula: {a} ÷ {b}'],
    entE:['{a} ÷ {b} = {r} : on place la virgule du quotient quand on abaisse le chiffre des dixièmes.', '{a} ÷ {b} = {r}: put the decimal point in the quotient when you bring down the tenths digit.', '{a} ÷ {b} = {r}: se pone la coma en el cociente al bajar la cifra de las décimas.', '{a} ÷ {b} = {r}: Das Komma im Ergebnis setzt man, wenn man die Zehntelziffer herunterholt.', '{a} ÷ {b} = {r}: si mette la virgola nel quoziente quando si abbassa la cifra dei decimi.', '{a} ÷ {b} = {r}: põe-se a vírgula no quociente quando se baixa o algarismo das décimas.'],
    eqQ:['Quel calcul a le même résultat que {a} ÷ {d} ?', 'Which calculation gives the same result as {a} ÷ {d}?', '¿Qué cálculo da el mismo resultado que {a} ÷ {d}?', 'Welche Rechnung hat dasselbe Ergebnis wie {a} ÷ {d}?', 'Quale calcolo dà lo stesso risultato di {a} ÷ {d}?', 'Que cálculo dá o mesmo resultado que {a} ÷ {d}?'],
    eqE:['On multiplie le dividende ET le diviseur par {k} : le quotient ne change pas.', 'Multiply the dividend AND the divisor by {k}: the quotient does not change.', 'Se multiplican el dividendo Y el divisor por {k}: el cociente no cambia.', 'Man multipliziert Dividend UND Divisor mit {k}: Der Quotient bleibt gleich.', 'Si moltiplicano dividendo E divisore per {k}: il quoziente non cambia.', 'Multiplicam-se o dividendo E o divisor por {k}: o quociente não muda.'],
    verreQ:['Avec une bouteille de {L} L, combien de verres de {d} L peut-on remplir ?', 'With a {L} L bottle, how many {d} L glasses can you fill?', 'Con una botella de {L} L, ¿cuántos vasos de {d} L se pueden llenar?', 'Wie viele Gläser zu {d} L kann man mit einer {L}-L-Flasche füllen?', 'Con una bottiglia da {L} L, quanti bicchieri da {d} L si possono riempire?', 'Com uma garrafa de {L} L, quantos copos de {d} L se podem encher?'],
    verres:['{n} verres', '{n} glasses', '{n} vasos', '{n} Gläser', '{n} bicchieri', '{n} copos'],
    plusGrandQ:['Sans calculer : {a} ÷ {d} est-il plus grand ou plus petit que {a} ?', 'Without working it out: is {a} ÷ {d} greater or smaller than {a}?', 'Sin calcular: ¿{a} ÷ {d} es mayor o menor que {a}?', 'Ohne zu rechnen: Ist {a} ÷ {d} größer oder kleiner als {a}?', 'Senza calcolare: {a} ÷ {d} è maggiore o minore di {a}?', 'Sem calcular: {a} ÷ {d} é maior ou menor do que {a}?'],
    plusGrand:['plus grand', 'greater', 'mayor', 'größer', 'maggiore', 'maior'], plusPetit:['plus petit', 'smaller', 'menor', 'kleiner', 'minore', 'menor'], egalA:['égal', 'equal', 'igual', 'gleich', 'uguale', 'igual'],
    plusGrandE:['On divise par un nombre plus petit que 1 : le résultat est plus grand ({r}).', 'Dividing by a number less than 1 gives a bigger result ({r}).', 'Al dividir entre un número menor que 1, el resultado es mayor ({r}).', 'Teilt man durch eine Zahl kleiner als 1, wird das Ergebnis größer ({r}).', 'Dividendo per un numero minore di 1 il risultato è maggiore ({r}).', 'Ao dividir por um número menor do que 1, o resultado é maior ({r}).'],
    // Premiers
    pasPremQ:['Lequel de ces nombres n’est PAS premier ?', 'Which of these numbers is NOT prime?', '¿Cuál de estos números NO es primo?', 'Welche dieser Zahlen ist KEINE Primzahl?', 'Quale di questi numeri NON è primo?', 'Qual destes números NÃO é primo?'],
    pasPremE:['{n} = {d} : il a d’autres diviseurs que 1 et lui-même.', '{n} = {d}: it has factors other than 1 and itself.', '{n} = {d}: tiene otros divisores además de 1 y él mismo.', '{n} = {d}: Sie hat noch andere Teiler als 1 und sich selbst.', '{n} = {d}: ha altri divisori oltre a 1 e a sé stesso.', '{n} = {d}: tem outros divisores além de 1 e dele próprio.'],
    unQ:['Le nombre 1 est-il un nombre premier ?', 'Is 1 a prime number?', '¿Es 1 un número primo?', 'Ist 1 eine Primzahl?', 'Il numero 1 è primo?', 'O número 1 é primo?'],
    oui:['oui', 'yes', 'sí', 'ja', 'sì', 'sim'], non:['non', 'no', 'no', 'nein', 'no', 'não'], parfois:['ça dépend', 'it depends', 'depende', 'kommt darauf an', 'dipende', 'depende'],
    unE:['Non : 1 n’a qu’un seul diviseur. Un nombre premier en a exactement deux.', 'No: 1 has only one factor. A prime number has exactly two.', 'No: 1 solo tiene un divisor. Un número primo tiene exactamente dos.', 'Nein: 1 hat nur einen Teiler. Eine Primzahl hat genau zwei.', 'No: 1 ha un solo divisore. Un numero primo ne ha esattamente due.', 'Não: 1 só tem um divisor. Um número primo tem exatamente dois.'],
    pairQ:['Quel est le seul nombre premier pair ?', 'What is the only even prime number?', '¿Cuál es el único número primo par?', 'Welche ist die einzige gerade Primzahl?', 'Qual è l’unico numero primo pari?', 'Qual é o único número primo par?'],
    pairE:['2 a exactement deux diviseurs (1 et 2). Tous les autres nombres pairs sont divisibles par 2 : ils ne sont pas premiers.', '2 has exactly two factors (1 and 2). Every other even number is divisible by 2: none is prime.', '2 tiene exactamente dos divisores (1 y 2). Los demás números pares son divisibles entre 2: no son primos.', '2 hat genau zwei Teiler (1 und 2). Alle anderen geraden Zahlen sind durch 2 teilbar: keine Primzahlen.', '2 ha esattamente due divisori (1 e 2). Tutti gli altri numeri pari sono divisibili per 2: non sono primi.', '2 tem exatamente dois divisores (1 e 2). Todos os outros números pares são divisíveis por 2: não são primos.'],
    ndivQ:['Combien le nombre {n} a-t-il de diviseurs ?', 'How many factors does {n} have?', '¿Cuántos divisores tiene el número {n}?', 'Wie viele Teiler hat die Zahl {n}?', 'Quanti divisori ha il numero {n}?', 'Quantos divisores tem o número {n}?'],
    ndivE:['Diviseurs de {n} : {l}, soit {r}.', 'Factors of {n}: {l}, that is {r}.', 'Divisores de {n}: {l}, es decir, {r}.', 'Teiler von {n}: {l}, also {r}.', 'Divisori di {n}: {l}, cioè {r}.', 'Divisores de {n}: {l}, ou seja, {r}.'],
    ppdQ:['Quel est le plus petit diviseur premier de {n} ?', 'What is the smallest prime factor of {n}?', '¿Cuál es el menor divisor primo de {n}?', 'Was ist der kleinste Primteiler von {n}?', 'Qual è il più piccolo divisore primo di {n}?', 'Qual é o menor divisor primo de {n}?'],
    ppdE:['On teste 2, 3, 5, 7… dans l’ordre : {n} = {p} × {q}.', 'Test 2, 3, 5, 7… in order: {n} = {p} × {q}.', 'Se prueban 2, 3, 5, 7… en orden: {n} = {p} × {q}.', 'Man testet der Reihe nach 2, 3, 5, 7 …: {n} = {p} × {q}.', 'Si provano 2, 3, 5, 7… in ordine: {n} = {p} × {q}.', 'Testam-se 2, 3, 5, 7… por ordem: {n} = {p} × {q}.'],
    estPremQ:['{n} est-il un nombre premier ?', 'Is {n} a prime number?', '¿Es {n} un número primo?', 'Ist {n} eine Primzahl?', '{n} è un numero primo?', '{n} é um número primo?'],
    estPremE:['{n} : on teste les diviseurs premiers 2, 3, 5, 7 (jusqu’à ce que leur carré dépasse {n}). {c}', '{n}: test the primes 2, 3, 5, 7 (until their square goes past {n}). {c}', '{n}: se prueban los primos 2, 3, 5, 7 (hasta que su cuadrado supere {n}). {c}', '{n}: Man testet die Primzahlen 2, 3, 5, 7 (bis ihr Quadrat größer als {n} ist). {c}', '{n}: si provano i primi 2, 3, 5, 7 (finché il loro quadrato supera {n}). {c}', '{n}: testam-se os primos 2, 3, 5, 7 (até o seu quadrado passar {n}). {c}'],
    estP:['Aucun ne le divise : il est premier.', 'None divides it: it is prime.', 'Ninguno lo divide: es primo.', 'Keine teilt sie: Sie ist eine Primzahl.', 'Nessuno lo divide: è primo.', 'Nenhum o divide: é primo.'],
    estC:['{n} = {d} : il n’est pas premier.', '{n} = {d}: it is not prime.', '{n} = {d}: no es primo.', '{n} = {d}: keine Primzahl.', '{n} = {d}: non è primo.', '{n} = {d}: não é primo.'],
    suivQ:['Quel est le premier nombre premier après {n} ?', 'What is the first prime number after {n}?', '¿Cuál es el primer número primo después de {n}?', 'Welche ist die erste Primzahl nach {n}?', 'Qual è il primo numero primo dopo {n}?', 'Qual é o primeiro número primo depois de {n}?'],
    suivE:['On teste {l} : le premier nombre premier est {r}.', 'Test {l}: the first prime is {r}.', 'Se prueban {l}: el primer primo es {r}.', 'Man testet {l}: Die erste Primzahl ist {r}.', 'Si provano {l}: il primo numero primo è {r}.', 'Testam-se {l}: o primeiro primo é {r}.'],
    entreQ:['Combien y a-t-il de nombres premiers entre {a} et {b} ?', 'How many prime numbers are there between {a} and {b}?', '¿Cuántos números primos hay entre {a} y {b}?', 'Wie viele Primzahlen gibt es zwischen {a} und {b}?', 'Quanti numeri primi ci sono tra {a} e {b}?', 'Quantos números primos há entre {a} e {b}?'],
    entreE:['Nombres premiers entre {a} et {b} : {l}.', 'Primes between {a} and {b}: {l}.', 'Primos entre {a} y {b}: {l}.', 'Primzahlen zwischen {a} und {b}: {l}.', 'Primi tra {a} e {b}: {l}.', 'Primos entre {a} e {b}: {l}.'],
    prodQ:['{p} et {q} sont premiers. Leur produit {n} est-il premier ?', '{p} and {q} are prime. Is their product {n} prime?', '{p} y {q} son primos. ¿Es primo su producto {n}?', '{p} und {q} sind Primzahlen. Ist ihr Produkt {n} eine Primzahl?', '{p} e {q} sono primi. Il loro prodotto {n} è primo?', '{p} e {q} são primos. O seu produto {n} é primo?'],
    prodE:['Non : {n} est divisible par {p} et par {q}, il a plus de deux diviseurs.', 'No: {n} is divisible by {p} and by {q}, so it has more than two factors.', 'No: {n} es divisible entre {p} y entre {q}, tiene más de dos divisores.', 'Nein: {n} ist durch {p} und {q} teilbar, hat also mehr als zwei Teiler.', 'No: {n} è divisibile per {p} e per {q}, ha più di due divisori.', 'Não: {n} é divisível por {p} e por {q}, tem mais de dois divisores.'],
    // Décomposition
    decQ:['Décompose {n} en produit de facteurs premiers (avec des puissances).', 'Write {n} as a product of prime factors (using powers).', 'Descompón {n} en producto de factores primos (con potencias).', 'Zerlege {n} in Primfaktoren (mit Potenzen).', 'Scomponi {n} in fattori primi (con le potenze).', 'Decompõe {n} em fatores primos (com potências).'],
    decE:['{n} = {d} = {p}.', '{n} = {d} = {p}.', '{n} = {d} = {p}.', '{n} = {d} = {p}.', '{n} = {d} = {p}.', '{n} = {d} = {p}.'],
    nbQ:['Quel nombre a pour décomposition {d} ?', 'Which number has the prime factorisation {d}?', '¿Qué número tiene la descomposición {d}?', 'Welche Zahl hat die Zerlegung {d}?', 'Quale numero ha la scomposizione {d}?', 'Que número tem a decomposição {d}?'],
    grandQ:['Quel est le plus grand facteur premier de {n} ?', 'What is the largest prime factor of {n}?', '¿Cuál es el mayor factor primo de {n}?', 'Was ist der größte Primfaktor von {n}?', 'Qual è il più grande fattore primo di {n}?', 'Qual é o maior fator primo de {n}?'],
    grandE:['{n} = {d} : le plus grand facteur premier est {r}.', '{n} = {d}: the largest prime factor is {r}.', '{n} = {d}: el mayor factor primo es {r}.', '{n} = {d}: Der größte Primfaktor ist {r}.', '{n} = {d}: il fattore primo più grande è {r}.', '{n} = {d}: o maior fator primo é {r}.'],
    simpQ:['En décomposant {a} et {b} en facteurs premiers, simplifie la fraction {a}/{b}.', 'By factorising {a} and {b} into primes, simplify the fraction {a}/{b}.', 'Descomponiendo {a} y {b} en factores primos, simplifica la fracción {a}/{b}.', 'Kürze den Bruch {a}/{b}, indem du {a} und {b} in Primfaktoren zerlegst.', 'Scomponendo {a} e {b} in fattori primi, semplifica la frazione {a}/{b}.', 'Decompondo {a} e {b} em fatores primos, simplifica a fração {a}/{b}.'],
    simpE:['{a} = {da} et {b} = {db} : on barre les facteurs communs, il reste {r}.', '{a} = {da} and {b} = {db}: cross out the common factors, leaving {r}.', '{a} = {da} y {b} = {db}: se tachan los factores comunes y queda {r}.', '{a} = {da} und {b} = {db}: Gemeinsame Faktoren streichen, es bleibt {r}.', '{a} = {da} e {b} = {db}: si cancellano i fattori comuni, resta {r}.', '{a} = {da} e {b} = {db}: cortam-se os fatores comuns e fica {r}.'],
    div6Q:['On sait que {n} = {d}. {n} est-il divisible par {k} ?', 'We know that {n} = {d}. Is {n} divisible by {k}?', 'Se sabe que {n} = {d}. ¿Es {n} divisible entre {k}?', 'Man weiß: {n} = {d}. Ist {n} durch {k} teilbar?', 'Si sa che {n} = {d}. {n} è divisibile per {k}?', 'Sabe-se que {n} = {d}. {n} é divisível por {k}?'],
    div6E:['{k} = {dk}. {c}', '{k} = {dk}. {c}', '{k} = {dk}. {c}', '{k} = {dk}. {c}', '{k} = {dk}. {c}', '{k} = {dk}. {c}'],
    divOui:['Ces facteurs sont tous dans la décomposition de {n} : oui.', 'These factors all appear in the factorisation of {n}: yes.', 'Esos factores están todos en la descomposición de {n}: sí.', 'Diese Faktoren kommen alle in der Zerlegung von {n} vor: ja.', 'Questi fattori sono tutti nella scomposizione di {n}: sì.', 'Esses fatores estão todos na decomposição de {n}: sim.'],
    divNon:['Il manque au moins un de ces facteurs dans la décomposition de {n} : non.', 'At least one of these factors is missing from the factorisation of {n}: no.', 'Falta al menos uno de esos factores en la descomposición de {n}: no.', 'Mindestens einer dieser Faktoren fehlt in der Zerlegung von {n}: nein.', 'Manca almeno uno di questi fattori nella scomposizione di {n}: no.', 'Falta pelo menos um desses fatores na decomposição de {n}: não.'],
    completeQ:['Quelle écriture est la décomposition de {n} en produit de facteurs premiers ?', 'Which expression is the prime factorisation of {n}?', '¿Qué expresión es la descomposición de {n} en factores primos?', 'Welcher Ausdruck ist die Primfaktorzerlegung von {n}?', 'Quale scrittura è la scomposizione di {n} in fattori primi?', 'Que escrita é a decomposição de {n} em fatores primos?'],
    completeE:['Tous les facteurs doivent être premiers : {n} = {p}.', 'Every factor must be prime: {n} = {p}.', 'Todos los factores deben ser primos: {n} = {p}.', 'Alle Faktoren müssen Primzahlen sein: {n} = {p}.', 'Tutti i fattori devono essere primi: {n} = {p}.', 'Todos os fatores têm de ser primos: {n} = {p}.'],
    trouQ:['Complète la décomposition : {n} = {d}', 'Fill in the factorisation: {n} = {d}', 'Completa la descomposición: {n} = {d}', 'Ergänze die Zerlegung: {n} = {d}', 'Completa la scomposizione: {n} = {d}', 'Completa a decomposição: {n} = {d}'],
    trouE:['{n} ÷ ({c}) = {r}, et {r} est premier.', '{n} ÷ ({c}) = {r}, and {r} is prime.', '{n} ÷ ({c}) = {r}, y {r} es primo.', '{n} ÷ ({c}) = {r}, und {r} ist eine Primzahl.', '{n} ÷ ({c}) = {r}, e {r} è primo.', '{n} ÷ ({c}) = {r}, e {r} é primo.'],
    // Puissances
    p10Q:['Écris 10{e} sous forme d’un nombre entier.', 'Write 10{e} as a whole number.', 'Escribe 10{e} como un número entero.', 'Schreibe 10{e} als ganze Zahl.', 'Scrivi 10{e} come numero intero.', 'Escreve 10{e} como um número inteiro.'],
    p10E:['10{e} = 1 suivi de {n} zéros = {r}.', '10{e} = 1 followed by {n} zeros = {r}.', '10{e} = 1 seguido de {n} ceros = {r}.', '10{e} = 1 mit {n} Nullen = {r}.', '10{e} = 1 seguito da {n} zeri = {r}.', '10{e} = 1 seguido de {n} zeros = {r}.'],
    cmpQ:['Quel est le plus grand : {a} ou {b} ?', 'Which is greater: {a} or {b}?', '¿Cuál es mayor: {a} o {b}?', 'Was ist größer: {a} oder {b}?', 'Qual è il più grande: {a} o {b}?', 'Qual é o maior: {a} ou {b}?'],
    egaux:['ils sont égaux', 'they are equal', 'son iguales', 'sie sind gleich', 'sono uguali', 'são iguais'],
    cmpE:['{a} = {va} et {b} = {vb}.', '{a} = {va} and {b} = {vb}.', '{a} = {va} y {b} = {vb}.', '{a} = {va} und {b} = {vb}.', '{a} = {va} e {b} = {vb}.', '{a} = {va} e {b} = {vb}.'],
    prioE:['La puissance d’abord : {p} ; puis {s}.', 'The power first: {p}; then {s}.', 'Primero la potencia: {p}; luego {s}.', 'Zuerst die Potenz: {p}; dann {s}.', 'Prima la potenza: {p}; poi {s}.', 'Primeiro a potência: {p}; depois {s}.'],
    carreQ:['Quelle est l’aire d’un carré de côté {c} cm ?', 'What is the area of a square with side {c} cm?', '¿Cuál es el área de un cuadrado de lado {c} cm?', 'Wie groß ist der Flächeninhalt eines Quadrats mit der Seite {c} cm?', 'Qual è l’area di un quadrato di lato {c} cm?', 'Qual é a área de um quadrado de lado {c} cm?'],
    carreE:['Aire = c² = {c} × {c} = {r} cm².', 'Area = c² = {c} × {c} = {r} cm².', 'Área = c² = {c} × {c} = {r} cm².', 'Fläche = a² = {c} × {c} = {r} cm².', 'Area = l² = {c} × {c} = {r} cm².', 'Área = c² = {c} × {c} = {r} cm².'],
    cubeQ:['Quel est le volume d’un cube d’arête {a} cm ?', 'What is the volume of a cube with edge {a} cm?', '¿Cuál es el volumen de un cubo de arista {a} cm?', 'Wie groß ist das Volumen eines Würfels mit der Kante {a} cm?', 'Qual è il volume di un cubo di spigolo {a} cm?', 'Qual é o volume de um cubo de aresta {a} cm?'],
    cubeE:['Volume = a³ = {a} × {a} × {a} = {r} cm³.', 'Volume = a³ = {a} × {a} × {a} = {r} cm³.', 'Volumen = a³ = {a} × {a} × {a} = {r} cm³.', 'Volumen = a³ = {a} × {a} × {a} = {r} cm³.', 'Volume = a³ = {a} × {a} × {a} = {r} cm³.', 'Volume = a³ = {a} × {a} × {a} = {r} cm³.'],
    // Développer
    dev:['Développe : {e}', 'Expand: {e}', 'Desarrolla: {e}', 'Multipliziere aus: {e}', 'Sviluppa: {e}', 'Desenvolve: {e}'],
    red:['Réduis : {e}', 'Simplify: {e}', 'Reduce: {e}', 'Fasse zusammen: {e}', 'Riduci: {e}', 'Reduz: {e}'],
    fact:['Factorise : {e}', 'Factorise: {e}', 'Factoriza: {e}', 'Klammere aus: {e}', 'Scomponi: {e}', 'Fatoriza: {e}'],
    devE:['On multiplie chaque terme par {k} : {r}.', 'Multiply each term by {k}: {r}.', 'Se multiplica cada término por {k}: {r}.', 'Jeden Term mit {k} multiplizieren: {r}.', 'Si moltiplica ogni termine per {k}: {r}.', 'Multiplica-se cada termo por {k}: {r}.'],
    redE:['On regroupe les termes en x et les nombres : {r}.', 'Group the x terms and the numbers: {r}.', 'Se agrupan los términos en x y los números: {r}.', 'x-Terme und Zahlen zusammenfassen: {r}.', 'Si raggruppano i termini in x e i numeri: {r}.', 'Agrupam-se os termos em x e os números: {r}.'],
    xxE:['x × x = x² (et non 2x, qui vaut x + x).', 'x × x = x² (not 2x, which is x + x).', 'x × x = x² (y no 2x, que es x + x).', 'x × x = x² (nicht 2x, das ist x + x).', 'x × x = x² (e non 2x, che vale x + x).', 'x × x = x² (e não 2x, que é x + x).'],
    factE:['Le facteur commun est {k} : {e} = {k} × {a} + {k} × {b} = {r}.', 'The common factor is {k}: {e} = {k} × {a} + {k} × {b} = {r}.', 'El factor común es {k}: {e} = {k} × {a} + {k} × {b} = {r}.', 'Der gemeinsame Faktor ist {k}: {e} = {k} × {a} + {k} × {b} = {r}.', 'Il fattore comune è {k}: {e} = {k} × {a} + {k} × {b} = {r}.', 'O fator comum é {k}: {e} = {k} × {a} + {k} × {b} = {r}.'],
    valQ:['Calcule {e} pour x = {v}.', 'Work out {e} when x = {v}.', 'Calcula {e} para x = {v}.', 'Berechne {e} für x = {v}.', 'Calcola {e} per x = {v}.', 'Calcula {e} para x = {v}.'],
    valE:['{e} avec x = {v} : {c} = {r}.', '{e} with x = {v}: {c} = {r}.', '{e} con x = {v}: {c} = {r}.', '{e} mit x = {v}: {c} = {r}.', '{e} con x = {v}: {c} = {r}.', '{e} com x = {v}: {c} = {r}.'],
    perQ:['Un rectangle a pour longueur x + {a} et pour largeur {k}. Quelle expression développée donne son aire ?', 'A rectangle is x + {a} long and {k} wide. Which expanded expression gives its area?', 'Un rectángulo tiene de largo x + {a} y de ancho {k}. ¿Qué expresión desarrollada da su área?', 'Ein Rechteck ist x + {a} lang und {k} breit. Welcher ausmultiplizierte Term gibt seinen Flächeninhalt an?', 'Un rettangolo è lungo x + {a} e largo {k}. Quale espressione sviluppata dà la sua area?', 'Um retângulo tem comprimento x + {a} e largura {k}. Que expressão desenvolvida dá a sua área?']
  });

  const erreurs = {
    'diviseurs-liste':L6(
      ['Pour compter les diviseurs, on les cherche par paires : 1 et n, 2 et n ÷ 2… sans oublier 1 ni le nombre lui-même.', 'Tu as oublié des diviseurs : 1 et le nombre lui-même comptent aussi !', 'Tes diviseurs ont joué à cache-cache… et certains ont gagné !'],
      ['To count factors, look for them in pairs: 1 and n, 2 and n ÷ 2… without forgetting 1 or the number itself.', 'You missed some factors: 1 and the number itself count too!', 'Your factors played hide-and-seek… and some of them won!'],
      ['Para contar los divisores se buscan por parejas: 1 y n, 2 y n ÷ 2… sin olvidar 1 ni el propio número.', '¡Olvidaste divisores: 1 y el propio número también cuentan!', 'Tus divisores jugaron al escondite… ¡y algunos ganaron!'],
      ['Teiler sucht man paarweise: 1 und n, 2 und n ÷ 2 … dabei 1 und die Zahl selbst nicht vergessen.', 'Teiler vergessen: 1 und die Zahl selbst zählen auch!', 'Deine Teiler haben Verstecken gespielt … und manche haben gewonnen!'],
      ['Per contare i divisori si cercano a coppie: 1 e n, 2 e n ÷ 2… senza dimenticare 1 né il numero stesso.', 'Hai dimenticato dei divisori: anche 1 e il numero stesso contano!', 'I tuoi divisori hanno giocato a nascondino… e alcuni hanno vinto!'],
      ['Para contar os divisores procuram-se aos pares: 1 e n, 2 e n ÷ 2… sem esquecer 1 nem o próprio número.', 'Esqueceste divisores: 1 e o próprio número também contam!', 'Os teus divisores brincaram às escondidas… e alguns ganharam!']),
    'puissance-dix':L6(
      ['10ⁿ s’écrit 1 suivi de n zéros : 10⁴ = 10 000. Ce n’est pas 10 × n.', 'L’exposant compte les zéros, il ne multiplie pas 10 !', 'Tes zéros se sont fait la malle !'],
      ['10ⁿ is 1 followed by n zeros: 10⁴ = 10,000. It is not 10 × n.', 'The index counts the zeros, it does not multiply 10!', 'Your zeros have run away!'],
      ['10ⁿ se escribe 1 seguido de n ceros: 10⁴ = 10 000. No es 10 × n.', '¡El exponente cuenta los ceros, no multiplica a 10!', '¡Tus ceros se han escapado!'],
      ['10ⁿ ist eine 1 mit n Nullen: 10⁴ = 10 000. Es ist nicht 10 × n.', 'Der Exponent zählt die Nullen, er multipliziert nicht die 10!', 'Deine Nullen haben sich davongemacht!'],
      ['10ⁿ si scrive 1 seguito da n zeri: 10⁴ = 10 000. Non è 10 × n.', 'L’esponente conta gli zeri, non moltiplica 10!', 'I tuoi zeri se la sono svignata!'],
      ['10ⁿ escreve-se 1 seguido de n zeros: 10⁴ = 10 000. Não é 10 × n.', 'O expoente conta os zeros, não multiplica 10!', 'Os teus zeros fugiram!']),
    'reduire-x':L6(
      ['On additionne seulement les termes de même nature : 3x + 5x = 8x ; les x et les nombres restent séparés, et x + x = 2x, mais x × x = x².', 'Tu as mélangé les x et les nombres : ils ne se rangent pas dans le même tiroir !', 'Tes x ont fait une fusion qui n’était pas prévue au programme !'],
      ['Only add like terms: 3x + 5x = 8x; x terms and numbers stay separate, and x + x = 2x but x × x = x².', 'You mixed x terms and numbers: they do not go in the same drawer!', 'Your x terms merged in a way nobody planned!'],
      ['Solo se suman los términos semejantes: 3x + 5x = 8x; los x y los números van por separado, y x + x = 2x, pero x × x = x².', '¡Mezclaste las x y los números: no van en el mismo cajón!', '¡Tus x se fusionaron de una forma que nadie había previsto!'],
      ['Nur gleichartige Terme addieren: 3x + 5x = 8x; x-Terme und Zahlen bleiben getrennt, und x + x = 2x, aber x × x = x².', 'x-Terme und Zahlen vermischt: Die gehören nicht in dieselbe Schublade!', 'Deine x haben eine Fusion gemacht, die niemand geplant hatte!'],
      ['Si sommano solo i termini simili: 3x + 5x = 8x; le x e i numeri restano separati, e x + x = 2x, ma x × x = x².', 'Hai mescolato le x e i numeri: non vanno nello stesso cassetto!', 'Queste x si sono fuse in un modo che nessuno aveva previsto!'],
      ['Só se somam os termos semelhantes: 3x + 5x = 8x; os x e os números ficam separados, e x + x = 2x, mas x × x = x².', 'Misturaste os x e os números: não vão para a mesma gaveta!', 'Os teus x fundiram-se de uma forma que ninguém previu!'])
  };

  // ── Division par un décimal ──
  const divE = (a, d, r) => { const k = Number.isInteger(d * 10 + 1e-9) && Math.abs(d * 10 - Math.round(d * 10)) < 1e-9 ? 10 : 100; return t('divE', { a:nb(a), d:nb(d), a10:nb(a * k), d10:nb(d * k), r:nb(r), k }); };
  const dd = [
    r => { const a = C(r, [3, 7, 12, 25, 4.5, 0.8, 1.6]);
      return Q(t('calc', { e:nb(a) + ' ÷ 0,1'.replace('0,1', nb(0.1)) }), nb(a * 10), sans([[nb(a / 10), 'division-virgule'], [nb(a * 100), 'division-virgule'], [nb(a - 0.1), 'division-virgule']], nb(a * 10)), t('div01E', { a:nb(a), r:nb(a * 10) })); },
    r => { const a = C(r, [3, 7, 12, 4.5, 9, 15, 2.5]);
      return Q(t('demiQ', { a:nb(a) }), nb(a * 2), sans([[nb(a / 2), 'division-virgule'], [nb(a * 5), 'division-virgule'], [nb(a / 5), 'division-virgule']], nb(a * 2)), t('div05E', { a:nb(a), r:nb(a * 2) })); },
    r => { const a = C(r, [2, 3, 5, 6, 1.5, 2.5, 10]);
      return Q(t('quartsQ', { a:nb(a) }), nb(a * 4), sans([[nb(a / 4), 'division-virgule'], [nb(a * 25), 'division-virgule'], [nb(a * 0.25), 'division-virgule']], nb(a * 4)), t('div025E', { a:nb(a), r:nb(a * 4) })); },
    r => { const d = C(r, [0.5, 0.2, 0.4, 0.25, 1.5]), n = E(r, 4, 24), L = Math.round(d * n * 100) / 100, bon = t('morceaux', { n });
      return Q(t('rubanQ', { L:nb(L), d:nb(d) }), bon, sans([[t('morceaux', { n:nb(L * d) }), 'division-virgule'], [t('morceaux', { n:nb(n / 10) }), 'division-virgule'], [t('morceaux', { n:n * 10 }), 'division-virgule']], bon), divE(L, d, n)); },
    r => { const m = C(r, [1.5, 2.5, 0.5, 1.2, 0.8, 2.4]), k = C(r, [2, 3, 4, 5]), P = Math.round(m * k * 100) / 100, bon = nb(k) + ' €';
      return Q(t('kgQ', { m:nb(m), P:nb(P) }), bon, sans([[nb(P * m, 2) + ' €', 'division-virgule'], [nb(k / 10) + ' €', 'division-virgule'], [nb(k * 10) + ' €', 'division-virgule']], bon), divE(P, m, k)); },
    r => { const b = C(r, [2, 3, 4, 5, 6]), q = E(r, 11, 49) / 10, a = Math.round(q * b * 10) / 10;
      return Q(t('partageQ', { a:nb(a), b }), nb(q) + ' €', sans([[nb(q * 10) + ' €', 'division-virgule'], [nb(q / 10) + ' €', 'division-virgule'], [nb(Math.floor(a / b)) + ' €', 'division-virgule']], nb(q) + ' €'), t('entE', { a:nb(a), b, r:nb(q) })); },
    r => { const [a, d] = C(r, [[7.2, 0.3], [4.8, 0.6], [2.5, 0.5], [9.6, 1.2], [1.44, 0.12], [3.5, 0.7]]), k = Number.isInteger(Math.round(d * 10 * 1e6) / 1e6) ? 10 : 100, bon = nb(a * k) + ' ÷ ' + nb(d * k);
      return Q(t('eqQ', { a:nb(a), d:nb(d) }), bon, sans([[nb(a * k) + ' ÷ ' + nb(d), 'division-virgule'], [nb(a) + ' ÷ ' + nb(d * k), 'division-virgule'], [nb(a * k) + ' × ' + nb(d * k), 'division-virgule']], bon), t('eqE', { k })); },
    r => { const [L, d] = C(r, [[3, 0.25], [1.5, 0.25], [2, 0.2], [1, 0.25], [1.5, 0.3], [2, 0.4], [6, 0.75]]), n = Math.round(L / d), bon = t('verres', { n });
      return Q(t('verreQ', { L:nb(L), d:nb(d) }), bon, sans([[t('verres', { n:nb(L * d) }), 'division-virgule'], [t('verres', { n:n * 10 }), 'division-virgule'], [t('verres', { n:Math.max(1, Math.round(n / 10)) }), 'division-virgule']], bon), divE(L, d, n)); },
    r => { const a = E(r, 3, 30), d = C(r, [0.5, 0.2, 0.8, 0.25]);
      return Q(t('plusGrandQ', { a, d:nb(d) }), t('plusGrand'), [[t('plusPetit'), 'division-virgule'], [t('egalA'), 'division-virgule']], t('plusGrandE', { r:nb(a / d) })); }
  ];
  // ── Nombres premiers ──
  const COMP = [21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 87, 91, 93];
  const PRIMES = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
  const melange = (l, r) => l.map(x => [r(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const pr = [
    r => { const n = C(r, COMP), ps = melange(PRIMES, r).slice(0, 3), f = facteurs(n);
      return Q(t('pasPremQ'), nb(n), ps.map(p => [nb(p), 'premier-impair']), t('pasPremE', { n, d:f.join(' × ') })); },
    r => Q(t('unQ'), t('non'), [[t('oui'), 'premier-un'], [t('parfois'), 'premier-un']], t('unE')),
    r => Q(t('pairQ'), '2', [['0', 'premier-impair'], ['4', 'premier-impair'], ['1', 'premier-un']], t('pairE')),
    r => { const n = C(r, [12, 18, 20, 24, 28, 30, 16, 36]), ds = []; for(let d = 1; d <= n; d++) if(n % d === 0) ds.push(d); const k = ds.length;
      return Q(t('ndivQ', { n }), nb(k), sans([[nb(k - 2), 'diviseurs-liste'], [nb(k - 1), 'diviseurs-liste'], [nb(k / 2), 'diviseurs-liste']], nb(k)), t('ndivE', { n, l:ds.join(', '), r:k })); },
    r => { const n = C(r, [91, 77, 119, 133, 143, 85, 65, 161, 187]), p = facteurs(n)[0];
      return Q(t('ppdQ', { n }), nb(p), sans([[nb(n / p), 'premier-impair'], ['1', 'premier-un'], [nb(2), 'premier-impair']], nb(p)), t('ppdE', { n, p, q:n / p })); },
    r => { const n = C(r, [29, 31, 37, 41, 43, 39, 49, 51, 57, 87, 91, 47]), est = premier(n), f = facteurs(n);
      return Q(t('estPremQ', { n }), est ? t('oui') : t('non'), [[est ? t('non') : t('oui'), est ? 'premier-impair' : 'premier-impair'], [t('parfois'), 'premier-un']], t('estPremE', { n, c:est ? t('estP') : t('estC', { n, d:f.join(' × ') }) })); },
    r => { const n = C(r, [23, 31, 37, 47, 53, 61, 73, 79, 89, 13, 19]); let p = n + 1; while(!premier(p)) p++; const l = []; for(let k = n + 1; k <= p; k++) l.push(k);
      let fx = n + 2; while(fx === p) fx++;
      return Q(t('suivQ', { n }), nb(p), sans([[nb(n + 2), 'premier-impair'], [nb(n + 1), 'premier-impair'], [nb(p + 2), 'premier-impair']], nb(p)), t('suivE', { l:l.join(', '), r:p })); },
    r => { const [a, b] = C(r, [[20, 30], [30, 40], [40, 50], [10, 20], [50, 60], [60, 70]]), l = []; for(let k = a + 1; k < b; k++) if(premier(k)) l.push(k);
      return Q(t('entreQ', { a, b }), nb(l.length), sans([[nb(l.length + 1), 'premier-impair'], [nb(l.length + 2), 'premier-impair'], [nb(Math.max(0, l.length - 1)), 'premier-un']], nb(l.length)), t('entreE', { a, b, l:l.join(', ') })); },
    r => { const [p, q] = C(r, [[3, 5], [3, 7], [5, 7], [2, 11], [3, 11], [7, 11], [2, 13]]), n = p * q;
      return Q(t('prodQ', { p, q, n }), t('non'), [[t('oui'), 'premier-impair'], [t('parfois'), 'premier-impair']], t('prodE', { n, p, q })); }
  ];
  // ── Décomposition ──
  const dec = [
    r => { const n = C(r, [72, 48, 36, 54, 108, 200, 96, 180, 120]), f = facteurs(n), p = puis(f), alt = f.map((x, i) => i === 0 ? x * f[1] : x).filter((x, i) => i !== 1);
      return Q(t('decQ', { n }), p, sans([[puis(f.slice(1)), 'decomp-oubli'], [alt.join(' × '), 'decomp-pas-premier'], [puis(f.map(x => x === 2 ? 3 : x === 3 ? 2 : x)), 'decomp-oubli']], p), t('decE', { n, d:f.join(' × '), p })); },
    r => { const f = melange([2, 2, 3, 5, 3, 7, 2, 5], r).slice(0, C(r, [3, 4])).sort((a, b) => a - b), n = f.reduce((a, b) => a * b, 1), d = puis(f);
      return Q(t('nbQ', { d }), nb(n), sans([[nb(f.reduce((a, b) => a + b, 0)), 'decomp-oubli'], [nb(n / f[0]), 'decomp-oubli'], [nb(n * 2), 'decomp-oubli']], nb(n)), t('decE', { n:nb(n), d:f.join(' × '), p:d })); },
    r => { const n = C(r, [84, 90, 126, 154, 130, 110, 66, 78, 102]), f = facteurs(n), g = f[f.length - 1];
      return Q(t('grandQ', { n }), nb(g), sans([[nb(n / 2), 'decomp-pas-premier'], [nb(f[0]), 'decomp-oubli'], [nb(n / g), 'decomp-pas-premier']], nb(g)), t('grandE', { n, d:f.join(' × '), r:g })); },
    r => { const [a, b] = C(r, [[18, 24], [12, 30], [20, 35], [24, 36], [15, 45], [28, 42], [21, 35]]); let g = a; for(let x = b; x;) [g, x] = [x, g % x]; const res = (a / g) + '/' + (b / g);
      return Q(t('simpQ', { a, b }), res, sans([[(a / 2) + '/' + (b / 2), 'decomp-oubli'], [(a - g) + '/' + (b - g), 'decomp-oubli'], [(b / g) + '/' + (a / g), 'decomp-oubli']], res), t('simpE', { a, b, da:facteurs(a).join(' × '), db:facteurs(b).join(' × '), r:res })); },
    r => { const [n, k] = C(r, [[42, 6], [70, 10], [84, 12], [90, 15], [66, 6], [50, 6], [98, 21], [45, 10], [140, 14]]), fn = facteurs(n), fk = facteurs(k), ok = n % k === 0;
      return Q(t('div6Q', { n, d:fn.join(' × '), k }), ok ? t('oui') : t('non'), [[ok ? t('non') : t('oui'), 'decomp-oubli'], [t('parfois'), 'decomp-oubli']], t('div6E', { k, dk:fk.join(' × '), c:ok ? t('divOui', { n }) : t('divNon', { n }) })); },
    r => { const n = C(r, [36, 100, 144, 225, 196, 64]), f = facteurs(n), p = puis(f), r2 = Math.round(Math.sqrt(n));
      return Q(t('carreDecQ', { n }), p, sans([[r2 + '²', 'decomp-pas-premier'], [puis(f.slice(0, f.length / 2)), 'decomp-oubli'], [puis(f) + ' × 2', 'decomp-oubli']], p), t('decE', { n, d:f.join(' × '), p })); },
    r => { const n = C(r, [60, 84, 90, 132, 150, 210]), f = facteurs(n), p = puis(f), a = f[0] * f[1], rest = n / a;
      return Q(t('completeQ', { n }), p, sans([[a + ' × ' + rest, 'decomp-pas-premier'], ['2 × ' + (n / 2), 'decomp-pas-premier'], [puis(f.slice(1)), 'decomp-oubli']], p), t('completeE', { n, p })); },
    r => { const n = C(r, [100, 1000, 10000]), f = facteurs(n), p = puis(f);
      return Q(t('p10DecQ', { n:nb(n) }), p, sans([['10' + EXP[String(n).length - 1], 'decomp-pas-premier'], [puis(f.filter(x => x === 2)), 'decomp-oubli'], [puis(f).replace('5', '3'), 'decomp-oubli']], p), t('decE', { n:nb(n), d:f.join(' × '), p })); },
    r => { const f = C(r, [[2, 2, 3, 7], [2, 3, 3, 5], [2, 2, 5, 7], [3, 5, 7], [2, 3, 11], [2, 2, 2, 3, 5]]), n = f.reduce((a, b) => a * b, 1), i = E(r, 1, f.length - 1), cache = f[i], aff = f.map((x, j) => j === i ? '…' : x).join(' × '), reste = f.filter((_, j) => j !== i).join(' × ');
      return Q(t('trouQ', { n, d:aff }), nb(cache), sans([[nb(cache + 1), 'decomp-oubli'], [nb(cache * 2), 'decomp-pas-premier'], [nb(n / cache), 'decomp-oubli']], nb(cache)), t('trouE', { n, c:reste, r:cache })); }
  ];
  // ── Puissances ──
  const pu = [
    r => { const a = E(r, 2, 6);
      return Q(t('calc', { e:a + '³' }), nb(a ** 3), sans([[nb(3 * a), 'puissance-fois'], [nb(a * a), 'puissance-fois'], [nb(a + 3), 'puissance-fois']], nb(a ** 3)), t('egal', { e:a + ' × ' + a + ' × ' + a, r:nb(a ** 3) })); },
    r => { const n = E(r, 2, 6), e = EXP[n];
      return Q(t('p10Q', { e }), nb(10 ** n), sans([[nb(10 * n), 'puissance-dix'], [nb(10 ** (n - 1)), 'puissance-dix'], [nb(10 ** (n + 1)), 'puissance-dix']], nb(10 ** n)), t('p10E', { e, n, r:nb(10 ** n) })); },
    r => { const n = E(r, 4, 6), e = EXP[n];
      return Q(t('calc', { e:'2' + e }), nb(2 ** n), sans([[nb(2 * n), 'puissance-fois'], [nb(n * n), 'puissance-fois'], [nb(2 ** (n - 1)), 'puissance-fois']], nb(2 ** n)), t('egal', { e:Array(n).fill(2).join(' × '), r:nb(2 ** n) })); },
    r => { const [a, b] = C(r, [['2³', '3²'], ['2⁵', '5²'], ['3³', '5²'], ['4²', '2⁴'], ['2⁴', '3²'], ['10²', '2⁶']]), v = s => { const base = +s.slice(0, -1), ex = { '²':2, '³':3, '⁴':4, '⁵':5, '⁶':6 }[s.slice(-1)]; return base ** ex; }, va = v(a), vb = v(b), bon = va === vb ? t('egaux') : va > vb ? a : b;
      return Q(t('cmpQ', { a, b }), bon, [a, b, t('egaux')].filter(x => x !== bon).map(x => [x, 'puissance-fois']), t('cmpE', { a, b, va:nb(va), vb:nb(vb) })); },
    r => { const a = E(r, 2, 9), b = E(r, 2, 5);
      return Q(t('calc', { e:a + ' + ' + b + '²' }), nb(a + b * b), sans([[nb((a + b) ** 2), 'puissance-priorite'], [nb(a + 2 * b), 'puissance-fois'], [nb(a * b * b), 'puissance-priorite']], nb(a + b * b)), t('prioE', { p:b + '² = ' + (b * b), s:a + ' + ' + (b * b) + ' = ' + (a + b * b) })); },
    r => { const a = E(r, 2, 6), b = E(r, 2, 5);
      return Q(t('calc', { e:a + ' × ' + b + '²' }), nb(a * b * b), sans([[nb((a * b) ** 2), 'puissance-priorite'], [nb(a * 2 * b), 'puissance-fois'], [nb(a + b * b), 'puissance-priorite']], nb(a * b * b)), t('prioE', { p:b + '² = ' + (b * b), s:a + ' × ' + (b * b) + ' = ' + (a * b * b) })); },
    r => { const a = C(r, [0.1, 0.2, 0.3, 0.4, 0.5, 1.1, 1.2]);
      return Q(t('calc', { e:nb(a) + '²' }), nb(a * a), sans([[nb(2 * a), 'puissance-fois'], [nb(a * a * 10), 'puissance-fois'], [nb(a * a * 100) , 'puissance-fois']], nb(a * a)), t('egal', { e:nb(a) + ' × ' + nb(a), r:nb(a * a) })); },
    r => { const c = E(r, 3, 15);
      return Q(t('carreQ', { c }), nb(c * c) + ' cm²', sans([[nb(2 * c) + ' cm²', 'puissance-fois'], [nb(4 * c) + ' cm²', 'puissance-fois'], [nb(c * c * c) + ' cm²', 'puissance-fois']], nb(c * c) + ' cm²'), t('carreE', { c, r:nb(c * c) })); },
    r => { const a = E(r, 2, 10);
      return Q(t('cubeQ', { a }), nb(a ** 3) + ' cm³', sans([[nb(3 * a) + ' cm³', 'puissance-fois'], [nb(a * a) + ' cm³', 'puissance-fois'], [nb(6 * a * a) + ' cm³', 'puissance-fois']], nb(a ** 3) + ' cm³'), t('cubeE', { a, r:nb(a ** 3) })); }
  ];
  // ── Développer et réduire ──
  const de = [
    r => { const k = E(r, 2, 9), a = E(r, 1, 9), bon = poly([k, k * a]);
      return Q(t('dev', { e:k + '(' + a + ' + x)' }), bon, sans([[poly([k, a]), 'distrib-oubli'], [poly([1, k * a]), 'distrib-oubli'], [poly([k + a, 0]), 'reduire-x']], bon), t('devE', { k, r:bon })); },
    r => { const k = E(r, 2, 6), a = E(r, 1, 9), b = C(r, [2, 3]), bon = poly([k * b, k * a]);
      return Q(t('dev', { e:k + '(' + b + 'x + ' + a + ')' }), bon, sans([[poly([k * b, a]), 'distrib-oubli'], [poly([k + b, k * a]), 'distrib-oubli'], [poly([b, k * a]), 'distrib-oubli']], bon), t('devE', { k, r:bon })); },
    r => { const a = E(r, 2, 9), b = E(r, 2, 9), bon = poly([a + b, 0]);
      return Q(t('red', { e:a + 'x + ' + b + 'x' }), bon, sans([[poly([a + b, 0, 0]), 'reduire-x'], [poly([a * b, 0]), 'reduire-x'], [nb(a + b), 'reduire-x']], bon), t('redE', { r:bon })); },
    r => { const a = E(r, 2, 9), b = E(r, 1, 9), c = E(r, 2, 9), bon = poly([a + c, b]);
      return Q(t('red', { e:a + 'x + ' + b + ' + ' + c + 'x' }), bon, sans([[poly([a + b + c, 0]), 'reduire-x'], [poly([a + c, 0]) + ' + ' + b + 'x', 'reduire-x'], [nb(a + b + c), 'reduire-x']], bon), t('redE', { r:bon })); },
    r => Q(t('red', { e:'x × x' }), 'x²', [['2x', 'reduire-x'], ['x', 'reduire-x'], ['2', 'reduire-x']], t('xxE')),
    r => { const k = C(r, [2, 3, 4, 5, 6]), a = C(r, [2, 3]), b = C(r, a === 2 ? [1, 3, 5, 7] : [1, 2, 4, 5, 7]), e = poly([k * a, k * b]), bon = k + '(' + poly([a, b]) + ')';
      return Q(t('fact', { e }), bon, sans([[k + '(' + poly([k * a, b]) + ')', 'factor-oubli'], ['x(' + (k * a) + ' + ' + (k * b) + ')', 'factor-oubli'], [(k * a) + '(x + ' + b + ')', 'factor-oubli']], bon), t('factE', { k, e, a:poly([a, 0]), b, r:bon })); },
    r => { const a = E(r, 2, 9), bon = poly([1, a, 0]);
      return Q(t('dev', { e:'x(x + ' + a + ')' }), bon, sans([[poly([2, a]), 'reduire-x'], [poly([1, a]), 'distrib-oubli'], [poly([1, 0, a]), 'distrib-oubli']], bon), t('devE', { k:'x', r:bon })); },
    r => { const k = E(r, 2, 5), a = E(r, 1, 6), v = E(r, 2, 6), res = k * (v + a);
      return Q(t('valQ', { e:k + '(x + ' + a + ')', v }), nb(res), sans([[nb(k * v + a), 'distrib-oubli'], [nb(k + v + a), 'distrib-oubli'], [nb(k * v * a), 'distrib-oubli']], nb(res)), t('valE', { e:k + '(x + ' + a + ')', v, c:k + ' × (' + v + ' + ' + a + ')', r:nb(res) })); },
    r => { const k = E(r, 2, 8), a = E(r, 2, 9), bon = poly([k, k * a]);
      return Q(t('perQ', { a, k }), bon, sans([[poly([k, a]), 'distrib-oubli'], [poly([1, k * a]), 'distrib-oubli'], [poly([2, 2 * a + 2 * k]), 'distrib-oubli']], bon), t('devE', { k, r:bon })); }
  ];

  M.ajouter({ variantes:{ '5-division-decimale':dd, '5-premiers':pr, '5-decomposition':dec, '5-puissances':pu, '5-developper':de }, erreurs });
})();
