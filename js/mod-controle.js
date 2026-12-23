// Ami des mots — v12.79 : 🎯 « Préparer un contrôle » — pour tous les élèves, dans toutes les matières.
// L’élève colle ce que le professeur a donné (Pronote, cahier de textes… « Pour le DNB blanc, réviser : fractions, puissances,
// statistiques, Pythagore, pourcentages, Scratch »), ou coche lui-même les chapitres : l’appli retrouve les chapitres,
// sur la classe de l’élève ET les classes d’avant (Pythagore et les puissances sont au programme de 4e, le DNB les demande en 3e).
// Ensuite : 📖 réviser chapitre par chapitre (l’essentiel, la méthode, les pièges, des exemples corrigés),
// 🎯 s’entraîner sur tous les chapitres mélangés, 📝 faire un contrôle blanc chronométré noté sur 20.
// Le plan (matière, chapitres, date) reste sur l’appareil ; rien n’est envoyé, aucune IA : la détection se fait par mots-clés.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.textes) return;
  M.textes({
    '🎯 Préparer un contrôle':['🎯 Prepare for a test', '🎯 Preparar un examen', '🎯 Eine Arbeit vorbereiten', '🎯 Preparare una verifica', '🎯 Preparar um teste'],
    'Plusieurs chapitres d’un coup : colle la liste du prof, révise les leçons, entraîne-toi.':['Several chapters at once: paste your teacher’s list, revise the lessons, practise.', 'Varios temas a la vez: pega la lista del profe, repasa las lecciones, practica.', 'Mehrere Kapitel auf einmal: Füge die Liste deiner Lehrkraft ein, wiederhole die Lektionen, übe.', 'Più capitoli insieme: incolla la lista del prof, ripassa le lezioni, esercitati.', 'Vários capítulos de uma vez: cola a lista do professor, revê as lições, pratica.'],
    'Reprendre : {0} chapitre(s), {1}':['Resume: {0} chapter(s), {1}', 'Continuar: {0} tema(s), {1}', 'Weitermachen: {0} Kapitel, {1}', 'Riprendi: {0} capitolo/i, {1}', 'Retomar: {0} capítulo(s), {1}'],
    'Un contrôle, un DNB blanc, un bac blanc ? Colle ce que le professeur a donné à réviser : je retrouve les chapitres. Tu peux aussi les cocher toi-même.':['A test, a mock exam? Paste what your teacher asked you to revise: I will find the chapters. You can also tick them yourself.', '¿Un examen, un simulacro? Pega lo que el profe ha pedido repasar: encuentro los temas. También puedes marcarlos tú.', 'Eine Arbeit, eine Probeprüfung? Füge ein, was deine Lehrkraft zum Wiederholen aufgegeben hat: Ich finde die Kapitel. Du kannst sie auch selbst ankreuzen.', 'Una verifica, una simulazione d’esame? Incolla ciò che il prof ha dato da ripassare: trovo i capitoli. Puoi anche spuntarli tu.', 'Um teste, um exame simulado? Cola o que o professor deu para rever: eu encontro os capítulos. Também os podes marcar tu.'],
    'Ce que le professeur a donné à réviser (facultatif)':['What your teacher asked you to revise (optional)', 'Lo que el profe ha pedido repasar (opcional)', 'Was die Lehrkraft zum Wiederholen aufgegeben hat (freiwillig)', 'Ciò che il prof ha dato da ripassare (facoltativo)', 'O que o professor deu para rever (facultativo)'],
    'Exemple : Pour le DNB blanc de maths, réviser les fractions, les puissances, les statistiques, Pythagore, les pourcentages, Scratch':['Example: For the maths mock exam, revise fractions, powers, statistics, Pythagoras, percentages, Scratch', 'Ejemplo: Para el simulacro de mates, repasar fracciones, potencias, estadística, Pitágoras, porcentajes, Scratch', 'Beispiel: Für die Mathe-Probeprüfung Brüche, Potenzen, Statistik, Pythagoras, Prozente, Scratch wiederholen', 'Esempio: Per la simulazione di matematica, ripassare frazioni, potenze, statistica, Pitagora, percentuali, Scratch', 'Exemplo: Para o exame simulado de matemática, rever frações, potências, estatística, Pitágoras, percentagens, Scratch'],
    '🔎 Trouver les chapitres':['🔎 Find the chapters', '🔎 Encontrar los temas', '🔎 Kapitel finden', '🔎 Trova i capitoli', '🔎 Encontrar os capítulos'],
    'Ou choisis la matière :':['Or choose the subject:', 'O elige la asignatura:', 'Oder wähle das Fach:', 'Oppure scegli la materia:', 'Ou escolhe a disciplina:'],
    'Coche les chapitres du contrôle':['Tick the chapters for the test', 'Marca los temas del examen', 'Kreuze die Kapitel der Arbeit an', 'Spunta i capitoli della verifica', 'Marca os capítulos do teste'],
    '{0} chapitre(s) trouvé(s) dans ton texte : vérifie, puis ajoute ou retire ce qu’il faut.':['{0} chapter(s) found in your text: check, then add or remove what is needed.', '{0} tema(s) encontrado(s) en tu texto: comprueba y añade o quita lo necesario.', '{0} Kapitel in deinem Text gefunden: Prüfe sie und füge hinzu oder entferne, was nötig ist.', '{0} capitolo/i trovato/i nel tuo testo: controlla, poi aggiungi o togli ciò che serve.', '{0} capítulo(s) encontrado(s) no teu texto: verifica e depois acrescenta ou retira o que for preciso.'],
    'Aucun chapitre reconnu dans ton texte : coche-les toi-même.':['No chapter recognised in your text: tick them yourself.', 'No se ha reconocido ningún tema en tu texto: márcalos tú.', 'In deinem Text wurde kein Kapitel erkannt: Kreuze sie selbst an.', 'Nessun capitolo riconosciuto nel tuo testo: spuntali tu.', 'Nenhum capítulo reconhecido no teu texto: marca-os tu.'],
    'Classes d’avant':['Earlier years', 'Cursos anteriores', 'Frühere Klassen', 'Classi precedenti', 'Anos anteriores'],
    'Date du contrôle (facultatif)':['Test date (optional)', 'Fecha del examen (opcional)', 'Datum der Arbeit (freiwillig)', 'Data della verifica (facoltativa)', 'Data do teste (facultativo)'],
    '✅ C’est parti':['✅ Let’s go', '✅ Vamos', '✅ Los geht’s', '✅ Si parte', '✅ Vamos'],
    'Coche au moins un chapitre. 🙂':['Tick at least one chapter. 🙂', 'Marca al menos un tema. 🙂', 'Kreuze mindestens ein Kapitel an. 🙂', 'Spunta almeno un capitolo. 🙂', 'Marca pelo menos um capítulo. 🙂'],
    'Mon plan de révision':['My revision plan', 'Mi plan de repaso', 'Mein Lernplan', 'Il mio piano di ripasso', 'O meu plano de revisão'],
    'Contrôle dans {0} jour(s)':['Test in {0} day(s)', 'Examen dentro de {0} día(s)', 'Arbeit in {0} Tag(en)', 'Verifica tra {0} giorno/i', 'Teste daqui a {0} dia(s)'],
    'Contrôle aujourd’hui : courage ! 💪':['Test today: good luck! 💪', 'Examen hoy: ¡ánimo! 💪', 'Arbeit heute: viel Erfolg! 💪', 'Verifica oggi: forza! 💪', 'Teste hoje: coragem! 💪'],
    '1. 📖 Réviser chaque chapitre (l’essentiel, la méthode, des exemples corrigés)':['1. 📖 Revise each chapter (key points, method, worked examples)', '1. 📖 Repasar cada tema (lo esencial, el método, ejemplos resueltos)', '1. 📖 Jedes Kapitel wiederholen (das Wichtigste, Methode, gelöste Beispiele)', '1. 📖 Ripassare ogni capitolo (l’essenziale, il metodo, esempi svolti)', '1. 📖 Rever cada capítulo (o essencial, o método, exemplos resolvidos)'],
    '2. 🎯 S’entraîner : 20 questions, tous les chapitres mélangés':['2. 🎯 Practise: 20 questions, all chapters mixed', '2. 🎯 Practicar: 20 preguntas, todos los temas mezclados', '2. 🎯 Üben: 20 Fragen, alle Kapitel gemischt', '2. 🎯 Esercitarsi: 20 domande, tutti i capitoli mescolati', '2. 🎯 Praticar: 20 perguntas, todos os capítulos misturados'],
    '3. 📝 Contrôle blanc : 20 questions en 30 minutes, noté sur 20':['3. 📝 Mock test: 20 questions in 30 minutes, marked out of 20', '3. 📝 Examen de prueba: 20 preguntas en 30 minutos, nota sobre 20', '3. 📝 Probearbeit: 20 Fragen in 30 Minuten, Note von 20', '3. 📝 Verifica di prova: 20 domande in 30 minuti, voto su 20', '3. 📝 Teste simulado: 20 perguntas em 30 minutos, nota de 0 a 20'],
    '✏️ Changer les chapitres':['✏️ Change the chapters', '✏️ Cambiar los temas', '✏️ Kapitel ändern', '✏️ Cambia i capitoli', '✏️ Mudar os capítulos'],
    '🗑️ Effacer ce plan':['🗑️ Delete this plan', '🗑️ Borrar este plan', '🗑️ Diesen Plan löschen', '🗑️ Cancella questo piano', '🗑️ Apagar este plano'],
    'réussite : {0} %':['success: {0}%', 'aciertos: {0} %', 'richtig: {0} %', 'riuscita: {0} %', 'acertos: {0} %'],
    'pas encore travaillé':['not practised yet', 'aún sin practicar', 'noch nicht geübt', 'non ancora esercitato', 'ainda não praticado'],
    '📖 Réviser':['📖 Revise', '📖 Repasar', '📖 Wiederholen', '📖 Ripassare', '📖 Rever'],
    '💪 Ce chapitre seulement':['💪 This chapter only', '💪 Solo este tema', '💪 Nur dieses Kapitel', '💪 Solo questo capitolo', '💪 Só este capítulo'],
    '↩️ Mon plan':['↩️ My plan', '↩️ Mi plan', '↩️ Mein Plan', '↩️ Il mio piano', '↩️ O meu plano'],
    'Pas encore de fiche pour ce chapitre : les exemples corrigés et l’entraînement sont là.':['No sheet for this chapter yet: the worked examples and practice are here.', 'Todavía no hay ficha para este tema: aquí tienes los ejemplos resueltos y la práctica.', 'Für dieses Kapitel gibt es noch keinen Lernzettel: Gelöste Beispiele und Übungen findest du hier.', 'Ancora nessuna scheda per questo capitolo: ecco gli esempi svolti e l’esercitazione.', 'Ainda não há ficha para este capítulo: aqui estão os exemplos resolvidos e o treino.'],
    '🧠 L’essentiel':['🧠 Key points', '🧠 Lo esencial', '🧠 Das Wichtigste', '🧠 L’essenziale', '🧠 O essencial'],
    '🧭 Méthode':['🧭 Method', '🧭 Método', '🧭 Methode', '🧭 Metodo', '🧭 Método'],
    '⚠️ Pièges':['⚠️ Traps', '⚠️ Trampas', '⚠️ Fallen', '⚠️ Trappole', '⚠️ Armadilhas'],
    '✏️ Exemple corrigé':['✏️ Worked example', '✏️ Ejemplo resuelto', '✏️ Gelöstes Beispiel', '✏️ Esempio svolto', '✏️ Exemplo resolvido'],
    '📝 Contrôle blanc':['📝 Mock test', '📝 Examen de prueba', '📝 Probearbeit', '📝 Verifica di prova', '📝 Teste simulado'],
    '🎯 Entraînement':['🎯 Practice', '🎯 Práctica', '🎯 Übung', '🎯 Esercitazione', '🎯 Treino'],
    'Note : {0} / 20':['Mark: {0} / 20', 'Nota: {0} / 20', 'Note: {0} / 20', 'Voto: {0} / 20', 'Nota: {0} / 20'],
    '{0} bonne(s) réponse(s) sur {1}.':['{0} right answer(s) out of {1}.', '{0} respuesta(s) correcta(s) de {1}.', '{0} richtige Antwort(en) von {1}.', '{0} risposta/e giusta/e su {1}.', '{0} resposta(s) certa(s) em {1}.'],
    'À revoir en priorité :':['To review first:', 'Para repasar primero:', 'Zuerst wiederholen:', 'Da ripassare per primi:', 'Para rever primeiro:'],
    'Tout est solide : garde le rythme jusqu’au jour J. 😎':['Everything is solid: keep it up until the big day. 😎', 'Todo está sólido: mantén el ritmo hasta el día D. 😎', 'Alles sitzt: Bleib bis zum großen Tag dran. 😎', 'Tutto è solido: mantieni il ritmo fino al giorno X. 😎', 'Está tudo sólido: mantém o ritmo até ao grande dia. 😎'],
    '🔁 Recommencer':['🔁 Again', '🔁 Otra vez', '🔁 Noch einmal', '🔁 Ancora', '🔁 Outra vez']
  });
  const tx = (...a) => M.tx(...a), api = () => M.api;
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’']/g, ' ');
  // Mots du professeur → chapitres de maths (identifiant, domaine). Écrits en français, comme sur Pronote ; le reste se reconnaît par les noms de chapitres.
  const SYN = [
    [/fraction/, c => /fraction|irreductible|simplifier|mixtes/.test(c[0]) || c[1] === 'Fractions'],
    [/puissance|notation scientifique|ecriture scientifique/, c => /puissance|scientifique/.test(c[0])],
    [/statisti|moyenne|mediane|etendue|effectif/, c => c[1] === 'Données' || /stat|moyenne|etendue|mediane/.test(c[0])],
    [/pythagore/, c => /pythagore/.test(c[0])],
    [/pourcent|evolution|augmentation|remise|taux/, c => /pourcent|evolution|remise|taux/.test(c[0])],
    [/scratch|algorithm|programmation|python|lutin|boucle/, c => c[1] === 'Algorithmique'],
    [/programme de calcul|programmes de calcul/, c => /programme|algorithmique/.test(c[0])],
    [/thales/, c => /thales/.test(c[0])], [/trigo|cosinus|sinus|tangente/, c => /trigo/.test(c[0])],
    [/inequation/, c => /inequation/.test(c[0])], [/(^|[^n])equation/, c => /(^|-)equations?$|produit-nul|equations/.test(c[0])],
    [/fonction|affine|lineaire|antecedent/, c => c[1] === 'Fonctions'],
    [/develop|distributiv/, c => /developper|distributivite|identites/.test(c[0])], [/factoris/, c => /factoriser/.test(c[0])], [/identite/, c => /identites/.test(c[0])],
    [/probabilit|hasard/, c => c[1] === 'Probabilités' || /proba/.test(c[0])],
    [/volume|solide|cylindre|cone|pyramide|sphere|boule|patron|section/, c => /volume|pyramide|cone|sphere|sections|patrons/.test(c[0])],
    [/aire|perimetre/, c => /aire|perimetre/.test(c[0])],
    [/arithmeti|pgcd|diviseur|nombres premiers|divisibilite/, c => /arithmetique|divisib|premier|pgcd/.test(c[0])],
    [/proportionnalit/, c => c[1] === 'Proportionnalité'], [/relatif/, c => /relatif/.test(c[0])], [/racine/, c => /racine/.test(c[0])],
    [/vitesse|debit/, c => /vitesse|debit/.test(c[0])], [/echelle/, c => /echelle/.test(c[0])],
    [/homothetie|agrandissement|semblable/, c => /homothetie|agrandissement|semblables/.test(c[0])],
    [/translation|rotation|symetri/, c => /translation|rotation|symetrie/.test(c[0])],
    [/angle/, c => /angle/.test(c[0])], [/latitude|longitude/, c => /latitude/.test(c[0])],
    [/conversion|unites/, c => /conversion/.test(c[0])], [/duree|horaire/, c => /duree/.test(c[0])],
    [/calcul litteral|expression litterale|reduire/, c => /litteral|reduire/.test(c[0])], [/priorite/, c => /priorite/.test(c[0])],
    [/decima|arrondi/, c => /decimaux|arrondi/.test(c[0])]
  ];
  const MOTS_VIDES = new Set(['reviser', 'revoir', 'chapitre', 'chapitres', 'controle', 'evaluation', 'devoir', 'blanc', 'feuilles', 'distribuees', 'debut', 'annee', 'cahier', 'lecons', 'lecon', 'exercices', 'calculatrice', 'materiel', 'geometrie', 'penser', 'apprendre', 'savoir', 'pour', 'avec', 'dans', 'mathematiques']);

  // ── Données : chapitres de la matière, sur la classe de l’élève et celles d’avant ──
  const mathsOk = () => !!(window.MATHS && MATHS.carte);
  function niveaux(mid){
    const A = api();
    if(mid === 'maths'){ const N = MATHS.NIVEAUX, n = A.etatMaths().niveau, i = Math.max(0, N.indexOf(n));   // v13.12 : le CM ne revient qu’en CM et en 6e
      return N.slice(0, i + 1).filter(x => !/^C[MEP]/.test(x) || /^C[MEP]|^6e$/.test(n)).reverse(); }   // v13.94 : + CE ; v15.27 : + CP
    const N = MATIERES.NIVEAUX || [], i = Math.max(0, N.indexOf(A.etatMatieres().niveau)); return N.slice(Math.max(0, i - 3), i + 1).reverse();
  }
  // [{ niv, chs:[{ id, nom }] }], la classe de l’élève d’abord.
  function chapitresPar(mid){
    if(mid === 'maths'){ if(!mathsOk()) return [];
      return niveaux('maths').map(niv => ({ niv, chs:(MATHS.carte.niveaux[niv] || { chapitres:[] }).chapitres.filter(c => MATHS.disponible(c[0])).map(c => ({ id:c[0], dom:c[1], nom:MATHS.tr.chap(c), brut:c })) })).filter(g => g.chs.length); }
    const m = window.MATIERES && MATIERES.trouver(mid); if(!m) return [];
    const vus = new Set();
    return niveaux(mid).map(niv => ({ niv, chs:MATIERES.chapitres(mid, niv).filter(c => !c.theme && !vus.has(c.id) && vus.add(c.id)).map(c => ({ id:c.id, nom:MATIERES.nomChap(m, c), brut:c })) })).filter(g => g.chs.length);
  }
  // Matière reconnue dans le texte (sinon null).
  function matiereDuTexte(txt){
    const t = norm(txt); if(/math/.test(t) && mathsOk()) return 'maths';
    const A = api(), niv = A.etatMatieres().niveau, l = window.MATIERES ? MATIERES.LISTE.filter(m => !/^(it|es|de|us|pt|gb)-/.test(m.id) && !m.expert && MATIERES.chapitres(m.id, niv).length) : [];
    const alias = { svt:/\bsvt\b|sciences de la vie|biologie/, physique:/physique|chimie/, histoire:/histoire|geographie|\bemc\b/, francais:/francais|grammaire|conjugaison|orthographe/, anglais:/anglais/, techno:/technologie/, ses:/\bses\b|sciences economiques/ };
    for(const m of l){ if((alias[m.id] && alias[m.id].test(t)) || (norm(m.nom).length > 3 && t.includes(norm(m.nom)))) return m.id; }
    return null;
  }
  // Chapitres reconnus dans le texte : mots du professeur (maths), puis mots communs avec le nom du chapitre.
  // Pour chaque mot reconnu, on garde les chapitres de la classe et de la classe d’avant ; sinon ceux de la classe la plus proche.
  function detecter(mid, txt){
    const t = norm(txt), trouves = new Set(); if(!t.trim()) return [];
    const groupes = chapitresPar(mid), tous = groupes.flatMap(g => g.chs);
    const garder = pred => { const par = groupes.map(g => g.chs.filter(pred)); const proches = par.slice(0, 2).flat(); (proches.length ? proches : (par.find(l => l.length) || [])).forEach(c => trouves.add(c.id)); };
    if(mid === 'maths') for(const [re, pred] of SYN) if(re.test(t)) garder(c => pred(c.brut));
    // Scratch : le chapitre « programmes en blocs » (5e), quelle que soit la classe.
    if(mid === 'maths' && /scratch|blocs/.test(t)) tous.filter(c => /blocs|scratch/.test(c.id)).forEach(c => trouves.add(c.id));
    const mots = [...new Set(t.split(/[^a-z0-9]+/).filter(w => w.length >= 6 && !MOTS_VIDES.has(w)))];
    for(const m of mots) garder(c => norm(c.nom).split(/[^a-z0-9]+/).filter(w => w.length >= 6).some(w => w === m || (m.length >= 7 && (w.startsWith(m.slice(0, 7)) || m.startsWith(w.slice(0, 7))))));
    return tous.filter(c => trouves.has(c.id)).map(c => c.id);
  }
  // ── Plan gardé sur l’appareil ──
  const plan = () => { const j = api().J(), p = j.controle; return p && typeof p === 'object' && typeof p.mid === 'string' && Array.isArray(p.chs) && p.chs.length ? p : null; };
  const jours = d => { if(!/^\d{4}-\d{2}-\d{2}$/.test(d || '')) return null; const a = new Date(d + 'T12:00:00'), b = new Date(api().jour() + 'T12:00:00'); return Math.round((a - b) / 864e5); };
  const nomDe = (mid, id) => { const c = chapitresPar(mid).flatMap(g => g.chs).find(x => x.id === id); return c ? c.nom : id; };
  const nomMatiere = mid => mid === 'maths' ? '🔢 Maths' : (() => { const m = window.MATIERES && MATIERES.trouver(mid); return m ? (m.ic || '') + ' ' + (MATIERES.nom ? MATIERES.nom(m) : m.nom) : mid; })();
  function score(mid, id){
    const A = api(), s = mid === 'maths' ? A.etatMaths().chap[id] : A.etatMatieres().chap && A.etatMatieres().chap[mid + ':' + id];
    return s && s.n ? Math.round(100 * s.ok / s.n) : null;
  }
  let brouillon = { mid:null, txt:'', coches:null };

  // ── Écrans ──
  function accueil(){
    const A = api(), esc = A.esc, p = plan();
    if(p && brouillon.mid === null) return ecranPlan();
    const l = window.MATIERES ? MATIERES.LISTE.filter(m => !/^(it|es|de|us|pt|gb)-/.test(m.id) && !m.expert && MATIERES.chapitres(m.id, A.etatMatieres().niveau).length) : [];
    A.poser(A.barre('matieres') + '<main class="coin-anglais matieres-ecran controle-ecran"><h2>' + esc(tx('🎯 Préparer un contrôle')) + '</h2>' +
      '<p class="pieges-intro">' + esc(tx('Un contrôle, un DNB blanc, un bac blanc ? Colle ce que le professeur a donné à réviser : je retrouve les chapitres. Tu peux aussi les cocher toi-même.')) + '</p>' +
      '<label class="controle-champ">' + esc(tx('Ce que le professeur a donné à réviser (facultatif)')) + '<textarea id="controle-texte" rows="5" maxlength="3000" placeholder="' + esc(tx('Exemple : Pour le DNB blanc de maths, réviser les fractions, les puissances, les statistiques, Pythagore, les pourcentages, Scratch')) + '">' + esc(brouillon.txt) + '</textarea></label>' +
      '<p><button class="moyen plein" data-a="controle-trouver">' + esc(tx('🔎 Trouver les chapitres')) + '</button></p>' +
      '<p class="petit">' + esc(tx('Ou choisis la matière :')) + '</p><div class="cartes-anglais">' +
      (mathsOk() ? M.carte('controle-matiere', 'maths', '🔢', 'Maths', '') : '') + l.map(m => M.carte('controle-matiere', m.id, m.ic, esc(MATIERES.nom ? MATIERES.nom(m) : m.nom), '')).join('') + '</div></main>');
  }
  function choix(mid, trouves, msg){
    const A = api(), esc = A.esc, groupes = chapitresPar(mid); if(!groupes.length) return accueil();
    const p = plan(), coches = new Set(trouves || (brouillon.coches && brouillon.mid === mid ? brouillon.coches : p && p.mid === mid ? p.chs : []));
    brouillon.mid = mid;
    const bloc = (g, i) => { const n = g.chs.filter(c => coches.has(c.id)).length, cases = g.chs.map(c => '<label class="controle-case"><input type="checkbox" name="controle-ch" value="' + esc(c.id) + '"' + (coches.has(c.id) ? ' checked' : '') + '> ' + esc(c.nom) + '</label>').join('');
      return i === 0 ? '<h3>' + esc(g.niv) + '</h3><div class="controle-cases">' + cases + '</div>' : '<details' + (n ? ' open' : '') + '><summary>' + esc(g.niv) + (n ? ' · ' + n + ' ✓' : '') + '</summary><div class="controle-cases">' + cases + '</div></details>'; };
    A.poser(A.barre('matieres') + '<main class="coin-anglais matieres-ecran controle-ecran"><h2>' + esc(tx('🎯 Préparer un contrôle')) + ' · ' + esc(nomMatiere(mid)) + '</h2>' +
      (msg ? '<p class="aide" role="status">' + esc(msg) + '</p>' : '') + '<p class="pieges-intro">' + esc(tx('Coche les chapitres du contrôle')) + '</p>' +
      groupes.map((g, i) => i === 1 ? '<p class="petit">' + esc(tx('Classes d’avant')) + '</p>' + bloc(g, i) : bloc(g, i)).join('') +
      '<label class="controle-champ">' + esc(tx('Date du contrôle (facultatif)')) + ' <input type="date" id="controle-date" value="' + esc(p && p.mid === mid && p.date || '') + '"></label>' +
      '<p class="aide" id="controle-msg" role="status" aria-live="polite"></p><p><button class="gros" data-a="controle-valider">' + esc(tx('✅ C’est parti')) + '</button></p></main>');
  }
  function ecranPlan(){
    const A = api(), esc = A.esc, p = plan(); if(!p) return accueil();
    brouillon = { mid:null, txt:'', coches:null };
    const j = jours(p.date), quand = j == null || j < 0 ? '' : j === 0 ? tx('Contrôle aujourd’hui : courage ! 💪') : tx('Contrôle dans {0} jour(s)', j);
    A.poser(A.barre('matieres') + '<main class="coin-anglais matieres-ecran controle-ecran"><h2>' + esc(tx('Mon plan de révision')) + ' · ' + esc(nomMatiere(p.mid)) + '</h2>' + (quand ? '<p class="controle-jours">' + esc(quand) + '</p>' : '') +
      '<p class="pieges-intro">' + esc(tx('1. 📖 Réviser chaque chapitre (l’essentiel, la méthode, des exemples corrigés)')) + '</p><ul class="controle-plan">' +
      p.chs.map(id => { const s = score(p.mid, id); return '<li><button class="chap" data-a="controle-reviser" data-v="' + esc(id) + '"><span>📖 ' + esc(nomDe(p.mid, id)) + '</span><em>' + esc(s == null ? tx('pas encore travaillé') : tx('réussite : {0} %', s)) + '</em></button></li>'; }).join('') + '</ul>' +
      '<div class="actions"><button class="moyen plein" data-a="controle-entrainer">' + esc(tx('2. 🎯 S’entraîner : 20 questions, tous les chapitres mélangés')) + '</button>' +
      '<button class="moyen plein" data-a="controle-blanc">' + esc(tx('3. 📝 Contrôle blanc : 20 questions en 30 minutes, noté sur 20')) + '</button></div>' +
      '<p class="actions serrees"><button class="moyen" data-a="controle-matiere" data-v="' + esc(p.mid) + '">' + esc(tx('✏️ Changer les chapitres')) + '</button><button class="moyen" data-a="controle-effacer">' + esc(tx('🗑️ Effacer ce plan')) + '</button></p></main>');
  }
  function reviser(id){
    const A = api(), esc = A.esc, p = plan(); if(!p || !p.chs.includes(id)) return ecranPlan();
    const ui = A.base().ui, F = window.AMI_COURS && AMI_COURS.get && AMI_COURS.get(p.mid + '/' + id, ui), liste = (t, l) => l && l.length ? '<h3>' + esc(tx(t)) + '</h3><ul>' + l.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '';
    const ex = p.mid === 'maths' && window.AmiDesMots && AmiDesMots.exemplesMathsHTML ? AmiDesMots.exemplesMathsHTML(id) : '';
    A.poser(A.barre('matieres') + '<main class="coin-anglais coin-maths fiche-cours controle-ecran"><h2>📖 ' + esc(nomDe(p.mid, id)) + '</h2>' +
      (F ? '<div lang="' + esc(F.lang || 'fr') + '">' + liste('🧠 L’essentiel', F.essentiel) + (F.exemple ? '<h3>' + esc(tx('✏️ Exemple corrigé')) + '</h3><p><strong>' + esc(F.exemple.enonce) + '</strong></p><ol>' + (F.exemple.etapes || []).map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>' : '') +
        liste('🧭 Méthode', F.methode) + liste('⚠️ Pièges', F.pieges) + '</div>' : (ex ? '' : '<p class="petit">' + esc(tx('Pas encore de fiche pour ce chapitre : les exemples corrigés et l’entraînement sont là.')) + '</p>')) + ex +
      '<div class="actions"><button class="moyen plein" data-a="controle-un" data-v="' + esc(id) + '">' + esc(tx('💪 Ce chapitre seulement')) + '</button> <button class="moyen" data-a="controle">' + esc(tx('↩️ Mon plan')) + '</button></div></main>');
  }
  // Questions des chapitres choisis, mélangées (maths : générées et corrigées par le calcul ; matières : banques et générateurs).
  function questions(mid, chs, n){
    const A = api(), graine = Math.floor(Math.random() * 1e9);
    if(mid === 'maths') return mathsOk() ? MATHS.serie(chs, n, graine, A.etatMaths().ton) : [];
    const niv = A.etatMatieres().niveau, par = Math.max(3, Math.ceil(n * 2 / chs.length)), l = [];
    for(const c of chs){ const m = MATIERES.trouver(mid), ch = m && m.chapitres.find(x => x.id === c), nv = ch && (ch.niv.includes(niv) ? niv : ch.niv[ch.niv.length - 1]); if(nv) l.push(...MATIERES.serie(mid, c, nv, par, graine + l.length, A.etatMaths().ton)); }
    const vus = new Set(), u = l.map(q => [Math.random(), q]).sort((a, b) => a[0] - b[0]).map(x => x[1]).filter(q => !vus.has(q.enonce) && vus.add(q.enonce));
    return u.slice(0, n);
  }
  function lancer(mode, seul){
    const A = api(), p = plan(); if(!p) return accueil();
    const chs = seul ? [seul] : p.chs, n = 20, liste = questions(p.mid, chs, n); if(!liste.length) return ecranPlan();
    const titre = mode === 'blanc' ? tx('📝 Contrôle blanc') : tx('🎯 Entraînement') + (seul ? ' · ' + nomDe(p.mid, seul) : '');
    const e = p.mid === 'maths' ? A.etatMaths() : null, rates = {};
    A.questionsGo(liste, { titre, retour:'matieres', prof:p.mid === 'maths', sujet:p.mid, ...(mode === 'blanc' ? { finA:Date.now() + 30 * 60000 } : {}),
      onReponse:(juste, q) => { if(!juste && q.chap) rates[q.chap] = (rates[q.chap] || 0) + 1; if(e && q.chap){ const s = e.chap[q.chap] || (e.chap[q.chap] = { ok:0, n:0 }); s.n++; if(juste) s.ok++; else A.noterErreur('maths:' + q.chap); A.garder(); } },
      fin:z => fin(z, mode, chs, rates) });
  }
  function fin(z, mode, chs, rates){
    const A = api(), esc = A.esc, p = plan(), faites = Math.max(1, Math.min(z.i, z.liste.length)), note = Math.round(20 * z.bonnes / faites * 2) / 2;
    A.J().plumes += z.bonnes; A.garder();
    // Les chapitres où l’on s’est le plus trompé pendant cette série : à revoir d’abord.
    const faibles = p ? chs.map(id => ({ id, s:score(p.mid, id) })).filter(x => rates[x.id] || (x.s != null && x.s < 60)).sort((a, b) => (rates[b.id] || 0) - (rates[a.id] || 0)).slice(0, 4) : [];
    A.poser(A.barre('matieres') + '<main class="centre controle-ecran"><div class="ami-moyen">' + A.ami(note >= 12 ? 'fete' : 'malin') + '</div><h2>' + esc(mode === 'blanc' ? tx('📝 Contrôle blanc') : tx('🎯 Entraînement')) + '</h2>' +
      '<p class="note-examen">' + esc(tx('Note : {0} / 20', String(note).replace('.', A.base().ui === 'en' ? '.' : ','))) + '</p><p>' + esc(tx('{0} bonne(s) réponse(s) sur {1}.', z.bonnes, faites)) + '</p>' +
      (faibles.length ? '<p>' + esc(tx('À revoir en priorité :')) + '</p><ul class="controle-plan">' + faibles.map(x => '<li><button class="chap" data-a="controle-reviser" data-v="' + esc(x.id) + '"><span>📖 ' + esc(nomDe(p.mid, x.id)) + '</span></button></li>').join('') + '</ul>' : '<p>' + esc(tx('Tout est solide : garde le rythme jusqu’au jour J. 😎')) + '</p>') +
      '<div class="actions serrees"><button class="moyen plein" data-a="' + (mode === 'blanc' ? 'controle-blanc' : 'controle-entrainer') + '">' + esc(tx('🔁 Recommencer')) + '</button><button class="moyen" data-a="controle">' + esc(tx('↩️ Mon plan')) + '</button></div></main>');
  }

  // ── Cartes et actions ──
  const carte = () => { const p = plan(), j = p && jours(p.date);
    return M.carte('controle', '', '🎯', tx('🎯 Préparer un contrôle').replace(/^🎯 /, ''), p ? tx('Reprendre : {0} chapitre(s), {1}', p.chs.length, nomMatiere(p.mid)) + (j != null && j >= 0 ? ' · J−' + j : '') : tx('Plusieurs chapitres d’un coup : colle la liste du prof, révise les leçons, entraîne-toi.')); };
  M.cartes.matiere.push(carte);
  if(M.cartes.maths) M.cartes.maths.push(() => '<div class="cartes-anglais">' + carte() + '</div>');
  Object.assign(M.actions, {
    'controle': () => { brouillon.mid = null; return plan() ? ecranPlan() : accueil(); },
    'controle-trouver': () => {
      const z = document.getElementById('controle-texte'), txt = z ? String(z.value).slice(0, 3000) : ''; brouillon.txt = txt;
      const mid = matiereDuTexte(txt) || (brouillon.mid && brouillon.mid !== '' ? brouillon.mid : mathsOk() ? 'maths' : null); if(!mid) return accueil();
      const t = detecter(mid, txt);
      return choix(mid, t, t.length ? tx('{0} chapitre(s) trouvé(s) dans ton texte : vérifie, puis ajoute ou retire ce qu’il faut.', t.length) : tx('Aucun chapitre reconnu dans ton texte : coche-les toi-même.'));
    },
    'controle-matiere': v => v === 'maths' ? (mathsOk() ? choix('maths') : accueil()) : window.MATIERES && MATIERES.trouver(v) ? choix(v) : accueil(),
    'controle-valider': () => {
      const mid = brouillon.mid, chs = [...document.querySelectorAll('input[name="controle-ch"]:checked')].map(x => x.value), d = (document.getElementById('controle-date') || {}).value || '';
      const ok = chapitresPar(mid).flatMap(g => g.chs).map(c => c.id), garde = chs.filter(id => ok.includes(id)).slice(0, 40);
      if(!garde.length){ const m = document.getElementById('controle-msg'); if(m) m.textContent = tx('Coche au moins un chapitre. 🙂'); return; }
      const A = api(); A.J().controle = { mid, chs:garde, date:/^\d{4}-\d{2}-\d{2}$/.test(d) ? d : '', cree:A.jour() }; A.garder(); brouillon.mid = null; return ecranPlan();
    },
    'controle-reviser': v => reviser(v),
    'controle-un': v => lancer('entrainer', v),
    'controle-entrainer': () => lancer('entrainer'),
    'controle-blanc': () => lancer('blanc'),
    'controle-effacer': () => { const A = api(); delete A.J().controle; A.garder(); brouillon = { mid:'', txt:'', coches:null }; return accueil(); }
  });
  window.AMI_CONTROLE = { detecter, matiereDuTexte, chapitresPar, questions, norm };
})();
