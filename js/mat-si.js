// Ami des mots — v10.89 : les SCIENCES DE L'INGÉNIEUR (SI) deviennent une matière de spécialité à part entière.
// 16 chapitres de 20 questions (programme officiel de 1re et de Tle, sciences physiques de Tle, projet, épreuve du bac 2027),
// une fiche par chapitre (js/cours-fiches-si.js). Banques : js/mat-si-1re.js et js/mat-si-tle.js (window.SI_SPE).
(function(){
  'use strict';
  const M = window.MATIERES, B = window.SI_SPE; if(!M || !M.ajouter || !B || M.trouver('si')) return;
  const D1 = '1re · Analyser et modéliser un produit', D2 = '1re · Mécanique et énergie', D3 = '1re · Information et communication',
    T1 = 'Tle · Modéliser et dimensionner', T2 = 'Tle · Expérimenter, simuler, valider', T3 = 'Tle · Sciences physiques', MB = 'Projet et épreuve du bac';
  const L = [
    ['si1-analyse', '1re · analyser un produit : besoin, cahier des charges, SysML, écoconception', D1, ['1re'], 'analyse'],
    ['si1-chaines', '1re · chaînes de puissance et d’information : capteurs, traitement, actionneurs', D1, ['1re'], 'chaines'],
    ['si1-statique', '1re · statique : forces, moments, liaisons, principe fondamental de la statique', D2, ['1re'], 'statique'],
    ['si1-cinematique', '1re · cinématique : vitesses, accélérations, transmissions de mouvement', D2, ['1re'], 'cinematique'],
    ['si1-energie', '1re · énergie et puissance : P = F·v, P = C·ω, P = U·I, rendement', D2, ['1re'], 'energie'],
    ['si1-electricite', '1re · électricité : lois des circuits, moteur à courant continu, hacheur', D2, ['1re'], 'electricite'],
    ['si1-numerique', '1re · information numérique : binaire, logique, conversion, programmation', D3, ['1re'], 'numerique'],
    ['si1-reseaux', '1re · réseaux et communication : protocoles, adresses IP, objets connectés', D3, ['1re'], 'reseaux'],
    ['sit-dynamique', 'Tle · dynamique : principe fondamental, inertie, couples', T1, ['Tle'], 'dynamique'],
    ['sit-rdm', 'Tle · résistance des matériaux : contraintes, déformations, coefficient de sécurité', T1, ['Tle'], 'rdm'],
    ['sit-asservissement', 'Tle · systèmes asservis : boucle fermée, stabilité, précision, rapidité', T1, ['Tle'], 'asservissement'],
    ['sit-stockage', 'Tle · énergie : stockage, conversion, énergies renouvelables', T1, ['Tle'], 'stockage'],
    ['sit-simulation', 'Tle · expérimenter et simuler : écarts, modèles, validation', T2, ['Tle'], 'simulation'],
    ['sit-physique', 'Tle · sciences physiques : ondes, condensateur, transferts thermiques, mécanique', T3, ['Tle'], 'physique'],
    ['si-projet', 'Projet en équipe, démarche et Grand oral', MB, ['1re', 'Tle'], 'projet'],
    ['si-bac', 'Tle · le bac de SI 2027 : écrit de 3 h 30, partie pratique, note finale', MB, ['Tle'], 'bac']
  ];
  const chapitres = L.filter(x => Array.isArray(B[x[4]]) && B[x[4]].length).map(([id, nom, dom, niv, b]) => ({ id, nom, dom, niv, banque:B[b] }));
  if(!chapitres.length) return;
  M.ajouter({ id:'si', nom:'Sciences de l’ingénieur (spécialité)', ic:'⚙️',
    noms:{ en:'Engineering science (specialty)', es:'Ciencias de la ingeniería (especialidad)', de:'Ingenieurwissenschaften (Profilfach)', it:'Scienze dell’ingegneria (specialità)', pt:'Ciências da engenharia (especialidade)' },
    examens:{ '1re':'Évaluation de sciences de l’ingénieur · 1re', 'Tle':'Bac blanc de sciences de l’ingénieur (connaissances)' },
    chapitres });

  const NOMS = {
    dom:{ [D1]:['Year 12 · Analysing and modelling a product', '1.º · Analizar y modelizar un producto', 'Klasse 11 · Ein Produkt analysieren und modellieren', '4º anno · Analizzare e modellizzare un prodotto', '11.º ano · Analisar e modelar um produto'],
      [D2]:['Year 12 · Mechanics and energy', '1.º · Mecánica y energía', 'Klasse 11 · Mechanik und Energie', '4º anno · Meccanica ed energia', '11.º ano · Mecânica e energia'],
      [D3]:['Year 12 · Information and communication', '1.º · Información y comunicación', 'Klasse 11 · Information und Kommunikation', '4º anno · Informazione e comunicazione', '11.º ano · Informação e comunicação'],
      [T1]:['Year 13 · Modelling and sizing', '2.º · Modelizar y dimensionar', 'Klasse 12 · Modellieren und dimensionieren', '5º anno · Modellizzare e dimensionare', '12.º ano · Modelar e dimensionar'],
      [T2]:['Year 13 · Experimenting, simulating, validating', '2.º · Experimentar, simular, validar', 'Klasse 12 · Experimentieren, simulieren, validieren', '5º anno · Sperimentare, simulare, convalidare', '12.º ano · Experimentar, simular, validar'],
      [T3]:['Year 13 · Physical sciences', '2.º · Ciencias físicas', 'Klasse 12 · Physik', '5º anno · Scienze fisiche', '12.º ano · Ciências físicas'],
      [MB]:['Project and the final exam', 'Proyecto y examen final', 'Projekt und Abiturprüfung', 'Progetto ed esame finale', 'Projeto e exame final'] },
    ch:{ 'si1-analyse':['Year 12 · analysing a product: need, specifications, SysML, eco-design', '1.º · analizar un producto: necesidad, pliego de condiciones, SysML, ecodiseño', 'Klasse 11 · ein Produkt analysieren: Bedarf, Lastenheft, SysML, Ökodesign', '4º anno · analizzare un prodotto: bisogno, capitolato, SysML, ecoprogettazione', '11.º ano · analisar um produto: necessidade, caderno de encargos, SysML, ecodesign'],
      'si1-chaines':['Year 12 · power and information chains: sensors, processing, actuators', '1.º · cadenas de potencia y de información: sensores, tratamiento, actuadores', 'Klasse 11 · Energie- und Informationskette: Sensoren, Verarbeitung, Aktoren', '4º anno · catene di potenza e di informazione: sensori, elaborazione, attuatori', '11.º ano · cadeias de potência e de informação: sensores, processamento, atuadores'],
      'si1-statique':['Year 12 · statics: forces, moments, joints, fundamental principle of statics', '1.º · estática: fuerzas, momentos, uniones, principio fundamental de la estática', 'Klasse 11 · Statik: Kräfte, Momente, Gelenke, Gleichgewichtsbedingungen', '4º anno · statica: forze, momenti, vincoli, principio fondamentale della statica', '11.º ano · estática: forças, momentos, ligações, princípio fundamental da estática'],
      'si1-cinematique':['Year 12 · kinematics: speeds, accelerations, motion transmission', '1.º · cinemática: velocidades, aceleraciones, transmisiones de movimiento', 'Klasse 11 · Kinematik: Geschwindigkeiten, Beschleunigungen, Bewegungsübertragung', '4º anno · cinematica: velocità, accelerazioni, trasmissioni del moto', '11.º ano · cinemática: velocidades, acelerações, transmissões de movimento'],
      'si1-energie':['Year 12 · energy and power: P = F·v, P = C·ω, P = U·I, efficiency', '1.º · energía y potencia: P = F·v, P = C·ω, P = U·I, rendimiento', 'Klasse 11 · Energie und Leistung: P = F·v, P = M·ω, P = U·I, Wirkungsgrad', '4º anno · energia e potenza: P = F·v, P = C·ω, P = U·I, rendimento', '11.º ano · energia e potência: P = F·v, P = C·ω, P = U·I, rendimento'],
      'si1-electricite':['Year 12 · electricity: circuit laws, DC motor, chopper', '1.º · electricidad: leyes de los circuitos, motor de corriente continua, troceador', 'Klasse 11 · Elektrizität: Schaltungsgesetze, Gleichstrommotor, Gleichstromsteller', '4º anno · elettricità: leggi dei circuiti, motore in corrente continua, chopper', '11.º ano · eletricidade: leis dos circuitos, motor de corrente contínua, chopper'],
      'si1-numerique':['Year 12 · digital information: binary, logic, conversion, programming', '1.º · información digital: binario, lógica, conversión, programación', 'Klasse 11 · digitale Information: Binärsystem, Logik, Umsetzung, Programmierung', '4º anno · informazione digitale: binario, logica, conversione, programmazione', '11.º ano · informação digital: binário, lógica, conversão, programação'],
      'si1-reseaux':['Year 12 · networks and communication: protocols, IP addresses, connected objects', '1.º · redes y comunicación: protocolos, direcciones IP, objetos conectados', 'Klasse 11 · Netzwerke und Kommunikation: Protokolle, IP-Adressen, vernetzte Geräte', '4º anno · reti e comunicazione: protocolli, indirizzi IP, oggetti connessi', '11.º ano · redes e comunicação: protocolos, endereços IP, objetos conectados'],
      'sit-dynamique':['Year 13 · dynamics: fundamental principle, inertia, torques', '2.º · dinámica: principio fundamental, inercia, pares', 'Klasse 12 · Dynamik: Grundgesetz, Trägheit, Drehmomente', '5º anno · dinamica: principio fondamentale, inerzia, coppie', '12.º ano · dinâmica: princípio fundamental, inércia, binários'],
      'sit-rdm':['Year 13 · strength of materials: stress, strain, safety factor', '2.º · resistencia de materiales: tensiones, deformaciones, coeficiente de seguridad', 'Klasse 12 · Festigkeitslehre: Spannungen, Verformungen, Sicherheitsfaktor', '5º anno · resistenza dei materiali: sollecitazioni, deformazioni, coefficiente di sicurezza', '12.º ano · resistência dos materiais: tensões, deformações, coeficiente de segurança'],
      'sit-asservissement':['Year 13 · control systems: closed loop, stability, accuracy, speed', '2.º · sistemas realimentados: lazo cerrado, estabilidad, precisión, rapidez', 'Klasse 12 · Regelkreise: geschlossener Kreis, Stabilität, Genauigkeit, Schnelligkeit', '5º anno · sistemi retroazionati: anello chiuso, stabilità, precisione, rapidità', '12.º ano · sistemas controlados: malha fechada, estabilidade, precisão, rapidez'],
      'sit-stockage':['Year 13 · energy: storage, conversion, renewables', '2.º · energía: almacenamiento, conversión, renovables', 'Klasse 12 · Energie: Speicherung, Umwandlung, erneuerbare Energien', '5º anno · energia: accumulo, conversione, rinnovabili', '12.º ano · energia: armazenamento, conversão, renováveis'],
      'sit-simulation':['Year 13 · experimenting and simulating: gaps, models, validation', '2.º · experimentar y simular: diferencias, modelos, validación', 'Klasse 12 · Experimentieren und Simulieren: Abweichungen, Modelle, Validierung', '5º anno · sperimentare e simulare: scarti, modelli, convalida', '12.º ano · experimentar e simular: desvios, modelos, validação'],
      'sit-physique':['Year 13 · physical sciences: waves, capacitor, heat transfer, mechanics', '2.º · ciencias físicas: ondas, condensador, transferencias térmicas, mecánica', 'Klasse 12 · Physik: Wellen, Kondensator, Wärmeübertragung, Mechanik', '5º anno · scienze fisiche: onde, condensatore, trasferimenti termici, meccanica', '12.º ano · ciências físicas: ondas, condensador, transferências térmicas, mecânica'],
      'si-projet':['Team project, method and the Grand oral', 'Proyecto en equipo, método y Grand oral', 'Teamprojekt, Methode und Grand oral', 'Progetto di gruppo, metodo e Grand oral', 'Projeto em equipa, método e Grand oral'],
      'si-bac':['Year 13 · the 2027 engineering science exam: 3.5-hour written paper, practical, final mark', '2.º · el examen de ciencias de la ingeniería 2027: escrito de 3 h 30, práctica, nota final', 'Klasse 12 · die Prüfung 2027 in Ingenieurwissenschaften: 3,5 h schriftlich, Praxisteil, Endnote', '5º anno · l’esame di scienze dell’ingegneria 2027: scritto di 3 h 30, prova pratica, voto finale', '12.º ano · o exame de ciências da engenharia 2027: escrito de 3 h 30, prática, nota final'] }
  };
  const T = window.MATIERES_LANGUES || (window.MATIERES_LANGUES = {});
  ['en', 'es', 'de', 'it', 'pt'].forEach((l, i) => {
    const d = T[l] = T[l] || { noms:{}, q:{} }; d.noms = d.noms || {};
    const x = d.noms.si = d.noms.si || { dom:{}, ch:{} }; x.dom = x.dom || {}; x.ch = x.ch || {};
    for(const [k, v] of Object.entries(NOMS.dom)) if(!x.dom[k]) x.dom[k] = v[i];
    for(const [k, v] of Object.entries(NOMS.ch)) if(!x.ch[k]) x.ch[k] = v[i];
  });
})();
