// Ami des mots — v15.58 : 🔬 « Concours blanc PTS » et entraînement à l’entretien, dans la matière « Concours technicien de police scientifique ».
// Le concours blanc reprend la forme officielle de l’admissibilité (page du concours et arrêté du 26 juin 2020, vérifiés le 26/12/2026) :
//   • épreuve 1 — étude de texte (2 h 30, coefficient 2) : un texte original écrit ici, 8 questions de compréhension notées
//     sur 8 points, puis une composition rédigée et auto-évaluée avec la grille du correcteur (12 points) ;
//   • épreuve 2 — sciences (2 h, coefficient 3) : 20 questions de maths, biologie et chimie, tirées des banques et des exercices générés ;
//   • tests psychotechniques (non notés, transmis au jury) : 20 questions chronométrées ;
//   • note d’admissibilité = (texte × 2 + sciences × 3) / 5 ; une note inférieure à 5 sur 20 à une épreuve est éliminatoire.
// Entretien : présentation de 5 minutes chronométrée, questions du jury tirées au hasard avec les attendus, grille d’auto-évaluation.
// Aucun sujet d’annale n’est recopié ; tout reste sur l’appareil ; aucune IA.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.textes) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  if(!M.cartes['matiere-ecran']) M.cartes['matiere-ecran'] = [];
  M.textes({
    '🎓 Concours blanc PTS':['🎓 PTS mock exam', '🎓 Simulacro de oposición PTS', '🎓 PTS-Probeprüfung', '🎓 Concorso simulato PTS', '🎓 Simulado do concurso PTS'],
    'Étude de texte, sciences, tests psychotechniques et entretien, notés comme le vrai concours':['Text study, science, aptitude tests and interview, marked like the real exam', 'Estudio de texto, ciencias, tests psicotécnicos y entrevista, calificados como la oposición real', 'Textanalyse, Naturwissenschaften, Eignungstests und Gespräch, bewertet wie im echten Verfahren', 'Studio del testo, scienze, test psicoattitudinali e colloquio, valutati come il vero concorso', 'Estudo de texto, ciências, testes psicotécnicos e entrevista, avaliados como o concurso real'],
    'Comme le concours externe :':['Like the external exam:', 'Como la oposición externa:', 'Wie das externe Verfahren:', 'Come il concorso esterno:', 'Como o concurso externo:'],
    'Épreuve 1 — étude de texte (2 h 30, coefficient 2)':['Test 1 — text study (2 h 30, coefficient 2)', 'Prueba 1 — estudio de texto (2 h 30, coeficiente 2)', 'Prüfung 1 — Textanalyse (2 h 30, Koeffizient 2)', 'Prova 1 — studio del testo (2 h 30, coefficiente 2)', 'Prova 1 — estudo de texto (2 h 30, coeficiente 2)'],
    'Épreuve 2 — sciences (2 h, coefficient 3)':['Test 2 — science (2 h, coefficient 3)', 'Prueba 2 — ciencias (2 h, coeficiente 3)', 'Prüfung 2 — Naturwissenschaften (2 h, Koeffizient 3)', 'Prova 2 — scienze (2 h, coefficiente 3)', 'Prova 2 — ciências (2 h, coeficiente 3)'],
    'Tests psychotechniques (non notés, transmis au jury)':['Aptitude tests (not marked, passed on to the panel)', 'Tests psicotécnicos (sin nota, transmitidos al tribunal)', 'Eignungstests (nicht benotet, an die Kommission weitergegeben)', 'Test psicoattitudinali (non valutati, trasmessi alla commissione)', 'Testes psicotécnicos (sem nota, transmitidos ao júri)'],
    'Entretien avec le jury (25 minutes, coefficient 5)':['Interview with the panel (25 minutes, coefficient 5)', 'Entrevista con el tribunal (25 minutos, coeficiente 5)', 'Gespräch mit der Kommission (25 Minuten, Koeffizient 5)', 'Colloquio con la commissione (25 minuti, coefficiente 5)', 'Entrevista com o júri (25 minutos, coeficiente 5)'],
    'Note d’admissibilité = (texte × 2 + sciences × 3) / 5. Une note inférieure à 5 sur 20 à une épreuve est éliminatoire.':['Eligibility mark = (text × 2 + science × 3) / 5. A mark below 5 out of 20 in any test is eliminatory.', 'Nota de admisibilidad = (texto × 2 + ciencias × 3) / 5. Una nota inferior a 5 sobre 20 en una prueba es eliminatoria.', 'Zulassungsnote = (Text × 2 + Naturwissenschaften × 3) / 5. Unter 5 von 20 in einer Prüfung scheidet man aus.', 'Voto di ammissibilità = (testo × 2 + scienze × 3) / 5. Un voto inferiore a 5 su 20 in una prova è eliminatorio.', 'Nota de admissibilidade = (texto × 2 + ciências × 3) / 5. Uma nota inferior a 5 em 20 numa prova é eliminatória.'],
    '⏱️ Exposé ingénieur de 15 minutes':['⏱️ 15-minute engineer presentation', '⏱️ Exposición de ingeniero de 15 minutos', '⏱️ 15-minütiger Ingenieursvortrag', '⏱️ Esposizione da ingegnere di 15 minuti', '⏱️ Exposição de engenheiro de 15 minutos'],
    'Présente ton parcours, tes travaux et ta spécialité, puis ce que tu apporterais à un laboratoire de police scientifique.':['Present your background, your work and your speciality, then what you would bring to a forensic laboratory.', 'Presenta tu trayectoria, tus trabajos y tu especialidad, y lo que aportarías a un laboratorio de policía científica.', 'Stelle deinen Werdegang, deine Arbeiten und dein Fachgebiet vor und was du einem kriminaltechnischen Labor bringen würdest.', 'Presenta il tuo percorso, i tuoi lavori e la tua specialità, poi ciò che porteresti a un laboratorio di polizia scientifica.', 'Apresenta o teu percurso, os teus trabalhos e a tua especialidade, e o que trarias a um laboratório de polícia científica.'],
    '❓ Une question du jury ingénieur':['❓ A question from the engineer panel', '❓ Una pregunta del tribunal de ingeniero', '❓ Eine Frage der Ingenieurskommission', '❓ Una domanda della commissione ingegneri', '❓ Uma pergunta do júri de engenheiro'],
    'Réfléchis une minute, réponds à voix haute en trois minutes, puis compare avec les attendus.':['Think for one minute, answer aloud in three minutes, then compare with what is expected.', 'Piensa un minuto, responde en voz alta en tres minutos y compara con lo esperado.', 'Denke eine Minute nach, antworte drei Minuten laut und vergleiche mit den Erwartungen.', 'Rifletti un minuto, rispondi ad alta voce in tre minuti, poi confronta con le attese.', 'Pensa um minuto, responde em voz alta em três minutos e compara com o esperado.'],
    'Entretien ingénieur : 40 minutes, dont 15 d’exposé au plus':['Engineer interview: 40 minutes, including at most 15 of presentation', 'Entrevista de ingeniero: 40 minutos, con 15 de exposición como máximo', 'Ingenieursgespräch: 40 Minuten, davon höchstens 15 Vortrag', 'Colloquio da ingegnere: 40 minuti, di cui al massimo 15 di esposizione', 'Entrevista de engenheiro: 40 minutos, dos quais no máximo 15 de exposição'],
    '▶️ Commencer l’épreuve':['▶️ Start the test', '▶️ Empezar la prueba', '▶️ Prüfung beginnen', '▶️ Inizia la prova', '▶️ Começar a prova'],
    '📊 Mon bilan':['📊 My results', '📊 Mi balance', '📊 Meine Bilanz', '📊 Il mio bilancio', '📊 O meu balanço'],
    'Lis le texte attentivement, au moins deux fois, avant de répondre.':['Read the text carefully, at least twice, before answering.', 'Lee el texto con atención, al menos dos veces, antes de responder.', 'Lies den Text aufmerksam, mindestens zweimal, bevor du antwortest.', 'Leggi il testo con attenzione, almeno due volte, prima di rispondere.', 'Lê o texto com atenção, pelo menos duas vezes, antes de responder.'],
    '❓ Répondre aux questions sur le texte':['❓ Answer the questions on the text', '❓ Responder a las preguntas sobre el texto', '❓ Fragen zum Text beantworten', '❓ Rispondi alle domande sul testo', '❓ Responder às perguntas sobre o texto'],
    'Composition':['Essay', 'Redacción', 'Aufsatz', 'Composizione', 'Composição'],
    'Sujet :':['Topic:', 'Tema:', 'Thema:', 'Argomento:', 'Tema:'],
    'Rédige ta composition (au brouillon ou ici), puis évalue-la honnêtement avec la grille du correcteur.':['Write your essay (on paper or here), then mark it honestly with the examiner’s grid.', 'Redacta tu texto (en borrador o aquí) y evalúalo con honestidad con la plantilla del corrector.', 'Schreibe deinen Aufsatz (auf Papier oder hier) und bewerte ihn ehrlich mit dem Raster der Prüfer.', 'Scrivi la composizione (in brutta o qui), poi valutala con onestà con la griglia del correttore.', 'Redige a composição (em rascunho ou aqui) e avalia-a com honestidade com a grelha do corretor.'],
    'Ta composition reste sur cet appareil.':['Your essay stays on this device.', 'Tu redacción se queda en este dispositivo.', 'Dein Aufsatz bleibt auf diesem Gerät.', 'La tua composizione resta su questo dispositivo.', 'A tua composição fica neste dispositivo.'],
    '✅ Valider la grille':['✅ Confirm the grid', '✅ Validar la plantilla', '✅ Raster bestätigen', '✅ Conferma la griglia', '✅ Validar a grelha'],
    'Étude de texte : {0}/20 (compréhension {1}/8, composition {2}/12)':['Text study: {0}/20 (comprehension {1}/8, essay {2}/12)', 'Estudio de texto: {0}/20 (comprensión {1}/8, redacción {2}/12)', 'Textanalyse: {0}/20 (Verständnis {1}/8, Aufsatz {2}/12)', 'Studio del testo: {0}/20 (comprensione {1}/8, composizione {2}/12)', 'Estudo de texto: {0}/20 (compreensão {1}/8, composição {2}/12)'],
    'Sciences : {0}/20':['Science: {0}/20', 'Ciencias: {0}/20', 'Naturwissenschaften: {0}/20', 'Scienze: {0}/20', 'Ciências: {0}/20'],
    'Tests psychotechniques : {0} bonnes réponses sur {1} (non noté)':['Aptitude tests: {0} correct out of {1} (not marked)', 'Tests psicotécnicos: {0} aciertos de {1} (sin nota)', 'Eignungstests: {0} von {1} richtig (nicht benotet)', 'Test psicoattitudinali: {0} giuste su {1} (non valutato)', 'Testes psicotécnicos: {0} certas em {1} (sem nota)'],
    'Note d’admissibilité : {0}/20':['Eligibility mark: {0}/20', 'Nota de admisibilidad: {0}/20', 'Zulassungsnote: {0}/20', 'Voto di ammissibilità: {0}/20', 'Nota de admissibilidade: {0}/20'],
    '⚠️ Note éliminatoire (moins de 5/20) à une épreuve.':['⚠️ Eliminatory mark (below 5/20) in one test.', '⚠️ Nota eliminatoria (menos de 5/20) en una prueba.', '⚠️ Ausschließende Note (unter 5/20) in einer Prüfung.', '⚠️ Voto eliminatorio (meno di 5/20) in una prova.', '⚠️ Nota eliminatória (menos de 5/20) numa prova.'],
    'Fais les deux épreuves écrites pour obtenir ta note d’admissibilité.':['Take both written tests to get your eligibility mark.', 'Haz las dos pruebas escritas para obtener tu nota de admisibilidad.', 'Lege beide schriftlichen Prüfungen ab, um deine Zulassungsnote zu erhalten.', 'Fai le due prove scritte per ottenere il voto di ammissibilità.', 'Faz as duas provas escritas para obter a tua nota de admissibilidade.'],
    '🎤 S’entraîner à l’entretien':['🎤 Practise the interview', '🎤 Entrenar la entrevista', '🎤 Das Gespräch üben', '🎤 Allenarsi al colloquio', '🎤 Treinar a entrevista'],
    '⏱️ Présentation de 5 minutes':['⏱️ 5-minute presentation', '⏱️ Presentación de 5 minutos', '⏱️ 5-Minuten-Vorstellung', '⏱️ Presentazione di 5 minuti', '⏱️ Apresentação de 5 minutos'],
    'Présente-toi à voix haute : parcours, expériences, motivation pour la police scientifique, qualités, projet.':['Introduce yourself out loud: background, experience, motivation for forensic science, qualities, plans.', 'Preséntate en voz alta: trayectoria, experiencias, motivación por la policía científica, cualidades, proyecto.', 'Stell dich laut vor: Werdegang, Erfahrungen, Motivation für die Kriminaltechnik, Stärken, Ziele.', 'Presentati ad alta voce: percorso, esperienze, motivazione per la polizia scientifica, qualità, progetto.', 'Apresenta-te em voz alta: percurso, experiências, motivação pela polícia científica, qualidades, projeto.'],
    '❓ Une question du jury':['❓ A question from the panel', '❓ Una pregunta del tribunal', '❓ Eine Frage der Kommission', '❓ Una domanda della commissione', '❓ Uma pergunta do júri'],
    'Ce que le jury attend :':['What the panel expects:', 'Lo que espera el tribunal:', 'Was die Kommission erwartet:', 'Cosa si aspetta la commissione:', 'O que o júri espera:'],
    '🔁 Une autre question':['🔁 Another question', '🔁 Otra pregunta', '🔁 Noch eine Frage', '🔁 Un’altra domanda', '🔁 Outra pergunta'],
    'Ma grille d’entretien':['My interview grid', 'Mi plantilla de entrevista', 'Mein Gesprächsraster', 'La mia griglia del colloquio', 'A minha grelha de entrevista'],
    'Réfléchis une minute, réponds à voix haute en deux minutes, puis compare avec les attendus.':['Think for a minute, answer out loud in two minutes, then compare with what is expected.', 'Piensa un minuto, responde en voz alta en dos minutos y compara con lo esperado.', 'Denk eine Minute nach, antworte laut in zwei Minuten und vergleiche mit den Erwartungen.', 'Rifletti un minuto, rispondi ad alta voce in due minuti, poi confronta con le attese.', 'Pensa um minuto, responde em voz alta em dois minutos e compara com o esperado.'],
    '⏹️ Terminer':['⏹️ Finish', '⏹️ Terminar', '⏹️ Beenden', '⏹️ Termina', '⏹️ Terminar'],
    'Temps écoulé : conclus en une phrase.':['Time is up: conclude in one sentence.', 'Se acabó el tiempo: concluye en una frase.', 'Die Zeit ist um: Schließe mit einem Satz ab.', 'Tempo scaduto: concludi in una frase.', 'Acabou o tempo: conclui numa frase.'],
    'Contenu de préparation : il ne remplace pas les informations officielles du concours (dates, inscriptions).':['Practice content: it does not replace the official exam information (dates, registration).', 'Contenido de preparación: no sustituye la información oficial de la oposición (fechas, inscripciones).', 'Übungsinhalt: Er ersetzt nicht die offiziellen Informationen (Termine, Anmeldung).', 'Contenuto di preparazione: non sostituisce le informazioni ufficiali del concorso (date, iscrizioni).', 'Conteúdo de preparação: não substitui as informações oficiais do concurso (datas, inscrições).']
  });

  // ── Étude de texte : textes originaux, écrits pour ce module ──
  const TEXTES = [
    { titre:'La trace et le doute',
      texte:['Dans l’imaginaire collectif, la police scientifique ne se trompe jamais. Une goutte, une fibre, un cheveu suffiraient à désigner un coupable en quelques minutes, sous la lumière bleue d’un laboratoire. Cette image, entretenue par les fictions, rassure : elle promet une justice exacte, débarrassée des hésitations humaines.',
        'La réalité est plus exigeante. Une trace ne parle jamais seule. Elle dit qu’un contact a eu lieu, parfois avec qui, rarement quand et presque jamais pourquoi. Un profil génétique retrouvé sur une poignée de porte peut venir de l’auteur des faits, mais aussi d’un livreur passé la veille, ou d’une personne qui a simplement serré la main de l’occupant. La science établit des liens ; elle ne raconte pas une histoire à elle seule.',
        'C’est pourquoi les techniciens et les experts apprennent d’abord la prudence. Ils documentent chaque geste, conservent chaque échantillon, distinguent ce qu’ils observent de ce qu’ils interprètent. Cependant, cette prudence n’est pas de la faiblesse : elle fait la force de la preuve scientifique. Un résultat dont on connaît les limites peut être discuté, vérifié, confronté aux autres éléments du dossier.',
        'L’histoire judiciaire le rappelle régulièrement. Des affaires anciennes ont été relancées grâce à une nouvelle analyse, mais d’autres ont montré qu’un résultat mal interprété pouvait égarer une enquête pendant des années. Dans les deux cas, la leçon est la même : la valeur d’une trace dépend de la façon dont elle a été recueillie, conservée et expliquée, autant que de la puissance de l’appareil qui l’analyse.',
        'Finalement, la police scientifique ne remplace ni l’enquête ni le juge. Elle leur apporte des faits mesurés, à condition qu’on accepte d’entendre aussi ce qu’ils ne disent pas. Le doute, loin d’être l’ennemi de la vérité, en est souvent le meilleur gardien.'],
      sujet:'Selon vous, la science peut-elle à elle seule établir la vérité dans une enquête ? Vous répondrez dans une composition argumentée et illustrée d’exemples.',
      q:[
        ['Quelle est la thèse principale de ce texte ?', 'la preuve scientifique est précieuse à condition d’en reconnaître les limites', ['la police scientifique ne se trompe jamais', 'les fictions donnent une image exacte du métier', 'le doute empêche de rendre la justice']],
        ['Selon le texte, que permet d’établir une trace ?', 'qu’un contact a eu lieu, parfois avec qui, rarement quand', ['l’identité de l’auteur et le mobile des faits', 'l’heure exacte des faits', 'la culpabilité de la personne']],
        ['Quel exemple l’auteur utilise-t-il pour montrer qu’une trace peut tromper ?', 'un profil génétique sur une poignée de porte pouvant venir d’un livreur', ['une fibre retrouvée dans un véhicule volé', 'une vidéo de surveillance floue', 'une empreinte de chaussure dans la boue']],
        ['Quelle est la fonction du connecteur « Cependant » dans le troisième paragraphe ?', 'il introduit une opposition : la prudence n’est pas une faiblesse', ['il introduit une conséquence', 'il introduit un exemple', 'il introduit une conclusion']],
        ['Que reproche implicitement l’auteur aux fictions policières ?', 'elles donnent une image trop simple et trop certaine de la science', ['elles montrent trop de procédures', 'elles critiquent injustement les experts', 'elles parlent trop peu de génétique']],
        ['Que signifie l’expression « des faits mesurés » dans le dernier paragraphe ?', 'des faits établis avec précision et dans leurs limites', ['des faits mesurés avec une règle', 'des faits sans importance', 'des faits contestés par tous']],
        ['Pourquoi les experts distinguent-ils observation et interprétation, selon le texte ?', 'pour que leurs résultats puissent être discutés et vérifiés', ['pour aller plus vite', 'pour ne pas rédiger de rapport', 'parce que la loi interdit d’interpréter']],
        ['Quelle phrase résume le mieux la conclusion du texte ?', 'le doute est souvent le meilleur gardien de la vérité', ['la science remplace l’enquête', 'les juges doivent se passer des experts', 'les traces disent toujours pourquoi']]
      ] },
    { titre:'Nos vies laissent des traces',
      texte:['Chaque jour, sans y penser, nous semons des traces. Un téléphone enregistre nos déplacements, une carte de transport date nos trajets, une photographie garde en mémoire le lieu et l’heure où elle a été prise. Jamais une société n’avait produit autant d’informations sur la vie de ses membres.',
        'Pour les enquêteurs, cette abondance est une chance. Une affaire qui serait restée sans suite il y a trente ans peut aujourd’hui être éclairée par quelques données de connexion ou par une image de vidéoprotection. Les traces numériques complètent les traces matérielles et permettent parfois de confirmer, ou d’écarter, une hypothèse en quelques heures.',
        'Pourtant, cette richesse soulève une question délicate. Les données qui aident à retrouver un auteur racontent aussi la vie de milliers de personnes qui n’ont rien à se reprocher. C’est pourquoi la loi encadre strictement leur accès : il faut une réquisition, un cadre d’enquête précis, des durées de conservation limitées et le contrôle d’un magistrat.',
        'Le débat dépasse d’ailleurs le cadre de la police. Les entreprises collectent elles aussi d’immenses quantités de données, souvent avec l’accord distrait de leurs utilisateurs. Chacun peut se demander ce qu’il accepte de partager, avec qui, et pour combien de temps. La protection de la vie privée commence aussi par des gestes simples et par une meilleure connaissance de nos outils.',
        'Ainsi, l’enjeu n’est pas de choisir entre l’efficacité et la liberté, mais de les faire tenir ensemble. Une enquête qui respecte les règles produit des preuves plus solides ; une société qui protège la vie privée garde la confiance de ses citoyens. La technique avance vite ; le droit et l’éthique doivent avancer avec elle.'],
      sujet:'Les traces numériques sont-elles une menace pour nos libertés ou un progrès pour la sécurité ? Vous répondrez dans une composition argumentée et illustrée d’exemples.',
      q:[
        ['Quelle est l’idée principale du texte ?', 'il faut concilier l’efficacité des enquêtes et la protection de la vie privée', ['les traces numériques doivent être interdites', 'la vie privée n’existe plus', 'les enquêtes n’ont plus besoin de traces matérielles']],
        ['Selon le texte, pourquoi l’abondance de données est-elle une chance pour les enquêteurs ?', 'elle permet d’éclairer des affaires qui seraient restées sans suite', ['elle remplace le travail des juges', 'elle supprime toute erreur', 'elle rend les traces matérielles inutiles']],
        ['Quel est le rôle du connecteur « Pourtant » au début du troisième paragraphe ?', 'il introduit une nuance qui s’oppose à ce qui précède', ['il annonce un exemple', 'il introduit une cause', 'il résume le texte']],
        ['Quelles garanties la loi prévoit-elle, d’après le texte ?', 'une réquisition, un cadre d’enquête, des durées limitées et le contrôle d’un magistrat', ['l’accord écrit de chaque citoyen', 'la publication des données', 'l’interdiction de toute vidéoprotection']],
        ['Que signifie « faire tenir ensemble » l’efficacité et la liberté ?', 'les concilier sans sacrifier l’une à l’autre', ['choisir l’une contre l’autre', 'les confondre', 'les supprimer toutes les deux']],
        ['Quel argument l’auteur donne-t-il en faveur du respect des règles ?', 'une enquête qui respecte les règles produit des preuves plus solides', ['les règles ralentissent toujours les enquêtes', 'les règles ne concernent que les juges', 'les règles empêchent toute preuve numérique']],
        ['Quel type de texte est-ce principalement ?', 'un texte argumentatif', ['un récit de fiction', 'un mode d’emploi', 'un poème']],
        ['Quelle phrase pourrait servir de problématique à partir de ce texte ?', 'comment concilier sécurité et respect de la vie privée à l’ère numérique ?', ['combien de téléphones existe-t-il en France ?', 'qui a inventé la vidéoprotection ?', 'faut-il supprimer les cartes de transport ?']]
      ] }
  ];
  const GRILLE = [
    ['Introduction : amorce, présentation du sujet', 1], ['Problématique claire, posée sous forme de question', 2], ['Annonce du plan', 1],
    ['Plan en deux ou trois parties, avec une idée directrice par partie', 2], ['Arguments expliqués et exemples précis', 3],
    ['Conclusion : réponse à la problématique et ouverture', 1], ['Expression correcte : orthographe, syntaxe, registre', 2]
  ];
  M.textes({
    'Introduction : amorce, présentation du sujet':['Introduction: hook, presentation of the topic', 'Introducción: gancho, presentación del tema', 'Einleitung: Einstieg, Vorstellung des Themas', 'Introduzione: aggancio, presentazione dell’argomento', 'Introdução: abertura, apresentação do tema'],
    'Problématique claire, posée sous forme de question':['Clear central question', 'Problemática clara, en forma de pregunta', 'Klare Leitfrage', 'Problematica chiara, posta come domanda', 'Problemática clara, em forma de pergunta'],
    'Annonce du plan':['Outline announced', 'Anuncio del plan', 'Gliederung angekündigt', 'Annuncio del piano', 'Anúncio do plano'],
    'Plan en deux ou trois parties, avec une idée directrice par partie':['Two or three parts, one main idea each', 'Plan en dos o tres partes, una idea directriz por parte', 'Zwei oder drei Teile mit je einer Leitidee', 'Piano in due o tre parti, un’idea guida per parte', 'Plano em duas ou três partes, uma ideia diretriz por parte'],
    'Arguments expliqués et exemples précis':['Explained arguments and precise examples', 'Argumentos explicados y ejemplos precisos', 'Erklärte Argumente und genaue Beispiele', 'Argomenti spiegati ed esempi precisi', 'Argumentos explicados e exemplos precisos'],
    'Conclusion : réponse à la problématique et ouverture':['Conclusion: answer and opening', 'Conclusión: respuesta a la problemática y apertura', 'Schluss: Antwort und Ausblick', 'Conclusione: risposta e apertura', 'Conclusão: resposta à problemática e abertura'],
    'Expression correcte : orthographe, syntaxe, registre':['Correct writing: spelling, syntax, register', 'Expresión correcta: ortografía, sintaxis, registro', 'Korrekter Ausdruck: Rechtschreibung, Satzbau, Stil', 'Espressione corretta: ortografia, sintassi, registro', 'Expressão correta: ortografia, sintaxe, registo']
  });

  // ── Entretien : questions du jury et attendus ──
  const JURY = [
    ['Pourquoi voulez-vous devenir technicien de police technique et scientifique ?', 'Une motivation personnelle et concrète (expérience, rencontre, goût pour la méthode scientifique), reliée aux missions réelles : constatations, prélèvements, laboratoire.'],
    ['Quelles sont les missions d’un technicien PTS ?', 'Constatations et prélèvements sur les scènes, signalisation, alimentation des fichiers, analyses en laboratoire selon le poste, rédaction des comptes rendus.'],
    ['Comment est organisée la police scientifique en France ?', 'Le Service national de police scientifique, à Écully depuis 2021, cinq laboratoires (Lille, Lyon, Marseille, Paris, Toulouse), des services de proximité ; l’IRCGN côté gendarmerie.'],
    ['Vous arrivez sur une scène où un collègue a déjà touché des objets. Que faites-vous ?', 'Garder son calme, le noter dans le compte rendu, relever ses empreintes et son profil pour élimination, en informer l’enquêteur : la transparence protège la preuve.'],
    ['Que feriez-vous si un ami vous demandait des nouvelles d’une affaire dont parlent les médias ?', 'Refuser poliment : secret professionnel et discrétion. Rappeler que seul le parquet communique sur une enquête.'],
    ['Quelle différence faites-vous entre le FAED et le FNAEG ?', 'Le FAED pour les empreintes digitales et palmaires, le FNAEG pour les profils génétiques ; tous deux sous le contrôle d’un magistrat, avec des durées de conservation encadrées.'],
    ['Comment réagiriez-vous face à une scène particulièrement difficile ?', 'Reconnaître que c’est possible, s’appuyer sur la formation, l’équipe et le soutien psychologique proposé, rester professionnel et respectueux des victimes.'],
    ['Pourquoi ce métier plutôt que gardien de la paix ?', 'Un choix éclairé : l’attrait pour la science, la méthode et la preuve matérielle, sans dénigrer les autres métiers de la police.'],
    ['Quelles qualités pensez-vous apporter ?', 'Deux ou trois qualités utiles au métier (rigueur, calme, esprit d’équipe), chacune illustrée par un exemple vécu ; un point à améliorer, avec ce que vous faites pour progresser.'],
    ['Que pensez-vous de l’image de la police scientifique dans les séries ?', 'Elle suscite des vocations mais exagère la rapidité et la certitude des analyses ; le vrai travail est méthodique, documenté et prudent dans ses conclusions.'],
    ['Que faire si votre chef vous demande d’aller plus vite en sautant une étape de la procédure ?', 'Expliquer l’enjeu pour la preuve, proposer une solution pour gagner du temps sans sacrifier la qualité ; un ordre manifestement illégal ne s’exécute pas.'],
    ['Qu’est-ce que la chaîne de traçabilité ?', 'La possibilité de retracer chaque étape et chaque personne de la scène au tribunal : scellés numérotés, signés, procès-verbaux, ouvertures tracées.'],
    ['Pouvez-vous citer une technique de révélation des traces papillaires ?', 'Poudres ou cyanoacrylate sur les supports non poreux, DFO, indanedione ou ninhydrine sur le papier, révélateur physique sur un papier mouillé.'],
    ['Seriez-vous prêt à être muté loin de chez vous ?', 'Une réponse sincère et réfléchie : le concours est déconcentré, l’affectation dépend des postes ; montrer qu’on s’est renseigné.'],
    ['Parlez-nous d’une actualité récente liée à la sécurité ou à la justice.', 'Un fait choisi à l’avance, présenté objectivement, avec un lien vers le métier et une réflexion personnelle mesurée, sans prise de position politique.'],
    ['Que signifie pour vous l’impartialité ?', 'Traiter chaque personne et chaque trace de la même façon, chercher ce qui accuse comme ce qui disculpe, ne pas se laisser influencer par une hypothèse de départ.'],
    ['Comment gérez-vous une erreur que vous avez commise ?', 'La reconnaître, la signaler, en tirer une leçon ; en police scientifique, une erreur tracée se corrige, une erreur cachée détruit la confiance dans la preuve.'],
    ['Que savez-vous de la formation après le concours ?', 'Un socle initial de 10 semaines à l’École nationale de police scientifique d’Écully, un stage d’immersion de 2 semaines pour les externes, puis une professionnalisation selon le poste.']
  ];
  // v15.59 : entretien du concours externe d’ingénieur PTS (40 minutes, dont un exposé de 15 minutes au plus ; moins de 5/20 éliminatoire).
  const JURY_ING = [
    ['Présentez en deux minutes le travail scientifique dont vous êtes le plus fier.', 'Un exposé structuré : contexte, question posée, méthode, résultat, limites. Le jury vérifie la clarté, la rigueur et la capacité à vulgariser pour des magistrats.'],
    ['Comment validez-vous une nouvelle méthode d’analyse avant de l’utiliser en routine ?', 'Spécificité, sensibilité, limite de détection, justesse, fidélité et répétabilité, incertitude de mesure ; documentation écrite et accord avec les exigences de l’accréditation ISO 17025.'],
    ['Un technicien de votre équipe a commis une erreur sur un scellé. Que faites-vous ?', 'Mettre en sécurité le scellé et documenter, informer la hiérarchie et le magistrat si le résultat est touché, analyser la cause sans chercher un coupable, corriger la procédure et former.'],
    ['Comment expliquez-vous un rapport de vraisemblance à une cour d’assises ?', 'Des mots simples : le résultat est tant de fois plus probable si la trace vient de la personne que si elle vient d’une autre ; éviter le sophisme du procureur ; ne jamais conclure à la culpabilité.'],
    ['Un magistrat vous demande un résultat en urgence, mais la méthode demande deux jours. Que répondez-vous ?', 'Expliquer le délai et ses raisons, proposer un résultat d’orientation clairement présenté comme provisoire si c’est possible, ne jamais sacrifier la validité ; tracer l’échange.'],
    ['Pourquoi souhaitez-vous quitter la recherche ou le privé pour la police scientifique ?', 'Une motivation reliée au service public et à la justice, des compétences transférables précises, une connaissance réelle des missions et des contraintes (astreintes, témoignage au procès).'],
    ['Comment motivez-vous une équipe de techniciens confrontée à une charge de travail élevée ?', 'Fixer des priorités claires avec la hiérarchie, répartir selon les compétences, reconnaître le travail, protéger la qualité, écouter les difficultés, faire remonter les besoins en moyens.'],
    ['Quelle veille scientifique faites-vous dans votre spécialité ?', 'Des sources précises : revues scientifiques, réseaux européens des laboratoires forensiques, colloques ; savoir citer une évolution récente et son intérêt pour les enquêtes.'],
    ['Quelles limites voyez-vous à l’ADN de contact ?', 'Transferts secondaires, persistance variable, mélanges, quantités faibles : une trace ADN dit qui a pu laisser de l’ADN, pas comment ni quand ; l’interprétation se fait au niveau de l’activité.'],
    ['Comment garantissez-vous l’impartialité de votre laboratoire ?', 'Méthodes écrites, contrôles qualité, essais interlaboratoires, double lecture, information minimale sur le contexte pour limiter les biais, traçabilité complète des données.']
  ];
  const GRILLE_ORAL = ['J’ai tenu ma présentation en 5 minutes environ, sans lire.', 'Ma motivation est concrète et reliée aux missions réelles.', 'J’ai cité au moins un exemple vécu.', 'Je connais l’organisation (SNPS, laboratoires, IRCGN).', 'Mes réponses de mise en situation respectent la loi et la hiérarchie.', 'J’ai reconnu honnêtement ce que je ne savais pas.', 'Ton posé, phrases claires, regard vers le jury.'];

  const SCIENCES = ['pts-suites', 'pts-fonctions', 'pts-integrales', 'pts-stats', 'pts-cellule', 'pts-genetique', 'pts-heredite', 'pts-immunite', 'pts-matiere', 'pts-reactions', 'pts-organique', 'pts-analyses'];
  const virg = x => String(Math.round(x * 100) / 100).replace('.', ',');
  const etat = () => { const J = api().J(); return J.ptsBlanc || (J.ptsBlanc = { texte:null, comp:null, sciences:null, psycho:null, hist:[] }); };
  const melange = (t, r) => { t = t.slice(); for(let i = t.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };

  function sciencesListe(){
    const MT = window.MATIERES, out = [], vus = new Set(); let g = Math.floor(Math.random() * 1e9);
    for(let tour = 0; out.length < 20 && tour < 6; tour++) for(const id of melange(SCIENCES, Math.random)){
      if(out.length >= 20) break; const s = MT.serie('police-scientifique', id, 'Tle', 1, g++, 'doux');
      for(const q of s) if(!vus.has(q.enonce)){ vus.add(q.enonce); out.push(q); } }
    return out.slice(0, 20);
  }
  function psychoListe(){
    const MT = window.MATIERES, out = MT.serie('police-scientifique', 'pts-psychotechniques', 'Tle', 12, Math.floor(Math.random() * 1e9), 'doux');
    const r = Math.random, f = x => String(x);
    while(out.length < 20){ const t = Math.floor(r() * 3); let s, b, faux, regle;
      if(t === 0){ const a = 1 + Math.floor(r() * 9), d = 2 + Math.floor(r() * 8); s = [0, 1, 2, 3].map(k => a + k * d); b = a + 4 * d; faux = [b + 1, b - d, b + d]; regle = 'On ajoute ' + d + ' à chaque fois.'; }
      else if(t === 1){ const a = 1 + Math.floor(r() * 4), q = 2 + Math.floor(r() * 2); s = [0, 1, 2, 3].map(k => a * q ** k); b = a * q ** 4; faux = [b + a, a * q ** 3 + q, b * q]; regle = 'On multiplie par ' + q + ' à chaque fois.'; }
      else { const a = 2 + Math.floor(r() * 6); s = [0, 1, 2, 3].map(k => (a + k) ** 2); b = (a + 4) ** 2; faux = [b - 1, (a + 3) ** 2 + 2, b + 2 * (a + 4)]; regle = 'Ce sont les carrés de ' + a + ', ' + (a + 1) + ', ' + (a + 2) + '…'; }
      const fx = [...new Set(faux.filter(x => x !== b))].slice(0, 3); if(fx.length < 3) continue;
      out.push({ id:'pts-psy-gen:' + s.join(','), chap:'pts-psychotechniques', matiere:'police-scientifique', lang:'fr', consigne:'🧩 ' + tx('Tests psychotechniques (non notés, transmis au jury)'), enonce:'Quel nombre complète la suite ' + s.join(' ; ') + ' ; … ?', bon:f(b), faux:fx.map(x => ({ en:f(x), vanne:regle })), regle }); }
    return out.slice(0, 20);
  }

  function accueil(){
    const A = api(), esc = A.esc, e = etat();
    const note = e.texte != null && e.sciences != null ? (e.texte * 2 + e.sciences * 3) / 5 : null, elim = note != null && (e.texte < 5 || e.sciences < 5);
    A.poser(A.barre('matiere') + '<main class="coin-anglais coin-maths pts-blanc"><h2>' + esc(tx('🎓 Concours blanc PTS')) + '</h2>' +
      '<p>' + esc(tx('Comme le concours externe :')) + '</p><ul>' +
      ['Épreuve 1 — étude de texte (2 h 30, coefficient 2)', 'Épreuve 2 — sciences (2 h, coefficient 3)', 'Tests psychotechniques (non notés, transmis au jury)', 'Entretien avec le jury (25 minutes, coefficient 5)'].map(t => '<li>' + esc(tx(t)) + '</li>').join('') + '</ul>' +
      '<p class="petit">' + esc(tx('Note d’admissibilité = (texte × 2 + sciences × 3) / 5. Une note inférieure à 5 sur 20 à une épreuve est éliminatoire.')) + '</p>' +
      '<div class="cartes-anglais">' +
        M.carte('pts-blanc-texte', '', '📄', esc(tx('Épreuve 1 — étude de texte (2 h 30, coefficient 2)')), e.texte != null ? esc(tx('Étude de texte : {0}/20 (compréhension {1}/8, composition {2}/12)', virg(e.texte), virg(e.compr || 0), virg(e.comp || 0))) : '') +
        M.carte('pts-blanc-sciences', '', '🔬', esc(tx('Épreuve 2 — sciences (2 h, coefficient 3)')), e.sciences != null ? esc(tx('Sciences : {0}/20', virg(e.sciences))) : '') +
        M.carte('pts-blanc-psycho', '', '🧩', esc(tx('Tests psychotechniques (non notés, transmis au jury)')), e.psycho ? esc(tx('Tests psychotechniques : {0} bonnes réponses sur {1} (non noté)', e.psycho[0], e.psycho[1])) : '') +
        M.carte('pts-entretien', '', '🎤', esc(tx('🎤 S’entraîner à l’entretien').replace(/^\S+ /, '')), esc(tx('Entretien avec le jury (25 minutes, coefficient 5)'))) +
        M.carte('pts-scene', '', '🚨', esc(tx('🚨 Scènes d’infraction pas à pas').replace(/^\S+ /, '')), esc(tx('Choisis le bon geste à chaque étape, de l’arrivée jusqu’au scellé'))) +
      '</div>' +
      '<section class="pts-bilan"><h3>' + esc(tx('📊 Mon bilan')) + '</h3><p>' + (note != null ? '<strong>' + esc(tx('Note d’admissibilité : {0}/20', virg(note))) + '</strong>' + (elim ? '<br>' + esc(tx('⚠️ Note éliminatoire (moins de 5/20) à une épreuve.')) : '') : esc(tx('Fais les deux épreuves écrites pour obtenir ta note d’admissibilité.'))) + '</p></section>' +
      '<p class="petit">' + esc(tx('Contenu de préparation : il ne remplace pas les informations officielles du concours (dates, inscriptions).')) + '</p></main>');
  }

  function texte(v){
    const A = api(), esc = A.esc, e = etat(), k = v != null && TEXTES[+v] ? +v : Math.floor(Math.random() * TEXTES.length), T = TEXTES[k]; e.texteChoisi = k; A.garder();
    A.poser(A.barre('matiere') + '<main class="coin-anglais pts-blanc pts-texte"><h2>📄 ' + esc(T.titre) + '</h2><p class="petit">' + esc(tx('Lis le texte attentivement, au moins deux fois, avant de répondre.')) + '</p>' +
      '<article class="pts-texte-corps" lang="fr">' + T.texte.map(p => '<p>' + esc(p) + '</p>').join('') + '</article>' +
      '<div class="actions serrees"><button class="moyen plein" data-a="pts-blanc-texte-q" data-v="' + k + '">' + esc(tx('❓ Répondre aux questions sur le texte')) + '</button></div></main>');
  }
  function texteQuestions(k){
    const A = api(), T = TEXTES[k] || TEXTES[0];
    const liste = T.q.map(([q, b, f], i) => ({ id:'pts-texte:' + k + ':' + i, chap:'pts-texte', matiere:'police-scientifique', lang:'fr', consigne:'📄 ' + T.titre, enonce:q, bon:b, faux:f.map(x => ({ en:x, vanne:'' })), regle:'', contexte:T.texte.join('\n\n') }));
    A.questionsGo(liste, { titre:tx('Épreuve 1 — étude de texte (2 h 30, coefficient 2)'), retour:'pts-blanc', sansVanne:true, examen:true, fin:z => { const e = etat(); e.compr = z.bonnes; A.garder(); composition(k); } });
  }
  function composition(k){
    const A = api(), esc = A.esc, T = TEXTES[k] || TEXTES[0], e = etat();
    A.poser(A.barre('matiere') + '<main class="coin-anglais pts-blanc pts-compo"><h2>✍️ ' + esc(tx('Composition')) + '</h2><p><strong>' + esc(tx('Sujet :')) + '</strong> ' + esc(T.sujet) + '</p>' +
      '<p class="petit">' + esc(tx('Rédige ta composition (au brouillon ou ici), puis évalue-la honnêtement avec la grille du correcteur.')) + '</p>' +
      '<textarea id="pts-compo" rows="10" lang="fr" spellcheck="true" aria-label="' + esc(tx('Composition')) + '">' + esc(e.brouillon || '') + '</textarea><p class="petit">' + esc(tx('Ta composition reste sur cet appareil.')) + '</p>' +
      '<fieldset class="pts-grille">' + GRILLE.map(([c, p], i) => '<label><input type="checkbox" data-g="' + i + '" data-p="' + p + '"> ' + esc(tx(c)) + ' (' + p + ' pt' + (p > 1 ? 's' : '') + ')</label>').join('') + '</fieldset>' +
      '<div class="actions serrees"><button class="moyen plein" data-a="pts-blanc-grille">' + esc(tx('✅ Valider la grille')) + '</button></div></main>');
  }
  function grille(){
    const A = api(), e = etat(), d = document, ta = d.getElementById('pts-compo'); if(ta) e.brouillon = ta.value.slice(0, 20000);
    let pts = 0; d.querySelectorAll('.pts-grille input:checked').forEach(c => { pts += +c.dataset.p || 0; });
    e.comp = Math.min(12, pts); e.texte = Math.min(20, (e.compr || 0) + e.comp); e.hist.push({ t:'texte', n:e.texte, d:Date.now() }); e.hist = e.hist.slice(-30); A.garder(); accueil();
  }
  function sciences(){
    const A = api(), l = sciencesListe(); if(!l.length) return accueil();
    A.questionsGo(l, { titre:tx('Épreuve 2 — sciences (2 h, coefficient 3)'), retour:'pts-blanc', sansVanne:true, examen:true, finA:Date.now() + 120 * 60000,
      fin:z => { const e = etat(); e.sciences = Math.round(20 * z.bonnes / Math.max(1, l.length) * 100) / 100; e.hist.push({ t:'sciences', n:e.sciences, d:Date.now() }); e.hist = e.hist.slice(-30); A.garder(); accueil(); } });
  }
  function psycho(){
    const A = api(), l = psychoListe();
    A.questionsGo(l, { titre:tx('Tests psychotechniques (non notés, transmis au jury)'), retour:'pts-blanc', sansVanne:true, examen:true, finA:Date.now() + 20 * 60000,
      fin:z => { const e = etat(); e.psycho = [z.bonnes, l.length]; A.garder(); accueil(); } });
  }


  // ── v15.58 : scènes d’infraction pas à pas (mode entraînement, avec explications) ──
  M.textes({
    '🚨 Scènes d’infraction pas à pas':['🚨 Crime scenes step by step', '🚨 Escenas del delito paso a paso', '🚨 Tatorte Schritt für Schritt', '🚨 Scene del reato passo dopo passo', '🚨 Locais do crime passo a passo'],
    'Choisis le bon geste à chaque étape, de l’arrivée jusqu’au scellé':['Choose the right action at each step, from arrival to sealing', 'Elige el gesto correcto en cada etapa, de la llegada al precinto', 'Wähle in jedem Schritt die richtige Handlung, von der Ankunft bis zur Versiegelung', 'Scegli il gesto giusto a ogni tappa, dall’arrivo al reperto sigillato', 'Escolhe o gesto certo em cada etapa, da chegada ao selo'],
    'Scène réussie à {0} % : {1} bons gestes sur {2}.':['Scene completed at {0}%: {1} right actions out of {2}.', 'Escena superada al {0} %: {1} gestos correctos de {2}.', 'Tatort zu {0} % gelöst: {1} von {2} Handlungen richtig.', 'Scena riuscita al {0} %: {1} gesti giusti su {2}.', 'Cena concluída a {0} %: {1} gestos certos em {2}.']
  });
  const SCENES = [
    { titre:'Cambriolage d’un appartement', intro:'Un appartement a été cambriolé pendant la journée. La porte d’entrée a été forcée, les tiroirs de la chambre sont renversés. La victime attend sur le palier.', etapes:[
      ['Tu arrives sur les lieux. Quel est ton premier geste ?', 'faire le point avec la victime et l’enquêteur sur ce qui a été touché, puis délimiter la zone', ['entrer directement dans la chambre pour voir les tiroirs', 'commencer par relever les empreintes sur la sonnette', 'demander à la victime de ranger pour faire l’inventaire'], 'Avant tout, on recueille ce qui a été touché et par qui, et on protège les lieux : la victime et les premiers intervenants ont pu laisser des traces.'],
      ['Comment entres-tu dans l’appartement ?', 'en tenue de protection, par un cheminement unique défini à l’avance', ['en chaussures de ville, en suivant le même chemin que le cambrioleur', 'par le chemin le plus court vers la chambre', 'avec la victime, pour qu’elle montre les objets volés'], 'Tenue complète et cheminement unique limitent les traces apportées ou écrasées, en évitant le trajet probable de l’auteur.'],
      ['La porte d’entrée porte des marques de pesée. Que fais-tu ?', 'je photographie à l’échelle, puis je moule la trace d’outil au silicone', ['j’essaie un tournevis dans la marque pour vérifier la largeur', 'je la mesure à la règle et je ne la photographie pas', 'je la poudre à la poudre noire pour la rendre visible'], 'Une trace d’outil se photographie puis se moule : jamais d’essai dans la trace, qui détruirait les stries comparables à un outil saisi.'],
      ['Sur la vitre de la fenêtre de la chambre, tu cherches des traces papillaires. Quelle technique choisis-tu ?', 'une poudre adaptée au support, après examen optique', ['de la ninhydrine pulvérisée sur la vitre', 'un écouvillon humide passé sur toute la vitre', 'un révélateur physique pour papier mouillé'], 'Sur une surface lisse non poreuse comme le verre, on emploie une poudre (ou le cyanoacrylate pour un objet transportable), après examen optique.'],
      ['Tu trouves une canette entamée qui n’appartient pas à la victime. Que fais-tu ?', 'je la photographie en place puis j’écouvillonne le goulot avant de la conditionner', ['je la jette, elle n’a rien à voir avec les faits', 'je la passe immédiatement à la poudre sur toute sa surface', 'je la mets dans un sac plastique fermé encore humide'], 'Le goulot peut porter de la salive : photo, écouvillonnage, séchage puis emballage papier ; on préserve aussi les traces papillaires.'],
      ['Comment conditionnes-tu l’écouvillon et la canette ?', 'séparément, après séchage, dans des emballages papier numérotés et signés', ['ensemble dans le même sachet pour ne rien perdre', 'dans un tube plastique fermé immédiatement', 'dans ma poche jusqu’au retour au service'], 'Un élément par emballage, séché, en papier, numéroté et signé : on évite contaminations, moisissures et confusions.'],
      ['Avant de partir, que dois-tu encore faire ?', 'relever les empreintes d’élimination de la victime et rédiger le compte rendu de constatations', ['dire à la victime qui est probablement le coupable', 'laisser les scellés à la victime jusqu’au lendemain', 'effacer la poudre sans noter les zones traitées'], 'Les empreintes d’élimination permettent d’écarter les traces de la victime ; le compte rendu décrit lieux, traces, méthodes et prélèvements.']
    ] },
    { titre:'Véhicule volé retrouvé', intro:'Un véhicule volé il y a trois jours est retrouvé stationné dans une rue. Il a été utilisé pour un cambriolage. Le véhicule est fermé, rien ne semble cassé à l’intérieur.', etapes:[
      ['Le véhicule est retrouvé dans la rue. Que privilégies-tu ?', 'le faire enlever par dépanneuse, sans y entrer, pour l’examiner à l’abri', ['l’ouvrir et le conduire jusqu’au service', 'le laisser sur place et revenir le lendemain', 'demander au propriétaire de le récupérer'], 'Un examen à l’abri, sans conduire le véhicule, préserve les traces et évite d’ajouter les siennes sur le volant et les commandes.'],
      ['Où cherches-tu en priorité des traces papillaires ?', 'sur le rétroviseur intérieur, les poignées et les commandes manipulées par le conducteur', ['sur le toit du véhicule uniquement', 'sur les pneus', 'sous le moteur'], 'Le conducteur règle le rétroviseur, saisit poignées et commandes : ce sont des zones de contact probables.'],
      ['Le siège conducteur est réglé très en arrière alors que le propriétaire est petit. Qu’en fais-tu ?', 'je le photographie et je le note, c’est une information utile sur le dernier conducteur', ['je le remets en place pour que le propriétaire soit content', 'je l’ignore, ce n’est pas une trace', 'je le règle à ma taille pour examiner plus facilement'], 'La position du siège est une constatation : on la documente avant toute manipulation, elle peut renseigner sur la taille du conducteur.'],
      ['Un mégot est trouvé dans le cendrier. Que fais-tu ?', 'je le prélève à la pince, sans le toucher, et je le conditionne seul dans un emballage papier', ['je le laisse, un mégot n’intéresse pas l’enquête', 'je le mets avec les autres déchets du véhicule', 'je le saisis à mains nues pour aller plus vite'], 'Le filtre peut porter de la salive : pince, gants changés, emballage individuel en papier, puis analyse génétique.'],
      ['Comment rechercher des traces sur le volant gainé de cuir ?', 'par une technique adaptée au support, ou par écouvillonnage pour l’ADN de contact', ['avec de la ninhydrine pour papier', 'en le lavant pour enlever la saleté', 'en le photographiant seulement'], 'Le volant est très manipulé : selon le matériau, on cherche des traces papillaires ou on écouvillonne pour l’ADN de contact.'],
      ['Le propriétaire et son épouse ont conduit le véhicule. Que fais-tu ?', 'je relève leurs empreintes et leurs profils d’élimination', ['je les considère comme suspects', 'je ne relève rien, ils sont propriétaires', 'je leur demande de nettoyer le véhicule'], 'Les traces des utilisateurs habituels sont attendues : les éliminer permet d’isoler celles du voleur.'],
      ['Quel document accompagne les scellés envoyés au laboratoire ?', 'une réquisition précisant les analyses demandées', ['une copie de la carte grise uniquement', 'le procès-verbal d’audition du propriétaire', 'aucun document, les scellés suffisent'], 'Le laboratoire agit sur réquisition : le document précise les questions posées et accompagne des scellés identifiés.']
    ] },
    { titre:'Incendie dans un local poubelles', intro:'Un feu s’est déclaré la nuit dans le local poubelles d’un immeuble. Les pompiers l’ont éteint. Une odeur de carburant est signalée.', etapes:[
      ['Quand peux-tu entrer dans le local ?', 'quand les pompiers ont sécurisé les lieux et donné leur accord', ['dès ton arrivée, même si des fumées persistent', 'jamais, un incendie ne se traite pas', 'après avoir ventilé moi-même en ouvrant tout'], 'La sécurité d’abord : les pompiers sécurisent ; on évite ensuite de modifier les lieux.'],
      ['Que cherches-tu en priorité ?', 'le point de départ du feu et d’éventuels accélérants', ['le nombre de poubelles', 'la couleur des murs avant l’incendie', 'les objets de valeur à restituer'], 'Le foyer initial et la présence d’un accélérant orientent vers un feu accidentel ou volontaire.'],
      ['Comment conditionnes-tu les débris prélevés au foyer ?', 'dans un récipient hermétique, comme une boîte métallique', ['dans un sac en papier', 'dans un carton ouvert', 'à l’air libre pour qu’ils sèchent'], 'Les composés d’un accélérant sont volatils : seul un contenant hermétique les conserve jusqu’à l’analyse.'],
      ['Pourquoi prélèves-tu aussi des débris loin du foyer ?', 'pour avoir un échantillon de comparaison sans accélérant', ['pour remplir le récipient', 'parce que le foyer est toujours mal situé', 'pour les rendre au syndic'], 'Un échantillon témoin permet de savoir si un composé détecté au foyer était déjà présent dans les matériaux.'],
      ['Quelle analyse le laboratoire réalisera-t-il sur les débris ?', 'une chromatographie en phase gazeuse couplée à la spectrométrie de masse', ['une analyse ADN des cendres', 'une recherche de traces papillaires sur la suie', 'une datation au carbone 14'], 'La GC-MS sépare et identifie les composés volatils et permet de reconnaître un accélérant comme l’essence.'],
      ['Une caméra de l’immeuble filme l’entrée du local. Que fais-tu ?', 'je fais extraire les images rapidement en notant le décalage d’horloge', ['j’attends la fin de l’enquête pour les demander', 'je filme l’écran avec mon téléphone personnel', 'je laisse le syndic les supprimer'], 'Les enregistrements s’effacent souvent en quelques jours ; l’heure du système peut être décalée : on la compare à l’heure réelle.'],
      ['Que rédiges-tu à la fin ?', 'un compte rendu décrivant les lieux, les traces, les prélèvements et les méthodes', ['un avis sur l’identité de l’auteur', 'un message aux habitants', 'un rapport d’assurance'], 'Le compte rendu reste factuel : il décrit ce qui a été constaté et fait, sans désigner d’auteur.']
    ] },
    { titre:'Faux document présenté à un guichet', intro:'Un agent de guichet signale une carte d’identité suspecte présentée pour ouvrir un compte. La personne a laissé la carte et un téléphone allumé sur le comptoir en partant.', etapes:[
      ['Comment saisis-tu la carte d’identité ?', 'avec des gants, par la tranche, et je la place seule dans un emballage', ['à mains nues pour l’examiner tout de suite', 'en la glissant dans mon portefeuille', 'avec le téléphone dans le même sachet'], 'La carte peut porter des traces papillaires et de l’ADN : gants, prise par la tranche, emballage individuel.'],
      ['Quel examen simple oriente sur l’authenticité ?', 'vérifier les sécurités : filigrane, hologramme, encres visibles aux UV', ['comparer la photo avec la personne d’après la mémoire de l’agent', 'goûter l’encre', 'mesurer seulement l’épaisseur à l’œil'], 'Les sécurités d’impression sont difficiles à imiter : leur absence ou leur imitation imparfaite oriente vers un faux.'],
      ['La photo semble décollée sur un bord. De quoi s’agit-il probablement ?', 'd’une falsification par substitution de photo', ['d’une contrefaçon complète du document', 'd’un document parfaitement authentique', 'd’une usure normale sans intérêt'], 'Modifier un vrai document, ici en changeant la photo, est une falsification ; un faux fabriqué de toutes pièces est une contrefaçon.'],
      ['Le téléphone laissé sur le comptoir est allumé. Que fais-tu ?', 'je photographie l’écran, je l’isole des réseaux et je le confie au service spécialisé', ['je fais défiler les messages pour trouver le nom', 'je l’éteins et le rallume pour voir s’il est verrouillé', 'je le rends à l’agent de guichet'], 'On documente l’état, on isole l’appareil pour éviter un effacement à distance, et on confie l’extraction aux spécialistes.'],
      ['Quelle lumière fait ressortir un grattage sur la date de validité ?', 'une lumière rasante', ['une lumière éteinte', 'la lumière du plafond seule', 'une lampe de bureau posée face au document'], 'La lumière rasante révèle les reliefs et les fibres arrachées d’un papier gratté.'],
      ['L’agent a manipulé la carte. Que fais-tu ?', 'je relève ses empreintes d’élimination et je le note', ['je ne note rien pour ne pas l’embêter', 'je le désigne comme suspect', 'j’efface ses traces avec un chiffon'], 'L’agent a forcément laissé des traces : les éliminer permet d’isoler celles de la personne recherchée.'],
      ['Comment conclus-tu ta mission ?', 'en plaçant chaque objet sous scellé avec un procès-verbal et une réquisition pour le laboratoire', ['en gardant la carte au service sans scellé', 'en envoyant la carte par courrier simple au laboratoire', 'en rendant le téléphone au propriétaire s’il revient'], 'Scellés, procès-verbal et réquisition garantissent la traçabilité jusqu’aux analyses et au tribunal.']
    ] }
  ];
  function scene(v){
    const A = api(), k = v != null && SCENES[+v] ? +v : Math.floor(Math.random() * SCENES.length), S = SCENES[k];
    const liste = S.etapes.map(([q, b, f, r], i) => ({ id:'pts-scene:' + k + ':' + i, chap:'pts-scene', matiere:'police-scientifique', lang:'fr', consigne:'🚨 ' + S.titre + ' — ' + (i + 1) + '/' + S.etapes.length, contexte:S.intro, enonce:q, bon:b, faux:f.map(x => ({ en:x, vanne:r })), regle:r }));
    A.questionsGo(liste, { titre:'🚨 ' + S.titre, retour:'pts-blanc', fin:z => { const e = etat(), pc = Math.round(100 * z.bonnes / liste.length); (e.scenes = e.scenes || {})[k] = Math.max(pc, (e.scenes || {})[k] || 0); A.garder();
      const esc = A.esc; A.poser(A.barre('matiere') + '<main class="centre trimestre-fin pts-blanc"><h2>🚨 ' + esc(S.titre) + '</h2><p class="gros-score">' + esc(tx('Scène réussie à {0} % : {1} bons gestes sur {2}.', pc, z.bonnes, liste.length)) + '</p>' +
        '<div class="actions serrees"><button class="moyen plein" data-a="pts-scene" data-v="' + ((k + 1) % SCENES.length) + '">' + esc(tx('🚨 Scènes d’infraction pas à pas')) + '</button><button class="moyen" data-a="pts-blanc">' + esc(tx('🎓 Concours blanc PTS')) + '</button></div></main>'); } });
  }
  let minuteur = null, finOral = 0;
  function tic(){ const el = document.getElementById('pts-chrono'); if(!el){ clearInterval(minuteur); minuteur = null; return; }
    const s = Math.max(0, Math.ceil((finOral - Date.now()) / 1000)); el.textContent = '⏱️ ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    if(!s){ el.textContent = tx('Temps écoulé : conclus en une phrase.'); clearInterval(minuteur); minuteur = null; } }
  function entretien(mode){
    const A = api(), esc = A.esc;
    let corps = '';
    if(mode === 'presentation'){ finOral = Date.now() + 5 * 60000; corps = '<h3>' + esc(tx('⏱️ Présentation de 5 minutes')) + '</h3><p>' + esc(tx('Présente-toi à voix haute : parcours, expériences, motivation pour la police scientifique, qualités, projet.')) + '</p><p class="gros-score" id="pts-chrono" aria-live="polite">⏱️ 5:00</p>'; }
    else if(mode === 'ing-presentation'){ finOral = Date.now() + 15 * 60000; corps = '<h3>' + esc(tx('⏱️ Exposé ingénieur de 15 minutes')) + '</h3><p>' + esc(tx('Présente ton parcours, tes travaux et ta spécialité, puis ce que tu apporterais à un laboratoire de police scientifique.')) + '</p><p class="gros-score" id="pts-chrono" aria-live="polite">⏱️ 15:00</p>'; }
    else if(mode === 'ing-question'){ const [q, att] = JURY_ING[Math.floor(Math.random() * JURY_ING.length)]; finOral = Date.now() + 4 * 60000;
      corps = '<h3>' + esc(tx('❓ Une question du jury ingénieur')) + '</h3><p class="pts-question" lang="fr"><strong>' + esc(q) + '</strong></p><p class="petit">' + esc(tx('Réfléchis une minute, réponds à voix haute en trois minutes, puis compare avec les attendus.')) + '</p><p class="gros-score" id="pts-chrono" aria-live="polite">⏱️ 4:00</p>' +
        '<details><summary>' + esc(tx('Ce que le jury attend :')) + '</summary><p lang="fr">' + esc(att) + '</p></details>'; }
    else if(mode === 'question'){ const [q, att] = JURY[Math.floor(Math.random() * JURY.length)]; finOral = Date.now() + 3 * 60000;
      corps = '<h3>' + esc(tx('❓ Une question du jury')) + '</h3><p class="pts-question" lang="fr"><strong>' + esc(q) + '</strong></p><p class="petit">' + esc(tx('Réfléchis une minute, réponds à voix haute en deux minutes, puis compare avec les attendus.')) + '</p><p class="gros-score" id="pts-chrono" aria-live="polite">⏱️ 3:00</p>' +
        '<details><summary>' + esc(tx('Ce que le jury attend :')) + '</summary><p lang="fr">' + esc(att) + '</p></details>'; }
    A.poser(A.barre('matiere') + '<main class="coin-anglais pts-blanc pts-oral"><h2>' + esc(tx('🎤 S’entraîner à l’entretien')) + '</h2>' + corps +
      '<div class="cartes-anglais">' + M.carte('pts-entretien', 'presentation', '⏱️', esc(tx('⏱️ Présentation de 5 minutes')), '') + M.carte('pts-entretien', 'question', '❓', esc(mode === 'question' ? tx('🔁 Une autre question') : tx('❓ Une question du jury')), '') + M.carte('pts-entretien', 'ing-presentation', '🎓', esc(tx('⏱️ Exposé ingénieur de 15 minutes')), esc(tx('Entretien ingénieur : 40 minutes, dont 15 d’exposé au plus'))) + M.carte('pts-entretien', 'ing-question', '🧑‍🔬', esc(tx('❓ Une question du jury ingénieur')), '') + '</div>' +
      '<section><h3>' + esc(tx('Ma grille d’entretien')) + '</h3><ul class="pts-grille-oral" lang="fr">' + GRILLE_ORAL.map(g => '<li><label><input type="checkbox"> ' + esc(g) + '</label></li>').join('') + '</ul></section>' +
      '<div class="actions serrees"><button class="moyen" data-a="pts-blanc">' + esc(tx('⏹️ Terminer')) + '</button></div></main>');
    if(minuteur){ clearInterval(minuteur); minuteur = null; }
    if(['presentation', 'question', 'ing-presentation', 'ing-question'].includes(mode)) minuteur = setInterval(tic, 1000);
  }

  M.cartes['matiere-ecran'].push(() => { const A = api(); if(A.etatMatieres().derniere !== 'police-scientifique') return '';
    return '<div class="cartes-anglais">' + M.carte('pts-blanc', '', '🎓', A.esc(tx('🎓 Concours blanc PTS')).replace(/^🎓 /, ''), A.esc(tx('Étude de texte, sciences, tests psychotechniques et entretien, notés comme le vrai concours'))) + '</div>'; });
  Object.assign(M.actions, {
    'pts-blanc':() => accueil(),
    'pts-blanc-texte':v => texte(v),
    'pts-blanc-texte-q':v => texteQuestions(+v || 0),
    'pts-blanc-grille':() => grille(),
    'pts-blanc-sciences':() => sciences(),
    'pts-blanc-psycho':() => psycho(),
    'pts-entretien':v => entretien(v),
    'pts-scene':v => scene(v)
  });
  window.AMI_CONCOURS_PTS = { TEXTES, GRILLE, JURY, JURY_ING, GRILLE_ORAL, SCIENCES, SCENES, sciencesListe, psychoListe };
})();
