// Ami des mots — v14.02 : « QUESTIONNER LE MONDE » À L’INFINI (CE1 et CE2), en français, anglais, espagnol, allemand, italien et portugais.
// Trois chapitres générés : le calendrier (jours, mois, saisons, durées) en histoire-géographie ; les animaux (régime alimentaire,
// œuf ou ventre de la mère) en SVT ; les objets et les matériaux (aimant, courant électrique, flotter ou couler, états de l’eau)
// en physique-chimie. Seuls des faits sûrs : pas d’animal au régime discuté, pas de métal dont l’attraction dépend de l’alliage.
(function(){
  'use strict';
  const M = window.MATIERES; if(!M || !M.cours) return;
  const LG = ['fr', 'en', 'es', 'de', 'it', 'pt'], ix = l => Math.max(0, LG.indexOf(l)), L3 = l => LG[ix(l)];
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const melange = (r, l) => { const a = l.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rem = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k]);
  function Qg(l, enonce, bon, faux, regle){
    const vus = new Set([bon]), f = []; for(const [en, vanne] of faux){ if(!en || vus.has(en)) continue; vus.add(en); f.push({ en, vanne }); if(f.length === 3) break; }
    return { enonce, bon, faux:f, regle, lang:l };
  }
  const CE = ['CE1', 'CE2'], DOM = 'Questionner le monde';

  // ═════════ 1. Le calendrier ═════════
  const JOURS = [['lundi', 'Monday', 'lunes', 'Montag', 'lunedì', 'segunda-feira'], ['mardi', 'Tuesday', 'martes', 'Dienstag', 'martedì', 'terça-feira'], ['mercredi', 'Wednesday', 'miércoles', 'Mittwoch', 'mercoledì', 'quarta-feira'], ['jeudi', 'Thursday', 'jueves', 'Donnerstag', 'giovedì', 'quinta-feira'],
    ['vendredi', 'Friday', 'viernes', 'Freitag', 'venerdì', 'sexta-feira'], ['samedi', 'Saturday', 'sábado', 'Samstag', 'sabato', 'sábado'], ['dimanche', 'Sunday', 'domingo', 'Sonntag', 'domenica', 'domingo']];
  const MOIS = [['janvier', 'January', 'enero', 'Januar', 'gennaio', 'janeiro'], ['février', 'February', 'febrero', 'Februar', 'febbraio', 'fevereiro'], ['mars', 'March', 'marzo', 'März', 'marzo', 'março'], ['avril', 'April', 'abril', 'April', 'aprile', 'abril'],
    ['mai', 'May', 'mayo', 'Mai', 'maggio', 'maio'], ['juin', 'June', 'junio', 'Juni', 'giugno', 'junho'], ['juillet', 'July', 'julio', 'Juli', 'luglio', 'julho'], ['août', 'August', 'agosto', 'August', 'agosto', 'agosto'],
    ['septembre', 'September', 'septiembre', 'September', 'settembre', 'setembro'], ['octobre', 'October', 'octubre', 'Oktober', 'ottobre', 'outubro'], ['novembre', 'November', 'noviembre', 'November', 'novembre', 'novembro'], ['décembre', 'December', 'diciembre', 'Dezember', 'dicembre', 'dezembro']];
  const SAISONS = [['l’hiver', 'winter', 'el invierno', 'der Winter', 'l’inverno', 'o inverno'], ['le printemps', 'spring', 'la primavera', 'der Frühling', 'la primavera', 'a primavera'], ['l’été', 'summer', 'el verano', 'der Sommer', 'l’estate', 'o verão'], ['l’automne', 'autumn', 'el otoño', 'der Herbst', 'l’autunno', 'o outono']];
  // Mois sans ambiguïté (loin des changements de saison), en France : hiver, printemps, été, automne.
  const MOIS_SAISON = [[0, 0], [1, 0], [3, 1], [4, 1], [6, 2], [7, 2], [9, 3], [10, 3]];
  const CX = {
    apres:['Quel jour vient juste après {x} ?', 'Which day comes just after {x}?', '¿Qué día va justo después del {x}?', 'Welcher Tag kommt direkt nach {x}?', 'Quale giorno viene subito dopo {x}?', 'Que dia vem logo a seguir a {x}?'],
    avant:['Quel jour vient juste avant {x} ?', 'Which day comes just before {x}?', '¿Qué día va justo antes del {x}?', 'Welcher Tag kommt direkt vor {x}?', 'Quale giorno viene subito prima di {x}?', 'Que dia vem logo antes de {x}?'],
    mApres:['Quel mois vient juste après {x} ?', 'Which month comes just after {x}?', '¿Qué mes va justo después de {x}?', 'Welcher Monat kommt direkt nach {x}?', 'Quale mese viene subito dopo {x}?', 'Que mês vem logo a seguir a {x}?'],
    mAvant:['Quel mois vient juste avant {x} ?', 'Which month comes just before {x}?', '¿Qué mes va justo antes de {x}?', 'Welcher Monat kommt direkt vor {x}?', 'Quale mese viene subito prima di {x}?', 'Que mês vem logo antes de {x}?'],
    saison:['En France, en quelle saison est le mois de {x} ?', 'In France, which season is the month of {x} in?', 'En Francia, ¿en qué estación está el mes de {x}?', 'In Frankreich: In welcher Jahreszeit liegt der Monat {x}?', 'In Francia, in quale stagione si trova il mese di {x}?', 'Em França, em que estação fica o mês de {x}?'],
    sem:['Combien de jours y a-t-il dans {n} semaines ?', 'How many days are there in {n} weeks?', '¿Cuántos días hay en {n} semanas?', 'Wie viele Tage haben {n} Wochen?', 'Quanti giorni ci sono in {n} settimane?', 'Quantos dias há em {n} semanas?'],
    ans:['Combien de mois y a-t-il dans {n} ans ?', 'How many months are there in {n} years?', '¿Cuántos meses hay en {n} años?', 'Wie viele Monate haben {n} Jahre?', 'Quanti mesi ci sono in {n} anni?', 'Quantos meses há em {n} anos?'],
    vJ:['{x} vient {pos} : regarde bien l’ordre des jours. 📅', '{x} comes {pos}: look carefully at the order of the days. 📅', '{x} va {pos}: mira bien el orden de los días. 📅', '{x} kommt {pos}: Sag alle Wochentage der Reihe nach auf. 📅', '{x} viene {pos}: guarda bene l’ordine dei giorni. 📅', '{x} vem {pos}: olha bem para a ordem dos dias. 📅'],
    vM:['{x} vient {pos} : récite les mois dans l’ordre. 📅', '{x} comes {pos}: say the months in order. 📅', '{x} va {pos}: recita los meses en orden. 📅', '{x} kommt {pos}: Sag alle Monate der Reihe nach auf. 📅', '{x} viene {pos}: recita i mesi in ordine. 📅', '{x} vem {pos}: diz os meses por ordem. 📅'],
    loin:['plus loin', 'further away', 'más lejos', 'weiter weg', 'più lontano', 'mais longe'], avantW:['avant', 'before', 'antes', 'davor', 'prima', 'antes'],
    rJ:['L’ordre des jours : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche, puis on recommence.', 'The days in order: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday, then it starts again.', 'El orden de los días: lunes, martes, miércoles, jueves, viernes, sábado, domingo, y se vuelve a empezar.', 'Reihenfolge der Wochentage: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag, dann geht es von vorne los.', 'L’ordine dei giorni: lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica, poi si ricomincia.', 'A ordem dos dias: segunda-feira, terça-feira, quarta-feira, quinta-feira, sexta-feira, sábado, domingo, e depois recomeça.'],
    rM:['L’ordre des mois : janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre.', 'The months in order: January, February, March, April, May, June, July, August, September, October, November, December.', 'El orden de los meses: enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre.', 'Reihenfolge der Monate: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember.', 'L’ordine dei mesi: gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre, dicembre.', 'A ordem dos meses: janeiro, fevereiro, março, abril, maio, junho, julho, agosto, setembro, outubro, novembro, dezembro.'],
    vS:['{x} n’est pas la saison de {m} en France. 🌦️', '{x} is not the season of {m} in France. 🌦️', '{x} no es la estación de {m} en Francia. 🌦️', '{x} passt in Frankreich nicht zum Monat {m}. 🌦️', '{x} non è la stagione di {m} in Francia. 🌦️', '{x} não é a estação de {m} em França. 🌦️'],
    rS:['En France : l’hiver en janvier et février, le printemps en avril et mai, l’été en juillet et août, l’automne en octobre et novembre.', 'In France: winter in January and February, spring in April and May, summer in July and August, autumn in October and November.', 'En Francia: el invierno en enero y febrero, la primavera en abril y mayo, el verano en julio y agosto, el otoño en octubre y noviembre.', 'In Frankreich: Winter im Januar und Februar, Frühling im April und Mai, Sommer im Juli und August, Herbst im Oktober und November.', 'In Francia: l’inverno a gennaio e febbraio, la primavera ad aprile e maggio, l’estate a luglio e agosto, l’autunno a ottobre e novembre.', 'Em França: o inverno em janeiro e fevereiro, a primavera em abril e maio, o verão em julho e agosto, o outono em outubro e novembro.'],
    vN:['{x} : ce n’est pas le bon calcul. 🧮', '{x}: that is not the right calculation. 🧮', '{x}: no es el cálculo correcto. 🧮', '{x}: Das ist leider falsch gerechnet. 🧮', '{x}: non è il calcolo giusto. 🧮', '{x}: não é o cálculo certo. 🧮'],
    rSem:['Une semaine a 7 jours : {n} × 7 = {r} jours.', 'A week has 7 days: {n} × 7 = {r} days.', 'Una semana tiene 7 días: {n} × 7 = {r} días.', 'Eine Woche hat 7 Tage: {n} × 7 = {r} Tage.', 'Una settimana ha 7 giorni: {n} × 7 = {r} giorni.', 'Uma semana tem 7 dias: {n} × 7 = {r} dias.'],
    rAns:['Une année a 12 mois : {n} × 12 = {r} mois.', 'A year has 12 months: {n} × 12 = {r} months.', 'Un año tiene 12 meses: {n} × 12 = {r} meses.', 'Ein Jahr hat 12 Monate: {n} × 12 = {r} Monate.', 'Un anno ha 12 mesi: {n} × 12 = {r} mesi.', 'Um ano tem 12 meses: {n} × 12 = {r} meses.']
  };
  function genCalendrier(r, niveau, lang){
    const l = L3(lang), k = ix(l), x = r(), G = s => '« ' + s + ' »';
    if(x < .3){ const apres = r() < .6, i = Math.floor(r() * 7), j = (i + (apres ? 1 : 6)) % 7, bon = JOURS[j][k];
      const faux = [[(i + (apres ? 2 : 5)) % 7, 'loin'], [(i + (apres ? 6 : 1)) % 7, 'avantW'], [(i + 3) % 7, 'loin']].map(([n, p]) => [JOURS[n][k], rem(CX.vJ[k], { x:G(JOURS[n][k]), pos:CX[p][k] })]);
      return Qg(l, rem(CX[apres ? 'apres' : 'avant'][k], { x:JOURS[i][k] }), bon, faux, CX.rJ[k]); }
    if(x < .6){ const apres = r() < .6, i = Math.floor(r() * 12), j = (i + (apres ? 1 : 11)) % 12, bon = MOIS[j][k];
      const faux = [[(i + (apres ? 2 : 10)) % 12, 'loin'], [(i + (apres ? 11 : 1)) % 12, 'avantW'], [(i + 6) % 12, 'loin']].map(([n, p]) => [MOIS[n][k], rem(CX.vM[k], { x:G(MOIS[n][k]), pos:CX[p][k] })]);
      return Qg(l, rem(CX[apres ? 'mApres' : 'mAvant'][k], { x:MOIS[i][k] }), bon, faux, CX.rM[k]); }
    if(x < .8){ const [m, s] = pick(r, MOIS_SAISON), bon = SAISONS[s][k];
      return Qg(l, rem(CX.saison[k], { x:MOIS[m][k] }), bon, melange(r, [0, 1, 2, 3].filter(z => z !== s)).map(z => [SAISONS[z][k], rem(CX.vS[k], { x:G(SAISONS[z][k]), m:MOIS[m][k] })]), CX.rS[k]); }
    if(r() < .5){ const n = 2 + Math.floor(r() * (niveau === 'CE2' ? 8 : 3)), res = 7 * n;
      return Qg(l, rem(CX.sem[k], { n }), String(res), [String(n * 5), String(n + 7), String(res + 7)].map(v => [v, rem(CX.vN[k], { x:G(v) })]), rem(CX.rSem[k], { n, r:res })); }
    const n = 2 + Math.floor(r() * (niveau === 'CE2' ? 8 : 3)), res = 12 * n;
    return Qg(l, rem(CX.ans[k], { n }), String(res), [String(n * 10), String(n + 12), String(n * 365)].map(v => [v, rem(CX.vN[k], { x:G(v) })]), rem(CX.rAns[k], { n, r:res }));
  }

  // ═════════ 2. Les animaux ═════════  [fr, en, es, régime H/C/O, naissance O(œuf)/V(ventre)]
  // [fr, en, es, de, it, pt, régime H/C/O, naissance O(œuf)/V(ventre)]
  const ANI = [['la vache', 'the cow', 'la vaca', 'die Kuh', 'la mucca', 'a vaca', 'H', 'V'], ['le lapin', 'the rabbit', 'el conejo', 'das Kaninchen', 'il coniglio', 'o coelho', 'H', 'V'], ['le cheval', 'the horse', 'el caballo', 'das Pferd', 'il cavallo', 'o cavalo', 'H', 'V'],
    ['le mouton', 'the sheep', 'la oveja', 'das Schaf', 'la pecora', 'a ovelha', 'H', 'V'], ['la girafe', 'the giraffe', 'la jirafa', 'die Giraffe', 'la giraffa', 'a girafa', 'H', 'V'], ['l’éléphant', 'the elephant', 'el elefante', 'der Elefant', 'l’elefante', 'o elefante', 'H', 'V'],
    ['le zèbre', 'the zebra', 'la cebra', 'das Zebra', 'la zebra', 'a zebra', 'H', 'V'], ['l’escargot', 'the snail', 'el caracol', 'die Schnecke', 'la lumaca', 'o caracol', 'H', 'O'], ['le lion', 'the lion', 'el león', 'der Löwe', 'il leone', 'o leão', 'C', 'V'],
    ['le loup', 'the wolf', 'el lobo', 'der Wolf', 'il lupo', 'o lobo', 'C', 'V'], ['le tigre', 'the tiger', 'el tigre', 'der Tiger', 'la tigre', 'o tigre', 'C', 'V'], ['l’aigle', 'the eagle', 'el águila', 'der Adler', 'l’aquila', 'a águia', 'C', 'O'],
    ['le hibou', 'the owl', 'el búho', 'die Eule', 'il gufo', 'o mocho', 'C', 'O'], ['le serpent', 'the snake', 'la serpiente', 'die Schlange', 'il serpente', 'a cobra', 'C', 'O'], ['le crocodile', 'the crocodile', 'el cocodrilo', 'das Krokodil', 'il coccodrillo', 'o crocodilo', 'C', 'O'],
    ['la grenouille', 'the frog', 'la rana', 'der Frosch', 'la rana', 'a rã', 'C', 'O'], ['la poule', 'the hen', 'la gallina', 'das Huhn', 'la gallina', 'a galinha', 'O', 'O'], ['le cochon', 'the pig', 'el cerdo', 'das Schwein', 'il maiale', 'o porco', 'O', 'V'],
    ['l’ours', 'the bear', 'el oso', 'der Bär', 'l’orso', 'o urso', 'O', 'V'], ['le canard', 'the duck', 'el pato', 'die Ente', 'l’anatra', 'o pato', 'O', 'O']];
  const REG = { H:['herbivore', 'herbivore', 'herbívoro', 'Pflanzenfresser', 'erbivoro', 'herbívoro'], C:['carnivore', 'carnivore', 'carnívoro', 'Fleischfresser', 'carnivoro', 'carnívoro'], O:['omnivore', 'omnivore', 'omnívoro', 'Allesfresser', 'onnivoro', 'omnívoro'] };
  const REGD = { H:['il mange des plantes', 'it eats plants', 'come plantas', 'es frisst Pflanzen', 'mangia piante', 'come plantas'], C:['il mange d’autres animaux', 'it eats other animals', 'come otros animales', 'es frisst andere Tiere', 'mangia altri animali', 'come outros animais'],
    O:['il mange de tout, plantes et animaux', 'it eats everything, plants and animals', 'come de todo, plantas y animales', 'es frisst alles, Pflanzen und Tiere', 'mangia di tutto, piante e animali', 'come de tudo, plantas e animais'] };
  const NAI = { O:['il naît d’un œuf (ovipare)', 'it hatches from an egg (oviparous)', 'nace de un huevo (ovíparo)', 'es schlüpft aus einem Ei (eierlegend)', 'nasce da un uovo (oviparo)', 'nasce de um ovo (ovíparo)'],
    V:['il naît du ventre de sa mère (vivipare)', 'it is born from its mother’s body (viviparous)', 'nace del vientre de su madre (vivíparo)', 'es kommt aus dem Bauch der Mutter (lebendgebärend)', 'nasce dalla pancia della madre (viviparo)', 'nasce da barriga da mãe (vivíparo)'] };
  const AX = {
    reg:['{a} est-il herbivore, carnivore ou omnivore ?', 'Is {a} a herbivore, a carnivore or an omnivore?', '¿Qué tipo de animal es {a}: herbívoro, carnívoro u omnívoro?', 'Was für ein Tier ist {a}: Pflanzenfresser, Fleischfresser oder Allesfresser?', 'Che tipo di animale è {a}: erbivoro, carnivoro o onnivoro?', 'Que tipo de animal é {a}: herbívoro, carnívoro ou omnívoro?'],
    nai:['Comment naît {a} ?', 'How is {a} born?', '¿Cómo nace {a}?', 'Wie kommt {a} zur Welt?', 'Come nasce {a}?', 'Como nasce {a}?'],
    v:['Non : {a}, {d}. 🐾', 'No: {a}, {d}. 🐾', 'No: {a}, {d}. 🐾', 'Nein: {a}, {d}. 🐾', 'No: {a}, {d}. 🐾', 'Não: {a}, {d}. 🐾'],
    r:['{A} est {x} : {d}.', '{A} is {x}: {d}.', '{A} es {x}: {d}.', '{A}: {x} — {d}.', '{A} è {x}: {d}.', '{A} é {x}: {d}.'],
    rn:['{A} : {d}.', '{A}: {d}.', '{A}: {d}.', '{A}: {d}.', '{A}: {d}.', '{A}: {d}.']
  };
  const maj = s => s.charAt(0).toUpperCase() + s.slice(1);
  function genAnimaux(r, niveau, lang){
    // En allemand, vannes et explications sans article (« Kuh », « Löwe ») : la question garde « die Kuh », « der Löwe ».
    const l = L3(lang), k = ix(l), a = pick(r, ANI), nom = a[k], court = l === 'de' ? nom.replace(/^(der|die|das) /, '') : nom;
    if(r() < .55){ const g = a[6], bon = REG[g][k];
      return Qg(l, maj(rem(AX.reg[k], { a:nom })), bon, ['H', 'C', 'O'].filter(z => z !== g).map(z => [REG[z][k], rem(AX.v[k], { a:court, d:REGD[g][k] })]), rem(AX.r[k], { A:maj(court), x:bon, d:REGD[g][k] })); }
    const n = a[7], bon = maj(NAI[n][k]);
    return Qg(l, maj(rem(AX.nai[k], { a:nom })), bon, [[maj(NAI[n === 'O' ? 'V' : 'O'][k]), rem(AX.v[k], { a:court, d:NAI[n][k] })]], rem(AX.rn[k], { A:maj(court), d:NAI[n][k] }));
  }

  // ═════════ 3. Les objets et les matériaux ═════════
  // [fr, en, es, aimant (1 attiré), courant (1 conducteur), flotte (1 flotte)] ; null = pas posé pour cet objet.
  // [fr, en, es, de, it, pt, aimant (1 attiré), courant (1 conducteur), flotte (1 flotte)] ; null = pas posé pour cet objet.
  const OBJ = [['un clou en fer', 'an iron nail', 'un clavo de hierro', 'einen Eisennagel', 'un chiodo di ferro', 'um prego de ferro', 1, 1, 0], ['un trombone en acier', 'a steel paper clip', 'un clip de acero', 'eine Büroklammer aus Stahl', 'una graffetta d’acciaio', 'um clipe de aço', 1, 1, 0],
    ['une cuillère en bois', 'a wooden spoon', 'una cuchara de madera', 'einen Holzlöffel', 'un cucchiaio di legno', 'uma colher de pau', 0, 0, 1], ['un bouchon en liège', 'a cork', 'un tapón de corcho', 'einen Korken', 'un tappo di sughero', 'uma rolha de cortiça', 0, 0, 1],
    ['une règle en plastique', 'a plastic ruler', 'una regla de plástico', 'ein Plastiklineal', 'un righello di plastica', 'uma régua de plástico', 0, 0, null], ['une feuille de papier', 'a sheet of paper', 'una hoja de papel', 'ein Blatt Papier', 'un foglio di carta', 'uma folha de papel', 0, 0, null],
    ['une canette en aluminium', 'an aluminium can', 'una lata de aluminio', 'eine Aludose', 'una lattina di alluminio', 'uma lata de alumínio', 0, 1, null], ['un fil de cuivre', 'a copper wire', 'un cable de cobre', 'einen Kupferdraht', 'un filo di rame', 'um fio de cobre', 0, 1, 0],
    ['une bille en verre', 'a glass marble', 'una canica de cristal', 'eine Glasmurmel', 'una biglia di vetro', 'um berlinde de vidro', 0, 0, 0], ['une gomme', 'an eraser', 'una goma de borrar', 'einen Radiergummi', 'una gomma', 'uma borracha', 0, 0, null],
    ['un caillou', 'a pebble', 'una piedra', 'einen Kieselstein', 'un sasso', 'uma pedra', 0, null, 0], ['une balle de ping-pong', 'a table tennis ball', 'una pelota de ping-pong', 'einen Tischtennisball', 'una pallina da ping-pong', 'uma bola de pingue-pongue', 0, 0, 1],
    ['un glaçon', 'an ice cube', 'un cubito de hielo', 'einen Eiswürfel', 'un cubetto di ghiaccio', 'um cubo de gelo', 0, null, 1], ['une ficelle', 'a piece of string', 'un cordel', 'eine Schnur', 'uno spago', 'um cordel', 0, 0, null],
    ['une vis en fer', 'an iron screw', 'un tornillo de hierro', 'eine Eisenschraube', 'una vite di ferro', 'um parafuso de ferro', 1, 1, 0], ['un morceau de bois', 'a piece of wood', 'un trozo de madera', 'ein Stück Holz', 'un pezzo di legno', 'um pedaço de madeira', 0, 0, 1]];
  const OX = {
    aim:['Un aimant attire-t-il {o} ?', 'Does a magnet attract {o}?', '¿Un imán atrae {o}?', 'Zieht ein Magnet {o} an?', 'Una calamita attira {o}?', 'Um íman atrai {o}?'],
    cour:['Le courant électrique passe-t-il dans {o} ?', 'Does electric current flow through {o}?', '¿La corriente eléctrica pasa por {o}?', 'Fließt elektrischer Strom durch {o}?', 'La corrente elettrica passa in {o}?', 'A corrente elétrica passa por {o}?'],
    flot:['Dans l’eau, {o} flotte-t-il ou coule-t-il ?', 'In water, does {o} float or sink?', 'En el agua, ¿{o} flota o se hunde?', 'Schwimmt {o} im Wasser oder geht es unter?', 'Nell’acqua, {o} galleggia o affonda?', 'Na água, {o} flutua ou vai ao fundo?'],
    oui:['oui', 'yes', 'sí', 'ja', 'sì', 'sim'], non:['non', 'no', 'no', 'nein', 'no', 'não'], flotte:['il flotte', 'it floats', 'flota', 'es schwimmt', 'galleggia', 'flutua'], coule:['il coule', 'it sinks', 'se hunde', 'es geht unter', 'affonda', 'vai ao fundo'],
    rAim:['Un aimant attire le fer et l’acier, mais pas le bois, le plastique, le papier, le verre… ni l’aluminium ou le cuivre : tous les métaux ne sont pas attirés.', 'A magnet attracts iron and steel, but not wood, plastic, paper or glass… nor aluminium or copper: not all metals are attracted.', 'Un imán atrae el hierro y el acero, pero no la madera, el plástico, el papel, el vidrio… ni el aluminio o el cobre: no todos los metales son atraídos.', 'Ein Magnet zieht Eisen und Stahl an, aber nicht Holz, Plastik, Papier oder Glas… und auch nicht Aluminium oder Kupfer: Nicht alle Metalle werden angezogen.', 'Una calamita attira il ferro e l’acciaio, ma non il legno, la plastica, la carta, il vetro… né l’alluminio o il rame: non tutti i metalli sono attirati.', 'Um íman atrai o ferro e o aço, mas não a madeira, o plástico, o papel, o vidro… nem o alumínio ou o cobre: nem todos os metais são atraídos.'],
    rCour:['Le courant passe dans les métaux (fer, cuivre, aluminium) : ce sont des conducteurs. Il ne passe pas dans le bois, le plastique, le verre, le papier : ce sont des isolants.', 'Current flows through metals (iron, copper, aluminium): they are conductors. It does not flow through wood, plastic, glass or paper: they are insulators.', 'La corriente pasa por los metales (hierro, cobre, aluminio): son conductores. No pasa por la madera, el plástico, el vidrio o el papel: son aislantes.', 'Strom fließt durch Metalle (Eisen, Kupfer, Aluminium): Sie sind Leiter. Durch Holz, Plastik, Glas oder Papier fließt er nicht: Das sind Isolatoren.', 'La corrente passa nei metalli (ferro, rame, alluminio): sono conduttori. Non passa nel legno, nella plastica, nel vetro, nella carta: sono isolanti.', 'A corrente passa pelos metais (ferro, cobre, alumínio): são condutores. Não passa pela madeira, plástico, vidro ou papel: são isoladores.'],
    rFlot:['Le bois, le liège, la glace et les objets pleins d’air flottent ; le fer, le verre et les cailloux coulent.', 'Wood, cork, ice and objects full of air float; iron, glass and pebbles sink.', 'La madera, el corcho, el hielo y los objetos llenos de aire flotan; el hierro, el vidrio y las piedras se hunden.', 'Holz, Kork, Eis und Dinge voller Luft schwimmen; Eisen, Glas und Steine gehen unter.', 'Il legno, il sughero, il ghiaccio e gli oggetti pieni d’aria galleggiano; il ferro, il vetro e i sassi affondano.', 'A madeira, a cortiça, o gelo e os objetos cheios de ar flutuam; o ferro, o vidro e as pedras vão ao fundo.'],
    v:['Pas cette fois ! {r} 🔬', 'Not this time! {r} 🔬', '¡Esta vez no! {r} 🔬', 'Diesmal nicht! {r} 🔬', 'Non stavolta! {r} 🔬', 'Desta vez não! {r} 🔬'],
    eau:['À {t} °C, dans quel état est l’eau ?', 'At {t} °C, what state is water in?', 'A {t} °C, ¿en qué estado está el agua?', 'In welchem Zustand ist Wasser bei {t} °C?', 'A {t} °C, in che stato si trova l’acqua?', 'A {t} °C, em que estado está a água?'],
    sol:['solide (de la glace)', 'solid (ice)', 'sólido (hielo)', 'fest (Eis)', 'solido (ghiaccio)', 'sólido (gelo)'], liq:['liquide', 'liquid', 'líquido', 'flüssig', 'liquido', 'líquido'], gaz:['gazeuse (de la vapeur)', 'gas (steam)', 'gaseoso (vapor)', 'gasförmig (Dampf)', 'gassoso (vapore)', 'gasoso (vapor)'],
    rEau:['Sous 0 °C, l’eau gèle et devient de la glace ; entre 0 °C et 100 °C, elle est liquide ; à 100 °C, elle bout et devient de la vapeur.', 'Below 0 °C water freezes into ice; between 0 °C and 100 °C it is liquid; at 100 °C it boils and turns into steam.', 'Bajo 0 °C el agua se congela y se vuelve hielo; entre 0 °C y 100 °C es líquida; a 100 °C hierve y se vuelve vapor.', 'Unter 0 °C gefriert Wasser zu Eis; zwischen 0 °C und 100 °C ist es flüssig; bei 100 °C kocht es und wird zu Dampf.', 'Sotto 0 °C l’acqua gela e diventa ghiaccio; tra 0 °C e 100 °C è liquida; a 100 °C bolle e diventa vapore.', 'Abaixo de 0 °C a água congela e torna-se gelo; entre 0 °C e 100 °C é líquida; a 100 °C ferve e torna-se vapor.']
  };
  function genMateriaux(r, niveau, lang){
    const l = L3(lang), k = ix(l), x = r();
    if(x < .2){ const t = pick(r, [-10, -5, -2, 5, 12, 20, 37, 60, 80, 105, 120]), e = t < 0 ? 'sol' : t < 100 ? 'liq' : 'gaz';
      return Qg(l, rem(OX.eau[k], { t }), OX[e][k], ['sol', 'liq', 'gaz'].filter(z => z !== e).map(z => [OX[z][k], rem(OX.v[k], { r:OX.rEau[k] })]), OX.rEau[k]); }
    const col = x < .47 ? 6 : x < .74 ? 7 : 8, liste = OBJ.filter(o => o[col] != null), o = pick(r, liste), v = o[col];
    if(col === 8){ const bon = OX[v ? 'flotte' : 'coule'][k];
      return Qg(l, rem(OX.flot[k], { o:o[k] }), bon, [[OX[v ? 'coule' : 'flotte'][k], rem(OX.v[k], { r:OX.rFlot[k] })]], OX.rFlot[k]); }
    const R = OX[col === 6 ? 'rAim' : 'rCour'][k], bon = OX[v ? 'oui' : 'non'][k];
    return Qg(l, rem(OX[col === 6 ? 'aim' : 'cour'][k], { o:o[k] }), bon, [[OX[v ? 'non' : 'oui'][k], rem(OX.v[k], { r:R })]], R);
  }

  const ch = (mat, id, nom, gen, tr) => M.trouver(mat) && M.cours(mat, { id, nom, dom:DOM, niv:CE.slice(), genLangues:['en', 'es', 'de', 'it', 'pt'], gen }, tr);
  ch('histoire', 'qlm-calendrier', 'CE : le calendrier — jours, mois, saisons, durées', genCalendrier,
    { en:['Years 3-4: the calendar — days, months, seasons, durations', null, null], es:['CE: el calendario — días, meses, estaciones, duraciones', null, null], de:['CE: der Kalender — Tage, Monate, Jahreszeiten, Zeitspannen', null, null], it:['CE: il calendario — giorni, mesi, stagioni, durate', null, null], pt:['CE: o calendário — dias, meses, estações, durações', null, null] });
  ch('svt', 'qlm-animaux', 'CE : les animaux — que mangent-ils ? comment naissent-ils ?', genAnimaux,
    { en:['Years 3-4: animals — what do they eat? how are they born?', null, null], es:['CE: los animales — ¿qué comen? ¿cómo nacen?', null, null], de:['CE: Tiere — was fressen sie? wie kommen sie zur Welt?', null, null], it:['CE: gli animali — che cosa mangiano? come nascono?', null, null], pt:['CE: os animais — o que comem? como nascem?', null, null] });
  ch('physique', 'qlm-materiaux', 'CE : les objets et les matériaux — aimant, courant, flotter, états de l’eau', genMateriaux,
    { en:['Years 3-4: objects and materials — magnets, current, floating, states of water', null, null], es:['CE: objetos y materiales — imán, corriente, flotar, estados del agua', null, null], de:['CE: Gegenstände und Stoffe — Magnet, Strom, Schwimmen, Zustände des Wassers', null, null], it:['CE: oggetti e materiali — calamita, corrente, galleggiare, stati dell’acqua', null, null], pt:['CE: objetos e materiais — íman, corrente, flutuar, estados da água', null, null] });
  window.AMI_GEN_QLM = { calendrier:genCalendrier, animaux:genAnimaux, materiaux:genMateriaux };
})();
