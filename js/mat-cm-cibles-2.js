// Ami des mots — v13.24 : chapitres ciblés de CM, deuxième lot — une notion par chapitre, tirée des chapitres à l’infini
// du CM1 2026, du CM2 et des arts et de l’EPS de CM (v13.21 à v13.23). Chaque chapitre ciblé ne pose qu’un seul type d’exercice,
// garde la fiche de son chapitre d’origine, ses 6 langues et son domaine.
(function(){
  'use strict';
  const M = window.MATIERES, E = window.AMI_CM1_2026, C = window.AMI_COURS; if(!M || !M.cours || !E || !E.ENS) return;
  const LG5 = ['en', 'es', 'de', 'it', 'pt'], LISTE = [];
  const ajouter = (cle, i, id, noms) => {
    const [mid, parent] = cle.split('/'), sets = E.ENS[cle], m = M.trouver(mid), p = m && m.chapitres.find(c => c.id === parent);
    if(!sets || !sets[i] || !p) return;
    const g = E.generateur(sets), tr = {}; LG5.forEach((l, j) => { tr[l] = [noms[j + 1], null, null]; });
    M.cours(mid, { id, nom:noms[0], dom:p.dom, niv:p.niv.slice(), gen:(r, niveau, lang) => g(r, niveau, lang, { set:i }), genLangues:LG5.slice(), cible:parent }, tr);
    const f = C && C.get && C.get(cle); if(f) C.ajouter(mid + '/' + id, Object.assign({}, f, { titre:noms[0] }));
    LISTE.push(mid + '/' + id);
  };
  const N = (fr, en, es, de, it, pt) => [fr, en, es, de, it, pt];
  // ═════════ CM1 (programme 2026) ═════════
  ajouter('histoire/cm1-h-monarchie', 0, 'cm1-y-rois', N('CM1 : quel roi ? François Ier, Henri IV, Louis XIV', 'Year 5: which king? Francis I, Henry IV, Louis XIV', 'CM1: ¿qué rey? Francisco I, Enrique IV, Luis XIV', 'CM1: Welcher König? Franz I., Heinrich IV., Ludwig XIV.', 'CM1: quale re? Francesco I, Enrico IV, Luigi XIV', 'CM1: que rei? Francisco I, Henrique IV, Luís XIV'));
  ajouter('histoire/cm1-g-inegalites', 0, 'cm1-y-continents', N('CM1 : sur quel continent ?', 'Year 5: which continent?', 'CM1: ¿en qué continente?', 'CM1: Auf welchem Kontinent?', 'CM1: in quale continente?', 'CM1: em que continente?'));
  ajouter('histoire/cm1-g-se-deplacer', 2, 'cm1-y-distance-temps', N('CM1 : calculer une distance-temps', 'Year 5: working out journey times', 'CM1: calcular una distancia-tiempo', 'CM1: Fahrzeiten berechnen', 'CM1: calcolare una distanza-tempo', 'CM1: calcular uma distância-tempo'));
  ajouter('physique/cm1-s-masses-melanges', 3, 'cm1-y-masses', N('CM1 : grammes et kilogrammes', 'Year 5: grams and kilograms', 'CM1: gramos y kilogramos', 'CM1: Gramm und Kilogramm', 'CM1: grammi e chilogrammi', 'CM1: gramas e quilogramas'));
  ajouter('physique/cm1-s-lumiere-ombres', 0, 'cm1-y-transparence', N('CM1 : transparent, translucide ou opaque ?', 'Year 5: transparent, translucent or opaque?', 'CM1: ¿transparente, translúcido u opaco?', 'CM1: durchsichtig, durchscheinend oder undurchsichtig?', 'CM1: trasparente, traslucido o opaco?', 'CM1: transparente, translúcido ou opaco?'));
  ajouter('physique/cm1-s-lune-mouvements', 3, 'cm1-y-durees-vitesses', N('CM1 : durées et vitesses', 'Year 5: durations and speeds', 'CM1: duraciones y velocidades', 'CM1: Dauer und Geschwindigkeit', 'CM1: durate e velocità', 'CM1: durações e velocidades'));
  ajouter('svt/cm1-s-especes', 0, 'cm1-y-ovipares', N('CM1 : ovipare ou vivipare ?', 'Year 5: egg-laying or live birth?', 'CM1: ¿ovíparo o vivíparo?', 'CM1: eierlegend oder lebendgebärend?', 'CM1: oviparo o viviparo?', 'CM1: ovíparo ou vivíparo?'));
  ajouter('svt/cm1-s-ecosystemes', 0, 'cm1-y-chaines', N('CM1 : lire une chaîne alimentaire', 'Year 5: reading a food chain', 'CM1: leer una cadena alimentaria', 'CM1: eine Nahrungskette lesen', 'CM1: leggere una catena alimentare', 'CM1: ler uma cadeia alimentar'));
  ajouter('svt/cm1-s-cerveau', 0, 'cm1-y-cerveau', N('CM1 : à quoi sert le cerveau ?', 'Year 5: what does the brain do?', 'CM1: ¿para qué sirve el cerebro?', 'CM1: Wozu dient das Gehirn?', 'CM1: a che cosa serve il cervello?', 'CM1: para que serve o cérebro?'));
  ajouter('techno/cm1-s-besoins', 0, 'cm1-y-besoins', N('CM1 : à quel besoin répond cet objet ?', 'Year 5: which need does this object meet?', 'CM1: ¿a qué necesidad responde este objeto?', 'CM1: Welches Bedürfnis erfüllt dieser Gegenstand?', 'CM1: a quale bisogno risponde questo oggetto?', 'CM1: a que necessidade responde este objeto?'));
  // ═════════ CM2 ═════════
  ajouter('histoire/cm2-h-republique', 0, 'cm2-y-dates-republique', N('CM2 : dater la République (1848-1905)', 'Year 6: dating the Republic (1848-1905)', 'CM2: fechar la República (1848-1905)', 'CM2: die Republik datieren (1848-1905)', 'CM2: datare la Repubblica (1848-1905)', 'CM2: datar a República (1848-1905)'));
  ajouter('histoire/cm2-h-guerres', 0, 'cm2-y-dates-guerres', N('CM2 : dater les guerres mondiales', 'Year 6: dating the world wars', 'CM2: fechar las guerras mundiales', 'CM2: die Weltkriege datieren', 'CM2: datare le guerre mondiali', 'CM2: datar as guerras mundiais'));
  ajouter('histoire/cm2-g-mieux-habiter', 0, 'cm2-y-tri', N('CM2 : trier ses déchets', 'Year 6: sorting waste', 'CM2: separar los residuos', 'CM2: Müll trennen', 'CM2: fare la raccolta differenziata', 'CM2: separar o lixo'));
  ajouter('physique/cm2-s-electricite', 0, 'cm2-y-conducteurs', N('CM2 : conducteur ou isolant ?', 'Year 6: conductor or insulator?', 'CM2: ¿conductor o aislante?', 'CM2: Leiter oder Isolator?', 'CM2: conduttore o isolante?', 'CM2: condutor ou isolador?'));
  ajouter('svt/cm2-s-digestion-respiration', 1, 'cm2-y-organes', N('CM2 : quel organe pour quelle fonction ?', 'Year 6: which organ for which function?', 'CM2: ¿qué órgano para qué función?', 'CM2: Welches Organ für welche Funktion?', 'CM2: quale organo per quale funzione?', 'CM2: que órgão para que função?'));
  // ═════════ Arts et EPS de CM ═════════
  ajouter('arts/cm-mu-instruments', 0, 'cm-y-familles-instruments', N('CM : les familles d’instruments', 'Primary: instrument families', 'Primaria: las familias de instrumentos', 'Grundschule: Instrumentenfamilien', 'Primaria: le famiglie di strumenti', 'Primária: as famílias de instrumentos'));
  ajouter('arts/cm-ap-techniques', 0, 'cm-y-techniques', N('CM : reconnaître une technique', 'Primary: spotting a technique', 'Primaria: reconocer una técnica', 'Grundschule: eine Technik erkennen', 'Primaria: riconoscere una tecnica', 'Primária: reconhecer uma técnica'));
  ajouter('arts/cm-ap-couleurs', 0, 'cm-y-melanges', N('CM : mélanges et couleurs complémentaires', 'Primary: mixing and complementary colours', 'Primaria: mezclas y colores complementarios', 'Grundschule: Mischen und Komplementärfarben', 'Primaria: miscele e colori complementari', 'Primária: misturas e cores complementares'));
  ajouter('eps/cm-eps-athle', 0, 'cm-y-performances', N('CM : performances et mesures', 'Primary: results and measurements', 'Primaria: marcas y medidas', 'Grundschule: Leistungen und Messungen', 'Primaria: prestazioni e misure', 'Primária: marcas e medidas'));
  ajouter('eps/cm-eps-effort', 0, 'cm-y-pouls', N('CM : calculer son pouls', 'Primary: working out your pulse', 'Primaria: calcular el pulso', 'Grundschule: den Puls berechnen', 'Primaria: calcolare il polso', 'Primária: calcular o pulso'));
  ajouter('eps/cm-eps-orientation', 0, 'cm-y-points-cardinaux', N('CM : les points cardinaux', 'Primary: compass points', 'Primaria: los puntos cardinales', 'Grundschule: die Himmelsrichtungen', 'Primaria: i punti cardinali', 'Primária: os pontos cardeais'));
  ajouter('eps/cm-eps-collectifs', 0, 'cm-y-regles-sports', N('CM : les règles des sports collectifs', 'Primary: team sport rules', 'Primaria: las reglas de los deportes colectivos', 'Grundschule: Regeln der Mannschaftssportarten', 'Primaria: le regole degli sport di squadra', 'Primária: as regras dos desportos coletivos'));
  window.AMI_CM_CIBLES_2 = LISTE;
})();
