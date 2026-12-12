// Ami des mots — v13.96 : CHAPITRES CIBLÉS de français de CE1 et de CE2 (une notion = un chapitre, questions à l’infini).
// Ils s’appuient sur les générateurs du français de CM (js/mat-francais-cm-gen.js, js/mat-francais-cm-2.js), réglés sur une seule notion
// et sur le niveau le plus simple (CM1) ; v13.97 : sujet, verbe, types de phrases, nature des mots et homophones ont leurs propres générateurs de CE ; chaque chapitre reprend la fiche de cours de la notion. Les chapitres de 20 questions du CE restent là.
(function(){
  'use strict';
  const M = window.MATIERES, G = window.AMI_GEN_CM, C = window.AMI_COURS, GC = window.AMI_GEN_CE || {}; if(!M || !M.cours || !G || !G.conj) return;
  // v13.97 : les générateurs propres au CE (js/mat-francais-ce-gen.js) reçoivent la vraie classe (CE1 ou CE2).
  const CE_GEN = new Set(Object.values(GC));
  const LF = ['en', 'es'], LF6 = ['en', 'es', 'de', 'it', 'pt'], fr = M.trouver('francais'); if(!fr) return;
  // [id, classe, domaine, chapitre d’origine, générateur, réglage, noms [fr, en, es, de, it, pt], fiche de CM à reprendre]
  function ajouter(id, niv, dom, parent, fn, o, n, fiche){
    if(!fn || !fr.chapitres.some(c => c.id === parent) || fr.chapitres.some(c => c.id === id)) return;
    const gen = (r, niveau, lang) => { for(let i = 0; i < 25; i++){ const q = fn(r, CE_GEN.has(fn) ? niv : 'CM1', lang, o); if(q && q.faux.length >= 1) return q; } return null; };
    const tr = { en:[n[1], null, null], es:[n[2], null, null], de:[n[3], null, null], it:[n[4], null, null], pt:[n[5], null, null] };
    M.cours('francais', { id, nom:n[0], dom, niv:[niv], gen, genLangues:(CE_GEN.has(fn) ? LF6 : LF).slice(), cible:parent }, tr);   // v14.07 : générateurs de CE en 5 langues
    if(C && C.get && C.a && !C.a('francais/' + id) && fiche && C.a('francais/' + fiche)){ const f = C.get('francais/' + fiche);
      C.ajouter('francais/' + id, { titre:niv + ' : ' + n[0].replace(/^CE[12] : /, ''), essentiel:f.essentiel, exemple:f.exemple, methode:f.methode, pieges:f.pieges, vanne:f.vanne }); }
  }
  const V = 'Le verbe', GR = 'Grammaire', OR = 'Orthographe', VO = 'Vocabulaire';
  const N = (c, a) => a.map((x, i) => (i === 1 ? (c === 'CE1' ? 'Year 3: ' : 'Year 4: ') : c + (i === 0 ? ' : ' : ': ')) + x);
  // Noms : [fr, en, es, de, it, pt]
  const NOMS = {
    'present-er':['le présent des verbes en -er', 'the present tense of -er verbs', 'el presente de los verbos en -er', 'das Präsens der Verben auf -er', 'il presente dei verbi in -er', 'o presente dos verbos em -er'],
    'present-ir':['le présent des verbes comme finir', 'the present tense of verbs like « finir »', 'el presente de los verbos como « finir »', 'das Präsens der Verben wie « finir »', 'il presente dei verbi come « finir »', 'o presente dos verbos como « finir »'],
    'present-irr':['le présent d’être, avoir, aller, faire, dire, venir…', 'the present tense of « être, avoir, aller, faire, dire, venir… »', 'el presente de « être, avoir, aller, faire, dire, venir… »', 'das Präsens von « être, avoir, aller, faire, dire, venir… »', 'il presente di « être, avoir, aller, faire, dire, venir… »', 'o presente de « être, avoir, aller, faire, dire, venir… »'],
    'futur':['le futur', 'the future tense', 'el futuro', 'das Futur', 'il futuro', 'o futuro'],
    'imparfait':['l’imparfait', 'the imperfect (imparfait)', 'el imperfecto (imparfait)', 'das Imperfekt (imparfait)', 'l’imperfetto (imparfait)', 'o imperfeito (imparfait)'],
    'passe-compose':['le passé composé', 'the passé composé', 'el passé composé', 'das Passé composé', 'il passé composé', 'o passé composé'],
    'sujet':['trouver le sujet du verbe', 'finding the subject of the verb', 'encontrar el sujeto del verbo', 'das Subjekt des Verbs finden', 'trovare il soggetto del verbo', 'encontrar o sujeito do verbo'],
    'verbe':['trouver le verbe conjugué', 'finding the conjugated verb', 'encontrar el verbo conjugado', 'das konjugierte Verb finden', 'trovare il verbo coniugato', 'encontrar o verbo conjugado'],
    'types':['les types de phrases', 'types of sentences', 'los tipos de oraciones', 'die Satzarten', 'i tipi di frase', 'os tipos de frase'],
    'nature':['nom, verbe, adjectif : la nature des mots', 'nouns, verbs, adjectives: word classes', 'sustantivo, verbo, adjetivo: la clase de palabras', 'Nomen, Verb, Adjektiv: die Wortarten', 'nome, verbo, aggettivo: le parti del discorso', 'nome, verbo, adjetivo: as classes de palavras'],
    'accord-sujet-verbe':['accorder le verbe avec son sujet', 'making the verb agree with its subject', 'la concordancia del verbo con el sujeto', 'das Verb an das Subjekt anpassen', 'l’accordo del verbo con il soggetto', 'a concordância do verbo com o sujeito'],
    'accord-adjectif':['accorder l’adjectif (genre et nombre)', 'adjective agreement (gender and number)', 'la concordancia del adjetivo (género y número)', 'die Angleichung des Adjektivs (Geschlecht und Zahl)', 'l’accordo dell’aggettivo (genere e numero)', 'a concordância do adjetivo (género e número)'],
    'pluriels':['le pluriel des noms', 'plural nouns', 'el plural de los sustantivos', 'der Plural der Nomen', 'il plurale dei nomi', 'o plural dos nomes'],
    'feminin':['le féminin des noms', 'feminine nouns', 'el femenino de los sustantivos', 'die weibliche Form der Nomen', 'il femminile dei nomi', 'o feminino dos nomes'],
    'pronoms':['les pronoms personnels', 'personal pronouns', 'los pronombres personales', 'die Personalpronomen', 'i pronomi personali', 'os pronomes pessoais'],
    'synonymes':['synonymes et contraires', 'synonyms and opposites', 'sinónimos y contrarios', 'Synonyme und Gegenteile', 'sinonimi e contrari', 'sinónimos e contrários'],
    'familles':['les familles de mots', 'word families', 'las familias de palabras', 'Wortfamilien', 'le famiglie di parole', 'as famílias de palavras'],
    'prefixes':['les préfixes du contraire (in-, im-, dé-…)', 'prefixes that make opposites (in-, im-, dé-…)', 'los prefijos de contrario (in-, im-, dé-…)', 'Vorsilben für das Gegenteil (in-, im-, dé-…)', 'i prefissi del contrario (in-, im-, dé-…)', 'os prefixos do contrário (in-, im-, dé-…)'],
    'alpha':['l’ordre alphabétique et le dictionnaire', 'alphabetical order and the dictionary', 'el orden alfabético y el diccionario', 'das Alphabet und das Wörterbuch', 'l’ordine alfabetico e il dizionario', 'a ordem alfabética e o dicionário'],
    'comprehension':['comprendre un petit texte (qui, où, quand…)', 'understanding a short text (who, where, when…)', 'comprender un texto corto (quién, dónde, cuándo…)', 'einen kurzen Text verstehen (wer, wo, wann…)', 'capire un breve testo (chi, dove, quando…)', 'compreender um pequeno texto (quem, onde, quando…)'],
    'ponctuation':['la ponctuation et les majuscules', 'punctuation and capital letters', 'la puntuación y las mayúsculas', 'Satzzeichen und Großbuchstaben', 'la punteggiatura e le maiuscole', 'a pontuação e as maiúsculas'],
    'lettres':['c ou ç, g ou ge, s ou ss', 'c or ç, g or ge, s or ss', 'c o ç, g o ge, s o ss', 'c oder ç, g oder ge, s oder ss', 'c o ç, g o ge, s o ss', 'c ou ç, g ou ge, s ou ss'],
    'mbp':['m devant m, b, p', '« m » before m, b, p', '« m » delante de m, b, p', '« m » vor m, b, p', '« m » davanti a m, b, p', '« m » antes de m, b, p']
  };
  const H = { a:'a / à', et:'et / est', son:'son / sont', on:'on / ont', ou:'ou / où', ces:'ces / ses / c’est' };
  const HN = t => ['homophones ' + t, 'homophones « ' + t + ' »', 'homófonos « ' + t + ' »', 'Homophone « ' + t + ' »', 'omofoni « ' + t + ' »', 'homófonos « ' + t + ' »'];
  const A = (c, k, dom, parent, fn, o, fiche) => ajouter(c.toLowerCase() + '-x-' + k, c, dom, parent, fn, o, N(c, NOMS[k]), fiche);

  // ═════════ CE1 ═════════
  A('CE1', 'present-er', V, 'ce1-conjugaison', GC.conj || G.conj, { temps:['pres'], groupe:1 }, 'cm1-x-present-er');
  A('CE1', 'present-irr', V, 'ce1-conjugaison', GC.conj || G.conj, { temps:['pres'], groupe:3 }, 'cm1-x-present-irr');
  A('CE1', 'futur', V, 'ce1-conjugaison', GC.conj || G.conj, { temps:['fut'] }, 'cm1-x-futur');
  A('CE1', 'sujet', GR, 'ce1-grammaire', GC.sujet || G.phrase, { type:'suj' }, 'cm1-x-sujet');
  A('CE1', 'verbe', GR, 'ce1-grammaire', GC.verbe || G.phrase, { type:'verbe' }, 'cm1-x-verbe');
  A('CE1', 'types', GR, 'ce1-grammaire', GC.types || G.phrase, { type:'type' }, 'cm1-x-types');
  A('CE1', 'nature', GR, 'ce1-grammaire', GC.nature || G.nature, null, 'cm1-classes-mots');
  A('CE1', 'accord-adjectif', OR, 'ce1-grammaire', GC.adj || G.accords, { type:'adj' }, 'cm1-x-accord-adjectif');
  for(const fam of ['a', 'et', 'son']) ajouter('ce1-x-h-' + fam, 'CE1', OR, 'ce1-grammaire', GC.homo || G.homo, { fam }, N('CE1', HN(H[fam])), 'cm1-x-h-' + fam);
  A('CE1', 'alpha', VO, 'ce1-lecture-vocabulaire', GC.alpha || G.alpha, null, 'cm1-x-ordre-alpha');
  A('CE1', 'synonymes', VO, 'ce1-lecture-vocabulaire', GC.syn || G.vocab, { type:'syn' }, 'cm1-x-synonymes');
  A('CE1', 'familles', VO, 'ce1-lecture-vocabulaire', GC.fam || G.vocab, { type:'fam' }, 'cm1-x-familles');

  // v14.03 : lecture, ponctuation, lettres (js/mat-francais-ce-gen-4.js) ; fiches dans js/cours-fiches-francais-ce-plus.js.
  const LT = 'Lire les textes';
  A('CE1', 'comprehension', LT, 'ce1-lecture-vocabulaire', GC.comprehension, null, null);
  A('CE1', 'ponctuation', GR, 'ce1-grammaire', GC.ponctuation, null, null);
  A('CE1', 'lettres', OR, 'ce1-grammaire', GC.lettres, null, null);

  // ═════════ CE2 ═════════
  A('CE2', 'present-er', V, 'ce2-conjugaison', GC.conj || G.conj, { temps:['pres'], groupe:1 }, 'cm1-x-present-er');
  A('CE2', 'present-ir', V, 'ce2-conjugaison', GC.conj || G.conj, { temps:['pres'], groupe:2 }, 'cm1-x-present-ir');
  A('CE2', 'present-irr', V, 'ce2-conjugaison', GC.conj || G.conj, { temps:['pres'], groupe:3 }, 'cm1-x-present-irr');
  A('CE2', 'futur', V, 'ce2-conjugaison', GC.conj || G.conj, { temps:['fut'] }, 'cm1-x-futur');
  A('CE2', 'imparfait', V, 'ce2-conjugaison', GC.conj || G.conj, { temps:['imp'] }, 'cm1-x-imparfait');
  A('CE2', 'passe-compose', V, 'ce2-conjugaison', GC.conj || G.conj, { temps:['pc'] }, 'cm1-x-passe-compose');
  A('CE2', 'sujet', GR, 'ce2-grammaire', GC.sujet || G.phrase, { type:'suj' }, 'cm1-x-sujet');
  A('CE2', 'verbe', GR, 'ce2-grammaire', GC.verbe || G.phrase, { type:'verbe' }, 'cm1-x-verbe');
  A('CE2', 'types', GR, 'ce2-grammaire', GC.types || G.phrase, { type:'type' }, 'cm1-x-types');
  A('CE2', 'nature', GR, 'ce2-grammaire', GC.nature || G.nature, null, 'cm1-classes-mots');
  A('CE2', 'pronoms', GR, 'ce2-grammaire', GC.pronoms || G.pronoms, null, 'cm1-x-pronoms');
  A('CE2', 'accord-sujet-verbe', OR, 'ce2-grammaire', GC.sv || G.accords, { type:'sv' }, 'cm1-x-accord-sujet-verbe');
  A('CE2', 'accord-adjectif', OR, 'ce2-grammaire', GC.adj || G.accords, { type:'adj' }, 'cm1-x-accord-adjectif');
  A('CE2', 'pluriels', OR, 'ce2-grammaire', GC.pl || G.accords, { type:'pl' }, 'cm1-x-pluriels');
  A('CE2', 'feminin', OR, 'ce2-grammaire', GC.fem || G.femininNoms, null, 'cm1-x-feminin-noms');
  A('CE2', 'mbp', OR, 'ce2-homophones', GC.mbp || G.mbp, null, 'cm1-x-m-mbp');
  for(const fam of ['a', 'et', 'son', 'on', 'ou', 'ces']) ajouter('ce2-x-h-' + fam, 'CE2', OR, 'ce2-homophones', GC.homo || G.homo, { fam }, N('CE2', HN(H[fam])), 'cm1-x-h-' + fam);
  A('CE2', 'synonymes', VO, 'ce2-homophones', GC.syn || G.vocab, { type:'syn' }, 'cm1-x-synonymes');
  A('CE2', 'familles', VO, 'ce2-homophones', GC.fam || G.vocab, { type:'fam' }, 'cm1-x-familles');
  A('CE2', 'prefixes', VO, 'ce2-homophones', GC.pre || G.vocab, { type:'pre' }, 'cm1-x-prefixes');
  A('CE2', 'comprehension', 'Lire les textes', 'ce2-grammaire', GC.comprehension, null, null);
  A('CE2', 'ponctuation', GR, 'ce2-grammaire', GC.ponctuation, null, null);
  A('CE2', 'lettres', OR, 'ce2-homophones', GC.lettres, null, null);
  A('CE2', 'alpha', VO, 'ce2-homophones', GC.alpha || G.alpha, null, 'cm1-x-ordre-alpha');
})();
