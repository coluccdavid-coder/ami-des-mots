// Ami des mots — v10.54 : 📒 MON CARNET DE NOTES (avec la vérification d'un contrôle par l'IA).
// - Carnet : l'élève (ou un parent) note les contrôles rendus en classe : matière, titre, date, note, sur combien, coefficient,
//   trimestre. Moyennes par matière et moyenne générale (pondérées, ramenées sur 20), par trimestre ou sur l'année,
//   et la tendance (dernière note par rapport aux précédentes). Tout reste sur l'appareil.
// - Vérifier une note : photos (ou PDF) du contrôle corrigé → serveur-php/verif-controle.php : l'IA revérifie chaque
//   réponse, estime la note et explique les erreurs. Le professeur reste celui qui note. Accord parental vérifié (v10.52),
//   payé en plumes si elles sont allumées. Les photos ne sont pas gardées.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  M.textes({
    '👪 Espace parents':['👪 Parents’ area', '👪 Espacio de padres', '👪 Elternbereich', '👪 Spazio genitori', '👪 Espaço dos pais'],
    '📒 Mon carnet de notes':['📒 My grade book', '📒 Mi cuaderno de notas', '📒 Mein Notenheft', '📒 Il mio libretto dei voti', '📒 A minha caderneta de notas'],
    'Note tes contrôles, suis tes moyennes, fais vérifier une note par l’IA':['Record your tests, follow your averages, have a grade checked by AI', 'Apunta tus exámenes, sigue tus medias, haz revisar una nota por la IA', 'Trag deine Arbeiten ein, verfolge deine Durchschnitte, lass eine Note von der KI prüfen', 'Annota le tue verifiche, segui le medie, fai controllare un voto dall’IA', 'Regista os teus testes, acompanha as médias, pede à IA para verificar uma nota'],
    'Moyenne générale : {0}/20':['Overall average: {0}/20', 'Media general: {0}/20', 'Gesamtdurchschnitt: {0}/20', 'Media generale: {0}/20', 'Média geral: {0}/20'],
    'Année':['Year', 'Año', 'Jahr', 'Anno', 'Ano'],
    'Trimestre {0}':['Term {0}', 'Trimestre {0}', 'Trimester {0}', 'Trimestre {0}', 'Período {0}'],
    'Aucune note pour l’instant : ajoute ton premier contrôle ci-dessous.':['No grades yet: add your first test below.', 'Todavía no hay notas: añade tu primer examen abajo.', 'Noch keine Noten: Trag unten deine erste Arbeit ein.', 'Ancora nessun voto: aggiungi la tua prima verifica qui sotto.', 'Ainda não há notas: acrescenta o teu primeiro teste abaixo.'],
    'Matière':['Subject', 'Asignatura', 'Fach', 'Materia', 'Disciplina'],
    'Notes':['Grades', 'Notas', 'Noten', 'Voti', 'Notas'],
    'Moyenne':['Average', 'Media', 'Durchschnitt', 'Media', 'Média'],
    '➕ Ajouter une note':['➕ Add a grade', '➕ Añadir una nota', '➕ Note hinzufügen', '➕ Aggiungi un voto', '➕ Acrescentar uma nota'],
    'Titre (facultatif)':['Title (optional)', 'Título (opcional)', 'Titel (freiwillig)', 'Titolo (facoltativo)', 'Título (opcional)'],
    'Date':['Date', 'Fecha', 'Datum', 'Data', 'Data'],
    'Note':['Grade', 'Nota', 'Note', 'Voto', 'Nota'],
    'sur':['out of', 'sobre', 'von', 'su', 'em'],
    'Coefficient':['Weight', 'Coeficiente', 'Gewichtung', 'Coefficiente', 'Coeficiente'],
    'Ajouter':['Add', 'Añadir', 'Hinzufügen', 'Aggiungi', 'Acrescentar'],
    'Note impossible : vérifie la note, le total et le coefficient.':['Invalid grade: check the grade, the total and the weight.', 'Nota imposible: revisa la nota, el total y el coeficiente.', 'Ungültige Note: Prüf Note, Gesamtpunktzahl und Gewichtung.', 'Voto impossibile: controlla il voto, il totale e il coefficiente.', 'Nota impossível: verifica a nota, o total e o coeficiente.'],
    'Supprimer':['Delete', 'Eliminar', 'Löschen', 'Elimina', 'Apagar'],
    '🔍 Vérifier':['🔍 Check', '🔍 Revisar', '🔍 Prüfen', '🔍 Controlla', '🔍 Verificar'],
    '🔍 Faire vérifier une note par l’IA':['🔍 Have a grade checked by AI', '🔍 Hacer revisar una nota por la IA', '🔍 Eine Note von der KI prüfen lassen', '🔍 Fai controllare un voto dall’IA', '🔍 Pedir à IA para verificar uma nota'],
    'Prends en photo le sujet et ta copie corrigée (4 photos ou PDF au plus), bien à plat et nettes. L’IA revérifie chaque réponse, estime la note et t’explique tes erreurs. Le professeur reste celui qui note.':['Take photos of the test and your marked answers (up to 4 photos or PDFs), flat and sharp. The AI rechecks every answer, estimates the grade and explains your mistakes. Your teacher is still the one who grades.', 'Fotografía el enunciado y tu examen corregido (4 fotos o PDF como máximo), planos y nítidos. La IA revisa cada respuesta, estima la nota y te explica tus errores. El profesor sigue siendo quien pone la nota.', 'Fotografiere die Aufgaben und deine korrigierte Arbeit (höchstens 4 Fotos oder PDFs), flach und scharf. Die KI prüft jede Antwort, schätzt die Note und erklärt deine Fehler. Die Note gibt weiterhin die Lehrkraft.', 'Fotografa il testo e la tua verifica corretta (al massimo 4 foto o PDF), ben piatti e nitidi. L’IA ricontrolla ogni risposta, stima il voto e ti spiega gli errori. Il voto resta quello del professore.', 'Fotografa o enunciado e o teu teste corrigido (no máximo 4 fotos ou PDF), bem planos e nítidos. A IA volta a verificar cada resposta, estima a nota e explica os teus erros. Quem dá a nota continua a ser o professor.'],
    'La vérification par l’IA doit d’abord être autorisée par un parent (Espace parents, aide aux devoirs).':['AI checking must first be allowed by a parent (Parents’ area, homework help).', 'La revisión por IA debe autorizarla primero un padre o una madre (Espacio para padres, ayuda con los deberes).', 'Die Prüfung durch die KI muss zuerst ein Elternteil erlauben (Elternbereich, Hausaufgabenhilfe).', 'Il controllo con l’IA deve prima essere autorizzato da un genitore (Spazio genitori, aiuto compiti).', 'A verificação pela IA tem de ser autorizada primeiro pelo encarregado de educação (Espaço dos pais, ajuda nos trabalhos).'],
    'La vérification par l’IA sera disponible quand le jeu sera relié à son serveur.':['AI checking will be available once the game is connected to its server.', 'La revisión por IA estará disponible cuando el juego esté conectado a su servidor.', 'Die Prüfung durch die KI ist verfügbar, sobald das Spiel mit seinem Server verbunden ist.', 'Il controllo con l’IA sarà disponibile quando il gioco sarà collegato al suo server.', 'A verificação pela IA estará disponível quando o jogo estiver ligado ao seu servidor.'],
    'Note donnée par le professeur':['Grade given by the teacher', 'Nota puesta por el profesor', 'Note der Lehrkraft', 'Voto dato dal professore', 'Nota dada pelo professor'],
    'Photos ou PDF du contrôle corrigé':['Photos or PDFs of the marked test', 'Fotos o PDF del examen corregido', 'Fotos oder PDFs der korrigierten Arbeit', 'Foto o PDF della verifica corretta', 'Fotos ou PDF do teste corrigido'],
    'Précisions (facultatif) : barème, question qui te pose problème…':['Details (optional): marking scheme, question you are unsure about…', 'Detalles (opcional): baremo, pregunta que te genera dudas…', 'Hinweise (freiwillig): Bewertungsschema, Frage, bei der du unsicher bist…', 'Precisazioni (facoltative): griglia, domanda che ti crea dubbi…', 'Detalhes (opcional): critérios, pergunta que te levanta dúvidas…'],
    'L’IA a mis trop de temps à répondre : réessaie avec moins de pages à la fois.':['The AI took too long to answer: try again with fewer pages at a time.', 'La IA ha tardado demasiado en responder: vuelve a intentarlo con menos páginas a la vez.', 'Die KI hat zu lange gebraucht: Versuche es mit weniger Seiten auf einmal.', 'L’IA ci ha messo troppo a rispondere: riprova con meno pagine alla volta.', 'A IA demorou demasiado a responder: tenta de novo com menos páginas de cada vez.'],
    'Vérifier la note':['Check the grade', 'Revisar la nota', 'Note prüfen', 'Controlla il voto', 'Verificar a nota'],
    'Ajoute au moins une photo ou un PDF (4 au plus, 4 Mo chacun).':['Add at least one photo or PDF (up to 4, 4 MB each).', 'Añade al menos una foto o un PDF (4 como máximo, 4 MB cada uno).', 'Füge mindestens ein Foto oder PDF hinzu (höchstens 4, je 4 MB).', 'Aggiungi almeno una foto o un PDF (al massimo 4, 4 MB ciascuno).', 'Acrescenta pelo menos uma foto ou um PDF (no máximo 4, 4 MB cada).'],
    'Vérification en cours… (jusqu’à une minute)':['Checking… (up to a minute)', 'Revisando… (hasta un minuto)', 'Wird geprüft… (bis zu einer Minute)', 'Controllo in corso… (fino a un minuto)', 'A verificar… (até um minuto)'],
    'Note estimée par l’IA : {0}/{1}':['Grade estimated by the AI: {0}/{1}', 'Nota estimada por la IA: {0}/{1}', 'Von der KI geschätzte Note: {0}/{1}', 'Voto stimato dall’IA: {0}/{1}', 'Nota estimada pela IA: {0}/{1}'],
    'Note du professeur : {0}/{1}':['Teacher’s grade: {0}/{1}', 'Nota del profesor: {0}/{1}', 'Note der Lehrkraft: {0}/{1}', 'Voto del professore: {0}/{1}', 'Nota do professor: {0}/{1}'],
    'Même note, à un demi-point près : la correction semble juste.':['Same grade, within half a point: the marking looks right.', 'Misma nota, con medio punto de diferencia como mucho: la corrección parece correcta.', 'Gleiche Note, bis auf einen halben Punkt: Die Korrektur scheint zu stimmen.', 'Stesso voto, a mezzo punto di distanza: la correzione sembra giusta.', 'Mesma nota, com meio ponto de diferença no máximo: a correção parece certa.'],
    'Écart de {0} point(s) : relis les explications ; si tu penses qu’il y a une erreur, parles-en poliment à ton professeur, copie en main.':['A difference of {0} point(s): read the explanations; if you think there is a mistake, talk politely to your teacher, test in hand.', 'Diferencia de {0} punto(s): lee las explicaciones; si crees que hay un error, háblalo con educación con tu profesor, con el examen en la mano.', 'Unterschied von {0} Punkt(en): Lies die Erklärungen; wenn du einen Fehler vermutest, sprich höflich mit deiner Lehrkraft, die Arbeit in der Hand.', 'Differenza di {0} punto/i: rileggi le spiegazioni; se pensi che ci sia un errore, parlane con gentilezza al professore, con la verifica in mano.', 'Diferença de {0} ponto(s): lê as explicações; se achares que há um erro, fala com educação com o teu professor, com o teste na mão.'],
    '🤖 L’IA peut se tromper (écriture difficile à lire, barème inconnu) : c’est une aide, pas une note officielle.':['🤖 The AI can make mistakes (hard-to-read handwriting, unknown marking scheme): it is a help, not an official grade.', '🤖 La IA puede equivocarse (letra difícil de leer, baremo desconocido): es una ayuda, no una nota oficial.', '🤖 Die KI kann sich irren (schwer lesbare Schrift, unbekanntes Bewertungsschema): Sie ist eine Hilfe, keine offizielle Note.', '🤖 L’IA può sbagliare (scrittura difficile da leggere, griglia sconosciuta): è un aiuto, non un voto ufficiale.', '🤖 A IA pode enganar-se (letra difícil de ler, critérios desconhecidos): é uma ajuda, não uma nota oficial.'],
    'Les documents ne sont pas lisibles. Reprends une photo bien droite, nette et éclairée, page par page.':['The documents are not readable. Take a straight, sharp, well-lit photo, page by page.', 'Los documentos no se pueden leer. Haz una foto recta, nítida y bien iluminada, página por página.', 'Die Dokumente sind nicht lesbar. Mach ein gerades, scharfes, gut beleuchtetes Foto, Seite für Seite.', 'I documenti non sono leggibili. Rifai una foto dritta, nitida e ben illuminata, pagina per pagina.', 'Os documentos não estão legíveis. Tira uma foto direita, nítida e bem iluminada, página a página.'],
    'Limite du jour atteinte pour la vérification : réessaie demain.':['Daily limit reached for checking: try again tomorrow.', 'Límite diario alcanzado para la revisión: inténtalo mañana.', 'Tageslimit für die Prüfung erreicht: Versuch es morgen wieder.', 'Limite giornaliero raggiunto per la verifica: riprova domani.', 'Limite diário atingido para a verificação: tenta amanhã.'],
    'La vérification n’est pas disponible pour l’instant. Réessaie plus tard.':['Checking is not available right now. Try again later.', 'La revisión no está disponible por ahora. Inténtalo más tarde.', 'Die Prüfung ist gerade nicht verfügbar. Versuch es später noch einmal.', 'Il controllo non è disponibile per ora. Riprova più tardi.', 'A verificação não está disponível de momento. Tenta mais tarde.'],
    'Plus de plumes magiques : demande à un adulte (écran ✨ Plus).':['No more magic feathers: ask an adult (✨ Plus screen).', 'No quedan plumas mágicas: pide ayuda a un adulto (pantalla ✨ Plus).', 'Keine Zauberfedern mehr: Frag einen Erwachsenen (Bildschirm ✨ Plus).', 'Niente più piume magiche: chiedi a un adulto (schermata ✨ Plus).', 'Já não há penas mágicas: pede a um adulto (ecrã ✨ Plus).'],
    'Trop de demandes d’un coup : attends une minute.':['Too many requests at once: wait a minute.', 'Demasiadas solicitudes a la vez: espera un minuto.', 'Zu viele Anfragen auf einmal: Warte eine Minute.', 'Troppe richieste insieme: aspetta un minuto.', 'Demasiados pedidos de uma vez: espera um minuto.'],
    'Garder la note estimée dans le carnet':['Keep the estimated grade in the grade book', 'Guardar la nota estimada en el cuaderno', 'Geschätzte Note im Notenheft speichern', 'Salva il voto stimato nel libretto', 'Guardar a nota estimada na caderneta'],
    'Ajouter la note du professeur au carnet':['Add the teacher’s grade to the grade book', 'Añadir la nota del profesor al cuaderno', 'Note der Lehrkraft ins Notenheft eintragen', 'Aggiungi il voto del professore al libretto', 'Acrescentar a nota do professor à caderneta'],
    'Vérifiée par l’IA : {0}/{1}':['Checked by AI: {0}/{1}', 'Revisada por la IA: {0}/{1}', 'Von der KI geprüft: {0}/{1}', 'Controllato dall’IA: {0}/{1}', 'Verificada pela IA: {0}/{1}'],
    '📒 Carnet de notes : moyenne générale {0}/20 ({1} note(s))':['📒 Grade book: overall average {0}/20 ({1} grade(s))', '📒 Cuaderno de notas: media general {0}/20 ({1} nota(s))', '📒 Notenheft: Gesamtdurchschnitt {0}/20 ({1} Note(n))', '📒 Libretto dei voti: media generale {0}/20 ({1} voto/i)', '📒 Caderneta de notas: média geral {0}/20 ({1} nota(s))']
  });

  const virg = x => String(Math.round(x * 100) / 100).replace('.', ',');
  const num = v => { const x = parseFloat(String(v == null ? '' : v).replace(',', '.')); return Number.isFinite(x) ? x : NaN; };
  const aujourdhui = () => new Date().toISOString().slice(0, 10);
  const triDe = date => { const m = +String(date).slice(5, 7); return m >= 9 ? 1 : m <= 3 && m >= 1 ? 2 : 3; };
  function carnet(){ const j = api().J(); if(!j.notesClasse || !Array.isArray(j.notesClasse.liste)) j.notesClasse = { liste:[] }; return j.notesClasse; }
  function matieres(){ return M.devoirs && M.devoirs.matieres ? M.devoirs.matieres() : [['maths', '🔢 Maths'], ['autre', tx('Autre matière')]]; }
  const nomMat = id => (matieres().find(x => x[0] === id) || [id, id])[1];
  let periode = 'annee', verif = null, fichiers = [];

  // Moyennes pondérées, ramenées sur 20.
  function moyennes(liste){
    const par = {};
    for(const n of liste){ const p = par[n.mat] = par[n.mat] || { s:0, c:0, notes:[] }; p.s += 20 * n.note / n.sur * n.coef; p.c += n.coef; p.notes.push(n); }
    const lignes = Object.entries(par).map(([mat, p]) => { const l = p.notes.slice().sort((a, b) => a.date < b.date ? -1 : 1), der = l[l.length - 1], av = l.slice(0, -1);
      const avant = av.length ? av.reduce((t, n) => t + 20 * n.note / n.sur * n.coef, 0) / av.reduce((t, n) => t + n.coef, 0) : null, derniere = 20 * der.note / der.sur;
      return { mat, moy:p.s / p.c, notes:l, tendance:avant == null ? '' : derniere > avant + .5 ? '↗' : derniere < avant - .5 ? '↘' : '→' }; });
    const gen = lignes.length ? lignes.reduce((t, x) => t + x.moy, 0) / lignes.length : null;   // moyenne des moyennes, comme un bulletin
    return { lignes:lignes.sort((a, b) => a.mat < b.mat ? -1 : 1), generale:gen };
  }
  const filtrees = () => carnet().liste.filter(n => periode === 'annee' || n.tri === +periode);

  function ecran(){
    const A = api(), esc = A.esc, mo = moyennes(filtrees()), opts = matieres().map(([id, n]) => '<option value="' + esc(id) + '">' + esc(n) + '</option>').join('');
    const onglet = (v, t) => '<button class="petit-bouton' + (periode === v ? ' actif' : '') + '" data-a="notes-periode" data-v="' + v + '" aria-pressed="' + (periode === v) + '">' + esc(t) + '</button>';
    A.poser(A.barre('matieres') + '<main class="coin-anglais carnet-notes"><h2>' + esc(tx('📒 Mon carnet de notes')) + '</h2>' +
      '<p class="onglets-periode" role="group">' + onglet('annee', tx('Année')) + onglet('1', tx('Trimestre {0}', 1)) + onglet('2', tx('Trimestre {0}', 2)) + onglet('3', tx('Trimestre {0}', 3)) + '</p>' +
      (mo.lignes.length ? '<p class="gros-score">' + esc(tx('Moyenne générale : {0}/20', virg(mo.generale))) + '</p>' +
        '<table class="tableau-progression"><thead><tr><th>' + esc(tx('Matière')) + '</th><th>' + esc(tx('Notes')) + '</th><th>' + esc(tx('Moyenne')) + '</th></tr></thead><tbody>' +
        mo.lignes.map(l => '<tr><th scope="row">' + esc(nomMat(l.mat)) + '</th><td>' + l.notes.map(n => '<span class="note-puce">' + esc(virg(n.note) + '/' + virg(n.sur) + (n.coef !== 1 ? ' (×' + virg(n.coef) + ')' : '')) +
          (n.titre ? ' <small>' + esc(n.titre) + '</small>' : '') + (n.verif ? ' <small>· ' + esc(tx('Vérifiée par l’IA : {0}/{1}', virg(n.verif.estimee), virg(n.sur))) + '</small>' : '') +
          ' <button class="petit-bouton" data-a="notes-verifier" data-v="' + esc(n.id) + '" aria-label="' + esc(tx('🔍 Vérifier')) + '">🔍</button><button class="petit-bouton" data-a="notes-suppr" data-v="' + esc(n.id) + '" aria-label="' + esc(tx('Supprimer')) + '">✕</button></span>').join(' ') +
          '</td><td><strong>' + esc(virg(l.moy)) + '</strong> ' + l.tendance + '</td></tr>').join('') + '</tbody></table>'
        : '<p class="petit">' + esc(tx('Aucune note pour l’instant : ajoute ton premier contrôle ci-dessous.')) + '</p>') +
      '<section class="domaine"><h3>' + esc(tx('➕ Ajouter une note')) + '</h3><p class="formulaire-note">' +
        '<label>' + esc(tx('Matière')) + ' <select id="note-mat">' + opts + '</select></label> <label>' + esc(tx('Titre (facultatif)')) + ' <input id="note-titre" maxlength="60"></label> ' +
        '<label>' + esc(tx('Date')) + ' <input id="note-date" type="date" value="' + aujourdhui() + '"></label> <label>' + esc(tx('Note')) + ' <input id="note-note" inputmode="decimal" class="champ-court"></label> ' +
        '<label>' + esc(tx('sur')) + ' <input id="note-sur" inputmode="decimal" class="champ-court" value="20"></label> <label>' + esc(tx('Coefficient')) + ' <input id="note-coef" inputmode="decimal" class="champ-court" value="1"></label> ' +
        '<button class="moyen plein" data-a="notes-ajouter">' + esc(tx('Ajouter')) + '</button></p><p class="petit" id="note-msg" role="status"></p></section>' +
      formulaireVerif() + '</main>');
    const f = document.getElementById('verif-fichiers'); if(f) f.addEventListener('change', () => preparer(f.files));
    const cam = document.getElementById('verif-photo-cam'); if(cam) cam.addEventListener('change', () => { preparer(Array.from(cam.files || []), true).then(() => { cam.value = ''; }); });   // v10.60 : une page après l'autre
  }
  function formulaireVerif(){
    const A = api(), esc = A.esc, n = verif && verif.id ? carnet().liste.find(x => x.id === verif.id) : null;
    const tete = '<section class="domaine verif-controle"><h3>' + esc(tx('🔍 Faire vérifier une note par l’IA')) + '</h3>';
    if(!M.serveur('verif-controle.php')) return tete + '<p class="petit">' + esc(tx('La vérification par l’IA sera disponible quand le jeu sera relié à son serveur.')) + '</p></section>';
    // v10.60 : sans accord, le formulaire et l'ajout des photos restent visibles ; seul l'envoi attend l'accord d'un parent.
    const accord = !!(window.AMI_ACCORD && AMI_ACCORD.ok());
    const opts = matieres().map(([id, nm]) => '<option value="' + esc(id) + '"' + (n && n.mat === id ? ' selected' : '') + '>' + esc(nm) + '</option>').join('');
    const cout = A.plumesActives() ? ' (' + (4) + '+ 🪶)' : '';
    return tete + '<p class="petit">' + esc(tx('Prends en photo le sujet et ta copie corrigée (4 photos ou PDF au plus), bien à plat et nettes. L’IA revérifie chaque réponse, estime la note et t’explique tes erreurs. Le professeur reste celui qui note.')) + '</p>' +
      '<p class="formulaire-note"><label>' + esc(tx('Matière')) + ' <select id="verif-mat">' + opts + '</select></label> <label>' + esc(tx('Note donnée par le professeur')) + ' <input id="verif-note" inputmode="decimal" class="champ-court" value="' + (n ? esc(virg(n.note)) : '') + '"></label> ' +
      '<label>' + esc(tx('sur')) + ' <input id="verif-sur" inputmode="decimal" class="champ-court" value="' + (n ? esc(virg(n.sur)) : '20') + '"></label></p>' +
      '<div class="actions serrees"><label class="moyen plein bouton-fichier">' + esc(tx('📷 Prendre une photo')) + '<input id="verif-photo-cam" type="file" accept="image/*" capture="environment"></label></div>' +
      '<p><label>' + esc(tx('Photos ou PDF du contrôle corrigé')) + ' <input id="verif-fichiers" type="file" multiple accept="image/jpeg,image/png,image/webp,image/heic,application/pdf"></label> <span class="petit" id="verif-fichiers-etat"></span></p>' +
      '<p><label>' + esc(tx('Précisions (facultatif) : barème, question qui te pose problème…')) + '<textarea id="verif-precisions" rows="2" maxlength="600"></textarea></label></p>' +
      (accord ? '<div class="actions serrees"><button class="moyen plein" data-a="notes-verif-go">' + esc(tx('Vérifier la note')) + cout + '</button></div>'
        : '<p class="petit">🔒 ' + esc(tx('La vérification par l’IA doit d’abord être autorisée par un parent (Espace parents, aide aux devoirs).')) + '</p><div class="actions serrees"><button class="moyen" data-a="parents">' + esc(tx('👪 Espace parents')) + '</button></div>') + '<div id="verif-resultat" role="status" aria-live="polite"></div></section>';
  }
  async function preparer(liste, ajout){
    const z = document.getElementById('verif-fichiers-etat'); if(!ajout) fichiers = [];
    const l = Array.from(liste || []).slice(0, Math.max(0, 4 - fichiers.length));
    try{ for(const f of l) fichiers.push(await M.devoirs.convertir(f, { max:2400 })); if(z) z.textContent = tx('{0} page(s)', fichiers.length) + ' ✓'; }
    catch(e){ if(!ajout) fichiers = []; if(z) z.textContent = M.devoirs.convertir.message ? M.devoirs.convertir.message(e) : tx('Ajoute au moins une photo ou un PDF (4 au plus, 4 Mo chacun).'); }
  }
  function ajouter(){
    const v = id => (document.getElementById(id) || {}).value, note = num(v('note-note')), sur = num(v('note-sur')), coef = num(v('note-coef')), date = /^\d{4}-\d{2}-\d{2}$/.test(v('note-date') || '') ? v('note-date') : aujourdhui();
    const msg = document.getElementById('note-msg');
    if(!(sur >= 1 && sur <= 100 && note >= 0 && note <= sur && coef >= .25 && coef <= 20)){ if(msg) msg.textContent = tx('Note impossible : vérifie la note, le total et le coefficient.'); return; }
    const mat = matieres().some(x => x[0] === v('note-mat')) ? v('note-mat') : 'autre';
    const l = carnet().liste; l.push({ id:'n' + Date.now().toString(36) + Math.floor(Math.random() * 1e4), mat, titre:String(v('note-titre') || '').replace(/[<>]/g, '').trim().slice(0, 60), date, note, sur, coef, tri:triDe(date) });
    if(l.length > 300) l.splice(0, l.length - 300); api().garder(); ecran();
  }
  async function verifier(){
    const A = api(), esc = A.esc, z = document.getElementById('verif-resultat'), v = id => (document.getElementById(id) || {}).value;
    if(!fichiers.length){ if(z) z.textContent = tx('Ajoute au moins une photo ou un PDF (4 au plus, 4 Mo chacun).'); return; }
    if(!(window.AMI_ACCORD && AMI_ACCORD.ok())) return ecran();
    const sur = num(v('verif-sur')) >= 1 ? num(v('verif-sur')) : 20, noteProf = num(v('verif-note')), mat = v('verif-mat') || 'autre', e = A.etatMatieres();
    if(z) z.textContent = tx('Vérification en cours… (jusqu’à une minute)');
    const r = await M.envoyer('verif-controle.php', Object.assign({ matiere:mat, nom_matiere:nomMat(mat).replace(/^\S+\s/, ''), niveau:e.classe || e.niveau, sur, note_prof:Number.isFinite(noteProf) ? noteProf : null,
      fichiers, precisions:String(v('verif-precisions') || '').slice(0, 600), langue:A.base().ui || 'fr' }, window.AMI_ACCORD.corps(), A.codePlumes()));
    const zz = document.getElementById('verif-resultat'); if(!zz) return;
    if(!r.ok || !r.d){ zz.textContent = r.statut === 402 ? tx('Plus de plumes magiques : demande à un adulte (écran ✨ Plus).') : r.statut === 429 && r.d && r.d.erreur === 'quota' ? tx('Limite du jour atteinte pour la vérification : réessaie demain.') : r.statut === 429 ? tx('Trop de demandes d’un coup : attends une minute.') : r.statut === 403 ? tx('La vérification par l’IA doit d’abord être autorisée par un parent (Espace parents, aide aux devoirs).')
      : r.statut === 0 ? tx('Le serveur du jeu ne répond pas : vérifie ta connexion, et ouvre le jeu depuis ami-des-mots.fr.') : r.statut === 413 || (r.d && r.d.erreur === 'fichier') ? tx('Une photo est trop lourde pour le serveur : retire-la et reprends-la.')
      // v10.69 : le code de l’erreur est affiché, pour savoir tout de suite d’où vient la panne.
      // v10.97 : délai dépassé → conseil concret (moins de pages à la fois).
      : (r.d && r.d.detail === 'delai_ou_reseau' ? tx('L’IA a mis trop de temps à répondre : réessaie avec moins de pages à la fois.') : tx('La vérification n’est pas disponible pour l’instant. Réessaie plus tard.')) + ' (' + tx('code {0}', r.statut) + (r.d && r.d.erreur ? ' · ' + r.d.erreur : '') + (r.d && r.d.detail ? ' · ' + String(r.d.detail).slice(0, 80) : '') + ')'; return; }
    const d = r.d; if(!d.lisible){ zz.innerHTML = '<p>' + esc(d.commentaire || tx('Les documents ne sont pas lisibles. Reprends une photo bien droite, nette et éclairée, page par page.')) + '</p>'; return; }
    verif = Object.assign({}, verif || {}, { resultat:d, mat, sur:d.sur || sur, noteProf:d.note_prof });
    const ic = { juste:'✅', partiel:'🟠', faux:'❌', illisible:'❔' };
    zz.innerHTML = (d.note_estimee != null ? '<p class="gros-score">' + esc(tx('Note estimée par l’IA : {0}/{1}', virg(d.note_estimee), virg(d.sur))) + '</p>' : '') +
      (d.note_prof != null ? '<p>' + esc(tx('Note du professeur : {0}/{1}', virg(d.note_prof), virg(d.sur))) + '</p>' : '') +
      (d.ecart != null ? '<p><strong>' + esc(Math.abs(d.ecart) <= .5 ? tx('Même note, à un demi-point près : la correction semble juste.') : tx('Écart de {0} point(s) : relis les explications ; si tu penses qu’il y a une erreur, parles-en poliment à ton professeur, copie en main.', virg(Math.abs(d.ecart)))) + '</strong></p>' : '') +
      '<ol class="correction-controle">' + (d.questions || []).map(q => '<li><strong>' + esc(q.numero || '') + ' ' + (ic[q.verdict] || '') + '</strong> ' + (q.points != null ? esc(virg(q.points) + '/' + virg(q.sur)) : '') + '<p>' + esc(q.explication || '') + '</p></li>').join('') + '</ol>' +
      (d.commentaire ? '<p>' + esc(d.commentaire) + '</p>' : '') + ((d.conseils || []).length ? '<ul>' + d.conseils.map(c => '<li>' + esc(c) + '</li>').join('') + '</ul>' : '') +
      '<p class="petit">' + esc(tx('🤖 L’IA peut se tromper (écriture difficile à lire, barème inconnu) : c’est une aide, pas une note officielle.')) + '</p>' +
      (d.note_estimee != null ? '<div class="actions serrees"><button class="moyen" data-a="notes-verif-garder">' + esc(tx(verif.id ? 'Garder la note estimée dans le carnet' : d.note_prof != null ? 'Ajouter la note du professeur au carnet' : 'Garder la note estimée dans le carnet')) + '</button></div>' : '');
  }
  function garderVerif(){
    if(!verif || !verif.resultat) return; const d = verif.resultat, l = carnet().liste;
    const n = verif.id && l.find(x => x.id === verif.id);
    if(n) n.verif = { estimee:d.note_estimee, ecart:d.ecart, jour:aujourdhui() };
    else { const date = aujourdhui(); l.push({ id:'n' + Date.now().toString(36), mat:verif.mat, titre:'', date, note:d.note_prof != null ? d.note_prof : d.note_estimee, sur:verif.sur, coef:1, tri:triDe(date), verif:{ estimee:d.note_estimee, ecart:d.ecart, jour:date } }); }
    verif = null; api().garder(); ecran();
  }

  // Entrées : outils de la table des matières, et Espace parents (moyenne générale).
  (M.cartes.matiere = M.cartes.matiere || []).push(() => M.carte('notes', '', '📒', api().esc(tx('📒 Mon carnet de notes')).replace(/^📒 /, ''), api().esc(tx('Note tes contrôles, suis tes moyennes, fais vérifier une note par l’IA'))));
  (M.cartes.parents = M.cartes.parents || []).push(() => { const l = carnet().liste; if(!l.length) return ''; const mo = moyennes(l);
    return '<section class="carnet-parents"><p><strong>' + api().esc(tx('📒 Carnet de notes : moyenne générale {0}/20 ({1} note(s))', virg(mo.generale), l.length)) + '</strong> <button class="petit-bouton" data-a="notes">▶</button></p></section>'; });
  Object.assign(M.actions, {
    'notes':() => { verif = null; fichiers = []; return ecran(); },
    'notes-periode':v => { periode = ['annee', '1', '2', '3'].includes(v) ? v : 'annee'; return ecran(); },
    'notes-ajouter':() => ajouter(),
    'notes-suppr':v => { const l = carnet().liste, i = l.findIndex(x => x.id === v); if(i >= 0){ l.splice(i, 1); api().garder(); } return ecran(); },
    'notes-verifier':v => { verif = { id:v }; fichiers = []; ecran(); const s = document.querySelector('.verif-controle'); if(s && s.scrollIntoView) s.scrollIntoView(); },
    'notes-verif-go':() => verifier(),
    'notes-verif-garder':() => garderVerif()
  });
  window.AMI_NOTES = { moyennes, carnet, triDe };
})();
