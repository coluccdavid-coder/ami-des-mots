// Ami des mots — v13.12 : MATHS DE CM2 (programme du cycle 3 en vigueur en CM2 depuis la rentrée 2026).
// Douze chapitres : grands nombres, nombres décimaux jusqu’aux millièmes, calculs avec les décimaux, division, fractions,
// proportionnalité, durées, aires, mesures, angles et symétrie, probabilités, nombre caché et suites. Énoncés tirés au
// hasard, correction calculée, explication détaillée, une vanne par erreur classique, 6 langues.
(function(){
  'use strict';
  const M = window.MATHS; if(!M || !M.ajouter || !M.primaire || !M.PROGRAMME.niveaux.CM2) return;
  const { Q, E, C, nb } = M.outils;
  const CS = M.choixCM;
  const { uniq, h, duree, T6, L6, err } = M.primaire;
  const LG = () => Math.max(0, ['fr', 'en', 'es', 'de', 'it', 'pt'].indexOf(M.outils.LANGUE()));
  const t = M.tx({
    millionQ:T6('Quel est le chiffre des millions dans {n} ?', 'What is the millions digit in {n}?', '¿Cuál es la cifra de los millones en {n}?', 'Welche Ziffer steht an der Millionenstelle in {n}?', 'Qual è la cifra dei milioni in {n}?', 'Qual é o algarismo dos milhões em {n}?'),
    millionE:T6('On sépare les classes de 3 chiffres en partant de la droite : unités, mille, millions. {n} : le chiffre des millions est {c}.', 'Split into groups of 3 digits from the right: ones, thousands, millions. {n}: the millions digit is {c}.',
      'Se separan las clases de 3 cifras empezando por la derecha: unidades, millares, millones. {n}: la cifra de los millones es {c}.', 'Von rechts in Dreiergruppen teilen: Einer, Tausender, Millionen. {n}: Die Millionenziffer ist {c}.',
      'Si separano le classi di 3 cifre partendo da destra: unità, migliaia, milioni. {n}: la cifra dei milioni è {c}.', 'Separam-se as classes de 3 algarismos a partir da direita: unidades, milhares, milhões. {n}: o algarismo dos milhões é {c}.'),
    arrQ:T6('Arrondis {n} au millier le plus proche.', 'Round {n} to the nearest thousand.', 'Redondea {n} al millar más próximo.', 'Runde {n} auf Tausender.', 'Arrotonda {n} al migliaio più vicino.', 'Arredonda {n} ao milhar mais próximo.'),
    arrE:T6('{n} est entre {a} et {b}. On regarde le chiffre des centaines : {c}. {d} Arrondi : {r}.', '{n} lies between {a} and {b}. Look at the hundreds digit: {c}. {d} Rounded: {r}.', '{n} está entre {a} y {b}. Se mira la cifra de las centenas: {c}. {d} Redondeo: {r}.',
      '{n} liegt zwischen {a} und {b}. Man schaut auf die Hunderterziffer: {c}. {d} Gerundet: {r}.', '{n} è tra {a} e {b}. Si guarda la cifra delle centinaia: {c}. {d} Arrotondamento: {r}.', '{n} está entre {a} e {b}. Olha-se para o algarismo das centenas: {c}. {d} Arredondamento: {r}.'),
    arrBas:T6('Moins de 5 : on garde le millier du dessous.', 'Less than 5: keep the thousand below.', 'Menos de 5: se queda el millar de abajo.', 'Kleiner als 5: abrunden.', 'Meno di 5: si tiene il migliaio sotto.', 'Menos de 5: fica o milhar de baixo.'),
    arrHaut:T6('5 ou plus : on passe au millier du dessus.', '5 or more: go up to the next thousand.', '5 o más: se sube al millar de arriba.', '5 oder mehr: aufrunden.', '5 o più: si passa al migliaio sopra.', '5 ou mais: passa-se ao milhar de cima.'),
    combienM:T6('Combien y a-t-il de milliers en tout dans {n} ?', 'How many thousands are there altogether in {n}?', '¿Cuántos millares hay en total en {n}?', 'Wie viele Tausender stecken insgesamt in {n}?', 'Quante migliaia ci sono in tutto in {n}?', 'Quantos milhares há ao todo em {n}?'),
    combienME:T6('On cache les trois derniers chiffres : il reste {r}. Il y a {r} milliers en tout.', 'Cover the last three digits: {r} is left. There are {r} thousands altogether.', 'Se tapan las tres últimas cifras: queda {r}. Hay {r} millares en total.',
      'Die letzten drei Ziffern abdecken: Es bleibt {r}. Es sind insgesamt {r} Tausender.', 'Si coprono le ultime tre cifre: resta {r}. Ci sono {r} migliaia in tutto.', 'Tapam-se os três últimos algarismos: fica {r}. Há {r} milhares ao todo.'),
    milQ:T6('Écris {a}/1000 sous forme de nombre décimal.', 'Write {a}/1000 as a decimal number.', 'Escribe {a}/1000 como número decimal.', 'Schreibe {a}/1000 als Dezimalzahl.', 'Scrivi {a}/1000 come numero decimale.', 'Escreve {a}/1000 como número decimal.'),
    milE:T6('Millièmes : 3 chiffres après la virgule. {a}/1000 = {r}.', 'Thousandths: 3 digits after the point. {a}/1000 = {r}.', 'Milésimas: 3 cifras tras la coma. {a}/1000 = {r}.', 'Tausendstel: 3 Ziffern nach dem Komma. {a}/1000 = {r}.', 'Millesimi: 3 cifre dopo la virgola. {a}/1000 = {r}.', 'Milésimas: 3 algarismos depois da vírgula. {a}/1000 = {r}.'),
    arrUQ:T6('Arrondis {n} à l’unité la plus proche.', 'Round {n} to the nearest whole number.', 'Redondea {n} a la unidad más próxima.', 'Runde {n} auf ganze Zahlen.', 'Arrotonda {n} all’unità più vicina.', 'Arredonda {n} à unidade mais próxima.'),
    arrUE:T6('On regarde le chiffre des dixièmes : {c}. {d} Arrondi : {r}.', 'Look at the tenths digit: {c}. {d} Rounded: {r}.', 'Se mira la cifra de las décimas: {c}. {d} Redondeo: {r}.', 'Man schaut auf die Zehntelziffer: {c}. {d} Gerundet: {r}.', 'Si guarda la cifra dei decimi: {c}. {d} Arrotondamento: {r}.', 'Olha-se para o algarismo das décimas: {c}. {d} Arredondamento: {r}.'),
    uBas:T6('Moins de 5 : on garde l’unité.', 'Less than 5: keep the whole number.', 'Menos de 5: se queda la unidad.', 'Kleiner als 5: abrunden.', 'Meno di 5: si tiene l’unità.', 'Menos de 5: fica a unidade.'),
    uHaut:T6('5 ou plus : on passe à l’unité suivante.', '5 or more: go up to the next whole number.', '5 o más: se pasa a la unidad siguiente.', '5 oder mehr: aufrunden.', '5 o più: si passa all’unità successiva.', '5 ou mais: passa-se à unidade seguinte.'),
    petitQ:T6('Quel est le plus petit de ces nombres ?', 'Which of these numbers is the smallest?', '¿Cuál de estos números es el menor?', 'Welche dieser Zahlen ist die kleinste?', 'Qual è il più piccolo di questi numeri?', 'Qual destes números é o menor?'),
    petitE:T6('On compare la partie entière, puis les dixièmes, puis les centièmes, puis les millièmes, rang par rang. Le plus petit est {p}.', 'Compare the whole part, then the tenths, hundredths and thousandths, place by place. The smallest is {p}.',
      'Se compara la parte entera, luego las décimas, las centésimas y las milésimas, orden a orden. El menor es {p}.', 'Erst den ganzen Teil vergleichen, dann Zehntel, Hundertstel und Tausendstel, Stelle für Stelle. Die kleinste ist {p}.',
      'Si confronta la parte intera, poi i decimi, i centesimi e i millesimi, posizione per posizione. Il più piccolo è {p}.', 'Compara-se a parte inteira, depois as décimas, as centésimas e as milésimas, ordem a ordem. O menor é {p}.'),
    calcQ:T6('Calcule : {a} {o} {b}', 'Work out: {a} {o} {b}', 'Calcula: {a} {o} {b}', 'Rechne: {a} {o} {b}', 'Calcola: {a} {o} {b}', 'Calcula: {a} {o} {b}'),
    alignE:T6('On aligne les virgules (et donc les unités sous les unités), on complète avec des zéros si besoin : {a} {o} {b} = {r}.', 'Line up the decimal points (so ones under ones) and add zeros if needed: {a} {o} {b} = {r}.',
      'Se alinean las comas (unidades bajo unidades) y se completa con ceros si hace falta: {a} {o} {b} = {r}.', 'Die Kommas untereinander schreiben (Einer unter Einer) und bei Bedarf mit Nullen auffüllen: {a} {o} {b} = {r}.',
      'Si allineano le virgole (unità sotto le unità) e si completa con zeri se serve: {a} {o} {b} = {r}.', 'Alinham-se as vírgulas (unidades debaixo de unidades) e completa-se com zeros se for preciso: {a} {o} {b} = {r}.'),
    mulDecE:T6('On calcule {ai} × {b} = {p} comme avec des entiers, puis on remet autant de chiffres après la virgule que dans {a} : {r}.', 'Work out {ai} × {b} = {p} as with whole numbers, then put back as many decimal places as in {a}: {r}.',
      'Se calcula {ai} × {b} = {p} como con enteros y luego se ponen tantas cifras decimales como en {a}: {r}.', 'Rechne {ai} × {b} = {p} wie mit ganzen Zahlen und setze dann so viele Nachkommastellen wie bei {a}: {r}.',
      'Si calcola {ai} × {b} = {p} come con gli interi, poi si rimettono tante cifre decimali quante in {a}: {r}.', 'Calcula-se {ai} × {b} = {p} como com inteiros e depois põem-se tantas casas decimais como em {a}: {r}.'),
    dix:T6('Multiplier par {k}, c’est décaler chaque chiffre de {z} rang(s) vers la gauche (la virgule semble se déplacer de {z} rang(s) vers la droite) : {a} × {k} = {r}.', 'Multiplying by {k} moves every digit {z} place(s) to the left (the point seems to move {z} place(s) to the right): {a} × {k} = {r}.',
      'Multiplicar por {k} desplaza cada cifra {z} lugar(es) a la izquierda (la coma parece moverse {z} lugar(es) a la derecha): {a} × {k} = {r}.', 'Mal {k} verschiebt jede Ziffer um {z} Stelle(n) nach links (das Komma scheint {z} Stelle(n) nach rechts zu rücken): {a} × {k} = {r}.',
      'Moltiplicare per {k} sposta ogni cifra di {z} posizione/i a sinistra (la virgola sembra spostarsi di {z} a destra): {a} × {k} = {r}.', 'Multiplicar por {k} desloca cada algarismo {z} ordem(ns) para a esquerda (a vírgula parece andar {z} para a direita): {a} × {k} = {r}.'),
    div2Q:T6('Calcule le quotient et le reste : {n} ÷ {d}', 'Find the quotient and remainder: {n} ÷ {d}', 'Calcula el cociente y el resto: {n} ÷ {d}', 'Berechne Quotient und Rest: {n} : {d}', 'Calcola quoziente e resto: {n} : {d}', 'Calcula o quociente e o resto: {n} : {d}'),
    qr:T6('{q} reste {r}', '{q} remainder {r}', '{q} resto {r}', '{q} Rest {r}', '{q} resto {r}', '{q} resto {r}'),
    div2E:T6('On cherche combien de fois {d} dans {n} : {d} × {q} = {p}, et il reste {n} − {p} = {r} (plus petit que {d}).', 'How many times does {d} go into {n}? {d} × {q} = {p}, and {n} − {p} = {r} is left (smaller than {d}).',
      '¿Cuántas veces cabe {d} en {n}? {d} × {q} = {p}, y quedan {n} − {p} = {r} (menor que {d}).', 'Wie oft passt {d} in {n}? {d} × {q} = {p}, und es bleiben {n} − {p} = {r} (kleiner als {d}).',
      'Quante volte sta {d} in {n}? {d} × {q} = {p}, e restano {n} − {p} = {r} (minore di {d}).', 'Quantas vezes cabe {d} em {n}? {d} × {q} = {p}, e sobram {n} − {p} = {r} (menor do que {d}).'),
    prixQ:T6('{n} cahiers identiques coûtent {p} €. Combien coûte un cahier ?', '{n} identical notebooks cost €{p}. How much does one notebook cost?', '{n} cuadernos iguales cuestan {p} €. ¿Cuánto cuesta un cuaderno?', '{n} gleiche Hefte kosten {p} €. Wie viel kostet ein Heft?', '{n} quaderni uguali costano {p} €. Quanto costa un quaderno?', '{n} cadernos iguais custam {p} €. Quanto custa um caderno?'),
    prixE:T6('Le prix d’un cahier, c’est le prix total partagé en {n} : {p} ÷ {n} = {r} €.', 'The price of one notebook is the total shared into {n}: {p} ÷ {n} = €{r}.', 'El precio de un cuaderno es el total repartido entre {n}: {p} ÷ {n} = {r} €.', 'Der Preis eines Hefts ist der Gesamtpreis geteilt durch {n}: {p} : {n} = {r} €.', 'Il prezzo di un quaderno è il totale diviso per {n}: {p} : {n} = {r} €.', 'O preço de um caderno é o total dividido por {n}: {p} : {n} = {r} €.'),
    fqQ:T6('Combien font les {a}/{b} de {n} ?', 'What is {a}/{b} of {n}?', '¿Cuánto son los {a}/{b} de {n}?', 'Wie viel sind {a}/{b} von {n}?', 'Quanto fanno i {a}/{b} di {n}?', 'Quanto são os {a}/{b} de {n}?'),
    fqE:T6('On partage {n} en {b} parts égales : {n} ÷ {b} = {u}. On en prend {a} : {a} × {u} = {r}.', 'Share {n} into {b} equal parts: {n} ÷ {b} = {u}. Take {a} of them: {a} × {u} = {r}.', 'Se reparte {n} en {b} partes iguales: {n} ÷ {b} = {u}. Se toman {a}: {a} × {u} = {r}.',
      'Teile {n} in {b} gleiche Teile: {n} : {b} = {u}. Nimm {a} davon: {a} × {u} = {r}.', 'Si divide {n} in {b} parti uguali: {n} : {b} = {u}. Se ne prendono {a}: {a} × {u} = {r}.', 'Divide-se {n} em {b} partes iguais: {n} : {b} = {u}. Tiram-se {a}: {a} × {u} = {r}.'),
    fdQ:T6('Écris sous forme de nombre décimal : {a}/10 + {b}/100', 'Write as a decimal number: {a}/10 + {b}/100', 'Escribe como número decimal: {a}/10 + {b}/100', 'Schreibe als Dezimalzahl: {a}/10 + {b}/100', 'Scrivi come numero decimale: {a}/10 + {b}/100', 'Escreve como número decimal: {a}/10 + {b}/100'),
    fdE:T6('{a} dixièmes et {b} centièmes : on place {a} au rang des dixièmes et {b} au rang des centièmes : {r}.', '{a} tenths and {b} hundredths: {a} goes in the tenths place and {b} in the hundredths place: {r}.', '{a} décimas y {b} centésimas: {a} va al lugar de las décimas y {b} al de las centésimas: {r}.',
      '{a} Zehntel und {b} Hundertstel: {a} an die Zehntelstelle, {b} an die Hundertstelstelle: {r}.', '{a} decimi e {b} centesimi: {a} va al posto dei decimi e {b} a quello dei centesimi: {r}.', '{a} décimas e {b} centésimas: {a} vai para as décimas e {b} para as centésimas: {r}.'),
    fsQ:T6('Calcule : {a}/{d} + {b}/{d}', 'Work out: {a}/{d} + {b}/{d}', 'Calcula: {a}/{d} + {b}/{d}', 'Rechne: {a}/{d} + {b}/{d}', 'Calcola: {a}/{d} + {b}/{d}', 'Calcula: {a}/{d} + {b}/{d}'),
    fsE:T6('Même dénominateur : on garde les {d}e(s) et on additionne les numérateurs : {a} + {b} = {s}, donc {s}/{d}.', 'Same denominator: keep the {d}ths and add the numerators: {a} + {b} = {s}, so {s}/{d}.', 'Mismo denominador: se conservan los {d}os y se suman los numeradores: {a} + {b} = {s}, así que {s}/{d}.',
      'Gleicher Nenner: Die {d}tel bleiben, die Zähler werden addiert: {a} + {b} = {s}, also {s}/{d}.', 'Stesso denominatore: si tengono i {d}esimi e si sommano i numeratori: {a} + {b} = {s}, quindi {s}/{d}.', 'Mesmo denominador: mantêm-se os {d} avos e somam-se os numeradores: {a} + {b} = {s}, logo {s}/{d}.'),
    fcQ:T6('Quelle est la plus grande fraction : {a}/{d} ou {b}/{d} ?', 'Which fraction is larger: {a}/{d} or {b}/{d}?', '¿Qué fracción es mayor: {a}/{d} o {b}/{d}?', 'Welcher Bruch ist größer: {a}/{d} oder {b}/{d}?', 'Quale frazione è più grande: {a}/{d} o {b}/{d}?', 'Qual é a maior fração: {a}/{d} ou {b}/{d}?'),
    fcE:T6('Même dénominateur, donc mêmes parts : la plus grande fraction est celle qui en prend le plus, {g}.', 'Same denominator, so same-sized parts: the larger fraction is the one that takes more of them, {g}.', 'Mismo denominador, mismas partes: la mayor es la que toma más, {g}.',
      'Gleicher Nenner, also gleich große Teile: Größer ist der Bruch mit mehr Teilen, {g}.', 'Stesso denominatore, quindi parti uguali: la più grande è quella che ne prende di più, {g}.', 'Mesmo denominador, logo partes iguais: a maior é a que tira mais, {g}.'),
    recQ:T6('Pour {a} personnes, il faut {x} g de farine. Combien en faut-il pour {b} personnes ?', 'For {a} people you need {x} g of flour. How much is needed for {b} people?', 'Para {a} personas hacen falta {x} g de harina. ¿Cuánta hace falta para {b} personas?',
      'Für {a} Personen braucht man {x} g Mehl. Wie viel braucht man für {b} Personen?', 'Per {a} persone servono {x} g di farina. Quanta ne serve per {b} persone?', 'Para {a} pessoas são precisos {x} g de farinha. Quanto é preciso para {b} pessoas?'),
    recE:T6('C’est une situation de proportionnalité. Pour 1 personne : {x} ÷ {a} = {u} g. Pour {b} personnes : {b} × {u} = {r} g. On ne peut pas simplement ajouter.', 'This is a proportional situation. For 1 person: {x} ÷ {a} = {u} g. For {b} people: {b} × {u} = {r} g. You cannot just add.',
      'Es una situación de proporcionalidad. Para 1 persona: {x} ÷ {a} = {u} g. Para {b} personas: {b} × {u} = {r} g. No basta con sumar.', 'Das ist eine proportionale Zuordnung. Für 1 Person: {x} : {a} = {u} g. Für {b} Personen: {b} × {u} = {r} g. Einfaches Addieren geht nicht.',
      'È una situazione di proporzionalità. Per 1 persona: {x} : {a} = {u} g. Per {b} persone: {b} × {u} = {r} g. Non basta aggiungere.', 'É uma situação de proporcionalidade. Para 1 pessoa: {x} : {a} = {u} g. Para {b} pessoas: {b} × {u} = {r} g. Não basta somar.'),
    tabQ:T6('Tableau de proportionnalité : {a} kg coûtent {x} €. Combien coûtent {b} kg ?', 'Proportion table: {a} kg cost €{x}. How much do {b} kg cost?', 'Tabla de proporcionalidad: {a} kg cuestan {x} €. ¿Cuánto cuestan {b} kg?',
      'Proportionale Tabelle: {a} kg kosten {x} €. Wie viel kosten {b} kg?', 'Tabella di proporzionalità: {a} kg costano {x} €. Quanto costano {b} kg?', 'Tabela de proporcionalidade: {a} kg custam {x} €. Quanto custam {b} kg?'),
    tabE:T6('{b} kg, c’est {k} fois {a} kg : le prix est aussi multiplié par {k}. {x} × {k} = {r} €.', '{b} kg is {k} times {a} kg: the price is also multiplied by {k}. {x} × {k} = €{r}.', '{b} kg son {k} veces {a} kg: el precio también se multiplica por {k}. {x} × {k} = {r} €.',
      '{b} kg sind {k}-mal {a} kg: Auch der Preis wird mal {k} genommen. {x} × {k} = {r} €.', '{b} kg sono {k} volte {a} kg: anche il prezzo si moltiplica per {k}. {x} × {k} = {r} €.', '{b} kg são {k} vezes {a} kg: o preço também se multiplica por {k}. {x} × {k} = {r} €.'),
    vitQ:T6('Un cycliste roule à vitesse constante : {d} km en 1 heure. Quelle distance parcourt-il en {h} heures ?', 'A cyclist rides at a steady speed: {d} km in 1 hour. How far does she go in {h} hours?', 'Una ciclista va a velocidad constante: {d} km en 1 hora. ¿Qué distancia recorre en {h} horas?',
      'Eine Radfahrerin fährt gleichmäßig {d} km in 1 Stunde. Wie weit kommt sie in {h} Stunden?', 'Una ciclista va a velocità costante: {d} km in 1 ora. Quanta strada fa in {h} ore?', 'Uma ciclista anda a velocidade constante: {d} km numa hora. Que distância percorre em {h} horas?'),
    vitE:T6('À vitesse constante, la distance est proportionnelle à la durée : {h} × {d} = {r} km.', 'At a steady speed, distance is proportional to time: {h} × {d} = {r} km.', 'A velocidad constante, la distancia es proporcional al tiempo: {h} × {d} = {r} km.',
      'Bei gleichmäßiger Geschwindigkeit ist die Strecke proportional zur Zeit: {h} × {d} = {r} km.', 'A velocità costante, la distanza è proporzionale al tempo: {h} × {d} = {r} km.', 'A velocidade constante, a distância é proporcional ao tempo: {h} × {d} = {r} km.'),
    secQ:T6('Combien de secondes y a-t-il dans {m} min {s} s ?', 'How many seconds are there in {m} min {s} s?', '¿Cuántos segundos hay en {m} min {s} s?', 'Wie viele Sekunden sind {m} min {s} s?', 'Quanti secondi ci sono in {m} min {s} s?', 'Quantos segundos há em {m} min {s} s?'),
    secE:T6('1 min = 60 s : {m} × 60 = {x} s, puis {x} + {s} = {r} s.', '1 min = 60 s: {m} × 60 = {x} s, then {x} + {s} = {r} s.', '1 min = 60 s: {m} × 60 = {x} s, y luego {x} + {s} = {r} s.', '1 min = 60 s: {m} × 60 = {x} s, dann {x} + {s} = {r} s.', '1 min = 60 s: {m} × 60 = {x} s, poi {x} + {s} = {r} s.', '1 min = 60 s: {m} × 60 = {x} s, depois {x} + {s} = {r} s.'),
    joursQ:T6('Combien d’heures y a-t-il dans {j} jours ?', 'How many hours are there in {j} days?', '¿Cuántas horas hay en {j} días?', 'Wie viele Stunden haben {j} Tage?', 'Quante ore ci sono in {j} giorni?', 'Quantas horas há em {j} dias?'),
    joursE:T6('1 jour = 24 h, donc {j} jours = {j} × 24 = {r} h.', '1 day = 24 h, so {j} days = {j} × 24 = {r} h.', '1 día = 24 h, así que {j} días = {j} × 24 = {r} h.', '1 Tag = 24 h, also {j} Tage = {j} × 24 = {r} h.', '1 giorno = 24 h, quindi {j} giorni = {j} × 24 = {r} h.', '1 dia = 24 h, logo {j} dias = {j} × 24 = {r} h.'),
    courseQ:T6('Inès court le 400 m en {a} s, puis récupère {b} s avant de recommencer. Combien de temps s’est écoulé, en minutes et secondes ?', 'Ines runs 400 m in {a} s, then rests {b} s before starting again. How much time has passed, in minutes and seconds?',
      'Inés corre los 400 m en {a} s y descansa {b} s antes de repetir. ¿Cuánto tiempo ha pasado, en minutos y segundos?', 'Ines läuft 400 m in {a} s und erholt sich dann {b} s. Wie viel Zeit ist vergangen, in Minuten und Sekunden?',
      'Inès corre i 400 m in {a} s, poi recupera {b} s prima di ricominciare. Quanto tempo è passato, in minuti e secondi?', 'A Inês corre 400 m em {a} s e descansa {b} s antes de recomeçar. Quanto tempo passou, em minutos e segundos?'),
    courseE:T6('{a} + {b} = {s} s, et 60 s = 1 min : {s} s = {m} min {r} s.', '{a} + {b} = {s} s, and 60 s = 1 min: {s} s = {m} min {r} s.', '{a} + {b} = {s} s, y 60 s = 1 min: {s} s = {m} min {r} s.', '{a} + {b} = {s} s, und 60 s = 1 min: {s} s = {m} min {r} s.', '{a} + {b} = {s} s, e 60 s = 1 min: {s} s = {m} min {r} s.', '{a} + {b} = {s} s, e 60 s = 1 min: {s} s = {m} min {r} s.'),
    aireRQ:T6('Quelle est l’aire d’un rectangle de {L} cm de long et {l} cm de large ?', 'What is the area of a rectangle {L} cm long and {l} cm wide?', '¿Cuál es el área de un rectángulo de {L} cm de largo y {l} cm de ancho?',
      'Wie groß ist der Flächeninhalt eines Rechtecks, das {L} cm lang und {l} cm breit ist?', 'Qual è l’area di un rettangolo lungo {L} cm e largo {l} cm?', 'Qual é a área de um retângulo com {L} cm de comprimento e {l} cm de largura?'),
    aireRE:T6('On peut paver le rectangle avec {L} × {l} carrés de 1 cm de côté : aire = longueur × largeur = {a} cm². (Le périmètre serait {p} cm.)', 'The rectangle can be tiled with {L} × {l} squares of 1 cm: area = length × width = {a} cm². (The perimeter would be {p} cm.)',
      'El rectángulo se puede cubrir con {L} × {l} cuadrados de 1 cm de lado: área = largo × ancho = {a} cm². (El perímetro sería {p} cm.)', 'Das Rechteck lässt sich mit {L} × {l} Quadraten von 1 cm auslegen: Fläche = Länge × Breite = {a} cm². (Der Umfang wäre {p} cm.)',
      'Il rettangolo si può pavimentare con {L} × {l} quadrati di 1 cm di lato: area = lunghezza × larghezza = {a} cm². (Il perimetro sarebbe {p} cm.)', 'O retângulo pode cobrir-se com {L} × {l} quadrados de 1 cm de lado: área = comprimento × largura = {a} cm². (O perímetro seria {p} cm.)'),
    aireCQ:T6('Quelle est l’aire d’un carré de {c} m de côté ?', 'What is the area of a square with sides of {c} m?', '¿Cuál es el área de un cuadrado de {c} m de lado?', 'Wie groß ist der Flächeninhalt eines Quadrats mit {c} m Seitenlänge?', 'Qual è l’area di un quadrato di {c} m di lato?', 'Qual é a área de um quadrado com {c} m de lado?'),
    aireCE:T6('Aire du carré = côté × côté = {c} × {c} = {a} m².', 'Area of a square = side × side = {c} × {c} = {a} m².', 'Área del cuadrado = lado × lado = {c} × {c} = {a} m².', 'Fläche des Quadrats = Seite × Seite = {c} × {c} = {a} m².', 'Area del quadrato = lato × lato = {c} × {c} = {a} m².', 'Área do quadrado = lado × lado = {c} × {c} = {a} m².'),
    aireLQ:T6('Une pièce en forme de L est formée de deux rectangles : {a} m sur {b} m et {c} m sur {d} m. Quelle est son aire ?', 'An L-shaped room is made of two rectangles: {a} m by {b} m and {c} m by {d} m. What is its area?', 'Una habitación en forma de L está formada por dos rectángulos: {a} m por {b} m y {c} m por {d} m. ¿Cuál es su área?',
      'Ein L-förmiger Raum besteht aus zwei Rechtecken: {a} m mal {b} m und {c} m mal {d} m. Wie groß ist seine Fläche?', 'Una stanza a forma di L è formata da due rettangoli: {a} m per {b} m e {c} m per {d} m. Qual è la sua area?', 'Uma sala em forma de L é formada por dois retângulos: {a} m por {b} m e {c} m por {d} m. Qual é a sua área?'),
    aireLE:T6('On découpe la figure en deux rectangles et on additionne leurs aires : {a} × {b} + {c} × {d} = {x} + {y} = {r} m².', 'Cut the shape into two rectangles and add their areas: {a} × {b} + {c} × {d} = {x} + {y} = {r} m².', 'Se divide la figura en dos rectángulos y se suman sus áreas: {a} × {b} + {c} × {d} = {x} + {y} = {r} m².',
      'Die Figur in zwei Rechtecke zerlegen und die Flächen addieren: {a} × {b} + {c} × {d} = {x} + {y} = {r} m².', 'Si divide la figura in due rettangoli e si sommano le aree: {a} × {b} + {c} × {d} = {x} + {y} = {r} m².', 'Divide-se a figura em dois retângulos e somam-se as áreas: {a} × {b} + {c} × {d} = {x} + {y} = {r} m².'),
    convQ:T6('Complète : {v} {u1} = … {u2}', 'Complete: {v} {u1} = … {u2}', 'Completa: {v} {u1} = … {u2}', 'Ergänze: {v} {u1} = … {u2}', 'Completa: {v} {u1} = … {u2}', 'Completa: {v} {u1} = … {u2}'),
    convE:T6('1 {u1} = {k} {u2}, donc {v} {u1} = {v} × {k} = {r} {u2}. On peut s’aider d’un tableau de conversion : un chiffre par colonne.', '1 {u1} = {k} {u2}, so {v} {u1} = {v} × {k} = {r} {u2}. A conversion table helps: one digit per column.',
      '1 {u1} = {k} {u2}, así que {v} {u1} = {v} × {k} = {r} {u2}. Ayuda una tabla de conversión: una cifra por columna.', '1 {u1} = {k} {u2}, also {v} {u1} = {v} × {k} = {r} {u2}. Eine Umrechnungstabelle hilft: eine Ziffer pro Spalte.',
      '1 {u1} = {k} {u2}, quindi {v} {u1} = {v} × {k} = {r} {u2}. Aiuta una tabella di conversione: una cifra per colonna.', '1 {u1} = {k} {u2}, logo {v} {u1} = {v} × {k} = {r} {u2}. Ajuda um quadro de conversão: um algarismo por coluna.'),
    convInvE:T6('1 {u2} = {k} {u1}, donc {v} {u1} = {v} ÷ {k} = {r} {u2}. Vers une unité plus grande, le nombre devient plus petit.', '1 {u2} = {k} {u1}, so {v} {u1} = {v} ÷ {k} = {r} {u2}. Going to a larger unit, the number gets smaller.',
      '1 {u2} = {k} {u1}, así que {v} {u1} = {v} ÷ {k} = {r} {u2}. Hacia una unidad mayor, el número se hace más pequeño.', '1 {u2} = {k} {u1}, also {v} {u1} = {v} : {k} = {r} {u2}. Zur größeren Einheit wird die Zahl kleiner.',
      '1 {u2} = {k} {u1}, quindi {v} {u1} = {v} : {k} = {r} {u2}. Verso un’unità più grande, il numero diventa più piccolo.', '1 {u2} = {k} {u1}, logo {v} {u1} = {v} : {k} = {r} {u2}. Para uma unidade maior, o número fica mais pequeno.'),
    angleQ:T6('Un angle mesure {x}°. Comment est-il ?', 'An angle measures {x}°. What kind of angle is it?', 'Un ángulo mide {x}°. ¿Cómo es?', 'Ein Winkel misst {x}°. Was für ein Winkel ist das?', 'Un angolo misura {x}°. Com’è?', 'Um ângulo mede {x}°. Como é?'),
    aigu:T6('aigu', 'acute', 'agudo', 'spitz', 'acuto', 'agudo'), droit:T6('droit', 'right', 'recto', 'recht', 'retto', 'reto'), obtus:T6('obtus', 'obtuse', 'obtuso', 'stumpf', 'ottuso', 'obtuso'),
    angleE:T6('Angle droit : 90°. Aigu : moins de 90°. Obtus : entre 90° et 180°. {x}° : angle {c}.', 'Right angle: 90°. Acute: less than 90°. Obtuse: between 90° and 180°. {x}°: {c} angle.', 'Ángulo recto: 90°. Agudo: menos de 90°. Obtuso: entre 90° y 180°. {x}°: ángulo {c}.',
      'Rechter Winkel: 90°. Spitz: weniger als 90°. Stumpf: zwischen 90° und 180°. {x}°: {c}er Winkel.', 'Angolo retto: 90°. Acuto: meno di 90°. Ottuso: tra 90° e 180°. {x}°: angolo {c}.', 'Ângulo reto: 90°. Agudo: menos de 90°. Obtuso: entre 90° e 180°. {x}°: ângulo {c}.'),
    axesQ:T6('Combien d’axes de symétrie possède {f} ?', 'How many lines of symmetry does {f} have?', '¿Cuántos ejes de simetría tiene {f}?', 'Wie viele Symmetrieachsen hat {f}?', 'Quanti assi di simmetria ha {f}?', 'Quantos eixos de simetria tem {f}?'),
    axesE:T6('Un axe de symétrie partage la figure en deux moitiés qui se superposent par pliage. {f} en a {n}.', 'A line of symmetry splits the shape into two halves that match when folded. {f} has {n}.', 'Un eje de simetría divide la figura en dos mitades que coinciden al doblar. {f} tiene {n}.',
      'Eine Symmetrieachse teilt die Figur in zwei Hälften, die beim Falten aufeinanderpassen. {f} hat {n}.', 'Un asse di simmetria divide la figura in due metà che si sovrappongono piegando. {f} ne ha {n}.', 'Um eixo de simetria divide a figura em duas metades que coincidem quando se dobra. {f} tem {n}.'),
    carre:T6('un carré', 'a square', 'un cuadrado', 'ein Quadrat', 'un quadrato', 'um quadrado'), rect:T6('un rectangle (non carré)', 'a rectangle (not a square)', 'un rectángulo (no cuadrado)', 'ein Rechteck (kein Quadrat)', 'un rettangolo (non quadrato)', 'um retângulo (não quadrado)'),
    equi:T6('un triangle équilatéral', 'an equilateral triangle', 'un triángulo equilátero', 'ein gleichseitiges Dreieck', 'un triangolo equilatero', 'um triângulo equilátero'), iso:T6('un triangle isocèle (non équilatéral)', 'an isosceles triangle (not equilateral)', 'un triángulo isósceles (no equilátero)', 'ein gleichschenkliges Dreieck (nicht gleichseitig)', 'un triangolo isoscele (non equilatero)', 'um triângulo isósceles (não equilátero)'),
    losange:T6('un losange (non carré)', 'a rhombus (not a square)', 'un rombo (no cuadrado)', 'eine Raute (kein Quadrat)', 'un rombo (non quadrato)', 'um losango (não quadrado)'),
    urneQ:T6('Un sac contient {r} billes rouges et {b} billes bleues. On tire une bille au hasard. Tirer une bille verte, c’est…', 'A bag holds {r} red marbles and {b} blue marbles. One marble is drawn at random. Drawing a green marble is…',
      'Una bolsa tiene {r} canicas rojas y {b} azules. Se saca una al azar. Sacar una canica verde es…', 'Ein Beutel enthält {r} rote und {b} blaue Murmeln. Man zieht zufällig eine. Eine grüne Murmel zu ziehen ist…',
      'Un sacchetto contiene {r} biglie rosse e {b} biglie blu. Se ne estrae una a caso. Estrarre una biglia verde è…', 'Um saco tem {r} berlindes vermelhos e {b} azuis. Tira-se um ao acaso. Tirar um berlinde verde é…'),
    imp:T6('impossible', 'impossible', 'imposible', 'unmöglich', 'impossibile', 'impossível'), cert:T6('certain', 'certain', 'seguro', 'sicher', 'certo', 'certo'), poss:T6('possible', 'possible', 'posible', 'möglich', 'possibile', 'possível'),
    urneE:T6('Il n’y a aucune bille verte dans le sac : l’événement est impossible. Tirer une bille rouge ou bleue serait certain.', 'There are no green marbles in the bag: the event is impossible. Drawing a red or blue marble would be certain.',
      'No hay ninguna canica verde en la bolsa: el suceso es imposible. Sacar una roja o azul sería seguro.', 'Im Beutel ist keine grüne Murmel: Das Ereignis ist unmöglich. Eine rote oder blaue zu ziehen wäre sicher.',
      'Nel sacchetto non c’è nessuna biglia verde: l’evento è impossibile. Estrarne una rossa o blu sarebbe certo.', 'Não há nenhum berlinde verde no saco: o acontecimento é impossível. Tirar um vermelho ou azul seria certo.'),
    plusProbQ:T6('Un sac contient {r} billes rouges et {b} billes bleues. Quelle couleur a le plus de chances de sortir ?', 'A bag holds {r} red marbles and {b} blue marbles. Which colour is more likely to come out?',
      'Una bolsa tiene {r} canicas rojas y {b} azules. ¿Qué color tiene más probabilidades de salir?', 'Ein Beutel enthält {r} rote und {b} blaue Murmeln. Welche Farbe kommt eher heraus?',
      'Un sacchetto contiene {r} biglie rosse e {b} biglie blu. Quale colore ha più probabilità di uscire?', 'Um saco tem {r} berlindes vermelhos e {b} azuis. Que cor tem mais hipóteses de sair?'),
    rouge:T6('le rouge', 'red', 'el rojo', 'Rot', 'il rosso', 'o vermelho'), bleu:T6('le bleu', 'blue', 'el azul', 'Blau', 'il blu', 'o azul'), autant:T6('autant de chances', 'equally likely', 'las mismas probabilidades', 'gleich wahrscheinlich', 'stesse probabilità', 'as mesmas hipóteses'),
    plusProbE:T6('Il y a {r} rouges et {b} bleues : la couleur la plus nombreuse a le plus de chances de sortir ({g}).', 'There are {r} red and {b} blue: the colour with more marbles is more likely ({g}).', 'Hay {r} rojas y {b} azules: el color con más canicas tiene más probabilidades ({g}).',
      'Es gibt {r} rote und {b} blaue: Die häufigere Farbe kommt eher heraus ({g}).', 'Ci sono {r} rosse e {b} blu: il colore più numeroso ha più probabilità ({g}).', 'Há {r} vermelhos e {b} azuis: a cor mais numerosa tem mais hipóteses ({g}).'),
    deQ:T6('On lance un dé à 6 faces. Quelle est la chance d’obtenir {x} ?', 'A 6-sided dice is rolled. What is the chance of getting {x}?', 'Se lanza un dado de 6 caras. ¿Qué probabilidad hay de sacar {x}?', 'Ein Würfel mit 6 Seiten wird geworfen. Wie groß ist die Chance auf {x}?', 'Si lancia un dado a 6 facce. Qual è la probabilità di ottenere {x}?', 'Lança-se um dado de 6 faces. Qual é a probabilidade de sair {x}?'),
    chance:T6('1 chance sur {n}', '1 chance in {n}', '1 posibilidad entre {n}', '1 zu {n}', '1 probabilità su {n}', '1 hipótese em {n}'),
    chances:T6('{k} chances sur {n}', '{k} chances in {n}', '{k} posibilidades entre {n}', '{k} zu {n}', '{k} probabilità su {n}', '{k} hipóteses em {n}'),
    pair:T6('un nombre pair', 'an even number', 'un número par', 'eine gerade Zahl', 'un numero pari', 'um número par'),
    deE:T6('Le dé a 6 faces, toutes avec la même chance. {x} correspond à {k} face(s) : {c}.', 'The dice has 6 faces, all equally likely. {x} matches {k} face(s): {c}.', 'El dado tiene 6 caras, todas igual de probables. {x} corresponde a {k} cara(s): {c}.',
      'Der Würfel hat 6 gleich wahrscheinliche Seiten. {x} passt zu {k} Seite(n): {c}.', 'Il dado ha 6 facce, tutte con la stessa probabilità. {x} corrisponde a {k} faccia/e: {c}.', 'O dado tem 6 faces, todas com a mesma probabilidade. {x} corresponde a {k} face(s): {c}.'),
    cacheQ:T6('Trouve le nombre caché : ▢ {o} {a} = {b}', 'Find the missing number: ▢ {o} {a} = {b}', 'Encuentra el número escondido: ▢ {o} {a} = {b}', 'Finde die fehlende Zahl: ▢ {o} {a} = {b}', 'Trova il numero nascosto: ▢ {o} {a} = {b}', 'Descobre o número escondido: ▢ {o} {a} = {b}'),
    cacheE:T6('On fait l’opération inverse : ▢ = {b} {oi} {a} = {r}. Vérification : {r} {o} {a} = {b}.', 'Use the inverse operation: ▢ = {b} {oi} {a} = {r}. Check: {r} {o} {a} = {b}.', 'Se hace la operación inversa: ▢ = {b} {oi} {a} = {r}. Comprobación: {r} {o} {a} = {b}.',
      'Mit der Umkehraufgabe: ▢ = {b} {oi} {a} = {r}. Probe: {r} {o} {a} = {b}.', 'Si fa l’operazione inversa: ▢ = {b} {oi} {a} = {r}. Prova: {r} {o} {a} = {b}.', 'Faz-se a operação inversa: ▢ = {b} {oi} {a} = {r}. Prova: {r} {o} {a} = {b}.'),
    suiteQ:T6('Quel nombre vient ensuite ? {l}, …', 'Which number comes next? {l}, …', '¿Qué número sigue? {l}, …', 'Welche Zahl kommt als Nächstes? {l}, …', 'Quale numero viene dopo? {l}, …', 'Que número vem a seguir? {l}, …'),
    suiteE:T6('On passe d’un nombre au suivant en {f} : {der} {g} = {r}.', 'Each number is obtained from the previous one by {f}: {der} {g} = {r}.', 'Se pasa de un número al siguiente {f}: {der} {g} = {r}.', 'Von Zahl zu Zahl wird {f}: {der} {g} = {r}.', 'Si passa da un numero al successivo {f}: {der} {g} = {r}.', 'Passa-se de um número ao seguinte {f}: {der} {g} = {r}.'),
    ajout:T6('ajoutant {k}', 'adding {k}', 'sumando {k}', '{k} addiert', 'aggiungendo {k}', 'somando {k}'),
    fois:T6('multipliant par {k}', 'multiplying by {k}', 'multiplicando por {k}', 'mit {k} multipliziert', 'moltiplicando per {k}', 'multiplicando por {k}'),
    allumQ:T6('Avec des allumettes, on forme des carrés collés en ligne : 1 carré = 4 allumettes, 2 carrés = 7, 3 carrés = 10. Combien d’allumettes pour {n} carrés ?', 'Matchsticks make squares joined in a row: 1 square = 4 matches, 2 squares = 7, 3 squares = 10. How many matches for {n} squares?',
      'Con cerillas se forman cuadrados pegados en fila: 1 cuadrado = 4 cerillas, 2 cuadrados = 7, 3 cuadrados = 10. ¿Cuántas cerillas para {n} cuadrados?', 'Mit Streichhölzern legt man Quadrate in einer Reihe: 1 Quadrat = 4 Hölzer, 2 Quadrate = 7, 3 Quadrate = 10. Wie viele Hölzer für {n} Quadrate?',
      'Con i fiammiferi si formano quadrati attaccati in fila: 1 quadrato = 4 fiammiferi, 2 quadrati = 7, 3 quadrati = 10. Quanti fiammiferi per {n} quadrati?', 'Com fósforos formam-se quadrados colados em linha: 1 quadrado = 4 fósforos, 2 quadrados = 7, 3 quadrados = 10. Quantos fósforos para {n} quadrados?'),
    allumE:T6('Chaque nouveau carré ajoute 3 allumettes : le premier en demande 4, puis 3 de plus à chaque fois. Pour {n} carrés : 4 + 3 × {n1} = {r}.', 'Each new square adds 3 matches: the first needs 4, then 3 more each time. For {n} squares: 4 + 3 × {n1} = {r}.',
      'Cada cuadrado nuevo añade 3 cerillas: el primero necesita 4 y luego 3 más cada vez. Para {n} cuadrados: 4 + 3 × {n1} = {r}.', 'Jedes neue Quadrat braucht 3 Hölzer mehr: Das erste braucht 4, dann jeweils 3 dazu. Für {n} Quadrate: 4 + 3 × {n1} = {r}.',
      'Ogni nuovo quadrato aggiunge 3 fiammiferi: il primo ne vuole 4, poi 3 in più ogni volta. Per {n} quadrati: 4 + 3 × {n1} = {r}.', 'Cada quadrado novo junta 3 fósforos: o primeiro precisa de 4 e depois mais 3 de cada vez. Para {n} quadrados: 4 + 3 × {n1} = {r}.')
  });

  const sep = () => M.outils.LANGUE() === 'en' ? '.' : ',';
  const eu = x => (Math.round(x * 100) / 100).toFixed(2).replace('.', sep());
  const G = {};
  G['CM2-grands-nombres'] = r => CS('CM2-grands-nombres', r, [() => {
      const n = E(r, 10, 999) * 1000000 + E(r, 0, 999999), c = Math.floor(n / 1e6) % 10;
      return Q(t('millionQ', { n:nb(n) }), String(c), uniq(c, [[Math.floor(n / 1e5) % 10, 'cm-rang'], [Math.floor(n / 1e7) % 10, 'cm-rang'], [Math.floor(n / 1e3) % 10, 'cm-rang']]), t('millionE', { n:nb(n), c })); },
    () => {
      const n = E(r, 12, 980) * 1000 + E(r, 1, 999), a = Math.floor(n / 1000) * 1000, b = a + 1000, c = Math.floor(n / 100) % 10, res = c >= 5 ? b : a;
      return Q(t('arrQ', { n:nb(n) }), nb(res), uniq(nb(res), [[nb(res === a ? b : a), 'cm-arrondi'], [nb(Math.round(n / 100) * 100), 'cm-arrondi'], [nb(Math.floor(n / 10) * 10), 'cm-arrondi']]), t('arrE', { n:nb(n), a:nb(a), b:nb(b), c, d:t(c >= 5 ? 'arrHaut' : 'arrBas'), r:nb(res) })); },
    () => {
      const n = E(r, 100000, 9999999), x = Math.floor(n / 1000);
      return Q(t('combienM', { n:nb(n) }), nb(x), uniq(nb(x), [[nb(x % 10), 'cm-nombre-de'], [nb(Math.floor(n / 100)), 'cm-nombre-de'], [nb(Math.floor(n / 1e6)), 'cm-nombre-de']]), t('combienME', { n:nb(n), r:nb(x) })); }])();

  G['CM2-decimaux'] = r => CS('CM2-decimaux', r, [() => {
      const a = E(r, 1001, 29999), v = a / 1000;
      return Q(t('milQ', { a }), nb(v), uniq(nb(v), [[nb(v * 10), 'cm-virgule'], [nb(v / 10), 'cm-virgule'], [nb(Math.floor(v)) + sep() + String(a % 1000).replace(/0+$/, ''), 'cm-virgule']]), t('milE', { a, r:nb(v) })); },
    () => {
      const e = E(r, 2, 98), d = E(r, 1, 9), c = E(r, 0, 9), n = e + d / 10 + c / 100, res = d >= 5 ? e + 1 : e;
      return Q(t('arrUQ', { n:nb(n) }), nb(res), uniq(nb(res), [[nb(res === e ? e + 1 : e), 'cm-arrondi'], [nb(e + d / 10), 'cm-arrondi'], [nb(Math.round(n * 10) / 10), 'cm-arrondi']]), t('arrUE', { c:d, d:t(d >= 5 ? 'uHaut' : 'uBas'), r:nb(res) })); },
    () => {
      const e = E(r, 1, 9), x = E(r, 1, 8), A = e + x / 10, B = e + (x * 100 + E(r, 10, 99)) / 1000, Cc = e + (x * 10 + E(r, 1, 9)) / 100, l = [A, B, Cc], p = Math.min(...l);
      return Q(t('petitQ'), nb(p), uniq(nb(p), l.filter(v => v !== p).map(v => [nb(v), 'decimal-longueur'])), t('petitE', { p:nb(p) })); }])();

  const alignFaux = (a, b, o) => { // erreur : on aligne les derniers chiffres au lieu des virgules
    const da = (String(a).split('.')[1] || '').length, db = (String(b).split('.')[1] || '').length;
    if(da === db) return o === '+' ? a + b + 1 : a - b - 1;
    const k = 10 ** Math.abs(da - db); return da > db ? (o === '+' ? a + b / k : a - b / k) : (o === '+' ? a / k + b : a / k - b); };
  G['CM2-calcul-decimaux'] = r => CS('CM2-calcul-decimaux', r, [() => {
      const a = E(r, 11, 999) / 10, b = E(r, 101, 999) / 100, s = Math.round((a + b) * 100) / 100;
      return Q(t('calcQ', { a:nb(a), o:'+', b:nb(b) }), nb(s), uniq(nb(s), [[nb(Math.round(alignFaux(a, b, '+') * 1000) / 1000), 'cm-alignement'], [nb(s + 1), 'cm-retenue'], [nb(Math.round((s - 0.1) * 100) / 100), 'cm-retenue']]), t('alignE', { a:nb(a), o:'+', b:nb(b), r:nb(s) })); },
    () => {
      const b = E(r, 11, 499) / 100, a = Math.round((b + E(r, 2, 40) + E(r, 1, 9) / 10) * 10) / 10, s = Math.round((a - b) * 100) / 100;
      return Q(t('calcQ', { a:nb(a), o:'−', b:nb(b) }), nb(s), uniq(nb(s), [[nb(Math.round(alignFaux(a, b, '−') * 1000) / 1000), 'cm-alignement'], [nb(Math.round((s + 0.1) * 100) / 100), 'cm-soustraction'], [nb(Math.round((a + b) * 100) / 100), 'cm-operation']]), t('alignE', { a:nb(a), o:'−', b:nb(b), r:nb(s) })); },
    () => {
      const ai = E(r, 12, 99), a = ai / 10, b = E(r, 3, 9), p = ai * b, res = p / 10;
      return Q(t('calcQ', { a:nb(a), o:'×', b }), nb(res), uniq(nb(res), [[nb(p), 'cm-virgule'], [nb(p / 100), 'cm-virgule'], [nb(Math.round((a + b) * 10) / 10), 'cm-operation']]), t('mulDecE', { ai, b, p, a:nb(a), r:nb(res) })); },
    () => {
      const a = E(r, 101, 9999) / 100, z = E(r, 1, 3), k = 10 ** z, res = Math.round(a * k * 1000) / 1000;
      return Q(t('calcQ', { a:nb(a), o:'×', b:nb(k) }), nb(res), uniq(nb(res), [[nb(a) + '0'.repeat(z), 'cm-zeros'], [nb(Math.round(a * k / 10 * 1000) / 1000), 'cm-zeros'], [nb(Math.round(a * k * 10 * 1000) / 1000), 'cm-zeros']]), t('dix', { a:nb(a), k:nb(k), z, r:nb(res) })); }])();

  G['CM2-division'] = r => CS('CM2-division', r, [() => {
      const d = E(r, 12, 45), q = E(r, 11, 99), rr = E(r, 1, d - 1), n = d * q + rr, qr = (a, b) => t('qr', { q:nb(a), r:nb(b) });
      return Q(t('div2Q', { n:nb(n), d }), qr(q, rr), uniq(qr(q, rr), [[qr(q - 1, rr + d), 'cm-reste-grand'], [qr(q + 1, 0), 'cm-reste-oublie'], [qr(q, d - rr), 'cm-reste-grand']]), t('div2E', { d, q:nb(q), p:nb(d * q), n:nb(n), r:rr })); },
    () => {
      const d = E(r, 3, 9), q = E(r, 102, 999), n = d * q, qr = (a, b) => t('qr', { q:nb(a), r:nb(b) });
      return Q(t('div2Q', { n:nb(n), d }), qr(q, 0), uniq(qr(q, 0), [[qr(q - 1, d), 'cm-reste-grand'], [qr(Math.floor(q / 10), 0), 'cm-zero-quotient'], [qr(q + 10, 0), 'cm-zero-quotient']]), t('div2E', { d, q:nb(q), p:nb(n), n:nb(n), r:0 })); },
    () => {
      const n = C(r, [4, 5, 8, 10]), u = E(r, 3, 24) / 2 + C(r, [0, 0.25]), p = Math.round(n * u * 100) / 100;
      return Q(t('prixQ', { n, p:eu(p) }), eu(u) + ' €', uniq(eu(u) + ' €', [[eu(p * n) + ' €', 'cm-operation'], [eu(p - n) + ' €', 'cm-operation'], [eu(Math.floor(u)) + ' €', 'cm-calcul']]), t('prixE', { n, p:eu(p), r:eu(u) })); }])();

  G['CM2-fractions'] = r => CS('CM2-fractions', r, [() => {
      const b = C(r, [3, 4, 5, 6, 8, 10]), a = E(r, 1, b - 1), u = E(r, 2, 15), n = b * u;
      return Q(t('fqQ', { a, b, n }), nb(a * u), uniq(nb(a * u), [[nb(u), 'cm-fraction-quantite'], [nb(n * a), 'cm-fraction-quantite'], [nb(n - a), 'cm-fraction-quantite']]), t('fqE', { a, b, n, u, r:nb(a * u) })); },
    () => {
      const a = E(r, 1, 9), b = E(r, 1, 9), v = a / 10 + b / 100;
      return Q(t('fdQ', { a, b }), nb(v), uniq(nb(v), [[nb(a + b / 10), 'cm-virgule'], ['0' + sep() + a + '0' + b, 'cm-virgule'], [nb(b / 10 + a / 100), 'cm-virgule']]), t('fdE', { a, b, r:nb(v) })); },
    () => {
      const d = E(r, 5, 12), a = E(r, 1, d - 2), b = E(r, 1, d - a - 1), s = a + b;
      return Q(t('fsQ', { a, b, d }), s + '/' + d, uniq(s + '/' + d, [[s + '/' + (2 * d), 'cm-fraction-somme'], [(a * b) + '/' + d, 'cm-fraction-somme'], [s + '/' + (d + d), 'cm-fraction-somme']]), t('fsE', { a, b, d, s })); },
    () => {
      const d = E(r, 4, 12), a = E(r, 1, d - 1); let b; do{ b = E(r, 1, d + 3); }while(b === a); const g = (a > b ? a : b) + '/' + d;
      return Q(t('fcQ', { a, b, d }), g, [[(a > b ? b : a) + '/' + d, 'cm-fraction-unite']], t('fcE', { g })); }])();

  G['CM2-proportionnalite'] = r => CS('CM2-proportionnalite', r, [() => {
      const a = C(r, [2, 4, 5, 6]), u = C(r, [25, 30, 40, 50, 60]), x = a * u, b = a + C(r, [1, 2, 3, 4]) * (a === 2 ? 1 : 1);
      return Q(t('recQ', { a, x, b }), nb(b * u) + ' g', uniq(nb(b * u) + ' g', [[nb(x + (b - a)) + ' g', 'cm-proportion-additif'], [nb(x + b) + ' g', 'cm-proportion-additif'], [nb(x * b) + ' g', 'cm-operation']]), t('recE', { a, x, u, b, r:nb(b * u) })); },
    () => {
      const a = E(r, 2, 5), k = E(r, 2, 6), b = a * k, x = a * E(r, 2, 9);
      return Q(t('tabQ', { a, x, b }), nb(x * k) + ' €', uniq(nb(x * k) + ' €', [[nb(x + (b - a)) + ' €', 'cm-proportion-additif'], [nb(x * b) + ' €', 'cm-operation'], [nb(x + k) + ' €', 'cm-proportion-additif']]), t('tabE', { a, x, b, k, r:nb(x * k) })); },
    () => {
      const d = E(r, 12, 25), hh = E(r, 2, 5);
      return Q(t('vitQ', { d, h:hh }), nb(d * hh) + ' km', uniq(nb(d * hh) + ' km', [[nb(d + hh) + ' km', 'cm-proportion-additif'], [nb(d * (hh + 1)) + ' km', 'cm-table'], [nb(d) + ' km', 'cm-operation']]), t('vitE', { d, h:hh, r:nb(d * hh) })); }])();

  G['CM2-durees'] = r => CS('CM2-durees', r, [() => {
      const m = E(r, 2, 15), s = E(r, 5, 55), x = m * 60;
      return Q(t('secQ', { m, s }), nb(x + s) + ' s', uniq(nb(x + s) + ' s', [[nb(m * 100 + s) + ' s', 'cm-base60'], [nb(m + s) + ' s', 'cm-base60'], [nb(x) + ' s', 'cm-base60']]), t('secE', { m, s, x, r:nb(x + s) })); },
    () => {
      const j = E(r, 2, 9);
      return Q(t('joursQ', { j }), nb(24 * j) + ' h', uniq(nb(24 * j) + ' h', [[nb(12 * j) + ' h', 'cm-base60'], [nb(60 * j) + ' h', 'cm-base60'], [nb(100 * j) + ' h', 'cm-base60']]), t('joursE', { j, r:nb(24 * j) })); },
    () => {
      const a = E(r, 55, 99), b = E(r, 30, 90), s = a + b, m = Math.floor(s / 60), rr = s % 60, f = (mm, ss) => mm + ' min ' + String(ss).padStart(2, '0') + ' s';
      return Q(t('courseQ', { a, b }), f(m, rr), uniq(f(m, rr), [[f(Math.floor(s / 100), s % 100), 'cm-base60'], [f(m + 1, rr), 'cm-calcul'], [f(m, (rr + 40) % 60), 'cm-base60']]), t('courseE', { a, b, s, m, r:rr })); }])();

  G['CM2-aires'] = r => CS('CM2-aires', r, [() => {
      const L = E(r, 4, 15), l = E(r, 2, L - 1);
      return Q(t('aireRQ', { L, l }), (L * l) + ' cm²', uniq((L * l) + ' cm²', [[2 * (L + l) + ' cm²', 'cm-perimetre-aire'], [(L + l) + ' cm²', 'cm-perimetre-aire'], [(L * l) + ' cm', 'cm-unite-aire']]), t('aireRE', { L, l, a:L * l, p:2 * (L + l) })); },
    () => {
      const c = E(r, 3, 12);
      return Q(t('aireCQ', { c }), (c * c) + ' m²', uniq((c * c) + ' m²', [[(4 * c) + ' m²', 'cm-perimetre-aire'], [(2 * c) + ' m²', 'cm-perimetre-aire'], [(c * c) + ' m', 'cm-unite-aire']]), t('aireCE', { c, a:c * c })); },
    () => {
      const a = E(r, 4, 9), b = E(r, 2, 5), c = E(r, 2, 5), d = E(r, 2, 4), x = a * b, y = c * d;
      return Q(t('aireLQ', { a, b, c, d }), (x + y) + ' m²', uniq((x + y) + ' m²', [[(a + c) * (b + d) + ' m²', 'cm-aire-decoupage'], [2 * (a + b + c + d) + ' m²', 'cm-perimetre-aire'], [(x * y) + ' m²', 'cm-aire-decoupage']]), t('aireLE', { a, b, c, d, x, y, r:x + y })); }])();

  const UNI = [['km', 'm', 1000], ['m', 'cm', 100], ['kg', 'g', 1000], ['L', 'cL', 100], ['t', 'kg', 1000]];
  G['CM2-mesures'] = r => CS('CM2-mesures', r, [() => {
      const [u1, u2, k] = C(r, UNI), v = E(r, 11, 99) / 10, res = Math.round(v * k * 1000) / 1000;
      return Q(t('convQ', { v:nb(v), u1, u2 }), nb(res), uniq(nb(res), [[nb(res / 10), 'cm-conversion'], [nb(res * 10), 'cm-conversion'], [nb(v) + '0', 'cm-zeros']]), t('convE', { v:nb(v), u1, u2, k:nb(k), r:nb(res) })); },
    () => {
      const [u2, u1, k] = C(r, UNI), v = E(r, 15, 950) * (k === 100 ? 1 : 10), res = v / k;
      return Q(t('convQ', { v:nb(v), u1, u2 }), nb(res), uniq(nb(res), [[nb(v * k), 'cm-conversion'], [nb(res * 10), 'cm-conversion'], [nb(res / 10), 'cm-conversion']]), t('convInvE', { v:nb(v), u1, u2, k:nb(k), r:nb(res) })); }])();

  const FIG = [['carre', 4], ['rect', 2], ['equi', 3], ['iso', 1], ['losange', 2]];
  G['CM2-angles'] = r => CS('CM2-angles', r, [() => {
      const x = C(r, [E(r, 15, 85), 90, E(r, 95, 170)]), c = x < 90 ? 'aigu' : x === 90 ? 'droit' : 'obtus';
      return Q(t('angleQ', { x }), t(c), ['aigu', 'droit', 'obtus'].filter(k => k !== c).map(k => [t(k), 'cm-angle']), t('angleE', { x, c:t(c) })); },
    () => {
      const [f, n] = C(r, FIG);
      return Q(t('axesQ', { f:t(f) }), String(n), uniq(n, [[n === 4 ? 2 : 4, 'cm-symetrie'], [n === 2 ? 0 : 2, 'cm-symetrie'], [n + 1, 'cm-symetrie']]), t('axesE', { f:t(f), n })); },
    r2 => M.primaire.geo(r)])();

  G['CM2-probabilites'] = r => CS('CM2-probabilites', r, [() => {
      const rr = E(r, 2, 9), b = E(r, 2, 9);
      return Q(t('urneQ', { r:rr, b }), t('imp'), [[t('poss'), 'cm-probabilite'], [t('cert'), 'cm-probabilite']], t('urneE')); },
    () => {
      const rr = E(r, 2, 12); let b; do{ b = E(r, 2, 12); }while(b === rr); const g = rr > b ? t('rouge') : t('bleu');
      return Q(t('plusProbQ', { r:rr, b }), g, [[rr > b ? t('bleu') : t('rouge'), 'cm-probabilite'], [t('autant'), 'cm-probabilite']], t('plusProbE', { r:rr, b, g })); },
    () => {
      const pair = r() < 0.4, x = pair ? t('pair') : String(E(r, 1, 6)), k = pair ? 3 : 1, c = pair ? t('chances', { k:3, n:6 }) : t('chance', { n:6 });
      return Q(t('deQ', { x }), c, uniq(c, [[t('chance', { n:pair ? 2 : 1 }), 'cm-probabilite'], [t('chance', { n:pair ? 3 : 2 }), 'cm-probabilite'], [t('chances', { k:6, n:6 }), 'cm-probabilite']]), t('deE', { x, k, c })); }])();

  G['CM2-algebre'] = r => CS('CM2-algebre', r, [() => {
      const plus = r() < 0.5, a = E(r, 12, 250), x = E(r, 15, 400), b = plus ? x + a : x * C(r, [2, 3, 4, 5]), aa = plus ? a : b / x;
      const o = plus ? '+' : '×', oi = plus ? '−' : '÷', res = x;
      return Q(t('cacheQ', { o, a:nb(aa), b:nb(b) }), nb(res), uniq(nb(res), [[nb(plus ? b + aa : b * aa), 'cm-nombre-cache'], [nb(plus ? res + 10 : res + aa), 'cm-calcul'], [nb(b), 'cm-nombre-cache']]), t('cacheE', { o, oi, a:nb(aa), b:nb(b), r:nb(res) })); },
    () => {
      const add = r() < 0.6, d = add ? E(r, 3, 25) : C(r, [2, 3]), u0 = E(r, 1, 30), l = [u0]; for(let i = 1; i < 4; i++) l.push(add ? l[i - 1] + d : l[i - 1] * d);
      const res = add ? l[3] + d : l[3] * d, f = add ? t('ajout', { k:d }) : t('fois', { k:d }), g = (add ? '+ ' : '× ') + d;
      return Q(t('suiteQ', { l:l.map(nb).join(', ') }), nb(res), uniq(nb(res), [[nb(add ? l[3] + d + 1 : l[3] + d), 'cm-suite'], [nb(add ? l[3] * 2 : l[3] + l[2]), 'cm-suite'], [nb(l[3] + 1), 'cm-suite']]), t('suiteE', { f, der:nb(l[3]), g, r:nb(res) })); },
    () => {
      const n = E(r, 6, 40), res = 3 * n + 1;
      return Q(t('allumQ', { n }), nb(res), uniq(nb(res), [[nb(4 * n), 'cm-suite'], [nb(3 * n), 'cm-suite'], [nb(10 + n - 3), 'cm-suite']]), t('allumE', { n, n1:n - 1, r:nb(res) })); }])();

  const erreurs = {
    'cm-arrondi':L6(err('Pour arrondir, on regarde le chiffre juste à droite du rang voulu : moins de 5, on garde ; 5 ou plus, on monte.', 'Ton arrondi a pris le mauvais escalier !', 'L’arrondi est allé chercher le mauvais voisin.'),
      err('To round, look at the digit just to the right of the place you want: less than 5, keep; 5 or more, go up.', 'Your rounding took the wrong staircase!', 'The rounding went to the wrong neighbour.'),
      err('Para redondear, se mira la cifra justo a la derecha del orden pedido: menos de 5, se queda; 5 o más, se sube.', '¡Tu redondeo tomó la escalera equivocada!', 'El redondeo fue a buscar al vecino equivocado.'),
      err('Zum Runden schaut man auf die Ziffer direkt rechts von der gewünschten Stelle: unter 5 abrunden, ab 5 aufrunden.', 'Deine Rundung hat die falsche Treppe genommen!', 'Die Rundung hat beim falschen Nachbarn geklingelt.'),
      err('Per arrotondare si guarda la cifra subito a destra della posizione voluta: meno di 5 si tiene, 5 o più si sale.', 'Il tuo arrotondamento ha preso la scala sbagliata!', 'L’arrotondamento è andato dal vicino sbagliato.'),
      err('Para arredondar, olha-se para o algarismo logo à direita da ordem pedida: menos de 5, fica; 5 ou mais, sobe.', 'O teu arredondamento apanhou a escada errada!', 'O arredondamento foi ter com o vizinho errado.')),
    'cm-alignement':L6(err('Pour additionner ou soustraire des décimaux, on aligne les virgules, pas les derniers chiffres. On complète avec des zéros.', 'Tes virgules ne se sont pas mises en rang !', 'Les dixièmes se sont assis à la place des centièmes.'),
      err('To add or subtract decimals, line up the decimal points, not the last digits. Fill in with zeros.', 'Your decimal points did not line up!', 'The tenths sat in the hundredths’ seats.'),
      err('Para sumar o restar decimales, se alinean las comas, no las últimas cifras. Se completa con ceros.', '¡Tus comas no se pusieron en fila!', 'Las décimas se sentaron en el sitio de las centésimas.'),
      err('Beim Addieren oder Subtrahieren von Dezimalzahlen stehen die Kommas untereinander, nicht die letzten Ziffern. Mit Nullen auffüllen.', 'Deine Kommas stehen nicht in einer Reihe!', 'Die Zehntel sitzen auf den Plätzen der Hundertstel.'),
      err('Per sommare o sottrarre decimali si allineano le virgole, non le ultime cifre. Si completa con zeri.', 'Le virgole non si sono messe in fila!', 'I decimi si sono seduti al posto dei centesimi.'),
      err('Para somar ou subtrair decimais, alinham-se as vírgulas, não os últimos algarismos. Completa-se com zeros.', 'As tuas vírgulas não se puseram em fila!', 'As décimas sentaram-se no lugar das centésimas.')),
    'cm-zero-quotient':L6(err('Dans une division posée, quand on ne peut pas diviser, on écrit 0 au quotient avant d’abaisser le chiffre suivant.', 'Un zéro a disparu du quotient !', 'Le quotient a perdu une marche.'),
      err('In long division, when the divisor does not fit, write 0 in the quotient before bringing down the next digit.', 'A zero vanished from the quotient!', 'The quotient lost a step.'),
      err('En la división, cuando no cabe, se escribe 0 en el cociente antes de bajar la cifra siguiente.', '¡Un cero desapareció del cociente!', 'El cociente perdió un escalón.'),
      err('Wenn der Teiler nicht hineinpasst, schreibt man beim schriftlichen Dividieren eine 0 in den Quotienten, bevor man die nächste Ziffer herunterholt.', 'Eine Null ist aus dem Quotienten verschwunden!', 'Dem Quotienten fehlt eine Stufe.'),
      err('Nella divisione in colonna, quando il divisore non ci sta, si scrive 0 nel quoziente prima di abbassare la cifra successiva.', 'Uno zero è sparito dal quoziente!', 'Il quoziente ha perso un gradino.'),
      err('Na divisão, quando não cabe, escreve-se 0 no quociente antes de baixar o algarismo seguinte.', 'Um zero desapareceu do quociente!', 'O quociente perdeu um degrau.')),
    'cm-fraction-quantite':L6(err('Les a/b d’une quantité : on partage en b parts égales (÷ b), puis on en prend a (× a).', 'Tu as coupé le gâteau mais oublié de servir les parts !', 'La fraction est restée à moitié calculée.'),
      err('a/b of a quantity: share into b equal parts (÷ b), then take a of them (× a).', 'You cut the cake but forgot to serve the slices!', 'The fraction was left half-worked out.'),
      err('Los a/b de una cantidad: se reparte en b partes iguales (÷ b) y se toman a (× a).', '¡Cortaste la tarta pero olvidaste servir los trozos!', 'La fracción se quedó a medio calcular.'),
      err('a/b einer Menge: in b gleiche Teile teilen (: b), dann a davon nehmen (× a).', 'Du hast den Kuchen geschnitten, aber die Stücke nicht verteilt!', 'Der Bruch ist halb ausgerechnet stehen geblieben.'),
      err('I a/b di una quantità: si divide in b parti uguali (: b), poi se ne prendono a (× a).', 'Hai tagliato la torta ma ti sei scordato di servire le fette!', 'La frazione è rimasta calcolata a metà.'),
      err('Os a/b de uma quantidade: divide-se em b partes iguais (: b) e tiram-se a (× a).', 'Cortaste o bolo, mas esqueceste de servir as fatias!', 'A fração ficou meio calculada.')),
    'cm-fraction-somme':L6(err('Avec le même dénominateur, on additionne seulement les numérateurs : la taille des parts ne change pas.', 'Les parts ont rétréci en route !', 'On n’additionne pas les dénominateurs : les tranches restent les mêmes.'),
      err('With the same denominator, add only the numerators: the size of the parts does not change.', 'The slices shrank on the way!', 'Do not add the denominators: the slices stay the same.'),
      err('Con el mismo denominador, solo se suman los numeradores: el tamaño de las partes no cambia.', '¡Las porciones encogieron por el camino!', 'Los denominadores no se suman: las porciones son las mismas.'),
      err('Bei gleichem Nenner addiert man nur die Zähler: Die Größe der Teile bleibt gleich.', 'Die Stücke sind unterwegs geschrumpft!', 'Nenner werden nicht addiert: Die Stücke bleiben gleich groß.'),
      err('Con lo stesso denominatore si sommano solo i numeratori: la grandezza delle parti non cambia.', 'Le fette si sono ristrette per strada!', 'I denominatori non si sommano: le fette restano uguali.'),
      err('Com o mesmo denominador, somam-se só os numeradores: o tamanho das partes não muda.', 'As fatias encolheram pelo caminho!', 'Os denominadores não se somam: as fatias ficam iguais.')),
    'cm-proportion-additif':L6(err('Dans une situation de proportionnalité, on multiplie (ou on divise) les deux grandeurs par le même nombre ; on n’ajoute pas la même quantité.', 'Tu as ajouté une pincée au lieu de multiplier la recette !', 'Plus d’invités, mais la recette n’a grossi que d’une cuillère.'),
      err('In a proportional situation, multiply (or divide) both quantities by the same number; do not add the same amount.', 'You added a pinch instead of multiplying the recipe!', 'More guests, but the recipe grew by only a spoonful.'),
      err('En proporcionalidad, se multiplican (o dividen) las dos magnitudes por el mismo número; no se suma la misma cantidad.', '¡Añadiste una pizca en vez de multiplicar la receta!', 'Más invitados, pero la receta solo creció una cucharada.'),
      err('Bei proportionalen Zuordnungen multipliziert (oder dividiert) man beide Größen mit derselben Zahl; man addiert nicht dieselbe Menge.', 'Du hast eine Prise dazugetan, statt das Rezept zu vervielfachen!', 'Mehr Gäste, aber das Rezept ist nur um einen Löffel gewachsen.'),
      err('In una situazione di proporzionalità si moltiplicano (o dividono) le due grandezze per lo stesso numero; non si aggiunge la stessa quantità.', 'Hai aggiunto un pizzico invece di moltiplicare la ricetta!', 'Più invitati, ma la ricetta è cresciuta di un cucchiaio.'),
      err('Numa situação de proporcionalidade, multiplicam-se (ou dividem-se) as duas grandezas pelo mesmo número; não se soma a mesma quantidade.', 'Juntaste uma pitada em vez de multiplicar a receita!', 'Mais convidados, mas a receita só cresceu uma colher.')),
    'cm-unite-aire':L6(err('Une aire s’exprime en unités carrées : cm², m², km². Une longueur, en cm, m, km.', 'Ton aire a perdu son petit ² !', 'Sans le ², c’est une ficelle, pas une surface.'),
      err('An area is given in square units: cm², m², km². A length in cm, m, km.', 'Your area lost its little ²!', 'Without the ², it is a piece of string, not a surface.'),
      err('Un área se expresa en unidades cuadradas: cm², m², km². Una longitud, en cm, m, km.', '¡Tu área perdió su pequeño ²!', 'Sin el ², es un cordel, no una superficie.'),
      err('Ein Flächeninhalt wird in Quadrateinheiten angegeben: cm², m², km². Eine Länge in cm, m, km.', 'Deiner Fläche ist das kleine ² abhandengekommen!', 'Ohne ² ist es eine Schnur, keine Fläche.'),
      err('Un’area si esprime in unità quadrate: cm², m², km². Una lunghezza in cm, m, km.', 'La tua area ha perso il suo piccolo ²!', 'Senza il ², è uno spago, non una superficie.'),
      err('Uma área exprime-se em unidades quadradas: cm², m², km². Um comprimento, em cm, m, km.', 'A tua área perdeu o seu pequeno ²!', 'Sem o ², é um cordel, não uma superfície.')),
    'cm-aire-decoupage':L6(err('Pour une figure en L, on la découpe en deux rectangles, on calcule chaque aire, puis on additionne.', 'Tu as dessiné un grand rectangle qui n’existe pas !', 'Les deux morceaux de la pièce se sont mal recollés.'),
      err('For an L-shape, cut it into two rectangles, find each area, then add them.', 'You drew a big rectangle that does not exist!', 'The two pieces of the room were stuck back wrongly.'),
      err('Para una figura en L, se divide en dos rectángulos, se calcula cada área y se suman.', '¡Dibujaste un gran rectángulo que no existe!', 'Los dos trozos de la habitación se pegaron mal.'),
      err('Eine L-Figur in zwei Rechtecke zerlegen, jede Fläche berechnen und dann addieren.', 'Du hast ein großes Rechteck gezeichnet, das es nicht gibt!', 'Die beiden Raumteile wurden falsch zusammengeklebt.'),
      err('Una figura a L si divide in due rettangoli, si calcola ogni area e poi si sommano.', 'Hai disegnato un grande rettangolo che non esiste!', 'I due pezzi della stanza sono stati riattaccati male.'),
      err('Para uma figura em L, divide-se em dois retângulos, calcula-se cada área e somam-se.', 'Desenhaste um grande retângulo que não existe!', 'Os dois pedaços da sala foram mal colados.')),
    'cm-angle':L6(err('Repère : angle droit = 90° (le coin d’une feuille). Plus fermé : aigu. Plus ouvert : obtus.', 'Ton angle s’est trompé d’ouverture !', 'Compare avec le coin d’une feuille : c’est plus fermé ou plus ouvert ?'),
      err('Benchmark: right angle = 90° (the corner of a sheet of paper). Narrower: acute. Wider: obtuse.', 'Your angle opened the wrong amount!', 'Compare with the corner of a sheet: narrower or wider?'),
      err('Referencia: ángulo recto = 90° (la esquina de una hoja). Más cerrado: agudo. Más abierto: obtuso.', '¡Tu ángulo se equivocó de apertura!', 'Compara con la esquina de una hoja: ¿más cerrado o más abierto?'),
      err('Merkhilfe: rechter Winkel = 90° (die Ecke eines Blatts). Enger: spitz. Weiter: stumpf.', 'Dein Winkel hat sich falsch geöffnet!', 'Vergleiche mit der Ecke eines Blatts: enger oder weiter?'),
      err('Riferimento: angolo retto = 90° (l’angolo di un foglio). Più chiuso: acuto. Più aperto: ottuso.', 'Il tuo angolo ha sbagliato apertura!', 'Confronta con l’angolo di un foglio: più chiuso o più aperto?'),
      err('Referência: ângulo reto = 90° (o canto de uma folha). Mais fechado: agudo. Mais aberto: obtuso.', 'O teu ângulo enganou-se na abertura!', 'Compara com o canto de uma folha: mais fechado ou mais aberto?')),
    'cm-symetrie':L6(err('Pour trouver les axes, imagine qu’on plie la figure : les deux moitiés doivent se superposer exactement. Les diagonales d’un rectangle non carré ne sont pas des axes.', 'Ce pliage a fait un pli de travers !', 'Compte encore les plis qui marchent vraiment.'),
      err('To find the lines, imagine folding the shape: both halves must match exactly. The diagonals of a non-square rectangle are not lines of symmetry.', 'That fold came out crooked!', 'Count again the folds that really work.'),
      err('Para encontrar los ejes, imagina que doblas la figura: las dos mitades deben coincidir exactamente. Las diagonales de un rectángulo no cuadrado no son ejes.', '¡Ese doblez salió torcido!', 'Vuelve a contar los dobleces que funcionan de verdad.'),
      err('Stell dir vor, du faltest die Figur: Beide Hälften müssen genau aufeinanderpassen. Die Diagonalen eines Rechtecks, das kein Quadrat ist, sind keine Achsen.', 'Diese Faltung ist schief geworden!', 'Zähle nochmal die Faltungen, die wirklich passen.'),
      err('Per trovare gli assi, immagina di piegare la figura: le due metà devono sovrapporsi esattamente. Le diagonali di un rettangolo non quadrato non sono assi.', 'Quella piega è venuta storta!', 'Riconta le pieghe che funzionano davvero.'),
      err('Para encontrar os eixos, imagina que dobras a figura: as duas metades têm de coincidir exatamente. As diagonais de um retângulo não quadrado não são eixos.', 'Essa dobra saiu torta!', 'Conta outra vez as dobras que funcionam mesmo.')),
    'cm-probabilite':L6(err('Impossible : cela ne peut jamais arriver. Certain : cela arrive à coup sûr. Possible : cela peut arriver ou non. Plus il y a de cas favorables, plus c’est probable.', 'Le hasard n’a pas joué à ce jeu-là !', 'Compte les cas favorables avant de parier.'),
      err('Impossible: it can never happen. Certain: it is sure to happen. Possible: it may or may not happen. The more favourable cases, the more likely.', 'Chance did not play that game!', 'Count the favourable cases before you bet.'),
      err('Imposible: no puede ocurrir nunca. Seguro: ocurre con certeza. Posible: puede ocurrir o no. Cuantos más casos favorables, más probable.', '¡El azar no jugaba a ese juego!', 'Cuenta los casos favorables antes de apostar.'),
      err('Unmöglich: Es kann nie passieren. Sicher: Es passiert bestimmt. Möglich: Es kann passieren oder nicht. Je mehr günstige Fälle, desto wahrscheinlicher.', 'Der Zufall hat bei diesem Spiel nicht mitgemacht!', 'Zähl die günstigen Fälle, bevor du wettest.'),
      err('Impossibile: non può mai succedere. Certo: succede di sicuro. Possibile: può succedere o no. Più casi favorevoli, più è probabile.', 'Il caso non ha giocato a quel gioco!', 'Conta i casi favorevoli prima di scommettere.'),
      err('Impossível: nunca pode acontecer. Certo: acontece de certeza. Possível: pode acontecer ou não. Quantos mais casos favoráveis, mais provável.', 'O acaso não jogou a esse jogo!', 'Conta os casos favoráveis antes de apostar.')),
    'cm-nombre-cache':L6(err('Pour trouver le nombre caché, on fait l’opération inverse : l’inverse de + est −, l’inverse de × est ÷. On vérifie en remplaçant.', 'Tu as fait le chemin dans le mauvais sens !', 'Le nombre caché s’est caché encore plus loin.'),
      err('To find the missing number, use the inverse operation: the inverse of + is −, the inverse of × is ÷. Check by putting it back.', 'You walked the path the wrong way!', 'The missing number hid even further away.'),
      err('Para encontrar el número escondido, se hace la operación inversa: la inversa de + es −, la de × es ÷. Se comprueba sustituyendo.', '¡Recorriste el camino al revés!', 'El número escondido se escondió todavía más lejos.'),
      err('Die fehlende Zahl findet man mit der Umkehraufgabe: Die Umkehrung von + ist −, die von × ist :. Zur Probe einsetzen.', 'Du bist den Weg falsch herum gegangen!', 'Die fehlende Zahl hat sich noch weiter versteckt.'),
      err('Per trovare il numero nascosto si fa l’operazione inversa: l’inversa di + è −, quella di × è :. Si verifica sostituendo.', 'Hai fatto la strada al contrario!', 'Il numero nascosto si è nascosto ancora più lontano.'),
      err('Para descobrir o número escondido, faz-se a operação inversa: a inversa de + é −, a de × é :. Verifica-se substituindo.', 'Fizeste o caminho ao contrário!', 'O número escondido escondeu-se ainda mais longe.')),
    'cm-suite':L6(err('Cherche la règle qui fait passer d’un terme au suivant (on ajoute toujours le même nombre ? on multiplie ?) et vérifie-la sur tous les termes.', 'Ta règle marche pour un pas, pas pour toute la suite !', 'La suite avait un rythme, ta réponse a changé de musique.'),
      err('Look for the rule that takes you from one term to the next (always adding the same number? multiplying?) and check it on every term.', 'Your rule works for one step, not the whole sequence!', 'The sequence had a rhythm, your answer changed the tune.'),
      err('Busca la regla que lleva de un término al siguiente (¿se suma siempre lo mismo? ¿se multiplica?) y compruébala en todos.', '¡Tu regla funciona para un paso, no para toda la serie!', 'La serie tenía un ritmo y tu respuesta cambió de música.'),
      err('Suche die Regel von einem Glied zum nächsten (immer dieselbe Zahl addieren? multiplizieren?) und prüfe sie an allen Gliedern.', 'Deine Regel passt für einen Schritt, nicht für die ganze Folge!', 'Die Folge hatte einen Rhythmus, deine Antwort hat die Musik gewechselt.'),
      err('Cerca la regola che fa passare da un termine al successivo (si aggiunge sempre lo stesso numero? si moltiplica?) e verificala su tutti.', 'La tua regola funziona per un passo, non per tutta la successione!', 'La successione aveva un ritmo, la tua risposta ha cambiato musica.'),
      err('Procura a regra que passa de um termo ao seguinte (soma-se sempre o mesmo? multiplica-se?) e verifica-a em todos.', 'A tua regra funciona para um passo, não para a sequência toda!', 'A sequência tinha um ritmo, a tua resposta mudou de música.'))
  };

  const chapitres = {
    CM2:[
      ['CM2-grands-nombres', 'Nombres', 'Les grands nombres jusqu’au milliard', 'Large numbers up to a billion', 'Los números grandes hasta mil millones', 'Große Zahlen bis zur Milliarde', 'I grandi numeri fino al miliardo', 'Os números grandes até mil milhões'],
      ['CM2-decimaux', 'Nombres', 'Les décimaux jusqu’aux millièmes : écrire, comparer, arrondir', 'Decimals to thousandths: writing, comparing, rounding', 'Los decimales hasta las milésimas: escribir, comparar, redondear', 'Dezimalzahlen bis zu Tausendsteln: schreiben, vergleichen, runden', 'I decimali fino ai millesimi: scrivere, confrontare, arrotondare', 'Os decimais até às milésimas: escrever, comparar, arredondar'],
      ['CM2-calcul-decimaux', 'Calcul', 'Calculer avec les nombres décimaux', 'Calculating with decimals', 'Calcular con números decimales', 'Rechnen mit Dezimalzahlen', 'Calcolare con i numeri decimali', 'Calcular com números decimais'],
      ['CM2-division', 'Calcul', 'La division posée et les partages', 'Long division and sharing', 'La división en columna y los repartos', 'Schriftliche Division und Verteilen', 'La divisione in colonna e le ripartizioni', 'A divisão em coluna e as partilhas'],
      ['CM2-fractions', 'Nombres', 'Fractions : d’une quantité, décimales, sommes, comparaisons', 'Fractions: of a quantity, decimal, sums, comparisons', 'Fracciones: de una cantidad, decimales, sumas, comparaciones', 'Brüche: von einer Menge, Dezimalbrüche, Summen, Vergleiche', 'Frazioni: di una quantità, decimali, somme, confronti', 'Frações: de uma quantidade, decimais, somas, comparações'],
      ['CM2-proportionnalite', 'Proportionnalité', 'La proportionnalité : recettes, prix, vitesses', 'Proportionality: recipes, prices, speeds', 'La proporcionalidad: recetas, precios, velocidades', 'Proportionalität: Rezepte, Preise, Geschwindigkeiten', 'La proporzionalità: ricette, prezzi, velocità', 'A proporcionalidade: receitas, preços, velocidades'],
      ['CM2-durees', 'Grandeurs', 'Durées : heures, minutes, secondes, jours', 'Durations: hours, minutes, seconds, days', 'Duraciones: horas, minutos, segundos, días', 'Zeitspannen: Stunden, Minuten, Sekunden, Tage', 'Durate: ore, minuti, secondi, giorni', 'Durações: horas, minutos, segundos, dias'],
      ['CM2-aires', 'Grandeurs', 'Les aires : rectangle, carré, figures composées', 'Areas: rectangle, square, compound shapes', 'Las áreas: rectángulo, cuadrado, figuras compuestas', 'Flächeninhalte: Rechteck, Quadrat, zusammengesetzte Figuren', 'Le aree: rettangolo, quadrato, figure composte', 'As áreas: retângulo, quadrado, figuras compostas'],
      ['CM2-mesures', 'Grandeurs', 'Conversions de longueurs, masses et contenances', 'Converting lengths, masses and capacities', 'Conversiones de longitudes, masas y capacidades', 'Längen, Massen und Hohlmaße umrechnen', 'Conversioni di lunghezze, masse e capacità', 'Conversões de comprimentos, massas e capacidades'],
      ['CM2-angles', 'Géométrie', 'Angles, symétrie et figures', 'Angles, symmetry and shapes', 'Ángulos, simetría y figuras', 'Winkel, Symmetrie und Figuren', 'Angoli, simmetria e figure', 'Ângulos, simetria e figuras'],
      ['CM2-probabilites', 'Probabilités', 'Premières probabilités', 'First steps in probability', 'Primeras probabilidades', 'Erste Wahrscheinlichkeiten', 'Prime probabilità', 'Primeiras probabilidades'],
      ['CM2-algebre', 'Algèbre', 'Nombre caché, suites et motifs (pensée algébrique)', 'Missing numbers, sequences and patterns (early algebra)', 'Número escondido, series y patrones (pensamiento algebraico)', 'Fehlende Zahl, Folgen und Muster (algebraisches Denken)', 'Numero nascosto, successioni e schemi (pensiero algebrico)', 'Número escondido, sequências e padrões (pensamento algébrico)']]
  };
  M.ajouter({ G, erreurs, chapitres });
})();
