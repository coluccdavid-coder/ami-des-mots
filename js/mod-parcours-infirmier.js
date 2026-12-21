// Ami des mots — v10.14 : 🩺 PARCOURS « DEVENIR INFIRMIER·ÈRE », de la 1re ST2S à l'IFSI, sur une seule page :
//  1. un test de positionnement (une ou deux questions par chapitre, sans vanne ; v15.14 : une par chapitre dès 12 chapitres) ;
//  2. un plan de révision semaine par semaine jusqu'au bac, qui commence par les chapitres les plus fragiles,
//     avec des sujets rédigés réguliers et des bacs blancs à la fin ; chaque semaine se coche ;
//  3. le bac blanc ST2S chronométré (CBPH + STSS + philosophie) ;
//  4. l'après-bac : Parcoursup, la formation en IFSI (3 ans, diplôme d'État) et l'espace IFSI du jeu.
// Tout reste sur l'appareil (sauvegarde du jeu). Dates du bac 2027 : écrits de spécialité ST2S les 16 et 17 juin 2027.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  const BAC = '2027-06-16';
  M.textes({
    '🩺 Devenir infirmier·ère':['🩺 Becoming a nurse', '🩺 Ser enfermero/a', '🩺 Pflegefachkraft werden', '🩺 Diventare infermiere/a', '🩺 Ser enfermeiro/a'],
    '🩺 Test de positionnement':['🩺 Placement test', '🩺 Prueba de nivel', '🩺 Einstufungstest', '🩺 Test di posizionamento', '🩺 Teste de posicionamento'],
    'Test terminé : {0} bonnes réponses sur {1}. Ton plan commence par les chapitres les plus fragiles.':['Test finished: {0} correct answers out of {1}. Your plan starts with the weakest chapters.', 'Prueba terminada: {0} respuestas correctas de {1}. Tu plan empieza por los capítulos más débiles.', 'Test beendet: {0} richtige Antworten von {1}. Dein Plan beginnt mit den schwächsten Kapiteln.', 'Test finito: {0} risposte giuste su {1}. Il tuo piano inizia dai capitoli più deboli.', 'Teste terminado: {0} respostas certas em {1}. O teu plano começa pelos capítulos mais frágeis.'],
    'Ton parcours de la ST2S à l’IFSI : test de niveau, plan de révision, bac blanc, après le bac':['Your path from ST2S to nursing school: level test, revision plan, mock exam, after the bac', 'Tu camino de ST2S a la escuela de enfermería: prueba de nivel, plan de repaso, examen de prueba, después del bac', 'Dein Weg von ST2S zur Pflegeschule: Einstufungstest, Lernplan, Probeprüfung, nach dem Bac', 'Il tuo percorso dalla ST2S alla scuola infermieri: test di livello, piano di ripasso, esame di prova, dopo il bac', 'O teu percurso da ST2S à escola de enfermagem: teste de nível, plano de revisão, exame simulado, depois do bac']
  });
  const etat = () => { const j = api().J(); const x = j.infirmier = j.infirmier && typeof j.infirmier === 'object' ? j.infirmier : {};
    x.pos = x.pos && typeof x.pos === 'object' ? x.pos : {}; x.fait = x.fait && typeof x.fait === 'object' ? x.fait : {}; return x; };
  const st2s = () => window.MATIERES && MATIERES.trouver('st2s');
  const niveauST2S = () => { const n = api().etatMatieres().niveau; return n === '1re' ? '1re' : 'Tle'; };
  const chapitresDu = niv => { const m = st2s(); return m ? m.chapitres.filter(c => c.niv.includes(niv)) : []; };
  const jourIso = d => d.toISOString().slice(0, 10);

  // 1. Test de positionnement : 2 ou 3 questions par chapitre de la classe, sans vanne, corrigé à la fin.
  function test(){
    const A = api(), MT = window.MATIERES, niv = niveauST2S(), chs = chapitresDu(niv); if(!chs.length) return ecran();
    const par = chs.length >= 12 ? 1 : Math.max(2, Math.round(20 / chs.length)), graine = Math.floor(Math.random() * 1e9), l = [];
    chs.forEach((c, k) => l.push(...MT.serie('st2s', c.id, niv, par, graine + k * 97, 'doux')));
    A.questionsGo(l.slice(0, Math.max(24, chs.length)), { titre:tx('🩺 Test de positionnement'), retour:'infirmier', sansVanne:true, fin:z => finTest(z, niv) });
  }
  function finTest(z, niv){
    const A = api(), e = etat(), par = {}, rep = Array.isArray(z.reponses) ? z.reponses : [];
    // Mode sans vanne : le jeu garde chaque réponse ({ q, choix, juste }) ; on calcule la réussite chapitre par chapitre.
    rep.forEach(r => { const k = r.q && r.q.chap; if(!k) return; par[k] = par[k] || { ok:0, n:0 }; par[k].n++; if(r.juste) par[k].ok++; });
    for(const [k, v] of Object.entries(par)) e.pos[k] = v.n ? v.ok / v.n : 0;
    const bonnes = rep.filter(r => r.juste).length;
    e.niveau = niv; e.date = jourIso(new Date()); A.garder();
    return ecran(tx('Test terminé : {0} bonnes réponses sur {1}. Ton plan commence par les chapitres les plus fragiles.', bonnes, rep.length || z.liste.length));
  }
  // 2. Plan : une semaine = un chapitre à travailler (du plus fragile au plus solide) ; un sujet rédigé toutes les 3 semaines ;
  // les deux dernières semaines avant le bac : bac blanc chronométré.
  function plan(){
    const e = etat(), niv = e.niveau || niveauST2S(), chs = chapitresDu(niv), auj = new Date(jourIso(new Date()));
    const fin = niv === 'Tle' ? new Date(BAC) : new Date('2027-06-30');
    let semaines = Math.max(4, Math.min(30, Math.ceil((fin - auj) / (7 * 864e5))));
    const ordre = chs.slice().sort((a, b) => (e.pos[a.id] ?? 0.5) - (e.pos[b.id] ?? 0.5));
    const sujets = (window.SUJETS_ST2S ? SUJETS_ST2S.tous() : []);
    const L = []; let c = 0, s = 0;
    for(let k = 0; k < semaines; k++){
      const debut = new Date(auj.getTime() + k * 7 * 864e5), lib = debut.toLocaleDateString('fr-FR', { day:'numeric', month:'short' });
      if(niv === 'Tle' && k >= semaines - 2){ L.push({ k, lib, quoi:'🎓 Bac blanc ST2S chronométré (CBPH, STSS, philosophie)', a:'examen-go', v:'techno-st2s' }); continue; }
      if(k % 3 === 2 && sujets.length){ const x = sujets[s++ % sujets.length]; L.push({ k, lib, quoi:'🖊️ Sujet rédigé : ' + x.titre, a:'st2s-sujet', v:x.id }); continue; }
      const ch = ordre[c++ % Math.max(1, ordre.length)]; if(!ch) continue;
      const p = e.pos[ch.id]; L.push({ k, lib, quoi:'📚 ' + ch.nom + (p != null ? ' (test : ' + Math.round(p * 100) + ' %)' : ''), a:'matiere-chap', v:'st2s|' + ch.id, fiche:'st2s|' + ch.id });
    }
    return L;
  }
  function ecran(msg){
    const A = api(), esc = A.esc, e = etat(), L = plan(), faits = L.filter(x => e.fait[x.k]).length, niv = e.niveau || niveauST2S();
    const joursBac = Math.ceil((new Date(BAC) - new Date(jourIso(new Date()))) / 864e5);
    A.poser(A.barre('matiere') + '<main class="coin-anglais parcours-infirmier"><h2>' + esc(tx('🩺 Devenir infirmier·ère')) + '</h2>' +
      (msg ? '<p class="petit" role="status">✅ ' + esc(msg) + '</p>' : '') +
      '<p class="pieges-intro">' + esc(tx('Ton parcours de la ST2S à l’IFSI : test de niveau, plan de révision, bac blanc, après le bac')) + '</p>' +
      (joursBac > 0 ? '<p class="petit">📅 Écrits de spécialité ST2S : 16 juin 2027 (CBPH, 4 h) et 17 juin 2027 (STSS, 3 h) — dans ' + joursBac + ' jours.</p>' : '') +
      '<section class="domaine"><h3>1. Test de positionnement (' + esc(niv) + ')</h3><p>Une ou deux questions par chapitre, sans vanne, pour repérer tes chapitres solides et fragiles.' +
        (e.date ? ' Dernier test : ' + esc(e.date) + '.' : '') + '</p><p><button class="gros" data-a="infirmier-test">' + (e.date ? '🔁 Refaire le test' : '▶ Faire le test') + '</button></p></section>' +
      '<section class="domaine"><h3>2. Mon plan semaine par semaine (' + faits + '/' + L.length + ')</h3><p class="petit">Coche chaque semaine faite. Le plan commence par ce que le test a montré comme fragile.</p>' +
        '<ol class="plan-infirmier">' + L.map(x => '<li><label><input type="checkbox" data-infirmier-semaine="' + x.k + '"' + (e.fait[x.k] ? ' checked' : '') + '> <strong>' + esc(x.lib) + '</strong> — ' + esc(x.quoi) + '</label> ' +
          '<button class="petit-bouton" data-a="' + esc(x.a) + '" data-v="' + esc(x.v) + '">▶</button>' + (x.fiche ? ' <button class="petit-bouton" data-a="lecon-chap" data-v="' + esc(x.fiche) + '">📖</button>' : '') + '</li>').join('') + '</ol></section>' +
      '<section class="domaine"><h3>3. Bac blanc ST2S</h3><p>Les deux épreuves de spécialité (coefficient 16 chacune) et la philosophie, en conditions réelles : chrono, ni vanne ni correction pendant l’épreuve, partie rédigée avec corrigé.</p>' +
        '<p><button class="moyen plein" data-a="examen-go" data-v="techno-st2s">🎓 Lancer le bac blanc</button> <button class="moyen" data-a="st2s-sujets">🖊️ Sujets rédigés</button></p></section>' +
      '<section class="domaine"><h3>4. Après le bac : les études d’infirmier</h3><ul class="liste-simple">' +
        '<li>L’admission en institut de formation en soins infirmiers (IFSI) se fait sur <strong>Parcoursup</strong>, à partir de janvier de l’année du bac : dossier (notes de 1re et de Tle, appréciations) et projet de formation motivé.</li>' +
        '<li>La formation dure <strong>3 ans</strong> (6 semestres) et alterne cours et stages ; elle mène au <strong>diplôme d’État d’infirmier</strong>, qui donne le grade de licence.</li>' +
        '<li>Ce que les IFSI regardent : les résultats en biologie et en STSS, la régularité, la qualité de l’écrit et la motivation (stages, bénévolat, expérience auprès des personnes).</li></ul>' +
        '<p><button class="moyen" data-a="ifsi">🩺 Espace IFSI : examen blanc, calculs de doses, textes officiels</button></p></section></main>');
  }
  document.addEventListener('change', ev => { const t = ev.target; if(!t || !t.dataset || t.dataset.infirmierSemaine == null) return;
    const e = etat(); e.fait[t.dataset.infirmierSemaine] = !!t.checked; if(!t.checked) delete e.fait[t.dataset.infirmierSemaine]; api().garder();
    const h = t.closest('section') && t.closest('section').querySelector('h3'); if(h){ const n = document.querySelectorAll('[data-infirmier-semaine]'), c = [...n].filter(x => x.checked).length; h.textContent = h.textContent.replace(/\(\d+\/\d+\)/, '(' + c + '/' + n.length + ')'); } });
  Object.assign(M.actions, { 'infirmier':() => ecran(), 'infirmier-test':() => test() });
  if(!M.cartes['matiere-ecran']) M.cartes['matiere-ecran'] = [];
  M.cartes['matiere-ecran'].push(() => { const A = api(); if(A.etatMatieres().derniere !== 'st2s') return '';
    return '<div class="cartes-anglais">' + M.carte('infirmier', '', '🩺', A.esc(tx('🩺 Devenir infirmier·ère')).replace(/^🩺 /, ''), A.esc(tx('Ton parcours de la ST2S à l’IFSI : test de niveau, plan de révision, bac blanc, après le bac'))) + '</div>'; });
  window.PARCOURS_INFIRMIER = { plan, etat, BAC };
})();
