// Ami des mots — v13.55 : 🧭 BILAN DE RENTRÉE — un test d’environ 15 minutes qui situe l’élève dans sa classe.
// - 20 questions du programme de sa classe : 5 de français (de philosophie en terminale), 5 de maths, 10 réparties entre trois autres matières de la classe.
// - Chaque réponse nourrit aussi le coach du jour (mêmes statistiques par chapitre que les séries ordinaires) :
//   dès la fin du bilan, le coach a un plan sur mesure, sans attendre plusieurs séances.
// - Résultat par matière : « au-dessus » (≥ 80 %) → défi de la classe proposé ; « dans le rythme » (50-79 %) ;
//   « à consolider » (< 50 %) → leçon guidée du chapitre le plus raté.
// - Le dernier bilan est gardé sur l’appareil (date, classe, score par matière) et rappelé sur la carte. Rien n’est envoyé.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.textes) return;
  M.textes({
    '🧭 Mon bilan de rentrée':['🧭 My start-of-year check', '🧭 Mi evaluación de inicio de curso', '🧭 Mein Check zum Schuljahresbeginn', '🧭 Il mio bilancio di inizio anno', '🧭 O meu balanço de início de ano'],
    'Environ 15 minutes pour savoir où tu en es dans ta classe : ton coach se règle tout de suite.':['About 15 minutes to see where you stand in your class: your coach adjusts straight away.', 'Unos 15 minutos para saber dónde estás en tu curso: tu entrenador se ajusta enseguida.', 'Etwa 15 Minuten, um zu sehen, wo du in deiner Klasse stehst: Dein Coach stellt sich sofort ein.', 'Circa 15 minuti per sapere a che punto sei nella tua classe: il tuo coach si regola subito.', 'Cerca de 15 minutos para saberes em que ponto estás na tua turma: o teu treinador ajusta-se logo.'],
    'Dernier bilan ({0}, {1}) : {2}/20':['Last check ({0}, {1}): {2}/20', 'Última evaluación ({0}, {1}): {2}/20', 'Letzter Check ({0}, {1}): {2}/20', 'Ultimo bilancio ({0}, {1}): {2}/20', 'Último balanço ({0}, {1}): {2}/20'],
    '🧭 Bilan de rentrée · {0}':['🧭 Start-of-year check · {0}', '🧭 Evaluación de inicio · {0}', '🧭 Check zum Schuljahresbeginn · {0}', '🧭 Bilancio di inizio anno · {0}', '🧭 Balanço de início de ano · {0}'],
    '20 questions de ta classe, en français, en maths et dans trois autres matières. Pas de chrono : prends ton temps, et réponds « au feeling » si tu ne sais pas.':['20 questions from your class, in French, maths and three other subjects. No timer: take your time, and go with your gut if you do not know.', '20 preguntas de tu curso, de francés, matemáticas y otras tres asignaturas. Sin cronómetro: tómate tu tiempo y responde por intuición si no lo sabes.', '20 Fragen aus deiner Klasse, in Französisch, Mathe und drei weiteren Fächern. Keine Uhr: Lass dir Zeit und antworte nach Gefühl, wenn du es nicht weißt.', '20 domande della tua classe, di francese, matematica e altre tre materie. Niente cronometro: prenditi il tuo tempo e rispondi d’istinto se non lo sai.', '20 perguntas da tua turma, de francês, matemática e outras três disciplinas. Sem cronómetro: leva o teu tempo e responde por intuição se não souberes.'],
    '▶ Commencer le bilan':['▶ Start the check', '▶ Empezar la evaluación', '▶ Check starten', '▶ Inizia il bilancio', '▶ Começar o balanço'],
    '🧭 Ton bilan de rentrée':['🧭 Your start-of-year check', '🧭 Tu evaluación de inicio de curso', '🧭 Dein Check zum Schuljahresbeginn', '🧭 Il tuo bilancio di inizio anno', '🧭 O teu balanço de início de ano'],
    '{0}/20 au total':['{0}/20 overall', '{0}/20 en total', '{0}/20 insgesamt', '{0}/20 in totale', '{0}/20 no total'],
    '🚀 Au-dessus du niveau':['🚀 Above the level', '🚀 Por encima del nivel', '🚀 Über dem Niveau', '🚀 Sopra il livello', '🚀 Acima do nível'],
    '✅ Dans le rythme':['✅ On track', '✅ Al ritmo', '✅ Im Takt', '✅ Al passo', '✅ No ritmo'],
    '🔧 À consolider':['🔧 Needs work', '🔧 A reforzar', '🔧 Zu festigen', '🔧 Da consolidare', '🔧 A consolidar'],
    '🚀 Défi de ta classe':['🚀 Your class challenge', '🚀 Reto de tu curso', '🚀 Knobelei deiner Klasse', '🚀 Sfida della tua classe', '🚀 Desafio da tua turma'],
    '📖 Leçon : {0}':['📖 Lesson: {0}', '📖 Lección: {0}', '📖 Lektion: {0}', '📖 Lezione: {0}', '📖 Lição: {0}'],
    'Ton coach du jour a déjà préparé ton programme :':['Your coach has already prepared your plan:', 'Tu entrenador ya ha preparado tu programa:', 'Dein Coach hat dein Programm schon vorbereitet:', 'Il tuo coach ha già preparato il tuo programma:', 'O teu treinador já preparou o teu programa:'],
    'Le bilan a besoin d’une classe et de questions : choisis ta classe dans les matières.':['The check needs a class and questions: choose your class in the subjects.', 'La evaluación necesita un curso y preguntas: elige tu curso en las asignaturas.', 'Der Check braucht eine Klasse und Fragen: Wähle deine Klasse bei den Fächern.', 'Il bilancio ha bisogno di una classe e di domande: scegli la tua classe nelle materie.', 'O balanço precisa de uma turma e de perguntas: escolhe a tua turma nas disciplinas.'],
    'Retour aux matières':['Back to subjects', 'Volver a las asignaturas', 'Zurück zu den Fächern', 'Torna alle materie', 'Voltar às disciplinas']
  });
  const api = () => M.api, tx = (...a) => M.tx(...a);
  const NIVEAUX = ['CM1', 'CM2', '6e', '5e', '4e', '3e', '2nde', '1re', 'Tle'];
  const AUTRES = ['histoire', 'svt', 'physique', 'langlais', 'techno', 'ses', 'philo', 'hggsp'];
  const virg = x => String(x).replace('.', ',');
  function classe(){ const e = api().etatMatieres(); return NIVEAUX.includes(e.classe) ? e.classe : NIVEAUX.includes(e.niveau) ? e.niveau : null; }
  function dernier(){ const b = api().J().bilanRentree; return b && typeof b === 'object' && b.cl && b.m && typeof b.m === 'object' ? b : null; }
  const total = b => { let ok = 0, n = 0; for(const [o, k] of Object.values(b.m)){ ok += +o || 0; n += +k || 0; } return n ? Math.round(20 * ok / n * 10) / 10 : 0; };

  // 1. Les 20 questions : 5 de français, 5 de maths, 10 dans trois autres matières de la classe.
  function questions(cl){
    const MT = window.MATIERES, A = api(), ton = A.etatMaths().ton, g = () => Math.floor(Math.random() * 1e9), out = [], vus = new Set();
    const prendre = (l, n) => { let k = 0; for(const q of l){ if(k >= n) break; const c = q.enonce + '|' + q.bon; if(!vus.has(c)){ vus.add(c); out.push(q); k++; } } return k; };
    const matiere = (id, n) => MT && MT.trouver(id) && MT.chapitres(id, cl).some(c => !c.theme) ? prendre(MT.serie(id, 'melange', cl, n + 4, g(), ton), n) : 0;
    let reste = 20;
    const lettres = MT && MT.chapitres('francais', cl).some(c => !c.theme) ? 'francais' : 'philo';   // en terminale, la philosophie prend la place du français
    reste -= matiere(lettres, 5);
    if(window.MATHS && MATHS.NIVEAUX && MATHS.NIVEAUX.includes(cl)) reste -= prendre(MATHS.serie(cl, 9, g(), ton), 5);
    const autres = AUTRES.filter(id => id !== lettres && MT && MT.trouver(id) && MT.chapitres(id, cl).some(c => !c.theme)).slice(0, 3);
    autres.forEach((id, i) => { reste -= matiere(id, Math.ceil(reste / (autres.length - i))); });
    // Mélange : on alterne les matières.
    const gr = {}; for(const q of out){ const k = q.matiere || 'maths'; (gr[k] = gr[k] || []).push(q); }
    const ordre = [], G = Object.values(gr); for(let i = 0; ordre.length < out.length; i++) for(const x of G) if(x[i]) ordre.push(x[i]);
    return ordre.slice(0, 20);
  }

  // 2. Écrans.
  function petiteCarte(){
    const esc = api().esc, b = dernier();
    return M.carte('bilan-rentree', '', '🧭', esc(tx('🧭 Mon bilan de rentrée')).replace(/^🧭 /, ''), esc(b ? tx('Dernier bilan ({0}, {1}) : {2}/20', b.d, b.cl, virg(total(b))) : tx('Environ 15 minutes pour savoir où tu en es dans ta classe : ton coach se règle tout de suite.')));
  }
  (M.cartes.matiere = M.cartes.matiere || []).push(petiteCarte);
  function accueil(){
    const A = api(), esc = A.esc, cl = classe();
    if(!cl) return A.poser(A.barre('matieres') + '<main class="centre bilan-rentree"><h2>' + esc(tx('🧭 Mon bilan de rentrée')) + '</h2><p>' + esc(tx('Le bilan a besoin d’une classe et de questions : choisis ta classe dans les matières.')) + '</p><div class="actions serrees"><button class="moyen" data-a="matieres">' + esc(tx('Retour aux matières')) + '</button></div></main>');
    A.poser(A.barre('matieres') + '<main class="centre bilan-rentree"><h2>' + esc(tx('🧭 Bilan de rentrée · {0}', cl)) + '</h2><p>' + esc(tx('20 questions de ta classe, en français, en maths et dans trois autres matières. Pas de chrono : prends ton temps, et réponds « au feeling » si tu ne sais pas.')) + '</p>' +
      '<div class="actions serrees"><button class="moyen plein" data-a="bilan-go">' + esc(tx('▶ Commencer le bilan')) + '</button><button class="moyen" data-a="matieres">' + esc(tx('Retour aux matières')) + '</button></div></main>');
  }
  function lancer(){
    const A = api(), cl = classe(); if(!cl) return accueil();
    const liste = questions(cl); if(liste.length < 10) return accueil();
    const res = {}, rates = {};
    A.questionsGo(liste, { titre:tx('🧭 Bilan de rentrée · {0}', cl), retour:'matieres',
      onReponse:(juste, q) => {
        const id = q.matiere || 'maths', r = res[id] || (res[id] = [0, 0]); r[1]++; if(juste) r[0]++;
        const maths = !q.matiere, e = maths ? A.etatMaths() : A.etatMatieres(), cle = maths ? q.chap : q.matiere + ':' + q.chap;
        if(q.chap){ const st = e.chap[cle] || (e.chap[cle] = { ok:0, n:0 }); st.n++; if(juste) st.ok++; else { A.noterErreur(maths ? 'maths:' + q.chap : 'mat:' + q.matiere + ':' + q.chap); const k = maths ? 'maths/' + q.chap : q.matiere + '/' + q.chap; rates[k] = (rates[k] || 0) + 1; } }
        A.garder(); },
      fin:z => fin(z, cl, res, rates) });
  }
  function nomMatiere(id){ const MT = window.MATIERES, m = MT && MT.trouver(id); return id === 'maths' ? '🔢 ' + (tx('Maths') || 'Maths') : m ? (m.ic || '📘') + ' ' + (MT.nom ? MT.nom(m) : m.nom) : id; }
  function fin(z, cl, res, rates){
    const A = api(), esc = A.esc, MT = window.MATIERES, AP = window.AMI_APPRENDRE;
    const b = { d:A.jour ? A.jour() : new Date().toISOString().slice(0, 10), cl, m:res }; A.J().bilanRentree = b; A.J().plumes += z.bonnes; A.garder();
    const defis = MT && MT.trouver('defis'), defi = defis && defis.chapitres.find(c => (c.niv || []).includes(cl));
    const lignes = Object.entries(res).map(([id, [ok, n]]) => {
      const p = n ? ok / n : 0, etat = p >= .8 ? '🚀 Au-dessus du niveau' : p >= .5 ? '✅ Dans le rythme' : '🔧 À consolider';
      let action = '';
      if(p < .5 && AP && AP.fiche){ const k = Object.keys(rates).filter(x => x.startsWith(id + '/')).sort((a, c) => rates[c] - rates[a])[0];
        if(k && AP.fiche(k)){ const [mid, cid] = k.split('/'), m = MT && MT.trouver(mid), c = m && m.chapitres.find(x => x.id === cid), nm = c ? (MT.nomChap ? MT.nomChap(m, c) : c.nom) : cid;
          action = '<button class="moyen" data-a="apprendre" data-v="' + esc(k) + '">' + esc(tx('📖 Leçon : {0}', nm)) + '</button>'; } }
      return '<li><span>' + esc(nomMatiere(id)) + '</span> <strong>' + ok + '/' + n + '</strong> <em>' + esc(tx(etat)) + '</em>' + action + '</li>';
    }).join('');
    const auDessus = Object.values(res).some(([ok, n]) => n && ok / n >= .8);
    A.poser(A.barre('matieres') + '<main class="centre bilan-rentree bilan-fin"><h2>' + esc(tx('🧭 Ton bilan de rentrée')) + '</h2><p class="gros-score">' + esc(tx('{0}/20 au total', virg(total(b)))) + '</p>' +
      '<ul class="bilan-matieres">' + lignes + '</ul>' +
      (auDessus && defi ? '<div class="actions serrees"><button class="moyen plein" data-a="matiere-chap" data-v="' + esc('defis|' + defi.id) + '">' + esc(tx('🚀 Défi de ta classe')) + '</button></div>' : '') +
      (window.AMI_COACH ? '<p>' + esc(tx('Ton coach du jour a déjà préparé ton programme :')) + '</p>' + AMI_COACH.carte() : '') +
      '<div class="actions serrees"><button class="moyen" data-a="matieres">' + esc(tx('Retour aux matières')) + '</button></div></main>');
  }
  Object.assign(M.actions, { 'bilan-rentree':() => accueil(), 'bilan-go':() => lancer() });
  window.AMI_BILAN_RENTREE = { questions, dernier, total };
})();
