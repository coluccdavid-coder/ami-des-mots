// Ami des mots — v14.83 : noms de chapitres et de domaines qui restaient en français en anglais, espagnol et allemand
// (cours d’anglais, d’espagnol et d’allemand, français, NASA…). Valeurs = [en, es, de] ; null = rien à ajouter pour cette langue.
// Ne remplace jamais un nom déjà présent. Les classes françaises (6e, 5e… 2nde, 1re, Tle, CM, CE) gardent leur nom, comme dans js/mat-noms-it-pt.js ;
// les titres de grammaire déjà en anglais (Much, many, some, any…) restent tels quels. À faire relire par des locuteurs natifs (docs/RELECTURE-PROFS.md).
(function(){
  'use strict';
  const T = window.MATIERES_LANGUES; if(!T) return;
  const CH = {
    francais:{
      homophones:['French homophones (a/à, et/est…)', null, 'Homophone (a/à, et/est…)'],
      conjugaison:[null, null, 'Konjugation'], accords:[null, null, 'Angleichung des Partizips Perfekt'], nature:[null, null, 'Wortarten'],
      fonctions:[null, null, 'Satzglieder und ihre Funktion'], vocabulaire:[null, null, 'Wortschatz'], figures:[null, null, 'Stilmittel'],
      litterature:[null, null, 'Autoren, Werke, Strömungen'], 'r-f1':[null, null, 'Werke, Strömungen und Abiturprüfung'],
      'cours-6e':[null, null, 'Unterricht 6e: Grammatik, Rechtschreibung, Wortschatz, Erzählungen und Fabeln'],
      'cours-5e':[null, null, 'Unterricht 5e: Sätze, Ergänzungen, Passé composé, Mittelalter und Molière'],
      'cours-4e':[null, null, 'Unterricht 4e: Nebensätze, Passiv, indirekte Rede, Novellen und Hugo'],
      'cours-3e':[null, null, 'Unterricht 3e: Adverbialsätze, Modalisierung, Autobiografie, engagierte Lyrik, Brevet'],
      'cours-2nde':[null, null, 'Unterricht 2nde: vom Humanismus bis zum 20. Jahrhundert, Werkzeuge der Textanalyse'],
      'cours-1re':[null, null, 'Unterricht 1re: vorgezogene Französischprüfung, Methode und wichtige Orientierungspunkte'],
      'cpl-phrases':[null, null, 'Satzarten und Satzformen'], 'cpl-modes':[null, null, 'Konjugation: Subjonctif, Imperativ, Konditional und zusammengesetzte Zeiten'],
      'cpl-ortho90':[null, null, 'Rechtschreibung: die Reform von 1990'], 'cpl-amour':[null, null, 'Literatur 4e: von der Liebe erzählen'],
      'cpl-gn-lexique':[null, null, 'Nominalgruppe, Etymologie und Erzählperspektive'], 'cpl-5e-entrees':[null, null, 'Französisch 5e: Reisen in der Lyrik, Heldin oder Held werden'] },
    medecine:{ anatomie:[null, null, 'Anatomie'] },
    astro:{ calculs:[null, null, 'Rechnungen eines Astrophysikers'] },
    nasa:{ fusees:[null, null, 'Raketen und Antrieb'], orbites:[null, null, 'Umlaufbahnen und Gravitation'], communications:[null, null, 'Kommunikation und Entfernungen'],
      unites:[null, null, 'Einheiten und Umrechnungen'], survie:[null, null, 'Leben an Bord'] },
    langlais:{
      'be-have':['Be and have got', 'Be y have got', 'Be und have got'], present:['The present simple', 'El present simple', 'Das Present simple'],
      there:['There is / there are, prepositions', 'There is / there are, preposiciones', 'There is / there are, Präpositionen'], can:['Can and the imperative', 'Can y el imperativo', 'Can und der Imperativ'],
      poss:['Possessives and the genitive (’s)', 'Posesivos y genitivo (’s)', 'Possessivbegleiter und Genitiv (’s)'], vocab6:['Days, times, numbers, countries', 'Días, horas, números, países', 'Tage, Uhrzeiten, Zahlen, Länder'],
      continu:['Present continuous (be + -ing)', 'Presente con be + -ing', 'Verlaufsform der Gegenwart (be + -ing)'], preterit:['The past simple (be and regular verbs)', 'El pasado simple (be y verbos regulares)', 'Das Simple past (be und regelmäßige Verben)'],
      compar:['Comparatives and superlatives', 'Comparativos y superlativos', 'Komparativ und Superlativ'], quant:['Much, many, some, any', 'Much, many, some, any', 'Much, many, some, any'],
      culture:['English-speaking countries and festivals', 'Países y fiestas anglófonos', 'Englischsprachige Länder und Feste'], irreg:['Irregular verbs', 'Los verbos irregulares', 'Unregelmäßige Verben'],
      pperfect:['The present perfect (for, since)', 'El present perfect (for, since)', 'Das Present perfect (for, since)'], futur:['Will and be going to', 'Will y be going to', 'Will und be going to'],
      modaux:['Must, should, have to', 'Must, should, have to', 'Must, should, have to'], passif:['The passive voice', 'La voz pasiva', 'Das Passiv'],
      condition:['If… will / If… would', 'If… will / If… would', 'If… will / If… would'], discours:['Reported speech', 'El estilo indirecto', 'Die indirekte Rede'],
      relatives:['Who, which, whose', 'Who, which, whose', 'Who, which, whose'], fauxamis:['False friends', 'Los falsos amigos', 'Falsche Freunde'],
      ppcont:['Present perfect continuous (be + -ing)', 'Present perfect con be + -ing', 'Present perfect in der Verlaufsform (be + -ing)'], deduction:['Must, can’t, might: deduction', 'Must, can’t, might: la deducción', 'Must, can’t, might: Schlussfolgerungen'],
      wish:['Wish and if only', 'Wish e if only', 'Wish und if only'], phrasal:['Phrasal verbs', 'Los phrasal verbs', 'Phrasal verbs'], connect:['Linking words', 'Los conectores', 'Bindewörter'],
      axes2:['The 2nde syllabus themes', 'Los ejes del programa de 2nde', 'Die Themen des Lehrplans der 2nde'], cond3:['The third conditional (If… had…)', 'El condicional pasado (If… had…)', 'Der Konditional der Vergangenheit (If… had…)'],
      causatif:['Have something done', 'Have something done', 'Have something done'], gerondif:['V-ing or to + base form', 'V-ing o to + infinitivo', 'V-ing oder to + Grundform'],
      traduction:['Translation traps', 'Trampas de traducción', 'Übersetzungsfallen'], axes:['The 1re and terminale syllabus themes', 'Los ejes de 1re y de terminale', 'Die Themen der 1re und der Terminale'],
      ce:['Reading comprehension', 'Comprensión lectora', 'Leseverstehen'], inversion:['Inversion (Never have I…)', 'La inversión (Never have I…)', 'Die Inversion (Never have I…)'],
      rather:['It’s time, I’d rather', 'It’s time, I’d rather', 'It’s time, I’d rather'], emphase:['Emphasis (do, It was… who)', 'El énfasis (do, It was… who)', 'Hervorhebung (do, It was… who)'],
      methode:['The bac and the language certificate', 'El bac y la certificación de idiomas', 'Das Abitur und das Sprachzertifikat'],
      'sup-certifs':['Certifications: TOEIC, IELTS, Cambridge', 'Certificaciones: TOEIC, IELTS, Cambridge', 'Zertifikate: TOEIC, IELTS, Cambridge'],
      'sup-academic':['Academic English', 'Inglés académico', 'Akademisches Englisch'], 'sup-science':['Scientific English (and NASA English)', 'Inglés científico (y de la NASA)', 'Wissenschaftliches Englisch (und das der NASA)'],
      'sup-pro':['Business English: e-mails, CVs, interviews', 'Inglés profesional: correos, CV, entrevistas', 'Berufsenglisch: E-Mails, Lebenslauf, Vorstellungsgespräche'],
      'sup-c1':['C1-level grammar and expressions', 'Gramática y expresiones de nivel C1', 'Grammatik und Ausdrücke auf C1-Niveau'],
      'cours-a6':['English 6e: introducing yourself, be and have got, present simple, the home, telling the time', 'Inglés 6e: presentarse, be y have got, present simple, la casa, la hora', 'Englisch 6e: sich vorstellen, be und have got, Present simple, das Zuhause, die Uhrzeit'],
      'cours-a5':['English 5e: present continuous, past simple, comparatives, quantities, English-speaking countries', 'Inglés 5e: presente con be + -ing, pasado simple, comparativos, cantidades, países anglófonos', 'Englisch 5e: Verlaufsform, Simple past, Komparativ, Mengen, englischsprachige Länder'],
      'cours-a4':['English 4e: present perfect, past continuous, modals, relative clauses, narrative', 'Inglés 4e: present perfect, pasado con be + -ing, modales, relativos, relato', 'Englisch 4e: Present perfect, Past progressive, Modalverben, Relativsätze, Erzählung'],
      'cours-a3':['English 3e: future, conditional, passive, reported speech, brevet', 'Inglés 3e: futuro, condicional, pasiva, estilo indirecto, brevet', 'Englisch 3e: Futur, Konditional, Passiv, indirekte Rede, Brevet'],
      'ang-gram6':['English 6e: want to, this/these, pronouns, why/how, very/too', 'Inglés 6e: want to, this/these, pronombres, why/how, very/too', 'Englisch 6e: want to, this/these, Pronomen, why/how, very/too'],
      'ang-gram5':['English 5e: should/could, giving opinions, reflexives, ago, word formation', 'Inglés 5e: should/could, opinión, reflexivos, ago, derivación', 'Englisch 5e: should/could, Meinung, Reflexivpronomen, ago, Wortbildung'],
      'ang-ru':['English 5e: the United Kingdom (compulsory cultural theme)', 'Inglés 5e: el Reino Unido (eje cultural obligatorio)', 'Englisch 5e: das Vereinigte Königreich (Pflichtthema Kultur)'],
      'ang-irl':['English 4e: Ireland', 'Inglés 4e: Irlanda', 'Englisch 4e: Irland'],
      'ang-usa':['English 3e: the United States (compulsory cultural theme)', 'Inglés 3e: Estados Unidos (eje cultural obligatorio)', 'Englisch 3e: die Vereinigten Staaten (Pflichtthema Kultur)'],
      'cm-en-mots':['CM: everyday words (colours, animals, family, body, school, food, actions…)', null, null], 'cm-en-nombres':['CM: numbers, days and months', null, null],
      'cm-en-phrases':['CM: introducing yourself, saying hello, classroom language', null, null], 'cm-en-grammaire':['CM: be, have got, can, plurals, possessives, present simple', null, null],
      'cm-en-t-couleurs':['CM: colours', null, null], 'cm-en-t-animaux':['CM: animals', null, null], 'cm-en-t-famille':['CM: the family', null, null], 'cm-en-t-corps':['CM: the body', null, null],
      'cm-en-t-ecole':['CM: school and the classroom', null, null], 'cm-en-t-nourriture':['CM: food', null, null], 'cm-en-t-verbes':['CM: action verbs', null, null],
      'cm-en-t-vetements':['CM2: clothes', null, null], 'cm-en-t-meteo':['CM2: the weather', null, null], 'cm-en-t-maison':['CM2: the home', null, null],
      'cm-en-t-adjectifs':['CM2: describing (big, small, happy…)', null, null], 'cm-en-t-nombres':['CM: numbers in English', null, null], 'cm-en-t-jours':['CM: the days of the week', null, null],
      'cm-en-t-mois':['CM: the months of the year', null, null], 'cm-en-g-be':['CM: the verb be (am, is, are)', null, null], 'cm-en-g-have':['CM: have got / has got', null, null],
      'cm-en-g-can':['CM: can / can’t', null, null], 'cm-en-g-pl':['CM: plural nouns', null, null], 'cm-en-g-poss':['CM: possessives (my, your, his, her…)', null, null],
      'cm-en-g-pres':['CM2: the present simple (he plays)', null, null], 'cm-en-g-prep':['CM: in, on, under, behind… (prepositions of place)', null, null],
      'cm-en-t-heure':['CM: telling the time in English', null, null], 'cm-en-g-there':['CM: there is / there are', null, null], 'cm-en-g-like':['CM: like, don’t like, do you like?', null, null],
      'cm-en-g-questions':['CM: asking questions (what, where, who, when, how)', null, null], 'cm-en-g-ing':['CM2: what is happening now (am / is / are + -ing)', null, null],
      'cm-en-t-ville':['CM: places in town', null, null], 'cm-en-t-loisirs':['CM: sports and hobbies', null, null],
      'ce-en-couleurs-animaux':['CE: colours and animals', null, null], 'ce-en-famille-corps':['CE: the family and the body', null, null], 'ce-en-ecole-nourriture':['CE: school and snack time', null, null],
      'ce-en-nombres-jours':['CE: numbers up to 31 and the days of the week', null, null], 'ce-en-saluer':['CE: saying hello, introducing yourself, classroom language', null, null],
      'ce-en-vetements-meteo':['CE: clothes and the weather', null, null], 'ce-en-maison-actions':['CE: the home and actions', null, null],
      'ce-en-decrire':['CE: describing (big, small, happy…) and colours', null, null], 'ce-en-mois':['CE: the months of the year', null, null],
      'ce-en-animaux':['CE: farm animals, pets and zoo animals', null, null], 'ce-en-nombres-100':['CE2: numbers up to 100', null, null],
      'ce-en-petites-phrases':['CE: short sentences (I’ve got, I like, Can I have…, It’s…, There is…)', null, null] },
    lespagnol:{
      'es-bases':[null, 'Presentarse, artículos, gustar', 'Sich vorstellen, Artikel, gustar'], 'es-bases-lycee':[null, 'Repaso de lo básico', 'Wiederholung der Grundlagen'],
      'es-present':[null, 'Presente irregular, estar + gerundio', 'Unregelmäßiges Präsens, estar + Gerundium'], 'es-passe':[null, 'Pasado, futuro próximo, obligación', 'Vergangenheit, nahe Zukunft, Verpflichtung'],
      'es-ser':[null, 'Ser o estar, pronombres', 'Ser oder estar, Pronomen'], 'es-lycee':[null, 'Subjuntivo, hipótesis, falsos amigos', 'Subjuntivo, Hypothese, falsche Freunde'],
      'es-vocab':[null, 'Días, colores, familia, clase', 'Tage, Farben, Familie, Klasse'],
      'cours-e5':[null, 'Español 5e: saludar, presentarse, la familia, los gustos, la escuela (A1)', 'Spanisch 5e: begrüßen, sich vorstellen, Familie, Vorlieben, Schule (A1)'],
      'cours-e4':[null, 'Español 4e: rutina, verbos con diptongo, la hora, la ciudad, el pretérito perfecto', 'Spanisch 4e: Tagesablauf, Verben mit Diphthong, Uhrzeit, Stadt, Perfekt'],
      'cours-e3':[null, 'Español 3e: pretérito indefinido, imperfecto, futuro, imperativo, mundo hispano (A2)', 'Spanisch 3e: Indefinido, Imperfekt, Futur, Imperativ, hispanische Welt (A2)'],
      'es-cult':[null, 'Español: referencias culturales del mundo hispano', 'Spanisch: kulturelle Orientierungspunkte der hispanischen Welt'],
      'es-gram':[null, 'Español 4e-3e: comparativos, pronombres, imperativo negativo, muy y mucho', 'Spanisch 4e-3e: Komparativ, Pronomen, verneinter Imperativ, muy und mucho'] },
    lallemand:{
      'de-cult':[null, null, 'Deutsch: kulturelle Orientierungspunkte der deutschsprachigen Länder'], 'de-gram':[null, null, 'Deutsch 4e-3e: Plural, Präpositionen, Futur, Präteritum, Superlativ'],
      'de-bases':[null, null, 'Sich vorstellen, Artikel, Verneinung, Wortstellung'], 'de-revisions':[null, null, 'Wiederholung des Collège-Stoffs'],
      'de-vocab':[null, null, 'Tage, Farben, Familie, Klasse'], 'de-college':[null, null, 'Modalverben, Perfekt, Nebensätze, Dativ'],
      'de-2nde':[null, null, 'Präteritum, Komparativ, wenn oder als'], 'de-lycee':[null, null, 'Konjunktiv II, Passiv, Relativsätze, falsche Freunde'],
      'cours-d5':[null, null, 'Deutsch 5e: sich vorstellen, Familie, Zahlen, Vorlieben, Schule (A1)'],
      'cours-d4':[null, null, 'Deutsch 4e: Stellung des Verbs, Akkusativ, Modalverben, Stadt, Perfekt'],
      'cours-d3':[null, null, 'Deutsch 3e: Nebensätze, Dativ, Präteritum, Komparativ, deutschsprachige Länder (A2)'] }
  };
  // Domaines, par matière. « Latin », « Observation », « Exploration », « Anatomie » ou « Philosophie » s’écrivent pareil dans la langue visée : on les laisse.
  const DOM = {
    francais:{ 'Vocabulaire':['Vocabulary', 'Vocabulario', 'Wortschatz'], 'Littérature':[null, null, 'Literatur'], 'Lexique':[null, null, 'Wortschatz und Wortbildung'], 'Cours de l’année':[null, null, 'Unterricht des Schuljahres'] },
    langlais:{ 'Grammaire':['Grammar', 'Gramática', 'Grammatik'], 'Après le bac':['After the bac', 'Después del bac', 'Nach dem Abitur'], 'Cours de l’année':['Lessons of the year', 'Clases del curso', 'Unterricht des Schuljahres'] },
    lca:{ 'Latin':[null, null, 'Latein'], 'Grec ancien':[null, null, 'Altgriechisch'] },
    lespagnol:{ 'Grammaire':[null, 'Gramática', 'Grammatik'], 'Vocabulaire':[null, 'Vocabulario', 'Wortschatz'], 'Cours de l’année':[null, 'Clases del curso', 'Unterricht des Schuljahres'],
      'Compléments du programme':[null, 'Complementos del programa', 'Ergänzungen zum Lehrplan'], 'Bases':[null, null, 'Grundlagen'] },
    lallemand:{ 'Grammaire':[null, null, 'Grammatik'], 'Vocabulaire':[null, null, 'Wortschatz'], 'Cours de l’année':[null, null, 'Unterricht des Schuljahres'], 'Compléments du programme':[null, null, 'Ergänzungen zum Lehrplan'], 'Bases':[null, null, 'Grundlagen'] },
    astro:{ 'Calculs':[null, null, 'Rechnungen'] },
    nasa:{ 'Parcours':[null, null, 'Ausbildungswege'], 'Exercices':[null, null, 'Übungen'], 'Culture spatiale':[null, null, 'Raumfahrtwissen'], 'Géosciences (GEOPS)':[null, null, 'Geowissenschaften (GEOPS)'] },
    arts:{ 'Arts plastiques':[null, null, 'Bildende Kunst'], 'Éducation musicale':[null, null, 'Musikunterricht'], 'Histoire des arts':[null, null, 'Kunstgeschichte'] },
    eps:{ 'EPS':[null, null, 'Sport (EPS)'] }
  };
  ['en', 'es', 'de'].forEach((l, i) => {
    const d = T[l] = T[l] || { noms:{}, q:{} }; d.noms = d.noms || {};
    const prendre = mid => { const x = d.noms[mid] = d.noms[mid] || { dom:{}, ch:{} }; x.dom = x.dom || {}; x.ch = x.ch || {}; return x; };
    for(const [mid, chs] of Object.entries(CH)){ const x = prendre(mid); for(const [cid, v] of Object.entries(chs)) if(v[i] && !x.ch[cid]) x.ch[cid] = v[i]; }
    for(const [mid, doms] of Object.entries(DOM)){ const x = prendre(mid); for(const [fr, v] of Object.entries(doms)) if(v[i] && !x.dom[fr]) x.dom[fr] = v[i]; }
  });
})();
