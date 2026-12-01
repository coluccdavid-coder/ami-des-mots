// v6.77 : « 🌍 Mon pays » — l'élève choisit son système scolaire (France, Italie, Espagne, Allemagne, États-Unis, Angleterre).
//  · ses classes, avec l'équivalent français : un clic règle le niveau des matières et des maths ;
//  · les examens de son pays (fiches de js/examens-monde.js, tenues à jour par la veille) ;
//  · des entraînements d'examen en maths, dans la langue du pays, chronométrés, sans vanne, corrigés à la fin,
//    notés comme là-bas (sur 10 pour la PAU, sur 20 pour la maturità…).
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M) return;
  if(!M.cartes.matiere) M.cartes.matiere = [];
  const api = () => M.api, tx = (...a) => M.tx(...a);
  const S = () => window.SYSTEMES_SCOLAIRES || {}, B = () => window.BLANCS_PAYS || {};

  M.textes({
    '🌍 Mon pays : {0}':['🌍 My country: {0}', '🌍 Mi país: {0}', '🌍 Mein Land: {0}', '🌍 Il mio paese: {0}', '🌍 O meu país: {0}'],
    'Ton système scolaire, tes classes, tes examens et des entraînements dans la langue du pays.':['Your school system, your year groups, your exams and practice in the country’s language.', 'Tu sistema educativo, tus cursos, tus exámenes y entrenamientos en el idioma del país.', 'Dein Schulsystem, deine Klassen, deine Prüfungen und Training in der Landessprache.', 'Il tuo sistema scolastico, le tue classi, i tuoi esami e allenamenti nella lingua del paese.', 'O teu sistema escolar, as tuas turmas, os teus exames e treinos na língua do país.'],
    '🌍 Choisis ton pays':['🌍 Choose your country', '🌍 Elige tu país', '🌍 Wähle dein Land', '🌍 Scegli il tuo paese', '🌍 Escolhe o teu país'],
    'Le jeu suit le programme français ; pour chaque classe de ton pays, il choisit le niveau français le plus proche.':['The game follows the French curriculum; for each year group in your country, it picks the closest French level.', 'El juego sigue el programa francés; para cada curso de tu país, elige el nivel francés más cercano.', 'Das Spiel folgt dem französischen Lehrplan; für jede Klasse deines Landes wählt es die nächste französische Stufe.', 'Il gioco segue il programma francese; per ogni classe del tuo paese sceglie il livello francese più vicino.', 'O jogo segue o programa francês; para cada turma do teu país, escolhe o nível francês mais próximo.'],
    'Ma classe':['My year group', 'Mi curso', 'Meine Klasse', 'La mia classe', 'A minha turma'],
    '≈ {0} en France':['≈ {0} in France', '≈ {0} en Francia', '≈ {0} in Frankreich', '≈ {0} in Francia', '≈ {0} em França'],
    'Mes examens':['My exams', 'Mis exámenes', 'Meine Prüfungen', 'I miei esami', 'Os meus exames'],
    'En {0}':['In {0}', 'En {0}', 'In {0}', 'In {0}', 'Em {0}'],
    'S’entraîner pour l’examen':['Practise for the exam', 'Entrenar para el examen', 'Für die Prüfung üben', 'Allenarsi per l’esame', 'Treinar para o exame'],
    '{0} questions · {1} min · dans la langue du pays, sans vanne, corrigé à la fin':['{0} questions · {1} min · in the country’s language, no teasing, corrected at the end', '{0} preguntas · {1} min · en el idioma del país, sin bromas, corregido al final', '{0} Fragen · {1} Min. · in der Landessprache, ohne Sprüche, am Ende korrigiert', '{0} domande · {1} min · nella lingua del paese, senza battute, corretto alla fine', '{0} perguntas · {1} min · na língua do país, sem piadas, corrigido no fim'],
    'C’est un entraînement avec les exercices du jeu, pas le vrai sujet : il prépare aux notions, pas au format exact.':['This is practice with the game’s exercises, not the real paper: it prepares the topics, not the exact format.', 'Es un entrenamiento con los ejercicios del juego, no el examen real: prepara los contenidos, no el formato exacto.', 'Das ist ein Training mit den Aufgaben des Spiels, nicht die echte Prüfung: Es bereitet die Inhalte vor, nicht das genaue Format.', 'È un allenamento con gli esercizi del gioco, non la prova vera: prepara gli argomenti, non il formato esatto.', 'É um treino com os exercícios do jogo, não o exame real: prepara os conteúdos, não o formato exato.'],
    '📝 Brevet et bac blancs':['📝 Mock brevet and bac', '📝 Simulacros de brevet y bac', '📝 Probe-Brevet und -Bac', '📝 Simulazioni di brevet e bac', '📝 Simulados de brevet e bac'],
    'Changer de pays':['Change country', 'Cambiar de país', 'Land wechseln', 'Cambia paese', 'Mudar de país'],
    'Note : {0}':['Mark: {0}', 'Nota: {0}', 'Note: {0}', 'Voto: {0}', 'Nota: {0}'],
    '{0} bonnes réponses sur {1}':['{0} correct answers out of {1}', '{0} respuestas correctas de {1}', '{0} richtige Antworten von {1}', '{0} risposte giuste su {1}', '{0} respostas certas em {1}'],
    'À revoir':['To review', 'Para repasar', 'Zum Wiederholen', 'Da ripassare', 'A rever'],
    'Ta réponse :':['Your answer:', 'Tu respuesta:', 'Deine Antwort:', 'La tua risposta:', 'A tua resposta:'],
    'Bonne réponse :':['Correct answer:', 'Respuesta correcta:', 'Richtige Antwort:', 'Risposta giusta:', 'Resposta certa:'],
    'Pas de réponse (temps écoulé).':['No answer (time is up).', 'Sin respuesta (se acabó el tiempo).', 'Keine Antwort (Zeit abgelaufen).', 'Nessuna risposta (tempo scaduto).', 'Sem resposta (o tempo acabou).'],
    '🔁 Recommencer':['🔁 Try again', '🔁 Volver a empezar', '🔁 Noch einmal', '🔁 Ricomincia', '🔁 Recomeçar'],
    'Calcule ta note d’accès':['Work out your access mark', 'Calcula tu nota de acceso', 'Berechne deine Zugangsnote', 'Calcola il tuo voto di accesso', 'Calcula a tua nota de acesso'],
    'Moyenne du bachillerato (sur 10) :':['Bachillerato average (out of 10):', 'Nota media de Bachillerato (sobre 10):', 'Bachillerato-Durchschnitt (von 10):', 'Media del bachillerato (su 10):', 'Média do bachillerato (em 10):'],
    'Note d’accès : {0}/10 (60 % bachillerato + 40 % PAU).':['Access mark: {0}/10 (60% bachillerato + 40% PAU).', 'Nota de acceso: {0}/10 (60 % Bachillerato + 40 % PAU).', 'Zugangsnote: {0}/10 (60 % Bachillerato + 40 % PAU).', 'Voto di accesso: {0}/10 (60 % bachillerato + 40 % PAU).', 'Nota de acesso: {0}/10 (60 % bachillerato + 40 % PAU).'],
    'Il faut au moins 4/10 à la PAU pour que la note d’accès soit calculée.':['You need at least 4/10 in the PAU for the access mark to be calculated.', 'Hace falta al menos un 4/10 en la PAU para calcular la nota de acceso.', 'Man braucht mindestens 4/10 in der PAU, damit die Zugangsnote berechnet wird.', 'Serve almeno 4/10 nella PAU per calcolare il voto di accesso.', 'É preciso pelo menos 4/10 na PAU para calcular a nota de acesso.'],
    // v6.80 : les matières du programme du pays, les maths dans la langue du pays, le programme anglais complet.
    '📚 Mes matières (programme du pays)':['📚 My subjects (country curriculum)', '📚 Mis asignaturas (programa del país)', '📚 Meine Fächer (Lehrplan des Landes)', '📚 Le mie materie (programma del paese)', '📚 As minhas disciplinas (programa do país)'],
    'Questions écrites dans la langue du pays. Ta classe choisit la partie collège ou lycée.':['Questions written in the country’s language. Your year group picks the lower or upper secondary part.', 'Preguntas escritas en el idioma del país. Tu curso elige la parte de ESO o de Bachillerato.', 'Fragen in der Landessprache. Deine Klasse wählt den Teil Sekundarstufe I oder Oberstufe.', 'Domande scritte nella lingua del paese. La tua classe sceglie la parte media o superiore.', 'Perguntas escritas na língua do país. A tua turma escolhe a parte do básico ou do secundário.'],
    '▶ S’entraîner ({0})':['▶ Practise ({0})', '▶ Practicar ({0})', '▶ Üben ({0})', '▶ Allenati ({0})', '▶ Praticar ({0})'],
    '📅 Trimestres et contrôles':['📅 Terms and tests', '📅 Trimestres y controles', '📅 Trimester und Tests', '📅 Trimestri e verifiche', '📅 Períodos e testes'],
    '🔢 Maths en allemand':['🔢 Maths in German', '🔢 Matemáticas en alemán', '🔢 Mathe auf Deutsch', '🔢 Matematica in tedesco', '🔢 Matemática em alemão'],
    '🔢 Maths en italien':['🔢 Maths in Italian', '🔢 Matemáticas en italiano', '🔢 Mathe auf Italienisch', '🔢 Matematica in italiano', '🔢 Matemática em italiano'],
    '🔢 Maths en espagnol':['🔢 Maths in Spanish', '🔢 Matemáticas en español', '🔢 Mathe auf Spanisch', '🔢 Matematica in spagnolo', '🔢 Matemática em espanhol'],
    '🔢 Maths en portugais':['🔢 Maths in Portuguese', '🔢 Matemáticas en portugués', '🔢 Mathe auf Portugiesisch', '🔢 Matematica in portoghese', '🔢 Matemática em português'],
    '🔢 Maths en anglais':['🔢 Maths in English', '🔢 Matemáticas en inglés', '🔢 Mathe auf Englisch', '🔢 Matematica in inglese', '🔢 Matemática em inglês'],
    '🔢 Maths dans la langue du pays':['🔢 Maths in the country’s language', '🔢 Matemáticas en la lengua del país', '🔢 Mathe in der Landessprache', '🔢 Matematica nella lingua del paese', '🔢 Matemática na língua do país'],
    '🔢 Maths dans ma langue':['🔢 Maths in my language', '🔢 Matemáticas en mi idioma', '🔢 Mathe in meiner Sprache', '🔢 Matematica nella mia lingua', '🔢 Matemática na minha língua'],
    '{0} questions de ta classe, dans la langue du pays, avec les vannes de Plumo':['{0} questions for your year group, in the country’s language, with Plumo’s teasing', '{0} preguntas de tu curso, en el idioma del país, con las bromas de Plumo', '{0} Fragen für deine Klasse, in der Landessprache, mit Plumos Sprüchen', '{0} domande della tua classe, nella lingua del paese, con le battute di Plumo', '{0} perguntas da tua turma, na língua do país, com as piadas do Plumo'],
    'Le programme anglais complet, de Year 6 à l’A level : matières, chapitres, étoiles.':['The full English curriculum, Year 6 to A level: subjects, topics, stars.', 'El programa inglés completo, de Year 6 al A level: asignaturas, temas, estrellas.', 'Der komplette englische Lehrplan, von Year 6 bis A level: Fächer, Themen, Sterne.', 'Il programma inglese completo, dallo Year 6 all’A level: materie, capitoli, stelle.', 'O programa inglês completo, do Year 6 ao A level: disciplinas, capítulos, estrelas.'],
    'SATs, GCSE et A level blancs, et les sujets jumeaux 2026.':['Mock SATs, GCSE and A level, plus the 2026 twin papers.', 'Simulacros de SATs, GCSE y A level, y los exámenes gemelos 2026.', 'Probe-SATs, -GCSE und -A level, dazu die Zwillingsaufgaben 2026.', 'Simulazioni di SATs, GCSE e A level, e le prove gemelle 2026.', 'Simulados de SATs, GCSE e A level, e as provas gémeas 2026.'],
    '🔢 Maths : {0}':['🔢 Maths: {0}', '🔢 Matemáticas: {0}', '🔢 Mathe: {0}', '🔢 Matematica: {0}', '🔢 Matemática: {0}'],
    'Meilleure note : {0}':['Best mark: {0}', 'Mejor nota: {0}', 'Beste Note: {0}', 'Voto migliore: {0}', 'Melhor nota: {0}']
  });

  const pays = () => { const p = api().J().systeme; return S()[p] ? p : 'fr'; };
  const virg = n => String(Math.round(n * 10) / 10).replace('.', ',');
  const noteDe = (b, n, bareme) => bareme === 'sur10' ? virg(10 * b / n) + '/10' : bareme === 'sur20' ? virg(20 * b / n) + '/20' : bareme === 'pourcent' ? Math.round(100 * b / n) + ' %' : b + '/' + n;
  const notes = () => { const j = api().J(), o = j.paysNotes && typeof j.paysNotes === 'object' ? j.paysNotes : {}, r = {};
    for(const [k, v] of Object.entries(o)) if(/^[a-z]{2}-[a-z0-9-]{1,40}$/.test(k) && v && Number.isFinite(+v.best)) r[k] = { best:Math.max(0, Math.min(1, +v.best)), last:Math.max(0, Math.min(1, +v.last || 0)) };
    j.paysNotes = r; return r; };

  // v6.89 : avec les onglets de pays (js/mod-programmes.js), plus de carte « Mon pays » mélangée aux matières françaises.
  M.cartes.matiere.push(() => { const s = S()[pays()]; return s && !window.AMI_PROGRAMMES ? '<div class="cartes-anglais">' + M.carte('pays-ecran', '', '🌍', api().esc(tx('🌍 Mon pays : {0}', s.drapeau + ' ' + s.nom)).replace(/^🌍 /, ''), api().esc(tx('Ton système scolaire, tes classes, tes examens et des entraînements dans la langue du pays.'))) + '</div>' : ''; });

  function choix(){
    const A = api(), esc = A.esc, cur = pays();
    A.poser(A.barre('matieres') + '<main class="coin-anglais pays-ecran"><h2>' + esc(tx('🌍 Choisis ton pays')) + '</h2><p class="pieges-intro">' + esc(tx('Le jeu suit le programme français ; pour chaque classe de ton pays, il choisit le niveau français le plus proche.')) + '</p>' +
      '<div class="cartes-anglais">' + Object.entries(S()).map(([id, s]) => '<button class="carte-anglais' + (id === cur ? ' actif' : '') + '" data-a="pays-choisir" data-v="' + id + '" aria-pressed="' + (id === cur) + '"><span class="ic">' + s.drapeau + '</span><strong>' + esc(s.nom) + '</strong></button>').join('') + '</div></main>');
  }
  function ecran(){
    const A = api(), esc = A.esc, id = pays(), s = S()[id], E = (window.EXAMENS_MONDE || {})[id] || {}, niv = A.etatMatieres().niveau, nt = notes();
    const fiche = ([eid, quand]) => { const x = E[eid]; if(!x) return '';
      return '<article class="veille-examen"><h4>' + esc(x.examen) + ' <small>· ' + esc(tx('En {0}', quand)) + '</small></h4><p>' + esc(x.resume || '') + '</p><p class="petit">' + esc(x.conditions || '') + '</p>' +
        (Array.isArray(x.epreuves) && x.epreuves.length ? '<ul>' + x.epreuves.map(e => '<li>' + esc(e.nom) + [e.duree, e.notation, e.format].filter(Boolean).map(v => ' · ' + esc(v)).join('') + '</li>').join('') + '</ul>' : '') + '</article>'; };
    const blancs = (B()[id] || []).map(b => '<button class="carte-anglais" data-a="pays-blanc" data-v="' + esc(b.id) + '"><span class="ic">📝</span><strong>' + esc(b.titre) + '</strong><small>' + esc(tx('{0} questions · {1} min · dans la langue du pays, sans vanne, corrigé à la fin', b.n, b.minutes)) +
      (nt[b.id] ? ' · ' + esc(tx('Meilleure note : {0}', noteDe(Math.round(nt[b.id].best * b.n), b.n, b.bareme))) : '') + '</small></button>').join('');
    const P = window.AMI_PROGRAMMES;
    A.poser(A.barre(P ? P.retour(A.CONFIG && A.CONFIG.OUVRIR_MATIERES ? 'bienvenue' : 'accueil') : 'matieres') + '<main class="coin-anglais pays-ecran"><h2>' + s.drapeau + ' ' + esc(s.nom) + '</h2>' + (P ? P.onglets(id) : '') +
      '<h3>' + esc(tx('Ma classe')) + '</h3><div class="ma-classe pays-classes">' + s.classes.map(([nom, eq], i) => '<button class="petit-bouton' + (eq === niv ? ' actif' : '') + '" data-a="pays-classe" data-v="' + i + '" aria-pressed="' + (eq === niv) + '">' + esc(nom) + ' <small>' + esc(tx('≈ {0} en France', eq)) + '</small></button>').join('') + '</div>' +
      matieres(id, s, niv) + (P ? '<div class="cartes-anglais">' + P.carteErreurs(id) + '</div>' : '') +
      '<h3>' + esc(tx('Mes examens')) + '</h3>' + s.examens.map(fiche).join('') +
      '<h3>' + esc(tx('S’entraîner pour l’examen')) + '</h3>' + (id === 'fr' ? '<div class="actions serrees"><button class="moyen plein" data-a="examens">' + esc(tx('📝 Brevet et bac blancs')) + '</button></div>'
        : '<p class="petit">' + esc(tx('C’est un entraînement avec les exercices du jeu, pas le vrai sujet : il prépare aux notions, pas au format exact.')) + '</p><div class="cartes-anglais">' + blancs + '</div>') +
      (P ? '' : '<div class="actions serrees"><button class="moyen" data-a="pays">' + esc(tx('Changer de pays')) + '</button></div>') + '</main>');
  }
  // v6.80 : les matières du programme du pays (js/pays-*.js) ; l'Angleterre ouvre le programme anglais complet (js/gb-*.js).
  const gbNiveau = nom => { const m = /Year (\d+)/.exec(nom || ''); return m ? 'Y' + m[1] : null; };
  function matieres(id, s, niv){
    const A = api(), esc = A.esc, Ms = window.MATIERES, l = (s.matieres || []).map(x => Ms && Ms.trouver(x)).filter(Boolean);
    // v10.13 : le titre dit dans quelle langue sont les maths (« dans ma langue » laissait croire au français).
    const LANGUE_PAYS = { de:'🔢 Maths en allemand', it:'🔢 Maths en italien', es:'🔢 Maths en espagnol', pt:'🔢 Maths en portugais', uk:'🔢 Maths en anglais', us:'🔢 Maths en anglais' };
    const maths = window.MATHS && MATHS.NIVEAUX.includes(niv) && id !== 'fr' ? M.carte('pays-maths', '', '🔢', esc(tx(LANGUE_PAYS[id] || '🔢 Maths dans la langue du pays')).replace(/^🔢 /, ''), esc(tx('{0} questions de ta classe, dans la langue du pays, avec les vannes de Plumo', 20))) : '';
    const gb = id === 'uk' && window.ENGLAND && M.actions['gb-programme'] ? M.carte('pays-gb', '', '🏴', 'England curriculum', esc(tx('Le programme anglais complet, de Year 6 à l’A level : matières, chapitres, étoiles.'))) +
      M.carte('pays-gb-mocks', '', '📝', 'Mocks', esc(tx('SATs, GCSE et A level blancs, et les sujets jumeaux 2026.'))) : '';
    if(!l.length && !maths && !gb) return '';
    const bloc = m => { const chs = Ms.chapitres(m.id, niv); if(!chs.length) return '';
      return '<section class="domaine pays-matiere"><h4>' + m.ic + ' ' + esc(Ms.nom(m)) + '</h4><div class="actions serrees">' +
        chs.map(c => '<button class="moyen plein" data-a="matiere-chap" data-v="' + esc(m.id + '|' + c.id) + '">' + esc(tx('▶ S’entraîner ({0})', c.nom)) + '</button>').join('') +
        (Ms.trimestres(m.id, niv) && M.actions['mat-tri'] ? '<button class="moyen" data-a="mat-tri" data-v="' + esc(m.id) + '">' + esc(tx('📅 Trimestres et contrôles')) + '</button>' : '') +
        '<button class="moyen" data-a="matiere" data-v="' + esc(m.id) + '">📚 ' + esc(Ms.nom(m)) + '</button></div></section>'; };
    return '<h3>' + esc(tx('📚 Mes matières (programme du pays)')) + '</h3>' + (l.length ? '<p class="petit">' + esc(tx('Questions écrites dans la langue du pays. Ta classe choisit la partie collège ou lycée.')) + '</p>' : '') +
      l.map(bloc).join('') + '<div class="cartes-anglais">' + gb + maths + '</div>';
  }
  function maths(){
    const A = api(), id = pays(), s = S()[id], niv = A.etatMatieres().niveau, l = serieDans(s.langue, niv, 20); if(!l.length) return ecran();
    const b = { id:id + '-maths-' + niv.toLowerCase(), titre:tx('🔢 Maths : {0}', s.drapeau + ' ' + niv), n:l.length, bareme:'brut', rejouer:['pays-maths', ''] };
    A.questionsGo(l, { titre:b.titre, retour:'pays-ecran', prof:true, lang:s.langue, fin:z => fin(b, z) });
  }
  // Les exercices du coin maths, générés dans la langue du pays (traductions js/maths-xx.js), puis l'interface reprend sa langue.
  function serieDans(langue, niveau, n){
    const A = api(), b = A.base(), avant = b.ui; let l = [];
    try{ b.ui = langue; l = window.MATHS ? window.MATHS.serie(niveau, n, Math.floor(Math.random() * 1e9), 'taquin') : []; } finally { b.ui = avant; }
    return l;
  }
  function blanc(bid){
    const A = api(), id = pays(), b = (B()[id] || []).find(x => x.id === bid); if(!b) return ecran();
    const graine = Math.floor(Math.random() * 1e9);
    const l = b.matiere ? (window.MATIERES ? MATIERES.serie(b.matiere, b.chap || 'examen', b.niveau, b.n, graine, 'taquin') : [])
      : b.england ? (window.ENGLAND ? ENGLAND.serie(b.england, 'examen', b.niveau, b.n, graine, 'taquin') : [])
      : serieDans(S()[id].langue, b.niveau, b.n);
    if(!l.length) return ecran();
    A.questionsGo(l, { titre:'📝 ' + b.titre, retour:'matieres', prof:true, lang:S()[id].langue, finA:Date.now() + b.minutes * 60000, sansVanne:true, examen:true, fin:z => fin(b, z) });
  }
  function fin(b, z){
    const A = api(), esc = A.esc, n = z.liste.length, part = z.bonnes / Math.max(1, n), nt = notes(), k = b.id;
    nt[k] = { best:Math.max(part, nt[k] ? nt[k].best : 0), last:part }; A.J().paysNotes = nt; A.garder();
    const err = (z.reponses || []).filter(r => !r.juste), sans = z.liste.slice(z.i);
    const item = (q, l2) => '<li><p lang="' + esc(q.lang || 'fr') + '">' + esc(q.enonce) + '</p>' + l2 + '<p>✅ ' + esc(tx('Bonne réponse :')) + ' <span lang="' + esc(q.lang || 'fr') + '">' + esc(q.bon) + '</span></p>' + (q.regle ? '<p class="petit" lang="' + esc(q.lang || 'fr') + '">💡 ' + esc(q.regle) + '</p>' : '') + '</li>';
    A.poser(A.barre('matieres') + '<main class="centre trimestre-fin pays-fin"><h2>' + esc('📝 ' + b.titre) + '</h2><p class="gros-score">' + esc(tx('Note : {0}', noteDe(z.bonnes, n, b.bareme))) + '</p><p>' + esc(tx('{0} bonnes réponses sur {1}', z.bonnes, n)) + '</p>' +
      (b.bareme === 'sur10' ? '<section class="calcul-acces"><h3>' + esc(tx('Calcule ta note d’accès')) + '</h3><label>' + esc(tx('Moyenne du bachillerato (sur 10) :')) + ' <input id="pays-media" type="number" min="0" max="10" step="0.01" inputmode="decimal"></label> <span id="pays-acces" data-pau="' + (10 * part) + '" aria-live="polite"></span></section>' : '') +
      (err.length || sans.length ? '<h3>' + esc(tx('À revoir')) + '</h3><ol class="correction-controle">' + err.map(r => item(r.q, '<p>❌ ' + esc(tx('Ta réponse :')) + ' <span lang="' + esc(r.q.lang || 'fr') + '">' + esc(r.choix) + '</span></p>')).join('') + sans.map(q => item(q, '<p>⏱️ ' + esc(tx('Pas de réponse (temps écoulé).')) + '</p>')).join('') + '</ol>' : '') +
      '<div class="actions serrees"><button class="moyen plein" data-a="' + esc((b.rejouer || ['pays-blanc'])[0]) + '" data-v="' + esc(b.rejouer ? b.rejouer[1] : b.id) + '">' + esc(tx('🔁 Recommencer')) + '</button><button class="moyen" data-a="pays-ecran">🌍 ' + esc(S()[pays()].nom) + '</button></div></main>');
  }
  // PAU : note d'accès = 0,6 × moyenne du bachillerato + 0,4 × PAU, calculée seulement à partir de 4/10 à la PAU.
  const acces = (media, pau) => pau < 4 ? null : Math.round((0.6 * media + 0.4 * pau) * 1000) / 1000;
  document.addEventListener('input', ev => { if(!ev.target || ev.target.id !== 'pays-media') return; const o = document.getElementById('pays-acces'); if(!o) return;
    const m = Math.max(0, Math.min(10, parseFloat(String(ev.target.value).replace(',', '.')))), p = +o.dataset.pau; if(!Number.isFinite(m)){ o.textContent = ''; return; }
    const r = acces(m, p); o.textContent = r == null ? tx('Il faut au moins 4/10 à la PAU pour que la note d’accès soit calculée.') : tx('Note d’accès : {0}/10 (60 % bachillerato + 40 % PAU).', String(r).replace('.', ',')); });

  Object.assign(M.actions, {
    'pays':() => choix(),
    'pays-ecran':() => ecran(),
    'pays-choisir':v => { if(S()[v]){ api().J().systeme = v; api().garder(); } return ecran(); },
    'pays-classe':v => { const A = api(), s = S()[pays()], c = s && s.classes[+v]; if(c){ const j = A.J(); A.etatMatieres().niveau = c[1]; j.matieres = Object.assign(j.matieres || {}, { niveau:c[1] });
      const em = A.etatMaths && A.etatMaths(); if(em) em.niveau = c[1]; j.maths = Object.assign(j.maths || {}, { niveau:c[1] });
      const y = pays() === 'uk' && gbNiveau(c[0]); if(y) j.gb = Object.assign(j.gb && typeof j.gb === 'object' ? j.gb : {}, { niveau:y }); A.garder(); } return ecran(); },
    'pays-maths':() => maths(),
    'pays-gb':() => M.actions['gb-programme']('gb'),
    'pays-gb-mocks':() => { api().base().programme = 'gb'; api().garder(); return M.actions['gb-mocks'] ? M.actions['gb-mocks']() : M.actions['gb-programme']('gb'); },
    'pays-blanc':v => blanc(v)
  });
  window.AMI_PAYS = { pays, serieDans, noteDe, acces };
})();
