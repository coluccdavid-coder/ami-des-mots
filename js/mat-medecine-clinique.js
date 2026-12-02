// Ami des mots — v10.76 : MÉDECINE CLINIQUE ET INTERNAT, la suite de la matière « Médecine » : les grandes spécialités
// (cardiologie, pneumologie, neurologie, hépato-gastro-entérologie, endocrinologie, néphrologie-urologie), l'infectiologie,
// la mère et l'enfant, la psychiatrie, et l'accès à l'internat (EDN, ECOS). 10 chapitres de 20 questions, une fiche par chapitre.
// Banques : js/mat-medecine-clinique-1.js et -2.js (window.MEDECINE_CLINIQUE). Connaissances générales, jamais un avis médical.
// v12.1 : + hématologie et cancérologie, dermatologie, ORL et ophtalmologie, rhumatologie et orthopédie, urgences et réanimation,
// gériatrie et soins palliatifs (js/mat-medecine-clinique-3.js) : 16 chapitres rangés en 5 domaines.
(function(){
  'use strict';
  const M = window.MATIERES, B = window.MEDECINE_CLINIQUE; if(!M || !M.ajouter || !B || M.trouver('medecine-clinique')) return;
  // v12.1 : 16 chapitres rangés en 5 domaines (par organe, puis cerveau et sens, peau et appareil locomoteur,
  // urgences et âges de la vie, internat). Les anciens noms de domaines (S, I) gardent leurs traductions.
  const S = 'Grandes spécialités', I = 'Infections, mère et enfant, santé mentale', E = 'Accès à l’internat';
  const O = 'Spécialités d’organes et sang', N = 'Cerveau, sens et santé mentale', P = 'Peau, os et articulations', U = 'Urgences, infections et âges de la vie';
  const L = [
    ['cardiologie', 'Cardiologie : hypertension, infarctus, troubles du rythme, insuffisance cardiaque', O, 'cardio'],
    ['pneumologie', 'Pneumologie : asthme, BPCO, embolie pulmonaire, pneumonie', O, 'pneumo'],
    ['gastro', 'Hépato-gastro-entérologie : appendicite, foie, MICI, dépistage', O, 'gastro'],
    ['endocrino', 'Endocrinologie : diabète, thyroïde, hormones', O, 'endocrino'],
    ['nephro-uro', 'Néphrologie et urologie : rein, infections urinaires, calculs', O, 'nephro'],
    ['hemato-onco', 'Hématologie et cancérologie : anémies, leucémies, coagulation, dépistages', O, 'hemato'],
    ['neurologie', 'Neurologie : AVC, épilepsie, Parkinson, méningite', N, 'neuro'],
    ['orl-ophtalmo', 'ORL et ophtalmologie : angine, otite, surdité, œil rouge, glaucome', N, 'orl'],
    ['psychiatrie', 'Psychiatrie : dépression, anxiété, troubles psychotiques, addictions', N, 'psy'],
    ['dermato', 'Dermatologie : mélanome, psoriasis, eczéma, brûlures, purpura', P, 'dermato'],
    ['rhumato-ortho', 'Rhumatologie et orthopédie : arthrose, polyarthrite, ostéoporose, fractures', P, 'rhumato'],
    ['urgences-rea', 'Urgences et réanimation : arrêt cardiaque, choc, anaphylaxie, intoxications', U, 'urgences'],
    ['infectiologie', 'Infectiologie : antibiotiques, sepsis, VIH, paludisme, vaccination', U, 'infectio'],
    ['mere-enfant', 'Pédiatrie et gynécologie-obstétrique', U, 'mere_enfant'],
    ['geriatrie', 'Gériatrie, douleur et soins palliatifs : fragilité, chutes, fin de vie', U, 'geriatrie'],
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
      [E]:['Access to residency', 'Acceso a la residencia', 'Zugang zur Weiterbildung', 'Accesso alla specializzazione', 'Acesso ao internato'],
      [O]:['Organ specialties and blood', 'Especialidades de órganos y sangre', 'Organfächer und Blut', 'Specialità d’organo e sangue', 'Especialidades de órgãos e sangue'],
      [N]:['Brain, senses and mental health', 'Cerebro, sentidos y salud mental', 'Gehirn, Sinne und psychische Gesundheit', 'Cervello, sensi e salute mentale', 'Cérebro, sentidos e saúde mental'],
      [P]:['Skin, bones and joints', 'Piel, huesos y articulaciones', 'Haut, Knochen und Gelenke', 'Pelle, ossa e articolazioni', 'Pele, ossos e articulações'],
      [U]:['Emergencies, infections and stages of life', 'Urgencias, infecciones y etapas de la vida', 'Notfälle, Infektionen und Lebensphasen', 'Urgenze, infezioni ed età della vita', 'Urgências, infeções e idades da vida'] },
    ch:{ 'hemato-onco':['Haematology and oncology: anaemias, leukaemias, clotting, screening', 'Hematología y oncología: anemias, leucemias, coagulación, cribados', 'Hämatologie und Onkologie: Anämien, Leukämien, Gerinnung, Vorsorge', 'Ematologia e oncologia: anemie, leucemie, coagulazione, screening', 'Hematologia e oncologia: anemias, leucemias, coagulação, rastreios'],
      'orl-ophtalmo':['ENT and ophthalmology: sore throat, otitis, deafness, red eye, glaucoma', 'Otorrinolaringología y oftalmología: angina, otitis, sordera, ojo rojo, glaucoma', 'HNO und Augenheilkunde: Angina, Otitis, Schwerhörigkeit, rotes Auge, Glaukom', 'Otorinolaringoiatria e oculistica: tonsillite, otite, sordità, occhio rosso, glaucoma', 'Otorrinolaringologia e oftalmologia: amigdalite, otite, surdez, olho vermelho, glaucoma'],
      dermato:['Dermatology: melanoma, psoriasis, eczema, burns, purpura', 'Dermatología: melanoma, psoriasis, eccema, quemaduras, púrpura', 'Dermatologie: Melanom, Schuppenflechte, Ekzem, Verbrennungen, Purpura', 'Dermatologia: melanoma, psoriasi, eczema, ustioni, porpora', 'Dermatologia: melanoma, psoríase, eczema, queimaduras, púrpura'],
      'rhumato-ortho':['Rheumatology and orthopaedics: osteoarthritis, rheumatoid arthritis, osteoporosis, fractures', 'Reumatología y ortopedia: artrosis, artritis reumatoide, osteoporosis, fracturas', 'Rheumatologie und Orthopädie: Arthrose, rheumatoide Arthritis, Osteoporose, Brüche', 'Reumatologia e ortopedia: artrosi, artrite reumatoide, osteoporosi, fratture', 'Reumatologia e ortopedia: artrose, artrite reumatoide, osteoporose, fraturas'],
      'urgences-rea':['Emergencies and intensive care: cardiac arrest, shock, anaphylaxis, poisoning', 'Urgencias y reanimación: parada cardíaca, shock, anafilaxia, intoxicaciones', 'Notfall- und Intensivmedizin: Herzstillstand, Schock, Anaphylaxie, Vergiftungen', 'Urgenze e rianimazione: arresto cardiaco, shock, anafilassi, intossicazioni', 'Urgência e reanimação: paragem cardíaca, choque, anafilaxia, intoxicações'],
      geriatrie:['Geriatrics, pain and palliative care: frailty, falls, end of life', 'Geriatría, dolor y cuidados paliativos: fragilidad, caídas, final de la vida', 'Geriatrie, Schmerz und Palliativversorgung: Gebrechlichkeit, Stürze, Lebensende', 'Geriatria, dolore e cure palliative: fragilità, cadute, fine vita', 'Geriatria, dor e cuidados paliativos: fragilidade, quedas, fim de vida'],
      cardiologie:['Cardiology: hypertension, heart attack, arrhythmias, heart failure', 'Cardiología: hipertensión, infarto, arritmias, insuficiencia cardíaca', 'Kardiologie: Bluthochdruck, Herzinfarkt, Rhythmusstörungen, Herzinsuffizienz', 'Cardiologia: ipertensione, infarto, aritmie, scompenso cardiaco', 'Cardiologia: hipertensão, enfarte, arritmias, insuficiência cardíaca'],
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
