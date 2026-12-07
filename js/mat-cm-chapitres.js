// Ami des mots — v13.19 : CHAPITRES CIBLÉS de CM1 et de CM2 (une notion = un chapitre), comme au collège.
// Chaque chapitre ciblé s’appuie sur un générateur réglé sur une seule notion (le futur, a / à, les capitales…) :
// questions à l’infini, dans les mêmes langues que le chapitre d’origine, avec la fiche de cours de ce chapitre.
// Les grands chapitres d’origine restent là, comme révision mélangée.
(function(){
  'use strict';
  const M = window.MATIERES, G = window.AMI_GEN_CM, C = window.AMI_COURS; if(!M || !M.cours || !G) return;
  const L6 = ['en', 'es', 'de', 'it', 'pt'], LA = ['es', 'de', 'it', 'pt'], LF = ['en', 'es'];
  const LISTE = [];
  // [matière, chapitre d’origine, id, classes, générateur, réglage, noms { fr, en, es, de, it, pt }, langues, pièges minimum]
  function ajouter(mid, parent, id, niv, fn, o, noms, langs, mini){
    const m = M.trouver(mid), p = m && m.chapitres.find(c => c.id === parent); if(!p || !fn) return;
    const gen = (r, niveau, lang) => { for(let i = 0; i < 25; i++){ const q = fn(r, /^CM/.test(niveau || '') ? niveau : niv[niv.length - 1], lang, o); if(q && q.faux.length >= mini) return q; } return null; };
    const tr = {}; for(const l of L6) if(noms[l]) tr[l] = [noms[l], null, null];
    M.cours(mid, { id, nom:noms.fr, dom:p.dom, niv:niv.slice(), gen, genLangues:langs.slice(), cible:parent }, tr);
    if(C && C.get && C.a && !C.a(mid + '/' + id) && C.a(mid + '/' + parent)){ const f = C.get(mid + '/' + parent); C.ajouter(mid + '/' + id, { titre:f.titre, essentiel:f.essentiel, exemple:f.exemple, methode:f.methode, pieges:f.pieges, vanne:f.vanne }); }
    LISTE.push(mid + '/' + id);
  }
  const N3 = (fr, en, es) => ({ fr, en, es });
  const N5 = (fr, es, de, it, pt) => ({ fr, es, de, it, pt });
  const N6 = (fr, en, es, de, it, pt) => ({ fr, en, es, de, it, pt });

  // Noms allemands, italiens et portugais des chapitres ciblés de français (les questions restent en français dans ces langues).
  const DIP = {"cm1-x-present-er": ["das Präsens der Verben auf -er", "il presente dei verbi in -er", "o presente dos verbos em -er"], "cm1-x-present-ir": ["das Präsens der Verben wie « finir »", "il presente dei verbi come « finir »", "o presente dos verbos como « finir »"], "cm1-x-present-irr": ["das Präsens von « être, avoir, aller, faire, dire, venir, prendre… »", "il presente di « être, avoir, aller, faire, dire, venir, prendre… »", "o presente de « être, avoir, aller, faire, dire, venir, prendre… »"], "cm1-x-futur": ["das Futur", "il futuro", "o futuro"], "cm1-x-imparfait": ["das Imperfekt (imparfait)", "l’imperfetto (imparfait)", "o imperfeito (imparfait)"], "cm1-x-passe-compose": ["das passé composé", "il passé composé", "o passé composé"], "cm1-x-accord-sujet-verbe": ["die Angleichung des Verbs an das Subjekt", "l’accordo del verbo con il soggetto", "a concordância do verbo com o sujeito"], "cm1-x-accord-adjectif": ["die Angleichung des Adjektivs (Geschlecht und Zahl)", "l’accordo dell’aggettivo (genere e numero)", "a concordância do adjetivo (género e número)"], "cm1-x-pluriels": ["der Plural der Nomen (-al, -eau, -eu, -ou, -ail…)", "il plurale dei nomi (-al, -eau, -eu, -ou, -ail…)", "o plural dos nomes (-al, -eau, -eu, -ou, -ail…)"], "cm1-x-sujet": ["das Subjekt des Verbs finden", "trovare il soggetto del verbo", "encontrar o sujeito do verbo"], "cm1-x-verbe": ["das konjugierte Verb finden", "trovare il verbo coniugato", "encontrar o verbo conjugado"], "cm1-x-types": ["die Satzarten", "i tipi di frase", "os tipos de frase"], "cm1-x-synonymes": ["Synonyme und Gegenteile", "sinonimi e contrari", "sinónimos e contrários"], "cm1-x-familles": ["Wortfamilien", "le famiglie di parole", "as famílias de palavras"], "cm1-x-prefixes": ["Vorsilben für das Gegenteil (in-, im-, dé-, mal-…)", "i prefissi del contrario (in-, im-, dé-, mal-…)", "os prefixos do contrário (in-, im-, dé-, mal-…)"], "cm2-x-passe-simple": ["das passé simple (« il », « ils »)", "il passé simple (« il », « ils »)", "o passé simple (« il », « ils »)"], "cm2-x-plus-que-parfait": ["das Plusquamperfekt (plus-que-parfait)", "il trapassato prossimo (plus-que-parfait)", "o mais-que-perfeito (plus-que-parfait)"], "cm2-x-conditionnel": ["der Konditional (conditionnel présent)", "il condizionale presente", "o condicional presente"], "cm2-x-imperatif": ["der Imperativ", "l’imperativo", "o imperativo"], "cm2-x-futur-imparfait": ["Futur und Imperfekt (Wiederholung)", "futuro e imperfetto (ripasso)", "futuro e imperfeito (revisão)"], "cm2-x-present-irr": ["das Präsens unregelmäßiger Verben (Wiederholung)", "il presente dei verbi irregolari (ripasso)", "o presente dos verbos irregulares (revisão)"], "cm2-x-passe-compose": ["das passé composé (Wiederholung)", "il passé composé (ripasso)", "o passé composé (revisão)"], "cm2-x-pp-etre": ["das Partizip mit « être »", "il participio con « être »", "o particípio com « être »"], "cm2-x-pp-avoir": ["das Partizip mit « avoir »", "il participio con « avoir »", "o particípio com « avoir »"], "cm2-x-pp-cod": ["« avoir » mit vorangestelltem direktem Objekt", "« avoir » con il complemento oggetto anteposto", "« avoir » com o complemento direto antes do verbo"], "cm2-x-e-ou-er": ["-é oder -er?", "-é o -er?", "-é ou -er?"], "cm2-x-cod-coi": ["direktes und indirektes Objekt (COD, COI)", "complemento oggetto e complemento indiretto (COD, COI)", "complemento direto e indireto (COD, COI)"], "cm2-x-complements": ["Umstandsbestimmungen (Ort, Zeit, Art und Weise)", "i complementi circostanziali (luogo, tempo, modo)", "os complementos circunstanciais (lugar, tempo, modo)"], "cm2-x-sujet-attribut": ["Subjekt und Prädikativ", "il soggetto e il complemento predicativo", "o sujeito e o predicativo do sujeito"], "cm2-x-compter": ["Teilsätze zählen", "contare le proposizioni", "contar as orações"], "cm2-x-liens": ["nebengeordnet, beigeordnet oder untergeordnet?", "giustapposte, coordinate o subordinate?", "justapostas, coordenadas ou subordinadas?"], "cm2-x-synonymes": ["Synonyme und Gegenteile", "sinonimi e contrari", "sinónimos e contrários"], "cm2-x-registres": ["Sprachebenen", "i registri linguistici", "os registos de língua"], "cm2-x-sens": ["wörtliche und übertragene Bedeutung", "senso proprio e senso figurato", "sentido literal e sentido figurado"]};
  const HOM = { de:'Homophone', it:'omofoni', pt:'homófonos' };
  const plus = (id, n) => { const d = DIP[id], cl = id.slice(0, 3).toUpperCase(); if(d) { n.de = cl + ': ' + d[0]; n.it = cl + ': ' + d[1]; n.pt = cl + ': ' + d[2]; } else if(/-x-h-/.test(id)){ const t = n.en.replace(/^Year \d: homophones /, ''); for(const l of ['de', 'it', 'pt']) n[l] = cl + ': ' + HOM[l] + ' ' + t; } return n; };

  // ═════════ FRANÇAIS DE CM1 ═════════
  const F1 = (parent, id, fn, o, n) => ajouter('francais', parent, id, ['CM1'], fn, o, plus(id, n), LF, 1);
  F1('cm1-conjugaison', 'cm1-x-present-er', G.conj, { temps:['pres'], groupe:1 }, N3('CM1 : le présent des verbes en -er', 'Year 5: the present tense of -er verbs', 'CM1: el presente de los verbos en -er'));
  F1('cm1-conjugaison', 'cm1-x-present-ir', G.conj, { temps:['pres'], groupe:2 }, N3('CM1 : le présent des verbes comme finir', 'Year 5: the present tense of verbs like « finir »', 'CM1: el presente de los verbos como « finir »'));
  F1('cm1-conjugaison', 'cm1-x-present-irr', G.conj, { temps:['pres'], groupe:3 }, N3('CM1 : le présent d’être, avoir, aller, faire, dire, venir, prendre…', 'Year 5: the present tense of « être, avoir, aller, faire, dire, venir, prendre… »', 'CM1: el presente de « être, avoir, aller, faire, dire, venir, prendre… »'));
  F1('cm1-conjugaison', 'cm1-x-futur', G.conj, { temps:['fut'] }, N3('CM1 : le futur', 'Year 5: the future tense', 'CM1: el futuro'));
  F1('cm1-conjugaison', 'cm1-x-imparfait', G.conj, { temps:['imp'] }, N3('CM1 : l’imparfait', 'Year 5: the imperfect (imparfait)', 'CM1: el imperfecto (imparfait)'));
  F1('cm1-conjugaison', 'cm1-x-passe-compose', G.conj, { temps:['pc'] }, N3('CM1 : le passé composé', 'Year 5: the passé composé', 'CM1: el passé composé'));
  F1('cm1-accords', 'cm1-x-accord-sujet-verbe', G.accords, { type:'sv' }, N3('CM1 : accorder le verbe avec son sujet', 'Year 5: making the verb agree with its subject', 'CM1: la concordancia del verbo con el sujeto'));
  F1('cm1-accords', 'cm1-x-accord-adjectif', G.accords, { type:'adj' }, N3('CM1 : accorder l’adjectif (genre et nombre)', 'Year 5: adjective agreement (gender and number)', 'CM1: la concordancia del adjetivo (género y número)'));
  F1('cm1-accords', 'cm1-x-pluriels', G.accords, { type:'pl' }, N3('CM1 : le pluriel des noms (-al, -eau, -eu, -ou, -ail…)', 'Year 5: plural nouns (-al, -eau, -eu, -ou, -ail…)', 'CM1: el plural de los sustantivos (-al, -eau, -eu, -ou, -ail…)'));
  for(const [fam, t] of [['a', 'a / à'], ['et', 'et / est'], ['son', 'son / sont'], ['on', 'on / ont'], ['ou', 'ou / où'], ['ces', 'ces / ses / c’est']])
    F1('cm1-homophones', 'cm1-x-h-' + fam, G.homo, { fam }, N3('CM1 : homophones ' + t, 'Year 5: homophones « ' + t + ' »', 'CM1: homófonos « ' + t + ' »'));
  F1('cm1-phrase', 'cm1-x-sujet', G.phrase, { type:'suj' }, N3('CM1 : trouver le sujet du verbe', 'Year 5: finding the subject of the verb', 'CM1: encontrar el sujeto del verbo'));
  F1('cm1-phrase', 'cm1-x-verbe', G.phrase, { type:'verbe' }, N3('CM1 : trouver le verbe conjugué', 'Year 5: finding the conjugated verb', 'CM1: encontrar el verbo conjugado'));
  F1('cm1-phrase', 'cm1-x-types', G.phrase, { type:'type' }, N3('CM1 : les types de phrases', 'Year 5: types of sentences', 'CM1: los tipos de oraciones'));
  F1('cm1-vocabulaire', 'cm1-x-synonymes', G.vocab, { type:'syn' }, N3('CM1 : synonymes et contraires', 'Year 5: synonyms and opposites', 'CM1: sinónimos y contrarios'));
  F1('cm1-vocabulaire', 'cm1-x-familles', G.vocab, { type:'fam' }, N3('CM1 : les familles de mots', 'Year 5: word families', 'CM1: las familias de palabras'));
  F1('cm1-vocabulaire', 'cm1-x-prefixes', G.vocab, { type:'pre' }, N3('CM1 : les préfixes du contraire (in-, im-, dé-, mal-…)', 'Year 5: prefixes that make opposites (in-, im-, dé-, mal-…)', 'CM1: los prefijos de contrario (in-, im-, dé-, mal-…)'));

  // ═════════ FRANÇAIS DE CM2 ═════════
  const F2 = (parent, id, fn, o, n) => ajouter('francais', parent, id, ['CM2'], fn, o, plus(id, n), LF, 1);
  F2('cm2-conjugaison', 'cm2-x-passe-simple', G.conj, { temps:['ps'] }, N3('CM2 : le passé simple (il, ils)', 'Year 6: the passé simple (« il », « ils »)', 'CM2: el passé simple (« il », « ils »)'));
  F2('cm2-conjugaison', 'cm2-x-plus-que-parfait', G.conj, { temps:['pqp'] }, N3('CM2 : le plus-que-parfait', 'Year 6: the pluperfect (plus-que-parfait)', 'CM2: el pluscuamperfecto (plus-que-parfait)'));
  F2('cm2-conjugaison', 'cm2-x-conditionnel', G.conj, { temps:['cond'] }, N3('CM2 : le conditionnel présent', 'Year 6: the present conditional', 'CM2: el condicional presente'));
  F2('cm2-conjugaison', 'cm2-x-imperatif', G.conj, { temps:['imper'] }, N3('CM2 : l’impératif présent', 'Year 6: the imperative', 'CM2: el imperativo'));
  F2('cm2-conjugaison', 'cm2-x-futur-imparfait', G.conj, { temps:['fut', 'imp'] }, N3('CM2 : futur et imparfait (révision)', 'Year 6: future and imperfect (review)', 'CM2: futuro e imperfecto (repaso)'));
  F2('cm2-conjugaison', 'cm2-x-present-irr', G.conj, { temps:['pres'], groupe:3 }, N3('CM2 : le présent des verbes irréguliers (révision)', 'Year 6: the present tense of irregular verbs (review)', 'CM2: el presente de los verbos irregulares (repaso)'));
  F2('cm2-conjugaison', 'cm2-x-passe-compose', G.conj, { temps:['pc'] }, N3('CM2 : le passé composé (révision)', 'Year 6: the passé composé (review)', 'CM2: el passé composé (repaso)'));
  F2('cm2-participe', 'cm2-x-pp-etre', G.participe, { type:'etre' }, N3('CM2 : le participe passé avec être', 'Year 6: the past participle with « être »', 'CM2: el participio con « être »'));
  F2('cm2-participe', 'cm2-x-pp-avoir', G.participe, { type:'avoir' }, N3('CM2 : le participe passé avec avoir', 'Year 6: the past participle with « avoir »', 'CM2: el participio con « avoir »'));
  F2('cm2-participe', 'cm2-x-pp-cod', G.participe, { type:'cod' }, N3('CM2 : avoir et le COD placé avant', 'Year 6: « avoir » with a direct object placed before', 'CM2: « avoir » con el complemento directo antepuesto'));
  F2('cm2-participe', 'cm2-x-e-ou-er', G.participe, { type:'er' }, N3('CM2 : -é ou -er ?', 'Year 6: -é or -er?', 'CM2: ¿-é o -er?'));
  for(const [fam, t] of [['leur', 'leur / leurs'], ['ce', 'ce / se'], ['cest', 'c’est / s’est'], ['la', 'la / là / l’a'], ['quel', 'quel / quelle / qu’elle'], ['peu', 'peu / peut / peux'], ['sans', 'sans / s’en / cent']])
    F2('cm2-homophones', 'cm2-x-h-' + fam, G.homo, { fam }, N3('CM2 : homophones ' + t, 'Year 6: homophones « ' + t + ' »', 'CM2: homófonos « ' + t + ' »'));
  F2('cm2-fonctions', 'cm2-x-cod-coi', G.fonctions, { f:['COD', 'COI'] }, N3('CM2 : COD et COI', 'Year 6: direct and indirect objects (COD, COI)', 'CM2: complemento directo e indirecto (COD, COI)'));
  F2('cm2-fonctions', 'cm2-x-complements', G.fonctions, { f:['CCL', 'CCT', 'CCM'] }, N3('CM2 : les compléments circonstanciels (lieu, temps, manière)', 'Year 6: adverbials of place, time and manner', 'CM2: complementos circunstanciales (lugar, tiempo, modo)'));
  F2('cm2-fonctions', 'cm2-x-sujet-attribut', G.fonctions, { f:['S', 'ATT'] }, N3('CM2 : le sujet et l’attribut du sujet', 'Year 6: subject and subject complement', 'CM2: el sujeto y el atributo'));
  F2('cm2-phrase-complexe', 'cm2-x-compter', G.complexe, { type:'nb' }, N3('CM2 : compter les propositions', 'Year 6: counting clauses', 'CM2: contar las proposiciones'));
  F2('cm2-phrase-complexe', 'cm2-x-liens', G.complexe, { type:'lien' }, N3('CM2 : juxtaposées, coordonnées ou subordonnées ?', 'Year 6: juxtaposed, coordinated or subordinate clauses?', 'CM2: ¿yuxtapuestas, coordinadas o subordinadas?'));
  F2('cm2-lexique', 'cm2-x-synonymes', G.lexique, { type:'syn' }, N3('CM2 : synonymes et contraires', 'Year 6: synonyms and opposites', 'CM2: sinónimos y contrarios'));
  F2('cm2-lexique', 'cm2-x-registres', G.lexique, { type:'reg' }, N3('CM2 : les niveaux de langue', 'Year 6: language registers', 'CM2: los registros de lengua'));
  F2('cm2-lexique', 'cm2-x-sens', G.lexique, { type:'sens' }, N3('CM2 : sens propre et sens figuré', 'Year 6: literal and figurative meaning', 'CM2: sentido literal y figurado'));

  // ═════════ ANGLAIS DE CM ═════════
  const E = (parent, id, niv, fn, o, n) => ajouter('langlais', parent, id, niv, fn, o, n, LA, 2);
  const BOTH = ['CM1', 'CM2'], CM2 = ['CM2'];
  for(const [th, niv, n] of [['couleurs', BOTH, N5('CM : les couleurs', 'CM: los colores', 'CM: die Farben', 'CM: i colori', 'CM: as cores')], ['animaux', BOTH, N5('CM : les animaux', 'CM: los animales', 'CM: die Tiere', 'CM: gli animali', 'CM: os animais')],
    ['famille', BOTH, N5('CM : la famille', 'CM: la familia', 'CM: die Familie', 'CM: la famiglia', 'CM: a família')], ['corps', BOTH, N5('CM : le corps', 'CM: el cuerpo', 'CM: der Körper', 'CM: il corpo', 'CM: o corpo')],
    ['ecole', BOTH, N5('CM : l’école et la classe', 'CM: la escuela y la clase', 'CM: Schule und Klasse', 'CM: la scuola e la classe', 'CM: a escola e a turma')], ['nourriture', BOTH, N5('CM : la nourriture', 'CM: la comida', 'CM: das Essen', 'CM: il cibo', 'CM: a comida')],
    ['verbes', BOTH, N5('CM : les verbes d’action', 'CM: los verbos de acción', 'CM: Tätigkeitswörter', 'CM: i verbi di azione', 'CM: os verbos de ação')], ['vetements', CM2, N5('CM2 : les vêtements', 'CM2: la ropa', 'CM2: die Kleidung', 'CM2: i vestiti', 'CM2: a roupa')],
    ['meteo', CM2, N5('CM2 : la météo', 'CM2: el tiempo atmosférico', 'CM2: das Wetter', 'CM2: il tempo atmosferico', 'CM2: o estado do tempo')], ['maison', CM2, N5('CM2 : la maison', 'CM2: la casa', 'CM2: das Haus', 'CM2: la casa', 'CM2: a casa')],
    ['adjectifs', CM2, N5('CM2 : décrire (big, small, happy…)', 'CM2: describir (big, small, happy…)', 'CM2: beschreiben (big, small, happy…)', 'CM2: descrivere (big, small, happy…)', 'CM2: descrever (big, small, happy…)')]])
    E('cm-en-mots', 'cm-en-t-' + th, niv, G.enMots, { theme:th }, n);
  E('cm-en-nombres', 'cm-en-t-nombres', BOTH, G.enNombres, { type:'nb' }, N5('CM : les nombres en anglais', 'CM: los números en inglés', 'CM: die Zahlen auf Englisch', 'CM: i numeri in inglese', 'CM: os números em inglês'));
  E('cm-en-nombres', 'cm-en-t-jours', BOTH, G.enNombres, { type:'jours' }, N5('CM : les jours de la semaine', 'CM: los días de la semana', 'CM: die Wochentage', 'CM: i giorni della settimana', 'CM: os dias da semana'));
  E('cm-en-nombres', 'cm-en-t-mois', BOTH, G.enNombres, { type:'mois' }, N5('CM : les mois de l’année', 'CM: los meses del año', 'CM: die Monate', 'CM: i mesi dell’anno', 'CM: os meses do ano'));
  for(const [t, niv, n] of [['be', BOTH, N5('CM : le verbe be (am, is, are)', 'CM: el verbo be (am, is, are)', 'CM: das Verb be (am, is, are)', 'CM: il verbo be (am, is, are)', 'CM: o verbo be (am, is, are)')],
    ['have', BOTH, N5('CM : have got / has got', 'CM: have got / has got', 'CM: have got / has got', 'CM: have got / has got', 'CM: have got / has got')], ['can', BOTH, N5('CM : can / can’t', 'CM: can / can’t', 'CM: can / can’t', 'CM: can / can’t', 'CM: can / can’t')],
    ['pl', BOTH, N5('CM : le pluriel des noms anglais', 'CM: el plural de los sustantivos ingleses', 'CM: der Plural englischer Nomen', 'CM: il plurale dei nomi inglesi', 'CM: o plural dos nomes ingleses')],
    ['poss', BOTH, N5('CM : les possessifs (my, your, his, her…)', 'CM: los posesivos (my, your, his, her…)', 'CM: die Possessivbegleiter (my, your, his, her…)', 'CM: i possessivi (my, your, his, her…)', 'CM: os possessivos (my, your, his, her…)')],
    ['pres', CM2, N5('CM2 : le présent simple (he plays)', 'CM2: el presente simple (he plays)', 'CM2: das simple present (he plays)', 'CM2: il present simple (he plays)', 'CM2: o present simple (he plays)')]])
    E('cm-en-grammaire', 'cm-en-g-' + t, niv, G.enGrammaire, { type:t }, n);

  // ═════════ HISTOIRE-GÉOGRAPHIE ET EMC ═════════
  const H = (parent, id, niv, fn, o, n) => ajouter('histoire', parent, id, niv, fn, o, n, L6, 2);
  for(const [cl, parent] of [['CM1', 'cm1-histoire'], ['CM2', 'cm2-histoire']]){
    const p = cl.toLowerCase(), y = cl === 'CM1' ? 'Year 5' : 'Year 6';
    H(parent, p + '-x-dates', [cl], G.histoire, { type:'date' }, N6(cl + ' : dater les grands événements', y + ': dating key events', cl + ': fechar los grandes acontecimientos', cl + ': wichtige Ereignisse datieren', cl + ': datare i grandi eventi', cl + ': datar os grandes acontecimentos'));
    H(parent, p + '-x-frise', [cl], G.histoire, { type:'premier' }, N6(cl + ' : la frise chronologique (qu’est-ce qui vient en premier ?)', y + ': the timeline (what came first?)', cl + ': la línea del tiempo (¿qué fue primero?)', cl + ': der Zeitstrahl (was kam zuerst?)', cl + ': la linea del tempo (che cosa viene prima?)', cl + ': o friso cronológico (o que veio primeiro?)'));
    H(parent, p + '-x-siecles', [cl], G.histoire, { type:'siecle' }, N6(cl + ' : les siècles', y + ': centuries', cl + ': los siglos', cl + ': die Jahrhunderte', cl + ': i secoli', cl + ': os séculos'));
  }
  H('cm-geo', 'cm-x-fleuves', BOTH, G.geo, { type:'mer' }, N6('CM : les fleuves de France et leurs mers', 'CM: the rivers of France and their seas', 'CM: los ríos de Francia y sus mares', 'CM: Frankreichs Flüsse und ihre Meere', 'CM: i fiumi della Francia e i loro mari', 'CM: os rios de França e os seus mares'));
  H('cm-geo', 'cm-x-villes-fleuves', BOTH, G.geo, { type:'ville' }, N6('CM : les villes au bord des fleuves', 'CM: cities on the rivers', 'CM: las ciudades a orillas de los ríos', 'CM: Städte an den Flüssen', 'CM: le città sui fiumi', 'CM: as cidades junto aos rios'));
  H('cm-geo', 'cm-x-montagnes', BOTH, G.geo, { type:'massif' }, N6('CM : les montagnes de France', 'CM: the mountains of France', 'CM: las montañas de Francia', 'CM: die Gebirge Frankreichs', 'CM: le montagne della Francia', 'CM: as montanhas de França'));
  H('cm-geo', 'cm-x-capitales', BOTH, G.geo, { type:'capitale' }, N6('CM : les capitales d’Europe', 'CM: capitals of Europe', 'CM: las capitales de Europa', 'CM: die Hauptstädte Europas', 'CM: le capitali d’Europa', 'CM: as capitais da Europa'));
  H('cm-emc', 'cm-x-symboles', BOTH, G.emc, { type:'symb' }, N6('CM : les symboles de la République', 'CM: symbols of the Republic', 'CM: los símbolos de la República', 'CM: die Symbole der Republik', 'CM: i simboli della Repubblica', 'CM: os símbolos da República'));
  H('cm-emc', 'cm-x-elections', BOTH, G.emc, { type:'qui' }, N6('CM : qui élit qui ?', 'CM: who elects whom?', 'CM: ¿quién elige a quién?', 'CM: Wer wählt wen?', 'CM: chi elegge chi?', 'CM: quem elege quem?'));
  H('cm-emc', 'cm-x-mandats', BOTH, G.emc, { type:'duree' }, N6('CM : la durée des mandats', 'CM: terms of office', 'CM: la duración de los mandatos', 'CM: die Dauer der Amtszeiten', 'CM: la durata dei mandati', 'CM: a duração dos mandatos'));

  // ═════════ SCIENCES ET TECHNOLOGIE ═════════
  const S = (mid, parent, id, fn, o, n) => ajouter(mid, parent, id, BOTH, fn, o, n, L6, 2);
  S('svt', 'cm-vivant', 'cm-x-classer-animaux', G.vivant, { type:'groupe' }, N6('CM : classer les animaux (mammifères, oiseaux, insectes…)', 'CM: classifying animals (mammals, birds, insects…)', 'CM: clasificar los animales (mamíferos, aves, insectos…)', 'CM: Tiere einordnen (Säugetiere, Vögel, Insekten…)', 'CM: classificare gli animali (mammiferi, uccelli, insetti…)', 'CM: classificar os animais (mamíferos, aves, insetos…)'));
  S('svt', 'cm-vivant', 'cm-x-regimes', G.vivant, { type:'regime' }, N6('CM : que mangent les animaux ?', 'CM: what do animals eat?', 'CM: ¿qué comen los animales?', 'CM: Was fressen die Tiere?', 'CM: che cosa mangiano gli animali?', 'CM: o que comem os animais?'));
  S('svt', 'cm-corps', 'cm-x-aliments', G.corps, null, N6('CM : les familles d’aliments', 'CM: food groups', 'CM: los grupos de alimentos', 'CM: die Lebensmittelgruppen', 'CM: i gruppi di alimenti', 'CM: os grupos de alimentos'));
  S('svt', 'cm-terre', 'cm-x-ordre-planetes', G.terre, { type:'rang' }, N6('CM : l’ordre des planètes', 'CM: the order of the planets', 'CM: el orden de los planetas', 'CM: die Reihenfolge der Planeten', 'CM: l’ordine dei pianeti', 'CM: a ordem dos planetas'));
  S('svt', 'cm-terre', 'cm-x-records-planetes', G.terre, { type:'fait' }, N6('CM : les records des planètes', 'CM: planet records', 'CM: los récords de los planetas', 'CM: die Rekorde der Planeten', 'CM: i record dei pianeti', 'CM: os recordes dos planetas'));
  S('physique', 'cm-matiere', 'cm-x-noms-etats', G.matiere, { type:'nom' }, N6('CM : nommer les changements d’état', 'CM: naming changes of state', 'CM: nombrar los cambios de estado', 'CM: Zustandsänderungen benennen', 'CM: nominare i cambiamenti di stato', 'CM: nomear as mudanças de estado'));
  S('physique', 'cm-matiere', 'cm-x-etats-vie', G.matiere, { type:'ex' }, N6('CM : les changements d’état dans la vie courante', 'CM: changes of state in everyday life', 'CM: los cambios de estado en la vida diaria', 'CM: Zustandsänderungen im Alltag', 'CM: i cambiamenti di stato nella vita quotidiana', 'CM: as mudanças de estado no dia a dia'));
  S('physique', 'cm-energie', 'cm-x-renouvelables', G.energie, { type:'renouv' }, N6('CM : reconnaître une énergie renouvelable', 'CM: spotting renewable energy', 'CM: reconocer una energía renovable', 'CM: erneuerbare Energie erkennen', 'CM: riconoscere un’energia rinnovabile', 'CM: reconhecer uma energia renovável'));
  S('physique', 'cm-energie', 'cm-x-epuisables', G.energie, { type:'non' }, N6('CM : les énergies qui s’épuisent', 'CM: energy sources that run out', 'CM: las energías que se agotan', 'CM: Energiequellen, die zur Neige gehen', 'CM: le energie che si esauriscono', 'CM: as energias que se esgotam'));
  S('techno', 'cm-objets', 'cm-x-energie-objets', G.techno, { type:'nrj' }, N6('CM : l’énergie qui fait fonctionner les objets', 'CM: what powers objects', 'CM: la energía de los objetos', 'CM: womit Gegenstände laufen', 'CM: l’energia degli oggetti', 'CM: a energia dos objetos'));
  S('techno', 'cm-objets', 'cm-x-materiaux', G.techno, { type:'mat' }, N6('CM : les familles de matériaux', 'CM: families of materials', 'CM: las familias de materiales', 'CM: Materialfamilien', 'CM: le famiglie di materiali', 'CM: as famílias de materiais'));
  S('techno', 'cm-objets', 'cm-x-conducteurs', G.techno, { type:'cond' }, N6('CM : conducteurs et isolants', 'CM: conductors and insulators', 'CM: conductores y aislantes', 'CM: Leiter und Isolatoren', 'CM: conduttori e isolanti', 'CM: condutores e isolantes'));

  window.AMI_CM_CHAPITRES = LISTE;
})();
