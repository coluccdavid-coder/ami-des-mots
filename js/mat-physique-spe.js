// Ami des mots — v10.75 : la PHYSIQUE-CHIMIE DE SPÉCIALITÉ devient une matière à part, au niveau de la SVT de spécialité.
// 16 chapitres de 20 questions (programme officiel de 1re et de Tle, méthode et ECE, épreuve du bac 2027), une fiche par chapitre
// (js/cours-fiches-physique-spe.js). Les chapitres de révision déjà présents dans « Physique-chimie » y restent.
// Banques : js/mat-physique-spe-1re.js et js/mat-physique-spe-tle.js (window.PHYSIQUE_SPE).
(function(){
  'use strict';
  const M = window.MATIERES, B = window.PHYSIQUE_SPE; if(!M || !M.ajouter || !B || M.trouver('physique-spe')) return;
  const D1 = '1re · Constitution et transformations de la matière', D2 = '1re · Mouvement, interactions et énergie', D3 = '1re · Ondes et signaux',
    T1 = 'Tle · Constitution et transformations de la matière', T2 = 'Tle · Mouvement et interactions', T3 = 'Tle · Énergie : conversions et transferts', T4 = 'Tle · Ondes et signaux',
    MB = 'Méthode et épreuve du bac';
  const L = [
    ['pc1-avancement', '1re · suivi d’une transformation : quantité de matière, avancement, oxydoréduction, titrage', D1, ['1re'], 'avancement'],
    ['pc1-structure', '1re · de la structure des entités aux propriétés : Lewis, géométrie, polarité, solubilité, extraction', D1, ['1re'], 'structure'],
    ['pc1-organique', '1re · chimie organique : groupes caractéristiques, synthèse, combustions', D1, ['1re'], 'organique'],
    ['pc1-champs', '1re · interactions et champs : Coulomb, gravitation, fluides au repos', D2, ['1re'], 'champs'],
    ['pc1-energie', '1re · énergie : cinétique, potentielle, travail, puissance électrique et rendement', D2, ['1re'], 'energie'],
    ['pc1-ondes', '1re · ondes mécaniques, lentilles, couleurs et photon', D3, ['1re'], 'ondes1'],
    ['pct-acide-base', 'Tle · acides et bases : pH, Ka, pKa, prédominance, tampons', T1, ['Tle'], 'acidebase'],
    ['pct-dosages', 'Tle · déterminer une composition : spectrophotométrie, conductimétrie, titrages', T1, ['Tle'], 'dosages'],
    ['pct-cinetique', 'Tle · évolution temporelle : cinétique, catalyse, décroissance radioactive', T1, ['Tle'], 'cinetique'],
    ['pct-equilibres', 'Tle · état final d’un système : quotient de réaction, équilibre, piles, électrolyse', T1, ['Tle'], 'equilibres'],
    ['pct-synthese', 'Tle · stratégies de synthèse organique : rendement, sélectivité, polymères', T1, ['Tle'], 'synthese'],
    ['pct-mecanique', 'Tle · mouvements : lois de Newton, champs uniformes, Kepler, satellites, fluides en écoulement', T2, ['Tle'], 'mecanique'],
    ['pct-thermo', 'Tle · thermodynamique : gaz parfait, premier principe, transferts thermiques, bilan radiatif', T3, ['Tle'], 'thermo'],
    ['pct-ondes', 'Tle · ondes et signaux : décibels, diffraction, interférences, Doppler, lunette, photoélectrique, circuit RC', T4, ['Tle'], 'ondes2'],
    ['pc-methode', 'Méthode : incertitudes, chiffres significatifs, ECE, Python', MB, ['1re', 'Tle'], 'methode'],
    ['pc-bac', 'Tle · le bac de physique-chimie 2027 : écrit, partie pratique, oral de contrôle', MB, ['Tle'], 'bac']
  ];
  const chapitres = L.filter(x => Array.isArray(B[x[4]]) && B[x[4]].length).map(([id, nom, dom, niv, b]) => ({ id, nom, dom, niv, banque:B[b] }));
  if(!chapitres.length) return;
  M.ajouter({ id:'physique-spe', nom:'Physique-chimie (spécialité)', ic:'⚗️',
    noms:{ en:'Physics and chemistry (specialty)', es:'Física y química (especialidad)', de:'Physik und Chemie (Profilfach)', it:'Fisica e chimica (specialità)', pt:'Física e química (especialidade)' },
    examens:{ '1re':'Évaluation de physique-chimie de spécialité · 1re', 'Tle':'Bac blanc de physique-chimie (connaissances)' },
    chapitres });

  const NOMS = {
    dom:{ [D1]:['Year 12 · Matter and its transformations', '1.º · Constitución y transformaciones de la materia', 'Klasse 11 · Aufbau und Umwandlungen der Materie', '4º anno · Costituzione e trasformazioni della materia', '11.º ano · Constituição e transformações da matéria'],
      [D2]:['Year 12 · Motion, interactions and energy', '1.º · Movimiento, interacciones y energía', 'Klasse 11 · Bewegung, Wechselwirkungen und Energie', '4º anno · Moto, interazioni ed energia', '11.º ano · Movimento, interações e energia'],
      [D3]:['Year 12 · Waves and signals', '1.º · Ondas y señales', 'Klasse 11 · Wellen und Signale', '4º anno · Onde e segnali', '11.º ano · Ondas e sinais'],
      [T1]:['Year 13 · Matter and its transformations', '2.º · Constitución y transformaciones de la materia', 'Klasse 12 · Aufbau und Umwandlungen der Materie', '5º anno · Costituzione e trasformazioni della materia', '12.º ano · Constituição e transformações da matéria'],
      [T2]:['Year 13 · Motion and interactions', '2.º · Movimiento e interacciones', 'Klasse 12 · Bewegung und Wechselwirkungen', '5º anno · Moto e interazioni', '12.º ano · Movimento e interações'],
      [T3]:['Year 13 · Energy: conversions and transfers', '2.º · Energía: conversiones y transferencias', 'Klasse 12 · Energie: Umwandlungen und Übertragungen', '5º anno · Energia: conversioni e trasferimenti', '12.º ano · Energia: conversões e transferências'],
      [T4]:['Year 13 · Waves and signals', '2.º · Ondas y señales', 'Klasse 12 · Wellen und Signale', '5º anno · Onde e segnali', '12.º ano · Ondas e sinais'],
      [MB]:['Method and the final exam', 'Método y examen final', 'Methode und Abiturprüfung', 'Metodo ed esame finale', 'Método e exame final'] },
    ch:{ 'pc1-avancement':['Year 12 · following a reaction: amount of substance, extent, redox, titration', '1.º · seguimiento de una transformación: cantidad de materia, avance, redox, valoración', 'Klasse 11 · Verlauf einer Reaktion: Stoffmenge, Umsatz, Redox, Titration', '4º anno · evoluzione di una trasformazione: quantità di sostanza, avanzamento, redox, titolazione', '11.º ano · evolução de uma transformação: quantidade de matéria, avanço, redox, titulação'],
      'pc1-structure':['Year 12 · from structure to properties: Lewis, shape, polarity, solubility, extraction', '1.º · de la estructura a las propiedades: Lewis, geometría, polaridad, solubilidad, extracción', 'Klasse 11 · von der Struktur zu den Eigenschaften: Lewis, Geometrie, Polarität, Löslichkeit, Extraktion', '4º anno · dalla struttura alle proprietà: Lewis, geometria, polarità, solubilità, estrazione', '11.º ano · da estrutura às propriedades: Lewis, geometria, polaridade, solubilidade, extração'],
      'pc1-organique':['Year 12 · organic chemistry: functional groups, synthesis, combustion', '1.º · química orgánica: grupos funcionales, síntesis, combustiones', 'Klasse 11 · organische Chemie: funktionelle Gruppen, Synthese, Verbrennung', '4º anno · chimica organica: gruppi funzionali, sintesi, combustioni', '11.º ano · química orgânica: grupos funcionais, síntese, combustões'],
      'pc1-champs':['Year 12 · interactions and fields: Coulomb, gravitation, fluids at rest', '1.º · interacciones y campos: Coulomb, gravitación, fluidos en reposo', 'Klasse 11 · Wechselwirkungen und Felder: Coulomb, Gravitation, ruhende Fluide', '4º anno · interazioni e campi: Coulomb, gravitazione, fluidi in quiete', '11.º ano · interações e campos: Coulomb, gravitação, fluidos em repouso'],
      'pc1-energie':['Year 12 · energy: kinetic, potential, work, electrical power and efficiency', '1.º · energía: cinética, potencial, trabajo, potencia eléctrica y rendimiento', 'Klasse 11 · Energie: kinetische, potentielle, Arbeit, elektrische Leistung und Wirkungsgrad', '4º anno · energia: cinetica, potenziale, lavoro, potenza elettrica e rendimento', '11.º ano · energia: cinética, potencial, trabalho, potência elétrica e rendimento'],
      'pc1-ondes':['Year 12 · mechanical waves, lenses, colours and the photon', '1.º · ondas mecánicas, lentes, colores y fotón', 'Klasse 11 · mechanische Wellen, Linsen, Farben und Photon', '4º anno · onde meccaniche, lenti, colori e fotone', '11.º ano · ondas mecânicas, lentes, cores e fotão'],
      'pct-acide-base':['Year 13 · acids and bases: pH, Ka, pKa, predominance, buffers', '2.º · ácidos y bases: pH, Ka, pKa, predominio, tampones', 'Klasse 12 · Säuren und Basen: pH, Ks, pKs, Vorherrschaft, Puffer', '5º anno · acidi e basi: pH, Ka, pKa, predominanza, tamponi', '12.º ano · ácidos e bases: pH, Ka, pKa, predominância, tampões'],
      'pct-dosages':['Year 13 · finding a composition: spectrophotometry, conductimetry, titrations', '2.º · determinar una composición: espectrofotometría, conductimetría, valoraciones', 'Klasse 12 · Zusammensetzung bestimmen: Photometrie, Leitfähigkeit, Titrationen', '5º anno · determinare una composizione: spettrofotometria, conduttimetria, titolazioni', '12.º ano · determinar uma composição: espetrofotometria, condutimetria, titulações'],
      'pct-cinetique':['Year 13 · change over time: kinetics, catalysis, radioactive decay', '2.º · evolución temporal: cinética, catálisis, desintegración radiactiva', 'Klasse 12 · zeitlicher Verlauf: Kinetik, Katalyse, radioaktiver Zerfall', '5º anno · evoluzione temporale: cinetica, catalisi, decadimento radioattivo', '12.º ano · evolução temporal: cinética, catálise, decaimento radioativo'],
      'pct-equilibres':['Year 13 · final state: reaction quotient, equilibrium, cells, electrolysis', '2.º · estado final: cociente de reacción, equilibrio, pilas, electrólisis', 'Klasse 12 · Endzustand: Reaktionsquotient, Gleichgewicht, Batterien, Elektrolyse', '5º anno · stato finale: quoziente di reazione, equilibrio, pile, elettrolisi', '12.º ano · estado final: quociente de reação, equilíbrio, pilhas, eletrólise'],
      'pct-synthese':['Year 13 · organic synthesis strategies: yield, selectivity, polymers', '2.º · estrategias de síntesis orgánica: rendimiento, selectividad, polímeros', 'Klasse 12 · Strategien der organischen Synthese: Ausbeute, Selektivität, Polymere', '5º anno · strategie di sintesi organica: resa, selettività, polimeri', '12.º ano · estratégias de síntese orgânica: rendimento, seletividade, polímeros'],
      'pct-mecanique':['Year 13 · motion: Newton’s laws, uniform fields, Kepler, satellites, flowing fluids', '2.º · movimientos: leyes de Newton, campos uniformes, Kepler, satélites, fluidos', 'Klasse 12 · Bewegungen: Newtonsche Gesetze, homogene Felder, Kepler, Satelliten, Strömungen', '5º anno · moti: leggi di Newton, campi uniformi, Keplero, satelliti, fluidi in moto', '12.º ano · movimentos: leis de Newton, campos uniformes, Kepler, satélites, fluidos'],
      'pct-thermo':['Year 13 · thermodynamics: ideal gas, first law, heat transfer, radiation balance', '2.º · termodinámica: gas ideal, primer principio, transferencias térmicas, balance radiativo', 'Klasse 12 · Thermodynamik: ideales Gas, erster Hauptsatz, Wärmeübertragung, Strahlungsbilanz', '5º anno · termodinamica: gas perfetto, primo principio, trasferimenti termici, bilancio radiativo', '12.º ano · termodinâmica: gás ideal, primeiro princípio, transferências térmicas, balanço radiativo'],
      'pct-ondes':['Year 13 · waves and signals: decibels, diffraction, interference, Doppler, telescope, photoelectric effect, RC circuit', '2.º · ondas y señales: decibelios, difracción, interferencias, Doppler, anteojo, efecto fotoeléctrico, circuito RC', 'Klasse 12 · Wellen und Signale: Dezibel, Beugung, Interferenz, Doppler, Fernrohr, Photoeffekt, RC-Kreis', '5º anno · onde e segnali: decibel, diffrazione, interferenza, Doppler, cannocchiale, effetto fotoelettrico, circuito RC', '12.º ano · ondas e sinais: decibéis, difração, interferências, Doppler, luneta, efeito fotoelétrico, circuito RC'],
      'pc-methode':['Method: uncertainties, significant figures, practical exam, Python', 'Método: incertidumbres, cifras significativas, prueba práctica, Python', 'Methode: Messunsicherheit, signifikante Stellen, praktische Prüfung, Python', 'Metodo: incertezze, cifre significative, prova pratica, Python', 'Método: incertezas, algarismos significativos, prova prática, Python'],
      'pc-bac':['Year 13 · the 2027 physics and chemistry exam: written, practical, oral resit', '2.º · el examen de física y química 2027: escrito, práctica, oral de recuperación', 'Klasse 12 · die Physik-Chemie-Prüfung 2027: schriftlich, praktisch, mündliche Nachprüfung', '5º anno · l’esame di fisica e chimica 2027: scritto, pratica, orale di recupero', '12.º ano · o exame de física e química 2027: escrito, prática, oral de recurso'] }
  };
  const T = window.MATIERES_LANGUES || (window.MATIERES_LANGUES = {});
  ['en', 'es', 'de', 'it', 'pt'].forEach((l, i) => {
    const d = T[l] = T[l] || { noms:{}, q:{} }; d.noms = d.noms || {};
    const x = d.noms['physique-spe'] = d.noms['physique-spe'] || { dom:{}, ch:{} }; x.dom = x.dom || {}; x.ch = x.ch || {};
    for(const [k, v] of Object.entries(NOMS.dom)) if(!x.dom[k]) x.dom[k] = v[i];
    for(const [k, v] of Object.entries(NOMS.ch)) if(!x.ch[k]) x.ch[k] = v[i];
  });
})();
