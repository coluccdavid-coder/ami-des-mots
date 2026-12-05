// Ami des mots — v12.69 : 📐 le Labo maths.
// • Grapheur : jusqu’à 4 fonctions tapées comme sur la copie (2x+3, x², sin x, √x…), point mobile, tableau de valeurs.
// • Géométrie : points, segments, droites, cercles, milieux, avec les longueurs mises à jour quand on déplace un point.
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
    e_inconnu:T6('Un mot inconnu s’est glissé dedans : la seule lettre variable est x. 🕵️', 'An unknown word slipped in: the only variable letter is x. 🕵️', 'Se coló una palabra desconocida: la única letra variable es x. 🕵️', 'Ein unbekanntes Wort hat sich eingeschlichen: Einzige Variable ist x. 🕵️', 'Si è infilata una parola sconosciuta: l’unica lettera variabile è x. 🕵️', 'Infiltrou-se uma palavra desconhecida: a única letra variável é x. 🕵️'),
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
  const etatG = { fonctions:['x^2 - 2x - 3'], courbes:[], glisseur:null, info:null, de:-3, a:3, pas:1 };
  const etatGeo = { outil:'point', choisis:[], pile:[], aimant:true };

  function onglets(){
    const l = [['graph', t('tabG')], ['geo', t('tabGeo')]].concat(window.LABO_PROGRAMMES ? [['prog', window.LABO_PROGRAMMES.nom(langue)]] : [], geogebraPermis ? [['ggb', t('tabGgb')]] : []);
    $('onglets').innerHTML = l.map(([id, n]) => '<button role="tab" data-o="' + id + '" aria-selected="' + (id === onglet) + '"' + (id === onglet ? ' class="actif"' : '') + '>' + esc(n) + '</button>').join('');
  }
  function libererTableaux(){ for(const b of [bG, bGeo]) if(b) try{ JXG.JSXGraph.freeBoard(b); }catch(e){} bG = bGeo = null; }
  function ouvrir(o, opt){ onglet = o; libererTableaux(); onglets(); if(o === 'prog' && window.LABO_PROGRAMMES) return window.LABO_PROGRAMMES.ouvrir(CTX, opt); ({ graph:grapheur, geo:geometrie, ggb:geogebra })[o] ? ({ graph:grapheur, geo:geometrie, ggb:geogebra })[o]() : grapheur(); }
  function libererTout(){ libererTableaux(); }
  const OPTIONS = (bb, axes) => ({ boundingbox:bb, axis:axes, grid:{ majorStep:1, minorElements:0 }, showCopyright:false, showNavigation:true, keepAspectRatio:!axes ? true : false,
    pan:{ enabled:true, needTwoFingers:true }, zoom:{ wheel:true, needShift:false }, defaultAxes:{ x:{ ticks:{ minorTicks:0 } }, y:{ ticks:{ minorTicks:0 } } } });

  // ───────── Grapheur ─────────
  function grapheur(){
    const EX = ['2x+3', 'x² − 4', '−x² + 2x + 3', '1/x', '√x', 'sin x', 'e^x', 'ln(x)', '|x − 2|', '(x+1)(x−3)'];
    $('labo').innerHTML = '<section class="labo-panneau"><p class="labo-intro">' + esc(t('introG')) + '</p>' +
      '<div id="fonctions"></div><div class="labo-actions"><button class="labo-bouton plein" id="tracer">' + esc(t('tracer')) + '</button>' +
      '<button class="labo-bouton" id="ajouter">' + esc(t('ajouter')) + '</button><button class="labo-bouton" id="recentrer">' + esc(t('recentrer')) + '</button></div>' +
      '<p class="labo-exemples">' + esc(t('exemples')) + ' ' + EX.map(e => '<button class="labo-puce" data-ex="' + esc(e) + '">' + esc(e) + '</button>').join('') + '</p>' +
      '<div id="tableau-g" class="labo-tableau jxgbox" aria-label="' + esc(t('tabG')) + '"></div><p id="point-m" class="labo-point" aria-live="polite"></p>' +
      '<details class="labo-valeurs" open><summary>' + esc(t('tableau')) + '</summary><p class="labo-bornes">' + esc(t('de')) + ' <input id="vde" type="number" step="any" value="' + etatG.de + '"> ' + esc(t('a')) + ' <input id="va" type="number" step="any" value="' + etatG.a + '"> ' + esc(t('pas')) + ' <input id="vpas" type="number" step="any" min="0.01" value="' + etatG.pas + '"></p><div id="valeurs"></div></details></section>';
    champs();
    bG = JXG.JSXGraph.initBoard('tableau-g', OPTIONS([-8, 8, 8, -8], true));
    tracer();
    $('tracer').onclick = tracer; $('ajouter').onclick = () => { if(etatG.fonctions.length < 4){ lireChamps(); etatG.fonctions.push(''); champs(); const c = $('f' + (etatG.fonctions.length - 1)); if(c) c.focus(); } };
    $('recentrer').onclick = () => { bG.setBoundingBox([-8, 8, 8, -8]); };
    document.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { lireChamps(); const vide = etatG.fonctions.findIndex(x => !x.trim()); if(vide >= 0) etatG.fonctions[vide] = b.dataset.ex; else etatG.fonctions[0] = b.dataset.ex; champs(); tracer(); });
    for(const id of ['vde', 'va', 'vpas']) $(id).onchange = valeurs;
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
    for(const c of etatG.courbes) bG.removeObject(c); etatG.courbes = [];
    if(etatG.glisseur){ bG.removeObject(etatG.glisseur); etatG.glisseur = null; }
    let premiere = null;
    etatG.fonctions.forEach((s, i) => { const err = $('err' + i); err.textContent = '';
      if(!s.trim() && i) return;
      const r = LABO_EXPR.compiler(s); if(!r.ok){ err.textContent = t('e_' + r.code); return; }
      // Courbe x ↦ (x ; f(x)) avec des fonctions JavaScript (pas de « functiongraph », qui passerait par une compilation refusée par la CSP).
      const bb = () => bG.getBoundingBox();
      const c = bG.create('curve', [x => x, r.f, () => bb()[0], () => bb()[2]], { strokeColor:COULEURS[i], strokeWidth:3, highlight:false, name:'fghk'[i], withLabel:false });
      etatG.courbes.push(c); if(!premiere) premiere = { c, f:r.f, i }; });
    if(premiere){
      let x0 = 1; for(const x of [1, 2, 0.5, 3, -1, 4]) if(Number.isFinite(premiere.f(x))){ x0 = x; break; }
      etatG.glisseur = bG.create('glider', [x0, premiere.f(x0), premiere.c], { name:'M', size:5, strokeColor:'#FF5D7A', fillColor:'#FFC93C', label:{ offset:[10, 10] } });
      const maj = () => { const g = etatG.glisseur; if(!g) return; $('point-m').textContent = 'M (' + nb(g.X()) + ' ; ' + nb(g.Y()) + ')   ' + 'fghk'[premiere.i] + '(' + nb(g.X()) + ') = ' + nb(premiere.f(g.X())); };
      etatG.glisseur.on('drag', maj); bG.on('update', maj); maj();
    } else $('point-m').textContent = '';
    bG.unsuspendUpdate(); valeurs();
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
    const OUT = ['point', 'segment', 'droite', 'cercle', 'milieu', 'bouger'];
    $('labo').innerHTML = '<section class="labo-panneau">' + (opt.entete || '<p class="labo-intro">' + esc(t('introGeo')) + '</p>') +
      '<div class="labo-outils" role="toolbar">' + OUT.map(o => '<button class="labo-outil' + (o === etatGeo.outil ? ' actif' : '') + '" data-outil="' + o + '" aria-pressed="' + (o === etatGeo.outil) + '">' + esc(t('o_' + o)) + '</button>').join('') +
      '<button class="labo-bouton" id="annuler">' + esc(t('annuler')) + '</button><button class="labo-bouton" id="vider">' + esc(t('vider')) + '</button>' +
      '<label class="labo-case"><input type="checkbox" id="aimant"' + (etatGeo.aimant ? ' checked' : '') + '> ' + esc(t('aimant')) + '</label></div>' +
      '<p class="labo-aide" id="aide" aria-live="polite"></p>' + (opt.verifier ? '<div class="labo-actions"><button class="labo-bouton plein" id="verifier-geo">' + esc(opt.libelle || '✅') + '</button></div><p class="labo-verdict" id="verdict-geo" role="status"></p>' : '') + '<div id="tableau-geo" class="labo-tableau jxgbox"></div>' +
      '<section class="labo-mesures"><h2>' + esc(t('mesures')) + '</h2><ul id="mesures"></ul></section></section>';
    bGeo = JXG.JSXGraph.initBoard('tableau-geo', OPTIONS([-6, 6, 6, -6], false));
    etatGeo.pile = []; etatGeo.choisis = [];
    document.querySelectorAll('[data-outil]').forEach(b => b.onclick = () => { etatGeo.outil = b.dataset.outil; etatGeo.choisis = []; document.querySelectorAll('[data-outil]').forEach(x => { x.classList.toggle('actif', x === b); x.setAttribute('aria-pressed', x === b); }); aide(); });
    $('annuler').onclick = () => { const d = etatGeo.pile.pop(); if(d) for(const o of d.slice().reverse()) try{ bGeo.removeObject(o); }catch(e){} etatGeo.choisis = []; mesures(); };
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
      if(o.elementClass === JXG.OBJECT_CLASS_POINT && o.visProp.visible !== false) d.points.push([o.X(), o.Y()]);
      else if(o.type === JXG.OBJECT_TYPE_LINE){ const e = [[o.point1.X(), o.point1.Y()], [o.point2.X(), o.point2.Y()]]; (o.visProp.straightfirst === false && o.visProp.straightlast === false ? d.segments : d.droites).push(e); }
      else if(o.type === JXG.OBJECT_TYPE_CIRCLE) d.cercles.push({ c:[o.center.X(), o.center.Y()], r:o.Radius() });
    }
    return d;
  }
  function aide(){ const o = etatGeo.outil; $('aide').textContent = t(o === 'point' ? 'a_point' : o === 'cercle' ? 'a_cercle' : o === 'bouger' ? 'a_bouger' : 'a_deux'); }
  function nouveauPoint(x, y){ if(etatGeo.aimant){ x = Math.round(x * 2) / 2; y = Math.round(y * 2) / 2; }
    return bGeo.create('point', [x, y], { size:4, fillColor:'#5B47C9', strokeColor:'#1B1446', snapToGrid:etatGeo.aimant, snapSizeX:0.5, snapSizeY:0.5, label:{ fontSize:16 } }); }
  function clic(e){
    const o = etatGeo.outil; if(o === 'bouger') return;
    // Le point le plus proche du clic (à moins de 14 pixels), calculé à la main : plus fiable au doigt comme à la souris.
    const [mx, my] = bGeo.getMousePosition(e);
    let p = null, dmin = 14;
    for(const o of bGeo.objectsList) if(o.elementClass === JXG.OBJECT_CLASS_POINT && o.visProp.visible !== false){ const d = Math.hypot(o.coords.scrCoords[1] - mx, o.coords.scrCoords[2] - my); if(d < dmin){ dmin = d; p = o; } }
    const crees = [];
    const usr = () => { const c = new JXG.Coords(JXG.COORDS_BY_SCREEN, [mx, my], bGeo); return [c.usrCoords[1], c.usrCoords[2]]; };
    if(o === 'point'){ if(p) return; p = nouveauPoint(...usr()); etatGeo.pile.push([p]); mesures(); return; }
    if(!p){ p = nouveauPoint(...usr()); crees.push(p); }
    if(etatGeo.choisis.length && etatGeo.choisis[0].p === p) return;
    etatGeo.choisis.push({ p, crees });
    if(etatGeo.choisis.length < 2){ p.setAttribute({ fillColor:'#FFC93C' }); return; }
    const [A, B] = etatGeo.choisis; A.p.setAttribute({ fillColor:'#5B47C9' });
    const lot = A.crees.concat(B.crees);
    const style = { strokeColor:'#1B1446', strokeWidth:2.5, highlight:false };
    if(o === 'segment') lot.push(bGeo.create('segment', [A.p, B.p], style));
    if(o === 'droite') lot.push(bGeo.create('line', [A.p, B.p], style));
    if(o === 'cercle') lot.push(bGeo.create('circle', [A.p, B.p], Object.assign({}, style, { strokeColor:'#0B8E6E' })));
    if(o === 'milieu') lot.push(bGeo.create('midpoint', [A.p, B.p], { size:4, fillColor:'#FF5D7A', strokeColor:'#1B1446', label:{ fontSize:16 } }));
    etatGeo.pile.push(lot); etatGeo.choisis = []; mesures();
  }
  function mesures(){
    const ul = $('mesures'); if(!ul || !bGeo) return; const l = [];
    for(const o of bGeo.objectsList){
      if(o.elementClass === JXG.OBJECT_CLASS_POINT && o.visProp.visible !== false && o.name) l.push(o.name + ' (' + nb(o.X()) + ' ; ' + nb(o.Y()) + ')');
      else if(o.type === JXG.OBJECT_TYPE_LINE && o.visProp.straightfirst === false && o.visProp.straightlast === false) l.push(o.point1.name + o.point2.name + ' = ' + nb(o.L()));
      else if(o.type === JXG.OBJECT_TYPE_CIRCLE) l.push('𝒞 : ' + o.center.name + ', ' + t('rayon') + ' ' + nb(o.Radius()));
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
  window.LABO_MATHS = { geogebraPermis, langue, TX, ouvrir, CTX };
  if(window.JXG) ouvrir(h === 'geo' || h === 'prog' || (h === 'ggb' && geogebraPermis) ? h : 'graph');
})();
