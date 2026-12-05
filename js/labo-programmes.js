// Ami des mots — v12.69 : 🧩 « Construire un programme » dans le Labo maths. Trois sortes de programmes :
// • programme de construction (géométrie) : l’élève suit les étapes et construit la figure, l’appli vérifie la figure
//   (longueurs, milieux, angles droits) ; ou il remet les étapes d’un programme dans le bon ordre ;
// • programme de calcul : il l’assemble bloc par bloc, le teste sur un nombre, l’appli vérifie qu’il donne la bonne expression,
//   et il peut le tracer dans le grapheur ;
// • algorithme (tortue) : blocs « avancer, tourner, répéter » comme Scratch au collège, avec la traduction en Python pour le lycée ;
//   l’appli compare le dessin obtenu au modèle.
// Tout est calculé sur l’appareil (aucun envoi, aucun eval). La vanne vise le programme, jamais l’élève.
(function(){
  'use strict';
  const T6 = (...x) => x;
  const LLX = ['fr', 'en', 'es', 'de', 'it', 'pt'];
  const TX = {
    nom:T6('🧩 Programmes', '🧩 Programs', '🧩 Programas', '🧩 Programme', '🧩 Programmi', '🧩 Programas'),
    m_construction:T6('Construction', 'Construction', 'Construcción', 'Konstruktion', 'Costruzione', 'Construção'),
    m_ordre:T6('Remettre dans l’ordre', 'Put in order', 'Ordenar los pasos', 'In die richtige Reihenfolge', 'Rimetti in ordine', 'Pôr por ordem'),
    m_calcul:T6('Programme de calcul', 'Calculation program', 'Programa de cálculo', 'Rechenprogramm', 'Programma di calcolo', 'Programa de cálculo'),
    m_algo:T6('Algorithme (tortue)', 'Algorithm (turtle)', 'Algoritmo (tortuga)', 'Algorithmus (Schildkröte)', 'Algoritmo (tartaruga)', 'Algoritmo (tartaruga)'),
    defi:T6('Défi', 'Challenge', 'Reto', 'Aufgabe', 'Sfida', 'Desafio'),
    verifier:T6('✅ Vérifier', '✅ Check', '✅ Comprobar', '✅ Prüfen', '✅ Verifica', '✅ Verificar'),
    introC:T6('Suis le programme de construction avec les outils, puis vérifie : l’appli contrôle les longueurs, les milieux et les angles droits.', 'Follow the construction program with the tools, then check: the app tests lengths, midpoints and right angles.', 'Sigue el programa de construcción con las herramientas y luego comprueba: la aplicación controla longitudes, puntos medios y ángulos rectos.', 'Folge dem Konstruktionsprogramm mit den Werkzeugen und prüfe dann: Die App kontrolliert Längen, Mittelpunkte und rechte Winkel.', 'Segui il programma di costruzione con gli strumenti, poi verifica: l’app controlla lunghezze, punti medi e angoli retti.', 'Segue o programa de construção com as ferramentas e depois verifica: a aplicação controla comprimentos, pontos médios e ângulos retos.'),
    introO:T6('Clique sur les étapes dans le bon ordre pour écrire le programme de construction.', 'Click the steps in the right order to write the construction program.', 'Haz clic en los pasos en el orden correcto para escribir el programa de construcción.', 'Klick die Schritte in der richtigen Reihenfolge an, um das Konstruktionsprogramm zu schreiben.', 'Clicca sui passaggi nell’ordine giusto per scrivere il programma di costruzione.', 'Clica nos passos pela ordem certa para escrever o programa de construção.'),
    tonProg:T6('Ton programme', 'Your program', 'Tu programa', 'Dein Programm', 'Il tuo programma', 'O teu programa'),
    recommencer:T6('↺ Recommencer', '↺ Start again', '↺ Empezar de nuevo', '↺ Neu anfangen', '↺ Ricomincia', '↺ Recomeçar'),
    introCalc:T6('Assemble les blocs pour construire ton programme de calcul, teste-le avec un nombre, puis vérifie le défi.', 'Put the blocks together to build your calculation program, test it with a number, then check the challenge.', 'Junta los bloques para construir tu programa de cálculo, pruébalo con un número y comprueba el reto.', 'Setz die Bausteine zu deinem Rechenprogramm zusammen, teste es mit einer Zahl und prüfe dann die Aufgabe.', 'Unisci i blocchi per costruire il tuo programma di calcolo, provalo con un numero, poi verifica la sfida.', 'Junta os blocos para construir o teu programa de cálculo, testa-o com um número e depois verifica o desafio.'),
    choisis:T6('Choisis un nombre x', 'Choose a number x', 'Elige un número x', 'Wähle eine Zahl x', 'Scegli un numero x', 'Escolhe um número x'),
    ajouterBloc:T6('+ un bloc', '+ a block', '+ un bloque', '+ ein Baustein', '+ un blocco', '+ um bloco'),
    tester:T6('Tester avec', 'Test with', 'Probar con', 'Testen mit', 'Prova con', 'Testar com'),
    expression:T6('Expression obtenue', 'Resulting expression', 'Expresión obtenida', 'Erhaltener Term', 'Espressione ottenuta', 'Expressão obtida'),
    voirGraph:T6('📈 Tracer dans le grapheur', '📈 Plot it', '📈 Trazar en el graficador', '📈 Im Plotter zeichnen', '📈 Traccia nel tracciatore', '📈 Traçar no traçador'),
    libre:T6('Libre', 'Free', 'Libre', 'Frei', 'Libero', 'Livre'),
    resultat:T6('Résultat', 'Result', 'Resultado', 'Ergebnis', 'Risultato', 'Resultado'),
    op_plus:T6('Ajoute', 'Add', 'Suma', 'Addiere', 'Aggiungi', 'Soma'), op_moins:T6('Soustrais', 'Subtract', 'Resta', 'Subtrahiere', 'Sottrai', 'Subtrai'),
    op_fois:T6('Multiplie par', 'Multiply by', 'Multiplica por', 'Multipliziere mit', 'Moltiplica per', 'Multiplica por'), op_div:T6('Divise par', 'Divide by', 'Divide entre', 'Dividiere durch', 'Dividi per', 'Divide por'),
    op_carre:T6('Élève au carré', 'Square it', 'Eleva al cuadrado', 'Quadriere', 'Eleva al quadrato', 'Eleva ao quadrado'),
    op_plusx:T6('Ajoute le nombre de départ', 'Add the starting number', 'Suma el número inicial', 'Addiere die Startzahl', 'Aggiungi il numero di partenza', 'Soma o número inicial'),
    op_moinsx:T6('Soustrais le nombre de départ', 'Subtract the starting number', 'Resta el número inicial', 'Subtrahiere die Startzahl', 'Sottrai il numero di partenza', 'Subtrai o número inicial'),
    op_foisx:T6('Multiplie par le nombre de départ', 'Multiply by the starting number', 'Multiplica por el número inicial', 'Multipliziere mit der Startzahl', 'Moltiplica per il numero di partenza', 'Multiplica pelo número inicial'),
    introAlgo:T6('Assemble les blocs comme dans Scratch : la tortue part du centre, tournée vers la droite (1 carreau = 10 pas). Le modèle est en pointillés. Le code Python s’écrit en même temps.', 'Put the blocks together as in Scratch: the turtle starts in the centre, facing right (1 square = 10 steps). The model is dotted. The Python code is written at the same time.', 'Junta los bloques como en Scratch: la tortuga sale del centro, mirando a la derecha (1 cuadro = 10 pasos). El modelo está punteado. El código Python se escribe a la vez.', 'Setz die Bausteine wie in Scratch zusammen: Die Schildkröte startet in der Mitte, nach rechts gedreht (1 Kästchen = 10 Schritte). Das Modell ist gepunktet. Der Python-Code entsteht gleichzeitig.', 'Unisci i blocchi come in Scratch: la tartaruga parte dal centro, rivolta a destra (1 quadretto = 10 passi). Il modello è tratteggiato. Il codice Python si scrive nello stesso tempo.', 'Junta os blocos como no Scratch: a tartaruga parte do centro, virada para a direita (1 quadrado = 10 passos). O modelo está a tracejado. O código Python escreve-se ao mesmo tempo.'),
    b_av:T6('avancer de', 'move', 'avanzar', 'gehe', 'avanza di', 'avançar'), b_dr:T6('tourner ↻ de', 'turn ↻', 'girar ↻', 'drehe ↻ um', 'gira ↻ di', 'rodar ↻'),
    b_ga:T6('tourner ↺ de', 'turn ↺', 'girar ↺', 'drehe ↺ um', 'gira ↺ di', 'rodar ↺'), b_rep:T6('répéter', 'repeat', 'repetir', 'wiederhole', 'ripeti', 'repetir'),
    b_fin:T6('fin de la répétition', 'end of repeat', 'fin de la repetición', 'Ende der Wiederholung', 'fine della ripetizione', 'fim da repetição'),
    pas:T6('pas', 'steps', 'pasos', 'Schritte', 'passi', 'passos'), fois:T6('fois', 'times', 'veces', 'mal', 'volte', 'vezes'), degres:T6('degrés', 'degrees', 'grados', 'Grad', 'gradi', 'graus'),
    executer:T6('▶ Exécuter', '▶ Run', '▶ Ejecutar', '▶ Ausführen', '▶ Esegui', '▶ Executar'),
    python:T6('En Python (module turtle)', 'In Python (turtle module)', 'En Python (módulo turtle)', 'In Python (Modul turtle)', 'In Python (modulo turtle)', 'Em Python (módulo turtle)'),
    // Verdicts : la vanne taquine le programme, jamais l’élève.
    bravo:T6('Bravo ! Le programme fait exactement ce qui était demandé. 🎉', 'Well done! The program does exactly what was asked. 🎉', '¡Bravo! El programa hace exactamente lo que se pedía. 🎉', 'Super! Das Programm macht genau, was verlangt war. 🎉', 'Bravo! Il programma fa esattamente quello che era richiesto. 🎉', 'Boa! O programa faz exatamente o que foi pedido. 🎉'),
    pasEncore:T6('Pas encore : la figure ne colle pas au programme. Vérifie les longueurs et les angles droits, et relis l’étape qui coince. 📏', 'Not yet: the figure does not match the program. Check lengths and right angles, and reread the step that is stuck. 📏', 'Todavía no: la figura no cuadra con el programa. Revisa longitudes y ángulos rectos, y relee el paso que falla. 📏', 'Noch nicht: Deine Figur passt nicht zum Programm. Prüf Längen und rechte Winkel und lies den hakenden Schritt noch einmal. 📏', 'Non ancora: la figura non corrisponde al programma. Controlla lunghezze e angoli retti, e rileggi il passaggio che non va. 📏', 'Ainda não: a figura não bate com o programa. Verifica comprimentos e ângulos retos, e relê o passo que encrava. 📏'),
    ordreFaux:T6('L’étape {n} arrive trop tôt : elle utilise quelque chose qui n’est pas encore construit. 🧱', 'Step {n} comes too early: it uses something that is not built yet. 🧱', 'El paso {n} llega demasiado pronto: usa algo que aún no está construido. 🧱', 'Schritt {n} kommt zu früh: Er braucht etwas, das noch nicht gebaut ist. 🧱', 'Il passaggio {n} arriva troppo presto: usa qualcosa che non è ancora costruito. 🧱', 'O passo {n} chega cedo demais: usa algo que ainda não está construído. 🧱'),
    calcFaux:T6('Avec x = {x}, ton programme donne {a} au lieu de {b}. Le calcul a pris un mauvais virage. 🔀', 'With x = {x}, your program gives {a} instead of {b}. The calculation took a wrong turn. 🔀', 'Con x = {x}, tu programa da {a} en vez de {b}. El cálculo tomó un desvío equivocado. 🔀', 'Mit x = {x} liefert dein Programm {a} statt {b}. Deine Rechnung ist falsch abgebogen. 🔀', 'Con x = {x}, il tuo programma dà {a} invece di {b}. Il calcolo ha preso la curva sbagliata. 🔀', 'Com x = {x}, o teu programa dá {a} em vez de {b}. O cálculo apanhou a curva errada. 🔀'),
    calcZero:T6('Multiplier par 0, c’est de la triche élégante : trouve un vrai programme qui donne toujours 5. 😏', 'Multiplying by 0 is elegant cheating: find a real program that always gives 5. 😏', 'Multiplicar por 0 es hacer trampa con estilo: encuentra un programa de verdad que dé siempre 5. 😏', 'Mal 0 ist elegantes Schummeln: Finde ein echtes Programm, das immer 5 ergibt. 😏', 'Moltiplicare per 0 è un imbroglio elegante: trova un vero programma che dia sempre 5. 😏', 'Multiplicar por 0 é batota elegante: encontra um programa a sério que dê sempre 5. 😏'),
    calcCourt:T6('Il faut au moins {n} blocs pour ce défi : allonge un peu le programme. 🧩', 'This challenge needs at least {n} blocks: make the program a bit longer. 🧩', 'Este reto necesita al menos {n} bloques: alarga un poco el programa. 🧩', 'Diese Aufgabe braucht mindestens {n} Bausteine: Mach dein Programm etwas länger. 🧩', 'Questa sfida richiede almeno {n} blocchi: allunga un po’ il programma. 🧩', 'Este desafio precisa de pelo menos {n} blocos: alonga um pouco o programa. 🧩'),
    algoFaux:T6('La tortue a dessiné autre chose que le modèle : compare les longueurs et les angles. 🐢', 'The turtle drew something other than the model: compare lengths and angles. 🐢', 'La tortuga dibujó otra cosa que el modelo: compara longitudes y ángulos. 🐢', 'Deine Schildkröte hat etwas anderes als das Modell gezeichnet: Vergleiche Längen und Winkel. 🐢', 'La tartaruga ha disegnato qualcos’altro rispetto al modello: confronta lunghezze e angoli. 🐢', 'A tartaruga desenhou outra coisa que não o modelo: compara comprimentos e ângulos. 🐢'),
    algoFin:T6('Un « fin de la répétition » n’a pas de « répéter » à fermer. 🔁', 'An “end of repeat” has no “repeat” to close. 🔁', 'Un «fin de la repetición» no tiene ningún «repetir» que cerrar. 🔁', 'Ein „Ende der Wiederholung“ hat kein „wiederhole“ zum Schließen. 🔁', 'Un «fine della ripetizione» non ha nessun «ripeti» da chiudere. 🔁', 'Um «fim da repetição» não tem nenhum «repetir» para fechar. 🔁'),
    algoLong:T6('La tortue s’épuise : plus de 2000 mouvements. Une répétition de trop ? 🥵', 'The turtle is worn out: more than 2000 moves. One repeat too many? 🥵', 'La tortuga está agotada: más de 2000 movimientos. ¿Una repetición de más? 🥵', 'Deine Schildkröte ist erschöpft: mehr als 2000 Bewegungen. Eine Wiederholung zu viel? 🥵', 'La tartaruga è sfinita: più di 2000 movimenti. Una ripetizione di troppo? 🥵', 'A tartaruga está exausta: mais de 2000 movimentos. Uma repetição a mais? 🥵')
  };

  // ───────── Défis de construction (vérifiés sur la figure) ─────────
  const tol = 0.06, eq = (a, b, e) => Math.abs(a - b) < (e || tol), dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), pr = (p, q) => dist(p, q) < tol;
  const lg = s => dist(s[0], s[1]), mil = s => [(s[0][0] + s[1][0]) / 2, (s[0][1] + s[1][1]) / 2];
  // Polygones fermés formés par les segments (sommets regroupés à 0,06 près) : triangles et quadrilatères.
  function polygones(d, n){
    const V = [], idx = p => { let i = V.findIndex(q => pr(p, q)); if(i < 0){ V.push(p); i = V.length - 1; } return i; };
    const E = d.segments.map(s => [idx(s[0]), idx(s[1])]).filter(([a, b]) => a !== b), adj = (a, b) => E.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
    const res = [], vu = new Set();
    const cherche = ch => { if(ch.length === n){ if(adj(ch[n - 1], ch[0])){ const k = ch.slice().sort().join(','); if(!vu.has(k)){ vu.add(k); res.push(ch.map(i => V[i])); } } return; }
      for(let i = 0; i < V.length; i++) if(!ch.includes(i) && adj(ch[ch.length - 1], i)) cherche(ch.concat(i)); };
    for(let i = 0; i < V.length; i++) cherche([i]);
    return res;
  }
  const cotes = P => P.map((p, i) => dist(p, P[(i + 1) % P.length]));
  const droit = (a, s, b) => Math.abs((a[0] - s[0]) * (b[0] - s[0]) + (a[1] - s[1]) * (b[1] - s[1])) < 0.08;
  const angleDroitEn = (P, i) => droit(P[(i + P.length - 1) % P.length], P[i], P[(i + 1) % P.length]);
  const pointEn = (d, p) => d.points.some(q => pr(p, q));
  const CONSTRUCTIONS = [
    { id:'g-milieu', titre:T6('Segment et milieu', 'Segment and midpoint', 'Segmento y punto medio', 'Strecke und Mittelpunkt', 'Segmento e punto medio', 'Segmento e ponto médio'),
      etapes:[T6('Trace un segment [AB] de 6 unités.', 'Draw a segment [AB] 6 units long.', 'Traza un segmento [AB] de 6 unidades.', 'Zeichne eine Strecke [AB] von 6 Einheiten.', 'Traccia un segmento [AB] di 6 unità.', 'Traça um segmento [AB] de 6 unidades.'),
        T6('Place le milieu I de [AB].', 'Place the midpoint I of [AB].', 'Coloca el punto medio I de [AB].', 'Setz den Mittelpunkt I von [AB].', 'Metti il punto medio I di [AB].', 'Coloca o ponto médio I de [AB].')],
      ok:d => d.segments.some(s => eq(lg(s), 6) && pointEn(d, mil(s))) },
    { id:'g-diametre', titre:T6('Cercle et diamètre', 'Circle and diameter', 'Circunferencia y diámetro', 'Kreis und Durchmesser', 'Circonferenza e diametro', 'Circunferência e diâmetro'),
      etapes:[T6('Trace un cercle de centre O et de rayon 3.', 'Draw a circle with centre O and radius 3.', 'Traza una circunferencia de centro O y radio 3.', 'Zeichne einen Kreis mit Mittelpunkt O und Radius 3.', 'Traccia una circonferenza di centro O e raggio 3.', 'Traça uma circunferência de centro O e raio 3.'),
        T6('Trace un diamètre [MN] de ce cercle.', 'Draw a diameter [MN] of this circle.', 'Traza un diámetro [MN] de esta circunferencia.', 'Zeichne einen Durchmesser [MN] dieses Kreises.', 'Traccia un diametro [MN] di questa circonferenza.', 'Traça um diâmetro [MN] desta circunferência.')],
      ok:d => d.cercles.some(c => eq(c.r, 3) && d.segments.some(s => eq(lg(s), 6) && pr(mil(s), c.c))) },
    { id:'g-rectangle-tri', titre:T6('Triangle rectangle', 'Right-angled triangle', 'Triángulo rectángulo', 'Rechtwinkliges Dreieck', 'Triangolo rettangolo', 'Triângulo retângulo'),
      etapes:[T6('Trace un segment [AB] de 3 unités.', 'Draw a segment [AB] 3 units long.', 'Traza un segmento [AB] de 3 unidades.', 'Zeichne eine Strecke [AB] von 3 Einheiten.', 'Traccia un segmento [AB] di 3 unità.', 'Traça um segmento [AB] de 3 unidades.'),
        T6('Place C tel que AC = 4 et que l’angle en A soit droit.', 'Place C so that AC = 4 and the angle at A is a right angle.', 'Coloca C de modo que AC = 4 y el ángulo en A sea recto.', 'Setz C so, dass AC = 4 ist und der Winkel bei A ein rechter ist.', 'Metti C in modo che AC = 4 e l’angolo in A sia retto.', 'Coloca C de modo que AC = 4 e o ângulo em A seja reto.'),
        T6('Trace les côtés [AC] et [BC] : BC doit mesurer 5.', 'Draw sides [AC] and [BC]: BC should measure 5.', 'Traza los lados [AC] y [BC]: BC debe medir 5.', 'Zeichne die Seiten [AC] und [BC]: BC sollte 5 lang sein.', 'Traccia i lati [AC] e [BC]: BC deve misurare 5.', 'Traça os lados [AC] e [BC]: BC deve medir 5.')],
      ok:d => polygones(d, 3).some(P => { const c = cotes(P).slice().sort((a, b) => a - b); return eq(c[0], 3) && eq(c[1], 4) && eq(c[2], 5); }) },
    { id:'g-carre', titre:T6('Carré', 'Square', 'Cuadrado', 'Quadrat', 'Quadrato', 'Quadrado'),
      etapes:[T6('Trace un segment [AB] de 4 unités.', 'Draw a segment [AB] 4 units long.', 'Traza un segmento [AB] de 4 unidades.', 'Zeichne eine Strecke [AB] von 4 Einheiten.', 'Traccia un segmento [AB] di 4 unità.', 'Traça um segmento [AB] de 4 unidades.'),
        T6('Construis le carré ABCD : quatre côtés de 4 et quatre angles droits.', 'Build the square ABCD: four sides of 4 and four right angles.', 'Construye el cuadrado ABCD: cuatro lados de 4 y cuatro ángulos rectos.', 'Konstruiere das Quadrat ABCD: vier Seiten der Länge 4 und vier rechte Winkel.', 'Costruisci il quadrato ABCD: quattro lati di 4 e quattro angoli retti.', 'Constrói o quadrado ABCD: quatro lados de 4 e quatro ângulos retos.')],
      ok:d => polygones(d, 4).some(P => cotes(P).every(c => eq(c, 4)) && [0, 1, 2, 3].every(i => angleDroitEn(P, i))) },
    { id:'g-rect-diag', titre:T6('Rectangle et diagonales', 'Rectangle and diagonals', 'Rectángulo y diagonales', 'Rechteck und Diagonalen', 'Rettangolo e diagonali', 'Retângulo e diagonais'),
      etapes:[T6('Trace un rectangle ABCD de longueur 6 et de largeur 2.', 'Draw a rectangle ABCD 6 long and 2 wide.', 'Traza un rectángulo ABCD de largo 6 y ancho 2.', 'Zeichne ein Rechteck ABCD, 6 lang und 2 breit.', 'Traccia un rettangolo ABCD lungo 6 e largo 2.', 'Traça um retângulo ABCD de comprimento 6 e largura 2.'),
        T6('Trace ses deux diagonales [AC] et [BD].', 'Draw its two diagonals [AC] and [BD].', 'Traza sus dos diagonales [AC] y [BD].', 'Zeichne seine beiden Diagonalen [AC] und [BD].', 'Traccia le sue due diagonali [AC] e [BD].', 'Traça as suas duas diagonais [AC] e [BD].')],
      ok:d => polygones(d, 4).some(P => { const c = cotes(P); const forme = (eq(c[0], 6) && eq(c[1], 2) && eq(c[2], 6) && eq(c[3], 2)) || (eq(c[0], 2) && eq(c[1], 6) && eq(c[2], 2) && eq(c[3], 6));
        const diag = (a, b) => d.segments.some(s => (pr(s[0], a) && pr(s[1], b)) || (pr(s[0], b) && pr(s[1], a)));
        return forme && [0, 1, 2, 3].every(i => angleDroitEn(P, i)) && diag(P[0], P[2]) && diag(P[1], P[3]); }) },
    { id:'g-cercle-diam', titre:T6('Cercle de diamètre donné', 'Circle on a given diameter', 'Circunferencia de diámetro dado', 'Kreis über einem Durchmesser', 'Circonferenza di diametro dato', 'Circunferência de diâmetro dado'),
      etapes:[T6('Trace un segment [AB] de 8 unités.', 'Draw a segment [AB] 8 units long.', 'Traza un segmento [AB] de 8 unidades.', 'Zeichne eine Strecke [AB] von 8 Einheiten.', 'Traccia un segmento [AB] di 8 unità.', 'Traça um segmento [AB] de 8 unidades.'),
        T6('Place le milieu O de [AB].', 'Place the midpoint O of [AB].', 'Coloca el punto medio O de [AB].', 'Setz den Mittelpunkt O von [AB].', 'Metti il punto medio O di [AB].', 'Coloca o ponto médio O de [AB].'),
        T6('Trace le cercle de diamètre [AB] (centre O, il passe par A et B).', 'Draw the circle with diameter [AB] (centre O, through A and B).', 'Traza la circunferencia de diámetro [AB] (centro O, pasa por A y B).', 'Zeichne den Kreis mit Durchmesser [AB] (Mittelpunkt O, durch A und B).', 'Traccia la circonferenza di diametro [AB] (centro O, passa per A e B).', 'Traça a circunferência de diâmetro [AB] (centro O, passa por A e B).')],
      ok:d => d.segments.some(s => eq(lg(s), 8) && d.cercles.some(c => pr(c.c, mil(s)) && eq(c.r, 4))) },
    { id:'g-isocele', titre:T6('Triangle isocèle', 'Isosceles triangle', 'Triángulo isósceles', 'Gleichschenkliges Dreieck', 'Triangolo isoscele', 'Triângulo isósceles'),
      etapes:[T6('Place un point A.', 'Place a point A.', 'Coloca un punto A.', 'Setz einen Punkt A.', 'Metti un punto A.', 'Coloca um ponto A.'),
        T6('Place B et C tels que AB = AC = 5 (astuce : 3 en largeur et 4 en hauteur).', 'Place B and C so that AB = AC = 5 (tip: 3 across and 4 up).', 'Coloca B y C de modo que AB = AC = 5 (truco: 3 de ancho y 4 de alto).', 'Setz B und C so, dass AB = AC = 5 (Tipp: 3 breit und 4 hoch).', 'Metti B e C in modo che AB = AC = 5 (trucco: 3 in larghezza e 4 in altezza).', 'Coloca B e C de modo que AB = AC = 5 (dica: 3 na largura e 4 na altura).'),
        T6('Trace le triangle ABC : il est isocèle en A.', 'Draw triangle ABC: it is isosceles at A.', 'Traza el triángulo ABC: es isósceles en A.', 'Zeichne das Dreieck ABC: Es ist gleichschenklig mit Spitze A.', 'Traccia il triangolo ABC: è isoscele in A.', 'Traça o triângulo ABC: é isósceles em A.')],
      ok:d => polygones(d, 3).some(P => P.some((p, i) => eq(dist(p, P[(i + 1) % 3]), 5) && eq(dist(p, P[(i + 2) % 3]), 5))) }
  ];

  // ───────── Programmes de construction à remettre dans l’ordre ─────────
  const ORDRES = [
    { id:'o-carre', titre:T6('Le carré', 'The square', 'El cuadrado', 'Das Quadrat', 'Il quadrato', 'O quadrado'), etapes:[
      T6('Trace un segment [AB] de 4 cm.', 'Draw a segment [AB] 4 cm long.', 'Traza un segmento [AB] de 4 cm.', 'Zeichne eine Strecke [AB] von 4 cm.', 'Traccia un segmento [AB] di 4 cm.', 'Traça um segmento [AB] de 4 cm.'),
      T6('Trace la perpendiculaire à (AB) passant par B.', 'Draw the perpendicular to (AB) through B.', 'Traza la perpendicular a (AB) que pasa por B.', 'Zeichne die Senkrechte zu (AB) durch B.', 'Traccia la perpendicolare ad (AB) passante per B.', 'Traça a perpendicular a (AB) que passa por B.'),
      T6('Place C sur cette perpendiculaire, avec BC = 4 cm.', 'Place C on this perpendicular, with BC = 4 cm.', 'Coloca C sobre esa perpendicular, con BC = 4 cm.', 'Setz C auf diese Senkrechte, mit BC = 4 cm.', 'Metti C su questa perpendicolare, con BC = 4 cm.', 'Coloca C nessa perpendicular, com BC = 4 cm.'),
      T6('Trace la perpendiculaire à (BC) passant par C et place D avec CD = 4 cm, du même côté que A.', 'Draw the perpendicular to (BC) through C and place D with CD = 4 cm, on the same side as A.', 'Traza la perpendicular a (BC) por C y coloca D con CD = 4 cm, del mismo lado que A.', 'Zeichne die Senkrechte zu (BC) durch C und setz D mit CD = 4 cm auf dieselbe Seite wie A.', 'Traccia la perpendicolare a (BC) per C e metti D con CD = 4 cm, dalla stessa parte di A.', 'Traça a perpendicular a (BC) por C e coloca D com CD = 4 cm, do mesmo lado que A.'),
      T6('Trace le segment [DA] : ABCD est un carré.', 'Draw segment [DA]: ABCD is a square.', 'Traza el segmento [DA]: ABCD es un cuadrado.', 'Zeichne die Strecke [DA]: ABCD ist ein Quadrat.', 'Traccia il segmento [DA]: ABCD è un quadrato.', 'Traça o segmento [DA]: ABCD é um quadrado.')] },
    { id:'o-mediatrice', titre:T6('La médiatrice', 'The perpendicular bisector', 'La mediatriz', 'Die Mittelsenkrechte', 'L’asse del segmento', 'A mediatriz'), etapes:[
      T6('Trace un segment [AB] de 6 cm.', 'Draw a segment [AB] 6 cm long.', 'Traza un segmento [AB] de 6 cm.', 'Zeichne eine Strecke [AB] von 6 cm.', 'Traccia un segmento [AB] di 6 cm.', 'Traça um segmento [AB] de 6 cm.'),
      T6('Place le milieu I de [AB].', 'Place the midpoint I of [AB].', 'Coloca el punto medio I de [AB].', 'Setz den Mittelpunkt I von [AB].', 'Metti il punto medio I di [AB].', 'Coloca o ponto médio I de [AB].'),
      T6('Trace la droite perpendiculaire à (AB) passant par I : c’est la médiatrice de [AB].', 'Draw the line perpendicular to (AB) through I: it is the perpendicular bisector of [AB].', 'Traza la recta perpendicular a (AB) que pasa por I: es la mediatriz de [AB].', 'Zeichne die Gerade senkrecht zu (AB) durch I: Das ist die Mittelsenkrechte von [AB].', 'Traccia la retta perpendicolare ad (AB) passante per I: è l’asse di [AB].', 'Traça a reta perpendicular a (AB) que passa por I: é a mediatriz de [AB].'),
      T6('Place un point M sur la médiatrice, hors de [AB].', 'Place a point M on the bisector, off [AB].', 'Coloca un punto M sobre la mediatriz, fuera de [AB].', 'Setz einen Punkt M auf die Mittelsenkrechte, nicht auf [AB].', 'Metti un punto M sull’asse, fuori da [AB].', 'Coloca um ponto M na mediatriz, fora de [AB].'),
      T6('Trace [MA] et [MB] : le triangle MAB est isocèle en M.', 'Draw [MA] and [MB]: triangle MAB is isosceles at M.', 'Traza [MA] y [MB]: el triángulo MAB es isósceles en M.', 'Zeichne [MA] und [MB]: Das Dreieck MAB ist gleichschenklig mit Spitze M.', 'Traccia [MA] e [MB]: il triangolo MAB è isoscele in M.', 'Traça [MA] e [MB]: o triângulo MAB é isósceles em M.')] },
    { id:'o-cercle', titre:T6('Le cercle et son diamètre', 'The circle and its diameter', 'La circunferencia y su diámetro', 'Der Kreis und sein Durchmesser', 'La circonferenza e il suo diametro', 'A circunferência e o seu diâmetro'), etapes:[
      T6('Place un point O.', 'Place a point O.', 'Coloca un punto O.', 'Setz einen Punkt O.', 'Metti un punto O.', 'Coloca um ponto O.'),
      T6('Trace le cercle de centre O et de rayon 3 cm.', 'Draw the circle with centre O and radius 3 cm.', 'Traza la circunferencia de centro O y radio 3 cm.', 'Zeichne den Kreis mit Mittelpunkt O und Radius 3 cm.', 'Traccia la circonferenza di centro O e raggio 3 cm.', 'Traça a circunferência de centro O e raio 3 cm.'),
      T6('Trace une droite passant par O : elle coupe le cercle en E et F.', 'Draw a line through O: it cuts the circle at E and F.', 'Traza una recta que pase por O: corta la circunferencia en E y F.', 'Zeichne eine Gerade durch O: Sie schneidet den Kreis in E und F.', 'Traccia una retta passante per O: taglia la circonferenza in E e F.', 'Traça uma reta que passe por O: corta a circunferência em E e F.'),
      T6('Trace [EF] : c’est un diamètre, il mesure 6 cm.', 'Draw [EF]: it is a diameter, 6 cm long.', 'Traza [EF]: es un diámetro, mide 6 cm.', 'Zeichne [EF]: Das ist ein Durchmesser, 6 cm lang.', 'Traccia [EF]: è un diametro, misura 6 cm.', 'Traça [EF]: é um diâmetro, mede 6 cm.')] },
    { id:'o-triangle', titre:T6('Le triangle de côtés donnés', 'The triangle with given sides', 'El triángulo de lados dados', 'Das Dreieck mit gegebenen Seiten', 'Il triangolo di lati dati', 'O triângulo de lados dados'), etapes:[
      T6('Trace un segment [AB] de 5 cm.', 'Draw a segment [AB] 5 cm long.', 'Traza un segmento [AB] de 5 cm.', 'Zeichne eine Strecke [AB] von 5 cm.', 'Traccia un segmento [AB] di 5 cm.', 'Traça um segmento [AB] de 5 cm.'),
      T6('Trace un arc de cercle de centre A et de rayon 4 cm.', 'Draw an arc with centre A and radius 4 cm.', 'Traza un arco de centro A y radio 4 cm.', 'Zeichne einen Kreisbogen um A mit Radius 4 cm.', 'Traccia un arco di centro A e raggio 4 cm.', 'Traça um arco de centro A e raio 4 cm.'),
      T6('Trace un arc de cercle de centre B et de rayon 3 cm : les deux arcs se coupent en C.', 'Draw an arc with centre B and radius 3 cm: the two arcs meet at C.', 'Traza un arco de centro B y radio 3 cm: los dos arcos se cortan en C.', 'Zeichne einen Kreisbogen um B mit Radius 3 cm: Beide Bögen schneiden sich in C.', 'Traccia un arco di centro B e raggio 3 cm: i due archi si incontrano in C.', 'Traça um arco de centro B e raio 3 cm: os dois arcos cortam-se em C.'),
      T6('Trace [AC] et [BC] : le triangle ABC a des côtés de 5, 4 et 3 cm.', 'Draw [AC] and [BC]: triangle ABC has sides of 5, 4 and 3 cm.', 'Traza [AC] y [BC]: el triángulo ABC tiene lados de 5, 4 y 3 cm.', 'Zeichne [AC] und [BC]: Das Dreieck ABC hat die Seiten 5, 4 und 3 cm.', 'Traccia [AC] e [BC]: il triangolo ABC ha lati di 5, 4 e 3 cm.', 'Traça [AC] e [BC]: o triângulo ABC tem lados de 5, 4 e 3 cm.')] }
  ];

  // ───────── Programmes de calcul ─────────
  const OPS = ['plus', 'moins', 'fois', 'div', 'carre', 'plusx', 'moinsx', 'foisx'], AVEC_NOMBRE = ['plus', 'moins', 'fois', 'div'];
  function calculer(blocs, x){ let v = x; const etapes = [];
    for(const b of blocs){ const n = +b.n;
      v = { plus:v + n, moins:v - n, fois:v * n, div:v / n, carre:v * v, plusx:v + x, moinsx:v - x, foisx:v * x }[b.op]; etapes.push(v); }
    return { v, etapes }; }
  // Expression lisible par le grapheur (js/labo-expr.js) : parenthèses quand il le faut.
  function expression(blocs){ let e = 'x', p = 'atome';   // p : forme de e (atome, somme, produit)
    const par = () => p === 'somme' ? '(' + e + ')' : e, num = n => String(n).replace('-', '−'), nb = n => (+n < 0 ? '(' + num(n) + ')' : num(n));
    for(const b of blocs){ const n = b.n;
      if(b.op === 'plus'){ e = e + ' + ' + nb(n); p = 'somme'; } else if(b.op === 'moins'){ e = e + ' − ' + nb(n); p = 'somme'; }
      else if(b.op === 'fois'){ e = nb(n) + (p === 'somme' ? '(' + e + ')' : p === 'atome' && e === 'x' ? 'x' : ' × ' + e); p = 'produit'; }
      else if(b.op === 'div'){ e = (p === 'atome' ? e : '(' + e + ')') + ' ÷ ' + nb(n); p = 'produit'; }
      else if(b.op === 'carre'){ e = (p === 'atome' ? e : '(' + e + ')') + '²'; p = 'atome'; }
      else if(b.op === 'plusx'){ e = e + ' + x'; p = 'somme'; } else if(b.op === 'moinsx'){ e = e + ' − x'; p = 'somme'; }
      else if(b.op === 'foisx'){ e = par() + ' × x'; p = 'produit'; } }
    return e; }
  const CALCULS = [
    { id:'c-2x3', but:'2x + 3', f:x => 2 * x + 3 },
    { id:'c-3x4', but:'3(x + 4)', f:x => 3 * (x + 4) },
    { id:'c-carre', but:'(x − 1)²', f:x => (x - 1) ** 2 },
    { id:'c-x2p1', but:'x² + 1', f:x => x * x + 1 },
    { id:'c-x2p2x', but:'x² + 2x', f:x => x * x + 2 * x },
    { id:'c-cinq', but:'5', f:() => 5, sansZero:true, titre:T6('Toujours 5, quel que soit le nombre de départ', 'Always 5, whatever the starting number', 'Siempre 5, sea cual sea el número inicial', 'Immer 5, egal welche Startzahl', 'Sempre 5, qualunque sia il numero di partenza', 'Sempre 5, seja qual for o número inicial') },
    { id:'c-double', but:'2x', f:x => 2 * x, min:3, titre:T6('Le double du nombre de départ, en au moins 3 blocs', 'Double the starting number, in at least 3 blocks', 'El doble del número inicial, con al menos 3 bloques', 'Das Doppelte der Startzahl, mit mindestens 3 Bausteinen', 'Il doppio del numero di partenza, con almeno 3 blocchi', 'O dobro do número inicial, com pelo menos 3 blocos') }
  ];
  const OBTENIR = T6('Obtiens', 'Get', 'Obtén', 'Erhalte', 'Ottieni', 'Obtém');
  function verifierCalcul(defi, blocs){
    if(defi.sansZero && blocs.some(b => b.op === 'fois' && +b.n === 0)) return { ok:false, cle:'calcZero' };
    if(defi.min && blocs.length < defi.min) return { ok:false, cle:'calcCourt', n:defi.min };
    for(const x of [-3, -1, 0, 1, 2, 5, 7]){ const a = calculer(blocs, x).v, b = defi.f(x); if(!(Math.abs(a - b) < 1e-9)) return { ok:false, cle:'calcFaux', x, a, b }; }
    return { ok:true }; }

  // ───────── Tortue (algorithmes) ─────────
  // Une ligne : { op:'av'|'dr'|'ga'|'rep'|'fin', n } ; « répéter n fois » va jusqu’au « fin de la répétition » correspondant (ou jusqu’au bout).
  function arbre(lignes){ const racine = [], pile = [racine];
    for(const l of lignes){ if(l.op === 'rep'){ const b = { op:'rep', n:Math.max(0, Math.min(100, Math.round(+l.n || 0))), corps:[] }; pile[pile.length - 1].push(b); pile.push(b.corps); }
      else if(l.op === 'fin'){ if(pile.length < 2) return { erreur:'algoFin' }; pile.pop(); }
      else pile[pile.length - 1].push({ op:l.op, n:+l.n || 0 }); }
    return { arbre:racine }; }
  function tortue(lignes){ const a = arbre(lignes); if(a.erreur) return a;
    const pts = [[0, 0]]; let x = 0, y = 0, cap = 0, mouv = 0;
    const exec = l => { for(const i of l){ if(++mouv > 2000) throw new Error('algoLong');
      if(i.op === 'av'){ x += i.n / 10 * Math.cos(cap * Math.PI / 180); y += i.n / 10 * Math.sin(cap * Math.PI / 180); pts.push([x, y]); }
      else if(i.op === 'dr') cap -= i.n; else if(i.op === 'ga') cap += i.n; else if(i.op === 'rep') for(let k = 0; k < i.n; k++) exec(i.corps); } };
    try{ exec(a.arbre); }catch(e){ return { erreur:'algoLong' }; }
    return { pts }; }
  // Le dessin vu comme un ensemble de petits points (tous les 0,2 carreau), pour comparer deux tracés quel que soit l’ordre.
  function empreinte(pts){ const s = new Set();
    for(let i = 1; i < pts.length; i++){ const [a, b] = [pts[i - 1], pts[i]], n = Math.max(1, Math.ceil(dist(a, b) / 0.2));
      for(let k = 0; k <= n; k++) s.add(Math.round((a[0] + (b[0] - a[0]) * k / n) * 4) / 4 + ',' + Math.round((a[1] + (b[1] - a[1]) * k / n) * 4) / 4); }
    return s; }
  const memeDessin = (p, q) => { const A = empreinte(p), B = empreinte(q); if(!B.size) return false; let diff = 0; for(const k of A) if(!B.has(k)) diff++; for(const k of B) if(!A.has(k)) diff++; return diff <= Math.max(2, 0.04 * B.size); };
  const L = (op, n) => ({ op, n });
  const ALGOS = [
    { id:'a-carre', titre:T6('Un carré de côté 50 pas', 'A square with 50-step sides', 'Un cuadrado de lado 50 pasos', 'Ein Quadrat mit 50 Schritten Seitenlänge', 'Un quadrato di lato 50 passi', 'Um quadrado de lado 50 passos'), modele:[L('rep', 4), L('av', 50), L('dr', 90), L('fin')] },
    { id:'a-triangle', titre:T6('Un triangle équilatéral de côté 60 pas', 'An equilateral triangle with 60-step sides', 'Un triángulo equilátero de lado 60 pasos', 'Ein gleichseitiges Dreieck mit 60 Schritten Seitenlänge', 'Un triangolo equilatero di lato 60 passi', 'Um triângulo equilátero de lado 60 passos'), modele:[L('rep', 3), L('av', 60), L('ga', 120), L('fin')] },
    { id:'a-rectangle', titre:T6('Un rectangle de 80 pas sur 40', 'An 80 by 40-step rectangle', 'Un rectángulo de 80 por 40 pasos', 'Ein Rechteck von 80 auf 40 Schritte', 'Un rettangolo di 80 per 40 passi', 'Um retângulo de 80 por 40 passos'), modele:[L('rep', 2), L('av', 80), L('ga', 90), L('av', 40), L('ga', 90), L('fin')] },
    { id:'a-hexagone', titre:T6('Un hexagone régulier de côté 40 pas', 'A regular hexagon with 40-step sides', 'Un hexágono regular de lado 40 pasos', 'Ein regelmäßiges Sechseck mit 40 Schritten Seitenlänge', 'Un esagono regolare di lato 40 passi', 'Um hexágono regular de lado 40 passos'), modele:[L('rep', 6), L('av', 40), L('ga', 60), L('fin')] },
    { id:'a-escalier', titre:T6('Un escalier de 4 marches de 20 pas', 'A staircase of 4 steps, 20 each', 'Una escalera de 4 peldaños de 20 pasos', 'Eine Treppe mit 4 Stufen zu je 20 Schritten', 'Una scala di 4 gradini da 20 passi', 'Uma escada de 4 degraus de 20 passos'), modele:[L('rep', 4), L('av', 20), L('ga', 90), L('av', 20), L('dr', 90), L('fin')] },
    { id:'a-etoile', titre:T6('Une étoile à 5 branches de 100 pas', 'A 5-pointed star, 100 steps per line', 'Una estrella de 5 puntas de 100 pasos', 'Ein fünfzackiger Stern mit 100 Schritten pro Strich', 'Una stella a 5 punte da 100 passi', 'Uma estrela de 5 pontas de 100 passos'), modele:[L('rep', 5), L('av', 100), L('dr', 144), L('fin')] }
  ];
  // Le symétrique (tourner à gauche au lieu de droite) est accepté : la figure est la même.
  function verifierAlgo(defi, lignes){ const r = tortue(lignes); if(r.erreur) return { ok:false, cle:r.erreur };
    const m = tortue(defi.modele).pts, sym = m.map(([x, y]) => [x, -y]);
    return memeDessin(r.pts, m) || memeDessin(r.pts, sym) ? { ok:true } : { ok:false, cle:'algoFaux' }; }
  function enPython(lignes){ const o = ['from turtle import *', '']; let ind = 0;
    for(const l of lignes){ const p = '    '.repeat(ind), n = Math.round(+l.n || 0);
      if(l.op === 'av') o.push(p + 'forward(' + n + ')'); else if(l.op === 'dr') o.push(p + 'right(' + n + ')'); else if(l.op === 'ga') o.push(p + 'left(' + n + ')');
      else if(l.op === 'rep'){ o.push(p + 'for i in range(' + n + '):'); ind++; } else if(l.op === 'fin' && ind > 0) ind--; }
    if(o[o.length - 1].endsWith(':')) o.push('    '.repeat(ind) + 'pass');
    return o.join('\n'); }

  // ───────── Interface ─────────
  const etat = { mode:'construction', ic:0, io:0, choisi:[], icalc:0, blocs:[{ op:'fois', n:2 }, { op:'plus', n:3 }], xTest:4, ialgo:0, lignes:[L('av', 50), L('dr', 90)] };
  let C = null, bT = null;
  const tr = (k, v) => { const s = (TX[k] || [k])[C.LI] || TX[k][0]; return v ? s.replace(/\{(\w+)\}/g, (a, x) => v[x] != null ? (typeof v[x] === 'number' ? C.nb(v[x]) : v[x]) : a) : s; };
  const T = x => x[C.LI] || x[0];
  function sousOnglets(){ return '<nav class="labo-sous" role="tablist">' + ['construction', 'ordre', 'calcul', 'algo'].map(m => '<button data-pm="' + m + '" class="labo-outil' + (m === etat.mode ? ' actif' : '') + '" aria-selected="' + (m === etat.mode) + '">' + C.esc(tr('m_' + m)) + '</button>').join('') + '</nav>'; }
  const choixDefis = (liste, i, attr, titre) => '<p class="labo-defis">' + liste.map((d, k) => '<button class="labo-puce' + (k === i ? ' actif' : '') + '" data-' + attr + '="' + k + '">' + C.esc(tr('defi') + ' ' + (k + 1) + ' · ' + titre(d)) + '</button>').join('') + '</p>';
  function ouvrir(ctx, opt){ C = ctx; if(opt && opt.mode) etat.mode = opt.mode; ({ construction, ordre, calcul, algo })[etat.mode](); }
  function brancherSous(){ document.querySelectorAll('[data-pm]').forEach(b => b.onclick = () => { etat.mode = b.dataset.pm; C.liberer(); ouvrir(C); }); }

  function construction(){
    const d = CONSTRUCTIONS[etat.ic];
    const entete = sousOnglets() + '<p class="labo-intro">' + C.esc(tr('introC')) + '</p>' + choixDefis(CONSTRUCTIONS, etat.ic, 'ic', x => T(x.titre)) +
      '<ol class="labo-etapes">' + d.etapes.map(e => '<li>' + C.esc(T(e)) + '</li>').join('') + '</ol>';
    C.geometrie({ entete, libelle:tr('verifier'), verifier:dn => d.ok(dn) ? { ok:true, texte:tr('bravo') } : { ok:false, texte:tr('pasEncore') },
      apres:() => { brancherSous(); document.querySelectorAll('[data-ic]').forEach(b => b.onclick = () => { etat.ic = +b.dataset.ic; C.liberer(); construction(); }); } });
  }
  function ordre(){
    const d = ORDRES[etat.io], n = d.etapes.length;
    // Mélange fixe (toujours le même pour un défi) : l’élève peut recommencer sans que tout bouge.
    const melange = d.etapes.map((e, i) => i).sort((a, b) => ((a * 7 + 3) % n) - ((b * 7 + 3) % n));
    C.$('labo').innerHTML = '<section class="labo-panneau">' + sousOnglets() + '<p class="labo-intro">' + C.esc(tr('introO')) + '</p>' + choixDefis(ORDRES, etat.io, 'io', x => T(x.titre)) +
      '<div class="labo-ordre"><div>' + melange.filter(i => !etat.choisi.includes(i)).map(i => '<button class="labo-etape" data-et="' + i + '">' + C.esc(T(d.etapes[i])) + '</button>').join('') + '</div>' +
      '<div><h2>' + C.esc(tr('tonProg')) + '</h2><ol class="labo-etapes">' + etat.choisi.map(i => '<li>' + C.esc(T(d.etapes[i])) + '</li>').join('') + '</ol></div></div>' +
      '<div class="labo-actions"><button class="labo-bouton" id="ordre-raz">' + C.esc(tr('recommencer')) + '</button></div><p class="labo-verdict" id="verdict-ordre" role="status"></p></section>';
    brancherSous();
    document.querySelectorAll('[data-io]').forEach(b => b.onclick = () => { etat.io = +b.dataset.io; etat.choisi = []; ordre(); });
    document.querySelectorAll('[data-et]').forEach(b => b.onclick = () => { etat.choisi.push(+b.dataset.et); ordre(); });
    C.$('ordre-raz').onclick = () => { etat.choisi = []; ordre(); };
    if(etat.choisi.length === n){ const r = verifierOrdre(etat.choisi), v = C.$('verdict-ordre');
      v.textContent = r.ok ? tr('bravo') : tr('ordreFaux', { n:String(r.n) }); v.className = 'labo-verdict ' + (r.ok ? 'bon' : 'faux'); }
  }
  const verifierOrdre = ch => { const k = ch.findIndex((e, i) => e !== i); return k < 0 ? { ok:true } : { ok:false, n:k + 1 }; };

  function calcul(){
    const libre = etat.icalc >= CALCULS.length, d = CALCULS[etat.icalc];
    const titre = x => x.titre ? T(x.titre) : T(OBTENIR) + ' ' + x.but;
    const opt = o => '<option value="' + o + '">' + C.esc(tr('op_' + o)) + '</option>';
    C.$('labo').innerHTML = '<section class="labo-panneau">' + sousOnglets() + '<p class="labo-intro">' + C.esc(tr('introCalc')) + '</p>' +
      choixDefis(CALCULS.concat([{ libre:true }]), etat.icalc, 'icalc', x => x.libre ? tr('libre') : titre(x)) +
      '<ol class="labo-blocs"><li class="labo-bloc depart">' + C.esc(tr('choisis')) + '</li>' + etat.blocs.map((b, i) => '<li class="labo-bloc"><select data-bop="' + i + '">' + OPS.map(opt).join('') + '</select>' +
        (AVEC_NOMBRE.includes(b.op) ? ' <input type="number" step="any" data-bn="' + i + '" value="' + C.esc(b.n) + '">' : '') +
        ' <button class="labo-mini" data-bh="' + i + '" aria-label="↑">↑</button><button class="labo-mini" data-bb="' + i + '" aria-label="↓">↓</button><button class="labo-mini" data-bx="' + i + '" aria-label="✕">✕</button></li>').join('') + '</ol>' +
      '<div class="labo-actions"><button class="labo-bouton" id="bloc-plus">' + C.esc(tr('ajouterBloc')) + '</button>' + (libre ? '' : '<button class="labo-bouton plein" id="calc-verif">' + C.esc(tr('verifier')) + '</button>') + '</div>' +
      '<p class="labo-verdict" id="verdict-calc" role="status"></p>' +
      '<p>' + C.esc(tr('tester')) + ' x = <input type="number" step="any" id="x-test" value="' + C.esc(etat.xTest) + '"></p><p class="labo-trace" id="trace-calc"></p>' +
      '<p><strong>' + C.esc(tr('expression')) + ' :</strong> <span id="expr-calc" class="labo-expr"></span></p><div class="labo-actions"><button class="labo-bouton" id="calc-graph">' + C.esc(tr('voirGraph')) + '</button></div></section>';
    brancherSous();
    etat.blocs.forEach((b, i) => { document.querySelector('[data-bop="' + i + '"]').value = b.op; });
    document.querySelectorAll('[data-icalc]').forEach(b => b.onclick = () => { etat.icalc = +b.dataset.icalc; calcul(); });
    document.querySelectorAll('[data-bop]').forEach(s => s.onchange = () => { const b = etat.blocs[+s.dataset.bop]; b.op = s.value; if(AVEC_NOMBRE.includes(b.op) && b.n == null) b.n = 2; calcul(); });
    document.querySelectorAll('[data-bn]').forEach(s => s.oninput = () => { etat.blocs[+s.dataset.bn].n = s.value === '' ? 0 : +s.value; majCalcul(); });
    const bouge = (i, j) => { if(j < 0 || j >= etat.blocs.length) return; [etat.blocs[i], etat.blocs[j]] = [etat.blocs[j], etat.blocs[i]]; calcul(); };
    document.querySelectorAll('[data-bh]').forEach(b => b.onclick = () => bouge(+b.dataset.bh, +b.dataset.bh - 1));
    document.querySelectorAll('[data-bb]').forEach(b => b.onclick = () => bouge(+b.dataset.bb, +b.dataset.bb + 1));
    document.querySelectorAll('[data-bx]').forEach(b => b.onclick = () => { etat.blocs.splice(+b.dataset.bx, 1); calcul(); });
    C.$('bloc-plus').onclick = () => { if(etat.blocs.length < 12){ etat.blocs.push({ op:'plus', n:1 }); calcul(); } };
    C.$('x-test').oninput = e => { etat.xTest = e.target.value === '' ? 0 : +e.target.value; majCalcul(); };
    C.$('calc-graph').onclick = () => C.grapheur(expression(etat.blocs).replace(/×/g, '*').replace(/÷/g, '/'));
    if(!libre) C.$('calc-verif').onclick = () => { const r = verifierCalcul(d, etat.blocs), v = C.$('verdict-calc'); v.textContent = r.ok ? tr('bravo') : tr(r.cle, r); v.className = 'labo-verdict ' + (r.ok ? 'bon' : 'faux'); };
    majCalcul();
  }
  function majCalcul(){ const x = +etat.xTest || 0, r = calculer(etat.blocs, x);
    C.$('trace-calc').textContent = [C.nb(x)].concat(r.etapes.map(C.nb)).join(' → ') + '   (' + tr('resultat') + ' : ' + C.nb(r.v) + ')';
    C.$('expr-calc').textContent = expression(etat.blocs); }

  function algo(){
    const d = ALGOS[etat.ialgo];
    const blocTxt = l => l.op === 'rep' ? tr('b_rep') + ' <input type="number" min="0" max="100" data-ln="' + l.i + '" value="' + C.esc(l.n) + '"> ' + C.esc(tr('fois')) :
      l.op === 'fin' ? C.esc(tr('b_fin')) : C.esc(tr('b_' + l.op)) + ' <input type="number" step="any" data-ln="' + l.i + '" value="' + C.esc(l.n) + '"> ' + C.esc(tr(l.op === 'av' ? 'pas' : 'degres'));
    let ind = 0; const vues = etat.lignes.map((l, i) => { if(l.op === 'fin') ind = Math.max(0, ind - 1); const v = { l:Object.assign({ i }, l), ind }; if(l.op === 'rep') ind++; return v; });
    C.$('labo').innerHTML = '<section class="labo-panneau">' + sousOnglets() + '<p class="labo-intro">' + C.esc(tr('introAlgo')) + '</p>' + choixDefis(ALGOS, etat.ialgo, 'ialgo', x => T(x.titre)) +
      '<div class="labo-algo"><div><div class="labo-outils">' + ['av', 'dr', 'ga', 'rep', 'fin'].map(o => '<button class="labo-outil bloc-' + o + '" data-ajout="' + o + '">+ ' + C.esc(tr('b_' + o)) + '</button>').join('') + '</div>' +
      '<ol class="labo-blocs">' + vues.map(({ l, ind }) => '<li class="labo-bloc bloc-' + l.op + '" style="margin-left:' + (ind * 1.6) + 'rem">' + blocTxt(l) +
        ' <button class="labo-mini" data-lh="' + l.i + '" aria-label="↑">↑</button><button class="labo-mini" data-lb="' + l.i + '" aria-label="↓">↓</button><button class="labo-mini" data-lx="' + l.i + '" aria-label="✕">✕</button></li>').join('') + '</ol>' +
      '<div class="labo-actions"><button class="labo-bouton" id="algo-go">' + C.esc(tr('executer')) + '</button><button class="labo-bouton plein" id="algo-verif">' + C.esc(tr('verifier')) + '</button><button class="labo-bouton" id="algo-raz">' + C.esc(tr('recommencer')) + '</button></div>' +
      '<p class="labo-verdict" id="verdict-algo" role="status"></p><details class="labo-valeurs" open><summary>' + C.esc(tr('python')) + '</summary><pre class="labo-python" id="python"></pre></details></div>' +
      '<div id="tableau-tortue" class="labo-tableau jxgbox"></div></div></section>';
    brancherSous();
    document.querySelectorAll('[data-ialgo]').forEach(b => b.onclick = () => { etat.ialgo = +b.dataset.ialgo; C.liberer(); algo(); });
    document.querySelectorAll('[data-ajout]').forEach(b => b.onclick = () => { if(etat.lignes.length < 40){ const o = b.dataset.ajout; etat.lignes.push(L(o, o === 'av' ? 50 : o === 'rep' ? 4 : o === 'fin' ? undefined : 90)); C.liberer(); algo(); } });
    document.querySelectorAll('[data-ln]').forEach(s => s.oninput = () => { etat.lignes[+s.dataset.ln].n = s.value === '' ? 0 : +s.value; dessiner(); });
    const bouge = (i, j) => { if(j < 0 || j >= etat.lignes.length) return; [etat.lignes[i], etat.lignes[j]] = [etat.lignes[j], etat.lignes[i]]; C.liberer(); algo(); };
    document.querySelectorAll('[data-lh]').forEach(b => b.onclick = () => bouge(+b.dataset.lh, +b.dataset.lh - 1));
    document.querySelectorAll('[data-lb]').forEach(b => b.onclick = () => bouge(+b.dataset.lb, +b.dataset.lb + 1));
    document.querySelectorAll('[data-lx]').forEach(b => b.onclick = () => { etat.lignes.splice(+b.dataset.lx, 1); C.liberer(); algo(); });
    C.$('algo-raz').onclick = () => { etat.lignes = []; C.liberer(); algo(); };
    C.$('algo-go').onclick = dessiner;
    C.$('algo-verif').onclick = () => { dessiner(); const r = verifierAlgo(d, etat.lignes), v = C.$('verdict-algo'); v.textContent = r.ok ? tr('bravo') : tr(r.cle); v.className = 'labo-verdict ' + (r.ok ? 'bon' : 'faux'); };
    tracesT = [];
    bT = JXG.JSXGraph.initBoard('tableau-tortue', Object.assign(C.OPTIONS([-12, 12, 12, -12], false), { showNavigation:false }));
    C.retenirTableau(bT);
    dessiner();
  }
  let tracesT = [];
  function dessiner(){
    C.$('python').textContent = enPython(etat.lignes);
    if(!bT) return; bT.suspendUpdate(); for(const o of tracesT) bT.removeObject(o); tracesT = [];
    const m = tortue(ALGOS[etat.ialgo].modele).pts;
    tracesT.push(bT.create('curve', [m.map(p => p[0]), m.map(p => p[1])], { strokeColor:'#B8B0E8', strokeWidth:6, dash:2, highlight:false, fixed:true }));
    const r = tortue(etat.lignes), v = C.$('verdict-algo');
    if(r.erreur){ v.textContent = tr(r.erreur); v.className = 'labo-verdict faux'; }
    else { v.textContent = ''; v.className = 'labo-verdict';
      tracesT.push(bT.create('curve', [r.pts.map(p => p[0]), r.pts.map(p => p[1])], { strokeColor:'#0B8E6E', strokeWidth:3, highlight:false, fixed:true }));
      const f = r.pts[r.pts.length - 1]; tracesT.push(bT.create('point', [f[0], f[1]], { name:'🐢', size:5, fillColor:'#22D8A8', strokeColor:'#1B1446', fixed:true, label:{ offset:[6, 8] } })); }
    bT.unsuspendUpdate();
  }

  window.LABO_PROGRAMMES = { nom:l => TX.nom[Math.max(0, LLX.indexOf(l))], ouvrir, TX, CONSTRUCTIONS, ORDRES, CALCULS, ALGOS,
    polygones, calculer, expression, verifierCalcul, tortue, verifierAlgo, enPython, verifierOrdre };
})();
