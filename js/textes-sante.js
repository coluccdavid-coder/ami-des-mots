// Ami des mots — v12.1 : traductions des cartes des études de santé (clé = français ; valeurs = en, es, de, it, pt).
(function(){
  'use strict';
  const T = {
    "Médecine : licence portail santé, PASS, LAS et premières années":["Medicine: licence portail santé, PASS, LAS and first years","Medicina: licence portail santé, PASS, LAS y primeros años","Medizin: licence portail santé, PASS, LAS und erste Studienjahre","Medicina: licence portail santé, PASS, LAS e primi anni","Medicina: licence portail santé, PASS, LAS e primeiros anos"],
    "Anatomie, biochimie, génétique, pharmacologie, santé publique, sémiologie":["Anatomy, biochemistry, genetics, pharmacology, public health, clinical signs","Anatomía, bioquímica, genética, farmacología, salud pública, semiología","Anatomie, Biochemie, Genetik, Pharmakologie, öffentliche Gesundheit, Semiologie","Anatomia, biochimica, genetica, farmacologia, sanità pubblica, semeiotica","Anatomia, bioquímica, genética, farmacologia, saúde pública, semiologia"],
    "16 spécialités : organes, urgences, peau, os, ORL, yeux, gériatrie, EDN et ECOS":["16 specialties: organs, emergencies, skin, bones, ENT, eyes, geriatrics, national exams and OSCE","16 especialidades: órganos, urgencias, piel, huesos, ORL, ojos, geriatría, exámenes nacionales y ECOE","16 Fachgebiete: Organe, Notfälle, Haut, Knochen, HNO, Augen, Geriatrie, nationale Prüfungen und OSCE","16 specialità: organi, urgenze, pelle, ossa, ORL, occhi, geriatria, esami nazionali e OSCE","16 especialidades: órgãos, urgências, pele, ossos, ORL, olhos, geriatria, exames nacionais e ECOS"],
    "Études d’infirmier (IFSI)":["Nursing studies (IFSI)","Estudios de enfermería (IFSI)","Pflegestudium (IFSI)","Studi infermieristici (IFSI)","Estudos de enfermagem (IFSI)"],
    "16 leçons, examen blanc, calculs de doses, stages, référentiel 2026":["16 lessons, mock exam, dose calculations, placements, 2026 curriculum","16 lecciones, examen de prueba, cálculo de dosis, prácticas, plan de 2026","16 Lektionen, Probeprüfung, Dosisberechnung, Praktika, Lehrplan 2026","16 lezioni, esame simulato, calcolo delle dosi, tirocini, programma 2026","16 lições, exame simulado, cálculo de doses, estágios, referencial de 2026"]
  };
  if(window.TRAD_ECRANS) for(const [k, v] of Object.entries(T)) if(!window.TRAD_ECRANS[k]) window.TRAD_ECRANS[k] = v;
})();
