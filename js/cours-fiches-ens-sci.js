// Ami des mots — v11.1 : fiches de cours de l’enseignement scientifique de 1re (js/mat-ens-sci.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('ens-sci/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const CALC = ['Écrire la formule littérale avant de remplacer par les valeurs.', 'Convertir les unités (g → kg, ms → s, µm → m) avant de calculer.', 'Vérifier l’ordre de grandeur du résultat et l’écrire avec son unité.'];

  f('es1-elements', 'Éléments chimiques et radioactivité',
    ['Hydrogène et hélium sont nés juste après le Big Bang ; les éléments plus lourds sont fabriqués dans les étoiles (fusion, explosions).', 'Un élément est défini par son numéro atomique Z (nombre de protons) ; des isotopes ont le même Z mais des nombres de neutrons différents (N = A − Z).', 'Un noyau radioactif se désintègre spontanément ; la désintégration d’un noyau est aléatoire, celle d’un grand nombre est prévisible.', 'Demi-vie t½ : durée au bout de laquelle la moitié des noyaux s’est désintégrée ; après n demi-vies, il reste N₀ / 2ⁿ.', 'Applications : datation (carbone 14 jusqu’à environ 50 000 ans), médecine (iode pour la thyroïde).'],
    'Un fossile contient 1/8 du carbone 14 d’un organisme vivant. Quel est son âge (t½ ≈ 5 700 ans) ?',
    ['1/8 = (1/2)³ : il s’est écoulé 3 demi-vies.', 'Âge = 3 × 5 700 ans.', 'Âge ≈ 17 100 ans.', 'Ordre de grandeur cohérent : inférieur à 50 000 ans, donc mesurable au carbone 14.'], CALC,
    ['Croire qu’après 2 demi-vies tout a disparu.', 'Confondre nombre de masse A et numéro atomique Z.', 'Dater une roche de plusieurs millions d’années au carbone 14.'],
    'Plumo a voulu se dater au carbone 14. Verdict du labo : « trop jeune pour l’instrument, trop vieux pour son âge ». 🦉');
  f('es1-cristaux-cellule', 'Cristaux et cellule vivante',
    ['Un cristal est un empilement ordonné et périodique d’atomes ou d’ions ; le motif répété est la maille.', 'Maille cubique simple : 8 × 1/8 = 1 atome ; cubique à faces centrées : 8 × 1/8 + 6 × 1/2 = 4 atomes.', 'Compacité : fraction du volume occupée (0,52 en cubique simple, 0,74 en faces centrées). Un solide sans ordre (verre) est amorphe.', 'Refroidissement lent → gros cristaux (granite) ; rapide → petits cristaux ou verre (basalte, obsidienne).', 'Théorie cellulaire : tout être vivant est fait de cellules, toute cellule vient d’une cellule ; toutes ont une membrane, un cytoplasme, de l’ADN.'],
    'Compter les atomes d’une maille cubique à faces centrées.',
    ['Repérer les atomes aux 8 sommets : chacun est partagé entre 8 mailles.', 'Repérer les atomes au centre des 6 faces : chacun est partagé entre 2 mailles.', 'Calculer 8 × 1/8 + 6 × 1/2.', 'Résultat : 4 atomes en propre par maille.'], CALC,
    ['Compter en entier les atomes des sommets.', 'Croire que le verre est un cristal.', 'Oublier que les bactéries n’ont pas de noyau.'],
    'Plumo a essayé de rentrer dans une maille cubique. Compacité de l’opération : 0 %, plumes partout. 🪶');
  f('es1-soleil', 'Rayonnement solaire et bilan radiatif terrestre',
    ['L’énergie du Soleil vient de la fusion de l’hydrogène en hélium ; la masse perdue devient énergie : E = mc².', 'Loi de Wien : λmax × T ≈ 2,9 × 10⁻³ m·K ; Soleil : λmax ≈ 500 nm, T ≈ 5 800 K ; une étoile bleue est plus chaude qu’une rouge.', 'Puissance solaire moyenne reçue au sommet de l’atmosphère : environ 340 W/m² (1 360 W/m² ÷ 4).', 'Albédo : part réfléchie (Terre ≈ 0,3) ; la Terre absorbe environ 70 % puis rayonne dans l’infrarouge.', 'Effet de serre : vapeur d’eau, CO₂, méthane absorbent l’infrarouge terrestre et en renvoient une partie vers le sol (+15 °C au lieu de −18 °C).'],
    'Une étoile a son maximum d’émission à 300 nm. Quelle est sa température de surface ?',
    ['Formule : T = 2,9 × 10⁻³ / λmax.', 'Conversion : 300 nm = 300 × 10⁻⁹ m = 3 × 10⁻⁷ m.', 'Calcul : T = 2,9 × 10⁻³ / 3 × 10⁻⁷ ≈ 9 700 K.', 'Conclusion : plus chaude que le Soleil, elle apparaît blanc-bleu.'], CALC,
    ['Croire que les saisons viennent de la distance Terre-Soleil.', 'Oublier le facteur 4 entre 1 360 et 340 W/m².', 'Confondre effet de serre et trou dans la couche d’ozone.'],
    'Plumo a voulu calculer son albédo. Plumes blanches au soleil : il s’est déclaré « réfléchi ». ☀️');
  f('es1-photo-corps', 'Photosynthèse et bilan thermique du corps humain',
    ['Photosynthèse : 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂, grâce à l’énergie lumineuse captée par la chlorophylle (le dioxygène vient de l’eau).', 'Rendement à l’échelle d’un champ : environ 1 % ; l’énergie est stockée sous forme chimique (et, à l’échelle géologique, dans les combustibles fossiles).', 'La respiration cellulaire oxyde les nutriments et libère de l’énergie, du CO₂ et de l’eau.', 'Un adulte au repos dégage environ 100 W ; il échange de la chaleur par conduction, convection, rayonnement et évaporation.', 'Bilan : apports > dépenses → stockage (graisses) ; 1 kcal ≈ 4,18 kJ.'],
    'Une boisson apporte 200 kcal. Combien de temps de marche (300 W) faut-il pour dépenser cette énergie ?',
    ['Conversion : 200 kcal × 4,18 = 836 kJ = 836 000 J.', 'Formule : t = E / P.', 'Calcul : t = 836 000 / 300 ≈ 2 790 s.', 'Résultat : environ 46 minutes de marche.'], CALC,
    ['Croire que le dioxygène vient du CO₂.', 'Confondre puissance (W) et énergie (J).', 'Oublier de convertir les kilocalories en joules.'],
    'Plumo a tenté la photosynthèse au soleil. Rendement mesuré : un pisolino, zéro glucose. ☀️');
  f('es1-forme-age', 'La forme et l’âge de la Terre',
    ['Ératosthène (vers 240 av. J.-C.) mesure un angle de 7,2° entre deux villes sur un même méridien et en déduit la circonférence par proportionnalité.', 'Repérage : latitude (par rapport à l’équateur) et longitude (par rapport au méridien de Greenwich) ; plus court chemin sur une sphère : un arc de grand cercle, L = R × α (en radians).', 'Rayon moyen ≈ 6 400 km ; circonférence ≈ 40 000 km ; la Terre est légèrement aplatie aux pôles.', 'Âge de la Terre : de Buffon (75 000 ans) et Kelvin (quelques dizaines de millions d’années) à la radiochronologie : 4,56 milliards d’années.', 'Datation relative (superposition, recoupement) et datation absolue (isotopes radioactifs).'],
    'Deux villes sur le même méridien sont séparées par un angle de 9°. La circonférence vaut 40 000 km. Quelle distance les sépare ?',
    ['9° représente 9/360 = 1/40 du tour.', 'Distance = 40 000 / 40.', 'Distance = 1 000 km.', 'Vérification : 1 000 × 360 / 9 = 40 000 km.'], CALC,
    ['Mesurer un angle en degrés dans L = R × α sans le convertir en radians.', 'Croire que l’âge de la Terre a été connu d’emblée.', 'Confondre âge de la Terre (4,56 Ga) et âge de l’Univers (13,8 Ga).'],
    'Plumo a voulu mesurer la Terre comme Ératosthène. Il a mesuré son ombre… à midi, sous un parasol. 🌞');
  f('es1-univers', 'La Terre dans l’Univers',
    ['Géocentrisme (Ptolémée) puis héliocentrisme (Copernic, 1543) ; Galilée observe les satellites de Jupiter et les phases de Vénus (1610).', 'Lois de Kepler : orbites elliptiques, vitesse plus grande près du Soleil ; Newton unifie chute des corps et mouvement des planètes (1687).', 'Rotation de la Terre : jours et nuits ; révolution (≈ 365,25 jours) et inclinaison de l’axe (≈ 23,4°) : saisons.', 'Distances : Terre-Lune ≈ 384 000 km ; Terre-Soleil ≈ 150 millions de km (8 min de lumière) ; année-lumière ≈ 9 500 milliards de km.', 'La Terre est singulière : eau liquide en surface, atmosphère, vie ; des milliers d’exoplanètes sont connues depuis 1995.'],
    'Pourquoi fait-il chaud en été dans l’hémisphère nord alors que la Terre est plus loin du Soleil ?',
    ['Constater : la Terre est au plus près du Soleil début janvier.', 'Identifier la vraie cause : l’axe est incliné vers le Soleil en été boréal.', 'Conséquences : Soleil plus haut, rayons moins obliques, journées plus longues.', 'Conclusion : les saisons viennent de l’inclinaison de l’axe, pas de la distance.'],
    ['Citer un argument d’observation pour chaque modèle.', 'Distinguer rotation (sur soi) et révolution (autour du Soleil).', 'Donner les ordres de grandeur avec leurs unités.'],
    ['Attribuer les saisons à la distance au Soleil.', 'Croire que Copernic a été immédiatement accepté.', 'Confondre année-lumière (distance) et année (durée).'],
    'Plumo a défendu le « plumocentrisme » : tout tourne autour de lui. Le jury l’a classé dans les modèles réfutés. 🦉');
  f('es1-son', 'Le son et l’audition',
    ['Un son est une onde mécanique : il a besoin d’un milieu (≈ 340 m/s dans l’air, ≈ 1 500 m/s dans l’eau) et ne passe pas dans le vide.', 'Fréquence f = 1 / T (Hz) : elle fixe la hauteur ; l’humain entend de 20 Hz à 20 kHz ; infrasons en dessous, ultrasons au-dessus.', 'Timbre : forme du signal, fondamental et harmoniques (fₙ = n × f₁).', 'Niveau sonore en dB (échelle logarithmique) : +10 dB = intensité × 10 ; deux sources identiques = +3 dB ; danger dès 85 dB prolongés.', 'Oreille : tympan, osselets, cochlée ; les cellules ciliées détruites ne repoussent pas.'],
    'Un son a une période de 2,5 ms. Est-il audible ? Quelle est la fréquence de son 2e harmonique ?',
    ['Calculer f = 1 / T = 1 / 0,0025 = 400 Hz.', 'Comparer : 400 Hz est entre 20 Hz et 20 kHz, donc audible.', 'Calculer f₂ = 2 × 400 = 800 Hz.', 'Conclusion : son audible, 2e harmonique à 800 Hz.'], CALC,
    ['Additionner des décibels (70 + 70 ≠ 140 dB).', 'Confondre hauteur (fréquence) et intensité (amplitude).', 'Oublier de convertir les millisecondes en secondes.'],
    'Plumo a monté le son à 120 dB pour mieux entendre. Résultat : il n’entend plus le prof qui lui dit de baisser. 🔇');
  f('es1-musique-num', 'Gammes musicales et numérisation du son',
    ['Intervalles et rapports de fréquences : octave 2, quinte 3/2, quarte 4/3.', 'Gamme de Pythagore : quintes successives ramenées dans l’octave ; 12 quintes ≠ 7 octaves ((3/2)¹² ≈ 129,7 ≠ 128) : comma pythagoricien.', 'Gamme tempérée : 12 demi-tons égaux de rapport 2^(1/12) ≈ 1,059 ; toutes les tonalités sont jouables.', 'Numériser : échantillonner (fe > 2 fmax, 44,1 kHz pour le CD) puis quantifier (n bits → 2ⁿ niveaux, 16 bits → 65 536).', 'Taille d’un fichier = fe × n × nombre de voies × durée ; compression avec perte (MP3) ou sans perte (FLAC).'],
    'Quelle est la taille de 3 minutes de son mono échantillonné à 44,1 kHz sur 16 bits ?',
    ['Durée : 3 min = 180 s.', 'Bits : 44 100 × 16 × 1 × 180 = 127 008 000 bits.', 'Octets : 127 008 000 / 8 = 15 876 000 octets.', 'Résultat : environ 15,9 Mo.'], CALC,
    ['Confondre fréquence d’échantillonnage et fréquence du son.', 'Oublier le facteur 2 pour la stéréo.', 'Croire que la gamme tempérée a des quintes parfaitement pures.'],
    'Plumo a chanté une gamme tempérée. Le diapason a demandé un temps de repos. 🎵');
  // ── Terminale (js/mat-ens-sci-tle.js) ──
  f('est-atmosphere', 'L’atmosphère terrestre, la vie et le cycle du carbone',
    ['Atmosphère actuelle : environ 78 % de diazote, 21 % de dioxygène, 1 % d’argon, 0,04 % de CO₂ (plus de 420 ppm, contre 280 ppm avant l’ère industrielle).', 'Atmosphère primitive issue du dégazage : CO₂ et vapeur d’eau, sans dioxygène ; la vapeur s’est condensée en océans.', 'Le dioxygène vient de la photosynthèse des cyanobactéries (stromatolithes) ; indices : fer rubané puis paléosols rouges. L’ozone (O₃) filtre les UV.', 'Réservoirs de carbone : roches (le plus grand), océans, sols, biomasse, atmosphère ; cycle court (années) et cycle long (millions d’années).', 'Combustibles fossiles : carbone stocké pendant des millions d’années, relâché en quelques siècles ; environ la moitié des émissions est absorbée par océans et végétation.'],
    'Retracer l’histoire du dioxygène atmosphérique à l’aide de trois indices.',
    ['Stromatolithes (≈ 3,5 Ga) : présence ancienne de photosynthèse.', 'Fer rubané (BIF) : le dioxygène réagit d’abord avec le fer dissous des océans.', 'Paléosols rouges (≈ 2,2 Ga) : le dioxygène s’accumule dans l’atmosphère et oxyde les sols.', 'Conclusion : une atmosphère oxydante s’installe progressivement grâce au vivant.'],
    ['Relier chaque indice géologique à une étape.', 'Donner des ordres de grandeur de temps (en milliards d’années).', 'Distinguer réservoirs, flux et durée du cycle.'],
    ['Croire que l’atmosphère a toujours eu sa composition actuelle.', 'Confondre couche d’ozone et effet de serre.', 'Oublier que les roches sont le plus grand réservoir de carbone.'],
    'Plumo a voulu reconstituer l’atmosphère primitive dans sa chambre. Sa mère a ouvert la fenêtre. 🌬️');
  f('est-climat', 'Le système climatique et le climat du futur',
    ['Météo : quelques jours ; climat : moyennes sur au moins 30 ans.', 'Réchauffement d’environ 1,1 °C sur 2011-2020 par rapport à 1850-1900 (GIEC) ; influence humaine « sans équivoque ».', 'Rétroactions positives (vapeur d’eau, albédo des glaces) et négatives ; l’océan a absorbé plus de 90 % de l’excès de chaleur.', 'Montée des mers par dilatation de l’eau et fonte des glaces continentales ; la banquise qui fond ne fait presque pas monter la mer.', 'Scénarios du GIEC : de +1,4 °C à plus de +4 °C en 2100 ; accord de Paris : nettement sous +2 °C, viser +1,5 °C ; atténuation et adaptation.'],
    'Expliquer pourquoi la fonte de la neige arctique accélère le réchauffement.',
    ['La neige et la glace ont un albédo élevé (elles réfléchissent beaucoup).', 'Quand elles fondent, le sol ou l’océan plus sombres apparaissent.', 'L’albédo baisse : la surface absorbe plus d’énergie solaire.', 'La température monte et la fonte s’accélère : c’est une rétroaction positive.'],
    ['Distinguer causes, mécanismes et conséquences.', 'Toujours préciser l’échelle de temps (météo ou climat).', 'Citer des mesures (température, CO₂, niveau des mers).'],
    ['Confondre météo et climat.', 'Croire que « rétroaction positive » est une bonne nouvelle.', 'Attribuer la hausse des mers à la fonte de la banquise.'],
    'Plumo a promis de réduire ses émissions. Il a arrêté de chanter faux : c’est déjà ça pour l’atmosphère. 🎵');
  f('est-energie-choix', 'Énergie, choix de développement et impacts',
    ['Environ 80 % de l’énergie primaire mondiale vient encore des fossiles ; en France, l’électricité est surtout nucléaire (65 à 70 %).', 'Renouvelables : solaire, éolien, hydraulique, biomasse, géothermie ; le solaire et l’éolien sont intermittents, d’où stockage (STEP, batteries) et réseaux.', 'Sobriété (réduire les besoins) et efficacité (même service avec moins d’énergie) ; énergie grise et analyse du cycle de vie.', 'Empreinte carbone moyenne d’un Français : environ 9 t éq. CO₂ par an ; objectif vers 2 t en 2050 ; les transports sont le premier secteur émetteur.', 'Chaque source a des impacts : déchets radioactifs, barrages, métaux critiques ; les choix énergétiques sont des choix de société (développement durable).'],
    'Comparer deux trajets Paris-Marseille : train (≈ 2 g CO₂/km/passager) et voiture seule (≈ 200 g CO₂/km) sur 775 km.',
    ['Train : 775 × 2 = 1 550 g, soit environ 1,6 kg de CO₂.', 'Voiture : 775 × 200 = 155 000 g, soit 155 kg de CO₂.', 'Rapport : 155 / 1,55 = 100.', 'Conclusion : ici, la voiture seule émet environ 100 fois plus que le train.'],
    ['Comparer des solutions avec le même service rendu.', 'Prendre en compte tout le cycle de vie.', 'Présenter avantages et limites de chaque solution.'],
    ['Croire qu’une énergie renouvelable n’a aucun impact.', 'Confondre sobriété et efficacité.', 'Oublier l’énergie grise des objets.'],
    'Plumo a calculé son empreinte carbone : très légère. Il voyage en vol plané. 🪶');
  f('est-electricite', 'Deux siècles d’électricité : production, transport, rendements',
    ['Induction (Faraday, 1831) : un aimant qui tourne près d’une bobine crée une tension ; c’est le principe de l’alternateur (centrales, éoliennes, barrages).', 'Photovoltaïque : la lumière libère des électrons dans un semi-conducteur ; rendement des panneaux ≈ 20 %.', 'Effet Joule : P = R × I² ; on transporte sous très haute tension pour réduire l’intensité et les pertes ; le transformateur change la tension alternative.', 'Rendement η = énergie utile / énergie reçue < 1 ; diagramme de Sankey ; centrale thermique ≈ 35 %, moteur électrique ≈ 90 %.', 'Énergie électrique : E = P × t (en kWh, 1 kWh = 3,6 × 10⁶ J) ; réseau européen à 50 Hz ; production = consommation à chaque instant.'],
    'Un panneau de 2 m² reçoit 800 W/m². Son rendement est de 18 %. Quelle énergie produit-il en 5 heures ?',
    ['Puissance reçue : 800 × 2 = 1 600 W.', 'Puissance électrique : 0,18 × 1 600 = 288 W.', 'Énergie : 288 W × 5 h = 1 440 Wh.', 'Résultat : 1,44 kWh.'], CALC,
    ['Confondre puissance (kW) et énergie (kWh).', 'Oublier que les pertes dépendent de I².', 'Écrire un rendement supérieur à 100 %.'],
    'Plumo a voulu brancher son nid sur le réseau à très haute tension. Le nid a eu une coupe de plumes express. ⚡');
  f('est-biodiversite', 'Biodiversité et évolution',
    ['Biodiversité : écosystèmes, espèces, gènes ; environ 2 millions d’espèces décrites ; estimation d’une population par capture-marquage-recapture : N ≈ M × C / R.', 'Hardy-Weinberg : dans une grande population idéale, p + q = 1 et les fréquences génotypiques sont p², 2pq, q².', 'Forces évolutives : mutations, sélection naturelle, dérive génétique (forte dans les petites populations), migrations ; spéciation par isolement.', 'L’évolution, grille de lecture : résistance aux antibiotiques, vaccins de la grippe, ravageurs, imperfections anatomiques.', 'Érosion de la biodiversité : destruction des habitats d’abord, puis surexploitation, climat, pollutions, espèces envahissantes ; services écosystémiques (pollinisation…).'],
    'Dans une population, 16 % des individus sont aa. Quelle est la fréquence des hétérozygotes, si Hardy-Weinberg s’applique ?',
    ['q² = 0,16, donc q = 0,4.', 'p = 1 − 0,4 = 0,6.', '2pq = 2 × 0,6 × 0,4 = 0,48.', 'Résultat : 48 % d’hétérozygotes.'], CALC,
    ['Confondre fréquence d’un allèle (p) et d’un génotype (p²).', 'Croire que l’évolution a un but.', 'Penser que les bactéries « décident » de résister.'],
    'Plumo a tenté une capture-marquage-recapture sur les pigeons du square. Ils l’ont tous marqué en premier. 🐦');
  f('est-humain', 'L’évolution humaine',
    ['L’humain est un primate ; ses plus proches parents actuels sont le chimpanzé et le bonobo (ancêtre commun il y a environ 7 millions d’années) : cousins, pas ancêtres.', 'Bipédie : trou occipital avancé, bassin large et court ; Lucy, australopithèque d’environ 3,2 millions d’années.', 'Genre Homo depuis environ 2,5 à 3 millions d’années ; Homo sapiens apparaît en Afrique (Jebel Irhoud, ≈ 300 000 ans) puis en sort (≈ 70 000 à 60 000 ans).', 'Plusieurs espèces humaines ont coexisté (Néandertaliens, Dénisoviens) ; 1 à 2 % d’ADN néandertalien chez les non-Africains : un buisson, pas une échelle.', 'Les « races humaines » n’ont pas de fondement biologique ; l’évolution continue (persistance de la lactase).'],
    'Comparer un crâne de chimpanzé et un crâne d’Homo sapiens pour la bipédie.',
    ['Repérer le trou occipital : en arrière chez le chimpanzé, sous le crâne chez Homo sapiens.', 'Interpréter : sous le crâne, la tête est en équilibre au-dessus de la colonne.', 'Conclure : position compatible avec une locomotion bipède.', 'Compléter par d’autres indices : bassin, fémur, pied.'],
    ['Utiliser un caractère dérivé partagé pour établir une parenté.', 'Raisonner en ancêtres communs, pas en descendance directe.', 'Situer les espèces sur une frise chronologique.'],
    ['Dire que l’humain descend du chimpanzé.', 'Représenter l’évolution comme une échelle de progrès.', 'Croire que l’évolution humaine est terminée.'],
    'Plumo a revendiqué un ancêtre commun avec l’humain. Le jury a confirmé : il y a bien longtemps, dans les reptiles. 🦕');
  f('est-demo-ia', 'Modèles démographiques et intelligence artificielle',
    ['Modèle linéaire (suite arithmétique : on ajoute r) et exponentiel (suite géométrique : on multiplie par q) ; Malthus (1798) ; modèle logistique de Verhulst avec une capacité limite.', 'Population mondiale ≈ 8,2 milliards en 2025 ; transition démographique ; renouvellement ≈ 2,1 enfants par femme (France ≈ 1,6 en 2024).', 'IA : programmes qui réalisent des tâches « intelligentes » ; apprentissage automatique à partir de données ; neurones artificiels empilés en réseaux.', 'Évaluer sur des données de test ; risques : biais des données, erreurs affirmées avec assurance, consommation d’énergie ; encadrement (AI Act européen, 2024).', 'Repères : test de Turing (1950), conférence de Dartmouth (1956), Deep Blue (1997), AlphaGo (2016).'],
    'Une ville de 50 000 habitants croît de 2 % par an. Combien d’habitants après 3 ans ?',
    ['Modèle exponentiel : on multiplie par 1,02 chaque année.', 'Calcul : 50 000 × 1,02³.', '1,02³ ≈ 1,0612.', 'Résultat : environ 53 060 habitants.'], CALC,
    ['Ajouter 2 % de la population initiale chaque année (modèle linéaire) au lieu de multiplier.', 'Croire qu’un modèle est une prévision certaine.', 'Faire confiance à une IA sans vérifier ses sources.'],
    'Plumo a demandé à une IA d’écrire sa biographie. Elle lui a inventé un prix Nobel. Il a gardé la page. 🏅');

  // v13.68 : fiches des cinq sous-thèmes de terminale ajoutés (js/mat-ens-sci-tle-plus.js).
  f('est-atouts-elec', 'Les atouts de l’électricité',
    ['L’électricité est un vecteur d’énergie : elle se transporte bien et se convertit facilement en lumière, chaleur ou mouvement.', 'Production : induction électromagnétique (alternateur, Faraday 1831), effet photovoltaïque (semi-conducteurs), effet piézoélectrique.', 'Conversions : moteur (électrique → mécanique), pile (chimique → électrique), lampe, pompe à chaleur.', 'Rendement η = énergie utile / énergie reçue ; une chaîne énergétique montre les conversions et les pertes.', 'Limite majeure : le stockage (batteries, stations de pompage, hydrogène, volants d’inertie).'],
    'Un panneau solaire de 1,5 m² reçoit 1 000 W/m² ; son rendement est de 20 %. Puissance électrique fournie ?',
    ['Puissance lumineuse reçue : 1 000 × 1,5 = 1 500 W.', 'Puissance électrique : 0,20 × 1 500 = 300 W.', 'Le reste, 1 200 W, est surtout perdu sous forme de chaleur ou réfléchi.', 'En 5 h de plein soleil : 300 × 5 = 1 500 Wh, soit 1,5 kWh.'],
    ['Dessiner la chaîne énergétique avant de calculer.', 'Écrire le rendement comme un rapport entre énergies ou puissances de même unité.', 'Distinguer source primaire et vecteur.'],
    ['Dire que l’électricité est une source d’énergie.', 'Oublier les pertes à chaque conversion.', 'Croire que l’électricité se stocke aussi facilement que le carburant.'],
    'Plumo a voulu stocker l’électricité dans un bocal. Le bocal est resté vide, mais très bien rangé. ⚡');

  f('est-transport-elec', 'Optimiser le transport de l’électricité',
    ['Un réseau se modélise par un graphe : sommets (sources, nœuds, consommateurs) et arêtes (lignes), éventuellement pondérées.', 'Loi des nœuds : la somme des intensités entrantes égale la somme des intensités sortantes.', 'Pertes par effet Joule dans une ligne : P = R × I² ; à puissance égale, une tension plus élevée diminue I et les pertes.', 'Les transformateurs élèvent la tension (400 kV) pour le transport puis l’abaissent (230 V) pour les foyers.', 'Optimiser, c’est choisir la répartition des intensités qui minimise les pertes en satisfaisant la demande.'],
    'Deux lignes alimentent une ville qui demande 100 A. Ligne 1 : R₁ = 2 Ω ; ligne 2 : R₂ = 3 Ω. Répartition 60 A / 40 A ou 40 A / 60 A ?',
    ['Cas 1 : pertes = 2 × 60² + 3 × 40² = 7 200 + 4 800 = 12 000 W.', 'Cas 2 : pertes = 2 × 40² + 3 × 60² = 3 200 + 10 800 = 14 000 W.', 'La première répartition est meilleure : plus d’intensité dans la ligne la moins résistante.', 'Dans les deux cas, la loi des nœuds est respectée : 60 + 40 = 100 A.'],
    ['Écrire la loi des nœuds pour chaque sommet.', 'Calculer les pertes de chaque ligne avant de les additionner.', 'Comparer plusieurs répartitions ou utiliser un tableur.'],
    ['Oublier le carré de l’intensité.', 'Confondre tension de transport et tension domestique.', 'Ne pas vérifier que toute la demande est satisfaite.'],
    'Plumo a voulu transporter l’électricité dans une brouette. Le réseau RTE a poliment décliné sa candidature. 🗼');

  f('est-choix-societes', 'Choix énergétiques et impacts sur les sociétés',
    ['Le mix électrique est la répartition de la production entre les sources ; en France, le nucléaire en fournit environ deux tiers.', 'Chaque source a ses atouts et ses limites : émissions, intermittence, déchets, risques, paysages, coûts, ressources minérales.', 'Facteur de charge : énergie réellement produite / énergie produite à pleine puissance toute l’année.', 'Enjeux sociaux : dépendance énergétique, précarité énergétique, emplois, acceptabilité, débat public.', 'Leviers : sobriété, efficacité, diversification du mix, sources bas carbone ; objectif de l’accord de Paris (2015).'],
    'Une éolienne de 3 MW a un facteur de charge de 25 %. Quelle énergie produit-elle en un an (8 760 h) ?',
    ['Énergie à pleine puissance : 3 MW × 8 760 h = 26 280 MWh.', 'Énergie réelle : 0,25 × 26 280 = 6 570 MWh.', 'Soit environ 6,6 GWh par an.', 'Une installation pilotable a souvent un facteur de charge bien plus élevé.'],
    ['Comparer les sources avec plusieurs critères à la fois.', 'Utiliser des ordres de grandeur sourcés.', 'Distinguer énergie primaire, énergie finale et électricité.'],
    ['Juger une source sur un seul critère.', 'Confondre puissance installée et énergie produite.', 'Oublier les impacts sociaux et territoriaux.'],
    'Plumo a fait son mix énergétique : un peu de soleil, un peu de vent, et beaucoup de goûter. Le goûter reste sa source la plus pilotable. 🍪');

  f('est-grille-evolution', 'L’évolution comme grille de lecture du monde',
    ['Sélection artificielle : l’être humain choisit les reproducteurs (chien issu du loup, choux issus du chou sauvage).', 'Sélection naturelle à l’œuvre aujourd’hui : résistance aux antibiotiques, aux insecticides, variants de virus.', 'Les « imperfections » (nerf laryngé de la girafe, tache aveugle, accouchement difficile) s’expliquent par l’histoire évolutive et des compromis.', 'Coévolution et course aux armements entre espèces en interaction (fleurs et pollinisateurs, hôtes et parasites).', 'L’évolution éclaire la médecine, l’agriculture et la conservation : diversité génétique, usage raisonné des traitements.'],
    'Un champ est traité chaque année avec le même insecticide. Au début, 1 insecte sur 1 000 est résistant. Pourquoi la proportion augmente-t-elle ?',
    ['La mutation de résistance existait avant le traitement, par hasard.', 'L’insecticide élimine surtout les insectes sensibles.', 'Les résistants survivent et se reproduisent davantage : leur proportion augmente à chaque génération.', 'Changer de méthodes de lutte ralentit cette sélection.'],
    ['Partir d’une variation héréditaire préexistante.', 'Identifier le facteur de sélection.', 'Raisonner sur plusieurs générations et en proportions.'],
    ['Croire qu’un être vivant mute pour s’adapter volontairement.', 'Penser que l’évolution produit des organismes parfaits.', 'Confondre sélection naturelle et sélection artificielle.'],
    'Plumo a essayé de sélectionner des plumes dorées. Après trois générations, il a surtout obtenu des pigeons très fiers. 🕊️');

  f('est-ia', 'L’intelligence artificielle',
    ['L’apprentissage automatique ajuste un modèle à partir de données plutôt que de programmer chaque règle à la main.', 'Apprentissage supervisé (données étiquetées), non supervisé, par renforcement (récompenses).', 'On entraîne sur un jeu d’entraînement et on évalue sur un jeu de test ; le surapprentissage empêche de bien généraliser.', 'Réseaux de neurones profonds : couches de neurones artificiels calculant des sommes pondérées.', 'Enjeux : biais des données, erreurs et « hallucinations », consommation d’énergie, données personnelles (RGPD), règlement européen sur l’IA (2024).'],
    'Une IA classe 200 images de test : 170 bonnes réponses. Sur les 100 images de chats, 95 sont reconnues. Interpréter.',
    ['Taux de réussite global : 170 / 200 = 85 %.', 'Chats reconnus : 95 / 100 = 95 %.', 'Autres images : 170 − 95 = 75 bonnes réponses sur 100, soit 75 %.', 'L’IA est moins fiable pour les autres images : il faut peut-être plus de données de ce type.'],
    ['Toujours évaluer sur des données que le modèle n’a pas vues.', 'Analyser les erreurs par catégorie, pas seulement le taux global.', 'Vérifier l’origine et la qualité des données.'],
    ['Croire qu’une IA comprend le monde comme un humain.', 'Tester une IA sur ses données d’entraînement.', 'Faire confiance à une réponse générée sans la vérifier.'],
    'Plumo a entraîné une IA à reconnaître les perroquets. Elle répond « perroquet » à tout. Taux de réussite parfait… à la volière. 🦜');
  // v13.71 : fiches des cinq sous-thèmes de 1re ajoutés (js/mat-ens-sci-1re-plus.js).
  f('es1-cellule', 'Une structure complexe : la cellule vivante',
    ['Théorie cellulaire : tout être vivant est fait de cellules, et toute cellule provient d’une autre cellule (Schleiden, Schwann, Virchow).', 'Toutes les cellules ont une membrane, un cytoplasme et de l’ADN ; les eucaryotes ont un noyau et des organites (mitochondries, chloroplastes chez les végétaux).', 'Les molécules du vivant sont organiques, bâties sur le carbone : glucides, lipides, protéines, acides nucléiques ; l’eau fait environ 70 % de la masse.', 'Échelles : molécule (nm), bactérie (quelques µm), cellule animale (10 à 100 µm), organisme.', 'Le rapport surface/volume d’une sphère vaut 3/r : les petites cellules échangent mieux avec leur milieu.'],
    'Une cellule sphérique de rayon 10 µm grossit jusqu’à un rayon de 20 µm. Comment évolue son rapport surface/volume ?',
    ['Pour une sphère, S/V = 3/r.', 'Avant : 3 ÷ 10 = 0,3 µm⁻¹.', 'Après : 3 ÷ 20 = 0,15 µm⁻¹.', 'Le rapport est divisé par deux : la cellule a moins de surface d’échange pour chaque µm³ à nourrir.'],
    ['Convertir toutes les longueurs dans la même unité avant de calculer.', 'Placer chaque structure sur une échelle de tailles.', 'Relier chaque organite à sa fonction.'],
    ['Confondre cellule et molécule.', 'Croire qu’un virus est une cellule.', 'Oublier que les végétaux ont aussi des mitochondries.'],
    'Plumo a cherché le noyau de sa cellule de téléphone. Il n’a trouvé qu’une batterie. 🔋');

  f('es1-bilan-radiatif', 'Le bilan radiatif terrestre',
    ['La Terre reçoit en moyenne 1 360 ÷ 4 ≈ 340 W/m² du Soleil au sommet de l’atmosphère.', 'L’albédo est la part de lumière réfléchie : environ 0,3 pour la Terre, 0,9 pour la neige fraîche, 0,06 pour l’océan.', 'La surface absorbe surtout le visible et émet de l’infrarouge ; les gaz à effet de serre (vapeur d’eau, CO₂, méthane) en absorbent une partie et en renvoient vers le sol.', 'Sans effet de serre, la température moyenne serait d’environ −18 °C au lieu de 15 °C.', 'Rétroactions : la fonte des glaces diminue l’albédo et amplifie le réchauffement ; les nuages ont un effet double.'],
    'Une région reçoit 340 W/m². Couverte de neige (albédo 0,8), puis de prairie (albédo 0,2) : quelle puissance absorbe-t-elle dans chaque cas ?',
    ['Puissance absorbée = (1 − albédo) × puissance reçue.', 'Neige : 0,2 × 340 = 68 W/m².', 'Prairie : 0,8 × 340 = 272 W/m².', 'Quand la neige fond, la surface absorbe quatre fois plus : c’est une rétroaction positive.'],
    ['Distinguer puissance reçue, réfléchie et absorbée.', 'Vérifier que la somme réfléchie + absorbée redonne la puissance reçue.', 'Raisonner en équilibre : absorbé = émis.'],
    ['Confondre albédo et effet de serre.', 'Croire que l’effet de serre est seulement dû à l’activité humaine.', 'Oublier de diviser la constante solaire par 4.'],
    'Plumo a peint son perchoir en blanc pour l’été. Il a un peu ébloui les pigeons, mais il a eu frais. 🪞');

  f('es1-photosynthese', 'La photosynthèse, une conversion biologique de l’énergie solaire',
    ['Dans les chloroplastes, la chlorophylle capte surtout le bleu et le rouge : 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.', 'Le CO₂ entre par les stomates ; le dioxygène libéré vient de l’eau (expérience de Ruben et Kamen).', 'Le glucose est stocké sous forme d’amidon (révélé par l’eau iodée) ou sert à fabriquer cellulose et autres molécules.', 'Le rendement est faible (environ 1 % à l’échelle d’un champ), mais la production primaire nourrit toutes les chaînes alimentaires.', 'Charbon, pétrole et gaz sont de l’énergie solaire fossile ; la biomasse est de l’énergie solaire récente.'],
    'Un champ de 1 ha (10 000 m²) reçoit 1 200 kWh/m² par an. Avec un rendement de 1 %, quelle énergie la culture stocke-t-elle ?',
    ['Énergie reçue : 1 200 × 10 000 = 12 000 000 kWh.', 'Énergie stockée : 1 % de 12 000 000 = 120 000 kWh.', 'Soit 120 MWh par an et par hectare.', 'Le reste est réfléchi, transmis ou dissipé en chaleur.'],
    ['Écrire l’équation bilan et vérifier qu’elle est équilibrée.', 'Suivre l’énergie : lumière → énergie chimique → chaleur.', 'Comparer avec la respiration, réaction inverse.'],
    ['Croire que la masse de la plante vient surtout du sol.', 'Dire que la plante ne respire pas.', 'Penser que le dioxygène vient du CO₂.'],
    'Plumo s’est mis au soleil pour faire la photosynthèse. Il a juste pris des couleurs, et faim. 🌞');

  f('es1-forme-terre', 'La forme de la Terre',
    ['Indices de rotondité : ombre ronde sur la Lune pendant les éclipses, navires qui disparaissent coque d’abord, étoiles qui changent avec la latitude.', 'Ératosthène (vers 240 av. J.-C.) : un angle de 7,2° entre Syène et Alexandrie correspond à 1/50 de la circonférence.', 'Le mètre (1791) vaut 1/10 000 000 du quart de méridien, mesuré par triangulation par Delambre et Méchain.', 'La Terre est légèrement aplatie aux pôles (Newton) ; le GPS et les satellites la mesurent au centimètre près.', 'Sur une sphère, le plus court chemin est un arc de grand cercle ; un degré de latitude vaut environ 111 km.'],
    'Deux villes sur le même méridien ont des latitudes de 48° N et 36° N. Quelle distance les sépare (circonférence 40 000 km) ?',
    ['Écart de latitude : 48 − 36 = 12°.', 'Fraction du tour : 12 ÷ 360 = 1/30.', 'Distance : 40 000 ÷ 30 ≈ 1 333 km.', 'Vérification : 12 × 111 km ≈ 1 332 km.'],
    ['Faire un schéma avec le centre de la Terre et les angles.', 'Utiliser la proportionnalité entre angle et longueur d’arc.', 'Vérifier l’ordre de grandeur avec 111 km par degré.'],
    ['Confondre latitude et longitude.', 'Oublier que les méridiens se rejoignent aux pôles.', 'Croire qu’une droite sur une carte plane est le plus court chemin.'],
    'Plumo a voulu mesurer la Terre avec une règle de 30 cm. Il en est à son troisième jardin. 📏');

  f('es1-entendre', 'Entendre la musique',
    ['Oreille externe (pavillon, conduit), moyenne (tympan, osselets), interne (cochlée) : la vibration devient un message nerveux.', 'Les cellules ciliées de la cochlée sont spécialisées selon la fréquence (aigus à la base, graves au sommet) et ne se renouvellent pas.', 'Le nerf auditif conduit le message au cortex auditif, qui reconnaît hauteur, timbre et mélodie.', 'Niveaux : conversation 60 dB, seuil de risque 85 dB(A) pendant 8 h, concert 100 dB, douleur 120 dB.', 'Au-dessus de 85 dB(A), chaque hausse de 3 dB divise par deux la durée d’exposition sans risque.'],
    'Un baladeur diffuse 97 dB(A). Combien de temps peut-on l’écouter sans risque par jour, si 85 dB(A) est sans risque pendant 8 h ?',
    ['Écart : 97 − 85 = 12 dB, soit quatre fois 3 dB.', 'La durée est divisée par 2 quatre fois : 8 ÷ 16 = 0,5 h.', 'Soit 30 minutes par jour.', 'Baisser le volume de 6 dB permet d’écouter quatre fois plus longtemps.'],
    ['Suivre le trajet du son, de l’air au cerveau.', 'Raisonner sur les décibels par écarts, pas par proportions.', 'Associer chaque danger à un geste de prévention.'],
    ['Croire que la surdité due au bruit se soigne toujours.', 'Additionner directement les décibels.', 'Confondre hauteur (fréquence) et niveau sonore (intensité).'],
    'Plumo a monté le son pour mieux entendre ses propres chansons. Ses voisins aussi, hélas. 🎧');
})();
