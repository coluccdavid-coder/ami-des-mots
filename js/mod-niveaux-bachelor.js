// Ami des mots — v15.70 : 🎚️ « Choisir mon niveau » dans la matière Bachelor commerce.
// Les 50 chapitres sont rangés en 4 niveaux de plus en plus forts (window.AMI_BACHELOR_NIVEAUX, js/mat-bachelor-commerce-5.js) :
// 🟢 Bachelor 1 (fondamentaux), 🟡 Bachelor 2 (approfondir), 🟠 Bachelor 3 (expert métier), 🔴 Master (cas pratiques et défis).
// Chaque chapitre ouvre sa série habituelle, où l’on peut encore choisir Facile, Moyen, Difficile ou Auto (js/difficulte.js).
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.textes) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  if(!M.cartes['matiere-ecran']) M.cartes['matiere-ecran'] = [];
  M.textes({
    '🎚️ Choisir mon niveau':['🎚️ Choose my level', '🎚️ Elegir mi nivel', '🎚️ Mein Niveau wählen', '🎚️ Scegli il mio livello', '🎚️ Escolher o meu nível'],
    '50 chapitres en 4 niveaux, du Bachelor 1 au master':['50 chapters in 4 levels, from first-year bachelor to master’s', '50 capítulos en 4 niveles, del primer año al máster', '50 Kapitel in 4 Stufen, vom ersten Bachelorjahr bis zum Master', '50 capitoli in 4 livelli, dal primo anno al master', '50 capítulos em 4 níveis, do 1.º ano ao mestrado'],
    'Commence par le niveau 1, puis monte quand tu réussis. Dans chaque série, tu peux aussi choisir Facile, Moyen, Difficile ou Auto.':['Start with level 1, then move up when you succeed. In each set you can also choose Easy, Medium, Hard or Auto.', 'Empieza por el nivel 1 y sube cuando aciertes. En cada serie también puedes elegir Fácil, Medio, Difícil o Auto.', 'Beginne mit Stufe 1 und steige auf, wenn es klappt. In jeder Serie kannst du auch Leicht, Mittel, Schwer oder Auto wählen.', 'Inizia dal livello 1, poi sali quando riesci. In ogni serie puoi anche scegliere Facile, Medio, Difficile o Auto.', 'Começa pelo nível 1 e sobe quando acertares. Em cada série também podes escolher Fácil, Médio, Difícil ou Auto.'],
    'Niveau 1 · Bachelor 1 — les fondamentaux':['Level 1 · Bachelor year 1 — the fundamentals', 'Nivel 1 · Primer año — los fundamentos', 'Stufe 1 · Bachelorjahr 1 — die Grundlagen', 'Livello 1 · Primo anno — i fondamentali', 'Nível 1 · 1.º ano — os fundamentos'],
    'Niveau 2 · Bachelor 2 — approfondir':['Level 2 · Bachelor year 2 — going further', 'Nivel 2 · Segundo año — profundizar', 'Stufe 2 · Bachelorjahr 2 — vertiefen', 'Livello 2 · Secondo anno — approfondire', 'Nível 2 · 2.º ano — aprofundar'],
    'Niveau 3 · Bachelor 3 — expert métier':['Level 3 · Bachelor year 3 — professional expert', 'Nivel 3 · Tercer año — experto profesional', 'Stufe 3 · Bachelorjahr 3 — Fachexperte', 'Livello 3 · Terzo anno — esperto del mestiere', 'Nível 3 · 3.º ano — especialista profissional'],
    'Niveau 4 · Master — cas pratiques et défis':['Level 4 · Master’s — case studies and challenges', 'Nivel 4 · Máster — casos prácticos y retos', 'Stufe 4 · Master — Fallstudien und Herausforderungen', 'Livello 4 · Master — casi pratici e sfide', 'Nível 4 · Mestrado — casos práticos e desafios'],
    '{0} chapitres':['{0} chapters', '{0} capítulos', '{0} Kapitel', '{0} capitoli', '{0} capítulos'],
    '⬅️ Retour aux niveaux':['⬅️ Back to levels', '⬅️ Volver a los niveles', '⬅️ Zurück zu den Stufen', '⬅️ Torna ai livelli', '⬅️ Voltar aos níveis']
  });
  const NIV = () => window.AMI_BACHELOR_NIVEAUX || [];
  const mat = () => window.MATIERES && window.MATIERES.trouver('bachelor-commerce');

  function niveaux(){
    const A = api(), esc = A.esc;
    A.poser(A.barre('matiere') + '<main class="coin-anglais niveaux-bachelor"><h2>' + esc(tx('🎚️ Choisir mon niveau')) + '</h2><p class="petit">' + esc(tx('Commence par le niveau 1, puis monte quand tu réussis. Dans chaque série, tu peux aussi choisir Facile, Moyen, Difficile ou Auto.')) + '</p><div class="cartes-anglais">' +
      NIV().map(n => M.carte('bc-niveau', String(n.n), n.ic, esc(tx(n.titre)), esc(tx('{0} chapitres', n.ids.length)))).join('') +
      '</div><div class="actions serrees"><button class="moyen" data-a="matiere" data-v="bachelor-commerce">⬅️</button></div></main>');
  }
  function niveau(v){
    const A = api(), esc = A.esc, m = mat(), n = NIV().find(x => String(x.n) === String(v)); if(!m || !n) return niveaux();
    const W = window.MATIERES;
    A.poser(A.barre('matiere') + '<main class="coin-anglais niveaux-bachelor"><h2>' + n.ic + ' ' + esc(tx(n.titre)) + '</h2><div class="cartes-anglais">' +
      n.ids.map(id => { const c = m.chapitres.find(x => x.id === id); if(!c) return '';
        return '<button class="carte-anglais" data-a="matiere-chap" data-v="bachelor-commerce|' + esc(id) + '"><span class="ic">' + n.ic + '</span><span><strong>' + esc(W.nomChap ? W.nomChap(m, c) : c.nom) + '</strong><small>' + esc(W.nomDom ? W.nomDom(m, c.dom) : c.dom) + '</small></span></button>'; }).join('') +
      '</div><div class="actions serrees"><button class="moyen" data-a="bc-niveaux">' + esc(tx('⬅️ Retour aux niveaux')) + '</button></div></main>');
  }
  M.cartes['matiere-ecran'].push(() => { const A = api(); if(A.etatMatieres().derniere !== 'bachelor-commerce' || !NIV().length) return '';
    return '<div class="cartes-anglais">' + M.carte('bc-niveaux', '', '🎚️', A.esc(tx('🎚️ Choisir mon niveau')).replace(/^🎚️ /, ''), A.esc(tx('50 chapitres en 4 niveaux, du Bachelor 1 au master'))) + '</div>'; });
  Object.assign(M.actions, { 'bc-niveaux':() => niveaux(), 'bc-niveau':v => niveau(v) });
  window.AMI_NIVEAUX_BACHELOR = { niveaux, niveau };
})();
