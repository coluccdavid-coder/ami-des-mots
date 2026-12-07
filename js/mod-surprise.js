// Ami des mots — v13.4 : ⚡ « Contrôle surprise » — comme en classe, sans prévenir.
// L’appli choisit elle-même 2 à 4 chapitres déjà travaillés (toutes matières confondues, maths comprises), en visant d’abord
// ceux où l’on se trompe le plus, et pose 10 questions en 12 minutes, notées sur 20. Les chapitres ne sont dévoilés qu’à la fin.
// De temps en temps (un jour sur trois environ, jamais deux jours de suite), une annonce « Contrôle surprise ! » apparaît sur l’accueil.
// Rien n’est envoyé : tout reste sur l’appareil (dernières notes dans J().surprises).
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.textes) return;
  M.textes({
    '⚡ Contrôle surprise':['⚡ Pop quiz', '⚡ Examen sorpresa', '⚡ Überraschungstest', '⚡ Verifica a sorpresa', '⚡ Teste surpresa'],
    'Sans prévenir, comme en classe : 10 questions sur des chapitres déjà travaillés, 12 minutes, noté sur 20.':['No warning, just like in class: 10 questions on chapters you have already worked on, 12 minutes, marked out of 20.', 'Sin avisar, como en clase: 10 preguntas sobre temas ya trabajados, 12 minutos, nota sobre 20.', 'Ohne Vorwarnung, wie in der Schule: 10 Fragen zu schon geübten Kapiteln, 12 Minuten, Note von 20.', 'Senza preavviso, come in classe: 10 domande su capitoli già studiati, 12 minuti, voto su 20.', 'Sem aviso, como na aula: 10 perguntas sobre capítulos já trabalhados, 12 minutos, nota sobre 20.'],
    'Dernière note : {0} / 20 · moyenne : {1} / 20':['Last mark: {0} / 20 · average: {1} / 20', 'Última nota: {0} / 20 · media: {1} / 20', 'Letzte Note: {0} / 20 · Durchschnitt: {1} / 20', 'Ultimo voto: {0} / 20 · media: {1} / 20', 'Última nota: {0} / 20 · média: {1} / 20'],
    '⚡ Contrôle surprise ! Sortez une feuille… 10 questions, 12 minutes.':['⚡ Pop quiz! Take out a sheet of paper… 10 questions, 12 minutes.', '⚡ ¡Examen sorpresa! Sacad una hoja… 10 preguntas, 12 minutos.', '⚡ Überraschungstest! Holt ein Blatt heraus … 10 Fragen, 12 Minuten.', '⚡ Verifica a sorpresa! Tirate fuori un foglio… 10 domande, 12 minuti.', '⚡ Teste surpresa! Tirem uma folha… 10 perguntas, 12 minutos.'],
    'Les chapitres du contrôle':['The chapters in the quiz', 'Los temas del examen', 'Die Kapitel des Tests', 'I capitoli della verifica', 'Os capítulos do teste'],
    'Pas encore assez de chapitres travaillés : le contrôle porte sur des chapitres de ta classe, au hasard.':['Not enough chapters worked on yet: the quiz covers random chapters from your year.', 'Todavía no hay bastantes temas trabajados: el examen trata temas de tu curso al azar.', 'Noch nicht genug geübte Kapitel: Der Test nimmt zufällige Kapitel deiner Klasse.', 'Non ci sono ancora abbastanza capitoli studiati: la verifica prende capitoli a caso della tua classe.', 'Ainda não há capítulos suficientes trabalhados: o teste usa capítulos ao acaso do teu ano.'],
    '{0} / {1} juste(s)':['{0} / {1} right', '{0} / {1} correcta(s)', '{0} / {1} richtig', '{0} / {1} giusta/e', '{0} / {1} certa(s)'],
    'Bravo, rien ne t’a surpris ! 😎':['Well done, nothing caught you out! 😎', '¡Bravo, nada te ha pillado por sorpresa! 😎', 'Bravo, nichts hat dich überrascht! 😎', 'Bravo, niente ti ha colto di sorpresa! 😎', 'Boa, nada te apanhou de surpresa! 😎'],
    'La surprise a piqué un peu : revois les chapitres en rouge, puis retente. 💪':['The surprise stung a little: go over the chapters in red, then try again. 💪', 'La sorpresa ha picado un poco: repasa los temas en rojo y vuelve a intentarlo. 💪', 'Die Überraschung hat etwas gepikst: Wiederhole die roten Kapitel und versuch es noch einmal. 💪', 'La sorpresa ha punto un po’: ripassa i capitoli in rosso, poi riprova. 💪', 'A surpresa picou um pouco: revê os capítulos a vermelho e tenta outra vez. 💪'],
    '⚡ Un autre contrôle surprise':['⚡ Another pop quiz', '⚡ Otro examen sorpresa', '⚡ Noch ein Überraschungstest', '⚡ Un’altra verifica a sorpresa', '⚡ Outro teste surpresa'],
    '↩️ Retour':['↩️ Back', '↩️ Volver', '↩️ Zurück', '↩️ Indietro', '↩️ Voltar']
  });
  const tx = (...a) => M.tx(...a), api = () => M.api;
  const N_Q = 10, MINUTES = 12;
  const mathsOk = () => !!(window.MATHS && MATHS.carte);

  // Chapitres déjà travaillés : [{ mid, id, ok, n }].
  function travailles(){
    const A = api(), l = [];
    if(mathsOk()){ const ch = A.etatMaths().chap || {}; for(const [id, s] of Object.entries(ch)) if(s && s.n > 0 && MATHS.disponible(id)) l.push({ mid:'maths', id, ok:s.ok, n:s.n }); }
    if(window.MATIERES){ const ch = A.etatMatieres().chap || {};
      for(const [k, s] of Object.entries(ch)){ const [mid, id] = k.split(':'), m = MATIERES.trouver(mid), c = m && m.chapitres.find(x => x.id === id);
        if(c && !c.theme && s && s.n > 0) l.push({ mid, id, ok:s.ok, n:s.n }); } }
    return l;
  }
  // Tirage pondéré sans remise : un chapitre peu réussi a plus de chances de tomber.
  function tirer(l, k, r){
    const reste = l.map(x => ({ x, p:1 + 3 * (1 - (x.n ? x.ok / x.n : 0)) })), pris = [];
    while(pris.length < k && reste.length){ const tot = reste.reduce((s, y) => s + y.p, 0); let u = r() * tot, i = 0; while(i < reste.length - 1 && (u -= reste[i].p) > 0) i++; pris.push(reste.splice(i, 1)[0].x); }
    return pris;
  }
  // Repli : quelques chapitres de la classe (maths d’abord), au hasard.
  function auHasard(r){
    const C = window.AMI_CONTROLE, l = [];
    if(C && mathsOk()){ const g = C.chapitresPar('maths')[0]; if(g) g.chs.forEach(c => l.push({ mid:'maths', id:c.id, ok:0, n:0 })); }
    return tirer(l, 3, r);
  }
  function choisir(r){ const l = travailles(); return l.length >= 2 ? { chs:tirer(l, Math.min(4, Math.max(2, Math.ceil(l.length / 2))), r), hasard:false } : { chs:auHasard(r), hasard:true }; }
  function questions(chs){
    const C = window.AMI_CONTROLE; if(!C) return [];
    const par = Math.ceil(N_Q / chs.length), l = [];
    chs.forEach(c => { try{ C.questions(c.mid, [c.id], par + 2).slice(0, par).forEach(q => { q.chap = q.chap || c.id; q.surpriseMid = c.mid; l.push(q); }); }catch(e){} });
    const vus = new Set();
    return l.map(q => [Math.random(), q]).sort((a, b) => a[0] - b[0]).map(x => x[1]).filter(q => !vus.has(q.enonce) && vus.add(q.enonce)).slice(0, N_Q);
  }
  const nomDe = c => { try{ return (window.AMI_CONTROLE.chapitresPar(c.mid).flatMap(g => g.chs).find(x => x.id === c.id) || { nom:c.id }).nom; }catch(e){ return c.id; } };
  const icone = mid => mid === 'maths' ? '🔢' : ((window.MATIERES && MATIERES.trouver(mid)) || {}).ic || '📚';
  const historique = () => { const j = api().J(); if(!Array.isArray(j.surprises)) j.surprises = []; return j.surprises; };
  const virgule = x => String(x).replace('.', api().base().ui === 'en' ? '.' : ',');

  let dernier = null;
  function lancer(){
    const A = api(), choix = choisir(Math.random), liste = questions(choix.chs);
    if(!liste.length) return A.annonce ? A.annonce(tx('Pas encore assez de chapitres travaillés : le contrôle porte sur des chapitres de ta classe, au hasard.')) : null;
    const ques = new Set(liste.map(q => q.surpriseMid + ':' + q.chap));
    dernier = { chs:choix.chs.filter(c => ques.has(c.mid + ':' + c.id)), hasard:choix.hasard, res:{} };
    A.questionsGo(liste, { titre:tx('⚡ Contrôle surprise'), retour:'matieres', finA:Date.now() + MINUTES * 60000,
      onReponse:(juste, q) => { const mid = q.surpriseMid, k = mid + ':' + q.chap, r = dernier.res[k] || (dernier.res[k] = { ok:0, n:0 }); r.n++; if(juste) r.ok++;
        const etat = mid === 'maths' ? (mathsOk() ? A.etatMaths().chap : null) : A.etatMatieres().chap, cle = mid === 'maths' ? q.chap : k;
        if(etat){ const s = etat[cle] || (etat[cle] = { ok:0, n:0 }); s.n++; if(juste) s.ok++; }
        if(!juste) A.noterErreur(mid === 'maths' ? 'maths:' + q.chap : 'mat:' + k); A.garder(); },
      fin:z => fin(z) });
  }
  function fin(z){
    const A = api(), esc = A.esc, faites = Math.max(1, Math.min(z.i, z.liste.length)), note = Math.round(20 * z.bonnes / faites * 2) / 2;
    const h = historique(); h.push({ d:A.jour(), n:note }); while(h.length > 30) h.shift(); A.J().plumes += z.bonnes; A.garder();
    const lignes = (dernier ? dernier.chs : []).map(c => { const r = dernier.res[c.mid + ':' + c.id] || { ok:0, n:0 }, faible = r.n && r.ok / r.n < 0.6;
      return '<li class="' + (faible ? 'surprise-faible' : 'surprise-ok') + '">' + esc(icone(c.mid) + ' ' + nomDe(c)) + ' · <em>' + esc(tx('{0} / {1} juste(s)', r.ok, r.n)) + '</em>' + (faible ? ' 🔴' : ' ✅') + '</li>'; }).join('');
    A.poser(A.barre('matieres') + '<main class="centre controle-ecran surprise-ecran"><div class="ami-moyen">' + A.ami(note >= 12 ? 'fete' : 'malin') + '</div><h2>' + esc(tx('⚡ Contrôle surprise')) + '</h2>' +
      '<p class="note-examen">' + esc(tx('Note : {0} / 20', virgule(note))) + '</p><p>' + esc(note >= 14 ? tx('Bravo, rien ne t’a surpris ! 😎') : tx('La surprise a piqué un peu : revois les chapitres en rouge, puis retente. 💪')) + '</p>' +
      (dernier && dernier.hasard ? '<p class="petit">' + esc(tx('Pas encore assez de chapitres travaillés : le contrôle porte sur des chapitres de ta classe, au hasard.')) + '</p>' : '') +
      (lignes ? '<h3>' + esc(tx('Les chapitres du contrôle')) + '</h3><ul class="controle-plan">' + lignes + '</ul>' : '') +
      '<div class="actions serrees"><button class="moyen plein" data-a="surprise">' + esc(tx('⚡ Un autre contrôle surprise')) + '</button><button class="moyen" data-a="matieres">' + esc(tx('↩️ Retour')) + '</button></div></main>');
  }
  // L’annonce sur l’accueil : un jour sur trois environ (selon la date), pas le lendemain d’un contrôle surprise, une fois au moins 2 chapitres travaillés.
  const hache = s => { let x = 7; for(const c of String(s)) x = (x * 31 + c.charCodeAt(0)) % 1000003; return x; };
  function annonceDuJour(){
    const A = api(), j = A.jour(), h = historique(), der = h.length ? h[h.length - 1].d : '';
    if(travailles().length < 2 || hache(j) % 3) return false;
    if(der){ const ecart = Math.round((new Date(j + 'T12:00:00') - new Date(der + 'T12:00:00')) / 864e5); if(ecart < 2) return false; }
    return true;
  }
  const resume = () => { const h = historique(); if(!h.length) return tx('Sans prévenir, comme en classe : 10 questions sur des chapitres déjà travaillés, 12 minutes, noté sur 20.');
    const moy = Math.round(2 * h.reduce((s, x) => s + x.n, 0) / h.length) / 2; return tx('Dernière note : {0} / 20 · moyenne : {1} / 20', virgule(h[h.length - 1].n), virgule(moy)); };
  const carte = () => M.carte('surprise', '', '⚡', tx('⚡ Contrôle surprise').replace(/^⚡ /, ''), resume());
  M.cartes.matiere.push(carte);
  if(M.cartes.maths) M.cartes.maths.push(() => '<div class="cartes-anglais">' + carte() + '</div>');
  M.cartes.accueil.push(() => { try{ return annonceDuJour() ? '<p class="ligue-rappel surprise-annonce"><button class="lien" data-a="surprise">' + api().esc(tx('⚡ Contrôle surprise ! Sortez une feuille… 10 questions, 12 minutes.')) + '</button></p>' : ''; }catch(e){ return ''; } });
  M.actions.surprise = () => lancer();
  window.AMI_SURPRISE = { travailles, tirer, choisir, questions, annonceDuJour, hache, N_Q, MINUTES };
})();
