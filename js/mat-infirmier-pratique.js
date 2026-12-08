// Ami des mots — v10.77 : INFIRMIER, DIPLÔME D'ÉTAT ET PRATIQUE : la suite des 10 chapitres IFSI de « Médecine ».
// v12.1 : la matière s'appelle « Études d’infirmier (IFSI) » et réunit les 16 chapitres (10 leçons IFSI + 6 de pratique).
// 6 chapitres de 20 questions et une fiche par chapitre. Banques : js/mat-infirmier-pratique-banques.js (window.INFIRMIER_PRATIQUE).
(function(){
  'use strict';
  const M = window.MATIERES, B = window.INFIRMIER_PRATIQUE; if(!M || !M.ajouter || !B || M.trouver('infirmier')) return;
  const S = 'Soins et sécurité', P = 'Publics et accompagnement', R = 'Le métier';
  const L = [
    ['calculs-avances', 'Calculs avancés : pourcentages, dilutions, pousse-seringue, unités', S, 'calculs'],
    ['perioperatoire', 'Périopératoire et douleur : avant, pendant et après le bloc', S, 'periop'],
    ['personne-agee', 'Soins à la personne âgée : escarres, chutes, dénutrition, bientraitance', P, 'geriatrie'],
    ['enfant', 'Soins à l’enfant : douleur, doses, signes d’alerte, protection', P, 'enfant'],
    ['soins-palliatifs', 'Soins palliatifs et fin de vie : confort, droits, accompagnement', P, 'palliatif'],
    ['metier-2026', 'Le métier en 2026 : nouveau référentiel, rôle propre, spécialisations', R, 'metier']
  ];
  const chapitres = L.filter(x => Array.isArray(B[x[3]]) && B[x[3]].length).map(([id, nom, dom, b]) => ({ id, nom, dom, niv:['Sup'], banque:B[b] }));
  if(!chapitres.length) return;
  M.ajouter({ id:'infirmier', nom:'Infirmier : diplôme d’État et pratique', ic:'💉', examens:{},
    noms:{ en:'Nursing: state diploma and practice', es:'Enfermería: diploma estatal y práctica', de:'Pflege: Staatsexamen und Praxis', it:'Infermieristica: diploma di Stato e pratica', pt:'Enfermagem: diploma de Estado e prática' },
    chapitres });
  const NOMS = {
    dom:{ [S]:['Care and safety', 'Cuidados y seguridad', 'Pflege und Sicherheit', 'Cure e sicurezza', 'Cuidados e segurança'],
      [P]:['Patients and support', 'Pacientes y acompañamiento', 'Patienten und Begleitung', 'Pazienti e accompagnamento', 'Doentes e acompanhamento'],
      [R]:['The profession', 'La profesión', 'Der Beruf', 'La professione', 'A profissão'] },
    ch:{ 'calculs-avances':['Advanced calculations: percentages, dilutions, syringe drivers, units', 'Cálculos avanzados: porcentajes, diluciones, bomba de jeringa, unidades', 'Fortgeschrittene Berechnungen: Prozente, Verdünnungen, Spritzenpumpe, Einheiten', 'Calcoli avanzati: percentuali, diluizioni, pompa a siringa, unità', 'Cálculos avançados: percentagens, diluições, seringa perfusora, unidades'],
      perioperatoire:['Perioperative care and pain: before, during and after surgery', 'Perioperatorio y dolor: antes, durante y después del quirófano', 'Perioperative Pflege und Schmerz: vor, während und nach der OP', 'Perioperatorio e dolore: prima, durante e dopo la sala operatoria', 'Perioperatório e dor: antes, durante e depois do bloco'],
      'personne-agee':['Caring for older people: pressure sores, falls, undernutrition, good care', 'Cuidados a la persona mayor: úlceras, caídas, desnutrición, buen trato', 'Pflege älterer Menschen: Dekubitus, Stürze, Mangelernährung, gute Pflege', 'Cure alla persona anziana: piaghe, cadute, denutrizione, buon trattamento', 'Cuidados à pessoa idosa: úlceras, quedas, desnutrição, bom trato'],
      enfant:['Caring for children: pain, doses, warning signs, protection', 'Cuidados al niño: dolor, dosis, signos de alarma, protección', 'Pflege von Kindern: Schmerz, Dosen, Warnzeichen, Schutz', 'Cure al bambino: dolore, dosi, segni d’allarme, protezione', 'Cuidados à criança: dor, doses, sinais de alerta, proteção'],
      'soins-palliatifs':['Palliative and end-of-life care: comfort, rights, support', 'Cuidados paliativos y final de la vida: confort, derechos, acompañamiento', 'Palliativpflege und Lebensende: Komfort, Rechte, Begleitung', 'Cure palliative e fine vita: comfort, diritti, accompagnamento', 'Cuidados paliativos e fim de vida: conforto, direitos, acompanhamento'],
      'metier-2026':['The profession in 2026: new curriculum, autonomous role, specialisations', 'La profesión en 2026: nuevo plan de estudios, papel propio, especializaciones', 'Der Beruf 2026: neuer Lehrplan, eigenverantwortliche Aufgaben, Fachweiterbildungen', 'La professione nel 2026: nuovo ordinamento, ruolo proprio, specializzazioni', 'A profissão em 2026: novo referencial, papel próprio, especializações'] }
  };
  const T = window.MATIERES_LANGUES || (window.MATIERES_LANGUES = {});
  ['en', 'es', 'de', 'it', 'pt'].forEach((l, i) => {
    const d = T[l] = T[l] || { noms:{}, q:{} }; d.noms = d.noms || {};
    const x = d.noms.infirmier = d.noms.infirmier || { dom:{}, ch:{} }; x.dom = x.dom || {}; x.ch = x.ch || {};
    for(const [k, v] of Object.entries(NOMS.dom)) if(!x.dom[k]) x.dom[k] = v[i];
    for(const [k, v] of Object.entries(NOMS.ch)) if(!x.ch[k]) x.ch[k] = v[i];
  });

  // v12.1 : rangement des études de santé. Les 10 leçons IFSI quittent « Médecine » pour rejoindre cette matière, renommée
  // « Études d’infirmier (IFSI) » : 16 chapitres au même endroit. Leurs traductions et leurs fiches restent rangées sous
  // « medecine/… » (ch.src) ; la progression déjà faite suit (voir etatMatieres dans js/jeu.js).
  const inf = M.trouver('infirmier'), med = M.trouver('medecine');
  if(inf && med){
    const ifsi = med.chapitres.filter(c => /^ifsi-/.test(c.id));
    ifsi.forEach(c => { c.src = 'medecine'; });
    med.chapitres = med.chapitres.filter(c => !/^ifsi-/.test(c.id));
    inf.chapitres = ifsi.concat(inf.chapitres.filter(c => !/^ifsi-/.test(c.id)));
    inf.alias = inf.alias || 'medecine';
    inf.nom = 'Études d’infirmier (IFSI)';
    inf.noms = { en:'Nursing studies (IFSI)', es:'Estudios de enfermería (IFSI)', de:'Pflegestudium (IFSI)', it:'Studi infermieristici (IFSI)', pt:'Estudos de enfermagem (IFSI)' };
    // « Médecine » devient « Médecine : licence portail santé, PASS, LAS et premières années », domaines dans l'ordre des études.
    med.nom = 'Médecine : licence portail santé, PASS, LAS et premières années';
    const ORDRE = ['Le corps humain', 'Anatomie', 'Sciences fondamentales', 'Médicaments et santé publique', 'Clinique', 'Sciences humaines et sociales', 'Orientation'];
    const rang = c => { const k = ORDRE.indexOf(c.dom); return k < 0 ? ORDRE.length : k; };
    med.chapitres = med.chapitres.map((c, k) => [c, k]).sort((a, b) => rang(a[0]) - rang(b[0]) || a[1] - b[1]).map(x => x[0]);
    const NOMS_MAT = { medecine:['Medicine: licence portail santé, PASS, LAS and first years', 'Medicina: licence portail santé, PASS, LAS y primeros años', 'Medizin: licence portail santé, PASS, LAS und erste Studienjahre', 'Medicina: licence portail santé, PASS, LAS e primi anni', 'Medicina: licence portail santé, PASS, LAS e primeiros anos'],
      infirmier:['Nursing studies (IFSI)', 'Estudios de enfermería (IFSI)', 'Pflegestudium (IFSI)', 'Studi infermieristici (IFSI)', 'Estudos de enfermagem (IFSI)'] };
    ['en', 'es', 'de', 'it', 'pt'].forEach((l, i) => { const d = T[l] = T[l] || { noms:{}, q:{} }; d.noms = d.noms || {};
      for(const [mid, v] of Object.entries(NOMS_MAT)){ const x = d.noms[mid] = d.noms[mid] || { dom:{}, ch:{} }; x.nom = v[i]; } });
  }
})();
