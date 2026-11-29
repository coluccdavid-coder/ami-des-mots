// Ami des mots — v10.15 : 📊 PROGRESSION PAR MATIÈRE dans l'Espace parents.
// Pour chaque matière travaillée : nombre de réponses, réussite, estimation sur 20 (d'après l'entraînement, ce n'est pas une
// note d'examen), chapitres maîtrisés et chapitres fragiles (avec un bouton pour les retravailler), notes des contrôles,
// trimestres et examens blancs, et l'avancement du parcours « Devenir infirmier·ère ». Rien ne quitte l'appareil.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  M.textes({
    '📊 Progression par matière':['📊 Progress by subject', '📊 Progreso por asignatura', '📊 Fortschritt nach Fach', '📊 Progressi per materia', '📊 Progresso por disciplina'],
    'Estimation d’après les réponses à l’entraînement (au moins 5 par chapitre) : ce n’est pas une note d’examen.':['Estimate based on practice answers (at least 5 per chapter): this is not an exam mark.', 'Estimación según las respuestas de entrenamiento (al menos 5 por capítulo): no es una nota de examen.', 'Schätzung aus den Übungsantworten (mindestens 5 pro Kapitel): keine Prüfungsnote.', 'Stima dalle risposte di allenamento (almeno 5 per capitolo): non è un voto d’esame.', 'Estimativa a partir das respostas de treino (pelo menos 5 por capítulo): não é uma nota de exame.'],
    'Pas encore assez de réponses dans les matières.':['Not enough answers in the subjects yet.', 'Todavía no hay suficientes respuestas en las asignaturas.', 'Noch nicht genug Antworten in den Fächern.', 'Non ci sono ancora abbastanza risposte nelle materie.', 'Ainda não há respostas suficientes nas disciplinas.']
  });
  const pc = (ok, n) => n ? Math.round(ok / n * 100) : 0;
  const virg = x => String(Math.round(x * 10) / 10).replace('.', ',');
  // Agrège les compteurs { ok, n } par matière (matières : « id:chapitre » ; maths : « chapitre »).
  function bilan(){
    const j = api().J(), MT = window.MATIERES, out = [];
    const chapMat = (j.matieres && j.matieres.chap) || {}, par = {};
    for(const [k, v] of Object.entries(chapMat)){ const [id, cid] = k.split(':'); if(!v || !v.n) continue; (par[id] = par[id] || []).push({ cid, ok:+v.ok || 0, n:+v.n || 0 }); }
    const chapMaths = (j.maths && j.maths.chap) || {}; for(const [cid, v] of Object.entries(chapMaths)) if(v && v.n) (par.maths = par.maths || []).push({ cid, ok:+v.ok || 0, n:+v.n || 0 });
    for(const [id, l] of Object.entries(par)){
      const m = id === 'maths' ? { id:'maths', ic:'🔢', nom:'Maths' } : MT && MT.trouver(id); if(!m) continue;
      const ok = l.reduce((t, x) => t + x.ok, 0), n = l.reduce((t, x) => t + x.n, 0);
      const nomC = cid => { if(id === 'maths'){ if(window.MATHS) for(const nv of MATHS.NIVEAUX){ const c = MATHS.chapitresDe(nv).find(y => y[0] === cid); if(c) return MATHS.tr.chap(c); } return cid; }
        const c = m.chapitres.find(y => y.id === cid); return c ? (MT.nomChap ? MT.nomChap(m, c) : c.nom) : cid; };
      const fiables = l.filter(x => x.n >= 5);
      const forts = fiables.filter(x => x.ok / x.n >= .8).sort((a, b) => b.ok / b.n - a.ok / a.n).slice(0, 3).map(x => ({ nom:nomC(x.cid), p:pc(x.ok, x.n) }));
      const faibles = fiables.filter(x => x.ok / x.n < .6).sort((a, b) => a.ok / a.n - b.ok / b.n).slice(0, 3).map(x => ({ cid:x.cid, nom:nomC(x.cid), p:pc(x.ok, x.n) }));
      out.push({ id, ic:m.ic || '📘', nom:(MT && MT.nom && id !== 'maths') ? MT.nom(m) : m.nom, ok, n, p:pc(ok, n), sur20:n >= 10 ? virg(20 * ok / n) : null, forts, faibles });
    }
    return out.sort((a, b) => b.n - a.n);
  }
  function section(){
    const A = api(), esc = A.esc, B = bilan(), j = A.J(), notes = Object.entries(((j.matieres || {}).notes) || {});
    const inf = j.infirmier && j.infirmier.fait ? Object.keys(j.infirmier.fait).length : 0;
    return '<section class="progression-parents"><h3>' + esc(tx('📊 Progression par matière')) + '</h3>' +
      (B.length ? '<p class="petit">' + esc(tx('Estimation d’après les réponses à l’entraînement (au moins 5 par chapitre) : ce n’est pas une note d’examen.')) + '</p>' +
        '<table class="tableau-progression"><thead><tr><th>Matière</th><th>Réponses</th><th>Réussite</th><th>Estimation</th></tr></thead><tbody>' +
        B.map(x => '<tr><th scope="row">' + x.ic + ' ' + esc(x.nom) + '</th><td>' + x.n + '</td><td><span class="jauge-prog" style="--p:' + x.p + '%"></span> ' + x.p + ' %</td><td>' + (x.sur20 ? x.sur20 + '/20' : '—') + '</td></tr>' +
          ((x.forts.length || x.faibles.length) ? '<tr class="detail-prog"><td colspan="4">' +
            (x.forts.length ? '✅ ' + x.forts.map(f => esc(f.nom) + ' (' + f.p + ' %)').join(' · ') : '') + (x.forts.length && x.faibles.length ? '<br>' : '') +
            (x.faibles.length ? '🔧 ' + x.faibles.map(f => esc(f.nom) + ' (' + f.p + ' %) ' + (x.id === 'maths' ? '' : '<button class="petit-bouton" data-a="matiere-chap" data-v="' + esc(x.id + '|' + f.cid) + '">▶</button>')).join(' · ') : '') + '</td></tr>' : '')).join('') +
        '</tbody></table>' : '<p class="petit">' + esc(tx('Pas encore assez de réponses dans les matières.')) + '</p>') +
      (notes.length ? '<h4>📝 Contrôles, trimestres et examens blancs</h4><ul class="pieges-cats">' + notes.slice(-12).map(([k, v]) => '<li><span>' + esc(k.replace(/-/g, ' ')) + '</span><strong>' + virg(+v) + '/20</strong></li>').join('') + '</ul>' : '') +
      (inf ? '<p>🩺 Parcours « Devenir infirmier·ère » : <strong>' + inf + '</strong> semaine(s) du plan cochée(s).</p>' : '') + '</section>';
  }
  if(!M.cartes.parents) M.cartes.parents = [];
  M.cartes.parents.unshift(section);
  window.PROGRESSION = { bilan, section };
})();
