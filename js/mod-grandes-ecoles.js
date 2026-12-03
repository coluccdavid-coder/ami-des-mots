// Ami des mots — v10.94 : 🏛️ ESPACE GRANDES ÉCOLES, sur l'écran de la matière « Grandes écoles » (comme l'espace avocat en Droit).
// • Un concours blanc (40 questions, 60 min) de niveau concours : maths, physique, informatique — chronométré, sans vanne, corrigé à la fin.
// • Une révision des établissements (X, Paris-Saclay, Paris Cité) et de la méthode, avec les vannes de Plumo.
// • Un conseiller d'orientation : des pistes calculées ici, sans serveur, à partir de choix dans des listes fermées ;
//   puis, si le serveur du jeu a l'IA, Plumo commente le profil (serveur-php/orientation.php, rien de personnel n'est envoyé).
// • « Ce qui change » : ce que la veille a lu sur les sites officiels du supérieur (système 'sp'), affiché seulement après
//   validation par un adulte (jamais publié seul, voir VEILLE_JAMAIS_AUTO dans serveur-php/veille-publier.php).
// Contenu éducatif : les informations officielles à jour restent celles des écoles, de Parcoursup et de l'Onisep.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  if(!M.cartes['matiere-ecran']) M.cartes['matiere-ecran'] = [];
  M.textes({
    '🏛️ Espace grandes écoles':['🏛️ Grandes écoles space', '🏛️ Espacio grandes escuelas', '🏛️ Bereich Grandes écoles', '🏛️ Spazio grandes écoles', '🏛️ Espaço grandes écoles'],
    'Concours blanc, X, Paris-Saclay, Paris Cité, conseiller d’orientation et veille officielle':['Mock exam, X, Paris-Saclay, Paris Cité, guidance adviser and official updates', 'Concurso de prueba, X, Paris-Saclay, Paris Cité, orientador y novedades oficiales', 'Probewettbewerb, X, Paris-Saclay, Paris Cité, Studienberatung und offizielle Neuigkeiten', 'Concorso di prova, X, Paris-Saclay, Paris Cité, orientatore e novità ufficiali', 'Concurso simulado, X, Paris-Saclay, Paris Cité, orientador e novidades oficiais'],
    'Après le bac : une prépa, une licence ou un Bachelor ; puis les concours ou les admissions sur dossier. Les règles changent chaque année : seuls les sites officiels font foi.':['After the baccalauréat: a prépa, a licence or a Bachelor; then competitive exams or admission on application. The rules change every year: only official websites are authoritative.', 'Después del bachillerato: una prépa, una licence o un Bachelor; luego los concursos o la admisión por expediente. Las reglas cambian cada año: solo cuentan los sitios oficiales.', 'Nach dem Abitur: eine Prépa, eine Licence oder ein Bachelor; danach Auswahlprüfungen oder Zulassung nach Bewerbungsunterlagen. Die Regeln ändern sich jedes Jahr: Maßgeblich sind nur die offiziellen Websites.', 'Dopo la maturità: una prépa, una licence o un Bachelor; poi i concorsi o l’ammissione per titoli. Le regole cambiano ogni anno: fanno fede solo i siti ufficiali.', 'Depois do secundário: uma prépa, uma licence ou um Bachelor; depois os concursos ou a admissão por candidatura. As regras mudam todos os anos: só os sites oficiais fazem fé.'],
    '📝 Concours blanc':['📝 Mock competitive exam', '📝 Concurso de prueba', '📝 Probewettbewerb', '📝 Concorso di prova', '📝 Concurso simulado'],
    '{0} questions · {1} min · maths, physique, informatique · sans vanne, corrigé à la fin':['{0} questions · {1} min · maths, physics, computer science · no teasing, corrected at the end', '{0} preguntas · {1} min · matemáticas, física, informática · sin bromas, corregido al final', '{0} Fragen · {1} Min. · Mathematik, Physik, Informatik · ohne Sprüche, am Ende korrigiert', '{0} domande · {1} min · matematica, fisica, informatica · senza battute, corretto alla fine', '{0} perguntas · {1} min · matemática, física, informática · sem piadas, corrigido no fim'],
    '🔁 Révision : écoles et méthode':['🔁 Revision: schools and method', '🔁 Repaso: escuelas y método', '🔁 Wiederholung: Hochschulen und Methode', '🔁 Ripasso: scuole e metodo', '🔁 Revisão: escolas e método'],
    '20 questions sur l’X, Paris-Saclay, Paris Cité et les concours, avec les vannes de Plumo':['20 questions on the X, Paris-Saclay, Paris Cité and competitive exams, with Plumo’s teasing', '20 preguntas sobre la X, Paris-Saclay, Paris Cité y los concursos, con las bromas de Plumo', '20 Fragen zur X, zu Paris-Saclay, Paris Cité und den Auswahlprüfungen, mit Plumos Sprüchen', '20 domande sulla X, Paris-Saclay, Paris Cité e i concorsi, con le battute di Plumo', '20 perguntas sobre a X, Paris-Saclay, Paris Cité e os concursos, com as piadas do Plumo'],
    '🧭 Conseiller d’orientation':['🧭 Guidance adviser', '🧭 Orientador', '🧭 Studienberatung', '🧭 Orientatore', '🧭 Orientador'],
    'Tes spécialités et tes goûts → des pistes de prépas, licences et écoles':['Your specialities and interests → ideas for prépas, degrees and schools', 'Tus especialidades y gustos → ideas de prépas, licencias y escuelas', 'Deine Schwerpunktfächer und Interessen → Ideen für Prépas, Studiengänge und Hochschulen', 'Le tue specialità e i tuoi gusti → idee di prépa, lauree e scuole', 'As tuas especialidades e gostos → ideias de prépas, licenciaturas e escolas'],
    '📚 Les chapitres':['📚 The chapters', '📚 Los capítulos', '📚 Die Kapitel', '📚 I capitoli', '📚 Os capítulos'],
    '🔗 Sites officiels':['🔗 Official websites', '🔗 Sitios oficiales', '🔗 Offizielle Websites', '🔗 Siti ufficiali', '🔗 Sites oficiais'],
    '📰 Ce qui change':['📰 What is changing', '📰 Lo que cambia', '📰 Was sich ändert', '📰 Cosa cambia', '📰 O que muda'],
    'Lu sur les sites officiels par la veille, et vérifié par un adulte avant d’être affiché.':['Read on official websites by the watch, and checked by an adult before being shown.', 'Leído en los sitios oficiales por el seguimiento y revisado por un adulto antes de mostrarse.', 'Von der Beobachtung auf offiziellen Websites gelesen und vor der Anzeige von einem Erwachsenen geprüft.', 'Letto sui siti ufficiali dal monitoraggio e verificato da un adulto prima di essere mostrato.', 'Lido nos sites oficiais pelo acompanhamento e verificado por um adulto antes de ser mostrado.'],
    'Rien de nouveau pour l’instant : les informations ci-dessus sont celles de décembre 2026.':['Nothing new for now: the information above dates from December 2026.', 'Nada nuevo por ahora: la información de arriba es de diciembre de 2026.', 'Vorerst nichts Neues: Die Angaben oben stammen vom Dezember 2026.', 'Niente di nuovo per ora: le informazioni qui sopra sono di dicembre 2026.', 'Nada de novo por agora: as informações acima são de dezembro de 2026.'],
    'Note : {0}/20':['Mark: {0}/20', 'Nota: {0}/20', 'Note: {0}/20', 'Voto: {0}/20', 'Nota: {0}/20'],
    '{0} bonnes réponses sur {1}':['{0} correct answers out of {1}', '{0} respuestas correctas de {1}', '{0} richtige Antworten von {1}', '{0} risposte giuste su {1}', '{0} respostas certas em {1}'],
    'À revoir':['To review', 'Para repasar', 'Zum Wiederholen', 'Da ripassare', 'A rever'],
    'Bonne réponse :':['Correct answer:', 'Respuesta correcta:', 'Richtige Antwort:', 'Risposta giusta:', 'Resposta certa:'],
    'Ta réponse :':['Your answer:', 'Tu respuesta:', 'Deine Antwort:', 'La tua risposta:', 'A tua resposta:'],
    'Pas de réponse (temps écoulé).':['No answer (time is up).', 'Sin respuesta (se acabó el tiempo).', 'Keine Antwort (Zeit abgelaufen).', 'Nessuna risposta (tempo scaduto).', 'Sem resposta (o tempo acabou).'],
    '🔁 Recommencer':['🔁 Try again', '🔁 Volver a empezar', '🔁 Noch einmal', '🔁 Ricomincia', '🔁 Recomeçar'],
    'Ta classe':['Your year', 'Tu curso', 'Deine Klasse', 'La tua classe', 'O teu ano'],
    'Ta voie':['Your track', 'Tu vía', 'Dein Zweig', 'Il tuo indirizzo', 'A tua via'],
    'voie générale':['general track', 'vía general', 'allgemeiner Zweig', 'indirizzo generale', 'via geral'],
    'voie technologique':['technological track', 'vía tecnológica', 'technologischer Zweig', 'indirizzo tecnologico', 'via tecnológica'],
    'voie professionnelle':['vocational track', 'vía profesional', 'beruflicher Zweig', 'indirizzo professionale', 'via profissional'],
    'déjà dans le supérieur':['already in higher education', 'ya en la educación superior', 'schon im Studium', 'già all’università', 'já no ensino superior'],
    'Tes spécialités (ou ta série)':['Your specialities (or your series)', 'Tus especialidades (o tu serie)', 'Deine Schwerpunktfächer (oder dein Zweig)', 'Le tue specialità (o la tua serie)', 'As tuas especialidades (ou a tua série)'],
    'Ce que tu aimes':['What you like', 'Lo que te gusta', 'Was du magst', 'Cosa ti piace', 'O que gostas'],
    'Ce que tu vises':['What you are aiming for', 'Lo que buscas', 'Was du anstrebst', 'Cosa vuoi raggiungere', 'O que pretendes'],
    'Pour poser tes propres questions à Plumo, un parent doit d’abord l’autoriser (Espace parents).':['To ask Plumo your own questions, a parent must allow it first (Parents’ area).', 'Para hacer tus propias preguntas a Plumo, un padre o una madre debe autorizarlo antes (Espacio de padres).', 'Um Plumo eigene Fragen zu stellen, muss ein Elternteil es zuerst erlauben (Elternbereich).', 'Per fare le tue domande a Plumo, un genitore deve prima autorizzarlo (Area genitori).', 'Para fazeres as tuas próprias perguntas ao Plumo, um pai ou uma mãe tem de o autorizar primeiro (Espaço dos pais).'],   // v12.30
    'Une question pour Plumo ? (facultatif, sans rien de personnel)':['A question for Plumo? (optional, nothing personal)', '¿Una pregunta para Plumo? (opcional, nada personal)', 'Eine Frage an Plumo? (freiwillig, nichts Persönliches)', 'Una domanda per Plumo? (facoltativa, niente di personale)', 'Uma pergunta para o Plumo? (opcional, nada pessoal)'],
    '🧭 Voir mes pistes':['🧭 See my options', '🧭 Ver mis opciones', '🧭 Meine Möglichkeiten ansehen', '🧭 Vedi le mie opzioni', '🧭 Ver as minhas opções'],
    '🤖 Demander à Plumo':['🤖 Ask Plumo', '🤖 Preguntar a Plumo', '🤖 Plumo fragen', '🤖 Chiedi a Plumo', '🤖 Perguntar ao Plumo'],
    'Choisis ta classe et au moins une spécialité ou un goût.':['Choose your year and at least one speciality or interest.', 'Elige tu curso y al menos una especialidad o un gusto.', 'Wähle deine Klasse und mindestens ein Fach oder ein Interesse.', 'Scegli la tua classe e almeno una specialità o un interesse.', 'Escolhe o teu ano e pelo menos uma especialidade ou um gosto.'],
    'Pas de lien, d’adresse ni de numéro dans ta question.':['No link, address or number in your question.', 'Nada de enlaces, direcciones ni números en tu pregunta.', 'Keine Links, Adressen oder Nummern in deiner Frage.', 'Niente link, indirizzi o numeri nella tua domanda.', 'Nada de ligações, endereços nem números na tua pergunta.'],
    '⏳ Plumo réfléchit à ton orientation…':['⏳ Plumo is thinking about your options…', '⏳ Plumo está pensando en tu orientación…', '⏳ Plumo denkt über deine Möglichkeiten nach…', '⏳ Plumo sta pensando al tuo orientamento…', '⏳ O Plumo está a pensar na tua orientação…'],
    'Plumo ne répond pas pour l’instant. Réessaie plus tard.':['Plumo isn’t answering right now. Try again later.', 'Plumo no responde por ahora. Inténtalo más tarde.', 'Plumo antwortet gerade nicht. Versuch es später noch einmal.', 'Plumo non risponde per ora. Riprova più tardi.', 'O Plumo não responde por agora. Tenta mais tarde.'],
    'Plus de plumes magiques : demande à un adulte (écran ✨ Plus).':['No more magic feathers: ask an adult (✨ Plus screen).', 'No quedan plumas mágicas: pídeselo a un adulto (pantalla ✨ Plus).', 'Keine Zauberfedern mehr: Frag einen Erwachsenen (Bildschirm ✨ Plus).', 'Piume magiche finite: chiedi a un adulto (schermata ✨ Plus).', 'Acabaram as penas mágicas: pede a um adulto (ecrã ✨ Plus).'],
    'Tes pistes':['Your options', 'Tus opciones', 'Deine Möglichkeiten', 'Le tue opzioni', 'As tuas opções'],
    'Ces pistes sont des idées, pas une décision : parles-en avec ton professeur principal ou un psychologue de l’Éducation nationale (Psy-EN), et va aux journées portes ouvertes.':['These options are ideas, not a decision: talk them over with your form tutor or a national education guidance psychologist (Psy-EN), and go to open days.', 'Estas opciones son ideas, no una decisión: háblalo con tu tutor o con un psicólogo de la Educación nacional (Psy-EN) y ve a las jornadas de puertas abiertas.', 'Diese Möglichkeiten sind Ideen, keine Entscheidung: Sprich mit deiner Klassenleitung oder einer Schulpsychologin bzw. einem Schulpsychologen (Psy-EN) und geh zu Tagen der offenen Tür.', 'Queste opzioni sono idee, non una decisione: parlane con il tuo insegnante coordinatore o con uno psicologo dell’istruzione (Psy-EN), e vai agli open day.', 'Estas opções são ideias, não uma decisão: fala com o teu diretor de turma ou com um psicólogo da Educação nacional (Psy-EN) e vai aos dias abertos.'],
    'Contenu éducatif : les informations à jour (dates, places, coefficients) sont celles des sites officiels des écoles, de Parcoursup et de l’Onisep.':['Educational content: up-to-date information (dates, places, coefficients) is on the official websites of the schools, Parcoursup and Onisep.', 'Contenido educativo: la información actualizada (fechas, plazas, coeficientes) es la de los sitios oficiales de las escuelas, de Parcoursup y de Onisep.', 'Lerninhalt: Aktuelle Angaben (Termine, Plätze, Gewichtungen) stehen auf den offiziellen Websites der Hochschulen, von Parcoursup und Onisep.', 'Contenuto educativo: le informazioni aggiornate (date, posti, coefficienti) sono quelle dei siti ufficiali delle scuole, di Parcoursup e dell’Onisep.', 'Conteúdo educativo: as informações atualizadas (datas, vagas, coeficientes) são as dos sites oficiais das escolas, do Parcoursup e do Onisep.']
  });
  // Les choix du conseiller : mêmes listes fermées que serveur-php/orientation.php.
  const VOIES = [['generale', 'voie générale'], ['techno', 'voie technologique'], ['pro', 'voie professionnelle'], ['sup', 'déjà dans le supérieur']];
  const SPES = [['maths', 'Maths'], ['expertes', 'Maths expertes'], ['pc', 'Physique-chimie'], ['svt', 'SVT'], ['nsi', 'NSI'], ['si', 'SI'], ['ses', 'SES'], ['hggsp', 'HGGSP'], ['hlp', 'HLP'], ['llcer', 'LLCER'], ['sti2d', 'STI2D'], ['stl', 'STL'], ['st2s', 'ST2S'], ['stmg', 'STMG']];
  const GOUTS = [['maths', '➗'], ['physique', '⚛️'], ['info', '💻'], ['vivant', '🌱'], ['sante', '🩺'], ['ingenierie', '🛠️'], ['recherche', '🔬'], ['enseigner', '👩‍🏫'], ['langues', '🗣️'], ['international', '🌍']];
  const VISES = ['x', 'ingenieur', 'ens', 'universite', 'sante', 'bachelor', 'indecis'];
  const CLASSES = ['2nde', '1re', 'Tle', 'Sup'];
  M.textes({
    'les maths':['maths', 'las matemáticas', 'Mathematik', 'la matematica', 'a matemática'], 'la physique':['physics', 'la física', 'Physik', 'la fisica', 'a física'],
    'l’informatique':['computer science', 'la informática', 'Informatik', 'l’informatica', 'a informática'], 'le vivant et l’environnement':['life sciences and the environment', 'los seres vivos y el medio ambiente', 'Lebewesen und Umwelt', 'i viventi e l’ambiente', 'os seres vivos e o ambiente'],
    'la santé et le soin':['health and care', 'la salud y los cuidados', 'Gesundheit und Pflege', 'la salute e la cura', 'a saúde e os cuidados'], 'construire, concevoir':['building, designing', 'construir, diseñar', 'bauen, entwerfen', 'costruire, progettare', 'construir, conceber'],
    'la recherche':['research', 'la investigación', 'Forschung', 'la ricerca', 'a investigação'], 'enseigner':['teaching', 'enseñar', 'unterrichten', 'insegnare', 'ensinar'],
    'les langues':['languages', 'los idiomas', 'Sprachen', 'le lingue', 'as línguas'], 'l’international':['international life', 'lo internacional', 'Internationales', 'l’internazionale', 'o internacional'],
    'l’École polytechnique':['the École polytechnique', 'la École polytechnique', 'die École polytechnique', 'l’École polytechnique', 'a École polytechnique'], 'une école d’ingénieurs':['an engineering school', 'una escuela de ingenieros', 'eine Ingenieurhochschule', 'una scuola di ingegneria', 'uma escola de engenharia'],
    'une école normale supérieure':['an école normale supérieure', 'una école normale supérieure', 'eine École normale supérieure', 'una école normale supérieure', 'uma école normale supérieure'], 'l’université (licence, master, doctorat)':['university (bachelor’s, master’s, PhD)', 'la universidad (grado, máster, doctorado)', 'die Universität (Bachelor, Master, Promotion)', 'l’università (laurea, magistrale, dottorato)', 'a universidade (licenciatura, mestrado, doutoramento)'],
    'les études de santé':['health studies', 'los estudios de salud', 'ein Gesundheitsstudium', 'gli studi sanitari', 'os estudos de saúde'], 'un Bachelor':['a Bachelor', 'un Bachelor', 'einen Bachelor', 'un Bachelor', 'um Bachelor'], 'je ne sais pas encore':['I don’t know yet', 'todavía no lo sé', 'ich weiß es noch nicht', 'non lo so ancora', 'ainda não sei']
  });
  const NOM_GOUT = { maths:'les maths', physique:'la physique', info:'l’informatique', vivant:'le vivant et l’environnement', sante:'la santé et le soin', ingenierie:'construire, concevoir', recherche:'la recherche', enseigner:'enseigner', langues:'les langues', international:'l’international' };
  const NOM_VISE = { x:'l’École polytechnique', ingenieur:'une école d’ingénieurs', ens:'une école normale supérieure', universite:'l’université (licence, master, doctorat)', sante:'les études de santé', bachelor:'un Bachelor', indecis:'je ne sais pas encore' };

  // Pistes calculées ici, sans serveur : [clé, titre, explication]. Chaque texte est traduit plus bas.
  const PISTES = {
    prepaMP:['Prépa MPSI ou MP2I', 'Deux ans intenses de maths, physique et informatique, puis les concours (X-ENS, Centrale-Supélec, Mines-Ponts, CCINP…). Les vœux se font sur Parcoursup.'],
    prepaPC:['Prépa PCSI', 'Physique et chimie à haute dose, avec des maths ; elle mène aux filières PC ou PSI et à leurs concours.'],
    prepaBCPST:['Prépa BCPST', 'Biologie, chimie, physique et sciences de la Terre : vers les écoles d’agronomie (comme AgroParisTech), vétérinaires, de géologie, et aussi l’X ou les ENS.'],
    prepaTSI:['Prépa TSI ou BUT', 'Pour les bacheliers STI2D ou STL : la prépa TSI mène aux concours d’ingénieurs ; un BUT (en IUT, 3 ans) permet aussi d’intégrer une école ensuite.'],
    x:['L’École polytechnique', 'Cycle ingénieur : après une prépa (sept filières) ou par la voie universitaire (FUF). Bachelor de l’X : juste après le bac, en anglais, sur dossier.'],
    ens:['Une école normale supérieure', 'Pour la recherche et l’enseignement : on y entre surtout après une prépa ; l’ENS Paris-Saclay fait partie de l’Université Paris-Saclay.'],
    licence:['Une licence ou une double licence', 'À l’université (comme Paris-Saclay ou Paris Cité) : un très bon niveau dans une ou deux disciplines, puis un master, un doctorat, ou une grande école par les voies universitaires.'],
    sante:['La licence portail santé (rentrée 2027)', 'Elle remplace le PASS et la L.AS : deux candidatures possibles vers médecine, maïeutique, odontologie, pharmacie et kinésithérapie, avec au moins 10/20 dans chaque bloc.'],
    bachelor:['Un Bachelor', 'Trois ans après le bac, souvent en anglais, avec le grade de licence quand il est reconnu par l’État (comme celui de l’X).'],
    lettres:['Prépa littéraire, économique ou une licence', 'Si tu aimes les langues ou les sciences humaines : prépa A/L, B/L ou ECG, licence de langues ou double licence ; les ENS et beaucoup d’écoles recrutent aussi par ces voies.'],
    parler:['Parles-en autour de toi', 'Ton professeur principal, un Psy-EN au lycée ou au CIO, et les étudiants rencontrés aux journées portes ouvertes t’aideront à préciser ton projet.']
  };
  const P_TR = {
    'Prépa MPSI ou MP2I':['MPSI or MP2I prépa', 'Prépa MPSI o MP2I', 'Prépa MPSI oder MP2I', 'Prépa MPSI o MP2I', 'Prépa MPSI ou MP2I'],
    'Deux ans intenses de maths, physique et informatique, puis les concours (X-ENS, Centrale-Supélec, Mines-Ponts, CCINP…). Les vœux se font sur Parcoursup.':['Two intense years of maths, physics and computer science, then the competitive exams (X-ENS, Centrale-Supélec, Mines-Ponts, CCINP…). Applications go through Parcoursup.', 'Dos años intensos de matemáticas, física e informática, y luego los concursos (X-ENS, Centrale-Supélec, Mines-Ponts, CCINP…). Las solicitudes se hacen en Parcoursup.', 'Zwei intensive Jahre Mathematik, Physik und Informatik, danach die Auswahlprüfungen (X-ENS, Centrale-Supélec, Mines-Ponts, CCINP…). Beworben wird über Parcoursup.', 'Due anni intensi di matematica, fisica e informatica, poi i concorsi (X-ENS, Centrale-Supélec, Mines-Ponts, CCINP…). Le domande si fanno su Parcoursup.', 'Dois anos intensos de matemática, física e informática e depois os concursos (X-ENS, Centrale-Supélec, Mines-Ponts, CCINP…). As candidaturas fazem-se no Parcoursup.'],
    'Prépa PCSI':['PCSI prépa', 'Prépa PCSI', 'Prépa PCSI', 'Prépa PCSI', 'Prépa PCSI'],
    'Physique et chimie à haute dose, avec des maths ; elle mène aux filières PC ou PSI et à leurs concours.':['Plenty of physics and chemistry, with maths; it leads to the PC or PSI tracks and their competitive exams.', 'Física y química en grandes dosis, con matemáticas; lleva a las vías PC o PSI y a sus concursos.', 'Viel Physik und Chemie, dazu Mathematik; sie führt zu den Zweigen PC oder PSI und ihren Auswahlprüfungen.', 'Fisica e chimica in grandi dosi, con la matematica; porta agli indirizzi PC o PSI e ai loro concorsi.', 'Física e química em grande dose, com matemática; leva às vias PC ou PSI e aos seus concursos.'],
    'Prépa BCPST':['BCPST prépa', 'Prépa BCPST', 'Prépa BCPST', 'Prépa BCPST', 'Prépa BCPST'],
    'Biologie, chimie, physique et sciences de la Terre : vers les écoles d’agronomie (comme AgroParisTech), vétérinaires, de géologie, et aussi l’X ou les ENS.':['Biology, chemistry, physics and earth sciences: towards agronomy schools (such as AgroParisTech), veterinary and geology schools, and also the X or the ENS.', 'Biología, química, física y ciencias de la Tierra: hacia las escuelas de agronomía (como AgroParisTech), de veterinaria, de geología, y también la X o las ENS.', 'Biologie, Chemie, Physik und Geowissenschaften: zu Agrarhochschulen (wie AgroParisTech), Tiermedizin, Geologie, aber auch zur X oder zu den ENS.', 'Biologia, chimica, fisica e scienze della Terra: verso le scuole di agronomia (come AgroParisTech), veterinaria, geologia, e anche la X o le ENS.', 'Biologia, química, física e ciências da Terra: rumo às escolas de agronomia (como a AgroParisTech), de veterinária, de geologia, e também a X ou as ENS.'],
    'Prépa TSI ou BUT':['TSI prépa or BUT', 'Prépa TSI o BUT', 'Prépa TSI oder BUT', 'Prépa TSI o BUT', 'Prépa TSI ou BUT'],
    'Pour les bacheliers STI2D ou STL : la prépa TSI mène aux concours d’ingénieurs ; un BUT (en IUT, 3 ans) permet aussi d’intégrer une école ensuite.':['For STI2D or STL students: the TSI prépa leads to engineering exams; a BUT (at an IUT, 3 years) can also lead to a school afterwards.', 'Para los bachilleres STI2D o STL: la prépa TSI lleva a los concursos de ingenieros; un BUT (en un IUT, 3 años) también permite entrar después en una escuela.', 'Für Abiturientinnen und Abiturienten aus STI2D oder STL: Die Prépa TSI führt zu den Ingenieur-Auswahlprüfungen; ein BUT (am IUT, 3 Jahre) öffnet danach ebenfalls den Weg an eine Hochschule.', 'Per i diplomati STI2D o STL: la prépa TSI porta ai concorsi di ingegneria; un BUT (in un IUT, 3 anni) permette anche di entrare poi in una scuola.', 'Para os alunos de STI2D ou STL: a prépa TSI leva aos concursos de engenharia; um BUT (num IUT, 3 anos) também permite entrar depois numa escola.'],
    'L’École polytechnique':['The École polytechnique', 'La École polytechnique', 'Die École polytechnique', 'L’École polytechnique', 'A École polytechnique'],
    'Cycle ingénieur : après une prépa (sept filières) ou par la voie universitaire (FUF). Bachelor de l’X : juste après le bac, en anglais, sur dossier.':['Engineering programme: after a prépa (seven tracks) or through the university route (FUF). The X Bachelor: straight after the baccalauréat, in English, on application.', 'Ciclo de ingeniero: después de una prépa (siete vías) o por la vía universitaria (FUF). Bachelor de la X: justo después del bachillerato, en inglés, por expediente.', 'Ingenieurstudium: nach einer Prépa (sieben Zweige) oder über den Hochschulweg (FUF). Bachelor der X: direkt nach dem Abitur, auf Englisch, nach Bewerbungsunterlagen.', 'Ciclo di ingegneria: dopo una prépa (sette indirizzi) o per la via universitaria (FUF). Bachelor della X: subito dopo la maturità, in inglese, per titoli.', 'Ciclo de engenharia: depois de uma prépa (sete vias) ou pela via universitária (FUF). Bachelor da X: logo depois do secundário, em inglês, por candidatura.'],
    'Une école normale supérieure':['An école normale supérieure', 'Una école normale supérieure', 'Eine École normale supérieure', 'Una école normale supérieure', 'Uma école normale supérieure'],
    'Pour la recherche et l’enseignement : on y entre surtout après une prépa ; l’ENS Paris-Saclay fait partie de l’Université Paris-Saclay.':['For research and teaching: you mostly get in after a prépa; ENS Paris-Saclay is part of Université Paris-Saclay.', 'Para la investigación y la enseñanza: se entra sobre todo después de una prépa; la ENS Paris-Saclay forma parte de la Université Paris-Saclay.', 'Für Forschung und Lehre: Man kommt vor allem nach einer Prépa hinein; die ENS Paris-Saclay gehört zur Université Paris-Saclay.', 'Per la ricerca e l’insegnamento: si entra soprattutto dopo una prépa; l’ENS Paris-Saclay fa parte dell’Université Paris-Saclay.', 'Para a investigação e o ensino: entra-se sobretudo depois de uma prépa; a ENS Paris-Saclay faz parte da Université Paris-Saclay.'],
    'Une licence ou une double licence':['A degree or a double degree', 'Una licencia o una doble licencia', 'Ein Bachelorstudium oder ein Doppelstudium', 'Una laurea o una doppia laurea', 'Uma licenciatura ou uma dupla licenciatura'],
    'À l’université (comme Paris-Saclay ou Paris Cité) : un très bon niveau dans une ou deux disciplines, puis un master, un doctorat, ou une grande école par les voies universitaires.':['At university (such as Paris-Saclay or Paris Cité): a very good level in one or two subjects, then a master’s, a PhD, or a grande école through the university routes.', 'En la universidad (como Paris-Saclay o Paris Cité): un muy buen nivel en una o dos disciplinas, luego un máster, un doctorado o una gran escuela por las vías universitarias.', 'An der Universität (wie Paris-Saclay oder Paris Cité): ein sehr gutes Niveau in einem oder zwei Fächern, danach ein Master, eine Promotion oder eine Grande école über die Hochschulwege.', 'All’università (come Paris-Saclay o Paris Cité): un ottimo livello in una o due discipline, poi una magistrale, un dottorato o una grande école per le vie universitarie.', 'Na universidade (como Paris-Saclay ou Paris Cité): um nível muito bom numa ou duas disciplinas, depois um mestrado, um doutoramento ou uma grande école pelas vias universitárias.'],
    'La licence portail santé (rentrée 2027)':['The health gateway degree (from autumn 2027)', 'La licencia portal salud (curso 2027)', 'Die Licence portail santé (ab Herbst 2027)', 'La licence portail santé (dall’autunno 2027)', 'A licence portail santé (a partir de 2027)'],
    'Elle remplace le PASS et la L.AS : deux candidatures possibles vers médecine, maïeutique, odontologie, pharmacie et kinésithérapie, avec au moins 10/20 dans chaque bloc.':['It replaces PASS and L.AS: two possible applications to medicine, midwifery, dentistry, pharmacy and physiotherapy, with at least 10/20 in each block.', 'Sustituye al PASS y a la L.AS: dos candidaturas posibles a medicina, matronería, odontología, farmacia y fisioterapia, con al menos 10/20 en cada bloque.', 'Sie ersetzt PASS und L.AS: zwei mögliche Bewerbungen für Medizin, Hebammenkunde, Zahnmedizin, Pharmazie und Physiotherapie, mit mindestens 10/20 in jedem Block.', 'Sostituisce il PASS e la L.AS: due candidature possibili per medicina, ostetricia, odontoiatria, farmacia e fisioterapia, con almeno 10/20 in ogni blocco.', 'Substitui o PASS e a L.AS: duas candidaturas possíveis a medicina, obstetrícia, medicina dentária, farmácia e fisioterapia, com pelo menos 10/20 em cada bloco.'],
    'Un Bachelor':['A Bachelor', 'Un Bachelor', 'Ein Bachelor', 'Un Bachelor', 'Um Bachelor'],
    'Trois ans après le bac, souvent en anglais, avec le grade de licence quand il est reconnu par l’État (comme celui de l’X).':['Three years after the baccalauréat, often in English, with the licence degree level when it is state-recognised (like the X’s).', 'Tres años después del bachillerato, a menudo en inglés, con el grado de licencia cuando está reconocido por el Estado (como el de la X).', 'Drei Jahre nach dem Abitur, oft auf Englisch, mit dem Licence-Grad, wenn er staatlich anerkannt ist (wie der der X).', 'Tre anni dopo la maturità, spesso in inglese, con il grado di licence quando è riconosciuto dallo Stato (come quello della X).', 'Três anos depois do secundário, muitas vezes em inglês, com o grau de licence quando é reconhecido pelo Estado (como o da X).'],
    'Prépa littéraire, économique ou une licence':['Humanities or economics prépa, or a degree', 'Prépa literaria, económica o una licencia', 'Geisteswissenschaftliche oder wirtschaftliche Prépa oder ein Studium', 'Prépa letteraria, economica o una laurea', 'Prépa literária, económica ou uma licenciatura'],
    'Si tu aimes les langues ou les sciences humaines : prépa A/L, B/L ou ECG, licence de langues ou double licence ; les ENS et beaucoup d’écoles recrutent aussi par ces voies.':['If you like languages or the humanities: A/L, B/L or ECG prépa, a languages degree or a double degree; the ENS and many schools also recruit through these routes.', 'Si te gustan los idiomas o las humanidades: prépa A/L, B/L o ECG, licencia de idiomas o doble licencia; las ENS y muchas escuelas también reclutan por estas vías.', 'Wenn du Sprachen oder Geisteswissenschaften magst: Prépa A/L, B/L oder ECG, ein Sprachstudium oder ein Doppelstudium; die ENS und viele Hochschulen nehmen auch über diese Wege auf.', 'Se ti piacciono le lingue o le scienze umane: prépa A/L, B/L o ECG, laurea in lingue o doppia laurea; le ENS e molte scuole reclutano anche per queste vie.', 'Se gostas de línguas ou de ciências humanas: prépa A/L, B/L ou ECG, licenciatura em línguas ou dupla licenciatura; as ENS e muitas escolas também recrutam por estas vias.'],
    'Parles-en autour de toi':['Talk about it', 'Háblalo con otras personas', 'Sprich mit anderen darüber', 'Parlane con chi ti sta intorno', 'Fala sobre isso'],
    'Ton professeur principal, un Psy-EN au lycée ou au CIO, et les étudiants rencontrés aux journées portes ouvertes t’aideront à préciser ton projet.':['Your form tutor, a Psy-EN at school or at the CIO, and the students you meet at open days will help you clarify your plans.', 'Tu tutor, un Psy-EN en el instituto o en el CIO, y los estudiantes que conozcas en las jornadas de puertas abiertas te ayudarán a precisar tu proyecto.', 'Deine Klassenleitung, eine Psy-EN-Fachkraft an der Schule oder im CIO und die Studierenden, die du an Tagen der offenen Tür triffst, helfen dir, dein Vorhaben zu klären.', 'Il tuo insegnante coordinatore, uno Psy-EN al liceo o al CIO e gli studenti incontrati agli open day ti aiuteranno a precisare il tuo progetto.', 'O teu diretor de turma, um Psy-EN na escola ou no CIO e os estudantes que conheceres nos dias abertos vão ajudar-te a precisar o teu projeto.']
  };
  M.textes(P_TR);
  // Règles simples, lisibles par un adulte : on part des spécialités, des goûts et de l'objectif.
  function pistes(p){
    const s = new Set(p.specialites), g = new Set(p.gouts), r = [], ajouter = k => { if(!r.includes(k)) r.push(k); };
    const scienti = s.has('maths') || s.has('expertes'), techno = s.has('sti2d') || s.has('stl');
    if(p.vise === 'sante' || g.has('sante') || s.has('st2s')) ajouter('sante');
    if(p.vise === 'x') ajouter('x');
    if(techno) ajouter('prepaTSI');
    if(scienti && (g.has('maths') || g.has('info') || s.has('nsi') || s.has('expertes'))) ajouter('prepaMP');
    if(scienti && (g.has('physique') || g.has('ingenierie') || s.has('pc') || s.has('si'))) ajouter('prepaPC');
    if(s.has('svt') || g.has('vivant')) ajouter('prepaBCPST');
    if(p.vise === 'ens' || g.has('recherche') || g.has('enseigner')) ajouter('ens');
    if(p.vise === 'universite' || g.has('recherche') || !scienti) ajouter('licence');
    if(p.vise === 'bachelor' || g.has('international')) ajouter('bachelor');
    if(g.has('langues') || s.has('hlp') || s.has('llcer') || s.has('hggsp') || s.has('ses')) ajouter('lettres');
    if((p.vise === 'ingenieur' || p.vise === 'x') && !scienti && !techno) ajouter('licence');
    ajouter('parler');
    return r.slice(0, 5);
  }

  const ETABLISSEMENTS = [
    ['🎖️', 'L’École polytechnique (l’X)', 'ge-x', [['Admission au cycle ingénieur : notices du concours', 'https://www.polytechnique.edu/admission-cycle-ingenieur/documentation/notices'], ['Candidats de classes préparatoires', 'https://www.polytechnique.edu/admission-cycle-ingenieur/candidats-cpge']]],
    ['🔬', 'L’Université Paris-Saclay', 'ge-saclay', [['Candidater en premier cycle', 'https://www.universite-paris-saclay.fr/admission/lyceens-entrer-luniversite/admission-premier-cycle'], ['Parcoursup à Paris-Saclay', 'https://www.universite-paris-saclay.fr/admission/lyceens-entrer-luniversite/parcoursup']]],
    ['🩺', 'L’Université Paris Cité', 'ge-paris-cite', [['Faculté de Santé : offre de formation', 'https://u-paris.fr/sante/offre-de-formation/']]],
    ['🏛️', 'Ministère de l’Enseignement supérieur', 'ge-orientation', [['La licence portail santé remplacera le PASS/LAS dès la rentrée 2027', 'https://www.enseignementsup-recherche.gouv.fr/fr/acces-aux-etudes-de-sante-la-licence-portail-sante-remplacera-le-passlas-des-la-rentree-2027-104436'], ['Parcoursup', 'https://www.parcoursup.fr/']]]
  ];

  const virg = n => String(Math.round(n * 10) / 10).replace('.', ',');
  const EPREUVES = { blanc:{ titre:'📝 Concours blanc', n:40, minutes:60, niveau:'Sup', chaps:'CONCOURS' }, revision:{ titre:'🔁 Révision : écoles et méthode', n:20, minutes:0, vannes:true, niveau:'Sup', chaps:'REVISION' } };
  function chapitres(sorte){ const G = (window.MATIERES && window.MATIERES.GRANDES_ECOLES) || {};
    return sorte === 'REVISION' ? (G.ECOLES || []).concat(G.METHODE || []) : (G[sorte] || []); }
  function liste(type){
    const MT = window.MATIERES, e = EPREUVES[type]; if(!MT || !e || !MT.trouver('grandes-ecoles')) return [];
    const m = MT.trouver('grandes-ecoles'), ids = chapitres(e.chaps).filter(id => m.chapitres.some(c => c.id === id));
    const par = Math.ceil(e.n / Math.max(1, ids.length)), graine = Math.floor(Math.random() * 1e9), l = [];
    ids.forEach((id, k) => l.push(...MT.serie('grandes-ecoles', id, e.niveau, par, graine + k, 'taquin')));
    for(let i = l.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
    return l.slice(0, e.n);
  }
  function lancer(type){
    const A = api(), e = EPREUVES[type], l = liste(type); if(!e || !l.length) return ecran();
    A.questionsGo(l, Object.assign({ titre:tx(e.titre), retour:'grandes-ecoles', fin:z => fin(type, z) }, e.vannes ? {} : { finA:Date.now() + e.minutes * 60000, sansVanne:true, examen:true }));
  }
  function fin(type, z){
    const A = api(), esc = A.esc, n = z.liste.length, err = (z.reponses || []).filter(r => !r.juste), sans = z.liste.slice(z.i);
    const item = (q, l2) => '<li><p>' + esc(q.enonce) + '</p>' + l2 + '<p>✅ ' + esc(tx('Bonne réponse :')) + ' ' + esc(q.bon) + '</p>' + (q.regle ? '<p class="petit">💡 ' + esc(q.regle) + '</p>' : '') + '</li>';
    A.poser(A.barre('grandes-ecoles') + '<main class="centre trimestre-fin ge-fin"><h2>' + esc(tx(EPREUVES[type].titre)) + '</h2><p class="gros-score">' + esc(tx('Note : {0}/20', virg(20 * z.bonnes / Math.max(1, n)))) + '</p><p>' + esc(tx('{0} bonnes réponses sur {1}', z.bonnes, n)) + '</p>' +
      (err.length || sans.length ? '<h3>' + esc(tx('À revoir')) + '</h3><ol class="correction-controle">' + err.map(r => item(r.q, '<p>❌ ' + esc(tx('Ta réponse :')) + ' ' + esc(r.choix) + '</p>')).join('') + sans.map(q => item(q, '<p>⏱️ ' + esc(tx('Pas de réponse (temps écoulé).')) + '</p>')).join('') + '</ol>' : '') +
      '<div class="actions serrees"><button class="moyen plein" data-a="ge-epreuve" data-v="' + type + '">' + esc(tx('🔁 Recommencer')) + '</button><button class="moyen" data-a="grandes-ecoles">' + esc(tx('🏛️ Espace grandes écoles')) + '</button></div></main>');
  }

  // ── Conseiller d'orientation ──
  let profil = { classe:'Tle', voie:'generale', specialites:[], gouts:[], vise:'indecis' };
  function lireProfil(){
    const d = document, coche = n => Array.from(d.querySelectorAll('input[name="' + n + '"]:checked')).map(x => x.value);
    const val = (id, ok, def) => { const e = d.getElementById(id); return e && ok.includes(e.value) ? e.value : def; };
    profil = { classe:val('ge-classe', CLASSES, 'Tle'), voie:val('ge-voie', VOIES.map(v => v[0]), 'generale'),
      specialites:coche('ge-spe').filter(x => SPES.some(s => s[0] === x)), gouts:coche('ge-gout').filter(x => GOUTS.some(g => g[0] === x)), vise:val('ge-vise', VISES, 'indecis') };
    return profil;
  }
  function orientation(){
    const A = api(), esc = A.esc, p = profil, ia = !!M.serveur('orientation.php');
    const opt = (l, v) => l.map(([k, t]) => '<option value="' + k + '"' + (k === v ? ' selected' : '') + '>' + esc(t) + '</option>').join('');
    const cases = (nom, l, sel, lib) => '<div class="ge-cases">' + l.map(([k, t]) => '<label class="ge-case"><input type="checkbox" name="' + nom + '" value="' + k + '"' + (sel.includes(k) ? ' checked' : '') + '> ' + esc(lib(k, t)) + '</label>').join('') + '</div>';
    A.poser(A.barre('grandes-ecoles') + '<main class="coin-anglais ge-orientation"><h2>' + esc(tx('🧭 Conseiller d’orientation')) + '</h2>' +
      '<section class="domaine"><label for="ge-classe">' + esc(tx('Ta classe')) + '</label> <select id="ge-classe">' + opt(CLASSES.map(c => [c, c]), p.classe) + '</select> ' +
        '<label for="ge-voie">' + esc(tx('Ta voie')) + '</label> <select id="ge-voie">' + opt(VOIES.map(([k, t]) => [k, tx(t)]), p.voie) + '</select></section>' +
      '<section class="domaine"><h3>' + esc(tx('Tes spécialités (ou ta série)')) + '</h3>' + cases('ge-spe', SPES, p.specialites, (k, t) => t) + '</section>' +
      '<section class="domaine"><h3>' + esc(tx('Ce que tu aimes')) + '</h3>' + cases('ge-gout', GOUTS, p.gouts, (k, ic) => ic + ' ' + tx(NOM_GOUT[k])) + '</section>' +
      '<section class="domaine"><label for="ge-vise">' + esc(tx('Ce que tu vises')) + '</label> <select id="ge-vise">' + opt(VISES.map(k => [k, tx(NOM_VISE[k])]), p.vise) + '</select></section>' +
      // v12.30 (audit) : la question écrite par l'élève ne part qu'avec l'accord d'un parent vérifié par le serveur ; le profil (listes fermées), si.
      (ia ? (window.AMI_ACCORD && AMI_ACCORD.ok() ? '<section class="domaine"><label for="ge-question">' + esc(tx('Une question pour Plumo ? (facultatif, sans rien de personnel)')) + '</label><textarea id="ge-question" maxlength="300" rows="2"></textarea></section>'
        : '<p class="petit">' + esc(tx('Pour poser tes propres questions à Plumo, un parent doit d’abord l’autoriser (Espace parents).')) + '</p>') : '') +
      '<div class="actions serrees"><button class="moyen plein" data-a="ge-pistes">' + esc(tx('🧭 Voir mes pistes')) + '</button>' + (ia ? '<button class="moyen" data-a="ge-ia">' + esc(tx('🤖 Demander à Plumo')) + '</button>' : '') + '</div>' +
      '<div id="ge-resultat" aria-live="polite"></div>' +
      '<p class="petit">' + esc(tx('Ces pistes sont des idées, pas une décision : parles-en avec ton professeur principal ou un psychologue de l’Éducation nationale (Psy-EN), et va aux journées portes ouvertes.')) + '</p>' +
      '<div class="actions serrees"><button class="moyen" data-a="grandes-ecoles">' + esc(tx('🏛️ Espace grandes écoles')) + '</button></div></main>');
  }
  const profilOk = p => CLASSES.includes(p.classe) && (p.specialites.length + p.gouts.length) > 0;
  function montrerPistes(){
    const A = api(), esc = A.esc, p = lireProfil(), z = document.getElementById('ge-resultat'); if(!z) return;
    if(!profilOk(p)){ z.innerHTML = '<p class="petit">' + esc(tx('Choisis ta classe et au moins une spécialité ou un goût.')) + '</p>'; return; }
    z.innerHTML = '<section class="domaine"><h3>' + esc(tx('Tes pistes')) + '</h3><ul class="ge-pistes">' + pistes(p).map(k => '<li><strong>' + esc(tx(PISTES[k][0])) + '</strong> — ' + esc(tx(PISTES[k][1])) + '</li>').join('') + '</ul></section>';
  }
  async function demanderIA(){
    const A = api(), p = lireProfil(), z = document.getElementById('ge-resultat'); if(!z) return;
    if(!profilOk(p)){ z.innerHTML = '<p class="petit">' + A.esc(tx('Choisis ta classe et au moins une spécialité ou un goût.')) + '</p>'; return; }
    const qe = document.getElementById('ge-question'), question = qe ? String(qe.value || '').trim().replace(/\s+/g, ' ').slice(0, 300) : '';
    if(question && /https?:|www\.|@|\d{6,}/i.test(question)){ z.innerHTML = '<p class="petit">' + A.esc(tx('Pas de lien, d’adresse ni de numéro dans ta question.')) + '</p>'; return; }
    z.innerHTML = '<p class="aide">' + A.esc(tx('⏳ Plumo réfléchit à ton orientation…')) + '</p>';
    const r = await M.envoyer('orientation.php', Object.assign({ classe:p.classe, voie:p.voie, specialites:p.specialites, gouts:p.gouts, vise:p.vise, question, langue:A.base().ui }, window.AMI_ACCORD ? AMI_ACCORD.corps() : {}, A.codePlumes()));
    if(!document.body.contains(z)) return;
    if(r.ok && r.d && r.d.texte){ z.innerHTML = ''; const e = document.createElement('p'); e.className = 'explication-ia'; e.textContent = '🤖 ' + r.d.texte; z.appendChild(e); }
    else z.innerHTML = '<p class="petit">' + A.esc(tx(r.statut === 402 ? 'Plus de plumes magiques : demande à un adulte (écran ✨ Plus).' : 'Plumo ne répond pas pour l’instant. Réessaie plus tard.')) + '</p>';
  }

  // ── L'écran de l'espace ──
  function ecran(){
    const A = api(), esc = A.esc, MT = window.MATIERES, m = MT && MT.trouver('grandes-ecoles'); if(!m) return A.matieresAccueil();
    const carte = (a, v, ic, t1, t2) => M.carte(a, v, ic, t1, t2), doms = [];
    for(const c of m.chapitres) if(!doms.includes(c.dom)) doms.push(c.dom);
    const veille = window.AMI_VEILLE && window.AMI_VEILLE.sup ? window.AMI_VEILLE.sup() : '';
    A.poser(A.barre('matiere-grandes-ecoles') + '<main class="coin-anglais ge-ecran"><h2>' + esc(tx('🏛️ Espace grandes écoles')) + '</h2>' +
      '<p class="pieges-intro">' + esc(tx('Après le bac : une prépa, une licence ou un Bachelor ; puis les concours ou les admissions sur dossier. Les règles changent chaque année : seuls les sites officiels font foi.')) + '</p>' +
      '<div class="cartes-anglais">' +
        carte('ge-epreuve', 'blanc', '📝', esc(tx('📝 Concours blanc')).replace(/^📝 /, ''), esc(tx('{0} questions · {1} min · maths, physique, informatique · sans vanne, corrigé à la fin', EPREUVES.blanc.n, EPREUVES.blanc.minutes))) +
        carte('ge-epreuve', 'revision', '🔁', esc(tx('🔁 Révision : écoles et méthode')).replace(/^🔁 /, ''), esc(tx('20 questions sur l’X, Paris-Saclay, Paris Cité et les concours, avec les vannes de Plumo'))) +
        carte('ge-orientation', '', '🧭', esc(tx('🧭 Conseiller d’orientation')).replace(/^🧭 /, ''), esc(tx('Tes spécialités et tes goûts → des pistes de prépas, licences et écoles'))) +
      '</div>' +
      doms.map(d => '<section class="domaine"><h3>📚 ' + esc(MT.nomDom(m, d)) + '</h3><div class="liste-chap">' +
        m.chapitres.filter(c => c.dom === d).map(c => '<button class="chap" data-a="matiere-chap" data-v="grandes-ecoles|' + c.id + '"><span>' + esc(MT.nomChap(m, c)) + '</span><em>▶ ' + c.banque.length + '</em></button>').join('') + '</div></section>').join('') +
      '<section class="domaine"><h3>' + esc(tx('🔗 Sites officiels')) + '</h3><div class="cartes-anglais">' +
        ETABLISSEMENTS.flatMap(([ic, nom, , liens]) => liens.map(([t, u]) => '<a class="carte-anglais lien-carte" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer"><span class="ic">' + ic + '</span><strong>' + esc(t) + '</strong><small>' + esc(nom) + '</small></a>')).join('') + '</div></section>' +
      '<section class="domaine veille ge-veille"><h3>' + esc(tx('📰 Ce qui change')) + '</h3><p class="petit">' + esc(tx('Lu sur les sites officiels par la veille, et vérifié par un adulte avant d’être affiché.')) + '</p>' +
        (veille || '<p class="petit">' + esc(tx('Rien de nouveau pour l’instant : les informations ci-dessus sont celles de décembre 2026.')) + '</p>') + '</section>' +
      '<p class="petit">🏛️ ' + esc(tx('Contenu éducatif : les informations à jour (dates, places, coefficients) sont celles des sites officiels des écoles, de Parcoursup et de l’Onisep.')) + '</p></main>');
  }
  M.cartes['matiere-ecran'].push(() => { const A = api(); if(A.etatMatieres().derniere !== 'grandes-ecoles') return '';
    return '<div class="cartes-anglais">' + M.carte('grandes-ecoles', '', '🏛️', A.esc(tx('🏛️ Espace grandes écoles')).replace(/^🏛️ /, ''), A.esc(tx('Concours blanc, X, Paris-Saclay, Paris Cité, conseiller d’orientation et veille officielle'))) + '</div>'; });
  Object.assign(M.actions, {
    'grandes-ecoles':() => ecran(),
    'ge-epreuve':v => EPREUVES[v] ? lancer(v) : ecran(),
    'ge-orientation':() => orientation(),
    'ge-pistes':() => montrerPistes(),
    'ge-ia':(v, e) => { if(e && e.disabled !== undefined){ e.disabled = true; setTimeout(() => { e.disabled = false; }, 4000); } return demanderIA(); },
    'matiere-grandes-ecoles':() => api().matiereAccueil('grandes-ecoles')
  });
  window.AMI_GRANDES_ECOLES = { EPREUVES, ETABLISSEMENTS, PISTES, pistes, liste, VOIES, SPES, GOUTS, VISES };
})();
