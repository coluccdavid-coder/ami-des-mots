// Ami des mots — v13.8 : 📖 « J’apprends » — la leçon guidée avant les exercices, et un rappel de cours dans chaque correction.
// 1. Quand on ouvre un chapitre jamais travaillé, l’appli propose de commencer par la leçon (réglage, activé par défaut).
// 2. La leçon guidée se fait en étapes courtes tirées de la fiche de cours du chapitre : l’essentiel (2 points par écran),
//    un exemple corrigé dévoilé étape par étape, la méthode et les pièges, puis 3 questions pour vérifier qu’on a compris.
//    2 bonnes réponses sur 3 : leçon validée ✅ (gardée sur l’appareil), et on passe à l’entraînement.
// 3. Après chaque réponse, « 📖 Rappel de cours » montre le point de la fiche le plus proche de la question (ouvert si on s’est trompé).
// Seulement quand la fiche existe dans la langue de l’élève. Rien n’est envoyé.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.textes) return;
  M.textes({
    '📖 J’apprends':['📖 I learn', '📖 Aprendo', '📖 Ich lerne', '📖 Imparo', '📖 Aprendo'],
    'Nouveau chapitre ! Tu commences par la leçon ?':['New chapter! Do you want to start with the lesson?', '¡Tema nuevo! ¿Empiezas por la lección?', 'Neues Kapitel! Fängst du mit der Lektion an?', 'Capitolo nuovo! Cominci dalla lezione?', 'Capítulo novo! Começas pela lição?'],
    'La leçon en quelques étapes, un exemple corrigé, puis 3 questions pour vérifier que tu as compris (environ 3 minutes).':['The lesson in a few steps, a worked example, then 3 questions to check you have understood (about 3 minutes).', 'La lección en unos pasos, un ejemplo resuelto y luego 3 preguntas para comprobar que lo has entendido (unos 3 minutos).', 'Die Lektion in wenigen Schritten, ein gelöstes Beispiel, dann 3 Fragen, ob du es verstanden hast (etwa 3 Minuten).', 'La lezione in pochi passi, un esempio svolto, poi 3 domande per verificare che hai capito (circa 3 minuti).', 'A lição em poucos passos, um exemplo resolvido e depois 3 perguntas para verificar se percebeste (cerca de 3 minutos).'],
    '📖 Commencer par la leçon':['📖 Start with the lesson', '📖 Empezar por la lección', '📖 Mit der Lektion anfangen', '📖 Comincia dalla lezione', '📖 Começar pela lição'],
    '▶ Directement les exercices':['▶ Straight to the exercises', '▶ Directamente a los ejercicios', '▶ Direkt zu den Übungen', '▶ Direttamente agli esercizi', '▶ Diretamente aos exercícios'],
    'Étape {0} sur {1}':['Step {0} of {1}', 'Paso {0} de {1}', 'Schritt {0} von {1}', 'Passo {0} di {1}', 'Passo {0} de {1}'],
    '🧠 L’essentiel':['🧠 Key points', '🧠 Lo esencial', '🧠 Das Wichtigste', '🧠 L’essenziale', '🧠 O essencial'],
    '✏️ Exemple corrigé':['✏️ Worked example', '✏️ Ejemplo resuelto', '✏️ Gelöstes Beispiel', '✏️ Esempio svolto', '✏️ Exemplo resolvido'],
    'Cherche d’abord dans ta tête, puis dévoile la correction étape par étape.':['Think about it first, then reveal the solution step by step.', 'Piénsalo primero y luego descubre la corrección paso a paso.', 'Denk zuerst selbst nach, dann deck die Lösung Schritt für Schritt auf.', 'Pensaci prima, poi scopri la correzione passo dopo passo.', 'Pensa primeiro e depois revela a correção passo a passo.'],
    '👀 Étape suivante de la correction':['👀 Next step of the solution', '👀 Siguiente paso de la corrección', '👀 Nächster Schritt der Lösung', '👀 Passo successivo della correzione', '👀 Passo seguinte da correção'],
    '🧭 Méthode':['🧭 Method', '🧭 Método', '🧭 Methode', '🧭 Metodo', '🧭 Método'],
    '⚠️ Pièges':['⚠️ Traps', '⚠️ Trampas', '⚠️ Fallen', '⚠️ Trappole', '⚠️ Armadilhas'],
    '← Précédent':['← Back', '← Anterior', '← Zurück', '← Indietro', '← Anterior'],
    'Suivant →':['Next →', 'Siguiente →', 'Weiter →', 'Avanti →', 'Seguinte →'],
    '✅ Vérifier que j’ai compris (3 questions)':['✅ Check I have understood (3 questions)', '✅ Comprobar que lo he entendido (3 preguntas)', '✅ Prüfen, ob ich es verstanden habe (3 Fragen)', '✅ Verificare che ho capito (3 domande)', '✅ Verificar se percebi (3 perguntas)'],
    '✅ Vérifie que tu as compris':['✅ Check you have understood', '✅ Comprueba que lo has entendido', '✅ Prüf, ob du es verstanden hast', '✅ Verifica di aver capito', '✅ Verifica se percebeste'],
    'Leçon validée ! Tu es prêt(e) pour l’entraînement. ✅':['Lesson complete! You are ready to practise. ✅', '¡Lección superada! Ya puedes practicar. ✅', 'Lektion geschafft! Du bist bereit zum Üben. ✅', 'Lezione superata! Sei pronto/a per allenarti. ✅', 'Lição concluída! Estás pronto/a para treinar. ✅'],
    'Pas encore tout à fait : relis la leçon une fois, ça vaut le coup. 🙂':['Not quite yet: read the lesson once more, it is worth it. 🙂', 'Todavía no del todo: relee la lección una vez, merece la pena. 🙂', 'Noch nicht ganz: Lies die Lektion noch einmal, es lohnt sich. 🙂', 'Non ancora del tutto: rileggi la lezione una volta, ne vale la pena. 🙂', 'Ainda não totalmente: relê a lição uma vez, vale a pena. 🙂'],
    '{0} / {1} juste(s)':['{0} / {1} right', '{0} / {1} correcta(s)', '{0} / {1} richtig', '{0} / {1} giusta/e', '{0} / {1} certa(s)'],
    '💪 M’entraîner sur ce chapitre':['💪 Practise this chapter', '💪 Practicar este tema', '💪 Dieses Kapitel üben', '💪 Allenarmi su questo capitolo', '💪 Treinar este capítulo'],
    '📖 Revoir la leçon':['📖 Review the lesson', '📖 Repasar la lección', '📖 Lektion wiederholen', '📖 Rivedere la lezione', '📖 Rever a lição'],
    '📖 Rappel de cours':['📖 Lesson reminder', '📖 Recordatorio de la lección', '📖 Erinnerung an die Lektion', '📖 Promemoria della lezione', '📖 Lembrete da lição'],
    '📖 La leçon guidée':['📖 The guided lesson', '📖 La lección guiada', '📖 Die geführte Lektion', '📖 La lezione guidata', '📖 A lição guiada'],
    '📖 Leçon avant un nouveau chapitre : activée':['📖 Lesson before a new chapter: on', '📖 Lección antes de un tema nuevo: activada', '📖 Lektion vor einem neuen Kapitel: an', '📖 Lezione prima di un capitolo nuovo: attiva', '📖 Lição antes de um capítulo novo: ativada'],
    '📖 Leçon avant un nouveau chapitre : désactivée':['📖 Lesson before a new chapter: off', '📖 Lección antes de un tema nuevo: desactivada', '📖 Lektion vor einem neuen Kapitel: aus', '📖 Lezione prima di un capitolo nuovo: disattiva', '📖 Lição antes de um capítulo novo: desativada'],
    'Quand un chapitre n’a jamais été travaillé, l’appli propose d’abord sa leçon guidée.':['When a chapter has never been worked on, the app first offers its guided lesson.', 'Cuando un tema nunca se ha trabajado, la app propone primero su lección guiada.', 'Wenn ein Kapitel noch nie geübt wurde, bietet die App zuerst die geführte Lektion an.', 'Quando un capitolo non è mai stato studiato, l’app propone prima la sua lezione guidata.', 'Quando um capítulo nunca foi trabalhado, a app propõe primeiro a lição guiada.']
  });
  const tx = (...a) => M.tx(...a), api = () => M.api;
  const LANGUE = () => api().base().ui || 'fr';
  // ── Fiche, nom et état du chapitre ──
  const fiche = cle => { const C = window.AMI_COURS, ui = LANGUE(); if(!C || !C.get || !C.a || !C.a(cle)) return null; if(ui !== 'fr' && !(C.traduite && C.traduite(cle, ui))) return null;
    const F = C.get(cle, ui); return F && Array.isArray(F.essentiel) && F.essentiel.length ? F : null; };
  const decoupe = cle => { const i = String(cle).indexOf('/'); return [cle.slice(0, i), cle.slice(i + 1)]; };
  function nom(cle){ const [mid, cid] = decoupe(cle);
    try{ if(mid === 'maths'){ const n = api().etatMaths().niveau, c = (MATHS.carte.niveaux[n] || { chapitres:[] }).chapitres.find(x => x[0] === cid) || Object.values(MATHS.carte.niveaux).flatMap(x => x.chapitres).find(x => x[0] === cid); return c ? MATHS.tr.chap(c) : cid; }
      const m = MATIERES.trouver(mid), c = m && m.chapitres.find(x => x.id === cid); return c ? MATIERES.nomChap(m, c) : cid; }catch(e){ return cid; } }
  function travaille(cle){ const [mid, cid] = decoupe(cle), A = api();
    const s = mid === 'maths' ? (A.etatMaths().chap || {})[cid] : (A.etatMatieres().chap || {})[mid + ':' + cid]; return !!(s && s.n > 0); }
  const lecons = () => { const j = api().J(); if(!j.lecons || typeof j.lecons !== 'object') j.lecons = {}; return j.lecons; };
  // Réglage de l’élève ; sinon CONFIG_JEU.LECON_AUTO (activé par défaut).
  const auto = () => { const v = api().J().leconsAuto; return typeof v === 'boolean' ? v : !(window.CONFIG_JEU && CONFIG_JEU.LECON_AUTO === false); };
  const proposer = cle => auto() && !lecons()[cle] && !travaille(cle) && !!fiche(cle);
  // ── L’action d’origine (ouvrir les exercices du chapitre), appelée en masquant un instant la nôtre ──
  function origine(a, v){ const f = M.actions[a]; delete M.actions[a]; const b = document.createElement('button'); b.dataset.a = a; b.dataset.v = v; b.hidden = true; document.body.appendChild(b); try{ b.click(); } finally { b.remove(); M.actions[a] = f; } }
  const cleDe = (a, v) => a === 'maths-chap' ? 'maths/' + v : String(v).replace('|', '/');
  const ouvrirExercices = cle => { const [mid, cid] = decoupe(cle); return mid === 'maths' ? origine('maths-chap', cid) : origine('matiere-chap', mid + '|' + cid); };
  const retour = cle => decoupe(cle)[0] === 'maths' ? 'maths' : 'matieres';
  // ── Écrans ──
  function ecranChoix(cle){
    const A = api(), esc = A.esc;
    A.poser(A.barre(retour(cle)) + '<main class="centre apprendre-ecran"><div class="ami-moyen">' + A.ami('malin') + '</div><h2>' + esc(nom(cle)) + '</h2><p class="pieges-intro">' + esc(tx('Nouveau chapitre ! Tu commences par la leçon ?')) + '</p>' +
      '<p class="petit">' + esc(tx('La leçon en quelques étapes, un exemple corrigé, puis 3 questions pour vérifier que tu as compris (environ 3 minutes).')) + '</p>' +
      '<div class="actions"><button class="gros" data-a="apprendre" data-v="' + esc(cle) + '">' + esc(tx('📖 Commencer par la leçon')) + '</button><button class="moyen" data-a="apprendre-passer" data-v="' + esc(cle) + '">' + esc(tx('▶ Directement les exercices')) + '</button></div></main>');
  }
  let cours = null;   // { cle, F, etapes:[…], i, vus }
  function etapes(F){ const l = [], E = F.essentiel; for(let k = 0; k < E.length; k += 2) l.push({ t:'essentiel', points:E.slice(k, k + 2) });
    if(F.exemple && F.exemple.enonce) l.push({ t:'exemple' }); if((F.methode || []).length || (F.pieges || []).length) l.push({ t:'methode' }); return l; }
  function lecon(cle, i){
    const A = api(), esc = A.esc, F = fiche(cle); if(!F) return ouvrirExercices(cle);
    if(!cours || cours.cle !== cle) cours = { cle, F, etapes:etapes(F), i:0, vus:0 };
    cours.i = Math.max(0, Math.min(cours.etapes.length - 1, i == null ? cours.i : i)); const e = cours.etapes[cours.i], n = cours.etapes.length, liste = l => '<ul>' + l.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
    let corps = '';
    if(e.t === 'essentiel') corps = '<h3>' + esc(tx('🧠 L’essentiel')) + '</h3>' + liste(e.points);
    else if(e.t === 'exemple'){ const et = F.exemple.etapes || [], v = Math.min(cours.vus, et.length);
      corps = '<h3>' + esc(tx('✏️ Exemple corrigé')) + '</h3><p><strong>' + esc(F.exemple.enonce) + '</strong></p><p class="petit">' + esc(tx('Cherche d’abord dans ta tête, puis dévoile la correction étape par étape.')) + '</p>' +
        '<ol class="apprendre-etapes">' + et.slice(0, v).map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>' + (v < et.length ? '<p><button class="moyen" data-a="apprendre-voir">' + esc(tx('👀 Étape suivante de la correction')) + '</button></p>' : ''); }
    else corps = ((F.methode || []).length ? '<h3>' + esc(tx('🧭 Méthode')) + '</h3>' + liste(F.methode) : '') + ((F.pieges || []).length ? '<h3>' + esc(tx('⚠️ Pièges')) + '</h3>' + liste(F.pieges) : '') + (F.vanne ? '<p class="petit">🦜 ' + esc(F.vanne) + '</p>' : '');
    const dernier = cours.i === n - 1;
    A.poser(A.barre(retour(cle)) + '<main class="coin-anglais fiche-cours apprendre-ecran" lang="' + esc(F.lang || 'fr') + '"><h2>' + esc(tx('📖 J’apprends')) + ' · ' + esc(F.titre || nom(cle)) + '</h2>' +
      '<p class="apprendre-progres">' + esc(tx('Étape {0} sur {1}', cours.i + 1, n)) + '</p><p class="saison-barre apprendre-barre" aria-hidden="true"><i style="width:' + Math.round(100 * (cours.i + 1) / n) + '%"></i></p>' + corps +
      '<div class="actions serrees">' + (cours.i > 0 ? '<button class="moyen" data-a="apprendre-aller" data-v="' + (cours.i - 1) + '">' + esc(tx('← Précédent')) + '</button>' : '') +
      (dernier ? '<button class="moyen plein" data-a="apprendre-verifier">' + esc(tx('✅ Vérifier que j’ai compris (3 questions)')) + '</button>' : '<button class="moyen plein" data-a="apprendre-aller" data-v="' + (cours.i + 1) + '">' + esc(tx('Suivant →')) + '</button>') + '</div></main>');
  }
  function questions(cle, n){ const [mid, cid] = decoupe(cle), A = api(), g = Math.floor(Math.random() * 1e9);
    try{ return mid === 'maths' ? MATHS.serie(cid, n, g, A.etatMaths().ton) : A.serieMatiere(mid, cid, n); }catch(e){ return []; } }
  function verifier(){
    const A = api(); if(!cours) return; const cle = cours.cle, l = questions(cle, 3); if(!l.length) return fin(cle, 0, 0);
    const [mid] = decoupe(cle);
    A.questionsGo(l, { titre:tx('✅ Vérifie que tu as compris'), retour:retour(cle), prof:mid === 'maths', sujet:mid, fin:z => fin(cle, z.bonnes, Math.max(1, Math.min(z.i, z.liste.length))) });
  }
  function fin(cle, bonnes, n){
    const A = api(), esc = A.esc, ok = n === 0 || bonnes >= Math.ceil(2 * n / 3);
    lecons()[cle] = { d:A.jour(), ok:ok ? 1 : 0 }; A.garder();
    A.poser(A.barre(retour(cle)) + '<main class="centre apprendre-ecran"><div class="ami-moyen">' + A.ami(ok ? 'fete' : 'malin') + '</div><h2>' + esc(nom(cle)) + '</h2>' +
      (n ? '<p class="note-examen">' + esc(tx('{0} / {1} juste(s)', bonnes, n)) + '</p>' : '') + '<p>' + esc(ok ? tx('Leçon validée ! Tu es prêt(e) pour l’entraînement. ✅') : tx('Pas encore tout à fait : relis la leçon une fois, ça vaut le coup. 🙂')) + '</p>' +
      '<div class="actions">' + (ok ? '' : '<button class="moyen plein" data-a="apprendre" data-v="' + esc(cle) + '">' + esc(tx('📖 Revoir la leçon')) + '</button>') +
      '<button class="' + (ok ? 'gros' : 'moyen') + '" data-a="apprendre-exercices" data-v="' + esc(cle) + '">' + esc(tx('💪 M’entraîner sur ce chapitre')) + '</button>' + (ok ? '<button class="moyen" data-a="apprendre" data-v="' + esc(cle) + '">' + esc(tx('📖 Revoir la leçon')) + '</button>' : '') + '</div></main>');
  }
  // ── Rappel de cours dans la correction ──
  const mots = s => new Set(String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/).filter(w => w.length >= 5));
  function rappel(q, juste, z){
    const mid = q.matiere || (z && z.prof ? 'maths' : ''), cid = q.chap; if(!mid || !cid || (q.lang && q.lang !== LANGUE())) return '';
    const cle = mid + '/' + cid, F = fiche(cle); if(!F) return '';
    const cible = mots([q.enonce, q.bon, q.regle].join(' ')), regle = String(q.regle || '').trim();
    let best = null, score = -1; for(const p of F.essentiel){ if(String(p).trim() === regle) continue; const w = mots(p); let s = 0; for(const x of w) if(cible.has(x)) s++; if(s > score){ score = s; best = p; } }
    if(!best || score < 1) return '';
    const esc = api().esc;
    return '<details class="rappel-cours"' + (juste ? '' : ' open') + '><summary>' + esc(tx('📖 Rappel de cours')) + '</summary><p>' + esc(best) + '</p></details>';
  }
  (M.hooks.correction = M.hooks.correction || []).push(rappel);
  // ── Réglage ──
  const carteReglage = ecran => '<div class="cartes-anglais">' + M.carte('apprendre-auto', ecran, '📖', api().esc(tx(auto() ? '📖 Leçon avant un nouveau chapitre : activée' : '📖 Leçon avant un nouveau chapitre : désactivée')).replace(/^📖 /, ''), api().esc(tx('Quand un chapitre n’a jamais été travaillé, l’appli propose d’abord sa leçon guidée.'))) + '</div>';
  if(!M.cartes.reglages) M.cartes.reglages = [];
  M.cartes.reglages.push(() => carteReglage('reglages'));
  // ── Actions ──
  const intercepter = a => v => { const cle = cleDe(a, v); return proposer(cle) ? ecranChoix(cle) : origine(a, v); };
  Object.assign(M.actions, {
    'matiere-chap':intercepter('matiere-chap'),
    'maths-chap':intercepter('maths-chap'),
    'apprendre':v => { cours = null; return lecon(String(v), 0); },
    'apprendre-aller':v => lecon(cours && cours.cle, +v),
    'apprendre-voir':() => { if(cours){ cours.vus++; lecon(cours.cle); } },
    'apprendre-verifier':() => verifier(),
    'apprendre-passer':v => { lecons()[v] = { d:api().jour(), passe:1 }; api().garder(); return ouvrirExercices(String(v)); },
    'apprendre-exercices':v => ouvrirExercices(String(v)),
    'apprendre-auto':v => { const A = api(), j = A.J(); j.leconsAuto = !auto(); A.garder(); return v === 'reglages' && A.reglages ? A.reglages() : A.matieresAccueil(); }
  });
  window.AMI_APPRENDRE = { fiche, proposer, etapes, rappel, nom };
})();
