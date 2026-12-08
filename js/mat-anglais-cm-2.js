// Ami des mots — v13.25 : anglais de CM, deuxième lot de chapitres à l’infini (niveau A1).
// Les prépositions, l’heure, there is / there are, like, les mots interrogatifs, le présent en -ing (CM2) ; vocabulaire de la ville et des loisirs.
// Consignes, vannes et explications en français, espagnol, allemand, italien et portugais ; l’anglais à apprendre reste entre « ».
(function(){
  'use strict';
  const M = window.MATIERES; if(!M || !M.cours || !M.trouver('langlais')) return;
  const LG = ['fr', 'es', 'de', 'it', 'pt'], LL = ['es', 'de', 'it', 'pt'], ix = l => Math.max(0, LG.indexOf(l)), L5 = l => LG[ix(l)];
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const melange = (r, l) => { const a = l.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const G = s => '« ' + s + ' »', rem = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k]);
  const Qg = (l, enonce, bon, faux, regle) => { const vus = new Set([bon]), f = []; for(const [en, vanne] of faux){ if(!en || vus.has(en)) continue; vus.add(en); f.push({ en, vanne }); if(f.length === 3) break; } return { enonce, bon, faux:f, regle, lang:l }; };
  const NON = ['Non : ', 'No: ', 'Nein: ', 'No: ', 'Não: '];
  const COMPL = ['Complète : {s} ({g})', 'Completa: {s} ({g})', 'Ergänze: {s} ({g})', 'Completa: {s} ({g})', 'Completa: {s} ({g})'];
  const COMP = ['Complète : {s}', 'Completa: {s}', 'Ergänze: {s}', 'Completa: {s}', 'Completa: {s}'];

  // ═════════ 1. Les prépositions de lieu ═════════ [phrase, réponse, sens en fr, es, de, it, pt]
  const PREP = [['The cat is ___ the box.', 'in', ['dans la boîte', 'dentro de la caja', 'in der Kiste', 'nella scatola', 'dentro da caixa']], ['The book is ___ the table.', 'on', ['sur la table', 'encima de la mesa', 'auf dem Tisch', 'sul tavolo', 'em cima da mesa']],
    ['The ball is ___ the bed.', 'under', ['sous le lit', 'debajo de la cama', 'unter dem Bett', 'sotto il letto', 'debaixo da cama']], ['The dog is ___ the door.', 'behind', ['derrière la porte', 'detrás de la puerta', 'hinter der Tür', 'dietro la porta', 'atrás da porta']],
    ['The lamp is ___ the sofa.', 'next to', ['à côté du canapé', 'al lado del sofá', 'neben dem Sofa', 'accanto al divano', 'ao lado do sofá']], ['The car is ___ the house.', 'in front of', ['devant la maison', 'delante de la casa', 'vor dem Haus', 'davanti alla casa', 'à frente da casa']],
    ['My pencil is ___ my bag.', 'in', ['dans mon sac', 'en mi mochila', 'in meiner Tasche', 'nello zaino', 'na minha mochila']], ['The picture is ___ the wall.', 'on', ['sur le mur', 'en la pared', 'an der Wand', 'sul muro', 'na parede']],
    ['The shoes are ___ the chair.', 'under', ['sous la chaise', 'debajo de la silla', 'unter dem Stuhl', 'sotto la sedia', 'debaixo da cadeira']], ['The tree is ___ the school.', 'behind', ['derrière l’école', 'detrás de la escuela', 'hinter der Schule', 'dietro la scuola', 'atrás da escola']],
    ['Tom sits ___ Lisa.', 'next to', ['à côté de Lisa', 'al lado de Lisa', 'neben Lisa', 'accanto a Lisa', 'ao lado da Lisa']], ['The teacher stands ___ the class.', 'in front of', ['devant la classe', 'delante de la clase', 'vor der Klasse', 'davanti alla classe', 'à frente da turma']]];
  PREP.push(['The fish is ___ the water.', 'in', ['dans l’eau', 'en el agua', 'im Wasser', 'nell’acqua', 'na água']], ['The milk is ___ the fridge.', 'in', ['dans le frigo', 'en la nevera', 'im Kühlschrank', 'nel frigorifero', 'no frigorífico']],
    ['The bird is ___ the roof.', 'on', ['sur le toit', 'en el tejado', 'auf dem Dach', 'sul tetto', 'no telhado']], ['My hat is ___ my head.', 'on', ['sur ma tête', 'en mi cabeza', 'auf meinem Kopf', 'sulla testa', 'na minha cabeça']],
    ['The mouse is ___ the table.', 'under', ['sous la table', 'debajo de la mesa', 'unter dem Tisch', 'sotto il tavolo', 'debaixo da mesa']], ['The boy hides ___ the tree.', 'behind', ['derrière l’arbre', 'detrás del árbol', 'hinter dem Baum', 'dietro l’albero', 'atrás da árvore']],
    ['The bank is ___ the bakery.', 'next to', ['à côté de la boulangerie', 'al lado de la panadería', 'neben der Bäckerei', 'accanto al panificio', 'ao lado da padaria']], ['The bus stops ___ the school.', 'in front of', ['devant l’école', 'delante de la escuela', 'vor der Schule', 'davanti alla scuola', 'à frente da escola']]);
  const PREPS = ['in', 'on', 'under', 'behind', 'next to', 'in front of'];
  const PREPR = ['« in » = dans, « on » = sur, « under » = sous, « behind » = derrière, « next to » = à côté de, « in front of » = devant.', '« in » = dentro de, « on » = encima de, « under » = debajo de, « behind » = detrás de, « next to » = al lado de, « in front of » = delante de.', '« in » = in, « on » = auf, « under » = unter, « behind » = hinter, « next to » = neben, « in front of » = vor.', '« in » = dentro, « on » = sopra, « under » = sotto, « behind » = dietro, « next to » = accanto a, « in front of » = davanti a.', '« in » = dentro de, « on » = em cima de, « under » = debaixo de, « behind » = atrás de, « next to » = ao lado de, « in front of » = à frente de.'];
  function genPrep(r, niveau, lang){
    const l = L5(lang), k = ix(l), [s, bon, g] = pick(r, PREP);
    return Qg(l, rem(COMPL[k], { s:G(s), g:g[k] }), bon, melange(r, PREPS.filter(x => x !== bon)).map(x => [x, NON[k] + PREPR[k] + ' 📦']), PREPR[k]);
  }

  // ═════════ 2. L’heure ═════════
  const NB = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const H = (h, m) => m === 0 ? 'It’s ' + NB[h - 1] + ' o’clock' : m === 30 ? 'It’s half past ' + NB[h - 1] : m === 15 ? 'It’s quarter past ' + NB[h - 1] : 'It’s quarter to ' + NB[h % 12];
  const HQ = ['Quelle heure est-il ? 🕒 {t}', '¿Qué hora es? 🕒 {t}', 'Wie spät ist es? 🕒 {t}', 'Che ore sono? 🕒 {t}', 'Que horas são? 🕒 {t}'];
  const HR = ['« o’clock » = heure pile, « half past » = et demie, « quarter past » = et quart, « quarter to » = moins le quart (de l’heure suivante).', '« o’clock » = en punto, « half past » = y media, « quarter past » = y cuarto, « quarter to » = menos cuarto (de la hora siguiente).', '« o’clock » = Uhr, « half past » = halb (nach der Stunde), « quarter past » = Viertel nach, « quarter to » = Viertel vor (der nächsten Stunde).', '« o’clock » = in punto, « half past » = e mezza, « quarter past » = e un quarto, « quarter to » = meno un quarto (dell’ora seguente).', '« o’clock » = em ponto, « half past » = e meia, « quarter past » = e um quarto, « quarter to » = um quarto para (a hora seguinte).'];
  function genHeure(r, niveau, lang){
    const l = L5(lang), k = ix(l), h = 1 + Math.floor(r() * 12), m = pick(r, [0, 15, 30, 45]), bon = H(h, m), t = h + ':' + String(m).padStart(2, '0');
    const faux = [H(h, (m + 15) % 60), H(h, (m + 30) % 60), H(h % 12 + 1, m), H(h === 1 ? 12 : h - 1, m), m === 45 ? 'It’s quarter to ' + NB[h - 1] : null].filter(x => x && x !== bon);
    return Qg(l, rem(HQ[k], { t }), bon, melange(r, faux).map(x => [x, NON[k] + HR[k] + ' ⏰']), t + ' → ' + G(bon) + '. ' + HR[k]);
  }

  // ═════════ 3. There is / there are ═════════
  const THERE = [['___ a dog in the garden.', 'There is'], ['___ three cats on the roof.', 'There are'], ['___ an apple in my bag.', 'There is'], ['___ twenty children in my class.', 'There are'], ['___ a big tree near the school.', 'There is'], ['___ two windows in my bedroom.', 'There are'],
    ['___ some birds in the sky.', 'There are'], ['___ a cake on the table.', 'There is'], ['___ five books on the shelf.', 'There are'], ['___ a park in my town.', 'There is'], ['___ many stars tonight.', 'There are'], ['___ an elephant at the zoo.', 'There is'], ['___ a clock on the wall.', 'There is'], ['___ four chairs in the kitchen.', 'There are'], ['___ a bike in the garage.', 'There is'], ['___ lots of fish in the sea.', 'There are'], ['___ a mouse under the bed.', 'There is'], ['___ two teachers in the playground.', 'There are'], ['___ an orange in the bowl.', 'There is'], ['___ ten pencils in my pencil case.', 'There are']];
  const THR = ['« There is » + un seul élément (a, an) ; « There are » + plusieurs éléments (two, three, some, many…).', '« There is » + un solo elemento (a, an); « There are » + varios (two, three, some, many…).', '« There is » + ein einziges Ding (a, an); « There are » + mehrere (two, three, some, many …).', '« There is » + un solo elemento (a, an); « There are » + più elementi (two, three, some, many…).', '« There is » + um só elemento (a, an); « There are » + vários (two, three, some, many…).'];
  function genThere(r, niveau, lang){
    const l = L5(lang), k = ix(l), [s, bon] = pick(r, THERE);
    return Qg(l, rem(COMP[k], { s:G(s) }), bon, [['There is', NON[k] + THR[k] + ' 🔢'], ['There are', NON[k] + THR[k] + ' 🔢'], ['There am', NON[k] + THR[k] + ' 🔢'], ['There be', NON[k] + THR[k] + ' 🔢']].filter(x => x[0] !== bon), THR[k]);
  }

  // ═════════ 4. like / don’t like / does ═════════
  const LIKE = [['She ___ apples.', 'likes', ['like', 'liking', 'is like']], ['I ___ chocolate.', 'like', ['likes', 'liking', 'am like']], ['He ___ football.', 'likes', ['like', 'liking', 'is like']], ['We ___ music.', 'like', ['likes', 'liking', 'are like']],
    ['I ___ like spiders.', 'don’t', ['doesn’t', 'not', 'am not']], ['My brother ___ like carrots.', 'doesn’t', ['don’t', 'not', 'isn’t']], ['They ___ like rain.', 'don’t', ['doesn’t', 'not', 'aren’t']], ['She ___ like snakes.', 'doesn’t', ['don’t', 'not', 'isn’t']],
    ['___ you like pizza?', 'Do', ['Does', 'Are', 'Is']], ['___ he like dogs?', 'Does', ['Do', 'Is', 'Are']], ['___ your sister like cats?', 'Does', ['Do', 'Is', 'Are']], ['___ they like swimming?', 'Do', ['Does', 'Are', 'Is']], ['My cat ___ milk.', 'likes', ['like', 'liking', 'is like']], ['You ___ games.', 'like', ['likes', 'liking', 'are like']], ['We ___ like homework.', 'don’t', ['doesn’t', 'not', 'aren’t']], ['Tom ___ like onions.', 'doesn’t', ['don’t', 'not', 'isn’t']], ['___ she like music?', 'Does', ['Do', 'Is', 'Are']], ['___ we like the beach?', 'Do', ['Does', 'Are', 'Is']], ['Anna ___ horses.', 'likes', ['like', 'liking', 'is like']], ['They ___ ice cream.', 'like', ['likes', 'liking', 'are like']]];
  const LIKR = ['Avec he, she, it (ou un seul prénom) : « likes », « doesn’t like », « Does … like? ». Avec I, you, we, they : « like », « don’t like », « Do … like? ».', 'Con he, she, it (o un solo nombre): « likes », « doesn’t like », « Does … like? ». Con I, you, we, they: « like », « don’t like », « Do … like? ».', 'Mit he, she, it (oder einem Namen): « likes », « doesn’t like », « Does … like? ». Mit I, you, we, they: « like », « don’t like », « Do … like? ».', 'Con he, she, it (o un solo nome): « likes », « doesn’t like », « Does … like? ». Con I, you, we, they: « like », « don’t like », « Do … like? ».', 'Com he, she, it (ou um só nome): « likes », « doesn’t like », « Does … like? ». Com I, you, we, they: « like », « don’t like », « Do … like? ».'];
  function genLike(r, niveau, lang){
    const l = L5(lang), k = ix(l), [s, bon, faux] = pick(r, LIKE);
    return Qg(l, rem(COMP[k], { s:G(s) }), bon, melange(r, faux).map(x => [x, NON[k] + LIKR[k] + ' ❤️']), LIKR[k]);
  }

  // ═════════ 5. Les mots interrogatifs ═════════
  const QW = [['___ is your name?', 'What'], ['___ colour is your bike?', 'What'], ['___ do you live?', 'Where'], ['___ is the cat? — Under the bed.', 'Where'], ['___ is your teacher? — Mrs Smith.', 'Who'], ['___ is that boy? — My cousin.', 'Who'],
    ['___ is your birthday? — In May.', 'When'], ['___ do you go to school? — At eight.', 'When'], ['___ old are you?', 'How'], ['___ many brothers have you got?', 'How'], ['___ are you? — I’m fine, thanks.', 'How'], ['___ is your favourite animal?', 'What'], ['___ time is it?', 'What'], ['___ is my pencil? — In your bag.', 'Where'], ['___ are you from? — From France.', 'Where'], ['___ is your best friend? — Lucas.', 'Who'], ['___ is the party? — On Saturday.', 'When'], ['___ do you get up? — At seven.', 'When'], ['___ many pets have you got?', 'How'], ['___ do you spell your name?', 'How']];
  const QWR = ['« What » = quoi, quel ; « Where » = où ; « Who » = qui ; « When » = quand ; « How » = comment (How old = quel âge, How many = combien).', '« What » = qué, cuál; « Where » = dónde; « Who » = quién; « When » = cuándo; « How » = cómo (How old = qué edad, How many = cuántos).', '« What » = was, welche; « Where » = wo; « Who » = wer; « When » = wann; « How » = wie (How old = wie alt, How many = wie viele).', '« What » = che cosa, quale; « Where » = dove; « Who » = chi; « When » = quando; « How » = come (How old = quanti anni, How many = quanti).', '« What » = o quê, qual; « Where » = onde; « Who » = quem; « When » = quando; « How » = como (How old = que idade, How many = quantos).'];
  function genQW(r, niveau, lang){
    const l = L5(lang), k = ix(l), [s, bon] = pick(r, QW);
    return Qg(l, rem(COMP[k], { s:G(s) }), bon, melange(r, ['What', 'Where', 'Who', 'When', 'How'].filter(x => x !== bon)).map(x => [x, NON[k] + QWR[k] + ' ❓']), QWR[k]);
  }

  // ═════════ 6. Le présent en -ing (CM2) ═════════
  const ING = [['dance', 'dancing'], ['read', 'reading'], ['run', 'running'], ['swim', 'swimming'], ['write', 'writing'], ['play', 'playing'], ['sing', 'singing'], ['eat', 'eating'], ['sleep', 'sleeping'], ['ride', 'riding'], ['sit', 'sitting'], ['cook', 'cooking']];
  const SUJ = [['I', 'am'], ['She', 'is'], ['He', 'is'], ['My dog', 'is'], ['We', 'are'], ['They', 'are'], ['You', 'are'], ['The children', 'are']];
  const INGQ = ['Regarde ! Complète : {s} (verbe « {v} »)', '¡Mira! Completa: {s} (verbo « {v} »)', 'Schau! Ergänze: {s} (Verb « {v} »)', 'Guarda! Completa: {s} (verbo « {v} »)', 'Olha! Completa: {s} (verbo « {v} »)'];
  const INGR = ['Pour une action en train de se faire : am / is / are + verbe en -ing (run → running, write → writing).', 'Para una acción que está ocurriendo: am / is / are + verbo en -ing (run → running, write → writing).', 'Für eine Handlung, die gerade passiert: am / is / are + Verb mit -ing (run → running, write → writing).', 'Per un’azione in corso: am / is / are + verbo in -ing (run → running, write → writing).', 'Para uma ação a decorrer: am / is / are + verbo em -ing (run → running, write → writing).'];
  function genIng(r, niveau, lang){
    const l = L5(lang), k = ix(l), [s, be] = pick(r, SUJ), [v, vi] = pick(r, ING), bon = be + ' ' + vi, autreBe = pick(r, ['am', 'is', 'are'].filter(x => x !== be));
    const faux = [be + ' ' + v, autreBe + ' ' + vi, vi, s === 'She' || s === 'He' || s === 'My dog' ? v + 's' : v];
    return Qg(l, rem(INGQ[k], { s:G(s + ' ___ now.'), v }), bon, melange(r, faux).map(x => [x, NON[k] + INGR[k] + ' 🏃']), INGR[k]);
  }

  // ═════════ 7-8. Vocabulaire : la ville, les loisirs ═════════ [fr, es, de, it, pt, anglais]
  const VILLE = [['l’école', 'la escuela', 'die Schule', 'la scuola', 'a escola', 'school'], ['la bibliothèque', 'la biblioteca', 'die Bibliothek', 'la biblioteca', 'a biblioteca', 'library'], ['le parc', 'el parque', 'der Park', 'il parco', 'o parque', 'park'],
    ['l’hôpital', 'el hospital', 'das Krankenhaus', 'l’ospedale', 'o hospital', 'hospital'], ['la boulangerie', 'la panadería', 'die Bäckerei', 'il panificio', 'a padaria', 'bakery'], ['le supermarché', 'el supermercado', 'der Supermarkt', 'il supermercato', 'o supermercado', 'supermarket'],
    ['la piscine', 'la piscina', 'das Schwimmbad', 'la piscina', 'a piscina', 'swimming pool'], ['le cinéma', 'el cine', 'das Kino', 'il cinema', 'o cinema', 'cinema'], ['le musée', 'el museo', 'das Museum', 'il museo', 'o museu', 'museum'],
    ['la gare', 'la estación', 'der Bahnhof', 'la stazione', 'a estação', 'station'], ['la poste', 'la oficina de correos', 'die Post', 'l’ufficio postale', 'os correios', 'post office'], ['le zoo', 'el zoo', 'der Zoo', 'lo zoo', 'o jardim zoológico', 'zoo'], ['le restaurant', 'el restaurante', 'das Restaurant', 'il ristorante', 'o restaurante', 'restaurant'], ['la rue', 'la calle', 'die Straße', 'la strada', 'a rua', 'street']];
  const LOISIRS = [['le football', 'el fútbol', 'Fußball', 'il calcio', 'o futebol', 'football'], ['la natation', 'la natación', 'Schwimmen', 'il nuoto', 'a natação', 'swimming'], ['le vélo', 'el ciclismo', 'Radfahren', 'il ciclismo', 'o ciclismo', 'cycling'], ['la danse', 'el baile', 'Tanzen', 'la danza', 'a dança', 'dancing'],
    ['l’équitation', 'la equitación', 'Reiten', 'l’equitazione', 'a equitação', 'horse riding'], ['le patin', 'el patinaje', 'Eislaufen', 'il pattinaggio', 'a patinagem', 'skating'], ['la lecture', 'la lectura', 'Lesen', 'la lettura', 'a leitura', 'reading'], ['le dessin', 'el dibujo', 'Zeichnen', 'il disegno', 'o desenho', 'drawing'],
    ['la cuisine', 'la cocina', 'Kochen', 'la cucina', 'a culinária', 'cooking'], ['le chant', 'el canto', 'Singen', 'il canto', 'o canto', 'singing'], ['les échecs', 'el ajedrez', 'Schach', 'gli scacchi', 'o xadrez', 'chess'], ['les jeux vidéo', 'los videojuegos', 'Videospiele', 'i videogiochi', 'os videojogos', 'video games'], ['la musique', 'la música', 'Musik', 'la musica', 'a música', 'music'], ['la pêche', 'la pesca', 'Angeln', 'la pesca', 'a pesca', 'fishing']];
  const VQ = { vers:['Comment dit-on {m} en anglais ?', '¿Cómo se dice {m} en inglés?', 'Wie heißt {m} auf Englisch?', 'Come si dice {m} in inglese?', 'Como se diz {m} em inglês?'], de:['Que veut dire {m} ?', '¿Qué significa {m}?', 'Was bedeutet {m}?', 'Che cosa significa {m}?', 'O que quer dizer {m}?'] };
  const vocab = liste => (r, niveau, lang) => {
    const l = L5(lang), k = ix(l), e = pick(r, liste), autres = melange(r, liste.filter(x => x !== e)).slice(0, 3);
    if(r() < .5) return Qg(l, rem(VQ.vers[k], { m:G(e[k]) }), e[5], autres.map(x => [x[5], NON[k] + G(x[5]) + ' = ' + x[k] + '. 📚']), G(e[5]) + ' = ' + e[k] + '.');
    return Qg(l, rem(VQ.de[k], { m:G(e[5]) }), e[k], autres.map(x => [x[k], NON[k] + G(x[5]) + ' = ' + x[k] + '. 📚']), G(e[5]) + ' = ' + e[k] + '.');
  };

  // ═════════ Rangement ═════════
  const LISTE = [];
  const ajouter = (parent, id, niv, fn, noms) => {
    const m = M.trouver('langlais'), p = m.chapitres.find(c => c.id === parent); if(!p) return;
    const gen = (r, niveau, lang) => { for(let i = 0; i < 25; i++){ const q = fn(r, niveau, lang); if(q && q.faux.length >= 2) return q; } return null; };
    const tr = {}; LL.forEach((l, i) => { tr[l] = [noms[i + 1], null, null]; });
    M.cours('langlais', { id, nom:noms[0], dom:p.dom, niv:niv.slice(), gen, genLangues:LL.slice(), cible:parent }, tr);
    const C = window.AMI_COURS; if(C && C.get && C.a && C.a('langlais/' + parent) && !C.a('langlais/' + id)){ const f = C.get('langlais/' + parent); C.ajouter('langlais/' + id, Object.assign({}, f)); }
    LISTE.push('langlais/' + id);
  };
  const BOTH = ['CM1', 'CM2'];
  ajouter('cm-en-grammaire', 'cm-en-g-prep', BOTH, genPrep, ['CM : in, on, under, behind… (prépositions de lieu)', 'CM: in, on, under, behind… (preposiciones de lugar)', 'CM: in, on, under, behind … (Präpositionen des Ortes)', 'CM: in, on, under, behind… (preposizioni di luogo)', 'CM: in, on, under, behind… (preposições de lugar)']);
  ajouter('cm-en-nombres', 'cm-en-t-heure', BOTH, genHeure, ['CM : dire l’heure en anglais', 'CM: decir la hora en inglés', 'CM: die Uhrzeit auf Englisch', 'CM: dire l’ora in inglese', 'CM: dizer as horas em inglês']);
  ajouter('cm-en-grammaire', 'cm-en-g-there', BOTH, genThere, ['CM : there is / there are', 'CM: there is / there are', 'CM: there is / there are', 'CM: there is / there are', 'CM: there is / there are']);
  ajouter('cm-en-grammaire', 'cm-en-g-like', BOTH, genLike, ['CM : like, don’t like, do you like ?', 'CM: like, don’t like, do you like?', 'CM: like, don’t like, do you like?', 'CM: like, don’t like, do you like?', 'CM: like, don’t like, do you like?']);
  ajouter('cm-en-phrases', 'cm-en-g-questions', BOTH, genQW, ['CM : poser une question (what, where, who, when, how)', 'CM: hacer preguntas (what, where, who, when, how)', 'CM: Fragen stellen (what, where, who, when, how)', 'CM: fare domande (what, where, who, when, how)', 'CM: fazer perguntas (what, where, who, when, how)']);
  ajouter('cm-en-grammaire', 'cm-en-g-ing', ['CM2'], genIng, ['CM2 : ce qui se passe maintenant (am / is / are + -ing)', 'CM2: lo que pasa ahora (am / is / are + -ing)', 'CM2: was gerade passiert (am / is / are + -ing)', 'CM2: ciò che succede adesso (am / is / are + -ing)', 'CM2: o que está a acontecer (am / is / are + -ing)']);
  ajouter('cm-en-mots', 'cm-en-t-ville', BOTH, vocab(VILLE), ['CM : les lieux de la ville', 'CM: los lugares de la ciudad', 'CM: Orte in der Stadt', 'CM: i luoghi della città', 'CM: os lugares da cidade']);
  ajouter('cm-en-mots', 'cm-en-t-loisirs', BOTH, vocab(LOISIRS), ['CM : les sports et les loisirs', 'CM: los deportes y el ocio', 'CM: Sport und Freizeit', 'CM: sport e tempo libero', 'CM: os desportos e os tempos livres']);
  window.AMI_EN_CM_2 = LISTE;
})();
