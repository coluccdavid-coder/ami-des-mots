// Ami des mots — v13.21 : petit moteur commun aux chapitres de CM1 du programme 2026 (histoire-géographie, sciences).
// Trois formes d’exercices, écrites une fois en 6 langues [fr, en, es, de, it, pt] :
//  · defs    : un mot ↔ sa définition (vocabulaire du programme) ;
//  · classer : ranger un élément dans la bonne catégorie (≥ 3 catégories) ;
//  · trouver : retrouver, parmi 4, l’élément d’une catégorie donnée (2 catégories ou plus) ;
//  · qcm     : questions de cours, avec pièges et explication.
(function(){
  'use strict';
  const LG = ['fr', 'en', 'es', 'de', 'it', 'pt'];
  const ix = l => Math.max(0, LG.indexOf(l));
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const melange = (r, l) => { const a = l.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const maj = s => s.charAt(0).toUpperCase() + s.slice(1);
  const Qg = (l, enonce, bon, faux, regle) => { const vus = new Set([bon]), f = []; for(const [en, vanne] of faux){ if(!en || vus.has(en)) continue; vus.add(en); f.push({ en, vanne }); if(f.length === 3) break; } return { enonce, bon, faux:f, regle, lang:l }; };
  const NON = ['Non : ', 'No: ', 'No: ', 'Nein: ', 'No: ', 'Não: '];
  const DEF_Q = ['Quel mot correspond à cette définition : « {x} » ?', 'Which word matches this definition: “{x}”?', '¿Qué palabra corresponde a esta definición: «{x}»?', 'Welches Wort passt zu dieser Erklärung: „{x}“?', 'Quale parola corrisponde a questa definizione: «{x}»?', 'Que palavra corresponde a esta definição: «{x}»?'];
  const SEP = [' : ', ': ', ': ', ': ', ': ', ': '];
  const rem = (s, x) => s.replace('{x}', x);
  // Une question tirée d’un ensemble (set). Renvoie null si l’ensemble ne permet pas assez de pièges.
  function poser(r, set, lang){
    const l = LG.includes(lang) ? lang : 'fr', k = ix(l);
    if(set.type === 'defs'){
      const e = pick(r, set.items), autres = melange(r, set.items.filter(z => z !== e)).slice(0, 3);
      return Qg(l, rem(DEF_Q[k], e[1][k]), maj(e[0][k]), autres.map(z => [maj(z[0][k]), NON[k] + z[0][k] + SEP[k] + z[1][k] + '. 🔍']), maj(e[0][k]) + SEP[k] + e[1][k] + '.');
    }
    if(set.type === 'classer'){
      const [x, c] = pick(r, set.items), autres = melange(r, Object.keys(set.cls).filter(z => z !== c)).slice(0, 3);
      return Qg(l, rem(set.q[k], x[k]), maj(set.cls[c][k]), autres.map(z => [maj(set.cls[z][k]), NON[k] + set.why[z][k] + ' 🔍']), maj(x[k]) + ' → ' + set.cls[c][k] + SEP[k] + set.why[c][k]);
    }
    if(set.type === 'trouver'){
      const cles = Object.keys(set.q), c = pick(r, cles), bons = set.items.filter(z => z[1] === c), mauvais = set.items.filter(z => z[1] !== c);
      if(!bons.length || mauvais.length < 2) return null;
      const b = pick(r, bons), f = melange(r, mauvais).slice(0, 3);
      return Qg(l, set.q[c][k], maj(b[0][k]), f.map(z => [maj(z[0][k]), NON[k] + z[0][k] + ' → ' + set.cls[z[1]][k] + '. 🔍']), maj(b[0][k]) + ' → ' + set.cls[c][k] + SEP[k] + set.why[c][k]);
    }
    if(set.type === 'qcm'){
      const [q, bon, faux, expl] = pick(r, set.items);
      return Qg(l, q[k], maj(bon[k]), melange(r, faux.map(f => [maj(f[0][k]), NON[k] + f[1][k] + ' 🔍'])), expl[k]);
    }
    if(set.type === 'gen') return set.f(r, l, k);
    return null;
  }
  // Un générateur de chapitre à partir de plusieurs ensembles (tirés au hasard, ou un seul imposé : o.set).
  const generateur = sets => (r, niveau, lang, o) => {
    const liste = o && o.set != null ? [sets[o.set]] : sets;
    for(let i = 0; i < 30; i++){ const q = poser(r, pick(r, liste), lang); if(q && q.faux.length >= 2) return q; }
    return null;
  };
  window.AMI_CM1_2026 = { poser, generateur, LG, ix, maj, Qg, melange, pick, NON };
})();
