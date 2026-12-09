// Ami des mots — v10.53 : 🎯 COACH DU JOUR et ENTRAÎNEMENT SUR MESURE (moteur adaptatif : js/moteur-adaptatif.js).
// - Chaque réponse dans les matières et en maths est retenue par chapitre (12 dernières réponses + date) ;
//   les questions ratées sont notées pour revenir plus souvent.
// - v10.57 : le coach est rangé dans « 🧰 Outils pour réviser » (petite carte) ; un clic ouvre son écran.
//   Dans cet écran : un bilan qui dit où l'élève en est (maîtrise estimée, point fort, point à consolider)
//   et un plan du jour de 3 chapitres (à consolider, à revoir avant d'oublier, à découvrir dans sa classe).
// - « Entraînement sur mesure » : 20 questions réparties entre ces chapitres, les questions ratées reviennent ;
//   un chapitre presque parfait monte d'un cran (questions de la classe suivante quand elles existent).
// Tout reste sur l'appareil.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M) return;
  const api = () => M.api, tx = (...a) => M.tx(...a), AD = () => window.AMI_ADAPTATIF;
  M.textes({
    '🎯 Ton coach du jour':['🎯 Your coach for today', '🎯 Tu entrenador del día', '🎯 Dein Coach für heute', '🎯 Il tuo coach di oggi', '🎯 O teu treinador do dia'],
    'Fais une première série dans une matière : le coach te prépare ensuite un programme sur mesure, chaque jour.':['Do a first set in a subject: the coach will then prepare a tailor-made plan for you, every day.', 'Haz una primera serie en una asignatura: el entrenador te preparará después un programa a medida, cada día.', 'Mach eine erste Übungsreihe in einem Fach: Danach stellt dir der Coach jeden Tag ein Programm nach Maß zusammen.', 'Fai una prima serie in una materia: poi il coach ti preparerà un programma su misura, ogni giorno.', 'Faz uma primeira série numa disciplina: depois o treinador prepara-te um programa à medida, todos os dias.'],
    'Maîtrise estimée : {0}/20':['Estimated mastery: {0}/20', 'Dominio estimado: {0}/20', 'Geschätzte Beherrschung: {0}/20', 'Padronanza stimata: {0}/20', 'Domínio estimado: {0}/20'],
    '{0} chapitre(s) à revoir':['{0} chapter(s) to review', '{0} capítulo(s) por repasar', '{0} Kapitel zu wiederholen', '{0} capitolo/i da ripassare', '{0} capítulo(s) a rever'],
    '{0} maîtrisé(s)':['{0} mastered', '{0} dominado(s)', '{0} beherrscht', '{0} padroneggiato/i', '{0} dominado(s)'],
    '💪 Point fort : {0}':['💪 Strength: {0}', '💪 Punto fuerte: {0}', '💪 Stärke: {0}', '💪 Punto di forza: {0}', '💪 Ponto forte: {0}'],
    '🔧 À consolider : {0}':['🔧 To strengthen: {0}', '🔧 Por consolidar: {0}', '🔧 Zu festigen: {0}', '🔧 Da consolidare: {0}', '🔧 A consolidar: {0}'],
    'À consolider':['To strengthen', 'Por consolidar', 'Zu festigen', 'Da consolidare', 'A consolidar'],
    'À revoir avant d’oublier (vu il y a {0} j)':['Review before you forget (seen {0} days ago)', 'Repasa antes de olvidar (visto hace {0} días)', 'Wiederholen, bevor du es vergisst (vor {0} Tagen gesehen)', 'Ripassa prima di dimenticare (visto {0} giorni fa)', 'Revê antes de esquecer (visto há {0} dias)'],
    'À découvrir dans ta classe':['New in your class', 'Por descubrir en tu curso', 'Neu in deiner Klasse', 'Da scoprire nella tua classe', 'A descobrir na tua turma'],
    '🎯 Entraînement sur mesure (20 questions)':['🎯 Tailor-made practice (20 questions)', '🎯 Entrenamiento a medida (20 preguntas)', '🎯 Training nach Maß (20 Fragen)', '🎯 Allenamento su misura (20 domande)', '🎯 Treino à medida (20 perguntas)'],
    '🎯 Entraînement sur mesure':['🎯 Tailor-made practice', '🎯 Entrenamiento a medida', '🎯 Training nach Maß', '🎯 Allenamento su misura', '🎯 Treino à medida'],
    'Les questions ratées reviennent, et un chapitre presque parfait monte d’un cran.':['Missed questions come back, and a nearly perfect chapter goes up a level.', 'Las preguntas falladas vuelven, y un capítulo casi perfecto sube de nivel.', 'Verpasste Fragen kommen wieder, und ein fast perfektes Kapitel steigt eine Stufe auf.', 'Le domande sbagliate ritornano e un capitolo quasi perfetto sale di livello.', 'As perguntas erradas voltam e um capítulo quase perfeito sobe de nível.'],
    '{0} bonnes réponses sur {1}':['{0} correct answers out of {1}', '{0} respuestas correctas de {1}', '{0} richtige Antworten von {1}', '{0} risposte giuste su {1}', '{0} respostas certas em {1}'],
    '🚀 Prêt(e) pour un défi ?':['🚀 Ready for a challenge?', '🚀 ¿Listo/a para un reto?', '🚀 Bereit für eine Knobelei?', '🚀 Pronto/a per una sfida?', '🚀 Pronto/a para um desafio?'],
    'Tu maîtrises déjà {0} chapitre(s) : essaie le défi de ta classe, un niveau au-dessus du programme.':['You have already mastered {0} chapter(s): try your class challenge, one level above the curriculum.', 'Ya dominas {0} capítulo(s): prueba el reto de tu clase, un nivel por encima del programa.', 'Du beherrschst schon {0} Kapitel: Probier die Knobelei deiner Klasse, eine Stufe über dem Lehrplan.', 'Padroneggi già {0} capitolo/i: prova la sfida della tua classe, un livello sopra il programma.', 'Já dominas {0} capítulo(s): experimenta o desafio da tua turma, um nível acima do programa.'],
    'Ta maîtrise est solide : essaie le défi de ta classe, un niveau au-dessus du programme.':['Your mastery is solid: try your class challenge, one level above the curriculum.', 'Tu dominio es sólido: prueba el reto de tu clase, un nivel por encima del programa.', 'Du bist sicher: Probier die Knobelei deiner Klasse, eine Stufe über dem Lehrplan.', 'La tua padronanza è solida: prova la sfida della tua classe, un livello sopra il programma.', 'O teu domínio é sólido: experimenta o desafio da tua turma, um nível acima do programa.'],
    '📖 Revoir la leçon':['📖 Review the lesson', '📖 Repasar la lección', '📖 Lektion wiederholen', '📖 Ripassa la lezione', '📖 Rever a lição'],
    'Ton plan est mis à jour :':['Your plan has been updated:', 'Tu plan se ha actualizado:', 'Dein Plan wurde aktualisiert:', 'Il tuo piano è aggiornato:', 'O teu plano foi atualizado:'],
    'Mon coach du jour':['My coach for today', 'Mi entrenador del día', 'Mein Coach für heute', 'Il mio coach di oggi', 'O meu treinador do dia'],
    'Ton programme sur mesure : {0} chapitre(s) à travailler aujourd’hui':['Your tailor-made plan: {0} chapter(s) to work on today', 'Tu programa a medida: {0} capítulo(s) para trabajar hoy', 'Dein Programm nach Maß: {0} Kapitel für heute', 'Il tuo programma su misura: {0} capitolo/i da lavorare oggi', 'O teu programa à medida: {0} capítulo(s) para trabalhar hoje'],
    'Ton programme sur mesure, mis à jour chaque jour':['Your tailor-made plan, updated every day', 'Tu programa a medida, actualizado cada día', 'Dein Programm nach Maß, jeden Tag neu', 'Il tuo programma su misura, aggiornato ogni giorno', 'O teu programa à medida, atualizado todos os dias'],
    'Retour aux matières':['Back to subjects', 'Volver a las asignaturas', 'Zurück zu den Fächern', 'Torna alle materie', 'Voltar às disciplinas']
  });

  const NIVEAUX = ['CM1', 'CM2', '6e', '5e', '4e', '3e', '2nde', '1re', 'Tle'];   // v13.12 : CM1 et CM2
  const ETRANGER = /^(it|es|de|us|pt|gb)-/;
  const virg = x => String(x).replace('.', ',');
  const aujourdhui = () => AD().jourDe(Date.now());
  function memoire(){ const j = api().J(); if(!j.adapt || typeof j.adapt !== 'object') j.adapt = { v:1, c:{}, q:{} };
    if(!j.adapt.c || typeof j.adapt.c !== 'object') j.adapt.c = {}; if(!j.adapt.q || typeof j.adapt.q !== 'object') j.adapt.q = {}; return j.adapt; }
  const cleDe = q => q && q.chap ? (q.matiere ? 'mat:' + q.matiere + ':' + q.chap : window.MATHS && MATHS.disponible && MATHS.disponible(q.chap) ? 'maths:' + q.chap : null) : null;

  // 1. Chaque réponse.
  (M.hooks.question = M.hooks.question || []).push((juste, q) => {
    if(!AD()) return; const k = cleDe(q); if(!k) return;
    const mem = memoire(); mem.c[k] = AD().noter(mem.c[k], juste);
    if(q.id && /#\d+$/.test(q.id)){ if(!juste) mem.q[q.id] = (mem.q[q.id] || 0) + 1; else if(mem.q[q.id] > 1) mem.q[q.id]--; else delete mem.q[q.id];
      const cles = Object.keys(mem.q); if(cles.length > 400) for(const c of cles.slice(0, cles.length - 400)) delete mem.q[c]; }
  });

  // 2. Données pour le moteur.
  function stats(cle){ const j = api().J(), [s, a, b] = cle.split(':');
    return s === 'mat' ? (((j.matieres || {}).chap || {})[a + ':' + b]) : (((j.maths || {}).chap || {})[a]); }
  function existe(cle){ const [s, a, b] = cle.split(':'), MT = window.MATIERES;
    if(s === 'maths') return !!(window.MATHS && MATHS.disponible && MATHS.disponible(a));
    const m = MT && !ETRANGER.test(a) && MT.trouver(a); return !!(m && m.chapitres.some(c => c.id === b)); }
  function chapitresSuivis(){
    const j = api().J(), out = [], mem = memoire();
    for(const [k, v] of Object.entries((j.matieres || {}).chap || {})) if(v && v.n) out.push('mat:' + k);
    for(const [k, v] of Object.entries((j.maths || {}).chap || {})) if(v && v.n) out.push('maths:' + k);
    return out.filter(existe).map(cle => ({ cle, stats:stats(cle), memo:mem.c[cle] }));
  }
  function classe(){ const e = api().etatMatieres(); return NIVEAUX.includes(e.classe) ? e.classe : NIVEAUX.includes(e.niveau) ? e.niveau : '6e'; }
  function nouveaux(suivis){
    const MT = window.MATIERES, cl = classe(), deja = new Set(suivis.map(c => c.cle)), out = [];
    const ids = [...new Set(suivis.filter(c => c.cle.startsWith('mat:')).map(c => c.cle.split(':')[1]))];
    if(!ids.length) ids.push('francais');
    for(const id of ids){ if(!MT || !MT.trouver(id)) continue; let k = 0;
      for(const c of MT.chapitres(id, cl)){ const cle = 'mat:' + id + ':' + c.id; if(!deja.has(cle) && c.banque && c.banque.length){ out.push({ cle }); if(++k >= 2) break; } } }
    if(window.MATHS && (suivis.some(c => c.cle.startsWith('maths:')) || !suivis.length) && MATHS.NIVEAUX.includes(cl)){
      const c = MATHS.chapitresDe(cl).find(x => !deja.has('maths:' + x[0]) && MATHS.disponible(x[0])); if(c) out.push({ cle:'maths:' + c[0] }); }
    return out;
  }
  function nom(cle){ const [s, a, b] = cle.split(':'), MT = window.MATIERES;
    if(s === 'maths'){ if(window.MATHS) for(const nv of MATHS.NIVEAUX){ const c = MATHS.chapitresDe(nv).find(y => y[0] === a); if(c) return '🔢 ' + MATHS.tr.chap(c); } return a; }
    const m = MT && MT.trouver(a), c = m && m.chapitres.find(y => y.id === b); return c ? (m.ic || '📘') + ' ' + (MT.nomChap ? MT.nomChap(m, c) : c.nom) : b; }
  function bouton(cle){ const [s, a, b] = cle.split(':'), esc = api().esc;
    if(s === 'maths') return MATHS.carte.niveaux[api().etatMaths().niveau] && MATHS.carte.niveaux[api().etatMaths().niveau].chapitres.some(x => x[0] === a) ? ' data-a="maths-chap" data-v="' + esc(a) + '"' : ' data-a="maths"';
    return ' data-a="matiere-chap" data-v="' + esc(a + '|' + b) + '"'; }
  function calcul(max){ const suivis = chapitresSuivis(), j = aujourdhui();
    return { suivis, bilan:AD().bilan(suivis, j), plan:AD().plan(suivis, nouveaux(suivis), j, max || 3) }; }

  // v13.54 : défi proposé quand l’élève maîtrise déjà des chapitres (ou une maîtrise estimée ≥ 14/20) — le défi de sa classe
  // le moins travaillé (maths, logique, sciences) ; et, pour un chapitre à consolider, un accès direct à la leçon guidée.
  function defiPropose(bilan){
    const MT = window.MATIERES, m = MT && MT.trouver('defis'); if(!m || !bilan.reponses) return null;
    if(!(bilan.maitrises >= 1 || (bilan.sur20 != null && bilan.sur20 >= 14))) return null;
    const cl = classe(), chs = m.chapitres.filter(c => (c.niv || []).includes(cl)); if(!chs.length) return null;
    const st = (api().J().matieres || {}).chap || {}, n = c => (st['defis:' + c.id] || {}).n || 0;
    return chs.slice().sort((a, b) => n(a) - n(b))[0];
  }
  function leconDe(cle){ const [s, a, b] = cle.split(':'), AP = window.AMI_APPRENDRE; if(!AP || !AP.fiche) return null;
    const k = (s === 'maths' ? 'maths/' + a : a + '/' + b); try{ return AP.fiche(k) ? k : null; }catch(e){ return null; } }
  // 3. Le bilan et le plan (écran du coach).
  function carte(){
    if(!AD() || !window.MATIERES) return '';
    const esc = api().esc, { bilan, plan } = calcul(3);
    const raison = a => a.raison === 'fragile' ? '🔧 ' + tx('À consolider') : a.raison === 'oubli' ? '🔁 ' + tx('À revoir avant d’oublier (vu il y a {0} j)', a.etat.jours) : '✨ ' + tx('À découvrir dans ta classe');
    const chiffres = [bilan.sur20 != null ? tx('Maîtrise estimée : {0}/20', virg(bilan.sur20)) : '', bilan.aRevoir ? tx('{0} chapitre(s) à revoir', bilan.aRevoir) : '', bilan.maitrises ? tx('{0} maîtrisé(s)', bilan.maitrises) : ''].filter(Boolean);
    return '<section class="coach-du-jour" aria-label="' + esc(tx('🎯 Ton coach du jour')) + '"><h3>' + esc(tx('🎯 Ton coach du jour')) + '</h3>' +
      (!bilan.reponses ? '<p class="petit">' + esc(tx('Fais une première série dans une matière : le coach te prépare ensuite un programme sur mesure, chaque jour.')) + '</p>' :
        (chiffres.length ? '<p class="coach-chiffres">' + esc(chiffres.join(' · ')) + '</p>' : '') +
        (bilan.forts.length || bilan.faibles.length ? '<p class="petit">' + [bilan.forts.length ? esc(tx('💪 Point fort : {0}', nom(bilan.forts[0]))) : '', bilan.faibles.length ? esc(tx('🔧 À consolider : {0}', nom(bilan.faibles[0]))) : ''].filter(Boolean).join('<br>') + '</p>' : '')) +
      (plan.length ? '<ol class="coach-plan">' + plan.map(a => { const lc = a.raison === 'fragile' ? leconDe(a.cle) : null; return '<li><button class="chap"' + bouton(a.cle) + '><span>' + esc(nom(a.cle)) + '</span><em>' + esc(raison(a)) + '</em></button>' + (lc ? '<button class="moyen coach-lecon" data-a="apprendre" data-v="' + esc(lc) + '">' + esc(tx('📖 Revoir la leçon')) + '</button>' : '') + '</li>'; }).join('') + '</ol>' +
        '<div class="actions serrees"><button class="moyen plein" data-a="adapt-serie">' + esc(tx('🎯 Entraînement sur mesure (20 questions)')) + '</button></div>' +
        '<p class="petit">' + esc(tx('Les questions ratées reviennent, et un chapitre presque parfait monte d’un cran.')) + '</p>' : '') + (() => {
        const d = defiPropose(bilan); if(!d) return ''; const MT = window.MATIERES, m = MT.trouver('defis');
        return '<div class="coach-defi"><h4>' + esc(tx('🚀 Prêt(e) pour un défi ?')) + '</h4><p class="petit">' + esc(bilan.maitrises >= 1 ? tx('Tu maîtrises déjà {0} chapitre(s) : essaie le défi de ta classe, un niveau au-dessus du programme.', bilan.maitrises) : tx('Ta maîtrise est solide : essaie le défi de ta classe, un niveau au-dessus du programme.')) + '</p>' +
          '<button class="chap" data-a="matiere-chap" data-v="' + esc('defis|' + d.id) + '"><span>' + esc(m.ic + ' ' + (MT.nomChap ? MT.nomChap(m, d) : d.nom)) + '</span></button></div>'; })() + '</section>';
  }
  // v10.57 : une petite carte dans les outils de révision (plus de grand encadré en haut des matières).
  function petiteCarte(){
    if(!AD() || !window.MATIERES) return '';
    const esc = api().esc, n = calcul(3).plan.length;
    return M.carte('coach', '', '🎯', esc(tx('Mon coach du jour')), esc(n ? tx('Ton programme sur mesure : {0} chapitre(s) à travailler aujourd’hui', n) : tx('Ton programme sur mesure, mis à jour chaque jour')));
  }
  (M.cartes.matiere = M.cartes.matiere || []).unshift(petiteCarte);
  function ecran(){
    const A = api(), esc = A.esc;
    A.poser(A.barre('matieres') + '<main class="centre coach-ecran">' + carte() +
      '<div class="actions serrees"><button class="moyen" data-a="matieres">' + esc(tx('Retour aux matières')) + '</button></div></main>');
  }

  // 4. Entraînement sur mesure.
  function serie(){
    const A = api(), MT = window.MATIERES; if(!AD() || !MT) return A.matieresAccueil();
    const { plan } = calcul(4), mem = memoire(), ton = A.etatMaths().ton, cl = classe(), liste = [], vus = new Set();
    for(const { cle, n } of AD().repartir(plan, 20)){
      const [s, a, b] = cle.split(':'), graine = Math.floor(Math.random() * 1e9), monter = AD().rythme(mem.c[cle]) === 'monter';
      let l = [];
      if(s === 'maths') l = window.MATHS ? MATHS.serie([a], n, graine, ton) : [];
      else {
        const rates = Object.keys(mem.q).filter(k => k.startsWith(a + ':' + b + ':#')).map(k => +k.split('#')[1]).filter(Number.isInteger);
        const niv = monter && NIVEAUX.indexOf(cl) >= 0 && NIVEAUX.indexOf(cl) < NIVEAUX.length - 1 ? NIVEAUX[NIVEAUX.indexOf(cl) + 1] : cl;
        l = MT.serieParts(a, rates.length ? [{ ch:b, idx:rates }, { ch:b }] : [{ ch:b }], niv, n, graine, ton);
        if(l.length < n && niv !== cl) l = l.concat(MT.serieParts(a, [{ ch:b }], cl, n - l.length, graine + 1, ton));
      }
      for(const q of l) if(!vus.has(q.enonce + '|' + q.bon)){ vus.add(q.enonce + '|' + q.bon); liste.push(q); }
    }
    if(!liste.length) return A.matieresAccueil();
    // Les chapitres alternent : jamais toute une série d'un seul coup.
    const groupes = {}; for(const q of liste){ const k = cleDe(q) || '?'; (groupes[k] = groupes[k] || []).push(q); }
    const ordre = []; const g = Object.values(groupes); for(let i = 0; ordre.length < liste.length; i++) for(const x of g) if(x[i]) ordre.push(x[i]);
    A.questionsGo(ordre.slice(0, 20), { titre:tx('🎯 Entraînement sur mesure'), retour:'matieres',
      onReponse:(juste, q) => { const k = cleDe(q); if(!k) return; const [s, a, b] = k.split(':');
        const e = s === 'maths' ? A.etatMaths() : A.etatMatieres(), cle = s === 'maths' ? a : a + ':' + b, st = e.chap[cle] || (e.chap[cle] = { ok:0, n:0 });
        st.n++; if(juste) st.ok++; else A.noterErreur(s === 'maths' ? 'maths:' + a : 'mat:' + a + ':' + b); A.garder(); },
      fin:z => fin(z) });
  }
  function fin(z){
    const A = api(), esc = A.esc; A.J().plumes += z.bonnes; A.garder();
    A.poser(A.barre('matieres') + '<main class="centre coach-fin"><h2>' + esc(tx('🎯 Entraînement sur mesure')) + '</h2><p class="gros-score">' + esc(tx('{0} bonnes réponses sur {1}', z.bonnes, z.liste.length)) + '</p>' +
      '<p>' + esc(tx('Ton plan est mis à jour :')) + '</p>' + carte() +
      '<div class="actions serrees"><button class="moyen" data-a="matieres">' + esc(tx('Retour aux matières')) + '</button></div></main>');
  }
  Object.assign(M.actions, { 'adapt-serie':() => serie(), coach:() => ecran() });
  window.AMI_COACH = { calcul, carte, memoire, defiPropose };
})();
