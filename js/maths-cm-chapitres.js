// Ami des mots — v13.20 : CHAPITRES CIBLÉS de maths en CM1 et en CM2 (un type d’exercice = un chapitre), comme en 6e.
// Chaque chapitre ciblé impose un seul type d’exercice de son chapitre d’origine (MATHS.FORCE_CM, voir maths-primaire-cm1.js) :
// même correction calculée, mêmes vannes par erreur classique, 6 langues, et la fiche de cours du chapitre d’origine.
(function(){
  'use strict';
  const M = window.MATHS, C = window.AMI_COURS; if(!M || !M.ajouter || !M.G || !M.choixCM) return;
  M.FORCE_CM = M.FORCE_CM || {};
  // [chapitre d’origine, type, id, fr, en, es, de, it, pt]
  const L = {
    CM1:[
      ['CM1-entiers', 0, 'CM1-x-rangs', 'Le chiffre des unités, dizaines, centaines, milliers…', 'The ones, tens, hundreds, thousands digit…', 'La cifra de las unidades, decenas, centenas, millares…', 'Die Einer-, Zehner-, Hunderter-, Tausenderziffer…', 'La cifra delle unità, decine, centinaia, migliaia…', 'O algarismo das unidades, dezenas, centenas, milhares…'],
      ['CM1-entiers', 1, 'CM1-x-nombre-de', 'Combien de centaines en tout ?', 'How many hundreds altogether?', '¿Cuántas centenas en total?', 'Wie viele Hunderter insgesamt?', 'Quante centinaia in tutto?', 'Quantas centenas ao todo?'],
      ['CM1-entiers', 2, 'CM1-x-comparer', 'Comparer les grands nombres', 'Comparing large numbers', 'Comparar números grandes', 'Große Zahlen vergleichen', 'Confrontare i grandi numeri', 'Comparar números grandes'],
      ['CM1-entiers', 3, 'CM1-x-suivant', 'Le nombre suivant (passer le millier)', 'The next number (crossing the thousand)', 'El número siguiente (pasar el millar)', 'Die nächste Zahl (über den Tausender)', 'Il numero successivo (superare il migliaio)', 'O número seguinte (passar o milhar)'],
      ['CM1-addsous', 0, 'CM1-x-addition', 'L’addition posée (avec retenues)', 'Column addition (with carrying)', 'La suma en columna (con llevadas)', 'Schriftliche Addition (mit Übertrag)', 'L’addizione in colonna (con riporti)', 'A adição em coluna (com transporte)'],
      ['CM1-addsous', 1, 'CM1-x-soustraction', 'La soustraction posée', 'Column subtraction', 'La resta en columna', 'Schriftliche Subtraktion', 'La sottrazione in colonna', 'A subtração em coluna'],
      ['CM1-addsous', 2, 'CM1-x-pb-addsous', 'Problèmes : ajouter puis enlever', 'Problems: add then take away', 'Problemas: sumar y luego quitar', 'Sachaufgaben: dazu und dann weg', 'Problemi: aggiungere e poi togliere', 'Problemas: juntar e depois tirar'],
      ['CM1-multiplication', 0, 'CM1-x-tables', 'Les tables de multiplication (6 à 9)', 'Times tables (6 to 9)', 'Las tablas de multiplicar (6 a 9)', 'Das Einmaleins (6 bis 9)', 'Le tabelline (da 6 a 9)', 'A tabuada (6 a 9)'],
      ['CM1-multiplication', 1, 'CM1-x-fois-10', 'Multiplier par 10, 100, 1 000', 'Multiplying by 10, 100, 1,000', 'Multiplicar por 10, 100, 1 000', 'Mit 10, 100, 1 000 multiplizieren', 'Moltiplicare per 10, 100, 1 000', 'Multiplicar por 10, 100, 1 000'],
      ['CM1-multiplication', 2, 'CM1-x-mult-1-chiffre', 'Multiplication posée par un chiffre', 'Long multiplication by one digit', 'Multiplicación en columna por una cifra', 'Schriftliche Multiplikation mit einer Ziffer', 'Moltiplicazione in colonna per una cifra', 'Multiplicação em coluna por um algarismo'],
      ['CM1-multiplication', 3, 'CM1-x-mult-2-chiffres', 'Multiplication posée à deux chiffres', 'Long multiplication by two digits', 'Multiplicación en columna por dos cifras', 'Schriftliche Multiplikation mit zwei Ziffern', 'Moltiplicazione in colonna per due cifre', 'Multiplicação em coluna por dois algarismos'],
      ['CM1-division', 0, 'CM1-x-quotient-reste', 'Division : quotient et reste', 'Division: quotient and remainder', 'División: cociente y resto', 'Division: Quotient und Rest', 'Divisione: quoziente e resto', 'Divisão: quociente e resto'],
      ['CM1-division', 1, 'CM1-x-partager', 'Partager en parts égales', 'Sharing equally', 'Repartir en partes iguales', 'Gerecht verteilen', 'Dividere in parti uguali', 'Repartir em partes iguais'],
      ['CM1-division', 2, 'CM1-x-boites', 'Combien de boîtes ? (le reste compte)', 'How many boxes? (the remainder counts)', '¿Cuántas cajas? (el resto cuenta)', 'Wie viele Schachteln? (der Rest zählt)', 'Quante scatole? (il resto conta)', 'Quantas caixas? (o resto conta)'],
      ['CM1-calcul-mental', 0, 'CM1-x-doubles', 'Calcul mental : les doubles', 'Mental maths: doubles', 'Cálculo mental: los dobles', 'Kopfrechnen: Verdoppeln', 'Calcolo mentale: i doppi', 'Cálculo mental: os dobros'],
      ['CM1-calcul-mental', 1, 'CM1-x-moities', 'Calcul mental : les moitiés', 'Mental maths: halves', 'Cálculo mental: las mitades', 'Kopfrechnen: Halbieren', 'Calcolo mentale: le metà', 'Cálculo mental: as metades'],
      ['CM1-calcul-mental', 2, 'CM1-x-complements', 'Calcul mental : compléments à 1 000', 'Mental maths: number bonds to 1,000', 'Cálculo mental: complementos a 1 000', 'Kopfrechnen: Ergänzen bis 1 000', 'Calcolo mentale: complementi a 1 000', 'Cálculo mental: complementos para 1 000'],
      ['CM1-calcul-mental', 3, 'CM1-x-fois-5', 'Calcul mental : multiplier par 5', 'Mental maths: multiplying by 5', 'Cálculo mental: multiplicar por 5', 'Kopfrechnen: mal 5', 'Calcolo mentale: moltiplicare per 5', 'Cálculo mental: multiplicar por 5'],
      ['CM1-fractions', 0, 'CM1-x-fraction-partage', 'Écrire une fraction (parts d’un tout)', 'Writing a fraction (parts of a whole)', 'Escribir una fracción (partes de un todo)', 'Einen Bruch schreiben (Teile eines Ganzen)', 'Scrivere una frazione (parti di un intero)', 'Escrever uma fração (partes de um todo)'],
      ['CM1-fractions', 1, 'CM1-x-fraction-et-1', 'Une fraction plus petite, égale ou plus grande que 1', 'A fraction smaller than, equal to or greater than 1', 'Una fracción menor, igual o mayor que 1', 'Ein Bruch kleiner, gleich oder größer als 1', 'Una frazione minore, uguale o maggiore di 1', 'Uma fração menor, igual ou maior do que 1'],
      ['CM1-fractions', 2, 'CM1-x-fraction-entier', 'Décomposer une fraction : 1 + …', 'Splitting a fraction: 1 + …', 'Descomponer una fracción: 1 + …', 'Einen Bruch zerlegen: 1 + …', 'Scomporre una frazione: 1 + …', 'Decompor uma fração: 1 + …'],
      ['CM1-decimaux', 0, 'CM1-x-fraction-decimale', 'Des fractions décimales aux nombres à virgule', 'From decimal fractions to decimals', 'De las fracciones decimales a los números decimales', 'Von Zehnerbrüchen zu Dezimalzahlen', 'Dalle frazioni decimali ai numeri decimali', 'Das frações decimais aos números decimais'],
      ['CM1-decimaux', 1, 'CM1-x-comparer-decimaux', 'Comparer deux nombres décimaux', 'Comparing two decimals', 'Comparar dos números decimales', 'Zwei Dezimalzahlen vergleichen', 'Confrontare due numeri decimali', 'Comparar dois números decimais'],
      ['CM1-decimaux', 2, 'CM1-x-dixiemes', 'Le chiffre des dixièmes et des centièmes', 'The tenths and hundredths digit', 'La cifra de las décimas y las centésimas', 'Die Zehntel- und Hundertstelziffer', 'La cifra dei decimi e dei centesimi', 'O algarismo das décimas e das centésimas'],
      ['CM1-problemes', 0, 'CM1-x-pb-de-plus', 'Problèmes : « de plus que », « de moins que »', 'Problems: “more than”, “less than”', 'Problemas: «más que», «menos que»', 'Sachaufgaben: „mehr als“, „weniger als“', 'Problemi: «in più di», «in meno di»', 'Problemas: «mais do que», «menos do que»'],
      ['CM1-problemes', 1, 'CM1-x-pb-etapes', 'Problèmes en plusieurs étapes', 'Multi-step problems', 'Problemas de varias etapas', 'Mehrschrittige Sachaufgaben', 'Problemi in più passaggi', 'Problemas com várias etapas'],
      ['CM1-problemes', 2, 'CM1-x-pb-cars', 'Problèmes de division : combien de cars ?', 'Division problems: how many coaches?', 'Problemas de división: ¿cuántos autocares?', 'Divisionsaufgaben: Wie viele Busse?', 'Problemi di divisione: quanti pullman?', 'Problemas de divisão: quantos autocarros?'],
      ['CM1-durees', 0, 'CM1-x-heure-fin', 'Trouver l’heure de fin', 'Finding the end time', 'Encontrar la hora de fin', 'Die Endzeit finden', 'Trovare l’ora di fine', 'Encontrar a hora de fim'],
      ['CM1-durees', 1, 'CM1-x-heures-minutes', 'Convertir les heures en minutes', 'Converting hours to minutes', 'Convertir horas en minutos', 'Stunden in Minuten umrechnen', 'Convertire le ore in minuti', 'Converter horas em minutos'],
      ['CM1-durees', 2, 'CM1-x-duree-trajet', 'Calculer une durée', 'Working out a duration', 'Calcular una duración', 'Eine Zeitspanne berechnen', 'Calcolare una durata', 'Calcular uma duração'],
      ['CM1-mesures', 0, 'CM1-x-conversions', 'Convertir les longueurs, masses et contenances', 'Converting lengths, masses and capacities', 'Convertir longitudes, masas y capacidades', 'Längen, Gewichte und Hohlmaße umrechnen', 'Convertire lunghezze, masse e capacità', 'Converter comprimentos, massas e capacidades'],
      ['CM1-mesures', 1, 'CM1-x-perimetre-rectangle', 'Le périmètre du rectangle', 'The perimeter of a rectangle', 'El perímetro del rectángulo', 'Der Umfang des Rechtecks', 'Il perimetro del rettangolo', 'O perímetro do retângulo'],
      ['CM1-mesures', 2, 'CM1-x-perimetre-carre', 'Le périmètre du carré', 'The perimeter of a square', 'El perímetro del cuadrado', 'Der Umfang des Quadrats', 'Il perimetro del quadrato', 'O perímetro do quadrado'],
      ['CM1-donnees', 0, 'CM1-x-total-donnees', 'Additionner les données d’un tableau', 'Adding up data from a table', 'Sumar los datos de una tabla', 'Daten einer Tabelle addieren', 'Sommare i dati di una tabella', 'Somar os dados de uma tabela'],
      ['CM1-donnees', 1, 'CM1-x-ecart-donnees', 'Calculer un écart dans un tableau', 'Finding a difference in a table', 'Calcular una diferencia en una tabla', 'Einen Unterschied in einer Tabelle berechnen', 'Calcolare una differenza in una tabella', 'Calcular uma diferença numa tabela'],
      ['CM1-donnees', 2, 'CM1-x-diagramme', 'Lire un diagramme en barres', 'Reading a bar chart', 'Leer un diagrama de barras', 'Ein Balkendiagramm lesen', 'Leggere un diagramma a barre', 'Ler um gráfico de barras']],
    CM2:[
      ['CM2-grands-nombres', 0, 'CM2-x-millions', 'Les millions et les milliards', 'Millions and billions', 'Los millones y los millares de millones', 'Millionen und Milliarden', 'I milioni e i miliardi', 'Os milhões e os milhares de milhões'],
      ['CM2-grands-nombres', 1, 'CM2-x-arrondir-entiers', 'Arrondir un grand nombre', 'Rounding a large number', 'Redondear un número grande', 'Eine große Zahl runden', 'Arrotondare un grande numero', 'Arredondar um número grande'],
      ['CM2-grands-nombres', 2, 'CM2-x-milliers-en-tout', 'Combien de milliers en tout ?', 'How many thousands altogether?', '¿Cuántos millares en total?', 'Wie viele Tausender insgesamt?', 'Quante migliaia in tutto?', 'Quantos milhares ao todo?'],
      ['CM2-decimaux', 0, 'CM2-x-milliemes', 'Fractions décimales et millièmes', 'Decimal fractions and thousandths', 'Fracciones decimales y milésimas', 'Zehnerbrüche und Tausendstel', 'Frazioni decimali e millesimi', 'Frações decimais e milésimas'],
      ['CM2-decimaux', 1, 'CM2-x-arrondir-decimaux', 'Arrondir un nombre décimal', 'Rounding a decimal', 'Redondear un número decimal', 'Eine Dezimalzahl runden', 'Arrotondare un numero decimale', 'Arredondar um número decimal'],
      ['CM2-decimaux', 2, 'CM2-x-ranger-decimaux', 'Ranger des nombres décimaux', 'Ordering decimals', 'Ordenar números decimales', 'Dezimalzahlen ordnen', 'Ordinare i numeri decimali', 'Ordenar números decimais'],
      ['CM2-calcul-decimaux', 0, 'CM2-x-addition-decimaux', 'Additionner des nombres décimaux', 'Adding decimals', 'Sumar números decimales', 'Dezimalzahlen addieren', 'Addizionare i numeri decimali', 'Somar números decimais'],
      ['CM2-calcul-decimaux', 1, 'CM2-x-soustraction-decimaux', 'Soustraire des nombres décimaux', 'Subtracting decimals', 'Restar números decimales', 'Dezimalzahlen subtrahieren', 'Sottrarre i numeri decimali', 'Subtrair números decimais'],
      ['CM2-calcul-decimaux', 2, 'CM2-x-multiplier-decimal', 'Multiplier un décimal par un entier', 'Multiplying a decimal by a whole number', 'Multiplicar un decimal por un entero', 'Eine Dezimalzahl mit einer ganzen Zahl multiplizieren', 'Moltiplicare un decimale per un intero', 'Multiplicar um decimal por um inteiro'],
      ['CM2-calcul-decimaux', 3, 'CM2-x-decimal-fois-10', 'Un décimal × 10, 100, 1 000', 'A decimal × 10, 100, 1,000', 'Un decimal × 10, 100, 1 000', 'Eine Dezimalzahl · 10, 100, 1 000', 'Un decimale × 10, 100, 1 000', 'Um decimal × 10, 100, 1 000'],
      ['CM2-division', 0, 'CM2-x-division-2-chiffres', 'Division posée par un nombre à deux chiffres', 'Long division by a two-digit number', 'División entre un número de dos cifras', 'Schriftliche Division durch eine zweistellige Zahl', 'Divisione in colonna per un numero di due cifre', 'Divisão por um número de dois algarismos'],
      ['CM2-division', 1, 'CM2-x-division-1-chiffre', 'Division posée par un chiffre', 'Long division by one digit', 'División entre una cifra', 'Schriftliche Division durch eine Ziffer', 'Divisione in colonna per una cifra', 'Divisão por um algarismo'],
      ['CM2-division', 2, 'CM2-x-prix-unitaire', 'Trouver le prix d’un objet (division décimale)', 'Finding the price of one item (decimal division)', 'Hallar el precio de un objeto (división decimal)', 'Den Preis eines Gegenstands finden (Division mit Komma)', 'Trovare il prezzo di un oggetto (divisione decimale)', 'Encontrar o preço de um objeto (divisão decimal)'],
      ['CM2-fractions', 0, 'CM2-x-fraction-de', 'Calculer une fraction d’une quantité', 'Finding a fraction of an amount', 'Calcular una fracción de una cantidad', 'Einen Bruchteil einer Menge berechnen', 'Calcolare una frazione di una quantità', 'Calcular uma fração de uma quantidade'],
      ['CM2-fractions', 1, 'CM2-x-fractions-decimales', 'Fractions décimales : 5/10 + 3/100', 'Decimal fractions: 5/10 + 3/100', 'Fracciones decimales: 5/10 + 3/100', 'Zehnerbrüche: 5/10 + 3/100', 'Frazioni decimali: 5/10 + 3/100', 'Frações decimais: 5/10 + 3/100'],
      ['CM2-fractions', 2, 'CM2-x-additionner-fractions', 'Additionner des fractions de même dénominateur', 'Adding fractions with the same denominator', 'Sumar fracciones con el mismo denominador', 'Brüche mit gleichem Nenner addieren', 'Addizionare frazioni con lo stesso denominatore', 'Somar frações com o mesmo denominador'],
      ['CM2-fractions', 3, 'CM2-x-comparer-fractions', 'Comparer des fractions', 'Comparing fractions', 'Comparar fracciones', 'Brüche vergleichen', 'Confrontare le frazioni', 'Comparar frações'],
      ['CM2-proportionnalite', 0, 'CM2-x-recettes', 'Proportionnalité : les recettes', 'Proportion: recipes', 'Proporcionalidad: las recetas', 'Proportionalität: Rezepte', 'Proporzionalità: le ricette', 'Proporcionalidade: as receitas'],
      ['CM2-proportionnalite', 1, 'CM2-x-tableau-prix', 'Tableau de proportionnalité : les prix', 'Proportion table: prices', 'Tabla de proporcionalidad: los precios', 'Proportionalitätstabelle: Preise', 'Tabella di proporzionalità: i prezzi', 'Tabela de proporcionalidade: os preços'],
      ['CM2-proportionnalite', 2, 'CM2-x-vitesse', 'Vitesse constante : distance et durée', 'Constant speed: distance and time', 'Velocidad constante: distancia y tiempo', 'Gleichbleibende Geschwindigkeit: Strecke und Zeit', 'Velocità costante: distanza e durata', 'Velocidade constante: distância e duração'],
      ['CM2-durees', 0, 'CM2-x-minutes-secondes', 'Minutes et secondes', 'Minutes and seconds', 'Minutos y segundos', 'Minuten und Sekunden', 'Minuti e secondi', 'Minutos e segundos'],
      ['CM2-durees', 1, 'CM2-x-jours-heures', 'Jours et heures', 'Days and hours', 'Días y horas', 'Tage und Stunden', 'Giorni e ore', 'Dias e horas'],
      ['CM2-durees', 2, 'CM2-x-pb-durees', 'Problèmes de durées', 'Duration problems', 'Problemas de duraciones', 'Sachaufgaben zu Zeitspannen', 'Problemi sulle durate', 'Problemas de durações'],
      ['CM2-aires', 0, 'CM2-x-aire-rectangle', 'L’aire du rectangle', 'The area of a rectangle', 'El área del rectángulo', 'Der Flächeninhalt des Rechtecks', 'L’area del rettangolo', 'A área do retângulo'],
      ['CM2-aires', 1, 'CM2-x-aire-carre', 'L’aire du carré', 'The area of a square', 'El área del cuadrado', 'Der Flächeninhalt des Quadrats', 'L’area del quadrato', 'A área do quadrado'],
      ['CM2-aires', 2, 'CM2-x-aire-figure-l', 'L’aire d’une figure en L', 'The area of an L-shape', 'El área de una figura en L', 'Der Flächeninhalt einer L-Form', 'L’area di una figura a L', 'A área de uma figura em L'],
      ['CM2-angles', 0, 'CM2-x-types-angles', 'Angle aigu, droit ou obtus ?', 'Acute, right or obtuse angle?', '¿Ángulo agudo, recto u obtuso?', 'Spitzer, rechter oder stumpfer Winkel?', 'Angolo acuto, retto o ottuso?', 'Ângulo agudo, reto ou obtuso?'],
      ['CM2-angles', 1, 'CM2-x-axes-symetrie', 'Les axes de symétrie', 'Lines of symmetry', 'Los ejes de simetría', 'Symmetrieachsen', 'Gli assi di simmetria', 'Os eixos de simetria'],
      ['CM2-angles', 2, 'CM2-x-figures-droites', 'Figures, quadrilatères et droites : le vocabulaire', 'Shapes, quadrilaterals and lines: vocabulary', 'Figuras, cuadriláteros y rectas: el vocabulario', 'Figuren, Vierecke und Geraden: Fachwörter', 'Figure, quadrilateri e rette: il lessico', 'Figuras, quadriláteros e retas: o vocabulário'],
      ['CM2-probabilites', 0, 'CM2-x-possible-certain', 'Impossible, possible ou certain ?', 'Impossible, possible or certain?', '¿Imposible, posible o seguro?', 'Unmöglich, möglich oder sicher?', 'Impossibile, possibile o certo?', 'Impossível, possível ou certo?'],
      ['CM2-probabilites', 1, 'CM2-x-plus-de-chances', 'Qui a le plus de chances ?', 'Which is more likely?', '¿Qué tiene más probabilidades?', 'Was ist wahrscheinlicher?', 'Che cosa ha più probabilità?', 'O que tem mais probabilidades?'],
      ['CM2-probabilites', 2, 'CM2-x-de', 'Les chances avec un dé', 'Chances with a dice', 'Las probabilidades con un dado', 'Chancen mit einem Würfel', 'Le probabilità con un dado', 'As probabilidades com um dado'],
      ['CM2-algebre', 0, 'CM2-x-nombre-cache', 'Trouver le nombre caché', 'Finding the hidden number', 'Encontrar el número escondido', 'Die versteckte Zahl finden', 'Trovare il numero nascosto', 'Encontrar o número escondido'],
      ['CM2-algebre', 1, 'CM2-x-suites', 'Les suites de nombres', 'Number sequences', 'Las series de números', 'Zahlenfolgen', 'Le successioni di numeri', 'As sequências de números'],
      ['CM2-algebre', 2, 'CM2-x-motifs', 'Motifs qui grandissent (allumettes)', 'Growing patterns (matchsticks)', 'Patrones que crecen (cerillas)', 'Wachsende Muster (Streichhölzer)', 'Motivi che crescono (fiammiferi)', 'Padrões que crescem (fósforos)']]
  };
  const G = {}, chapitres = {}, LISTE = [];
  for(const [niv, liste] of Object.entries(L)){
    const origine = M.chapitresDe(niv);
    chapitres[niv] = [];
    for(const [parent, k, id, ...noms] of liste){
      const p = origine.find(c => c[0] === parent); if(!p || !M.G[parent]) continue;
      G[id] = r => { M.FORCE_CM[parent] = k; try{ return M.G[parent](r); } finally{ delete M.FORCE_CM[parent]; } };
      chapitres[niv].push([id, p[1]].concat(noms));
      if(C && C.a && C.a('maths/' + parent) && !C.a('maths/' + id)){ const f = C.get('maths/' + parent); C.ajouter('maths/' + id, { titre:f.titre, essentiel:f.essentiel, exemple:f.exemple, methode:f.methode, pieges:f.pieges, vanne:f.vanne }); }
      LISTE.push(id);
    }
  }
  M.ajouter({ G, chapitres });
  M.CM_CIBLES = LISTE;
})();
