// Ami des mots — v15.59 : 🧪 « Laboratoire virtuel » de police scientifique, dans la matière « Concours technicien de police scientifique ».
// Six manipulations, générées à chaque séance (valeurs nouvelles, correction calculée), avec les schémas de js/figures-pts.js :
//   🖐️ révéler des traces papillaires selon le support ; 🧪 chromatographie (rapport frontal, références) ;
//   🧬 comparer des profils génétiques (correspondance, exclusion, mélange) ; 📐 dosage avec une droite d’étalonnage ;
//   🌬️ alcoolémie (équivalence air expiré / sang, seuils du Code de la route) ; 🔬 microscope de comparaison (stries).
// Simulation pédagogique : aucune manipulation réelle, tout reste sur l’appareil ; aucune IA.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.textes) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  if(!M.cartes['matiere-ecran']) M.cartes['matiere-ecran'] = [];
  M.textes({
    '🧪 Laboratoire virtuel':['🧪 Virtual lab', '🧪 Laboratorio virtual', '🧪 Virtuelles Labor', '🧪 Laboratorio virtuale', '🧪 Laboratório virtual'],
    'Six manipulations générées à chaque séance, corrigées pas à pas':['Six experiments generated each session, corrected step by step', 'Seis prácticas generadas en cada sesión, corregidas paso a paso', 'Sechs Versuche, bei jeder Sitzung neu erzeugt, Schritt für Schritt korrigiert', 'Sei esperimenti generati a ogni sessione, corretti passo dopo passo', 'Seis práticas geradas em cada sessão, corrigidas passo a passo'],
    'Révéler des traces papillaires':['Revealing fingermarks', 'Revelar huellas dactilares', 'Fingerspuren sichtbar machen', 'Rivelare impronte papillari', 'Revelar vestígios papilares'],
    'Choisis la technique adaptée au support':['Choose the technique suited to the surface', 'Elige la técnica adecuada al soporte', 'Wähle das passende Verfahren für den Untergrund', 'Scegli la tecnica adatta al supporto', 'Escolhe a técnica adequada ao suporte'],
    'Chromatographie sur couche mince':['Thin-layer chromatography', 'Cromatografía en capa fina', 'Dünnschichtchromatografie', 'Cromatografia su strato sottile', 'Cromatografia em camada fina'],
    'Calcule le rapport frontal et compare aux références':['Calculate the retention factor and compare with references', 'Calcula el factor de retención y compara con las referencias', 'Berechne den Rf-Wert und vergleiche mit den Referenzen', 'Calcola il fattore di ritenzione e confronta con i riferimenti', 'Calcula o fator de retenção e compara com as referências'],
    'Comparer des profils génétiques':['Comparing DNA profiles', 'Comparar perfiles genéticos', 'DNA-Profile vergleichen', 'Confrontare profili genetici', 'Comparar perfis genéticos'],
    'Correspondance, exclusion ou mélange ?':['Match, exclusion or mixture?', '¿Coincidencia, exclusión o mezcla?', 'Übereinstimmung, Ausschluss oder Mischung?', 'Corrispondenza, esclusione o miscela?', 'Correspondência, exclusão ou mistura?'],
    'Doser avec une droite d’étalonnage':['Measuring with a calibration line', 'Dosificar con una recta de calibración', 'Mit einer Kalibriergeraden bestimmen', 'Dosare con una retta di taratura', 'Dosear com uma reta de calibração'],
    'Lis la concentration, tiens compte de la dilution':['Read the concentration, allow for dilution', 'Lee la concentración, ten en cuenta la dilución', 'Lies die Konzentration ab und beachte die Verdünnung', 'Leggi la concentrazione, tieni conto della diluizione', 'Lê a concentração, tem em conta a diluição'],
    'Mesurer l’alcoolémie':['Measuring blood alcohol', 'Medir la alcoholemia', 'Blutalkohol messen', 'Misurare il tasso alcolemico', 'Medir a alcoolemia'],
    'De l’air expiré à l’alcoolémie, et les seuils de la loi':['From breath to blood, and the legal limits', 'Del aire espirado a la sangre, y los límites legales', 'Von der Atemluft zum Blut, und die gesetzlichen Grenzwerte', 'Dall’aria espirata al sangue, e i limiti di legge', 'Do ar expirado ao sangue, e os limites legais'],
    'Microscope de comparaison':['Comparison microscope', 'Microscopio de comparación', 'Vergleichsmikroskop', 'Microscopio comparatore', 'Microscópio de comparação'],
    'Concordance ou discordance des stries ?':['Do the striations match or not?', '¿Concordancia o discordancia de las estrías?', 'Stimmen die Riefen überein oder nicht?', 'Concordanza o discordanza delle striature?', 'Concordância ou discordância das estrias?'],
    'Meilleur résultat : {0} %':['Best score: {0}%', 'Mejor resultado: {0} %', 'Bestes Ergebnis: {0} %', 'Miglior risultato: {0} %', 'Melhor resultado: {0} %'],
    'Manipulation réussie à {0} % : {1} bonnes réponses sur {2}.':['Experiment {0}% successful: {1} correct answers out of {2}.', 'Práctica superada al {0} %: {1} respuestas correctas de {2}.', 'Versuch zu {0} % gelungen: {1} richtige Antworten von {2}.', 'Esperimento riuscito al {0} %: {1} risposte giuste su {2}.', 'Prática conseguida a {0} %: {1} respostas certas em {2}.'],
    '🔁 Refaire avec de nouvelles valeurs':['🔁 Again with new values', '🔁 Repetir con nuevos valores', '🔁 Mit neuen Werten wiederholen', '🔁 Rifai con nuovi valori', '🔁 Repetir com novos valores'],
    'Simulation pédagogique : chaque séance tire de nouvelles valeurs. Aucune manipulation réelle de produit.':['Teaching simulation: each session draws new values. No real handling of chemicals.', 'Simulación pedagógica: cada sesión genera nuevos valores. Sin manipulación real de productos.', 'Lernsimulation: Jede Sitzung erzeugt neue Werte. Kein echter Umgang mit Chemikalien.', 'Simulazione didattica: ogni sessione genera nuovi valori. Nessuna manipolazione reale di prodotti.', 'Simulação pedagógica: cada sessão gera novos valores. Nenhuma manipulação real de produtos.']
  });

  const etat = () => { const J = api().J(); const e = J.ptsBlanc || (J.ptsBlanc = { texte:null, comp:null, sciences:null, psycho:null, hist:[] }); return e.labo || (e.labo = {}); };
  const melange = (a, r) => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, r) => a[Math.floor(r() * a.length)];
  const virg = x => String(Math.round(x * 100) / 100).replace('.', ',');
  // Une question : faux = [[texte, vanne]] ; doublons et bonne réponse écartés ; au moins 3 mauvaises réponses.
  function item(lab, n, enonce, bon, faux, regle, extra){
    const vus = new Set([bon]), f = [];
    for(const [en, vanne] of faux){ if(f.length < 3 && !vus.has(en)){ vus.add(en); f.push({ en, vanne }); } }
    if(f.length < 3) return null;
    return Object.assign({ id:'pts-labo:' + lab + ':' + n + ':' + enonce.length, chap:'pts-labo', matiere:'police-scientifique', lang:'fr', enonce, bon, faux:f, regle }, extra || {});
  }

  // 🖐️ Révélation : support → technique (règle de l’ordre : optique d’abord, puis chimique ; DFO avant ninhydrine).
  const SUPPORTS = [
    ['une enveloppe en papier (support poreux, sec)', 'DFO puis ninhydrine', 'Sur un support poreux, les acides aminés ont pénétré le papier : DFO, puis ninhydrine.'],
    ['un verre à boire lisse et sec', 'poudre au pinceau', 'Sur une surface lisse, non poreuse et sèche, une poudre adhère aux résidus et se relève ensuite.'],
    ['un sac en plastique souple', 'fumigation au cyanoacrylate', 'Les vapeurs de cyanoacrylate polymérisent sur les résidus des surfaces non poreuses comme le plastique.'],
    ['la face collante d’un ruban adhésif', 'révélateur spécial pour surfaces adhésives', 'Une face adhésive retiendrait n’importe quelle poudre : on emploie un révélateur conçu pour les adhésifs.'],
    ['une canette restée sous la pluie (surface mouillée)', 'suspension de petites particules', 'Une suspension de petites particules adhère aux résidus gras même sur une surface encore mouillée.'],
    ['un carton d’emballage brut', 'ninhydrine', 'Le carton est poreux : la ninhydrine colore en violet les acides aminés.'],
    ['un écran de téléphone lisse', 'poudre au pinceau', 'Surface lisse, non poreuse et sèche : une poudre fine convient, après photographie.'],
    ['une portière de voiture peinte et sèche', 'poudre au pinceau', 'Une carrosserie peinte et sèche est non poreuse : la poudre est la technique de terrain classique.']
  ];
  const TECHS = ['DFO puis ninhydrine', 'poudre au pinceau', 'fumigation au cyanoacrylate', 'révélateur spécial pour surfaces adhésives', 'suspension de petites particules', 'ninhydrine'];
  function genRevelation(r, n){
    const [s, b, regle] = pick(SUPPORTS, r);
    if(n % 3 === 2) return item('revelation', n, 'Avant toute technique chimique sur ' + s + ', que fait-on d’abord ?', 'une observation et des photographies sous éclairages adaptés', [['un traitement chimique immédiat', 'Un réactif modifie la trace : on documente d’abord sans rien abîmer.'], ['un lavage pour enlever la poussière', 'Laver détruirait les traces.'], ['un prélèvement ADN en frottant toute la surface', 'On commence par les méthodes non destructives.']], 'On commence toujours par les méthodes optiques non destructives : observation, éclairages, photographies.');
    return item('revelation', n, 'Quelle technique choisis-tu pour révéler une trace latente sur ' + s + ' ?', b, melange(TECHS.filter(t => t !== b), r).map(t => [t, regle]), regle);
  }

  // 🧪 Chromatographie : Rf = distance de la tache ÷ distance du front.
  function genChromato(r, n){
    if(n % 2 === 0){
      const [f, h] = pick([[10, 2], [10, 4], [10, 5], [10, 6], [10, 8], [8, 2], [8, 4], [8, 6]], r), rf = h / f;
      return item('chromato', n, 'Sur cette plaque, la tache de l’échantillon a migré de ' + h + ' cm et le front de l’éluant de ' + f + ' cm. Que vaut le rapport frontal ?', virg(rf),
        [[virg(f / h), 'Rf = tache ÷ front, jamais plus de 1.'], [virg(rf + 0.1), 'Recalcule : ' + h + ' ÷ ' + f + '.'], [String(h), 'Rf est un quotient sans unité.'], [virg(Math.max(0.05, rf - 0.1)), 'Recalcule : ' + h + ' ÷ ' + f + '.']],
        'Rf = ' + h + ' ÷ ' + f + ' = ' + virg(rf) + ' ; il est toujours compris entre 0 et 1.', { figure:{ t:'pts', k:'ccm', front:f, taches:[{ x:'E', h:[h] }], cotes:true } });
    }
    const hs = melange([2, 4, 6], r), ref = [{ x:'R1', h:[hs[0]] }, { x:'R2', h:[hs[1]] }, { x:'R3', h:[hs[2]] }], i = Math.floor(r() * 3), lab = 'R' + (i + 1);
    return item('chromato', n, 'Dans les mêmes conditions, l’échantillon E donne une seule tache. Quelle référence contient-il probablement ?', lab,
      [...['R1', 'R2', 'R3'].filter(x => x !== lab).map(x => [x, 'La tache de E n’est pas à la hauteur de ' + x + '.']), ['aucune des trois', 'Une référence est exactement à la même hauteur que E.']],
      'Même hauteur de migration dans les mêmes conditions : même espèce probable, ici ' + lab + ', à confirmer par une autre méthode.', { figure:{ t:'pts', k:'ccm', front:9, taches:[{ x:'E', h:[hs[i]] }, ...ref] } });
  }

  // 🧬 ADN : comparaison de profils sur 4 marqueurs.
  const LOCI = [['D3', 12, 19], ['vWA', 13, 20], ['TH01', 6, 10], ['D8', 9, 16], ['D21', 27, 33], ['FGA', 19, 26]];
  function genADN(r, n){
    const t = n % 3;
    if(t === 2){ const nb = 1 + Math.floor(r() * 3), base = 9 + Math.floor(r() * 4), pics = Array.from({ length:nb }, (_, k) => base + k * 2 + (k ? Math.floor(r() * 2) : 0));
      const bon = nb === 1 ? 'un seul contributeur, homozygote à ce marqueur' : nb === 2 ? 'un seul contributeur, hétérozygote à ce marqueur' : 'un mélange d’au moins deux personnes';
      return item('adn', n, 'Un électrophorégramme montre ' + nb + (nb > 1 ? ' pics nets' : ' pic net') + ' à ce marqueur. Quelle lecture est la plus probable ?', bon,
        [['un seul contributeur, homozygote à ce marqueur', 'Homozygote : un seul pic.'], ['un seul contributeur, hétérozygote à ce marqueur', 'Hétérozygote : deux pics.'], ['un mélange d’au moins deux personnes', 'Un mélange donne en général plus de deux pics à un marqueur.'], ['un résultat forcément contaminé', 'Le nombre de pics se lit avant de parler de contamination.']],
        'Une personne a au plus deux allèles par marqueur : un pic = homozygote, deux pics = hétérozygote, trois pics nets ou plus = mélange.', { contexte:'Situation : l’électrophorégramme montre, pour un marqueur, un pic par allèle détecté dans la trace. L’axe horizontal donne le numéro de l’allèle ; un pic net est un allèle présent.', figure:{ t:'pts', k:'egram', locus:pick(LOCI, r)[0], pics } });
    }
    const loci = melange(LOCI, r).slice(0, 4);
    const geno = () => loci.map(([, a, b]) => { const x = a + Math.floor(r() * (b - a + 1)), y = a + Math.floor(r() * (b - a + 1)); return [Math.min(x, y), Math.max(x, y)]; });
    const trace = geno(), noms = melange(['Profil A', 'Profil B', 'Profil C'], r);
    const autre = (g, k) => g.map((p, i) => { if(!k.includes(i)) return p; const [, a, b] = loci[i]; let q; do { q = [a + Math.floor(r() * (b - a + 1)), p[1]]; q.sort((u, v) => u - v); } while(q[0] === p[0] && q[1] === p[1]); return q; });
    const diff1 = Math.floor(r() * 4), refs = [trace, autre(trace, [diff1]), autre(trace, [(diff1 + 1) % 4, (diff1 + 2) % 4])];
    const ligne = (nom, g) => nom + ' : ' + loci.map(([l], i) => l + ' (' + g[i][0] + ', ' + g[i][1] + ')').join(' ; ');
    // v15.63 : le tableau des profils est dessiné (figure « profils ») ; la situation dit sur quoi repose l’exercice ; chaque erreur est expliquée marqueur par marqueur.
    const figure = { t:'pts', k:'profils', loci:loci.map(([l]) => l), lignes:[['Trace', trace], ...noms.map((nm, i) => [nm, refs[i]]).sort((a, b) => a[0] < b[0] ? -1 : 1)] };
    const contexte = 'Situation : une trace prélevée sur la scène a été analysée sur quatre marqueurs génétiques (STR). À chaque marqueur, une personne a deux allèles, un de chaque parent ; les nombres sont des nombres de répétitions. Compare la trace aux profils du tableau.';
    const ecarts = g => loci.map(([l], i) => g[i][0] === trace[i][0] && g[i][1] === trace[i][1] ? null : l + ' : ' + g[i][0] + ' et ' + g[i][1] + ' au lieu de ' + trace[i][0] + ' et ' + trace[i][1]).filter(Boolean);
    const detail = k => noms[k] + ' diffère : ' + ecarts(refs[k]).join(' ; ') + '. Une seule différence nette suffit à l’exclure.';
    if(t === 0) return item('adn', n, 'Quel profil de référence correspond à la trace sur les quatre marqueurs ?', noms[0],
      [[noms[1], detail(1)], [noms[2], detail(2)], ['aucun profil', noms[0] + ' a exactement les mêmes allèles que la trace sur les quatre marqueurs : compare colonne par colonne.']],
      'Méthode : comparer la trace à chaque profil, marqueur par marqueur. ' + noms[0] + ' concorde partout ; ' + noms[1] + ' et ' + noms[2] + ' sont exclus. Une concordance se pèse ensuite par un rapport de vraisemblance.', { contexte, figure });
    return item('adn', n, 'À quel marqueur ' + noms[1] + ' diffère-t-il de la trace ?', loci[diff1][0],
      loci.filter((_, i) => i !== diff1).map(([l], k) => [l, 'À ' + l + ', ' + noms[1] + ' a les mêmes allèles que la trace. ' + detail(1)]),
      'Méthode : lire chaque colonne du tableau. ' + detail(1), { contexte, figure });
  }

  // 📐 Dosage : A = k × c ; lecture, absorbance attendue, dilution.
  function genDosage(r, n){
    const k = pick([0.05, 0.1, 0.2], r), cmax = 10, amax = k * cmax, c = 1 + Math.floor(r() * 9), A = Math.round(k * c * 100) / 100;
    const pts = [2, 4, 6, 8].map(x => [x, Math.round(k * x * 100) / 100]), fig = { t:'pts', k:'etalon', pts, pente:k, A, cmax, amax };
    const t = n % 3;
    if(t === 0) return item('dosage', n, 'Avec cette droite d’étalonnage, quelle est la concentration d’un échantillon d’absorbance ' + virg(A) + ' ?', c + ' mg/L',
      [[virg(A) + ' mg/L', 'On lit la concentration sur l’axe horizontal, pas l’absorbance.'], [(c * 10) + ' mg/L', 'c = A ÷ k = ' + virg(A) + ' ÷ ' + virg(k) + '.'], [(c + 1) + ' mg/L', 'Relis le point de la droite à A = ' + virg(A) + '.'], [(c > 1 ? c - 1 : c + 2) + ' mg/L', 'Relis le point de la droite à A = ' + virg(A) + '.']],
      'La droite suit A = ' + virg(k) + ' × c : c = ' + virg(A) + ' ÷ ' + virg(k) + ' = ' + c + ' mg/L.', { figure:fig });
    if(t === 1){ const d = pick([5, 10, 20], r);
      return item('dosage', n, 'Un échantillon dilué ' + d + ' fois donne une absorbance de ' + virg(A) + ' sur cette droite. Quelle est sa concentration avant dilution ?', (c * d) + ' mg/L',
        [[c + ' mg/L', 'C’est la concentration de la solution diluée : multiplie par ' + d + '.'], [virg(c / d) + ' mg/L', 'Une dilution diminue la concentration : on multiplie pour revenir à l’échantillon.'], [(c + d) + ' mg/L', 'On multiplie par le facteur de dilution, on n’ajoute pas.']],
        'On lit d’abord ' + c + ' mg/L pour la solution diluée, puis on multiplie par le facteur de dilution : ' + c + ' × ' + d + ' = ' + (c * d) + ' mg/L.', { figure:fig }); }
    return item('dosage', n, 'Selon cette droite, quelle absorbance attend-on pour une solution à ' + c + ' mg/L ?', virg(A),
      [[virg(A * 10), 'A = k × c, avec k = ' + virg(k) + '.'], [virg(c), 'L’absorbance n’est pas la concentration.'], [virg(A + k), 'Relis la droite à c = ' + c + '.'], [virg(Math.max(0.01, A - k)), 'Relis la droite à c = ' + c + '.']],
      'Loi de Beer-Lambert : l’absorbance est proportionnelle à la concentration, A = ' + virg(k) + ' × ' + c + ' = ' + virg(A) + '.', { figure:fig });
  }

  // 🌬️ Alcoolémie : 1 mg/L d’air expiré ≈ 2 g/L de sang ; seuils : 0,25 mg/L (0,5 g/L), 0,10 mg/L (0,2 g/L) en permis probatoire, délit dès 0,40 mg/L (0,8 g/L).
  function genAlcool(r, n){
    const m = pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.6, 0.8], r);
    if(n % 2 === 0) return item('alcool', n, 'L’éthylomètre mesure ' + virg(m) + ' mg par litre d’air expiré. À quelle alcoolémie, en grammes par litre, cela correspond-il ?', virg(m * 2) + ' g/L',
      [[virg(m) + ' g/L', 'On multiplie par 2 pour passer de l’air expiré à l’alcoolémie.'], [virg(m / 2) + ' g/L', 'Il faut multiplier par 2, pas diviser.'], [virg(m * 10) + ' g/L', 'Le rapport légal est de 2, pas de 10.']],
      'En France, 1 mg par litre d’air expiré équivaut à une alcoolémie de 2 g par litre : ' + virg(m) + ' × 2 = ' + virg(m * 2) + ' g/L.');
    const jeune = r() < 0.4, seuil = jeune ? 0.1 : 0.25;
    const bon = m >= 0.4 ? 'un délit' : m >= seuil ? 'une contravention' : 'aucune infraction liée à l’alcool';
    return item('alcool', n, (jeune ? 'Un conducteur en permis probatoire' : 'Un conducteur expérimenté') + ' souffle ' + virg(m) + ' mg/L d’air à l’éthylomètre. Quelle est sa situation ?', bon,
      [['aucune infraction liée à l’alcool', 'Compare au seuil : ' + virg(seuil) + ' mg/L ' + (jeune ? 'en permis probatoire' : 'pour un conducteur expérimenté') + '.'], ['une contravention', 'Vérifie les deux seuils : contravention, puis délit dès 0,40 mg/L.'], ['un délit', 'Le délit commence à 0,40 mg/L d’air, soit une alcoolémie de 0,8 g/L.'], ['une infraction seulement en cas d’accident', 'Le taux suffit, qu’il y ait accident ou non.']],
      'Seuils : ' + virg(seuil) + ' mg/L d’air ' + (jeune ? 'en permis probatoire (alcoolémie de 0,2 g/L)' : 'en général (alcoolémie de 0,5 g/L)') + ' pour la contravention ; délit dès 0,40 mg/L d’air (alcoolémie de 0,8 g/L).');
  }

  // 🔬 Stries : concordance si les positions se prolongent.
  function genStries(r, n){
    const a = []; let x = 34; while(a.length < 8){ x += 6 + Math.floor(r() * 9); a.push(x); } const conc = r() < 0.5;
    const b = conc ? a.slice() : a.map((v, i) => v + (i % 2 ? 6 : -5) + Math.floor(r() * 3));
    const bon = conc ? 'une concordance des stries' : 'une discordance des stries';
    return item('stries', n, 'Deux projectiles sont placés côte à côte au microscope de comparaison. Que montrent les stries ?', bon,
      [['une concordance des stries', 'Regarde si chaque strie de A se prolonge exactement en B.'], ['une discordance des stries', 'Regarde si chaque strie de A se prolonge exactement en B.'], ['l’identification certaine du tireur', 'Les stries relient un projectile à un canon, jamais directement à une personne.'], ['aucune strie exploitable', 'Les stries sont nettes et nombreuses.']],
      conc ? 'Les stries se prolongent d’un projectile à l’autre : concordance, qui oriente vers un même canon, à confirmer par l’expert.' : 'Les stries ne se prolongent pas : discordance ; la comparaison ne soutient pas un même canon.', { figure:{ t:'pts', k:'stries', a, b } });
  }

  const LABOS = [
    { id:'revelation', ic:'🖐️', nom:'Révéler des traces papillaires', sous:'Choisis la technique adaptée au support', gen:genRevelation },
    { id:'chromato', ic:'🧪', nom:'Chromatographie sur couche mince', sous:'Calcule le rapport frontal et compare aux références', gen:genChromato },
    { id:'adn', ic:'🧬', nom:'Comparer des profils génétiques', sous:'Correspondance, exclusion ou mélange ?', gen:genADN },
    { id:'dosage', ic:'📐', nom:'Doser avec une droite d’étalonnage', sous:'Lis la concentration, tiens compte de la dilution', gen:genDosage },
    { id:'alcool', ic:'🌬️', nom:'Mesurer l’alcoolémie', sous:'De l’air expiré à l’alcoolémie, et les seuils de la loi', gen:genAlcool },
    { id:'stries', ic:'🔬', nom:'Microscope de comparaison', sous:'Concordance ou discordance des stries ?', gen:genStries }
  ];
  // v15.63 : sur quoi repose chaque manipulation (affiché en « Énoncé » au-dessus de la question).
  const SITUATION = {
    revelation:'Situation : cambriolage. Le révélateur dépend du support : poreux (papier, carton), non poreux et sec (verre, plastique, peinture), adhésif ou mouillé. Les méthodes optiques passent toujours en premier.',
    chromato:'Situation : une poudre saisie est analysée par chromatographie sur couche mince. Rf = distance de la tache ÷ distance du front de l’éluant ; dans les mêmes conditions, une même substance a le même Rf.',
    dosage:'Situation : le laboratoire dose une substance par spectrophotométrie. Des étalons de concentration connue donnent la droite A = k × c (loi de Beer-Lambert) : on y lit la concentration de l’échantillon.',
    alcool:'Situation : contrôle à l’éthylomètre homologué. En France, 1 mg/L d’air expiré correspond à 2 g/L d’alcoolémie. Seuils : 0,25 mg/L (0,10 en permis probatoire) pour la contravention, 0,40 mg/L pour le délit.',
    stries:'Situation : le projectile A, retrouvé sur la scène, est comparé au projectile B, tiré au laboratoire pour comparaison. Le canon laisse des stries : si elles se prolongent de A à B, elles concordent.'
  };
  function serie(id, nb, graine){
    const L = LABOS.find(l => l.id === id); if(!L) return [];
    let s = graine == null ? Math.floor(Math.random() * 1e9) : graine; const r = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
    const out = [], vus = new Set(); let n = 0, essais = 0;
    while(out.length < (nb || 6) && essais++ < 200){ const q = L.gen(r, n); if(q && !vus.has(q.enonce + '|' + (q.contexte || '') + '|' + JSON.stringify(q.figure || ''))){ vus.add(q.enonce + '|' + (q.contexte || '') + '|' + JSON.stringify(q.figure || '')); q.id = 'pts-labo:' + id + ':' + out.length; if(!q.contexte && SITUATION[id]) q.contexte = SITUATION[id]; q.consigne = L.ic + ' ' + tx(L.nom) + ' — ' + (out.length + 1) + '/' + (nb || 6); out.push(q); n++; } }
    return out;
  }

  function accueil(){
    const A = api(), esc = A.esc, e = etat();
    A.poser(A.barre('matiere') + '<main class="coin-anglais pts-blanc pts-labo"><h2>' + esc(tx('🧪 Laboratoire virtuel')) + '</h2>' +
      '<p class="petit">' + esc(tx('Simulation pédagogique : chaque séance tire de nouvelles valeurs. Aucune manipulation réelle de produit.')) + '</p><div class="cartes-anglais">' +
      LABOS.map(L => M.carte('pts-labo', L.id, L.ic, esc(tx(L.nom)), esc(e[L.id] != null ? tx('Meilleur résultat : {0} %', e[L.id]) : tx(L.sous)))).join('') +
      '</div><div class="actions serrees"><button class="moyen" data-a="matiere" data-v="police-scientifique">' + esc(tx('⏹️ Terminer')) + '</button></div></main>');
  }
  function lancer(id){
    const A = api(), L = LABOS.find(l => l.id === id); if(!L) return accueil();
    const liste = serie(id, 6);
    A.questionsGo(liste, { titre:L.ic + ' ' + tx(L.nom), retour:'pts-labo', fin:z => { const e = etat(), pc = Math.round(100 * z.bonnes / liste.length); e[id] = Math.max(pc, e[id] || 0); A.garder();
      const esc = A.esc; A.poser(A.barre('matiere') + '<main class="centre trimestre-fin pts-blanc"><h2>' + esc(L.ic + ' ' + tx(L.nom)) + '</h2><p class="gros-score">' + esc(tx('Manipulation réussie à {0} % : {1} bonnes réponses sur {2}.', pc, z.bonnes, liste.length)) + '</p>' +
        '<div class="actions serrees"><button class="moyen plein" data-a="pts-labo" data-v="' + id + '">' + esc(tx('🔁 Refaire avec de nouvelles valeurs')) + '</button><button class="moyen" data-a="pts-labo">' + esc(tx('🧪 Laboratoire virtuel')) + '</button></div></main>'); } });
  }

  M.cartes['matiere-ecran'].push(() => { const A = api(); if(A.etatMatieres().derniere !== 'police-scientifique') return '';
    return '<div class="cartes-anglais">' + M.carte('pts-labo', '', '🧪', A.esc(tx('🧪 Laboratoire virtuel')).replace(/^🧪 /, ''), A.esc(tx('Six manipulations générées à chaque séance, corrigées pas à pas'))) + '</div>'; });
  Object.assign(M.actions, { 'pts-labo':v => v ? lancer(v) : accueil() });
  window.AMI_LABO_PTS = { LABOS, serie, SITUATION };
})();
