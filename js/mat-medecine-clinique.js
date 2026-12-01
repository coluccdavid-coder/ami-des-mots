// Ami des mots — v10.76 : MÉDECINE CLINIQUE ET INTERNAT, la suite de la matière « Médecine » : les grandes spécialités
// (cardiologie, pneumologie, neurologie, hépato-gastro-entérologie, endocrinologie, néphrologie-urologie), l'infectiologie,
// la mère et l'enfant, la psychiatrie, et l'accès à l'internat (EDN, ECOS). 10 chapitres de 20 questions, une fiche par chapitre.
// Banques : js/mat-medecine-clinique-1.js et -2.js (window.MEDECINE_CLINIQUE). Connaissances générales, jamais un avis médical.
(function(){
  'use strict';
  const M = window.MATIERES, B = window.MEDECINE_CLINIQUE; if(!M || !M.ajouter || !B || M.trouver('medecine-clinique')) return;
  const S = 'Grandes spécialités', I = 'Infections, mère et enfant, santé mentale', E = 'Accès à l’internat';
  const L = [
    ['cardiologie', 'Cardiologie : hypertension, infarctus, troubles du rythme, insuffisance cardiaque', S, 'cardio'],
    ['pneumologie', 'Pneumologie : asthme, BPCO, embolie pulmonaire, pneumonie', S, 'pneumo'],
    ['neurologie', 'Neurologie : AVC, épilepsie, Parkinson, méningite', S, 'neuro'],
    ['gastro', 'Hépato-gastro-entérologie : appendicite, foie, MICI, dépistage', S, 'gastro'],
    ['endocrino', 'Endocrinologie : diabète, thyroïde, hormones', S, 'endocrino'],
    ['nephro-uro', 'Néphrologie et urologie : rein, infections urinaires, calculs', S, 'nephro'],
    ['infectiologie', 'Infectiologie : antibiotiques, sepsis, VIH, paludisme, vaccination', I, 'infectio'],
    ['mere-enfant', 'Pédiatrie et gynécologie-obstétrique', I, 'mere_enfant'],
    ['psychiatrie', 'Psychiatrie : dépression, anxiété, troubles psychotiques, addictions', I, 'psy'],
    ['internat', 'Accès à l’internat : EDN, ECOS, rangs A et B, choix de spécialité', E, 'internat']
  ];
  const chapitres = L.filter(x => Array.isArray(B[x[3]]) && B[x[3]].length).map(([id, nom, dom, b]) => ({ id, nom, dom, niv:['Sup'], banque:B[b] }));
  if(!chapitres.length) return;
  M.ajouter({ id:'medecine-clinique', nom:'Médecine clinique et internat', ic:'🏥', examens:{},
    noms:{ en:'Clinical medicine and residency', es:'Medicina clínica y residencia', de:'Klinische Medizin und Facharztweiterbildung', it:'Medicina clinica e specializzazione', pt:'Medicina clínica e internato' },
    chapitres });
  const NOMS = {
    dom:{ [S]:['Main specialties', 'Grandes especialidades', 'Große Fachgebiete', 'Grandi specialità', 'Grandes especialidades'],
      [I]:['Infections, mother and child, mental health', 'Infecciones, madre e hijo, salud mental', 'Infektionen, Mutter und Kind, psychische Gesundheit', 'Infezioni, madre e bambino, salute mentale', 'Infeções, mãe e filho, saúde mental'],
      [E]:['Access to residency', 'Acceso a la residencia', 'Zugang zur Weiterbildung', 'Accesso alla specializzazione', 'Acesso ao internato'] },
    ch:{ cardiologie:['Cardiology: hypertension, heart attack, arrhythmias, heart failure', 'Cardiología: hipertensión, infarto, arritmias, insuficiencia cardíaca', 'Kardiologie: Bluthochdruck, Herzinfarkt, Rhythmusstörungen, Herzinsuffizienz', 'Cardiologia: ipertensione, infarto, aritmie, scompenso cardiaco', 'Cardiologia: hipertensão, enfarte, arritmias, insuficiência cardíaca'],
      pneumologie:['Pulmonology: asthma, COPD, pulmonary embolism, pneumonia', 'Neumología: asma, EPOC, embolia pulmonar, neumonía', 'Pneumologie: Asthma, COPD, Lungenembolie, Pneumonie', 'Pneumologia: asma, BPCO, embolia polmonare, polmonite', 'Pneumologia: asma, DPOC, embolia pulmonar, pneumonia'],
      neurologie:['Neurology: stroke, epilepsy, Parkinson’s, meningitis', 'Neurología: ictus, epilepsia, Parkinson, meningitis', 'Neurologie: Schlaganfall, Epilepsie, Parkinson, Meningitis', 'Neurologia: ictus, epilessia, Parkinson, meningite', 'Neurologia: AVC, epilepsia, Parkinson, meningite'],
      gastro:['Gastroenterology and hepatology: appendicitis, liver, IBD, screening', 'Gastroenterología y hepatología: apendicitis, hígado, EII, cribado', 'Gastroenterologie und Hepatologie: Blinddarm, Leber, CED, Vorsorge', 'Gastroenterologia ed epatologia: appendicite, fegato, MICI, screening', 'Gastrenterologia e hepatologia: apendicite, fígado, DII, rastreio'],
      endocrino:['Endocrinology: diabetes, thyroid, hormones', 'Endocrinología: diabetes, tiroides, hormonas', 'Endokrinologie: Diabetes, Schilddrüse, Hormone', 'Endocrinologia: diabete, tiroide, ormoni', 'Endocrinologia: diabetes, tiroide, hormonas'],
      'nephro-uro':['Nephrology and urology: kidney, urinary infections, stones', 'Nefrología y urología: riñón, infecciones urinarias, cálculos', 'Nephrologie und Urologie: Niere, Harnwegsinfekte, Steine', 'Nefrologia e urologia: rene, infezioni urinarie, calcoli', 'Nefrologia e urologia: rim, infeções urinárias, cálculos'],
      infectiologie:['Infectious diseases: antibiotics, sepsis, HIV, malaria, vaccination', 'Infectología: antibióticos, sepsis, VIH, paludismo, vacunación', 'Infektiologie: Antibiotika, Sepsis, HIV, Malaria, Impfung', 'Infettivologia: antibiotici, sepsi, HIV, malaria, vaccinazione', 'Infecciologia: antibióticos, sépsis, VIH, malária, vacinação'],
      'mere-enfant':['Paediatrics, gynaecology and obstetrics', 'Pediatría, ginecología y obstetricia', 'Kinderheilkunde, Gynäkologie und Geburtshilfe', 'Pediatria, ginecologia e ostetricia', 'Pediatria, ginecologia e obstetrícia'],
      psychiatrie:['Psychiatry: depression, anxiety, psychotic disorders, addictions', 'Psiquiatría: depresión, ansiedad, trastornos psicóticos, adicciones', 'Psychiatrie: Depression, Angst, psychotische Störungen, Sucht', 'Psichiatria: depressione, ansia, disturbi psicotici, dipendenze', 'Psiquiatria: depressão, ansiedade, perturbações psicóticas, dependências'],
      internat:['Access to residency: national exams, OSCE, A and B ranks, choosing a specialty', 'Acceso a la residencia: exámenes nacionales, ECOE, rangos A y B, elección de especialidad', 'Zugang zur Weiterbildung: nationale Prüfungen, OSCE, Rang A und B, Fachwahl', 'Accesso alla specializzazione: esami nazionali, OSCE, livelli A e B, scelta della specialità', 'Acesso ao internato: exames nacionais, OSCE, níveis A e B, escolha da especialidade'] }
  };
  const T = window.MATIERES_LANGUES || (window.MATIERES_LANGUES = {});
  ['en', 'es', 'de', 'it', 'pt'].forEach((l, i) => {
    const d = T[l] = T[l] || { noms:{}, q:{} }; d.noms = d.noms || {};
    const x = d.noms['medecine-clinique'] = d.noms['medecine-clinique'] || { dom:{}, ch:{} }; x.dom = x.dom || {}; x.ch = x.ch || {};
    for(const [k, v] of Object.entries(NOMS.dom)) if(!x.dom[k]) x.dom[k] = v[i];
    for(const [k, v] of Object.entries(NOMS.ch)) if(!x.ch[k]) x.ch[k] = v[i];
  });
})();
