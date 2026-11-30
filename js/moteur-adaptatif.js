// Ami des mots — v10.53 : MOTEUR ADAPTATIF des matières et des maths (sans réseau, rien ne quitte l'appareil).
// Pour chaque chapitre travaillé, il estime la MAÎTRISE (les réponses récentes comptent double), le moment où il faut
// y revenir avant d'oublier (révision espacée : 1, 2, 4, 8 puis 16 jours selon la maîtrise), et propose un PLAN DU JOUR :
//   1. les chapitres fragiles (maîtrise faible, au moins 4 réponses) ;
//   2. les chapitres qui risquent de s'oublier (pas revus depuis assez longtemps) ;
//   3. des chapitres pas encore commencés de la classe, pour avancer.
// Il dit aussi quand MONTER d'un cran (série récente presque parfaite) ou CONSOLIDER (série récente difficile).
// Fonctions pures, testées par tests/moteur-adaptatif.test.js.
(function(racine, fabrique){
  'use strict';
  const api = fabrique();
  if(typeof module === 'object' && module.exports) module.exports = api;
  if(racine) racine.AMI_ADAPTATIF = api;
})(typeof window !== 'undefined' ? window : null, function(){
  'use strict';
  const RECENT_MAX = 12;                         // réponses récentes gardées par chapitre (« 1 » juste, « 0 » raté)
  const INTERVALLES = [[.5, 1], [.7, 2], [.8, 4], [.9, 8], [Infinity, 16]];
  const JOUR = 86400000;

  const jourDe = t => new Date(t).toISOString().slice(0, 10);
  const joursEntre = (a, b) => (!a || !b) ? Infinity : Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / JOUR);

  // Ajoute une réponse à la mémoire d'un chapitre { r, d } (copie, l'ancienne n'est pas modifiée).
  function noter(memo, juste, t){
    const m = memo && typeof memo === 'object' ? memo : {};
    const r = (typeof m.r === 'string' ? m.r.replace(/[^01]/g, '') : '') + (juste ? '1' : '0');
    return { r:r.slice(-RECENT_MAX), d:jourDe(t == null ? Date.now() : t) };
  }

  // Maîtrise entre 0 et 1 : a priori neutre (1 sur 2), tout l'historique (ok / n), et les réponses récentes comptées deux fois.
  function maitrise(stats, memo){
    const ok = Math.max(0, +(stats && stats.ok) || 0), n = Math.max(ok, +(stats && stats.n) || 0);
    const r = memo && typeof memo.r === 'string' ? memo.r : '', okR = (r.match(/1/g) || []).length;
    return (ok + 1 + 2 * okR) / (n + 2 + 2 * r.length);
  }
  const intervalle = m => INTERVALLES.find(([s]) => m < s)[1];

  // État d'un chapitre à une date (AAAA-MM-JJ).
  function etat(stats, memo, aujourdhui){
    const n = +(stats && stats.n) || 0, m = maitrise(stats, memo), j = joursEntre(memo && memo.d, aujourdhui), iv = intervalle(m);
    return { n, m, jours:j, intervalle:iv, fragile:n >= 4 && m < .6, du:n > 0 && j !== Infinity && j >= iv, maitrise:n >= 8 && m >= .85,
      confiance:n >= 15 ? 'forte' : n >= 6 ? 'moyenne' : 'faible' };
  }

  // Monter, consolider ou continuer, d'après les 8 dernières réponses du chapitre.
  function rythme(memo){
    const r = memo && typeof memo.r === 'string' ? memo.r.slice(-8) : '';
    if(r.length < 6) return 'continuer';
    const ok = (r.match(/1/g) || []).length;
    return ok >= r.length - 1 ? 'monter' : ok <= r.length / 2 - 1 ? 'consolider' : 'continuer';
  }

  // Plan du jour. chapitres : [{ cle, stats:{ ok, n }, memo:{ r, d } }] ; nouveaux : [{ cle }] (pas encore commencés).
  // Renvoie au plus max actions { cle, raison:'fragile'|'oubli'|'nouveau', priorite, etat }, les plus utiles d'abord.
  function plan(chapitres, nouveaux, aujourdhui, max){
    max = max || 3;
    const out = [];
    for(const c of chapitres || []){
      if(!c || !c.cle || !c.stats || !(+c.stats.n > 0)) continue;
      const e = etat(c.stats, c.memo, aujourdhui);
      if(e.fragile) out.push({ cle:c.cle, raison:'fragile', priorite:3 + (1 - e.m), etat:e });
      else if(e.du) out.push({ cle:c.cle, raison:'oubli', priorite:2 + Math.min(1, (e.jours - e.intervalle) / Math.max(1, e.intervalle)) - e.m / 10, etat:e });
    }
    out.sort((a, b) => b.priorite - a.priorite);
    const vus = new Set(out.map(x => x.cle));
    for(const c of nouveaux || []) if(c && c.cle && !vus.has(c.cle)){ out.push({ cle:c.cle, raison:'nouveau', priorite:1, etat:null }); vus.add(c.cle); }
    return out.slice(0, max);
  }

  // Résumé global : maîtrise moyenne (pondérée par le nombre de réponses), points forts et points à consolider.
  function bilan(chapitres, aujourdhui){
    const l = (chapitres || []).filter(c => c && c.stats && +c.stats.n > 0).map(c => Object.assign({ cle:c.cle }, etat(c.stats, c.memo, aujourdhui)));
    const n = l.reduce((t, x) => t + x.n, 0);
    const m = n ? l.reduce((t, x) => t + x.m * x.n, 0) / n : null;
    const fiables = l.filter(x => x.n >= 5);
    return { chapitres:l.length, reponses:n, maitrise:m, sur20:m == null || n < 10 ? null : Math.round(20 * m * 10) / 10,
      forts:fiables.filter(x => x.m >= .8).sort((a, b) => b.m - a.m).slice(0, 2).map(x => x.cle),
      faibles:fiables.filter(x => x.m < .6).sort((a, b) => a.m - b.m).slice(0, 2).map(x => x.cle),
      aRevoir:l.filter(x => x.fragile || x.du).length, maitrises:l.filter(x => x.maitrise).length };
  }

  // Répartit n questions entre les actions du plan (les plus prioritaires en reçoivent plus), au moins 2 chacune.
  function repartir(actions, n){
    const l = (actions || []).filter(Boolean); if(!l.length || n <= 0) return [];
    const poids = l.map(a => Math.max(.5, a.priorite || 1)), tot = poids.reduce((t, x) => t + x, 0);
    const parts = poids.map(p => Math.max(2, Math.floor(n * p / tot)));
    let reste = n - parts.reduce((t, x) => t + x, 0);
    for(let i = 0; reste !== 0 && i < 200; i++){ const k = i % parts.length; if(reste > 0){ parts[k]++; reste--; } else if(parts[k] > 2){ parts[k]--; reste++; } }
    return l.map((a, i) => ({ cle:a.cle, n:parts[i] }));
  }

  return { RECENT_MAX, noter, maitrise, intervalle, etat, rythme, plan, bilan, repartir, jourDe, joursEntre };
});
