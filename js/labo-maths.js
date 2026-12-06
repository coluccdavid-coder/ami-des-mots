// Ami des mots — v12.69 : 📐 le Labo maths.
// • Grapheur : jusqu’à 4 fonctions tapées comme sur la copie (2x+3, x², sin x, √x…), point mobile, tableau de valeurs.
// • Géométrie : points, segments, droites, cercles, milieux, avec les longueurs mises à jour quand on déplace un point.
// v12.89 : ❓ mode d’emploi de chaque onglet (but, étapes, défis « Essaie ceci »), dans js/labo-aide.js.
// v12.80 : 🧊 onglet 3D (js/labo-3d.js) : solides, sections, surfaces z = f(x, y), points dans l’espace.
// v12.78 (comme GeoGebra, sans rien d’extérieur) : curseurs a, b, c, tangente en M, zéros, extremums et intersections des courbes ;
//   intersections, perpendiculaires, parallèles, médiatrices, bissectrices, polygones (aire, périmètre) et angles (en degrés).
// Les deux marchent hors ligne, sans service extérieur (JSXGraph, licence MIT, est servi par le site lui-même).
// • GeoGebra : l’appli officielle, ouverte sur son propre site (nouvel onglet) : aucun code extérieur dans Ami des mots.
//   Service externe gratuit pour un usage NON commercial : l’onglet disparaît dès que l’offre payante est allumée,
//   sauf si une licence GeoGebra a été obtenue (CONFIG_JEU.GEOGEBRA_LICENCE).
(function(){
  'use strict';
  const LL = ['fr', 'en', 'es', 'de', 'it', 'pt'];
  const langue = (() => { let l = ''; try{ l = (JSON.parse(localStorage.getItem('amidesmots:v2') || '{}') || {}).ui || ''; }catch(e){}
    if(!LL.includes(l)) l = String(navigator.language || 'fr').slice(0, 2).toLowerCase(); return LL.includes(l) ? l : 'fr'; })();
  const T6 = (...x) => x;
  const TX = {
    titre:T6('📐 Labo maths', '📐 Maths lab', '📐 Laboratorio de mates', '📐 Mathe-Labor', '📐 Laboratorio di matematica', '📐 Laboratório de matemática'),
    retour:T6('← Retour', '← Back', '← Volver', '← Zurück', '← Indietro', '← Voltar'),
    tabG:T6('📈 Grapheur', '📈 Graph plotter', '📈 Graficador', '📈 Funktionsplotter', '📈 Grafici', '📈 Traçador de gráficos'),
    tabGeo:T6('📐 Géométrie', '📐 Geometry', '📐 Geometría', '📐 Geometrie', '📐 Geometria', '📐 Geometria'),
    tabGgb:T6('🌐 GeoGebra', '🌐 GeoGebra', '🌐 GeoGebra', '🌐 GeoGebra', '🌐 GeoGebra', '🌐 GeoGebra'),
    introG:T6('Tape une fonction comme sur ta copie : 2x+3, x², 3(x−1), sin x, √x, e^x, ln(x), |x|… Puis fais glisser le point M sur la courbe.',
      'Type a function as you would write it: 2x+3, x², 3(x−1), sin x, √x, e^x, ln(x), |x|… Then slide point M along the curve.',
      'Escribe una función como en tu cuaderno: 2x+3, x², 3(x−1), sin x, √x, e^x, ln(x), |x|… Luego desliza el punto M por la curva.',
      'Gib eine Funktion so ein, wie du sie schreibst: 2x+3, x², 3(x−1), sin x, √x, e^x, ln(x), |x|… Dann schieb Punkt M über den Graphen.',
      'Scrivi una funzione come sul quaderno: 2x+3, x², 3(x−1), sin x, √x, e^x, ln(x), |x|… Poi fai scorrere il punto M sulla curva.',
      'Escreve uma função como no caderno: 2x+3, x², 3(x−1), sin x, √x, e^x, ln(x), |x|… Depois desliza o ponto M ao longo da curva.'),
    tracer:T6('Tracer', 'Plot', 'Trazar', 'Zeichnen', 'Traccia', 'Traçar'),
    ajouter:T6('+ une fonction', '+ a function', '+ una función', '+ eine Funktion', '+ una funzione', '+ uma função'),
    exemples:T6('Exemples :', 'Examples:', 'Ejemplos:', 'Beispiele:', 'Esempi:', 'Exemplos:'),
    recentrer:T6('Recentrer', 'Recentre', 'Recentrar', 'Zentrieren', 'Ricentra', 'Recentrar'),
    tableau:T6('Tableau de valeurs de f', 'Table of values of f', 'Tabla de valores de f', 'Wertetabelle von f', 'Tabella dei valori di f', 'Tabela de valores de f'),
    de:T6('de', 'from', 'de', 'von', 'da', 'de'), a:T6('à', 'to', 'a', 'bis', 'a', 'a'), pas:T6('pas', 'step', 'paso', 'Schritt', 'passo', 'passo'),
    nonDef:T6('non définie', 'undefined', 'no definida', 'nicht definiert', 'non definita', 'não definida'),
    // Erreurs de saisie : la vanne vise la faute de frappe, jamais l’élève.
    e_vide:T6('Écris une fonction de x, par exemple 2x+3. ✏️', 'Write a function of x, for example 2x+3. ✏️', 'Escribe una función de x, por ejemplo 2x+3. ✏️', 'Schreib eine Funktion von x, zum Beispiel 2x+3. ✏️', 'Scrivi una funzione di x, per esempio 2x+3. ✏️', 'Escreve uma função de x, por exemplo 2x+3. ✏️'),
    e_long:T6('Expression trop longue : même Prof Pi s’essouffle. 😮‍💨', 'Expression too long: even Prof Pi is out of breath. 😮‍💨', 'Expresión demasiado larga: hasta Prof Pi se queda sin aliento. 😮‍💨', 'Ausdruck zu lang: Selbst Prof Pi kommt da aus der Puste. 😮‍💨', 'Espressione troppo lunga: perfino Prof Pi resta senza fiato. 😮‍💨', 'Expressão demasiado longa: até o Prof Pi fica sem fôlego. 😮‍💨'),
    e_inconnu:T6('Un mot inconnu s’est glissé dedans : les lettres permises sont x, et a, b, c pour les curseurs. 🕵️', 'An unknown word slipped in: the letters allowed are x, plus a, b, c for the sliders. 🕵️', 'Se coló una palabra desconocida: las letras permitidas son x, y a, b, c para los deslizadores. 🕵️', 'Ein unbekanntes Wort hat sich eingeschlichen: Erlaubt sind x sowie a, b, c für Schieberegler. 🕵️', 'Si è infilata una parola sconosciuta: le lettere permesse sono x, e a, b, c per i cursori. 🕵️', 'Infiltrou-se uma palavra desconhecida: as letras permitidas são x, e a, b, c para os cursores. 🕵️'),
    e_caractere:T6('Un caractère bizarre s’est invité : garde les chiffres, x, + − × ÷ ^ et les parenthèses. 🧐', 'A strange character turned up: stick to digits, x, + − × ÷ ^ and brackets. 🧐', 'Se coló un carácter raro: usa cifras, x, + − × ÷ ^ y paréntesis. 🧐', 'Ein seltsames Zeichen ist aufgetaucht: Nimm Ziffern, x, + − × ÷ ^ und Klammern. 🧐', 'È spuntato un carattere strano: usa cifre, x, + − × ÷ ^ e parentesi. 🧐', 'Apareceu um carácter estranho: usa algarismos, x, + − × ÷ ^ e parênteses. 🧐'),
    e_attendu:T6('Il manque un morceau entre deux signes : relis l’écriture. 🧩', 'A piece is missing between two signs: reread what you typed. 🧩', 'Falta un trozo entre dos signos: relee lo que escribiste. 🧩', 'Zwischen zwei Zeichen fehlt ein Stück: Lies deine Eingabe noch einmal. 🧩', 'Manca un pezzo tra due segni: rileggi quello che hai scritto. 🧩', 'Falta um pedaço entre dois sinais: relê o que escreveste. 🧩'),
    e_fin:T6('L’expression s’arrête en plein vol : il manque la fin. 🛬', 'The expression stops mid-flight: the end is missing. 🛬', 'La expresión se corta en pleno vuelo: falta el final. 🛬', 'Der Ausdruck bricht mitten im Flug ab: Das Ende fehlt. 🛬', 'L’espressione si ferma a metà volo: manca la fine. 🛬', 'A expressão para a meio do voo: falta o fim. 🛬'),
    e_parenthese:T6('Une parenthèse fermante est seule : sa jumelle est partie en récré. ( )', 'A closing bracket is all alone: its twin went out to play. ( )', 'Un paréntesis de cierre está solo: su gemelo se fue al recreo. ( )', 'Eine schließende Klammer ist allein: Ihr Zwilling ist in der Pause. ( )', 'Una parentesi chiusa è rimasta sola: la sua gemella è andata in ricreazione. ( )', 'Um parêntese de fecho está sozinho: o gémeo foi para o recreio. ( )'),
    e_argument:T6('Une fonction sans rien à calculer : écris par exemple sin(x). 🎯', 'A function with nothing to work on: write for example sin(x). 🎯', 'Una función sin nada que calcular: escribe por ejemplo sin(x). 🎯', 'Eine Funktion ohne Inhalt: Schreib zum Beispiel sin(x). 🎯', 'Una funzione senza niente da calcolare: scrivi per esempio sin(x). 🎯', 'Uma função sem nada para calcular: escreve por exemplo sin(x). 🎯'),
    // Géométrie
    introGeo:T6('Choisis un outil, puis clique sur la figure. Les points se déplacent à la main : les mesures suivent.', 'Pick a tool, then click on the figure. Points can be dragged: measurements follow.', 'Elige una herramienta y haz clic en la figura. Los puntos se pueden arrastrar: las medidas se actualizan.', 'Wähl ein Werkzeug und klick auf die Figur. Punkte lassen sich ziehen: Messwerte passen sich an.', 'Scegli uno strumento, poi clicca sulla figura. I punti si trascinano: le misure seguono.', 'Escolhe uma ferramenta e clica na figura. Os pontos podem ser arrastados: as medidas acompanham.'),
    o_point:T6('Point', 'Point', 'Punto', 'Punkt', 'Punto', 'Ponto'), o_segment:T6('Segment', 'Segment', 'Segmento', 'Strecke', 'Segmento', 'Segmento'),
    o_droite:T6('Droite', 'Line', 'Recta', 'Gerade', 'Retta', 'Reta'), o_cercle:T6('Cercle', 'Circle', 'Circunferencia', 'Kreis', 'Circonferenza', 'Circunferência'),
    o_milieu:T6('Milieu', 'Midpoint', 'Punto medio', 'Mittelpunkt', 'Punto medio', 'Ponto médio'), o_bouger:T6('Déplacer', 'Move', 'Mover', 'Verschieben', 'Sposta', 'Mover'),
    annuler:T6('↶ Annuler', '↶ Undo', '↶ Deshacer', '↶ Rückgängig', '↶ Annulla', '↶ Anular'), vider:T6('Tout effacer', 'Clear all', 'Borrar todo', 'Alles löschen', 'Cancella tutto', 'Apagar tudo'),
    aimant:T6('Aimanter à la grille', 'Snap to grid', 'Ajustar a la cuadrícula', 'Am Raster einrasten', 'Aggancia alla griglia', 'Ajustar à grelha'),
    a_point:T6('Clique pour placer un point.', 'Click to place a point.', 'Haz clic para colocar un punto.', 'Klick, um einen Punkt zu setzen.', 'Clicca per mettere un punto.', 'Clica para colocar um ponto.'),
    a_deux:T6('Clique sur deux points (ou à deux endroits vides).', 'Click two points (or two empty places).', 'Haz clic en dos puntos (o en dos sitios vacíos).', 'Klick auf zwei Punkte (oder zwei freie Stellen).', 'Clicca su due punti (o in due punti vuoti).', 'Clica em dois pontos (ou em dois sítios vazios).'),
    a_cercle:T6('Clique sur le centre, puis sur un point du cercle.', 'Click the centre, then a point on the circle.', 'Haz clic en el centro y luego en un punto de la circunferencia.', 'Klick auf den Mittelpunkt, dann auf einen Punkt des Kreises.', 'Clicca sul centro, poi su un punto della circonferenza.', 'Clica no centro e depois num ponto da circunferência.'),
    a_bouger:T6('Fais glisser les points pour déformer la figure.', 'Drag the points to reshape the figure.', 'Arrastra los puntos para deformar la figura.', 'Zieh die Punkte, um die Figur zu verformen.', 'Trascina i punti per deformare la figura.', 'Arrasta os pontos para deformar a figura.'),
    // v12.78 : curseurs, tangente, points remarquables (grapheur) ; intersection, perpendiculaire, parallèle, médiatrice, bissectrice, polygone, angle (géométrie).
    curseurs:T6('Curseurs : tape a, b ou c dans une fonction (par exemple a(x − b)² + c), puis fais-les glisser.', 'Sliders: type a, b or c in a function (for example a(x − b)² + c), then slide them.', 'Deslizadores: escribe a, b o c en una función (por ejemplo a(x − b)² + c) y luego muévelos.', 'Schieberegler: Schreib a, b oder c in eine Funktion (zum Beispiel a(x − b)² + c) und verschieb sie dann.', 'Cursori: scrivi a, b o c in una funzione (per esempio a(x − b)² + c), poi falli scorrere.', 'Cursores: escreve a, b ou c numa função (por exemplo a(x − b)² + c) e depois desliza-os.'),
    tangente:T6('Tangente en M', 'Tangent at M', 'Tangente en M', 'Tangente in M', 'Tangente in M', 'Tangente em M'),
    pente:T6('nombre dérivé', 'derivative', 'derivada', 'Ableitung', 'derivata', 'derivada'),
    eqTangente:T6('tangente', 'tangent', 'tangente', 'Tangente', 'tangente', 'tangente'),
    remarquables:T6('🔎 Points remarquables', '🔎 Key points', '🔎 Puntos notables', '🔎 Besondere Punkte', '🔎 Punti notevoli', '🔎 Pontos notáveis'),
    r_zero:T6('s’annule en', 'is zero at', 'se anula en', 'hat eine Nullstelle bei', 'si annulla in', 'anula-se em'),
    r_min:T6('minimum local', 'local minimum', 'mínimo local', 'lokales Minimum', 'minimo locale', 'mínimo local'),
    r_max:T6('maximum local', 'local maximum', 'máximo local', 'lokales Maximum', 'massimo locale', 'máximo local'),
    r_inter:T6('se coupent en', 'meet at', 'se cortan en', 'schneiden sich in', 'si intersecano in', 'intersetam-se em'),
    r_rien:T6('Aucun point remarquable dans la fenêtre : déplace ou dézoome le graphique.', 'No key point in the window: move or zoom out the graph.', 'Ningún punto notable en la ventana: mueve o aleja el gráfico.', 'Kein besonderer Punkt im Fenster: Verschieb das Bild oder zoom heraus.', 'Nessun punto notevole nella finestra: sposta o rimpicciolisci il grafico.', 'Nenhum ponto notável na janela: move ou afasta o gráfico.'),
    o_inter:T6('Intersection', 'Intersection', 'Intersección', 'Schnittpunkt', 'Intersezione', 'Interseção'),
    o_perp:T6('Perpendiculaire', 'Perpendicular', 'Perpendicular', 'Senkrechte', 'Perpendicolare', 'Perpendicular'),
    o_para:T6('Parallèle', 'Parallel', 'Paralela', 'Parallele', 'Parallela', 'Paralela'),
    o_mediatrice:T6('Médiatrice', 'Perpendicular bisector', 'Mediatriz', 'Mittelsenkrechte', 'Asse', 'Mediatriz'),
    o_bissectrice:T6('Bissectrice', 'Angle bisector', 'Bisectriz', 'Winkelhalbierende', 'Bisettrice', 'Bissetriz'),
    o_polygone:T6('Polygone', 'Polygon', 'Polígono', 'Vieleck', 'Poligono', 'Polígono'),
    o_angle:T6('Angle', 'Angle', 'Ángulo', 'Winkel', 'Angolo', 'Ângulo'),
    a_inter:T6('Clique sur deux lignes (droites, segments ou cercles) : leurs points communs apparaissent.', 'Click two lines (lines, segments or circles): their common points appear.', 'Haz clic en dos líneas (rectas, segmentos o circunferencias): aparecen sus puntos comunes.', 'Klick auf zwei Linien (Geraden, Strecken oder Kreise): Ihre gemeinsamen Punkte erscheinen.', 'Clicca su due linee (rette, segmenti o circonferenze): compaiono i loro punti comuni.', 'Clica em duas linhas (retas, segmentos ou circunferências): aparecem os seus pontos comuns.'),
    a_ligne:T6('Clique sur une droite (ou un segment), puis sur le point par lequel elle doit passer.', 'Click a line (or a segment), then the point it must go through.', 'Haz clic en una recta (o un segmento) y luego en el punto por el que debe pasar.', 'Klick auf eine Gerade (oder Strecke), dann auf den Punkt, durch den sie gehen soll.', 'Clicca su una retta (o un segmento), poi sul punto da cui deve passare.', 'Clica numa reta (ou num segmento) e depois no ponto por onde ela deve passar.'),
    a_trois:T6('Clique sur trois points : le sommet de l’angle en deuxième.', 'Click three points: the vertex of the angle second.', 'Haz clic en tres puntos: el vértice del ángulo en segundo lugar.', 'Klick auf drei Punkte: den Scheitel des Winkels als zweiten.', 'Clicca su tre punti: il vertice dell’angolo per secondo.', 'Clica em três pontos: o vértice do ângulo em segundo lugar.'),
    a_polygone:T6('Clique sur les sommets un par un, puis de nouveau sur le premier pour fermer.', 'Click the vertices one by one, then the first one again to close it.', 'Haz clic en los vértices uno a uno y luego otra vez en el primero para cerrar.', 'Klick nacheinander auf jede Ecke, dann noch einmal auf deine erste, um zu schließen.', 'Clicca sui vertici uno alla volta, poi di nuovo sul primo per chiudere.', 'Clica nos vértices um a um e depois outra vez no primeiro para fechar.'),
    et:T6('et', 'and', 'y', 'und', 'e', 'e'),
    aire:T6('aire', 'area', 'área', 'Fläche', 'area', 'área'), perimetre:T6('périmètre', 'perimeter', 'perímetro', 'Umfang', 'perimetro', 'perímetro'),
    mesures:T6('Mesures', 'Measurements', 'Medidas', 'Messwerte', 'Misure', 'Medidas'),
    rayon:T6('rayon', 'radius', 'radio', 'Radius', 'raggio', 'raio'), rien:T6('Rien pour l’instant : place un premier point.', 'Nothing yet: place a first point.', 'Nada por ahora: coloca un primer punto.', 'Noch nichts: Setz einen ersten Punkt.', 'Ancora niente: metti un primo punto.', 'Ainda nada: coloca um primeiro ponto.'),
    // GeoGebra
    introGgb:T6('GeoGebra est une appli de maths extérieure (geogebra.org). Elle s’ouvre dans un nouvel onglet, sur son propre site : elle a besoin d’Internet et ne voit ni ton profil ni ta progression.',
      'GeoGebra is an external maths app (geogebra.org). It opens in a new tab, on its own website: it needs the Internet and cannot see your profile or your progress.',
      'GeoGebra es una aplicación de mates externa (geogebra.org). Se abre en una pestaña nueva, en su propio sitio: necesita Internet y no ve tu perfil ni tu progreso.',
      'GeoGebra ist eine externe Mathe-App (geogebra.org). Sie öffnet sich in einem neuen Tab auf ihrer eigenen Website: Sie braucht Internet, und dein Profil und dein Fortschritt bleiben für sie unsichtbar.',
      'GeoGebra è un’app di matematica esterna (geogebra.org). Si apre in una nuova scheda, sul suo sito: ha bisogno di Internet e non vede né il tuo profilo né i tuoi progressi.',
      'O GeoGebra é uma aplicação de matemática externa (geogebra.org). Abre num novo separador, no seu próprio site: precisa de Internet e não vê o teu perfil nem o teu progresso.'),
    ggbAstuce:T6('Astuce : le grapheur et la géométrie du Labo marchent aussi sans Internet. 📶', 'Tip: the Lab’s plotter and geometry also work without the Internet. 📶', 'Consejo: el graficador y la geometría del laboratorio funcionan también sin Internet. 📶', 'Tipp: Plotter und Geometrie des Labors laufen auch ohne Internet. 📶', 'Suggerimento: il tracciatore e la geometria del laboratorio funzionano anche senza Internet. 📶', 'Dica: o traçador e a geometria do laboratório funcionam também sem Internet. 📶'),
    g_graphing:T6('Calculatrice graphique', 'Graphing calculator', 'Calculadora gráfica', 'Grafikrechner', 'Calcolatrice grafica', 'Calculadora gráfica'),
    g_geometry:T6('Géométrie', 'Geometry', 'Geometría', 'Geometrie', 'Geometria', 'Geometria'),
    g_3d:T6('Calculatrice 3D', '3D calculator', 'Calculadora 3D', '3D-Rechner', 'Calcolatrice 3D', 'Calculadora 3D'),
    g_classic:T6('GeoGebra Classique', 'GeoGebra Classic', 'GeoGebra Clásico', 'GeoGebra Classic', 'GeoGebra Classico', 'GeoGebra Clássico'),
    pied:T6('Tracés : JSXGraph (licence MIT), servi par le site : marche aussi hors ligne. GeoGebra® est une marque de GeoGebra GmbH ; le Labo ouvre simplement son site officiel.', 'Drawings: JSXGraph (MIT licence), served by the site: also works offline. GeoGebra® is a trademark of GeoGebra GmbH; the Lab simply opens its official website.', 'Gráficos: JSXGraph (licencia MIT), servido por el sitio: funciona también sin conexión. GeoGebra® es una marca de GeoGebra GmbH; el laboratorio solo abre su sitio oficial.', 'Zeichnungen: JSXGraph (MIT-Lizenz), von der Website geliefert: läuft auch offline. GeoGebra® ist eine Marke der GeoGebra GmbH; das Labor öffnet nur ihre offizielle Website.', 'Disegni: JSXGraph (licenza MIT), servito dal sito: funziona anche offline. GeoGebra® è un marchio di GeoGebra GmbH; il laboratorio apre semplicemente il suo sito ufficiale.', 'Desenhos: JSXGraph (licença MIT), servido pelo site: funciona também sem ligação. GeoGebra® é uma marca da GeoGebra GmbH; o laboratório limita-se a abrir o seu site oficial.'),
    piedSans:T6('Tracés : JSXGraph (licence MIT), servi par le site : marche aussi hors ligne.', 'Drawings: JSXGraph (MIT licence), served by the site: also works offline.', 'Gráficos: JSXGraph (licencia MIT), servido por el sitio: funciona también sin conexión.', 'Zeichnungen: JSXGraph (MIT-Lizenz), von der Website geliefert: läuft auch offline.', 'Disegni: JSXGraph (licenza MIT), servito dal sito: funziona anche offline.', 'Desenhos: JSXGraph (licença MIT), servido pelo site: funciona também sem ligação.')
  };
  const LI = Math.max(0, LL.indexOf(langue));
  const t = k => (TX[k] || [k])[LI] || TX[k][0];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
  const nb = x => { if(!Number.isFinite(x)) return t('nonDef'); let s = String(Math.round(x * 1000) / 1000); if(s === '-0') s = '0'; return (langue === 'en' ? s : s.replace('.', ',')).replace(/^-/, '−'); };
  const $ = id => document.getElementById(id);

  // GeoGebra : seulement en usage gratuit, ou avec une licence.
  const CF = window.CONFIG_JEU || {}, OF = window.OFFRE_AMI || {};
  const payant = !!(CF.MODE_PAYANT || OF.MODE_PAYANT);
  const geogebraPermis = CF.GEOGEBRA !== false && (!payant || CF.GEOGEBRA_LICENCE === true);

  const COULEURS = ['#5B47C9', '#FF5D7A', '#0B8E6E', '#C98E00'];
  let onglet = 'graph', bG = null, bGeo = null;
  const etatG = { fonctions:['x^2 - 2x - 3'], courbes:[], glisseur:null, info:null, de:-3, a:3, pas:1, params:{ a:1, b:1, c:0 }, tangente:false, tg:[], marques:[] };
  // Les curseurs a, b, c : lus à chaque tracé, donc la courbe bouge quand on fait glisser.
  const PARAMS = { a:() => etatG.params.a, b:() => etatG.params.b, c:() => etatG.params.c };
  const etatGeo = { outil:'point', choisis:[], pile:[], aimant:true };

  function onglets(){
    const l = [['graph', t('tabG')], ['geo', t('tabGeo')]].concat(window.LABO_3D ? [['3d', window.LABO_3D.nom(langue)]] : [], window.LABO_PROGRAMMES ? [['prog', window.LABO_PROGRAMMES.nom(langue)]] : [], geogebraPermis ? [['ggb', t('tabGgb')]] : []);
    $('onglets').innerHTML = l.map(([id, n]) => '<button role="tab" data-o="' + id + '" aria-selected="' + (id === onglet) + '"' + (id === onglet ? ' class="actif"' : '') + '>' + esc(n) + '</button>').join('');
  }
  function libererTableaux(){ for(const b of [bG, bGeo]) if(b) try{ JXG.JSXGraph.freeBoard(b); }catch(e){} bG = bGeo = null; }
  // v12.89 : ❓ mode d’emploi de l’onglet (js/labo-aide.js), posé au-dessus du Labo pour ne pas être effacé quand l’onglet se redessine.
  function modeEmploi(o){ if(window.LABO_AIDE && $('aide-labo')) window.LABO_AIDE.poser(o, langue, $('aide-labo')); }
  function ouvrir(o, opt){ onglet = o; libererTableaux(); onglets(); modeEmploi(o); if(o === 'prog' && window.LABO_PROGRAMMES) return window.LABO_PROGRAMMES.ouvrir(CTX, opt); if(o === '3d' && window.LABO_3D) return window.LABO_3D.ouvrir(CTX); ({ graph:grapheur, geo:geometrie, ggb:geogebra })[o] ? ({ graph:grapheur, geo:geometrie, ggb:geogebra })[o]() : grapheur(); }
  function libererTout(){ libererTableaux(); }
  const OPTIONS = (bb, axes) => ({ boundingbox:bb, axis:axes, grid:{ majorStep:1, minorElements:0 }, showCopyright:false, showNavigation:true, keepAspectRatio:!axes ? true : false,
    pan:{ enabled:true, needTwoFingers:true }, zoom:{ wheel:true, needShift:false }, defaultAxes:{ x:{ ticks:{ minorTicks:0 } }, y:{ ticks:{ minorTicks:0 } } } });

  // ───────── Grapheur ─────────
  function grapheur(){
    const EX = ['2x+3', 'x² − 4', '−x² + 2x + 3', '1/x', '√x', 'sin x', 'e^x', 'ln(x)', '|x − 2|', '(x+1)(x−3)', 'a(x − b)² + c', 'a sin(bx)', 'ax + b'];
    $('labo').innerHTML = '<section class="labo-panneau"><p class="labo-intro">' + esc(t('introG')) + '</p>' +
      '<div id="fonctions"></div><div class="labo-actions"><button class="labo-bouton plein" id="tracer">' + esc(t('tracer')) + '</button>' +
      '<button class="labo-bouton" id="ajouter">' + esc(t('ajouter')) + '</button><button class="labo-bouton" id="recentrer">' + esc(t('recentrer')) + '</button></div>' +
      '<div id="curseurs" class="labo-curseurs"></div>' +
      '<p class="labo-exemples">' + esc(t('exemples')) + ' ' + EX.map(e => '<button class="labo-puce" data-ex="' + esc(e) + '">' + esc(e) + '</button>').join('') + '</p>' +
      '<div id="tableau-g" class="labo-tableau jxgbox" aria-label="' + esc(t('tabG')) + '"></div><p id="point-m" class="labo-point" aria-live="polite"></p>' +
      '<div class="labo-actions"><label class="labo-case"><input type="checkbox" id="tangente"' + (etatG.tangente ? ' checked' : '') + '> ' + esc(t('tangente')) + '</label>' +
      '<button class="labo-bouton" id="remarquables">' + esc(t('remarquables')) + '</button></div><ul id="liste-rq" class="labo-rq"></ul>' +
      '<details class="labo-valeurs" open><summary>' + esc(t('tableau')) + '</summary><p class="labo-bornes">' + esc(t('de')) + ' <input id="vde" type="number" step="any" value="' + etatG.de + '"> ' + esc(t('a')) + ' <input id="va" type="number" step="any" value="' + etatG.a + '"> ' + esc(t('pas')) + ' <input id="vpas" type="number" step="any" min="0.01" value="' + etatG.pas + '"></p><div id="valeurs"></div></details></section>';
    champs();
    bG = JXG.JSXGraph.initBoard('tableau-g', OPTIONS([-8, 8, 8, -8], true));
    tracer();
    $('tracer').onclick = tracer; $('ajouter').onclick = () => { if(etatG.fonctions.length < 4){ lireChamps(); etatG.fonctions.push(''); champs(); const c = $('f' + (etatG.fonctions.length - 1)); if(c) c.focus(); } };
    $('recentrer').onclick = () => { bG.setBoundingBox([-8, 8, 8, -8]); };
    document.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { lireChamps(); const vide = etatG.fonctions.findIndex(x => !x.trim()); if(vide >= 0) etatG.fonctions[vide] = b.dataset.ex; else etatG.fonctions[0] = b.dataset.ex; champs(); tracer(); });
    for(const id of ['vde', 'va', 'vpas']) $(id).onchange = valeurs;
    $('tangente').onchange = e => { etatG.tangente = e.target.checked; tracer(); };
    $('remarquables').onclick = remarquables;
  }
  function champs(){
    $('fonctions').innerHTML = etatG.fonctions.map((f, i) => '<p class="labo-champ"><label for="f' + i + '" style="color:' + COULEURS[i] + '">' + 'fghk'[i] + '(x) =</label> <input id="f' + i + '" class="labo-saisie" inputmode="text" autocomplete="off" spellcheck="false" value="' + esc(f) + '">' +
      (i ? '<button class="labo-mini" data-sup="' + i + '" aria-label="✕">✕</button>' : '') + '<span class="labo-erreur" id="err' + i + '" role="alert"></span></p>').join('');
    etatG.fonctions.forEach((f, i) => { const c = $('f' + i); c.onkeydown = e => { if(e.key === 'Enter') tracer(); }; });
    document.querySelectorAll('[data-sup]').forEach(b => b.onclick = () => { lireChamps(); etatG.fonctions.splice(+b.dataset.sup, 1); champs(); tracer(); });
  }
  function lireChamps(){ etatG.fonctions = etatG.fonctions.map((f, i) => $('f' + i) ? $('f' + i).value : f); }
  function tracer(){
    if(!bG) return; lireChamps(); bG.suspendUpdate();
    for(const c of etatG.courbes.concat(etatG.tg, etatG.marques)) bG.removeObject(c); etatG.courbes = []; etatG.tg = []; etatG.marques = []; if($('liste-rq')) $('liste-rq').innerHTML = '';
    const vus = new Set(); etatG.compilees = [];
    if(etatG.glisseur){ bG.removeObject(etatG.glisseur); etatG.glisseur = null; }
    let premiere = null;
    etatG.fonctions.forEach((s, i) => { const err = $('err' + i); err.textContent = '';
      if(!s.trim() && i) return;
      const r = LABO_EXPR.compiler(s, PARAMS); if(!r.ok){ err.textContent = t('e_' + r.code); return; }
      r.params.forEach(k => vus.add(k)); etatG.compilees.push({ f:r.f, i });
      // Courbe x ↦ (x ; f(x)) avec des fonctions JavaScript (pas de « functiongraph », qui passerait par une compilation refusée par la CSP).
      const bb = () => bG.getBoundingBox();
      const c = bG.create('curve', [x => x, r.f, () => bb()[0], () => bb()[2]], { strokeColor:COULEURS[i], strokeWidth:3, highlight:false, name:'fghk'[i], withLabel:false });
      etatG.courbes.push(c); if(!premiere) premiere = { c, f:r.f, i }; });
    if(premiere){
      let x0 = 1; for(const x of [1, 2, 0.5, 3, -1, 4]) if(Number.isFinite(premiere.f(x))){ x0 = x; break; }
      etatG.glisseur = bG.create('glider', [x0, premiere.f(x0), premiere.c], { name:'M', size:5, strokeColor:'#FF5D7A', fillColor:'#FFC93C', label:{ offset:[10, 10] } });
      const F = premiere.f, d = x => (F(x + 1e-5) - F(x - 1e-5)) / 2e-5, nom = 'fghk'[premiere.i];
      if(etatG.tangente){
        // Tangente en M : droite passant par M de pente f′(x), recalculée quand M glisse (dérivée approchée, sans eval).
        const g = etatG.glisseur, P1 = bG.create('point', [() => g.X(), () => F(g.X())], { visible:false, withLabel:false }), P2 = bG.create('point', [() => g.X() + 1, () => F(g.X()) + d(g.X())], { visible:false, withLabel:false });
        etatG.tg.push(P1, P2, bG.create('line', [P1, P2], { strokeColor:'#FF9F1C', strokeWidth:2.5, dash:2, highlight:false, fixed:true }));
      }
      const maj = () => { const g = etatG.glisseur; if(!g) return; const x = g.X(), m = d(x);
        let txt = 'M (' + nb(x) + ' ; ' + nb(g.Y()) + ')   ' + nom + '(' + nb(x) + ') = ' + nb(F(x));
        if(etatG.tangente && Number.isFinite(m)) txt += '   ' + t('pente') + ' ' + nom + '′(' + nb(x) + ') ≈ ' + nb(m) + '   ' + t('eqTangente') + ' : y = ' + nb(m) + 'x' + (Math.abs(F(x) - m * x) < 5e-4 ? '' : F(x) - m * x < 0 ? ' − ' + nb(m * x - F(x)) : ' + ' + nb(F(x) - m * x));
        $('point-m').textContent = txt; };
      etatG.glisseur.on('drag', maj); bG.on('update', maj); maj();
    } else $('point-m').textContent = '';
    bG.unsuspendUpdate(); valeurs(); curseurs([...vus]);
  }
  // Curseurs (HTML, accessibles au clavier) pour les lettres utilisées ; la courbe se redessine en direct.
  function curseurs(lettres){
    const z = $('curseurs'); if(!z) return;
    if(!lettres.length){ z.innerHTML = '<p class="labo-aide">' + esc(t('curseurs')) + '</p>'; return; }
    z.innerHTML = lettres.map(k => '<label class="labo-curseur"><b>' + k + ' = <output id="v-' + k + '">' + esc(nb(etatG.params[k])) + '</output></b> <input type="range" id="c-' + k + '" min="-5" max="5" step="0.1" value="' + etatG.params[k] + '"></label>').join('');
    for(const k of lettres) $('c-' + k).oninput = e => { etatG.params[k] = +e.target.value; $('v-' + k).textContent = nb(etatG.params[k]);
      for(const m of etatG.marques) bG.removeObject(m); etatG.marques = []; $('liste-rq').innerHTML = ''; bG.update(); valeurs(); };
  }
  // Points remarquables dans la fenêtre : zéros, extremums locaux et intersections, trouvés par balayage puis dichotomie.
  function racines(h, a, b){
    const N = 600, xs = [], pas = (b - a) / N; let x0 = a, y0 = h(a);
    for(let k = 1; k <= N; k++){ const x1 = a + k * pas, y1 = h(x1);
      if(Number.isFinite(y0) && Number.isFinite(y1)){
        if(y0 === 0) xs.push(x0);
        else if(y0 * y1 < 0){ let u = x0, v = x1, hu = y0; for(let n = 0; n < 60; n++){ const m = (u + v) / 2, hm = h(m); if(!Number.isFinite(hm)) break; if(hu * hm <= 0) v = m; else { u = m; hu = hm; } } xs.push((u + v) / 2); } }
      x0 = x1; y0 = y1; }
    return xs.filter((x, i) => !i || Math.abs(x - xs[i - 1]) > pas / 2);
  }
  function remarquables(){
    if(!bG) return; lireChamps(); tracer(); const [x1, , x2] = bG.getBoundingBox(), L = [], pts = [], proche = (u, v) => Math.abs(u - v) < 1e-6 * (1 + Math.abs(v));
    const ajoute = (txt, x, y, coul) => { if(!Number.isFinite(y)) return; L.push(txt); pts.push([x, y, coul]); };
    for(const { f, i } of etatG.compilees){ const n = 'fghk'[i], d = x => f(x + 1e-6) - f(x - 1e-6);
      for(const x of racines(f, x1, x2)) if(Math.abs(f(x)) < 1e-6 * (1 + Math.abs(f(x + 1e-3)) * 1e3)) ajoute(n + ' ' + t('r_zero') + ' x ≈ ' + nb(x), x, 0, COULEURS[i]);
      const e = (x2 - x1) / 300; for(const x of racines(d, x1, x2)){ const y = f(x), g = f(x - e), h = f(x + e); if(!Number.isFinite(g) || !Number.isFinite(h) || proche(g, y) && proche(h, y)) continue;
        if(y < g && y < h) ajoute(n + ' : ' + t('r_min') + ' (' + nb(x) + ' ; ' + nb(y) + ')', x, y, COULEURS[i]); else if(y > g && y > h) ajoute(n + ' : ' + t('r_max') + ' (' + nb(x) + ' ; ' + nb(y) + ')', x, y, COULEURS[i]); } }
    const C = etatG.compilees;
    for(let u = 0; u < C.length; u++) for(let v = u + 1; v < C.length; v++){ const f = C[u].f, g = C[v].f, h = x => f(x) - g(x);
      for(const x of racines(h, x1, x2)) if(Math.abs(h(x)) < 1e-6 * (1 + Math.abs(f(x)))) ajoute('fghk'[C[u].i] + ' ' + t('et') + ' ' + 'fghk'[C[v].i] + ' ' + t('r_inter') + ' (' + nb(x) + ' ; ' + nb(f(x)) + ')', x, f(x), '#1B1446'); }
    for(const [x, y, c] of pts.slice(0, 40)) etatG.marques.push(bG.create('point', [x, y], { size:3, fixed:true, withLabel:false, strokeColor:c, fillColor:'#fff', highlight:false }));
    $('liste-rq').innerHTML = L.length ? L.slice(0, 40).map(x => '<li>' + esc(x) + '</li>').join('') : '<li>' + esc(t('r_rien')) + '</li>';
  }

  function valeurs(){
    const de = parseFloat($('vde').value), a = parseFloat($('va').value), pas = parseFloat($('vpas').value), z = $('valeurs');
    const r = LABO_EXPR.compiler(etatG.fonctions[0] || '');
    if(!r.ok || !Number.isFinite(de) || !Number.isFinite(a) || !(pas > 0) || a < de){ z.innerHTML = ''; return; }
    Object.assign(etatG, { de, a, pas });
    const xs = []; for(let x = de, n = 0; x <= a + 1e-9 && n < 41; x = Math.round((x + pas) * 1e9) / 1e9, n++) xs.push(x);
    z.innerHTML = '<table class="labo-table"><tr><th>x</th>' + xs.map(x => '<td>' + esc(nb(x)) + '</td>').join('') + '</tr><tr><th>f(x)</th>' + xs.map(x => '<td>' + esc(nb(r.f(x))) + '</td>').join('') + '</tr></table>';
  }

  // ───────── Géométrie ─────────
  // opt (programmes de construction) : { entete:html au-dessus, verifier:fonction(donnees) → { ok, texte } }.
  function geometrie(opt){
    opt = opt || {};
    const OUT = ['point', 'segment', 'droite', 'cercle', 'milieu', 'inter', 'perp', 'para', 'mediatrice', 'bissectrice', 'polygone', 'angle', 'bouger'];
    $('labo').innerHTML = '<section class="labo-panneau">' + (opt.entete || '<p class="labo-intro">' + esc(t('introGeo')) + '</p>') +
      '<div class="labo-outils" role="toolbar">' + OUT.map(o => '<button class="labo-outil' + (o === etatGeo.outil ? ' actif' : '') + '" data-outil="' + o + '" aria-pressed="' + (o === etatGeo.outil) + '">' + esc(t('o_' + o)) + '</button>').join('') +
      '<button class="labo-bouton" id="annuler">' + esc(t('annuler')) + '</button><button class="labo-bouton" id="vider">' + esc(t('vider')) + '</button>' +
      '<label class="labo-case"><input type="checkbox" id="aimant"' + (etatGeo.aimant ? ' checked' : '') + '> ' + esc(t('aimant')) + '</label></div>' +
      '<p class="labo-aide" id="aide" aria-live="polite"></p>' + (opt.verifier ? '<div class="labo-actions"><button class="labo-bouton plein" id="verifier-geo">' + esc(opt.libelle || '✅') + '</button></div><p class="labo-verdict" id="verdict-geo" role="status"></p>' : '') + '<div id="tableau-geo" class="labo-tableau jxgbox"></div>' +
      '<section class="labo-mesures"><h2>' + esc(t('mesures')) + '</h2><ul id="mesures"></ul></section></section>';
    bGeo = JXG.JSXGraph.initBoard('tableau-geo', OPTIONS([-6, 6, 6, -6], false));
    // Une ligne se sélectionne à 10 pixels près (au doigt comme à la souris).
    try{ bGeo.options.precision.hasPoint = Math.max(10, bGeo.options.precision.hasPoint || 0); bGeo.options.precision.touch = Math.max(20, bGeo.options.precision.touch || 0); }catch(e){}
    etatGeo.pile = []; etatGeo.choisis = [];
    document.querySelectorAll('[data-outil]').forEach(b => b.onclick = () => { relacher(); etatGeo.outil = b.dataset.outil; document.querySelectorAll('[data-outil]').forEach(x => { x.classList.toggle('actif', x === b); x.setAttribute('aria-pressed', x === b); }); aide(); });
    $('annuler').onclick = () => { relacher(); const d = etatGeo.pile.pop(); if(d) for(const o of d.slice().reverse()) try{ bGeo.removeObject(o); }catch(e){} mesures(); };
    $('vider').onclick = () => { while(etatGeo.pile.length) $('annuler').onclick(); };
    $('aimant').onchange = e => { etatGeo.aimant = e.target.checked; };
    bGeo.on('down', clic); bGeo.on('update', mesures); aide(); mesures();
    if(opt.verifier) $('verifier-geo').onclick = () => { const r = opt.verifier(donneesGeo()); const v = $('verdict-geo'); v.textContent = r.texte; v.className = 'labo-verdict ' + (r.ok ? 'bon' : 'faux'); };
    if(opt.apres) opt.apres();
  }
  // Ce qui est construit : points, segments, droites, cercles (coordonnées), pour vérifier un programme de construction.
  function donneesGeo(){
    const d = { points:[], segments:[], droites:[], cercles:[] }; if(!bGeo) return d;
    for(const o of bGeo.objectsList){
      if(o.visProp.visible === false) continue;
      if(o.elementClass === JXG.OBJECT_CLASS_POINT){ if(Number.isFinite(o.X()) && Number.isFinite(o.Y())) d.points.push([o.X(), o.Y()]); }
      else if(o.type === JXG.OBJECT_TYPE_LINE){ const e = [[o.point1.X(), o.point1.Y()], [o.point2.X(), o.point2.Y()]]; (o.visProp.straightfirst === false && o.visProp.straightlast === false ? d.segments : d.droites).push(e); }
      else if(o.type === JXG.OBJECT_TYPE_CIRCLE) d.cercles.push({ c:[o.center.X(), o.center.Y()], r:o.Radius() });
    }
    return d;
  }
  function aide(){ const o = etatGeo.outil; $('aide').textContent = t({ point:'a_point', cercle:'a_cercle', bouger:'a_bouger', inter:'a_inter', perp:'a_ligne', para:'a_ligne', bissectrice:'a_trois', angle:'a_trois', polygone:'a_polygone' }[o] || 'a_deux'); }
  // Sélection en cours : on rend leurs couleurs aux points et lignes choisis.
  function relacher(){ for(const c of etatGeo.choisis){ if(c.p) try{ c.p.setAttribute({ fillColor:'#5B47C9' }); }catch(e){} if(c.ligne) marquer(c.ligne, false); } etatGeo.choisis = []; }
  function marquer(o, oui){ try{ if(oui){ o.amiCouleur = o.visProp.strokecolor; o.setAttribute({ strokeColor:'#FF5D7A', strokeWidth:4 }); } else o.setAttribute({ strokeColor:o.amiCouleur || '#1B1446', strokeWidth:2.5 }); }catch(e){} }
  // La ligne (droite, segment, côté, cercle) sous le doigt.
  function ligneSous(mx, my, cercleAussi){
    for(const o of bGeo.objectsList) if(o.visProp.visible !== false && (o.type === JXG.OBJECT_TYPE_LINE || (cercleAussi && o.type === JXG.OBJECT_TYPE_CIRCLE)) && o.hasPoint(mx, my)) return o;
    return null;
  }
  function finir(lot){ relacher(); etatGeo.pile.push(lot); mesures(); }
  function nouveauPoint(x, y){ if(etatGeo.aimant){ x = Math.round(x * 2) / 2; y = Math.round(y * 2) / 2; }
    return bGeo.create('point', [x, y], { size:4, fillColor:'#5B47C9', strokeColor:'#1B1446', snapToGrid:etatGeo.aimant, snapSizeX:0.5, snapSizeY:0.5, label:{ fontSize:16 } }); }
  function clic(e){
    const o = etatGeo.outil; if(o === 'bouger') return;
    // Le point le plus proche du clic (à moins de 14 pixels), calculé à la main : plus fiable au doigt comme à la souris.
    const [mx, my] = bGeo.getMousePosition(e);
    let p = null, dmin = 14;
    for(const o of bGeo.objectsList) if(o.elementClass === JXG.OBJECT_CLASS_POINT && o.visProp.visible !== false){ const d = Math.hypot(o.coords.scrCoords[1] - mx, o.coords.scrCoords[2] - my); if(d < dmin){ dmin = d; p = o; } }
    const usr = () => { const c = new JXG.Coords(JXG.COORDS_BY_SCREEN, [mx, my], bGeo); return [c.usrCoords[1], c.usrCoords[2]]; };
    const style = { strokeColor:'#1B1446', strokeWidth:2.5, highlight:false }, ch = etatGeo.choisis;
    if(o === 'point'){ if(p) return; p = nouveauPoint(...usr()); etatGeo.pile.push([p]); mesures(); return; }
    // Intersection : deux lignes choisies → leurs points communs (deux pour un cercle).
    if(o === 'inter'){
      const l = ligneSous(mx, my, true); if(!l || ch.some(c => c.ligne === l)) return;
      marquer(l, true); ch.push({ ligne:l }); if(ch.length < 2) return;
      const [A, B] = ch.map(c => c.ligne), n = A.type === JXG.OBJECT_TYPE_CIRCLE || B.type === JXG.OBJECT_TYPE_CIRCLE ? 2 : 1, lot = [];
      for(let i = 0; i < n; i++) lot.push(bGeo.create('intersection', [A, B, i], { size:4, fillColor:'#0B8E6E', strokeColor:'#1B1446', label:{ fontSize:16 } }));
      finir(lot); return;
    }
    // Perpendiculaire / parallèle : une droite (ou un segment) et un point, dans n’importe quel ordre.
    if(o === 'perp' || o === 'para'){
      let L = ch.find(c => c.ligne), P = ch.find(c => c.p);
      const l = !p && !L ? ligneSous(mx, my, false) : null;
      if(l){ marquer(l, true); L = { ligne:l }; ch.push(L); }
      else if(!P){ const crees = []; if(!p){ p = nouveauPoint(...usr()); crees.push(p); } p.setAttribute({ fillColor:'#FFC93C' }); P = { p, crees }; ch.push(P); }
      if(!L || !P) return;
      finir(P.crees.concat([bGeo.create(o === 'perp' ? 'perpendicular' : 'parallel', [L.ligne, P.p], Object.assign({}, style, { strokeColor:o === 'perp' ? '#C2185B' : '#0B6E8E' }))]));
      return;
    }
    // Outils à points : 2 (segment, droite, cercle, milieu, médiatrice), 3 (bissectrice, angle), ou autant qu’on veut (polygone).
    const N = { bissectrice:3, angle:3, polygone:99 }[o] || 2, crees = [];
    if(o === 'polygone' && p && ch.length >= 3 && ch[0].p === p){
      const lot = ch.reduce((a, c) => a.concat(c.crees), []), sommets = ch.map(c => c.p);
      const poly = bGeo.create('polygon', sommets, { fillColor:'#FFC93C', fillOpacity:0.25, highlight:false, borders:{ strokeColor:'#1B1446', strokeWidth:2.5, highlight:false } });
      poly.amiSommets = sommets; lot.push(poly); finir(lot); return;
    }
    if(!p){ p = nouveauPoint(...usr()); crees.push(p); }
    if(ch.some(c => c.p === p)) return;
    ch.push({ p, crees }); p.setAttribute({ fillColor:'#FFC93C' });
    if(ch.length < N) return;
    const pts = ch.map(c => c.p), [A, B, C] = pts, lot = ch.reduce((a, c) => a.concat(c.crees), []);
    if(o === 'segment') lot.push(bGeo.create('segment', [A, B], style));
    if(o === 'droite') lot.push(bGeo.create('line', [A, B], style));
    if(o === 'cercle') lot.push(bGeo.create('circle', [A, B], Object.assign({}, style, { strokeColor:'#0B8E6E' })));
    if(o === 'milieu') lot.push(bGeo.create('midpoint', [A, B], { size:4, fillColor:'#FF5D7A', strokeColor:'#1B1446', label:{ fontSize:16 } }));
    if(o === 'mediatrice'){
      // Médiatrice de [AB] : perpendiculaire à (AB) passant par le milieu (droite et milieu d’aide cachés).
      const l = bGeo.create('line', [A, B], { visible:false, name:'' }), m = bGeo.create('midpoint', [A, B], { visible:false, withLabel:false, name:'' });
      lot.push(l, m, bGeo.create('perpendicular', [l, m], Object.assign({}, style, { strokeColor:'#7B1FA2' })));
    }
    if(o === 'bissectrice') lot.push(bGeo.create('bisector', [A, B, C], Object.assign({}, style, { strokeColor:'#E65100' })));
    if(o === 'angle'){
      const an = bGeo.create('nonreflexangle', [A, B, C], { radius:0.8, withLabel:false, fillColor:'#FFC93C', fillOpacity:0.35, strokeColor:'#C98E00', highlight:false });
      an.amiPoints = [A, B, C]; lot.push(an);
    }
    finir(lot);
  }
  function mesures(){
    const ul = $('mesures'); if(!ul || !bGeo) return; const l = [];
    for(const o of bGeo.objectsList){
      if(o.visProp.visible === false) continue;
      if(o.elementClass === JXG.OBJECT_CLASS_POINT && o.name){ if(Number.isFinite(o.X()) && Number.isFinite(o.Y())) l.push(o.name + ' (' + nb(o.X()) + ' ; ' + nb(o.Y()) + ')'); }
      else if(o.type === JXG.OBJECT_TYPE_LINE && o.visProp.straightfirst === false && o.visProp.straightlast === false) l.push(o.point1.name + o.point2.name + ' = ' + nb(o.L()));
      else if(o.type === JXG.OBJECT_TYPE_CIRCLE) l.push('𝒞 : ' + o.center.name + ', ' + t('rayon') + ' ' + nb(o.Radius()));
      else if(o.amiPoints){ const [A, B, C] = o.amiPoints, g = JXG.Math.Geometry.trueAngle(A, B, C); l.push('∠' + A.name + B.name + C.name + ' = ' + nb(Math.min(g, 360 - g)) + '°'); }
      else if(o.amiSommets){ const S = o.amiSommets, n = S.length; let a2 = 0, per = 0;
        for(let i = 0; i < n; i++){ const P = S[i], Q = S[(i + 1) % n]; a2 += P.X() * Q.Y() - Q.X() * P.Y(); per += Math.hypot(Q.X() - P.X(), Q.Y() - P.Y()); }
        l.push(S.map(x => x.name).join('') + ' : ' + t('aire') + ' ' + nb(Math.abs(a2) / 2) + ' ; ' + t('perimetre') + ' ' + nb(per)); }
    }
    ul.innerHTML = l.length ? l.map(x => '<li>' + esc(x) + '</li>').join('') : '<li>' + esc(t('rien')) + '</li>';
  }

  // ───────── GeoGebra (site officiel, dans un nouvel onglet) ─────────
  // Testé (v12.69) : l’appli GeoGebra intégrée dans la page exige d’exécuter du script en ligne avec l’accès complet à l’origine
  // du site ; elle pourrait alors lire les profils et la progression des enfants. On ouvre donc geogebra.org à part :
  // aucun code extérieur ne tourne dans Ami des mots, et l’appli officielle est toujours à jour.
  let appGgb = 'graphing';
  const URL_GGB = a => 'https://www.geogebra.org/' + a + '?lang=' + encodeURIComponent(langue);
  function geogebra(){
    if(!geogebraPermis) return ouvrir('graph');
    const APPS = ['graphing', 'geometry', '3d', 'classic'];
    $('labo').innerHTML = '<section class="labo-panneau"><p class="labo-intro">' + esc(t('introGgb')) + '</p>' +
      '<div class="labo-outils labo-ggb-choix">' + APPS.map(a => '<a class="labo-outil labo-lien" data-app="' + a + '" href="' + esc(URL_GGB(a)) + '" target="_blank" rel="noopener noreferrer">' + esc(t('g_' + a)) + ' ↗</a>').join('') + '</div>' +
      '<p class="labo-aide">' + esc(t('ggbAstuce')) + '</p></section>';
  }

  document.documentElement.lang = langue;
  document.title = t('titre').replace(/^\S+\s/, '') + ' — Ami des mots';
  $('titre').textContent = t('titre'); $('retour').textContent = t('retour');
  $('pied').textContent = geogebraPermis ? t('pied') : t('piedSans');
  $('onglets').addEventListener('click', e => { const b = e.target.closest('[data-o]'); if(b) ouvrir(b.dataset.o); });
  const h = (location.hash.match(/onglet=(\w+)/) || [])[1];
  // Ce que le module « Programmes » (js/labo-programmes.js) peut utiliser.
  const CTX = { langue, LI, t, esc, nb, $, OPTIONS, geometrie:o => { onglet = 'prog'; libererTableaux(); geometrie(o); }, retenirTableau:b => { bG = b; }, liberer:libererTout,
    grapheur:expr => { etatG.fonctions = [expr]; ouvrir('graph'); } };
  window.LABO_MATHS = { geogebraPermis, langue, TX, ouvrir, CTX, racines };
  if(window.JXG) ouvrir(h === 'geo' || h === 'prog' || (h === '3d' && window.LABO_3D) || (h === 'ggb' && geogebraPermis) ? h : 'graph');
})();
