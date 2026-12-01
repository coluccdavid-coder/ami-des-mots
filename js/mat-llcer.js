// Ami des mots — v10.90 : la spécialité LLCER ANGLAIS (langues, littératures et cultures étrangères et régionales) devient
// une matière à part entière. 14 chapitres de 20 questions : thématiques de 1re et de Tle, œuvres du programme limitatif
// 2026-2028, traduction, synthèse, analyse littéraire et filmique, épreuve du bac. Une fiche par chapitre
// (js/cours-fiches-llcer.js). Banques : js/mat-llcer-1re.js et js/mat-llcer-tle.js (window.LLCER_SPE).
(function(){
  'use strict';
  const M = window.MATIERES, B = window.LLCER_SPE; if(!M || !M.ajouter || !B || M.trouver('llcer-anglais')) return;
  const P1 = '1re · Imaginaires', P2 = '1re · Rencontres', T1 = 'Tle · Arts et débats d’idées', T2 = 'Tle · Expression et construction de soi',
    T3 = 'Tle · Voyages, territoires, frontières', T4 = 'Tle · Œuvres du programme limitatif', MB = 'Méthode et épreuve du bac';
  const L = [
    ['ll1-visionnaire', '1re · imagination créatrice et visionnaire : romantiques, fantasy, science-fiction', P1, ['1re'], 'visionnaire'],
    ['ll1-effrayants', '1re · imaginaires effrayants : roman gothique, fantastique, suspense', P1, ['1re'], 'effrayants'],
    ['ll1-utopies', '1re · utopies et dystopies : More, Orwell, Huxley, Atwood', P1, ['1re'], 'utopies'],
    ['ll1-rencontres', '1re · l’amour et l’amitié : Shakespeare, Austen, Brontë, Steinbeck', P2, ['1re'], 'rencontres'],
    ['ll1-autre', '1re · la relation à l’autre et la confrontation à la différence', P2, ['1re'], 'autre'],
    ['llt-arts', 'Tle · art et contestation : chansons engagées, Harlem Renaissance, satire', T1, ['Tle'], 'arts'],
    ['llt-debat', 'Tle · l’art qui fait débat et l’art du débat : rhétorique, censure, grands discours', T1, ['Tle'], 'debat'],
    ['llt-soi', 'Tle · expression des émotions, mise en scène de soi, initiation', T2, ['Tle'], 'soi'],
    ['llt-voyages', 'Tle · exploration, ancrages et héritages, migration et exil', T3, ['Tle'], 'voyages'],
    ['llt-oeuvres', 'Tle · les œuvres du programme limitatif 2026-2028', T4, ['Tle'], 'oeuvres'],
    ['ll-traduction', 'Méthode : traduire de l’anglais vers le français (faux amis, temps, chassé-croisé)', MB, ['1re', 'Tle'], 'traduction'],
    ['ll-synthese', 'Méthode : la synthèse de documents en anglais', MB, ['1re', 'Tle'], 'synthese'],
    ['ll-analyse', 'Méthode : analyser un texte ou un film (vocabulaire de l’analyse)', MB, ['1re', 'Tle'], 'analyse'],
    ['ll-bac', 'Tle · l’épreuve de LLCER anglais : écrit de 3 h 30, oral de 20 minutes', MB, ['Tle'], 'bac']
  ];
  const chapitres = L.filter(x => Array.isArray(B[x[4]]) && B[x[4]].length).map(([id, nom, dom, niv, b]) => ({ id, nom, dom, niv, banque:B[b] }));
  if(!chapitres.length) return;
  M.ajouter({ id:'llcer-anglais', nom:'LLCER anglais (spécialité)', ic:'📖',
    noms:{ en:'English language, literature and culture (specialty)', es:'Lengua, literatura y cultura inglesas (especialidad)', de:'Englische Sprache, Literatur und Kultur (Profilfach)', it:'Lingua, letteratura e cultura inglese (specialità)', pt:'Língua, literatura e cultura inglesas (especialidade)' },
    examens:{ '1re':'Évaluation de LLCER anglais · 1re', 'Tle':'Bac blanc de LLCER anglais (connaissances)' },
    chapitres });

  const NOMS = {
    dom:{ [P1]:['Year 12 · Imaginary worlds', '1.º · Imaginarios', 'Klasse 11 · Imaginäre Welten', '4º anno · Immaginari', '11.º ano · Imaginários'],
      [P2]:['Year 12 · Encounters', '1.º · Encuentros', 'Klasse 11 · Begegnungen', '4º anno · Incontri', '11.º ano · Encontros'],
      [T1]:['Year 13 · Arts and debates of ideas', '2.º · Artes y debates de ideas', 'Klasse 12 · Kunst und Ideendebatten', '5º anno · Arti e dibattiti di idee', '12.º ano · Artes e debates de ideias'],
      [T2]:['Year 13 · Self-expression and self-construction', '2.º · Expresión y construcción de uno mismo', 'Klasse 12 · Selbstausdruck und Selbstfindung', '5º anno · Espressione e costruzione di sé', '12.º ano · Expressão e construção de si'],
      [T3]:['Year 13 · Journeys, territories, borders', '2.º · Viajes, territorios, fronteras', 'Klasse 12 · Reisen, Gebiete, Grenzen', '5º anno · Viaggi, territori, frontiere', '12.º ano · Viagens, territórios, fronteiras'],
      [T4]:['Year 13 · Set works 2026-2028', '2.º · Obras del programa 2026-2028', 'Klasse 12 · Pflichtwerke 2026-2028', '5º anno · Opere in programma 2026-2028', '12.º ano · Obras do programa 2026-2028'],
      [MB]:['Method and the final exam', 'Método y examen final', 'Methode und Abiturprüfung', 'Metodo ed esame finale', 'Método e exame final'] },
    ch:{ 'll1-visionnaire':['Year 12 · creative and visionary imagination: Romantics, fantasy, science fiction', '1.º · imaginación creadora y visionaria: románticos, fantasía, ciencia ficción', 'Klasse 11 · schöpferische, visionäre Fantasie: Romantik, Fantasy, Science-Fiction', '4º anno · immaginazione creatrice e visionaria: romantici, fantasy, fantascienza', '11.º ano · imaginação criadora e visionária: românticos, fantasia, ficção científica'],
      'll1-effrayants':['Year 12 · frightening imaginings: Gothic novel, the fantastic, suspense', '1.º · imaginarios aterradores: novela gótica, lo fantástico, suspense', 'Klasse 11 · Schreckensbilder: Schauerroman, Fantastik, Spannung', '4º anno · immaginari spaventosi: romanzo gotico, fantastico, suspense', '11.º ano · imaginários assustadores: romance gótico, fantástico, suspense'],
      'll1-utopies':['Year 12 · utopias and dystopias: More, Orwell, Huxley, Atwood', '1.º · utopías y distopías: More, Orwell, Huxley, Atwood', 'Klasse 11 · Utopien und Dystopien: More, Orwell, Huxley, Atwood', '4º anno · utopie e distopie: More, Orwell, Huxley, Atwood', '11.º ano · utopias e distopias: More, Orwell, Huxley, Atwood'],
      'll1-rencontres':['Year 12 · love and friendship: Shakespeare, Austen, Brontë, Steinbeck', '1.º · el amor y la amistad: Shakespeare, Austen, Brontë, Steinbeck', 'Klasse 11 · Liebe und Freundschaft: Shakespeare, Austen, Brontë, Steinbeck', '4º anno · amore e amicizia: Shakespeare, Austen, Brontë, Steinbeck', '11.º ano · o amor e a amizade: Shakespeare, Austen, Brontë, Steinbeck'],
      'll1-autre':['Year 12 · relating to others and facing difference', '1.º · la relación con el otro y el encuentro con la diferencia', 'Klasse 11 · Beziehung zum Anderen und Umgang mit Andersartigkeit', '4º anno · il rapporto con l’altro e il confronto con la differenza', '11.º ano · a relação com o outro e o confronto com a diferença'],
      'llt-arts':['Year 13 · art and protest: protest songs, Harlem Renaissance, satire', '2.º · arte y protesta: canciones protesta, Renacimiento de Harlem, sátira', 'Klasse 12 · Kunst und Protest: Protestlieder, Harlem Renaissance, Satire', '5º anno · arte e protesta: canzoni di protesta, Harlem Renaissance, satira', '12.º ano · arte e contestação: canções de intervenção, Renascimento do Harlem, sátira'],
      'llt-debat':['Year 13 · controversial art and the art of debate: rhetoric, censorship, great speeches', '2.º · el arte que hace debatir y el arte del debate: retórica, censura, grandes discursos', 'Klasse 12 · umstrittene Kunst und Kunst der Debatte: Rhetorik, Zensur, große Reden', '5º anno · l’arte che fa discutere e l’arte del dibattito: retorica, censura, grandi discorsi', '12.º ano · a arte que gera debate e a arte do debate: retórica, censura, grandes discursos'],
      'llt-soi':['Year 13 · expressing emotions, self-staging, coming of age', '2.º · expresión de las emociones, puesta en escena de uno mismo, iniciación', 'Klasse 12 · Gefühlsausdruck, Selbstinszenierung, Initiation', '5º anno · espressione delle emozioni, messa in scena di sé, iniziazione', '12.º ano · expressão das emoções, encenação de si, iniciação'],
      'llt-voyages':['Year 13 · exploration, roots and heritage, migration and exile', '2.º · exploración, arraigo y herencia, migración y exilio', 'Klasse 12 · Erkundung, Verwurzelung und Erbe, Migration und Exil', '5º anno · esplorazione, radici ed eredità, migrazione ed esilio', '12.º ano · exploração, raízes e heranças, migração e exílio'],
      'llt-oeuvres':['Year 13 · the 2026-2028 set works', '2.º · las obras del programa 2026-2028', 'Klasse 12 · die Pflichtwerke 2026-2028', '5º anno · le opere in programma 2026-2028', '12.º ano · as obras do programa 2026-2028'],
      'll-traduction':['Method: translating from English into French (false friends, tenses, transpositions)', 'Método: traducir del inglés al francés (falsos amigos, tiempos, transposiciones)', 'Methode: aus dem Englischen ins Französische übersetzen (falsche Freunde, Zeiten, Umstellungen)', 'Metodo: tradurre dall’inglese al francese (falsi amici, tempi, trasposizioni)', 'Método: traduzir do inglês para o francês (falsos amigos, tempos, transposições)'],
      'll-synthese':['Method: the document synthesis in English', 'Método: la síntesis de documentos en inglés', 'Methode: die Synthese von Dokumenten auf Englisch', 'Metodo: la sintesi di documenti in inglese', 'Método: a síntese de documentos em inglês'],
      'll-analyse':['Method: analysing a text or a film (critical vocabulary)', 'Método: analizar un texto o una película (vocabulario del análisis)', 'Methode: einen Text oder Film analysieren (Analysevokabular)', 'Metodo: analizzare un testo o un film (lessico dell’analisi)', 'Método: analisar um texto ou um filme (vocabulário da análise)'],
      'll-bac':['Year 13 · the English specialty exam: 3.5-hour written paper, 20-minute oral', '2.º · el examen de la especialidad: escrito de 3 h 30, oral de 20 minutos', 'Klasse 12 · die Prüfung im Profilfach: 3,5 h schriftlich, 20 Minuten mündlich', '5º anno · l’esame di specialità: scritto di 3 h 30, orale di 20 minuti', '12.º ano · o exame da especialidade: escrito de 3 h 30, oral de 20 minutos'] }
  };
  const T = window.MATIERES_LANGUES || (window.MATIERES_LANGUES = {});
  ['en', 'es', 'de', 'it', 'pt'].forEach((l, i) => {
    const d = T[l] = T[l] || { noms:{}, q:{} }; d.noms = d.noms || {};
    const x = d.noms['llcer-anglais'] = d.noms['llcer-anglais'] || { dom:{}, ch:{} }; x.dom = x.dom || {}; x.ch = x.ch || {};
    for(const [k, v] of Object.entries(NOMS.dom)) if(!x.dom[k]) x.dom[k] = v[i];
    for(const [k, v] of Object.entries(NOMS.ch)) if(!x.ch[k]) x.ch[k] = v[i];
  });
})();
