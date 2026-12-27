// Ami des mots — v15.65 : 🩺 « Concours blanc santé », dans la matière Médecine (PASS, L.AS, licence portail santé).
// Le vrai format des épreuves de première année : QCM à réponses multiples (cinq propositions A à E, de une à cinq vraies),
// notés par discordances (barème courant : 0 discordance = 1 point, 1 = 0,5, 2 = 0,2, 3 ou plus = 0 ; il varie selon les facultés).
//   • 🎯 Entraînement : correction proposition par proposition après chaque QCM ;
//   • 📚 Épreuve par UE : tous les QCM d’une UE, chronométrés (1 min 30 par QCM), correction à la fin ;
//   • 🎓 Concours blanc : 40 QCM de toutes les UE (4 par UE), 60 minutes, note sur 20 par UE et au total, correction complète ;
//   • 🎤 Oraux du second groupe : sujets de 10 minutes (mises en situation, éthique, analyse, culture scientifique), attendus et grille ;
//   • 📘 Règles : PASS et L.AS jusqu’en 2028-2029, licence portail santé dès la rentrée 2027 (décret n° 2026-988 du 23 octobre 2026) ;
//   • 📖 Cours complet (js/cours-sante.js) : 46 fiches reliées aux QCM, « Revoir le cours » après une erreur, entraînement par chapitre ;
//   • 📈 Mes résultats : moyenne par UE et UE à retravailler en priorité.
// Banque : js/qcm-sante.js, js/qcm-sante-2.js et js/qcm-sante-3.js (150 QCM écrits pour l’appli, 15 par UE). Tout reste sur l’appareil ; aucune IA.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.textes) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  if(!M.cartes['matiere-ecran']) M.cartes['matiere-ecran'] = [];
  M.textes({
    '🩺 Concours blanc santé':['🩺 Health mock exam', '🩺 Simulacro de examen de salud', '🩺 Probeprüfung Gesundheit', '🩺 Simulazione di esame sanitario', '🩺 Simulado de saúde'],
    'QCM à réponses multiples notés comme en PASS, L.AS et licence portail santé, et oraux':['Multiple-answer MCQs marked as in the French first-year health exams, plus orals', 'Preguntas de respuesta múltiple calificadas como en el primer año de salud, y orales', 'Mehrfachauswahlfragen wie im ersten Gesundheitsjahr bewertet, dazu mündliche Prüfungen', 'Quiz a risposta multipla valutati come nel primo anno di sanità, e orali', 'Perguntas de resposta múltipla avaliadas como no primeiro ano de saúde, e orais'],
    '🎯 Entraînement corrigé':['🎯 Practice with answers', '🎯 Práctica corregida', '🎯 Übung mit Lösungen', '🎯 Allenamento corretto', '🎯 Treino corrigido'],
    '📚 Épreuve par UE':['📚 Test by unit', '📚 Prueba por asignatura', '📚 Prüfung nach Fach', '📚 Prova per materia', '📚 Prova por unidade'],
    '🎓 Concours blanc : 40 QCM en 60 minutes':['🎓 Mock exam: 40 MCQs in 60 minutes', '🎓 Simulacro: 40 preguntas en 60 minutos', '🎓 Probeprüfung: 40 Fragen in 60 Minuten', '🎓 Simulazione: 40 quiz in 60 minuti', '🎓 Simulado: 40 perguntas em 60 minutos'],
    '🎤 Oraux du second groupe':['🎤 Second-stage orals', '🎤 Orales del segundo grupo', '🎤 Mündliche Prüfungen der zweiten Stufe', '🎤 Orali del secondo gruppo', '🎤 Orais do segundo grupo'],
    '📘 Les règles : PASS, L.AS et licence portail santé':['📘 The rules: PASS, L.AS and the health portal degree', '📘 Las reglas: PASS, L.AS y licencia portal salud', '📘 Die Regeln: PASS, L.AS und Gesundheits-Portal-Bachelor', '📘 Le regole: PASS, L.AS e laurea portale sanità', '📘 As regras: PASS, L.AS e licenciatura portal saúde'],
    '📈 Mes résultats':['📈 My results', '📈 Mis resultados', '📈 Meine Ergebnisse', '📈 I miei risultati', '📈 Os meus resultados'],
    '🫀 Atlas anatomique 3D':['🫀 3D anatomy atlas', '🫀 Atlas anatómico 3D', '🫀 3D-Anatomieatlas', '🫀 Atlante anatomico 3D', '🫀 Atlas anatómico 3D'],
    'Coche toutes les propositions exactes, puis valide.':['Tick every correct statement, then confirm.', 'Marca todas las proposiciones correctas y valida.', 'Kreuze alle richtigen Aussagen an und bestätige.', 'Spunta tutte le affermazioni esatte, poi conferma.', 'Marca todas as afirmações corretas e valida.'],
    '✅ Valider':['✅ Confirm', '✅ Validar', '✅ Bestätigen', '✅ Conferma', '✅ Validar'],
    '➡️ Suivant':['➡️ Next', '➡️ Siguiente', '➡️ Weiter', '➡️ Avanti', '➡️ Seguinte'],
    'QCM {0} sur {1}':['MCQ {0} of {1}', 'Pregunta {0} de {1}', 'Frage {0} von {1}', 'Quiz {0} su {1}', 'Pergunta {0} de {1}'],
    '{0} discordance(s) : {1} point':['{0} discrepancy(ies): {1} point', '{0} discordancia(s): {1} punto', '{0} Abweichung(en): {1} Punkt', '{0} discordanza(e): {1} punto', '{0} discordância(s): {1} ponto'],
    'Note : {0}/20':['Mark: {0}/20', 'Nota: {0}/20', 'Note: {0}/20', 'Voto: {0}/20', 'Nota: {0}/20'],
    'Correction':['Answers', 'Corrección', 'Lösung', 'Correzione', 'Correção'],
    'À retravailler en priorité':['Work on these first', 'Repasar primero', 'Zuerst wiederholen', 'Da ripassare per prime', 'Rever primeiro'],
    'Pas encore de résultat : lance une épreuve.':['No results yet: start a test.', 'Aún no hay resultados: empieza una prueba.', 'Noch keine Ergebnisse: Starte eine Prüfung.', 'Ancora nessun risultato: inizia una prova.', 'Ainda sem resultados: começa uma prova.'],
    '🎲 Un autre sujet':['🎲 Another topic', '🎲 Otro tema', '🎲 Ein anderes Thema', '🎲 Un altro argomento', '🎲 Outro tema'],
    'Ce que le jury attend :':['What the panel expects:', 'Lo que espera el tribunal:', 'Was die Kommission erwartet:', 'Cosa si aspetta la commissione:', 'O que o júri espera:'],
    '📖 Cours complet':['📖 Full course', '📖 Curso completo', '📖 Vollständiger Kurs', '📖 Corso completo', '📖 Curso completo'],
    '📖 Revoir le cours':['📖 Review the lesson', '📖 Repasar la lección', '📖 Lektion wiederholen', '📖 Ripassa la lezione', '📖 Rever a lição'],
    '🎯 S’entraîner sur ce chapitre':['🎯 Practise this chapter', '🎯 Practicar este capítulo', '🎯 Dieses Kapitel üben', '🎯 Esercitati su questo capitolo', '🎯 Praticar este capítulo'],
    '{0} fiches':['{0} lessons', '{0} fichas', '{0} Lektionen', '{0} schede', '{0} fichas'],
    'Une fiche par chapitre, reliée aux QCM : après une erreur, la correction ouvre la bonne fiche.':['One lesson per chapter, linked to the MCQs: after a mistake, the answer opens the right lesson.', 'Una ficha por capítulo, enlazada con las preguntas: tras un error, la corrección abre la ficha adecuada.', 'Eine Lektion pro Kapitel, mit den Fragen verknüpft: Nach einem Fehler öffnet die Lösung die passende Lektion.', 'Una scheda per capitolo, collegata ai quiz: dopo un errore, la correzione apre la scheda giusta.', 'Uma ficha por capítulo, ligada às perguntas: depois de um erro, a correção abre a ficha certa.'],
    '⏹️ Terminer':['⏹️ Finish', '⏹️ Terminar', '⏹️ Beenden', '⏹️ Termina', '⏹️ Terminar']
  });

  const banque = () => window.QCM_SANTE || [], UES = () => window.QCM_SANTE_UE || [];
  const LETTRES = ['A', 'B', 'C', 'D', 'E'];
  const BAREME = [1, 0.5, 0.2];   // points selon le nombre de discordances (au-delà : 0)
  const points = (q, coches) => { const d = q.p.reduce((n, p, i) => n + (p[1] !== coches.includes(i) ? 1 : 0), 0); return { d, pts:BAREME[d] ?? 0 }; };
  const sur20 = (pts, n) => n ? Math.round(200 * pts / n) / 10 : 0;
  const virg = x => String(x).replace('.', ',');
  const melange = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const etat = () => { const J = api().J(); const e = J.santeBlanc || (J.santeBlanc = { hist:[], ue:{} }); e.ue = e.ue || {}; e.hist = e.hist || []; return e; };

  // ── Règles et calendrier (sources : service-public.gouv.fr, enseignementsup-recherche.gouv.fr, Légifrance, vérifiés le 27/12/2026) ──
  const REGLES = [
    ['Ce qui change à la rentrée 2027', ['Le décret n° 2026-988 du 23 octobre 2026 met fin au PASS et à la L.AS : la licence portail santé devient la voie unique d’accès à la médecine, la pharmacie, l’odontologie et la maïeutique.', 'La première année compte 60 crédits : un bloc santé (24 à 30), un bloc disciplinaire choisi (24 à 30), qui sert de licence de poursuite, et un bloc transversal (6 à 12).', 'Chaque étudiant a deux candidatures : l’inscription en licence portail santé compte comme la première ; après un échec, il peut continuer en L2 et candidater en fin de L2.', 'Classement par parcours disciplinaire, puis interclassement sur les seules notes du bloc santé ; il faut valider le bloc santé et le bloc disciplinaire, sans compensation entre eux.', 'L’accès à la kinésithérapie doit être précisé par arrêté.']],
    ['Pour les étudiants déjà en PASS ou en L.AS', ['Ils peuvent poursuivre jusqu’en 2028-2029 : les universités maintiennent les deuxièmes et troisièmes années de ces formations.', 'Admission en deux temps : premier groupe d’épreuves (les notes de l’année), puis, pour une partie des candidats, un second groupe d’épreuves orales.', 'Le second groupe comprend deux à quatre épreuves orales de dix minutes chacune, hors préparation ; elles ne portent pas sur la présentation du projet professionnel.']],
    ['Les épreuves écrites de première année', ['Surtout des QCM à réponses multiples : cinq propositions, de une à cinq vraies.', 'Notation fréquente par discordances : chaque proposition mal cochée ou oubliée est une discordance ; le barème exact dépend de la faculté.', 'Des questions rédactionnelles existent dans certaines UE, notamment en sciences humaines et sociales.', 'Les modalités précises sont fixées par chaque université : lire ses modalités de contrôle des connaissances.']],
    ['Méthode pour les QCM', ['Lire chaque proposition séparément et se demander : vraie, fausse, ou piège sur un mot (toujours, jamais, seulement, augmente, diminue) ?', 'Ne pas chercher un nombre fixe de bonnes réponses : il peut y en avoir une seule comme cinq.', 'Refaire les calculs posés (dilutions, demi-vies, valeurs prédictives) plutôt que de deviner.', 'Gérer le temps : environ une minute trente par QCM, revenir à la fin sur les QCM laissés de côté.']]
  ];
  // ── Oraux du second groupe : sujets écrits pour l’appli (jamais sur le projet professionnel) ──
  const ORAUX = [
    ['Mise en situation', 'Un patient refuse une transfusion pour des raisons personnelles alors qu’elle est recommandée. Comment réagissez-vous en tant que futur soignant ?', 'Écouter et comprendre les raisons ; informer clairement des risques ; respecter le consentement libre et éclairé d’un majeur capable ; chercher des alternatives ; tracer et en parler à l’équipe ; distinguer la situation d’urgence vitale et celle d’un mineur.'],
    ['Éthique', 'Un ami étudiant vous demande de lui raconter ce que vous avez vu en stage chez un patient célèbre. Que faites-vous ?', 'Refuser poliment : secret professionnel et respect de la vie privée ; expliquer pourquoi ; le secret s’applique aussi aux étudiants ; ne rien publier sur les réseaux ; savoir à qui parler en cas de doute.'],
    ['Analyse de document', 'On vous montre un graphique : la couverture vaccinale contre la rougeole baisse de 95 % à 88 % en cinq ans, et les cas augmentent. Que vous inspire-t-il ?', 'Décrire avant d’interpréter ; relier couverture et immunité de groupe (seuil élevé pour la rougeole) ; association n’est pas causalité, mais cohérence biologique ; pistes : information, confiance, accès à la vaccination.'],
    ['Culture scientifique', 'Pourquoi l’antibiorésistance est-elle considérée comme un enjeu majeur de santé publique ?', 'Définir la résistance ; mécanismes de sélection ; causes : usage excessif ou inadapté, santé animale ; conséquences : infections difficiles à traiter ; actions : bon usage, prévention, hygiène, recherche, approche « une seule santé ».'],
    ['Mise en situation', 'En stage, vous voyez un soignant expérimenté oublier l’hygiène des mains entre deux patients. Que faites-vous ?', 'Agir pour la sécurité des patients sans humilier ; en parler simplement, au bon moment ; connaître les infections associées aux soins ; si cela se répète, en parler au responsable ; culture de l’erreur et non de la faute.'],
    ['Éthique', 'Faut-il autoriser l’utilisation de l’intelligence artificielle pour aider au diagnostic ?', 'Bénéfices (rapidité, détection) et limites (biais des données, erreurs, explicabilité) ; responsabilité du médecin ; consentement et protection des données ; outil d’aide, pas de remplacement de la relation de soin.'],
    ['Mise en situation', 'Une personne âgée seule vous confie aux urgences qu’elle n’arrive plus à faire ses courses ni à prendre ses traitements. Que proposez-vous ?', 'Écoute et respect de l’autonomie ; repérer les risques (chute, erreurs de traitement, isolement) ; travail en équipe : assistante sociale, médecin traitant, infirmier, aides à domicile ; informer et décider avec elle.'],
    ['Analyse de document', 'Une étude affirme que les buveurs de café vivent plus longtemps. Comment lisez-vous cette affirmation ?', 'Type d’étude (observationnelle ?) ; facteurs de confusion ; association et causalité ; taille de l’effet et intervalle de confiance ; prudence dans la communication au public.'],
    ['Culture scientifique', 'Expliquez simplement à un collégien comment fonctionne un vaccin.', 'Langage adapté ; antigène inoffensif ; réponse immunitaire et mémoire ; seconde rencontre plus rapide ; immunité individuelle et collective ; vérifier la compréhension.'],
    ['Mise en situation', 'Vous courez pour ne pas manquer un partiel quand un piéton fait un malaise devant vous. Que faites-vous ?', 'Priorité à la personne : protéger, alerter (15 ou 112), secourir selon ses compétences ; rester jusqu’à l’arrivée des secours ; prévenir ensuite la faculté ; valeurs du soin et responsabilité citoyenne.'],
    ['Éthique', 'Une patiente demande à connaître son diagnostic, mais sa famille vous demande de ne rien lui dire. Que faites-vous ?', 'Le patient est le premier destinataire de l’information ; écouter la famille et ses craintes ; annonce progressive et adaptée ; respecter la volonté du patient de savoir ou de ne pas savoir ; travail en équipe.'],
    ['Culture scientifique', 'Qu’est-ce que l’effet placebo, et pourquoi en tient-on compte dans les essais cliniques ?', 'Définition : effet lié au contexte et aux attentes ; existence réelle et mesurable ; essais contrôlés randomisés en double aveugle contre placebo ; mesurer l’effet propre du médicament ; questions éthiques.']
  ];
  const GRILLE_ORAL = ['Je reformule la question et je l’ai bien comprise', 'Mon raisonnement est structuré et nuancé', 'J’appuie mes idées sur des connaissances exactes', 'Je prends en compte l’éthique et le patient', 'Je parle clairement et je gère mes 10 minutes'];

  const fiches = () => window.COURS_SANTE || [], ficheDe = q => (window.COURS_SANTE_DE ? window.COURS_SANTE_DE(q) : null);
  function cours(v){
    const A = api(), esc = A.esc; v = v == null ? '' : String(v); S = null; clearInterval(minuteur);
    const f = fiches().find(x => x.id === v);
    if(f){ const u = UES().indexOf(f.ue), n = banque().filter(q => ficheDe(q) === f).length;
      A.poser(A.barre('matiere') + '<main class="coin-anglais sante-blanc pts-prepa"><h2 lang="fr">' + esc(f.titre) + '</h2><p class="petit">' + esc(f.ue) + ' · ' + n + ' QCM</p><section class="pts-prepa-bloc sante-fiche" lang="fr"><ul>' + f.points.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></section>' +
        '<div class="actions serrees">' + (n ? '<button class="moyen plein" data-a="sante-qcm" data-v="fiche:' + esc(f.id) + '">' + esc(tx('🎯 S’entraîner sur ce chapitre')) + '</button>' : '') + '<button class="moyen" data-a="sante-cours" data-v="ue:' + u + '">⬅️</button></div></main>');
      return; }
    if(v.startsWith('ue:') && UES()[+v.slice(3)]){ const ue = UES()[+v.slice(3)];
      A.poser(A.barre('matiere') + '<main class="coin-anglais sante-blanc"><h2>' + esc(ue) + '</h2><div class="cartes-anglais">' +
        fiches().filter(x => x.ue === ue).map(x => M.carte('sante-cours', x.id, '📄', esc(x.titre), String(banque().filter(q => ficheDe(q) === x).length) + ' QCM')).join('') +
        '</div><div class="actions serrees"><button class="moyen" data-a="sante-cours" data-v="">⬅️</button></div></main>');
      return; }
    A.poser(A.barre('matiere') + '<main class="coin-anglais sante-blanc"><h2>' + esc(tx('📖 Cours complet')) + '</h2><p class="petit">' + esc(tx('Une fiche par chapitre, reliée aux QCM : après une erreur, la correction ouvre la bonne fiche.')) + '</p><div class="cartes-anglais">' +
      UES().map((u, i) => M.carte('sante-cours', 'ue:' + i, '📗', esc(u), esc(tx('{0} fiches', fiches().filter(x => x.ue === u).length)))).join('') +
      '</div><div class="actions serrees"><button class="moyen" data-a="sante-blanc">⬅️</button></div></main>');
  }
  let S = null;   // séance en cours : { mode:'entrainement'|'ue'|'blanc', liste, i, rep:[], fin, titre }
  function accueil(){
    const A = api(), esc = A.esc;
    A.poser(A.barre('matiere') + '<main class="coin-anglais sante-blanc"><h2>' + esc(tx('🩺 Concours blanc santé')) + '</h2><p class="petit">' + esc(tx('QCM à réponses multiples notés comme en PASS, L.AS et licence portail santé, et oraux')) + '</p><div class="cartes-anglais">' +
      M.carte('sante-cours', '', '📖', esc(tx('📖 Cours complet').replace(/^\S+ /, '')), '') +
      M.carte('sante-qcm', 'entrainement', '🎯', esc(tx('🎯 Entraînement corrigé').replace(/^\S+ /, '')), '') +
      M.carte('sante-ue', '', '📚', esc(tx('📚 Épreuve par UE').replace(/^\S+ /, '')), '') +
      M.carte('sante-qcm', 'blanc', '🎓', esc(tx('🎓 Concours blanc : 40 QCM en 60 minutes').replace(/^\S+ /, '')), '') +
      M.carte('sante-oral', '', '🎤', esc(tx('🎤 Oraux du second groupe').replace(/^\S+ /, '')), '') +
      M.carte('sante-regles', '', '📘', esc(tx('📘 Les règles : PASS, L.AS et licence portail santé').replace(/^\S+ /, '')), '') +
      M.carte('sante-resultats', '', '📈', esc(tx('📈 Mes résultats').replace(/^\S+ /, '')), '') +
      M.carte('sante-atlas', '', '🫀', esc(tx('🫀 Atlas anatomique 3D').replace(/^\S+ /, '')), '') +
      '</div><div class="actions serrees"><button class="moyen" data-a="matiere" data-v="medecine">' + esc(tx('⏹️ Terminer')) + '</button></div></main>');
  }
  function choixUE(){
    const A = api(), esc = A.esc, e = etat();
    A.poser(A.barre('matiere') + '<main class="coin-anglais sante-blanc"><h2>' + esc(tx('📚 Épreuve par UE')) + '</h2><div class="cartes-anglais">' +
      UES().map((u, i) => { const r = e.ue[u]; return M.carte('sante-qcm', 'ue:' + i, '📗', esc(u), String(banque().filter(q => q.ue === u).length) + ' QCM' + (r && r.n ? ' · ' + esc(tx('Note : {0}/20', virg(sur20(r.pts, r.n)))) : '')); }).join('') +
      '</div><div class="actions serrees"><button class="moyen" data-a="sante-blanc">⬅️</button></div></main>');
  }
  function lancer(v){
    let liste, titre, mode, duree = 0;
    const fi = String(v).startsWith('fiche:') && fiches().find(f => f.id === String(v).slice(6));
    if(fi){ liste = melange(banque().filter(q => ficheDe(q) === fi)); titre = fi.titre; mode = 'entrainement'; }
    else if(v === 'entrainement'){ liste = melange(banque()).slice(0, 10); titre = tx('🎯 Entraînement corrigé'); mode = 'entrainement'; }
    else if(v === 'blanc'){ const parUE = UES().map(u => melange(banque().filter(q => q.ue === u))); liste = []; for(let k = 0; liste.length < 40 && k < 15; k++) for(const l of parUE) if(l[k] && liste.length < 40) liste.push(l[k]); liste = melange(liste); titre = tx('🎓 Concours blanc : 40 QCM en 60 minutes'); mode = 'blanc'; duree = 60 * 60; }
    else { const u = UES()[+String(v).split(':')[1]]; if(!u) return choixUE(); liste = melange(banque().filter(q => q.ue === u)); titre = u; mode = 'ue'; duree = Math.round(liste.length * 90); }
    S = { mode, liste, i:0, rep:[], titre, fin:duree ? Date.now() + duree * 1000 : 0, coches:[] }; question();
  }
  let minuteur = 0;
  function chrono(){ clearInterval(minuteur); if(!S || !S.fin) return; const tic = () => { const el = document.getElementById('sante-chrono'); if(!el || !S){ clearInterval(minuteur); return; } const r = Math.max(0, Math.round((S.fin - Date.now()) / 1000)); el.textContent = '⏱️ ' + Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0'); if(r <= 0){ clearInterval(minuteur); resultats(); } }; tic(); minuteur = setInterval(tic, 1000); }
  function question(){
    const A = api(), esc = A.esc, q = S.liste[S.i]; if(!q) return resultats();
    S.coches = [];
    A.poser(A.barre('matiere') + '<main class="coin-anglais sante-blanc sante-qcm"><h2>' + esc(S.titre) + '</h2><p class="petit">' + esc(tx('QCM {0} sur {1}', S.i + 1, S.liste.length)) + ' · ' + esc(q.ue) + (S.fin ? ' · <span id="sante-chrono" aria-live="polite"></span>' : '') + '</p>' +
      '<p class="pts-question" lang="fr"><strong>' + esc(q.q) + '</strong></p><p class="petit">' + esc(tx('Coche toutes les propositions exactes, puis valide.')) + '</p><div class="sante-props">' +
      q.p.map((p, i) => '<button class="sante-prop" data-a="sante-coche" data-v="' + i + '" aria-pressed="false"><b>' + LETTRES[i] + '</b> <span lang="fr">' + esc(p[0]) + '</span></button>').join('') +
      '</div><div class="actions serrees"><button class="moyen plein" data-a="sante-valider">' + esc(tx('✅ Valider')) + '</button></div><div id="sante-correction" aria-live="polite"></div></main>');
    chrono();
  }
  function cocher(i){ if(!S || S.valide) return; i = +i; S.coches = S.coches.includes(i) ? S.coches.filter(x => x !== i) : S.coches.concat(i);
    const b = document.querySelector('.sante-prop[data-v="' + i + '"]'); if(b){ const on = S.coches.includes(i); b.classList.toggle('coche', on); b.setAttribute('aria-pressed', String(on)); } }
  function correctionHtml(q, coches, esc){ const r = points(q, coches);
    return '<p class="petit">' + esc(tx('{0} discordance(s) : {1} point', r.d, virg(r.pts))) + '</p><ul class="sante-corr">' + q.p.map((p, i) => { const juste = p[1] === coches.includes(i);
      return '<li class="' + (juste ? 'bien' : 'mal') + '"><b>' + LETTRES[i] + '</b> ' + (p[1] ? '✅ ' : '❌ ') + '<span lang="fr">' + esc(p[0]) + '</span>' + (juste ? '' : ' <em>(' + (coches.includes(i) ? 'cochée à tort' : 'oubliée') + ')</em>') + '<br><small lang="fr">' + esc(p[2]) + '</small></li>'; }).join('') + '</ul>' + (r.d && ficheDe(q) ? '<div class="actions serrees"><button class="moyen" data-a="sante-cours" data-v="' + esc(ficheDe(q).id) + '">' + esc(tx('📖 Revoir le cours')) + ' : <span lang="fr">' + esc(ficheDe(q).titre) + '</span></button></div>' : ''); }
  function valider(){
    if(!S) return; const q = S.liste[S.i]; if(!q) return; if(S.valide) return suivant();
    S.rep[S.i] = S.coches.slice();
    if(S.mode === 'entrainement'){ S.valide = true; const A = api(), esc = A.esc; const z = document.getElementById('sante-correction'); if(z) z.innerHTML = correctionHtml(q, S.coches, esc) + '<div class="actions serrees"><button class="moyen plein" data-a="sante-valider">' + esc(tx('➡️ Suivant')) + '</button></div>';
      document.querySelectorAll('.sante-prop').forEach(b => { b.disabled = true; }); return; }
    suivant();
  }
  function suivant(){ S.valide = false; S.i++; if(S.i >= S.liste.length) return resultats(); question(); }
  function resultats(){
    clearInterval(minuteur); if(!S) return accueil();
    const A = api(), esc = A.esc, e = etat(), parUE = {}; let tot = 0;
    S.liste.forEach((q, i) => { const r = points(q, S.rep[i] || []); tot += r.pts; const u = parUE[q.ue] || (parUE[q.ue] = { pts:0, n:0 }); u.pts += r.pts; u.n++; const g = e.ue[q.ue] || (e.ue[q.ue] = { pts:0, n:0 }); g.pts += r.pts; g.n++; });
    const note = sur20(tot, S.liste.length); e.hist.push({ t:S.mode, n:note, d:Date.now() }); e.hist = e.hist.slice(-40); A.garder();
    const sDone = S; S = null;
    A.poser(A.barre('matiere') + '<main class="coin-anglais sante-blanc"><h2>' + esc(sDone.titre) + '</h2><p class="gros-score">' + esc(tx('Note : {0}/20', virg(note))) + '</p>' +
      '<table class="pts-grille"><tr><th>UE</th><th>/20</th></tr>' + Object.entries(parUE).map(([u, r]) => '<tr><td>' + esc(u) + '</td><td>' + virg(sur20(r.pts, r.n)) + '</td></tr>').join('') + '</table>' +
      (sDone.mode !== 'entrainement' ? '<details open><summary>' + esc(tx('Correction')) + '</summary>' + sDone.liste.map((q, i) => '<section class="pts-prepa-bloc"><p><strong lang="fr">' + (i + 1) + '. ' + esc(q.q) + '</strong></p>' + correctionHtml(q, sDone.rep[i] || [], esc) + '</section>').join('') + '</details>' : '') +
      '<div class="actions serrees"><button class="moyen plein" data-a="sante-blanc">' + esc(tx('🩺 Concours blanc santé')) + '</button></div></main>');
  }
  function oral(v){
    const A = api(), esc = A.esc, k = v != null && v !== '' && ORAUX[+v] ? +v : Math.floor(Math.random() * ORAUX.length), [theme, sujet, att] = ORAUX[k];
    A.poser(A.barre('matiere') + '<main class="coin-anglais sante-blanc"><h2>' + esc(tx('🎤 Oraux du second groupe')) + '</h2><p class="petit">' + esc(theme) + ' · 10 min</p><p class="pts-question" lang="fr"><strong>' + esc(sujet) + '</strong></p>' +
      '<p class="gros-score" id="sante-chrono" aria-live="polite">⏱️ 10:00</p><details><summary>' + esc(tx('Ce que le jury attend :')) + '</summary><p lang="fr">' + esc(att) + '</p></details>' +
      '<div class="pts-grille-oral" lang="fr">' + GRILLE_ORAL.map((g, i) => '<label><input type="checkbox" id="so-' + i + '"> ' + esc(g) + '</label>').join('<br>') + '</div>' +
      (M.copieOuvrir ? '<div class="actions serrees"><button class="moyen" data-a="sante-oral-copie" data-v="' + k + '">🖊️ ' + esc(tx('🖊️ Écrire ma réponse et la faire évaluer').replace(/^\S+ /, '')) + '</button></div>' : '') +
      '<div class="actions serrees"><button class="moyen plein" data-a="sante-oral" data-v="' + ((k + 1) % ORAUX.length) + '">' + esc(tx('🎲 Un autre sujet')) + '</button><button class="moyen" data-a="sante-blanc">⬅️</button></div></main>');
    clearInterval(minuteur); const fin = Date.now() + 600000; minuteur = setInterval(() => { const el = document.getElementById('sante-chrono'); if(!el){ clearInterval(minuteur); return; } const r = Math.max(0, Math.round((fin - Date.now()) / 1000)); el.textContent = '⏱️ ' + Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0'); if(!r) clearInterval(minuteur); }, 1000);
  }
  function regles(){ const A = api(), esc = A.esc;
    A.poser(A.barre('matiere') + '<main class="coin-anglais sante-blanc pts-prepa"><h2>' + esc(tx('📘 Les règles : PASS, L.AS et licence portail santé')) + '</h2><div lang="fr">' + REGLES.map(([h, li]) => '<section class="pts-prepa-bloc"><h3>' + esc(h) + '</h3><ul>' + li.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></section>').join('') +
      '</div><div class="actions serrees"><button class="moyen" data-a="sante-blanc">⬅️</button></div></main>'); }
  function mesResultats(){ const A = api(), esc = A.esc, e = etat(), l = Object.entries(e.ue).filter(([, r]) => r.n).map(([u, r]) => [u, sur20(r.pts, r.n), r.n]).sort((a, b) => a[1] - b[1]);
    A.poser(A.barre('matiere') + '<main class="coin-anglais sante-blanc"><h2>' + esc(tx('📈 Mes résultats')) + '</h2>' + (l.length ? '<h3>' + esc(tx('À retravailler en priorité')) + '</h3><table class="pts-grille"><tr><th>UE</th><th>/20</th><th>QCM</th></tr>' + l.map(([u, n, k]) => '<tr><td>' + esc(u) + '</td><td>' + virg(n) + '</td><td>' + k + '</td></tr>').join('') + '</table>'
      + (e.hist.length ? '<p class="petit">' + e.hist.slice(-10).map(h => virg(h.n)).join(' · ') + '</p>' : '') : '<p>' + esc(tx('Pas encore de résultat : lance une épreuve.')) + '</p>') + '<div class="actions serrees"><button class="moyen" data-a="sante-blanc">⬅️</button></div></main>'); }

  M.cartes['matiere-ecran'].push(() => { const A = api(); if(A.etatMatieres().derniere !== 'medecine') return '';
    return '<div class="cartes-anglais">' + M.carte('sante-blanc', '', '🩺', A.esc(tx('🩺 Concours blanc santé')).replace(/^🩺 /, ''), A.esc(tx('QCM à réponses multiples notés comme en PASS, L.AS et licence portail santé, et oraux'))) + '</div>'; });
  Object.assign(M.actions, {
    'sante-blanc':() => { S = null; clearInterval(minuteur); accueil(); }, 'sante-ue':() => choixUE(), 'sante-qcm':v => lancer(v || 'entrainement'),
    'sante-coche':v => cocher(v), 'sante-valider':() => valider(), 'sante-oral':v => oral(v), 'sante-regles':() => regles(), 'sante-cours':v => cours(v), 'sante-resultats':() => mesResultats(),
    'sante-atlas':() => { try{ location.assign('anatomie-3d.html'); }catch(e){} },
    'sante-oral-copie':v => { const o = ORAUX[+v || 0]; if(!o || !M.copieOuvrir) return oral(v); return M.copieOuvrir({ key:'sante:oral:' + (+v || 0), sorte:'sante-oral', titre:'Études de santé — oral : ' + o[0], sujet:o[1], duree:10 }); }
  });
  window.AMI_CONCOURS_SANTE = { REGLES, ORAUX, GRILLE_ORAL, BAREME, points, sur20, lancer, etat:() => S };
})();
