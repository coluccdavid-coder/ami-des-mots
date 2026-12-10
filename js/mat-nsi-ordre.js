// v13.69 : la NSI rangée par rubriques du programme officiel (les mêmes en 1re et en terminale), au lieu d’une longue colonne « Première ».
// Dans chaque rubrique, les chapitres de 1re viennent d’abord, puis ceux de terminale. Aucun chapitre n’est retiré : seul le domaine change.
(function(){
  'use strict';
  const MT = window.MATIERES, m = MT && MT.trouver('nsi'); if(!m) return;
  const HIST = 'Histoire de l’informatique', DON = 'Données et structures de données', TAB = 'Données en tables et bases de données',
    WEB = 'Web et interactions homme-machine', ARCH = 'Architectures, systèmes et réseaux', LANG = 'Langages et programmation',
    ALGO = 'Algorithmique', CYB = 'Cybersécurité', REV = 'Révisions générales';
  const RANG = {
    'nsi-p-histoire':HIST,
    'nsi-p-donnees':DON, 'nsi-p-construits':DON, 'nsi-t-poo':DON, 'nsi-t-lineaires':DON, 'nsi-t-arbres':DON, 'nsi-t-graphes':DON,
    'nsi-p-tables':TAB, 'nsi-t-bdd':TAB,
    'nsi-p-web':WEB,
    'nsi-p-archi':ARCH, 'nsi-p-reseaux':ARCH, 'nsi-p-systemes':ARCH, 'nsi-t-systemes':ARCH, 'nsi-t-reseaux':ARCH,
    'nsi-p-python':LANG, 'nsi-p-mise-au-point':LANG, 'nsi-t-langages':LANG,
    'nsi-p-algo':ALGO, 'nsi-t-algo':ALGO,
    'nsi-cyber-menaces':CYB, 'nsi-cyber-defense':CYB,
    'nsi-1re':REV, 'nsi-tle':REV
  };
  const ORDRE = Object.keys(RANG);
  for(const c of m.chapitres) if(RANG[c.id]) c.dom = RANG[c.id];
  // Les chapitres rangés gardent l’ordre ci-dessus ; les autres (cours de l’année, chapitres ajoutés plus tard) gardent leur place relative, devant.
  const rang = c => ORDRE.includes(c.id) ? 1 + ORDRE.indexOf(c.id) : 0;
  const tri = m.chapitres.map((c, i) => [c, i]).sort((a, b) => (rang(a[0]) - rang(b[0])) || (a[1] - b[1])).map(x => x[0]);
  m.chapitres.splice(0, m.chapitres.length, ...tri);
  window.NSI_ORDRE = { RANG, ORDRE };

  const NOMS = {
    [HIST]:['History of computing', 'Historia de la informática', 'Geschichte der Informatik', 'Storia dell’informatica', 'História da informática'],
    [DON]:['Data and data structures', 'Datos y estructuras de datos', 'Daten und Datenstrukturen', 'Dati e strutture di dati', 'Dados e estruturas de dados'],
    [TAB]:['Tabular data and databases', 'Datos en tablas y bases de datos', 'Tabellendaten und Datenbanken', 'Dati in tabelle e basi di dati', 'Dados em tabelas e bases de dados'],
    [WEB]:['The web and human-computer interaction', 'Web e interacción persona-ordenador', 'Web und Mensch-Maschine-Interaktion', 'Web e interazione uomo-macchina', 'Web e interação humano-computador'],
    [ARCH]:['Architecture, systems and networks', 'Arquitecturas, sistemas y redes', 'Architekturen, Systeme und Netzwerke', 'Architetture, sistemi e reti', 'Arquiteturas, sistemas e redes'],
    [LANG]:['Languages and programming', 'Lenguajes y programación', 'Sprachen und Programmierung', 'Linguaggi e programmazione', 'Linguagens e programação'],
    [ALGO]:['Algorithms', 'Algoritmia', 'Algorithmik', 'Algoritmica', 'Algoritmia'],
    [CYB]:['Cybersecurity', 'Ciberseguridad', 'Cybersicherheit', 'Cybersicurezza', 'Cibersegurança'],
    [REV]:['General revision', 'Repaso general', 'Allgemeine Wiederholung', 'Ripasso generale', 'Revisão geral']
  };
  const T = window.MATIERES_LANGUES || {};
  ['en', 'es', 'de', 'it', 'pt'].forEach((l, i) => {
    const d = T[l]; if(!d) return; d.noms = d.noms || {};
    const x = d.noms.nsi = d.noms.nsi || { dom:{}, ch:{} }; x.dom = x.dom || {};
    for(const [k, v] of Object.entries(NOMS)) x.dom[k] = v[i];
  });
})();
