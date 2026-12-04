// Ami des mots — v12.27 : maths de 5e — simplifier, comparer, additionner et soustraire des fractions,
// calcul littéral (valeur, réduire, tester une égalité) : 10 types d'exercices par chapitre, donc 10 exemples corrigés.
(function(){
  'use strict';
  const M = window.MATHS; if(!M || !M.ajouter || !M.outils) return;
  const { Q, E, C, S, nb, pgcd, MOINS } = M.outils;
  const L6 = (fr, en, es, de, it, pt) => ({ fr, en, es, de, it, pt });
  const MO = MOINS || '−';
  const pn = x => x < 0 ? '(' + nb(x) + ')' : nb(x);
  const r2 = x => Math.round(x * 100) / 100;
  const sans = (l, bon) => { const vu = new Set([bon]); return l.filter(x => !vu.has(x[0]) && vu.add(x[0])); };
  const F = (n, d) => { const g = pgcd(Math.abs(n), d) || 1; n /= g; d /= g; return d === 1 ? nb(n) : (n < 0 ? MO : '') + Math.abs(n) + '/' + d; };
  const Fb = (n, d) => n + '/' + d;
  const FV = (n, d) => Fb(n, d) === F(n, d) ? F(n, d) : Fb(n, d) + ' = ' + F(n, d);
  const t = M.tx({
    simp:['Simplifie au maximum : {f}', 'Simplify fully: {f}', 'Simplifica al máximo: {f}', 'Kürze vollständig: {f}', 'Semplifica al massimo: {f}', 'Simplifica ao máximo: {f}'],
    simpIrr:['Écris {f} sous forme irréductible.', 'Write {f} in its simplest form.', 'Escribe {f} en forma irreducible.', 'Schreibe {f} vollständig gekürzt.', 'Scrivi {f} in forma irriducibile.', 'Escreve {f} na forma irredutível.'],
    simpEnt:['La fraction {f} est égale à un nombre entier. Lequel ?', 'The fraction {f} is equal to a whole number. Which one?', 'La fracción {f} es igual a un número entero. ¿Cuál?', 'Der Bruch {f} ist gleich einer ganzen Zahl. Welcher?', 'La frazione {f} è uguale a un numero intero. Quale?', 'A fração {f} é igual a um número inteiro. Qual?'],
    simpE:['On divise le numérateur et le dénominateur par {k} : {f} = {r}.', 'Divide the numerator and the denominator by {k}: {f} = {r}.', 'Se dividen el numerador y el denominador entre {k}: {f} = {r}.', 'Zähler und Nenner durch {k} teilen: {f} = {r}.', 'Si dividono numeratore e denominatore per {k}: {f} = {r}.', 'Dividem-se o numerador e o denominador por {k}: {f} = {r}.'],
    entierE:['{a} ÷ {b} = {r} : la fraction est un nombre entier.', '{a} ÷ {b} = {r}: the fraction is a whole number.', '{a} ÷ {b} = {r}: la fracción es un número entero.', '{a} ÷ {b} = {r}: Der Bruch ist eine ganze Zahl.', '{a} ÷ {b} = {r}: la frazione è un numero intero.', '{a} ÷ {b} = {r}: a fração é um número inteiro.'],
    egaleQ:['Laquelle de ces fractions est égale à {f} ?', 'Which of these fractions is equal to {f}?', '¿Cuál de estas fracciones es igual a {f}?', 'Welcher dieser Brüche ist gleich {f}?', 'Quale di queste frazioni è uguale a {f}?', 'Qual destas frações é igual a {f}?'],
    egaleE:['{f} = ({a} × {k})/({b} × {k}) = {r} : on multiplie en haut et en bas par le même nombre.', '{f} = ({a} × {k})/({b} × {k}) = {r}: multiply top and bottom by the same number.', '{f} = ({a} × {k})/({b} × {k}) = {r}: se multiplica arriba y abajo por el mismo número.', '{f} = ({a} × {k})/({b} × {k}) = {r}: oben und unten mit derselben Zahl multiplizieren.', '{f} = ({a} × {k})/({b} × {k}) = {r}: si moltiplica sopra e sotto per lo stesso numero.', '{f} = ({a} × {k})/({b} × {k}) = {r}: multiplica-se em cima e em baixo pelo mesmo número.'],
    trouNQ:['Complète : {a}/{b} = …/{d}', 'Fill in the gap: {a}/{b} = …/{d}', 'Completa: {a}/{b} = …/{d}', 'Ergänze: {a}/{b} = …/{d}', 'Completa: {a}/{b} = …/{d}', 'Completa: {a}/{b} = …/{d}'],
    trouNE:['{b} × {k} = {d}, donc le numérateur est aussi multiplié par {k} : {a} × {k} = {r}.', '{b} × {k} = {d}, so the numerator is multiplied by {k} too: {a} × {k} = {r}.', '{b} × {k} = {d}, luego el numerador también se multiplica por {k}: {a} × {k} = {r}.', '{b} × {k} = {d}, also auch den Zähler mal {k}: {a} × {k} = {r}.', '{b} × {k} = {d}, quindi anche il numeratore si moltiplica per {k}: {a} × {k} = {r}.', '{b} × {k} = {d}, logo o numerador também se multiplica por {k}: {a} × {k} = {r}.'],
    trouDQ:['Complète : {a}/{b} = {c}/…', 'Fill in the gap: {a}/{b} = {c}/…', 'Completa: {a}/{b} = {c}/…', 'Ergänze: {a}/{b} = {c}/…', 'Completa: {a}/{b} = {c}/…', 'Completa: {a}/{b} = {c}/…'],
    trouDE:['{a} × {k} = {c}, donc le dénominateur aussi : {b} × {k} = {r}.', '{a} × {k} = {c}, so the denominator too: {b} × {k} = {r}.', '{a} × {k} = {c}, luego el denominador también: {b} × {k} = {r}.', '{a} × {k} = {c}, also auch der Nenner: {b} × {k} = {r}.', '{a} × {k} = {c}, quindi anche il denominatore: {b} × {k} = {r}.', '{a} × {k} = {c}, logo o denominador também: {b} × {k} = {r}.'],
    decQ:['Écris {d} sous forme de fraction simplifiée.', 'Write {d} as a fraction in its simplest form.', 'Escribe {d} como fracción simplificada.', 'Schreibe {d} als gekürzten Bruch.', 'Scrivi {d} come frazione semplificata.', 'Escreve {d} como fração simplificada.'],
    decE:['{d} = {n}/10 = {r}.', '{d} = {n}/10 = {r}.', '{d} = {n}/10 = {r}.', '{d} = {n}/10 = {r}.', '{d} = {n}/10 = {r}.', '{d} = {n}/10 = {r}.'],
    parQuoiQ:['Par quel nombre peut-on simplifier {f} ?', 'By which number can {f} be simplified?', '¿Entre qué número se puede simplificar {f}?', 'Durch welche Zahl kann man {f} kürzen?', 'Per quale numero si può semplificare {f}?', 'Por que número se pode simplificar {f}?'],
    parQuoiE:['{a} et {b} sont tous les deux dans la table de {k} : {f} = {r}.', '{a} and {b} are both multiples of {k}: {f} = {r}.', '{a} y {b} están ambos en la tabla del {k}: {f} = {r}.', '{a} und {b} sind beide in der {k}er-Reihe: {f} = {r}.', '{a} e {b} sono entrambi nella tabellina del {k}: {f} = {r}.', '{a} e {b} estão ambos na tabuada do {k}: {f} = {r}.'],
    pctQ:['Écris {p} % sous forme de fraction simplifiée.', 'Write {p}% as a fraction in its simplest form.', 'Escribe {p} % como fracción simplificada.', 'Schreibe {p} % als gekürzten Bruch.', 'Scrivi {p} % come frazione semplificata.', 'Escreve {p} % como fração simplificada.'],
    pctE:['{p} % = {p}/100 = {r}.', '{p}% = {p}/100 = {r}.', '{p} % = {p}/100 = {r}.', '{p} % = {p}/100 = {r}.', '{p} % = {p}/100 = {r}.', '{p} % = {p}/100 = {r}.'],
    // Comparer
    compMult:['Compare {a} et {b} : laquelle est la plus grande ?', 'Compare {a} and {b}: which is larger?', 'Compara {a} y {b}: ¿cuál es mayor?', 'Vergleiche {a} und {b}: Welcher Bruch ist größer?', 'Confronta {a} e {b}: quale è la maggiore?', 'Compara {a} e {b}: qual é a maior?'],
    compEg:['Les fractions {a} et {b} sont-elles égales ? Sinon, laquelle est la plus grande ?', 'Are the fractions {a} and {b} equal? If not, which is larger?', '¿Son iguales las fracciones {a} y {b}? Si no, ¿cuál es mayor?', 'Sind die Brüche {a} und {b} gleich? Wenn nicht, welcher ist größer?', 'Le frazioni {a} e {b} sono uguali? Altrimenti, quale è la maggiore?', 'As frações {a} e {b} são iguais? Se não, qual é a maior?'],
    plusGrand:['Quelle fraction est la plus grande : {a} ou {b} ?', 'Which fraction is larger: {a} or {b}?', '¿Qué fracción es mayor: {a} o {b}?', 'Welcher Bruch ist größer: {a} oder {b}?', 'Quale frazione è maggiore: {a} o {b}?', 'Que fração é maior: {a} ou {b}?'],
    egales:['Elles sont égales', 'They are equal', 'Son iguales', 'Sie sind gleich', 'Sono uguali', 'São iguais'],
    memeDenE:['Même dénominateur : on compare les numérateurs, {r} est la plus grande.', 'Same denominator: compare the numerators, {r} is larger.', 'Mismo denominador: se comparan los numeradores, {r} es la mayor.', 'Gleicher Nenner: Zähler vergleichen, {r} ist größer.', 'Stesso denominatore: si confrontano i numeratori, {r} è la maggiore.', 'Mesmo denominador: comparam-se os numeradores, {r} é a maior.'],
    unQ:['La fraction {f} est-elle plus grande ou plus petite que 1 ?', 'Is the fraction {f} greater or smaller than 1?', '¿La fracción {f} es mayor o menor que 1?', 'Ist der Bruch {f} größer oder kleiner als 1?', 'La frazione {f} è maggiore o minore di 1?', 'A fração {f} é maior ou menor do que 1?'],
    plusGrandeQue1:['Plus grande que 1', 'Greater than 1', 'Mayor que 1', 'Größer als 1', 'Maggiore di 1', 'Maior do que 1'],
    plusPetiteQue1:['Plus petite que 1', 'Smaller than 1', 'Menor que 1', 'Kleiner als 1', 'Minore di 1', 'Menor do que 1'],
    egaleA1:['Égale à 1', 'Equal to 1', 'Igual a 1', 'Gleich 1', 'Uguale a 1', 'Igual a 1'],
    unE:['Numérateur {a}, dénominateur {b} : {s}, donc {r}.', 'Numerator {a}, denominator {b}: {s}, so {r}.', 'Numerador {a}, denominador {b}: {s}, luego {r}.', 'Zähler {a}, Nenner {b}: {s}, also {r}.', 'Numeratore {a}, denominatore {b}: {s}, quindi {r}.', 'Numerador {a}, denominador {b}: {s}, logo {r}.'],
    petiteQ:['Quelle est la plus petite de ces fractions : {l} ?', 'Which is the smallest of these fractions: {l}?', '¿Cuál es la menor de estas fracciones: {l}?', 'Welcher dieser Brüche ist der kleinste: {l}?', 'Qual è la più piccola di queste frazioni: {l}?', 'Qual é a menor destas frações: {l}?'],
    petiteE:['Au même dénominateur {d} : {l}. La plus petite est {r}.', 'With the same denominator {d}: {l}. The smallest is {r}.', 'Con el mismo denominador {d}: {l}. La menor es {r}.', 'Gleicher Nenner {d}: {l}. Der kleinste ist {r}.', 'Allo stesso denominatore {d}: {l}. La più piccola è {r}.', 'Com o mesmo denominador {d}: {l}. A menor é {r}.'],
    multE:['On écrit {a} avec le dénominateur {d} : {a} = {a2}. On compare {a2} et {b} : {r} est la plus grande.', 'Write {a} with denominator {d}: {a} = {a2}. Compare {a2} and {b}: {r} is larger.', 'Se escribe {a} con denominador {d}: {a} = {a2}. Se comparan {a2} y {b}: {r} es la mayor.', 'Man schreibt {a} mit dem Nenner {d}: {a} = {a2}. Vergleich von {a2} und {b}: {r} ist größer.', 'Si scrive {a} con denominatore {d}: {a} = {a2}. Si confrontano {a2} e {b}: {r} è la maggiore.', 'Escreve-se {a} com denominador {d}: {a} = {a2}. Comparam-se {a2} e {b}: {r} é a maior.'],
    decCompQ:['Quel est le plus grand : {a} ou {b} ?', 'Which is larger: {a} or {b}?', '¿Cuál es mayor: {a} o {b}?', 'Was ist größer: {a} oder {b}?', 'Qual è il maggiore: {a} o {b}?', 'Qual é o maior: {a} ou {b}?'],
    decCompE:['{a} = {v} : on compare {v} et {b}, donc {r} est le plus grand.', '{a} = {v}: compare {v} and {b}, so {r} is larger.', '{a} = {v}: se comparan {v} y {b}, luego {r} es el mayor.', '{a} = {v}: Vergleich von {v} und {b}, also ist {r} größer.', '{a} = {v}: si confrontano {v} e {b}, quindi {r} è il maggiore.', '{a} = {v}: comparam-se {v} e {b}, logo {r} é o maior.'],
    egaux:['Ils sont égaux', 'They are equal', 'Son iguales', 'Sie sind gleich', 'Sono uguali', 'São iguais'],
    encQ:['Entre quels entiers consécutifs se trouve la fraction {f} ?', 'Between which two consecutive whole numbers is the fraction {f}?', '¿Entre qué enteros consecutivos está la fracción {f}?', 'Zwischen welchen aufeinanderfolgenden ganzen Zahlen liegt {f}?', 'Tra quali interi consecutivi si trova la frazione {f}?', 'Entre que inteiros consecutivos está a fração {f}?'],
    entre:['entre {a} et {b}', 'between {a} and {b}', 'entre {a} y {b}', 'zwischen {a} und {b}', 'tra {a} e {b}', 'entre {a} e {b}'],
    encE:['{n} ÷ {d} = {q} reste {r0} : {f} = {q} + {r0}/{d}, entre {q} et {q1}.', '{n} ÷ {d} = {q} remainder {r0}: {f} = {q} + {r0}/{d}, between {q} and {q1}.', '{n} ÷ {d} = {q} resto {r0}: {f} = {q} + {r0}/{d}, entre {q} y {q1}.', '{n} ÷ {d} = {q} Rest {r0}: {f} = {q} + {r0}/{d}, zwischen {q} und {q1}.', '{n} ÷ {d} = {q} resto {r0}: {f} = {q} + {r0}/{d}, tra {q} e {q1}.', '{n} ÷ {d} = {q} resto {r0}: {f} = {q} + {r0}/{d}, entre {q} e {q1}.'],
    egalesE:['{b} = {a} simplifiée par {k} : elles sont égales.', '{b} is {a} simplified by {k}: they are equal.', '{b} es {a} simplificada entre {k}: son iguales.', '{b} ist {a} gekürzt durch {k}: Sie sind gleich.', '{b} è {a} semplificata per {k}: sono uguali.', '{b} é {a} simplificada por {k}: são iguais.'],
    demiQ:['La fraction {f} est-elle plus grande ou plus petite que 1/2 ?', 'Is the fraction {f} greater or smaller than 1/2?', '¿La fracción {f} es mayor o menor que 1/2?', 'Ist der Bruch {f} größer oder kleiner als 1/2?', 'La frazione {f} è maggiore o minore di 1/2?', 'A fração {f} é maior ou menor do que 1/2?'],
    plusGrandeDemi:['Plus grande que 1/2', 'Greater than 1/2', 'Mayor que 1/2', 'Größer als 1/2', 'Maggiore di 1/2', 'Maior do que 1/2'],
    plusPetiteDemi:['Plus petite que 1/2', 'Smaller than 1/2', 'Menor que 1/2', 'Kleiner als 1/2', 'Minore di 1/2', 'Menor do que 1/2'],
    egaleDemi:['Égale à 1/2', 'Equal to 1/2', 'Igual a 1/2', 'Gleich 1/2', 'Uguale a 1/2', 'Igual a 1/2'],
    demiE:['La moitié de {d} est {m} ; le numérateur {a} est {s} {m}, donc {r}.', 'Half of {d} is {m}; the numerator {a} is {s} {m}, so {r}.', 'La mitad de {d} es {m}; el numerador {a} es {s} {m}, luego {r}.', 'Die Hälfte von {d} ist {m}; der Zähler {a} ist {s} {m}, also {r}.', 'La metà di {d} è {m}; il numeratore {a} è {s} {m}, quindi {r}.', 'Metade de {d} é {m}; o numerador {a} é {s} {m}, logo {r}.'],
    memeNumE:['Même numérateur : plus le dénominateur est petit, plus les parts sont grandes. La plus grande est {r}.', 'Same numerator: the smaller the denominator, the bigger the pieces. The largest is {r}.', 'Mismo numerador: cuanto menor es el denominador, mayores son las partes. La mayor es {r}.', 'Gleicher Zähler: Je kleiner der Nenner, desto größer die Teile. Der größte ist {r}.', 'Stesso numeratore: più il denominatore è piccolo, più le parti sono grandi. La maggiore è {r}.', 'Mesmo numerador: quanto menor o denominador, maiores as partes. A maior é {r}.'],
    grandeListeQ:['Quelle est la plus grande de ces fractions : {l} ?', 'Which is the largest of these fractions: {l}?', '¿Cuál es la mayor de estas fracciones: {l}?', 'Welcher dieser Brüche ist der größte: {l}?', 'Qual è la più grande di queste frazioni: {l}?', 'Qual é a maior destas frações: {l}?'],
    // Sommes et différences
    calcDen:['Mets au même dénominateur, puis calcule : {e}', 'Use a common denominator, then work out: {e}', 'Pon el mismo denominador y calcula: {e}', 'Bring auf einen gemeinsamen Nenner und berechne: {e}', 'Porta allo stesso denominatore, poi calcola: {e}', 'Reduz ao mesmo denominador e calcula: {e}'],
    calcIrr:['Calcule et donne le résultat sous forme irréductible : {e}', 'Work out and give the answer in its simplest form: {e}', 'Calcula y da el resultado en forma irreducible: {e}', 'Berechne und gib das Ergebnis vollständig gekürzt an: {e}', 'Calcola e dai il risultato in forma irriducibile: {e}', 'Calcula e dá o resultado na forma irredutível: {e}'],
    calc:['Calcule et simplifie : {e}', 'Work out and simplify: {e}', 'Calcula y simplifica: {e}', 'Berechne und kürze: {e}', 'Calcola e semplifica: {e}', 'Calcula e simplifica: {e}'],
    calcE:['{e} = {m} = {r}.', '{e} = {m} = {r}.', '{e} = {m} = {r}.', '{e} = {m} = {r}.', '{e} = {m} = {r}.', '{e} = {m} = {r}.'],
    pizzaQ:['Léo mange {a}/{b} d’une pizza et Sam en mange {c}/{d}. Quelle fraction de la pizza reste-t-il ?', 'Leo eats {a}/{b} of a pizza and Sam eats {c}/{d}. What fraction of the pizza is left?', 'Léo se come {a}/{b} de una pizza y Sam {c}/{d}. ¿Qué fracción de la pizza queda?', 'Leo isst {a}/{b} einer Pizza und Sam {c}/{d}. Welcher Bruchteil bleibt übrig?', 'Léo mangia {a}/{b} di una pizza e Sam {c}/{d}. Quale frazione della pizza resta?', 'O Léo come {a}/{b} de uma piza e o Sam {c}/{d}. Que fração da piza sobra?'],
    pizzaE:['Mangé : {m} = {s}. Reste : 1 − {s} = {r}.', 'Eaten: {m} = {s}. Left: 1 − {s} = {r}.', 'Comido: {m} = {s}. Queda: 1 − {s} = {r}.', 'Gegessen: {m} = {s}. Rest: 1 − {s} = {r}.', 'Mangiato: {m} = {s}. Resta: 1 − {s} = {r}.', 'Comido: {m} = {s}. Sobra: 1 − {s} = {r}.'],
    trouQ:['Complète : {a} + … = {s}', 'Fill in the gap: {a} + … = {s}', 'Completa: {a} + … = {s}', 'Ergänze: {a} + … = {s}', 'Completa: {a} + … = {s}', 'Completa: {a} + … = {s}'],
    trouE:['… = {s} − {a} = {m} = {r}.', '… = {s} − {a} = {m} = {r}.', '… = {s} − {a} = {m} = {r}.', '… = {s} − {a} = {m} = {r}.', '… = {s} − {a} = {m} = {r}.', '… = {s} − {a} = {m} = {r}.'],
    // Valeur d’une expression
    valQ:['Calcule {e} pour {v}.', 'Work out {e} when {v}.', 'Calcula {e} para {v}.', 'Berechne {e} für {v}.', 'Calcola {e} per {v}.', 'Calcula {e} para {v}.'],
    valE:['On remplace : {d} = {r}.', 'Substitute: {d} = {r}.', 'Se sustituye: {d} = {r}.', 'Einsetzen: {d} = {r}.', 'Si sostituisce: {d} = {r}.', 'Substitui-se: {d} = {r}.'],
    periQ:['Le périmètre d’un rectangle est P = 2 × (L + l). Calcule P pour L = {L} cm et l = {l} cm.', 'The perimeter of a rectangle is P = 2 × (L + l). Work out P when L = {L} cm and l = {l} cm.', 'El perímetro de un rectángulo es P = 2 × (L + l). Calcula P para L = {L} cm y l = {l} cm.', 'Der Umfang eines Rechtecks ist P = 2 × (L + l). Berechne P für L = {L} cm und l = {l} cm.', 'Il perimetro di un rettangolo è P = 2 × (L + l). Calcola P per L = {L} cm e l = {l} cm.', 'O perímetro de um retângulo é P = 2 × (L + l). Calcula P para L = {L} cm e l = {l} cm.'],
    zeroQ:['Pour quelle valeur de x l’expression {e} vaut-elle 0 ?', 'For which value of x does {e} equal 0?', '¿Para qué valor de x la expresión {e} vale 0?', 'Für welches x ist {e} gleich 0?', 'Per quale valore di x l’espressione {e} vale 0?', 'Para que valor de x a expressão {e} vale 0?'],
    zeroE:['{a} × {x} − {b} = {ax} − {b} = 0.', '{a} × {x} − {b} = {ax} − {b} = 0.', '{a} × {x} − {b} = {ax} − {b} = 0.', '{a} × {x} − {b} = {ax} − {b} = 0.', '{a} × {x} − {b} = {ax} − {b} = 0.', '{a} × {x} − {b} = {ax} − {b} = 0.'],
    // Réduire
    red:['Réduis : {e}', 'Simplify: {e}', 'Reduce: {e}', 'Fasse zusammen: {e}', 'Riduci: {e}', 'Reduz: {e}'],
    redE:['On regroupe les termes de même nature : {d} = {r}.', 'Group like terms: {d} = {r}.', 'Se agrupan los términos semejantes: {d} = {r}.', 'Gleichartige Terme zusammenfassen: {d} = {r}.', 'Si raggruppano i termini simili: {d} = {r}.', 'Agrupam-se os termos semelhantes: {d} = {r}.'],
    prodE:['On multiplie les nombres entre eux et les x entre eux : {d} = {r}.', 'Multiply the numbers together and the x’s together: {d} = {r}.', 'Se multiplican los números entre sí y las x entre sí: {d} = {r}.', 'Zahlen mit Zahlen und x mit x multiplizieren: {d} = {r}.', 'Si moltiplicano i numeri tra loro e le x tra loro: {d} = {r}.', 'Multiplicam-se os números entre si e os x entre si: {d} = {r}.'],
    impE:['Un terme en x et un nombre seul ne sont pas de même nature : on ne peut pas les regrouper, {r} est déjà réduit.', 'An x term and a plain number are not like terms: they cannot be combined, {r} is already simplified.', 'Un término en x y un número no son semejantes: no se pueden agrupar, {r} ya está reducido.', 'Ein x-Term und eine Zahl sind nicht gleichartig: {r} ist schon zusammengefasst.', 'Un termine in x e un numero non sono simili: non si raggruppano, {r} è già ridotto.', 'Um termo em x e um número não são semelhantes: não se juntam, {r} já está reduzido.'],
    unxE:['x, c’est 1x : {a}x − x = ({a} − 1)x = {r}.', 'x means 1x: {a}x − x = ({a} − 1)x = {r}.', 'x es 1x: {a}x − x = ({a} − 1)x = {r}.', 'x heißt 1x: {a}x − x = ({a} − 1)x = {r}.', 'x vuol dire 1x: {a}x − x = ({a} − 1)x = {r}.', 'x é 1x: {a}x − x = ({a} − 1)x = {r}.'],
    // Tester une égalité
    testQ:['L’égalité {e} est-elle vraie pour {v} ?', 'Is the equality {e} true when {v}?', '¿Es verdadera la igualdad {e} para {v}?', 'Stimmt die Gleichung {e} für {v}?', 'L’uguaglianza {e} è vera per {v}?', 'A igualdade {e} é verdadeira para {v}?'],
    oui:['Oui', 'Yes', 'Sí', 'Ja', 'Sì', 'Sim'], non:['Non', 'No', 'No', 'Nein', 'No', 'Não'],
    savoir:['On ne peut pas savoir', 'It is impossible to tell', 'No se puede saber', 'Das kann man nicht wissen', 'Non si può sapere', 'Não se pode saber'],
    testE:['À gauche : {g} ; à droite : {d}. {res}', 'Left side: {g}; right side: {d}. {res}', 'A la izquierda: {g}; a la derecha: {d}. {res}', 'Links: {g}; rechts: {d}. {res}', 'A sinistra: {g}; a destra: {d}. {res}', 'À esquerda: {g}; à direita: {d}. {res}'],
    vraieE:['Les deux membres sont égaux : l’égalité est vraie.', 'Both sides are equal: the equality is true.', 'Los dos miembros son iguales: la igualdad es verdadera.', 'Beide Seiten sind gleich: Die Gleichung stimmt.', 'I due membri sono uguali: l’uguaglianza è vera.', 'Os dois membros são iguais: a igualdade é verdadeira.'],
    fausseE:['Les deux membres sont différents : l’égalité est fausse.', 'The two sides are different: the equality is false.', 'Los dos miembros son distintos: la igualdad es falsa.', 'Die Seiten sind verschieden: Die Gleichung stimmt nicht.', 'I due membri sono diversi: l’uguaglianza è falsa.', 'Os dois membros são diferentes: a igualdade é falsa.'],
    quelQ:['Lequel de ces nombres est solution de {e} ?', 'Which of these numbers is a solution of {e}?', '¿Cuál de estos números es solución de {e}?', 'Welche dieser Zahlen ist Lösung von {e}?', 'Quale di questi numeri è soluzione di {e}?', 'Qual destes números é solução de {e}?'],
    quelE:['Pour x = {x} : {g} = {d}. Les autres valeurs ne donnent pas l’égalité.', 'For x = {x}: {g} = {d}. The other values do not make it true.', 'Para x = {x}: {g} = {d}. Los otros valores no dan la igualdad.', 'Für x = {x}: {g} = {d}. Die anderen Werte erfüllen die Gleichung nicht.', 'Per x = {x}: {g} = {d}. Gli altri valori non danno l’uguaglianza.', 'Para x = {x}: {g} = {d}. Os outros valores não dão a igualdade.'],
    toujoursQ:['L’égalité {e} est-elle vraie pour toutes les valeurs de a ?', 'Is the equality {e} true for every value of a?', '¿Es verdadera la igualdad {e} para todos los valores de a?', 'Stimmt die Gleichung {e} für alle Werte von a?', 'L’uguaglianza {e} è vera per tutti i valori di a?', 'A igualdade {e} é verdadeira para todos os valores de a?'],
    toujoursE:['{d} : c’est toujours vrai, quelle que soit la valeur de a.', '{d}: it is always true, whatever the value of a.', '{d}: siempre es verdad, sea cual sea el valor de a.', '{d}: Das gilt immer, egal welches a.', '{d}: è sempre vero, qualunque sia il valore di a.', '{d}: é sempre verdade, seja qual for o valor de a.']
  });

  // ── Simplifier ──
  const simp = [
    r => { const b = E(r, 2, 9), q = E(r, 2, 9), a = b * q;
      return Q(t('simpEnt', { f:a + '/' + b }), nb(q), sans([[q + '/1', 'simplifier-incomplet'], [Fb(1, q), 'fraction-egale'], [nb(a - b), 'simplifier-incomplet']], nb(q)), t('entierE', { a, b, r:q })); },
    r => { let p = E(r, 1, 9), q = E(r, 2, 9); while(pgcd(p, q) !== 1 || p === q) q++; const a = p * 10, b = q * 10;
      return Q(t('simpIrr', { f:a + '/' + b }), F(a, b), sans([[Fb(a / 2, b / 2), 'simplifier-incomplet'], [Fb(p, b), 'simplifier-incomplet'], [Fb(q, p), 'fraction-egale']], F(a, b)), t('simpE', { k:10, f:a + '/' + b, r:F(a, b) })); },
    r => { const [a, b] = C(r, [[36, 48], [24, 36], [18, 54], [32, 48], [45, 60], [60, 84]]), g = pgcd(a, b), h = [2, 3].find(x => g % x === 0 && g !== x) || 2;
      return Q(t('simp', { f:a + '/' + b }), F(a, b), sans([[Fb(a / h, b / h), 'simplifier-incomplet'], [Fb(a / g, b), 'simplifier-incomplet'], [F(b, a), 'fraction-egale']], F(a, b)), t('simpE', { k:g, f:a + '/' + b, r:F(a, b) })); },
    r => { const [a, b] = C(r, [[2, 3], [3, 4], [2, 5], [4, 5], [3, 7]]), k = E(r, 2, 6), bon = Fb(a * k, b * k);
      return Q(t('egaleQ', { f:a + '/' + b }), bon, sans([[Fb(a + k, b + k), 'fraction-egale'], [Fb(a * k, b + k), 'fraction-egale'], [Fb(b * k, a * k), 'fraction-egale']], bon), t('egaleE', { f:a + '/' + b, a, b, k, r:bon })); },
    r => { const [a, b] = C(r, [[3, 5], [2, 7], [5, 6], [4, 9], [3, 8]]), k = E(r, 2, 6), d = b * k;
      return Q(t('trouNQ', { a, b, d }), nb(a * k), sans([[nb(a + d - b), 'fraction-egale'], [nb(d - b + a - a), 'fraction-egale'], [nb(a * d), 'fraction-egale']], nb(a * k)), t('trouNE', { b, k, d, a, r:a * k })); },
    r => { const [a, b] = C(r, [[4, 7], [2, 9], [3, 5], [5, 8], [6, 11]]), k = E(r, 2, 5), c = a * k;
      return Q(t('trouDQ', { a, b, c }), nb(b * k), sans([[nb(b + c - a), 'fraction-egale'], [nb(b * c), 'fraction-egale'], [nb(b + k), 'fraction-egale']], nb(b * k)), t('trouDE', { a, k, c, b, r:b * k })); },
    r => { const n = C(r, [2, 4, 5, 6, 8, 5]), d = nb(n / 10);
      return Q(t('decQ', { d }), F(n, 10), sans([[Fb(n, 10), 'simplifier-incomplet'], [Fb(n, 100), 'conversion-facteur'], [Fb(10, n), 'fraction-egale']], F(n, 10)), t('decE', { d, n, r:F(n, 10) })); },
    r => { const [a, b, k] = C(r, [[15, 21, 3], [14, 35, 7], [10, 25, 5], [21, 49, 7], [6, 33, 3], [22, 55, 11]]);
      return Q(t('parQuoiQ', { f:a + '/' + b }), String(k), sans([['2', 'diviseur-commun'], [String(a), 'diviseur-commun'], [String(b - a), 'diviseur-commun'], ['10', 'diviseur-commun']], String(k)).slice(0, 3), t('parQuoiE', { a, b, k, f:a + '/' + b, r:F(a, b) })); },
    r => { const p = C(r, [25, 50, 75, 20, 10, 40]);
      return Q(t('pctQ', { p }), F(p, 100), sans([[Fb(p, 100), 'simplifier-incomplet'], [Fb(1, p), 'fraction-egale'], [F(p, 10), 'conversion-facteur']], F(p, 100)), t('pctE', { p, r:F(p, 100) })); }
  ];

  // ── Comparer des fractions ──
  const comp = [
    r => { const d = E(r, 5, 13), a = E(r, 1, d - 2), c = E(r, a + 1, d - 1), A = a + '/' + d, B = c + '/' + d, sw = r() < .5;
      return Q(t('plusGrand', { a:sw ? B : A, b:sw ? A : B }), B, [[A, 'fraction-compare'], [t('egales'), 'fraction-compare']], t('memeDenE', { r:B })); },
    r => { const d = E(r, 3, 12), a = d + C(r, [-2, -1, 1, 2, 0]), f = a + '/' + d, bon = t(a > d ? 'plusGrandeQue1' : a < d ? 'plusPetiteQue1' : 'egaleA1');
      return Q(t('unQ', { f }), bon, ['plusGrandeQue1', 'plusPetiteQue1', 'egaleA1'].map(k => t(k)).filter(x => x !== bon).map(x => [x, 'fraction-compare']), t('unE', { a, b:d, s:a > d ? a + ' > ' + d : a < d ? a + ' < ' + d : a + ' = ' + d, r:bon })); },
    r => { const d = C(r, [12, 24, 20]), dl = [2, 3, 4, 6].filter(x => d % x === 0).slice(0, 3), fr3 = dl.map(x => { let n = E(r, 1, x - 1); return [n, x]; }), v = fr3.map(([n, x]) => n * d / x);
      if(new Set(v).size < 3) return comp[0](r);
      const i = v.indexOf(Math.min(...v)), L = fr3.map(([n, x]) => n + '/' + x);
      return Q(t('petiteQ', { l:L.join(' ; ') }), L[i], L.filter((_, j) => j !== i).map(x => [x, 'fraction-compare']).concat([[t('egales'), 'fraction-compare']]), t('petiteE', { d, l:fr3.map(([n, x], j) => n + '/' + x + ' = ' + v[j] + '/' + d).join(' ; '), r:L[i] })); },
    r => { const [a, b, c, d] = C(r, [[3, 4, 5, 8], [2, 3, 5, 6], [1, 2, 3, 8], [4, 5, 7, 10], [2, 3, 7, 9], [3, 5, 7, 10]]), k = d / b, a2 = a * k, A = a + '/' + b, B = c + '/' + d, g = a2 > c ? A : B;
      return Q(t('compMult', { a:A, b:B }), a2 === c ? t('egales') : g, [[g === A ? B : A, 'fraction-compare'], [t('egales'), 'fraction-compare']].filter(x => x[0] !== (a2 === c ? t('egales') : g)).concat(a2 === c ? [[A, 'fraction-compare']] : []).slice(0, 2), t('multE', { a:A, d, a2:a2 + '/' + d, b:B, r:g })); },
    r => { const [a, b] = C(r, [[3, 5], [1, 4], [3, 4], [2, 5], [7, 10]]), x = C(r, [0.7, 0.5, 0.3, 0.8, 0.45]), v = a / b, A = a + '/' + b, X = nb(x); if(v === x) return comp[0](r);
      const bon = v > x ? A : X;
      return Q(t('decCompQ', { a:A, b:X }), bon, [[bon === A ? X : A, 'fraction-compare'], [t('egaux'), 'fraction-compare']], t('decCompE', { a:A, v:nb(v), b:X, r:bon })); },
    r => { const d = C(r, [3, 4, 5, 6, 7]), q = E(r, 1, 5), r0 = E(r, 1, d - 1), n = q * d + r0, f = n + '/' + d;
      return Q(t('encQ', { f }), t('entre', { a:q, b:q + 1 }), [[t('entre', { a:q + 1, b:q + 2 }), 'fraction-compare'], [t('entre', { a:Math.floor(n / 10), b:Math.floor(n / 10) + 1 }), 'fraction-compare'], [t('entre', { a:r0, b:r0 + 1 }), 'fraction-compare']].filter((x, i, l) => x[0] !== t('entre', { a:q, b:q + 1 }) && l.findIndex(y => y[0] === x[0]) === i), t('encE', { n, d, q, r0, f, q1:q + 1 })); },
    r => { const [a, b] = C(r, [[2, 3], [3, 4], [1, 5], [4, 7]]), k = E(r, 2, 5), A = a + '/' + b, B = (a * k) + '/' + (b * k);
      return Q(t('compEg', { a:A, b:B }), t('egales'), [[A, 'fraction-egale'], [B, 'fraction-egale']], t('egalesE', { a:B, b:A, k })); },
    r => { const d = 2 * E(r, 3, 8) + C(r, [0, 1]), a = E(r, 1, d - 1), m = d / 2, bon = t(a > m ? 'plusGrandeDemi' : a < m ? 'plusPetiteDemi' : 'egaleDemi');
      return Q(t('demiQ', { f:a + '/' + d }), bon, ['plusGrandeDemi', 'plusPetiteDemi', 'egaleDemi'].map(k => t(k)).filter(x => x !== bon).map(x => [x, 'fraction-compare']), t('demiE', { d, m:nb(m), a, s:a > m ? '>' : a < m ? '<' : '=', r:bon })); },
    r => { const n = E(r, 1, 5), ds = [n + E(r, 1, 3), n + E(r, 4, 6), n + E(r, 7, 9)], L = ds.map(d => n + '/' + d);
      return Q(t('grandeListeQ', { l:[L[2], L[0], L[1]].join(' ; ') }), L[0], [[L[2], 'fraction-compare'], [L[1], 'fraction-compare']], t('memeNumE', { r:L[0] })); }
  ];

  // ── Sommes et différences de fractions ──
  const sd = [
    r => { const d = E(r, 5, 15), a = E(r, 1, d - 2), c = E(r, 1, d - a - 1), e = a + '/' + d + ' + ' + c + '/' + d;
      return Q(t('calc', { e }), F(a + c, d), sans([[Fb(a + c, 2 * d), 'fractions-add-den'], [Fb(a * c, d), 'fractions-mult-add'], [F(a + c + 1, d), 'fractions-add-den']], F(a + c, d)), t('calcE', { e, m:'(' + a + ' + ' + c + ')/' + d, r:FV(a + c, d) })); },
    r => { const b = E(r, 2, 5), k = E(r, 2, 4), d = b * k, a = E(r, 1, b - 1), c = E(r, 1, d - 1), e = a + '/' + b + ' + ' + c + '/' + d;
      return Q(t('calcDen', { e }), F(a * k + c, d), sans([[Fb(a + c, b + d), 'fractions-add-den'], [Fb(a + c, d), 'fractions-oubli-mult'], [F(a * k + c, b * d), 'fractions-add-den']], F(a * k + c, d)), t('calcE', { e, m:(a * k) + '/' + d + ' + ' + c + '/' + d, r:FV(a * k + c, d) })); },
    r => { const b = E(r, 2, 5), k = E(r, 2, 4), d = b * k, a = E(r, 1, b - 1); let c = E(r, 1, a * k - 1); if(c >= a * k) c = 1; const e = a + '/' + b + ' − ' + c + '/' + d;
      return Q(t('calc', { e }), F(a * k - c, d), sans([[Fb(Math.abs(a - c), Math.abs(d - b)), 'fractions-add-den'], [Fb(a - c, d), 'fractions-oubli-mult'], [F(a * k + c, d), 'fractions-add-den']].filter(x => !/^−|^0/.test(x[0])), F(a * k - c, d)), t('calcE', { e, m:(a * k) + '/' + d + ' − ' + c + '/' + d, r:FV(a * k - c, d) })); },
    r => { const n = E(r, 1, 4), b = E(r, 2, 9), a = E(r, 1, b - 1), e = n + ' + ' + a + '/' + b;
      return Q(t('calc', { e }), F(n * b + a, b), sans([[Fb(n + a, b), 'fraction-entier'], [Fb(n + a, b + 1), 'fractions-add-den'], [F(n * a, b), 'fraction-entier']], F(n * b + a, b)), t('calcE', { e, m:(n * b) + '/' + b + ' + ' + a + '/' + b, r:FV(n * b + a, b) })); },
    r => { const [a, b, c, d] = C(r, [[1, 4, 3, 8], [1, 3, 1, 6], [2, 5, 3, 10], [1, 2, 1, 4], [1, 6, 1, 3]]), k = d / b, s = a * k + c;
      return Q(t('pizzaQ', { a, b, c, d }), F(d - s, d), sans([[F(s, d), 'fractions-add-den'], [Fb(b + d - a - c, b + d), 'fractions-add-den'], [F(d - a - c, d), 'fractions-oubli-mult']], F(d - s, d)), t('pizzaE', { m:(a * k) + '/' + d + ' + ' + c + '/' + d, s:Fb(s, d), r:F(d - s, d) })); },
    r => { const [a, b, c, d] = C(r, [[1, 6, 1, 3], [1, 4, 1, 12], [1, 10, 2, 5], [1, 6, 1, 2], [1, 9, 2, 3]]), k = b / d, n = a + c * k;
      return Q(t('calcIrr', { e:a + '/' + b + ' + ' + c + '/' + d }), F(n, b), sans([[Fb(n, b), 'simplifier-incomplet'], [Fb(a + c, b + d), 'fractions-add-den'], [Fb(a + c, b), 'fractions-oubli-mult']], F(n, b)), t('calcE', { e:a + '/' + b + ' + ' + c + '/' + d, m:a + '/' + b + ' + ' + (c * k) + '/' + b, r:FV(n, b) })); },
    r => { const [a, b, c, d] = C(r, [[3, 4, 1, 2], [5, 6, 1, 3], [7, 8, 1, 4], [9, 10, 2, 5], [2, 3, 1, 6]]), k = Math.max(b, d) / Math.min(b, d), D = Math.max(b, d), A = b === D ? a : a * k, Cc = d === D ? c : c * k, n = A - Cc;
      return Q(t('calcDen', { e:a + '/' + b + ' − ' + c + '/' + d }), F(n, D), sans([[Fb(a - c, Math.abs(b - d)), 'fractions-add-den'], [Fb(a - c, D), 'fractions-oubli-mult'], [Fb(n, D), 'simplifier-incomplet']], F(n, D)), t('calcE', { e:a + '/' + b + ' − ' + c + '/' + d, m:A + '/' + D + ' − ' + Cc + '/' + D, r:FV(n, D) })); },
    r => { const [a, b, s1, s2] = C(r, [[1, 3, 5, 6], [1, 4, 3, 4], [2, 5, 9, 10], [1, 6, 2, 3], [1, 2, 7, 8]]), D = Math.max(b, s2), A = a * D / b, S2 = s1 * D / s2, n = S2 - A;
      return Q(t('trouQ', { a:a + '/' + b, s:s1 + '/' + s2 }), F(n, D), sans([[Fb(s1 - a, Math.abs(s2 - b)), 'fractions-add-den'], [Fb(n, D), 'simplifier-incomplet'], [F(s1 + a, s2), 'fractions-add-den']], F(n, D)), t('trouE', { s:s1 + '/' + s2, a:a + '/' + b, m:S2 + '/' + D + ' − ' + A + '/' + D, r:F(n, D) })); },
    r => { const k = C(r, [2, 3]), d1 = k, d2 = k * k, d3 = k * k * k, e = '1/' + d1 + ' + 1/' + d2 + ' + 1/' + d3, n = d2 + k + 1;
      return Q(t('calc', { e }), F(n, d3), sans([[Fb(3, d1 + d2 + d3), 'fractions-add-den'], [Fb(3, d3), 'fractions-oubli-mult'], [F(n + 1, d3), 'fractions-oubli-mult']], F(n, d3)), t('calcE', { e, m:d2 + '/' + d3 + ' + ' + k + '/' + d3 + ' + 1/' + d3, r:FV(n, d3) })); }
  ];

  // ── Valeur d’une expression ──
  const val = [
    r => { const k = E(r, 2, 6), b = E(r, 1, 9), x = E(r, 1, 9), v = k * (x + b), e = k + '(x + ' + b + ')';
      return Q(t('valQ', { e, v:'x = ' + x }), nb(v), sans([[nb(k * x + b), 'distrib-oubli'], [nb(Number(String(k) + x) + b), 'litteral-produit'], [nb(k + x + b), 'litteral-produit']], nb(v)), t('valE', { d:k + ' × (' + x + ' + ' + b + ')', r:nb(v) })); },
    r => { const p = E(r, 2, 6), q = E(r, 2, 6), a = E(r, 1, 9), b = E(r, 1, 9), v = p * a + q * b, e = p + 'a + ' + q + 'b';
      return Q(t('valQ', { e, v:'a = ' + a + ', b = ' + b }), nb(v), sans([[nb(p * b + q * a), 'litteral-produit'], [nb(p + a + q + b), 'litteral-produit'], [nb((p + q) * (a + b)), 'litteral-produit']], nb(v)), t('valE', { d:p + ' × ' + a + ' + ' + q + ' × ' + b, r:nb(v) })); },
    r => { const x = E(r, 2, 9), v = x * x + x;
      return Q(t('valQ', { e:'x² + x', v:'x = ' + x }), nb(v), sans([[nb(2 * x + x), 'carre-priorite'], [nb(x * x), 'carre-priorite'], [nb((x + x) ** 2), 'carre-priorite']], nb(v)), t('valE', { d:x + ' × ' + x + ' + ' + x, r:nb(v) })); },
    r => { const L = E(r, 5, 15), l = E(r, 2, L - 1), v = 2 * (L + l);
      return Q(t('periQ', { L, l }), nb(v) + ' cm', sans([[nb(2 * L + l) + ' cm', 'distrib-oubli'], [nb(L * l) + ' cm', 'litteral-produit'], [nb(L + l) + ' cm', 'distrib-oubli']], nb(v) + ' cm'), t('valE', { d:'2 × (' + L + ' + ' + l + ')', r:nb(v) + ' cm' })); },
    r => { const c = E(r, 2, 12), v = c * c;
      return Q(t('valQ', { e:'c²', v:'c = ' + c }), nb(v), sans([[nb(2 * c), 'carre-priorite'], [nb(c + 2), 'carre-priorite'], [nb(4 * c), 'carre-priorite']], nb(v)), t('valE', { d:c + ' × ' + c, r:nb(v) })); },
    r => { const x = 2 * E(r, 1, 9), v = x / 2 + 1;
      return Q(t('valQ', { e:'x/2 + 1', v:'x = ' + x }), nb(v), sans([[nb(x / 3), 'priorites'], [nb(2 * x + 1), 'litteral-produit'], [nb(x + 1), 'priorites']], nb(v)), t('valE', { d:x + ' ÷ 2 + 1', r:nb(v) })); },
    r => { const a = E(r, 2, 6), x = E(r, 1, 9), b = a * x, e = a + 'x − ' + b;
      return Q(t('zeroQ', { e }), 'x = ' + x, sans([['x = ' + b, 'litteral-produit'], ['x = ' + (b - a), 'litteral-produit'], ['x = ' + nb(r2(a / b)), 'litteral-produit']], 'x = ' + x), t('zeroE', { a, x, ax:b, b })); },
    r => { const a = E(r, 2, 6), v = a ** 3;
      return Q(t('valQ', { e:'a³', v:'a = ' + a }), nb(v), sans([[nb(3 * a), 'puissance-mult'], [nb(a * a), 'puissance-mult'], [nb(a + 3), 'puissance-mult']], nb(v)), t('valE', { d:a + ' × ' + a + ' × ' + a, r:nb(v) })); },
    r => { const a = E(r, 1, 6), k = E(r, 2, 4), x = E(r, 3, 9), v = a - k * x, e = a + ' − ' + k + 'x';
      return Q(t('valQ', { e, v:'x = ' + x }), nb(v), sans([[nb((a - k) * x), 'priorites'], [nb(-v), 'relatifs-signe'], [nb(a - Number(String(k) + x)), 'litteral-produit']], nb(v)), t('valE', { d:a + ' − ' + k + ' × ' + x, r:nb(v) })); }
  ];

  // ── Réduire ──
  const red = [
    r => { const a = E(r, 5, 12), b = E(r, 2, a - 1), bon = (a - b) + 'x';
      return Q(t('red', { e:a + 'x − ' + b + 'x' }), bon, [[(a - b) + 'x²', 'reduire-carre'], [(a + b) + 'x', 'reduire-mult'], [String(a - b), 'coef-un']], t('redE', { d:'(' + a + ' − ' + b + ')x', r:bon })); },
    r => { const a = E(r, 2, 7), b = E(r, 1, 9), c = E(r, 2, 7), d = E(r, 1, 9), bon = (a + c) + 'x + ' + (b + d);
      return Q(t('red', { e:a + 'x + ' + b + ' + ' + c + 'x + ' + d }), bon, sans([[(a + b + c + d) + 'x', 'reduire-impossible'], [(a + c) + 'x² + ' + (b + d), 'reduire-carre'], [(a * c) + 'x + ' + (b + d), 'reduire-mult']], bon), t('redE', { d:'(' + a + ' + ' + c + ')x + (' + b + ' + ' + d + ')', r:bon })); },
    r => { const n = E(r, 3, 5), e = Array(n).fill('x').join(' + '), bon = n + 'x';
      return Q(t('red', { e }), bon, [['x^' + n, 'x-fois-x'], [String(n), 'coef-un'], [(n + 1) + 'x', 'coef-un']], t('redE', { d:'(' + Array(n).fill('1').join(' + ') + ')x', r:bon })); },
    r => { const a = E(r, 2, 9), b = E(r, 2, 9), bon = (a * b) + 'x';
      return Q(t('red', { e:a + 'x × ' + b }), bon, sans([[(a + b) + 'x', 'reduire-mult'], [(a * b) + 'x²', 'x-fois-x'], [a + 'x' + b, 'reduire-mult']], bon), t('prodE', { d:a + ' × ' + b + ' × x', r:bon })); },
    r => Q(t('red', { e:'x × x' }), 'x²', [['2x', 'x-fois-x'], ['x', 'x-fois-x'], ['2x²', 'x-fois-x']], t('prodE', { d:'x × x', r:'x²' })),
    r => { const a = E(r, 2, 6), b = E(r, 2, 6), bon = (a * b) + 'x²';
      return Q(t('red', { e:a + 'x × ' + b + 'x' }), bon, sans([[(a * b) + 'x', 'x-fois-x'], [(a + b) + 'x²', 'reduire-mult'], [(a + b) + 'x', 'reduire-mult']], bon), t('prodE', { d:a + ' × ' + b + ' × x × x', r:bon })); },
    r => { const a = E(r, 2, 9), b = E(r, 1, 9), bon = a + 'x + ' + b;
      return Q(t('red', { e:a + 'x + ' + b }), bon, [[(a + b) + 'x', 'reduire-impossible'], [String(a + b), 'reduire-impossible'], [(a * b) + 'x', 'reduire-impossible']], t('impE', { r:bon })); },
    r => { const a = E(r, 2, 8), b = E(r, 2, 8), bon = (a + b) + 'x²';
      return Q(t('red', { e:a + 'x² + ' + b + 'x²' }), bon, sans([[(a + b) + 'x⁴', 'reduire-carre'], [(a * b) + 'x²', 'reduire-mult'], [(a + b) + 'x', 'reduire-carre']], bon), t('redE', { d:'(' + a + ' + ' + b + ')x²', r:bon })); },
    r => { const a = E(r, 3, 12), bon = (a - 1) + 'x';
      return Q(t('red', { e:a + 'x − x' }), bon, sans([[String(a), 'coef-un'], [a + 'x', 'coef-un'], [(a - 1) + 'x²', 'reduire-carre']], bon), t('unxE', { a, r:bon })); }
  ];

  // ── Tester une égalité ──
  const test = [
    r => { const a = E(r, 2, 6), b = E(r, 1, 9), x = E(r, 1, 6), ok = r() < .5, c = a * x + b + (ok ? 0 : C(r, [-2, -1, 1, 2])), g = a * x + b;
      return Q(t('testQ', { e:a + 'x + ' + b + ' = ' + c, v:'x = ' + x }), t(ok ? 'oui' : 'non'), [[t(ok ? 'non' : 'oui'), 'egalite-test'], [t('savoir'), 'egalite-test']], t('testE', { g:a + ' × ' + x + ' + ' + b + ' = ' + g, d:c, res:t(g === c ? 'vraieE' : 'fausseE') })); },
    r => { const x = E(r, 1, 5), g = x * x, d = 2 * x, ok = g === d;
      return Q(t('testQ', { e:'x² = 2x', v:'x = ' + x }), t(ok ? 'oui' : 'non'), [[t(ok ? 'non' : 'oui'), 'egalite-test'], [t('savoir'), 'egalite-test']], t('testE', { g:x + ' × ' + x + ' = ' + g, d:'2 × ' + x + ' = ' + d, res:t(ok ? 'vraieE' : 'fausseE') })); },
    r => { const a = E(r, 2, 5), b = E(r, 1, 9), x = E(r, 1, 8), c = a * x + b, opts = [x, x + 1, x - 1 || x + 2, c].filter((v, i, l) => l.indexOf(v) === i);
      return Q(t('quelQ', { e:a + 'x + ' + b + ' = ' + c }), String(x), opts.filter(v => v !== x).slice(0, 3).map(v => [String(v), 'egalite-test']), t('quelE', { x, g:a + ' × ' + x + ' + ' + b, d:c })); },
    r => { const k = E(r, 2, 5), e = Array(k).fill('a').join(' + ') + ' = ' + k + 'a';
      return Q(t('toujoursQ', { e }), t('oui'), [[t('non'), 'egalite-test'], [t('savoir'), 'egalite-test']], t('toujoursE', { d:Array(k).fill('a').join(' + ') + ' = ' + k + ' × a' })); },
    r => { const a = E(r, 1, 4), b = E(r, 2, 6), c = a + b, x = 1, ok = r() < .5, xx = ok ? 1 : 2, g = a * xx + b, d = c * xx;
      return Q(t('testQ', { e:a + 'x + ' + b + ' = ' + c + 'x', v:'x = ' + xx }), t(g === d ? 'oui' : 'non'), [[t(g === d ? 'non' : 'oui'), 'egalite-test'], [t('savoir'), 'egalite-test']], t('testE', { g:a + ' × ' + xx + ' + ' + b + ' = ' + g, d:c + ' × ' + xx + ' = ' + d, res:t(g === d ? 'vraieE' : 'fausseE') })); },
    r => { const a = E(r, 1, 3), b = E(r, 2, 4), g = (a + b) ** 2, d = a * a + b * b;
      return Q(t('testQ', { e:'(a + b)² = a² + b²', v:'a = ' + a + ', b = ' + b }), t('non'), [[t('oui'), 'double-produit'], [t('savoir'), 'egalite-test']], t('testE', { g:'(' + a + ' + ' + b + ')² = ' + g, d:a + '² + ' + b + '² = ' + d, res:t('fausseE') })); },
    r => { const k = E(r, 2, 6), a = E(r, 1, 9), x = E(r, 1, 9), g = k * (x + a), d = k * x + k * a;
      return Q(t('testQ', { e:k + '(x + ' + a + ') = ' + k + 'x + ' + (k * a), v:'x = ' + x }), t('oui'), [[t('non'), 'egalite-test'], [t('savoir'), 'egalite-test']], t('testE', { g:k + ' × (' + x + ' + ' + a + ') = ' + g, d:k + ' × ' + x + ' + ' + (k * a) + ' = ' + d, res:t('vraieE') })); },
    r => { const k = E(r, 1, 4), n = k * k;
      return Q(t('testQ', { e:'x² = ' + n, v:'x = ' + MO + k }), t('oui'), [[t('non'), 'carre-negatif'], [t('savoir'), 'egalite-test']], t('testE', { g:'(' + MO + k + ')² = ' + n, d:n, res:t('vraieE') })); },
    r => { const a = E(r, 2, 5), x = E(r, 2, 6), ok = r() < .5, c = ok ? a + x : a * x, g = a + x;
      return Q(t('testQ', { e:a + ' + x = ' + c, v:'x = ' + x }), t(g === c ? 'oui' : 'non'), [[t(g === c ? 'non' : 'oui'), 'egalite-test'], [t('savoir'), 'egalite-test']], t('testE', { g:a + ' + ' + x + ' = ' + g, d:c, res:t(g === c ? 'vraieE' : 'fausseE') })); }
  ];

  const L = (k, ...l) => [k, L6(...l)];
  const erreurs = Object.fromEntries([
    L('diviseur-commun',
      ['Pour simplifier une fraction, on cherche un nombre qui divise À LA FOIS le numérateur et le dénominateur.', 'Cherche une table de multiplication où se trouvent les deux nombres !', 'Ton diviseur ne va que d’un côté de la fraction : il doit couper les deux étages !'],
      ['To simplify a fraction, find a number that divides BOTH the numerator and the denominator.', 'Find a times table that contains both numbers!', 'Your divisor only works on one side of the fraction: it must cut both floors!'],
      ['Para simplificar una fracción, se busca un número que divida A LA VEZ al numerador y al denominador.', '¡Busca una tabla de multiplicar donde estén los dos números!', '¡Tu divisor solo vale para un lado de la fracción: tiene que cortar los dos pisos!'],
      ['Zum Kürzen sucht man eine Zahl, die Zähler UND Nenner teilt.', 'Such eine Einmaleinsreihe, in der beide Zahlen vorkommen!', 'Dein Teiler passt nur auf eine Seite des Bruchs: Er muss beide Stockwerke teilen!'],
      ['Per semplificare una frazione si cerca un numero che divida SIA il numeratore SIA il denominatore.', 'Cerca una tabellina in cui ci sono entrambi i numeri!', 'Il tuo divisore va bene solo da una parte della frazione: deve tagliare entrambi i piani!'],
      ['Para simplificar uma fração, procura-se um número que divida AO MESMO TEMPO o numerador e o denominador.', 'Procura uma tabuada onde estejam os dois números!', 'O teu divisor só serve de um lado da fração: tem de cortar os dois andares!']),
    L('litteral-produit',
      ['Dans une expression, 3x veut dire 3 × x : pour x = 4, 3x = 12 (et pas 34 ni 3 + 4).', 'Remets le signe × caché entre le nombre et la lettre !', 'Ton 3x s’est collé au 4 pour faire 34 : il fallait multiplier, pas juxtaposer !'],
      ['In an expression, 3x means 3 × x: when x = 4, 3x = 12 (not 34 or 3 + 4).', 'Put back the hidden × between the number and the letter!', 'Your 3x stuck to the 4 to make 34: you had to multiply, not glue!'],
      ['En una expresión, 3x significa 3 × x: para x = 4, 3x = 12 (y no 34 ni 3 + 4).', '¡Vuelve a poner el signo × escondido entre el número y la letra!', '¡Tu 3x se pegó al 4 para dar 34: había que multiplicar, no pegar!'],
      ['In einem Term heißt 3x so viel wie 3 × x: Für x = 4 ist 3x = 12 (nicht 34 und nicht 3 + 4).', 'Setz das versteckte Malzeichen zwischen Zahl und Buchstabe wieder ein!', 'Dein 3x hat sich an die 4 geklebt und 34 gemacht: Malnehmen, nicht ankleben!'],
      ['In un’espressione 3x vuol dire 3 × x: per x = 4, 3x = 12 (non 34 né 3 + 4).', 'Rimetti il segno × nascosto tra il numero e la lettera!', 'Il tuo 3x si è incollato al 4 facendo 34: bisognava moltiplicare, non incollare!'],
      ['Numa expressão, 3x quer dizer 3 × x: para x = 4, 3x = 12 (e não 34 nem 3 + 4).', 'Volta a pôr o sinal × escondido entre o número e a letra!', 'O teu 3x colou-se ao 4 e fez 34: era para multiplicar, não colar!']),
    L('reduire-impossible',
      ['On ne peut additionner que des termes de même nature : des x avec des x, des nombres avec des nombres. 4x + 3 ne se réduit pas.', 'Un terme en x et un nombre seul ne se regroupent pas !', 'Tu as mélangé des pommes et des poires : 4 pommes + 3 poires, ça ne fait pas 7 pommes !'],
      ['You can only add like terms: x’s with x’s, numbers with numbers. 4x + 3 cannot be simplified.', 'An x term and a plain number do not combine!', 'You mixed apples and pears: 4 apples + 3 pears is not 7 apples!'],
      ['Solo se suman términos semejantes: x con x, números con números. 4x + 3 no se reduce.', '¡Un término en x y un número solo no se agrupan!', '¡Mezclaste peras y manzanas: 4 manzanas + 3 peras no son 7 manzanas!'],
      ['Man kann nur gleichartige Terme addieren: x zu x, Zahlen zu Zahlen. 4x + 3 lässt sich nicht zusammenfassen.', 'Ein x-Term und eine Zahl lassen sich nicht zusammenfassen!', 'Du hast Äpfel und Birnen gemischt: 4 Äpfel + 3 Birnen sind keine 7 Äpfel!'],
      ['Si sommano solo termini simili: x con x, numeri con numeri. 4x + 3 non si riduce.', 'Un termine in x e un numero da solo non si raggruppano!', 'Hai mescolato mele e pere: 4 mele + 3 pere non fanno 7 mele!'],
      ['Só se somam termos semelhantes: x com x, números com números. 4x + 3 não se reduz.', 'Um termo em x e um número sozinho não se juntam!', 'Misturaste maçãs e peras: 4 maçãs + 3 peras não são 7 maçãs!']),
    L('coef-un',
      ['Une lettre seule a un coefficient 1 : x = 1x. Et quand on réduit, la lettre reste : 5x − x = 4x, pas 4.', 'N’oublie pas le x dans le résultat, ni le « 1 » caché devant x !', 'Ton x a disparu en route : la réponse a perdu sa lettre !'],
      ['A letter on its own has coefficient 1: x = 1x. When simplifying, the letter stays: 5x − x = 4x, not 4.', 'Do not forget the x in the answer, nor the hidden “1” in front of x!', 'Your x vanished on the way: the answer lost its letter!'],
      ['Una letra sola tiene coeficiente 1: x = 1x. Y al reducir, la letra se queda: 5x − x = 4x, no 4.', '¡No olvides la x en el resultado ni el «1» escondido delante de x!', '¡Tu x desapareció por el camino: la respuesta perdió su letra!'],
      ['Ein einzelner Buchstabe hat den Koeffizienten 1: x = 1x. Beim Zusammenfassen bleibt er: 5x − x = 4x, nicht 4.', 'Vergiss das x im Ergebnis nicht und auch nicht die versteckte „1“ vor x!', 'Dein x ist unterwegs verschwunden: Die Antwort hat ihren Buchstaben verloren!'],
      ['Una lettera da sola ha coefficiente 1: x = 1x. Riducendo la lettera resta: 5x − x = 4x, non 4.', 'Non dimenticare la x nel risultato, né l’«1» nascosto davanti a x!', 'La tua x è sparita per strada: la risposta ha perso la sua lettera!'],
      ['Uma letra sozinha tem coeficiente 1: x = 1x. Ao reduzir, a letra fica: 5x − x = 4x, não 4.', 'Não te esqueças do x no resultado, nem do «1» escondido antes de x!', 'O teu x desapareceu pelo caminho: a resposta perdeu a letra!'])
  ]);

  M.ajouter({ variantes:{ '5-simplifier':simp, '5-fractions-comparer':comp, '5-fractions-difference':sd, '5-litteral-valeur':val, '5-reduire':red, '5-tester-egalite':test }, erreurs });
})();
