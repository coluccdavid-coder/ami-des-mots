// Ami des mots — v10.77 : fiches de cours de la matière MÉDECINE, une par chapitre : les 14 chapitres d'études de santé et
// les 10 chapitres d'études d'infirmier (IFSI). Connaissances générales, jamais un avis médical personnel. À faire relire.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('medecine/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('anatomie', 'Anatomie',
    ['Le squelette adulte compte 206 os ; le fémur est le plus long.', 'Le cœur a quatre cavités : deux oreillettes et deux ventricules ; le ventricule gauche envoie le sang dans l’aorte.', 'Les poumons : trois lobes à droite, deux à gauche ; la trachée se divise en deux bronches souches.', 'On décrit toujours en position anatomique : debout, paumes vers l’avant ; droite et gauche sont celles du patient.'],
    'Un patient a mal « à droite » sur un schéma vu de face. De quel côté du dessin se trouve la douleur ?',
    ['La position anatomique décrit le corps du patient, pas celui de l’observateur.', 'Sur un schéma vu de face, la droite du patient est à gauche du dessin.', 'La douleur est donc dessinée à gauche de l’image.'],
    ['Apprendre par systèmes (os, muscles, vaisseaux, nerfs).', 'Dessiner et légender soi-même.', 'Relier chaque structure à sa fonction.'],
    ['Confondre la droite du patient et celle de l’observateur.', 'Oublier que le poumon gauche a deux lobes pour laisser la place au cœur.', 'Confondre artère (part du cœur) et veine (revient au cœur).'],
    'Plumo a voulu compter ses os en se tapotant. Il s’est arrêté à 12 et a fait confiance au manuel. 🦴');

  f('physio', 'Physiologie, microbes et essais cliniques',
    ['Homéostasie : l’organisme maintient ses constantes (température, glycémie, pH) dans des limites étroites.', 'Rétrocontrôle négatif : une variation déclenche une réponse qui la corrige.', 'Bactéries (vivantes, sensibles aux antibiotiques) et virus (parasites des cellules, insensibles aux antibiotiques).', 'Essai clinique : groupe témoin, tirage au sort, double aveugle pour éviter les biais.'],
    'Après un repas sucré, comment la glycémie revient-elle à la normale ?',
    ['La glycémie augmente après le repas.', 'Le pancréas libère de l’insuline.', 'Le glucose entre dans les cellules et est stocké dans le foie et les muscles : la glycémie redescend (rétrocontrôle négatif).'],
    ['Identifier la constante, le capteur, l’effecteur et la réponse.', 'Comparer avec un groupe témoin dans toute expérience.', 'Distinguer corrélation et causalité.'],
    ['Croire que les antibiotiques soignent les virus.', 'Oublier le placebo dans un essai.', 'Confondre rétrocontrôle positif et négatif.'],
    'Plumo a fait un essai clinique sur lui-même avec des bonbons. Sans groupe témoin, le comité d’éthique a refusé. 🍬');

  f('etudes', 'Les études de santé',
    ['Accès en 2e année : PASS (parcours accès santé spécifique) ou L.AS (licence avec option santé), sur Parcoursup.', 'Filières MMOPK : médecine, maïeutique, odontologie, pharmacie, kinésithérapie.', 'Médecine : 6 ans de premier et deuxième cycles, puis l’internat (4 ans en médecine générale).', 'Fin du deuxième cycle : EDN et ECOS pour accéder à l’internat.'],
    'Un élève de terminale veut devenir sage-femme. Quel parcours ?',
    ['Après le bac, il candidate sur Parcoursup en PASS ou en L.AS.', 'Il doit valider son année et être admis en maïeutique (une des filières MMOPK).', 'La formation de sage-femme dure ensuite plusieurs années jusqu’au diplôme d’État.'],
    ['Comparer PASS et L.AS selon ses points forts.', 'Viser une mineure ou une licence qui garde des débouchés.', 'S’organiser tôt : méthode de travail et régularité.'],
    ['Croire qu’il existe encore la PACES (supprimée en 2020).', 'Penser qu’on ne peut tenter qu’une seule filière.', 'Négliger la licence ou la mineure hors santé.'],
    'Plumo voulait faire médecine en une semaine. On lui a expliqué que c’était plutôt une dizaine d’années. 🎓');

  f('sang-immunite', 'Sang, hormones et immunité',
    ['Globules rouges (oxygène), globules blancs (défense), plaquettes (coagulation).', 'Groupes sanguins ABO et rhésus ; O négatif est le donneur universel de globules rouges.', 'Immunité innée (rapide, non spécifique) et adaptative (lymphocytes B et T, mémoire).', 'Hormones : messagers sanguins (insuline, adrénaline, hormones thyroïdiennes).'],
    'Pourquoi un vaccin protège-t-il des années plus tard ?',
    ['Le vaccin présente un antigène sans danger au système immunitaire.', 'Des lymphocytes B et T spécifiques se multiplient, dont des cellules mémoire.', 'Lors d’une vraie rencontre, la réponse est plus rapide et plus forte.'],
    ['Distinguer réponse innée et adaptative.', 'Relier chaque cellule à son rôle.', 'Utiliser un tableau de compatibilité des groupes sanguins.'],
    ['Confondre anticorps (protéines) et antigènes (cibles).', 'Croire que O négatif peut recevoir de tous les groupes.', 'Confondre hormone et enzyme.'],
    'Plumo a voulu devenir donneur universel en peignant ses plumes en O négatif. La peinture n’a pas suffi. 🎨');

  f('biochimie', 'Biochimie',
    ['Quatre grandes familles de molécules : glucides, lipides, protéines, acides nucléiques.', 'Protéines : chaînes d’acides aminés (20 usuels), repliées en une forme qui détermine leur fonction.', 'Enzymes : catalyseurs biologiques spécifiques de leur substrat.', 'Énergie : l’ATP ; la respiration cellulaire produit beaucoup plus d’ATP que la fermentation.'],
    'Pourquoi une forte fièvre peut-elle perturber le fonctionnement des enzymes ?',
    ['Une enzyme agit grâce à sa forme précise (site actif).', 'Une température trop élevée peut déformer la protéine (dénaturation).', 'Le substrat ne se fixe plus aussi bien : la réaction ralentit.'],
    ['Relier structure et fonction.', 'Suivre une voie métabolique étape par étape.', 'Repérer les unités (mol, g/L, kJ).'],
    ['Confondre ADN (désoxyribose, thymine) et ARN (ribose, uracile).', 'Croire qu’une enzyme est consommée.', 'Oublier que la glycolyse a lieu dans le cytoplasme.'],
    'Plumo a voulu digérer son goûter plus vite en le chauffant à 90 °C. Les enzymes ont préféré la température du corps. 🌡️');

  f('cellule', 'Biologie cellulaire',
    ['Cellule humaine non sexuelle : 46 chromosomes (23 paires) ; gamètes : 23.', 'Organites : noyau (ADN), mitochondries (énergie), ribosomes (protéines), Golgi (emballage).', 'Membrane : double couche de phospholipides avec des protéines.', 'Mitose : deux cellules identiques ; méiose : quatre gamètes haploïdes.'],
    'Comment une protéine sécrétée est-elle fabriquée puis libérée ?',
    ['Le gène est transcrit en ARN messager dans le noyau.', 'Les ribosomes du réticulum endoplasmique la traduisent en protéine.', 'L’appareil de Golgi la modifie et l’emballe dans des vésicules qui la libèrent hors de la cellule.'],
    ['Suivre le trajet de l’information : ADN, ARN, protéine.', 'Comparer mitose et méiose dans un tableau.', 'Associer chaque organite à une fonction.'],
    ['Confondre chromosome et chromatide.', 'Croire que les ribosomes fabriquent l’ADN.', 'Oublier que les globules rouges matures n’ont pas de noyau.'],
    'Plumo a cherché la mitochondrie au microscope de son téléphone. Il a surtout trouvé une miette. 🔬');

  f('histologie', 'Histologie et embryologie',
    ['Quatre tissus fondamentaux : épithélial, conjonctif, musculaire, nerveux.', 'Fécondation en général dans la trompe utérine ; implantation dans l’utérus vers le 7e jour.', 'Trois feuillets : ectoderme (peau, système nerveux), mésoderme (muscles, os, sang), endoderme (tube digestif, poumons).', 'Trois types de muscle : squelettique, cardiaque, lisse.'],
    'De quel feuillet embryonnaire provient le cerveau ?',
    ['Le système nerveux naît de la plaque neurale.', 'La plaque neurale est une région de l’ectoderme.', 'Le cerveau provient donc de l’ectoderme, comme la peau.'],
    ['Associer chaque organe à son feuillet d’origine.', 'Reconnaître un tissu à sa forme et son organisation.', 'Utiliser une frise du développement embryonnaire.'],
    ['Confondre embryon et fœtus (le fœtus à partir de la 9e semaine environ).', 'Oublier le tissu conjonctif.', 'Croire que la fécondation a lieu dans l’utérus.'],
    'Plumo a voulu ranger ses tissus dans quatre tiroirs. Les chaussettes ne faisaient pas partie de la liste. 🧦');

  f('genetique', 'Génétique',
    ['Gène : portion d’ADN ; allèle : version d’un gène.', 'Transmission autosomique récessive (mucoviscidose) ou dominante ; liée à l’X (daltonisme, hémophilie).', 'Anomalies chromosomiques : trisomie 21 (trois chromosomes 21).', 'CRISPR-Cas9 : outil d’édition du génome, prix Nobel de chimie 2020.'],
    'Deux parents non malades ont un enfant atteint de mucoviscidose. Quel est le risque pour un autre enfant ?',
    ['La maladie est autosomique récessive : les deux parents sont porteurs sains.', 'Chaque parent transmet l’allèle malade avec une probabilité de 1/2.', 'Le risque d’enfant atteint est de 1/2 × 1/2 = 1/4 à chaque grossesse.'],
    ['Construire un arbre généalogique et un échiquier de croisement.', 'Repérer si le caractère saute des générations (récessif).', 'Vérifier si les garçons sont plus touchés (lié à l’X).'],
    ['Croire que le risque de 1/4 « s’épuise » après un enfant atteint.', 'Confondre génotype et phénotype.', 'Confondre mutation et anomalie chromosomique.'],
    'Plumo a voulu hériter des yeux bleus de son voisin. La génétique ne fonctionne qu’en famille. 👀');

  f('biophysique', 'Biophysique et imagerie',
    ['pH sanguin normal : environ 7,4, maintenu par des systèmes tampons.', 'Osmose : passage de l’eau vers le milieu le plus concentré à travers une membrane.', 'Imagerie : radiographie et scanner (rayons X), échographie (ultrasons), IRM (champ magnétique).', 'Radioactivité médicale : demi-vie, scintigraphie, radiothérapie.'],
    'Pourquoi préfère-t-on l’échographie à la radiographie chez la femme enceinte ?',
    ['La radiographie utilise des rayons X, ionisants.', 'Le fœtus est très sensible aux rayonnements ionisants.', 'L’échographie utilise des ultrasons, non ionisants : elle est sans danger connu.'],
    ['Relier chaque technique à son principe physique.', 'Raisonner en balance bénéfice-risque.', 'Utiliser les unités (Sv, Gy, Hz).'],
    ['Croire que l’IRM utilise des rayons X.', 'Inverser le sens de l’osmose.', 'Oublier les contre-indications de l’IRM (certains objets métalliques).'],
    'Plumo a voulu passer une IRM avec son trousseau de clés. L’aimant l’a gardé. 🧲');

  f('pharmacologie', 'Pharmacologie',
    ['Un médicament a une DCI (nom du principe actif) et souvent un nom commercial.', 'AMM : autorisation de mise sur le marché ; générique : copie après la fin du brevet.', 'Pharmacocinétique : absorption, distribution, métabolisme, élimination.', 'Pharmacovigilance : surveillance des effets indésirables, déclarables par tous.'],
    'Pourquoi ne faut-il pas prendre deux médicaments contenant du paracétamol en même temps ?',
    ['Beaucoup de spécialités contiennent du paracétamol sous des noms différents.', 'Les doses s’additionnent et peuvent dépasser la dose maximale.', 'Le surdosage menace surtout le foie : il faut lire la DCI sur chaque boîte.'],
    ['Toujours raisonner avec la DCI.', 'Vérifier les interactions et les contre-indications.', 'Adapter les doses à l’âge, au poids, au rein et au foie.'],
    ['Croire qu’un générique est moins efficace.', 'Confondre effet indésirable et allergie.', 'Oublier que « naturel » ne veut pas dire sans risque.'],
    'Plumo a voulu doubler la dose pour guérir deux fois plus vite. Le pharmacien a ri, puis lui a expliqué pourquoi c’est non. 💊');

  f('sante-publique', 'Santé publique et biostatistiques',
    ['Incidence : nouveaux cas sur une période ; prévalence : cas présents à un moment.', 'Sensibilité : test positif chez les malades ; spécificité : test négatif chez les non-malades.', 'Épidémie, endémie, pandémie (épidémie qui s’étend à plusieurs continents).', 'Prévention primaire (éviter la maladie), secondaire (dépistage), tertiaire (limiter les complications).'],
    'Sur 100 malades, un test est positif chez 90. Sur 100 non-malades, il est négatif chez 95. Sensibilité et spécificité ?',
    ['Sensibilité = 90 / 100 = 90 %.', 'Spécificité = 95 / 100 = 95 %.', 'Le test rate 10 % des malades et donne 5 % de faux positifs.'],
    ['Construire un tableau à quatre cases (vrais/faux positifs et négatifs).', 'Préciser la population et la période.', 'Distinguer significativité statistique et importance clinique.'],
    ['Confondre incidence et prévalence.', 'Croire qu’une p-value inférieure à 0,05 prouve une cause.', 'Confondre dépistage et diagnostic.'],
    'Plumo a fait une enquête sur 3 copains et en a tiré une loi générale. Les statisticiens ont demandé un échantillon un peu plus grand. 📊');

  f('semiologie', 'Sémiologie et spécialités',
    ['Sémiologie : étude des signes (constatés par le médecin) et des symptômes (ressentis par le patient).', 'Constantes : fièvre à partir de 38 °C ; tachycardie au-delà de 100 battements par minute au repos.', 'Démarche : interrogatoire, examen clinique, hypothèses, examens complémentaires.', 'Chaque organe a ses spécialistes : néphrologue (rein), neurologue (système nerveux), cardiologue (cœur).'],
    'Comment un médecin raisonne-t-il devant une toux avec fièvre ?',
    ['Interrogatoire : depuis quand, crachats, essoufflement, contexte.', 'Examen : température, fréquence respiratoire, saturation, auscultation pulmonaire.', 'Hypothèses (pneumonie, bronchite, grippe…) puis examens si nécessaire (radiographie).'],
    ['Toujours rechercher d’abord les signes de gravité.', 'Classer les hypothèses de la plus grave à la plus fréquente.', 'Justifier chaque examen complémentaire.'],
    ['Confondre signe et symptôme.', 'Demander des examens sans hypothèse.', 'Oublier l’interrogatoire, qui donne souvent le diagnostic.'],
    'Plumo a voulu diagnostiquer son rhume avec une boule de cristal. Le stéthoscope reste plus fiable. 🔮');

  f('secours', 'Gestes de premiers secours',
    ['Protéger, alerter (15 ou 112), secourir.', 'Personne inconsciente qui respire : position latérale de sécurité.', 'Personne qui ne respire pas : appeler, masser (100 à 120 compressions par minute), utiliser un DAE.', 'Brûlure : refroidir sous l’eau tempérée pendant plusieurs minutes.'],
    'Une personne s’effondre dans la rue et ne respire pas. Que faire dans l’ordre ?',
    ['Vérifier qu’il n’y a pas de danger, puis constater l’absence de respiration.', 'Faire appeler le 15 et chercher un défibrillateur.', 'Masser immédiatement au centre de la poitrine, puis suivre les consignes du DAE.'],
    ['Suivre l’ordre protéger, alerter, secourir.', 'Donner aux secours des informations claires (lieu, état, gestes faits).', 'Se former : PSC (prévention et secours civiques de niveau 1).'],
    ['Attendre les secours sans masser.', 'Mettre en PLS une personne qui ne respire pas.', 'Appliquer de la glace directement sur une brûlure.'],
    'Plumo a voulu faire un massage cardiaque à son ours en peluche pour s’entraîner. C’est mieux sur un mannequin de formation. 🧸');

  f('ethique', 'Éthique et droit de la santé',
    ['Secret médical : il protège les informations confiées par le patient.', 'Consentement libre et éclairé, après une information claire.', 'Loi Kouchner (2002) : droits des malades, accès au dossier médical.', 'Don d’organes : consentement présumé, sauf refus exprimé (registre national des refus).'],
    'Un patient refuse une transfusion après une information complète. Que doit faire le médecin ?',
    ['Vérifier que l’information a été comprise et que le patient est capable de décider.', 'Respecter le refus, en proposant des alternatives et en laissant la porte ouverte.', 'Tracer l’information et la décision dans le dossier.'],
    ['Peser les principes : autonomie, bienfaisance, non-malfaisance, justice.', 'S’appuyer sur la loi et le code de déontologie.', 'Discuter en équipe les situations difficiles.'],
    ['Croire que le secret médical ne concerne que le médecin (il concerne toute l’équipe).', 'Confondre information et consentement.', 'Oublier que le patient peut changer d’avis.'],
    'Plumo a voulu lire le dossier médical de son voisin. Le secret médical lui a fermé la porte, poliment. 🔒');

  f('ifsi-parcours', 'Infirmier 1 : le parcours IFSI',
    ['Formation de 3 ans (6 semestres) en IFSI, accès par Parcoursup après le bac.', 'Nouveau référentiel pour les étudiants entrés à partir de septembre 2026 (arrêté du 20 février 2026) ; ceux entrés avant suivent celui de 2009.', 'Moitié de la formation en stage ; grade de licence et diplôme d’État.', 'Évolutions possibles : spécialités (IADE, IBODE, puéricultrice), pratique avancée (IPA), cadre de santé.'],
    'Une élève de terminale veut devenir infirmière anesthésiste. Quel parcours ?',
    ['Candidater en IFSI sur Parcoursup et obtenir le diplôme d’État en 3 ans.', 'Exercer quelques années comme infirmière.', 'Passer le concours d’entrée et suivre la formation d’infirmier anesthésiste (IADE), de niveau master.'],
    ['Préparer le dossier Parcoursup (motivation, engagements).', 'Planifier les stages selon le projet professionnel.', 'Suivre l’actualité de la profession (référentiel, actes autorisés).'],
    ['Croire que la formation dure 2 ans.', 'Confondre IADE, IBODE et IPA.', 'Oublier que les stages comptent autant que les cours.'],
    'Plumo a voulu entrer en IFSI avec un stéthoscope en chocolat. Le jury préfère un dossier Parcoursup. 🍫');

  f('ifsi-calculs', 'Infirmier 2 : calculs de doses et débits',
    ['Dose : poids × dose par kg ; volume = dose voulue / concentration.', 'Débit en mL/h = volume (mL) / durée (h).', 'Débit en gouttes/min = volume (mL) × 20 / durée (min) avec un perfuseur standard (1 mL = 20 gouttes).', 'Toujours vérifier les unités (mg, µg, mL) et faire un double contrôle.'],
    'Il faut passer 500 mL en 4 heures avec un perfuseur standard. Débit en mL/h et en gouttes/min ?',
    ['Débit horaire : 500 / 4 = 125 mL/h.', 'En gouttes : 500 × 20 = 10 000 gouttes, sur 240 minutes.', '10 000 / 240 ≈ 41,7, donc environ 42 gouttes par minute.'],
    ['Poser le calcul avec les unités à chaque ligne.', 'Faire une estimation avant le calcul exact.', 'Vérifier la cohérence (un débit énorme doit alerter).'],
    ['Confondre mg et µg (facteur 1 000).', 'Oublier de convertir les heures en minutes.', 'Arrondir trop tôt dans le calcul.'],
    'Plumo a voulu régler une perfusion au pifomètre. Le pifomètre n’est pas un dispositif médical. 💧');

  f('ifsi-pharmaco', 'Infirmier 3 : pharmacologie et administration',
    ['Règle des 5 B : bon patient, bon médicament, bonne dose, bonne voie, bon moment.', 'Voies : orale, sublinguale, cutanée, intramusculaire, sous-cutanée, intraveineuse.', 'Surveillance de l’efficacité et des effets indésirables après administration.', 'Traçabilité : chaque administration est notée dans le dossier.'],
    'Avant d’administrer un traitement, quelles vérifications faire ?',
    ['Vérifier l’identité du patient (nom, prénom, date de naissance, bracelet).', 'Comparer la prescription, le médicament, la dose, la voie et l’horaire.', 'Rechercher une allergie, puis administrer et tracer.'],
    ['Appliquer la règle des 5 B à chaque fois.', 'Connaître les médicaments à risque (anticoagulants, insuline, potassium).', 'Signaler toute erreur ou presque erreur.'],
    ['Préparer à l’avance les médicaments de plusieurs patients sans étiquetage.', 'Écraser un comprimé qui ne doit pas l’être.', 'Oublier la traçabilité.'],
    'Plumo a voulu donner le bon médicament au bon moment en tirant à pile ou face. La règle des 5 B est plus fiable. 🪙');

  f('ifsi-soins', 'Infirmier 4 : soins, gestes et surveillance',
    ['Constantes : pouls, tension, température, fréquence respiratoire, saturation, douleur, conscience.', 'Gestes : prise de sang, pose de perfusion, pansements, sondage, injections.', 'Asepsie : du plus propre au plus sale, du haut vers le bas.', 'Surveillance et transmissions ciblées (données, actions, résultats).'],
    'Comment rédiger une transmission ciblée pour un patient douloureux ?',
    ['Cible : douleur.', 'Données : douleur à 7 sur 10 au niveau de la cicatrice ; action : antalgique prescrit donné, installation.', 'Résultat : douleur à 3 sur 10 une heure après.'],
    ['Mesurer, noter, comparer aux valeurs précédentes.', 'Évaluer la douleur avec une échelle adaptée.', 'Alerter en cas de signe de gravité.'],
    ['Oublier la réévaluation après un traitement.', 'Confondre asepsie et propreté simple.', 'Noter « RAS » sans données.'],
    'Plumo a pris la tension d’un patient avec un brassard de natation. Les résultats ont un peu flotté. 🏊');

  f('ifsi-hygiene', 'Infirmier 5 : hygiène et gestion des risques',
    ['Hygiène des mains : friction hydroalcoolique, avant et après chaque contact.', 'Précautions standard pour tous les patients ; précautions complémentaires (contact, gouttelettes, air).', 'Infections associées aux soins : sondes, cathéters, plaies opératoires.', 'Gestion des risques : déclaration des événements indésirables, analyse sans chercher de coupable.'],
    'Un patient a une infection à germe multirésistant. Quelles précautions ?',
    ['Appliquer les précautions standard, dont l’hygiène des mains.', 'Ajouter les précautions complémentaires « contact » (tablier, gants si nécessaire, matériel dédié).', 'Informer l’équipe et signaler le statut du patient.'],
    ['Respecter les cinq moments de l’hygiène des mains.', 'Adapter l’équipement de protection au risque.', 'Déclarer pour améliorer, pas pour punir.'],
    ['Remplacer l’hygiène des mains par les gants.', 'Porter des bijoux pendant les soins.', 'Cacher une erreur au lieu de la déclarer.'],
    'Plumo pensait que se laver les mains une fois par semaine suffisait. Les microbes, eux, ne prennent pas de congés. 🧴');

  f('ifsi-urgences', 'Infirmier 6 : urgences et AFGSU',
    ['AFGSU : attestation de formation aux gestes et soins d’urgence, obligatoire pour les soignants.', 'Approche ABCDE : voies aériennes, respiration, circulation, état neurologique, exposition.', 'Arrêt cardiaque : alerter, masser, défibriller.', 'Hémorragie : compression directe ; malaise : position adaptée et surveillance.'],
    'Un patient hospitalisé devient très essoufflé, sature à 86 %. Que faire ?',
    ['Alerter immédiatement le médecin et rester auprès du patient.', 'L’installer en position assise et appliquer les protocoles d’oxygénothérapie prévus.', 'Surveiller les constantes et tracer l’évolution.'],
    ['Évaluer avec ABCDE, dans l’ordre.', 'Communiquer de façon structurée (méthode SAED).', 'S’entraîner en simulation.'],
    ['Quitter le patient pour chercher de l’aide sans alerter.', 'Oublier la traçabilité en urgence.', 'Mettre en PLS une personne en arrêt cardiaque.'],
    'Plumo a voulu appeler les urgences en envoyant un pigeon voyageur. Le téléphone reste plus rapide. 📞');

  f('ifsi-pathologies', 'Infirmier 7 : pathologies et surveillance',
    ['Diabète : glycémies, pieds, hypoglycémie et resucrage.', 'Insuffisance cardiaque : poids quotidien, œdèmes, essoufflement.', 'BPCO : saturation, essoufflement, observance des traitements inhalés.', 'AVC : surveillance neurologique, déglutition avant de faire manger.'],
    'Un patient insuffisant cardiaque prend 2 kg en 2 jours. Que signifie ce signe ?',
    ['Une prise de poids rapide évoque une rétention d’eau.', 'Elle peut annoncer une décompensation cardiaque.', 'Il faut rechercher œdèmes et essoufflement, et prévenir le médecin.'],
    ['Connaître les signes d’alerte de chaque maladie.', 'Relier chaque surveillance à un risque.', 'Éduquer le patient à repérer lui-même les signes.'],
    ['Faire boire ou manger un patient après un AVC sans test de déglutition.', 'Banaliser une prise de poids rapide.', 'Oublier le resucrage avant l’appel au médecin en hypoglycémie.'],
    'Plumo a pesé un patient avec la balance de cuisine. Il a fallu un peu plus de place. ⚖️');

  f('ifsi-droit', 'Infirmier 8 : droit, éthique et déontologie',
    ['Code de déontologie des infirmiers ; Ordre national des infirmiers.', 'Secret professionnel partagé au sein de l’équipe de soins.', 'Consentement, information, personne de confiance, directives anticipées.', 'Responsabilité de l’infirmier pour ses actes ; nouvelle liste des actes fixée par l’arrêté du 26 juin 2026.'],
    'La famille d’un patient adulte demande son diagnostic par téléphone. Que répondre ?',
    ['Le secret professionnel s’applique aussi vis-à-vis de la famille.', 'On ne donne pas d’informations médicales par téléphone sans l’accord du patient.', 'On propose de transmettre la demande au patient ou au médecin.'],
    ['Connaître les grands textes : code de la santé publique, déontologie.', 'Tracer les informations données et le consentement.', 'Demander conseil en cas de doute.'],
    ['Confondre personne de confiance et personne à prévenir.', 'Croire que le secret ne s’applique pas aux proches.', 'Agir hors de son champ de compétences.'],
    'Plumo a voulu raconter les secrets du service à la boulangerie. Le secret professionnel l’a rattrapé avant la baguette. 🥖');

  f('ifsi-relation', 'Infirmier 9 : relation de soin et éducation',
    ['Écoute active, reformulation, empathie, communication non verbale.', 'Éducation thérapeutique : rendre le patient acteur de sa maladie chronique.', 'Annonce et accompagnement : temps, lieu calme, vérifier la compréhension.', 'Santé publique : prévention, dépistage, promotion de la santé.'],
    'Un patient diabétique dit qu’il « n’arrive pas » à faire ses injections. Comment l’aider ?',
    ['Écouter et explorer ce qui bloque (peur, gestes, oubli).', 'Construire avec lui des objectifs simples et montrer les gestes.', 'Faire refaire, encourager et évaluer à la séance suivante.'],
    ['Partir des besoins et des connaissances du patient.', 'Utiliser des questions ouvertes.', 'Évaluer ce qui a été compris.'],
    ['Faire un long discours sans vérifier la compréhension.', 'Juger le patient.', 'Confondre information et éducation.'],
    'Plumo a voulu éduquer un patient en parlant très vite et très fort. L’écoute active marche nettement mieux. 👂');

  f('ifsi-cas', 'Infirmier 10 : cas cliniques de révision',
    ['Méthode : recueillir les données, identifier les problèmes, fixer des objectifs, agir, évaluer.', 'Raisonnement clinique : hiérarchiser les priorités (vital d’abord).', 'Transmissions claires et traçabilité.', 'Collaboration avec l’équipe et le patient.'],
    'Une patiente opérée hier est pâle, son pouls est à 120 et sa tension baisse. Priorité ?',
    ['Ces signes font craindre une hémorragie : c’est une urgence vitale.', 'Alerter immédiatement, surveiller les constantes et le pansement, rester auprès d’elle.', 'Préparer le matériel selon les prescriptions et tracer.'],
    ['Classer les problèmes du plus vital au moins urgent.', 'Relier chaque signe à une hypothèse.', 'Évaluer l’effet de chaque action.'],
    ['Traiter d’abord un problème secondaire.', 'Oublier l’évaluation après l’action.', 'Négliger les transmissions.'],
    'Plumo a voulu résoudre un cas clinique en lisant la fin d’abord. Le raisonnement clinique se fait dans l’ordre. 📋');
})();
