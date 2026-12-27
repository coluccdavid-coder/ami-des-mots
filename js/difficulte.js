// Ami des mots — v15.55 : ⭐ niveaux de difficulté des séries (maths d’abord, puis les matières).
// - Chaque question reçoit une cote ⭐ (facile), ⭐⭐ (moyen) ou ⭐⭐⭐ (difficile), calculée sur la série tirée :
//   un score (taille et nombre des nombres, virgules, fractions, puissances, racines, longueur de l’énoncé…)
//   puis un rangement en trois tiers. La cote est donc RELATIVE au chapitre ou au mélange choisi.
// - Avant la série, l’élève choisit : Tous niveaux (comme avant), Facile, Moyen, Difficile ou Auto.
// - Auto : on commence au niveau moyen ; deux bonnes réponses de suite font monter d’un cran, une erreur fait descendre.
//   La question suivante est choisie dans le nouveau niveau, sans jamais reposer une question déjà vue.
(function(){
  'use strict';
  const MODES = ['', 'facile', 'moyen', 'difficile', 'auto'];
  const CIBLE = { facile:1, moyen:2, difficile:3, auto:2 };

  // Score de difficulté d’une question (plus il est grand, plus elle est difficile).
  function score(q){
    const e = String((q && (q.enonce || q.q)) || ''), bon = String((q && q.bon) || ''), x = String((q && (q.expl || q.regle)) || '');
    let s = e.length / 60 + bon.length / 40 + x.length / 200;
    const nombres = (e + ' ' + bon).match(/\d+(?:[.,]\d+)?/g) || [];
    for(const n of nombres){ const ent = n.split(/[.,]/)[0], dec = n.split(/[.,]/)[1] || ''; s += Math.min(ent.length, 7) * 0.45 + dec.length * 0.8; }
    s += nombres.length * 0.35;
    s += ((e + bon).match(/\d\s*\/\s*\d/g) || []).length * 1.2;                         // fractions
    s += ((e + bon).match(/[−-]\s?\d/g) || []).length * 0.7;                              // nombres négatifs
    s += ((e + bon).match(/[⁰¹²³⁴⁵⁶⁷⁸⁹]|\^|√|∫|∑|lim|ln|exp|log|sin|cos|tan|π/g) || []).length * 1.3;
    s += ((e + bon).match(/[a-z]\s*[²³]|\b[xyzn]\b/gi) || []).length * 0.4;              // calcul littéral
    return Math.round(s * 1000) / 1000;
  }

  // Range une série en trois tiers et pose la cote q.diff (1, 2 ou 3).
  function coter(pool){
    const idx = pool.map((q, i) => [score(q), i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), n = pool.length;
    idx.forEach(([, i], rang) => { pool[i].diff = n < 3 ? 2 : 1 + Math.min(2, Math.floor(rang * 3 / n)); });
    return pool;
  }

  // Prépare la série : pool = questions tirées (idéalement 3 × n), mode = un des MODES.
  // Renvoie { liste, apres(juste, q) } : apres() est à appeler à chaque réponse (mode Auto).
  function preparer(pool, n, mode){
    pool = coter((pool || []).filter(Boolean));
    mode = MODES.includes(mode) ? mode : '';
    if(!mode) return { liste:pool.slice(0, n), apres(){}, mode };
    const par = { 1:[], 2:[], 3:[] }; for(const q of pool) par[q.diff].push(q);
    const pris = new Set();
    const tirer = niv => { for(const d of [niv, niv === 1 ? 2 : niv - 1, niv === 3 ? 2 : niv + 1, 1, 2, 3]){ const q = par[d].find(x => !pris.has(x)); if(q){ pris.add(q); return q; } } return null; };
    if(mode !== 'auto'){ const liste = []; while(liste.length < n){ const q = tirer(CIBLE[mode]); if(!q) break; liste.push(q); } return { liste, apres(){}, mode }; }
    // Auto : on remplit la série au niveau moyen, puis chaque réponse décide du niveau de la question suivante.
    const liste = []; while(liste.length < n){ const q = tirer(2); if(!q) break; liste.push(q); }
    const etat = { niv:2, suite:0, mode };
    etat.liste = liste;
    etat.apres = (juste, q) => {
      const i = liste.indexOf(q); if(i < 0) return;
      if(juste){ etat.suite++; if(etat.suite >= 2 && etat.niv < 3){ etat.niv++; etat.suite = 0; } }
      else { etat.suite = 0; if(etat.niv > 1) etat.niv--; }
      // On remplace les questions encore à venir par des questions du nouveau niveau (celles déjà posées ne bougent pas).
      for(let k = i + 1; k < liste.length; k++){ if(liste[k].diff === etat.niv) continue;
        const d = etat.niv, rempl = par[d].find(x => !pris.has(x)); if(!rempl) break; pris.add(rempl); pris.delete(liste[k]); liste[k] = rempl; }
    };
    return etat;
  }

  const etoiles = d => d === 1 ? '⭐' : d === 2 ? '⭐⭐' : d === 3 ? '⭐⭐⭐' : '';
  window.AMI_DIFFICULTE = { MODES, score, coter, preparer, etoiles };
})();
