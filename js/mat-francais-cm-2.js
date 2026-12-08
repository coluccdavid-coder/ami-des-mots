// Ami des mots — v13.25 : français de CM, deuxième lot de chapitres à l’infini (une notion par chapitre).
// c / ç / g / ge / gu, m devant m, b, p, mots invariables, pronoms personnels sujets, féminin des noms, ordre alphabétique (CM1) ;
// adverbes en -ment (CM2). Questions en français, en anglais et en espagnol ; les mots français restent entre « ».
(function(){
  'use strict';
  const M = window.MATIERES, C = window.AMI_COURS; if(!M || !M.cours || !M.trouver('francais')) return;
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const melange = (r, l) => { const a = l.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const G = s => '« ' + s + ' »';
  const ix = l => l === 'en' ? 1 : l === 'es' ? 2 : 0, L3 = l => ['fr', 'en', 'es'][ix(l)];
  const NON = ['Non : ', 'No: ', 'No: '];
  const Qg = (l, enonce, bon, faux, regle) => { const vus = new Set([bon]), f = []; for(const [en, vanne] of faux){ if(!en || vus.has(en)) continue; vus.add(en); f.push({ en, vanne }); if(f.length === 3) break; } return { enonce, bon, faux:f, regle, lang:l }; };
  const rem = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k]);

  // ═════════ 1. c / ç — g / ge / gu ═════════
  const CG = [['gar', 'on', 'ç', 'c'], ['le', 'on', 'ç', 'c'], ['ma', 'on', 'ç', 'c'], ['re', 'u', 'ç', 'c'], ['nous avan', 'ons', 'ç', 'c'], ['gla', 'on', 'ç', 'c'], ['fa', 'ade', 'ç', 'c'], ['nous la', 'ons', 'ç', 'c'],
    ['pin', 'eau', 'c', 'c'], ['ra', 'ine', 'c', 'c'], ['mer', 'i', 'c', 'c'], ['pou', 'e', 'c', 'c'],
    ['nous man', 'ons', 'ge', 'g'], ['pi', 'on', 'ge', 'g'], ['na', 'oire', 'ge', 'g'], ['nous na', 'ons', 'ge', 'g'], ['plon', 'on', 'ge', 'g'],
    ['bou', 'ie', 'g', 'g'], ['oran', 'e', 'g', 'g'], ['gor', 'ée', 'g', 'g'], ['ba', 'e', 'gu', 'g'], ['lan', 'e', 'gu', 'g'], ['fati', 'é', 'gu', 'g'], ['', 'itare', 'gu', 'g']];
  const CGT = { q:['Complète le mot : {m}', 'Complete the word: {m}', 'Completa la palabra: {m}'],
    c:['Devant a, o, u, on écrit « ç » pour faire le son [s] ; devant e, i, y, le « c » fait déjà [s].', 'Before a, o, u, write « ç » for an [s] sound; before e, i, y, « c » already sounds [s].', 'Delante de a, o, u se escribe « ç » para el sonido [s]; delante de e, i, y, la « c » ya suena [s].'],
    g:['Devant a, o, u, on écrit « ge » pour faire le son [ʒ] ; devant e, i, y, le « g » fait déjà [ʒ] ; pour le son [g] devant e ou i, on écrit « gu ».', 'Before a, o, u, write « ge » for the [ʒ] sound; before e, i, y, « g » already sounds [ʒ]; for a hard [g] before e or i, write « gu ».', 'Delante de a, o, u se escribe « ge » para el sonido [ʒ]; delante de e, i, y, la « g » ya suena [ʒ]; para el sonido [g] delante de e o i se escribe « gu ».'] };
  function genCG(r, niveau, lang){
    const l = L3(lang), k = ix(l), [a, b, bon, t] = pick(r, CG), opts = t === 'c' ? ['c', 'ç', 's'] : ['g', 'ge', 'gu'], mot = a + bon + b, R = CGT[t][k];
    return Qg(l, rem(CGT.q[k], { m:G(a + '…' + b) }), G(mot), opts.filter(x => x !== bon).map(x => [G(a + x + b), NON[k] + G(mot) + ' : ' + R + ' 🔤']), G(mot) + ' : ' + R);
  }

  // ═════════ 2. m devant m, b, p ═════════
  const MBP = [['co', 'pagnon', 'm'], ['ja', 'be', 'm'], ['ta', 'bour', 'm'], ['e', 'porter', 'm'], ['i', 'portant', 'm'], ['ca', 'pagne', 'm'], ['co', 'bien', 'm'], ['po', 'pier', 'm'], ['e', 'mener', 'm'], ['i', 'mense', 'm'], ['ro', 'pre', 'm'], ['tro', 'pette', 'm'], ['no', 'bre', 'm'],
    ['pri', 'temps', 'n'], ['cha', 'teur', 'n'], ['e', 'fant', 'n'], ['mo', 'tagne', 'n'], ['gra', 'dir', 'n'], ['e', 'core', 'n'], ['ve', 'dredi', 'n'], ['li', 'ge', 'n'], ['pa', 'talon', 'n'], ['co', 'te', 'n']];
  const MBPT = { q:['Faut-il écrire « m » ou « n » ? {m}', 'Should you write « m » or « n »? {m}', '¿Hay que escribir « m » o « n »? {m}'],
    m:['Devant m, b, p, on écrit « m » à la place de « n ».', 'Before m, b, p, write « m » instead of « n ».', 'Delante de m, b, p se escribe « m » en lugar de « n ».'],
    n:['On écrit « n », sauf devant m, b, p où il devient « m ».', 'Write « n », except before m, b, p where it becomes « m ».', 'Se escribe « n », salvo delante de m, b, p, donde se convierte en « m ».'] };
  function genMBP(r, niveau, lang){
    const l = L3(lang), k = ix(l), [a, b, bon] = pick(r, MBP), mot = a + bon + b, R = MBPT[bon][k], autre = bon === 'm' ? 'n' : 'm';
    return Qg(l, rem(MBPT.q[k], { m:G(a + '…' + b) }), G(mot), [[G(a + autre + b), NON[k] + R + ' 🔤'], [G(a + autre + autre + b), NON[k] + R + ' 🔤'], [G(a + bon + bon + b), NON[k] + R + ' 🔤']], G(mot) + ' : ' + R);
  }

  // ═════════ 3. Mots invariables ═════════
  const INV = [['beaucoup', 'beaucou', 'bocoup'], ['toujours', 'toujour', 'toujoure'], ['aujourd’hui', 'aujourdhui', 'aujourd’huit'], ['maintenant', 'maintenan', 'maintenent'], ['longtemps', 'longtemp', 'lontemps'], ['pendant', 'pendent', 'pandant'],
    ['parce que', 'parceque', 'parse que'], ['quelquefois', 'quelque fois', 'quelquefoit'], ['souvent', 'souvant', 'souvens'], ['jamais', 'jamai', 'jamés'], ['ensuite', 'ansuite', 'ensuitte'], ['demain', 'demin', 'deumain'],
    ['avec', 'avek', 'avecque'], ['trop', 'tro', 'trops'], ['très', 'trè', 'trés'], ['assez', 'asser', 'assé'], ['bientôt', 'bientot', 'biento'], ['autrefois', 'autre fois', 'autrefoi'], ['plusieurs', 'plusieur', 'plusieures'],
    ['environ', 'anviron', 'environt'], ['malgré', 'malgrè', 'malgrés'], ['d’abord', 'dabord', 'd’abords'], ['puis', 'pui', 'puit'], ['dehors', 'dehor', 'dehort'], ['pourtant', 'pourtan', 'pourtent'], ['tellement', 'tèlement', 'tellemant'], ['vraiment', 'vraiement', 'vrément']];
  const INVT = { q:['Quelle est la bonne orthographe de ce mot invariable ?', 'Which is the correct spelling of this invariable word?', '¿Cuál es la ortografía correcta de esta palabra invariable?'],
    r:['{m} est un mot invariable : il s’écrit toujours de la même façon. On l’apprend par cœur.', '{m} is an invariable word: it is always spelt the same way. Learn it by heart.', '{m} es una palabra invariable: siempre se escribe igual. Se aprende de memoria.'] };
  function genINV(r, niveau, lang){
    const l = L3(lang), k = ix(l), [bon, f1, f2] = pick(r, INV), R = rem(INVT.r[k], { m:G(bon) });
    return Qg(l, INVT.q[k], G(bon), [[G(f1), NON[k] + R + ' ✍️'], [G(f2), NON[k] + R + ' ✍️']], R);
  }

  // ═════════ 4. Pronoms personnels sujets ═════════
  const PRO = [['Le chat dort.', 'Il'], ['La voiture roule.', 'Elle'], ['Les filles chantent.', 'Elles'], ['Les chevaux galopent.', 'Ils'], ['Léa et Paul arrivent.', 'Ils'], ['Ma sœur et moi jouons.', 'Nous'], ['Tom et toi partez.', 'Vous'],
    ['Mon père et ma mère travaillent.', 'Ils'], ['Ton frère et toi riez.', 'Vous'], ['Mes amies et moi lisons.', 'Nous'], ['La maîtresse explique.', 'Elle'], ['Le vent souffle.', 'Il'], ['Les fleurs poussent.', 'Elles'],
    ['Les élèves écoutent.', 'Ils'], ['Inès et Maya dessinent.', 'Elles'], ['Le train part.', 'Il'], ['Ta cousine et toi nagez.', 'Vous'], ['Mon chien et moi courons.', 'Nous'], ['La lune brille.', 'Elle'], ['Les oiseaux volent.', 'Ils']];
  const PROT = { q:['Par quel pronom peut-on remplacer le sujet de cette phrase : {p} ?', 'Which pronoun can replace the subject of this sentence: {p}?', '¿Qué pronombre puede sustituir al sujeto de esta frase: {p}?'],
    r:['« il » et « elle » remplacent un sujet au singulier, « ils » et « elles » un sujet au pluriel (masculin et féminin mélangés : « ils ») ; avec « moi », c’est « nous » ; avec « toi », c’est « vous ».', '« il » and « elle » replace a singular subject, « ils » and « elles » a plural one (masculine and feminine mixed: « ils »); with « moi », use « nous »; with « toi », use « vous ».', '« il » y « elle » sustituyen a un sujeto singular, « ils » y « elles » a uno plural (masculino y femenino mezclados: « ils »); con « moi » se usa « nous »; con « toi », « vous ».'] };
  function genPRO(r, niveau, lang){
    const l = L3(lang), k = ix(l), [p, bon] = pick(r, PRO), R = PROT.r[k];
    return Qg(l, rem(PROT.q[k], { p:G(p) }), G(bon), melange(r, ['Il', 'Elle', 'Ils', 'Elles', 'Nous', 'Vous'].filter(x => x !== bon)).map(x => [G(x), NON[k] + R + ' 👉']), G(p) + ' → ' + G(bon) + '. ' + R);
  }

  // ═════════ 5. Féminin des noms ═════════
  const FEM = [['un acteur', 'une actrice', 'rice'], ['un directeur', 'une directrice', 'rice'], ['un instituteur', 'une institutrice', 'rice'], ['un chanteur', 'une chanteuse', 'euse'], ['un danseur', 'une danseuse', 'euse'], ['un vendeur', 'une vendeuse', 'euse'],
    ['un chien', 'une chienne', 'double'], ['un lion', 'une lionne', 'double'], ['un paysan', 'une paysanne', 'double'], ['un musicien', 'une musicienne', 'double'], ['un boulanger', 'une boulangère', 'ere'], ['un fermier', 'une fermière', 'ere'],
    ['un cousin', 'une cousine', 'e'], ['un ami', 'une amie', 'e'], ['un loup', 'une louve', 'irr'], ['un sportif', 'une sportive', 've'], ['un veuf', 'une veuve', 've'], ['un prince', 'une princesse', 'esse'], ['un maître', 'une maîtresse', 'esse'],
    ['un tigre', 'une tigresse', 'esse'], ['un coq', 'une poule', 'irr'], ['un cheval', 'une jument', 'irr'], ['un héros', 'une héroïne', 'irr'], ['un roi', 'une reine', 'irr']];
  const FEMR = { rice:['Beaucoup de noms en -teur font leur féminin en -trice.', 'Many nouns in -teur take -trice in the feminine.', 'Muchos nombres en -teur hacen el femenino en -trice.'], euse:['Beaucoup de noms en -eur font leur féminin en -euse.', 'Many nouns in -eur take -euse in the feminine.', 'Muchos nombres en -eur hacen el femenino en -euse.'],
    double:['Les noms en -ien, -on, -an doublent souvent le « n » au féminin : -ienne, -onne, -anne.', 'Nouns in -ien, -on, -an often double the « n » in the feminine: -ienne, -onne, -anne.', 'Los nombres en -ien, -on, -an suelen doblar la « n » en femenino: -ienne, -onne, -anne.'], ere:['Les noms en -er font leur féminin en -ère.', 'Nouns in -er take -ère in the feminine.', 'Los nombres en -er hacen el femenino en -ère.'],
    e:['Souvent, on ajoute simplement un « e ».', 'Often you just add an « e ».', 'A menudo basta con añadir una « e ».'], ve:['Les noms en -f font leur féminin en -ve.', 'Nouns in -f take -ve in the feminine.', 'Los nombres en -f hacen el femenino en -ve.'], esse:['Certains noms prennent -esse au féminin.', 'Some nouns take -esse in the feminine.', 'Algunos nombres toman -esse en femenino.'],
    irr:['Certains féminins sont des mots différents ou irréguliers : on les apprend.', 'Some feminine forms are different or irregular words: learn them.', 'Algunos femeninos son palabras distintas o irregulares: se aprenden.'] };
  const FEMQ = ['Quel est le féminin de {m} ?', 'What is the feminine form of {m}?', '¿Cuál es el femenino de {m}?'];
  function genFEM(r, niveau, lang){
    const l = L3(lang), k = ix(l), [m, bon, code] = pick(r, FEM), base = m.replace(/^un /, ''), R = FEMR[code][k];
    const v = [base + 'e', base.replace(/eur$/, 'euse'), base.replace(/teur$/, 'trice'), base + 'ne', base + 'sse', base.replace(/er$/, 'ère'), base.replace(/f$/, 've'), base.replace(/e$/, 'esse')].map(x => 'une ' + x).filter(x => x !== bon && x !== 'une ' + base);
    return Qg(l, rem(FEMQ[k], { m:G(m) }), G(bon), melange(r, [...new Set(v)]).map(x => [G(x), NON[k] + G(m) + ' → ' + G(bon) + '. ' + R + ' 👫']), G(m) + ' → ' + G(bon) + '. ' + R);
  }

  // ═════════ 6. Ordre alphabétique ═════════
  const MOTS = ['abricot', 'arbre', 'avion', 'balle', 'banane', 'bateau', 'bonbon', 'cadeau', 'camion', 'carotte', 'château', 'cheval', 'citron', 'dauphin', 'dessin', 'domino', 'école', 'éléphant', 'étoile', 'fenêtre', 'feuille', 'fraise', 'gâteau', 'girafe', 'gomme',
    'hibou', 'histoire', 'image', 'île', 'jardin', 'jouet', 'kangourou', 'lapin', 'livre', 'loup', 'maison', 'marché', 'montagne', 'nuage', 'orange', 'ours', 'papillon', 'parapluie', 'pomme', 'poule', 'radis', 'renard', 'robot', 'sable', 'sapin', 'soleil', 'table', 'tigre', 'train', 'vache', 'vélo', 'voiture', 'zèbre'];
  const ALT = { q:['Dans le dictionnaire, lequel de ces mots vient en premier ?', 'In the dictionary, which of these words comes first?', 'En el diccionario, ¿cuál de estas palabras viene primero?'], d:['Dans le dictionnaire, lequel de ces mots vient en dernier ?', 'In the dictionary, which of these words comes last?', 'En el diccionario, ¿cuál de estas palabras viene al final?'],
    r:['Ordre alphabétique : {o}. On compare la première lettre, puis la deuxième si elles sont pareilles, et ainsi de suite.', 'Alphabetical order: {o}. Compare the first letter, then the second if they match, and so on.', 'Orden alfabético: {o}. Se compara la primera letra, luego la segunda si son iguales, y así sucesivamente.'] };
  const cmp = (a, b) => a.localeCompare(b, 'fr', { sensitivity:'base' });
  function genALPHA(r, niveau, lang){
    const l = L3(lang), k = ix(l), meme = r() < .4, lettre = pick(r, MOTS)[0].normalize('NFD')[0];
    let pool = meme ? MOTS.filter(m => m.normalize('NFD')[0] === lettre) : MOTS; if(pool.length < 4) pool = MOTS;
    const ch = melange(r, pool).slice(0, 4), tri = ch.slice().sort(cmp), dernier = r() < .3, bon = dernier ? tri[3] : tri[0], R = rem(ALT.r[k], { o:tri.map(G).join(' → ') });
    return Qg(l, (dernier ? ALT.d : ALT.q)[k], G(bon), ch.filter(x => x !== bon).map(x => [G(x), NON[k] + R + ' 📖']), R);
  }

  // ═════════ 7. Adverbes en -ment (CM2) ═════════
  const ADV = [['lent', 'lentement', ['lentment', 'lantement'], 'fem'], ['doux', 'doucement', ['douxment', 'douxement'], 'fem'], ['heureux', 'heureusement', ['heureuxment', 'heureusment'], 'fem'], ['joyeux', 'joyeusement', ['joyeuxment', 'joyeusment'], 'fem'],
    ['sérieux', 'sérieusement', ['sérieuxment', 'sérieusment'], 'fem'], ['fier', 'fièrement', ['fierment', 'fièrment'], 'fem'], ['léger', 'légèrement', ['légerment', 'légèrment'], 'fem'], ['franc', 'franchement', ['francment', 'francement'], 'fem'],
    ['rapide', 'rapidement', ['rapidment', 'rapidemment'], 'e'], ['calme', 'calmement', ['calmment', 'calmemment'], 'e'], ['facile', 'facilement', ['facilment', 'facilemment'], 'e'], ['poli', 'poliment', ['poliement', 'polimment'], 'voy'], ['vrai', 'vraiment', ['vraiement', 'vrément'], 'voy'],
    ['gentil', 'gentiment', ['gentilment', 'gentillement'], 'irr'], ['constant', 'constamment', ['constantment', 'constemment'], 'ant'], ['bruyant', 'bruyamment', ['bruyantment', 'bruyemment'], 'ant'], ['courant', 'couramment', ['courantment', 'couremment'], 'ant'],
    ['évident', 'évidemment', ['évidentment', 'évidamment'], 'ent'], ['prudent', 'prudemment', ['prudentment', 'prudamment'], 'ent'], ['patient', 'patiemment', ['patientment', 'patiamment'], 'ent'], ['récent', 'récemment', ['récentment', 'récamment'], 'ent']];
  const ADVR = { fem:['On forme souvent l’adverbe à partir de l’adjectif au féminin + -ment.', 'The adverb is often formed from the feminine adjective + -ment.', 'El adverbio suele formarse con el adjetivo en femenino + -ment.'], e:['Quand l’adjectif se termine par « e », on ajoute simplement -ment.', 'When the adjective ends in « e », just add -ment.', 'Cuando el adjetivo termina en « e », basta con añadir -ment.'],
    voy:['Après une voyelle autre que « e », on ajoute -ment directement.', 'After a vowel other than « e », add -ment directly.', 'Tras una vocal distinta de « e », se añade -ment directamente.'], irr:['Quelques adverbes sont irréguliers : on les apprend.', 'A few adverbs are irregular: learn them.', 'Algunos adverbios son irregulares: se aprenden.'],
    ant:['Les adjectifs en -ant donnent des adverbes en -amment.', 'Adjectives in -ant give adverbs in -amment.', 'Los adjetivos en -ant dan adverbios en -amment.'], ent:['Les adjectifs en -ent donnent des adverbes en -emment (prononcé comme -amment).', 'Adjectives in -ent give adverbs in -emment (pronounced like -amment).', 'Los adjetivos en -ent dan adverbios en -emment (se pronuncia como -amment).'] };
  const ADVQ = ['Quel adverbe en -ment correspond à l’adjectif {m} ?', 'Which -ment adverb matches the adjective {m}?', '¿Qué adverbio en -ment corresponde al adjetivo {m}?'];
  function genADV(r, niveau, lang){
    const l = L3(lang), k = ix(l), [a, bon, faux, code] = pick(r, ADV), R = G(a) + ' → ' + G(bon) + '. ' + ADVR[code][k];
    return Qg(l, rem(ADVQ[k], { m:G(a) }), G(bon), melange(r, faux).map(x => [G(x), NON[k] + R + ' 🏃']), R);
  }

  // ═════════ Rangement ═════════
  const LF = ['en', 'es'], LISTE = [];
  const ajouter = (parent, id, niv, fn, noms) => {
    const m = M.trouver('francais'), p = m.chapitres.find(c => c.id === parent); if(!p) return;
    const gen = (r, niveau, lang) => { for(let i = 0; i < 25; i++){ const q = fn(r, niveau, lang); if(q && q.faux.length >= 2) return q; } return null; };
    const tr = {}; ['en', 'es', 'de', 'it', 'pt'].forEach((l, i) => { tr[l] = [noms[i + 1], null, null]; });
    M.cours('francais', { id, nom:noms[0], dom:p.dom, niv:niv.slice(), gen, genLangues:LF.slice(), cible:parent }, tr);
    const C = window.AMI_COURS; if(C && C.get && C.a && C.a('francais/' + parent) && !C.a('francais/' + id)){ const f = C.get('francais/' + parent); C.ajouter('francais/' + id, Object.assign({}, f)); }
    LISTE.push('francais/' + id);
  };
  ajouter('cm1-homophones', 'cm1-x-c-g', ['CM1'], genCG, ['CM1 : c ou ç ? g, ge ou gu ?', 'Year 5: c or ç? g, ge or gu?', 'CM1: ¿c o ç? ¿g, ge o gu?', 'CM1: c oder ç? g, ge oder gu?', 'CM1: c o ç? g, ge o gu?', 'CM1: c ou ç? g, ge ou gu?']);
  ajouter('cm1-homophones', 'cm1-x-m-mbp', ['CM1'], genMBP, ['CM1 : m devant m, b, p', 'Year 5: m before m, b, p', 'CM1: m delante de m, b, p', 'CM1: m vor m, b, p', 'CM1: m davanti a m, b, p', 'CM1: m antes de m, b, p']);
  ajouter('cm1-homophones', 'cm-x-invariables', ['CM1', 'CM2'], genINV, ['CM : les mots invariables à connaître', 'Primary: invariable words to know', 'Primaria: las palabras invariables', 'Grundschule: unveränderliche Wörter', 'Primaria: le parole invariabili', 'Primária: as palavras invariáveis']);
  ajouter('cm1-classes-mots', 'cm1-x-pronoms', ['CM1'], genPRO, ['CM1 : les pronoms personnels sujets', 'Year 5: subject pronouns', 'CM1: los pronombres personales sujeto', 'CM1: die Personalpronomen', 'CM1: i pronomi personali soggetto', 'CM1: os pronomes pessoais sujeito']);
  ajouter('cm1-accords', 'cm1-x-feminin-noms', ['CM1'], genFEM, ['CM1 : le féminin des noms', 'Year 5: feminine nouns', 'CM1: el femenino de los nombres', 'CM1: die weibliche Form der Nomen', 'CM1: il femminile dei nomi', 'CM1: o feminino dos nomes']);
  ajouter('cm1-vocabulaire', 'cm1-x-ordre-alpha', ['CM1'], genALPHA, ['CM1 : l’ordre alphabétique et le dictionnaire', 'Year 5: alphabetical order and the dictionary', 'CM1: el orden alfabético y el diccionario', 'CM1: das Alphabet und das Wörterbuch', 'CM1: l’ordine alfabetico e il dizionario', 'CM1: a ordem alfabética e o dicionário']);
  ajouter('cm2-lexique', 'cm2-x-adverbes', ['CM2'], genADV, ['CM2 : les adverbes en -ment', 'Year 6: adverbs ending in -ment', 'CM2: los adverbios en -ment', 'CM2: Adverbien auf -ment', 'CM2: gli avverbi in -ment', 'CM2: os advérbios em -ment']);
  window.AMI_FR_CM_2 = LISTE;
  window.AMI_GEN_CM = Object.assign(window.AMI_GEN_CM || {}, { cg:genCG, mbp:genMBP, invariables:genINV, pronoms:genPRO, femininNoms:genFEM, alpha:genALPHA, adverbes:genADV });
})();
