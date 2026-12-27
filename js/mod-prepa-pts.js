// Ami des mots — v15.61 : 📚 « Préparer le concours », dans la matière « Concours technicien de police scientifique ».
// Tout ce qu’il faut pour réussir, au même endroit :
//   📘 guide du concours (déroulé, coefficients, après la réussite) ; ✍️ méthode de l’étude de texte et de la composition ;
//   🧮 méthode et formulaire de l’épreuve de sciences ; 🧩 tests psychotechniques ; 🎤 entretien (présentation modèle, questions, posture) ;
//   🗓️ planning de révision sur 12 semaines ; 📚 cours complet par domaine (toutes les fiches des chapitres, avec sommaire) ;
//   📑 sujets corrigés : 4 sujets du même format que le concours, écrits pour l’appli (aucune annale officielle recopiée),
//      avec étude de texte, épreuve de sciences fixe (20 questions, corrections détaillées) et corrigé type de la composition.
// Faits sur le concours : page officielle, arrêté du 26 juin 2020 (vérifiés le 26/12/2026) ; Onisep (formation, laboratoires) le 27/12/2026.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.textes) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  if(!M.cartes['matiere-ecran']) M.cartes['matiere-ecran'] = [];
  M.textes({
    '📚 Préparer le concours':['📚 Prepare for the exam', '📚 Preparar la oposición', '📚 Auf die Prüfung vorbereiten', '📚 Prepararsi al concorso', '📚 Preparar o concurso'],
    'Cours complets, méthodes, sujets corrigés et planning de révision':['Full courses, methods, corrected papers and revision plan', 'Cursos completos, métodos, exámenes corregidos y plan de repaso', 'Vollständige Kurse, Methoden, korrigierte Prüfungen und Lernplan', 'Corsi completi, metodi, prove corrette e piano di ripasso', 'Cursos completos, métodos, provas corrigidas e plano de revisão'],
    '📘 Guide du concours':['📘 Exam guide', '📘 Guía de la oposición', '📘 Prüfungsleitfaden', '📘 Guida al concorso', '📘 Guia do concurso'],
    '✍️ Méthode de l’étude de texte':['✍️ Text study method', '✍️ Método del estudio de texto', '✍️ Methode der Textanalyse', '✍️ Metodo dello studio del testo', '✍️ Método do estudo de texto'],
    '🧮 Méthode et formulaire de sciences':['🧮 Science method and formula sheet', '🧮 Método y formulario de ciencias', '🧮 Methode und Formelsammlung Naturwissenschaften', '🧮 Metodo e formulario di scienze', '🧮 Método e formulário de ciências'],
    '🧩 Réussir les tests psychotechniques':['🧩 Passing the aptitude tests', '🧩 Superar los tests psicotécnicos', '🧩 Die psychotechnischen Tests bestehen', '🧩 Superare i test psicoattitudinali', '🧩 Ter sucesso nos testes psicotécnicos'],
    '🎤 Réussir l’entretien':['🎤 Succeeding at the interview', '🎤 Superar la entrevista', '🎤 Das Gespräch meistern', '🎤 Superare il colloquio', '🎤 Ter sucesso na entrevista'],
    '🗓️ Planning de révision sur 12 semaines':['🗓️ 12-week revision plan', '🗓️ Plan de repaso de 12 semanas', '🗓️ 12-Wochen-Lernplan', '🗓️ Piano di ripasso di 12 settimane', '🗓️ Plano de revisão de 12 semanas'],
    '📚 Cours complet par domaine':['📚 Full course by area', '📚 Curso completo por área', '📚 Vollständiger Kurs nach Bereich', '📚 Corso completo per ambito', '📚 Curso completo por área'],
    '📑 Sujets corrigés':['📑 Corrected papers', '📑 Exámenes corregidos', '📑 Korrigierte Prüfungen', '📑 Prove corrette', '📑 Provas corrigidas'],
    'Sujets écrits pour l’appli, au format du concours et au niveau renforcé : aucune annale officielle n’est recopiée.':['Papers written for the app in the exam format, at a higher level: no official past paper is copied.', 'Exámenes escritos para la app con el formato de la oposición y nivel reforzado: no se copia ningún examen oficial.', 'Für die App geschriebene Prüfungen im Prüfungsformat, auf erhöhtem Niveau: Keine offizielle Prüfung wird kopiert.', 'Prove scritte per l’app nel formato del concorso, a livello rafforzato: nessuna prova ufficiale è copiata.', 'Provas escritas para a app no formato do concurso, em nível reforçado: nenhuma prova oficial é copiada.'],
    'Sujet type n° {0}':['Model paper no. {0}', 'Examen tipo n.º {0}', 'Musterprüfung Nr. {0}', 'Prova tipo n. {0}', 'Prova tipo n.º {0}'],
    '📄 Faire l’étude de texte':['📄 Do the text study', '📄 Hacer el estudio de texto', '📄 Textanalyse bearbeiten', '📄 Fare lo studio del testo', '📄 Fazer o estudo de texto'],
    '🔬 Faire l’épreuve de sciences du sujet':['🔬 Do the science paper', '🔬 Hacer la prueba de ciencias', '🔬 Naturwissenschaftliche Prüfung bearbeiten', '🔬 Fare la prova di scienze', '🔬 Fazer a prova de ciências'],
    '✅ Voir le corrigé':['✅ See the answers', '✅ Ver la corrección', '✅ Lösung ansehen', '✅ Vedere la correzione', '✅ Ver a correção'],
    'Corrigé':['Answers', 'Corrección', 'Lösung', 'Correzione', 'Correção'],
    'Sciences du sujet {0} : {1}/20':['Science, paper {0}: {1}/20', 'Ciencias del examen {0}: {1}/20', 'Naturwissenschaften Prüfung {0}: {1}/20', 'Scienze della prova {0}: {1}/20', 'Ciências da prova {0}: {1}/20'],
    '{0} chapitres':['{0} chapters', '{0} capítulos', '{0} Kapitel', '{0} capitoli', '{0} capítulos'],
    '🤖 Mode IA':['🤖 AI mode', '🤖 Modo IA', '🤖 KI-Modus', '🤖 Modalità IA', '🤖 Modo IA'],
    'Composition corrigée, réponses au jury évaluées, explications':['Essay marked, interview answers assessed, explanations', 'Redacción corregida, respuestas al tribunal evaluadas, explicaciones', 'Aufsatz korrigiert, Antworten an die Kommission bewertet, Erklärungen', 'Tema corretto, risposte alla commissione valutate, spiegazioni', 'Redação corrigida, respostas ao júri avaliadas, explicações'],
    '🖊️ Rédiger ma composition':['🖊️ Write my essay', '🖊️ Redactar mi redacción', '🖊️ Meinen Aufsatz schreiben', '🖊️ Scrivere il mio tema', '🖊️ Escrever a minha redação'],
    'Vérification gratuite, correction détaillée par l’IA en option':['Free check, detailed AI marking as an option', 'Verificación gratuita, corrección detallada por IA opcional', 'Kostenlose Prüfung, ausführliche KI-Korrektur optional', 'Verifica gratuita, correzione dettagliata con IA facoltativa', 'Verificação gratuita, correção detalhada pela IA opcional'],
    '🖊️ Écrire ma réponse et la faire évaluer':['🖊️ Write my answer and have it assessed', '🖊️ Escribir mi respuesta y hacerla evaluar', '🖊️ Meine Antwort schreiben und bewerten lassen', '🖊️ Scrivere la mia risposta e farla valutare', '🖊️ Escrever a minha resposta e pedir avaliação'],
    '🚨 Scène d’infraction en 3D':['🚨 3D crime scene', '🚨 Escena del delito en 3D', '🚨 Tatort in 3D', '🚨 Scena del reato in 3D', '🚨 Local do crime em 3D'],
    'Appartement, véhicule, départ de feu : s’équiper, photographier, révéler, prélever, sceller — et mode examen':['Flat, car, fire: gear up, photograph, reveal, collect, seal — plus exam mode', 'Piso, vehículo, inicio de fuego: equiparse, fotografiar, revelar, recoger, precintar — y modo examen', 'Wohnung, Auto, Brand: ausrüsten, fotografieren, sichtbar machen, sichern, versiegeln — und Prüfungsmodus', 'Appartamento, veicolo, incendio: equipaggiarsi, fotografare, rivelare, prelevare, sigillare — e modalità esame', 'Apartamento, veículo, fogo: equipar-se, fotografar, revelar, recolher, selar — e modo exame'],
    'Sommaire':['Contents', 'Índice', 'Inhalt', 'Sommario', 'Sumário'],
    '⬅️ Retour':['⬅️ Back', '⬅️ Volver', '⬅️ Zurück', '⬅️ Indietro', '⬅️ Voltar']
  });

  // ── 📘 Guide ──
  const GUIDE = [
    ['Le métier', ['Le technicien de police technique et scientifique (catégorie B) recherche, prélève, analyse et exploite les traces pour identifier les auteurs d’infractions.', 'Il travaille sur le terrain (constatations, signalisation) ou dans l’un des cinq laboratoires de police scientifique : Paris, Lille, Lyon, Marseille, Toulouse.', 'Après la réussite, une formation rémunérée a lieu à l’école nationale de police scientifique ; une évolution est possible vers technicien principal.']],
    ['Les conditions', ['Avoir le baccalauréat ou un diplôme équivalent pour le concours externe.', 'Être de nationalité française, jouir de ses droits civiques, avoir un casier compatible avec les fonctions et être apte physiquement.', 'Les dates, le nombre de postes et les modalités de chaque session sont fixés par arrêté : vérifier sur devenirpolicier.fr avant de s’inscrire.']],
    ['L’admissibilité', ['Épreuve 1, étude de texte : 2 h 30, coefficient 2 ; questions de compréhension et composition argumentée.', 'Épreuve 2, sciences : 2 h, coefficient 3 ; mathématiques, biologie et chimie du niveau du baccalauréat.', 'Tests psychotechniques : non notés, leurs résultats sont transmis au jury de l’entretien.', 'Une note inférieure à 5 sur 20 à une épreuve est éliminatoire.']],
    ['L’admission', ['Entretien avec le jury : 25 minutes, coefficient 5, qui commence par une présentation du candidat de 5 minutes.', 'Le jury apprécie la motivation, la connaissance du métier, le raisonnement, la rigueur et l’aptitude au travail en équipe.', 'Une épreuve facultative de langue peut exister : seuls les points au-dessus de la moyenne comptent.']],
    ['Calculer sa note', ['Admissibilité = (texte × 2 + sciences × 3) ÷ 5. Exemple : 12 en texte et 10 en sciences donnent (24 + 30) ÷ 5 = 10,8.', 'Les sciences pèsent plus lourd : un point gagné en sciences vaut une fois et demie un point gagné en texte.', 'L’entretien, coefficient 5, peut faire basculer le classement final : il se prépare autant que l’écrit.']]
  ];

  // ── ✍️ Étude de texte et composition ──
  const METH_TEXTE = [
    ['Gérer les 2 h 30', ['Lecture active du texte : 20 minutes (deux lectures, crayon en main).', 'Questions de compréhension : 30 à 40 minutes.', 'Analyse du sujet et plan au brouillon : 25 minutes.', 'Rédaction de la composition : 60 minutes.', 'Relecture (accords, ponctuation, mots oubliés) : 10 minutes.']],
    ['Lire activement', ['Repérer le thème (de quoi parle-t-on ?) et la thèse (que pense l’auteur ?).', 'Souligner les connecteurs : « pourtant, cependant » (opposition), « donc, ainsi » (conséquence), « car » (cause), « d’ailleurs » (ajout).', 'Résumer chaque paragraphe en une phrase dans la marge : on obtient le plan du texte.', 'Noter les exemples utilisés par l’auteur et l’idée qu’ils illustrent.']],
    ['Répondre aux questions', ['Relire le passage visé avant de répondre ; la réponse est dans le texte, pas dans ses connaissances.', 'Sur un QCM, éliminer les réponses trop absolues (« toujours », « jamais ») ou hors sujet.', 'Pour une question de vocabulaire, remplacer le mot par la réponse choisie et vérifier que la phrase garde son sens.', 'Pour un connecteur, dire ce qu’il relie et quel rapport logique il exprime.']],
    ['Analyser le sujet de composition', ['Souligner les mots clés et les définir (« vérité », « sécurité », « liberté »…).', 'Repérer la forme : une question fermée (« peut-on… ? ») appelle souvent un plan « oui… mais… » ; « menace ou progrès ? » appelle une discussion des deux.', 'Formuler une problématique : une vraie question qui montre la tension du sujet.']],
    ['Construire le plan', ['Deux ou trois parties, chacune portée par une idée directrice claire.', 'Dans chaque partie, deux ou trois paragraphes construits ainsi : argument, explication, exemple précis (affaire connue, technique, loi, fait d’actualité).', 'Aller du plus évident au plus nuancé ; la dernière partie dépasse l’opposition.']],
    ['Rédiger l’introduction', ['Amorce : un fait, une situation ou une idée générale liée au sujet.', 'Présentation du sujet, avec ses mots clés.', 'Problématique, posée sous forme de question.', 'Annonce du plan, en une ou deux phrases simples.']],
    ['Rédiger le développement et la conclusion', ['Une phrase de transition entre les parties : bilan de la partie, annonce de la suivante.', 'Des paragraphes séparés par un alinéa ; une idée par paragraphe.', 'Conclusion : bilan du raisonnement, réponse claire à la problématique, ouverture sur une question voisine.', 'Longueur raisonnable : deux à trois pages bien écrites valent mieux que cinq pages confuses.']],
    ['Ce que le correcteur sanctionne', ['Le hors-sujet ou la récitation de connaissances sans lien avec la question.', 'L’absence de problématique ou de plan visible.', 'Les fautes d’orthographe répétées : relire au moins une fois uniquement pour l’orthographe.', 'Les exemples vagues (« on voit souvent que… ») au lieu de faits précis.']]
  ];
  // Corrigés types des compositions, dans l’ordre des textes du concours blanc.
  const CORRIGES = [
    { probleme:'Les résultats scientifiques suffisent-ils à faire la vérité, ou ne prennent-ils leur valeur qu’au sein d’une enquête humaine ?',
      intro:'Dans les séries policières, une goutte, une fibre ou un cheveu suffisent souvent à confondre un coupable en quelques minutes. La science occupe aujourd’hui une place centrale dans les enquêtes, au point qu’on peut se demander si elle peut, à elle seule, établir la vérité. Les résultats scientifiques suffisent-ils à faire la vérité, ou ne prennent-ils leur valeur qu’au sein d’une enquête humaine ? Nous verrons d’abord que la science apporte des éléments d’une force considérable, puis qu’elle a des limites, avant de montrer que la vérité naît du croisement de la science et de l’enquête.',
      plan:[['I. La science apporte des preuves d’une force inégalée', ['L’empreinte génétique et les traces papillaires identifient une personne avec une très grande fiabilité.', 'La science peut innocenter : la première affaire résolue par l’ADN a d’abord mis hors de cause un suspect qui avait avoué.', 'Les fichiers nationaux (FAED, FNAEG) relient des affaires et relancent des dossiers anciens.']],
        ['II. Mais une trace ne dit pas tout', ['Une trace dit qu’un contact a eu lieu, rarement quand et presque jamais pourquoi (transferts, ADN de contact).', 'Les erreurs existent : contamination, mauvaise conservation, interprétation trop rapide.', 'Un résultat se présente en probabilités (rapport de vraisemblance) : il éclaire, il ne tranche pas seul.']],
        ['III. La vérité naît du croisement des preuves', ['Le résultat scientifique doit être confronté aux témoignages, à la chronologie, aux explications des personnes.', 'La procédure garantit la valeur de la preuve : scellés, traçabilité, contradictoire, débat devant le juge.', 'C’est le juge, et non le laboratoire, qui forme sa conviction à partir de l’ensemble du dossier.']]],
      conclusion:'La science donne aux enquêtes des faits mesurés d’une grande fiabilité, mais elle ne peut à elle seule établir la vérité : celle-ci se construit en confrontant les traces au reste de l’enquête, sous le contrôle du juge. On peut d’ailleurs se demander si la confiance du public envers la science ne crée pas une attente excessive vis-à-vis des laboratoires.' },
    { probleme:'Comment l’exploitation des traces numériques peut-elle renforcer la sécurité sans porter atteinte aux libertés ?',
      intro:'Chaque jour, nos téléphones, nos cartes bancaires et nos réseaux sociaux laissent derrière nous une multitude de traces. Pour les enquêteurs, ces données sont devenues une source précieuse ; pour les citoyens, elles peuvent inquiéter. Les traces numériques sont-elles une menace pour nos libertés ou un progrès pour la sécurité ? Nous montrerons d’abord qu’elles sont un formidable outil d’enquête, puis qu’elles comportent des risques réels, avant de voir comment le droit permet de concilier les deux.',
      plan:[['I. Un progrès pour la sécurité', ['Les données de connexion, la géolocalisation ou la vidéoprotection permettent de reconstituer un parcours et de vérifier un alibi.', 'Elles élucident des affaires qui seraient restées sans suite et aident à retrouver des personnes disparues.', 'L’analyse numérique est devenue une spécialité à part entière de la police scientifique.']],
        ['II. Une menace possible pour les libertés', ['Les données racontent aussi la vie privée : déplacements, relations, opinions.', 'Le risque d’une surveillance généralisée, de fuites ou d’usages détournés existe.', 'Les entreprises privées collectent elles aussi d’énormes quantités de données, souvent sans que l’utilisateur le mesure.']],
        ['III. Concilier efficacité et liberté par le droit', ['Les accès aux données sont encadrés : réquisition, cadre d’enquête, durées limitées, contrôle d’un magistrat.', 'Des autorités indépendantes, comme la CNIL, veillent au respect de la vie privée.', 'Chaque citoyen a aussi un rôle : maîtriser ses propres traces et connaître ses droits.']]],
      conclusion:'Les traces numériques ne sont en elles-mêmes ni une menace ni un progrès : tout dépend des règles qui encadrent leur usage. Une enquête efficace et respectueuse des libertés est possible lorsque l’accès aux données reste proportionné et contrôlé. Reste à savoir si le droit pourra suivre le rythme rapide des innovations technologiques.' },
    { probleme:'La sincérité d’un témoin suffit-elle à garantir la vérité de ce qu’il rapporte ?',
      intro:'Pendant des siècles, la parole du témoin a été au cœur de la justice. Pourtant, plusieurs erreurs judiciaires ont reposé sur des témoins parfaitement honnêtes. Peut-on se fier à la parole d’un témoin sincère ? La sincérité d’un témoin suffit-elle à garantir la vérité de ce qu’il rapporte ? Nous verrons que le témoignage reste indispensable, mais que la mémoire humaine est faillible, et qu’il doit donc être recueilli avec méthode et confronté aux preuves matérielles.',
      plan:[['I. Le témoignage reste indispensable', ['Il oriente l’enquête : un lieu, une heure, un véhicule, une silhouette.', 'Il apporte ce qu’aucune trace ne dit : le contexte, les paroles, les comportements.', 'La loi protège et encadre le témoin, signe de son importance.']],
        ['II. Mais la mémoire peut tromper', ['La mémoire reconstruit les souvenirs à chaque rappel ; le stress, la distance ou la lumière brouillent la perception.', 'Une question suggestive peut ajouter un faux détail ; le témoin se trompe alors de bonne foi.', 'La confiance affichée par un témoin ne prouve pas l’exactitude de son souvenir.']],
        ['III. Recueillir et confronter', ['Des techniques d’audition laissent raconter librement, évitent les questions orientées et notent les mots exacts.', 'Le témoignage est confronté aux traces papillaires, à l’ADN, aux images, à la chronologie.', 'Quand souvenir et trace divergent, l’enquêteur cherche pourquoi au lieu de choisir trop vite.']]],
      conclusion:'Un témoin sincère n’est pas forcément un témoin exact : sa parole est précieuse, mais elle doit être recueillie avec méthode et confrontée aux faits. La vérité d’une enquête naît du croisement des paroles et des preuves matérielles. Cette réflexion invite aussi à s’interroger sur la place des aveux dans la procédure.' },
    { probleme:'Les progrès scientifiques garantissent-ils une justice plus sûre, ou exigent-ils au contraire davantage de rigueur ?',
      intro:'De la photographie judiciaire à l’empreinte génétique, chaque progrès scientifique a transformé les enquêtes. Aujourd’hui, des affaires vieilles de plusieurs décennies sont résolues grâce à de nouvelles analyses. Les progrès scientifiques rendent-ils la justice plus sûre ? Garantissent-ils une justice plus sûre, ou exigent-ils au contraire davantage de rigueur ? Nous montrerons qu’ils renforcent la justice, qu’ils créent aussi de nouveaux risques, et qu’ils ne valent que par la méthode qui les encadre.',
      plan:[['I. Une justice plus sûre grâce au progrès', ['L’empreinte génétique, la PCR et les fichiers ont multiplié les identifications et réduit les erreurs.', 'Des affaires anciennes sont rouvertes grâce à de nouvelles techniques ; des innocents ont été réhabilités.', 'De nouveaux outils (ADN rapide, portrait-robot génétique, généalogie génétique encadrée) ouvrent des pistes inédites.']],
        ['II. De nouveaux risques', ['Plus une méthode est sensible, plus elle détecte des transferts ou des contaminations sans lien avec les faits.', 'Un résultat spectaculaire peut impressionner un jury et être surinterprété.', 'Certaines techniques posent des questions éthiques : vie privée, données génétiques, bases privées.']],
        ['III. Le progrès exige la méthode', ['Les méthodes doivent être validées et les laboratoires accrédités, avec une démarche qualité.', 'La chaîne de gestes (prélèvement, scellé, conservation) conditionne la valeur des analyses futures.', 'Le cadre légal et le contrôle du juge assurent que l’innovation reste au service de la justice.']]],
      conclusion:'Les progrès scientifiques rendent la justice plus efficace et souvent plus juste, mais ils ne la rendent sûre que s’ils reposent sur une méthode rigoureuse et un cadre légal clair. Le progrès ne dispense pas de la méthode : il la rend plus nécessaire encore. On peut enfin se demander comment former les magistrats et les jurés à comprendre ces résultats de plus en plus complexes.' },
    { probleme:'Peut-on fonder une décision de justice sur la parole d’un expert, alors que celui-ci peut se tromper comme tout être humain ?',
      intro:'Empreintes, ADN, balistique, analyse de documents : rares sont aujourd’hui les procès sans expertise scientifique. Face à des résultats techniques que peu de personnes peuvent vérifier, magistrats et jurés accordent souvent à l’expert une confiance considérable. Faut-il faire confiance aux experts pour rendre la justice ? Peut-on fonder une décision de justice sur la parole d’un expert, alors que celui-ci peut se tromper comme tout être humain ? Nous verrons que cette confiance est largement justifiée, puis qu’elle comporte des risques réels, avant de montrer qu’elle doit être une confiance éclairée et contrôlée.',
      plan:[['I. Une confiance justifiée', ['L’expert apporte des connaissances que le juge ne possède pas : sans lui, une trace ADN ou une trace papillaire resterait muette.', 'Ses méthodes sont validées, écrites et reproductibles ; les laboratoires accrédités mesurent leur incertitude.', 'L’expertise peut innocenter : des personnes condamnées à tort ont été réhabilitées grâce à de nouvelles analyses.']],
        ['II. Une confiance qui a ses limites', ['L’expert est exposé aux biais cognitifs, notamment au biais de confirmation lorsqu’il connaît le contexte de l’affaire.', 'Un mot mal choisi (« compatible », « correspond ») peut être compris comme une certitude.', 'Des erreurs retentissantes, dues à une interprétation hâtive, montrent qu’une technique fiable peut être mal appliquée.']],
        ['III. Une confiance éclairée et contrôlée', ['Les laboratoires se protègent : double lecture à l’aveugle, limitation des informations de contexte, essais de contrôle.', 'Le rapport de vraisemblance exprime honnêtement la force d’un indice sans empiéter sur le rôle du juge.', 'Le débat contradictoire et la contre-expertise permettent de discuter l’expertise ; le juge forme sa conviction sur l’ensemble du dossier.']]],
      conclusion:'Il faut faire confiance aux experts, mais d’une confiance éclairée : leur savoir est indispensable, à condition que leurs méthodes soient contrôlées, leurs conclusions formulées avec précision et soumises au débat contradictoire. L’expert éclaire, le juge décide. On peut alors se demander comment mieux former les magistrats et les jurés à la lecture des résultats scientifiques.' },
    { probleme:'La police scientifique se réduit-elle à la maîtrise de techniques, ou engage-t-elle aussi des valeurs humaines ?',
      intro:'Microscopes, séquenceurs d’ADN, laboratoires mobiles : la police scientifique évoque d’abord des appareils et des protocoles. Pourtant, lorsqu’il s’agit de rendre un nom aux victimes d’une catastrophe, la technique ne suffit pas à décrire ce travail. La police scientifique est-elle seulement une affaire de techniques ? Se réduit-elle à la maîtrise de méthodes, ou engage-t-elle aussi des valeurs humaines ? Nous montrerons que la technique en est le socle, que ce socle repose lui-même sur un travail humain et collectif, et qu’il est au service de valeurs qui le dépassent.',
      plan:[['I. Une science fondée sur des techniques de pointe', ['Les moyens primaires d’identification (traces papillaires, odontologie, ADN) reposent sur des méthodes scientifiques éprouvées.', 'L’innovation accélère le travail : ADN rapide, laboratoires mobiles, imagerie en trois dimensions.', 'Les techniques sont validées et accréditées, ce qui garantit la valeur des résultats.']],
        ['II. Des techniques qui dépendent des femmes et des hommes', ['La traçabilité repose sur la rigueur de chaque intervenant : un prélèvement mal étiqueté peut ruiner des semaines de travail.', 'Le travail est collectif : techniciens, médecins légistes, biologistes, enquêteurs, informaticiens.', 'L’interprétation des résultats demande du jugement, de la prudence et de l’honnêteté intellectuelle.']],
        ['III. Une science au service de valeurs', ['Rendre un nom aux victimes, c’est respecter leur dignité et permettre aux familles de faire leur deuil.', 'La recherche de la vérité protège aussi les innocents et fonde une justice équitable.', 'Le respect de la loi, du secret et de la déontologie encadre l’usage des techniques, notamment des données génétiques.']]],
      conclusion:'La police scientifique n’est pas seulement une affaire de techniques : celles-ci n’ont de valeur que par la rigueur des personnes qui les emploient et par les valeurs qu’elles servent, la vérité, la justice et le respect de chacun. C’est pourquoi le concours évalue autant la motivation et le sens des responsabilités que les connaissances. On peut enfin se demander comment préserver cette dimension humaine à l’heure de l’automatisation et de l’intelligence artificielle.' }
  ];

  // ── 🧮 Sciences ──
  const METH_SCIENCES = [
    ['Méthode pendant l’épreuve', ['Parcourir tout le sujet en 5 minutes et commencer par les questions maîtrisées.', 'Écrire la formule, remplacer par les valeurs, calculer, puis vérifier l’unité et l’ordre de grandeur.', 'Ne pas rester bloqué plus de 5 minutes sur une question : y revenir à la fin.', 'Garder 10 minutes pour relire les calculs et les unités.']],
    ['Mathématiques', ['Proportionnalité : produit en croix ; pourcentage : valeur × (1 + t) pour une hausse, × (1 − t) pour une baisse.', 'Suite arithmétique : uₙ = u₀ + n × r ; suite géométrique : uₙ = u₀ × qⁿ.', 'Fonction affine : f(x) = ax + b, a est la pente ; dérivée de xⁿ : n xⁿ⁻¹ ; une fonction croît quand sa dérivée est positive.', 'Primitive et intégrale : l’intégrale de a à b de f vaut F(b) − F(a), où F est une primitive de f.', 'Statistiques : moyenne = somme ÷ effectif ; médiane = valeur du milieu de la série rangée ; étendue = max − min.', 'Probabilités : p(A) = cas favorables ÷ cas possibles ; événements indépendants : p(A et B) = p(A) × p(B).']],
    ['Chimie', ['Quantité de matière : n = m ÷ M (mol, g, g/mol).', 'Concentration : C = n ÷ V ; concentration massique : Cm = m ÷ V.', 'Dilution : la quantité de soluté se conserve, C₁ × V₁ = C₂ × V₂ ; facteur de dilution F = C₁ ÷ C₂.', 'pH : acide en dessous de 7, neutre à 7, basique au-dessus ; une unité de pH correspond à un facteur 10.', 'Loi de Beer-Lambert : A = k × C ; chromatographie : Rf = distance de la tache ÷ distance du front.', 'Chimie organique : savoir reconnaître alcool (–OH), acide carboxylique (–COOH), amine (–NH₂), ester, cétone, aldéhyde.']],
    ['Biologie', ['Cellule : noyau (ADN), mitochondries (respiration), membrane ; cellules procaryotes sans noyau.', 'ADN : double hélice, bases A-T et C-G ; gène = portion d’ADN ; allèles = versions d’un gène.', 'Mitose : 2 cellules identiques ; méiose : 4 cellules à n chromosomes, brassage génétique.', 'Hérédité : homozygote (deux allèles identiques), hétérozygote (deux différents) ; dominant et récessif ; échiquier de croisement.', 'Immunité : innée (rapide, non spécifique) et adaptative (lymphocytes B et anticorps, lymphocytes T, mémoire).', 'Profil génétique : marqueurs STR, un allèle hérité de chaque parent ; une personne a au plus deux allèles par marqueur.']],
    ['Pièges classiques', ['Oublier de convertir (mL en L, mg en g, km/h en m/s : diviser par 3,6).', 'Confondre médiane et moyenne, ou homozygote et hétérozygote.', 'Donner un Rf supérieur à 1 ou une probabilité supérieure à 1 : c’est forcément faux.', 'Recopier une valeur sans unité : une réponse sans unité est incomplète.']]
  ];
  const METH_PSYCHO = [
    ['Ce que mesurent les tests', ['Le raisonnement logique, l’attention, la mémoire, la rapidité et la rigueur.', 'Ils ne sont pas notés, mais le jury de l’entretien en reçoit les résultats : ils comptent dans l’impression d’ensemble.']],
    ['Les familles de tests', ['Suites de nombres : chercher l’écart entre termes, puis l’écart des écarts, les multiplications, les alternances.', 'Suites de lettres : remplacer les lettres par leur rang (A = 1, B = 2…) et chercher la règle.', 'Dominos et cartes : la règle porte souvent sur une ligne, une colonne ou une alternance des deux moitiés.', 'Matrices et figures : observer séparément la forme, la couleur, l’orientation et le nombre.', 'Attention et barrage : repérer un signe parmi d’autres, vite et sans erreur.', 'Mémoire : retenir une liste ou une image, en regroupant par catégories.']],
    ['Stratégie', ['S’entraîner chaque jour un peu : la vitesse vient avec la régularité.', 'Lire la consigne jusqu’au bout ; certaines épreuves retirent des points pour les erreurs.', 'Passer une question bloquante et y revenir ; ne jamais rester figé.', 'Dormir correctement la veille : la fatigue fait chuter les résultats plus que le manque d’entraînement.']]
  ];
  const METH_ORAL = [
    ['La présentation de 5 minutes', ['Qui je suis : prénom, âge, formation (une phrase).', 'Mon parcours : études, expériences, ce que j’en ai retiré (une minute).', 'Pourquoi ce métier : un déclic précis, une rencontre, un stage, une valeur (une minute).', 'Ce que je sais du métier : missions, terrain et laboratoire, contraintes (une minute et demie).', 'Mes qualités utiles, illustrées par un exemple, et mon projet (une minute).']],
    ['Ce que le jury veut vérifier', ['La motivation réelle et réfléchie, pas une image tirée des séries.', 'La connaissance de l’institution : police nationale, SNPS, laboratoires, fichiers, déontologie.', 'La rigueur, le sens du secret, la capacité à travailler en équipe et sous pression.', 'L’acceptation des contraintes : astreintes, horaires, scènes difficiles, mobilité géographique.']],
    ['Les questions fréquentes', ['Pourquoi la police scientifique plutôt qu’un autre métier scientifique ?', 'Que faites-vous si vous constatez une erreur d’un collègue sur un scellé ?', 'Comment réagissez-vous face à une scène difficile ?', 'Que savez-vous du principe d’échange de Locard, du FNAEG, de la chaîne de traçabilité ?', 'Qu’est-ce que la déontologie pour vous ?']],
    ['Posture et erreurs à éviter', ['Regarder chaque membre du jury, parler posément, accepter un silence pour réfléchir.', 'Dire « je ne sais pas, mais je chercherais ainsi… » plutôt qu’inventer.', 'Éviter les réponses toutes faites, les critiques de l’institution et la récitation par cœur.', 'Préparer deux ou trois questions d’actualité de la police scientifique (nouveautés, lois récentes).']]
  ];
  const PLANNING = [
    ['Semaines 1 et 2', ['Lire le guide du concours et faire un concours blanc complet pour se situer.', 'Sciences : suites et fonctions ; chimie : quantité de matière et concentrations.', 'Lire chaque jour un article de presse et en résumer la thèse en trois lignes.']],
    ['Semaines 3 et 4', ['Sciences : statistiques, probabilités, intégrales ; biologie : cellule et ADN.', 'Méthode de l’étude de texte : faire le premier sujet corrigé.', 'Psychotechniques : 15 minutes par jour.']],
    ['Semaines 5 et 6', ['Biologie : hérédité, immunité ; chimie : réactions, chimie organique.', 'Rédiger une composition complète en temps limité, puis la comparer au corrigé type.', 'Commencer les chapitres de techniques (révélation, ADN, analyses).']],
    ['Semaines 7 et 8', ['Chimie analytique : chromatographie, spectroscopie, dosage ; laboratoire virtuel.', 'Deuxième sujet corrigé complet.', 'Chapitres métier : procédure, scellés, fichiers, déontologie.']],
    ['Semaines 9 et 10', ['Révisions ciblées des chapitres les plus faibles (statistiques de la matière).', 'Deux concours blancs complets, en conditions réelles.', 'Écrire et chronométrer sa présentation de 5 minutes.']],
    ['Semaines 11 et 12', ['Troisième et quatrième sujets corrigés ; relecture des fiches.', 'Entraînement à l’entretien : questions du jury, scènes d’infraction, actualité.', 'La dernière semaine : rythme léger, sommeil, relecture des formulaires et de sa présentation.']]
  ];

  const MODE_IA = [
    ['Ce que fait Plumo IA pour le concours', ['Corriger ta composition de l’étude de texte avec le barème du concours : note sur 20 par critères, points forts, passages à retravailler expliqués, remarques de langue.', 'Évaluer ta réponse écrite à une question du jury de l’entretien : pertinence, connaissance du métier, structure, posture.', 'Réexpliquer autrement une notion après trois erreurs sur la même question (« Plumo, réexplique-moi ! »).']],
    ['Comment l’utiliser', ['Ouvre un sujet corrigé et choisis « Rédiger ma composition » : écris, puis lance la vérification gratuite.', 'Si l’IA est disponible, le bouton « Correction détaillée par l’IA » apparaît après la vérification.', 'Dans l’entretien, après une question du jury, choisis « Écrire ma réponse et la faire évaluer ».']],
    ['Les règles', ['L’IA explique : elle ne rédige jamais la copie à ta place.', 'Ce qui vient de l’IA est marqué 🤖 ; seuls le sujet et ton texte partent au serveur, puis ils sont oubliés.', 'N’écris ni ton nom ni rien de personnel dans ta copie.', 'Sans serveur ou sans accord d’un parent, tout le reste fonctionne : vérification gratuite, grilles du correcteur, corrigés types.']]
  ];
  const PAGES = { guide:['📘 Guide du concours', GUIDE], texte:['✍️ Méthode de l’étude de texte', METH_TEXTE], sciences:['🧮 Méthode et formulaire de sciences', METH_SCIENCES], psycho:['🧩 Réussir les tests psychotechniques', METH_PSYCHO], oral:['🎤 Réussir l’entretien', METH_ORAL], planning:['🗓️ Planning de révision sur 12 semaines', PLANNING], ia:['🤖 Mode IA', MODE_IA] };
  const sections = (S, esc) => S.map(([h, li]) => '<section class="pts-prepa-bloc"><h3>' + esc(h) + '</h3><ul>' + li.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></section>').join('');
  const retour = (esc, a, v) => '<div class="actions serrees"><button class="moyen" data-a="' + a + '"' + (v != null ? ' data-v="' + v + '"' : '') + '>' + esc(tx('⬅️ Retour')) + '</button></div>';

  function accueil(){
    const A = api(), esc = A.esc;
    A.poser(A.barre('matiere') + '<main class="coin-anglais pts-blanc pts-prepa"><h2>' + esc(tx('📚 Préparer le concours')) + '</h2><div class="cartes-anglais">' +
      Object.entries(PAGES).map(([k, [t]]) => M.carte('pts-prepa', k, t.split(' ')[0], esc(tx(t).replace(/^\S+ /, '')), '')).join('') +
      M.carte('pts-cours', '', '📚', esc(tx('📚 Cours complet par domaine').replace(/^\S+ /, '')), '') +
      M.carte('pts-sujets', '', '📑', esc(tx('📑 Sujets corrigés').replace(/^\S+ /, '')), esc(tx('Sujets écrits pour l’appli, au format du concours et au niveau renforcé : aucune annale officielle n’est recopiée.'))) +
      '</div><div class="actions serrees"><button class="moyen" data-a="matiere" data-v="police-scientifique">' + esc(tx('⏹️ Terminer')) + '</button></div></main>');
  }
  function page(k){
    const A = api(), esc = A.esc, P = PAGES[k]; if(!P) return accueil();
    let extra = '';
    if(k === 'texte') extra = '<h3>' + esc(tx('📑 Sujets corrigés')) + '</h3><div class="cartes-anglais">' + (window.AMI_CONCOURS_PTS || { TEXTES:[] }).TEXTES.map((T, i) => M.carte('pts-sujet', String(i), '📑', esc(tx('Sujet type n° {0}', i + 1)), esc(T.titre))).join('') + '</div>';
    A.poser(A.barre('matiere') + '<main class="coin-anglais pts-blanc pts-prepa"><h2>' + esc(tx(P[0])) + '</h2><div lang="fr">' + sections(P[1], esc) + '</div>' + extra + retour(esc, 'pts-prepa') + '</main>');
  }

  // ── 📚 Cours complet : toutes les fiches d’un domaine ──
  const chapitres = () => { const m = window.MATIERES && window.MATIERES.trouver('police-scientifique'); return m ? m.chapitres : []; };
  const domaines = () => [...new Set(chapitres().map(c => c.dom))];
  function coursAccueil(){
    const A = api(), esc = A.esc;
    A.poser(A.barre('matiere') + '<main class="coin-anglais pts-blanc pts-prepa"><h2>' + esc(tx('📚 Cours complet par domaine')) + '</h2><div class="cartes-anglais">' +
      domaines().map((d, i) => M.carte('pts-cours', String(i), '📖', esc(d), esc(tx('{0} chapitres', chapitres().filter(c => c.dom === d).length)))).join('') + '</div>' + retour(esc, 'pts-prepa') + '</main>');
  }
  function ficheHtml(c, esc){
    const C = window.AMI_COURS, f = C && C.get('police-scientifique/' + c.id); if(!f) return '';
    const li = a => '<ul>' + (a || []).map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
    return '<section class="pts-prepa-bloc" id="pts-cours-' + esc(c.id) + '"><h3>' + esc(f.titre || c.nom) + '</h3>' + li(f.essentiel) +
      (f.exemple ? '<p><strong>' + esc(f.exemple.enonce || '') + '</strong></p><ol>' + (f.exemple.etapes || []).map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>' : '') +
      (f.methode && f.methode.length ? '<h4>Méthode</h4>' + li(f.methode) : '') + (f.pieges && f.pieges.length ? '<h4>Pièges</h4>' + li(f.pieges) : '') + '</section>';
  }
  function coursDomaine(i){
    const A = api(), esc = A.esc, d = domaines()[+i]; if(d == null) return coursAccueil();
    const cs = chapitres().filter(c => c.dom === d);
    A.poser(A.barre('matiere') + '<main class="coin-anglais pts-blanc pts-prepa pts-cours"><h2>📖 ' + esc(d) + '</h2><nav class="pts-sommaire"><h3>' + esc(tx('Sommaire')) + '</h3><ol>' +
      cs.map(c => '<li><a href="#pts-cours-' + esc(c.id) + '">' + esc(c.nom) + '</a></li>').join('') + '</ol></nav><div lang="fr">' + cs.map(c => ficheHtml(c, esc)).join('') + '</div>' + retour(esc, 'pts-cours') + '</main>');
  }

  // ── 📑 Sujets corrigés ──
  function sujets(){
    const A = api(), esc = A.esc, K = window.AMI_CONCOURS_PTS; if(!K) return accueil();
    A.poser(A.barre('matiere') + '<main class="coin-anglais pts-blanc pts-prepa"><h2>' + esc(tx('📑 Sujets corrigés')) + '</h2><p class="petit">' + esc(tx('Sujets écrits pour l’appli, au format du concours et au niveau renforcé : aucune annale officielle n’est recopiée.')) + '</p><div class="cartes-anglais">' +
      K.TEXTES.map((T, i) => M.carte('pts-sujet', String(i), '📑', esc(tx('Sujet type n° {0}', i + 1)), esc(T.titre))).join('') + '</div>' + retour(esc, 'pts-prepa') + '</main>');
  }
  function sujet(k){
    const A = api(), esc = A.esc, K = window.AMI_CONCOURS_PTS, T = K && K.TEXTES[+k]; if(!T) return sujets();
    const e = A.J().ptsBlanc && A.J().ptsBlanc.sujets && A.J().ptsBlanc.sujets[k];
    A.poser(A.barre('matiere') + '<main class="coin-anglais pts-blanc pts-prepa"><h2>' + esc(tx('Sujet type n° {0}', +k + 1)) + ' — ' + esc(T.titre) + '</h2><div class="cartes-anglais">' +
      M.carte('pts-blanc-texte', String(k), '📄', esc(tx('📄 Faire l’étude de texte').replace(/^\S+ /, '')), '') +
      M.carte('pts-sujet-sciences', String(k), '🔬', esc(tx('🔬 Faire l’épreuve de sciences du sujet').replace(/^\S+ /, '')), e != null ? esc(tx('Sciences du sujet {0} : {1}/20', +k + 1, e)) : '') +
      (M.copieOuvrir ? M.carte('pts-compo-copie', String(k), '🖊️', esc(tx('🖊️ Rédiger ma composition').replace(/^\S+ /, '')), esc(tx('Vérification gratuite, correction détaillée par l’IA en option'))) : '') +
      M.carte('pts-corrige', String(k), '✅', esc(tx('✅ Voir le corrigé').replace(/^\S+ /, '')), '') + '</div>' + retour(esc, 'pts-sujets') + '</main>');
  }
  // Épreuve de sciences fixe du sujet : graine déterminée par le numéro du sujet.
  // Épreuve de sciences fixe du sujet, niveau renforcé : 80 questions tirées (graine liée au numéro du sujet), cotées par
  // AMI_DIFFICULTE, puis on garde les plus difficiles, en équilibrant mathématiques, biologie et chimie.
  function listeSciences(k){
    const MT = window.MATIERES, K = window.AMI_CONCOURS_PTS, D = window.AMI_DIFFICULTE, pool = [], vus = new Set(); let g = 7000 + 97 * (+k);
    for(let tour = 0; pool.length < 80 && tour < 12; tour++) for(const id of K.SCIENCES){ for(const q of MT.serie('police-scientifique', id, 'Tle', 1, g++, 'doux')) if(!vus.has(q.enonce)){ vus.add(q.enonce); q.chapPts = id; pool.push(q); } }
    const sc = q => D ? D.score(q) : q.enonce.length, tri = pool.slice().sort((a, b) => sc(b) - sc(a) || (a.enonce < b.enonce ? -1 : 1));
    const groupes = [['pts-suites', 'pts-fonctions', 'pts-integrales', 'pts-stats'], ['pts-cellule', 'pts-genetique', 'pts-heredite', 'pts-immunite'], ['pts-matiere', 'pts-reactions', 'pts-organique', 'pts-analyses']];
    const out = [], quota = [7, 7, 6];
    groupes.forEach((gr, i) => { for(const q of tri) if(out.filter(x => gr.includes(x.chapPts)).length < quota[i] && gr.includes(q.chapPts) && !out.includes(q)) out.push(q); });
    for(const q of tri) if(out.length < 20 && !out.includes(q)) out.push(q);
    return out.slice(0, 20);
  }
  function sujetSciences(k){
    const A = api(), liste = listeSciences(k); if(!liste.length) return sujet(k);
    A.questionsGo(liste, { titre:tx('Sujet type n° {0}', +k + 1) + ' — ' + tx('🔬 Faire l’épreuve de sciences du sujet').replace(/^\S+ /, ''), retour:'pts-sujet', examen:true, fin:z => {
      const n = Math.round(20 * z.bonnes / liste.length * 10) / 10, J = A.J(); J.ptsBlanc = J.ptsBlanc || { hist:[] }; (J.ptsBlanc.sujets = J.ptsBlanc.sujets || {})[k] = n; A.garder(); sujet(k); } });
  }
  function corrige(k){
    const A = api(), esc = A.esc, K = window.AMI_CONCOURS_PTS, T = K && K.TEXTES[+k], C = CORRIGES[+k]; if(!T) return sujets();
    const sci = listeSciences(k);
    A.poser(A.barre('matiere') + '<main class="coin-anglais pts-blanc pts-prepa pts-corrige"><h2>' + esc(tx('Corrigé')) + ' — ' + esc(tx('Sujet type n° {0}', +k + 1)) + '</h2><div lang="fr">' +
      '<section class="pts-prepa-bloc"><h3>Questions sur le texte</h3><ol>' + T.q.map(([q, b]) => '<li><strong>' + esc(q) + '</strong><br>' + esc(b) + '</li>').join('') + '</ol></section>' +
      (C ? '<section class="pts-prepa-bloc"><h3>Composition : ' + esc(T.sujet) + '</h3><p><strong>Problématique :</strong> ' + esc(C.probleme) + '</p><h4>Introduction rédigée</h4><p>' + esc(C.intro) + '</p><h4>Plan détaillé</h4>' +
        C.plan.map(([h, li]) => '<p><strong>' + esc(h) + '</strong></p><ul>' + li.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>').join('') + '<h4>Conclusion rédigée</h4><p>' + esc(C.conclusion) + '</p></section>' : '') +
      '<section class="pts-prepa-bloc"><h3>Sciences : corrections détaillées</h3><ol>' + sci.map(q => '<li><strong>' + esc(q.enonce) + '</strong><br>✅ ' + esc(q.bon) + (q.regle ? '<br><span class="petit">' + esc(q.regle) + '</span>' : '') + '</li>').join('') + '</ol></section>' +
      '</div>' + retour(esc, 'pts-sujet', String(k)) + '</main>');
  }

  M.cartes['matiere-ecran'].push(() => { const A = api(); if(A.etatMatieres().derniere !== 'police-scientifique') return '';
    return '<div class="cartes-anglais">' + M.carte('pts-3d', '', '🚨', A.esc(tx('🚨 Scène d’infraction en 3D')).replace(/^🚨 /, ''), A.esc(tx('Appartement, véhicule, départ de feu : s’équiper, photographier, révéler, prélever, sceller — et mode examen'))) + M.carte('pts-prepa', '', '📚', A.esc(tx('📚 Préparer le concours')).replace(/^📚 /, ''), A.esc(tx('Cours complets, méthodes, sujets corrigés et planning de révision'))) + '</div>'; });
  Object.assign(M.actions, {
    'pts-prepa':v => v ? page(v) : accueil(),
    'pts-cours':v => v != null && v !== '' ? coursDomaine(v) : coursAccueil(),
    'pts-sujets':() => sujets(),
    'pts-sujet':v => sujet(v || '0'),
    'pts-sujet-sciences':v => sujetSciences(v || '0'),
    'pts-corrige':v => corrige(v || '0'),
    'pts-3d':() => { try{ location.assign('scene-pts-3d.html'); }catch(e){} },
    'pts-compo-copie':v => { const K = window.AMI_CONCOURS_PTS, k = +(v || 0), T = K && K.TEXTES[k]; if(!T || !M.copieOuvrir) return sujets();
      return M.copieOuvrir({ key:'pts:compo:' + k, sorte:'pts', titre:'Concours PTS — composition : « ' + T.titre + ' »', sujet:T.sujet, texteSujet:'« ' + T.titre + ' »\n\n' + T.texte.join('\n\n'), duree:150 }); },
    'pts-oral-copie':v => { const K = window.AMI_CONCOURS_PTS, L = /^i/.test(v || '') ? K && K.JURY_ING : K && K.JURY, q = L && L[+String(v || '').slice(1)]; if(!q || !M.copieOuvrir) return accueil();
      return M.copieOuvrir({ key:'pts:oral:' + v, sorte:'pts-oral', titre:'Concours PTS — question du jury', sujet:q[0], duree:4 }); }
  });
  window.AMI_PREPA_PTS = { MODE_IA, GUIDE, METH_TEXTE, METH_SCIENCES, METH_PSYCHO, METH_ORAL, PLANNING, CORRIGES, PAGES, listeSciences };
})();
