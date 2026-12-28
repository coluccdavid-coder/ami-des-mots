// Ami des mots — v15.71 : 🎚️ « Choisir mon niveau » dans toutes les matières qui ont au moins 12 chapitres au niveau choisi.
// Les chapitres visibles sont rangés en 4 paliers de plus en plus forts : 🟢 Découvrir, 🟡 Consolider, 🟠 Approfondir, 🔴 Expert.
// Le rang d’un chapitre mélange sa place dans le programme (les chapitres ajoutés plus tard vont plus loin) et la longueur moyenne
// de ses questions et explications (les questions pointues sont plus longues). Une matière peut fournir ses propres paliers
// dans window.AMI_PALIERS[id] = [{ n, titre, ic, ids }] ; le Bachelor commerce garde les siens (js/mod-niveaux-bachelor.js).
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.textes) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  if(!M.cartes['matiere-ecran']) M.cartes['matiere-ecran'] = [];
  M.textes({
    '{0} chapitres en 4 niveaux, du plus simple au plus pointu':['{0} chapters in 4 levels, from the simplest to the most advanced', '{0} capítulos en 4 niveles, del más sencillo al más avanzado', '{0} Kapitel in 4 Stufen, vom einfachsten bis zum anspruchsvollsten', '{0} capitoli in 4 livelli, dal più semplice al più avanzato', '{0} capítulos em 4 níveis, do mais simples ao mais avançado'],
    'Niveau 1 — Découvrir':['Level 1 — Discover', 'Nivel 1 — Descubrir', 'Stufe 1 — Entdecken', 'Livello 1 — Scoprire', 'Nível 1 — Descobrir'],
    'Niveau 2 — Consolider':['Level 2 — Strengthen', 'Nivel 2 — Consolidar', 'Stufe 2 — Festigen', 'Livello 2 — Consolidare', 'Nível 2 — Consolidar'],
    'Niveau 3 — Approfondir':['Level 3 — Go deeper', 'Nivel 3 — Profundizar', 'Stufe 3 — Vertiefen', 'Livello 3 — Approfondire', 'Nível 3 — Aprofundar'],
    'Niveau 4 — Expert':['Level 4 — Expert', 'Nivel 4 — Experto', 'Stufe 4 — Experte', 'Livello 4 — Esperto', 'Nível 4 — Especialista']
  });
  const SEUIL = 12, EXCLUS = new Set(['bachelor-commerce']);
  const TITRES = [['🟢', 'Niveau 1 — Découvrir'], ['🟡', 'Niveau 2 — Consolider'], ['🟠', 'Niveau 3 — Approfondir'], ['🔴', 'Niveau 4 — Expert']];
  const W = () => window.MATIERES;
  function longueur(c){ const b = Array.isArray(c.banque) ? c.banque : []; if(!b.length) return 0; let t = 0;
    for(const q of b) t += (typeof q[0] === 'string' ? q[0].length : 0) + (typeof q[3] === 'string' ? q[3].length : 0); return t / b.length; }
  // Paliers d’une matière au niveau donné : [{ n, ic, titre, ids }] ou [] si trop peu de chapitres.
  function paliers(id, niveau){
    const P = window.AMI_PALIERS && window.AMI_PALIERS[id]; if(P && P.length) return P;
    if(EXCLUS.has(id) || !W() || !W().chapitres) return [];
    const chs = W().chapitres(id, niveau).filter(c => c && c.id); if(chs.length < SEUIL) return [];
    const parLong = chs.map((c, i) => [i, longueur(c)]).sort((a, b) => a[1] - b[1]), rangLong = new Map(parLong.map((x, r) => [x[0], r]));
    const ordre = chs.map((c, i) => [c, i + rangLong.get(i)]).sort((a, b) => a[1] - b[1]).map(x => x[0].id);
    const out = []; let deb = 0;
    for(let k = 0; k < 4; k++){ const fin = Math.round(ordre.length * (k + 1) / 4); out.push({ n:k + 1, ic:TITRES[k][0], titre:TITRES[k][1], ids:ordre.slice(deb, fin) }); deb = fin; }
    return out;
  }
  function ecranNiveaux(id){
    const A = api(), esc = A.esc, e = A.etatMatieres(), P = paliers(id, e.niveau), m = W().trouver(id); if(!m || !P.length) return;
    A.poser(A.barre('matiere') + '<main class="coin-anglais niveaux-bachelor niveaux-matiere"><h2>' + m.ic + ' ' + esc(tx('🎚️ Choisir mon niveau')) + '</h2><p class="petit">' + esc(tx('Commence par le niveau 1, puis monte quand tu réussis. Dans chaque série, tu peux aussi choisir Facile, Moyen, Difficile ou Auto.')) + '</p><div class="cartes-anglais">' +
      P.map(n => M.carte('mat-niveau', id + '|' + n.n, n.ic, esc(tx(n.titre)), esc(tx('{0} chapitres', n.ids.length)))).join('') +
      '</div><div class="actions serrees"><button class="moyen" data-a="matiere" data-v="' + esc(id) + '">⬅️</button></div></main>');
  }
  function ecranNiveau(v){
    const [id, k] = String(v || '').split('|'), A = api(), esc = A.esc, e = A.etatMatieres(), m = W() && W().trouver(id);
    const n = m && paliers(id, e.niveau).find(x => String(x.n) === k); if(!n) return ecranNiveaux(id);
    A.poser(A.barre('matiere') + '<main class="coin-anglais niveaux-bachelor niveaux-matiere"><h2>' + n.ic + ' ' + esc(tx(n.titre)) + '</h2><div class="cartes-anglais">' +
      n.ids.map(cid => { const c = m.chapitres.find(x => x.id === cid); if(!c) return '';
        return '<button class="carte-anglais" data-a="matiere-chap" data-v="' + esc(id) + '|' + esc(cid) + '"><span class="ic">' + n.ic + '</span><span><strong>' + esc(W().nomChap ? W().nomChap(m, c, e.niveau) : c.nom) + '</strong><small>' + esc(W().nomDom ? W().nomDom(m, c.dom, e.niveau) : c.dom) + '</small></span></button>'; }).join('') +
      '</div><div class="actions serrees"><button class="moyen" data-a="mat-niveaux" data-v="' + esc(id) + '">' + esc(tx('⬅️ Retour aux niveaux')) + '</button></div></main>');
  }
  M.cartes['matiere-ecran'].push(() => { const A = api(), e = A.etatMatieres(), id = e.derniere; if(!id) return '';
    const P = paliers(id, e.niveau); if(!P.length) return ''; const nb = P.reduce((s, x) => s + x.ids.length, 0);
    return '<div class="cartes-anglais">' + M.carte('mat-niveaux', id, '🎚️', A.esc(tx('🎚️ Choisir mon niveau')).replace(/^🎚️ /, ''), A.esc(tx('{0} chapitres en 4 niveaux, du plus simple au plus pointu', nb))) + '</div>'; });
  Object.assign(M.actions, { 'mat-niveaux':v => ecranNiveaux(v), 'mat-niveau':v => ecranNiveau(v) });
  window.AMI_NIVEAUX_MATIERE = { paliers, ecranNiveaux, ecranNiveau };
})();
