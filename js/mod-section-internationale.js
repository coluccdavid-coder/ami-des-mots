// v6.78 : « 🎓 Examens de la section internationale » — tout pour préparer le brevet option internationale et le BFI 2026.
//  · comprendre le BFI (épreuves, coefficients, sources officielles) ;
//  · un plan de préparation de A à Z, à cocher (1re → terminale) ;
//  · BFI blanc : écrit d'approfondissement culturel et linguistique (ACL), DNL histoire-géographie, oral de connaissance du monde
//    (sujet tiré au sort, chrono de préparation et d'exposé, grille d'auto-évaluation) — puis un bilan ;
//  · brevet option internationale blanc (écrit + oral) ;
//  · liens vers tous les chapitres et vers les contrôles par trimestre.
// Les épreuves écrites blanches sont faites des questions du jeu : chronométrées, sans vanne, corrigées à la fin.
// Rien n'est enregistré au micro : l'oral se travaille à voix haute, avec le chrono, et l'élève s'auto-évalue.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M) return;
  if(!M.cartes['matiere-ecran']) M.cartes['matiere-ecran'] = [];
  const api = () => M.api, tx = (...a) => M.tx(...a), ID = 'anglais-inter';

  M.textes({
    // v11.0 : épreuves, coefficients, calculateur et admission (documents du lycée Camille-Pissarro)
    "1 heure":["1 hour", "1 hora", "1 Stunde", "1 ora", "1 hora"],
    "Un texte avec des questions de compréhension":["One text with comprehension questions", "Un texto con preguntas de comprensión", "Ein Text mit Verständnisfragen", "Un testo con domande di comprensione", "Um texto com perguntas de compreensão"],
    "Un paragraphe rédigé de 150 mots":["A 150-word written paragraph", "Un párrafo escrito de 150 palabras", "Ein geschriebener Absatz von 150 Wörtern", "Un paragrafo scritto di 150 parole", "Um parágrafo escrito de 150 palavras"],
    "15 minutes":["15 minutes", "15 minutos", "15 Minuten", "15 minuti", "15 minutos"],
    "En groupes de 2 ou 3":["In groups of 2 or 3", "En grupos de 2 o 3", "In Gruppen zu 2 oder 3", "In gruppi di 2 o 3", "Em grupos de 2 ou 3"],
    "Questions et conversation":["Questions and conversation", "Preguntas y conversación", "Fragen und Gespräch", "Domande e conversazione", "Perguntas e conversa"],
    "Lecture à voix haute":["Reading aloud", "Lectura en voz alta", "Vorlesen", "Lettura ad alta voce", "Leitura em voz alta"],
    "Lire en anglais : « The Coral Island » de R. M. Ballantyne, et le magazine « Vocable »":["Read in English: “The Coral Island” by R. M. Ballantyne, and the magazine “Vocable”", "Leer en inglés: «The Coral Island» de R. M. Ballantyne y la revista «Vocable»", "Auf Englisch lesen: „The Coral Island“ von R. M. Ballantyne und die Zeitschrift „Vocable“", "Leggere in inglese: «The Coral Island» di R. M. Ballantyne e la rivista «Vocable»", "Ler em inglês: «The Coral Island» de R. M. Ballantyne e a revista «Vocable»"],
    "Grammaire : « English Grammar in Use » (Raymond Murphy)":["Grammar: “English Grammar in Use” (Raymond Murphy)", "Gramática: «English Grammar in Use» (Raymond Murphy)", "Grammatik: „English Grammar in Use“ (Raymond Murphy)", "Grammatica: «English Grammar in Use» (Raymond Murphy)", "Gramática: «English Grammar in Use» (Raymond Murphy)"],
    "Participer en classe":["Take part in class", "Participar en clase", "Im Unterricht mitmachen", "Partecipare in classe", "Participar nas aulas"],
    "Regarder des films et des séries en anglais avec sous-titres en anglais, 20 minutes par jour (par exemple « Anne with an E »)":["Watch films and series in English with English subtitles, 20 minutes a day (for example “Anne with an E”)", "Ver películas y series en inglés con subtítulos en inglés, 20 minutos al día (por ejemplo «Anne with an E»)", "Filme und Serien auf Englisch mit englischen Untertiteln schauen, 20 Minuten am Tag (zum Beispiel „Anne with an E“)", "Guardare film e serie in inglese con sottotitoli in inglese, 20 minuti al giorno (per esempio «Anne with an E»)", "Ver filmes e séries em inglês com legendas em inglês, 20 minutos por dia (por exemplo «Anne with an E»)"],
    "1. La section est-elle faite pour toi ?":["1. Is the section right for you?", "1. ¿Es la sección para ti?", "1. Passt die Sektion zu dir?", "1. La sezione fa per te?", "1. A secção é para ti?"],
    "Aimes-tu lire ? Es-tu bilingue ou en partie bilingue ? Les langues et la culture anglo-saxonne t’intéressent-elles ? Participes-tu en classe ?":["Do you love reading? Are you fully or partly bilingual? Are you interested in languages and English-speaking culture? Are you active in class?", "¿Te encanta leer? ¿Eres bilingüe o en parte bilingüe? ¿Te interesan los idiomas y la cultura anglosajona? ¿Participas en clase?", "Liest du gern? Bist du zweisprachig oder teilweise zweisprachig? Interessieren dich Sprachen und die englischsprachige Kultur? Machst du im Unterricht mit?", "Ti piace leggere? Sei bilingue o in parte bilingue? Ti interessano le lingue e la cultura anglosassone? Partecipi in classe?", "Gostas de ler? És bilingue ou em parte bilingue? Interessam-te as línguas e a cultura anglo-saxónica? Participas nas aulas?"],
    "2. Postuler":["2. Apply", "2. Presentar la solicitud", "2. Sich bewerben", "2. Candidarsi", "2. Candidatar-te"],
    "Télécharge la fiche de renseignements et remplis-la, rassemble toutes les pièces demandées, envoie ta candidature au lycée Camille-Pissarro.":["Download the fiche de renseignements and fill it in, gather all the required documents, send your application to Lycée Camille-Pissarro.", "Descarga la ficha de datos y rellénala, reúne todos los documentos pedidos y envía tu solicitud al lycée Camille-Pissarro.", "Lade den Auskunftsbogen herunter und fülle ihn aus, sammle alle verlangten Unterlagen und schicke deine Bewerbung an das Lycée Camille-Pissarro.", "Scarica la scheda informativa e compilala, raccogli tutti i documenti richiesti, invia la candidatura al liceo Camille-Pissarro.", "Descarrega a ficha de informações e preenche-a, junta todos os documentos pedidos e envia a candidatura ao liceu Camille-Pissarro."],
    "3. Passer les épreuves":["3. Sit the assessments", "3. Hacer las pruebas", "3. Die Prüfungen ablegen", "3. Sostenere le prove", "3. Fazer as provas"],
    "L’écrit et l’oral d’admission.":["The written and oral admission assessments.", "La prueba escrita y la oral de admisión.", "Die schriftliche und die mündliche Aufnahmeprüfung.", "La prova scritta e quella orale di ammissione.", "A prova escrita e a oral de admissão."],
    "4. Faire tes vœux sur Affelnet":["4. Make your choices on Affelnet", "4. Hacer tus elecciones en Affelnet", "4. Deine Wünsche in Affelnet eintragen", "4. Esprimere le preferenze su Affelnet", "4. Fazer as tuas escolhas no Affelnet"],
    "La section internationale doit être ton premier vœu ; si tu es admis, demande une dérogation.":["The international section should be your first choice; if you are accepted, ask for a dérogation (exemption from the catchment area).", "La sección internacional debe ser tu primera opción; si te admiten, pide una dérogation (excepción a la zona escolar).", "Die internationale Sektion sollte dein erster Wunsch sein; wenn du angenommen wirst, beantrage eine dérogation (Ausnahme vom Schulbezirk).", "La sezione internazionale deve essere la tua prima scelta; se sei ammesso, chiedi una dérogation (deroga alla zona).", "A secção internacional deve ser a tua primeira escolha; se fores admitido, pede uma dérogation (exceção à área escolar)."],
    "Les 4 étapes":["The 4 steps", "Los 4 pasos", "Die 4 Schritte", "Le 4 tappe", "As 4 etapas"],
    "Format des épreuves d’admission":["Format of the admission assessments", "Formato de las pruebas de admisión", "Format der Aufnahmeprüfungen", "Formato delle prove di ammissione", "Formato das provas de admissão"],
    "Comment se préparer (conseils du lycée)":["How to get ready (the school’s advice)", "Cómo prepararse (consejos del instituto)", "So bereitest du dich vor (Tipps der Schule)", "Come prepararsi (consigli della scuola)", "Como te preparares (conselhos da escola)"],
    "Écrit d’admission blanc":["Mock written admission test", "Escrito de admisión de prueba", "Probe der schriftlichen Aufnahmeprüfung", "Prova scritta di ammissione simulata", "Escrito de admissão simulado"],
    "1 h · texte, questions, paragraphe de 150 mots":["1 h · text, questions, 150-word paragraph", "1 h · texto, preguntas, párrafo de 150 palabras", "1 Std. · Text, Fragen, Absatz von 150 Wörtern", "1 h · testo, domande, paragrafo di 150 parole", "1 h · texto, perguntas, parágrafo de 150 palavras"],
    "Oral d’admission blanc":["Mock oral admission test", "Oral de admisión de prueba", "Probe der mündlichen Aufnahmeprüfung", "Prova orale di ammissione simulata", "Oral de admissão simulado"],
    "15 min · questions, conversation, lecture":["15 min · questions, conversation, reading", "15 min · preguntas, conversación, lectura", "15 Min. · Fragen, Gespräch, Vorlesen", "15 min · domande, conversazione, lettura", "15 min · perguntas, conversa, leitura"],
    "Entraînement maison : un texte original, pas un vrai sujet du lycée. Rien n’est envoyé.":["Home-made practice: an original text, not a real school paper. Nothing is sent.", "Entrenamiento casero: un texto original, no un examen real del instituto. No se envía nada.", "Eigenes Übungsmaterial: ein Originaltext, keine echte Prüfung der Schule. Nichts wird gesendet.", "Allenamento fatto in casa: un testo originale, non una vera prova della scuola. Non viene inviato nulla.", "Treino caseiro: um texto original, não um enunciado verdadeiro da escola. Nada é enviado."],
    "Questions de compréhension":["Comprehension questions", "Preguntas de comprensión", "Verständnisfragen", "Domande di comprensione", "Perguntas de compreensão"],
    "Paragraphe de 150 mots":["150-word paragraph", "Párrafo de 150 palabras", "Absatz von 150 Wörtern", "Paragrafo di 150 parole", "Parágrafo de 150 palavras"],
    "À faire à deux ou trois, comme le jour de l’oral : chacun répond, puis la conversation s’engage. Rien n’est enregistré.":["Do it in twos or threes, as on the day: each person answers, then the conversation starts. Nothing is recorded.", "Hazlo de dos en dos o de tres en tres, como el día del oral: cada uno responde y luego empieza la conversación. No se graba nada.", "Zu zweit oder zu dritt üben, wie am Prüfungstag: Jeder antwortet, dann beginnt das Gespräch. Nichts wird aufgenommen.", "Da fare in due o tre, come il giorno dell’orale: ognuno risponde, poi parte la conversazione. Non viene registrato nulla.", "Faz a dois ou a três, como no dia do oral: cada um responde e depois começa a conversa. Nada é gravado."],
    "Lis lentement, articule, regarde ton public de temps en temps.":["Read slowly, speak clearly, look up at your audience from time to time.", "Lee despacio, articula y mira a tu público de vez en cuando.", "Lies langsam und deutlich und schau ab und zu dein Publikum an.", "Leggi lentamente, articola bene, guarda ogni tanto il tuo pubblico.", "Lê devagar, articula e olha para o teu público de vez em quando."],
    "Fiche de renseignements avec une photo d’identité (questionnaire à télécharger sur le site du lycée)":["Information form (fiche de renseignements) with an ID photo (questionnaire to download from the school website)", "Ficha de datos (fiche de renseignements) con una foto de carné (cuestionario que se descarga en la web del instituto)", "Auskunftsbogen (fiche de renseignements) mit Passfoto (Fragebogen zum Herunterladen auf der Website der Schule)", "Scheda informativa (fiche de renseignements) con una foto tessera (questionario da scaricare dal sito della scuola)", "Ficha de informações (fiche de renseignements) com uma fotografia tipo passe (questionário a descarregar no site da escola)"],
    "Courte lettre des parents":["Short letter from the parents", "Breve carta de los padres", "Kurzer Brief der Eltern", "Breve lettera dei genitori", "Carta curta dos pais"],
    "Bulletins scolaires de 4e et de 3e":["School reports from 4e and 3e", "Boletines de notas de 4e y 3e", "Zeugnisse der 4e und 3e", "Pagelle di 4e e 3e", "Boletins escolares do 4e e do 3e"],
    "Deux exemples de travaux écrits":["Two examples of written work", "Dos ejemplos de trabajos escritos", "Zwei Beispiele schriftlicher Arbeiten", "Due esempi di lavori scritti", "Dois exemplos de trabalhos escritos"],
    "Mon dossier de candidature":["My application file", "Mi solicitud", "Meine Bewerbungsunterlagen", "La mia candidatura", "A minha candidatura"],
    "{0} pièces sur {1}":["{0} of {1} items", "{0} de {1} documentos", "{0} von {1} Unterlagen", "{0} documenti su {1}", "{0} de {1} documentos"],
    "Conseils : choisis deux travaux écrits soignés et récents, de préférence en anglais et corrigés par ton professeur ; la lettre des parents est courte et dit pourquoi la section vous intéresse ; garde une copie de tout.":["Tips: choose two neat, recent pieces of written work, preferably in English and marked by your teacher; the parents’ letter is short and says why the section interests you; keep a copy of everything.", "Consejos: elige dos trabajos escritos cuidados y recientes, a ser posible en inglés y corregidos por tu profesor; la carta de los padres es breve y dice por qué os interesa la sección; guarda una copia de todo.", "Tipps: Wähle zwei saubere, aktuelle schriftliche Arbeiten, am besten auf Englisch und von deiner Lehrkraft korrigiert; der Elternbrief ist kurz und sagt, warum euch die Sektion interessiert; behalte von allem eine Kopie.", "Consigli: scegli due lavori scritti curati e recenti, se possibile in inglese e corretti dal professore; la lettera dei genitori è breve e dice perché la sezione vi interessa; conserva una copia di tutto.", "Conselhos: escolhe dois trabalhos escritos cuidados e recentes, de preferência em inglês e corrigidos pelo teu professor; a carta dos pais é curta e diz porque é que a secção vos interessa; guarda uma cópia de tudo."],
    "Site du lycée (fiche de renseignements)":["School website (information form)", "Web del instituto (ficha de datos)", "Website der Schule (Auskunftsbogen)", "Sito della scuola (scheda informativa)", "Site da escola (ficha de informações)"],
    "📋 Épreuves de fin de terminale":["📋 End-of-terminale exams", "📋 Exámenes de final de terminale", "📋 Prüfungen am Ende der Terminale", "📋 Esami di fine terminale", "📋 Exames do fim da terminale"],
    "Écrit":["Written", "Escrito", "Schriftlich", "Scritto", "Escrito"],
    "Oral":["Oral", "Oral", "Mündlich", "Orale", "Oral"],
    "Littérature (approfondissement culturel et linguistique)":["Literature (cultural and linguistic studies)", "Literatura (profundización cultural y lingüística)", "Literatur (kulturelle und sprachliche Vertiefung)", "Letteratura (approfondimento culturale e linguistico)", "Literatura (aprofundamento cultural e linguístico)"],
    "Histoire-géographie (DNL)":["History and geography (DNL)", "Historia y geografía (DNL)", "Geschichte und Geografie (DNL)", "Storia e geografia (DNL)", "História e geografia (DNL)"],
    "Connaissance du monde":["Connaissance du monde (knowledge of the world)", "Connaissance du monde (conocimiento del mundo)", "Connaissance du monde (Weltkunde)", "Connaissance du monde (conoscenza del mondo)", "Connaissance du monde (conhecimento do mundo)"],
    "Coefficients et calculateur de moyenne":["Coefficients and average calculator", "Coeficientes y calculadora de media", "Koeffizienten und Durchschnittsrechner", "Coefficienti e calcolatore della media", "Coeficientes e calculadora da média"],
    "Épreuve":["Exam", "Prueba", "Prüfung", "Prova", "Prova"],
    "Coef.":["Coef.", "Coef.", "Koeff.", "Coeff.", "Coef."],
    "Ma note /20":["My mark /20", "Mi nota /20", "Meine Note /20", "Il mio voto /20", "A minha nota /20"],
    "Spécialités de terminale (×2)":["Terminale specialities (×2)", "Especialidades de terminale (×2)", "Schwerpunktfächer der Terminale (×2)", "Specialità di terminale (×2)", "Especialidades de terminale (×2)"],
    "Langue et littérature (ACL)":["Language and literature (ACL)", "Lengua y literatura (ACL)", "Sprache und Literatur (ACL)", "Lingua e letteratura (ACL)", "Língua e literatura (ACL)"],
    "Français (épreuve anticipée)":["French (early exam)", "Francés (prueba anticipada)", "Französisch (vorgezogene Prüfung)", "Francese (prova anticipata)", "Francês (prova antecipada)"],
    "Spécialité abandonnée en 1re":["Speciality dropped after 1re", "Especialidad abandonada en 1re", "In der 1re abgewähltes Schwerpunktfach", "Specialità abbandonata in 1re", "Especialidade abandonada no 1re"],
    "Enseignement scientifique":["Science (enseignement scientifique)", "Enseñanza científica", "Naturwissenschaftlicher Unterricht", "Insegnamento scientifico", "Ensino científico"],
    "LVB":["Second modern language (LVB)", "Segunda lengua extranjera (LVB)", "Zweite Fremdsprache (LVB)", "Seconda lingua straniera (LVB)", "Segunda língua estrangeira (LVB)"],
    "Total":["Total", "Total", "Gesamt", "Totale", "Total"],
    "Moyenne : {0}/20 (sur {1} coefficients remplis)":["Average: {0}/20 (over {1} coefficients filled in)", "Media: {0}/20 (sobre {1} coeficientes rellenados)", "Durchschnitt: {0}/20 (bei {1} ausgefüllten Koeffizienten)", "Media: {0}/20 (su {1} coefficienti inseriti)", "Média: {0}/20 (sobre {1} coeficientes preenchidos)"],
    "Entre tes notes pour calculer ta moyenne.":["Enter your marks to work out your average.", "Escribe tus notas para calcular tu media.", "Gib deine Noten ein, um deinen Durchschnitt zu berechnen.", "Inserisci i tuoi voti per calcolare la media.", "Escreve as tuas notas para calcular a tua média."],
    "D’après les documents présentés par le lycée Camille-Pissarro (section internationale britannique). L’épreuve anticipée de mathématiques, nouvelle en 2026, n’y figure pas : demande à ton lycée comment elle compte. Calcul indicatif, notes gardées sur cet appareil.":["Based on documents presented by the Lycée Camille-Pissarro (British international section). The early maths exam, new in 2026, is not on them: ask your school how it counts. Indicative calculation; marks are kept on this device.", "Según los documentos presentados por el lycée Camille-Pissarro (sección internacional británica). La prueba anticipada de matemáticas, nueva en 2026, no aparece: pregunta a tu instituto cómo cuenta. Cálculo orientativo, notas guardadas en este dispositivo.", "Nach den Unterlagen des Lycée Camille-Pissarro (britische internationale Sektion). Die vorgezogene Mathematikprüfung, neu seit 2026, steht nicht darin: Frag deine Schule, wie sie zählt. Unverbindliche Rechnung, Noten bleiben auf diesem Gerät.", "Secondo i documenti presentati dal liceo Camille-Pissarro (sezione internazionale britannica). La prova anticipata di matematica, nuova nel 2026, non c’è: chiedi alla tua scuola come conta. Calcolo indicativo, voti salvati su questo dispositivo.", "Segundo os documentos apresentados pelo liceu Camille-Pissarro (secção internacional britânica). A prova antecipada de matemática, nova em 2026, não aparece: pergunta à tua escola como conta. Cálculo indicativo, notas guardadas neste aparelho."],
    "🏫 Entrer en seconde internationale au lycée Camille-Pissarro (rentrée 2027)":["🏫 Getting into the international seconde at Lycée Camille-Pissarro (September 2027)", "🏫 Entrar en la seconde internacional del lycée Camille-Pissarro (curso 2027)", "🏫 Aufnahme in die internationale Seconde am Lycée Camille-Pissarro (Schuljahr 2027)", "🏫 Entrare nella seconde internazionale al liceo Camille-Pissarro (settembre 2027)", "🏫 Entrar na seconde internacional do liceu Camille-Pissarro (ano letivo 2027)"],
    "Réunion d’information en ligne":["Online information meeting", "Reunión informativa en línea", "Online-Informationsabend", "Riunione informativa online", "Reunião informativa online"],
    "Dépôt du dossier de candidature":["Application deadline", "Entrega de la solicitud", "Abgabe der Bewerbung", "Consegna della candidatura", "Entrega da candidatura"],
    "Oral d’admission (du 15 au 19 mars)":["Oral assessment (15 to 19 March)", "Prueba oral de admisión (del 15 al 19 de marzo)", "Mündliche Aufnahmeprüfung (15. bis 19. März)", "Prova orale di ammissione (dal 15 al 19 marzo)", "Prova oral de admissão (de 15 a 19 de março)"],
    "Écrit d’admission":["Written assessment", "Prueba escrita de admisión", "Schriftliche Aufnahmeprüfung", "Prova scritta di ammissione", "Prova escrita de admissão"],
    "Résultats (juin)":["Results (June)", "Resultados (junio)", "Ergebnisse (Juni)", "Risultati (giugno)", "Resultados (junho)"],
    "Juin 2027":["June 2027", "Junio de 2027", "Juni 2027", "Giugno 2027", "Junho de 2027"],
    "dans {0} jours":["in {0} days", "dentro de {0} días", "in {0} Tagen", "tra {0} giorni", "daqui a {0} dias"],
    "demain":["tomorrow", "mañana", "morgen", "domani", "amanhã"],
    "aujourd’hui":["today", "hoy", "heute", "oggi", "hoje"],
    "passé":["past", "pasado", "vorbei", "passato", "passado"],
    "Calendrier présenté par le lycée Camille-Pissarro (section internationale britannique). Les consignes exactes du dossier, de l’oral et de l’écrit sont données par le lycée : vérifie-les sur son site ou à la réunion d’information.":["Calendar presented by the Lycée Camille-Pissarro (British international section). The exact instructions for the application, oral and written assessments come from the school: check them on its website or at the information meeting.", "Calendario presentado por el lycée Camille-Pissarro (sección internacional británica). Las instrucciones exactas de la solicitud, del oral y del escrito las da el instituto: compruébalas en su web o en la reunión informativa.", "Zeitplan des Lycée Camille-Pissarro (britische internationale Sektion). Die genauen Vorgaben für Bewerbung, mündliche und schriftliche Prüfung gibt die Schule: Prüfe sie auf ihrer Website oder beim Informationsabend.", "Calendario presentato dal liceo Camille-Pissarro (sezione internazionale britannica). Le istruzioni precise per candidatura, orale e scritto le dà la scuola: verificale sul suo sito o alla riunione informativa.", "Calendário apresentado pelo liceu Camille-Pissarro (secção internacional britânica). As instruções exatas da candidatura, do oral e do escrito são dadas pela escola: confirma-as no site ou na reunião informativa."],
    "Pour t’entraîner : l’écrit et l’oral en anglais ci-dessous, puis les chapitres de 3e internationale.":["To practise: the written and oral exercises in English below, then the 3e international chapters.", "Para entrenarte: el escrito y el oral en inglés de abajo, y luego los capítulos de 3e internacional.", "Zum Üben: unten Schriftliches und Mündliches auf Englisch, dann die Kapitel der internationalen 3e.", "Per allenarti: lo scritto e l’orale in inglese qui sotto, poi i capitoli di 3e internazionale.", "Para treinares: o escrito e o oral em inglês abaixo, e depois os capítulos do 3e internacional."],
    '🎓 Examens de la section internationale':['🎓 International section exams', '🎓 Exámenes de la sección internacional', '🎓 Prüfungen der internationalen Sektion', '🎓 Esami della sezione internazionale', '🎓 Exames da secção internacional'],
    'Brevet option internationale : écrit et oral blancs, contrôles':['Brevet international option: mock written and oral exams, tests', 'Brevet opción internacional: escrito y oral de prueba, controles', 'Brevet internationale Option: schriftliche und mündliche Probeprüfung, Tests', 'Brevet opzione internazionale: scritto e orale di prova, verifiche', 'Brevet opção internacional: escrito e oral simulados, testes'],
    'BFI 2026 de A à Z, BFI blanc, contrôles':['BFI 2026 from A to Z, mock BFI, tests', 'BFI 2026 de la A a la Z, BFI de prueba, controles', 'BFI 2026 von A bis Z, Probe-BFI, Tests', 'BFI 2026 dalla A alla Z, BFI di prova, verifiche', 'BFI 2026 de A a Z, BFI simulado, testes'],
    'Brevet option internationale, BFI 2026 de A à Z, BFI blanc, contrôles':['Brevet international option, BFI 2026 from A to Z, mock BFI, tests', 'Brevet opción internacional, BFI 2026 de la A a la Z, BFI de prueba, controles', 'Brevet internationale Option, BFI 2026 von A bis Z, Probe-BFI, Tests', 'Brevet opzione internazionale, BFI 2026 dalla A alla Z, BFI di prova, verifiche', 'Brevet opção internacional, BFI 2026 de A a Z, BFI simulado, testes'],
    'Le BFI en bref':['The BFI in brief', 'El BFI en resumen', 'Das BFI in Kürze', 'Il BFI in breve', 'O BFI em resumo'],
    'Mon plan de préparation, de A à Z':['My preparation plan, from A to Z', 'Mi plan de preparación, de la A a la Z', 'Mein Vorbereitungsplan, von A bis Z', 'Il mio piano di preparazione, dalla A alla Z', 'O meu plano de preparação, de A a Z'],
    '{0} étapes sur {1}':['{0} of {1} steps', '{0} de {1} etapas', '{0} von {1} Schritten', '{0} tappe su {1}', '{0} de {1} etapas'],
    '📝 BFI blanc':['📝 Mock BFI', '📝 BFI de prueba', '📝 Probe-BFI', '📝 BFI di prova', '📝 BFI simulado'],
    'Écrit d’approfondissement culturel et linguistique':['Written exam: literature and culture (ACL)', 'Escrito de profundización cultural y lingüística', 'Schriftliche Prüfung: kulturelle und sprachliche Vertiefung', 'Scritto di approfondimento culturale e linguistico', 'Escrito de aprofundamento cultural e linguístico'],
    'DNL histoire-géographie':['DNL history-geography', 'DNL historia-geografía', 'DNL Geschichte-Geografie', 'DNL storia-geografia', 'DNL história-geografia'],
    'Oral de connaissance du monde':['Connaissance du monde oral', 'Oral de conocimiento del mundo', 'Mündliche Prüfung „Connaissance du monde“', 'Orale di conoscenza del mondo', 'Oral de conhecimento do mundo'],
    '{0} questions · {1} min · sans vanne, corrigé à la fin':['{0} questions · {1} min · no teasing, corrected at the end', '{0} preguntas · {1} min · sin bromas, corregido al final', '{0} Fragen · {1} Min. · ohne Sprüche, am Ende korrigiert', '{0} domande · {1} min · senza battute, corretto alla fine', '{0} perguntas · {1} min · sem piadas, corrigido no fim'],
    'Sujet tiré au sort, préparation puis exposé chronométrés, grille d’auto-évaluation':['Random topic, timed preparation and talk, self-assessment grid', 'Tema al azar, preparación y exposición cronometradas, rúbrica de autoevaluación', 'Zufälliges Thema, Vorbereitung und Vortrag mit Zeitmessung, Selbstbewertung', 'Tema estratto a sorte, preparazione ed esposizione cronometrate, griglia di autovalutazione', 'Tema sorteado, preparação e exposição cronometradas, grelha de autoavaliação'],
    'Dernière note : {0}/20':['Last mark: {0}/20', 'Última nota: {0}/20', 'Letzte Note: {0}/20', 'Ultimo voto: {0}/20', 'Última nota: {0}/20'],
    'Bilan de mon BFI blanc : {0}/20':['My mock BFI result: {0}/20', 'Balance de mi BFI de prueba: {0}/20', 'Ergebnis meines Probe-BFI: {0}/20', 'Bilancio del mio BFI di prova: {0}/20', 'Balanço do meu BFI simulado: {0}/20'],
    'Moyenne des trois épreuves, à titre indicatif (les coefficients officiels s’appliquent au vrai bac).':['Average of the three parts, for guidance only (official coefficients apply to the real exam).', 'Media de las tres pruebas, a título indicativo (los coeficientes oficiales se aplican al examen real).', 'Durchschnitt der drei Teile, nur zur Orientierung (im echten Abitur gelten die offiziellen Koeffizienten).', 'Media delle tre prove, a titolo indicativo (all’esame vero si applicano i coefficienti ufficiali).', 'Média das três provas, a título indicativo (no exame real aplicam-se os coeficientes oficiais).'],
    '🏫 Brevet option internationale blanc':['🏫 Mock brevet, international option', '🏫 Brevet opción internacional de prueba', '🏫 Probe-Brevet, internationale Option', '🏫 Brevet opzione internazionale di prova', '🏫 Brevet opção internacional simulado'],
    'Écrit (langue, littérature, histoire en anglais)':['Written (language, literature, history in English)', 'Escrito (lengua, literatura, historia en inglés)', 'Schriftlich (Sprache, Literatur, Geschichte auf Englisch)', 'Scritto (lingua, letteratura, storia in inglese)', 'Escrito (língua, literatura, história em inglês)'],
    'Oral en anglais':['Oral in English', 'Oral en inglés', 'Mündlich auf Englisch', 'Orale in inglese', 'Oral em inglês'],
    'S’entraîner chapitre par chapitre':['Practise chapter by chapter', 'Entrenar capítulo por capítulo', 'Kapitel für Kapitel üben', 'Allenarsi capitolo per capitolo', 'Treinar capítulo a capítulo'],
    '📅 Contrôles par trimestre':['📅 Termly tests', '📅 Controles por trimestre', '📅 Tests pro Trimester', '📅 Verifiche per trimestre', '📅 Testes por trimestre'],
    'Ton sujet':['Your topic', 'Tu tema', 'Dein Thema', 'Il tuo tema', 'O teu tema'],
    'Notions à mobiliser :':['Key ideas to use:', 'Nociones que usar:', 'Zu nutzende Begriffe:', 'Nozioni da usare:', 'Noções a mobilizar:'],
    'Plan possible :':['Possible outline:', 'Plan posible:', 'Möglicher Aufbau:', 'Piano possibile:', 'Plano possível:'],
    '⏱️ Préparation : {0} min':['⏱️ Preparation: {0} min', '⏱️ Preparación: {0} min', '⏱️ Vorbereitung: {0} Min.', '⏱️ Preparazione: {0} min', '⏱️ Preparação: {0} min'],
    '🎤 Commencer l’exposé ({0} min)':['🎤 Start the talk ({0} min)', '🎤 Empezar la exposición ({0} min)', '🎤 Vortrag beginnen ({0} Min.)', '🎤 Inizia l’esposizione ({0} min)', '🎤 Começar a exposição ({0} min)'],
    '✅ J’ai fini : je m’auto-évalue':['✅ I’ve finished: self-assessment', '✅ He terminado: me autoevalúo', '✅ Fertig: Selbstbewertung', '✅ Ho finito: mi autovaluto', '✅ Terminei: autoavaliação'],
    '🎲 Autre sujet':['🎲 Another topic', '🎲 Otro tema', '🎲 Anderes Thema', '🎲 Altro tema', '🎲 Outro tema'],
    'Parle à voix haute, debout si possible. Rien n’est enregistré.':['Speak out loud, standing if you can. Nothing is recorded.', 'Habla en voz alta, de pie si puedes. No se graba nada.', 'Sprich laut, möglichst im Stehen. Nichts wird aufgenommen.', 'Parla ad alta voce, in piedi se puoi. Non viene registrato nulla.', 'Fala em voz alta, de pé se puderes. Nada é gravado.'],
    'Auto-évaluation (0 à 4 par critère)':['Self-assessment (0 to 4 per criterion)', 'Autoevaluación (0 a 4 por criterio)', 'Selbstbewertung (0 bis 4 pro Kriterium)', 'Autovalutazione (da 0 a 4 per criterio)', 'Autoavaliação (0 a 4 por critério)'],
    'Enregistrer ma note':['Save my mark', 'Guardar mi nota', 'Note speichern', 'Salva il mio voto', 'Guardar a minha nota'],
    'Note de l’oral : {0}/20':['Oral mark: {0}/20', 'Nota del oral: {0}/20', 'Note der mündlichen Prüfung: {0}/20', 'Voto dell’orale: {0}/20', 'Nota do oral: {0}/20'],
    'Note : {0}/20':['Mark: {0}/20', 'Nota: {0}/20', 'Note: {0}/20', 'Voto: {0}/20', 'Nota: {0}/20'],
    'À revoir':['To review', 'Para repasar', 'Zum Wiederholen', 'Da ripassare', 'A rever'],
    'Ta réponse :':['Your answer:', 'Tu respuesta:', 'Deine Antwort:', 'La tua risposta:', 'A tua resposta:'],
    'Bonne réponse :':['Correct answer:', 'Respuesta correcta:', 'Richtige Antwort:', 'Risposta giusta:', 'Resposta certa:'],
    'Pas de réponse (temps écoulé).':['No answer (time is up).', 'Sin respuesta (se acabó el tiempo).', 'Keine Antwort (Zeit abgelaufen).', 'Nessuna risposta (tempo scaduto).', 'Sem resposta (o tempo acabou).'],
    'Retour aux examens':['Back to the exams', 'Volver a los exámenes', 'Zurück zu den Prüfungen', 'Torna agli esami', 'Voltar aos exames'],
    'Durées d’entraînement, à adapter à ce que demande ton professeur.':['Practice timings: adjust them to what your teacher asks.', 'Tiempos de entrenamiento: adáptalos a lo que pida tu profesor.', 'Übungszeiten: passe sie an die Vorgaben deiner Lehrkraft an.', 'Tempi di allenamento: adattali a ciò che chiede il tuo insegnante.', 'Tempos de treino: adapta-os ao que o teu professor pedir.'],
    '🏫 Mon lycée':['🏫 My school', '🏫 Mi instituto', '🏫 Meine Schule', '🏫 Il mio liceo', '🏫 A minha escola'],
    '— choisir —':['— choose —', '— elegir —', '— auswählen —', '— scegli —', '— escolher —'],
    'Mes six œuvres au programme':['My six set works', 'Mis seis obras del programa', 'Meine sechs Pflichtwerke', 'Le mie sei opere in programma', 'As minhas seis obras do programa'],
    'Les œuvres changent selon les lycées et les années : demande la liste à tes professeurs et note-la ici (gardée sur cet appareil).':['Set works vary by school and year: ask your teachers for the list and note it here (kept on this device).', 'Las obras cambian según el instituto y el año: pide la lista a tus profesores y anótala aquí (se guarda en este dispositivo).', 'Die Werke ändern sich je nach Schule und Jahr: Frag deine Lehrkräfte nach der Liste und notiere sie hier (auf diesem Gerät gespeichert).', 'Le opere cambiano secondo il liceo e l’anno: chiedi l’elenco ai tuoi insegnanti e annotalo qui (salvato su questo dispositivo).', 'As obras mudam conforme a escola e o ano: pede a lista aos teus professores e anota-a aqui (guardada neste dispositivo).'],
    'Écrit {0}':['Written {0}', 'Escrito {0}', 'Schriftlich {0}', 'Scritto {0}', 'Escrito {0}'],
    'Oral {0}':['Oral {0}', 'Oral {0}', 'Mündlich {0}', 'Orale {0}', 'Oral {0}'],
    'Sources officielles':['Official sources', 'Fuentes oficiales', 'Offizielle Quellen', 'Fonti ufficiali', 'Fontes oficiais']
  });

  // ── Le BFI en bref (d'après éduscol et education.gouv.fr) ──
  const BREF = [
    'Depuis la rentrée 2022, l’option internationale du baccalauréat (OIB) est devenue le baccalauréat français international (BFI).',
    'Enseignements spécifiques : approfondissement culturel et linguistique (littérature et culture, en langue de section), connaissance du monde (questions vives du monde, en langue de section) et une discipline non linguistique obligatoire (histoire-géographie ou enseignement scientifique).',
    'Approfondissement culturel et linguistique : six œuvres étudiées en 1re et terminale — trois pour l’écrit, trois pour l’oral. Écrit de 4 heures (résumé ou compte rendu, commentaire ou analyse, essai ou dissertation ; dictionnaires électroniques interdits) et oral ; coefficient 20.',
    'Connaissance du monde : trois portails (penser la société, habiter le monde, construire un avenir commun) et un projet mené avec un partenaire international. Oral de 20 minutes sans préparation, en langue de section (exposé de 10 minutes au plus, puis échange de 10 minutes au plus), avec un support papier ou numérique ; jury de deux professeurs qui n’évaluent pas leurs propres élèves ; coefficient 20.',
    'La DNL obligatoire donne lieu à une épreuve écrite et orale.',
    'Le reste du bac est celui de tous les élèves : français (épreuve anticipée), mathématiques (épreuve anticipée, nouvelle en 2026), philosophie, deux spécialités, Grand oral.'
  ];
  const SOURCES = [['Le baccalauréat français international (éduscol)', 'https://eduscol.education.gouv.fr/5286/le-baccalaureat-francais-international-bfi'],
    ['Le BFI (education.gouv.fr)', 'https://www.education.gouv.fr/reussir-au-lycee/le-baccalaureat-francais-international-bfi-5960'],
    ['Les sections internationales au lycée', 'https://www.education.gouv.fr/les-sections-internationales-au-lycee-2606']];

  // ── Les lycées cités (d'après leurs sites, l'ONISEP et education.gouv.fr). L'élève choisit le sien ; c'est indicatif. ──
  const LYCEES = {
    pissarro:{ nom:'Lycée Camille Pissarro (Pontoise)', faits:['Section internationale britannique, ouverte en 2014 (premiers bacheliers en 2017).', 'Prépare le baccalauréat français international (BFI), anglais britannique.', 'Entrée en seconde sur dossier, oral et écrit (rentrée 2027 : dossier le 22 février, oral du 15 au 19 mars, écrit le 31 mars, résultats en juin).'],
      liens:[['Site du lycée', 'https://lyc-pissarro-pontoise.ac-versailles.fr/'], ['Fiche ONISEP', 'https://www.onisep.fr/ressources/structures-enseignement/ile-de-france/val-d-oise/lycee-camille-pissarro']] },
    palaiseau:{ nom:'Lycée international Palaiseau Paris-Saclay (LIPPS)', faits:['Lycée international ouvert en 2021, au cœur de Paris-Saclay.', 'Section internationale anglaise (seconde, puis BFI) ; aussi Bachibac et sections européennes.'],
      liens:[['Fiche ONISEP', 'https://www.onisep.fr/ressources/structures-enseignement/ile-de-france/essonne/lycee-international-palaiseau-paris-saclay']] },
    sgel:{ nom:'Lycée international de Saint-Germain-en-Laye', faits:['Plusieurs sections internationales, dont la section britannique (du collège au lycée).', 'Seconde internationale et BFI.'],
      liens:[['Section britannique', 'https://britishsection.fr/'], ['Les sections internationales au lycée', 'https://www.education.gouv.fr/les-sections-internationales-au-lycee-2606']] }
  };

  // ── Plan de A à Z (en anglais, comme en section) ──
  const PLAN = [
    ['1re · September', 'Get the list of the six ACL works and the DNL history-geography programme from your teachers.'],
    ['1re · September', 'Set up a reading log: one page per work (plot, characters, themes, key quotations, context).'],
    ['1re · Autumn', 'Read the first set texts closely; learn 10 short quotations per work, sorted by theme.'],
    ['1re · Autumn', 'Learn the essay method: thesis, topic sentences, evidence, analysis, counter-argument.'],
    ['1re · Autumn', 'DNL: build a vocabulary list for each history and geography chapter.'],
    ['1re · Winter', 'Write one timed essay a month and correct it with your teacher’s comments.'],
    ['1re · Winter', 'Practise commentaries: close reading of an extract in 1 hour.'],
    ['1re · Spring', 'Start a Connaissance du monde file: follow two global issues in quality news sources.'],
    ['1re · Spring', 'Practise a 10-minute talk with a timer once a week (use the mock oral here).'],
    ['1re · June', 'Sit a full mock BFI here (ACL written, DNL, oral) and note your weak points.'],
    ['Summer', 'Read ahead: start the Terminale works; keep reading in English every day.'],
    ['Tle · September', 'Confirm the works for the written and oral exams; plan your revision calendar.'],
    ['Tle · Autumn', 'Revise 1re works with your reading log; add comparative links between works.'],
    ['Tle · Autumn', 'Choose and refine your Connaissance du monde topic and research question.'],
    ['Tle · Autumn', 'Prepare a clear visual support (few words, sources cited).'],
    ['Tle · Winter', 'DNL: practise document analysis (present, explain, assess limits).'],
    ['Tle · Winter', 'Take the termly tests here and revise every red chapter.'],
    ['Tle · Winter', 'Write two full timed essays and one commentary per month.'],
    ['Tle · Spring', 'Rehearse your oral in front of someone; ask them questions like a jury.'],
    ['Tle · Spring', 'Revise key quotations with the daily review (missed questions come back).'],
    ['Tle · May', 'Sit a second full mock BFI here; compare with your first result.'],
    ['Tle · May', 'Check the official exam dates and practical rules on the ministry websites.'],
    ['Tle · June', 'Light revision only the day before: sleep, plan, and trust your preparation.'],
    ['Results', 'Celebrate — and add the BFI to your university applications (UK, US, Europe).']
  ];

  // ── Sujets d'oral de connaissance du monde (questions vives) ──
  const SUJETS = [
    ['Is globalisation reducing or increasing inequality?', ['globalisation', 'inequality between and within countries', 'trade', 'emerging economies'], ['Gains: growth, poverty reduction', 'Losses: deindustrialisation, gaps within countries', 'Judgement and policies']],
    ['Should social media platforms be regulated more strictly?', ['freedom of expression', 'misinformation', 'privacy', 'young users'], ['Why regulation is called for', 'Risks for freedom and innovation', 'Possible balanced solutions']],
    ['Can the Paris Agreement goals still be reached?', ['1.5 °C and 2 °C targets', 'emissions', 'energy transition', 'international cooperation'], ['What the agreement requires', 'Progress and obstacles', 'Conditions for success']],
    ['Water: a source of conflict or of cooperation?', ['water stress', 'shared rivers', 'agriculture', 'climate change'], ['Rising pressure on water', 'Tensions over shared rivers', 'Examples of cooperation']],
    ['Is space the new frontier of geopolitics?', ['space powers', 'satellites', 'private companies', 'international law'], ['New players in space', 'Rivalries and cooperation', 'Governing space']],
    ['Should cities be the main actors of the ecological transition?', ['metropolises', 'sustainable cities', 'transport', 'local and national powers'], ['What cities can do', 'Limits of local action', 'Working together across levels']],
    ['Has the internet made the world more democratic?', ['access to information', 'activism', 'surveillance', 'digital divide'], ['New voices and movements', 'Control and division', 'Assessment']],
    ['Is English becoming a global language at the expense of others?', ['lingua franca', 'linguistic diversity', 'cultural soft power', 'translation'], ['Why English spreads', 'Threats to diversity', 'Plurilingual futures']],
    ['How should societies respond to an ageing population?', ['demographic transition', 'pensions', 'health care', 'migration'], ['Causes and scale', 'Economic and social challenges', 'Possible responses']],
    ['Should rich countries welcome more migrants?', ['migration flows', 'labour shortages', 'integration', 'human rights'], ['Reasons for and against', 'The role of integration policies', 'Nuanced judgement']],
    ['Can artificial intelligence be governed?', ['innovation', 'ethics', 'employment', 'regulation'], ['Opportunities', 'Risks', 'Who should set the rules?']],
    ['Are the oceans the last frontier of globalisation?', ['shipping routes', 'exclusive economic zones', 'resources', 'pollution'], ['Oceans at the heart of trade', 'Competition for resources', 'Protecting the oceans']],
    ['Is tourism good for the places that receive it?', ['mass tourism', 'local economy', 'heritage', 'sustainability'], ['Economic benefits', 'Social and environmental costs', 'Sustainable tourism']],
    ['Does sport bring nations together?', ['major events', 'soft power', 'national identity', 'diplomacy'], ['Sport as a meeting point', 'Sport as rivalry and image', 'Assessment']],
    ['Is access to health care a global public good?', ['pandemics', 'vaccines', 'inequality', 'international organisations'], ['Health without borders', 'Unequal access', 'Global cooperation']],
    ['Can renewable energy replace fossil fuels?', ['energy mix', 'storage', 'critical minerals', 'costs'], ['Rapid growth of renewables', 'Technical and economic limits', 'A realistic transition']]
  ];
  const CRITERES = ['Content and knowledge', 'Structure and research question', 'Accuracy of language', 'Fluency and pronunciation', 'Interaction with the jury'];

  // ── Épreuves écrites blanches : chapitres et format ──
  const ECRITS = {
    acl:{ titre:'Écrit d’approfondissement culturel et linguistique', chaps:['bfi-1re', 'bfi-tle', 'methode-1re'], niv:'Tle', n:30, minutes:60 },
    dnl:{ titre:'DNL histoire-géographie', chaps:['dnl-1re', 'dnl-tle', 'methode-tle'], niv:'Tle', n:20, minutes:40 },
    dnb:{ titre:'Écrit (langue, littérature, histoire en anglais)', chaps:['si-3e', 'dnl-3e', 'methode-3e'], niv:'3e', n:30, minutes:45 }
  };

  // ── v11.0 : documents présentés par le lycée Camille-Pissarro (section internationale britannique), transmis par l’utilisateur ──
  // Épreuves de fin de terminale du BFI : durées des écrits et des oraux.
  const EPREUVES_BFI = [['Littérature (approfondissement culturel et linguistique)', '4 h', '15 min'], ['Histoire-géographie (DNL)', '4 h', '15 min'], ['Connaissance du monde', '—', '20 min']];
  // Coefficients du BFI (total 148). L’épreuve anticipée de mathématiques (nouvelle en 2026) ne figure pas sur ce document.
  const COEFS_BFI = [['spe', 'Spécialités de terminale (×2)', 32], ['cdm', 'Connaissance du monde', 20], ['acl', 'Langue et littérature (ACL)', 20], ['dnl', 'Histoire-géographie (DNL)', 20],
    ['fr', 'Français (épreuve anticipée)', 10], ['go', 'Grand oral', 10], ['philo', 'Philosophie', 8], ['spe1', 'Spécialité abandonnée en 1re', 8],
    ['eps', 'EPS', 6], ['es', 'Enseignement scientifique', 6], ['lvb', 'LVB', 6], ['emc', 'EMC', 2]];
  // Calendrier d’admission en seconde internationale, rentrée 2027.
  const ADMISSION_2027 = [['2026-12-01', 'Réunion d’information en ligne'], ['2027-02-22', 'Dépôt du dossier de candidature'], ['2027-03-15', 'Oral d’admission (du 15 au 19 mars)'],
    ['2027-03-31', 'Écrit d’admission'], ['2027-06-01', 'Résultats (juin)']];
  // Pièces du dossier de candidature (document « Admissions procedure » du lycée).
  const DOSSIER_PISSARRO = ['Fiche de renseignements avec une photo d’identité (questionnaire à télécharger sur le site du lycée)', 'Courte lettre des parents', 'Bulletins scolaires de 4e et de 3e', 'Deux exemples de travaux écrits'];
  // Format des épreuves d’admission, préparation conseillée et étapes (documents « Format of the assessments », « Get ready », « Recap »).
  const FORMAT_ADMISSION = { ecrit:['1 heure', 'Un texte avec des questions de compréhension', 'Un paragraphe rédigé de 150 mots'], oral:['15 minutes', 'En groupes de 2 ou 3', 'Questions et conversation', 'Lecture à voix haute'] };
  const PREPARATION_PISSARRO = [['📖', 'Lire en anglais : « The Coral Island » de R. M. Ballantyne, et le magazine « Vocable »'], ['✏️', 'Grammaire : « English Grammar in Use » (Raymond Murphy)'],
    ['🙋', 'Participer en classe'], ['🎬', 'Regarder des films et des séries en anglais avec sous-titres en anglais, 20 minutes par jour (par exemple « Anne with an E »)']];
  const ETAPES_PISSARRO = [['1. La section est-elle faite pour toi ?', 'Aimes-tu lire ? Es-tu bilingue ou en partie bilingue ? Les langues et la culture anglo-saxonne t’intéressent-elles ? Participes-tu en classe ?'],
    ['2. Postuler', 'Télécharge la fiche de renseignements et remplis-la, rassemble toutes les pièces demandées, envoie ta candidature au lycée Camille-Pissarro.'],
    ['3. Passer les épreuves', 'L’écrit et l’oral d’admission.'],
    ['4. Faire tes vœux sur Affelnet', 'La section internationale doit être ton premier vœu ; si tu es admis, demande une dérogation.']];
  // Entraînement maison à l’écrit d’admission (texte original, pas un vrai sujet) : 1 h, compréhension + 150 mots.
  const ADM_TEXTE = { titre:'The Lighthouse Keeper’s Daughter', texte:['Every evening, Maya climbed the hundred and twelve steps of the lighthouse with her father. He checked the lamp, wrote the weather in a thick blue notebook and listened to the radio for messages from ships. Maya liked the top of the tower best, where the wind made the windows sing.', 'One stormy night in November, the radio crackled. A small fishing boat had lost its engine near the rocks. Her father could not leave the lamp, so he gave Maya the radio. “Talk to them,” he said. “Tell them where the light is, and keep them calm.”', 'Maya’s voice was shaking at first. Then she remembered her father’s words: calm voices make calm sailors. She described the rocks, the beam of light, the safe channel to the harbour. For forty minutes she talked, until the lifeboat reached the fishermen.', 'The next morning, the oldest fisherman knocked at the lighthouse door with a basket of fresh fish. “You did not save us with your hands,” he told her, “but with your words.” Maya wrote that sentence in the blue notebook, under the weather.'],
    questions:['Where do Maya and her father go every evening, and what does her father do there?', 'Why can’t her father use the radio himself on the stormy night?', 'Find a sentence that shows Maya was frightened at the beginning.', 'Explain in your own words what “calm voices make calm sailors” means.', 'Why does Maya write the fisherman’s sentence in the notebook? Give your opinion.'],
    paragraphe:'Write a paragraph of about 150 words: describe a moment when your words helped someone, or when someone’s words helped you.' };
  const ADM_ORAL = ['Can you introduce yourself and tell us about your family and your school?', 'Why do you want to join the British international section?', 'What are you reading at the moment? Tell us about the story.', 'Which film or series in English have you watched recently? Would you recommend it?', 'Where have you used English outside school?', 'What would you like to study or do later?', 'Which subject do you find the most difficult, and what do you do about it?', 'Tell us about a place in the English-speaking world you would like to visit, and why.'];
  const moyenneBFI = notes => { let t = 0, c = 0; for(const [k, , co] of COEFS_BFI){ const n = notes[k]; if(Number.isFinite(n)){ t += n * co; c += co; } } return c ? { moyenne:Math.round(t / c * 100) / 100, coefs:c } : null; };
  const joursAvant = (iso, maintenant) => Math.ceil((Date.parse(iso + 'T00:00:00') - (maintenant || Date.now())) / 86400000);

  const etat = () => { const j = api().J(), o = j.si && typeof j.si === 'object' ? j.si : {}, r = { notes:{}, plan:[] };
    for(const k of ['acl', 'dnl', 'cdm', 'dnb', 'dnbOral']) if(Number.isFinite(+(o.notes || {})[k])) r.notes[k] = Math.max(0, Math.min(20, Math.round(+o.notes[k] * 10) / 10));
    if(Array.isArray(o.plan)) r.plan = [...new Set(o.plan.filter(i => Number.isInteger(i) && i >= 0 && i < PLAN.length))];
    if(LYCEES[o.lycee]) r.lycee = o.lycee;
    r.dossier = [...new Set((Array.isArray(o.dossier) ? o.dossier : []).filter(i => Number.isInteger(i) && i >= 0 && i < DOSSIER_PISSARRO.length))];
    r.calc = {}; for(const [k] of COEFS_BFI){ const v = (o.calc || {})[k]; if(v !== '' && v != null && Number.isFinite(+v)) r.calc[k] = Math.max(0, Math.min(20, Math.round(+v * 100) / 100)); }
    r.oeuvres = [0, 1, 2, 3, 4, 5].map(i => typeof (o.oeuvres || [])[i] === 'string' ? o.oeuvres[i].replace(/[<>]/g, '').slice(0, 120) : '');
    j.si = r; return r; };
  const virg = n => String(n).replace('.', ',');

  // v10.48 : brevet option internationale en 3e, BFI au lycée : la carte des examens n’apparaît qu’à partir de la 3e.
  M.cartes['matiere-ecran'].push(() => api().etatMatieres().derniere === ID && ['3e', '2nde', '1re', 'Tle'].includes(api().etatMatieres().niveau) ? '<div class="cartes-anglais">' + M.carte('si-examens', '', '🎓', api().esc(tx('🎓 Examens de la section internationale')).replace(/^🎓 /, ''), api().esc(tx(api().etatMatieres().niveau === '3e' ? 'Brevet option internationale : écrit et oral blancs, contrôles' : 'BFI 2026 de A à Z, BFI blanc, contrôles'))) + '</div>' : '');

  // v11.0 : épreuves, coefficients et calculateur du BFI ; admission en seconde internationale (documents du lycée Camille-Pissarro).
  function epreuvesBFI(e){
    const esc = api().esc, m = moyenneBFI(e.calc);
    return '<section class="domaine si-bfi-epreuves"><h3>' + esc(tx('📋 Épreuves de fin de terminale')) + '</h3>' +
      '<table class="si-table"><thead><tr><th></th><th>' + esc(tx('Écrit')) + '</th><th>' + esc(tx('Oral')) + '</th></tr></thead><tbody>' +
        EPREUVES_BFI.map(([n, ec, or]) => '<tr><th>' + esc(tx(n)) + '</th><td>' + esc(ec) + '</td><td>' + esc(or) + '</td></tr>').join('') + '</tbody></table>' +
      '<h4>' + esc(tx('Coefficients et calculateur de moyenne')) + '</h4>' +
      '<table class="si-table si-coefs"><thead><tr><th>' + esc(tx('Épreuve')) + '</th><th>' + esc(tx('Coef.')) + '</th><th>' + esc(tx('Ma note /20')) + '</th></tr></thead><tbody>' +
        COEFS_BFI.map(([k, n, c]) => '<tr><th>' + esc(tx(n)) + '</th><td>' + c + '</td><td><input type="number" min="0" max="20" step="0.25" inputmode="decimal" data-si-calc="' + k + '" value="' + (e.calc[k] != null ? e.calc[k] : '') + '" aria-label="' + esc(tx(n)) + '"></td></tr>').join('') +
        '<tr><th>' + esc(tx('Total')) + '</th><td>148</td><td></td></tr></tbody></table>' +
      '<p class="gros-score" id="si-moyenne">' + esc(m ? tx('Moyenne : {0}/20 (sur {1} coefficients remplis)', virg(m.moyenne), m.coefs) : tx('Entre tes notes pour calculer ta moyenne.')) + '</p>' +
      '<p class="petit">' + esc(tx('D’après les documents présentés par le lycée Camille-Pissarro (section internationale britannique). L’épreuve anticipée de mathématiques, nouvelle en 2026, n’y figure pas : demande à ton lycée comment elle compte. Calcul indicatif, notes gardées sur cet appareil.')) + '</p></section>';
  }
  function admission(){
    const esc = api().esc, now = Date.now(), e = etat();
    return '<section class="domaine si-admission"><h3>' + esc(tx('🏫 Entrer en seconde internationale au lycée Camille-Pissarro (rentrée 2027)')) + '</h3><ol class="si-calendrier">' +
      ADMISSION_2027.map(([d, n]) => { const j = joursAvant(d, now), date = d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4);
        return '<li' + (j < 0 ? ' class="passe"' : '') + '><strong>' + esc(d.endsWith('06-01') ? tx('Juin 2027') : date) + '</strong> — ' + esc(tx(n)) + ' <small>' + esc(j > 1 ? tx('dans {0} jours', j) : j === 1 ? tx('demain') : j === 0 ? tx('aujourd’hui') : tx('passé')) + '</small></li>'; }).join('') + '</ol>' +
      '<h4>' + esc(tx('Mon dossier de candidature')) + ' <small id="si-dossier-compte">· ' + esc(tx('{0} pièces sur {1}', e.dossier.length, DOSSIER_PISSARRO.length)) + '</small></h4><ul class="si-dossier">' +
        DOSSIER_PISSARRO.map((p, i) => '<li><label><input type="checkbox" data-si-dossier="' + i + '"' + (e.dossier.includes(i) ? ' checked' : '') + '> ' + esc(tx(p)) + '</label></li>').join('') + '</ul>' +
      '<p class="petit">' + esc(tx('Conseils : choisis deux travaux écrits soignés et récents, de préférence en anglais et corrigés par ton professeur ; la lettre des parents est courte et dit pourquoi la section vous intéresse ; garde une copie de tout.')) + '</p>' +
      '<p class="petit"><a href="https://lyc-pissarro-pontoise.ac-versailles.fr/" target="_blank" rel="noopener noreferrer">' + esc(tx('Site du lycée (fiche de renseignements)')) + '</a></p>' +
      '<p class="petit">' + esc(tx('Calendrier présenté par le lycée Camille-Pissarro (section internationale britannique). Les consignes exactes du dossier, de l’oral et de l’écrit sont données par le lycée : vérifie-les sur son site ou à la réunion d’information.')) + '</p>' +
      '<h4>' + esc(tx('Les 4 étapes')) + '</h4><ol class="si-etapes">' + ETAPES_PISSARRO.map(([q, r]) => '<li><strong>' + esc(tx(q)) + '</strong> ' + esc(tx(r)) + '</li>').join('') + '</ol>' +
      '<h4>' + esc(tx('Format des épreuves d’admission')) + '</h4><table class="si-table"><thead><tr><th>' + esc(tx('Écrit')) + '</th><th>' + esc(tx('Oral')) + '</th></tr></thead><tbody>' +
        [0, 1, 2, 3].map(i => '<tr><td>' + esc(FORMAT_ADMISSION.ecrit[i] ? tx(FORMAT_ADMISSION.ecrit[i]) : '') + '</td><td>' + esc(tx(FORMAT_ADMISSION.oral[i])) + '</td></tr>').join('') + '</tbody></table>' +
      '<h4>' + esc(tx('Comment se préparer (conseils du lycée)')) + '</h4><ul class="si-preparation">' + PREPARATION_PISSARRO.map(([ic, p]) => '<li>' + ic + ' ' + esc(tx(p)) + '</li>').join('') + '</ul>' +
      '<div class="cartes-anglais"><button class="carte-anglais" data-a="si-adm-ecrit"><span class="ic">📝</span><strong>' + esc(tx('Écrit d’admission blanc')) + '</strong><small>' + esc(tx('1 h · texte, questions, paragraphe de 150 mots')) + '</small></button>' +
        '<button class="carte-anglais" data-a="si-adm-oral"><span class="ic">🎤</span><strong>' + esc(tx('Oral d’admission blanc')) + '</strong><small>' + esc(tx('15 min · questions, conversation, lecture')) + '</small></button></div>' +
      '<p>' + esc(tx('Pour t’entraîner : l’écrit et l’oral en anglais ci-dessous, puis les chapitres de 3e internationale.')) + '</p></section>';
  }
  const nbMots = s => (String(s).trim().match(/[A-Za-zÀ-ÿ0-9’'-]+/g) || []).length;
  function admEcrit(){
    const A = api(), esc = A.esc; chronoFin = Date.now() + 60 * 60000;
    A.poser(A.barre('matieres') + '<main class="coin-anglais si-adm-ecrit"><h2>📝 ' + esc(tx('Écrit d’admission blanc')) + '</h2>' +
      '<p class="chrono-veille" id="si-chrono" role="timer">⏱️ 60:00</p><p class="petit">' + esc(tx('Entraînement maison : un texte original, pas un vrai sujet du lycée. Rien n’est envoyé.')) + '</p>' +
      '<section class="domaine" lang="en"><h3>' + esc(ADM_TEXTE.titre) + '</h3>' + ADM_TEXTE.texte.map(p => '<p>' + esc(p) + '</p>').join('') + '</section>' +
      '<section class="domaine" lang="en"><h3>' + esc(tx('Questions de compréhension')) + '</h3><ol>' + ADM_TEXTE.questions.map((q, i) => '<li><p>' + esc(q) + '</p><textarea rows="2" data-si-adm-q="' + i + '"></textarea></li>').join('') + '</ol></section>' +
      '<section class="domaine"><h3>' + esc(tx('Paragraphe de 150 mots')) + '</h3><p lang="en">' + esc(ADM_TEXTE.paragraphe) + '</p><textarea rows="8" id="si-adm-para" lang="en"></textarea><p id="si-adm-mots" class="petit">' + esc(tx('{0} mots', 0)) + '</p></section>' +
      '<div class="actions serrees"><button class="moyen plein" data-a="si-examens">' + esc(tx('Retour aux examens')) + '</button></div></main>');
  }
  function admOral(){
    const A = api(), esc = A.esc; chronoFin = Date.now() + 15 * 60000;
    A.poser(A.barre('matieres') + '<main class="coin-anglais si-adm-oral"><h2>🎤 ' + esc(tx('Oral d’admission blanc')) + '</h2>' +
      '<p class="chrono-veille" id="si-chrono" role="timer">⏱️ 15:00</p><p class="petit">' + esc(tx('À faire à deux ou trois, comme le jour de l’oral : chacun répond, puis la conversation s’engage. Rien n’est enregistré.')) + '</p>' +
      '<section class="domaine" lang="en"><h3>' + esc(tx('Questions et conversation')) + '</h3><ol>' + ADM_ORAL.map(q => '<li>' + esc(q) + '</li>').join('') + '</ol></section>' +
      '<section class="domaine" lang="en"><h3>' + esc(tx('Lecture à voix haute')) + '</h3><p>' + esc(ADM_TEXTE.texte[1]) + '</p><p class="petit" lang="fr">' + esc(tx('Lis lentement, articule, regarde ton public de temps en temps.')) + '</p></section>' +
      '<div class="actions serrees"><button class="moyen plein" data-a="si-examens">' + esc(tx('Retour aux examens')) + '</button></div></main>');
  }
  document.addEventListener('input', ev => { const t = ev.target; if(!t || t.id !== 'si-adm-para') return; const z = document.getElementById('si-adm-mots'); const n = nbMots(t.value);
    if(z) z.textContent = tx('{0} mots', n) + (n >= 130 && n <= 170 ? ' ✅' : ''); });
  document.addEventListener('change', ev => { const t = ev.target; if(!t || !t.dataset || t.dataset.siDossier == null) return;
    const e = etat(), i = +t.dataset.siDossier; e.dossier = t.checked ? [...new Set(e.dossier.concat(i))] : e.dossier.filter(x => x !== i); api().J().si = e; api().garder();
    const h = document.getElementById('si-dossier-compte'); if(h) h.textContent = '· ' + tx('{0} pièces sur {1}', e.dossier.length, DOSSIER_PISSARRO.length); });
  document.addEventListener('input', ev => { const t = ev.target; if(!t || !t.dataset || t.dataset.siCalc == null) return;
    const e = etat(), k = t.dataset.siCalc, v = String(t.value).replace(',', '.');
    if(v === '' || !Number.isFinite(+v)) delete e.calc[k]; else e.calc[k] = Math.max(0, Math.min(20, +v));
    api().J().si = e; api().garder();
    const m = moyenneBFI(e.calc), z = document.getElementById('si-moyenne');
    if(z) z.textContent = m ? tx('Moyenne : {0}/20 (sur {1} coefficients remplis)', virg(m.moyenne), m.coefs) : tx('Entre tes notes pour calculer ta moyenne.'); });

  function hub(){
    const A = api(), esc = A.esc, e = etat(), MT = window.MATIERES, m = MT && MT.trouver(ID); if(!m) return A.matieresAccueil();
    const note = k => e.notes[k] != null ? ' · ' + esc(tx('Dernière note : {0}/20', virg(e.notes[k]))) : '';
    const ecrit = (k, a) => { const x = ECRITS[k]; return '<button class="carte-anglais" data-a="' + a + '" data-v="' + k + '"><span class="ic">📝</span><strong>' + esc(tx(x.titre)) + '</strong><small>' + esc(tx('{0} questions · {1} min · sans vanne, corrigé à la fin', x.n, x.minutes)) + note(k) + '</small></button>'; };
    const oral = (k, titre) => '<button class="carte-anglais" data-a="si-oral" data-v="' + k + '"><span class="ic">🎤</span><strong>' + esc(tx(titre)) + '</strong><small>' + esc(tx('Sujet tiré au sort, préparation puis exposé chronométrés, grille d’auto-évaluation')) + note(k === 'cdm' ? 'cdm' : 'dnbOral') + '</small></button>';
    // v10.51 : en 3e, seulement le brevet option internationale ; au lycée, seulement le BFI.
    const brevet = A.etatMatieres().niveau === '3e';
    const bfiFait = ['acl', 'dnl', 'cdm'].filter(k => e.notes[k] != null);
    const fait = new Set(e.plan);
    const chaps = l => '<div class="liste-chap">' + m.chapitres.filter(c => c.niv.some(n => l.includes(n))).map(c => '<button class="chap" data-a="matiere-chap" data-v="' + esc(ID + '|' + c.id) + '"><span lang="en">' + esc(MT.nomChap(m, c)) + '</span><em>▶</em></button>').join('') + '</div>';
    A.poser(A.barre('matieres') + '<main class="coin-anglais coin-maths si-examens"><h2>' + esc(tx('🎓 Examens de la section internationale')) + '</h2>' +
      (brevet ? '' : '<section class="domaine"><h3>' + esc(tx('Le BFI en bref')) + '</h3><ul>' + BREF.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul><p class="petit">' + esc(tx('Sources officielles')) + ' : ' +
        SOURCES.map(([t, u]) => '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(t) + '</a>').join(' · ') + '</p></section>' +
      '<section class="domaine si-lycee"><h3>' + esc(tx('🏫 Mon lycée')) + '</h3><p><select id="si-lycee"><option value="">' + esc(tx('— choisir —')) + '</option>' +
        Object.entries(LYCEES).map(([k, l]) => '<option value="' + k + '"' + (e.lycee === k ? ' selected' : '') + '>' + esc(l.nom) + '</option>').join('') + '</select></p>' +
        (e.lycee ? '<ul>' + LYCEES[e.lycee].faits.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul><p class="petit">' + LYCEES[e.lycee].liens.map(([t, u]) => '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(t) + '</a>').join(' · ') + '</p>' : '') +
        '<h4>' + esc(tx('Mes six œuvres au programme')) + '</h4><p class="petit">' + esc(tx('Les œuvres changent selon les lycées et les années : demande la liste à tes professeurs et note-la ici (gardée sur cet appareil).')) + '</p>' +
        '<div class="si-oeuvres">' + e.oeuvres.map((t, i) => '<label>' + esc(tx(i < 3 ? 'Écrit {0}' : 'Oral {0}', (i % 3) + 1)) + ' <input type="text" maxlength="120" data-si-oeuvre="' + i + '" value="' + esc(t) + '" lang="en"></label>').join('') + '</div></section>' +
      epreuvesBFI(e) +
      '<section class="domaine"><h3>' + esc(tx('📝 BFI blanc')) + '</h3><div class="cartes-anglais">' + ecrit('acl', 'si-ecrit') + ecrit('dnl', 'si-ecrit') + oral('cdm', 'Oral de connaissance du monde') + '</div>' +
        (bfiFait.length === 3 ? '<p class="gros-score">' + esc(tx('Bilan de mon BFI blanc : {0}/20', virg(Math.round(bfiFait.reduce((t, k) => t + e.notes[k], 0) / 3 * 10) / 10))) + '</p><p class="petit">' + esc(tx('Moyenne des trois épreuves, à titre indicatif (les coefficients officiels s’appliquent au vrai bac).')) + '</p>' : '') + '</section>' +
      '<section class="domaine"><h3>' + esc(tx('Mon plan de préparation, de A à Z')) + ' <small>· ' + esc(tx('{0} étapes sur {1}', fait.size, PLAN.length)) + '</small></h3>' +
        '<progress max="' + PLAN.length + '" value="' + fait.size + '"></progress><ol class="si-plan">' + PLAN.map(([q, t], i) => '<li><label><input type="checkbox" data-si-plan="' + i + '"' + (fait.has(i) ? ' checked' : '') + '> <strong lang="en">' + esc(q) + '</strong> — <span lang="en">' + esc(t) + '</span></label></li>').join('') + '</ol></section>') +
      (brevet ? admission() : '') +
      (brevet ? '<section class="domaine"><h3>' + esc(tx('🏫 Brevet option internationale blanc')) + '</h3><div class="cartes-anglais">' + ecrit('dnb', 'si-ecrit') + oral('dnb', 'Oral en anglais') + '</div></section>' : '') +
      '<section class="domaine"><h3>' + esc(tx('S’entraîner chapitre par chapitre')) + '</h3>' + (brevet ? chaps(['3e']) : chaps(['2nde', '1re', 'Tle'])) +
        '<div class="actions serrees"><button class="moyen" data-a="mat-tri" data-v="' + ID + '">' + esc(tx('📅 Contrôles par trimestre')) + '</button></div></section></main>');
  }
  document.addEventListener('change', ev => { const t = ev.target; if(!t) return;
    if(t.id === 'si-lycee'){ const e = etat(); e.lycee = LYCEES[t.value] ? t.value : undefined; api().J().si = e; api().garder(); return hub(); }
    if(t.dataset && t.dataset.siOeuvre != null){ const e = etat(); e.oeuvres[+t.dataset.siOeuvre] = String(t.value).replace(/[<>]/g, '').slice(0, 120); api().J().si = e; api().garder(); } });
  document.addEventListener('change', ev => { const t = ev.target; if(!t || !t.dataset || t.dataset.siPlan == null) return;
    const e = etat(), i = +t.dataset.siPlan; e.plan = t.checked ? [...new Set(e.plan.concat(i))] : e.plan.filter(x => x !== i); api().J().si = e; api().garder();
    const p = document.querySelector('.si-examens progress'); if(p) p.value = e.plan.length; });

  function ecrit(k){
    const A = api(), x = ECRITS[k], MT = window.MATIERES; if(!x || !MT) return hub();
    const l = MT.serieParts(ID, x.chaps.map(ch => ({ ch })), x.niv, x.n, Math.floor(Math.random() * 1e9), 'taquin'); if(!l.length) return hub();
    A.questionsGo(l, { titre:'📝 ' + tx(x.titre), retour:'matieres', lang:'en', sujet:ID, finA:Date.now() + x.minutes * 60000, sansVanne:true, examen:true, fin:z => finEcrit(k, z) });
  }
  function finEcrit(k, z){
    const A = api(), esc = A.esc, x = ECRITS[k], n = z.liste.length, note = Math.round(20 * z.bonnes / Math.max(1, n) * 10) / 10, e = etat();
    e.notes[k] = note; A.J().si = e; A.garder();
    const err = (z.reponses || []).filter(r => !r.juste), sans = z.liste.slice(z.i);
    const item = (q, l2) => '<li><p lang="en">' + esc(q.enonce) + '</p>' + l2 + '<p>✅ ' + esc(tx('Bonne réponse :')) + ' <span lang="en">' + esc(q.bon) + '</span></p>' + (q.regle ? '<p class="petit" lang="en">💡 ' + esc(q.regle) + '</p>' : '') + '</li>';
    A.poser(A.barre('matieres') + '<main class="centre trimestre-fin si-fin"><h2>' + esc('📝 ' + tx(x.titre)) + '</h2><p class="gros-score">' + esc(tx('Note : {0}/20', virg(note))) + '</p>' +
      (err.length || sans.length ? '<h3>' + esc(tx('À revoir')) + '</h3><ol class="correction-controle">' + err.map(r => item(r.q, '<p>❌ ' + esc(tx('Ta réponse :')) + ' <span lang="en">' + esc(r.choix) + '</span></p>')).join('') + sans.map(q => item(q, '<p>⏱️ ' + esc(tx('Pas de réponse (temps écoulé).')) + '</p>')).join('') + '</ol>' : '') +
      '<div class="actions serrees"><button class="moyen plein" data-a="si-examens">' + esc(tx('Retour aux examens')) + '</button></div></main>');
  }

  // ── Oral blanc : sujet, préparation, exposé, auto-évaluation ──
  let oralCourant = null, chronoFin = 0;
  const ORAUX = { cdm:{ prep:30, expose:10 }, dnb:{ prep:10, expose:5 } };
  function oral(k, i){
    const A = api(), esc = A.esc, o = ORAUX[k] || ORAUX.cdm, n = Number.isInteger(i) ? i : Math.floor(Math.random() * SUJETS.length), s = SUJETS[n % SUJETS.length];
    oralCourant = { k, n:n % SUJETS.length }; chronoFin = Date.now() + o.prep * 60000;
    A.poser(A.barre('matieres') + '<main class="coin-anglais si-oral"><h2>🎤 ' + esc(tx(k === 'cdm' ? 'Oral de connaissance du monde' : 'Oral en anglais')) + '</h2>' +
      '<section class="domaine"><h3>' + esc(tx('Ton sujet')) + '</h3><p class="gros-score" lang="en">' + esc(s[0]) + '</p>' +
        '<p><strong>' + esc(tx('Notions à mobiliser :')) + '</strong> <span lang="en">' + esc(s[1].join(' · ')) + '</span></p>' +
        '<p><strong>' + esc(tx('Plan possible :')) + '</strong></p><ol lang="en">' + s[2].map(p => '<li>' + esc(p) + '</li>').join('') + '</ol></section>' +
      '<p class="chrono-veille" id="si-chrono" role="timer">' + esc(tx('⏱️ Préparation : {0} min', o.prep)) + '</p><p class="petit">' + esc(tx('Parle à voix haute, debout si possible. Rien n’est enregistré.')) + ' ' + esc(tx('Durées d’entraînement, à adapter à ce que demande ton professeur.')) + '</p>' +
      '<div class="actions serrees"><button class="moyen plein" data-a="si-expose">' + esc(tx('🎤 Commencer l’exposé ({0} min)', o.expose)) + '</button><button class="moyen" data-a="si-grille">' + esc(tx('✅ J’ai fini : je m’auto-évalue')) + '</button><button class="moyen" data-a="si-oral" data-v="' + k + '">' + esc(tx('🎲 Autre sujet')) + '</button></div></main>');
  }
  setInterval(() => { const c = document.getElementById('si-chrono'); if(!c || !chronoFin) return; const r = Math.max(0, Math.ceil((chronoFin - Date.now()) / 1000)); c.textContent = '⏱️ ' + Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0'); }, 1000);
  function grille(){
    const A = api(), esc = A.esc; if(!oralCourant) return hub(); chronoFin = 0;
    A.poser(A.barre('matieres') + '<main class="coin-anglais si-oral"><h2>' + esc(tx('Auto-évaluation (0 à 4 par critère)')) + '</h2><p lang="en">' + esc(SUJETS[oralCourant.n][0]) + '</p>' +
      '<form class="si-grille">' + CRITERES.map((c, i) => '<fieldset><legend lang="en">' + esc(c) + '</legend>' + [0, 1, 2, 3, 4].map(v => '<label><input type="radio" name="si-c' + i + '" value="' + v + '"' + (v === 2 ? ' checked' : '') + '> ' + v + '</label>').join(' ') + '</fieldset>').join('') + '</form>' +
      '<div class="actions serrees"><button class="moyen plein" data-a="si-noter">' + esc(tx('Enregistrer ma note')) + '</button></div></main>');
  }
  function noter(){
    const A = api(), esc = A.esc; if(!oralCourant) return hub();
    let t = 0; CRITERES.forEach((c, i) => { const r = document.querySelector('input[name="si-c' + i + '"]:checked'); t += r ? Math.max(0, Math.min(4, +r.value)) : 0; });
    const e = etat(), k = oralCourant.k === 'cdm' ? 'cdm' : 'dnbOral'; e.notes[k] = t; A.J().si = e; A.garder(); oralCourant = null;
    A.poser(A.barre('matieres') + '<main class="centre si-fin"><h2>' + esc(tx('Note de l’oral : {0}/20', t)) + '</h2><div class="actions serrees"><button class="moyen plein" data-a="si-examens">' + esc(tx('Retour aux examens')) + '</button></div></main>');
  }

  Object.assign(M.actions, {
    'si-examens':() => hub(),
    'si-ecrit':v => ecrit(v),
    'si-oral':v => oral(v === 'dnb' ? 'dnb' : 'cdm'),
    'si-expose':() => { const o = ORAUX[oralCourant && oralCourant.k] || ORAUX.cdm; chronoFin = Date.now() + o.expose * 60000; const c = document.getElementById('si-chrono'); if(c) c.textContent = '⏱️ ' + o.expose + ':00'; },
    'si-grille':() => grille(),
    'si-noter':() => noter(),
    'si-adm-ecrit':() => admEcrit(),
    'si-adm-oral':() => admOral()
  });
  window.AMI_SECTION_INTER = { PLAN, SUJETS, CRITERES, ECRITS, LYCEES, etat, oral, EPREUVES_BFI, COEFS_BFI, ADMISSION_2027, DOSSIER_PISSARRO, FORMAT_ADMISSION, PREPARATION_PISSARRO, ETAPES_PISSARRO, ADM_TEXTE, ADM_ORAL, nbMots, moyenneBFI, joursAvant };
})();
