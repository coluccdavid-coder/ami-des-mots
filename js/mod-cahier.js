// Ami des mots — v7.3 : 📒 MON CAHIER DE LEÇONS et 📝 CONSTRUIRE MON CONTRÔLE.
// • L'élève tape ou colle ses leçons (matière, titre, texte) et peut ajouter ses fiches « question = réponse ».
//   Tout reste dans l'appareil (sauvegarde du jeu), sans compte.
// • Il construit un contrôle comme un prof : leçons du cahier et/ou chapitres de l'appli, nombre de questions, durée.
//   Questions fabriquées dans l'appareil, sans IA : textes à trous tirés de la leçon (dates, nombres, noms, mots importants),
//   fiches de l'élève, questions de l'appli. Option : questions variées par l'IA (serveur-php/controle.php),
//   seulement avec l'accord d'un parent (le même que pour l'aide aux devoirs) ; coûte des plumes si elles sont allumées.
// • Mode contrôle : chronométré si on veut, sans vanne pendant l'épreuve, note sur 20 et corrigé à la fin ;
//   les erreurs vont dans le carnet comme les autres. Un contrôle peut être enregistré pour être refait.
// Rien n'est supprimé sans que l'élève le demande, et chaque suppression demande une confirmation.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  M.textes({
    '📒 Mon cahier et mes contrôles':['📒 My notebook and my tests', '📒 Mi cuaderno y mis controles', '📒 Mein Heft und meine Tests', '📒 Il mio quaderno e le mie verifiche', '📒 O meu caderno e os meus testes'],
    'Range tes leçons, puis construis un contrôle comme ton prof':['Store your lessons, then build a test like your teacher', 'Guarda tus lecciones y crea un control como tu profe', 'Speichere deine Lektionen und baue einen Test wie deine Lehrkraft', 'Conserva le tue lezioni e costruisci una verifica come il tuo prof', 'Guarda as tuas lições e cria um teste como o teu professor'],
    '📒 Mon cahier de leçons':['📒 My lesson notebook', '📒 Mi cuaderno de lecciones', '📒 Mein Lektionsheft', '📒 Il mio quaderno delle lezioni', '📒 O meu caderno de lições'],
    'Tape ou colle tes leçons. Elles restent dans cet appareil.':['Type or paste your lessons. They stay on this device.', 'Escribe o pega tus lecciones. Se quedan en este dispositivo.', 'Tippe oder füge deine Lektionen ein. Sie bleiben auf diesem Gerät.', 'Scrivi o incolla le tue lezioni. Restano su questo dispositivo.', 'Escreve ou cola as tuas lições. Ficam neste aparelho.'],
    '➕ Ajouter une leçon':['➕ Add a lesson', '➕ Añadir una lección', '➕ Lektion hinzufügen', '➕ Aggiungi una lezione', '➕ Adicionar uma lição'],
    '📝 Construire mon contrôle':['📝 Build my test', '📝 Crear mi control', '📝 Meinen Test bauen', '📝 Costruisci la mia verifica', '📝 Criar o meu teste'],
    'Aucune leçon pour l’instant.':['No lessons yet.', 'Todavía no hay lecciones.', 'Noch keine Lektion.', 'Ancora nessuna lezione.', 'Ainda não há lições.'],
    'Mes contrôles enregistrés':['My saved tests', 'Mis controles guardados', 'Meine gespeicherten Tests', 'Le mie verifiche salvate', 'Os meus testes guardados'],
    'Matière':['Subject', 'Asignatura', 'Fach', 'Materia', 'Disciplina'],
    'Titre de la leçon':['Lesson title', 'Título de la lección', 'Titel der Lektion', 'Titolo della lezione', 'Título da lição'],
    'Texte de la leçon (tapé ou collé)':['Lesson text (typed or pasted)', 'Texto de la lección (escrito o pegado)', 'Text der Lektion (getippt oder eingefügt)', 'Testo della lezione (scritto o incollato)', 'Texto da lição (escrito ou colado)'],
    'Mes fiches : une par ligne, sous la forme « question = réponse »':['My cards: one per line, as “question = answer”', 'Mis fichas: una por línea, así: «pregunta = respuesta»', 'Meine Karten: eine pro Zeile, als „Frage = Antwort“', 'Le mie schede: una per riga, così: «domanda = risposta»', 'As minhas fichas: uma por linha, assim: «pergunta = resposta»'],
    '💾 Enregistrer':['💾 Save', '💾 Guardar', '💾 Speichern', '💾 Salva', '💾 Guardar'],
    '🗑️ Supprimer':['🗑️ Delete', '🗑️ Eliminar', '🗑️ Löschen', '🗑️ Elimina', '🗑️ Apagar'],
    'Supprimer définitivement « {0} » ?':['Permanently delete “{0}”?', '¿Eliminar definitivamente «{0}»?', '„{0}“ endgültig löschen?', 'Eliminare definitivamente «{0}»?', 'Apagar definitivamente «{0}»?'],
    'Il faut un titre et au moins quelques phrases ou deux fiches.':['A title and at least a few sentences or two cards are needed.', 'Hace falta un título y al menos unas frases o dos fichas.', 'Es braucht einen Titel und mindestens ein paar Sätze oder zwei Karten.', 'Servono un titolo e almeno qualche frase o due schede.', 'É preciso um título e pelo menos algumas frases ou duas fichas.'],
    'Ce qui est évalué':['What is tested', 'Qué se evalúa', 'Was geprüft wird', 'Che cosa si valuta', 'O que é avaliado'],
    'Mes leçons':['My lessons', 'Mis lecciones', 'Meine Lektionen', 'Le mie lezioni', 'As minhas lições'],
    'Chapitres de l’appli':['App chapters', 'Capítulos de la app', 'Kapitel der App', 'Capitoli dell’app', 'Capítulos da app'],
    'Nombre de questions':['Number of questions', 'Número de preguntas', 'Anzahl der Fragen', 'Numero di domande', 'Número de perguntas'],
    'Durée':['Time limit', 'Duración', 'Dauer', 'Durata', 'Duração'],
    'sans limite':['no limit', 'sin límite', 'ohne Limit', 'senza limite', 'sem limite'],
    '{0} min':['{0} min', '{0} min', '{0} Min.', '{0} min', '{0} min'],
    '▶ Fabriquer le contrôle':['▶ Make the test', '▶ Crear el control', '▶ Test erstellen', '▶ Prepara la verifica', '▶ Fazer o teste'],
    '✨ Questions variées par l’IA':['✨ Varied questions by the AI', '✨ Preguntas variadas por la IA', '✨ Abwechslungsreiche Fragen von der KI', '✨ Domande varie dall’IA', '✨ Perguntas variadas pela IA'],
    'Le texte des leçons choisies part au serveur du jeu puis à l’IA (Anthropic) pour fabriquer les questions. Rien n’est gardé. L’IA peut se tromper : vérifie avec ta leçon.':['The text of the chosen lessons goes to the game server and then to the AI (Anthropic) to make the questions. Nothing is kept. The AI can make mistakes: check with your lesson.', 'El texto de las lecciones elegidas va al servidor del juego y luego a la IA (Anthropic) para crear las preguntas. No se guarda nada. La IA puede equivocarse: compruébalo con tu lección.', 'Der Text der gewählten Lektionen geht an den Spielserver und dann an die KI (Anthropic), um Fragen zu erstellen. Nichts wird gespeichert. Die KI kann sich irren: Prüfe mit deiner Lektion.', 'Il testo delle lezioni scelte va al server del gioco e poi all’IA (Anthropic) per preparare le domande. Non viene conservato nulla. L’IA può sbagliare: controlla con la tua lezione.', 'O texto das lições escolhidas vai para o servidor do jogo e depois para a IA (Anthropic) para criar as perguntas. Nada é guardado. A IA pode enganar-se: confirma com a tua lição.'],
    'Les questions par l’IA doivent d’abord être autorisées par un parent (Espace parents, aide aux devoirs).':['AI questions must first be allowed by a parent (Parents’ area, homework help).', 'Las preguntas por IA deben ser autorizadas antes por un padre o madre (Espacio padres, ayuda con los deberes).', 'KI-Fragen müssen zuerst von einem Elternteil erlaubt werden (Elternbereich, Hausaufgabenhilfe).', 'Le domande dell’IA devono prima essere autorizzate da un genitore (Area genitori, aiuto compiti).', 'As perguntas pela IA têm de ser autorizadas primeiro por um pai ou mãe (Espaço pais, ajuda nos trabalhos de casa).'],
    'Choisis au moins une leçon ou un chapitre.':['Choose at least one lesson or one chapter.', 'Elige al menos una lección o un capítulo.', 'Wähle mindestens eine Lektion oder ein Kapitel.', 'Scegli almeno una lezione o un capitolo.', 'Escolhe pelo menos uma lição ou um capítulo.'],
    'Pas assez de matière pour des questions : ajoute des phrases à ta leçon (avec des dates, des nombres, des mots importants) ou des fiches.':['Not enough material for questions: add sentences to your lesson (with dates, numbers, key words) or cards.', 'No hay suficiente material para preguntas: añade frases a tu lección (con fechas, números, palabras clave) o fichas.', 'Nicht genug Stoff für Fragen: Füge Sätze (mit Daten, Zahlen, wichtigen Wörtern) oder Karten hinzu.', 'Non c’è abbastanza materiale per le domande: aggiungi frasi alla lezione (con date, numeri, parole importanti) o schede.', 'Não há material suficiente para perguntas: acrescenta frases à tua lição (com datas, números, palavras importantes) ou fichas.'],
    'Plumo prépare les questions…':['Plumo is preparing the questions…', 'Plumo prepara las preguntas…', 'Plumo bereitet die Fragen vor…', 'Plumo prepara le domande…', 'O Plumo está a preparar as perguntas…'],
    'L’IA ne répond pas pour l’instant : voici un contrôle fabriqué sans IA.':['The AI is not answering right now: here is a test made without AI.', 'La IA no responde por ahora: aquí tienes un control hecho sin IA.', 'Die KI antwortet gerade nicht: Hier ist ein Test ohne KI.', 'L’IA non risponde per ora: ecco una verifica fatta senza IA.', 'A IA não responde de momento: aqui tens um teste feito sem IA.'],
    'Plus de plumes magiques : demande à un adulte (écran ✨ Plus).':['No more magic feathers: ask an adult (✨ Plus screen).', 'No quedan plumas mágicas: pide ayuda a un adulto (pantalla ✨ Plus).', 'Keine Zauberfedern mehr: Frag einen Erwachsenen (Bildschirm ✨ Plus).', 'Niente più piume magiche: chiedi a un adulto (schermata ✨ Plus).', 'Já não há penas mágicas: pede a um adulto (ecrã ✨ Plus).'],
    'Complète : « {0} »':['Fill in: “{0}”', 'Completa: «{0}»', 'Ergänze: „{0}“', 'Completa: «{0}»', 'Completa: «{0}»'],
    'Ta leçon : « {0} »':['Your lesson: “{0}”', 'Tu lección: «{0}»', 'Deine Lektion: „{0}“', 'La tua lezione: «{0}»', 'A tua lição: «{0}»'],
    'Ta fiche : {0} = {1}':['Your card: {0} = {1}', 'Tu ficha: {0} = {1}', 'Deine Karte: {0} = {1}', 'La tua scheda: {0} = {1}', 'A tua ficha: {0} = {1}'],
    '📝 Mon contrôle':['📝 My test', '📝 Mi control', '📝 Mein Test', '📝 La mia verifica', '📝 O meu teste'],
    'Note : {0}/20':['Mark: {0}/20', 'Nota: {0}/20', 'Note: {0}/20', 'Voto: {0}/20', 'Nota: {0}/20'],
    '{0} bonnes réponses sur {1}':['{0} correct answers out of {1}', '{0} respuestas correctas de {1}', '{0} richtige Antworten von {1}', '{0} risposte giuste su {1}', '{0} respostas certas em {1}'],
    'Corrigé':['Answers', 'Corrección', 'Lösungen', 'Correzione', 'Correção'],
    'Ta réponse :':['Your answer:', 'Tu respuesta:', 'Deine Antwort:', 'La tua risposta:', 'A tua resposta:'],
    'Bonne réponse :':['Correct answer:', 'Respuesta correcta:', 'Richtige Antwort:', 'Risposta giusta:', 'Resposta certa:'],
    'Pas de réponse (temps écoulé).':['No answer (time is up).', 'Sin respuesta (se acabó el tiempo).', 'Keine Antwort (Zeit abgelaufen).', 'Nessuna risposta (tempo scaduto).', 'Sem resposta (o tempo acabou).'],
    '🔁 Refaire ce contrôle':['🔁 Retake this test', '🔁 Repetir este control', '🔁 Diesen Test wiederholen', '🔁 Rifai questa verifica', '🔁 Refazer este teste'],
    '💾 Enregistrer ce contrôle':['💾 Save this test', '💾 Guardar este control', '💾 Diesen Test speichern', '💾 Salva questa verifica', '💾 Guardar este teste'],
    'Contrôle enregistré.':['Test saved.', 'Control guardado.', 'Test gespeichert.', 'Verifica salvata.', 'Teste guardado.'],
    'Contrôle du {0}':['Test of {0}', 'Control del {0}', 'Test vom {0}', 'Verifica del {0}', 'Teste de {0}'],
    '{0} questions':['{0} questions', '{0} preguntas', '{0} Fragen', '{0} domande', '{0} perguntas'],
    'Autre matière':['Other subject', 'Otra asignatura', 'Anderes Fach', 'Altra materia', 'Outra disciplina'],
    '📷 Photos de la leçon':['📷 Lesson photos', '📷 Fotos de la lección', '📷 Fotos der Lektion', '📷 Foto della lezione', '📷 Fotos da lição'],
    'Prends chaque page en photo, une par une, ou choisis plusieurs photos d’un coup (8 au plus). Elles restent dans cet appareil, avec ta leçon.':['Take a photo of each page, one by one, or choose several photos at once (8 at most). They stay on this device, with your lesson.', 'Fotografía cada página, una por una, o elige varias fotos a la vez (8 como máximo). Se quedan en este dispositivo, con tu lección.', 'Fotografiere jede Seite einzeln oder wähle mehrere Fotos auf einmal (höchstens 8). Sie bleiben auf diesem Gerät, bei deiner Lektion.', 'Fotografa ogni pagina, una alla volta, oppure scegli più foto insieme (al massimo 8). Restano su questo dispositivo, con la tua lezione.', 'Fotografa cada página, uma a uma, ou escolhe várias fotos de uma vez (8 no máximo). Ficam neste dispositivo, com a tua lição.'],
    '📷 Prendre une photo':['📷 Take a photo', '📷 Hacer una foto', '📷 Foto aufnehmen', '📷 Scatta una foto', '📷 Tirar uma foto'],
    '🖼️ Choisir des photos':['🖼️ Choose photos', '🖼️ Elegir fotos', '🖼️ Fotos auswählen', '🖼️ Scegli foto', '🖼️ Escolher fotos'],
    'Page {0}':['Page {0}', 'Página {0}', 'Seite {0}', 'Pagina {0}', 'Página {0}'],
    'Retirer la page {0}':['Remove page {0}', 'Quitar la página {0}', 'Seite {0} entfernen', 'Togli la pagina {0}', 'Retirar a página {0}'],
    '{0} page(s)':['{0} page(s)', '{0} página(s)', '{0} Seite(n)', '{0} pagina/e', '{0} página(s)'],
    '8 photos au plus par leçon.':['8 photos at most per lesson.', '8 fotos como máximo por lección.', 'Höchstens 8 Fotos pro Lektion.', 'Al massimo 8 foto per lezione.', '8 fotos no máximo por lição.'],
    'Cette photo n’a pas pu être ajoutée (photo ou PDF de 4 Mo au plus).':['This photo could not be added (photo or PDF, 4 MB at most).', 'No se pudo añadir esta foto (foto o PDF de 4 MB como máximo).', 'Dieses Foto konnte nicht hinzugefügt werden (Foto oder PDF, höchstens 4 MB).', 'Impossibile aggiungere questa foto (foto o PDF di 4 MB al massimo).', 'Não foi possível adicionar esta foto (foto ou PDF de 4 MB no máximo).'],
    '✨ Recopier le texte des photos (IA)':['✨ Copy the text from the photos (AI)', '✨ Copiar el texto de las fotos (IA)', '✨ Text aus den Fotos abschreiben (KI)', '✨ Copia il testo dalle foto (IA)', '✨ Copiar o texto das fotos (IA)'],
    'Les photos partent au serveur du jeu puis à l’IA (Anthropic), qui recopie le texte et propose des fiches. Rien n’est gardé. L’IA peut se tromper : relis avant d’enregistrer.':['The photos go to the game’s server, then to the AI (Anthropic), which copies the text and suggests cards. Nothing is kept. The AI can make mistakes: read it again before saving.', 'Las fotos van al servidor del juego y luego a la IA (Anthropic), que copia el texto y propone fichas. No se guarda nada. La IA puede equivocarse: revísalo antes de guardar.', 'Die Fotos gehen an den Server des Spiels und dann an die KI (Anthropic), die den Text abschreibt und Karten vorschlägt. Nichts wird gespeichert. Die KI kann sich irren: Lies vor dem Speichern nach.', 'Le foto vanno al server del gioco e poi all’IA (Anthropic), che copia il testo e propone delle schede. Non viene conservato nulla. L’IA può sbagliare: rileggi prima di salvare.', 'As fotos vão para o servidor do jogo e depois para a IA (Anthropic), que copia o texto e propõe fichas. Nada é guardado. A IA pode enganar-se: revê antes de guardar.'],
    'La lecture des photos par l’IA doit d’abord être autorisée par un parent (Espace parents, aide aux devoirs). Tes photos restent quand même gardées avec ta leçon.':['Reading photos with the AI must first be allowed by a parent (Parents’ area, homework help). Your photos are still kept with your lesson.', 'La lectura de las fotos por la IA debe autorizarla antes un padre o una madre (Espacio de padres, ayuda con los deberes). Tus fotos se guardan igualmente con tu lección.', 'Das Lesen der Fotos durch die KI muss zuerst ein Elternteil erlauben (Elternbereich, Hausaufgabenhilfe). Deine Fotos bleiben trotzdem bei deiner Lektion.', 'La lettura delle foto con l’IA deve prima essere autorizzata da un genitore (Spazio genitori, aiuto compiti). Le tue foto restano comunque salvate con la lezione.', 'A leitura das fotos pela IA tem de ser autorizada primeiro por um pai ou mãe (Espaço dos pais, ajuda nos trabalhos). As tuas fotos ficam guardadas na mesma com a tua lição.'],
    'La lecture des photos par l’IA sera disponible quand le jeu sera relié à son serveur. Tes photos restent gardées avec ta leçon.':['Reading photos with the AI will be available when the game is connected to its server. Your photos stay saved with your lesson.', 'La lectura de las fotos por la IA estará disponible cuando el juego esté conectado a su servidor. Tus fotos se quedan guardadas con tu lección.', 'Das Lesen der Fotos durch die KI ist verfügbar, sobald das Spiel mit seinem Server verbunden ist. Deine Fotos bleiben bei deiner Lektion.', 'La lettura delle foto con l’IA sarà disponibile quando il gioco sarà collegato al suo server. Le tue foto restano salvate con la lezione.', 'A leitura das fotos pela IA estará disponível quando o jogo estiver ligado ao seu servidor. As tuas fotos ficam guardadas com a tua lição.'],
    'Lecture des photos en cours… (jusqu’à une minute)':['Reading the photos… (up to a minute)', 'Leyendo las fotos… (hasta un minuto)', 'Fotos werden gelesen… (bis zu einer Minute)', 'Lettura delle foto in corso… (fino a un minuto)', 'A ler as fotos… (até um minuto)'],
    'Texte recopié et {0} fiche(s) ajoutée(s) : relis, corrige si besoin, puis enregistre.':['Text copied and {0} card(s) added: read it again, correct it if needed, then save.', 'Texto copiado y {0} ficha(s) añadida(s): revísalo, corrige si hace falta y guarda.', 'Text abgeschrieben und {0} Karte(n) hinzugefügt: lies nach, korrigiere bei Bedarf und speichere dann.', 'Testo copiato e {0} scheda/e aggiunta/e: rileggi, correggi se serve, poi salva.', 'Texto copiado e {0} ficha(s) adicionada(s): revê, corrige se for preciso e depois guarda.'],
    'Les photos ne sont pas lisibles. Reprends chaque page bien droite, nette et éclairée.':['The photos are not readable. Take each page again, straight, sharp and well lit.', 'Las fotos no se pueden leer. Vuelve a fotografiar cada página bien recta, nítida e iluminada.', 'Die Fotos sind nicht lesbar. Fotografiere jede Seite noch einmal gerade, scharf und gut beleuchtet.', 'Le foto non sono leggibili. Rifotografa ogni pagina ben dritta, nitida e illuminata.', 'As fotos não estão legíveis. Volta a fotografar cada página bem direita, nítida e iluminada.'],
    // v10.62 : lecture par lots de 2 pages, raison précise en cas d'échec.
    // v10.66 : lecture renforcée et vannes de Plumo sur l'écriture.
    'Lecture renforcée : limite du jour atteinte. Utilise la lecture normale, ou réessaie demain.':['Enhanced reading: daily limit reached. Use normal reading, or try again tomorrow.', 'Lectura reforzada: límite del día alcanzado. Usa la lectura normal o vuelve a intentarlo mañana.', 'Verstärktes Lesen: Tageslimit erreicht. Nutze das normale Lesen oder versuche es morgen wieder.', 'Lettura potenziata: limite del giorno raggiunto. Usa la lettura normale o riprova domani.', 'Leitura reforçada: limite do dia atingido. Usa a leitura normal ou tenta amanhã.'],
    'Limite du jour atteinte pour la lecture des photos : réessaie demain.':['Daily limit reached for reading photos: try again tomorrow.', 'Límite del día alcanzado para leer fotos: vuelve a intentarlo mañana.', 'Tageslimit für das Lesen von Fotos erreicht: Versuche es morgen wieder.', 'Limite del giorno raggiunto per la lettura delle foto: riprova domani.', 'Limite do dia atingido para a leitura das fotos: tenta amanhã.'],
    '🔍 Écriture difficile : lecture renforcée':['🔍 Hard-to-read writing: enhanced reading', '🔍 Letra difícil: lectura reforzada', '🔍 Schwer lesbare Schrift: verstärktes Lesen', '🔍 Scrittura difficile: lettura potenziata', '🔍 Letra difícil: leitura reforçada'],
    'La lecture renforcée utilise une IA plus forte pour les écritures difficiles (pattes de mouche, abréviations, pages chargées) ; elle est plus lente et coûte une plume de plus par page.':['Enhanced reading uses a stronger AI for hard-to-read writing (scrawl, abbreviations, crowded pages); it is slower and costs one more feather per page.', 'La lectura reforzada usa una IA más potente para las letras difíciles (garabatos, abreviaturas, páginas cargadas); es más lenta y cuesta una pluma más por página.', 'Das verstärkte Lesen nutzt eine stärkere KI für schwer lesbare Schrift (Gekritzel, Abkürzungen, volle Seiten); es dauert länger und kostet eine Feder mehr pro Seite.', 'La lettura potenziata usa un’IA più forte per le scritture difficili (zampe di gallina, abbreviazioni, pagine piene); è più lenta e costa una piuma in più per pagina.', 'A leitura reforçada usa uma IA mais forte para letras difíceis (gatafunhos, abreviaturas, páginas cheias); é mais lenta e custa mais uma pena por página.'],
    'La lecture renforcée utilise une IA plus forte pour les écritures difficiles (pattes de mouche, abréviations, pages chargées) ; elle est plus lente.':['Enhanced reading uses a stronger AI for hard-to-read writing (scrawl, abbreviations, crowded pages); it is slower.', 'La lectura reforzada usa una IA más potente para las letras difíciles (garabatos, abreviaturas, páginas cargadas); es más lenta.', 'Das verstärkte Lesen nutzt eine stärkere KI für schwer lesbare Schrift (Gekritzel, Abkürzungen, volle Seiten); es dauert länger.', 'La lettura potenziata usa un’IA più forte per le scritture difficili (zampe di gallina, abbreviazioni, pagine piene); è più lenta.', 'A leitura reforçada usa uma IA mais forte para letras difíceis (gatafunhos, abreviaturas, páginas cheias); é mais lenta.'],
    'Tu écris tellement en pattes de mouche que je dois appeler l’expert… et l’expert, il coûte plus cher 🪰😄':['Your handwriting is such a scrawl that I have to call in the expert… and the expert costs more 🪰😄', 'Escribes con tantos garabatos que tengo que llamar al experto… y el experto cuesta más 🪰😄', 'Deine Schrift ist so ein Gekritzel, dass ich den Experten rufen muss … und der Experte kostet mehr 🪰😄', 'Scrivi così a zampe di gallina che devo chiamare l’esperto… e l’esperto costa di più 🪰😄', 'Escreves com tantos gatafunhos que tenho de chamar o especialista… e o especialista custa mais 🪰😄'],
    'Pattes de mouche détectées 🪰 : j’envoie le spécialiste des hiéroglyphes, il facture un peu plus.':['Scrawl detected 🪰: I’m sending the hieroglyphics specialist, who charges a bit more.', 'Garabatos detectados 🪰: envío al especialista en jeroglíficos, que cobra un poco más.', 'Gekritzel entdeckt 🪰: Ich schicke den Hieroglyphen-Spezialisten, er verlangt etwas mehr.', 'Zampe di gallina rilevate 🪰: mando lo specialista dei geroglifici, costa un po’ di più.', 'Gatafunhos detetados 🪰: envio o especialista em hieróglifos, que cobra um pouco mais.'],
    'Ton stylo a fait du roller sur la feuille 🛼 : lecture renforcée, tarif spécial gribouillis.':['Your pen went rollerskating across the page 🛼: enhanced reading, special scribble rate.', 'Tu bolígrafo se ha ido de patines por la hoja 🛼: lectura reforzada, tarifa especial garabatos.', 'Dein Stift ist über das Blatt Rollschuh gefahren 🛼: verstärktes Lesen, Sondertarif für Gekritzel.', 'La tua penna ha fatto i pattini sul foglio 🛼: lettura potenziata, tariffa speciale scarabocchi.', 'A tua caneta andou de patins pela folha 🛼: leitura reforçada, tarifa especial rabiscos.'],
    'Pattes de mouche détectées 🪰 : j’envoie le spécialiste des hiéroglyphes.':['Scrawl detected 🪰: I’m sending the hieroglyphics specialist.', 'Garabatos detectados 🪰: envío al especialista en jeroglíficos.', 'Gekritzel entdeckt 🪰: Ich schicke den Hieroglyphen-Spezialisten.', 'Zampe di gallina rilevate 🪰: mando lo specialista dei geroglifici.', 'Gatafunhos detetados 🪰: envio o especialista em hieróglifos.'],
    'Ton stylo a fait du roller sur la feuille 🛼 : je sors ma plus grosse loupe 🔍.':['Your pen went rollerskating across the page 🛼: I’m getting out my biggest magnifying glass 🔍.', 'Tu bolígrafo se ha ido de patines por la hoja 🛼: saco mi lupa más grande 🔍.', 'Dein Stift ist über das Blatt Rollschuh gefahren 🛼: Ich hole meine größte Lupe 🔍.', 'La tua penna ha fatto i pattini sul foglio 🛼: tiro fuori la mia lente più grande 🔍.', 'A tua caneta andou de patins pela folha 🛼: vou buscar a minha maior lupa 🔍.'],
    'Cette écriture mérite un expert : il arrive avec ses lunettes de déchiffreur 🧐.':['This handwriting deserves an expert: here he comes with his decoding glasses 🧐.', 'Esta letra merece un experto: ya llega con sus gafas de descifrador 🧐.', 'Diese Schrift verdient einen Experten: Er kommt mit seiner Entzifferer-Brille 🧐.', 'Questa scrittura merita un esperto: arriva con i suoi occhiali da decifratore 🧐.', 'Esta letra merece um especialista: aí vem ele com os seus óculos de decifrador 🧐.'],
    'Lecture de la page {0} sur {1}… (jusqu’à une minute par page)':['Reading page {0} of {1}… (up to a minute per page)', 'Leyendo la página {0} de {1}… (hasta un minuto por página)', 'Seite {0} von {1} wird gelesen … (bis zu einer Minute pro Seite)', 'Lettura della pagina {0} su {1}… (fino a un minuto per pagina)', 'A ler a página {0} de {1}… (até um minuto por página)'],
    'Lecture des pages {0} à {1} sur {2}… (jusqu’à une minute par lot)':['Reading pages {0} to {1} of {2}… (up to a minute per batch)', 'Leyendo las páginas {0} a {1} de {2}… (hasta un minuto por tanda)', 'Seiten {0} bis {1} von {2} werden gelesen … (bis zu einer Minute pro Durchgang)', 'Lettura delle pagine da {0} a {1} su {2}… (fino a un minuto per gruppo)', 'A ler as páginas {0} a {1} de {2}… (até um minuto por lote)'],
    'Le serveur du jeu ne répond pas : vérifie ta connexion, et ouvre le jeu depuis ami-des-mots.fr.':['The game’s server isn’t answering: check your connection, and open the game from ami-des-mots.fr.', 'El servidor del juego no responde: comprueba tu conexión y abre el juego desde ami-des-mots.fr.', 'Der Server des Spiels antwortet nicht: Prüfe deine Verbindung und öffne das Spiel über ami-des-mots.fr.', 'Il server del gioco non risponde: controlla la connessione e apri il gioco da ami-des-mots.fr.', 'O servidor do jogo não responde: verifica a ligação e abre o jogo a partir de ami-des-mots.fr.'],
    'Une photo est trop lourde pour le serveur : retire-la et reprends-la.':['A photo is too heavy for the server: remove it and take it again.', 'Una foto pesa demasiado para el servidor: quítala y vuelve a hacerla.', 'Ein Foto ist zu groß für den Server: Entferne es und nimm es neu auf.', 'Una foto è troppo pesante per il server: toglila e rifalla.', 'Uma foto é demasiado pesada para o servidor: retira-a e tira-a de novo.'],
    'code {0}':['code {0}', 'código {0}', 'Code {0}', 'codice {0}', 'código {0}'],
    'Les pages {0} à {1} n’ont pas pu être lues : retire les pages déjà recopiées et relance pour la suite.':['Pages {0} to {1} could not be read: remove the pages already copied and start again for the rest.', 'Las páginas {0} a {1} no se han podido leer: quita las páginas ya copiadas y vuelve a lanzar la lectura del resto.', 'Die Seiten {0} bis {1} konnten nicht gelesen werden: Entferne die schon abgeschriebenen Seiten und starte für den Rest neu.', 'Le pagine da {0} a {1} non si sono potute leggere: togli le pagine già ricopiate e rilancia per il resto.', 'As páginas {0} a {1} não puderam ser lidas: retira as páginas já copiadas e volta a lançar para o resto.'],
    'Pages illisibles : {0}. Reprends-les bien droites, nettes et éclairées.':['Unreadable pages: {0}. Take them again straight, sharp and well lit.', 'Páginas ilegibles: {0}. Vuelve a hacerlas rectas, nítidas y bien iluminadas.', 'Unlesbare Seiten: {0}. Nimm sie gerade, scharf und gut beleuchtet neu auf.', 'Pagine illeggibili: {0}. Rifalle dritte, nitide e ben illuminate.', 'Páginas ilegíveis: {0}. Tira-as de novo direitas, nítidas e bem iluminadas.'],
    'La lecture des photos n’est pas disponible pour l’instant. Réessaie plus tard.':['Reading the photos is not available right now. Try again later.', 'La lectura de las fotos no está disponible por ahora. Inténtalo más tarde.', 'Das Lesen der Fotos ist gerade nicht verfügbar. Versuche es später noch einmal.', 'La lettura delle foto non è disponibile per ora. Riprova più tardi.', 'A leitura das fotos não está disponível de momento. Tenta mais tarde.'],
    'Trop de demandes d’un coup : attends une minute.':['Too many requests at once: wait a minute.', 'Demasiadas solicitudes a la vez: espera un minuto.', 'Zu viele Anfragen auf einmal: Warte eine Minute.', 'Troppe richieste insieme: aspetta un minuto.', 'Demasiados pedidos de uma vez: espera um minuto.'],
    'Il faut un titre et au moins quelques phrases, deux fiches ou une photo.':['A title and at least a few sentences, two cards or one photo are needed.', 'Hace falta un título y al menos unas frases, dos fichas o una foto.', 'Es braucht einen Titel und mindestens ein paar Sätze, zwei Karten oder ein Foto.', 'Servono un titolo e almeno qualche frase, due schede o una foto.', 'É preciso um título e pelo menos algumas frases, duas fichas ou uma foto.'],
    'Fermer':['Close', 'Cerrar', 'Schließen', 'Chiudi', 'Fechar'],
    'Ta leçon n’a que des photos : utilise « ✨ Questions variées par l’IA », ou recopie d’abord le texte des photos dans la leçon.':['Your lesson only has photos: use “✨ Varied questions by the AI”, or first copy the text from the photos into the lesson.', 'Tu lección solo tiene fotos: usa «✨ Preguntas variadas por la IA» o copia primero el texto de las fotos en la lección.', 'Deine Lektion hat nur Fotos: Nutze „✨ Abwechslungsreiche Fragen von der KI“ oder schreibe zuerst den Text der Fotos in die Lektion ab.', 'La tua lezione ha solo foto: usa «✨ Domande varie dall’IA», oppure copia prima il testo delle foto nella lezione.', 'A tua lição só tem fotos: usa «✨ Perguntas variadas pela IA» ou copia primeiro o texto das fotos para a lição.']
  });

  // v10.60 : PHOTOS DE LA LEÇON. Gardées dans l'appareil (IndexedDB, à part de la sauvegarde du jeu, trop lourde pour elle),
  // réduites à 1 600 px en JPEG (ou PDF de 4 Mo). Sans IndexedDB (navigateur ancien, tests) : gardées en mémoire le temps de la visite.
  const MAX_PHOTOS = 8;
  const PHOTOS = (() => { const mem = {}; let base = null;
    const ouvrir = () => base || (base = new Promise(ok => { try{ if(!window.indexedDB) return ok(null); const r = indexedDB.open('ami-cahier-photos', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('photos'); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); }catch(e){ ok(null); } }));
    async function lire(id){ const d = await ouvrir(); if(!d) return (mem[id] || []).slice();
      return new Promise(ok => { try{ const q = d.transaction('photos').objectStore('photos').get(id); q.onsuccess = () => ok(Array.isArray(q.result) ? q.result : []); q.onerror = () => ok([]); }catch(e){ ok([]); } }); }
    async function ecrire(id, l){ const d = await ouvrir(); if(!d){ if(l.length) mem[id] = l.slice(); else delete mem[id]; return true; }
      return new Promise(ok => { try{ const t = d.transaction('photos', 'readwrite'), st = t.objectStore('photos'); if(l.length) st.put(l, id); else st.delete(id);
        t.oncomplete = () => ok(true); t.onerror = () => ok(false); }catch(e){ ok(false); } }); }
    return { lire, ecrire }; })();
  let photos = [], photosPour = null;   // pages de la leçon en cours d'écriture

  // ───── Données (dans la sauvegarde du jeu) ─────
  const MAX_LECONS = 200, MAX_TEXTE = 12000, MAX_CONTROLES = 30;
  function cahier(){ const j = api().J(); const c = j.cahier && typeof j.cahier === 'object' ? j.cahier : {};
    c.lecons = Array.isArray(c.lecons) ? c.lecons.filter(l => l && typeof l.id === 'string') : []; c.controles = Array.isArray(c.controles) ? c.controles.filter(x => x && Array.isArray(x.liste)) : [];
    j.cahier = c; return c; }
  const nouvelId = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const matieres = () => { const Ms = window.MATIERES, l = []; for(const m of (Ms && Ms.LISTE) || []) if(m.chapitres && m.chapitres.length) l.push([m.id, (m.ic ? m.ic + ' ' : '') + Ms.nom(m)]); l.push(['autre', tx('Autre matière')]); return l; };
  const nomMatiere = id => (matieres().find(x => x[0] === id) || [id, id])[1];
  function lireFiches(s){ return String(s || '').split('\n').map(l => l.split(/\s+=\s+|=/)).filter(p => p.length >= 2).map(p => [p[0].trim(), p.slice(1).join('=').trim()]).filter(p => p[0] && p[1]).slice(0, 100); }

  // ───── Questions sans IA ─────
  const melanger = l => { for(let i = l.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const NB = /(?<![\p{L}\p{N}])\d{1,4}(?:[.,]\d+)?(?![\p{L}\p{N}])/gu, PROPRE = /(?<=[\s’'(«-])[A-ZÀ-ÖØ-Þ][\p{L}’'-]{2,}/gu, LONG = /(?<![\p{L}’'])[\p{Ll}][\p{L}’'-]{7,}/gu;
  const MOTS_VIDES = /^(cependant|pourtant|beaucoup|toujours|plusieurs|également|ensemble|notamment|lorsqu’il|lorsqu’elle|nouvelle|nouveaux|quelques|recopier|compléter|légender|souligner|expliquer|présenter|permettent|permettre|correspondant|correspondent)$/i;
  // v10.64 : les consignes du professeur recopiées avec la leçon (« À FAIRE : recopier en dessous… », « à coller », « je vous remets… »)
  // ne sont pas des connaissances : elles ne donnent jamais de question. Une phrase qui annonce une liste (finit par « : ») non plus.
  const CONSIGNE = /(?<![\p{L}])(à faire|a faire|à coller|a coller|à recopier|recopie[rz]?|légende[rz]?|colorie[rz]?|collez|coller|je vous|vous remets|remets ici|bien le lire|ci-dessous|ci dessous|en dessous|exercice|consigne|devoirs? pour|à rendre|page \d+)(?![\p{L}])/iu;
  // v10.68 : une ligne ÉCRITE TOUT EN MAJUSCULES est remise en minuscules (les sigles déjà vus ailleurs dans la leçon, comme CPA, restent en capitales) ;
  // sinon chaque mot passait pour un nom propre et le contrôle devenait un exercice de capitales.
  function adoucir(t){ const lignes = String(t || '').replace(/\r/g, '').split('\n'), crie = l => { const m = l.match(/\p{L}/gu) || []; return m.length >= 12 && m.filter(c => c === c.toUpperCase() && c !== c.toLowerCase()).length / m.length > 0.85; };
    const sigles = new Set(lignes.filter(l => !crie(l)).flatMap(l => l.match(/(?<![\p{L}])[A-ZÀ-ÖØ-Þ]{2,6}(?![\p{L}])/gu) || []));
    return lignes.map(l => { if(!crie(l)) return l; const b = l.toLowerCase().replace(/[\p{L}][\p{L}’'-]*/gu, w => sigles.has(w.toUpperCase()) ? w.toUpperCase() : w); return b.replace(/\p{L}/u, c => c.toUpperCase()); }).join('\n'); }
  // Début de phrase : rien avant sur la ligne (hors puces, tirets, ②, « 1. »…) ou juste après un point.
  const debut = (s, i) => { const av = s.slice(0, i).split('\n').pop().replace(/[\s\-–—•·*«“"'(\[\d\u2460-\u24FF\u2776-\u2793.)\]]+$/u, ''); return !av || /[.!?:;]$/.test(av); };
  // Un nombre qui renvoie à une étape, une page, une figure… (« à l’étape 3 ») n’est pas une connaissance : pas de trou dessus.
  const REPERE = /(?:étapes?|etapes?|partie|chapitre|page|p\.|figure|fig\.|doc(?:ument)?|exercice|question|n°|paragraphe|schéma|schema|point|case|ligne|tableau|annexe|activité|séance|numéro)\s*$/i;
  const nombres = s => [...s.matchAll(NB)].filter(m => !REPERE.test(s.slice(0, m.index)) && !/^\s*[(]?$/.test(s.slice(0, m.index).split('\n').pop())).map(m => m[0]);
  const propres = s => [...s.matchAll(PROPRE)].filter(m => !debut(s, m.index)).map(m => m[0]);
  function phrases(t){ return adoucir(t).split(/\n+|(?<=[.!?;])\s+/).map(s => s.trim()).filter(s => s.length >= 25 && s.length <= 320 && !CONSIGNE.test(s) && !/:\s*$/.test(s)); }
  function candidats(texte){ const c = { nb:new Set(), propre:new Set(), long:new Set() }; texte = adoucir(texte);
    for(const x of nombres(texte)) c.nb.add(x); for(const x of propres(texte)) c.propre.add(x); for(const m of texte.matchAll(LONG)) if(!MOTS_VIDES.test(m[0])) c.long.add(m[0]);
    return c; }
  function variantesNombre(x){ const n = parseFloat(String(x).replace(',', '.')), entier = /^\d+$/.test(x), r = [];
    if(!isFinite(n)) return r; const pas = entier && x.length === 4 ? [1, 10, -10, 100, -1, 5] : entier ? [1, -1, 2, 10, -2] : [0.5, -0.5, 1, -1];
    for(const p of pas){ const v = n + p; if(v >= 0) r.push(entier ? String(v) : String(Math.round(v * 100) / 100).replace('.', String(x).includes(',') ? ',' : '.')); } return r; }
  function trous(lecon, mid){ const t = String(lecon.texte || ''), c = candidats(t), out = [];
    phrases(t).forEach((ph, i) => {
      const essais = [['nb', nombres(ph)], ['propre', propres(ph)], ['long', [...ph.matchAll(LONG)].map(m => m[0]).filter(w => !MOTS_VIDES.test(w))]];
      for(const [k, l] of essais){ if(!l.length) continue;
        const bon = k === 'long' ? l.sort((a, b) => b.length - a.length)[0] : l[0];
        let faux = melanger([...c[k]].filter(x => x !== bon && x.toLowerCase() !== bon.toLowerCase() && forme(x) === forme(bon)));
        if(k === 'nb') faux = faux.concat(melanger(variantesNombre(bon)));
        faux = [...new Set(faux)].filter(x => x !== bon).slice(0, 3); if(faux.length < 3) continue;
        const trou = ph.replace(bon, '_____');
        out.push(q(mid, 'cahier:' + lecon.id + ':t' + i, '📒 ' + lecon.titre, tx('Complète : « {0} »', trou), bon, faux, tx('Ta leçon : « {0} »', ph)));
        break; }
    }); return out; }
  // v10.68 : les mauvaises réponses d’une fiche ressemblent à la bonne. Une réponse longue (une définition) n’est confrontée qu’à d’autres
  // réponses de fiches, les plus proches en longueur ; jamais à un mot isolé pris dans la leçon (« produisent » face à une définition).
  const nbMots = x => String(x).trim().split(/\s+/).length;
  // Même nature : un sigle face à des sigles (CPA, PRR), un nom face à des noms (Pasteur), une année face à des années, un mot face à des mots.
  const forme = x => { x = String(x).trim(); if(/^\d{4}$/.test(x) && +x >= 1000 && +x <= 2100) return 'annee'; if(/^\d/.test(x)) return 'nombre';
    if(/^[A-ZÀ-ÖØ-Þ0-9]{2,6}$/.test(x)) return 'sigle'; if(/^[A-ZÀ-ÖØ-Þ]/.test(x) && nbMots(x) === 1) return 'nom'; return nbMots(x) > 3 ? 'phrase' : 'mot'; };
  const famille = x => /^(annee|nombre)$/.test(forme(x)) ? 'num' : forme(x);
  function fiches(lecon, mid, autres, reponses){ const f = Array.isArray(lecon.fiches) ? lecon.fiches : [], out = [];
    f.forEach(([qq, r], i) => { const long = nbMots(r) > 3 || String(r).length > 30, rep = (reponses || []).filter(x => x !== r);
      const pool = long ? rep.filter(x => nbMots(x) > 2).sort((a, b) => Math.abs(a.length - r.length) - Math.abs(b.length - r.length)).slice(0, 6)
        : (l => { const meme = l.filter(x => forme(x) === forme(r)); return meme.length >= 3 ? meme : l.filter(x => famille(x) === famille(r)); })([...new Set(rep.filter(x => nbMots(x) <= 3).concat(autres))].filter(x => x !== r));
      const faux = [...new Set(melanger(pool))].filter(x => x.toLowerCase() !== String(r).toLowerCase()).slice(0, 3); if(faux.length < 3) return;
      out.push(q(mid, 'cahier:' + lecon.id + ':f' + i, '📒 ' + lecon.titre, qq, r, faux, tx('Ta fiche : {0} = {1}', qq, r))); }); return out; }
  function q(mid, id, consigne, enonce, bon, faux, regle){
    return { id, chap:'cahier', matiere:mid === 'autre' ? 'cahier' : mid, lang:api().base().ui || 'fr', consigne, enonce, bon, faux:faux.map(f => ({ en:String(f), vanne:'' })), regle }; }
  function questionsLocales(lecons, mid){ const reponses = lecons.flatMap(l => (l.fiches || []).map(x => x[1])), mots = lecons.flatMap(l => { const c = candidats(l.texte || ''); return [...c.long, ...c.propre]; });
    return lecons.flatMap(l => fiches(l, mid, mots, reponses).concat(trous(l, mid))); }
  function questionsAppli(mid, chaps, n){ const MT = window.MATIERES, niv = api().etatMatieres().niveau, l = [];
    if(!MT || !MT.trouver(mid) || !chaps.length) return l; const par = Math.ceil(n / chaps.length);
    chaps.forEach((cid, k) => l.push(...MT.serie(mid, cid, niv, par, Math.floor(Math.random() * 1e9) + k, 'taquin'))); return l; }
  // Mélange équilibré : on alterne les sources (fiches et trous de chaque leçon, puis l'appli) pour ne pas tout prendre au même endroit.
  function assembler(sources, n){ const s = sources.map(x => melanger(x.slice())).filter(x => x.length), out = [], vus = new Set();
    while(out.length < n && s.some(x => x.length)) for(const x of s){ const e = x.shift(); if(e && !vus.has(e.enonce)){ vus.add(e.enonce); out.push(e); } if(out.length >= n) break; }
    return out; }

  // ───── Écrans ─────
  function ecran(msg){
    const A = api(), esc = A.esc, c = cahier();
    const lig = c.lecons.slice().reverse().map(l => '<li class="cahier-ligne"><button class="chap" data-a="cahier-edit" data-v="' + esc(l.id) + '"><span>' + esc(l.titre) + '</span><em>' + esc(nomMatiere(l.matiere)) + (l.photos ? ' · 📷 ' + esc(tx('{0} page(s)', l.photos)) : '') + '</em></button></li>').join('');
    const ctl = c.controles.slice().reverse().map(x => '<li class="cahier-ligne"><button class="chap" data-a="cahier-refaire" data-v="' + esc(x.id) + '"><span>▶ ' + esc(x.titre) + '</span><em>' + esc(tx('{0} questions', x.liste.length)) + (x.note != null ? ' · ' + esc(String(x.note).replace('.', ',')) + '/20' : '') + '</em></button>' +
      '<button class="moyen" data-a="cahier-suppr-controle" data-v="' + esc(x.id) + '" aria-label="' + esc(tx('🗑️ Supprimer')) + '">🗑️</button></li>').join('');
    A.poser(A.barre('matieres') + '<main class="coin-anglais cahier-ecran"><h2>' + esc(tx('📒 Mon cahier de leçons')) + '</h2>' +
      '<p class="pieges-intro">' + esc(tx('Tape ou colle tes leçons. Elles restent dans cet appareil.')) + '</p>' + (msg ? '<p class="petit" role="status">' + esc(msg) + '</p>' : '') +
      '<div class="actions serrees"><button class="moyen plein" data-a="cahier-edit" data-v="">' + esc(tx('➕ Ajouter une leçon')) + '</button><button class="moyen" data-a="cahier-construire">' + esc(tx('📝 Construire mon contrôle')) + '</button></div>' +
      '<section class="domaine"><h3>' + esc(tx('Mes leçons')) + '</h3>' + (lig ? '<ul class="liste-chap cahier-lecons">' + lig + '</ul>' : '<p class="petit">' + esc(tx('Aucune leçon pour l’instant.')) + '</p>') + '</section>' +
      (ctl ? '<section class="domaine"><h3>' + esc(tx('Mes contrôles enregistrés')) + '</h3><ul class="liste-chap cahier-controles">' + ctl + '</ul></section>' : '') + '</main>');
  }
  function edition(id){
    const A = api(), esc = A.esc, c = cahier(), l = c.lecons.find(x => x.id === id) || { id:'', matiere:A.etatMatieres().derniere || 'autre', titre:'', texte:'', fiches:[] };
    const opts = matieres().map(([v, n]) => '<option value="' + esc(v) + '"' + (v === l.matiere ? ' selected' : '') + '>' + esc(n) + '</option>').join('');
    A.poser(A.barre('cahier') + '<main class="coin-anglais cahier-ecran"><h2>' + esc(l.id ? l.titre : tx('➕ Ajouter une leçon')) + '</h2>' +
      '<p><label>' + esc(tx('Matière')) + ' <select id="cahier-matiere">' + opts + '</select></label></p>' +
      '<p><label>' + esc(tx('Titre de la leçon')) + '<input id="cahier-titre" maxlength="120" value="' + esc(l.titre) + '"></label></p>' +
      '<section class="domaine cahier-photos"><h3>' + esc(tx('📷 Photos de la leçon')) + '</h3><p class="petit">' + esc(tx('Prends chaque page en photo, une par une, ou choisis plusieurs photos d’un coup (8 au plus). Elles restent dans cet appareil, avec ta leçon.')) + '</p>' +
        '<div class="actions serrees"><label class="moyen plein bouton-fichier">' + esc(tx('📷 Prendre une photo')) + '<input id="cahier-photo-cam" type="file" accept="image/*" capture="environment"></label>' +
        '<label class="moyen bouton-fichier">' + esc(tx('🖼️ Choisir des photos')) + '<input id="cahier-photo-choix" type="file" accept="image/*,application/pdf" multiple></label></div>' +
        '<div id="cahier-photos-liste" class="cahier-photos-liste"></div><p id="cahier-photos-etat" class="petit" role="status" aria-live="polite"></p><div id="cahier-photos-ia"></div></section>' +
      '<p><label>' + esc(tx('Texte de la leçon (tapé ou collé)')) + '<textarea id="cahier-texte" rows="12" maxlength="' + MAX_TEXTE + '">' + esc(l.texte) + '</textarea></label></p>' +
      '<p><label>' + esc(tx('Mes fiches : une par ligne, sous la forme « question = réponse »')) + '<textarea id="cahier-fiches" rows="5" maxlength="6000">' + esc((l.fiches || []).map(f => f[0] + ' = ' + f[1]).join('\n')) + '</textarea></label></p>' +
      '<p id="cahier-erreur" class="petit" role="alert"></p>' +
      '<div class="actions serrees"><button class="moyen plein" data-a="cahier-enregistrer" data-v="' + esc(l.id) + '">' + esc(tx('💾 Enregistrer')) + '</button>' +
      (l.id ? '<button class="moyen" data-a="cahier-suppr" data-v="' + esc(l.id) + '">' + esc(tx('🗑️ Supprimer')) + '</button>' : '') + '</div></main>');
    if(photosPour !== (l.id || '')){ photos = []; photosPour = l.id || ''; if(l.id) PHOTOS.lire(l.id).then(p => { if(photosPour === l.id){ photos = p; montrerPhotos(); } }); }
    for(const i of ['cahier-photo-cam', 'cahier-photo-choix']){ const e = document.getElementById(i); if(e) e.addEventListener('change', () => { ajouterPhotos(Array.from(e.files || [])).then(() => { e.value = ''; }); }); }   // v10.61 : on ne vide le champ qu'une fois la photo lue (fichier temporaire sur téléphone)
    montrerPhotos();
  }
  function montrerPhotos(){
    const A = api(), esc = A.esc, z = document.getElementById('cahier-photos-liste'), ia = document.getElementById('cahier-photos-ia'); if(!z) return;
    z.innerHTML = photos.map((p, i) => '<figure class="cahier-photo">' + (p.type === 'application/pdf' ? '<span class="cahier-pdf" aria-hidden="true">📄</span>'
      : '<button class="cahier-photo-voir" data-a="cahier-photo-voir" data-v="' + i + '"><img src="data:' + esc(p.type) + ';base64,' + p.data + '" alt="' + esc(tx('Page {0}', i + 1)) + '"></button>') +
      '<figcaption>' + esc(tx('Page {0}', i + 1)) + ' <button class="petit-bouton" data-a="cahier-photo-suppr" data-v="' + i + '" aria-label="' + esc(tx('Retirer la page {0}', i + 1)) + '">✕</button></figcaption></figure>').join('');
    if(!ia) return; if(!photos.length){ ia.innerHTML = ''; return; }
    const serveur = !!M.serveur('lecon-photo.php'), accord = !!(window.AMI_ACCORD && AMI_ACCORD.ok()), plumes = !!(A.plumesActives && A.plumesActives()), cout = plumes ? ' (' + (1 + photos.length) + ' 🪶)' : '', coutFort = plumes ? ' (' + (1 + 2 * photos.length) + ' 🪶)' : '';
    ia.innerHTML = !serveur ? '<p class="petit">' + esc(tx('La lecture des photos par l’IA sera disponible quand le jeu sera relié à son serveur. Tes photos restent gardées avec ta leçon.')) + '</p>'
      : !accord ? '<p class="petit">' + esc(tx('La lecture des photos par l’IA doit d’abord être autorisée par un parent (Espace parents, aide aux devoirs). Tes photos restent quand même gardées avec ta leçon.')) + '</p>'
      : '<div class="actions serrees"><button class="moyen" data-a="cahier-photos-lire">' + esc(tx('✨ Recopier le texte des photos (IA)')) + esc(cout) + '</button>' +
        '<button class="moyen" data-a="cahier-photos-lire" data-v="fort">' + esc(tx('🔍 Écriture difficile : lecture renforcée')) + esc(coutFort) + '</button></div>' +
        '<p class="petit">' + esc(tx('La lecture renforcée utilise une IA plus forte pour les écritures difficiles (pattes de mouche, abréviations, pages chargées) ; elle est plus lente' + (plumes ? ' et coûte une plume de plus par page.' : '.'))) + '</p><p id="cahier-photos-vanne" class="petit cahier-vanne" role="status"></p><p class="petit">🤖 ' + esc(tx('Les photos partent au serveur du jeu puis à l’IA (Anthropic), qui recopie le texte et propose des fiches. Rien n’est gardé. L’IA peut se tromper : relis avant d’enregistrer.')) + '</p>';
  }
  async function ajouterPhotos(liste){
    const etat = document.getElementById('cahier-photos-etat'), l = Array.from(liste || []); if(etat) etat.textContent = '';
    for(const f of l){ if(photos.length >= MAX_PHOTOS){ if(etat) etat.textContent = tx('8 photos au plus par leçon.'); break; }
      try{ photos.push(await M.devoirs.convertir(f, { max:2400 })); if(etat) etat.textContent = ''; }catch(e){ if(etat) etat.textContent = M.devoirs.convertir.message ? M.devoirs.convertir.message(e) : tx('Cette photo n’a pas pu être ajoutée (photo ou PDF de 4 Mo au plus).'); } }
    montrerPhotos();
  }
  function voirPhoto(i){ const p = photos[+i]; if(!p || p.type === 'application/pdf') return; const esc = api().esc, old = document.getElementById('cahier-photo-grande'); if(old) old.remove();
    document.body.insertAdjacentHTML('beforeend', '<div id="cahier-photo-grande" class="cahier-photo-grande" role="dialog" aria-modal="true" aria-label="' + esc(tx('Page {0}', +i + 1)) + '"><img src="data:' + esc(p.type) + ';base64,' + p.data + '" alt="' + esc(tx('Page {0}', +i + 1)) + '"><button class="moyen plein" data-a="cahier-photo-fermer">' + esc(tx('Fermer')) + '</button></div>');
    const b = document.querySelector('[data-a="cahier-photo-fermer"]'); if(b) b.focus(); }
  // v10.62 : les pages partent par lots de 2 (une leçon de 8 pages = 4 envois l'un après l'autre) : chaque réponse de l'IA reste
  // courte et rapide (8 pages d'un coup dépassaient la longueur de réponse permise). Le texte s'ajoute au fur et à mesure ;
  // si un lot échoue, ce qui a déjà été recopié est gardé et le message dit quelles pages restent, avec la raison.
  const LOT_PHOTOS = 2;
  // v10.65 : une page de cahier manuscrite est envoyée en 3 bandes horizontales qui se chevauchent (haut, milieu, bas) :
  // l'IA voit chaque morceau de l'écriture deux fois plus grand qu'avec la page entière, et lit beaucoup mieux.
  // Une page à la fois dans ce cas. Si le découpage est impossible (PDF, page en largeur, navigateur sans canvas), la page part entière.
  const BANDES = [[0, .38], [.31, .69], [.62, 1]];
  async function bandes(p){
    if(!p || p.type === 'application/pdf' || typeof document === 'undefined') return null;
    // (jsdom, l'environnement des tests, n'a pas de canvas : on ne tente même pas.)
    if(bandes.ok === undefined){ try{ const c = /jsdom/i.test((window.navigator || {}).userAgent || '') ? null : document.createElement('canvas'); if(!c) throw new Error('pas de canvas'); bandes.ok = !!(c.getContext && c.getContext('2d') && c.toDataURL); }catch(e){ bandes.ok = false; } }
    if(!bandes.ok) return null;
    try{
      const img = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = 'data:' + p.type + ';base64,' + p.data; setTimeout(() => ko(new Error('delai')), 8000); });
      const L = img.naturalWidth || img.width, H = img.naturalHeight || img.height; if(!L || !H || H < L * 1.15) return null;
      const out = [];
      for(const [a, b] of BANDES){ const y = Math.round(H * a), h = Math.round(H * (b - a)), k = Math.min(1, 1568 / Math.max(L, h)), c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(L * k)); c.height = Math.max(1, Math.round(h * k)); const g = c.getContext && c.getContext('2d'); if(!g) return null;
        g.drawImage(img, 0, y, L, h, 0, 0, c.width, c.height); const d = (c.toDataURL('image/jpeg', .9).split(',')[1] || ''); if(d.length < 200) return null; out.push({ type:'image/jpeg', data:d }); }
      return out;
    }catch(e){ return null; }
  }
  function raisonEchec(r){
    return r.statut === 402 ? tx('Plus de plumes magiques : demande à un adulte (écran ✨ Plus).')
      : r.statut === 429 && r.d && r.d.erreur === 'quota_fort' ? tx('Lecture renforcée : limite du jour atteinte. Utilise la lecture normale, ou réessaie demain.')
      : r.statut === 429 && r.d && r.d.erreur === 'quota' ? tx('Limite du jour atteinte pour la lecture des photos : réessaie demain.')
      : r.statut === 429 ? tx('Trop de demandes d’un coup : attends une minute.')
      : r.statut === 403 && r.d && r.d.erreur === 'accord_parent' ? tx('La lecture des photos par l’IA doit d’abord être autorisée par un parent (Espace parents, aide aux devoirs). Tes photos restent quand même gardées avec ta leçon.')
      : r.statut === 0 ? tx('Le serveur du jeu ne répond pas : vérifie ta connexion, et ouvre le jeu depuis ami-des-mots.fr.')
      : r.statut === 413 || (r.d && r.d.erreur === 'fichier') ? tx('Une photo est trop lourde pour le serveur : retire-la et reprends-la.')
      : tx('La lecture des photos n’est pas disponible pour l’instant. Réessaie plus tard.') + ' (' + tx('code {0}', r.statut) + (r.d && r.d.erreur ? ' · ' + r.d.erreur : '') + (r.d && r.d.detail ? ' · ' + String(r.d.detail).slice(0, 80) : '') + ')';
  }
  // v10.66 : lecture renforcée, au choix de l'élève (IA plus forte, plus chère) ; Plumo taquine l'ÉCRITURE, jamais l'élève.
  const VANNES_FORT = { plumes:['Tu écris tellement en pattes de mouche que je dois appeler l’expert… et l’expert, il coûte plus cher 🪰😄', 'Pattes de mouche détectées 🪰 : j’envoie le spécialiste des hiéroglyphes, il facture un peu plus.', 'Ton stylo a fait du roller sur la feuille 🛼 : lecture renforcée, tarif spécial gribouillis.'],
    sans:['Pattes de mouche détectées 🪰 : j’envoie le spécialiste des hiéroglyphes.', 'Ton stylo a fait du roller sur la feuille 🛼 : je sors ma plus grosse loupe 🔍.', 'Cette écriture mérite un expert : il arrive avec ses lunettes de déchiffreur 🧐.'] };
  async function lirePhotos(forte){
    const A = api(), etat = document.getElementById('cahier-photos-etat'), val = i => (document.getElementById(i) || {}).value || '';
    if(!photos.length || !(window.AMI_ACCORD && AMI_ACCORD.ok())) return montrerPhotos();
    const mat = val('cahier-matiere') || 'autre', e = A.etatMatieres(), n = photos.length, liste = photos.slice();
    const textes = [], nf = [], illisibles = []; let titre = '', echec = null, lues = 0;
    if(forte){ const v = document.getElementById('cahier-photos-vanne'), pool = VANNES_FORT[A.plumesActives && A.plumesActives() ? 'plumes' : 'sans']; if(v) v.textContent = '🦉 ' + tx(pool[Math.floor(Math.random() * pool.length)]); }
    for(let i = 0; i < n;){
      const decoupe = await ((window.AMI_CAHIER && AMI_CAHIER.decouper) || bandes)(liste[i]), fin = decoupe ? i + 1 : Math.min(i + LOT_PHOTOS, n), z0 = document.getElementById('cahier-photos-etat') || etat;
      if(z0) z0.textContent = n === 1 ? tx('Lecture des photos en cours… (jusqu’à une minute)') : fin === i + 1 ? tx('Lecture de la page {0} sur {1}… (jusqu’à une minute par page)', i + 1, n) : tx('Lecture des pages {0} à {1} sur {2}… (jusqu’à une minute par lot)', i + 1, fin, n);
      const r = await M.envoyer('lecon-photo.php', Object.assign({ matiere:mat, nom_matiere:nomMatiere(mat), niveau:e.classe || e.niveau, fichiers:decoupe || liste.slice(i, fin),
        bandes:decoupe ? decoupe.length : 1, debut:i + 1, total:n, suite:i > 0, forte:!!forte, langue:A.base().ui || 'fr' }, window.AMI_ACCORD.corps(), A.codePlumes()));
      const debutLot = i; i = fin;
      if(!r.ok || !r.d){ echec = { r, debut:debutLot + 1 }; break; }
      const d = r.d;
      if(!d.lisible){ illisibles.push(debutLot + 1 === fin ? String(fin) : (debutLot + 1) + '-' + fin); continue; }
      lues = fin; if(!titre && d.titre) titre = String(d.titre);
      if(d.texte) textes.push(String(d.texte));
      for(const p of d.fiches || []) if(Array.isArray(p) && p[0] && p[1]) nf.push(String(p[0]).replace(/=/g, '-') + ' = ' + String(p[1]).replace(/=/g, '-'));
      if(d.illisible) illisibles.push(String(d.illisible));
    }
    const z = document.getElementById('cahier-photos-etat'); if(!z) return;
    if(!textes.length){ z.textContent = echec ? raisonEchec(echec.r) : (illisibles.find(x => /\D/.test(x)) || tx('Les photos ne sont pas lisibles. Reprends chaque page bien droite, nette et éclairée.')); return; }
    const t = document.getElementById('cahier-titre'), x = document.getElementById('cahier-texte'), f = document.getElementById('cahier-fiches');
    if(t && !t.value.trim() && titre) t.value = titre.slice(0, 120);
    if(x) x.value = ((x.value.trim() ? x.value.trim() + '\n\n' : '') + textes.join('\n\n')).slice(0, MAX_TEXTE);
    if(f && nf.length) f.value = ((f.value.trim() ? f.value.trim() + '\n' : '') + nf.join('\n')).slice(0, 6000);
    let m = tx('Texte recopié et {0} fiche(s) ajoutée(s) : relis, corrige si besoin, puis enregistre.', nf.length);
    if(echec) m += ' ' + tx('Les pages {0} à {1} n’ont pas pu être lues : retire les pages déjà recopiées et relance pour la suite.', echec.debut, n) + ' ' + raisonEchec(echec.r);
    const pagesIllisibles = illisibles.filter(x => /^[\d-]+$/.test(x)), notes = illisibles.filter(x => !/^[\d-]+$/.test(x));
    if(pagesIllisibles.length) m += ' ' + tx('Pages illisibles : {0}. Reprends-les bien droites, nettes et éclairées.', pagesIllisibles.join(', '));
    if(notes.length) m += ' ' + notes.join(' ');
    z.textContent = m;
  }

  function enregistrer(id){
    const val = i => (document.getElementById(i) || {}).value || '';
    const titre = val('cahier-titre').trim().slice(0, 120), texte = val('cahier-texte').slice(0, MAX_TEXTE), f = lireFiches(val('cahier-fiches')), mat = val('cahier-matiere') || 'autre';
    if(!titre || (phrases(texte).length < 1 && f.length < 2 && !photos.length)){ const e = document.getElementById('cahier-erreur'); if(e) e.textContent = tx('Il faut un titre et au moins quelques phrases, deux fiches ou une photo.'); return; }
    const c = cahier(); let l = c.lecons.find(x => x.id === id);
    if(!l){ if(c.lecons.length >= MAX_LECONS) c.lecons.shift(); l = { id:nouvelId('L') }; c.lecons.push(l); }
    Object.assign(l, { matiere:mat, titre, texte, fiches:f, photos:photos.length, date:new Date().toISOString().slice(0, 10) }); api().garder();
    const p = photos.slice(), lid = l.id; photos = []; photosPour = null; PHOTOS.ecrire(lid, p); ecran();
  }
  function supprimer(liste, id){ const c = cahier(), x = c[liste].find(e => e.id === id); if(!x) return ecran();
    if(typeof confirm === 'function' && !confirm(tx('Supprimer définitivement « {0} » ?', x.titre))) return liste === 'lecons' ? edition(id) : ecran();
    c[liste] = c[liste].filter(e => e.id !== id); if(liste === 'lecons'){ PHOTOS.ecrire(id, []); photos = []; photosPour = null; } api().garder(); ecran(); }

  let brouillon = null;   // dernier contrôle fabriqué (pour « Enregistrer » et « Refaire »)
  function construire(){
    const A = api(), esc = A.esc, c = cahier(), e = A.etatMatieres(), mats = matieres();
    const mid = (brouillon && brouillon.mid) || e.derniere || (c.lecons[0] && c.lecons[0].matiere) || mats[0][0];
    const MT = window.MATIERES, m = MT && MT.trouver(mid), chaps = m ? MT.chapitres(mid, e.niveau).filter(x => !x.theme) : [];
    const lecons = c.lecons.filter(l => l.matiere === mid);
    const opts = mats.map(([v, n]) => '<option value="' + esc(v) + '"' + (v === mid ? ' selected' : '') + '>' + esc(n) + '</option>').join('');
    const serveur = !!M.serveur('controle.php'), accord = !!(window.AMI_ACCORD && AMI_ACCORD.ok());
    A.poser(A.barre('cahier') + '<main class="coin-anglais cahier-ecran"><h2>' + esc(tx('📝 Construire mon contrôle')) + '</h2>' +
      '<p><label>' + esc(tx('Matière')) + ' <select id="ctl-matiere">' + opts + '</select></label></p>' +
      '<fieldset class="cahier-choix"><legend>' + esc(tx('Ce qui est évalué')) + '</legend>' +
        (lecons.length ? '<p><strong>' + esc(tx('Mes leçons')) + '</strong></p>' + lecons.map(l => '<label class="cahier-coche"><input type="checkbox" name="ctl-lecon" value="' + esc(l.id) + '" checked> ' + esc(l.titre) + '</label>').join('') : '<p class="petit">' + esc(tx('Aucune leçon pour l’instant.')) + '</p>') +
        (chaps.length ? '<p><strong>' + esc(tx('Chapitres de l’appli')) + '</strong></p>' + chaps.map(ch => '<label class="cahier-coche"><input type="checkbox" name="ctl-chap" value="' + esc(ch.id) + '"> ' + esc(MT.nomChap(m, ch)) + '</label>').join('') : '') +
      '</fieldset>' +
      '<p><label>' + esc(tx('Nombre de questions')) + ' <select id="ctl-n">' + [5, 10, 15, 20].map(n => '<option' + (n === 10 ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></label> ' +
      '<label>' + esc(tx('Durée')) + ' <select id="ctl-duree"><option value="0">' + esc(tx('sans limite')) + '</option>' + [10, 20, 30, 45, 60].map(n => '<option value="' + n + '">' + esc(tx('{0} min', n)) + '</option>').join('') + '</select></label></p>' +
      '<p id="ctl-erreur" class="petit" role="alert"></p>' +
      '<div class="actions serrees"><button class="moyen plein" data-a="cahier-lancer" data-v="local">' + esc(tx('▶ Fabriquer le contrôle')) + '</button>' +
      (serveur && accord ? '<button class="moyen" data-a="cahier-lancer" data-v="ia">' + esc(tx('✨ Questions variées par l’IA')) + '</button></div><p class="petit">🤖 ' + esc(tx('Le texte des leçons choisies part au serveur du jeu puis à l’IA (Anthropic) pour fabriquer les questions. Rien n’est gardé. L’IA peut se tromper : vérifie avec ta leçon.')) + '</p>'
        : '</div>' + (serveur ? '<p class="petit">' + esc(tx('Les questions par l’IA doivent d’abord être autorisées par un parent (Espace parents, aide aux devoirs).')) + '</p>' : '')) + '</main>');
    const s = document.getElementById('ctl-matiere'); if(s) s.addEventListener('change', () => { brouillon = { mid:s.value }; construire(); });
  }
  function choix(){
    const coches = n => [...document.querySelectorAll('input[name="' + n + '"]:checked')].map(i => i.value), val = i => (document.getElementById(i) || {}).value;
    const c = cahier(), ids = coches('ctl-lecon'); return { mid:val('ctl-matiere') || 'autre', lecons:c.lecons.filter(l => ids.includes(l.id)), chaps:coches('ctl-chap'), n:Math.max(5, Math.min(20, +val('ctl-n') || 10)), duree:Math.max(0, Math.min(60, +val('ctl-duree') || 0)) };
  }
  const erreur = m => { const e = document.getElementById('ctl-erreur'); if(e) e.textContent = m; };
  async function lancer(mode){
    const A = api(), ch = choix(); if(!ch.lecons.length && !ch.chaps.length) return erreur(tx('Choisis au moins une leçon ou un chapitre.'));
    let ia = [], note = '';
    if(mode === 'ia' && ch.lecons.length && window.AMI_ACCORD && AMI_ACCORD.ok() && M.serveur('controle.php')){
      erreur(tx('Plumo prépare les questions…'));
      // v10.60 : les photos des leçons choisies partent aussi (8 au plus) : le contrôle peut se faire sur les pages photographiées.
      const fichiers = []; for(const l of ch.lecons) if(l.photos) for(const p of await PHOTOS.lire(l.id)) if(fichiers.length < MAX_PHOTOS) fichiers.push(p);
      const r = await M.envoyer('controle.php', Object.assign({ fichiers, accord_parent:true, appareil:M.jeton(), matiere:nomMatiere(ch.mid), niveau:A.etatMatieres().niveau, titre:ch.lecons.map(l => l.titre).join(' ; ').slice(0, 120),
        texte:ch.lecons.map(l => l.titre + '\n' + l.texte + '\n' + (l.fiches || []).map(f => f[0] + ' : ' + f[1]).join('\n')).join('\n\n').slice(0, 6000), n:Math.min(15, ch.n), langue:A.base().ui || 'fr' }, A.codePlumes()));
      if(r.ok && r.d && Array.isArray(r.d.questions)) ia = r.d.questions.filter(x => x && x.q && x.bon && Array.isArray(x.faux) && x.faux.length >= 3)
        .map((x, i) => q(ch.mid, 'cahier:ia:' + Date.now().toString(36) + i, '🤖 ' + ch.lecons[0].titre, String(x.q), String(x.bon), x.faux.slice(0, 3).map(String), String(x.regle || '')));
      else note = tx(r.statut === 402 ? 'Plus de plumes magiques : demande à un adulte (écran ✨ Plus).' : 'L’IA ne répond pas pour l’instant : voici un contrôle fabriqué sans IA.');
    }
    const sources = [ia, ...ch.lecons.map(l => questionsLocales([l], ch.mid)), questionsAppli(ch.mid, ch.chaps, ch.n)];
    const liste = assembler(sources, ch.n);
    if(liste.length < 3) return erreur(tx(ch.lecons.some(l => l.photos) ? 'Ta leçon n’a que des photos : utilise « ✨ Questions variées par l’IA », ou recopie d’abord le texte des photos dans la leçon.' : 'Pas assez de matière pour des questions : ajoute des phrases à ta leçon (avec des dates, des nombres, des mots importants) ou des fiches.'));
    brouillon = { mid:ch.mid, liste, duree:ch.duree, titre:ch.lecons.length ? ch.lecons.map(l => l.titre).join(', ').slice(0, 80) : tx('Contrôle du {0}', new Date().toLocaleDateString()), note:null, id:null };
    passer(brouillon, note);
  }
  function passer(ctl, note){
    const A = api(); brouillon = ctl; if(note && A.annonce) try{ A.annonce(note); }catch(e){}
    A.questionsGo(ctl.liste.map(x => Object.assign({}, x)), Object.assign({ titre:tx('📝 Mon contrôle'), retour:'cahier', sansVanne:true, fin:z => fin(ctl, z) }, ctl.duree ? { finA:Date.now() + ctl.duree * 60000 } : {}));
  }
  const virg = n => String(Math.round(n * 10) / 10).replace('.', ',');
  function fin(ctl, z){
    const A = api(), esc = A.esc, n = z.liste.length, err = (z.reponses || []).filter(r => !r.juste), sans = z.liste.slice(z.i), note = Math.round(200 * z.bonnes / Math.max(1, n)) / 10;
    ctl.note = note; const c = cahier(), deja = ctl.id && c.controles.find(x => x.id === ctl.id); if(deja){ deja.note = note; A.garder(); }
    const item = (q, l2) => '<li><p>' + esc(q.enonce) + '</p>' + l2 + '<p>✅ ' + esc(tx('Bonne réponse :')) + ' ' + esc(q.bon) + '</p>' + (q.regle ? '<p class="petit">💡 ' + esc(q.regle) + '</p>' : '') + '</li>';
    A.poser(A.barre('cahier') + '<main class="centre trimestre-fin cahier-fin"><h2>' + esc(tx('📝 Mon contrôle')) + '</h2><p class="gros-score">' + esc(tx('Note : {0}/20', virg(note))) + '</p><p>' + esc(tx('{0} bonnes réponses sur {1}', z.bonnes, n)) + '</p>' +
      (err.length || sans.length ? '<h3>' + esc(tx('Corrigé')) + '</h3><ol class="correction-controle">' + err.map(r => item(r.q, '<p>❌ ' + esc(tx('Ta réponse :')) + ' ' + esc(r.choix) + '</p>')).join('') + sans.map(q => item(q, '<p>⏱️ ' + esc(tx('Pas de réponse (temps écoulé).')) + '</p>')).join('') + '</ol>' : '') +
      '<p id="ctl-statut" class="petit" role="status"></p><div class="actions serrees"><button class="moyen plein" data-a="cahier-refaire" data-v="' + esc(ctl.id || '') + '">' + esc(tx('🔁 Refaire ce contrôle')) + '</button>' +
      (deja ? '' : '<button class="moyen" data-a="cahier-garder">' + esc(tx('💾 Enregistrer ce contrôle')) + '</button>') + '<button class="moyen" data-a="cahier">' + esc(tx('📒 Mon cahier de leçons')) + '</button></div></main>');
  }
  function garderControle(){ if(!brouillon || !brouillon.liste) return ecran(); const c = cahier();
    if(!brouillon.id){ brouillon.id = nouvelId('C'); if(c.controles.length >= MAX_CONTROLES) c.controles.shift();
      c.controles.push({ id:brouillon.id, titre:brouillon.titre, mid:brouillon.mid, duree:brouillon.duree, note:brouillon.note, liste:brouillon.liste.map(x => JSON.parse(JSON.stringify(x))) }); api().garder(); }
    const s = document.getElementById('ctl-statut'); if(s) s.textContent = tx('Contrôle enregistré.');
    const b = document.querySelector('[data-a="cahier-garder"]'); if(b) b.remove(); }
  function refaire(id){ const c = cahier(), x = id ? c.controles.find(e => e.id === id) : brouillon; if(!x) return ecran();
    passer(Object.assign({}, x, { liste:melanger(x.liste.map(q => Object.assign({}, q, { faux:q.faux.map(f => Object.assign({}, f)) }))) })); }

  // ───── Cartes et actions ─────
  const carte = () => M.carte('cahier', '', '📒', api().esc(tx('📒 Mon cahier et mes contrôles')).replace(/^📒 /, ''), api().esc(tx('Range tes leçons, puis construis un contrôle comme ton prof')));
  if(!M.cartes.matiere) M.cartes.matiere = []; if(!M.cartes['matiere-ecran']) M.cartes['matiere-ecran'] = [];
  M.cartes.matiere.push(carte); M.cartes['matiere-ecran'].push(() => '<div class="cartes-anglais">' + carte() + '</div>');
  Object.assign(M.actions, {
    'cahier':() => { photos = []; photosPour = null; return ecran(); }, 'cahier-edit':v => { photosPour = null; return edition(v || ''); }, 'cahier-enregistrer':v => enregistrer(v || ''),
    'cahier-suppr':v => supprimer('lecons', v), 'cahier-suppr-controle':v => supprimer('controles', v),
    'cahier-construire':() => { brouillon = null; construire(); }, 'cahier-lancer':v => lancer(v === 'ia' ? 'ia' : 'local'),
    'cahier-garder':() => garderControle(), 'cahier-refaire':v => refaire(v),
    'cahier-photo-suppr':v => { photos.splice(+v, 1); montrerPhotos(); }, 'cahier-photo-voir':v => voirPhoto(v),
    'cahier-photo-fermer':() => { const g = document.getElementById('cahier-photo-grande'); if(g) g.remove(); }, 'cahier-photos-lire':v => lirePhotos(v === 'fort')
  });
  window.AMI_CAHIER = { decouper:bandes, trous, fiches, questionsLocales, adoucir, lireFiches, phrases, candidats, assembler, cahier, PHOTOS, photos:() => photos };
})();
