// Ami des mots — v14.08 : fiches de cours des chapitres « Recherche et médecine de pointe » (js/mat-medecine-pointe.js)
// et « Infirmier de pointe et recherche » (js/mat-infirmier-pointe.js). Faits vérifiés en décembre 2026 ; essais et thèses
// résumés avec nos mots, jamais recopiés. Connaissances générales : jamais un avis médical personnel ni une posologie.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (mid, id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(mid + '/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const m = (...a) => f('medecine-clinique', ...a), i = (...a) => f('infirmier', ...a);

  m('pointe-immunotherapie', 'Immunothérapies du cancer : lever les freins, armer les lymphocytes',
    ['Inhibiteurs de points de contrôle : anticorps anti-CTLA-4 (ipilimumab) et anti-PD-1/PD-L1 (nivolumab, pembrolizumab) qui relancent les lymphocytes T ; Nobel 2018 pour James Allison et Tasuku Honjo.',
     'Thérapies cellulaires : CAR-T (lymphocyte du patient muni d’un récepteur artificiel, souvent anti-CD19 ou anti-BCMA), TIL (lymphocytes extraits de la tumeur, lifileucel), TCR-T (vrai récepteur T, afami-cel).',
     'Anticorps bispécifiques : un bras sur CD3 du lymphocyte, l’autre sur la cellule tumorale ; immunothérapie « prête à l’emploi ».',
     'Effets à connaître : syndrome de relargage des cytokines et neurotoxicité (ICANS) après CAR-T ; effets auto-immuns (colite, thyroïdite, pneumopathie) sous anti-PD-1.',
     'Biologie de la réponse : tumeurs « chaudes » infiltrées vs « froides », tumeurs MSI très mutées, rôle du microbiote (Zitvogel), Immunoscore (Galon), lymphocytes T régulateurs (Nobel 2025 : Sakaguchi, Brunkow, Ramsdell).'],
    'Un patient reçoit des CAR-T anti-CD19. Trois jours plus tard, il a 39,5 °C et une tension qui baisse. Que suspecter et pourquoi ?',
    ['Relier le délai (quelques jours) au mécanisme : les CAR-T se multiplient au contact de leur cible.', 'Leur activation libère massivement des cytokines (IL-6…).', 'Fièvre + hypotension évoquent un syndrome de relargage des cytokines.', 'C’est une urgence gérée par l’équipe selon un protocole (anti-IL-6, surveillance neurologique).'],
    ['Pour chaque traitement : la cible, le mécanisme (freins levés, cellule armée, pont), l’effet indésirable typique.', 'Distinguer autologue (cellules du patient) et allogénique (donneur, « sur étagère »).', 'Relier chaque découverte à son chercheur et à sa date.'],
    ['Croire que l’immunothérapie attaque directement la tumeur : elle agit sur le système immunitaire.', 'Confondre CAR (protéines de surface) et TCR (peptides présentés par le HLA).', 'Conclure trop vite à un échec devant une pseudo-progression.'],
    'Plumo voulait lever les freins de ses lymphocytes. Il a desserré le frein à main de son vélo. Résultat : il a descendu la colline, ses lymphocytes non. 🚲');

  m('pointe-ciblees', 'Thérapies ciblées et médecine de précision',
    ['Principe : bloquer l’anomalie moléculaire qui fait tourner la tumeur ; imatinib contre BCR-ABL (2001) en est le modèle.',
     'KRAS longtemps « indroguable » : inhibiteurs de G12C (sotorasib, adagrasib), puis inhibiteurs de RAS actif comme le daraxonrasib (essai RASolute 302, cancer du pancréas, survie médiane environ doublée, ASCO 2026).',
     'Anticorps conjugués (ADC) : anticorps + chimiothérapie puissante (trastuzumab déruxtécan, cancers HER2-faibles) ; radioligands : lutétium-177 PSMA (théranostique).',
     'Létalité synthétique : inhibiteurs de PARP dans les cancers BRCA ; traitements agnostiques selon l’anomalie (NTRK, MSI).',
     'Organisation : séquençage tumoral (NGS), RCP moléculaires, résistances par nouvelles mutations ; radiothérapies innovantes (protonthérapie, FLASH).'],
    'Une tumeur du poumon porte une mutation EGFR. Après un an sous inhibiteur, elle repousse. Quel raisonnement adopter ?',
    ['Penser résistance acquise : un clone porteur d’une nouvelle mutation a été sélectionné.', 'Rechercher la mutation de résistance (biopsie ou biopsie liquide).', 'Choisir une molécule active sur ce nouveau profil si elle existe.', 'Discuter le dossier en RCP pour décider collégialement.'],
    ['Associer chaque molécule à sa cible et au cancer concerné.', 'Retenir le nom des grands essais et leur message en une phrase.', 'Toujours se demander : quel biomarqueur faut-il pour prescrire ?'],
    ['Croire qu’une thérapie ciblée marche sans la cible : il faut le biomarqueur.', 'Confondre ADC (missile guidé) et chimiothérapie classique.', 'Penser que « précision » veut dire chirurgie plus fine.'],
    'Plumo a voulu faire de la médecine de précision. Il a pris sa règle de 30 cm pour mesurer un néoantigène. Il cherche encore la graduation. 📏');

  m('pointe-arnm-vaccins', 'ARN messager et vaccins contre le cancer',
    ['Nobel 2023 (Karikó et Weissman) : les nucléosides modifiés rendent l’ARNm peu inflammatoire ; il est emballé dans des nanoparticules lipidiques.',
     'L’ARNm reste dans le cytoplasme, ne modifie pas l’ADN et se dégrade en quelques jours.',
     'Néoantigènes : protéines anormales propres à la tumeur ; un vaccin personnalisé en code jusqu’à 34 (intismeran autogene).',
     'Essai INTerpath-001 (phase 3, ESMO 2026) : vaccin + pembrolizumab après chirurgie d’un mélanome à haut risque, risque de récidive ou de décès réduit d’environ 42 % (survie globale encore immature).',
     'Vaccins préventifs contre des causes de cancer : hépatite B (foie), HPV (col de l’utérus, gorge, anus) ; BCG intravésical, une vieille immunothérapie.'],
    'Un essai rapporte un hazard ratio de 0,58 pour la survie sans récidive. Comment l’expliquer simplement ?',
    ['Rappeler que le HR compare les risques entre deux groupes.', 'Calculer 1 − 0,58 = 0,42.', 'Traduire : 42 % de réduction relative du risque de récidive ou de décès.', 'Préciser que ce n’est pas un pourcentage de guérison.'],
    ['Distinguer vaccin préventif et vaccin thérapeutique.', 'Relier ARNm, nanoparticule et néoantigène dans une même chaîne.', 'Lire les critères : survie sans récidive avant survie globale.'],
    ['Croire que l’ARNm entre dans le noyau.', 'Lire un HR de 0,58 comme 58 % de guérison.', 'Penser qu’un vaccin anticancer est le même pour tous.'],
    'Plumo a commandé un vaccin personnalisé. Il a demandé qu’on grave son prénom sur la seringue. Personnalisé, oui ; à ce point-là, non. 💉');

  m('pointe-diagnostic', 'Diagnostic de demain : biopsie liquide, intelligence artificielle, génome',
    ['Biopsie liquide : ADN tumoral circulant lu dans une prise de sang ; maladie résiduelle après chirurgie.',
     'Tests multi-cancers : l’essai NHS-Galleri (142 250 participants, ASCO 2026) n’a pas atteint son critère principal, mais moins de stades IV ont été observés lors des tours suivants.',
     'IA en mammographie : essai MASAI (Suède, The Lancet 2026) avec plus de cancers détectés, moins de cancers de l’intervalle et 44 % de lectures en moins.',
     'Génome : séquence complète T2T (2022), Plan France Médecine Génomique, données secondaires et information de la famille.',
     'Autres outils : organoïdes, radiomique, MALDI-TOF, p-tau217 sanguine pour Alzheimer, télésurveillance ; risques de biais des algorithmes.'],
    'Un test de dépistage est sensible à 90 % et spécifique à 99 %, pour une maladie touchant 1 personne sur 1 000. Sur 100 000 personnes, combien de positifs sont vraiment malades ?',
    ['Malades : 100 ; vrais positifs : 90.', 'Non-malades : 99 900 ; faux positifs : 1 % soit 999.', 'Positifs au total : 1 089.', 'Valeur prédictive positive ≈ 90 / 1 089 ≈ 8 % : la plupart des positifs ne sont pas malades.'],
    ['Pour chaque test : que mesure-t-il, sur quel prélèvement, à quel moment du parcours ?', 'Toujours raisonner en sensibilité, spécificité et prévalence.', 'Retenir le résultat principal d’un essai et ses limites.'],
    ['Croire qu’un test très sensible est forcément utile à toute la population.', 'Penser que l’IA remplace le radiologue.', 'Confondre biopsie liquide et ponction de liquide.'],
    'Plumo a demandé une biopsie liquide. Il a tendu son verre de jus d’orange. Le laboratoire a dit : « délicieux, mais pas diagnostique ». 🍊');

  m('pointe-genome', 'Édition du génome et thérapie génique',
    ['CRISPR-Cas9 : ciseaux guidés par un ARN (Charpentier et Doudna, Nobel de chimie 2020) ; Casgevy, premier médicament CRISPR (drépanocytose, bêta-thalassémie).',
     'Éditeurs de base et prime editing (David Liu) : changer une lettre ou réécrire une courte séquence sans couper les deux brins.',
     'Bébé KJ (Philadelphie, 2025) : premier éditeur de base conçu pour un seul patient (déficit en CPS1), livré au foie par nanoparticules lipidiques.',
     'Thérapie génique par AAV (amyotrophie spinale, hémophilie B), ex vivo (Fischer et Cavazzana à Necker, 2000) ou in vivo ; ARN interférents (inclisiran) ; microARN (Nobel 2024).',
     'Éthique : interdiction des modifications transmissibles (Convention d’Oviedo, loi française), affaire des jumelles de 2018, coût et accès.'],
    'Une maladie est due à une seule lettre changée dans un gène du foie. Quel outil et quelle livraison envisager ?',
    ['Identifier la mutation précise (une substitution).', 'Choisir un éditeur de base capable de corriger cette lettre.', 'Choisir la livraison : nanoparticules lipidiques, qui ciblent naturellement le foie.', 'Vérifier l’absence de modifications hors cible avant l’essai.'],
    ['Classer : ajouter un gène, couper, corriger une lettre, faire taire un ARN.', 'Distinguer ex vivo et in vivo.', 'Relier chaque outil à son inventeur et à une maladie traitée.'],
    ['Confondre ARN interférent (temporaire) et édition de l’ADN (permanente).', 'Croire que toute édition est transmise aux enfants : seules les cellules germinales le sont.', 'Oublier les effets hors cible.'],
    'Plumo a voulu corriger une faute de frappe dans son génome. Il a pris du correcteur blanc. Ses cellules ont refusé le pinceau. 🖌️');

  m('pointe-frontieres', 'Frontières de la médecine : xénogreffe, optogénétique, neurotechnologies',
    ['Xénogreffe : reins de porcs modifiés par CRISPR ; Tim Andrews a vécu 271 jours sans dialyse (MGH, The Lancet 2026) avant une greffe humaine.',
     'Optogénétique : canalrhodopsines d’algue rendues actives dans des neurones ; Nobel 2026 pour Deisseroth, Hegemann et Nagel ; essai de restauration partielle de la vision (2021).',
     'Neurotechnologies : interfaces cerveau-machine, pont numérique cerveau-moelle (Courtine et Bloch, 2023), stimulation cérébrale profonde (Benabid, Grenoble).',
     'Nouvelles techniques : chirurgie robotisée, HIFU, organes sur puce, bio-impression, cœur artificiel Carmat, phagothérapie.',
     'Nouveaux médicaments marquants : modulateurs de CFTR, lenacapavir injectable deux fois par an, anticorps anti-amyloïdes (bénéfice modeste, surveillance IRM).'],
    'Pourquoi a-t-il fallu des dizaines de modifications génétiques chez le porc avant la greffe de rein ?',
    ['Le système immunitaire humain reconnaît des sucres du porc et rejette l’organe en minutes : on supprime leurs gènes.', 'On ajoute des gènes humains qui freinent la coagulation et l’inflammation.', 'On inactive les rétrovirus endogènes du porc.', 'On associe des médicaments antirejet et une surveillance étroite.'],
    ['Pour chaque innovation : le problème médical, la solution, le niveau de preuve atteint.', 'Distinguer ce qui est autorisé de ce qui reste en essai.', 'Retenir un nom et une date par avancée.'],
    ['Présenter une première mondiale comme un traitement disponible partout.', 'Confondre optogénétique et chirurgie de l’œil au laser.', 'Croire que le robot opère seul.'],
    'Plumo a voulu tester l’optogénétique. Il a allumé une lampe de poche devant son oreille. Rien ne s’est passé, sauf que son voisin a cru à un signal secret. 🔦');

  m('pointe-nobel', 'Grands chercheurs et prix Nobel de médecine',
    ['Histoire : Ehrlich (balle magique), Fleming, Florey et Chain (pénicilline), Marie Curie (deux Nobel), Jacob, Lwoff et Monod (1965), Dausset (HLA, 1980), Elion et Hitchings (1988).',
     'Virus et microbes : Barré-Sinoussi et Montagnier (VIH) et zur Hausen (HPV) en 2008 ; Marshall et Warren (Helicobacter) en 2005 ; Alter, Houghton et Rice (hépatite C) en 2020.',
     'Biologie moderne : Yamanaka et Gurdon (iPS, 2012), Kaelin, Ratcliffe et Semenza (oxygène, 2019), Julius et Patapoutian (température et toucher, 2021), Pääbo (Néandertal, 2022).',
     'Récents : Karikó et Weissman (ARNm, 2023), Ambros et Ruvkun (microARN, 2024), Brunkow, Ramsdell et Sakaguchi (Treg, 2025), Deisseroth, Hegemann et Nagel (optogénétique, 2026).',
     'Reconnaissances : Rosalind Franklin longtemps oubliée ; le prix Lasker précède souvent le Nobel ; Tu Youyou (artémisinine, 2015).'],
    'Comment retrouver vite l’année et le sujet d’un Nobel sans tout apprendre par cœur ?',
    ['Regrouper par thème : microbes, immunité, gènes, cerveau.', 'Associer un objet à chaque lauréat (piment pour Julius, algue pour Hegemann).', 'Placer les années récentes sur une frise : 2023 ARNm, 2024 microARN, 2025 Treg, 2026 optogénétique.', 'Réviser en se posant la question inverse : quel chercheur pour quel sujet ?'],
    ['Relier découverte, chercheur, année et application médicale.', 'Distinguer Nobel de médecine, de chimie et de physique.', 'Retenir les Français et les femmes lauréates.'],
    ['Attribuer la pénicilline à Pasteur.', 'Oublier que le Nobel n’est pas décerné après la mort.', 'Confondre les lauréats 2025 (Treg) et 2026 (optogénétique).'],
    'Plumo prépare son discours du Nobel depuis trois ans. Il ne lui manque plus que la découverte. 🏆');

  m('pointe-recherche', 'Faire de la recherche : essais cliniques, thèses, publications',
    ['Phases : préclinique, phase 1 (tolérance, dose), phase 2 (efficacité préliminaire), phase 3 (comparaison randomisée), phase 4 (pharmacovigilance).',
     'Qualité : randomisation, double aveugle, groupe contrôle ou placebo, enregistrement préalable, critère principal défini à l’avance.',
     'Critères : survie globale, survie sans progression ou sans récidive, critères substitutifs ; hazard ratio et intervalle de confiance.',
     'Éthique et cadre : code de Nuremberg, déclaration d’Helsinki, CPP et ANSM, loi Jardé, accès précoce, intégrité scientifique.',
     'Carrière : thèse d’exercice, parcours MD-PhD, recherche translationnelle, congrès (ASCO, ESMO, ASH), relecture par les pairs, preprints, méta-analyses Cochrane.'],
    'Un étudiant veut tester une nouvelle méthode d’éducation des patients. Quelles grandes étapes pour un projet de recherche ?',
    ['Formuler une question précise (population, intervention, comparateur, critère).', 'Faire la revue de la littérature.', 'Écrire le protocole, obtenir l’avis du CPP, enregistrer l’étude.', 'Recueillir, analyser, publier même si le résultat est négatif.'],
    ['Toujours vérifier la méthode avant de croire une conclusion.', 'Repérer le critère principal et la taille de l’effet.', 'Chercher les conflits d’intérêts et le financement.'],
    ['Croire qu’un résultat publié est forcément vrai.', 'Confondre association et causalité.', 'Oublier qu’un résultat négatif est aussi un résultat.'],
    'Plumo a lancé un essai en double aveugle. Il a fermé les yeux de tous les participants avec des lunettes de ski. Ce n’est pas tout à fait le principe. 🥽');

  m('pointe-myelome', 'Le myélome multiple : de la MGUS aux CAR-T',
    ['Cancer des plasmocytes de la moelle, rare (environ 1 % des cancers), surtout après 60 ans ; protéine monoclonale à l’électrophorèse et chaînes légères.',
     'Étapes : MGUS (simple surveillance), myélome indolent, myélome actif défini par les atteintes CRAB (calcium, rein, anémie, os) ou des biomarqueurs.',
     'Traitements : inhibiteurs du protéasome (bortézomib), immunomodulateurs (thalidomide, lénalidomide via le céréblon), anti-CD38 (daratumumab), autogreffe ; quadrithérapies (PERSEUS).',
     'Immunothérapies : CAR-T anti-BCMA (cilta-cel, CARTITUDE-4), bispécifiques (téclistamab, elranatamab, talquétamab anti-GPRC5D) ; MajesTEC-3 en deuxième ligne ; CAR-T in vivo en essai.',
     'Tendances : traiter tôt le myélome indolent à haut risque (AQUILA, autorisation FDA en novembre 2025), décisions guidées par la maladie résiduelle (MRD), médecine de précision (t(11;14) et vénétoclax).'],
    'Une personne de 70 ans a des douleurs du dos, une anémie et une créatinine élevée. Quel raisonnement ?',
    ['Reconnaître des signes CRAB possibles : os, anémie, rein.', 'Penser au myélome et demander électrophorèse, immunofixation et chaînes légères libres.', 'Le diagnostic se confirme par l’examen de la moelle et l’imagerie osseuse.', 'Le traitement se décide en RCP d’hématologie.'],
    ['Placer chaque patient sur l’échelle MGUS → indolent → actif.', 'Associer chaque classe de médicaments à sa cible.', 'Retenir un essai clé par situation (AQUILA, PERSEUS, CARTITUDE-4, MajesTEC-3).'],
    ['Confondre MGUS et myélome.', 'Oublier que le daratumumab peut gêner les tests transfusionnels.', 'Croire que le myélome est contagieux ou toujours rapidement mortel.'],
    'Plumo a fait une électrophorèse. Il espérait un pic de popularité. Il a eu un pic de protéines, et le médecin lui a expliqué la différence. 📈');

  m('pointe-ggt', 'Gamma-GT élevées sans alcool : foie, métabolisme et recherche',
    ['La GGT est une enzyme de surface (foie, voies biliaires) liée au recyclage du glutathion ; elle est sensible mais peu spécifique.',
     'Causes sans alcool : stéatose métabolique (MASLD, nouveau nom depuis 2023), médicaments inducteurs (certains antiépileptiques), cholestase (calcul, cholangite biliaire primitive), pancréas, thyroïde, insuffisance cardiaque, hépatites, compléments.',
     'Interprétation : PAL élevée avec GGT normale → plutôt l’os ; GGT et PAL élevées → plutôt les voies biliaires ; CDT plus spécifique de l’alcool ; normalisation en quelques semaines après la cause.',
     'Recherche : GGT marqueur de risque cardiométabolique (diabète, cœur), variant PNPLA3 I148M, score FIB-4 puis FibroScan pour la fibrose.',
     'Traitements de la MASH : hygiène de vie (perte de 7 à 10 % du poids, activité), resmétirom (FDA 2024), sémaglutide (2025 aux États-Unis) ; toujours interpréter avec un médecin.'],
    'Une personne qui ne boit pas a une GGT à trois fois la normale, un tour de taille élevé et des triglycérides hauts. Quelle démarche ?',
    ['Penser d’abord à une stéatose métabolique (MASLD).', 'Vérifier médicaments et compléments, compléter par transaminases, PAL, bilirubine et échographie.', 'Estimer la fibrose avec le FIB-4, puis un FibroScan si besoin.', 'Agir sur la cause avec le médecin et contrôler la GGT après quelques semaines.'],
    ['Lire la GGT avec les autres enzymes, jamais seule.', 'Lister les causes par familles : métabolique, médicaments, biliaire, autres organes.', 'Penser au risque cardiovasculaire, pas seulement au foie.'],
    ['Conclure « alcool » à chaque GGT élevée.', 'Arrêter seul un traitement prescrit.', 'Oublier que la MASLD touche aussi des personnes minces.'],
    'Plumo avait des gamma-GT un peu hautes. Il a accusé son jus de raisin. Le médecin a plutôt regardé ses trois croissants du matin. 🥐');

  i('inf-pointe-loi-2025', 'Le nouveau métier infirmier : loi de 2025 et pratique avancée',
    ['Loi n° 2025-581 du 27 juin 2025 : consultation infirmière, diagnostic infirmier, prescription élargie, accès direct dans certains cadres.',
     'Décret n° 2025-1306 du 24 décembre 2025 : onze domaines d’activité et compétences infirmières.',
     'IPA (2018) : niveau master, mentions (pathologies chroniques stabilisées, oncologie et hémato-oncologie, maladie rénale chronique, psychiatrie et santé mentale, urgences) ; loi Rist de 2023.',
     'Spécialités : IADE, IBODE, puéricultrice ; IDEC en cancérologie ; protocoles de coopération ; vaccination.',
     'Cadre : rôle propre et rôle prescrit, Ordre national des infirmiers (2006), code de déontologie (2016), traçabilité, ETP, réforme de la formation 2026.'],
    'Une personne âgée vient voir un infirmier libéral pour une plaie qui cicatrise mal. Que peut faire l’infirmier dans le cadre de la consultation infirmière ?',
    ['Recueillir les données : histoire de la plaie, état général, nutrition, douleur.', 'Poser un diagnostic infirmier (par exemple : altération de l’intégrité de la peau).', 'Mettre en place les soins de son rôle propre et les produits qu’il peut prescrire.', 'Orienter vers le médecin si un signe dépasse sa compétence et tracer la consultation.'],
    ['Distinguer diagnostic infirmier et diagnostic médical.', 'Retenir les numéros et dates des textes clés.', 'Pour chaque mission, se demander : rôle propre, prescription, coopération ?'],
    ['Croire que l’IPA est un médecin.', 'Oublier la traçabilité.', 'Confondre accès direct et suppression du médecin traitant.'],
    'Plumo a lu la loi de 2025. Il s’est autoproclamé infirmier en pratique avancée de son poisson rouge. Il manque encore le master. 🐟');

  i('inf-pointe-sciences', 'Sciences infirmières : théoriciennes et recherche',
    ['Fondatrices : Nightingale (hygiène, statistiques, 1859), Henderson (14 besoins), Peplau (relation), Orem (autosoin), Watson (caring), Leininger (transculturel), Benner (novice à expert), Collière (Promouvoir la vie).',
     'Université : section 92 du CNU (2019), doctorats en sciences infirmières, PHRIP depuis 2010.',
     'Preuves : Aiken (JAMA 2002) et RN4CAST (The Lancet 2014) relient effectifs et formation infirmière à la mortalité.',
     'Méthodes : études quantitatives et qualitatives, revues Cochrane, recherche action, pratique fondée sur les preuves.',
     'Démarche de soins : recueil, diagnostic infirmier, objectifs, actions, évaluation.'],
    'Une équipe veut savoir si une nouvelle routine de soins de bouche réduit les mucites. Comment en faire un projet de recherche ?',
    ['Formuler la question (patients, nouvelle routine, routine habituelle, taux de mucite).', 'Lire la littérature existante.', 'Écrire un protocole et demander les autorisations (CPP).', 'Candidater au PHRIP pour le financement, puis publier.'],
    ['Associer chaque théoricienne à un mot-clé.', 'Relier chaque étude à sa conclusion chiffrée.', 'Toujours rattacher la recherche à une question de soin concrète.'],
    ['Confondre Henderson (besoins) et Orem (autosoin).', 'Croire que la recherche infirmière n’existe pas en France.', 'Lire une association comme une preuve de cause.'],
    'Plumo a voulu tester les 14 besoins de Virginia Henderson. Il en a ajouté un quinzième : le goûter. Le comité scientifique hésite encore. 🍪');

  i('inf-pointe-techniques', 'Techniques et sécurité des soins de pointe',
    ['Détection de l’aggravation : NEWS2 ; transmissions structurées SBAR (SAED).',
     'Infections : 5 moments de l’OMS, friction hydro-alcoolique (Pittet), Semmelweis (1847), chlorhexidine alcoolique à 2 %, bundles (Pronovost, 2006).',
     'Accès veineux : PICC et midline, chambres implantables, échoguidage, protocoles de coopération.',
     'Sécurité : check-list du bloc (HAS 2010), identitovigilance, règle des 5 B, déclaration des EIGS, simulation (« jamais la première fois sur le patient »).',
     'Techniques respiratoires et réanimation : VNI, oxygène à haut débit nasal, ECMO ; douleur des patients non communicants (Algoplus, Doloplus, BPS) ; télésurveillance.'],
    'Un patient a une fréquence respiratoire à 24, une saturation à 93 % et une tension systolique à 100. Comment transmettre l’information au médecin ?',
    ['Calculer le NEWS2 selon le protocole du service.', 'Situation : « M. X, chambre 12, s’aggrave ».', 'Antécédents et évaluation : motif d’hospitalisation, paramètres, score.', 'Demande : « Pouvez-vous venir l’examiner maintenant ? » et tracer l’appel.'],
    ['Chaque geste : indication, hygiène, surveillance, traçabilité.', 'Utiliser les échelles validées plutôt que l’impression.', 'Signaler les évènements indésirables pour apprendre, pas pour punir.'],
    ['Croire que le lavage au savon est toujours supérieur à la friction sur des mains propres.', 'Oublier de réévaluer chaque jour l’utilité d’un cathéter.', 'Transmettre sans structure ni demande claire.'],
    'Plumo a appliqué les 5 moments de l’hygiène des mains. Il en a ajouté un sixième : avant d’ouvrir le paquet de chips. Hygiénique et gourmand. 🧴');

  i('inf-pointe-onco', 'Soins en cancérologie et hématologie : CAR-T, myélome, soins palliatifs',
    ['CAR-T et bispécifiques : surveiller fièvre, tension, oxygène (syndrome de relargage des cytokines) et neurologie avec le score ICE (ICANS) ; rester près du centre, pas de conduite pendant plusieurs semaines.',
     'Urgences : neutropénie fébrile, extravasation (arrêter, laisser l’aiguille, aspirer, prévenir) ; chambre implantable piquée avec une aiguille de Huber en asepsie.',
     'Effets à prévenir : mucite (soins de bouche), alopécie (casque réfrigérant), syndrome mains-pieds, neuropathie du bortézomib ; hydratation et prévention des fractures dans le myélome ; programme de prévention de la grossesse sous lénalidomide.',
     'Parcours : dispositif d’annonce (Plan cancer 2003), IDEC, IPA en oncologie, chimiothérapie orale, soins de support, protection contre les cytotoxiques.',
     'Fin de vie : soins palliatifs précoces (Temel, 2010), loi Claeys-Leonetti (2016), directives anticipées, personne de confiance.'],
    'Un patient sous chimiothérapie orale appelle : fièvre à 38,6 °C depuis une heure. Que fait l’infirmier ?',
    ['Penser à une neutropénie fébrile, urgence potentielle.', 'Recueillir les signes associés (frissons, tension, symptômes infectieux).', 'Orienter immédiatement selon le protocole (venue en urgence, avis de l’oncologue).', 'Tracer l’appel et rappeler la conduite à tenir pour la suite.'],
    ['Pour chaque traitement : l’effet indésirable typique et le signe d’alerte.', 'Éduquer le patient à reconnaître les signes qui imposent d’appeler.', 'Travailler en équipe avec l’oncologue, le pharmacien et les soins de support.'],
    ['Banaliser une fièvre sous chimiothérapie.', 'Masser une zone d’extravasation.', 'Confondre soins palliatifs et arrêt des soins.'],
    'Plumo a passé le test ICE. On lui a demandé d’écrire une phrase. Il a écrit « vive les plumes ». Score parfait, orthographe validée. ✍️');
})();
