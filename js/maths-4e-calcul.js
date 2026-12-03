// Ami des mots — v12.22 : maths de 4e — calcul numérique : produits et quotients de relatifs, produits et quotients de fractions,
// puissances, puissances de 10 : 10 types d'exercices par chapitre, donc 10 exemples corrigés.
// Questions fabriquées, corrections CALCULÉES, chaque mauvaise réponse est une erreur classique vannée, 6 langues.
(function(){
  'use strict';
  const M = window.MATHS; if(!M || !M.ajouter || !M.outils) return;
  const { Q, E, C, S, nb, pgcd, MOINS } = M.outils;
  const L6 = (fr, en, es, de, it, pt) => ({ fr, en, es, de, it, pt });
  const MO = MOINS || '−';
  const pn = x => x < 0 ? '(' + nb(x) + ')' : nb(x);
  const r2 = x => Math.round(x * 100) / 100;
  const sans = (l, bon) => { const vu = new Set([bon]); return l.filter(x => !vu.has(x[0]) && vu.add(x[0])); };
  // Fraction simplifiée, signe devant, entier si le dénominateur vaut 1.
  const F = (n, d) => { if(d < 0){ n = -n; d = -d; } const g = pgcd(Math.abs(n), d) || 1; n /= g; d /= g; return d === 1 ? nb(n) : (n < 0 ? MO : '') + Math.abs(n) + '/' + d; };
  const FV = (n, d) => Fb(n, d) === F(n, d) ? F(n, d) : Fb(n, d) + ' = ' + F(n, d);
  const Fb = (n, d) => (n < 0 ? MO : '') + Math.abs(n) + '/' + d; // fraction brute, non simplifiée
  const ex = n => n < 0 ? MO + (-n) : String(n);
  const pw = (b, n) => (typeof b === 'number' && b < 0 ? '(' + nb(b) + ')' : String(b)) + '^' + ex(n);
  const t = M.tx({
    calc:['Calcule : {e}', 'Work out: {e}', 'Calcula: {e}', 'Berechne: {e}', 'Calcola: {e}', 'Calcula: {e}'],
    une:['Écris sous la forme d’une seule puissance : {e}', 'Write as a single power: {e}', 'Escribe como una sola potencia: {e}', 'Schreibe als eine einzige Potenz: {e}', 'Scrivi come una sola potenza: {e}', 'Escreve como uma só potência: {e}'],
    signeQ:['Quel est le signe du produit {e} ?', 'What is the sign of the product {e}?', '¿Cuál es el signo del producto {e}?', 'Welches Vorzeichen hat das Produkt {e}?', 'Qual è il segno del prodotto {e}?', 'Qual é o sinal do produto {e}?'],
    positif:['positif', 'positive', 'positivo', 'positiv', 'positivo', 'positivo'], negatif:['négatif', 'negative', 'negativo', 'negativ', 'negativo', 'negativo'],
    savoir:['On ne peut pas savoir', 'It is impossible to tell', 'No se puede saber', 'Das kann man nicht wissen', 'Non si può sapere', 'Não se pode saber'],
    signeE:['Il y a {n} facteur(s) négatif(s) : {p}, donc le produit est {r}.', 'There are {n} negative factor(s): {p}, so the product is {r}.', 'Hay {n} factor(es) negativo(s): {p}, así que el producto es {r}.', 'Es gibt {n} negative(n) Faktor(en): {p}, also ist das Produkt {r}.', 'Ci sono {n} fattori negativi: {p}, quindi il prodotto è {r}.', 'Há {n} fator(es) negativo(s): {p}, logo o produto é {r}.'],
    paire:['pair', 'even', 'par', 'gerade', 'pari', 'par'], impaire:['impair', 'odd', 'impar', 'ungerade', 'dispari', 'ímpar'],
    pair:['nombre pair', 'an even number', 'número par', 'gerade Anzahl', 'numero pari', 'número par'],
    impair:['nombre impair', 'an odd number', 'número impar', 'ungerade Anzahl', 'numero dispari', 'número ímpar'],
    prod3E:['{a} × {b} = {ab}, puis {ab} × {c} = {r}.', '{a} × {b} = {ab}, then {ab} × {c} = {r}.', '{a} × {b} = {ab}, luego {ab} × {c} = {r}.', '{a} × {b} = {ab}, dann {ab} × {c} = {r}.', '{a} × {b} = {ab}, poi {ab} × {c} = {r}.', '{a} × {b} = {ab}, depois {ab} × {c} = {r}.'],
    carreE:['({m})² = ({m}) × ({m}) = {r} : le carré d’un nombre négatif est positif.', '({m})² = ({m}) × ({m}) = {r}: the square of a negative number is positive.', '({m})² = ({m}) × ({m}) = {r}: el cuadrado de un número negativo es positivo.', '({m})² = ({m}) × ({m}) = {r}: Das Quadrat einer negativen Zahl ist positiv.', '({m})² = ({m}) × ({m}) = {r}: il quadrato di un numero negativo è positivo.', '({m})² = ({m}) × ({m}) = {r}: o quadrado de um número negativo é positivo.'],
    moinsCarreE:['Sans parenthèses, le carré ne porte que sur {a} : {e} = −({a} × {a}) = {r}.', 'Without brackets, only {a} is squared: {e} = −({a} × {a}) = {r}.', 'Sin paréntesis, el cuadrado solo afecta a {a}: {e} = −({a} × {a}) = {r}.', 'Ohne Klammern wird nur {a} quadriert: {e} = −({a} × {a}) = {r}.', 'Senza parentesi il quadrato riguarda solo {a}: {e} = −({a} × {a}) = {r}.', 'Sem parênteses, o quadrado só se aplica a {a}: {e} = −({a} × {a}) = {r}.'],
    parE:['On calcule d’abord la parenthèse : {p} ; puis {a} × {pp} = {r}.', 'Work out the brackets first: {p}; then {a} × {pp} = {r}.', 'Primero el paréntesis: {p}; luego {a} × {pp} = {r}.', 'Zuerst die Klammer: {p}; dann {a} × {pp} = {r}.', 'Prima la parentesi: {p}; poi {a} × {pp} = {r}.', 'Primeiro o parêntese: {p}; depois {a} × {pp} = {r}.'],
    prioE:['La multiplication passe avant l’addition : {m} = {mm}, puis {a} + {mmp} = {r}.', 'Multiplication comes before addition: {m} = {mm}, then {a} + {mmp} = {r}.', 'La multiplicación va antes que la suma: {m} = {mm}, luego {a} + {mmp} = {r}.', 'Punkt vor Strich: {m} = {mm}, dann {a} + {mmp} = {r}.', 'La moltiplicazione viene prima dell’addizione: {m} = {mm}, poi {a} + {mmp} = {r}.', 'A multiplicação vem antes da adição: {m} = {mm}, depois {a} + {mmp} = {r}.'],
    zeroE:['Un des facteurs est 0 : le produit vaut 0, quels que soient les signes.', 'One factor is 0: the product is 0, whatever the signs.', 'Uno de los factores es 0: el producto vale 0, sean cuales sean los signos.', 'Ein Faktor ist 0: Das Produkt ist 0, egal welche Vorzeichen.', 'Uno dei fattori è 0: il prodotto vale 0, qualunque siano i segni.', 'Um dos fatores é 0: o produto vale 0, sejam quais forem os sinais.'],
    trouQ:['Complète : {a} × … = {p}', 'Fill in the gap: {a} × … = {p}', 'Completa: {a} × … = {p}', 'Ergänze: {a} × … = {p}', 'Completa: {a} × … = {p}', 'Completa: {a} × … = {p}'],
    trouE:['On divise : {p} ÷ {ap} = {r} (signes {s}).', 'Divide: {p} ÷ {ap} = {r} (signs {s}).', 'Se divide: {p} ÷ {ap} = {r} (signos {s}).', 'Man teilt: {p} ÷ {ap} = {r} (Vorzeichen {s}).', 'Si divide: {p} ÷ {ap} = {r} (segni {s}).', 'Divide-se: {p} ÷ {ap} = {r} (sinais {s}).'],
    memes:['identiques', 'the same', 'iguales', 'gleich', 'uguali', 'iguais'], differents:['différents', 'different', 'distintos', 'verschieden', 'diversi', 'diferentes'],
    cubeE:['({a})³ = ({a}) × ({a}) × ({a}) = {r} : trois facteurs négatifs, le résultat est négatif.', '({a})³ = ({a}) × ({a}) × ({a}) = {r}: three negative factors, so the result is negative.', '({a})³ = ({a}) × ({a}) × ({a}) = {r}: tres factores negativos, el resultado es negativo.', '({a})³ = ({a}) × ({a}) × ({a}) = {r}: drei negative Faktoren, das Ergebnis ist negativ.', '({a})³ = ({a}) × ({a}) × ({a}) = {r}: tre fattori negativi, il risultato è negativo.', '({a})³ = ({a}) × ({a}) × ({a}) = {r}: três fatores negativos, o resultado é negativo.'],
    // Quotients de relatifs
    quoE:['{a} ÷ {b} = {r} : signes {s}.', '{a} ÷ {b} = {r}: signs {s}.', '{a} ÷ {b} = {r}: signos {s}.', '{a} ÷ {b} = {r}: Vorzeichen {s}.', '{a} ÷ {b} = {r}: segni {s}.', '{a} ÷ {b} = {r}: sinais {s}.'],
    inverseQ:['Quel est l’inverse de {a} ?', 'What is the reciprocal of {a}?', '¿Cuál es el inverso de {a}?', 'Was ist der Kehrwert von {a}?', 'Qual è l’inverso di {a}?', 'Qual é o inverso de {a}?'],
    inverseE:['L’inverse de x est 1/x (même signe) : {a} × {r} = 1.', 'The reciprocal of x is 1/x (same sign): {a} × {r} = 1.', 'El inverso de x es 1/x (mismo signo): {a} × {r} = 1.', 'Der Kehrwert von x ist 1/x (gleiches Vorzeichen): {a} × {r} = 1.', 'L’inverso di x è 1/x (stesso segno): {a} × {r} = 1.', 'O inverso de x é 1/x (mesmo sinal): {a} × {r} = 1.'],
    moyQ:['Températures relevées (°C) : {l}. Quelle est la moyenne ?', 'Temperatures recorded (°C): {l}. What is the mean?', 'Temperaturas registradas (°C): {l}. ¿Cuál es la media?', 'Gemessene Temperaturen (°C): {l}. Wie hoch ist der Mittelwert?', 'Temperature rilevate (°C): {l}. Qual è la media?', 'Temperaturas registadas (°C): {l}. Qual é a média?'],
    moyE:['Somme : {s} ; {s} ÷ {n} = {r} °C.', 'Total: {s}; {s} ÷ {n} = {r} °C.', 'Suma: {s}; {s} ÷ {n} = {r} °C.', 'Summe: {s}; {s} ÷ {n} = {r} °C.', 'Somma: {s}; {s} ÷ {n} = {r} °C.', 'Soma: {s}; {s} ÷ {n} = {r} °C.'],
    parQE:['Parenthèse d’abord : {p} ; puis {pp} ÷ {b} = {r}.', 'Brackets first: {p}; then {pp} ÷ {b} = {r}.', 'Primero el paréntesis: {p}; luego {pp} ÷ {b} = {r}.', 'Zuerst die Klammer: {p}; dann {pp} ÷ {b} = {r}.', 'Prima la parentesi: {p}; poi {pp} ÷ {b} = {r}.', 'Primeiro o parêntese: {p}; depois {pp} ÷ {b} = {r}.'],
    signeQuoQ:['a est négatif et b est positif. Quel est le signe de a ÷ b ?', 'a is negative and b is positive. What is the sign of a ÷ b?', 'a es negativo y b es positivo. ¿Cuál es el signo de a ÷ b?', 'a ist negativ und b positiv. Welches Vorzeichen hat a ÷ b?', 'a è negativo e b è positivo. Qual è il segno di a ÷ b?', 'a é negativo e b é positivo. Qual é o sinal de a ÷ b?'],
    signeQuoQ2:['a et b sont tous les deux négatifs. Quel est le signe de a ÷ b ?', 'a and b are both negative. What is the sign of a ÷ b?', 'a y b son ambos negativos. ¿Cuál es el signo de a ÷ b?', 'a und b sind beide negativ. Welches Vorzeichen hat a ÷ b?', 'a e b sono entrambi negativi. Qual è il segno di a ÷ b?', 'a e b são ambos negativos. Qual é o sinal de a ÷ b?'],
    signeQuoE:['Pour un quotient, la règle est la même que pour un produit : signes {s}, résultat {r}.', 'For a quotient, the rule is the same as for a product: signs {s}, result {r}.', 'Para un cociente la regla es la misma que para un producto: signos {s}, resultado {r}.', 'Beim Quotienten gilt dieselbe Regel wie beim Produkt: Vorzeichen {s}, Ergebnis {r}.', 'Per un quoziente la regola è la stessa del prodotto: segni {s}, risultato {r}.', 'Para um quociente a regra é a mesma do produto: sinais {s}, resultado {r}.'],
    dividQ:['Complète : … ÷ {b} = {q}', 'Fill in the gap: … ÷ {b} = {q}', 'Completa: … ÷ {b} = {q}', 'Ergänze: … ÷ {b} = {q}', 'Completa: … ÷ {b} = {q}', 'Completa: … ÷ {b} = {q}'],
    dividE:['On multiplie : {q} × {bp} = {r}.', 'Multiply: {q} × {bp} = {r}.', 'Se multiplica: {q} × {bp} = {r}.', 'Man multipliziert: {q} × {bp} = {r}.', 'Si moltiplica: {q} × {bp} = {r}.', 'Multiplica-se: {q} × {bp} = {r}.'],
    impossible:['C’est impossible', 'It is impossible', 'Es imposible', 'Das ist unmöglich', 'È impossibile', 'É impossível'],
    divZeroE:['On ne peut pas diviser par 0 : aucun nombre multiplié par 0 ne donne {a}.', 'You cannot divide by 0: no number times 0 gives {a}.', 'No se puede dividir entre 0: ningún número por 0 da {a}.', 'Durch 0 kann man nicht teilen: Keine Zahl mal 0 ergibt {a}.', 'Non si può dividere per 0: nessun numero per 0 dà {a}.', 'Não se pode dividir por 0: nenhum número vezes 0 dá {a}.'],
    // Fractions
    fracE:['{e} = {v}.', '{e} = {v}.', '{e} = {v}.', '{e} = {v}.', '{e} = {v}.', '{e} = {v}.'],
    entE:['Seul le numérateur est multiplié : {n} × {a} / {d} = {v}.', 'Only the numerator is multiplied: {n} × {a} / {d} = {v}.', 'Solo se multiplica el numerador: {n} × {a} / {d} = {v}.', 'Nur der Zähler wird multipliziert: {n} × {a} / {d} = {v}.', 'Si moltiplica solo il numeratore: {n} × {a} / {d} = {v}.', 'Só o numerador é multiplicado: {n} × {a} / {d} = {v}.'],
    deQ:['Combien valent les {a}/{b} de {N} ?', 'What is {a}/{b} of {N}?', '¿Cuánto son los {a}/{b} de {N}?', 'Wie viel sind {a}/{b} von {N}?', 'Quanto valgono i {a}/{b} di {N}?', 'Quanto são {a}/{b} de {N}?'],
    deE:['{N} ÷ {b} = {u}, puis {u} × {a} = {r}.', '{N} ÷ {b} = {u}, then {u} × {a} = {r}.', '{N} ÷ {b} = {u}, luego {u} × {a} = {r}.', '{N} ÷ {b} = {u}, dann {u} × {a} = {r}.', '{N} ÷ {b} = {u}, poi {u} × {a} = {r}.', '{N} ÷ {b} = {u}, depois {u} × {a} = {r}.'],
    deFQ:['Combien valent les {a} de {b} ?', 'What is {a} of {b}?', '¿Cuánto son los {a} de {b}?', 'Wie viel sind {a} von {b}?', 'Quanto valgono i {a} di {b}?', 'Quanto são {a} de {b}?'],
    deFE:['« Les … de » se traduit par une multiplication : {e} = {r}.', '“… of” means multiply: {e} = {r}.', '«Los … de» se traduce por una multiplicación: {e} = {r}.', '„… von“ bedeutet mal: {e} = {r}.', '«I … di» si traduce con una moltiplicazione: {e} = {r}.', '«Os … de» traduz-se por uma multiplicação: {e} = {r}.'],
    sportQ:['Les {a} des élèves d’un club font du sport collectif et, parmi eux, les {b} jouent au foot. Quelle fraction des élèves du club joue au foot ?', '{a} of the pupils in a club play team sports and, of those, {b} play football. What fraction of the club plays football?', 'Los {a} de los alumnos de un club hacen deporte de equipo y, de ellos, los {b} juegan al fútbol. ¿Qué fracción del club juega al fútbol?', '{a} der Schüler eines Vereins treiben Mannschaftssport, davon spielen {b} Fußball. Welcher Bruchteil des Vereins spielt Fußball?', 'I {a} degli alunni di un club fanno sport di squadra e, tra loro, i {b} giocano a calcio. Quale frazione del club gioca a calcio?', 'Os {a} dos alunos de um clube fazem desporto coletivo e, desses, os {b} jogam futebol. Que fração do clube joga futebol?'],
    carreFE:['({a}/{b})² = {a}²/{b}² = {r} : on élève le numérateur ET le dénominateur au carré.', '({a}/{b})² = {a}²/{b}² = {r}: square the numerator AND the denominator.', '({a}/{b})² = {a}²/{b}² = {r}: se eleva al cuadrado el numerador Y el denominador.', '({a}/{b})² = {a}²/{b}² = {r}: Zähler UND Nenner werden quadriert.', '({a}/{b})² = {a}²/{b}² = {r}: si eleva al quadrato il numeratore E il denominatore.', '({a}/{b})² = {a}²/{b}² = {r}: eleva-se ao quadrado o numerador E o denominador.'],
    bouteillesQ:['Combien de bouteilles de {a}/{b} L peut-on remplir avec {N} L ?', 'How many {a}/{b} L bottles can you fill with {N} L?', '¿Cuántas botellas de {a}/{b} L se llenan con {N} L?', 'Wie viele {a}/{b}-L-Flaschen kann man mit {N} L füllen?', 'Quante bottiglie da {a}/{b} L si riempiono con {N} L?', 'Quantas garrafas de {a}/{b} L se enchem com {N} L?'],
    bouteillesE:['{N} ÷ {a}/{b} = {N} × {b}/{a} = {r} bouteilles.', '{N} ÷ {a}/{b} = {N} × {b}/{a} = {r} bottles.', '{N} ÷ {a}/{b} = {N} × {b}/{a} = {r} botellas.', '{N} ÷ {a}/{b} = {N} × {b}/{a} = {r} Flaschen.', '{N} ÷ {a}/{b} = {N} × {b}/{a} = {r} bottiglie.', '{N} ÷ {a}/{b} = {N} × {b}/{a} = {r} garrafas.'],
    invFE:['L’inverse de {a}/{b} est {b}/{a}, car {a}/{b} × {b}/{a} = 1. (L’opposé, lui, serait −{a}/{b}.)', 'The reciprocal of {a}/{b} is {b}/{a}, because {a}/{b} × {b}/{a} = 1. (The opposite would be −{a}/{b}.)', 'El inverso de {a}/{b} es {b}/{a}, porque {a}/{b} × {b}/{a} = 1. (El opuesto sería −{a}/{b}.)', 'Der Kehrwert von {a}/{b} ist {b}/{a}, denn {a}/{b} × {b}/{a} = 1. (Die Gegenzahl wäre −{a}/{b}.)', 'L’inverso di {a}/{b} è {b}/{a}, perché {a}/{b} × {b}/{a} = 1. (L’opposto sarebbe −{a}/{b}.)', 'O inverso de {a}/{b} é {b}/{a}, porque {a}/{b} × {b}/{a} = 1. (O simétrico seria −{a}/{b}.)'],
    divFE:['Diviser, c’est multiplier par l’inverse : {e} = {m} = {r}.', 'Dividing means multiplying by the reciprocal: {e} = {m} = {r}.', 'Dividir es multiplicar por el inverso: {e} = {m} = {r}.', 'Teilen heißt mit dem Kehrwert multiplizieren: {e} = {m} = {r}.', 'Dividere è moltiplicare per l’inverso: {e} = {m} = {r}.', 'Dividir é multiplicar pelo inverso: {e} = {m} = {r}.'],
    eqQ:['Résous : x × {a} = {b}', 'Solve: x × {a} = {b}', 'Resuelve: x × {a} = {b}', 'Löse: x × {a} = {b}', 'Risolvi: x × {a} = {b}', 'Resolve: x × {a} = {b}'],
    eqE:['x = {b} ÷ {a} = {b} × {ia} = {r}.', 'x = {b} ÷ {a} = {b} × {ia} = {r}.', 'x = {b} ÷ {a} = {b} × {ia} = {r}.', 'x = {b} ÷ {a} = {b} × {ia} = {r}.', 'x = {b} ÷ {a} = {b} × {ia} = {r}.', 'x = {b} ÷ {a} = {b} × {ia} = {r}.'],
    demiQ:['Diviser un nombre par 1/{n} revient à :', 'Dividing a number by 1/{n} is the same as:', 'Dividir un número entre 1/{n} equivale a:', 'Eine Zahl durch 1/{n} teilen ist dasselbe wie:', 'Dividere un numero per 1/{n} equivale a:', 'Dividir um número por 1/{n} é o mesmo que:'],
    multPar:['le multiplier par {k}', 'multiplying it by {k}', 'multiplicarlo por {k}', 'sie mit {k} multiplizieren', 'moltiplicarlo per {k}', 'multiplicá-lo por {k}'],
    divPar:['le diviser par {k}', 'dividing it by {k}', 'dividirlo entre {k}', 'sie durch {k} teilen', 'dividerlo per {k}', 'dividi-lo por {k}'],
    demiE:['Diviser par 1/{n}, c’est multiplier par son inverse, {n}. Exemple : 6 ÷ 1/{n} = 6 × {n} = {r}.', 'Dividing by 1/{n} means multiplying by its reciprocal, {n}. Example: 6 ÷ 1/{n} = 6 × {n} = {r}.', 'Dividir entre 1/{n} es multiplicar por su inverso, {n}. Ejemplo: 6 ÷ 1/{n} = 6 × {n} = {r}.', 'Durch 1/{n} teilen heißt mit dem Kehrwert {n} multiplizieren. Beispiel: 6 ÷ 1/{n} = 6 × {n} = {r}.', 'Dividere per 1/{n} è moltiplicare per il suo inverso, {n}. Esempio: 6 ÷ 1/{n} = 6 × {n} = {r}.', 'Dividir por 1/{n} é multiplicar pelo seu inverso, {n}. Exemplo: 6 ÷ 1/{n} = 6 × {n} = {r}.'],
    prioFE:['La division passe avant l’addition : {d} = {dd}, puis {a} + {dd} = {r}.', 'Division comes before addition: {d} = {dd}, then {a} + {dd} = {r}.', 'La división va antes que la suma: {d} = {dd}, luego {a} + {dd} = {r}.', 'Punkt vor Strich: {d} = {dd}, dann {a} + {dd} = {r}.', 'La divisione viene prima dell’addizione: {d} = {dd}, poi {a} + {dd} = {r}.', 'A divisão vem antes da adição: {d} = {dd}, depois {a} + {dd} = {r}.'],
    // Puissances
    pProdE:['Même base : on additionne les exposants, {m} + {n} = {s}.', 'Same base: add the exponents, {m} + {n} = {s}.', 'Misma base: se suman los exponentes, {m} + {n} = {s}.', 'Gleiche Basis: Exponenten addieren, {m} + {n} = {s}.', 'Stessa base: si sommano gli esponenti, {m} + {n} = {s}.', 'Mesma base: somam-se os expoentes, {m} + {n} = {s}.'],
    pQuoE:['Même base : on soustrait les exposants, {m} − {n} = {s}.', 'Same base: subtract the exponents, {m} − {n} = {s}.', 'Misma base: se restan los exponentes, {m} − {n} = {s}.', 'Gleiche Basis: Exponenten subtrahieren, {m} − {n} = {s}.', 'Stessa base: si sottraggono gli esponenti, {m} − {n} = {s}.', 'Mesma base: subtraem-se os expoentes, {m} − {n} = {s}.'],
    pPuiE:['Puissance d’une puissance : on multiplie les exposants, {m} × {n} = {s}.', 'Power of a power: multiply the exponents, {m} × {n} = {s}.', 'Potencia de una potencia: se multiplican los exponentes, {m} × {n} = {s}.', 'Potenz einer Potenz: Exponenten multiplizieren, {m} × {n} = {s}.', 'Potenza di una potenza: si moltiplicano gli esponenti, {m} × {n} = {s}.', 'Potência de uma potência: multiplicam-se os expoentes, {m} × {n} = {s}.'],
    pZeroE:['Tout nombre non nul élevé à la puissance 0 vaut 1 (par exemple {a}³ ÷ {a}³ = {a}⁰ = 1).', 'Any non-zero number to the power 0 equals 1 (for example {a}³ ÷ {a}³ = {a}⁰ = 1).', 'Todo número no nulo elevado a 0 vale 1 (por ejemplo {a}³ ÷ {a}³ = {a}⁰ = 1).', 'Jede Zahl ungleich 0 hoch 0 ergibt 1 (zum Beispiel {a}³ ÷ {a}³ = {a}⁰ = 1).', 'Ogni numero non nullo elevato a 0 vale 1 (per esempio {a}³ ÷ {a}³ = {a}⁰ = 1).', 'Todo o número não nulo elevado a 0 vale 1 (por exemplo {a}³ ÷ {a}³ = {a}⁰ = 1).'],
    pM1E:['(−1) multiplié {n} fois par lui-même : l’exposant {n} est {p}, donc {r}.', '(−1) multiplied by itself {n} times: the exponent {n} is {p}, so {r}.', '(−1) multiplicado {n} veces por sí mismo: el exponente {n} es {p}, luego {r}.', '(−1) {n}-mal mit sich selbst multipliziert: Der Exponent {n} ist {p}, also {r}.', '(−1) moltiplicato {n} volte per sé stesso: l’esponente {n} è {p}, quindi {r}.', '(−1) multiplicado {n} vezes por si próprio: o expoente {n} é {p}, logo {r}.'],
    pNegE:['{a}^−{n} = 1/{a}^{n} = 1/{d} : un exposant négatif donne un inverse, pas un nombre négatif.', '{a}^−{n} = 1/{a}^{n} = 1/{d}: a negative exponent gives a reciprocal, not a negative number.', '{a}^−{n} = 1/{a}^{n} = 1/{d}: un exponente negativo da un inverso, no un número negativo.', '{a}^−{n} = 1/{a}^{n} = 1/{d}: Ein negativer Exponent ergibt einen Kehrwert, keine negative Zahl.', '{a}^−{n} = 1/{a}^{n} = 1/{d}: un esponente negativo dà un inverso, non un numero negativo.', '{a}^−{n} = 1/{a}^{n} = 1/{d}: um expoente negativo dá um inverso, não um número negativo.'],
    compQ:['Quel est le plus grand : {a} ou {b} ?', 'Which is larger: {a} or {b}?', '¿Cuál es mayor: {a} o {b}?', 'Was ist größer: {a} oder {b}?', 'Qual è il maggiore: {a} o {b}?', 'Qual é o maior: {a} ou {b}?'],
    egaux:['Ils sont égaux', 'They are equal', 'Son iguales', 'Sie sind gleich', 'Sono uguali', 'São iguais'],
    compE:['{a} = {va} et {b} = {vb} : on calcule avant de comparer.', '{a} = {va} and {b} = {vb}: work them out before comparing.', '{a} = {va} y {b} = {vb}: se calcula antes de comparar.', '{a} = {va} und {b} = {vb}: Erst ausrechnen, dann vergleichen.', '{a} = {va} e {b} = {vb}: si calcola prima di confrontare.', '{a} = {va} e {b} = {vb}: calcula-se antes de comparar.'],
    memeExpE:['Même exposant : a^n × b^n = (a × b)^n, ici ({a} × {b})^{n} = {r}.', 'Same exponent: a^n × b^n = (a × b)^n, here ({a} × {b})^{n} = {r}.', 'Mismo exponente: a^n × b^n = (a × b)^n, aquí ({a} × {b})^{n} = {r}.', 'Gleicher Exponent: a^n × b^n = (a × b)^n, hier ({a} × {b})^{n} = {r}.', 'Stesso esponente: a^n × b^n = (a × b)^n, qui ({a} × {b})^{n} = {r}.', 'Mesmo expoente: a^n × b^n = (a × b)^n, aqui ({a} × {b})^{n} = {r}.'],
    sommeE:['Pas de règle pour une somme de puissances : on calcule chacune, {a} + {b} = {r}.', 'There is no rule for a sum of powers: work each one out, {a} + {b} = {r}.', 'No hay regla para una suma de potencias: se calcula cada una, {a} + {b} = {r}.', 'Für eine Summe von Potenzen gibt es keine Regel: Jede einzeln ausrechnen, {a} + {b} = {r}.', 'Non c’è una regola per una somma di potenze: si calcola ciascuna, {a} + {b} = {r}.', 'Não há regra para uma soma de potências: calcula-se cada uma, {a} + {b} = {r}.'],
    // Puissances de 10
    decQ:['Écris {e} en écriture décimale.', 'Write {e} as an ordinary number.', 'Escribe {e} en forma decimal.', 'Schreibe {e} als Dezimalzahl.', 'Scrivi {e} in forma decimale.', 'Escreve {e} em forma decimal.'],
    decE:['10^{n} : un 1 suivi de {n} zéros, {r}.', '10^{n}: a 1 followed by {n} zeros, {r}.', '10^{n}: un 1 seguido de {n} ceros, {r}.', '10^{n}: eine 1 mit {n} Nullen, {r}.', '10^{n}: un 1 seguito da {n} zeri, {r}.', '10^{n}: um 1 seguido de {n} zeros, {r}.'],
    puisQ:['Écris {d} sous la forme d’une puissance de 10.', 'Write {d} as a power of 10.', 'Escribe {d} como una potencia de 10.', 'Schreibe {d} als Zehnerpotenz.', 'Scrivi {d} come potenza di 10.', 'Escreve {d} como potência de 10.'],
    puisE:['{d} = 1/{q} : le 1 est au {n}e rang après la virgule, donc {r}.', '{d} = 1/{q}: the 1 is in decimal place {n}, so {r}.', '{d} = 1/{q}: el 1 está en la posición decimal {n}, luego {r}.', '{d} = 1/{q}: Die 1 steht an der {n}. Nachkommastelle, also {r}.', '{d} = 1/{q}: l’1 è al {n}º posto dopo la virgola, quindi {r}.', '{d} = 1/{q}: o 1 está na {n}.ª casa decimal, logo {r}.'],
    decalE:['× 10^{n} : la virgule se décale de {n} rangs vers la droite, {r}.', '× 10^{n}: the decimal point moves {n} places to the right, {r}.', '× 10^{n}: la coma se desplaza {n} posiciones a la derecha, {r}.', '× 10^{n}: Das Komma rückt {n} Stellen nach rechts, {r}.', '× 10^{n}: la virgola si sposta di {n} posti verso destra, {r}.', '× 10^{n}: a vírgula desloca-se {n} casas para a direita, {r}.'],
    decalGE:['÷ 10^{n} : la virgule se décale de {n} rangs vers la gauche, {r}.', '÷ 10^{n}: the decimal point moves {n} places to the left, {r}.', '÷ 10^{n}: la coma se desplaza {n} posiciones a la izquierda, {r}.', '÷ 10^{n}: Das Komma rückt {n} Stellen nach links, {r}.', '÷ 10^{n}: la virgola si sposta di {n} posti verso sinistra, {r}.', '÷ 10^{n}: a vírgula desloca-se {n} casas para a esquerda, {r}.'],
    combE:['On additionne puis on soustrait les exposants : {m} + {n} − {p} = {s}.', 'Add then subtract the exponents: {m} + {n} − {p} = {s}.', 'Se suman y luego se restan los exponentes: {m} + {n} − {p} = {s}.', 'Exponenten addieren, dann subtrahieren: {m} + {n} − {p} = {s}.', 'Si sommano e poi si sottraggono gli esponenti: {m} + {n} − {p} = {s}.', 'Somam-se e depois subtraem-se os expoentes: {m} + {n} − {p} = {s}.'],
    prefQ:['Complète : 1 {u} = … m', 'Fill in the gap: 1 {u} = … m', 'Completa: 1 {u} = … m', 'Ergänze: 1 {u} = … m', 'Completa: 1 {u} = … m', 'Completa: 1 {u} = … m'],
    prefE:['Le préfixe {p} vaut {r}.', 'The prefix {p} means {r}.', 'El prefijo {p} vale {r}.', 'Die Vorsilbe {p} bedeutet {r}.', 'Il prefisso {p} vale {r}.', 'O prefixo {p} vale {r}.'],
    fracQ:['Écris {e} sous forme de fraction.', 'Write {e} as a fraction.', 'Escribe {e} como fracción.', 'Schreibe {e} als Bruch.', 'Scrivi {e} come frazione.', 'Escreve {e} como fração.'],
    fracDE:['10^−{n} = 1/10^{n} = {r}.', '10^−{n} = 1/10^{n} = {r}.', '10^−{n} = 1/10^{n} = {r}.', '10^−{n} = 1/10^{n} = {r}.', '10^−{n} = 1/10^{n} = {r}.', '10^−{n} = 1/10^{n} = {r}.'],
    ordreQ:['Quelle puissance de 10 est la plus proche de {n} ?', 'Which power of 10 is closest to {n}?', '¿Qué potencia de 10 está más cerca de {n}?', 'Welche Zehnerpotenz liegt am nächsten an {n}?', 'Quale potenza di 10 è più vicina a {n}?', 'Que potência de 10 está mais perto de {n}?'],
    ordreE:['{n} ≈ {m} × {p}, et {m} est plus proche de 10 que de 1 : le nombre est proche de {r}.', '{n} ≈ {m} × {p}, and {m} is closer to 10 than to 1: the number is close to {r}.', '{n} ≈ {m} × {p}, y {m} está más cerca de 10 que de 1: el número está cerca de {r}.', '{n} ≈ {m} × {p}, und {m} liegt näher an 10 als an 1: Die Zahl liegt nahe an {r}.', '{n} ≈ {m} × {p}, e {m} è più vicino a 10 che a 1: il numero è vicino a {r}.', '{n} ≈ {m} × {p}, e {m} está mais perto de 10 do que de 1: o número está perto de {r}.']
  });
  const signes = (a, b) => t((a < 0) === (b < 0) ? 'memes' : 'differents');

  // ── Produits de relatifs ──
  const prodR = [
    r => { const a = S(r, -9, 9), b = S(r, -9, 9), c = S(r, -5, 5), v = a * b * c;
      return Q(t('calc', { e:pn(a) + ' × ' + pn(b) + ' × ' + pn(c) }), nb(v), sans([[nb(-v), 'signe-relatifs'], [nb(a + b + c), 'signe-relatifs'], [nb(Math.abs(v)), 'signe-relatifs']], nb(v)), t('prod3E', { a:pn(a), b:pn(b), ab:nb(a * b), c:pn(c), r:nb(v) })); },
    r => { const n = E(r, 4, 6), f = Array.from({ length:n }, () => S(r, -9, 9)); let neg = f.filter(x => x < 0).length; if(!neg){ f[0] = -f[0]; neg = 1; }
      const pos = neg % 2 === 0, bon = t(pos ? 'positif' : 'negatif');
      return Q(t('signeQ', { e:f.map(pn).join(' × ') }), bon, [[t(pos ? 'negatif' : 'positif'), 'signe-relatifs'], [t('savoir'), 'signe-relatifs']], t('signeE', { n:neg, p:t(pos ? 'pair' : 'impair'), r:bon })); },
    r => { const a = E(r, 2, 12);
      return Q(t('calc', { e:'(' + MO + a + ')²' }), nb(a * a), [[nb(-a * a), 'carre-negatif'], [nb(-2 * a), 'carre-negatif'], [nb(2 * a), 'carre-negatif']], t('carreE', { m:MO + a, r:nb(a * a) })); },
    r => { const a = E(r, 2, 12), e = MO + a + '²';
      return Q(t('calc', { e }), nb(-a * a), [[nb(a * a), 'carre-negatif'], [nb(-2 * a), 'carre-negatif'], [nb(2 * a), 'carre-negatif']], t('moinsCarreE', { a, e, r:nb(-a * a) })); },
    r => { const a = -E(r, 2, 6), b = E(r, 2, 9), c = b + E(r, 1, 9), p = b - c;
      return Q(t('calc', { e:pn(a) + ' × (' + b + ' ' + MO + ' ' + c + ')' }), nb(a * p), sans([[nb(-a * p), 'signe-relatifs'], [nb(a * b - c), 'priorites'], [nb(a * b + c), 'priorites']], nb(a * p)), t('parE', { p:b + ' − ' + c + ' = ' + nb(p), a:pn(a), pp:pn(p), r:nb(a * p) })); },
    r => { const a = S(r, -9, 9), b = E(r, 2, 6), c = S(r, -7, 7), v = a + b * c;
      return Q(t('calc', { e:nb(a) + ' + ' + b + ' × ' + pn(c) }), nb(v), sans([[nb((a + b) * c), 'priorites'], [nb(-v), 'signe-relatifs'], [nb(a + b + c), 'priorites']], nb(v)), t('prioE', { m:b + ' × ' + pn(c), mm:nb(b * c), a:nb(a), mmp:pn(b * c), r:nb(v) })); },
    r => { const a = S(r, -9, 9), b = S(r, -9, 9);
      return Q(t('calc', { e:pn(a) + ' × 0 × ' + pn(b) }), '0', sans([[nb(a * b), 'produit-zero'], [nb(-a * b), 'produit-zero'], [nb(a + b), 'produit-zero']], '0'), t('zeroE')); },
    r => { const a = S(r, -9, 9), x = S(r, -9, 9), p = a * x;
      return Q(t('trouQ', { a:pn(a), p:nb(p) }), nb(x), sans([[nb(-x), 'signe-relatifs'], [nb(p - a), 'signe-relatifs'], [nb(p + a), 'signe-relatifs']], nb(x)), t('trouE', { p:nb(p), ap:pn(a), r:nb(x), s:signes(p, a) })); },
    r => { const a = -E(r, 2, 5), v = a ** 3;
      return Q(t('calc', { e:'(' + nb(a) + ')³' }), nb(v), [[nb(-v), 'carre-negatif'], [nb(3 * a), 'puissance-mult'], [nb(a * a), 'puissance-mult']], t('cubeE', { a:nb(a), r:nb(v) })); }
  ];

  // ── Quotients de relatifs ──
  const quoR = [
    r => { const b = -E(r, 2, 9), q = E(r, 2, 9), a = b * q;
      return Q(t('calc', { e:'(' + nb(a) + ') / (' + nb(b) + ')' }), nb(q), [[nb(-q), 'signe-relatifs'], [nb(a - b), 'signe-relatifs'], [nb(a * b), 'signe-relatifs']], t('quoE', { a:pn(a), b:pn(b), r:nb(q), s:t('memes') })); },
    r => { const a = S(r, -6, 6), b = E(r, 2, 9), c = S(r, -6, 6), k = a * b, v = k / c; if(!Number.isInteger(v)) return quoR[0](r);
      return Q(t('calc', { e:pn(a) + ' × ' + b + ' ÷ ' + pn(c) }), nb(v), sans([[nb(-v), 'signe-relatifs'], [nb(r2(a * (b / c))) === nb(v) ? nb(v + 1) : nb(r2(a * (b / c))), 'priorites'], [nb(k * c), 'signe-relatifs']], nb(v)), t('quoE', { a:pn(a) + ' × ' + b + ' = ' + nb(k) + ' ; ' + nb(k), b:pn(c), r:nb(v), s:signes(k, c) })); },
    r => { const a = E(r, 2, 9), bon = MO + '1/' + a;
      return Q(t('inverseQ', { a:MO + a }), bon, [[nb(a), 'inverse-oppose'], ['1/' + a, 'signe-relatifs'], [MO + nb(a), 'inverse-oppose']], t('inverseE', { a:pn(-a), r:'(' + bon + ')' })); },
    r => { const n = 4, l = Array.from({ length:n }, () => S(r, -9, 9)); let s = l.reduce((x, y) => x + y, 0); const k = ((s % n) + n) % n; l[0] -= k; s -= k;
      return Q(t('moyQ', { l:l.map(x => nb(x)).join(' ; ') }), nb(s / n) + ' °C', sans([[nb(-s / n) + ' °C', 'signe-relatifs'], [nb(r2(l.reduce((x, y) => x + Math.abs(y), 0) / n)) + ' °C', 'signe-relatifs'], [nb(s) + ' °C', 'moyenne-effectif']], nb(s / n) + ' °C'), t('moyE', { s:nb(s), n, r:nb(s / n) })); },
    r => { const a = -(2 * E(r, 1, 9) + 1), b = 2;
      return Q(t('calc', { e:pn(a) + ' ÷ ' + b }), nb(a / b), [[nb(-a / b), 'signe-relatifs'], [nb(a * b), 'signe-relatifs'], [nb(a + b), 'signe-relatifs']], t('quoE', { a:pn(a), b, r:nb(a / b), s:t('differents') })); },
    r => { const b = -E(r, 2, 6), q = S(r, -6, 6), tot = b * q, x = S(r, -9, 9), y = tot - x;
      return Q(t('calc', { e:'(' + nb(x) + ' + ' + pn(y) + ') ÷ ' + pn(b) }), nb(q), sans([[nb(-q), 'signe-relatifs'], [nb(r2(x + y / b)), 'priorites'], [nb(tot), 'priorites']], nb(q)), t('parQE', { p:nb(x) + ' + ' + pn(y) + ' = ' + nb(tot), pp:nb(tot), b:pn(b), r:nb(q) })); },
    r => { const deux = r() < .5;
      return Q(t(deux ? 'signeQuoQ2' : 'signeQuoQ'), t(deux ? 'positif' : 'negatif'), [[t(deux ? 'negatif' : 'positif'), 'signe-relatifs'], [t('savoir'), 'signe-relatifs']], t('signeQuoE', { s:t(deux ? 'memes' : 'differents'), r:t(deux ? 'positif' : 'negatif') })); },
    r => { const b = S(r, -9, 9), q = S(r, -9, 9), a = b * q;
      return Q(t('dividQ', { b:pn(b), q:nb(q) }), nb(a), sans([[nb(-a), 'signe-relatifs'], [nb(r2(q / b)), 'signe-relatifs'], [nb(q + b), 'signe-relatifs']], nb(a)), t('dividE', { q:nb(q), bp:pn(b), r:nb(a) })); },
    r => { const a = S(r, -20, 20);
      return Q(t('calc', { e:pn(a) + ' ÷ 0' }), t('impossible'), [['0', 'division-zero'], [nb(a), 'division-zero'], [nb(-a), 'division-zero']], t('divZeroE', { a:nb(a) })); }
  ];

  // ── Produits de fractions ──
  const prodF = [
    r => { const [a, b, c, d] = C(r, [[6, 35, 14, 9], [4, 15, 5, 8], [9, 14, 7, 12], [10, 21, 14, 25], [8, 9, 3, 16]]);
      return Q(t('calc', { e:a + '/' + b + ' × ' + c + '/' + d }), F(a * c, b * d), [[Fb(a * c, b * d), 'simplifier-incomplet'], [F(a + c, b + d), 'fractions-mult-add'], [F(a * d, b * c), 'fractions-div']], t('fracE', { e:a + '/' + b + ' × ' + c + '/' + d, v:FV(a * c, b * d) })); },
    r => { const n = E(r, 2, 9), a = E(r, 1, 7), d = E(r, a + 1, 12);
      return Q(t('calc', { e:n + ' × ' + a + '/' + d }), F(n * a, d), sans([[F(n * a, n * d), 'fraction-entier'], [F(a + n, d), 'fraction-entier'], [F(a, n * d), 'fraction-entier']], F(n * a, d)), t('entE', { n, a, d, v:FV(n * a, d) })); },
    r => { const [a, b] = C(r, [[3, 4], [2, 3], [2, 5], [5, 6], [3, 8], [4, 5]]), u = E(r, 2, 12), N = b * u;
      return Q(t('deQ', { a, b, N }), nb(a * u), sans([[nb(N * b / a), 'fraction-de-inverse'], [nb(u), 'fraction-de-oubli-mult'], [nb(N * a), 'fraction-de-oubli-div']], nb(a * u)), t('deE', { N, b, u, a, r:nb(a * u) })); },
    r => { const [a, b, c, d] = C(r, [[2, 3, 3, 5], [3, 4, 2, 9], [1, 2, 4, 7], [5, 6, 3, 10], [2, 5, 5, 8]]);
      return Q(t('deFQ', { a:a + '/' + b, b:c + '/' + d }), F(a * c, b * d), sans([[F(c * b, d * a), 'fractions-div'], [F(a + c, b + d), 'fractions-mult-add'], [F(a * d + c * b, b * d), 'fractions-mult-add']], F(a * c, b * d)), t('deFE', { e:a + '/' + b + ' × ' + c + '/' + d, r:F(a * c, b * d) })); },
    r => { const [a, b, c, d] = C(r, [[2, 3, 9, 4], [3, 5, 10, 9], [4, 7, 7, 8], [5, 6, 3, 10], [3, 4, 2, 9]]);
      return Q(t('calc', { e:'(' + MO + a + '/' + b + ') × ' + c + '/' + d }), F(-a * c, b * d), [[F(a * c, b * d), 'signe-relatifs'], [F(-(a + c), b + d), 'fractions-mult-add'], [F(-a * d, b * c), 'fractions-div']], t('fracE', { e:'(' + MO + a + '/' + b + ') × ' + c + '/' + d, v:FV(-a * c, b * d) })); },
    r => { const [a, b] = C(r, [[3, 5], [2, 7], [4, 9], [5, 3], [2, 3], [3, 4]]);
      return Q(t('calc', { e:'(' + a + '/' + b + ')²' }), F(a * a, b * b), [[F(2 * a, 2 * b) === F(a, b) ? Fb(2 * a, 2 * b) : F(2 * a, 2 * b), 'puissance-mult'], [F(a * a, b), 'puissance-mult'], [F(2 * a, b), 'puissance-mult']], t('carreFE', { a, b, r:F(a * a, b * b) })); },
    r => { const [a, b, c, d] = C(r, [[5, 6, 12, 5], [3, 4, 8, 3], [7, 9, 18, 7], [2, 5, 15, 2], [4, 3, 9, 8]]);
      return Q(t('calc', { e:a + '/' + b + ' × ' + c + '/' + d }), F(a * c, b * d), [[Fb(a * c, b * d), 'simplifier-incomplet'], [F(a + c, b + d), 'fractions-mult-add'], [F(a * d, b * c), 'fractions-div']], t('fracE', { e:a + '/' + b + ' × ' + c + '/' + d, v:FV(a * c, b * d) })); },
    r => { const [a, b, c, d] = C(r, [[2, 5, 3, 4], [3, 4, 2, 3], [2, 3, 1, 4], [3, 5, 5, 6], [4, 5, 1, 2]]);
      return Q(t('sportQ', { a:a + '/' + b, b:c + '/' + d }), F(a * c, b * d), sans([[F(a + c, b + d), 'fractions-mult-add'], [F(a * d + c * b, b * d), 'fractions-mult-add'], [F(a * d, b * c), 'fractions-div']], F(a * c, b * d)), t('deFE', { e:c + '/' + d + ' × ' + a + '/' + b, r:F(a * c, b * d) })); },
    r => { const n = E(r, 2, 6), e = Array.from({ length:3 }, (_, i) => (n + i) + '/' + (n + i + 1)).join(' × ');
      return Q(t('calc', { e }), F(n, n + 3), [[Fb(n * (n + 1) * (n + 2), (n + 1) * (n + 2) * (n + 3)), 'simplifier-incomplet'], [F(3 * n + 3, 3 * n + 6), 'fractions-mult-add'], [F(n + 3, n), 'fractions-div']], t('fracE', { e, v:Fb(n * (n + 1) * (n + 2), (n + 1) * (n + 2) * (n + 3)) + ' = ' + F(n, n + 3) })); }
  ];

  // ── Quotients de fractions ──
  const quoF = [
    r => { const [a, b] = C(r, [[2, 3], [3, 4], [2, 5], [3, 5]]), N = a * E(r, 1, 5);
      return Q(t('calc', { e:N + ' ÷ ' + a + '/' + b }), F(N * b, a), sans([[F(N * a, b), 'fractions-div'], [F(a, N * b), 'inverse-oppose'], [F(N, a * b), 'fractions-div']], F(N * b, a)), t('divFE', { e:N + ' ÷ ' + a + '/' + b, m:N + ' × ' + b + '/' + a, r:F(N * b, a) })); },
    r => { const [a, b] = C(r, [[4, 5], [6, 7], [8, 9], [2, 3], [9, 10]]), n = C(r, [2, 3, 4]);
      return Q(t('calc', { e:a + '/' + b + ' ÷ ' + n }), F(a, b * n), sans([[F(a * n, b), 'fractions-div'], [F(b * n, a), 'inverse-oppose'], [F(a, b + n), 'fractions-div']], F(a, b * n)), t('divFE', { e:a + '/' + b + ' ÷ ' + n, m:a + '/' + b + ' × 1/' + n, r:F(a, b * n) })); },
    r => { let a = E(r, 2, 9), b = E(r, 2, 11); while(b === a || pgcd(a, b) !== 1) b++;
      return Q(t('inverseQ', { a:a + '/' + b }), b + '/' + a, [[MO + a + '/' + b, 'inverse-oppose'], [MO + b + '/' + a, 'inverse-oppose'], ['1/' + a, 'inverse-oppose']], t('invFE', { a, b })); },
    r => { const [a, b, c, d] = C(r, [[2, 3, 4, 9], [3, 5, 9, 10], [5, 8, 15, 4], [4, 7, 2, 21], [3, 4, 9, 8]]);
      return Q(t('calc', { e:'(' + a + '/' + b + ') ÷ (' + c + '/' + d + ')' }), F(a * d, b * c), sans([[F(a * c, b * d), 'fractions-div'], [F(b * c, a * d), 'inverse-oppose'], [Fb(a * d, b * c), 'simplifier-incomplet']], F(a * d, b * c)), t('divFE', { e:a + '/' + b + ' ÷ ' + c + '/' + d, m:a + '/' + b + ' × ' + d + '/' + c, r:F(a * d, b * c) })); },
    r => { const [a, b] = C(r, [[3, 4], [1, 2], [1, 4], [2, 3], [3, 2]]), k = E(r, 2, 8), N = a * k;
      return Q(t('bouteillesQ', { a, b, N }), nb(N * b / a), sans([[F(N * a, b), 'fractions-div'], [F(a, N * b), 'inverse-oppose'], [nb(N + b), 'fractions-div']], nb(N * b / a)), t('bouteillesE', { N, a, b, r:nb(N * b / a) })); },
    r => { const [a, b, c, d] = C(r, [[3, 4, 9, 8], [2, 5, 4, 15], [5, 6, 10, 9], [7, 8, 7, 4]]);
      return Q(t('calc', { e:'(' + MO + a + '/' + b + ') ÷ ' + c + '/' + d }), F(-a * d, b * c), [[F(a * d, b * c), 'signe-relatifs'], [F(-a * c, b * d), 'fractions-div'], [F(-b * c, a * d), 'inverse-oppose']], t('divFE', { e:'(' + MO + a + '/' + b + ') ÷ ' + c + '/' + d, m:'(' + MO + a + '/' + b + ') × ' + d + '/' + c, r:F(-a * d, b * c) })); },
    r => { const [a, b, c, d, e, f] = C(r, [[1, 2, 1, 2, 1, 4], [1, 3, 2, 3, 1, 3], [1, 4, 1, 2, 1, 2], [2, 5, 1, 5, 1, 10]]), dd = [c * f, d * e], v = [a * dd[1] + dd[0] * b, b * dd[1]];
      return Q(t('calc', { e:a + '/' + b + ' + ' + c + '/' + d + ' ÷ ' + e + '/' + f }), F(v[0], v[1]), sans([[F((a * d + c * b) * f, b * d * e), 'priorites'], [F(a * e + c * f * b, b * f * d) === F(v[0], v[1]) ? F(v[0] + v[1], v[1]) : F(a * d * e + c * b * e, b * d * f), 'priorites'], [F(a + c, b + d), 'fractions-mult-add']], F(v[0], v[1])), t('prioFE', { d:c + '/' + d + ' ÷ ' + e + '/' + f, dd:F(dd[0], dd[1]), a:a + '/' + b, r:F(v[0], v[1]) })); },
    r => { const [a, b, x, y] = C(r, [[2, 3, 2, 3], [3, 4, 2, 9], [5, 6, 3, 5], [4, 5, 5, 8], [3, 7, 7, 9]]), B = F(a * x, b * y);
      return Q(t('eqQ', { a:a + '/' + b, b:B }), F(x, y), sans([[F(a * a * x, b * b * y), 'fractions-div'], [F(b * b * y, a * a * x), 'inverse-oppose'], [F(a * x * b, b * y * a + 1), 'fractions-div']], F(x, y)), t('eqE', { a:a + '/' + b, b:B, ia:b + '/' + a, r:F(x, y) })); },
    r => { const n = C(r, [2, 3, 4, 5, 10]);
      return Q(t('demiQ', { n }), t('multPar', { k:n }), [[t('divPar', { k:n }), 'fractions-div'], [t('multPar', { k:'1/' + n }), 'fractions-div'], [t('divPar', { k:'1/' + (2 * n) }), 'fractions-div']], t('demiE', { n, r:6 * n })); }
  ];

  // ── Puissances ──
  const puis = [
    r => { const a = C(r, [2, 3, 5, 7]), m = E(r, 2, 6), n = E(r, 2, 6);
      return Q(t('une', { e:pw(a, m) + ' × ' + pw(a, n) }), pw(a, m + n), sans([[pw(a, m * n), 'puissance-produit'], [pw(a * a, m + n), 'puissance-base'], [pw(a, m + n + 1), 'puissance-produit']], pw(a, m + n)), t('pProdE', { m, n, s:m + n })); },
    r => { const a = C(r, [2, 3, 5, 7]), n = E(r, 2, 5), m = n + E(r, 1, 6);
      return Q(t('une', { e:pw(a, m) + ' ÷ ' + pw(a, n) }), pw(a, m - n), sans([[pw(a, m + n), 'puissance-produit'], [pw(1, m - n), 'puissance-base'], [pw(a, Math.round(m / n)), 'puissance-produit']], pw(a, m - n)), t('pQuoE', { m, n, s:m - n })); },
    r => { const a = C(r, [2, 3, 5, 10]), m = E(r, 2, 5), n = E(r, 2, 4);
      return Q(t('une', { e:'(' + pw(a, m) + ')^' + n }), pw(a, m * n), sans([[pw(a, m + n), 'puissance-puissance'], [pw(a, m ** n), 'puissance-puissance'], [pw(a * n, m), 'puissance-puissance']], pw(a, m * n)), t('pPuiE', { m, n, s:m * n })); },
    r => { const a = C(r, [2, 3, 7, 12, 25, 1000]);
      return Q(t('calc', { e:a + '⁰' }), '1', [['0', 'puissance-zero'], [nb(a), 'puissance-zero'], [nb(a * 0 + 10), 'puissance-zero']].filter(x => x[0] !== '1'), t('pZeroE', { a:C(r, [2, 3, 5]) })); },
    r => { const n = E(r, 2, 15), v = n % 2 ? -1 : 1;
      return Q(t('calc', { e:'(' + MO + '1)^' + n }), nb(v), [[nb(-v), 'carre-negatif'], [nb(-n), 'puissance-mult'], [nb(n), 'puissance-mult']], t('pM1E', { n, p:t(n % 2 ? 'impaire' : 'paire'), r:nb(v) })); },
    r => { const a = C(r, [2, 3, 4, 5]), n = E(r, 1, 3), d = a ** n;
      return Q(t('calc', { e:pw(a, -n) }), '1/' + d, sans([[MO + nb(d), 'puissance-negative'], [nb(-a * n), 'puissance-negative'], [MO + '1/' + d, 'puissance-negative']], '1/' + d), t('pNegE', { a, n, d:nb(d) })); },
    r => { const [x, y] = C(r, [[[2, 5], [5, 2]], [[3, 4], [4, 3]], [[2, 3], [3, 2]], [[2, 6], [6, 2]], [[2, 4], [4, 2]], [[3, 2], [2, 3]]]), A = pw(x[0], x[1]), B = pw(y[0], y[1]), va = x[0] ** x[1], vb = y[0] ** y[1];
      const bon = va === vb ? t('egaux') : va > vb ? A : B, autres = [A, B, t('egaux')].filter(z => z !== bon);
      return Q(t('compQ', { a:A, b:B }), bon, autres.map(z => [z, 'puissance-mult']), t('compE', { a:A, va:nb(va), b:B, vb:nb(vb) })); },
    r => { const [a, b] = C(r, [[2, 5], [4, 25], [2, 3], [5, 3], [3, 4]]), n = E(r, 2, 6);
      return Q(t('une', { e:pw(a, n) + ' × ' + pw(b, n) }), pw(a * b, n), sans([[pw(a * b, 2 * n), 'puissance-base'], [pw(a + b, n), 'puissance-base'], [pw(a * b, n * n), 'puissance-produit']], pw(a * b, n)), t('memeExpE', { a, b, n, r:pw(a * b, n) })); },
    r => { const m = E(r, 1, 3), n = m + E(r, 1, 3), v = 10 ** m + 10 ** n;
      return Q(t('calc', { e:pw(10, m) + ' + ' + pw(10, n) }), nb(v), [[nb(10 ** (m + n)), 'puissance-somme'], [nb(20 ** n), 'puissance-somme'], [nb(10 ** (m * n)), 'puissance-somme']].filter(x => x[0] !== nb(v)), t('sommeE', { a:nb(10 ** m), b:nb(10 ** n), r:nb(v) })); }
  ];

  // ── Puissances de 10 ──
  const p10 = [
    r => { const n = E(r, 3, 8);
      return Q(t('decQ', { e:pw(10, n) }), nb(10 ** n), [[nb(10 * n), 'puissance-mult'], [nb(10 ** (n + 1)), 'puissance-mult'], [nb(n ** 10 > 1e12 ? 10 ** (n - 1) : n ** 10), 'puissance-mult']].filter(x => x[0] !== nb(10 ** n)), t('decE', { n, r:nb(10 ** n) })); },
    r => { const n = E(r, 2, 6), d = nb(10 ** -n);
      return Q(t('puisQ', { d }), pw(10, -n), [[pw(10, n), 'puissance-negative'], [pw(10, -n + 1), 'puissance-negative'], [pw(10, -n - 1), 'puissance-negative']], t('puisE', { d, q:nb(10 ** n), n, r:pw(10, -n) })); },
    r => { const m = C(r, [3.7, 2.45, 0.6, 12.5, 7.08]), n = E(r, 2, 4), v = Math.round(m * 10 ** n * 1000) / 1000;
      return Q(t('calc', { e:nb(m) + ' × ' + pw(10, n) }), nb(v), sans([[nb(Math.round(m * 10 ** (n + 1) * 1000) / 1000), 'virgule-decalage'], [nb(Math.round(m / 10 ** n * 1e6) / 1e6), 'virgule-decalage'], [nb(r2(m + 10 ** n)), 'virgule-decalage']], nb(v)), t('decalE', { n, r:nb(v) })); },
    r => { const m = C(r, [45, 3.2, 128, 7, 560]), n = E(r, 2, 4), v = Math.round(m / 10 ** n * 1e6) / 1e6;
      return Q(t('calc', { e:nb(m) + ' ÷ ' + pw(10, n) }), nb(v), sans([[nb(m * 10 ** n), 'virgule-decalage'], [nb(Math.round(m / 10 ** (n - 1) * 1e6) / 1e6), 'virgule-decalage'], [nb(Math.round(m / 10 ** (n + 1) * 1e7) / 1e7), 'virgule-decalage']], nb(v)), t('decalGE', { n, r:nb(v) })); },
    r => { const m = S(r, -4, 5), n = E(r, 2, 4);
      return Q(t('une', { e:'(' + pw(10, m) + ')^' + n }), pw(10, m * n), sans([[pw(10, m + n), 'puissance-puissance'], [pw(10, m - n), 'puissance-puissance'], [pw(100, m), 'puissance-puissance']], pw(10, m * n)), t('pPuiE', { m:pn(m), n, s:nb(m * n) })); },
    r => { const m = S(r, -5, 7), n = S(r, -5, 7), p = S(r, -5, 7), s = m + n - p;
      return Q(t('une', { e:'(' + pw(10, m) + ' × ' + pw(10, n) + ') ÷ ' + pw(10, p) }), pw(10, s), sans([[pw(10, m + n + p), 'puissance-produit'], [pw(10, m * n - p), 'puissance-produit'], [pw(10, m - n - p), 'puissance-produit']], pw(10, s)), t('combE', { m:nb(m), n:pn(n), p:pn(p), s:nb(s) })); },
    r => { const [u, e, p] = C(r, [['km', 3, 'k'], ['mm', -3, 'm'], ['µm', -6, 'µ'], ['nm', -9, 'n'], ['cm', -2, 'c'], ['Mm', 6, 'M']]);
      return Q(t('prefQ', { u }), pw(10, e), sans([[pw(10, -e), 'prefixe-puissance'], [pw(10, e + (e > 0 ? 3 : -3)), 'prefixe-puissance'], [nb(e) + ' m', 'prefixe-puissance']], pw(10, e)), t('prefE', { p:p + '-', r:pw(10, e) })); },
    r => { const n = E(r, 1, 4);
      return Q(t('fracQ', { e:pw(10, -n) }), '1/' + nb(10 ** n), [[MO + nb(10 ** n), 'puissance-negative'], [MO + '1/' + nb(10 ** n), 'puissance-negative'], ['1/' + nb(10 * n), 'puissance-negative']].filter(x => x[0] !== '1/' + nb(10 ** n)), t('fracDE', { n, r:'1/' + nb(10 ** n) })); },
    r => { const e = E(r, 3, 7), m = C(r, [9.8, 8.5, 9.2, 7.6]), n = Math.round(m * 10 ** e);
      return Q(t('ordreQ', { n:nb(n) }), pw(10, e + 1), [[pw(10, e), 'ordre-grandeur'], [pw(10, e + 2), 'ordre-grandeur'], [pw(10, String(n).length), 'ordre-grandeur']].filter(x => x[0] !== pw(10, e + 1)), t('ordreE', { n:nb(n), m:nb(m), p:pw(10, e), r:pw(10, e + 1) })); }
  ];

  const L = (k, fr, en, es, de, it, pt) => [k, L6(fr, en, es, de, it, pt)];
  const erreurs = Object.fromEntries([
    L('signe-relatifs',
      ['Produit ou quotient : on compte les signes « − ». Nombre pair → positif ; nombre impair → négatif.', 'Compte les signes moins avant de répondre !', 'Ton signe s’est retourné en route : compte les « − » !'],
      ['Product or quotient: count the minus signs. Even number → positive; odd number → negative.', 'Count the minus signs before you answer!', 'Your sign flipped on the way: count the minus signs!'],
      ['Producto o cociente: se cuentan los signos «−». Número par → positivo; número impar → negativo.', '¡Cuenta los signos menos antes de responder!', '¡Tu signo se dio la vuelta por el camino: cuenta los «−»!'],
      ['Produkt oder Quotient: Minuszeichen zählen. Gerade Anzahl → positiv; ungerade → negativ.', 'Zähl die Minuszeichen, bevor du antwortest!', 'Dein Vorzeichen hat sich unterwegs umgedreht: Zähl die Minus!'],
      ['Prodotto o quoziente: si contano i segni «−». Numero pari → positivo; numero dispari → negativo.', 'Conta i segni meno prima di rispondere!', 'Il segno si è girato per strada: conta i «−»!'],
      ['Produto ou quociente: contam-se os sinais «−». Número par → positivo; número ímpar → negativo.', 'Conta os sinais menos antes de responder!', 'O sinal virou-se pelo caminho: conta os «−»!']),
    L('carre-negatif',
      ['(−a)² = a² est positif, mais −a² = −(a²) est négatif : tout dépend des parenthèses. Avec un exposant impair, le signe reste.', 'Regarde bien les parenthèses : (−3)² et −3² ne sont pas égaux !', 'Ton carré a oublié les parenthèses : elles changent tout !'],
      ['(−a)² = a² is positive, but −a² = −(a²) is negative: it all depends on the brackets. With an odd exponent, the sign stays.', 'Look carefully at the brackets: (−3)² and −3² are not equal!', 'Your square forgot the brackets: they change everything!'],
      ['(−a)² = a² es positivo, pero −a² = −(a²) es negativo: todo depende de los paréntesis. Con exponente impar, el signo se queda.', 'Mira bien los paréntesis: ¡(−3)² y −3² no son iguales!', '¡Tu cuadrado olvidó los paréntesis: lo cambian todo!'],
      ['(−a)² = a² ist positiv, aber −a² = −(a²) ist negativ: Es kommt auf die Klammern an. Bei ungeradem Exponenten bleibt das Vorzeichen.', 'Schau genau auf die Klammern: (−3)² und −3² sind nicht gleich!', 'Dein Quadrat hat die Klammern vergessen: Die ändern alles!'],
      ['(−a)² = a² è positivo, ma −a² = −(a²) è negativo: dipende tutto dalle parentesi. Con esponente dispari il segno resta.', 'Guarda bene le parentesi: (−3)² e −3² non sono uguali!', 'Il quadrato ha dimenticato le parentesi: cambiano tutto!'],
      ['(−a)² = a² é positivo, mas −a² = −(a²) é negativo: depende tudo dos parênteses. Com expoente ímpar, o sinal fica.', 'Olha bem para os parênteses: (−3)² e −3² não são iguais!', 'O teu quadrado esqueceu os parênteses: mudam tudo!']),
    L('produit-zero',
      ['Si un facteur vaut 0, le produit vaut 0, peu importe les autres nombres.', 'Il y a un 0 dans le produit : regarde bien !', 'Le zéro a tout avalé : il gagne à tous les coups dans une multiplication !'],
      ['If one factor is 0, the product is 0, whatever the other numbers are.', 'There is a 0 in the product: look carefully!', 'The zero swallowed everything: it always wins in a multiplication!'],
      ['Si un factor vale 0, el producto vale 0, sean cuales sean los demás números.', 'Hay un 0 en el producto: ¡mira bien!', '¡El cero se lo tragó todo: siempre gana en una multiplicación!'],
      ['Ist ein Faktor 0, ist das Produkt 0, egal wie die anderen Zahlen lauten.', 'Im Produkt steckt eine 0: Schau genau hin!', 'Die Null hat alles verschluckt: Beim Malnehmen gewinnt sie immer!'],
      ['Se un fattore vale 0, il prodotto vale 0, qualunque siano gli altri numeri.', 'C’è uno 0 nel prodotto: guarda bene!', 'Lo zero si è mangiato tutto: in una moltiplicazione vince sempre!'],
      ['Se um fator vale 0, o produto vale 0, sejam quais forem os outros números.', 'Há um 0 no produto: olha bem!', 'O zero engoliu tudo: numa multiplicação ganha sempre!']),
    L('division-zero',
      ['On ne divise jamais par 0 : aucun nombre multiplié par 0 ne redonne le nombre de départ (s’il n’est pas nul).', 'Diviser par 0, c’est impossible : ni 0, ni le nombre lui-même !', 'Ta calculatrice affiche « Erreur » : même elle refuse de diviser par 0 !'],
      ['You never divide by 0: no number times 0 gives back the starting number (if it is not zero).', 'Dividing by 0 is impossible: the answer is neither 0 nor the number itself!', 'Your calculator says “Error”: even it refuses to divide by 0!'],
      ['Nunca se divide entre 0: ningún número por 0 devuelve el número inicial (si no es nulo).', 'Dividir entre 0 es imposible: ¡ni 0 ni el propio número!', 'Tu calculadora dice «Error»: ¡ni ella quiere dividir entre 0!'],
      ['Durch 0 teilt man nie: Keine Zahl mal 0 ergibt die Ausgangszahl (wenn sie nicht 0 ist).', 'Durch 0 teilen ist unmöglich: weder 0 noch die Zahl selbst!', 'Dein Taschenrechner zeigt „Error“: Selbst er weigert sich, durch 0 zu teilen!'],
      ['Non si divide mai per 0: nessun numero per 0 restituisce il numero di partenza (se non è nullo).', 'Dividere per 0 è impossibile: né 0 né il numero stesso!', 'La calcolatrice dice «Errore»: perfino lei si rifiuta di dividere per 0!'],
      ['Nunca se divide por 0: nenhum número vezes 0 devolve o número inicial (se não for nulo).', 'Dividir por 0 é impossível: nem 0 nem o próprio número!', 'A tua calculadora mostra «Erro»: até ela se recusa a dividir por 0!']),
    L('fraction-entier',
      ['n × a/d = (n × a)/d : on multiplie seulement le numérateur. Multiplier aussi le dénominateur ne change pas la valeur.', 'Un entier, c’est n/1 : multiplie le numérateur seulement !', 'Ta fraction a tout multiplié… et elle n’a pas grossi d’un poil !'],
      ['n × a/d = (n × a)/d: multiply only the numerator. Multiplying the denominator too does not change the value.', 'A whole number is n/1: multiply only the numerator!', 'Your fraction multiplied everything… and did not grow one bit!'],
      ['n × a/d = (n × a)/d: solo se multiplica el numerador. Multiplicar también el denominador no cambia el valor.', 'Un entero es n/1: ¡multiplica solo el numerador!', '¡Tu fracción lo multiplicó todo… y no creció ni un pelo!'],
      ['n × a/d = (n × a)/d: Nur der Zähler wird multipliziert. Den Nenner mitzumultiplizieren ändert den Wert nicht.', 'Eine ganze Zahl ist n/1: Multipliziere nur den Zähler!', 'Dein Bruch hat alles multipliziert … und ist kein bisschen gewachsen!'],
      ['n × a/d = (n × a)/d: si moltiplica solo il numeratore. Moltiplicare anche il denominatore non cambia il valore.', 'Un intero è n/1: moltiplica solo il numeratore!', 'La frazione ha moltiplicato tutto… e non è cresciuta per niente!'],
      ['n × a/d = (n × a)/d: só se multiplica o numerador. Multiplicar também o denominador não muda o valor.', 'Um inteiro é n/1: multiplica só o numerador!', 'A tua fração multiplicou tudo… e não cresceu nada!']),
    L('inverse-oppose',
      ['L’inverse de a/b est b/a (on retourne la fraction, le signe ne change pas) ; l’opposé de a/b est −a/b.', 'Inverse = on retourne la fraction ; opposé = on change le signe. Lequel te demande-t-on ?', 'Tu as confondu l’inverse et l’opposé : deux cousins qui ne se ressemblent pas du tout !'],
      ['The reciprocal of a/b is b/a (flip the fraction, the sign stays); the opposite of a/b is −a/b.', 'Reciprocal = flip the fraction; opposite = change the sign. Which one is asked?', 'You mixed up reciprocal and opposite: two cousins who look nothing alike!'],
      ['El inverso de a/b es b/a (se da la vuelta, el signo no cambia); el opuesto de a/b es −a/b.', 'Inverso = dar la vuelta a la fracción; opuesto = cambiar el signo. ¿Cuál te piden?', '¡Confundiste inverso y opuesto: dos primos que no se parecen nada!'],
      ['Der Kehrwert von a/b ist b/a (Bruch umdrehen, Vorzeichen bleibt); die Gegenzahl von a/b ist −a/b.', 'Kehrwert = Bruch umdrehen; Gegenzahl = Vorzeichen ändern. Was ist gefragt?', 'Du hast Kehrwert und Gegenzahl verwechselt: zwei Cousins, die sich gar nicht ähneln!'],
      ['L’inverso di a/b è b/a (si capovolge la frazione, il segno resta); l’opposto di a/b è −a/b.', 'Inverso = capovolgere la frazione; opposto = cambiare segno. Quale ti chiedono?', 'Hai confuso inverso e opposto: due cugini che non si somigliano affatto!'],
      ['O inverso de a/b é b/a (vira-se a fração, o sinal mantém-se); o simétrico de a/b é −a/b.', 'Inverso = virar a fração; simétrico = mudar o sinal. Qual te pedem?', 'Confundiste inverso e simétrico: dois primos que não se parecem nada!']),
    L('puissance-puissance',
      ['(a^m)^n = a^(m × n) : pour une puissance de puissance, on MULTIPLIE les exposants.', 'Puissance de puissance : multiplie les exposants, ne les additionne pas !', 'Tes exposants se sont additionnés alors qu’ils devaient se multiplier : ils ont raté l’étage !'],
      ['(a^m)^n = a^(m × n): for a power of a power, MULTIPLY the exponents.', 'Power of a power: multiply the exponents, do not add them!', 'Your exponents added when they should have multiplied: they missed their floor!'],
      ['(a^m)^n = a^(m × n): en una potencia de potencia se MULTIPLICAN los exponentes.', 'Potencia de potencia: ¡multiplica los exponentes, no los sumes!', '¡Tus exponentes se sumaron cuando tenían que multiplicarse: se pasaron de piso!'],
      ['(a^m)^n = a^(m × n): Bei einer Potenz einer Potenz MULTIPLIZIERT man die Exponenten.', 'Potenz einer Potenz: Exponenten multiplizieren, nicht addieren!', 'Deine Exponenten haben addiert statt multipliziert: Sie haben das Stockwerk verpasst!'],
      ['(a^m)^n = a^(m × n): in una potenza di potenza si MOLTIPLICANO gli esponenti.', 'Potenza di potenza: moltiplica gli esponenti, non sommarli!', 'I tuoi esponenti si sono sommati invece di moltiplicarsi: hanno sbagliato piano!'],
      ['(a^m)^n = a^(m × n): numa potência de potência MULTIPLICAM-SE os expoentes.', 'Potência de potência: multiplica os expoentes, não os somes!', 'Os teus expoentes somaram-se quando deviam multiplicar-se: falharam o andar!']),
    L('puissance-zero',
      ['a⁰ = 1 pour tout nombre a non nul : c’est a^n ÷ a^n = 1.', 'Puissance 0 : la réponse vaut toujours 1 !', 'Ta puissance 0 a cru tout effacer… mais il reste un 1 bien vivant !'],
      ['a⁰ = 1 for any non-zero number a: it is a^n ÷ a^n = 1.', 'Power 0: the answer is always 1!', 'Your power 0 thought it wiped everything out… but a 1 is still standing!'],
      ['a⁰ = 1 para todo número a no nulo: es a^n ÷ a^n = 1.', 'Potencia 0: ¡la respuesta siempre es 1!', 'Tu potencia 0 creyó borrarlo todo… ¡pero queda un 1 bien vivo!'],
      ['a⁰ = 1 für jede Zahl a ≠ 0: Das ist a^n ÷ a^n = 1.', 'Hoch 0: Die Antwort ist immer 1!', 'Deine Potenz 0 dachte, sie löscht alles … aber eine 1 bleibt quicklebendig!'],
      ['a⁰ = 1 per ogni numero a non nullo: è a^n ÷ a^n = 1.', 'Potenza 0: la risposta vale sempre 1!', 'La tua potenza 0 credeva di cancellare tutto… ma resta un 1 bello vivo!'],
      ['a⁰ = 1 para todo o número a não nulo: é a^n ÷ a^n = 1.', 'Potência 0: a resposta é sempre 1!', 'A tua potência 0 julgou apagar tudo… mas fica um 1 bem vivo!']),
    L('puissance-somme',
      ['Il n’y a pas de règle pour additionner des puissances : 10² + 10³ = 100 + 1 000. On n’additionne pas les exposants.', 'Les règles des exposants marchent pour × et ÷, pas pour + : calcule chaque puissance !', 'Ton addition s’est déguisée en multiplication : les exposants n’étaient pas invités !'],
      ['There is no rule for adding powers: 10² + 10³ = 100 + 1,000. You do not add the exponents.', 'Exponent rules work for × and ÷, not for +: work out each power!', 'Your addition dressed up as a multiplication: the exponents were not invited!'],
      ['No hay regla para sumar potencias: 10² + 10³ = 100 + 1 000. No se suman los exponentes.', 'Las reglas de los exponentes sirven para × y ÷, no para +: ¡calcula cada potencia!', '¡Tu suma se disfrazó de multiplicación: los exponentes no estaban invitados!'],
      ['Für die Summe von Potenzen gibt es keine Regel: 10² + 10³ = 100 + 1 000. Exponenten werden nicht addiert.', 'Potenzregeln gelten für × und ÷, nicht für +: Rechne jede Potenz aus!', 'Deine Addition hat sich als Multiplikation verkleidet: Die Exponenten waren nicht eingeladen!'],
      ['Non c’è una regola per sommare potenze: 10² + 10³ = 100 + 1 000. Non si sommano gli esponenti.', 'Le regole degli esponenti valgono per × e ÷, non per +: calcola ogni potenza!', 'La tua addizione si è travestita da moltiplicazione: gli esponenti non erano invitati!'],
      ['Não há regra para somar potências: 10² + 10³ = 100 + 1 000. Não se somam os expoentes.', 'As regras dos expoentes servem para × e ÷, não para +: calcula cada potência!', 'A tua adição disfarçou-se de multiplicação: os expoentes não foram convidados!']),
    L('prefixe-puissance',
      ['Préfixes : kilo = 10³, centi = 10⁻², milli = 10⁻³, micro = 10⁻⁶, nano = 10⁻⁹, méga = 10⁶.', 'Plus petit que le mètre → exposant négatif ; plus grand → exposant positif !', 'Ton préfixe s’est trompé de taille : le nanomètre n’est pas un géant !'],
      ['Prefixes: kilo = 10³, centi = 10⁻², milli = 10⁻³, micro = 10⁻⁶, nano = 10⁻⁹, mega = 10⁶.', 'Smaller than a metre → negative exponent; bigger → positive exponent!', 'Your prefix got the size wrong: a nanometre is no giant!'],
      ['Prefijos: kilo = 10³, centi = 10⁻², mili = 10⁻³, micro = 10⁻⁶, nano = 10⁻⁹, mega = 10⁶.', 'Más pequeño que el metro → exponente negativo; más grande → positivo!', '¡Tu prefijo se equivocó de talla: el nanómetro no es un gigante!'],
      ['Vorsilben: Kilo = 10³, Zenti = 10⁻², Milli = 10⁻³, Mikro = 10⁻⁶, Nano = 10⁻⁹, Mega = 10⁶.', 'Kleiner als ein Meter → negativer Exponent; größer → positiver!', 'Deine Vorsilbe hat sich in der Größe geirrt: Ein Nanometer ist kein Riese!'],
      ['Prefissi: chilo = 10³, centi = 10⁻², milli = 10⁻³, micro = 10⁻⁶, nano = 10⁻⁹, mega = 10⁶.', 'Più piccolo del metro → esponente negativo; più grande → positivo!', 'Il prefisso ha sbagliato taglia: il nanometro non è un gigante!'],
      ['Prefixos: quilo = 10³, centi = 10⁻², mili = 10⁻³, micro = 10⁻⁶, nano = 10⁻⁹, mega = 10⁶.', 'Mais pequeno do que o metro → expoente negativo; maior → positivo!', 'O teu prefixo enganou-se no tamanho: o nanómetro não é um gigante!']),
    L('ordre-grandeur',
      ['Pour l’ordre de grandeur, on écrit le nombre en notation scientifique, puis on regarde si le premier facteur est plus proche de 1 ou de 10.', 'Écris le nombre en notation scientifique avant de choisir la puissance de 10 !', 'Ton ordre de grandeur a compté les chiffres un peu trop vite !'],
      ['For the order of magnitude, write the number in standard form, then see whether the first factor is closer to 1 or to 10.', 'Write the number in standard form before choosing the power of 10!', 'Your order of magnitude counted the digits a bit too fast!'],
      ['Para el orden de magnitud, se escribe el número en notación científica y se mira si el primer factor está más cerca de 1 o de 10.', '¡Escribe el número en notación científica antes de elegir la potencia de 10!', '¡Tu orden de magnitud contó las cifras demasiado deprisa!'],
      ['Für die Größenordnung schreibt man die Zahl wissenschaftlich und schaut, ob der erste Faktor näher an 1 oder an 10 liegt.', 'Schreib die Zahl wissenschaftlich, bevor du die Zehnerpotenz wählst!', 'Deine Größenordnung hat die Ziffern etwas zu schnell gezählt!'],
      ['Per l’ordine di grandezza si scrive il numero in notazione scientifica e si guarda se il primo fattore è più vicino a 1 o a 10.', 'Scrivi il numero in notazione scientifica prima di scegliere la potenza di 10!', 'Il tuo ordine di grandezza ha contato le cifre un po’ troppo in fretta!'],
      ['Para a ordem de grandeza, escreve-se o número em notação científica e vê-se se o primeiro fator está mais perto de 1 ou de 10.', 'Escreve o número em notação científica antes de escolher a potência de 10!', 'A tua ordem de grandeza contou os algarismos depressa demais!'])
  ].map(([k, v]) => [k, v]));

  M.ajouter({ variantes:{ '4-relatifs-produit':prodR, '4-relatifs-quotient':quoR, '4-fractions-produit':prodF, '4-fractions-quotient':quoF, '4-puissances':puis, '4-puissances-dix':p10 }, erreurs });
})();
