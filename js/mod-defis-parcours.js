// Ami des mots — v13.62 : 🏅 PARCOURS DÉFIS — pour la classe de l’élève, les six défis « plus loin que le programme »
// (maths, logique, sciences, culture scientifique, français, histoire-géo) avec leur avancement, et des badges :
//   🥉 bronze = 2 défis réussis · 🥈 argent = 4 · 🥇 or = les 6.
// Un défi est « réussi » quand l’élève y a répondu à au moins 10 questions avec au moins 70 % de bonnes réponses
// (mêmes statistiques que le coach). Tout reste sur l’appareil.
// v15.30 : seuls les six défis d’origine (identifiants defi-…) comptent pour les badges ; les chapitres du palier 30 restent hors du parcours.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.textes) return;
  M.textes({
    '🏅 Parcours défis':['🏅 Challenge path', '🏅 Recorrido de retos', '🏅 Knobelei-Parcours', '🏅 Percorso sfide', '🏅 Percurso de desafios'],
    '🏅 Parcours défis · {0}':['🏅 Challenge path · {0}', '🏅 Recorrido de retos · {0}', '🏅 Knobelei-Parcours · {0}', '🏅 Percorso sfide · {0}', '🏅 Percurso de desafios · {0}'],
    'Réussis les six défis de ta classe pour gagner les badges bronze, argent et or.':['Pass the six challenges of your class to earn bronze, silver and gold badges.', 'Supera los seis retos de tu curso para ganar las insignias de bronce, plata y oro.', 'Schaffe die sechs Knobeleien deiner Klasse und verdiene Bronze-, Silber- und Gold-Abzeichen.', 'Supera le sei sfide della tua classe per ottenere i badge di bronzo, argento e oro.', 'Supera os seis desafios da tua turma para ganhar os crachás de bronze, prata e ouro.'],
    '{0}/{1} défis réussis':['{0}/{1} challenges passed', '{0}/{1} retos superados', '{0}/{1} Knobeleien geschafft', '{0}/{1} sfide superate', '{0}/{1} desafios superados'],
    '🥇 Badge or':['🥇 Gold badge', '🥇 Insignia de oro', '🥇 Gold-Abzeichen', '🥇 Badge d’oro', '🥇 Crachá de ouro'],
    '🥈 Badge argent':['🥈 Silver badge', '🥈 Insignia de plata', '🥈 Silber-Abzeichen', '🥈 Badge d’argento', '🥈 Crachá de prata'],
    '🥉 Badge bronze':['🥉 Bronze badge', '🥉 Insignia de bronce', '🥉 Bronze-Abzeichen', '🥉 Badge di bronzo', '🥉 Crachá de bronze'],
    'Pas encore de badge : 2 défis réussis donnent le bronze.':['No badge yet: 2 challenges passed earn bronze.', 'Aún sin insignia: 2 retos superados dan el bronce.', 'Noch kein Abzeichen: 2 geschaffte Knobeleien bringen Bronze.', 'Ancora nessun badge: 2 sfide superate danno il bronzo.', 'Ainda sem crachá: 2 desafios superados dão o bronze.'],
    'Réussi : au moins 10 réponses et 70 % de bonnes réponses.':['Passed: at least 10 answers and 70% correct.', 'Superado: al menos 10 respuestas y un 70 % de aciertos.', 'Geschafft: mindestens 10 Antworten und 70 % richtig.', 'Superata: almeno 10 risposte e il 70 % di risposte giuste.', 'Superado: pelo menos 10 respostas e 70 % de respostas certas.'],
    '{0}/{1} bonnes réponses':['{0}/{1} correct', '{0}/{1} aciertos', '{0}/{1} richtig', '{0}/{1} giuste', '{0}/{1} certas'],
    'pas encore commencé':['not started yet', 'aún sin empezar', 'noch nicht begonnen', 'non ancora iniziata', 'ainda não começado'],
    'Choisis ta classe pour voir tes défis.':['Choose your class to see your challenges.', 'Elige tu curso para ver tus retos.', 'Wähle deine Klasse, um deine Knobeleien zu sehen.', 'Scegli la tua classe per vedere le tue sfide.', 'Escolhe a tua turma para veres os teus desafios.'],
    'Retour aux matières':['Back to subjects', 'Volver a las asignaturas', 'Zurück zu den Fächern', 'Torna alle materie', 'Voltar às disciplinas'],
    '🏅 Parcours défis ({0}) : {1}/{2} réussis':['🏅 Challenge path ({0}): {1}/{2} passed', '🏅 Recorrido de retos ({0}): {1}/{2} superados', '🏅 Knobelei-Parcours ({0}): {1}/{2} geschafft', '🏅 Percorso sfide ({0}): {1}/{2} superate', '🏅 Percurso de desafios ({0}): {1}/{2} superados']
  });
  const api = () => M.api, tx = (...a) => M.tx(...a);
  const NIVEAUX = ['CM1', 'CM2', '6e', '5e', '4e', '3e', '2nde', '1re', 'Tle'];
  const IC = { '':'🔢', logique:'🧩', sciences:'🔬', culture:'🔭', francais:'📖', histoire:'🌍' };
  const reussi = st => !!st && st.n >= 10 && st.ok / st.n >= 0.7;
  function classe(){ const e = api().etatMatieres(); return NIVEAUX.includes(e.classe) ? e.classe : NIVEAUX.includes(e.niveau) ? e.niveau : null; }
  function etat(cl){
    const MT = window.MATIERES, m = MT && MT.trouver('defis'); if(!m || !cl) return null;
    const chap = (api().etatMatieres().chap) || {};
    const l = m.chapitres.filter(c => (c.niv || []).includes(cl) && /^defi-/.test(c.id)).map(c => { const st = chap['defis:' + c.id] || null, g = c.id.match(/^defi-(?:(logique|sciences|culture|francais|histoire)-)?/);
      return { id:c.id, nom:MT.nomChap ? MT.nomChap(m, c) : c.nom, ic:IC[(g && g[1]) || ''] || '🚀', ok:st ? +st.ok || 0 : 0, n:st ? +st.n || 0 : 0, reussi:reussi(st) }; });
    const r = l.filter(x => x.reussi).length, badge = l.length && r >= l.length ? 'or' : r >= 4 ? 'argent' : r >= 2 ? 'bronze' : null;
    return { cl, defis:l, reussis:r, total:l.length, badge };
  }
  const nomBadge = b => b === 'or' ? tx('🥇 Badge or') : b === 'argent' ? tx('🥈 Badge argent') : b === 'bronze' ? tx('🥉 Badge bronze') : '';
  function ecran(){
    const A = api(), esc = A.esc, cl = classe(), e = etat(cl);
    if(!e || !e.total) return A.poser(A.barre('matieres') + '<main class="centre defis-parcours"><h2>' + esc(tx('🏅 Parcours défis')) + '</h2><p>' + esc(tx('Choisis ta classe pour voir tes défis.')) + '</p><div class="actions serrees"><button class="moyen" data-a="matieres">' + esc(tx('Retour aux matières')) + '</button></div></main>');
    A.poser(A.barre('matieres') + '<main class="centre defis-parcours"><h2>' + esc(tx('🏅 Parcours défis · {0}', cl)) + '</h2><p>' + esc(tx('Réussis les six défis de ta classe pour gagner les badges bronze, argent et or.')) + '</p>' +
      '<p class="gros-score">' + esc(tx('{0}/{1} défis réussis', e.reussis, e.total)) + '</p><p class="badge-defis">' + esc(e.badge ? nomBadge(e.badge) : tx('Pas encore de badge : 2 défis réussis donnent le bronze.')) + '</p>' +
      '<ul class="defis-liste">' + e.defis.map(d => '<li><button class="chap" data-a="matiere-chap" data-v="' + esc('defis|' + d.id) + '"><span>' + (d.reussi ? '✅ ' : d.n ? '🔸 ' : '⬜ ') + esc(d.ic + ' ' + d.nom) + '</span><em>' + esc(d.n ? tx('{0}/{1} bonnes réponses', d.ok, d.n) : tx('pas encore commencé')) + '</em></button></li>').join('') + '</ul>' +
      '<p class="petit">' + esc(tx('Réussi : au moins 10 réponses et 70 % de bonnes réponses.')) + '</p><div class="actions serrees"><button class="moyen" data-a="matieres">' + esc(tx('Retour aux matières')) + '</button></div></main>');
  }
  Object.assign(M.actions, { 'defis-parcours':() => ecran() });
  // Espace parents : une ligne sur le parcours défis de la classe.
  (M.cartes.parents = M.cartes.parents || []).push(() => { try{ const e = etat(classe()); if(!e || !e.total || !e.defis.some(d => d.n)) return '';
    return '<p class="defis-parents">' + api().esc(tx('🏅 Parcours défis ({0}) : {1}/{2} réussis', e.cl, e.reussis, e.total) + (e.badge ? ' · ' + nomBadge(e.badge) : '')) + '</p>'; }catch(x){ return ''; } });
  // Carte affichée par jeu.js dans « Plus loin que le programme » (TXT = traduction des textes d’écran).
  const carte = T => { const esc = api().esc; return '<button class="carte-anglais carte-expert" data-a="defis-parcours"><span class="ic">🏅</span><strong>' + esc(T('Mon parcours défis')) + '</strong><small>' + esc(T('Les six défis de ta classe et tes badges bronze, argent, or')) + '</small></button>'; };
  window.AMI_DEFIS_PARCOURS = { etat, classe, reussi, carte };
})();
