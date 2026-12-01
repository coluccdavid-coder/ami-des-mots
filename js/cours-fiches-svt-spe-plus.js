// Ami des mots — v10.71 : fiches de cours des quatre chapitres ajoutés à la SVT de spécialité (js/mat-svt-spe-plus.js).
// Même forme que les autres fiches : l'essentiel, un exemple corrigé pas à pas, la méthode, les pièges, une vanne de Plumo.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (k, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('svt/' + k, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('cours-svts1', 'SVT de première : l’essentiel de l’année',
    ['Génome : l’ADN est répliqué en phase S (réplication semi-conservative), puis partagé à l’identique par la mitose.',
     'Les mutations (substitution, délétion, insertion) créent de nouveaux allèles ; seules les mutations germinales sont héréditaires.',
     'Expression : gène → transcription (ARNm, dans le noyau) → traduction (protéine, sur les ribosomes) → phénotype, avec l’influence de l’environnement.',
     'Les enzymes catalysent les réactions grâce à leur site actif, spécifique du substrat ; température et pH modifient leur activité.',
     'Géologie : structure du globe connue par les ondes sismiques ; la lithosphère se crée aux dorsales et plonge en subduction.',
     'Écosystèmes : la matière circule en cycle, l’énergie se dissipe ; ils rendent des services aux sociétés humaines.',
     'Santé : maladies génétiques, cancers (accumulation de mutations), résistance aux antibiotiques (sélection) ; immunité innée puis adaptative, mémoire et vaccination.'],
    'Expliquez pourquoi une délétion d’un seul nucléotide peut rendre une enzyme inactive.',
    ['Je rappelle qu’un codon est un groupe de trois nucléotides de l’ARNm.',
     'Une délétion décale le cadre de lecture : tous les codons suivants changent.',
     'La séquence des acides aminés change, souvent avec un codon stop précoce.',
     'La forme de la protéine, donc son site actif, est modifiée : l’enzyme ne reconnaît plus son substrat.'],
    ['Relie toujours structure (séquence, forme) et fonction.', 'Pour chaque chapitre, retiens une expérience ou un exemple clé.', 'Entraîne-toi à rédiger : problème, arguments, conclusion.'],
    ['Confondre mitose (copies identiques) et méiose (diversité).', 'Dire qu’un antibiotique « crée » la résistance : il la sélectionne.', 'Oublier l’environnement dans la construction du phénotype.'],
    'Plumo a voulu réviser toute l’année de première en une nuit. Son ADN a tenu le coup, son cerveau un peu moins. 😴');

  f('cours-svtst', 'SVT de terminale : l’essentiel de l’année',
    ['Génétique : la méiose (brassages inter- et intrachromosomiques) et la fécondation créent des génotypes uniques.',
     'Les génomes se complexifient : transferts horizontaux, endosymbioses, duplications de gènes.',
     'Évolution des populations : le modèle de Hardy-Weinberg décrit l’équilibre ; sélection, dérive, migrations et mutations s’en écartent.',
     'Géologie : datation relative (superposition, recoupement, inclusion) et absolue (radiochronologie) ; les chaînes de collision gardent les traces d’anciens océans.',
     'Plantes : organisation, photosynthèse, reproduction avec les pollinisateurs, domestication par l’être humain.',
     'Climats : archives (glaces, sédiments, pollens) ; le réchauffement actuel est dû aux gaz à effet de serre d’origine humaine.',
     'Corps humain : réflexes et mouvement volontaire, contraction musculaire (ATP), régulation de la glycémie, stress aigu et chronique.'],
    'Un individu hétérozygote pour deux gènes liés produit quatre types de gamètes, dont deux en faible proportion. Expliquez.',
    ['Je rappelle que des gènes liés sont portés par le même chromosome.',
     'Sans crossing-over, seuls deux types de gamètes (parentaux) seraient produits.',
     'Les gamètes minoritaires sont recombinés : ils viennent d’un crossing-over en prophase I.',
     'Je conclus : le brassage intrachromosomique explique les quatre types, les recombinés étant rares.'],
    ['Pour la génétique, schématise les chromosomes à chaque étape.', 'Pour la géologie et le climat, pars toujours des indices (roches, glaces) avant de conclure.', 'Apprends quelques chiffres clés : demi-vie, concentration en CO₂, durée d’une glaciation.'],
    ['Confondre brassage interchromosomique (anaphase I) et intrachromosomique (prophase I).', 'Prendre une datation relative pour un âge en années.', 'Oublier que le stress aigu est d’abord une réponse utile.'],
    'Plumo a daté ses révisions au carbone 14 : il a trouvé qu’elles avaient commencé… hier soir. ⏳');

  f('svt-raisonner', 'Raisonner en SVT : documents, expériences et graphiques',
    ['Une expérience compare une situation test à un témoin : un seul facteur change entre les deux.',
     'La variable testée est celle que l’on fait varier ; la variable mesurée est le résultat.',
     'On répète les mesures et on prend un échantillon assez grand pour limiter le hasard.',
     'Un graphique a un titre, des axes légendés avec leurs unités ; la variable mesurée est en ordonnée.',
     'Une corrélation n’est pas une preuve de cause : un troisième facteur peut expliquer les deux grandeurs.',
     'Exploiter un document : je vois (donnée précise), je sais (connaissance), j’en déduis.'],
    'On mesure la croissance de plants de blé avec et sans engrais azoté. Comment construire une expérience fiable ?',
    ['Je formule l’hypothèse : l’engrais azoté augmente la croissance.',
     'Je prépare deux lots identiques (même sol, lumière, arrosage, nombre de plants), seul l’engrais diffère : le lot sans engrais est le témoin.',
     'Je mesure la taille de chaque plant après le même nombre de jours et je calcule une moyenne par lot.',
     'Je compare les moyennes : si le lot avec engrais est nettement plus grand, l’hypothèse est validée dans ces conditions.'],
    ['Avant de manipuler, écris l’hypothèse et ce que tu t’attends à observer.', 'Présente les résultats dans un tableau ou un graphique avec les unités.', 'Termine toujours par une conclusion qui répond au problème.'],
    ['Oublier le témoin.', 'Changer plusieurs facteurs à la fois.', 'Conclure à une cause à partir d’une simple corrélation.'],
    'Plumo a fait pousser une plante avec de la musique et une autre sans. Il a oublié d’arroser la première : la musique n’y est pour rien. 🎵');

  f('svt-bac', 'Le bac de SVT 2027 : l’écrit, l’ECE et la méthode',
    ['L’épreuve est notée sur 20 : un écrit de 3 h 30 sur 15 points et une ECE d’une heure sur 5 points (note de service du 11 septembre 2026, session 2027).',
     'Exercice 1 (6 points) : rédiger un texte argumenté qui répond à une question à partir de ses connaissances.',
     'Exercice 2 (7 points) : résoudre un problème scientifique à partir de documents et de connaissances.',
     'Maîtrise de la langue : 2 points sur les 15 de l’écrit, à partir de la session 2027.',
     'ECE : au lycée, au début du mois de juin ; on propose une stratégie, on manipule, on présente et on exploite les résultats.',
     'Coefficient 16 : c’est l’une des épreuves qui pèsent le plus au bac.'],
    'Sujet d’exercice 1 : « Montrez comment le brassage génétique lors de la méiose et de la fécondation produit des individus uniques. »',
    ['Introduction : je définis méiose, fécondation, brassage, et je pose le problème.',
     'Partie 1 : le brassage intrachromosomique (crossing-over en prophase I), avec un schéma légendé.',
     'Partie 2 : le brassage interchromosomique (anaphase I), puis la fécondation qui réunit deux gamètes au hasard.',
     'Conclusion : je réponds à la question (un génotype unique) et je relis l’orthographe.'],
    ['Lis le sujet deux fois et souligne les mots clés.', 'Garde environ 1 h 30 pour l’exercice 1 et 1 h 45 pour l’exercice 2, plus une relecture.', 'Pour l’ECE, révise les gestes (microscope, dilutions, sécurité) et pense à ta blouse.'],
    ['Paraphraser les documents sans en tirer de conclusion.', 'Oublier l’introduction ou la conclusion du texte argumenté.', 'Négliger l’orthographe : elle compte pour 2 points.'],
    'Plumo est arrivé à l’ECE en maillot de bain : il avait confondu « paillasse » et « plage ». Prends ta blouse. 🥼');
})();
