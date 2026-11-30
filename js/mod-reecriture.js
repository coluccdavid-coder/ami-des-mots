// Ami des mots — v10.12 : ✍️ RÉÉCRITURE (exercice du brevet de français, 10 points) corrigée automatiquement, sans IA.
// L'élève réécrit un court passage selon la consigne (changer de personne, de temps, de genre et de nombre, passer au discours
// indirect). L'appli compare sa réécriture au texte attendu mot par mot : chaque transformation demandée rapporte sa part des
// 10 points ; chaque faute ajoutée ailleurs retire un demi-point (comme au brevet, où l'on pénalise aussi les erreurs de copie).
// Les passages sont écrits pour l'exercice. La correction montre les mots justes, les mots faux, ce qui manquait, et la règle.
(function(){
  'use strict';
  const M = window.AMI_MODULES;
  // [consigne, texte, attendu, cibles (mots transformés, dans l'ordre du texte attendu), règle, niveaux]
  const EX = [
    ['Réécrivez ce passage en remplaçant « je » par « nous ».', 'Je marchais seul sur le chemin. Je me retournai soudain : quelqu’un m’appelait. Je ne reconnus pas cette voix, mais je compris qu’elle venait de la forêt.',
      'Nous marchions seuls sur le chemin. Nous nous retournâmes soudain : quelqu’un nous appelait. Nous ne reconnûmes pas cette voix, mais nous comprîmes qu’elle venait de la forêt.',
      ['Nous', 'marchions', 'seuls', 'Nous', 'nous', 'retournâmes', 'nous', 'Nous', 'reconnûmes', 'nous', 'comprîmes'],
      'Changer de personne entraîne : le pronom sujet, la terminaison de chaque verbe conjugué (imparfait -ions, passé simple -âmes / -îmes / -ûmes), le pronom réfléchi (me → nous), le pronom complément (m’ → nous) et l’accord de l’adjectif (seul → seuls). « elle venait » ne change pas : son sujet est « la voix ».', ['4e', '3e']],
    ['Réécrivez ce passage au passé simple.', 'Elle ouvre la fenêtre et regarde la rue. Elle aperçoit son frère au bout de la rue ; elle descend aussitôt l’escalier.',
      'Elle ouvrit la fenêtre et regarda la rue. Elle aperçut son frère au bout de la rue ; elle descendit aussitôt l’escalier.',
      ['ouvrit', 'regarda', 'aperçut', 'descendit'],
      'Passé simple, 3e personne du singulier : -a pour les verbes en -er (regarda), -it ou -ut pour les autres (ouvrit, descendit, aperçut). « Ouvrir » se conjugue comme un verbe en -ir : il ouvrit. Attention à la cédille : aperçut.', ['5e', '4e', '3e']],
    ['Réécrivez ce passage en remplaçant « Il » par « Elles ».', 'Il était parti tôt et il était arrivé épuisé. Il s’assit, but un verre d’eau et se mit à rire.',
      'Elles étaient parties tôt et elles étaient arrivées épuisées. Elles s’assirent, burent un verre d’eau et se mirent à rire.',
      ['Elles', 'étaient', 'parties', 'elles', 'étaient', 'arrivées', 'épuisées', 'Elles', 'assirent', 'burent', 'mirent'],
      'Avec l’auxiliaire « être », le participe passé s’accorde avec le sujet : parties, arrivées (féminin pluriel). L’adjectif « épuisé » s’accorde aussi. Passé simple au pluriel : -irent, -urent (s’assirent, burent, se mirent).', ['4e', '3e']],
    ['Réécrivez ce passage au discours indirect, en commençant par « Il me dit que… ».', 'Il me dit : « Je viendrai demain et je t’apporterai ton livre. »',
      'Il me dit qu’il viendrait le lendemain et qu’il m’apporterait mon livre.',
      ['qu’', 'il', 'viendrait', 'le', 'lendemain', 'qu’', 'il', 'm’', 'apporterait', 'mon'],
      'Au discours indirect après un verbe au passé : plus de guillemets ; les pronoms changent (je → il, te → me, ton → mon) ; le futur devient conditionnel (viendrai → viendrait) ; « demain » devient « le lendemain ». On répète « que » devant chaque proposition.', ['4e', '3e']],
    ['Réécrivez ce passage en remplaçant « tu » par « vous » et en mettant les verbes à l’imparfait.', 'Tu entres dans la classe, tu poses ton sac et tu attends le début du cours.',
      'Vous entriez dans la classe, vous posiez votre sac et vous attendiez le début du cours.',
      ['Vous', 'entriez', 'vous', 'posiez', 'votre', 'vous', 'attendiez'],
      'Imparfait : radical du « nous » au présent + -ais, -ais, -ait, -ions, -iez, -aient. Avec « vous » : -iez. Le déterminant possessif suit la personne : ton → votre.', ['5e', '4e', '3e']],
    ['Réécrivez ce passage en remplaçant « le voyageur » par « les voyageuses ».', 'Le voyageur, fatigué, s’est arrêté devant l’auberge. Il est entré, puis il s’est installé près du feu, heureux d’être enfin arrivé.',
      'Les voyageuses, fatiguées, se sont arrêtées devant l’auberge. Elles sont entrées, puis elles se sont installées près du feu, heureuses d’être enfin arrivées.',
      ['Les', 'voyageuses', 'fatiguées', 'se', 'sont', 'arrêtées', 'Elles', 'sont', 'entrées', 'elles', 'se', 'sont', 'installées', 'heureuses', 'arrivées'],
      'Féminin pluriel partout : déterminant, nom, adjectifs (fatiguées, heureuses), pronoms (elles), auxiliaire au pluriel (sont) et participes passés employés avec « être » (arrêtées, entrées, installées, arrivées). Le pronom réfléchi devient « se » (s’est → se sont).', ['4e', '3e']],
    ['Réécrivez ce passage au passé composé.', 'Les enfants courent vers la plage, plongent dans les vagues et reviennent en riant.',
      'Les enfants ont couru vers la plage, ont plongé dans les vagues et sont revenus en riant.',
      ['ont', 'couru', 'ont', 'plongé', 'sont', 'revenus'],
      'Passé composé = auxiliaire au présent + participe passé. « Revenir » se conjugue avec « être » : le participe s’accorde avec le sujet (revenus). Avec « avoir », pas d’accord avec le sujet (ont couru, ont plongé).', ['6e', '5e', '4e', '3e']],
    ['Réécrivez ce passage en remplaçant « nous » par « je ».', 'Si nous avions le temps, nous partirions visiter nos cousins et nous leur raconterions nos aventures.',
      'Si j’avais le temps, je partirais visiter mes cousins et je leur raconterais mes aventures.',
      ['j’', 'avais', 'je', 'partirais', 'mes', 'je', 'raconterais', 'mes'],
      'Après « si » + imparfait, la principale est au conditionnel présent : je partirais, je raconterais (-ais à la 1re personne). « Je » s’élide devant une voyelle : j’avais. Les possessifs suivent la personne : nos → mes. « leur » ne change pas : il désigne les cousins.', ['4e', '3e']]
  ];
  // Découpage en mots : « s’assirent » → « s’ » + « assirent » ; ponctuation à part.
  const norm = s => String(s || '').replace(/['`´]/g, '’').replace(/\s+/g, ' ').trim();
  const mots = s => norm(s).match(/[\p{L}\p{M}]+’|[\p{L}\p{M}\d-]+|[^\s\p{L}\p{M}\d]/gu) || [];
  // Alignement (plus longue sous-suite commune) entre la réponse et le texte attendu.
  function aligner(a, b){
    const n = a.length, m = b.length, L = Array.from({ length:n + 1 }, () => new Int16Array(m + 1));
    for(let i = n - 1; i >= 0; i--) for(let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const okA = new Array(n).fill(false), okB = new Array(m).fill(false); let i = 0, j = 0;
    while(i < n && j < m){ if(a[i] === b[j]){ okA[i] = okB[j] = true; i++; j++; } else if(L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
    return { okA, okB };
  }
  // Note sur 10 : part des transformations réussies, moins un demi-point par mot faux ajouté ailleurs.
  function corriger(ex, reponse){
    const [, , attendu, cibles] = ex, a = mots(reponse), b = mots(attendu), { okA, okB } = aligner(a, b);
    // Repérer, dans le texte attendu, la position de chaque cible (dans l'ordre).
    const pos = []; let k = 0; for(const c of cibles){ while(k < b.length && b[k] !== c) k++; pos.push(k); k++; }
    const reussies = pos.filter(p => p < b.length && okB[p]).length;
    const ciblesSet = new Set(pos);
    const fauxAilleurs = b.filter((w, j) => !okB[j] && !ciblesSet.has(j) && /[\p{L}\d]/u.test(w)).length;
    const brut = 10 * reussies / cibles.length - 0.5 * fauxAilleurs;
    const note = Math.max(0, Math.round(brut * 2) / 2);
    return { note, reussies, total:cibles.length, fauxAilleurs, a, b, okA, okB, parfait:okA.every(Boolean) && okB.every(Boolean) };
  }
  window.REECRITURE = { EX, mots, aligner, corriger };
  if(!M) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  M.textes({
    '✍️ Réécriture (brevet)':['✍️ Rewriting (French brevet)', '✍️ Reescritura (brevet)', '✍️ Umschreiben (Brevet)', '✍️ Riscrittura (brevet)', '✍️ Reescrita (brevet)'],
    'Réécris le passage selon la consigne : l’appli corrige mot par mot, sur 10 points, comme au brevet.':['Rewrite the passage as instructed: the app marks it word by word, out of 10, as in the brevet.', 'Reescribe el pasaje según la consigna: la app corrige palabra por palabra, sobre 10, como en el brevet.', 'Schreib den Text nach der Anweisung um: Die App korrigiert Wort für Wort, auf 10 Punkte, wie beim Brevet.', 'Riscrivi il brano secondo la consegna: l’app corregge parola per parola, su 10, come al brevet.', 'Reescreve o excerto segundo a instrução: a app corrige palavra a palavra, em 10 pontos, como no brevet.'],
    'Ta réécriture':['Your rewriting', 'Tu reescritura', 'Deine Umschreibung', 'La tua riscrittura', 'A tua reescrita'],
    '✅ Corriger':['✅ Mark it', '✅ Corregir', '✅ Korrigieren', '✅ Correggi', '✅ Corrigir'],
    'Texte attendu':['Expected text', 'Texto esperado', 'Erwarteter Text', 'Testo atteso', 'Texto esperado'],
    'Transformations réussies : {0} sur {1}. Fautes ajoutées ailleurs : {2}.':['Changes done right: {0} out of {1}. Mistakes added elsewhere: {2}.', 'Transformaciones correctas: {0} de {1}. Errores añadidos en otras partes: {2}.', 'Richtige Umformungen: {0} von {1}. Zusätzliche Fehler: {2}.', 'Trasformazioni riuscite: {0} su {1}. Errori aggiunti altrove: {2}.', 'Transformações certas: {0} de {1}. Erros acrescentados noutros pontos: {2}.'],
    'Réécriture suivante ▶':['Next rewriting ▶', 'Siguiente reescritura ▶', 'Nächste Umschreibung ▶', 'Riscrittura successiva ▶', 'Reescrita seguinte ▶']
  });
  let i = 0;
  function ecran(n){
    const A = api(), esc = A.esc; i = ((+n || 0) % EX.length + EX.length) % EX.length; const [consigne, texte] = EX[i];
    A.poser(A.barre('matiere') + '<main class="coin-anglais copie-ecran reecriture"><h2>' + esc(tx('✍️ Réécriture (brevet)')) + ' · ' + (i + 1) + '/' + EX.length + '</h2>' +
      '<p class="pieges-intro">' + esc(tx('Réécris le passage selon la consigne : l’appli corrige mot par mot, sur 10 points, comme au brevet.')) + '</p>' +
      '<p><strong>' + esc(consigne) + '</strong></p><blockquote class="texte-sujet">' + esc(texte) + '</blockquote>' +
      '<p><label>' + esc(tx('Ta réécriture')) + '<textarea id="reec-texte" rows="5" maxlength="1200" spellcheck="false">' + esc(texte) + '</textarea></label></p>' +
      '<p><button class="gros" data-a="reec-corriger">' + esc(tx('✅ Corriger')) + '</button></p></main>');
  }
  function correction(){
    const A = api(), esc = A.esc, ex = EX[i], champ = document.getElementById('reec-texte'); if(!champ) return ecran(i);
    const r = corriger(ex, champ.value), sep = w => /^[,.;:!?»)]/.test(w) ? '' : ' ';
    const rendu = (l, ok, cls) => l.map((w, k) => (k && !/’$/.test(l[k - 1]) ? sep(w) : '') + (ok[k] ? esc(w) : '<mark class="' + cls + '">' + esc(w) + '</mark>')).join('');
    if(A.J){ const j = A.J(); j.reecriture = j.reecriture && typeof j.reecriture === 'object' ? j.reecriture : {}; j.reecriture[i] = Math.max(j.reecriture[i] || 0, r.note); A.garder(); }
    A.poser(A.barre('matiere') + '<main class="coin-anglais copie-ecran reecriture"><h2>' + esc(tx('✍️ Réécriture (brevet)')) + ' · ' + (i + 1) + '/' + EX.length + '</h2>' +
      '<p><strong>' + esc(ex[0]) + '</strong></p><p class="gros-score">' + String(r.note).replace('.', ',') + '/10</p>' +
      '<p>' + esc(tx('Transformations réussies : {0} sur {1}. Fautes ajoutées ailleurs : {2}.', r.reussies, r.total, r.fauxAilleurs)) + '</p>' +
      '<h3>' + esc(tx('Ta réécriture')) + '</h3><p class="reec-eleve">' + rendu(r.a, r.okA, 'reec-faux') + '</p>' +
      '<h3>' + esc(tx('Texte attendu')) + '</h3><p class="reec-attendu">' + rendu(r.b, r.okB, 'reec-manque') + '</p>' +
      '<p class="piege-regle">💡 ' + esc(ex[4]) + '</p>' +
      '<p><button class="gros" data-a="reec" data-v="' + (i + 1) + '">' + esc(tx('Réécriture suivante ▶')) + '</button></p></main>');
  }
  M.actions.reec = v => ecran(v);
  M.actions['reec-corriger'] = () => correction();
  if(!M.cartes['matiere-ecran']) M.cartes['matiere-ecran'] = [];
  M.cartes['matiere-ecran'].push(() => { const A = api(); if(A.etatMatieres().derniere !== 'francais' || !['3e', '2nde', '1re', 'Tle'].includes(A.etatMatieres().niveau)) return '';   // v10.48 : exercice du brevet, pas avant la 3e
    return '<div class="cartes-anglais">' + M.carte('reec', '0', '✍️', A.esc(tx('✍️ Réécriture (brevet)')).replace(/^✍️ /, ''), A.esc(tx('Réécris le passage selon la consigne : l’appli corrige mot par mot, sur 10 points, comme au brevet.'))) + '</div>'; });
})();
