// Ami des mots — v14.00 : CHAPITRES CIBLÉS de maths en CE1 et en CE2 (un type d’exercice = un chapitre), comme au CM (js/maths-cm-chapitres.js).
// Chaque chapitre ciblé impose un seul type d’exercice de son chapitre d’origine (MATHS.FORCE_CM) : même correction calculée,
// mêmes vannes, 6 langues, et la fiche de cours du chapitre d’origine.
(function(){
  'use strict';
  const M = window.MATHS, C = window.AMI_COURS; if(!M || !M.ajouter || !M.G || !M.PROGRAMME || !M.PROGRAMME.niveaux.CE1) return;
  M.FORCE_CM = M.FORCE_CM || {};
  // [chapitre d’origine, type, id, fr, en, es, de, it, pt]
  const N = {
    rang:['Le chiffre des unités, dizaines, centaines…', 'The ones, tens, hundreds digit…', 'La cifra de las unidades, decenas, centenas…', 'Die Einer-, Zehner-, Hunderterziffer…', 'La cifra delle unità, decine, centinaia…', 'O algarismo das unidades, dezenas, centenas…'],
    decomp:['Écrire un nombre à partir de ses centaines, dizaines et unités', 'Building a number from hundreds, tens and ones', 'Formar un número con centenas, decenas y unidades', 'Eine Zahl aus Hundertern, Zehnern und Einern bilden', 'Formare un numero con centinaia, decine e unità', 'Formar um número com centenas, dezenas e unidades'],
    grand:['Trouver le plus grand nombre', 'Finding the largest number', 'Encontrar el número mayor', 'Die größte Zahl finden', 'Trovare il numero più grande', 'Encontrar o maior número'],
    suivant:['Le nombre suivant', 'The next number', 'El número siguiente', 'Die nächste Zahl', 'Il numero successivo', 'O número seguinte'],
    addition:['L’addition (avec retenue)', 'Addition (with carrying)', 'La suma (con llevadas)', 'Die Addition (mit Übertrag)', 'L’addizione (con riporto)', 'A adição (com transporte)'],
    soustraction:['La soustraction', 'Subtraction', 'La resta', 'Die Subtraktion', 'La sottrazione', 'A subtração'],
    billes:['Problèmes : gagner puis perdre', 'Problems: win then lose', 'Problemas: ganar y luego perder', 'Sachaufgaben: gewinnen und verlieren', 'Problemi: vincere e poi perdere', 'Problemas: ganhar e depois perder'],
    complements:['Calcul mental : les compléments à 10 et à 100', 'Mental maths: number bonds to 10 and 100', 'Cálculo mental: complementos a 10 y a 100', 'Kopfrechnen: Ergänzen bis 10 und 100', 'Calcolo mentale: complementi a 10 e a 100', 'Cálculo mental: complementos para 10 e 100'],
    doubles:['Calcul mental : les doubles', 'Mental maths: doubles', 'Cálculo mental: los dobles', 'Kopfrechnen: Verdoppeln', 'Calcolo mentale: i doppi', 'Cálculo mental: os dobros'],
    moities:['Calcul mental : les moitiés', 'Mental maths: halves', 'Cálculo mental: las mitades', 'Kopfrechnen: Halbieren', 'Calcolo mentale: le metà', 'Cálculo mental: as metades'],
    neuf:['Calcul mental : ajouter 9', 'Mental maths: adding 9', 'Cálculo mental: sumar 9', 'Kopfrechnen: 9 addieren', 'Calcolo mentale: aggiungere 9', 'Cálculo mental: somar 9'],
    tables:['Les tables de multiplication (mélangées)', 'Times tables (mixed)', 'Las tablas de multiplicar (mezcladas)', 'Das Einmaleins (gemischt)', 'Le tabelline (miste)', 'A tabuada (misturada)'],
    repetee:['De l’addition répétée à la multiplication', 'From repeated addition to multiplication', 'De la suma repetida a la multiplicación', 'Von der wiederholten Addition zur Multiplikation', 'Dall’addizione ripetuta alla moltiplicazione', 'Da adição repetida à multiplicação'],
    boites:['Problèmes de multiplication : des boîtes de crayons', 'Multiplication problems: boxes of pencils', 'Problemas de multiplicación: cajas de lápices', 'Malaufgaben: Schachteln mit Stiften', 'Problemi di moltiplicazione: scatole di matite', 'Problemas de multiplicação: caixas de lápis'],
    fois10:['Multiplier par 10 et par 100', 'Multiplying by 10 and 100', 'Multiplicar por 10 y por 100', 'Mit 10 und 100 multiplizieren', 'Moltiplicare per 10 e per 100', 'Multiplicar por 10 e por 100'],
    posee:['La multiplication posée', 'Column multiplication', 'La multiplicación en columna', 'Die schriftliche Multiplikation', 'La moltiplicazione in colonna', 'A multiplicação em coluna'],
    partager:['Partager en parts égales', 'Sharing equally', 'Repartir en partes iguales', 'Gerecht verteilen', 'Dividere in parti uguali', 'Repartir em partes iguais'],
    reste:['Grouper par paquets : le reste', 'Grouping: the remainder', 'Agrupar: el resto', 'Bündeln: der Rest', 'Raggruppare: il resto', 'Agrupar: o resto'],
    mcm:['Les mètres et les centimètres', 'Metres and centimetres', 'Metros y centímetros', 'Meter und Zentimeter', 'Metri e centimetri', 'Metros e centímetros'],
    monnaie:['La monnaie : rendre la monnaie', 'Money: giving change', 'El dinero: dar el cambio', 'Geld: Wechselgeld', 'I soldi: dare il resto', 'O dinheiro: dar o troco'],
    duree:['Les durées en heures', 'Durations in hours', 'Las duraciones en horas', 'Zeitspannen in Stunden', 'Le durate in ore', 'As durações em horas'],
    fraction:['Moitié, tiers, quart d’une quantité', 'Half, third, quarter of an amount', 'Mitad, tercio, cuarto de una cantidad', 'Hälfte, Drittel, Viertel einer Menge', 'Metà, terzo, quarto di una quantità', 'Metade, terço, quarto de uma quantidade'],
    km:['Les kilomètres et les mètres', 'Kilometres and metres', 'Kilómetros y metros', 'Kilometer und Meter', 'Chilometri e metri', 'Quilómetros e metros'],
    kg:['Les kilogrammes et les grammes', 'Kilograms and grams', 'Kilogramos y gramos', 'Kilogramm und Gramm', 'Chilogrammi e grammi', 'Quilogramas e gramas'],
    total:['Lire un tableau : faire le total', 'Reading a table: finding the total', 'Leer una tabla: calcular el total', 'Eine Tabelle lesen: die Summe bilden', 'Leggere una tabella: fare il totale', 'Ler uma tabela: fazer o total'],
    ecart:['Lire un tableau : combien de plus ?', 'Reading a table: how many more?', 'Leer una tabla: ¿cuántos más?', 'Eine Tabelle lesen: wie viele mehr?', 'Leggere una tabella: quanti in più?', 'Ler uma tabela: quantos a mais?'],
    barres:['Lire un diagramme en barres', 'Reading a bar chart', 'Leer un diagrama de barras', 'Ein Säulendiagramm lesen', 'Leggere un diagramma a barre', 'Ler um gráfico de barras'],
    minutes:['Les heures et les minutes', 'Hours and minutes', 'Horas y minutos', 'Stunden und Minuten', 'Ore e minuti', 'Horas e minutos']
  };
  const L = {
    CE1:[['CE1-nombres', 0, 'rang'], ['CE1-nombres', 1, 'decomp'], ['CE1-nombres', 2, 'grand'], ['CE1-nombres', 3, 'suivant'], ['CE1-addsous', 0, 'addition'], ['CE1-addsous', 1, 'soustraction'], ['CE1-addsous', 2, 'billes'],
      ['CE1-calcul-mental', 0, 'complements'], ['CE1-calcul-mental', 1, 'doubles'], ['CE1-calcul-mental', 2, 'moities'], ['CE1-calcul-mental', 3, 'neuf'], ['CE1-multiplication', 1, 'repetee'], ['CE1-multiplication', 2, 'boites'],
      ['CE1-mesures', 0, 'mcm'], ['CE1-mesures', 1, 'monnaie'], ['CE1-mesures', 2, 'duree'], ['CE1-donnees', 0, 'total'], ['CE1-donnees', 1, 'ecart'], ['CE1-donnees', 2, 'barres']],
    CE2:[['CE2-nombres', 0, 'rang'], ['CE2-nombres', 2, 'grand'], ['CE2-nombres', 3, 'suivant'], ['CE2-addsous', 0, 'addition'], ['CE2-addsous', 1, 'soustraction'], ['CE2-addsous', 2, 'billes'],
      ['CE2-multiplication', 0, 'tables'], ['CE2-multiplication', 1, 'repetee'], ['CE2-multiplication', 2, 'boites'], ['CE2-multiplication', 3, 'fois10'], ['CE2-multiplication', 4, 'posee'],
      ['CE2-division', 0, 'partager'], ['CE2-division', 1, 'reste'], ['CE2-fractions-mesures', 0, 'fraction'], ['CE2-fractions-mesures', 1, 'km'], ['CE2-fractions-mesures', 2, 'kg'], ['CE2-fractions-mesures', 3, 'minutes'], ['CE2-donnees', 0, 'total'], ['CE2-donnees', 1, 'ecart'], ['CE2-donnees', 2, 'barres']]
  };
  const G = {}, chapitres = {}, LISTE = [];
  for(const [niv, liste] of Object.entries(L)){
    const origine = M.chapitresDe(niv); chapitres[niv] = [];
    for(const [parent, k, cle] of liste){
      const p = origine.find(c => c[0] === parent); if(!p || !M.G[parent]) continue;
      const id = niv + '-x-' + cle;
      G[id] = r => { M.FORCE_CM[parent] = k; try{ return M.G[parent](r); } finally{ delete M.FORCE_CM[parent]; } };
      chapitres[niv].push([id, p[1]].concat(N[cle]));
      if(C && C.a && C.a('maths/' + parent) && !C.a('maths/' + id)){ const f = C.get('maths/' + parent); C.ajouter('maths/' + id, { titre:f.titre, essentiel:f.essentiel, exemple:f.exemple, methode:f.methode, pieges:f.pieges, vanne:f.vanne }); }
      LISTE.push(id);
    }
  }
  M.ajouter({ G, chapitres });
  M.CE_CIBLES = LISTE;
})();
