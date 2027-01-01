# Ami des mots — historique des versions

Toutes les notes de version, de la plus récente à la plus ancienne.
Avant la v6.44, chaque version avait son propre fichier VERSION-x.y.txt à la racine du projet ; ils sont tous réunis ici, sans modification.

---

## Version 15.99 — ✅ tests GitHub au vert + 4 chapitres de physique-chimie dans les 5 langues

- ✅ Correction du test qui échouait sur GitHub (« tests / paquet (0) », étape « Autres tests ») : tests/paquet.test.js attendait exactement 148 traductions italiennes et portugaises chargées à la demande. Ce nombre n’avait plus bougé depuis la v13.94, alors qu’il y en a aujourd’hui 180 : le test échouait sans que le jeu soit en cause.
  - Le test ne compte plus un nombre écrit en dur : il vérifie que chaque fichier de traduction italien ou portugais présent dans js/ est bien chargé à la demande, une seule fois, et jamais directement par la page.
  - Le nombre exact reste vérifié dans tests/jeu.test.js (v8.7), qui est mis à jour à chaque version.
  - Le test de préparation du dossier _site a maintenant 5 minutes au lieu de 2 : sur une machine lente, il pouvait dépasser la limite.
- 🌍 4 chapitres de physique-chimie de 5e de plus traduits en anglais, espagnol, allemand, italien et portugais (80 questions par langue) : engrenages et transmission du mouvement, coder l’information (binaire), mesurer le temps, réseaux informatiques et Internet. Au total, 64 chapitres de physique-chimie sont disponibles dans les 5 langues.
- ✏️ Deux questions corrigées en français (transmission du mouvement) : les pièges commençaient par « pour … » ou « parce qu’… » alors que la réponse était une phrase ; ils sont maintenant écrits comme elle.
- Traductions faites par l’assistant, à faire relire par des locuteurs natifs avant une diffusion large.
- Test v15.99.
- Résultat : suite complète 877 réussis, 0 échoué ; tests/paquet.test.js 7 réussis, 0 échoué ; autres fichiers de tests réussis.

## Version 15.98 — 🌍 physique-chimie : 8 chapitres de plus dans les 5 langues

- 🌍 8 chapitres de physique-chimie de plus traduits en anglais, espagnol, allemand, italien et portugais (160 questions par langue, 800 en tout) :
  - gravitation universelle, énergie des changements d’état (2nde) ;
  - champs et interactions, statique des fluides, travail et énergie mécanique, ondes mécaniques, lentilles, couleurs et photon (1re) ;
  - les planètes du Système solaire (5e).
- Au total, 60 chapitres de physique-chimie sont disponibles dans les 5 langues.
- ✏️ Corrections en français, là où la forme des pièges trahissait la bonne réponse :
  - « Un pneu gonflé est dur au toucher » : les pièges commençaient par « par … » alors que la réponse est une phrase ; ils sont maintenant écrits comme elle.
  - « Un serveur porte un plateau… pourquoi la force ne travaille-t-elle pas ? » : les propositions commençaient par « quand… » ; elles répondent maintenant toutes au « pourquoi » (« elle est perpendiculaire au déplacement »…).
  - « Une vapeur de sodium… que vivent ses atomes ? » : la réponse était au pluriel et les pièges au singulier ; tout est au pluriel.
  - Accord : « que mesurent ces 10 cm ? » ; piège « la lumière n’entre pas dans son œil » mis sous la même forme que la réponse.
- Traductions faites par l’assistant, à faire relire par des locuteurs natifs avant une diffusion large.
- Test v15.98.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 876 réussis, 0 échoué.

## Version 15.97 — 🌍 physique-chimie : 12 chapitres de plus dans les 5 langues

- 🌍 12 chapitres de physique-chimie de plus traduits en anglais, espagnol, allemand, italien et portugais (240 questions par langue, 1 200 en tout) :
  - sources et conversions d’énergie, mouvements et vitesse, Soleil-Terre-Lune (5e) ;
  - tension et intensité, le son, lumière et couleurs, interactions et forces, signaux et information (4e) ;
  - poids et gravitation, énergie cinétique et sécurité routière, puissance et énergie électriques, loi d’Ohm (3e).
- Au total, 52 chapitres de physique-chimie sont disponibles dans les 5 langues.
- ✏️ Correction en français (loi d’Ohm) : la question « que devient le courant ? » avait la réponse « il double aussi » mais des pièges au féminin (« elle est divisée par deux »…), ce qui trahissait la bonne réponse. La question parle maintenant de « l’intensité du courant » et toutes les propositions sont au féminin.
- Traductions faites par l’assistant, à faire relire par des locuteurs natifs avant une diffusion large.
- Test v15.97.
- Peremption : 0 fait à revoir.
- Résultat : livrée avec la 15.98 ; suite complète 876 réussis, 0 échoué.

## Version 15.96 — 🌍 physique-chimie : 8 chapitres de plus dans les 5 langues

- 🌍 8 chapitres de physique-chimie de plus traduits en anglais, espagnol, allemand, italien et portugais (160 questions par langue, 800 en tout) :
  - dosage par étalonnage (2nde) ; avancement d’une transformation, synthèse organique, dissolution des solides ioniques, miscibilité et extraction, chimie verte et sécurité (1re) ; circuits en série et en dérivation, propagation de la lumière (5e).
- Au total, 40 chapitres de physique-chimie sont disponibles dans les 5 langues.
- ✏️ Correction en français : la question « Dans l’exemple précédent, combien reste-t-il de dioxygène… » renvoyait à des données absentes (les questions sont tirées dans le désordre) et ne collait pas avec la question d’avant. Elle donne maintenant elle-même son équation et ses quantités (2 H₂ + O₂ → 2 H₂O, 4 mol et 3 mol ; il reste 1 mol de dioxygène).
  - Même correction en STI2D (gestion de projet) : la question sur la marge de la suite de tâches C-D redonne maintenant les durées du projet.
- Traductions faites par l’assistant, à faire relire par des locuteurs natifs avant une diffusion large.
- Test v15.96.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 874 réussis, 0 échoué.

## Version 15.95 — 🌍 physique-chimie : 12 chapitres de plus dans les 5 langues, et menu de l’atlas qui se réduit

- 🌍 12 chapitres de physique-chimie de plus traduits en anglais, espagnol, allemand, italien et portugais (240 questions par langue, 1 200 en tout) :
  - énergie des combustions (1re) ; sécurité au laboratoire, eau potable (5e) ; démarche expérimentale, corrosion des métaux (4e) ; synthèse chimique, piles et batteries, polymères et plastiques, concentration et dilution (3e) ; tableau périodique, ions et stabilité, la mole (2nde).
- Au total, 32 chapitres de physique-chimie sont disponibles dans les 5 langues.
- 🫀 Atlas 3D sur téléphone : un bouton « ▴ Réduire » replie le menu du haut en un petit onglet « ☰ Menu de l’atlas ▾ », pour voir l’organe en entier (les boutons de zoom remontent aussi).
  - Le menu se replie aussi tout seul quand on touche la scène 3D ; toucher l’onglet le fait réapparaître.
- Traductions faites par l’assistant, à faire relire par des locuteurs natifs avant une diffusion large.
- Test v15.95.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 873 réussis, 0 échoué.

## Version 15.94 — 🌍 tronc commun traduit : physique-chimie de 2nde et de 1re dans les 5 langues

- 🌍 8 chapitres de plus traduits en anglais, espagnol, allemand, italien et portugais (160 questions par langue, 800 en tout, avec leurs pièges et leurs explications).
  - 2nde : identifier une espèce chimique.
  - 1re : quantité de matière, spectrophotométrie, oxydoréduction, titrages, schémas de Lewis et géométrie, polarité et cohésion, chimie organique.
- Au total, 20 chapitres de physique-chimie sont désormais disponibles dans les 5 langues.
- Fichiers chargés à la demande, vérifiés par outils/verifier-langues-a-la-demande.js (0 différence).
- Traductions faites par l’assistant, à faire relire par des locuteurs natifs avant une diffusion large.
- Test v15.94.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 872 réussis, 0 échoué.

## Version 15.93 — 🌍 tronc commun traduit : physique-chimie de la 5e à la 2nde dans les 5 langues

- 🌍 Début de la mise à niveau des autres langues : 12 chapitres de physique-chimie traduits en anglais, espagnol, allemand, italien et portugais (240 questions par langue, 1 200 en tout, avec leurs pièges et leurs explications).
  - 5e : séparer un mélange, dissolution et solutions, changements d’état, l’air qui nous entoure, masse et volume.
  - 4e : transformations chimiques, combustions, atomes et molécules.
  - 3e : structure de l’atome, ions et tests chimiques.
  - 2nde : réactif limitant et stœchiométrie, synthèse et extraction.
- Dans ces langues, ces chapitres ne sont plus proposés en français : la série sort entièrement dans la langue choisie.
- Fichiers chargés à la demande (seulement pour la langue choisie), vérifiés par outils/verifier-langues-a-la-demande.js (0 différence).
- Traductions faites par l’assistant, à faire relire par des locuteurs natifs avant une diffusion large.
- Test v15.93.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 871 réussis, 0 échoué.

## Version 15.92 — 🎓 master à 50 chapitres et 4 niveaux

- 🎓 Master : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Mathématiques : géométrie différentielle, statistique inférentielle, cryptographie, théorie des graphes.
  - Médecine : pharmacologie, endocrinologie, épidémiologie clinique et médecine fondée sur les preuves, éthique médicale et bioéthique.
  - Droit : droit du numérique et des données, droit de l’environnement et du climat, libertés fondamentales, procédure civile.
  - Physique fondamentale : physique des particules, mécanique des fluides avancée, optique quantique et lasers, plasmas et fusion.
  - Histoire et grandes découvertes : la crise des fondements (Cantor, Hilbert, Gödel, Turing), grandes étapes de l’histoire du droit.
  - Nouveautés et avenir : l’IA dans la recherche, médecine personnalisée et thérapies innovantes.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Contenu éducatif en français (traductions des nouveaux chapitres à faire relire par des locuteurs natifs) ; les contenus médicaux restent éducatifs et ne remplacent pas un avis médical.
- 🧊 Bouton 3D aussi sur les 20 nouveaux chapitres du bâtiment (tableau, chaudière, climatiseur, cycle du froid) et les 20 de l’aérospatial (atelier, système solaire, galerie NASA).
- Fiches « BIM » et « EPS » : titres en toutes lettres.
- Tests v14.29 et v15.38 mis à jour (aérospatial à 50 chapitres, boutons 3D du bâtiment).
- Test v15.92.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 870 réussis, 0 échoué.

## Version 15.91 — ✈️ aérospatial à 50 chapitres et 4 niveaux

- ✈️ Aérospatial : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Voler : avions de ligne, instruments de bord, décoller et atterrir, vol supersonique, le corps humain en vol.
  - Espace : la Lune d’Apollo à Artemis, télescopes spatiaux, exploration des planètes, propulsion spatiale, observation de la Terre.
  - Ingénierie et fabrication : essais en vol, industrie aéronautique et spatiale, moteurs de fusée, souffleries et simulation.
  - Histoire et métiers : grands programmes européens, devenir pilote, agences spatiales du monde.
  - Nouveautés et futur : avion électrique et nouvelles énergies, tourisme spatial, taxis volants.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Contenu éducatif en français (traductions des nouveaux chapitres à faire relire par des locuteurs natifs) ; les âges, seuils et calendriers qui évoluent renvoient aux règles en vigueur.
- Test v15.91.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 870 réussis, 0 échoué.

## Version 15.90 — 🔭 grandes découvertes à 50 chapitres et 4 niveaux

- 🔭 Découvertes : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Mathématiques : histoire des nombres, naissance du calcul infinitésimal, histoire de l’algèbre, naissance des statistiques.
  - Sciences de la matière : thermodynamique, relativité d’Einstein, son et ondes, instruments scientifiques, histoire du vol, cosmologie et Big Bang.
  - Sciences du vivant et de la Terre : découverte des microbes, antibiotiques et résistances, naissance de l’écologie, classification du vivant, paléontologie, imagerie médicale.
  - Numérique : histoire des ordinateurs, internet et le web, des automates aux robots, données et algorithmes.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Contenu éducatif en français (traductions des nouveaux chapitres à faire relire par des locuteurs natifs) ; contenu médical éducatif uniquement.
- Test v15.90.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 870 réussis, 0 échoué.

## Version 15.89 — 🏛️ architecte à 50 chapitres et 4 niveaux

- 🏛️ Architecte : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Études et métiers : études d’architecture, gérer une agence, concours et commande publique.
  - Urbanisme et chantier : économie de la construction, sécurité et prévention sur le chantier, aménagement urbain et mobilités, pathologies du bâtiment.
  - Conception : composition et proportions, équipements publics, maquette et représentation, couleur et matière, architecture intérieure et ergonomie, construire en terre et en pierre.
  - Histoire et grandes découvertes : Moyen Âge, Renaissance et classicisme, XIXe siècle (Haussmann, architecture du fer), Reconstruction et grands ensembles.
  - Nouveautés et avenir : adapter la ville et les bâtiments au climat, habitat de demain, sobriété foncière et zéro artificialisation nette.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Contenu éducatif en français (traductions des nouveaux chapitres à faire relire par des locuteurs natifs) ; les seuils et règles qui évoluent (recours à l’architecte, marchés publics, artificialisation) renvoient aux textes en vigueur.
- Test v15.89.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 870 réussis, 0 échoué.

## Version 15.88 — 🍎 enseignant à 50 chapitres et 4 niveaux

- 🍎 Enseignant : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Études et métiers : préparer un concours d’enseignement, la première année, déontologie de l’enseignant, travailler en équipe et avec les partenaires.
  - Pédagogie : grammaire et orthographe, histoire-géographie et EMC, arts et musique, EPS, motivation, autorité et climat de classe, devoirs et travail personnel, pédagogie de projet et sorties.
  - Histoire et grandes découvertes : psychologie du développement de l’enfant, l’éducation dans l’histoire du monde, grandes recherches en éducation.
  - Nouveautés et avenir : intelligence artificielle à l’école, développement durable, bien-être des élèves, écrans et éducation aux médias, classe dehors.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Contenu éducatif en français (traductions des nouveaux chapitres à faire relire par des locuteurs natifs) ; les règles qui évoluent (concours, réseaux sociaux, téléphones, IA) renvoient aux textes en vigueur.
- Test v15.88.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 870 réussis, 0 échoué.

## Version 15.87 — ⚙️ ingénieur à 50 chapitres et 4 niveaux

- ⚙️ Ingénieur : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Études et métiers : métiers de l’ingénieur, carrière internationale, entrepreneuriat et start-up, management de projet et d’équipe.
  - Sciences de l’ingénieur : statique, cinématique, transmissions de puissance, métrologie, fluidique, algorithmique, optimisation, simulation numérique, matériaux composites, industrie 4.0.
  - Histoire et grandes découvertes : révolution industrielle, grands ouvrages d’art, histoire de l’électricité.
  - Nouveautés et avenir : hydrogène, intelligence artificielle en ingénierie, nucléaire de demain (fission, petits réacteurs, fusion, déchets).
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Contenu éducatif en français (traductions des nouveaux chapitres à faire relire par des locuteurs natifs).
- Test v15.87.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 870 réussis, 0 échoué.

## Version 15.86 — 🏗️ bâtiment à 50 chapitres et 4 niveaux

- 🏗️ Bâtiment : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Électricité : calculs électriques, moteurs, sécurité incendie, batteries et stockage, gestion technique du bâtiment.
  - Chauffage et gaz : hydraulique, combustion, traitement de l’eau, chaufferie, assemblages et soudure.
  - Froid, climatisation et pompes à chaleur : cycle frigorifique, froid commercial, fluides frigorigènes, qualité de l’air, confort d’été.
  - Énergie, sécurité et métiers : audit énergétique, BIM, déchets de chantier, établissements recevant du public, créer son entreprise artisanale.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Contenu éducatif en français (traductions des nouveaux chapitres à faire relire par des locuteurs natifs) ; les règles techniques qui évoluent renvoient aux normes en vigueur.
- Test v15.86.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 870 réussis, 0 échoué.

## Version 15.85 — 👥 RH à 50 chapitres et 4 niveaux

- 👥 Ressources humaines : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Métiers et études : chargé de recrutement, gestionnaire de paie, consultant RH, histoire de la fonction RH, bien candidater.
  - Gestion des ressources humaines : politique de rémunération et épargne salariale, engagement et reconnaissance, calculs RH, RSE, gestion des talents.
  - Droit du travail : hiérarchie des normes et accords collectifs, congés familiaux, licenciement économique, temps partiel et aménagements du temps, droit social européen et international.
  - Santé, égalité et inclusion : accidents du travail et maladies professionnelles, santé au travail, âges de la vie au travail, égalité salariale, ergonomie.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Contenu éducatif en français (traductions des nouveaux chapitres à faire relire par des locuteurs natifs) ; les règles qui changent souvent (âge de départ à la retraite, obligations européennes) renvoient à la législation en vigueur.
- Test v15.85.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 870 réussis, 0 échoué.

## Version 15.84 — 🚗 la voiture de la scène d’infraction, refaite pour de vrai

- 🚗 Carrosserie entièrement refaite : elle est maintenant construite par sections arrondies (bas de caisse, flancs bombés, épaules, dessus galbé) qui s’affinent vers l’avant et l’arrière — fini la caisse carrée. Passages de roue découpés proprement, pare-brise et lunette bombés, pavillon galbé, montants inclinés.
- 🔧 Le moteur loge enfin SOUS la ligne du capot (bloc, couvre-culasse, filtre à air, batterie, vase d’expansion, radiateur) : le capot peut se refermer. Baie moteur avec tablier et joues, béquille visible seulement capot ouvert.
- 🚪 Les quatre portières, le capot et le coffre s’ouvrent et se ferment au toucher, avec une rotation douce sur leurs charnières ; vitres, poignées et rétroviseurs suivent la portière ; doublure intérieure visible porte ouverte. Consigne affichée et traduite en 5 langues.
- Jantes plus lisibles (voile, lèvre et branches), calandre, prises d’air et boucliers sur la face avant.
- La constatation reste identique (10 traces, 100 / 100 possible) : vérifiée dans un vrai navigateur.
- Test v15.84 ; le test v15.70 accepte la nouvelle construction de la carrosserie (nappes par sections au lieu d’un profil extrudé), avec la même exigence : plus de caisse en cube.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 862 réussis, 0 échoué.

## Version 15.83 — 🏦 banque à 50 chapitres et 4 niveaux

- 🏦 Banque : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Le secteur et ses métiers : conseiller bancaire, paysage bancaire, cybersécurité, données et IA, formations et voies d’accès.
  - Les produits : assurance-vie, livrets réglementés, fonds et ETF, PEA et compte-titres, nouveaux moyens de paiement.
  - Règles et économie : politique monétaire et taux directeurs, règles prudentielles, fiscalité de l’épargne, finance et géopolitique, protection du client.
  - Entreprises et calculs : tableau d’amortissement, analyse financière d’une entreprise, capital-investissement, valorisation, intérêts composés.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- 🚀 Mise en ligne OVH : en cas d’échec « Host key verification failed », le robot affiche maintenant les empreintes du serveur et celles du secret pour trouver la cause (rien n’est accepté automatiquement) ; la documentation précise la marche à suivre.
- Contenu éducatif en français (traductions des nouveaux chapitres à faire relire par des locuteurs natifs).
- Test v5.85 fiabilisé : la signature volontairement abîmée l’est maintenant à coup sûr (avant, de temps en temps, elle restait valide par hasard).
- Peremption : 0 fait à revoir.
- Résultat : suite complète 861 réussis, 0 échoué.

## Version 15.82 — 🔬 grand scientifique à 50 chapitres et 4 niveaux

- 🔬 Grand scientifique : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Penser comme un scientifique : modèles et simulations, controverses et consensus, éthique de la recherche.
  - Histoire des sciences : sciences de l’Antiquité au Moyen Âge, grands instruments.
  - Infiniment petit et matière : la lumière, radioactivité et énergie nucléaire, l’eau, chimie verte, polymères et plastiques.
  - Univers et mathématiques : vie et mort des étoiles, exploration spatiale, gravitation de Newton à Einstein, nombres remarquables, géométries et fractales.
  - Vivant et numérique : génétique moderne, origine de la vie, sens et perception, ordinateur quantique, supercalculateurs et données.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Les nouveaux chapitres sont en français pour l’instant (aucune traduction inventée).
- Test v15.82.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 860 réussis, 0 échoué.

## Version 15.81 — 💻 SNT à 50 chapitres et 4 niveaux

- 💻 SNT (seconde) : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Réseaux et Web : réseaux sans fil et mobiles, courrier électronique, droit d’auteur et licences, respect en ligne et cyberharcèlement, voyage d’un paquet et routage, écrans et attention, IA générative.
  - Données et localisation : graphes des réseaux sociaux, données ouvertes, calculs de géolocalisation, cartographie collaborative, fonctions et listes en Python, fichiers CSV, données personnelles et RGPD.
  - Objets et images : traitement d’images, métadonnées, carte micro:bit, maison connectée, véhicule autonome, impression 3D.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Les nouveaux chapitres sont en français pour l’instant (aucune traduction inventée).
- Test v15.81.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 859 réussis, 0 échoué.

## Version 15.80 — 🪨 géologue à 50 chapitres et 4 niveaux

- 🪨 Géologue : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - La Terre solide : cristallographie, sédimentologie, pétrographie au microscope, géochimie et isotopes, géologie structurale.
  - Risques et ressources : géotechnique, pétrole et gaz, géothermie, mines et carrières, stockage géologique (CO2, déchets, énergie).
  - Climat et océans : glaciations, archives du climat (glaces, sédiments, cernes), Anthropocène.
  - Histoire de la Terre : Précambrien, grandes extinctions, supercontinents, histoire des vertébrés.
  - Surface de la Terre : rivières et deltas, déserts et vent, le géologue sur le terrain.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Les nouveaux chapitres sont en français pour l’instant (aucune traduction inventée).
- Test v15.80 ; le test ancien qui comptait 30 chapitres de géologue en attend désormais 50, et le test v10.73 met de côté les chapitres geol50 (en français seul), comme les geol30.
- Peremption : 0 fait à revoir.
- Résultat : suite complète 858 réussis, 0 échoué.

## Version 15.79 — ⚖️ juriste à 50 chapitres et 4 niveaux

- ⚖️ Juriste : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Jurisprudence : interpréter les textes, rédaction juridique, recherche juridique (Légifrance, Judilibre, Eur-Lex, HUDOC), déontologie, grands procès de l’histoire, métiers du droit.
  - Procès et justice : droit pénal général, procédure pénale, exécution des décisions, conseil de prud’hommes, voies de recours.
  - Droit contemporain : conformité (Sapin II, vigilance, RGPD), droit immobilier, droit pénal des affaires, lutte contre les discriminations, legaltech et IA.
  - Économie et fiscalité : droit commercial, fiscalité de l’entreprise, droit des start-up, droit international des affaires.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Les nouveaux chapitres sont en français pour l’instant (aucune traduction inventée).
- Test v15.79 ; peremption : 0 fait à revoir.
- Résultat : suite complète 857 réussis, 0 échoué.

## Version 15.78 — 🌍 géophysicien à 50 chapitres et 4 niveaux

- 🌍 Géophysicien : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Sismologie : failles et cycle sismique, grands séismes de l’histoire, séismes induits par les activités humaines, sismomètres et réseaux.
  - Géodynamique : tectonique des plaques, montagnes et isostasie, géochronologie, points chauds et panaches.
  - Volcanologie et planétologie : types d’éruptions et dangers, volcans de France (Réunion, Antilles, Auvergne, Mayotte), Mars et la Lune, lunes glacées.
  - Climat : physique de l’effet de serre, le GIEC et l’accord de Paris, événements extrêmes, modèles de climat.
  - Eau et océans : circulation océanique et El Niño, acidification, littoral et montée des mers, fonds marins.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Questions en français (frSeul) : noms des chapitres traduits, questions à faire relire par des natifs avant toute traduction.
- Test v15.78 ; le test ancien v9.8 exclut aussi les fiches gph50 en français seul.
- Résultat : suite complète 856 réussis, 0 échoué.

## Version 15.77 — 🧬 généticien à 50 chapitres et 4 niveaux

- 🧬 Généticien : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Génétique moléculaire : des gènes aux protéines, organisation du génome humain, cycle cellulaire et mitose, thérapies et vaccins à ARN.
  - Hérédité : arbres généalogiques, au-delà de Mendel (codominance, épistasie, empreinte parentale), génétique animale, jumeaux et part de l’hérédité.
  - Évolution : ADN ancien et paléogénomique, évo-dévo, évolution des résistances, génétique de la conservation.
  - Génétique médicale : maladies monogéniques, diagnostic prénatal et dépistage néonatal, thérapie génique et cellulaire, maladies complexes et pharmacogénétique.
  - Outils et biotechnologies : organismes modèles, métiers et études, séquençage nouvelle génération, bioinformatique pratique.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Contenu éducatif : il ne remplace pas l’avis d’un professionnel de santé.
- Questions en français (frSeul) : noms des chapitres traduits, questions à faire relire par des natifs avant toute traduction.
- Test v15.77 ; le test ancien v9.8 exclut aussi les fiches gen50 en français seul.
- Résultat : suite complète 854 réussis, 1 échoué (v13.40 : le mot « classement » d’une fiche était pris pour un fait daté à revoir ; reformulé, v13.40, v13.39 et v15.77 repassés : 0 échec).

## Version 15.76 — 🦉 philosophie à 50 chapitres et 4 niveaux

- 🦉 Philosophie : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Philosophes : Moyen Âge (Augustin, Avicenne, Averroès, Maïmonide, Thomas d’Aquin), Renaissance (Montaigne, Machiavel, Érasme, More, Bacon), contemporains (Rawls, Habermas, Levinas, Ricœur, Camus, Sen), femmes philosophes, sagesses d’Asie.
  - Grands domaines : épistémologie, philosophie de l’esprit, philosophie du langage, éthique appliquée, esthétique, métaphysique, liberté politique et démocratie, existentialisme, expériences de pensée.
  - Les épreuves de terminale : vocabulaire philosophique, dissertation experte, explication de texte experte, références à connaître, bons exemples par notion, sujets types.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Citations : formules courtes et célèbres seulement, avec l’auteur et l’œuvre ; aucun texte protégé reproduit.
- Questions en français (frSeul) : noms des chapitres traduits, questions à faire relire par des natifs avant toute traduction.
- Test v15.76 ; le test ancien v6.60 du droit ignore désormais les chapitres en français seul pour la vérification des traductions.
- Résultat : 69 tests ciblés (philosophie, droit v6.60, v15.73 à v15.76) : 0 échec.

## Version 15.75 — 🧠 psychologie à 50 chapitres et 4 niveaux

- 🧠 Psychologie : 20 chapitres de plus (400 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Cerveau et cognition : intelligence, neurosciences cognitives, apprentissage et conditionnement, métacognition, créativité.
  - Grands courants et expériences : psychologie positive, influence et persuasion, cognition sociale, relations, psychologie interculturelle.
  - Développement et méthodes : vieillissement, statistiques avancées, éthique de la recherche et science ouverte, psychométrie.
  - Études et métiers : psychologie du sport, psychologie clinique, psychologue de l’Éducation nationale (dont les troubles dys et les aménagements), psychologie de la santé, neuropsychologie clinique, ergonomie.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres).
- Contenu éducatif : il ne remplace pas l’avis d’un professionnel ; les numéros d’aide cités sont le 15, le 3114 et le 3018.
- Questions en français (frSeul) : noms des chapitres traduits, questions à faire relire par des natifs avant toute traduction.
- Test v15.75.
- Résultat : suite complète sur l’état v15.75 : 852 réussis, 1 échoué (v6.60, ancien test du droit qui exigeait des traductions pour tous les chapitres ; corrigé en v15.76 et repassé).

## Version 15.74 — ⚖️ droit à 50 chapitres et 4 niveaux

- ⚖️ Droit : 17 chapitres de plus (340 questions nouvelles, chacune avec explication, et une fiche de cours par chapitre).
  - Droit public : droit de l’environnement, contentieux administratif, collectivités territoriales.
  - Droit privé et pénal : consommation, propriété intellectuelle, procédure civile, sécurité sociale, entreprises en difficulté, régimes matrimoniaux, droit du numérique (RGPD, plateformes, contrats en ligne), droit bancaire et des assurances.
  - Fondamentaux : philosophie du droit, grands arrêts.
  - Droit européen et international : droit international privé, concurrence et marché intérieur.
  - Préparer le CRFPA : cas pratiques experts en droit des obligations, défis du grand oral.
- 🎚️ « Choisir mon niveau » : 4 paliers faits à la main (13 + 13 + 13 + 11 chapitres), de « Découvrir » à « Expert ».
- 🗂️ Chapitres regroupés par domaine dans la liste.
- Questions en français (frSeul) : noms des chapitres traduits, questions à faire relire par des natifs avant toute traduction.
- ♿ Outils dys : sans profil de joueur (visiteur), « Lecture facile » et la taille du texte marchent aussi ; le réglage est gardé sur l’appareil (défaut vu en vérifiant dans un vrai navigateur).
- Test v15.74.
- Résultat : tests ciblés droit et dys (61 tests, dont v15.74, v15.73 et les anciens tests du droit mis à jour pour les nouveaux chapitres) : 0 échec ; vérification dans Chromium : Lecture facile appliquée sur une page sans profil (police Andika), zoom de la scène 3D par paliers sans erreur.

## Version 15.73 — ♿ dys sur toutes les pages, zoom de 0 à 100 % dans la scène de police scientifique

- ♿ Outils dys sur les 13 pages (appli, espaces 3D, labo de maths, Mots City, espace professeur, mentions légales…) : js/dys.js et css/dys.css.
  - Bouton « Aa » toujours accessible (clavier, lecteur d’écran, Échap pour fermer), panneau traduit en 6 langues.
  - Lecture facile du joueur actif appliquée partout : police Andika, espacements des lettres, des mots et des lignes, pas d’italique, animations coupées, lignes de 70 caractères au plus, cibles d’au moins 44 pixels (dyspraxie) ; réglable aussi depuis les pages hors de l’appli, avec la taille du texte (A, A+, A++).
  - 📏 Règle de lecture : bande qui suit le doigt, la souris ou le clavier et assombrit le reste de l’écran ; mémorisée.
  - 🔊 Lecture à voix haute de la sélection (ou du titre et du premier paragraphe), avec la voix choisie dans l’appli, plus lente en Lecture facile.
  - Dans l’appli, la Lecture facile et la taille restent dans Réglages (pas de double réglage) ; le panneau ajoute la règle et la lecture.
- 🎓 Scène 3D de police scientifique : en Lecture facile, le mode examen garde ses règles mais sans limite de temps (le chrono compte le temps passé).
- 🔍 Zoom de 0 à 100 % dans la scène de police scientifique : barre verticale avec pourcentage, boutons + et − (pas de 5 %), molette maîtrisée (environ 3 % par cran, en douceur) au lieu de passer d’un coup du plus loin au plus près ; le pincement à deux doigts reste possible.
- 🛠️ Coin admin : « Fréquentation » et « Sections les plus utilisées » se consultent sur la période choisie, de 1 à 30 jours (liste déroulante et raccourcis 1, 7, 14, 30 jours), chacune indépendamment ; titres, totaux et tableaux suivent la période ; toute valeur hors de 1 à 30 revient à 30.
- Test v15.73.
- Résultat : suite complète 851 réussis, 0 échoué.

---

## Version 15.72 — 💻 informatique et cybersécurité à 50 chapitres

- 18 nouveaux chapitres (js/mat-info-50-1 à 4.js), 360 questions et 18 fiches : langages compilés et interprétés (C, Java, mémoire), programmation orientée objet, récursivité et programmation dynamique, algorithmes sur les graphes, bases de données avancées, administration Linux, réseaux avancés (sous-réseaux, VLAN, IPv6), développement web avancé (API REST, sécurité, accessibilité), applications mobiles et ergonomie, science des données, IA avancée, informatique théorique (calculabilité, P et NP), tests d’intrusion éthiques, SOC et détection, investigation numérique, gouvernance (ISO 27001, EBIOS, NIS 2, RGPD), étude de cas « une PME face à un rançongiciel », défis d’entretien technique.
- 🎚️ Paliers sur mesure pour « Choisir mon niveau » : 13 + 13 + 13 + 11 chapitres, études de cas et défis au niveau expert ; chapitres regroupés par domaine.
- Test v15.72.
- Résultat : compris dans la suite complète de la v15.73 (851 réussis, 0 échoué).

---

## Version 15.71 — 🎚️ niveaux partout, police scientifique et médecine à 50 chapitres, réponses équilibrées, 3D plus réaliste

- 🎚️ « Choisir mon niveau » dans toutes les matières qui ont au moins 12 chapitres au niveau choisi (js/mod-niveaux.js) : 4 paliers 🟢 Découvrir, 🟡 Consolider, 🟠 Approfondir, 🔴 Expert, rangés selon la place du chapitre dans le programme et la longueur moyenne de ses questions ; paliers sur mesure pour la police scientifique et la médecine ; traduit en 5 langues.
- 🔬 Concours technicien de police scientifique : 50 chapitres (js/mat-police-scientifique-30-8.js) — études de cas « appartement cambriolé » et « véhicule volé et départ de feu » reliées aux scènes 3D, traces de contact (verre, fibres, peintures, sols, poils), calculs de laboratoire (concentrations, dilutions, incertitudes, échelles) ; 80 questions et 4 fiches.
- 🩺 Médecine (licence portail santé, PASS, LAS) : 50 chapitres (js/mat-medecine-50-1 à 4.js) — neurophysiologie, digestion et foie, muscle, eau et équilibre acido-basique, chimie, biophysique des fluides, rayonnements et radioprotection, enzymologie et métabolisme, membranes, génétique humaine, infectiologie, épidémiologie, pharmacocinétique, sciences humaines et sociales, cas cliniques intégrés, défis experts ; 320 questions et 16 fiches, contenu éducatif.
- ⚖️ Réponses équilibrées : dans environ 40 % des QCM, la bonne réponse était nettement plus longue que les mauvaises et se devinait. Quand c’est le cas, la série affiche une version courte obtenue seulement en retirant une précision finale (parenthèse, « comme… », « : … », une incise), jamais dans une liste ni avec des chiffres, jamais identique à une mauvaise réponse ; la réponse complète apparaît dans la correction (« Réponse complète : … »). Environ 12 000 questions en profitent ; les autres restent à reprendre à la main.
- 🔥 Scène « départ de feu » : conteneurs roulants moulés (cuve effilée, rebord, couvercle à charnière, nervures, essieu), celui du foyer fondu et déformé avec son couvercle tombé, extincteur, gaines et tuyaux au plafond, hublot grillagé, grille de ventilation, cartons dont un brûlé, suie en V au-dessus du foyer, flaques plus discrètes, bandes d’ombre corrigées.
- 🚗 Voiture : blocs optiques (réflecteur chromé, lentille, feu de jour, clignotant), feux arrière rouge, orange et blanc, troisième feu stop, antenne, vitres arrière teintées ; parking avec piliers rayés, numéro de place, butées et flèche au sol.
- Atlas anatomique 3D : les 16 nouveaux chapitres de médecine y sont reliés et traduits en 5 langues ; chapitres de médecine regroupés par domaine.
- Test v15.71.
- Résultat : suite complète 843 réussis, 6 échecs (ordre des domaines de médecine et atlas) ; après correction, ces 6 tests, v15.71 et les 117 tests liés à la santé et à l’atlas passent ; test navigateur des 3 scènes 3D : tout est bon.

---

## Version 15.70 — 📈 Bachelor commerce à 50 chapitres et choix du niveau

- 20 chapitres de plus (400 questions écrites pour l’appli, une fiche par chapitre), dans js/mat-bachelor-commerce-4.js et -5.js :
  - niveau 3 : marketing avancé, vente B2B et grands comptes, contrôle de gestion avancé, fiscalité de l’entreprise (TVA, impôt sur les sociétés à 25 % et 15 %), secteurs (luxe, grande consommation, services, sport, tourisme, plateformes), data marketing, propriété intellectuelle et droit du numérique, gestion de projet ;
  - niveau 4 « master » (nouveau domaine « Cas pratiques et niveau expert ») : trois études de cas chiffrées (lancer un produit, ouvrir un magasin, exporter au Japon), finance d’entreprise (VAN, TRI, emprunts), marchés financiers, stratégie avancée, négociation d’achats, géopolitique des affaires, statistiques pour décider, préparation au TAGE MAGE et au GMAT, entretiens de cas, défis experts.
- 🎚️ « Choisir mon niveau » (js/mod-niveaux-bachelor.js) : les 50 chapitres rangés en 4 paliers de plus en plus forts — 🟢 Bachelor 1, 🟡 Bachelor 2, 🟠 Bachelor 3, 🔴 Master ; dans chaque série, le choix Facile, Moyen, Difficile ou Auto reste disponible.
- 🚨 La scène d’infraction en 3D (police scientifique) apparaît désormais dans l’onglet « 🌐 La 3D », traduite en 5 langues.
- 🚗 Scène « véhicule volé » : la voiture n’est plus un assemblage de cubes — carrosserie sculptée (flancs galbés, passages de roue, capot et coffre arrondis), pare-brise et lunette inclinés, montants, poignées chromées, rétroviseurs, calandre, phares et feux, plaques, pneus et jantes à 5 branches, disques de frein, moteur détaillé sous le capot ouvert, tableau de bord, sièges arrondis.
- 🔆 Curseur « Visibilité » de 0 à 100 % dans le panneau de la scène 3D (50 % = réglage d’origine, 100 % éclaircit nettement la scène de l’incendie), mémorisé et traduit en 5 langues.
- 🏠 Appartement cambriolé beaucoup plus réaliste : porte à panneaux moulurés avec paumelles et béquille, interrupteur et prise, radiateur et rideaux à plis sous et autour de la fenêtre, table aux pieds fuselés, chaises à assise rembourrée et dossier à barreaux, commode avec socle, plateau débordant et vrais tiroirs ouverts (caisson, fond, objets fouillés), canapé moelleux avec coussins et plaid, table basse, lampadaire, plante, bibliothèque ouverte où les livres se voient enfin. Toutes les traces restent au même endroit.
- Faits datés relus : deux formulations reprises pour l’outil de péremption (Incoterms, CSRD).
- Test v15.70 (bachelor, curseur de visibilité, voiture, appartement) ; test v15.69 adapté à 50 chapitres ; test v15.15 : la scène 3D de police scientifique est dans « La 3D ».
- Résultat : 848 tests réussis, 0 échec ; test navigateur des 3 scènes 3D : tout est bon (appartement, véhicule, incendie, mode examen, anglais, aucune erreur) ; curseur vérifié à 0 %, 50 % et 100 %.

---

## Version 15.69 — 📈 nouvelle matière « Bachelor commerce »

- Nouvelle matière « Après le bac » (Tle et supérieur) : « Bachelor commerce : école de commerce après le bac », 30 chapitres de 20 questions (600 questions écrites pour l’appli) et une fiche de cours par chapitre (js/mat-bachelor-commerce-1.js, -2.js, -3.js), en 4 domaines :
  - Études et admission : le bachelor (visa, grade de licence, RNCP, crédits, alternance), les concours post-bac 2027 (Ecricome Bachelor, Sésame, Accès, EGC, Parcoursup), l’oral de motivation et d’anglais, choisir son école (dont le projet de loi sur le supérieur privé adopté au Sénat le 1er juin 2026), après le bachelor, les métiers ;
  - Marketing et vente : fondamentaux, études de marché, prix et marges (HT, TTC, TVA, taux de marge et de marque), vente, négociation, marketing digital, distribution, relation client, communication ;
  - Gestion, finance et droit : comptabilité, analyse financière, seuil de rentabilité, droit des affaires, droit de la consommation, économie, maths commerciales, entrepreneuriat ;
  - Stratégie, international et numérique : stratégie, management, commerce international (Incoterms 2020), supply chain, e-commerce, data et IA, RSE, anglais des affaires.
- Faits vérifiés en décembre 2026 (concours et calendrier Parcoursup 2027, démarchage téléphonique avec accord préalable depuis le 11 août 2026, fin de Bloctel) ; noms des chapitres et des domaines en 6 langues.
- Carte dans « 🎓 Après le bac », entrée dans l’onglet 💼 Métiers et dans le suivi des métiers de l’administration.
- Test v15.69.
- Résultat : livrée avec la v15.70 (même zip) ; 848 tests réussis, 0 échec.

---

## Version 15.68 — 🩺 au moins 3 QCM par fiche de cours santé

- 11 nouveaux QCM (js/qcm-sante-4.js), écrits pour l’appli, pour les chapitres qui en avaient le moins : acides nucléiques (composition en bases avec la règle de Chargaff, ADN comparé à l’ARN), chaîne respiratoire, tissus musculaires et conduction nerveuse, fécondation et ovulation, trachée et muscles respiratoires, immunité adaptative, loi de Poiseuille (calcul), probabilités (calcul), acteurs du système de santé, annonce d’une maladie grave.
- Banque : 161 QCM ; chacune des 46 fiches a désormais au moins 3 QCM, donc « 🎯 S’entraîner sur ce chapitre » propose toujours une vraie série.
- Test v15.67 renforcé (au moins 3 QCM par fiche).
- Résultat : suite complète 846 ✔ / 0 ✘.

---

## Version 15.67 — 📖 cours complet santé relié aux QCM

- Nouveau « 📖 Cours complet » dans le concours blanc santé (js/cours-sante.js) : 46 fiches, de 4 à 5 par UE, 268 points de cours écrits pour l’appli (biochimie, biologie cellulaire, histologie et embryologie, anatomie, physiologie, biophysique, biostatistiques, chimie, pharmacologie, santé publique et SHS).
- Chacun des 150 QCM est relié à sa fiche : après une erreur, la correction propose « 📖 Revoir le cours » vers la bonne fiche (en entraînement, en épreuve par UE et au concours blanc).
- Depuis une fiche, « 🎯 S’entraîner sur ce chapitre » ne propose que les QCM de ce chapitre.
- Test v15.67.
- Résultat : suite complète 846 ✔ / 0 ✘.

---

## Version 15.66 — 🩺 150 QCM santé et concours blanc au format réel

- Banque portée de 48 à 150 QCM à réponses multiples, 15 par UE (js/qcm-sante-2.js et js/qcm-sante-3.js, questions écrites pour l’appli) :
  - biochimie (Krebs, structure des protéines et de l’ADN, hémoglobine, bêta-oxydation, glycogène, vitamines, néoglucogenèse, cholestérol) ;
  - biologie cellulaire (mitochondrie, noyau, cytosquelette, transports, mitose, signalisation, réplication, code génétique, réticulum et Golgi) ;
  - histologie et embryologie (fécondation, implantation, gastrulation, tissus conjonctif, cartilagineux et nerveux, peau, gamétogenèse, placenta, glandes, neurulation) ;
  - anatomie (reins, nerfs du membre supérieur, foie, membre inférieur, lobes du cerveau, gros vaisseaux, nerfs crâniens, poumons, petit bassin, cœur) ;
  - physiologie (hémostase, thyroïde, calcium, digestion, système nerveux autonome, acido-basique, contraction musculaire, pression artérielle, reproduction, cellules circulantes) ;
  - biophysique, biostatistiques (dont deux calculs corrigés), chimie (dont un calcul de dilution), pharmacologie (dont un calcul de pharmacocinétique), santé publique et SHS (indicateurs, prévention, dépistages organisés, histoire, loi de 2002, fin de vie, bioéthique, financement, santé mondiale, relation de soin).
- Nombre de bonnes réponses varié (de 1 à 5), pour qu’on ne puisse pas deviner en comptant.
- Concours blanc au format réel : 40 QCM (4 par UE) en 60 minutes.
- Test v15.65 renforcé (150 QCM, 15 par UE, concours blanc de 40 QCM couvrant les 10 UE).
- Résultat : suite complète 845 ✔ / 0 ✘.

---

## Version 15.65 — 🩺 concours blanc santé (PASS, L.AS, licence portail santé)

- Nouvelle carte « 🩺 Concours blanc santé » dans la matière Médecine (js/mod-concours-sante.js) :
  - banque de 48 QCM à réponses multiples écrits pour l’appli (js/qcm-sante.js), sur 10 UE : biochimie, biologie cellulaire, histologie et embryologie, anatomie, physiologie, biophysique, biostatistiques, chimie, pharmacologie, santé publique et SHS ; cinq propositions, de une à cinq vraies, chacune avec sa correction ;
  - notation par discordances (0 = 1 point, 1 = 0,5, 2 = 0,2, 3 ou plus = 0 ; le barème varie selon les facultés) et note sur 20 ;
  - 🎯 entraînement corrigé proposition par proposition ; 📚 épreuve par UE chronométrée (1 min 30 par QCM) ; 🎓 concours blanc de 24 QCM de toutes les UE en 36 minutes, note par UE et correction complète ;
  - 🎤 oraux du second groupe : 12 sujets de 10 minutes (mises en situation, éthique, analyse de document, culture scientifique, jamais sur le projet professionnel), attendus du jury, grille d’auto-évaluation, et évaluation par l’IA de l’appli (barème « sante-oral » dans copie.php et mod-copie.js, avec plafond de budget et secours gratuit inchangés) ;
  - 📘 règles : licence portail santé dès la rentrée 2027 (décret n° 2026-988 du 23 octobre 2026 : blocs santé, disciplinaire et transversal, deux candidatures, interclassement sur le bloc santé), PASS et L.AS jusqu’en 2028-2029, méthode des QCM ;
  - 📈 mes résultats : moyenne par UE, UE à retravailler en priorité ; 🫀 accès direct à l’atlas anatomique 3D.
- Test v15.65.
- Résultat : suite complète 844 ✔ et 1 ✘ (le test v15.61 attendait l’ancienne liste des copies courtes ; liste élargie à « sante-oral », test v15.61 relancé : ✔), soit 845 ✔ / 0 ✘.

---

## Version 15.64 — 🚨 deux nouvelles scènes 3D et mode examen

- Scène d’infraction en 3D : trois scènes au choix en haut du panneau (adresse « ?s=appartement|vehicule|incendie »).
  - 🚗 Véhicule volé retrouvé dans un parking souterrain : voiture construite en code (habitacle ouvert, capot levé, vitre du conducteur brisée), néons, piliers ; 10 traces (éclats de verre trempé, antivol forcé, ADN de contact sur le volant et le levier, rétroviseur et poignée latents, ticket de péage latent, mégot, semelle sur le tapis, cheveux, numéro de série meulé).
  - 🔥 Départ de feu dans un local à poubelles : mur au cône de suie en V, conteneur calciné, sol mouillé, projecteur des pompiers ; 10 traces (cône de suie, débris en contenant hermétique, traînée avec échantillon témoin, jerrican, briquet, semelle dans la suie au film gélatine, cadenas sectionné, multiprise pour l’hypothèse électrique, vitre et interrupteur latents).
- 🎓 Mode examen pour les trois scènes : 15 minutes chronométrées, un seul essai par trace, aucune correction ni indice pendant l’épreuve ; à la fin, compte rendu de constatations à rédiger, noté sur 20 (traces citées, photos, scellés, tenue, témoin métrique, lumière spécialisée) ; score final = gestes sur 80 + compte rendu sur 20 ; correction complète dans le rapport ; meilleurs scores gardés par scène et par mode.
- Une trace latente ne peut plus être traitée sans la lumière spécialisée.
- Moteur réorganisé : une fonction par scène (appartement, vehicule, incendie) qui décrit ses objets, traces, points de vue, éclairage et cavaliers.
- Traductions des nouveaux textes (js/trad-3d/scenepts-*.js) ; test navigateur étendu aux trois scènes et au mode examen ; test v15.64.
- Résultat : suite complète 844 ✔ / 0 ✘ ; test navigateur des trois scènes et du mode examen : tout est bon.

## Version 15.63 — 💼 onglet Métiers, métiers étudiés dans l’admin, laboratoire virtuel mieux expliqué

- Nouveau module js/mod-metiers.js : bouton « 💼 Métiers » à côté du choix de la classe, dans l’écran des matières. Les 27 métiers et études supérieures sont rangés en 6 familles (santé et soin, justice et sécurité, sciences et recherche, ingénierie et technique, éducation et entreprise, grandes études), avec une recherche sans accents, le dernier métier ouvert en tête, et un accès direct.
- Coin admin (serveur-php/admin/index.php) : nouvelle section « 💼 Métiers étudiés » — par métier, utilisations sur 7, 30 et 90 jours, évolution sur une semaine, part, utilisations de la page 3D du métier (la scène d’infraction compte pour la police scientifique), et liste des métiers pas encore étudiés. Le compteur « Métiers » de jeu.js compte aussi « Niveau grand scientifique ».
- Laboratoire virtuel : chaque manipulation commence par une « Situation » qui dit sur quoi reposent les données et la règle à appliquer ; les profils ADN s’affichent dans un tableau (nouvelle figure « profils ») au lieu d’une ligne de texte ; chaque mauvaise réponse est expliquée marqueur par marqueur, avec une ligne « Méthode ».
- Test v15.63, et contrôles du laboratoire ajoutés au test v15.62.
- Résultat : suite complète 841 ✔ / 2 ✘ (versions 15.60 à 15.63 testées ensemble) ; les 2 échecs (ordre des sections du coin admin, critère de langue dans la grille « pts-oral ») ont été corrigés et leurs tests repassés (5 ✔ / 0 ✘) ; test navigateur de la scène 3D : tout est bon.

## Version 15.62 — 🚨 scène d’infraction en 3D

- Nouvelle page scene-pts-3d.html (js/scene-pts-3d.js, données js/scene-pts-3d-donnees.js) : un appartement cambriolé construit en code (parquet, enduit, porte forcée, fenêtre brisée, commode fouillée, mobilier aux arêtes adoucies), ombres douces, occlusion ambiante, éclairage photographique, qualité adaptative.
- Déroulé d’une constatation : s’équiper, photographier la vue d’ensemble, examiner les objets, photographier avec un témoin métrique, choisir la technique parmi quatre ; cavalier numéroté posé dans la scène et scellé ajouté ; lumière spécialisée qui fait apparaître les traces latentes (verre, poignée, lettre) ; rapport noté sur 100 avec les erreurs à retravailler ; meilleur score gardé sur l’appareil.
- 10 traces : pesée sur la porte, fragments de verre, fibres, traces de semelles, canette, gant, verre (latente), poignée (latente), lettre (latente), tournevis.
- Interface traduite (js/trad-3d/scenepts-*.js), version simple sans 3D (js/secours-3d.js), hors ligne (sw.js), carte « 🚨 Scène d’infraction en 3D » dans la matière. Test navigateur : outils/tests-navigateur/test-scene-pts-3d.py.
- Test v15.62.
- Résultat : suite complète 841 ✔ / 2 ✘ (versions 15.60 à 15.63 testées ensemble) ; les 2 échecs (ordre des sections du coin admin, critère de langue dans la grille « pts-oral ») ont été corrigés et leurs tests repassés (5 ✔ / 0 ✘) ; test navigateur de la scène 3D : tout est bon.

## Version 15.61 — 📚 préparer le concours PTS, sujets corrigés renforcés, mode IA

- Nouveau module js/mod-prepa-pts.js, carte « 📚 Préparer le concours » : guide du concours, méthode de l’étude de texte et de la composition, méthode et formulaire de sciences, tests psychotechniques, entretien, planning de révision sur 12 semaines, cours complet par domaine (toutes les fiches, avec sommaire).
- Sujets corrigés : 6 sujets écrits pour l’appli au format du concours (aucune annale recopiée) ; deux nouveaux textes plus longs et plus exigeants (« L’expert, le juge et la tentation de la certitude », « Identifier, une œuvre collective ») ; épreuve de sciences fixe de niveau renforcé (les 20 questions les plus difficiles parmi 80, équilibrées entre maths, biologie et chimie) ; corrigé type de chaque composition (problématique, introduction et conclusion rédigées, plan détaillé).
- 🤖 Mode IA : la composition et les réponses aux questions du jury passent par « Rédiger ma copie » (vérification gratuite, correction détaillée par l’IA en option) ; nouveaux barèmes « pts » et « pts-oral » dans serveur-php/copie.php ; bouton « Écrire ma réponse et la faire évaluer » dans l’entretien.
- Test v15.61.
- Résultat : suite complète 841 ✔ / 2 ✘ (versions 15.60 à 15.63 testées ensemble) ; les 2 échecs (ordre des sections du coin admin, critère de langue dans la grille « pts-oral ») ont été corrigés et leurs tests repassés (5 ✔ / 0 ✘) ; test navigateur de la scène 3D : tout est bon.

## Version 15.60 — 🔬 police scientifique : grandes découvertes, nouveautés, textes et scènes

- Nouveau lot js/mat-police-scientifique-30-7.js : chapitres « Les grandes découvertes de la police scientifique » (Bertillon, Locard et le principe d’échange, Faulds, Galton, Vucetich, Henry, affaire Scheffer, Orfila, Marsh, Lacassagne, Goddard, Landsteiner, Jeffreys, PCR, ninhydrine, cyanoacrylate, FAED et FNAEG) et « Nouveautés et recherche en police scientifique » (SNPS depuis 2021 et ses cinq laboratoires, SILAB, UNPJ depuis 2025, Lab’ADN, GendSAG, kit ADN à puce RFID, portrait-robot génétique admis le 25 juin 2014, recherche en parentèle, généalogie génétique d’investigation autorisée par la loi adoptée le 9 juillet 2026, Janus, séquençage, génotypage probabiliste, isotopes, IA sous contrôle humain), 20 questions et une fiche chacun. La matière passe à 46 chapitres et 920 questions.
- Mise à jour : l’IRCGN fait partie depuis le 1er septembre 2025 de l’Unité nationale de police judiciaire (UNPJ), qui a succédé au PJGN (chapitre gendarmerie corrigé).
- Concours blanc : deux nouveaux textes originaux (« Ce que le témoin croit avoir vu », « Le progrès et la mémoire des affaires ») avec 8 questions et un sujet chacun, et un bouton « Un autre texte ».
- Scènes d’infraction : quatre nouvelles scènes de 7 étapes (accident avec délit de fuite, tags sur une école, vol dans une boutique, sachets de poudre suspecte) et un écran de choix des 8 scènes avec le meilleur résultat de chacune.
- Sources consultées le 27/12/2026 : gendarmerie.interieur.gouv.fr (UNPJ, Gendinfo), choisirleservicepublic.gouv.fr (SNPS), assemblee-nationale.fr, CNCDH, justice.gouv.fr, rfgenealogie.com.
- Test v15.60 ; le test v15.58 compte désormais au moins 4 scènes.
- Résultat : suite complète 841 ✔ / 2 ✘ (versions 15.60 à 15.63 testées ensemble) ; les 2 échecs (ordre des sections du coin admin, critère de langue dans la grille « pts-oral ») ont été corrigés et leurs tests repassés (5 ✔ / 0 ✘) ; test navigateur de la scène 3D : tout est bon.

## Version 15.59 — 🧪 laboratoire virtuel, concours d’ingénieur PTS et gendarmerie

- Nouveau module js/mod-labo-pts.js, carte « 🧪 Laboratoire virtuel » dans la matière police scientifique : six manipulations générées à chaque séance (valeurs nouvelles, correction calculée, schémas de js/figures-pts.js) :
  - révéler des traces papillaires selon le support (méthodes optiques d’abord) ;
  - chromatographie sur couche mince (rapport frontal, comparaison aux références) ;
  - comparer des profils génétiques sur quatre marqueurs (correspondance, exclusion, lecture d’électrophorégramme) ;
  - doser avec une droite d’étalonnage (lecture, absorbance attendue, dilution) ;
  - mesurer l’alcoolémie (air expiré × 2, seuils 0,25 et 0,10 mg/L, délit dès 0,40 mg/L) ;
  - microscope de comparaison (concordance ou discordance des stries).
  Meilleur résultat gardé par manipulation ; simulation pédagogique, aucune IA.
- Nouveau lot js/mat-police-scientifique-30-6.js : chapitres « Devenir ingénieur de police scientifique » et « La police scientifique en gendarmerie » (20 questions et une fiche chacun) ; le corps des ASPTS, supprimé et remplacé par les techniciens PTS, y est expliqué. La matière passe à 44 chapitres et 880 questions.
- Entretien ingénieur dans le concours blanc : exposé de 15 minutes chronométré et 10 questions du jury ingénieur avec les attendus.
- Sources consultées le 27/12/2026 : fonction-publique.gouv.fr, Légifrance, fiches de profil de poste de la police nationale, gendarmerie.interieur.gouv.fr et Gendinfo, police-nationale.net.
- Test v15.59 ; le test v15.57 compte désormais au moins 42 chapitres.
- Résultat : suite complète 839 ✔ / 0 ✘.

## Version 15.58 — 🎓 concours blanc PTS et entraînement à l’entretien

- Nouveau module js/mod-concours-pts.js, carte « 🎓 Concours blanc PTS » dans la matière (rubrique « Pour aller plus loin »), sur la forme officielle de l’admissibilité :
  - épreuve 1, étude de texte (coefficient 2) : deux textes originaux écrits pour l’appli (« La trace et le doute », « Nos vies laissent des traces »), 8 questions de compréhension notées sur 8, puis une composition rédigée sur l’appareil et auto-évaluée avec la grille du correcteur (12 points : introduction, problématique, plan, arguments et exemples, conclusion, expression) ;
  - épreuve 2, sciences (coefficient 3, chrono de 2 heures) : 20 questions tirées des banques et des exercices générés de maths, biologie et chimie, sans vanne ni correction pendant l’épreuve ;
  - tests psychotechniques (non notés) : 20 questions chronométrées, banque et suites générées ;
  - note d’admissibilité = (texte × 2 + sciences × 3) / 5, avec l’alerte « note éliminatoire » sous 5/20 à une épreuve ;
  - entretien : présentation de 5 minutes chronométrée, 18 questions du jury tirées au hasard avec les attendus, grille d’auto-évaluation.
- 🚨 Scènes d’infraction pas à pas : 4 affaires (cambriolage d’un appartement, véhicule volé retrouvé, incendie d’un local, faux document présenté à un guichet), 7 étapes chacune, de l’arrivée sur les lieux jusqu’au scellé et au compte rendu ; à chaque étape, le bon geste parmi quatre et l’explication ; meilleur score gardé par scène.
- Tout reste sur l’appareil ; aucun sujet d’annale recopié ; aucune IA.
- Test v15.58.
- Résultat : suite complète 838 ✔ / 0 ✘ (versions 15.57 et 15.58 testées ensemble).

## Version 15.57 — 🔬 police scientifique : exercices générés, schémas et vocabulaire

- Exercices de sciences générés à l’infini (js/mat-police-scientifique-exos.js), comme à l’épreuve scientifique : 29 types dans 9 chapitres (suites, fonctions, intégrales, statistiques, génétique moléculaire, hérédité, matière et solutions, réactions et radioactivité, analyses chimiques). Nouvelles valeurs à chaque série, correction calculée, mauvaises réponses qui sont de vraies erreurs de calcul (formule inversée, facteur oublié, unité non convertie…). Les banques de 20 questions restent et se mélangent aux exercices générés.
- Nouveau chapitre « Lire des documents et des schémas » : 20 questions dont 19 illustrées par des schémas originaux (js/figures-pts.js) — dessins papillaires (arc, boucle, verticille), minuties, plaques de chromatographie, électrophorégrammes (homozygote, hétérozygote, mélange, amélogénine), stries de comparaison, spectres infrarouges, droite d’étalonnage.
- Nouveau chapitre « Le vocabulaire de la police scientifique » : 20 questions et une fiche-glossaire (criminalistique, forensique, trace et empreinte, indice, réquisition, primo-intervenant, support, présomptif, persistance, profil génétique…).
- La matière compte 42 chapitres et 840 questions de banque, plus les exercices générés.
- Test v15.57.
- Résultat : suite complète 838 ✔ / 0 ✘ (versions 15.57 et 15.58 testées ensemble).

## Version 15.56 — 🔬 police scientifique : niveau concours et techniques

- Recherches et vérification des sources (26 décembre 2026) : page officielle du concours, arrêté du 26 juin 2020, justice.fr et CNIL (FAED, FNAEG), gendarmerie IRCGN (STR, électrophorèse capillaire, traces papillaires), Cofrac (réactifs de révélation accrédités au SNPS), Société chimique de France (réactifs, luminol).
- Niveau relevé sur les 600 premières questions (js/mat-police-scientifique-niveau.js) : 423 jeux de mauvaises réponses remplacés. Fini les réponses absurdes faciles à écarter : chaque mauvaise réponse est crédible, du même registre que la bonne, et repose sur une vraie confusion (FAED / FNAEG, éthylotest / éthylomètre, flagrance / préliminaire, ninhydrine / cyanoacrylate, coefficients du concours, mitose / méiose…). Le petit mot qui l’accompagne explique l’erreur.
- Nouveau bloc « Techniques de police scientifique » (js/mat-police-scientifique-30-4.js), 10 chapitres de 20 questions et une fiche chacun :
  - révéler les traces papillaires (séquences, ninhydrine, DFO, indanedione, cyanoacrylate, révélateur physique, noir soudan, métallisation sous vide, lumières et filtres) ;
  - biologie forensique (STR, allèles, extraction, quantification, PCR, électrophorèse capillaire, amélogénine, Y-STR, ADN mitochondrial, mélanges, tests d’orientation, Bluestar) ;
  - analyses instrumentales (GC-MS, HPLC, IR, Raman, MEB-EDX, fluorescence X, étalons, blancs, validation, limite de détection) ;
  - traces de semelles, d’outils et de pneumatiques ; lumières, photographie et relevés 3D ;
  - criminalistique numérique ; identité judiciaire et fichiers (FAED, FNAEG, TAJ, FNIB) ;
  - qualité et accréditation (ISO/IEC 17025 et 17020, Cofrac) ; stupéfiants au laboratoire ; interpréter et rendre compte (hypothèses, rapport de vraisemblance, sophisme du procureur, source et activité, biais).
- La matière compte désormais 40 chapitres et 800 questions.
- Test v15.56 ; le test v15.54 accepte maintenant plus de 30 chapitres (le lot 4 s’ajoute).
- Résultat : suite complète 836 ✔ / 0 ✘.

## Version 15.55 — 🎩 le chapeau en maths et ⭐ niveaux de difficulté

- Le « chapeau » en maths (js/maths-chapeau.js), dans les 6 langues :
  - nouveau chapitre de 6e « Nommer un angle : la notation chapeau », 10 types d’exercices : AB̂C (« angle ABC chapeau »), le chapeau est sur le sommet, la lettre du milieu (trouver le sommet, les côtés, noter un angle, même angle ou non, angles d’un triangle, d’un rectangle, d’un triangle isocèle, angles adjacents) ;
  - nouveau chapitre de Terminale « Estimer à partir d’un échantillon : p̂ et x̄ », 10 types : p̂ (« p chapeau ») = fréquence observée, qui estime la proportion p ; μ̂ (« mu chapeau ») = x̄ (« x barre »), qui estime la moyenne μ ; fluctuation, intervalle de confiance p̂ ± 1/√n, taille d’échantillon, moyenne pondérée ;
  - chaque mauvaise réponse est une erreur classique expliquée ; une fiche de cours par chapitre, et la définition est aussi ajoutée aux fiches « Angles » (6e), « Angles et parallélisme » (5e), « Simulation » (2de) et « Loi des grands nombres » (Tle).
- ⭐ Niveaux de difficulté (js/difficulte.js), en maths et dans toutes les matières :
  - avant la série, on choisit 🌈 Tous niveaux (comme avant), ⭐ Facile, ⭐⭐ Moyen, ⭐⭐⭐ Difficile ou 🔄 Auto ; le choix est gardé ;
  - chaque question affiche sa cote ⭐ / ⭐⭐ / ⭐⭐⭐, calculée sur la série tirée (taille des nombres, virgules, fractions, puissances, longueur de l’énoncé), donc relative au chapitre choisi ;
  - Auto : on commence au niveau moyen ; deux bonnes réponses de suite font monter, une erreur fait redescendre ; aucune question n’est reposée ;
  - les examens blancs ne sont pas dosés.
- 📌 Définition d’un multiple (js/rappels-definitions.js), à la demande : elle est ajoutée en tête des leçons de maths qui en parlent (divisibilité, nombres premiers, arithmétique, tables, divisions…) et s’affiche en rappel au-dessus de la première question de la série qui emploie le mot « multiple », dans les 6 langues ; elle ne se répète pas aux questions suivantes. La table est prête pour d’autres définitions.
- Tests v15.55.
- Le nouveau chapitre de Terminale est rangé au 3e trimestre de spécialité maths (après la loi des grands nombres).
- Résultat : suite complète 834 ✔ / 1 ✘ (chapitre de Terminale absent des trimestres) ; corrigé, puis v6.65, v6.66, v15.50, v15.51 et les deux tests v15.55 ✔.

## Version 15.54 — 🔬 Concours technicien de police scientifique

- Nouvelle matière « Concours technicien de police scientifique » (après le bac, niveaux Terminale et supérieur), 30 chapitres de 20 questions et une fiche de cours par chapitre, en 8 domaines :
  - Métier et concours : missions, conditions d’inscription, épreuves et coefficients, organisation (SNPS, laboratoires, fichiers), carrière et formation à Écully ;
  - Scène d’infraction et traces : gel des lieux, traces papillaires, ADN, scellés, photographie ;
  - Procédure et déontologie : cadre judiciaire, secret, probité, impartialité ;
  - Mathématiques, Biologie et SVT, Chimie : le programme de l’épreuve scientifique fixé par l’arrêté du 26 juin 2020 ;
  - Criminalistique : toxicologie, balistique, faux documents et traces numériques, microtraces, identification des personnes ;
  - Préparer les épreuves : étude de texte, entretien avec le jury, tests psychotechniques.
- Les faits sur le concours (durées, coefficients, note éliminatoire, entretien de 25 minutes avec psychologue, formation) viennent de la page officielle du concours et de l’arrêté, vérifiés le 26 décembre 2026. Aucun sujet d’annale n’est recopié.
- Fichiers : js/mat-police-scientifique-30-1.js, -30-2.js, -30-3.js ; carte « Après le bac » et compteur Métiers dans js/jeu.js ; noms traduits dans js/textes-ecrans.js.
- Test v15.54 : 30 chapitres, 600 questions sans doublon dans toute l’appli, 3 mauvaises réponses distinctes, explications de 80 à 300 caractères, juge de contenu, fiches, traductions en 5 langues, séries de 20 questions, carte présente.
- Résultat : suite complète 833 ✔ / 0 ✘.

## Version 15.53 — 🌍 3D plus réaliste : vraies photos des planètes, éclairage photographique, halo sans taches

- Système solaire : vraies photos haute définition de Solar System Scope (CC BY 4.0) pour le Soleil, Mercure, la Terre, la Lune, Mars, Jupiter, Saturne, Uranus et Neptune, avec cartes de relief (cratères, volcans, montagnes) pour Mercure, la Terre, la Lune et Mars.
  - Terre : vraie photo, océans qui renvoient le Soleil, vrais nuages, vraies lumières des villes (NASA) côté nuit, atmosphère en liseré fin, bleu côté jour et orangé au bord de la nuit.
  - Saturne : vrais anneaux. Soleil : vraie photosphère, toujours animée. Lune : vraie surface.
  - Fond : vraie carte du ciel avec la Voie lactée, inclinée de 60° comme le plan de la Galaxie, seulement au niveau « Système solaire » et pas en mode léger.
  - Hors ligne, si une photo manque : l’ancienne carte, puis la texture calculée, comme avant.
- Galerie NASA, atelier du prototypiste, atelier du bâtiment, atlas anatomique : éclairage tiré de vraies photos à 360° (HDRI Poly Haven, CC0). Le métal, le verre et les organes reflètent une vraie pièce, avec une intensité réglée pour chaque espace (faible dans l’espace). En mode léger ou sans réseau, l’ancien éclairage reste.
- ✨ Ultra : correction d’un défaut qui existait avant. Un reflet très intense (le Soleil sur l’océan, du métal poli) pouvait produire un pixel invalide que le halo étalait en carré blanc ou en grande tache noire, au point d’avaler la Terre. Chaque pixel est désormais assaini et la lumière plafonnée avant le halo, dans les 5 espaces. Mesure : un seul pixel invalide noircissait 36 200 pixels sur 40 000 ; maintenant 36.
- Hors connexion : photos et éclairages gardés à l’ouverture de l’espace, comme les modèles 3D.
- Crédits : page du système solaire, assets/nasa/LISEZMOI.md, assets/hdri/LISEZMOI.md.
- Tests : v15.53 ; nouveau test navigateur outils/tests-navigateur/test-realisme-3d.py (10 vérifications, dont un contrôle déterministe du halo) ; test-ultra-3d.py ferme maintenant chaque page après sa vérification (les espaces laissés ouverts ralentissaient les suivants jusqu’au délai dépassé) ; test v14.38 actualisé (la fonction des cartes prend un paramètre de plus pour la Lune, même secours hors ligne).
- Résultat : suite complète 831 ✔ / 1 ✘. L’échec (v15.40 : le nouveau crédit des cartes n’était pas encore traduit) a été corrigé, avec un crédit en un seul texte et ses 5 traductions, puis relancé : v15.40, v15.42, v14.38 et v15.53 ✔ (832 tests au total). Tests navigateur : réalisme 3D 10/10, Ultra ✔ (6 adresses), secours 11/11, langues 3D 6/6, bâtiment 9/9, quiz 3D 3/0.

## Version 15.52 — Exposants en vrais exposants dans le coin maths

- Les questions de maths écrivaient « 10^7 », « 2,7 × 10^6 », « 2^8 », « e^(3x) » ou « x^(n + 1) » dès que l’exposant dépassait 6, était négatif ou contenait une lettre. Elles écrivent maintenant 10⁷, 2,7 × 10⁶, 2⁸, e³ˣ, xⁿ⁺¹, i⁷, ∫₀³…, dans l’énoncé, les réponses proposées et la règle, dans toutes les langues.
- Une seule conversion, à la sortie du moteur (js/maths.js), pour la quarantaine de chapitres concernés (notation scientifique, puissances, exponentielle, équations différentielles, primitives, suites, loi binomiale…).
- Ce qui ne s’écrit pas proprement en exposant garde le « ^ » : exposant qui contient déjà un ² (« e^(x²) »), un nombre décimal (« e^(−0,3) »), ln/sin/cos (« e^(ln a) ») ou des parenthèses imbriquées. Si la conversion pouvait confondre deux réponses proposées, la question garde son écriture d’origine.
- Test v15.52 (plus de 3 000 questions en français et en anglais : réponses toujours distinctes, aucun exposant convertible oublié).
- Résultat : suite complète 831 ✔ / 0 ✘ ; contrôle visuel sur téléphone (copie de terminale) sans erreur.

## Version 15.51 — 🧾 Contrôle comme en classe : toutes les classes, toutes les matières

- Maths : la copie existe maintenant du CP à la terminale (elle était réservée à la 6e → 3e).
  - CP et CE1 : 10 questions rapides (1 point chacune) et un problème en 5 questions (2 points chacune), sans calculatrice, 20 et 25 minutes ; pas de vrai/faux justifié à cet âge.
  - CE2, CM1, CM2 : la forme du collège (6 automatismes, 3 vrai/faux justifiés, un problème en 4 questions), sans calculatrice, 30 à 40 minutes.
  - 15 nouveaux problèmes de primaire écrits pour l’appli, un par trimestre et par classe : le goûter, le marché, la sortie au parc (CP) ; la bibliothèque, la fête de l’école, les billes (CE1) ; la classe découverte, le potager, la kermesse (CE2) ; le club de foot, la cantine, le voyage scolaire (CM1) ; le marché du samedi, les crêpes de la Chandeleur, la course d’orientation (CM2). Nombres tirés au hasard à chaque copie.
  - Lycée (2nde, 1re, terminale) : 6 automatismes, 3 vrai/faux justifiés et un exercice d’approfondissement, avec 4 questions sur un même chapitre du trimestre ; 55 à 60 minutes.
- Toutes les matières scolaires qui ont « Mes trimestres » (français, histoire-géo, SVT, physique-chimie, langues, SES, philosophie, spécialités…) : 8 questions de cours, 3 vrai/faux justifiés, un approfondissement de 3 questions sur un chapitre (au CP et au CE1 : 10 questions de cours et un approfondissement de 5 questions), sans document ; 20 à 55 minutes selon la classe.
- Le bouton « 🧾 Contrôle comme en classe » n’apparaît que là où une copie complète peut être fabriquée ; la présentation et le barème s’adaptent à la classe. Notes des matières gardées à part (dernière et meilleure), vérifiées à la lecture.
- Test v15.51 (toutes les classes en maths, chaque matière à chaque classe : barème sur 20, aucune question en double, bonne réponse toujours proposée) ; test navigateur test-controle-classe.py passé à 18 vérifications (CP, terminale, SVT 4e, histoire CE1).
- Résultat : suite complète 830 ✔ / 0 ✘ ; test navigateur contrôle comme en classe 18/18 ; vérification hors suite : 4 968 copies (toutes classes, toutes matières), aucune anomalie.

## Version 15.50 — 🧾 Contrôle comme en classe (maths, 6e → 3e)

- Nouveau js/mod-controle-classe.js : une vraie copie de contrôle, inspirée de la forme des contrôles de collège (rien n’est copié d’un sujet existant : tous les énoncés sont fabriqués par l’appli).
  - En-tête comme sur une copie : classe, trimestre, durée (45 min en 6e et 5e, 55 min en 4e et 3e), consignes (partie A sans calculatrice, exercices indépendants).
  - Exercice A — Automatismes (6 points) : 6 questions rapides du trimestre.
  - Exercice B — Vrai ou faux ? Justifie (6 points) : 3 affirmations, 1 point pour le vrai/faux et 1 point pour la bonne justification.
  - Exercice C — Problème (8 points) : une situation de la vie courante en 4 questions qui s’enchaînent. 12 problèmes : kermesse, rénovation d’une salle, jardin rond (6e) ; sortie en montagne, club de jeux, aquarium (5e) ; rampe d’accès, cross du collège, cabane (4e) ; dalles, forfait téléphone, château d’eau (3e).
  - Chrono visible ; à la fin du temps, la copie est ramassée. « Rendre ma copie » demande confirmation s’il reste des questions sans réponse.
  - Pas de vanne ni de correction pendant le contrôle. Après : note sur 20, détail par exercice, corrigé question par question avec le barème et l’explication, chapitres à revoir.
  - Dernière et meilleure note gardées sur l’appareil, vérifiées et bornées à la lecture.
- Sur l’écran des trimestres (6e → 3e) : un bouton « 🧾 Contrôle comme en classe » par trimestre et pour le bilan de l’année.
- Le texte des problèmes est en français ; l’interface de la copie est traduite dans les 6 langues, avec une note quand l’appli n’est pas en français.
- Test v15.50 (1 920 copies générées vérifiées : tailles, aucune valeur cassée, bonne réponse présente, aucun doublon) ; nouveau test navigateur outils/tests-navigateur/test-controle-classe.py (téléphone 390×844).
- Résultat : suite complète 829 ✔ / 0 ✘ ; test navigateur contrôle comme en classe 12/12. (Un premier essai avait pris par erreur le nom de fichier du module « Rédiger sa copie » de la v7.7 : ce module est remis à l’identique et le nouveau vit dans js/mod-controle-classe.js.)

## Version 15.49 — 📱 La 3D sur téléphone, sans page blanche

- Nouveau js/secours-3d.js, chargé par les cinq espaces 3D (pas par le village) :
  - appareil sans 3D (WebGL absent ou bloqué) : écran clair « La 3D n’est pas disponible sur cet appareil » et, tout de suite, la version simple ;
  - démarrage raté (fichier manquant, erreur au lancement) : « La 3D n’a pas pu démarrer », avec « Réessayer en mode léger » ou « Version simple » ;
  - chargement qui traîne (25 s, 45 s pour l’atlas) : bandeau « Continuer à attendre / Mode léger / Version simple » ;
  - 3D coupée en cours de route parce que le téléphone a manqué de mémoire : « La 3D s’est arrêtée », pour relancer en mode léger.
- Mode léger : définition 1×, rendu Ultra coupé, occlusion et ombres coûteuses coupées dès le départ. Il s’allume seul sur les appareils à 2 Go de mémoire ou moins, ou à la demande ; le choix est gardé, et un message de 8 secondes en haut de l’écran permet de revenir à la qualité normale.
- Version simple : les mêmes fiches en texte, repliables, dans la langue de l’appli — système solaire, lunes et galaxies ; les 89 engins de la galerie par famille ; les 12 modèles de l’atelier avec leurs pièces et matériaux ; organes, maladies et gestes de l’atlas. Pour l’atelier du bâtiment, elle n’existe pas encore et l’écran le dit.
- Sur écran tactile, les boutons font au moins 40 px de haut (les listes de pièces faisaient 30 px).
- Vérifié sur téléphone (360×740 et 390×844) : les cinq espaces s’ouvrent en 1 à 3 s sans débordement (la barre d’onglets de l’atlas défile, c’est voulu).
- Rien n’est envoyé ni compté. Textes de secours traduits dans les 6 langues.
- Test v15.49 ; nouveau test navigateur outils/tests-navigateur/test-secours-3d.py (sans WebGL, script manquant, contexte perdu, chargement lent → mode léger → retour, téléphone normal).
- Résultat : suite complète 827 ✔ / 1 ✘ — l’échec (v14.46 charge perf-3d.js sans navigateur : « window is not defined ») a été corrigé (globalThis) puis relancé : v14.46 et v15.49 ✔ (828 tests au total) ; tests navigateur : secours 11/11, langues 3D 6/6, bâtiment 9/9, quiz 3D 3/3, Ultra ✔.

## Version 15.48 — 🌍 Atlas anatomique 3D traduit : tous les espaces 3D sont dans les 6 langues

- L’atlas anatomique en anglais, espagnol, allemand, italien et portugais : noms des ~150 structures, fiches d’information, 25 organes (rôle, examens, maladies fréquentes), 183 chapitres de Médecine, Infirmier et ST2S avec leurs notes, 13 maladies (signes d’alerte, prise en charge), 3 gestes de soins, repères de perfusion, de pouls et d’auscultation, organes sortis du corps et leurs repères, corps vivant, quiz. 777 textes × 5 langues. Contenus pédagogiques, sans posologie ; les sigles propres à la France (PASS/LAS, IFSI, AFGSU, ST2S…) sont gardés et signalés, les numéros d’urgence aussi (« 15 ou 112 en France »).
- Côté droit / gauche : en français l’accord reste (« Patella (rotule) droite ») ; dans les autres langues le côté s’écrit entre parenthèses, sans accord (« Bones of the hand (left) »).
- Le chapitre ouvert par défaut reste Cardiologie une fois traduit ; une variable locale qui masquait la traduction dans les gestes de soins a été renommée.
- Avec l’univers, le bâtiment, la galerie et l’atelier, tous les espaces 3D sont maintenant traduits.
- Test v15.48 (tables complètes et identiques, clés techniques jamais traduites, chaque texte des données et du code couvert, chargement de bout en bout en espagnol, français inchangé) ; test navigateur test-langue-3d.py : vérifie aussi l’atlas en portugais.
- Résultat : suite complète 827 ✔ / 0 ✘ ; test navigateur test-langue-3d.py 6/6.

## Version 15.47 — 🌍 Atelier du prototypiste 3D traduit (aéronautique et spatial)

- Les 12 modèles de l’atelier (avion de ligne, turboréacteur, Open Fan, lanceur, hélicoptère, avion à hydrogène, satellite, station spatiale, capsule, rover martien, lanceur réutilisable, matériaux) en anglais, espagnol, allemand, italien et portugais : nom des pièces, rôle, matériau, fabrication, geste du prototypiste, « le savais-tu », faits datés, présentations, noms des animations, textes et crédits des modèles réalistes (NASA, vinish.dev — titres des modèles gardés), fiche de la pièce et quiz « trouve la pièce ». 629 textes × 5 langues.
- Même mécanisme que l’univers, le bâtiment et la galerie (js/trad-3d/atelier-xx.js, chargé seulement dans la langue choisie, gardé hors ligne une fois l’atelier ouvert). En français, le message du quiz reste mot pour mot le même.
- Correction : sur un modèle réaliste (hélicoptère notamment), choisir une pièce faisait planter le rendu (« Cannot read properties of undefined (reading 'value') ») : la surbrillance ajoutait un émissif à un matériau sans éclairage. La pièce choisie est maintenant teintée en bleu à la place.
- Reste à traduire : l’atlas anatomique.
- Test v15.47 (tables complètes et identiques, chaque texte des données et du code couvert, chargement de bout en bout en allemand, clés techniques intactes, français inchangé, correction du rendu) ; test navigateur test-langue-3d.py : vérifie aussi l’atelier en italien.
- Résultat : suite complète 826 ✔ / 0 ✘ ; test navigateur test-langue-3d.py 6/6.

## Version 15.46 — 🌍 Galerie 3D traduite (espace et aéronautique)

- Les 89 fiches de la galerie (stations, télescopes, rovers, sondes, satellites, plateformes, CubeSats, étages de fusées, hélicoptères, avions, drone, montgolfière) en anglais, espagnol, allemand, italien et portugais : nom, présentation, quatre faits, encart « métier », familles, crédits (NASA, vinish.dev, Space Radar — les titres des modèles restent ceux de leurs auteurs) et le quiz « reconnais l’engin ». 642 textes × 5 langues.
- Même mécanisme que l’univers et le bâtiment (js/trad-3d/galerie-xx.js, chargé seulement dans la langue choisie, gardé hors ligne une fois la galerie ouverte).
- Reste à traduire : l’atelier du prototypiste et l’atlas anatomique.
- Test v15.46 (tables complètes et identiques, chaque texte des données couvert, chargement de bout en bout en italien, crédits, français inchangé) ; test navigateur test-langue-3d.py : vérifie aussi les fiches de la galerie (6/6).
- Résultat : suite complète 824 ✔ / 1 ✘ — l’échec (v14.34 cherchait « Score : » écrit en dur dans le quiz, désormais traduit) a été corrigé puis relancé : v14.34 et v15.46 ✔ (825 tests au total).

## Version 15.45 — 🔥 Chaudière murale d’après le matériel réel

- À l’échelle d’une chaudière gaz murale à condensation du commerce (≈ 40 × 70 × 30 cm ; 1 m = 7 unités), sur un mur.
- Carrosserie en tôle laquée (capot avant, flancs, dessus) ; dos en tôle ; chambre étanche (caisson sombre, transparent pour voir dedans).
- Échangeur : spirale de tube inox (9 spires) dans une virole, fond arrière, piquages départ et retour ; brûleur : cylindre de grille perforée dans l’axe, couronne de petites flammes bleues, porte avec électrodes d’allumage.
- Ventilateur prémix (volute, turbine, moteur) accolé au brûleur, alimenté par la vanne gaz (bloc noir à deux bobines) ; ventouse concentrique 60/100 : manchon, coude à 90° vers l’arrière, traversée du mur et rosace.
- Vase d’expansion plat vertical contre le dos, avec sa valve de gonflage ; bloc hydraulique : circulateur à rotor noyé (volute en fonte, orifices et écrous, tête ailetée, façade avec voyant), vanne 3 voies motorisée, échangeur à plaques sanitaire, soupape de sécurité à bouton rouge ; siphon des condensats transparent et son évacuation ; boîtier de commande (écran, boutons, manomètre à aiguille).
- Cinq raccords sous l’appareil (départ, eau chaude, gaz, eau froide, retour) avec robinets en laiton et poignées de couleur, puis tubes cuivre vers le mur.
- L’eau du chauffage suit son vrai chemin : retour → circulateur → échangeur → vanne 3 voies → départ.
- Mêmes pièces, mêmes textes, mêmes traductions qu’avant ; l’examen d’une pièce et le zoom fonctionnent pareil.
- Test v15.45 ; test navigateur test-examen-batiment.py : 9/9.
- Résultat : au premier passage complet, 824 tests passent et 0 échoue.

## Version 15.44 — 🔧 Climatiseur split et circuit frigorifique d’après le matériel réel

- Demande : « je veux quelque chose proche du réel, pas une fantaisie » (aspect des pièces, proportions). Pas de modèle 3D libre téléchargeable depuis ici (Sketchfab demande un compte) : les maquettes sont refaites d’après des appareils du commerce, toujours générées dans l’appli.
- Climatiseur split à l’échelle (1 m = 3,2 unités) : unité intérieure ≈ 80 × 28 × 20 cm posée à 2,2 m sur le mur du fond ; unité extérieure ≈ 80 × 55 × 28 cm sur plots antivibratiles, à 15 cm de la façade ; mur de 25 cm et fourreau ; liaisons gaz et liquide sous isolant qui sortent à l’arrière de l’unité intérieure, traversent le mur et longent la façade jusqu’aux vannes de service ; évacuation PVC jusqu’au sol.
- Pièces réalistes : batteries à ailettes d’aluminium serrées et tubes de cuivre en épingle avec coudes en U (échangeur intérieur replié en trois pans autour du tambour ; batterie extérieure en L au dos et sur le côté) ; tambour tangentiel à lames et disques ; filtres en nid d’abeille ; hélice à pales en faucille vrillées derrière une grille ronde ; façade en tôle percée ; cloison entre chambre de l’hélice et chambre du compresseur ; compresseur rotatif (virole noire, fonds bombés, capot de bornes, silentblocs, bouteille anti-coups de liquide reliée par l’aspiration) ; vanne 4 voies en laiton avec bobine pilote ; détendeur électronique à moteur pas à pas ; vannes de service en laiton ; tuyauteries de cuivre internes.
- Le fluide circule dans le vrai sens selon le mode : en froid, compresseur → vanne 4 voies → batterie extérieure → détendeur → liaison liquide → échangeur intérieur → liaison gaz → bouteille ; en chauffage, le sens s’inverse entre la vanne 4 voies et les deux échangeurs (le refoulement et l’aspiration du compresseur gardent le leur). Couleurs par tronçon (gaz chaud, liquide tiède, mélange froid, gaz froid).
- Circuit frigorifique (schéma de base) : compresseur rotatif réel, batteries aluminium-cuivre, détendeur thermostatique en laiton avec tête à membrane, capillaire et bulbe posé sur la sortie de l’évaporateur.
- Vue éclatée réglée pour la nouvelle échelle (rien ne sort du cadre, la batterie extérieure ne rentre plus dans la façade).
- Restent à refaire de la même façon : la chaudière murale, puis le tableau électrique.
- Test v15.44 ; test navigateur test-examen-batiment.py étendu (mode chauffage, circuit frigorifique) : 9/9, aucune erreur.
- Résultat : au premier passage complet, 823 tests passent et 0 échoue.

## Version 15.43 — 🔧 Atelier du bâtiment : la pièce sort, zoom petit à petit

- Demande : « quand je clique sur les pièces, j’aimerais que cela apparaisse, dans le même esprit que le corps humain » et « qu’on puisse agrandir petit à petit ».
- Toucher une pièce (sur la maquette ou dans la liste) la fait sortir de sa place comme on la démonterait (dans le sens de sa vue éclatée : un disjoncteur glisse vers l’avant hors du rail), sans s’envoler — demande « quelque chose proche du réel, pas une fantaisie » ; tout le reste devient presque transparent ; la caméra vient vers elle en douceur. Bloc « 🔍 Examen » : coupe de la pièce de 0 à 100 % (vue de l’intérieur, côté caméra) et « ↩ Revenir à l’ensemble » (ou touche Échap). Toucher une autre pièce passe directement à elle. Le quiz et le changement de maquette remettent tout en place.
- Zoom de 0 à 100 % à droite, comme l’atlas et l’atelier du prototypiste : boutons + / − (5 % par appui, appui long pour continuer), glissière, molette ou pavé tactile (environ 4 % par cran, en douceur), pincer à deux doigts sur téléphone. Croix de déplacement et recentrage dessous.
- Textes du bloc d’examen et du zoom déjà traduits dans les 5 langues.
- Test v15.43 et test navigateur outils/tests-navigateur/test-examen-batiment.py (9/9 : zoom qui avance, examen ouvert, coupe, retour, autre maquette, quiz qui quitte l’examen, aucune erreur).
- Résultat : au premier passage complet, 822 tests passent et 0 échoue.

## Version 15.42 — 🌍 Fiches 3D traduites : système solaire et atelier du bâtiment

- Système solaire et univers : toutes les fiches traduites en anglais, espagnol, allemand, italien et portugais — Soleil, planètes, planètes naines, comète, lunes, étoiles voisines, galaxies, nébuleuses, textes de chaque échelle et « Voir l’intérieur » (couches de chaque astre). 386 textes de données + 33 textes composés par le code (« Lune de… », « 1 seconde = … », étiquettes de l’univers, retours du quiz).
- Atelier du bâtiment : les 4 maquettes (tableau électrique, chaudière, climatiseur split, circuit frigorifique) — noms des pièces, rôles, conseils, présentations, faits, étiquettes peintes sur les maquettes (INTÉRIEUR / EXTÉRIEUR, J/N…), zones HP/BP et retours du quiz : 185 textes. Les repères techniques (C16, 40 A 30 mA, R32…) restent tels quels.
- Fonctionnement : js/langue-3d.js charge, seulement dans la langue choisie, js/trad-3d/<espace>-<langue>.js (balise data-trad), avant les données ; TRADUIRE_3D() traduit les données sur place (clés techniques exclues, nom français gardé dans nomFr) et T() traduit les textes composés. En français, aucun fichier en plus n’est téléchargé. Les fichiers de traduction ne sont gardés hors ligne qu’une fois l’espace ouvert.
- Les nombres suivent la langue en anglais (0.39 AU, 12,742 km) ; unité astronomique en AE en allemand.
- Français corrigé au passage : « Il protège le circuit de les prises / de le lave-linge » devient « des prises », « du lave-linge ».
- Flèches de déplacement (DÉPLACER, aides des boutons) traduites dans les 5 espaces.
- Reste à traduire : galerie spatiale, atelier du prototypiste, atlas anatomique.
- Test v15.42 (tables complètes et identiques dans les 5 langues, chaque texte des données couvert, chargement de bout en bout en allemand, français inchangé) ; test v15.38 adapté (le retour « 😅 Presque » passe par T()). Test navigateur test-langue-3d.py : vérifie aussi les fiches de l’univers et que chaque texte des 4 maquettes du bâtiment a sa traduction (6/6).
- Résultat : au premier passage complet, 821 tests passent et 0 échoue.

## Version 15.41 — 💶 Budget mensuel de l’IA

- Nouveau fichier serveur-php/ia-budget-lib.php, branché dans ami_claude() : chaque réponse de Claude donne ses jetons exacts (bloc « usage ») ; le serveur les note par mois, modèle et fonction, avec le coût estimé selon les tarifs publics d’Anthropic (Opus 5.5 : 4 $ / 20 $ le million de jetons, Sonnet 5.5 : 2 $ / 10 $, Haiku 5.5 : 0,10 $ / 0,50 $, ×5 au-delà de 100 000 jetons lus ; recherche web 10 $ les 1 000).
- Plafond mensuel (20 $ par défaut, réglable dans le coin admin ou par ia_plafond_mensuel_usd) : à 80 %, Opus passe sur Sonnet ; à 90 %, tout passe sur Haiku ; à 100 %, plus aucun appel jusqu’au 1er du mois suivant (vérifié avant l’envoi ; les plumes sont rendues par les points d’entrée, l’appli affiche « pas disponible pour l’instant »).
- E-mail facultatif à 80 % puis à 100 % (ia_alerte_email).
- Coin admin : nouvelle section « 💶 Budget IA du mois » (dépense, état, tableau par fonction et modèle, coût par appel, mois précédents) et réglage du plafond. etat.php (public) dit seulement si l’IA est en pause, sans montant.
- « Réexplique-moi » (explique.php, rien de personnel envoyé) : une notion déjà réexpliquée dans la même langue est resservie pendant 30 jours, sans appel ni plumes. Aucune autre fonction ne resservira de réponse : elles contiennent le travail ou le texte de l’enfant.
- Mise en cache des consignes (prompt caching) étudiée et écartée : toutes les consignes font moins de 1 024 jetons, sous le minimum de l’API ; elle n’apporterait rien.
- ia-budget-lib.php est interdit d’accès direct (.htaccess). Tables ami_ia_conso et ami_ia_cache ajoutées à schema.sql (et créées toutes seules au premier appel).
- Nouveau test tests/budget-ia.test.js sur le vrai serveur PHP et une base SQLite (11 vérifications : comptage, paliers 80 / 90 %, pause sans appel au plafond, etat.php sans montant, réponse resservie, admin) ; ajouté à npm test. Nouveau test v15.41 dans jeu.test.js.
- Résultat : au premier passage complet, 820 tests passent et 0 échoue ; tests/budget-ia.test.js : 11 sur 11 ; tests/accord-ia.test.js : 35 sur 35.

## Version 15.40 — 🌍 Les espaces 3D dans la langue de l’appli

- Nouveau fichier js/langue-3d.js, chargé par les cinq espaces 3D (atelier du bâtiment, atelier du prototypiste, système solaire, galerie spatiale, atlas anatomique). Il reprend la langue d’interface du profil d’Ami des mots (ou ?lang=xx) et traduit en anglais, espagnol, allemand, italien et portugais : titres de page, en-têtes, boutons, cases à cocher, menus, messages de chargement, consignes, avertissements, crédits et boutons du quiz (170 textes × 5 langues).
- Les textes qui changent en cours de route (« ⏹️ Arrêter le quiz », « ▶ Faire battre », échelles de l’univers…) sont traduits dès qu’ils apparaissent.
- Pas encore traduit : les fiches détaillées (descriptions des pièces, des organes, des astres, des engins), les noms des pièces et les retours détaillés du quiz. Ils restent en français ; ce sera la prochaine étape, page par page.
- En français, rien ne change.
- Nouveau test v15.40 et test navigateur outils/tests-navigateur/test-langue-3d.py (6/6 : une page par langue, plus le français).
- Résultat : au premier passage complet, 819 tests passent et 0 échoue.

## Version 15.39 — ✨ Ultra dans la 3D : halo lumineux, contours lissés, caméra cinéma

- Nouveau module partagé `js/ultra-3d.js`, branché sur l’**atelier du bâtiment**, le **système solaire et l’univers** et la **galerie 3D espace et aéronautique** (l’atlas du corps humain et l’atelier du prototypiste avaient déjà leur mode Ultra).
  - **Système solaire et galerie** : halo lumineux (bloom) seulement sur ce qui brille vraiment (le Soleil, les réacteurs…), anticrénelage SMAA, image intermédiaire en haute dynamique, puis tone mapping ACES et sRGB appliqués une seule fois à la sortie.
  - **Atelier du bâtiment** : les maquettes ont beaucoup de carrosseries transparentes, que le post-traitement rendait laiteuses (essai comparé en capture). Ultra y garde donc le rendu direct et monte la finesse : définition d’écran complète (jusqu’à 3) et ombres en 4096 × 4096.
  - **Arrivée de caméra cinéma** à l’ouverture d’un modèle (bâtiment, galerie) : la caméra arrive de plus loin en tournant et se pose en douceur. Toucher la vue l’arrête. Rien ne bouge si l’appareil demande de réduire les animations.
  - **Qualité adaptative** : l’atelier du bâtiment la reçoit (elle existait déjà ailleurs). Si l’appareil n’arrive plus à suivre, la définition baisse puis Ultra s’éteint tout seul.
  - Case **« ✨ Ultra »** dans l’affichage : allumée par défaut sur ordinateur, éteinte sur téléphone, choix gardé. « ?ultra=1 » ou « ?ultra=0 » dans l’adresse force le choix (captures).
- Vérifié dans Chrome sans carte graphique : sur les trois pages, avec et sans Ultra, la case suit l’adresse et il n’y a aucune erreur de page ; les quiz de la v15.38 repassent (3 sur 3). Nouveau script `outils/tests-navigateur/test-ultra-3d.py` (captures avant/après). Le rendu final se juge sur un vrai écran avec carte graphique.
- Avec Ultra, le Soleil apparaît blanc et éclatant avec un halo orangé, plus proche de sa vraie couleur, au lieu du disque jaune ; la case permet de comparer.
- Nouveau test v15.39. Un premier passage complet a trouvé 1 échec : le vieux test v14.29 cherchait « rendu.render » juste après la mise à jour du zoom du système solaire ; le rendu passe maintenant par « ultra.rendre() », le test l’accepte (l’ordre zoom puis rendu reste vérifié).
- Résultat : au second passage complet, 818 tests passent et 0 échoue.

---

## Version 15.38 — 🎯 Quiz dans la 3D et boutons 🧊 pour les métiers du bâtiment

- 🎯 **Quiz « trouve la pièce »** dans l’**atelier du bâtiment** (tableau électrique, chaudière, climatiseur, circuit frigorifique) et l’**atelier du prototypiste** (avion, fusées, drones…), et **« trouve l’astre »** dans le **système solaire** (le Soleil, les planètes et les planètes naines).
  - Une pièce (ou un astre) est demandée ; on la touche sur le modèle. Pendant le quiz, les noms et la liste des pièces sont masqués, et le survol affiche « ❓ ».
  - Bonne réponse : « ✅ Exact », la pièce brille en vert (ou la caméra vole jusqu’à l’astre). Erreur : « 😅 Presque : ça, c’est… », avec le rôle de la pièce touchée (la confusion est expliquée, jamais la personne), puis la bonne pièce est montrée.
  - Score affiché ; toutes les pièces passent une fois avant de revenir ; changer de maquette relance le quiz.
  - L’atlas du corps humain et la galerie NASA avaient déjà leur quiz : ils ne changent pas.
- 🧊 **Boutons « Voir en 3D » sur les 30 chapitres du bâtiment**, à ta demande : électricité, éclairage, IRVE, photovoltaïque… → tableau électrique ; chauffage, gaz, eau chaude, émetteurs, ventilation… → chaudière ; climatisation, pompe à chaleur, géothermie → climatiseur ; froid → circuit frigorifique. Le bouton « 🌐 3D » du choix de la classe reste. Le test v15.08, qui interdisait ces boutons, suit la nouvelle décision.
- Nouveau test v15.38 ; nouveau test en vrai navigateur `outils/tests-navigateur/test-quiz-3d.py` (Chrome sans carte graphique) : sur les trois pages, une bonne réponse puis une erreur donnent bien « ✅ », « 😅 » et « Score : 1 / 2 », sans aucune erreur de page (3 sur 3).
- Un premier passage complet a trouvé 1 échec : le vieux test v14.58 vérifie la fin exacte du chargement d’un modèle de l’atelier, que la relance du quiz modifiait. La relance est déplacée au début du chargement ; v14.58 repasse.
- Résultat : au second passage complet, 817 tests passent et 0 échoue.

---

## Version 15.37 — Programme portugais complet : Português, História, Ciências et Filosofia à 30 capítulos par classe

- 🇵🇹 Quatre matières du programme portugais gagnent chacune **29 capítulos**, rédigés en portugais européen : Português (grammaire, écriture, littérature des cantigas à Saramago), História (de la Préhistoire au monde actuel), Ciências (biologie, géologie, physique et chimie) et Filosofia (lycée seulement).
- Chaque matière atteint ainsi **au moins 30 capítulos dans chaque classe** (de la 6e à la Tle ; Filosofia de la 2nde à la Tle).
- Chaque capítulo a 20 questions avec trois erreurs commentées et une règle, et une **ficha** en portugais (l’essentiel, un exemple en quatre étapes, une méthode, trois pièges).
- Aucune question ne reprend mot pour mot une question déjà présente ; les rares formulations proches ont été précisées (« Em Português, … », « Em História, … », « Em Ciências, … », « Em Filosofia, … »).
- Contenus de santé et de reproduction strictement éducatifs ; aucune citation longue, aucun vers postérieur à 1929.
- Le vieux test v6.82 comptait tous les chapitres portugais (140) : il compte désormais les chapitres d’origine, le palier 30 étant vérifié par le nouveau test v15.37.
- Un premier essai ciblé du test v15.37 a trouvé une question de Ciências identique à une question déjà présente (« Uma solução com pH 3 é… ») : elle a été reformulée, puis v15.37 et v6.82 passent (2 sur 2).
- Comme les autres programmes étrangers, ces capítulos sont **à faire relire par des professeurs portugais**.
- Résultat : au passage complet, 816 tests passent et 0 échoue.

---

## Version 15.36 — Programme américain complet : ELA, history, science et geography à 30 chapters par classe ; « du CP au bac »

- 🇺🇸 Quatre matières du programme américain gagnent chacune **29 chapters**, rédigés en anglais : English Language Arts, U.S. history, science (life, earth and physical science) et geography.
- Chaque matière atteint ainsi **au moins 30 chapters dans chaque classe**, de la 6e (Grade 6) à la Tle (Grade 12).
- Chaque chapter a 20 questions avec trois erreurs commentées et une règle, et une **study sheet** en anglais (l’essentiel, un exemple en quatre étapes, une méthode, trois pièges).
- Aucune question ne reprend mot pour mot une question déjà présente ; les rares formulations proches ont été précisées (« In US geography, … », etc.).
- Comme les autres programmes étrangers, ces chapters sont **à faire relire par des professeurs américains**.
- 🎒 Depuis l’arrivée du CP (v15.27 à v15.29), l’accueil et les écrans annonçaient encore « du CE1 au bac » : ils disent maintenant **« du CP au bac »** (accueil, matières, maths, anglais, choix du pays France), et la traduction anglaise passe de « Year 3 » à « Year 2 ». Les tests v8.9, v13.16 et v13.18 suivent ce nouveau texte.
- Résultat : au passage complet, 815 tests passent et 0 échoue.

---

## Version 15.35 — Programme allemand complet : Deutsch, Geschichte, Naturwissenschaften et Erdkunde à 30 Kapitel par classe

- 🇩🇪 Quatre matières du programme allemand gagnent chacune **29 Kapitel**, rédigés en allemand : Deutsch, Geschichte, Naturwissenschaften (Biologie, Physik, Chemie) et Erdkunde.
- Chaque matière atteint ainsi **au moins 30 Kapitel dans chaque classe**, de la 6e à la Tle.
- Chaque Kapitel a 20 questions avec trois erreurs commentées et une règle, et un **Merkblatt** en allemand (l’essentiel, un exemple en quatre étapes, une méthode, trois pièges).
- Aucune question ne reprend mot pour mot une question déjà présente ; les rares formulations proches ont été précisées (« Im Fach Erdkunde: … », etc.).
- Quelques faits ont été vérifiés et corrigés pendant la rédaction (Francfort n’est pas sur le Rhin, la France est le plus grand pays de l’UE, etc.).
- Comme les autres programmes étrangers, ces Kapitel sont **à faire relire par des professeurs allemands**.
- Résultat : au passage complet, 814 tests passent et 0 échoue.

---

## Version 15.34 — Programme espagnol complet : lengua, historia, ciencias et filosofía à 30 capítulos par classe

- 🇪🇸 Quatre matières du programme espagnol gagnent chacune **28 capítulos**, rédigés en espagnol : lengua castellana y literatura, geografía e historia, ciencias (biología, física y química) et filosofía (lycée seulement).
- Chaque matière atteint ainsi **au moins 30 capítulos dans chaque classe** (de la 6e à la Tle ; filosofía de la 2nde à la Tle).
- Chaque capítulo a 20 questions avec trois erreurs commentées et une règle, et une **ficha de curso** en espagnol (l’essentiel, un exemple en quatre étapes, une méthode, trois pièges).
- Aucune question ne reprend mot pour mot une question déjà présente ; les rares formulations proches ont été précisées (« En lengua, … », « En historia, … », « En ciencias, … », « En filosofía, … »).
- Les questions d’orthographe ont été écrites en contexte, pour ne jamais donner la réponse dans l’énoncé.
- Comme les autres programmes étrangers, ces capítulos sont **à faire relire par des professeurs espagnols**.
- Résultat : au passage complet, 813 tests passent et 0 échoue.

---

## Version 15.33 — Programme italien complet : storia, scienze et filosofia à 30 capitoli par classe

- **Storia ed educazione civica** : 28 capitoli de plus, écrits en italien (méthode historique, préhistoire, civilisations anciennes, Grèce, Rome, Italie préromaine, Moyen Âge, communes, Renaissance, découvertes, Réforme, Lumières, Napoléon, Risorgimento, Unité, Italie libérale, deux guerres mondiales, fascisme, République et Constitution, boom économique, guerre froide, Europe, éducation civique, monde contemporain).
- **Scienze** : 28 capitoli de plus en italien (méthode, matière, eau, air, cellule, classification, plantes, invertébrés, vertébrés, écosystèmes, corps humain, génétique, évolution, forces, énergie, lumière et son, électricité, atomes, réactions, volcans, roches, système solaire, univers, climat).
- **Filosofia** (licei) : 28 capitoli de plus en italien, des présocratiques aux philosophes du XXe siècle, avec éthique, logique, esthétique et un chapitre sur les philosophes femmes.
- Chaque capitolo a 20 questions et sa fiche (essentiel, exemple, méthode, pièges, petite blague de Plumo).
- Aucune question ne reprend mot pour mot une question déjà présente ; les rares formulations proches ont été précisées (« In storia, … », « In scienze, … », « In filosofia, … »).
- Comme les autres programmes étrangers, ces capitoli sont **à faire relire par des professeurs italiens**.
- Le vieux test v6.81 comptait encore tous les chapitres des sciences italiennes : il ne compte plus que les chapitres de base, le palier 30 étant vérifié par le test v15.33.
- Résultat : au passage complet, 811 tests passent et 1 échoue (v6.81, compte figé) ; après correction, v6.81 et les tests voisins (v6.80, v6.82, v10.99, v15.32, v15.33) passent (6 sur 6, 0 échec).

---

## Version 15.32 — Programme italien : l’italiano atteint 30 capitoli dans chaque classe

- **28 nouveaux capitoli d’italiano** (`js/pays-italie-30-1.js`, 560 questions), écrits directement en italien et non traduits du français. Chaque capitolo a sa scheda di studio, dans `js/cours-fiches-pays-it-30-1.js`. Tous sont ouverts de la 6e à la terminale (scuola media et scuola superiore). Chaque classe passe ainsi de 2 à 30 capitoli.
  - Grammaire : articoli e nomi, aggettivi, pronomi, verbo, congiuntivo e condizionale, analisi logica, analisi del periodo, ortografia e punteggiatura, lessico e modi di dire.
  - Littérature : Dante, Petrarca e Boccaccio, Rinascimento, Goldoni e l’Illuminismo, Foscolo, Leopardi, Manzoni, Verga, Pascoli e D’Annunzio, Pirandello e Svevo, poesia e narrativa del Novecento, letteratura per ragazzi, epica classica, scrittrici italiane.
  - Écriture : tipi di testo, metrica e figure retoriche, scrivere bene (prima prova), storia e varietà della lingua.
- Aucune question ne reprend mot pour mot une question déjà présente.
- Comme les autres programmes étrangers, ces capitoli sont **à faire relire par des professeurs italiens**.
- Le test v6.80 compte désormais à part les capitoli du palier 30, qui ont leur propre test v15.32.
- Résultat : les 811 tests passent (0 échec), en un seul passage.

---

## Version 15.31 — La Culture atteint 30 chapitres dans chaque classe, du CM1 à la terminale

- **47 nouveaux chapitres de Culture** de 20 questions expliquées (940 questions), avec une fiche par chapitre et des noms traduits dans 5 langues. Les questions sont en français :
  - **du CM1 à la 6e** (`js/mat-culture-cm-6e-30-1.js`, 29 chapitres). La Culture n’y avait qu’un chapitre par classe. Les thèmes : peintres célèbres, monuments de France et du monde, châteaux et chevaliers, contes et légendes, grands musées, art de la Préhistoire, bande dessinée, fêtes et traditions de France, sculptures, instruments, grands compositeurs, danse, cirque, théâtre et marionnettes, cinéma d’animation, voix et opéra, musiques du monde, drapeaux, capitales d’Europe, fêtes du monde, cuisines du monde, jeux et jouets, symboles de la République, métiers, explorateurs, objets du quotidien, protection de la nature, monnaies ;
  - **de la 5e à la terminale** (`js/mat-culture-5e-tle-30-1.js`, 18 chapitres). Ces classes avaient 12 chapitres. Les thèmes : art moderne et contemporain, design et mode, photographie, architecture moderne, patrimoine mondial, littératures du monde, jazz et blues, rock et chanson, musiques urbaines et électro, cinéma du monde, opéra et ballet, jeu vidéo, organisations internationales, gastronomie, prix Nobel, figures des droits humains, grandes villes du monde, médias.
- Les nouveaux chapitres se rangent dans les trois domaines existants : « Arts et patrimoine », « Musique, cinéma et scène », « Monde et société ».
- Aucune question ne reprend mot pour mot une question déjà présente. 93 questions proches d’autres matières commencent par « Repère culture : ». Parmi elles, 65 reprenaient au départ mot pour mot une question existante, et 28 en étaient très proches.
- Nouveaux tests `v15.31`, un par lot.
- Résultat : les 810 tests passent (0 échec), en un seul passage.

---

## Version 15.30 — Les Défis atteignent 30 chapitres dans chaque classe, du CM1 à la terminale

- **72 nouveaux chapitres de Défis** de 20 questions expliquées (1 440 questions), avec une fiche par chapitre et des noms traduits dans 5 langues. Les questions sont en français :
  - **CM1 et CM2** (`js/mat-defis-cm-30-1.js`, 24 chapitres) : énigmes, calcul mental, grands nombres, fractions, heures et durées, argent, suites, codes secrets et robots, orthographe, conjugaison, expressions, mots savants, histoire, tour du monde, sciences, corps humain, espace, animaux, inventions, sport, géométrie, mesures, anglais, arts et musique ;
  - **collège, de la 6e à la 3e** (`js/mat-defis-college-30-1.js`, 24 chapitres) : logique, puissances, proportions, géométrie, hasard et statistiques, physique-chimie, vivant et évolution, figures de style, racines grecques et latines, histoire, citoyenneté, climat, numérique, astronomie, grands auteurs, arithmétique, équations, anglais, arts, le monde en chiffres, santé, grandes découvertes, économie, mythologies ;
  - **lycée, de la 2nde à la terminale** (`js/mat-defis-lycee-30-1.js`, 24 chapitres) : analyse, probabilités, trigonométrie, physique, chimie, génétique et immunité, planète Terre, philosophie, littérature, XXe siècle, géopolitique, économie, droit, Python, anglais, astrophysique, science et IA, arts et cinéma, orientation, raisonnement, médias, langues du monde, sport, culture générale.
- Chaque classe passe ainsi de 6 à 30 chapitres de Défis.
- Aucune question ne reprend mot pour mot une question déjà présente. 283 questions proches d’autres matières commencent par « Défi CM : », « Défi collège : » ou « Défi lycée : ». Parmi elles, 222 reprenaient au départ mot pour mot une question existante, et 61 en étaient très proches.
- **Le parcours défis et ses badges** restent fondés sur les six défis d’origine de chaque classe (`js/mod-defis-parcours.js`). Les chapitres du palier 30 n’y entrent pas, pour que le badge or reste atteignable.
- Nouveaux tests `v15.30`, un par lot. Les anciens tests qui comptaient les chapitres de Défis portent désormais sur les défis d’origine. Le total des chapitres de Défis passe à 126.
- Résultat : les 808 tests passent (0 échec), en un seul passage.

---

## Version 15.29 — Le CP dans toutes les matières, et le palier 30 pour cinq parcours

- **Classe de CP, 4 nouvelles matières** de 30 chapitres de 20 questions chacune, avec une fiche par chapitre et des noms traduits dans 5 langues :
  - **sciences du vivant** (`js/mat-svt-cp-30-1.js`) : vivant, animaux, plantes, corps, hygiène, nature ;
  - **physique** (`js/mat-physique-cp-30-1.js`) : eau, aimants, air, ombre, sons, matériaux, électricité, roues, équilibre, numérique ;
  - **histoire-géographie** (`js/mat-histoire-cp-30-1.js`) : temps, calendrier, famille, autrefois, Préhistoire, châteaux, se repérer, France, monde, métiers, vivre ensemble, numéros d’urgence ;
  - **anglais** (`js/mat-langlais-cp-30-1.js`) : saluer, se présenter, couleurs, nombres jusqu’à 20, animaux, corps, objets, jeux, questions.
- **Palier 30 atteint pour cinq parcours** :
  - astrophysicien, de la 3e à l’après-bac : +27 chapitres (`js/mat-astrophysicien-30-1.js`) ;
  - mathématicien en 1re : +5 chapitres (`js/mat-mathematicien-30-1.js`) ;
  - sophrologue en 2nde et 1re : +12 chapitres (`js/mat-sophrologue-30-1.js`) ;
  - anglais après le bac : +19 chapitres (`js/mat-langlais-sup-30-1.js`) ;
  - médecine clinique en terminale : +29 chapitres éducatifs, qui ne remplacent pas un avis médical (`js/mat-medecine-clinique-tle-30-1.js`).
- En tout, 4 240 nouvelles questions (212 chapitres). Aucune ne reprend mot pour mot une question déjà présente. 236 questions proches d’autres parcours ont été reformulées, souvent en précisant le contexte (« En astronomie, … »). 45 questions presque identiques ont été réécrites à part.
- Les chapitres ajoutés ne réordonnent pas ceux des autres classes.
- Nouveaux tests `v15.29`, un par lot.
- **Chaque nouveau chapitre d’astrophysicien a sa vue 3D** (`js/jeu.js`, table `VUE_3D` : planète, Soleil, galaxie, ISS, télescope…), et **chaque chapitre de médecine clinique de terminale est relié à l’atlas anatomique** (`js/anatomie-3d-donnees.js` ; organes ciblés, ou vue d’ensemble pour les chapitres sans organe précis : éthique, études, épidémies…).
- Les nouveaux lots se chargent après les autres fichiers de leur matière, et leurs repères (`AMI_…_V1529`) ont des noms à eux : un premier essai réutilisait des noms déjà pris et cassait le test v14.68.
- Anciens tests mis à jour pour les nouveaux totaux : anglais Sup 30 chapitres, médecine clinique 91, mathématicien 76, astrophysicien 47, sophrologue 42 (840 questions), 733 fiches de SVT, physique et technologie. Les chapitres du palier 30 sont vérifiés par leurs propres tests v15.29.
- Résultat : les 805 tests passent (0 échec), en deux passages : 492 puis les 313 suivants, le premier passage ayant été interrompu par la limite de durée.

---

## Version 15.28 — Classe de CP : le français

- **La classe de CP arrive dans les matières** (`js/niveaux-primaire.js`) : on peut la choisir dans « Ma classe ». Une matière n’affiche l’onglet CP que si elle a des chapitres de CP.
- **30 chapitres de français de CP** de 20 questions expliquées (600 questions), avec une fiche chacun et des noms traduits dans les 5 langues (`js/mat-francais-cp-30-1.js`) :
  - **Lire les textes** : l’alphabet, voyelles et consonnes, les sons ou, on et an, oi, ch, in, au, eau et eu ; les syllabes, première lettre et premier son, les rimes, majuscules et minuscules, lire une phrase, comprendre une petite histoire.
  - **Vocabulaire** : couleurs, famille, école, corps, ranger les mots par familles, premiers contraires, maison, aliments.
  - **Orthographe** : mots-outils, ponctuation, remettre les mots dans l’ordre, un ou une, le ou la.
  - **Grammaire et verbe** : singulier et pluriel, la phrase, qui fait quoi, les verbes d’action.
- Questions très courtes, pensées pour être lues avec un adulte ; Plumo taquine l’erreur, jamais l’enfant.
- Aucune question n’est reprise d’un autre chapitre (18 doublons et 8 quasi-doublons reformulés).
- Les chapitres de CP s’ajoutent sans réordonner ceux des autres classes : un premier passage complet des tests avait signalé l’ordre du CM1 modifié (test `v13.13`), corrigé avant publication.
- Tests mis à jour : les matières commencent maintenant par le CP. Nouveau test `v15.28`.
- Résultats : passage complet de `tests/jeu.test.js` à 795 réussis et 1 échoué (`v9.1` : une ligne de fiche de trois lettres, « in. », trop courte) ; ligne corrigée (« Le son in. »), puis `v9.1`, `v9.0` et `v15.28` relancés : réussis.

---

## Version 15.27 — Classe de CP : les maths

- **Nouvelle classe : le CP**, devant le CE1, dans le coin maths (nom traduit dans les 5 langues).
- **30 chapitres de maths à l’infini** (`js/maths-primaire-cp.js`), énoncés tirés au hasard et corrections calculées, en 6 langues, avec une fiche de cours chacun (`js/cours-fiches-maths-cp.js`) :
  - **Nombres** : compter jusqu’à 10, compter jusqu’à 20 avec les rangées de 10, avant et après, le plus grand, le plus petit, dizaines et unités, suites de nombres.
  - **Calcul** : additions et soustractions jusqu’à 10, compléments à 10, additions en passant par 10, soustractions jusqu’à 20, doubles et moitiés, calculs avec les dizaines, ajouter et enlever un petit nombre jusqu’à 100, + 10 et − 10, paires qui font 10, le bon signe.
  - **Grandeurs** : euros, longueurs, heure pile, jours de la semaine, masses.
  - **Géométrie** : triangle, carré, rectangle, cercle ; à gauche, à droite ; petit quadrillage.
  - **Problèmes et données** : gagner et perdre, combien de plus, petit tableau.
- Les matières (français, questionner le monde, anglais) recevront leurs chapitres de CP dans les prochaines versions ; leur onglet CP n’apparaîtra qu’avec ces chapitres.
- « Préparer un contrôle » : le CP, comme le CE et le CM, ne revient dans les classes d’avant qu’en primaire et en 6e (sinon un élève de 3e se voyait proposer des chapitres de CP).
- Tests mis à jour : le coin maths compte 12 classes. Nouveau test `v15.27` (corrections recalculées, fiches, 6 langues). Vérification complète : 795 tests réussis, 0 échec (avec `--max-old-space-size=4800`).

---

## Version 15.26 — Objectif NASA : palier 30

- **17 nouveaux chapitres** de 20 questions expliquées (340 questions), de la seconde à l’après-bac, avec une fiche chacun et des noms traduits dans les 5 langues (`js/mat-nasa-30-1.js`) :
  - **Parcours** : l’Europe et la France dans l’espace (ESA, CNES, Ariane), le New Space.
  - **Exercices** : énergie à bord, rentrée atmosphérique et protection thermique, optique et lumière des astres, mécanique du vol spatial, données et communications spatiales.
  - **Culture spatiale** : télescopes spatiaux, exoplanètes, la course à l’espace, le programme Apollo, Jupiter, Saturne et leurs lunes, le Soleil et la météo de l’espace, comètes et astéroïdes, astronautes et pionnières.
  - **Géosciences (GEOPS)** : géologie de Mars, chercher la vie ailleurs.
- Objectif NASA : 30 chapitres en seconde (13 avant) et 37 de la première à l’après-bac (20 avant).
- Chaque nouveau chapitre a sa vue 3D (galerie NASA, atelier aéro ou univers), comme les autres chapitres de la matière.
- Aucune question n’est reprise d’un autre chapitre de l’appli (58 questions déjà posées ailleurs et 17 quasi-doublons reformulés).
- Nouveau test `v15.26`. Vérification complète : 794 tests réussis, 0 échec (avec `--max-old-space-size=4800`).

---

## Version 15.25 — Grandes écoles : palier 30

- **18 nouveaux chapitres** de 20 questions expliquées (360 questions), en terminale et après le bac, avec une fiche chacun et des noms traduits dans les 5 langues (`js/mat-grandes-ecoles-30-1.js`) :
  - **Les établissements** : Sciences Po et les IEP, les Écoles normales supérieures, les écoles vétérinaires, les écoles militaires d’officiers, les écoles d’art, de design et de création.
  - **Entraînement niveau concours** : biologie et géologie, sciences de l’ingénieur, géopolitique, philosophie, histoire contemporaine, mécanique, contraction de texte et note de synthèse.
  - **Réussir écrits, oraux et orientation** : s’organiser en prépa, l’entretien de motivation, étudier à l’étranger, l’alternance, financer ses études, les admissions parallèles.
- Grandes écoles : 30 chapitres en terminale (12 avant) et 34 après le bac (16 avant). La première (3 chapitres Parcoursup) reste une découverte.
- Aucune question n’est reprise d’un autre chapitre de l’appli (42 questions déjà posées ailleurs et 12 quasi-doublons reformulés). Les règles d’admission et les montants d’aides restent renvoyés aux sites officiels.
- Tests mis à jour : l’écran grandes écoles affiche 38 chapitres (test v10.94). Nouveau test `v15.25`.
- Vérification complète : 793 tests réussis, 0 échec (avec `--max-old-space-size=4800`).

---

## Version 15.24 — Aéronautique et spatial, grandes découvertes : palier 30

- **20 nouveaux chapitres** de 20 questions expliquées (400 questions), avec une fiche chacun et des noms traduits dans les 5 langues :
  - **Aéronautique et spatial** (10, `js/mat-aerospatial-30-1.js`, de la 3e à l’après-bac) : hélicoptères, planeurs et vol à voile, stations spatiales, explorer Mars, matériaux de l’aéronautique, sécurité aérienne, aéroports et contrôle aérien, pionniers et pionnières de l’air, aviation durable, débris spatiaux. Chaque chapitre est relié à une vue 3D existante (atelier aéro, galerie NASA ou univers).
  - **Grandes découvertes** (10, `js/mat-decouvertes-30-1.js`, de la seconde à l’après-bac) : probabilités, géométries nouvelles, électricité, lumière, matériaux nouveaux, histoire des vaccins, cerveau, climat, histoire de l’intelligence artificielle, histoire du chiffrement.
- Les deux parcours passent de 20 à 30 chapitres ; chaque nouveau chapitre rejoint son domaine.
- Aucune question n’est reprise d’un autre chapitre de l’appli (46 questions déjà posées ailleurs et 19 quasi-doublons reformulés).
- Contenu sur les vaccins et le cerveau : éducatif seulement, sans conseil médical.
- Tests mis à jour : l’aérospatial compte 30 chapitres (deux tests anciens). Nouveaux tests `v15.24`.
- Vérification complète : 792 tests réussis, 0 échec. Remarque : avec 3 000 Mo de mémoire, la suite complète manque de mémoire après environ 180 tests ; elle passe avec 4 800 Mo (`--max-old-space-size=4800`).

---

## Version 15.23 — Géophysicien, géologue et grand scientifique : palier 30

- **30 nouveaux chapitres** de 20 questions expliquées (600 questions), en terminale et après le bac, avec une fiche chacun et des noms traduits dans les 5 langues :
  - **Géophysicien** (10, `js/mat-geophysicien-30-1.js`) : mesurer les séismes, alerte et risque sismique, gravimétrie, magnétisme terrestre, géophysique des planètes, impacts et météorites, physique de l’atmosphère, observer la Terre depuis l’espace, marées et niveau des mers, eaux souterraines.
  - **Géologue** (10, `js/mat-geologue-30-1.js`) : métamorphisme, magmatisme, mouvements de terrain, ressources minérales et métaux critiques, stratigraphie et datations, paléontologie, littoral, karst et grottes, cycle géologique du carbone, récifs et sédiments marins.
  - **Grand scientifique** (10, `js/mat-scientifique-30-1.js`) : comment la science se publie, femmes de science, révolutions scientifiques, histoire de l’atome, énergie, mesurer le temps, l’infini, chaos et complexité, microbes, comment fonctionne internet.
- Les trois parcours passent de 20 à 30 chapitres ; chaque nouveau chapitre rejoint son domaine.
- Aucune question n’est reprise d’un autre chapitre de l’appli (84 questions déjà posées ailleurs et 29 quasi-doublons reformulés).
- Tests mis à jour : géologue compte 30 chapitres (test v14.x) ; les fiches `geophysicien/gph30-` (en français) sont exclues de v9.8, comme les gen30-. Nouveaux tests `v15.23`.
- Vérification complète : 789 tests réussis, 1 échec (v10.73, qui comptait les chapitres du géologue et voyait les 10 nouveaux). Correction : les chapitres geol30- sont exclus de ce comptage, comme les autres lots testés à part. Le test v10.73, relancé seul, réussit.

---

## Version 15.22 — Master et généticien : palier 30 après le bac

- **18 nouveaux chapitres** de 20 questions expliquées (360 questions), avec une fiche chacun et des noms traduits dans les 5 langues :
  - **Master** (8, après le bac, `js/mat-master-30-1.js`) : topologie et analyse fonctionnelle, optimisation et analyse numérique, immunologie et immunothérapies, oncologie moléculaire, droit de l’Union européenne, droit de la concurrence, mécanique quantique, relativité.
  - **Généticien** (10, terminale et après le bac, `js/mat-geneticien-30-1.js`) : ARN et expression des gènes, réplication et mutations, lois de Mendel, hérédité liée au sexe, sélection naturelle, spéciation et phylogénie, génétique des cancers, pharmacogénétique, CRISPR, PCR et empreintes génétiques.
- Master passe de 22 à 30 chapitres ; généticien de 20 à 30 après le bac et de 12 à 22 en terminale. Chaque nouveau chapitre rejoint son domaine. Contenu éducatif : pour toute question de santé, consulter un médecin.
- Médecine et infirmier comptent déjà plus de 30 chapitres après le bac ; leurs 4 et 5 chapitres de terminale sont des chapitres de découverte (histoire, nouveautés, avenir), laissés tels quels.
- Aucune question n’est reprise d’un autre chapitre de l’appli (63 questions déjà posées ailleurs et 15 quasi-doublons reformulés).
- Nouveaux tests `v15.22`.
- Test v9.8 : les fiches `geneticien/gen30-` (palier 30, en français) sont exclues de la liste des fiches expertes traduites en anglais, comme les `math30-`.
- Vérification complète : 784 tests réussis, 3 échecs, tous liés au nouveau lot : deux explications contenaient des mots que l’outil des faits datés classe comme « volatils » (« date de », « capacités »), ce qui faisait échouer v13.39 et v13.40, et les fiches gen30- n’étaient pas exclues de v9.8. Corrections : explications reformulées, exclusion ajoutée. Les tests v9.8, v13.39, v13.40 et `v15.22`, relancés seuls, réussissent.

---

## Version 15.21 — Enseignant, architecte et psychologie : palier 30

- **23 nouveaux chapitres** de 20 questions expliquées (460 questions), en terminale et après le bac, avec une fiche chacun et des noms traduits dans les 5 langues :
  - **Enseignant** (8, `js/mat-enseignant-30-1.js`) : école inclusive, laïcité et valeurs de la République, prévenir le harcèlement, enseigner l’oral, différencier, enseigner les langues, enseigner les sciences par l’investigation, accompagner l’orientation.
  - **Architecte** (8, `js/mat-architecte-30-1.js`) : concevoir le logement, acoustique, lumière naturelle, sécurité incendie et ERP, autorisations d’urbanisme, bois et matériaux biosourcés, transformer l’existant, architecture et numérique.
  - **Psychologie** (7, `js/mat-psychologie-30-1.js`) : attention et fonctions exécutives, sommeil et rythmes, motivation, personnalité, adolescence, psychologie des apprentissages, stress et adaptation.
- Enseignant et architecte passent de 22 à 30 chapitres, psychologie de 23 à 30, en terminale et après le bac ; chaque nouveau chapitre rejoint les chapitres de son domaine. Contenu éducatif : la psychologie ne remplace pas l’avis d’un professionnel.
- Aucune question n’est reprise d’un autre chapitre de l’appli (41 questions déjà posées ailleurs et 9 quasi-doublons reformulés).
- Nouveaux tests `v15.21`.
- Vérification complète : 785 tests réussis, 0 échec.

---

## Version 15.20 — Banque, juriste et ingénieur : palier 30

- **24 nouveaux chapitres** de 20 questions expliquées (480 questions), en terminale et après le bac, avec une fiche chacun et des noms traduits dans les 5 langues :
  - **Banque** (8, `js/mat-banque-30-1.js`) : fraude et blanchiment, la Bourse, obligations et taux, lire les comptes d’une entreprise, inclusion bancaire, déontologie bancaire, financer une création d’entreprise, finance comportementale.
  - **Juriste** (8, `js/mat-juriste-30-1.js`) : droit constitutionnel, libertés fondamentales, droit des biens, successions et libéralités, droit des sociétés, méthodologie juridique, la preuve, modes amiables.
  - **Ingénieur** (8, `js/mat-ingenieur-30-1.js`) : robotique, traitement du signal, systèmes embarqués, écoconception et cycle de vie, télécommunications, génie biomédical, l’ingénieur en entreprise, devenir ingénieur.
- Ces trois parcours passent de 22 à 30 chapitres en terminale et après le bac ; chaque nouveau chapitre rejoint les chapitres de son domaine. Contenu éducatif : aucun conseil en investissement, le droit évolue.
- Aucune question n’est reprise d’un autre chapitre de l’appli (80 questions déjà posées ailleurs et 16 quasi-doublons reformulés).
- Nouveaux tests `v15.20`.
- Vérification complète : 782 tests réussis, 0 échec.

---

## Version 15.19 — Études RH et métiers du bâtiment : palier 30

- **40 nouveaux chapitres** de 20 questions expliquées (800 questions), avec une fiche chacun et des noms traduits dans les 5 langues :
  - **Études RH**, terminale et après le bac (20, `js/mat-rh-30-2.js`) : entretiens professionnels, marque employeur et intégration, SIRH et données des salariés, discipline et sanctions, rupture du contrat et prud’hommes, protection sociale, management et motivation, communication interne, conduite du changement, mobilité internationale, handicap et emploi, alternance et stages, inspection du travail, taille et organisation des entreprises, indicateurs RH, histoire du droit du travail, qualités et éthique, IA et RH, carrières et mobilité, gestion des conflits.
  - **Métiers du bâtiment**, de la 3e à l’après-bac (20, `js/mat-batiment-30-2.js`) : plomberie, ventilation, photovoltaïque, domotique, éclairage, mesures et outils, habilitation électrique, tableau électrique, mise à la terre, recharge des véhicules électriques, eau chaude sanitaire et légionelles, émetteurs de chaleur, bois-énergie, thermique du bâtiment, lecture de plans, chantier et garanties, RGE et aides, méthode de dépannage, courants faibles et réseaux, géothermie et réseaux de chaleur.
- Études RH et métiers du bâtiment passent de 10 à 30 chapitres à chacun de leurs niveaux. Contenu éducatif : le droit et les aides évoluent, et toute intervention réelle demande une formation (une habilitation en électricité).
- Aucune question n’est reprise d’un autre chapitre de l’appli (53 questions déjà posées ailleurs et 11 quasi-doublons reformulés).
- Nouveaux tests `v15.19`.
- Vérification complète : 779 tests réussis, 0 échec.

---

## Version 15.18 — SNT et enseignement scientifique de 1re : palier 30

- **20 nouveaux chapitres** de 20 questions expliquées (400 questions), avec une fiche chacun et des noms traduits dans les 5 langues :
  - **SNT, seconde** (10, `js/mat-snt-30-1.js`) : la cryptographie, les moteurs de recherche, traces numériques et cookies, créer une page web (HTML et CSS), adresses IP, DNS et paquets, infox et désinformation, logiciels libres et licences, le smartphone, mots de passe et authentification, les jeux vidéo.
  - **Enseignement scientifique, première** (10, `js/mat-ens-sci-1re-30-1.js`) : les ondes électromagnétiques, couleur et vision, atomes et classification périodique, des atomes aux galaxies (échelles), mesurer les distances dans l’Univers, spectres et composition des étoiles, la formation du système solaire, l’ADN, l’énergie dans les écosystèmes, les modèles scientifiques.
- SNT passe de 20 à 30 chapitres en seconde, l’enseignement scientifique de 20 à 30 en première : toutes les matières du programme français, du CE1 à la terminale, ont désormais au moins 30 chapitres par niveau.
- Aucune question n’est reprise d’un autre chapitre de l’appli (73 questions déjà posées ailleurs et 28 quasi-doublons reformulés, souvent en petite situation concrète).
- Test v11.1 : 30 chapitres d’enseignement scientifique en 1re et 1 600 questions distinctes (+ 200).
- Nouveaux tests `v15.18`.
- Vérification complète : 773 tests réussis, 4 échecs, tous liés au nouveau lot d’enseignement scientifique : domaines pas regroupés (v14.68, v14.85, v14.86), ancien total de chapitres et réponses fausses trop brèves (v11.1). Corrections : le lot regroupe ses chapitres par domaine, les explications des mauvaises réponses sont plus détaillées, les totaux sont mis à jour. Les 4 tests et `v15.18`, relancés seuls, réussissent.

---

## Version 15.17 — Anglais en CE1, CE2 et CM1 : palier 30

- **33 nouveaux chapitres d’anglais** de 20 questions expliquées (660 questions), avec une fiche chacun et des noms traduits dans les 5 langues (`js/mat-langlais-p-30-1.js`) :
  - **CE1** (19) : les formes, les consignes de la classe, le petit-déjeuner, les petites bêtes, les animaux de la mer, les transports, la musique, au parc et à la récréation, l’anniversaire, la nature, ma chambre, le goûter, la politesse, les cinq sens, les métiers, les contes, les saisons, Londres, l’espace.
  - **CE2** (10) : ma journée, les pièces de la maison, décrire un animal, les sports, le Royaume-Uni, premier, deuxième et les dates, chez le médecin, les adjectifs contraires, au magasin, faire un portrait.
  - **CM1** (4) : le présent en -ing, pays et nationalités, demander son chemin, les fêtes du monde anglophone.
- L’anglais passe de 11 à 30 chapitres en CE1, de 20 à 30 en CE2 et de 26 à 30 en CM1.
- Questions posées en français, réponses en anglais britannique (avec les variantes américaines signalées dans les explications) ; aucune question n’est reprise d’un autre chapitre de l’appli (56 questions déjà posées ailleurs et 46 quasi-doublons reformulés ; les questions de bilan s’intitulent « En anglais, pour finir le chapitre « … », que faut-il retenir ? »).
- Nouveau test `v15.17`.
- Vérification complète : 775 tests réussis, 0 échec.

---

## Version 15.16 — SVT, physique, histoire-géographie et français au CE1 : palier 30

- **92 nouveaux chapitres** de 20 questions expliquées (1 840 questions) pour le CE1, avec une fiche chacun et des noms traduits dans les 5 langues :
  - **SVT** (27) : animaux de compagnie, bébés des animaux, maisons des animaux, déplacements, animaux polaires, savane, dinosaures, poissons, forêt, petites bêtes, fruits et graines, potager, parties du corps, hygiène, microbes et santé, bouger pour être en forme, reptiles, fleurs, forêt tropicale, désert, mer, montagne, cris des animaux, peau, plumes et écailles, lait, animaux menacés, animaux d’Australie.
  - **Physique** (28) : bulles de savon, couleurs, Lune, Soleil, planètes, papier et carton, bois, verre, métaux, plastique, matières au toucher, lourd et léger, mesurer des longueurs, feu et sécurité, dangers de la maison, rouler ou glisser, ressorts, miroirs, loupes, sable, flotte ou coule, volcans, roches, objets techniques, pile et circuit, outils, chaud et froid, états de l’eau.
  - **Histoire-géographie** (27) : jours de la semaine, mois, saisons, lire l’heure, moments de la journée, ma vie, jouets d’autrefois, maison d’autrefois, écriture à travers le temps, se repérer, lieux et personnes de l’école, commerces du quartier, piéton en sécurité, globe et planisphère, points cardinaux, bord de mer, grands explorateurs, Égypte des pharaons, Vikings, inventions, musée et archéologie, Jeux olympiques, histoire de l’argent, mesurer le temps, vie au Moyen Âge, voyager, lettre et courrier.
  - **Français** (10) : masculin et féminin des noms, pluriel des noms, contraires, lettres c et g, m devant m, b, p, lettres muettes, on ou ont, phrase négative, passé composé, pronoms personnels sujets.
- Au CE1, la SVT passe de 3 à 30 chapitres, la physique de 2 à 30, l’histoire-géographie de 3 à 30 et le français de 20 à 30.
- Questions écrites pour des enfants de 7 ans, souvent sous forme de petite scène concrète ; aucune question n’est reprise d’un autre chapitre de l’appli (147 questions déjà posées ailleurs et 55 quasi-doublons reformulés ; les questions de bilan s’intitulent « Pour finir le chapitre « … », que faut-il retenir ? »).
- Test v10.20 : 673 fiches de cours en SVT, physique-chimie et technologie (+ 55).
- Nouveaux tests `v15.16` (SVT, physique, histoire-géographie et français CE1).
- Vérification complète : 774 tests réussis, 0 échec.

---

## Version 15.15 — arts, EPS et technologie au CM : palier 30 ; carte du village 3D corrigée

- **63 nouveaux chapitres** de 20 questions expliquées (1 260 questions), avec une fiche chacun, noms traduits dans les 5 langues, communs au CM1 et au CM2 :
  - **Arts** (20) : lignes et formes, land art, photographie, dessin animé, masques du monde, animaux dans l’art, cirque, marionnettes et ombres, danses du monde, chant choral, paramètres du son, contes en musique, art préhistorique, Moyen Âge, Égypte, albums jeunesse, maisons du monde, faire un film, théâtre, instruments du monde.
  - **EPS** (17) : handball, basket, football, rugby flag, gymnastique, natation et sécurité, vélo et sécurité routière, sports de raquette, jeux de cour, corps en mouvement, bien manger pour bouger, sommeil et récupération, sports d’hiver, sports nautiques, lancers, randonnée, équitation.
  - **Technologie** (26) : machines simples, engrenages, circuit électrique, électricité et sécurité, aimants, ponts et structures, maquettes, inventions, communiquer à distance, ordinateur, Internet et bons réflexes, algorithmes, transports, avion, bateaux, fusées et espace, recyclage, énergies renouvelables, eau à la maison, construire et isoler, robots, objets connectés, mesurer, météo, lumière et ombres, tissus.
- Arts, EPS et technologie ont maintenant au moins 30 chapitres en CM1 et en CM2.
- Questions écrites pour des enfants de 9 à 11 ans ; aucune question n’est reprise d’un autre chapitre de l’appli (129 questions déjà posées ailleurs, surtout en physique-chimie et SVT du primaire, reformulées en situation concrète, puis 34 quasi-doublons réécrits).
- **Le quartier des découvertes** : le village 3D est masqué dans la configuration (`VILLAGE_CACHE:true`), donc `monde-3d.html` renvoie à l’accueil. La carte « Le quartier des découvertes » de « 🌐 La 3D » menait pourtant à cette page, ce qui donnait l’impression qu’il ne se passait rien. Elle n’apparaît plus tant que le village est masqué (`js/jeu.js`) ; test v15.05 adapté et nouveau test v15.15.
- Test v13.18 : les chapitres du palier 30 du CM sont exclus des listes d’origine (arts CM1, EPS CM2).
- Test v10.20 : 618 fiches de cours en SVT, physique-chimie et technologie (+ 26 fiches de technologie CM).
- Nouveaux tests `v15.15` (arts, EPS, technologie, carte du village).
- Vérification complète : 769 tests réussis, 1 échec (v10.20, ancien total de fiches 592) ; total corrigé à 618, puis v10.20 relancé seul : réussi.

---

## Version 15.14 — séries technologiques (STMG, STL, STHR, STD2A, ST2S, STI2D) : palier 30

- **101 nouveaux chapitres** de 20 questions expliquées (2 020 questions), avec une fiche chacun, noms traduits dans les 5 langues. Chaque série atteint au moins 30 chapitres en 1re et en terminale :
  - **STMG** (20 chapitres) : mercatique, e-commerce, analyse financière, fiscalité, structures, diriger, RSE, ESS, organisations publiques, concurrence, propriété intellectuelle, droit du numérique, commerce international, production, financement, innovation… ; en 1re, méthodes d’étude et tableur.
  - **STL** (20) : acides et bases, oxydoréduction, spectrophotométrie, capteurs, thermique, métabolisme, génétique humaine, antibiotiques, végétaux, écologie, système nerveux, biotechnologies, mouvements, lumière, qualité, ADN et protéines, chimie organique… ; en 1re, calculs de laboratoire.
  - **STHR** (20) : accueil, cuisines du monde, fromages, viandes et volailles, produits de saison, épices, conservation, organisation de la cuisine, restauration collective, revenue management, événementiel, développement durable, sciences des cuissons, anglais professionnel, sécurité… ; en 1re, métiers et calculs.
  - **STD2A** (20) : Art nouveau et Art déco, Bauhaus, design scandinave et italien, pop art, ergonomie, céramique et verre, bois, textile, signalétique, packaging, mise en page, illustration et BD, design d’interaction, lumière, design urbain, maquette, oral et portfolio, histoire de l’affiche, bijou ; en terminale, préparer le bac.
  - **ST2S** (12) : droits des patients et éthique, santé environnementale, démographie et vieillissement, financement de la santé, éducation pour la santé ; en 1re, peau et organes des sens, médicament, hygiène et infections associées aux soins, famille et solidarités, santé au travail, optique, mesures et dilutions.
  - **STI2D** (9, en 1re) : sources d’énergie, analyse du cycle de vie, ergonomie et IHM, thermique du bâtiment, hydraulique et pneumatique, moteurs et actionneurs, stockage de l’énergie, innovation et brevets, étude de cas de l’ascenseur.
- Aucune question n’est reprise d’un autre chapitre de l’appli : 352 questions qui existaient déjà ailleurs (physique, SVT, SES, médecine, autres séries…) ont été reformulées en situation professionnelle ou de laboratoire, puis 94 quasi-doublons réécrits.
- Questions vérifiées par le juge ; pas de vocabulaire violent (« couteau », « sang », « retard », « mortalité » reformulés), explications d’au moins 80 caractères, quatre réponses distinctes.
- Tests mis à jour : v14.22 (STD2A et STHR) et v14.23 (ST2S) ne demandent 40 questions qu’aux chapitres existants ; les chapitres du palier 30 en ont 20 et sont testés en v15.14.
- Nouveaux tests `v15.14` (un par série) : nombre de chapitres, au moins 30 en 1re et en terminale, répartition, aucune question déjà posée ailleurs, juge, fiches, noms traduits, séries de 20 questions.

- **Parcours « Devenir infirmier·ère »** (`js/mod-parcours-infirmier.js`) : avec 30 chapitres par niveau, le test de positionnement ne gardait que les 24 premières questions, donc seulement 12 chapitres sur 30. Il pose désormais une question par chapitre dès 12 chapitres, et tous les chapitres sont évalués.
- Comptes mis à jour dans les anciens tests : v14.88 et v14.14 (STI2D : 59 chapitres, 1 180 questions), v14.20.1 (STHR : 40 chapitres), v14.20 (STD2A : 40), v14.16 (STL : 40, palier 30 exclu du total des anciens chapitres), v14.15 (STMG : 40 chapitres, 800 questions).
- Vérification complète : 759 tests réussis, 7 échoués (les six comptes ci-dessus et le parcours infirmier). Après correction, ces 7 tests ont été relancés : tous réussis. La suite complète demande maintenant plus de 3 Go de mémoire (lancée ici avec 5,2 Go ; `npm test` prévoit 4 Go).
---

## Version 15.13 — LCA, technologie, arts, EPS, section internationale, espagnol et allemand LV2 : palier 30

- **282 nouveaux chapitres** de 20 questions expliquées (5 640 questions), avec une fiche chacun, noms traduits dans les 5 langues :
  - **Langues et cultures de l’Antiquité** (39 chapitres) : 30 chapitres de la 5e à la terminale (Rome, Gaule, mythes, Troie, Énéide, racines ; au lycée rhétorique, droit, réception, sciences, latin médiéval, épigraphie, démocratie, Alexandre…).
  - **Technologie** (13) : 30 chapitres en 5e, 4e et 3e (lignées d’objets, Scratch, robots, Internet, citoyenneté numérique, design, fabrication, mobilité, habitat, énergie, matériaux ; en 5e atelier et dessin technique).
  - **Arts** (52) : 30 chapitres de la 6e à la terminale (arts plastiques, éducation musicale, histoire des arts, cinéma, théâtre, danse).
  - **EPS** (41) : 30 chapitres de la 6e à la terminale (corps, alimentation, vélo, glisse, montagne, nautisme, handisport, championnes et champions, écrans, mesure de la performance… ; au lycée biomécanique, entraînement, préparation mentale, santé, dopage, économie, politique, technologies, blessures, parasport, métiers, médias, climat).
  - **Section internationale et BFI** (46) : 30 chapitres de la 5e à la terminale, questions en anglais (grammaire, vocabulaire, littérature, civilisation, rhétorique, cinéma, art, enjeux mondiaux, dissertation, prononciation, littérature irlandaise…).
  - **Espagnol LV2** (45) : 30 chapitres de la 5e à la terminale (animaux, cuisine, collège, fêtes, métiers, grammaire, artistes, sport, musique ; au lycée al-Ándalus, guerre civile, Transition, civilisations précolombiennes, conquête, indépendances, dictatures, littératures, cinéma, art et pouvoir, migrations, environnement, villes, presse, économie, femmes, peuples autochtones, Cuba, Europe).
  - **Allemand LV2** (46) : 30 chapitres de la 5e à la terminale (animaux, repas, école, fêtes, métiers, genre, possessifs, prépositions, verbes séparables, cas, impératif, artistes, sport, contes ; au lycée Saint-Empire et Réforme, Prusse, Weimar, nazisme et mémoire, mur et RDA, réunification, Autriche et Suisse, littérature, philosophie, cinéma, arts, énergie, migrations, Europe, connecteurs, passif et subjonctifs, villes, institutions, économie, médias, jeunesse, bac).
- Aucune question n’est reprise d’un autre chapitre de l’appli (contrôle exact, et contrôle des quasi-doublons : une centaine de questions réécrites sous un autre angle).
- Questions vérifiées par le juge ; pas de vocabulaire violent, explications d’au moins 80 caractères, quatre réponses distinctes.
- Le test v10.20 compte maintenant 592 fiches (+ 13 fiches de technologie).
- Section internationale : les questions du palier 30 sont des objets en anglais (`lang: 'en'`), comme le reste de la matière, et l’ordre des chapitres existants est gardé (la matière est rangée par niveau). Tests mis à jour en conséquence : v6.78 (2 960 questions, 30 chapitres de la 5e à la terminale), v13.32 (30 chapitres en 2nde), v12.2 (le domaine « Connaissance du monde » est vérifié sans les chapitres du palier 30, testés à part).
- Arts : v13.72 compte 30 chapitres en terminale (11 avant) ; v10.37 ne cherche plus de traduction de questions pour les chapitres frSeul (questions en français, noms traduits).
- Allemand : le juge lit l’article « die » comme le verbe anglais. Les vannes des nouveaux chapitres d’allemand n’emploient donc pas cet article (les tests v5.76, v5.93, v6.57 et v6.70 jugent toutes les vannes) ; le test v15.13 de l’allemand le neutralise seulement pour les questions et explications, et toutes les autres vérifications restent actives.
- **Atelier du bâtiment en 3D plus réaliste** (`js/batiment-3d.js`) : formes arrondies et ombres portées ; tableau électrique avec plastron, rails DIN entièrement occupés (appareils ou obturateurs à fleur), modules avec manettes, bornes à vis et repères imprimés (C16, C20, C32, 30 mA AC ou A, bouton test), peignes phase et neutre, câbles des circuits ; climatiseur split avec carrosserie, volet de soufflage animé, rouleau tangentiel à lames, unité extérieure avec grille ronde, batterie en L, compresseur à dôme, vannes de service, mur coupé entre intérieur et extérieur traversé par un fourreau ; compresseur du circuit frigorifique avec dôme, pieds et bouteille ; chaudière avec carrosserie arrondie fixée au mur. Les carrosseries s’effacent quand on éclate la maquette, le fluide est masqué en vue éclatée, les étiquettes sont courtes et ne se chevauchent plus, et la vue est décalée pour ne pas passer sous le panneau.
- Nouveaux tests `v15.13` (un par matière) : nombre de chapitres, au moins 30 par niveau, répartition, aucune question déjà posée ailleurs, juge, fiches, noms traduits, séries de 20 questions. Pour les arts et la section internationale, matières rangées par niveau, le test ne vérifie pas le regroupement des domaines ; pour les LCA, le domaine « Latin » s’écrit pareil en anglais.

- Vérification complète : 759 tests réussis, 1 échoué (v9.1 : deux lignes de fiches d’espagnol trop courtes, « ¿…? » et « Tú. », alors que chaque ligne doit dépasser 3 caractères). Lignes réécrites (« Les signes ¿ et ? encadrent la question. », « Forme du tú. ») ; v9.1 et les 7 tests v15.13 relancés : tous réussis.
---

## Version 15.12 — SVT, physique-chimie, SI et NSI : palier 30

- **64 nouveaux chapitres** de 20 questions expliquées, avec une fiche chacun. SVT, physique-chimie et sciences de l’ingénieur passent à 30 chapitres en 1re et en terminale ; la NSI passe à 30 chapitres en 1re (la terminale en avait déjà 30).
- **SVT (+19)** :
  - 1re : la cellule et ses organites, l’histoire de la découverte de l’ADN, roches et minéraux, la vaccination, les sols.
  - Tle : les biotechnologies, les fossiles et l’histoire de la vie, les hormones et la régulation, ressources géologiques et énergie.
  - 1re et Tle : grands savants de la biologie, histoire des idées sur l’évolution, techniques et outils, classification du vivant, épidémiologie, biomes, cartes géologiques et datation, comportement animal, bioéthique, calculs en SVT.
- **Physique-chimie (+16)** :
  - 1re : solutions et concentrations, structure de l’atome et tableau périodique, inertie et chute libre, électricité domestique, son et musique, couleurs et vision.
  - 1re et Tle : unités et conversions, ordres de grandeur, sécurité au laboratoire, verrerie, grands physiciens, grands chimistes, chimie du quotidien, système solaire, physique du sport, mix énergétique.
- **Sciences de l’ingénieur (+16)** :
  - Tle : éoliennes, cybersécurité des systèmes industriels, ondes et télécommunications.
  - 1re et Tle : grandes inventions, automobile, aviation, ferroviaire, ponts, domotique, vélo, pneumatique et hydraulique, ingénierie biomédicale, ingénierie spatiale, composants électroniques, métiers d’ingénieur, propriété industrielle et innovation.
- **NSI 1re (+13)** : variables et types, boucles, fonctions, fichiers, chaînes de caractères, codage du texte, images numériques, recherche dichotomique, algorithmes gloutons, HTML et CSS, JavaScript, processeur, cartes programmables.
- Environ 150 questions qui recoupaient des questions existantes (physique, SNT, astronomie, ST2S, STI2D) ont été remplacées. Aucune question n’est posée deux fois dans l’application.
- **SES (suite de la 15.11)** : les 34 chapitres SES du palier 30 proposent aussi les calculs de leur domaine (marché, sociologie, environnement, méthode), comme tous les chapitres de SES depuis la v13.7. Le test v10.56 (SES traduites en allemand) ne compte plus les chapitres en français seulement, qui ne sont pas traduits.
- **Contrôles par trimestre** : les chapitres communs à plusieurs années (en français seulement) ne repoussent plus le programme vers les premiers trimestres. Le programme de l’année se découpe seul en trois, puis ces chapitres se répartissent à tour de rôle sur les trois trimestres. Sans cela, le 3e trimestre de SVT de terminale n’aurait contenu que des chapitres de méthode.
- Le test v10.75 (physique-chimie de spécialité) compte maintenant 960 questions au lieu de 640 (+ 16 chapitres en français seulement).
- Nouveau test `v15.12` : 64 chapitres et 1 280 questions, au moins 30 chapitres en 1re et en Tle, répartition, domaines groupés, aucune question déjà posée ailleurs, quatre réponses distinctes, explications d’au moins 80 caractères, juge, fiches, noms dans les 5 langues, séries de 20 questions.

- Le test v13.69 (NSI rangée par rubriques) compte maintenant 43 chapitres de NSI au lieu de 30, et jusqu’à 7 chapitres par rubrique en 1re (13 chapitres de 1re ajoutés).
- Les fiches des 19 nouveaux chapitres de SVT de spécialité sont rangées sous « svt/… », comme toutes les fiches de SVT de spécialité depuis la v10.70 (« svt-spe/… » y renvoie) ; le test v10.20 compte 579 fiches au lieu de 560.
---

## Version 15.11 — HLP, LLCER anglais, espagnol et allemand, HGGSP, SES : palier 30

- **162 nouveaux chapitres** de 20 questions expliquées, avec une fiche chacun. HLP, LLCER anglais, espagnol et allemand et HGGSP passent à 30 chapitres en 1re et en terminale ; les SES passent à 30 chapitres en 2nde, en 1re et en terminale. Les chapitres de méthode valent pour plusieurs années.
- **HLP (+29)** :
  - 1re : sophistes, éloquence romaine, parole sacrée, parole politique, révolution scientifique, utopies, nature et culture, traduction, théâtre et illusion.
  - Tle : inconscient, liberté, progrès, écologie, travail, amour et amitié, art et beau, justice, bonheur, rire.
  - 1re et Tle : l’essai et l’interprétation, Platon, Descartes, Pascal, Kant, Nietzsche, Spinoza, mythes, vocabulaire philosophique.
- **LLCER anglais (+27)** :
  - 1re : poètes romantiques, roman victorien, individu et groupe, Broadway, rencontre coloniale, origines médiévales, tragédies de Shakespeare, écrire au féminin, roman policier.
  - Tle : littérature afro-américaine, Beat Generation, Irlande, Écosse et pays de Galles, roman américain du XXe siècle, Canada et Océanie, roman britannique contemporain, Londres et New York.
  - 1re et Tle : versification, figures de style, histoire de la langue, analyse filmique, critique littéraire, presse, grands discours, allusions, peinture et photographie, humour britannique.
- **LLCER espagnol (+28)** :
  - 1re : Génération de 98, Siècle d’or, García Márquez, Borges et le Río de la Plata, Caraïbes, gastronomie, musiques, Mexique de la Révolution.
  - Tle : réalisme magique, poésie latino-américaine, roman espagnol contemporain, Goya et la peinture, l’espagnol aux États-Unis, bande dessinée et humour, mythes, écrivaines, Afrique et Asie hispaniques, savants.
  - 1re et Tle : faux amis, expressions idiomatiques, traduction des temps, vocabulaire du film, métrique, presse, connecteurs, variantes de l’espagnol, commentaire d’image, histoire de la langue.
- **LLCER allemand (+25)** :
  - 1re : Goethe, Schiller et Weimar, Kafka et la Prague de langue allemande, le Bauhaus, la poésie, le Moyen Âge germanique, Vienne 1900, résister au nazisme.
  - Tle : sport, médias, économie, femmes et égalité, émigration, fleuves, fêtes et traditions, littérature jeunesse.
  - 1re et Tle : expressions idiomatiques, mots composés, verbes à particule, rection des verbes, passif et discours indirect, connecteurs, presse, image, film et théâtre, histoire de la langue.
- **HGGSP (+19)** :
  - 1re : la Chine, les États-Unis, la Russie et l’espace post-soviétique, le Moyen-Orient.
  - Tle : l’espace, les océans, la justice internationale, le patrimoine mondial, le climat.
  - 1re et Tle : méthode, penseurs de la géopolitique, Afrique, Inde, Union européenne, Amérique latine, France, démographie, ONG et société civile, Asie orientale.
- **SES (+34)** :
  - 2nde, 1re et Tle : grands économistes, grands sociologues, histoire économique, outils statistiques, méthodes d’enquête, institutions internationales, vie politique, vocabulaire, lecture de données, économie comportementale.
  - 2nde : consommation, entreprise, travail et emploi, budget et épargne, impôts et redistribution, développement durable, famille, médias, ville, numérique, jeunesse, protection sociale, ESS, agriculture, population française.
  - 1re : politique monétaire, sociologie de la culture, sociologie des organisations.
  - Tle : genre, migrations, retraites, pauvreté, logement, discriminations et justice sociale.
- Les nouveaux chapitres rejoignent les chapitres de leur domaine (domaines groupés). En anglais, les chapitres communs s’affichent avec la classe choisie (« Year 12 », « Year 13 »).
- Environ 320 questions qui recoupaient des questions existantes (philosophie, anglais, espagnol, histoire) ont été remplacées par des faits nouveaux. Aucune question n’est posée deux fois dans l’application.
- Nouveaux tests `v15.11` : 162 chapitres et 3 240 questions, domaines groupés, au moins 30 chapitres par niveau, répartition 1re / Tle / commun, aucune question déjà posée ailleurs, quatre réponses distinctes, explications d’au moins 80 caractères, juge, fiches, noms dans les 5 langues, séries de 20 questions.

---

## Version 15.10 — français 2nde et 1re, anglais de la 6e à la terminale : palier 30

- **Français 2nde (+10) et 1re (+8)** : 18 chapitres de 20 questions avec fiche. Ces deux niveaux passent à 30 chapitres.
  - 2nde : le classicisme, la tragédie racinienne, Baudelaire et le symbolisme, le roman épistolaire, la nouvelle au XIXe siècle, le roman au XXe siècle, le drame romantique, l’énonciation et la modalisation, la littérature francophone, la contraction de texte et l’essai.
  - 1re : Montaigne et l’humanisme, les Lumières, Olympe de Gouges, la comédie de Molière, Marivaux et Beaumarchais, le réalisme et le naturalisme, Rimbaud et le Cahier de Douai, l’argumentation et la rhétorique.
- **Anglais (+67 chapitres)** : chaque niveau de la 6e à la terminale atteint 30 chapitres.
  - 6e : dates et ordinaux, transports, émotions, musique, prépositions de temps, petit-déjeuner, nature, magasins et argent, adjectifs contraires, pluriels.
  - 5e : invitations et fêtes, cinéma, adverbes de manière, questions en How, recettes, Australie et Nouvelle-Zélande, Canada, personnalité, espace, somebody et anything.
  - 4e : légendes et mystères, explorateurs, used to, aéroport et hôtel, l’école anglophone, droits civiques, Shakespeare, ordre des adjectifs, cuisine anglophone, catastrophes naturelles.
  - 3e : réseaux sociaux, l’Inde et le Commonwealth, l’Afrique du Sud et Mandela, comparaison avancée, héros, expressions idiomatiques, argent de poche, make et do, prépositions de mouvement, littérature jeunesse.
  - 2nde : sports et société, création et arts, sauver la planète, patrimoine et mémoire, représentation de soi, modaux au passé, articles, débattre, futurs, formation des mots.
  - 1re : identités et échanges, espace privé et public, citoyenneté et mondes virtuels, fictions et réalités, innovations et responsabilité, diversité et inclusion, territoire et mémoire, passif avancé, relatives avancées, concession.
  - Terminale (+7) : institutions américaines, grands auteurs anglophones, travail de demain, quantifieurs, participiales, causatifs et perception, santé et bien-être.
- 1 700 questions au total. Aucune ne reprend une question déjà posée dans l’appli : environ 130 questions qui doublaient un fait existant ont été remplacées.
- Test v15.10.

## Version 15.09 — français à 30 chapitres de la 6e à la 3e

- **Palier 30 en français, de la 6e à la 3e** : 40 chapitres de 20 questions (800 questions), chacun avec sa fiche, sans aucune question déjà posée ailleurs dans l’appli (une centaine de questions qui reprenaient un fait déjà présent ont été remplacées).
  - 6e : récits de création, l’Odyssée, les fables, les monstres, le roman d’aventures ; types et formes de phrases, déterminants, pronoms, temps du récit, sens des mots.
  - 5e : le Roman de Renart et les fabliaux, les Mille et Une Nuits, les formes poétiques, l’amour courtois, la farce et le comique ; temps composés, compléments du verbe, adjectif, origine des mots, portrait et description.
  - 4e : le roman policier, Les Misérables et le roman social, le conte philosophique, la science-fiction, la poésie lyrique ; proposition relative, voix passive, discours rapporté, subjonctif, connecteurs.
  - 3e : le théâtre de l’absurde, Antigone, l’éloquence, le roman d’apprentissage, le surréalisme, l’engagement ; complétives et interrogatives indirectes, conditionnel et hypothèse, accords difficiles, texte et image.
- Test v15.09.

## Version 15.08 — Métiers du bâtiment (électricité, chauffage, climatisation) et atelier du bâtiment en 3D

- **Nouvelle matière 🔧 « Métiers du bâtiment : électricité, chauffage, climatisation »** (de la 3e à l’après-bac, rubrique « Plus loin que le programme »), 10 chapitres de 20 questions avec fiche : bases de l’électricité (NF C 15-100, protections, habilitation), circuits du logement, chauffage et chaudières, gaz, circuit frigorifique et fluides (F-gaz), climatisation, pompes à chaleur (COP), rénovation énergétique (DPE, isolation, RE2020), sécurité sur les chantiers, métiers et formations (CAP, bacs pro MELEC, ICCER, MFER, MEE, BTS FED). Contenu éducatif : toute intervention réelle demande une formation et, en électricité, une habilitation.
- **Atelier du bâtiment en 3D** (`batiment-3d.html`) : quatre maquettes pédagogiques construites en code — tableau électrique, chaudière murale à condensation, climatiseur split réversible (mode froid / mode chauffage), circuit frigorifique. Vue éclatée, noms des pièces, fiches au clic, fluides animés (rouge : chaud ou haute pression ; bleu : froid ou basse pression). Accessible par le seul bouton « 🌐 3D », placé après « Après le bac » dans le choix de la classe.
- Test v15.08.

## Version 15.07 — histoire-géo à 30 chapitres en 1re et en Tle, nouvelle matière « Études RH et RRH »

- **Palier 30 en histoire-géo-EMC, 1re et Tle** : 20 chapitres de 20 questions (400 questions), chacun avec sa fiche, sans question déjà posée ailleurs.
  - 1re (+10) : la France de 1848 à 1870, la IIIe République de 1870 à 1914, l’industrialisation, la société française au XIXe siècle, la colonisation de 1870 à 1914, l’Europe à la veille de 1914 ; les espaces productifs dans la mondialisation, la Chine, les réseaux de transport en France ; la laïcité (EMC).
  - Tle (+10) : la crise des années 1930, les régimes totalitaires, la décolonisation, le monde bipolaire de 1947 à 1991, la France de 1945 à 1970, la France de 1974 à 1991 ; l’Union européenne dans la mondialisation, la France dans la mondialisation, coopérations et tensions ; l’environnement, enjeu démocratique (EMC).
- **Nouvelle matière 👥 « Études RH et RRH : ressources humaines »** (Après le bac, Tle et supérieur), 10 chapitres de 20 questions avec fiche : les métiers des RH, les études, le recrutement, le contrat de travail, le temps de travail, la paie, la formation, les relations sociales, la santé au travail, l’égalité et la non-discrimination. Contenu éducatif : le droit du travail évolue, les montants qui changent chaque année (SMIC…) ne sont pas donnés.
- **Correction v15.06** : une trentaine de questions reformulées en « Comment appelle-t-on… ? » gardaient une définition comme réponse ; la réponse est maintenant le nom attendu, avec trois autres noms plausibles. Le test vérifie désormais qu’une question qui demande un nom a bien un nom pour réponse.
- Test v15.07.

## Version 15.06 — histoire-géo à 30 chapitres de la 5e à la 2nde

- **Palier 30 en histoire-géo-EMC, de la 5e à la 2nde** : 32 chapitres de 20 questions (640 questions), chacun avec sa fiche, sans aucune question déjà posée ailleurs dans l’appli (les doublons de sens repérés ont été remplacés par de nouvelles questions).
  - 5e (+10) : Byzance et l’Europe carolingienne, l’islam et le monde musulman, les croisades, humanisme et Réformes, Louis XIV, les femmes au Moyen Âge ; la croissance démographique, richesse et pauvreté, nourrir l’humanité, le changement climatique.
  - 4e (+10) : Napoléon, les abolitions de l’esclavage, les régimes politiques du XIXe siècle, la condition ouvrière, la Troisième République, la colonisation ; l’urbanisation du monde, la mondialisation, les villes mondiales ; la justice (EMC).
  - 3e (+5) : la Ve République, les femmes au XXe siècle, la construction européenne ; les espaces productifs, les territoires ultramarins.
  - 2nde (+7) : les révolutions atlantiques, la révolution scientifique, l’économie atlantique au XVIIIe siècle ; les risques, l’eau, l’énergie ; la liberté d’expression (EMC).
- Les apostrophes manquantes du générateur de lots sont corrigées automatiquement (« l’invention » au lieu de « l invention ») ; le test le vérifie.
- Test v15.06.

## Version 15.05 — histoire-géo à 30 chapitres du CE2 à la 6e, et « 🌐 3D » dans le sélecteur de classe

- **Palier 30 en histoire-géo-EMC, du CE2 à la 6e** : 28 chapitres de 20 questions (560 questions), chacun avec sa fiche, sans aucune question déjà posée ailleurs dans l’appli.
  - CE2 (+10) : la Préhistoire, les Gaulois et les Romains, les châteaux forts, les grands monuments de France, les reliefs, les fleuves, l’Europe et ses pays, les fêtes et dates du calendrier, vivre ensemble à l’école, les grands personnages.
  - CM1 (+8) : et avant la France (Clovis, Charlemagne, Hugues Capet), la Renaissance, les Lumières, l’Église au Moyen Âge, Henri IV et les guerres de Religion, se loger et travailler, consommer (eau, électricité, déchets), s’informer avec esprit critique.
  - CM2 (+1) : la France après 1945 (reconstruction, Trente Glorieuses).
  - 6e (+9) : la longue histoire de l’humanité, les récits fondateurs grecs, la vie quotidienne à Rome, la Chine des Han, la Gaule romaine, la Méditerranée antique, habiter les espaces à fortes contraintes, se repérer sur la Terre, s’engager (EMC).
- **« 🌐 3D » dans le sélecteur de classe** de la table des matières, à côté de CE2… Tle et Après le bac : un clic affiche tous les espaces en 3D (atelier du prototypiste, galerie espace et aéronautique, atlas du corps humain, système solaire et Univers, quartier des découvertes, Mots City, labo maths). Choisir une classe revient aux matières. Le choix est mémorisé. Textes traduits en 5 langues.
- Test v15.05.

## Version 15.04 — 1re : réviser les devoirs (Télumée, l’errance, le nombre dérivé)

- **Français 1re, « Pluie et vent sur Télumée Miracle » (Simone Schwarz-Bart, 1972)** : 20 questions et une fiche pour le contrôle de lecture (autrice, date, Fond-Zombi, narratrice, Reine Sans Nom, Victoire, Elie, Amboise, mémoire de l’esclavage, langue, construction du récit).
- **Français 1re, « Habiter et errer : errance, exil et lectures cursives »** : 20 questions et une fiche. Notions (habiter, errance, exil, déracinement, narrateur interne, focalisation, champ lexical) et repères sur les trois lectures cursives proposées : *Histoire de Khady Demba* (Marie NDiaye), *L’Affaire de l’esclave Furcy* (Mohammed Aïssaoui), *Comme nous existons* (Kaoutar Harchi). Les œuvres elles-mêmes ne sont pas reproduites, pour respecter les droits d’auteur.
- **Maths 1re (niveau mathématicien), « Nombre dérivé : taux de variation, lecture graphique et tangente »** : 20 questions aux corrections calculées et une fiche.
- L’histoire de 1re « L’Europe entre restauration et révolution, de 1814 à 1848 » avait déjà son chapitre et sa fiche en 6 langues : la recherche « Réviser une notion » (*Printemps des peuples*, *congrès de Vienne*…) y mène directement. Aucun doublon n’a été ajouté.
- Test v15.04.

## Version 15.03 — choisir sur quoi travailler et réviser une notion précise, dans toutes les matières

- **Sur quoi veux-tu travailler ?** En haut de chaque matière, une rangée de boutons permet de choisir une partie du programme. La liste des chapitres et l’entraînement mélangé suivent ce choix, mémorisé pour chaque matière.
  - Histoire-géographie : *Tout · 📜 Histoire · 🌍 Géographie · ⚖️ EMC*, du CE2 à la terminale.
  - Autres matières : les domaines du programme (physique / chimie, grammaire / orthographe / conjugaison / lexique, grands thèmes de SVT, domaines de technologie, de SES…). Les rubriques qui couvrent toute l’année (par thème, repères, cours de l’année, compléments) restent sous « Tout ».
  - Maths (coin de Prof Pi) : les domaines du niveau (nombres et calculs, géométrie, grandeurs et mesures…).
- **Réviser une notion précise.** Un champ « 🔎 Réviser une notion précise » (ex. : *pyramides*, *volcans*, *fractions*) retrouve les chapitres, et dans les matières les questions qui en parlent, d’abord dans la classe choisie, sinon dans les autres. Un bouton « 🎯 M’entraîner sur cette notion » lance une série ciblée. La recherche ignore les accents, les majuscules et les pluriels simples.
- **Nouveau chapitre 6e : « L’Égypte des pharaons et les pyramides »** (20 questions et une fiche) : Gizeh, rôle des pyramides, momification, Nil, scribes et hiéroglyphes, Vallée des Rois, Champollion.
- **3D : retour à des modèles propres, comme au début.**
  - *Rotors et hélices sur leur vrai moyeu.* Les modèles compressés placent l’origine de chaque pièce au centre de sa boîte englobante, qui n’est pas le moyeu pour un rotor à 3, 4 ou 5 pales : les rotors tournaient « en orbite » (rotors coaxiaux et en tandem décalés, pales de travers). L’hélice du biplan tournait à la verticale, car son axe était deviné d’après sa forme. Désormais chaque rotor tourne sur un pivot placé sur son moyeu (barycentre des pales), autour de l’arbre donné par son nom : rotor principal vertical, rotor de queue latéral, hélice et soufflante dans l’axe de l’appareil. Même code pour la galerie et l’atelier (`js/rotors-3d.js`). Contrôle sur les 18 modèles : le moyeu ne bouge plus pendant un tour ; avant, il était décalé jusqu’à 1,6 unité (coaxial) et 2,1 unités (tandem).
  - *Vue éclatée = maquette pédagogique.* Les modèles réalistes sont d’un seul bloc (cellule, verrière et capots fondus) : les découper donnait une aile seule, un rotor de queue qui flotte, des morceaux épars. Dès que le curseur dépasse 0 %, l’atelier montre la maquette pièce par pièce, qui s’ouvre proprement ; à 0 %, le modèle réaliste revient, entier. Un bouton « 📷 Revenir au modèle réaliste » remet le curseur à 0 %.
  - *Lanceur éclaté en ordre* : étages alignés, charge utile qui monte avec la coiffe ouverte en deux à sa hauteur, propulseurs moins écartés, moteur juste sous l’étage principal.
- Correction : le bouton « 🔁 Entraînement mélangé » du coin maths est de nouveau traduit (en, es, de, it, pt).
- Test v15.03.

## Version 15.02 — palier 30 : SVT et physique de CE2, CM1 et CM2

Les sciences de l’école primaire atteignent 30 chapitres par niveau, chacun avec 20 questions et une fiche de cours adaptée à l’âge :

- **SVT CE2** : oiseaux, insectes, arbres, la mare, la ferme, le bord de mer, les animaux de la nuit, la nature en ville, protéger la nature, petits soins et premiers secours.
- **SVT CM1** : s’adapter à son milieu, la vie dans l’océan, les dinosaures, parents et petits, écrans et santé, l’eau et le corps, les forêts du monde, la montagne, les animaux domestiques, mener une enquête scientifique.
- **SVT CM2** : hérédité, intérieur de la Terre, pollutions, espèces menacées, gaspillage alimentaire, histoire de la vie, l’œil et l’oreille, les pôles, nourrir le monde.
- **Physique CE2** : chaud et froid, piles, énergie des jouets, ciel et étoiles, mesurer le temps, assemblages, science en cuisine, l’eau à la maison, le vent et les moulins, les appareils électriques.
- **Physique CM1** : le feu et la sécurité incendie, son et écho, le vélo, l’énergie solaire, l’énergie de l’eau, le cadran solaire, les orages, évaporation et condensation, plans et maquettes, objets automatiques.
- **Physique CM2** : électricité de la maison, la lumière, flotter ou couler, instruments de musique, prévisions météo, explorer les planètes, histoire de l’éclairage, chute des objets, dilatation, grandes inventions.

1 180 questions nouvelles ; environ 170 questions trop proches de l’existant ont été réécrites. 560 fiches de cours en sciences. Test v15.02.

## Version 15.01 — palier 30 : SVT et physique-chimie de la 2nde à la terminale

Dix chapitres de plus par niveau, chacun avec 20 questions et une fiche de cours :

- **SVT 2nde** : ADN universel, photosynthèse et respiration, cellules, tissus et organes, espèces et classification, hormones et reproduction, prévention des IST, pathogènes et antibiorésistance, échelles du vivant, forêt et écosystème, fermentations et biotechnologies.
- **SVT 1re** : maladies génétiques, maladies multifactorielles, roches magmatiques, subduction et magmatisme, points chauds, relief et isostasie, structure des protéines, VIH, médicaments et essais, épigénétique.
- **SVT Tle** : Hardy-Weinberg, spéciation, fleurs et pollinisation, muscle et ATP, cycle du carbone, génomes et phylogénie, synapse et drogues, métamorphisme, transition énergétique, thermorégulation.
- **Physique-chimie 2nde** : tableau périodique, ions, mole, ordres de grandeur, spectres lumineux, lentille et image, réfraction et dispersion, lois des circuits, dosage par étalonnage, mesure et incertitudes.
- **Physique-chimie 1re** : énergie électrique, mouvement et forces, tableau d’avancement, synthèse organique, couleur des objets, dissolution ionique, extraction, son et musique, pression des gaz, chimie verte.
- **Physique-chimie Tle** (angle appliqué) : automobile et sécurité, vol des avions, bilan radiatif et climat, observer l’Univers, photographie, matériaux modernes, chimie de l’eau, cosmétiques et parfums, physique de l’atmosphère, mobilité électrique.

1 200 questions nouvelles ; plus de 250 questions trop proches de l’existant ont été réécrites en situations concrètes. 501 fiches de cours en SVT, physique-chimie et technologie. Test v15.01.

## Version 15.00 — palier 30 : SVT de 4e et de 3e, physique-chimie de la 6e à la 3e

- **SVT 4e** : 10 nouveaux chapitres de 20 questions, avec fiche : système nerveux, organes des sens, séismes, volcans, tectonique des plaques, reproduction humaine, alimentation équilibrée, fossiles et temps géologiques, énergie des cellules, risques naturels.
- **SVT 3e** : 10 nouveaux chapitres : ADN, gènes et chromosomes, hérédité, diversité génétique, évolution, défenses de l’organisme, vaccins et antibiotiques, microbiote et santé, cerveau et santé, climat actuel, gérer les écosystèmes.
- **Physique-chimie 6e** : lumière et ombres, son et vibrations, électricité et sécurité, origine des matériaux, cycle de vie et réparation des objets, structures et constructions, trier et recycler, météo et instruments, transformations en cuisine, robots et programmes.
- **Physique-chimie 5e** : planètes du Système solaire, engrenages et transmission du mouvement, sécurité au laboratoire, eau potable, coder l’information (binaire), mesurer le temps, réseaux et Internet, éclairage et LED, moteur électrique, vivre dans l’espace.
- **Physique-chimie 4e** : l’œil et les lentilles, l’installation électrique de la maison, la pression, l’Univers et les galaxies, électricité statique et foudre, électroaimants, centrales électriques, démarche expérimentale, corrosion des métaux, conduction, convection et rayonnement.
- **Physique-chimie 3e** : spectre électromagnétique, chute des corps et frottements, référentiel et mouvement, synthèse chimique, piles et batteries, ultrasons et écholocation, noyau et énergie nucléaire, polymères et plastiques, concentration et dilution, capteurs et mesures.
- 1 200 questions, aucune reprise d’une question existante ; plus de 300 questions trop proches d’une question existante (dont celles du CE2 au CM2) ont été réécrites en situations concrètes. Aucune notion de lycée en 6e et 5e. Noms traduits dans les 5 autres langues.
- La SVT compte désormais 30 chapitres de la 6e à la 3e, la physique-chimie aussi. Le décompte des fiches (test v10.20) passe à 441.
- Test v15.00.

## Version 14.99 — palier 30 : SVT de 6e et de 5e

- **SVT 6e** : 10 nouveaux chapitres de 20 questions, avec fiche : la germination, traces et indices des animaux, les milieux de vie, la répartition des êtres vivants, le déplacement des animaux, les pollinisateurs, les champignons, cultiver et élever, l’humain et l’environnement, vivre dans un milieu extrême.
- **SVT 5e** : 10 nouveaux chapitres : respirer chez les animaux, respiration et échanges gazeux des plantes, les étapes de la digestion, muscles, os et mouvement, les réseaux alimentaires, les relations entre espèces, microbes et hygiène, sommeil et rythmes biologiques, les ressources naturelles, la vie dans l’océan.
- 400 questions, aucune reprise d’une question existante ; 51 questions trop proches d’une question existante ont été reformulées en situations concrètes. Aucune notion de lycée (ADN, pH, chromosome…) en 6e et 5e. Noms traduits dans les 5 autres langues.
- La SVT compte désormais 30 chapitres en 6e et en 5e. Le décompte des fiches de SVT, physique-chimie et technologie (test v10.20) passe à 381.
- Test v14.99.

## Version 14.98 — atelier 3D : vues éclatées propres de l’avion de ligne et de l’hélicoptère réalistes

- **Avion de ligne (modèle réaliste)** : le fuselage n’est plus découpé en tronçons dans la vue éclatée. Ses triangles sont longs et ses couches (peinture, bandes, hublots) séparées : la découpe de la v14.95 donnait des tronçons déchiquetés et des bandes en lambeaux. Ailes, nacelles, empennages, réacteurs et trains s’écartent toujours ; la maquette pédagogique garde ses tronçons de fuselage.
- **Hélicoptère (modèle réaliste)** : la cellule est un seul maillage ; la découper en morceaux faisait s’envoler la verrière en éclats et dépasser les hublots. En vue éclatée, la cellule reste entière, le rotor principal monte et le rotor de queue s’écarte vers l’arrière.
- Test v14.98 ; le test v14.95 vérifie que le fuselage réaliste reste entier.

## Version 14.97 — palier 20 atteint partout : histoire-géographie de CE2

- **Histoire-géographie CE2 (Questionner le monde)** : 17 nouveaux chapitres de 20 questions, avec fiche : la frise chronologique et les siècles, les générations et l’arbre généalogique, l’école d’autrefois, la vie quotidienne autrefois, l’évolution des transports, communiquer hier et aujourd’hui, le patrimoine, lire un plan, la carte de France, continents et océans, les paysages, ville et campagne, la commune et la mairie, les symboles de la République, les enfants du monde, climats et habitats, les métiers d’hier et d’aujourd’hui.
- 340 questions, aucune reprise d’une question existante ; 34 questions trop proches d’une question existante ont été reformulées. Noms des chapitres traduits dans les 5 autres langues.
- Avec cette version, chaque matière principale compte au moins 20 chapitres dans chaque classe de la CE2 à la Tle.
- Test v14.97.

## Version 14.96 — palier 20 chapitres : français lycée, histoire-géographie, anglais, SVT et physique-chimie de la CE2 à la Tle

- **Français 2nde** : 7 nouveaux chapitres : humanisme et Renaissance, romantisme, réalisme et naturalisme, registres littéraires, initiation au commentaire, presse et esprit critique, interrogation et négation.
- **Français 1re** : 6 nouveaux chapitres : versification, explication linéaire, analyse du récit, entretien de l’oral du bac, dissertation, grands mouvements littéraires. (Pas de français en Tle générale : la philosophie le remplace.)
- **Histoire-géographie** : 6e (+4 : premiers États et écritures, cités grecques et démocratie athénienne, Rome, débuts du christianisme), 5e (+5 : société féodale, Église au Moyen Âge, villes et commerce, grandes découvertes, eau et énergie), 4e (+4 : Lumières, Révolution française, révolution industrielle, mobilités humaines), 1re (+1 : espaces ruraux), Tle (+2 : mers et océans, rapports de puissance depuis 1990).
- **Anglais** : CE2 (+8 : fruits et légumes, jouets, l’heure, fêtes, émotions, prépositions de lieu, alphabet, « je sais faire »), 5e (+7), 4e (+9), 3e (+6), 2nde (+4), 1re (+1 : art et pouvoir).
- **SVT** : 6e (+10), 5e (+5), 4e (+1 : météorologie et climat), 2nde (+6 : biodiversité, sélection et dérive, organites, enzymes, agrosystèmes, microbiote), 1re (+13 : réplication, mitose, mutations, expression génétique, génotype et phénotype, structure du globe, tectonique, écosystèmes, services écosystémiques, immunité innée et adaptative, vaccination, cancers), Tle (+14 : méiose, fécondation, autres mécanismes de diversification, lignée humaine, domestication, paléoclimats, climat futur, datation, continents, réflexe myotatique, cerveau et mouvement, glycémie, stress, vie fixée des plantes).
- **Physique-chimie** : 6e (+7 : mesurer, aimants, flotter ou couler, l’eau dans la nature, signaux, chaleur et isolants, machines simples), 5e (+10), 4e (+8), 3e (+6), 2nde (+5), 1re (+13 : quantité de matière, absorbance, oxydoréduction, titrages, Lewis, polarité, chimie organique, combustions, champs, statique des fluides, énergie mécanique, ondes mécaniques, lentilles et photon).
- 162 chapitres de 20 questions (3240 questions), chacun avec une fiche de leçon complète et un nom traduit dans les 5 autres langues. Aucun énoncé ne reprend une question déjà présente dans l’appli ; les questions trop proches d’une question existante ont été reformulées en situations concrètes.
- Le test v6.68 (histoire-géographie du lycée traduite) ne contrôle plus les chapitres en français seul : le test v14.96 les vérifie. Le décompte des fiches de SVT, physique-chimie et technologie (test v10.20) passe à 361. Le test v6.64 (SVT du lycée traduite) ne contrôle plus, lui non plus, les chapitres en français seul.
- Histoire-géographie : les questions des nouveaux chapitres qui citaient une « guerre » (Révolution, migrations, marines, fin de l’affrontement Est-Ouest) sont reformulées, car le test v6.19 range toute question de guerre dans le chapitre « Par thème » de sa guerre.
- Les tests v7.5, v7.1 et v6.99 (histoire-géographie traduite en italien et en portugais) ne contrôlent plus les chapitres en français seul. Une question de SVT 5e qui citait le pH (notion de 3e) est reformulée, car le test v6.29 l’interdit en 6e et en 5e.
- Test v14.96.

## Version 14.95 — palier 20 chapitres : français 6e à 3e, anglais 6e, enseignement scientifique 1re, physique-chimie Tle

- **Français 6e** : 6 nouveaux chapitres (de 14 à 20) : schéma narratif et narrateur, conte merveilleux, ponctuation et dialogue, formation des mots, accords dans le groupe nominal, poésie.
- **Français 5e** : 6 nouveaux chapitres (de 14 à 20) : héros de chevalerie, voyage et aventure, comédie de Molière, univers imaginaires, l’être humain face à la nature, phrase complexe.
- **Français 4e** : 5 nouveaux chapitres (de 15 à 20) : nouvelle réaliste, récit fantastique, tragédie et conflits de valeurs, lettre et genre épistolaire, argumenter.
- **Français 3e** : 4 nouveaux chapitres (de 16 à 20) : se raconter, visions poétiques du monde, satire et ironie, réussir le brevet de français.
- **Anglais 6e** : 11 nouveaux chapitres (de 9 à 20) : famille, couleurs et vêtements, animaux, goûts, école, sports et loisirs, questions en Wh-, routine et fréquence, ville et directions, météo et saisons, corps et santé.
- **Enseignement scientifique 1re** : 4 nouveaux chapitres (de 16 à 20) : cristaux, spectre solaire et loi de Wien, instruments de musique, projet expérimental et numérique.
- **Physique-chimie spécialité Tle** : 2 nouveaux chapitres (de 18 à 20) : particules chargées dans un champ électrique, lunette astronomique.
- **Physique-chimie Tle** : 11 nouveaux chapitres (de 9 à 20), appliqués au quotidien : produits ménagers et pH, mécanique du sport, satellites et GPS, énergie de la maison, médicaments, télécommunications, radioactivité et santé, condensateurs et capteurs, cuisine et cinétique, acoustique, énergie et environnement.
- Chaque chapitre compte 20 questions, avec une explication d’au moins 80 caractères. Aucune question ne reprend un énoncé déjà présent dans l’appli. Chaque chapitre a une fiche de leçon complète et un nom traduit en 6 langues.
- **Atelier 3D, hélicoptère** : les morceaux du rotor (pales, moyeu) étaient animés en plus du rotor et s’écartaient dans son repère tournant en vue éclatée : ils tournaient « dans tous les sens » avec un disque dédoublé. Un seul nœud tourne par rotor, et le rotor s’écarte d’un bloc.
- **Atelier 3D, avion de ligne** : en vue éclatée, le fuselage s’ouvre de nouveau en tronçons (nez et poste, avant, arrière, cône de queue), en plus des ailes, nacelles et empennages.
- **Atelier 3D, lanceur** : la maquette pédagogique (Ariane 6, avec ses pièces et ses fiches) redevient l’affichage par défaut. La Saturn V reste disponible avec le bouton « Modèle réaliste » et dans la Galerie 3D.
- Le français de Tle n’est pas créé : en Tle générale, la philosophie remplace le français.
- Les nouveaux domaines (« Écrire et argumenter », « Méthode du brevet », « Projet expérimental et numérique », 5 domaines de physique-chimie Tle) ont leur nom dans les 5 autres langues.
- Le test v6.67 (physique-chimie du lycée traduite en anglais, espagnol et allemand) ne contrôle plus les chapitres en français seul : le test v14.95 les vérifie.
- Le test v10.75 compte désormais 640 questions en physique-chimie de spécialité (+ 40 questions en français seul), et les tests v14.58 et v14.78 acceptent le choix réel ou maquette mémorisé par modèle. Le test v11.1 compte 20 chapitres d’enseignement scientifique en 1re (1400 questions) et accepte le domaine « Projet expérimental et numérique » ; les 48 vannes trop courtes (« Non. … ») du nouveau lot d’enseignement scientifique sont allongées.
- Test v14.95. Le décompte des fiches de SVT, physique-chimie et technologie passe à 263.

## Version 14.94 — palier 20 chapitres : SVT et physique-chimie en CM2

- **SVT CM2** : 11 nouveaux chapitres (de 9 à 20). Ils couvrent le cerveau, les nerfs et les réflexes, la puberté, de la fleur au fruit, les nutriments, le sport et la santé, la prévention, classer le vivant, le climat qui change, les risques naturels, nourrir les humains et les cellules.
- **Physique-chimie CM2** : 12 nouveaux chapitres (de 8 à 20). Ils couvrent la masse conservée, les signaux et les codes, internet et les réseaux, les transports, les machines simples, les ponts et les structures, les lentilles et la vision, les fusées et les satellites, la Lune et les marées, la mesure, l’eau sous pression, les circuits en série et en dérivation.
- Chaque chapitre compte 20 questions, avec une explication d’au moins 80 caractères. Aucune question ne reprend un énoncé déjà présent dans l’appli. Chaque chapitre a une fiche de leçon complète et un nom traduit en 6 langues.
- Avec les v14.92 et v14.93, tout le primaire du CE2 au CM2 est au palier de 20 chapitres en SVT et en physique-chimie.
- Test v14.94. Le décompte des fiches de SVT, physique-chimie et technologie passe à 252.

## Version 14.93 — palier 20 chapitres : physique-chimie en CM1

- **Physique-chimie CM1** : 14 nouveaux chapitres (de 6 à 20). Ils couvrent les sources d’énergie, la chaîne d’énergie, produire et transporter l’électricité, la chaleur et l’isolation, économiser l’énergie, le système solaire, les saisons, miroirs et couleurs, mouvements et vitesse, volume et contenance, les objets techniques, programmer un robot, électroaimants et moteurs, l’air et sa pression.
- Chaque chapitre compte 20 questions, avec une explication d’au moins 80 caractères. Aucune question ne reprend un énoncé déjà présent dans l’appli. Chaque chapitre a aussi une fiche de leçon complète. Noms des chapitres en 6 langues.
- Test v14.93. Le décompte des fiches de SVT, physique-chimie et technologie passe à 229.

## Version 14.92 — palier 20 chapitres : SVT et physique-chimie en CE2, SVT en CM1

- **SVT CE2** : 17 nouveaux chapitres (de 3 à 20). Ils couvrent les plantes, les cycles de vie, les milieux de vie et les chaînes alimentaires, le squelette et les muscles, la nature au fil des saisons, l’alimentation, les dents, les cinq sens, classer les animaux, le sol et le compost, la respiration et le cœur, le sommeil, la croissance, les régimes alimentaires, les abeilles, le bouturage et le potager, vivant ou non vivant.
- **Physique-chimie CE2** : 18 nouveaux chapitres (de 2 à 20). Ils couvrent les états de l’eau, fondre et geler, l’air, les aimants, le circuit électrique, la sécurité électrique, conducteurs et isolants, flotter ou couler, les mélanges, les matériaux, trier et recycler, leviers et balances, roues et engrenages, lumière et ombres, les sons, le jour et la nuit, la météo, pousser et tirer.
- **SVT CM1** : 11 nouveaux chapitres (de 9 à 20). Ils couvrent la digestion, les microbes et les vaccins, la transformation et la conservation des aliments, les fossiles, les volcans, les séismes, le cycle de l’eau, la biodiversité, les besoins des plantes, les roches et l’érosion.
- Chaque chapitre compte 20 questions, avec une explication d’au moins 80 caractères. Aucune question ne reprend un énoncé déjà présent dans l’appli. Chaque chapitre a aussi une fiche de leçon (essentiel, exemple guidé, méthode, pièges, vanne de Plumo). Noms des chapitres en 6 langues.
- Test v14.92. Deux tests anciens ajustés : le décompte des fiches de SVT, physique-chimie et technologie passe de 169 à 215, et le contrôle en allemand n’exige plus la traduction des questions des chapitres « français seul » (leurs noms restent vérifiés).

## Version 14.91 — Corrections : STI2D rangée par spécialité, avion et hélicoptère de l’atelier 3D

- Terminale STI2D : 29 chapitres sur 32 étaient dans une seule colonne « 2I2D ». Les chapitres sont maintenant rangés par enseignement : tronc commun 2I2D, AC, EE, ITEC et SIN (5 colonnes de 4 à 8 chapitres), noms des domaines dans les 5 autres langues.
- Atelier 3D, avion de ligne réaliste : la cellule (d’un seul tenant dans le fichier) est découpée par zones. La vue éclatée écarte maintenant les ailes, les nacelles avec leurs réacteurs, l’empennage horizontal et la dérive.
- Atelier 3D, Saturn V : son corps est un seul cylindre dans le fichier ; il est découpé en étages (S-IC, S-II, S-IVB, adaptateur, vaisseau Apollo), qui s’écartent en vue éclatée. Couchée, la fusée était à moitié dans le sol (la hauteur de référence restait celle de la fusée debout) : elle reste maintenant posée sur le sol.
- Atelier 3D, hélicoptère : le rotor de queue tournait autour du mauvais axe (il montait et descendait). L’axe de chaque rotor est maintenant calculé d’après sa forme. Les rotors tournent plus vite, avec un disque translucide qui évoque les pales lancées.

## Version 14.90 — Section internationale : la 6e atteint 50 chapitres

- 23 chapitres de 20 questions de plus, en anglais, chacun avec sa fiche :
  - langue : modaux, futur, pronoms, construire ses phrases, ponctuation, prononciation, paragraphes et connecteurs ;
  - lecture, écriture et oral : textes non fictionnels, stratégies de lecture, théâtre, prise de parole, décrire un lieu, critique de livre, fêtes et traditions du Royaume-Uni ;
  - DNL : Mésopotamie, fleuves, Londres, civilisation de l’Indus, premiers humains, temps et climats, forêts tropicales, volcans et séismes, Phéniciens.
- Règles détaillées, aucune question reprise d’un autre chapitre, noms des chapitres dans les 5 autres langues.
- Tests : v14.90 ajouté ; total de la section porté à 2 040 questions, 50 chapitres en 6e.

## Version 14.89 — Section internationale : la 6e passe de 7 à 27 chapitres

- 20 chapitres de 20 questions, en anglais comme le reste de la section, chacun avec sa fiche :
  - langue : noms (pluriels, possessifs, dénombrables), orthographe et homophones, présent simple et en -ing, passé simple (dont la prononciation de -ed), adjectifs, prépositions, questions ;
  - littérature et écriture : mythes grecs, fables et contes (Ésope, Perrault, Grimm, Andersen, cités par leur titre), formes poétiques, écrire une histoire ;
  - DNL histoire-géographie : Bretagne préhistorique, Égypte ancienne, Grèce antique, Bretagne romaine, Chine des Qin et des Han, océans et littoraux, agriculture, régions polaires et montagnes, lire une carte.
- Règles détaillées (au moins 80 caractères) et aucune question reprise d’un autre chapitre de l’application.
- Noms des chapitres dans les 5 autres langues.
- Tests : v14.89 ajouté ; total de la section porté à 1 580 questions et 27 chapitres en 6e.

## Version 14.88 — STI2D à 50 chapitres

- 15 chapitres de terminale, 20 questions chacun avec fiche (essentiel, exemple résolu, méthode, pièges, vanne) :
  - en situation : ingénierie ferroviaire, mécatronique automobile, acoustique du bâtiment, sécurité électrique et habilitation, ponts et ouvrages d’art ;
  - industrie et organisation : maintenance et fiabilité, gestion de projet, efficacité énergétique industrielle, logistique et traçabilité, puissances active et réactive ;
  - approfondi : dynamique de rotation, adressage et sous-réseaux IP, conversion d’énergie et alimentations, résistance des matériaux des poutres, machines tournantes et transmissions.
- Questions appliquées et calculs détaillés ; chaque question vérifiée contre les quelque 36 000 autres (aucune reprise).
- Noms des chapitres en anglais, espagnol, allemand, italien et portugais ; contenu en français.
- Tests : v14.88 ajouté, comptes STI2D portés à 50 chapitres et 1 000 questions.

## Version 14.87 — STI2D : 15 nouveaux chapitres (vers 50)

- La STI2D passe de 20 à 35 chapitres (300 questions de plus), chacun avec sa fiche et son nom traduit en 5 langues.
- 1re, programme d’abord : analyse fonctionnelle et cahier des charges ; dessin technique, cotation et CAO ; procédés de fabrication ; capteurs ; microcontrôleurs et interfaces.
- 1re, études de cas : vélo à assistance électrique, maison connectée, drone, éclairage ; histoire des techniques et de l’innovation.
- Terminale (2I2D) : installation photovoltaïque en toiture, recharge des véhicules électriques, automatismes et GRAFCET, réseau d’eau potable, bâtiment à énergie positive.
- Anti-répétition : la base de l’appli couvrant déjà beaucoup de notions de base (SI, ingénieur, prototypiste), les questions sont appliquées (situations, calculs, choix techniques) ; chaque question a été comparée à toute l’appli et 76 questions trop proches ont été réécrites.
- Tests : v14.87 (nouveaux chapitres, aucune question déjà posée ailleurs) ; v14.14 mis à jour (35 chapitres, 700 questions).

## Version 14.86 — Enseignement scientifique de terminale : 50 chapitres

- 26 nouveaux chapitres de 20 questions (520 questions), chacun avec sa fiche ; la terminale passe de 24 à 50 chapitres.
- Niveau qui monte du programme vers l’approfondissement :
  - *Science, climat et société* : histoire de la science du climat (de Fourier aux Nobel 2021), cycle du carbone en chiffres, eau, ville et chaleur, agriculture et alimentation, risques naturels, qualité de l’air et ozone, géo-ingénierie, cryosphère, justice climatique, mesurer et protéger la biodiversité.
  - *Le futur des énergies* : ordres de grandeur, mobilités, empreinte du numérique, métaux de la transition, énergies de la mer, histoire des transitions énergétiques, techniques en développement (présentées comme telles).
  - *Une histoire du vivant* : croissance logistique, apprentissage automatique vu de l’intérieur, paléogénomique, lire une étude scientifique, domestication, symbioses, intelligence animale, horloges du vivant.
- Anti-répétition : chaque question comparée aux questions de toute l’appli ; les chapitres trop proches d’un chapitre existant (microbiote, épigénétique, biotechnologies) ont été remplacés par des sujets nouveaux.
- Noms traduits en 5 langues ; projections présentées comme des scénarios.
- Tests : v14.86 (50 chapitres de terminale, aucune question déjà posée ailleurs) ; v11.1 mis à jour (1 320 questions).

## Version 14.85 — Enseignement scientifique de terminale : 10 nouveaux chapitres (vers 50)

- 10 chapitres de 20 questions, chacun avec sa fiche, dans les trois domaines du programme :
  - *Science, climat et société* : océans et acidification, carottes de glace et climats du passé, GIEC, modèles et scénarios, atténuation et adaptation.
  - *Le futur des énergies* : énergie nucléaire (fission, déchets, fusion), renouvelables variables, équilibre du réseau électrique.
  - *Une histoire du vivant* : Hardy-Weinberg et dérive, arbres phylogénétiques, l’évolution en action.
- Anti-répétition : chaque question a été comparée aux 36 000 questions de l’appli ; 89 questions trop proches de notions déjà posées ont été réécrites (par exemple le névé, les CDN, Ecowatt, le MOX, les lézards de Pod Mrčaru, l’AMOC).
- Projections présentées comme des scénarios, jamais comme des certitudes ; chiffres arrondis et stables.
- Noms des chapitres traduits en anglais, espagnol, allemand, italien et portugais.
- Test v14.85 : 20 questions par chapitre, fiches complètes, aucune question déjà posée ailleurs, vannes validées, 5 langues.

## Version 14.84 — Téléphone et accessibilité

- Écrans de l’appli passés sur un téléphone de 412 × 800 : accueil, matières, maths, question, correction, leçon, anglais, Espace parents.
- Après une réponse, sur téléphone, la page défile pour montrer la correction de Plumo et le bouton « Suivant » (questions des matières, pièges d’anglais, jeux de mots) : ils restaient sous le bord de l’écran.
- Écran tactile : plus de cadre de focus posé automatiquement sur la première réponse ou sur le titre (on croyait une réponse déjà choisie) ; les cadres reviennent dès qu’on utilise le clavier.
- L’effet de survol des réponses ne reste plus collé sous le doigt sur la question suivante.
- Accueil : « Ma langue » et « Mon programme » l’un sous l’autre sur téléphone ; « France · CE1 → bac » n’est plus coupé.
- Accessibilité (axe-core, règles WCAG 2.2 AA et bonnes pratiques) : de 70 alertes à 0 sur 11 écrans. Chaque écran a une zone principale et un titre de niveau 1 (invisible, pour les lecteurs d’écran) ; les pages 3D ont une zone principale ; les fiches qui défilent sont accessibles au clavier ; les noms des planètes de l’Univers sont dans la zone principale.
- Statistiques (coin admin, « Sections les plus utilisées ») : les pages 3D (atlas, atelier, galerie, Univers, monde 3D, Mots City, labo maths) et les métiers ont maintenant leurs propres tableaux. Toujours anonyme : au plus une fois par jour et par appareil, rien si le navigateur demande de ne pas être suivi.
- Univers : Titan n’est plus traversé par Encelade (lunes rangées dans l’ordre réel, au-delà des anneaux, orbites séparées) ; Cérès a des cratères ronds au lieu de lignes de niveau ; les astéroïdes et la toile cosmique sont des points ronds de taille fixe (de près, c’étaient de grands carrés gris) ; les sphères de l’univers observable et de Laniakea sont des voiles lumineux au lieu d’un maillage en fil de fer.
- Groupe local : Voie lactée, Andromède, galaxie du Triangle, M32, M110 et Nuages de Magellan peints comme sur une photo (noyau doré, bras bleutés, nébuleuses roses, poussières), cliquables, chacun avec sa fiche ; vue de départ recentrée.
- Atelier : la navette et la station NASA, livrées sans couleur, sont peintes pièce par pièce (réservoir externe orange-brun, navette blanche à ventre noir, ailes solaires ambrées, radiateurs blancs, poutre métallique).
- Atelier : la maquette simplifiée n’apparaît plus une seconde avant le modèle réaliste (avion, hélicoptère, rover…) : un message « Chargement du modèle réaliste… » la remplace.
- Atelier : la vue éclatée des modèles réalistes écarte des blocs entiers (les bandes de peinture, logos et hublots ne s’envolent plus seuls) ; pour l’avion de ligne, réacteurs et trains d’atterrissage se détachent et la cellule reste entière.
- Test v14.84.

## Version 14.83 — Consolidation : 3D, traductions, serveur

- Bilan complet avant d’ajouter des nouveautés : détails dans docs/CONSOLIDATION-v14.83.md.
- 3D : 7 pages passées sur ordinateur et sur téléphone simulé, 12 onglets de l’atlas et 11 modèles de l’atelier ouverts un par un, sans erreur.
- Atelier : en relâchant le curseur de la vue éclatée, la vue se recadre pour montrer toutes les pièces (sauf si l’élève a bougé la vue).
- Galerie sur téléphone : fiche plus courte, pliable en touchant son titre (elle cachait le modèle et passait sous le zoom).
- Univers : les noms des lunes n’apparaissent que si elles se détachent de leur planète (plus de noms empilés sur Saturne ou Jupiter).
- Atlas sur téléphone : la rangée d’onglets s’estompe à droite pour montrer qu’elle défile.
- Téléphone, pages 3D (atlas, atelier, galerie, Univers) : bloc de zoom compact (+, −, et ✥ pour afficher les flèches de déplacement), sans le grand curseur qui couvrait les panneaux ; panneaux limités en hauteur et placés pour ne plus se superposer ; fiche de l’Univers pliable en touchant son titre.
- Traductions : environ 120 noms de chapitres et de domaines qui restaient en français en anglais, espagnol et allemand (js/mat-noms-en-es-de.js).
- Serveur : le test du serveur PHP tourne de bout en bout avec MariaDB (138 réussis) ; le script de test ne dépend plus de /run/mysqld.
- Test v14.83.

## Version 14.82 — Histoire, découvertes et avenir : informatique, architecte, enseignant, banque

- 8 nouveaux chapitres de 20 questions (160 questions), chacun avec sa fiche de cours, dans les domaines « Histoire et grandes découvertes » et « Nouveautés et avenir ».
- Informatique : de la Pascaline, Leibniz, Jacquard, Babbage, Boole et Shannon à Unix, la clé publique et Linux ; puis quantique, cryptographie post-quantique, sobriété numérique, NIS 2, Cyber Resilience Act.
- Architecte : d’Imhotep, des ziggourats et du pont du Gard au gratte-ciel, à Perret et Prouvé ; puis bois, biosourcés, réemploi, ZAN, îlots de chaleur, BIM, adaptation au climat.
- Enseignant : de Platon et Quintilien à Fröbel, Kergomard, Braille, Piaget, Vygotski et Dehaene ; puis récupération en mémoire, neuromythes, école inclusive, IA, éducation aux médias.
- Banque : des tablettes de Mésopotamie, de Pacioli et des premiers billets à la carte à puce et au microcrédit ; puis euro numérique (projet), virements instantanés, DORA, finance durable, fraude au faux conseiller.
- Ces métiers avaient déjà un chapitre d’histoire : aucune question n’est répétée. Les pistes d’avenir sont présentées comme des pistes, sans prédiction certaine.
- Fichiers : js/mat-histoire-avenir-4.js et js/mat-histoire-avenir-5.js. Test v14.82.
- Correctif atelier 3D : la vue éclatée ne bougeait pas sur les modèles réalistes (hélicoptère, avion, NASA). Les déplacements étaient appliqués dans le repère du modèle, fortement réduit : à 100 %, les pièces bougeaient d’une fraction de millimètre. Chaque élément s’écarte maintenant du centre, dans le bon repère.
- Correctif atlas, mode Chapitres : les systèmes des structures citées sont affichés (la moelle épinière était invisible car le système nerveux restait décoché) ; le reste du squelette reste lisible et les muscles deviennent une silhouette discrète, au lieu d’une masse rouge où seuls quelques os flottaient.

## Version 14.81 — Mathématicien : calculs « à l’infini »

- 15 chapitres approfondis du niveau mathématicien (v14.80) ont maintenant, en plus de leurs 20 questions, un générateur de calculs : 61 types d’exercices, avec un énoncé tiré au hasard à chaque fois, la correction calculée et expliquée, toujours 4 choix et des erreurs typiques vannées avec bienveillance.
- Thèmes : indicatrice d’Euler, théorèmes de Wilson et de Fermat, PGCD et Bézout, triplets pythagoriciens, permutations et groupes diédraux, calcul modulaire et inverses, polygones constructibles, combinaisons, anagrammes, inclusion-exclusion, chemins dans une grille, principe des tiroirs, nombres complexes, échantillonnage et harmoniques, méthodes de Newton, d’Euler et des trapèzes, ellipses, formule d’Euler V − A + F, pavages, graphes et arbres, hypercubes, espérance, écart-type, Bayes, médiane, marge d’erreur, optimisation.
- Les questions générées sont en français ; dans les autres langues, ces chapitres restent en français comme avant (aucune traduction inventée).
- Fichier : js/mat-mathematicien-70-calculs.js. Test v14.81 (300 tirages par chapitre, corrections vérifiées).

## Version 14.80 — mathématicien plus loin : 20 nouveaux chapitres (de 50 à 70)

- **Arithmétique et algèbre** : nombres premiers avancés (théorème des nombres premiers, Dirichlet, Wilson, AKS, Green-Tao) ; équations diophantiennes (Bézout, Pell-Fermat, sommes de carrés, courbes elliptiques) ; groupes et symétries (permutations, Rubik’s Cube, 17 papiers peints, Monstre) ; corps, Galois et constructions impossibles ; combinatoire (tiroirs, Ramsey, Catalan, partitions).
- **Analyse** : analyse complexe (Cauchy, résidus, zêta) ; Fourier (FFT, échantillonnage, ondelettes) ; équations aux dérivées partielles (chaleur, ondes, Navier-Stokes) ; mesure et intégrale de Lebesgue ; analyse numérique (Newton, Euler, flottants, Ariane 5).
- **Géométrie** : géométrie projective, coniques, pavages et polyèdres (Penrose, « chapeau », ballon de football), graphes avancés, dimensions supérieures.
- **Probabilités, recherche et métiers** : probabilités avancées (grands nombres, TCL, marches aléatoires, Markov), statistiques (p-value, corrélation, biais), optimisation (Lagrange, simplexe, brachistochrone), les 23 problèmes de Hilbert, devenir mathématicien (nouveau domaine « Études et métiers »).
- 400 questions expliquées, une fiche par chapitre avec un exemple calculé, noms et domaines traduits en 5 langues.
- Test v14.80 ajouté ; comptes mis à jour (50 → 70 chapitres).

## Version 14.79 — mathématicien : 20 nouveaux chapitres (de 30 à 50)

- **Histoire et grandes découvertes (10 chapitres)** : Antiquité (Babylone, Égypte, Euclide, Archimède, Ératosthène, Hypatie) ; Inde, Chine et monde arabo-persan (zéro, Brahmagupta, Liu Hui, Al-Khwarizmi, Omar Khayyam, Fibonacci) ; de la Renaissance à Newton (Cardan, Viète, Napier, Descartes, Fermat, Pascal, Newton, Leibniz) ; Euler et Gauss ; XIXe siècle (Galois, Riemann, Cantor, Ada Lovelace, Kovalevskaïa, Poincaré) ; XXe siècle (Hilbert, Ramanujan, Turing, Shannon, Nash, Bourbaki) ; mathématiciens contemporains (Grothendieck, Wiles, Perelman, Tao, Mirzakhani, Viazovska) ; les mathématiciennes ; grands prix et conjectures (Fields, Abel, Goldbach, Riemann, Syracuse) ; l’infini.
- **Domaines nouveaux (10 chapitres)** : topologie, géométries non euclidiennes, fractales et chaos, cryptographie, théorie des jeux (nouveau domaine « Mathématiques appliquées »), logique et calculabilité (Gödel, Turing, P = NP), nombres célèbres, paradoxes, mathématiques dans le monde réel, mathématiques de demain (preuves vérifiées, IA, Langlands).
- 400 questions expliquées, une fiche par chapitre avec un exemple calculé, noms et domaines traduits en 5 langues ; aucune prédiction présentée comme certaine.
- Test v14.79 ajouté ; compte de chapitres mis à jour (30 → 50).
- **Atlas anatomique, correctif** : en mode « Sortir un organe », cocher ou décocher Peau (ou un autre système) ou bouger la transparence de la peau faisait réapparaître tout le corps autour de l’organe agrandi. Le corps reste désormais masqué ; les choix s’appliquent quand on remet l’organe dans le corps.

## Version 14.78 — nouveautés 3D des v14.73 à v14.77 réunies avec le contenu de la v14.73

- Réunit deux branches parties de la v14.72 : les nouveaux chapitres (v14.73 : juriste, ingénieur, EPS, master) et les améliorations 3D livrées à part sous les numéros 14.73 à 14.77 (notes reprises dans `docs/3d/`).
- **Rendu 3D** (repris) : module partagé `js/realisme-3d.js` (couleurs ACES/sRGB, filtrage anisotrope, reflets, ombres jusqu’à 4096 px sur ordinateur), appliqué à l’univers, à l’atlas anatomique, à l’atelier et à la galerie ; résolution jusqu’à 3 sur ordinateur et 1,75 sur téléphone.
- **Atelier** (repris et corrigé) : avion de ligne, hélicoptère, Saturn V, navette spatiale, Gemini et télescope James-Webb affichés en modèles réels (vinish.dev CC BY 4.0, NASA 3D Resources).
  - Correctifs : les quatre modèles NASA ne se chargeaient jamais (table de pièces absente) ; les modèles étaient à moitié sous le sol (on ne voyait que l’empennage de l’avion) ; faces visibles des deux côtés comme dans la galerie.
  - Textes justes : chaque modèle réel a sa propre description (la Saturn V n’était plus décrite comme un « lanceur générique à deux étages », le James-Webb comme un « satellite géostationnaire ») ; pas d’étiquette de pièce trompeuse sur les modèles NASA ; animation « Mouvement de présentation » au lieu de « Vol stationnaire » pour les engins spatiaux.
  - Rien de supprimé : un bouton « 🧩 Maquette pédagogique » rend la maquette complète (toutes les pièces, fiches, coupes, flux et animations : séparation des étages, rentrée, déploiement) ; le choix est mémorisé.
- **Univers** (repris et ajusté) : sphères plus fines ; textures calculées en 1024 au chargement (512 sur téléphone) puis passées en 2048 en arrière-plan sur ordinateur, seulement pour les planètes sans photo réelle — la version 2048 d’emblée triplait le temps de chargement ; profil mobile rétabli (résolution plafonnée à 1,75).
- Vérifié dans Chrome sans carte graphique (rendu logiciel) : les six modèles réels s’affichent, le retour à la maquette fonctionne, aucune erreur sur l’atelier, l’univers, l’atlas, la galerie, le monde 3D et l’accueil. Un essai sur vrais appareils reste à faire.

## Version 14.73 — histoire, découvertes, nouveautés et avenir : juriste, ingénieur, EPS, master

- Deux nouveaux chapitres par matière, dans les domaines **Histoire et grandes découvertes** et **Nouveautés et avenir** (noms traduits en 5 langues).
- **Juriste** : histoire du droit (Hammurabi, Douze Tables, Justinien, Magna Carta, Montesquieu, Beccaria, 1789, Code civil, DUDH, CEDH, Constitution de 1958, QPC) ; droit de demain (legaltech, open data, règlement européen sur l’IA, DSA, climat, droits de la nature, espace, neurodroits).
- **Ingénieur** : histoire des techniques (roue, Archimède, Vitruve, pont du Gard, imprimerie, Watt, Faraday, Tesla, Diesel, transistor, Apollo 11) ; ingénierie de demain (hydrogène, fusion, impression 3D, jumeaux numériques, écoconception, économie circulaire, low-tech).
- **EPS** : histoire du sport (Olympie, Coubertin, femmes aux Jeux, Jeux d’hiver et paralympiques, Ling, Amoros, Hébert) ; sport de demain (santé, sport sur ordonnance, capteurs, arbitrage vidéo, dopage génétique, climat, inclusion).
- **Master** : grandes découvertes (Hilbert, Noether, Gödel, Turing, Einstein, Planck, Higgs, ondes gravitationnelles, Fermat, Perelman, ADN, Kelsen) ; grandes questions ouvertes (Riemann, P = NP, gravité quantique, matière noire, cryptographie post-quantique).
- 160 questions, une fiche par chapitre, aucune prédiction présentée comme certaine. Test v14.73 ajouté.

## Version 14.72 — histoire, découvertes, nouveautés et avenir : médecine, infirmier, psychologie

- Même traitement que la sophrologie pour trois métiers : deux nouveaux domaines, **Histoire et grandes découvertes** et **Nouveautés et avenir** (noms traduits en 5 langues).
- **Médecine (+4)** : de l’Égypte au Moyen Âge (Imhotep, Hippocrate, Galien, Avicenne, Ibn al-Nafis), grandes découvertes de Vésale aux greffes, nouveautés (ARN messager, CRISPR, immunothérapie, robots, IA), médecine de demain (précision, prévention, antibiorésistance, « Une seule santé », bioéthique).
- **Infirmier (+3)** : histoire des soins (des hospices au diplôme d’État, Nightingale, Croix-Rouge, Chaptal, Henderson), nouveautés du soin (télésoin, pratique avancée, simulation, recherche), avenir du métier.
- **Psychologie (+3)** : grandes découvertes sur le cerveau et l’esprit (Gage, Broca, Wernicke, Wundt, Pavlov, Binet, H. M., Kahneman), nouveautés (science ouverte, thérapies de troisième vague, numérique, pair-aidance), avenir de la santé mentale (avec le 3114 en cas de détresse).
- 200 questions, une fiche par chapitre, chapitres reliés à l’atlas 3D. Aucune prédiction présentée comme certaine, aucune posologie.
- Test v14.72 ajouté ; test infirmier adapté (34 → 37 chapitres).

## Version 14.71 — sophrologue ×3 : histoire, découvertes, nouveautés et avenir

- Le métier **Sophrologue** passe de 10 à **30 chapitres** (600 questions, une fiche par chapitre, noms traduits en 5 langues).
- Nouveau domaine **Histoire et grandes découvertes** : racines anciennes (yoga, qi gong, stoïciens), influences orientales (yoga, bouddhisme tibétain, zen), pionniers de la relaxation (Jacobson, Schultz, Vittoz, Coué, hypnose), histoire de la sophrologie depuis Madrid en 1960, grandes découvertes sur le stress (Cannon, Selye, Benson, Kabat-Zinn).
- Nouveau domaine **Nouveautés et avenir** : neurosciences de la détente, outils numériques (applications, biofeedback, réalité virtuelle, données personnelles), recherche et preuves (essais, biais, placebo), nature et bien-être (bains de forêt), avenir du métier (prévention, école, soins de support, éthique), sans prédiction présentée comme un fait.
- Bien-être au quotidien : émotions, confiance en soi, concentration, pleine conscience, écrans et sommeil. Techniques et métier : visualisation, voix et guidage, enfants et adolescents, sport et préparation mentale, sophrologie au travail.
- Contenu de bien-être éducatif : aucune promesse de soin, orientation vers les professionnels de santé.
- Carte « Métier : sophrologue » mise à jour. Test v14.71 ajouté, test v14.69 adapté.

## Version 14.70 — Espagnol et allemand à 30 sujets : toutes les matières en ont au moins 30

- Espagnol : 7 nouveaux chapitres de 20 questions avec fiche (nombres, heure et dates ; corps, santé et sport ; loisirs et numérique ; nature, météo et environnement ; expressions idiomatiques ; faux amis ; pays et cultures du monde hispanophone). 23 → 30 sujets.
- Allemand : 7 nouveaux chapitres (nombres, heure et dates ; corps, santé et sport ; loisirs et numérique ; nature, météo et environnement ; expressions et proverbes ; faux amis ; pays et cultures germanophones). 23 → 30 sujets.
- 280 nouvelles questions expliquées en français, noms de chapitres traduits en 5 langues, domaines regroupés ; tests v14.70.

## Version 14.69 — Nouveau métier : sophrologue ; Espace parents : code de secours plus clair et réinitialisation après 24 heures

- Nouvelle matière « Métier : sophrologue » (cartes « Plus loin que le programme » et « Après le bac ») : 10 chapitres de 20 questions avec fiche (découvrir la sophrologie, respiration, conscience du corps, stress et examens, sommeil, techniques, déroulé d’une séance, publics et lieux, devenir sophrologue, déontologie et limites). 200 questions en français, noms traduits en 5 langues. Contenu éducatif de bien-être : ni diagnostic, ni traitement, orientation vers les soignants.
- Espace parents : l’écran « Mot de passe oublié » explique que le code de secours compte 12 caractères (ABCD-EFGH-JKLM) et signale un mot de passe tapé à la place du code.
- Code de secours perdu : un adulte peut demander la remise à zéro du seul mot de passe parent ; elle n’est possible qu’après 24 heures, la progression est gardée, et une connexion avec le bon mot de passe annule la demande. Textes traduits en 5 langues ; tests v14.69.

## Version 14.68 — Médecine, enseignement scientifique, EPS, mathématicien, physique-chimie et SVT de spécialité à 30 sujets

- Médecine : 6 nouveaux chapitres (cœur et circulation, respiration, reins, hormones, hygiène et prévention des infections, relation de soin). Contenu éducatif, sans posologie. 24 → 30 sujets.
- Enseignement scientifique : 4 nouveaux chapitres (saisons, radioactivité et datation, stockage de l’énergie, épidémies et modèles). 26 → 30 sujets.
- EPS : 3 nouveaux chapitres (échauffement et récupération, course d’orientation, escalade). 27 → 30 sujets.
- Mathématicien : 2 nouveaux chapitres (grands mathématiciens et mathématiciennes, logarithme népérien). 28 → 30 sujets.
- Physique-chimie de spécialité : 2 nouveaux chapitres (bilans d’énergie et transferts thermiques, grandes expériences). 28 → 30 sujets.
- SVT de spécialité : 1 nouveau chapitre (le microbiote humain). 29 → 30 sujets.
- 360 nouvelles questions en français, une fiche par chapitre, noms de chapitres traduits en 5 langues ; tests v14.68.

## Version 14.67 — Technologie et sciences de l’ingénieur à 30 sujets

- Technologie (collège, 5e à 3e) : 8 nouveaux chapitres de 20 questions avec fiche (histoire des inventions, habitat et ouvrages, mobilité et transports, matériaux, électricité et circuits, capteurs et actionneurs, algorithmes et programmation par blocs, représenter un objet). 22 → 30 sujets.
- Sciences de l’ingénieur : 8 nouveaux chapitres (1re : éco-conception, liaisons mécaniques, transmissions, systèmes embarqués, objets connectés ; Tle : conversion d’énergie électrique, fiabilité et sécurité, transferts thermiques). 22 → 30 sujets.
- 320 nouvelles questions en français, noms de chapitres traduits en 5 langues, domaines regroupés ; tests v14.67.

## Version 14.66 — Philosophie, HGGSP et NSI à 30 sujets

- Philosophie : 9 nouveaux chapitres de 20 questions (philosophes de l’Antiquité, du XVIIe siècle, des Lumières, du XIXe et du XXe siècle ; repères du programme ; logique et argumentation ; grandes théories morales ; philosophie politique), chacun avec sa fiche. 21 → 30 sujets.
- HGGSP : 7 nouveaux chapitres (cartes et représentations, organisations internationales, puissance douce, migrations internationales, ressources stratégiques, cyberespace, Arctique et Antarctique). 23 → 30 sujets.
- NSI : 5 nouveaux chapitres (logique booléenne et circuits, projets et outils, complexité et preuves, intelligence artificielle, cryptographie). 25 → 30 sujets.
- 420 nouvelles questions en français, noms de chapitres traduits en 5 langues, domaines regroupés ; tests v14.66.

## Version 14.65 — Toutes les matières françaises à 20 sujets au moins

- 18 nouveaux sujets de 20 questions, en français, chacun avec sa fiche :
  - STL 16 → 20 : physiologie humaine, analyses de biologie médicale, microbiologie alimentaire et environnementale, matériaux ;
  - Généticien 16 → 20 : cytogénétique, grandes découvertes de la génétique, génétique des plantes, origines humaines ;
  - HLP 17 → 20 : dialoguer et débattre, le temps et l’écriture de soi, l’humain face aux sciences et aux techniques ;
  - Géologue 18 → 20 : lire une carte géologique, l’eau souterraine ;
  - LLCER anglais 18 → 20 : le cinéma anglophone, le roman de langue anglaise ;
  - Aéronautique et spatial 18 → 20 : les drones, fabriquer un avion (avec leur vue 3D) ;
  - Astrophysicien 19 → 20 : physique stellaire (avec sa vue 3D).
- Domaines regroupés, noms de chapitres traduits, nouveaux tests v14.65.

## Version 14.64 — Objectif NASA et Grandes écoles : 20 sujets chacun

- Objectif NASA 14 → 20 sujets : la NASA et ses centres, programmes habités (Mercury, Gemini, Skylab, navette), grandes sondes robotiques, ingénierie spatiale, observer la Terre depuis l’espace, coopération internationale (20 questions chacun, en français, avec fiche).
- Grandes écoles 13 → 20 sujets : chimie, économie, culture générale et dissertation, anglais des concours ; classes préparatoires, écoles de commerce, écoles d’ingénieurs et ENS.
- Domaines regroupés, noms de chapitres traduits, nouveaux tests v14.64 ; anciens tests de comptage ajustés.

## Version 14.63 — Niveau juriste et STD2A : 20 sujets chacun

- Juriste 13 → 20 sujets : institutions et sources du droit, droit des contrats, responsabilité civile, droit du travail, droit de la famille, droit européen, droit administratif (20 questions chacun, en français, avec fiche).
- STD2A 13 → 20 sujets : histoire de l’art, histoire de l’architecture, photographie et image animée, lire une image (1re) ; métiers d’art, design responsable, grands designers (Tle).
- Domaines regroupés, noms de chapitres traduits, nouveaux tests v14.63 ; anciens tests de comptage ajustés.

## Version 14.62 — Banque et STHR : 20 sujets chacune

- Banque 12 → 20 sujets : histoire de la banque, relation client, gestion de patrimoine, crédit immobilier, retraite, crises financières, finance durable, banque internationale (20 questions chacun, en français, avec fiche).
- STHR 12 → 20 sujets : tourisme et territoires, pâtisserie et boulangerie, produits et signes de qualité, arts de la table (1re) ; droit de l’hôtellerie-restauration, créer ou reprendre un établissement, allergènes, gaspillage alimentaire et biodéchets (Tle).
- Domaines regroupés, noms de chapitres traduits, nouveaux tests v14.62 ; anciens tests de comptage ajustés.

## Version 14.61 — LLCER espagnol et LLCER allemand à 20 sujets

- LLCER espagnol : 9 nouveaux chapitres de 20 questions avec fiche — en 1re : grandes villes, l’Espagne démocratique, géographie du monde hispanophone, fêtes et traditions, peuples autochtones ; en Tle : théâtre et poésie, cinéma hispanique, femmes et émancipations, l’Amérique latine aujourd’hui : 11 → 20 sujets.
- LLCER allemand : 9 nouveaux chapitres de 20 questions avec fiche — en 1re : musique, philosophes, cinéma, de l’Empire à Weimar ; en Tle : écologie et énergie, école et formation, savants et inventeurs ; en 1re et Tle : villes de l’espace germanophone, l’Allemagne en Europe : 11 → 20 sujets.
- Questions en français, noms de chapitres traduits en 5 langues, domaines du programme conservés et groupés.
- Tests v11.7 et v11.8 adaptés (chapitres traduits) ; deux nouveaux tests v14.61.

## Version 14.60 — Latin et grec au lycée : 10 chapitres de plus

- Latin, de la 2nde à la terminale : 5 nouveaux chapitres de 20 questions avec fiche (historiens, poètes, théâtre et éloquence, philosophie à Rome, expressions latines et étymologie).
- Grec ancien, de la 2nde à la terminale : 5 nouveaux chapitres de 20 questions avec fiche (épopée homérique, théâtre, philosophes, historiens et cité, racines grecques du vocabulaire savant).
- En terminale, LCA passe de 6 à 16 chapitres. Questions en français, noms de chapitres traduits en 5 langues, domaines toujours groupés.
- Tests v6.30 et v10.36 adaptés (chapitres traduits) ; nouveau test v14.60.

## Version 14.59 — Niveau grand scientifique à 20 sujets

- Niveau grand scientifique : 10 nouveaux chapitres de 20 questions avec fiche (biais et statistiques, hasard et probabilités, particules élémentaires, énergie et thermodynamique, matériaux, exoplanètes et vie ailleurs, cerveau et neurosciences, écologie, apprentissage automatique, cryptographie) : 10 → 20 sujets.
- Questions en français, noms de chapitres traduits en 5 langues, domaines toujours groupés.
- Tests v12.39 et v12.47 adaptés (chapitres traduits) ; nouveau test v14.59.

## Version 14.58 — Culture générale et Géophysicien à 20 sujets

- Culture générale : 11 nouveaux chapitres thématiques de 20 questions avec fiche (peinture, architecture, sculpture et photographie, musique classique et opéra, jazz-rock-rap et musiques du monde, cinéma, théâtre-danse-cirque, mythes et grands récits, économie au quotidien, institutions et citoyenneté, géographie du monde) : 9 → 20 sujets, de la 5e à la terminale, en trois nouveaux domaines traduits.
- Niveau géophysicien : 11 nouveaux chapitres de 20 questions avec fiche (ondes sismiques, tsunamis, risque sismique, paléomagnétisme, prospection, tomographie et manteau, surveillance des volcans, planètes et impacts, paléoclimats, cryosphère, courants-marées-niveau des mers) : 9 → 20 sujets.
- Questions en français, noms de chapitres traduits en 5 langues, domaines toujours groupés.
- Atelier 3D : la vue se cadre automatiquement sur les pièces du modèle réellement affiché, centré dans la zone visible et en entier — la station spatiale et le rover NASA ne sortent plus de l’écran ; le bouton ⌖ de la croix recadre le modèle entier.
- Tests v9.7, v10.40, v12.13 et v13.63 adaptés (chapitres traduits ou générés) ; trois nouveaux tests v14.58.

## Version 14.57 — Master et Grandes découvertes à 20 sujets

- Niveau master : 16 nouveaux chapitres de 20 questions avec fiche (algèbre, probabilités, analyse complexe, théorie des nombres, cardiologie, neurologie, infectiologie, génétique médicale, droit pénal, international, des affaires, administratif, statistique, électromagnétisme, matière condensée, astrophysique) : 4 → 20 sujets.
- Grandes découvertes : 13 nouveaux chapitres de 20 questions avec fiche (mathématiques anciennes et modernes, mesure du monde, chimie, énergie, atome et lumière, conquête spatiale, inventions, médecine, génétique, évolution, histoire de la Terre et des océans, communications) : 7 → 20 sujets.
- Questions en français, noms de chapitres traduits en 5 langues, domaines toujours groupés.
- Tests v13.49 et v13.61 adaptés (ils comptent les chapitres générés) ; deux nouveaux tests v14.57.

## Version 14.56 — Déplacer la vue 3D sans toucher au modèle

- Nouvelle croix « DÉPLACER » sous le zoom, dans l’atelier du prototypiste, l’atlas du corps humain, la galerie 3D et l’univers : ↑ ← → ↓ font glisser la vue tant que le bouton reste enfoncé, ⌖ recentre.
- Les flèches du clavier font de même (sauf dans un champ ou sur un curseur).
- Le pas suit la distance (aussi fin de près que de loin) ; dans l’univers, le décalage est conservé pendant le suivi d’une planète.
- Module commun js/deplacement-3d.js, disponible hors ligne ; nouveau test v14.56.

## Version 14.55 — SNT à 20 sujets

- La matière SNT (seconde) passe de 7 à 20 chapitres : 13 nouveaux chapitres de 20 questions expliquées, chacun avec sa fiche (260 questions).
- Réseaux et Web : cybersécurité au quotidien, citoyenneté numérique et vie privée, histoire de l’informatique, intelligence artificielle, métiers du numérique.
- Données et localisation : programmer en Python, codage de l’information, algorithmique, numérique et environnement, tableurs et bases de données.
- Objets et images : robotique et capteurs, son et vidéo numériques, l’ordinateur et ses composants.
- Questions en français, noms de chapitres traduits ; le test v13.80 compte désormais les 7 thèmes traduits ; nouveau test v14.55.

## Version 14.54 — Psychologie à 20 sujets

- La matière Psychologie passe de 7 à 20 chapitres : 13 nouveaux chapitres de 20 questions expliquées, chacun avec sa fiche (260 questions).
- Cerveau et cognition : neuropsychologie, perception et attention, émotions et stress, langage et pensée.
- Développement et méthodes : développement de l’enfant et de l’adolescent, méthodes de recherche, tests et évaluation.
- Grands courants et expériences : psychologie sociale, histoire de la psychologie, psychothérapies.
- Études et métiers : santé mentale (repères, idées reçues, où trouver de l’aide), psychologie du travail, déontologie.
- Contenu éducatif, sans conseil de traitement ; questions en français, noms de chapitres traduits ; nouveau test v14.54.

## Version 14.53 — Enseignant à 20 sujets

- La matière Enseignant passe de 6 à 20 chapitres : 14 nouveaux chapitres de 20 questions expliquées, chacun avec sa fiche (280 questions).
- Pédagogie : grands pédagogues, sciences cognitives, apprendre à lire et à écrire, enseigner les mathématiques, préparer ses cours, numérique à l’école, difficultés et troubles des apprentissages, communiquer en classe et avec les familles, enseigner à la maternelle.
- Études et métiers : histoire de l’école, carrière et statut, autres métiers de l’éducation, l’école dans le monde, vie scolaire et lutte contre le harcèlement.
- Questions en français, noms de chapitres traduits ; domaines regroupés ; nouveau test v14.53.

## Version 14.52 — Architecte à 20 sujets

- La matière Architecte passe de 5 à 20 chapitres : 15 nouveaux chapitres de 20 questions expliquées, chacun avec sa fiche (300 questions).
- Conception : histoire de l’architecture, architecture moderne et contemporaine, structures, matériaux, dessin d’architecture, lumière-acoustique-confort, énergie et RE2020, paysage et espaces publics, architectures du monde.
- Urbanisme et chantier : accessibilité et sécurité incendie, ville et urbanisme, chantier et garanties, patrimoine et restauration.
- Études et métiers : missions de l’architecte (loi MOP), exercer le métier.
- Questions en français, noms de chapitres traduits ; domaines regroupés ; nouveau test v14.52.

## Version 14.51 — Ingénieur à 20 sujets

- Ingénieur : 15 nouveaux chapitres de 20 questions expliquées, chacun avec sa fiche (`js/mat-ingenieur-20-1.js`, `js/mat-ingenieur-20-2.js`). Sciences de l’ingénieur : thermodynamique et énergie, mécanique des fluides, résistance des matériaux, automatique, électronique et capteurs, production et transport de l’électricité, procédés de fabrication, conception et CAO, génie civil, génie des procédés, outils mathématiques et unités, qualité et normes. Études et métiers : grands ingénieurs et grandes réalisations, éthique et environnement, gestion de projet et innovation. Questions en français, noms de chapitres traduits, domaines groupés.
- Test v14.51.

## Version 14.50 — informatique et cybersécurité à 30 sujets, cathéter dans la veine, vue éclatée au-dessus du sol

- Informatique et cybersécurité : 23 nouveaux chapitres de 20 questions expliquées, chacun avec sa fiche (`js/mat-info-30-1.js`, `js/mat-info-30-2.js`), soit 30 sujets. Bases : histoire de l’informatique, architecture d’un ordinateur, systèmes et ligne de commande, Python, structures de données, tris et complexité, le Web, logique booléenne, IA, développement logiciel, cloud, réseaux sans fil et objets connectés, numérique et société. Cybersécurité : hameçonnage, logiciels malveillants, sécurité web, authentification, sécurité des réseaux, réagir à une attaque, droit du numérique, chiffrement moderne, hygiène numérique. Études et métiers : formations en informatique et cybersécurité. Questions en français, noms de chapitres traduits dans les 5 autres langues.
- Atlas, geste « cathéter au pli du coude » : la ponction vise comme la caméra. Des rayons partent de l’avant du bras autour du pli ; on garde le vaisseau le plus gros et le plus en avant (la veine médiane du coude). Le centre et l’axe sont calculés sur ce seul vaisseau, sans mélanger ses voisins : l’aiguille entre dans la veine et la suit.
- Atelier : en vue éclatée, aucune pièce ne passe sous le sol ; l’ensemble monte juste ce qu’il faut et la caméra suit.
- Test v14.50 ; le test v13.45 n’exige plus de série traduite pour les chapitres en français seul.

## Version 14.49 — adresse de contact : support@ami-des-mots.fr

- Mentions légales : les quatre passages « adresse e-mail de contact » sont remplacés par support@ami-des-mots.fr (éditeur, droits sur les données, signalement d’erreurs, réclamations). Version des mentions : 15 décembre 2026.
- `js/config-site.js` : CONTACT réglé sur support@ami-des-mots.fr (affiché aux parents).
- Les e-mails automatiques (accord parental) partent de ne-pas-repondre@ami-des-mots.fr, réglé par « mail_expediteur » dans la configuration privée du serveur.
- Test v14.49 ; tests v13.48 et v13.64 mis à jour (passages à compléter : 9).

## Version 14.48 — galerie 3D : 50 satellites, sondes, plateformes et étages (Space Radar)

- Galerie 3D : 50 modèles de Space Radar (spaceradar.ai), reconstitués à partir de dimensions publiées et offerts sous licence MIT ou CC BY 4.0 au choix ; Ami des mots retient CC BY 4.0. Trois nouvelles familles : satellites autour de la Terre (ALOS-2 et 4, Amazonia-1, Biomass, BlackSky, Capella, Cartosat-2, CBERS-4 et 4A, COSMO-SkyMed et sa seconde génération, CryoSat-2, Zhangheng-1, BeiDou-3, AEHF, AMSAT-OSCAR 7, Ajisai), plateformes de satellites et CubeSats (Boeing 702 et 702SP, A2100, Eurostar E3000, Spacebus 4000, DFH-4, GEOStar-2, I-2K, I-3K, CubeSats 1U à 12U), étages supérieurs (Fregat, Briz-M, Bloc DM, Longue Marche 2C, 2D et 4, Tsyklon-3, Zenit-2). Télescopes et sondes ajoutés aux familles existantes : CHEOPS, AstroSat, Hubble après 2009 et au largage de 1990, BepiColombo (MPO et Mio), Solar Orbiter, Mars 2020 en croisière.
- Fiche en français pour chacun, crédit « Space Radar (spaceradar.ai), CC BY 4.0 » propre à chaque modèle, liste des crédits dans `assets/spaceradar/LISEZMOI.md`. Un fichier sans ligne dans le registre de crédits de Space Radar (bepicolombo-mio1) n’est pas repris.
- Correction d’un défaut de la v14.47 : un commentaire avait avalé la ligne qui bascule le fond ; les engins spatiaux s’affichaient en studio au lieu du fond étoilé. Un test vérifie désormais qu’aucun commentaire récent n’avale de code.
- Test v14.48.

## Version 14.47 — galerie 3D : hélicoptères et avions réels (vinish.dev), studio sombre

- Galerie 3D (ex-« galerie spatiale ») : 17 modèles de vinish.dev sous licence CC BY 4.0 — 12 hélicoptères (école, reportage, police, sanitaire, rotors en tandem, transport, rotors coaxiaux, grue, sauvetage en mer, bombardier d’eau, affaires, léger) et 5 aéronefs (avion de ligne, avion léger, biplan, drone, montgolfière). Fiche en français pour chacun, crédit « vinish.dev, CC BY 4.0 » propre à chaque modèle (sans mention de la NASA), fichiers compressés et listés dans `assets/vinish/LISEZMOI.md`. Les modèles armés du pack (hélicoptère d’attaque, avion de chasse) ne sont pas repris.
- Les rotors, hélices et soufflantes de ces modèles tournent.
- Le studio de la galerie passe en sombre ; les engins spatiaux restent sur fond étoilé par défaut.
- Test v14.47 ; les tests v14.32 et v14.33 comptent désormais seulement les modèles NASA, le test v14.31 accepte le fond sombre par défaut (v14.46).

## Version 14.46 — 3D plus rapide, hélicoptère redessiné, fond sombre, cathéter sur la veine

- Vitesse : nouveau module `js/perf-3d.js`, utilisé par l’atlas, l’univers, l’atelier et la galerie NASA. Si l’appareil n’arrive plus à suivre (moins d’environ 33 images par seconde pendant 2 secondes), la définition de rendu baisse d’un cran ; au plus bas, l’occlusion ambiante est coupée. Si tout redevient fluide, la définition remonte, sans dépasser le dernier niveau trop lent. `?perf=0` désactive l’adaptation.
- Vitesse : l’occlusion ambiante de l’atlas et de l’atelier est calculée à mi-définition (quatre fois moins de pixels) ; dans l’atelier, l’ombre portée est recalculée une image sur deux (une sur quatre si l’appareil peine).
- Atelier, hélicoptère : silhouette refaite (type H160) avec une cellule lissée par sections, nez plongeant et grande verrière, vitres de cabine, joints de portes, bande de livrée, capots moteurs jumeaux avec entrées d’air et tuyères, dérive à Fenestron au contour arrondi, stabilisateur biplan, train tricycle court et tête de rotor carénée. Mêmes pièces, fiches et animation qu’avant.
- Atelier et galerie NASA : fond sombre par défaut ; le « studio clair » reste disponible et le choix est mémorisé.
- Correction (déjà présente en v14.45 avec le studio clair) : un rectangle sombre apparaissait sous les modèles de l’atelier quand l’occlusion ambiante était active ; le fond en dégradé est désormais retiré pendant cette passe.
- Atlas, geste « cathéter au pli du coude » : le point de ponction est pris sur la vraie veine superficielle du modèle 3D, l’aiguille suit l’axe de la veine et la caméra se place face au pli du coude. Lien direct : `anatomie-3d.html?mode=gestes`.
- Test v14.46.

## Version 14.45 — la vraie Station spatiale internationale dans l’atelier

- Atelier du prototypiste, modèle « Station spatiale » : le modèle 3D de l’ISS publié par la NASA (NASA 3D Resources) remplace la station simplifiée, découpé en six pièces (modules habitables, laboratoires, poutre principale, ailes solaires, radiateurs, vaisseau amarré) pour la vue éclatée et les fiches. Le bras robotique de l’atelier est conservé.
- Fichier `assets/nasa/iss-pieces.glb` (environ 400 Ko, compressé meshopt + WebP). Sans connexion, la version simplifiée reste affichée.
- Crédit NASA et mention « la NASA ne soutient ni ne parraine cette application » dans la présentation du modèle.
- Test v14.45.

## Version 14.44 — site avec ou sans « www » : le serveur répond à nouveau

- **Panne corrigée** : ouvert sur https://www.ami-des-mots.fr, le jeu appelait le serveur sur https://ami-des-mots.fr ; le navigateur bloquait ces appels (CORS, erreur 403) : plus de compteur de visites, de programmes, d’abonnement ni d’IA. Le jeu appelle désormais le serveur sur l’adresse exacte de la page, et le serveur accepte l’adresse avec ou sans « www ».

## Version 14.43 — atlas réparé (corps de nouveau visible) et capsule plus détaillée

- **Atlas du corps humain réparé** : depuis la 14.38, un commentaire mal placé avait supprimé la passe de rendu principale, et le corps n’apparaissait plus. Corrigé, avec un test pour que cela ne revienne pas.
- **Capsule et module de service** : quatre vrais hublots, sas d’amarrage au sommet, rangées de tuiles visibles sur la coque, propulseurs d’attitude sur la capsule ; adaptateur doré, radiateurs, huit propulseurs auxiliaires et quatre blocs de propulseurs d’attitude sur le module de service ; longerons sur les ailes solaires.

## Version 14.42 — astrophysique : 60 sujets atteints

- **24 chapitres de plus, de 20 questions chacun, avec fiche** : détecter les exoplanètes ; les trous noirs ; naines blanches, étoiles à neutrons et nébuleuses planétaires ; le Big Bang et les premiers instants ; types de galaxies et collisions ; amas de galaxies et toile cosmique ; Mercure et Vénus ; la Terre vue de l’espace ; le spectre électromagnétique ; le télescope Hubble ; rayons cosmiques et neutrinos ; observer avec des jumelles ou un télescope ; étoiles variables et doubles ; mécanique céleste ; formation du système solaire ; atmosphères des planètes ; le ciel des cultures du monde ; données et intelligence artificielle ; missions à venir ; astrochimie ; ordres de grandeur ; conquête spatiale ; grandes questions ouvertes ; étoiles voisines du Soleil.
- **60 sujets en astrophysique** (11 avant la 14.40), chacun avec son bouton 🧊 vers la 3D.

## Version 14.41 — astrophysique : 12 sujets de plus (36 au total, objectif 60)

- **12 chapitres de 20 questions, avec fiche** : naissance des étoiles et nébuleuses ; supernovæ et origine des éléments ; la Voie lactée ; mesurer les distances dans l’Univers ; ondes gravitationnelles (LIGO, Virgo, LISA) ; la recherche de la vie ; l’Europe spatiale (ESA, CNES, Ariane) ; la vie des astronautes ; orbites et mécanique spatiale ; matière noire et énergie sombre ; temps et calendriers ; devenir astrophysicien.
- Chaque chapitre a son bouton 🧊 vers la 3D (galaxie, univers, galerie NASA, lanceur de l’atelier).

## Version 14.40 — astrophysique : 13 nouveaux sujets (24 au total, objectif 60)

- **13 chapitres de 20 questions, avec fiche** : intérieur des planètes et des étoiles ; le Soleil ; la Lune (phases, marées, éclipses) ; Mars et son exploration ; Jupiter, Saturne et leurs lunes ; Uranus, Neptune, Pluton et la ceinture de Kuiper ; comètes, astéroïdes et météorites ; grands astronomes de l’Antiquité à Newton ; grands astrophysiciens des XXe et XXIe siècles ; observer le ciel à l’œil nu ; les grands télescopes au sol ; le télescope James-Webb ; la radioastronomie.
- **Chaque chapitre a son bouton 🧊** vers la 3D : vue en coupe de la Terre ou du Soleil, planète concernée, galerie NASA (Perseverance, Hubble, James-Webb).
- Questions en français ; les chapitres déjà traduits le restent.

## Version 14.39 — intérieur des planètes, vrai Perseverance dans l’atelier, lanceurs couchés, étiquettes lisibles

- **Système solaire** : bouton « 🔎 Voir l’intérieur » sur le Soleil, les planètes, la Lune et Pluton : l’astre s’ouvre en coupe (un quart retiré, tourné vers toi), chaque couche est colorée et nommée sur la tranche, et la fiche explique du centre vers la surface l’état, la composition et le rôle de chaque couche (noyau de Mars mesuré par InSight, cœur diffus de Saturne, noyau dilué de Jupiter…). Les intérieurs connus seulement par des modèles sont signalés.
- **Atelier — rover martien** : le vrai Perseverance publié par la NASA, découpé en pièces (châssis, six roues, suspension, mât, bras, générateur MMRTG, antennes) pour la vue éclatée ; les roues tournent pendant l’animation. Hors ligne, la version simplifiée reste.
- **Atelier — engins hauts** : bouton « ↔ Coucher à l’horizontale » pour le lanceur, le lanceur réutilisable et la capsule : on les voit en entier, de gauche à droite.
- **Atelier — noms des pièces** : les étiquettes qui se chevauchaient sont décalées automatiquement.

## Version 14.38 — vraies cartes des planètes, vrai rover Opportunity, 3D plus nette

- **Système solaire** : la Terre utilise une vraie carte (Natural Earth II, domaine public) avec ses vrais continents ; Mars, Jupiter, Saturne, Neptune et Pluton utilisent les cartes publiées par la NASA. Les lumières des villes ne s’allument plus que sur les terres. Hors ligne, la texture calculée reste affichée.
- **Galerie spatiale** : le rover Opportunity est remplacé par le modèle NASA détaillé (panneaux solaires, mât, bras, roues texturés), rover déployé.
- **Atelier et atlas** : anticrénelage matériel (MSAA ×4) dans les effets d’image : contours nets, hublots et arêtes sans escaliers.

## Version 14.37 — atlas : bonne réponse visible, étiquettes sur l’organe sorti, coupes pleines

- Après une erreur, la structure demandée brille en vert **et toutes les autres deviennent transparentes** : on la voit même cachée (thymus derrière le sternum, organes profonds). Son nom est rappelé dans le message ; tout redevient normal à la question suivante ou en changeant de mode.
- **Organe sorti du corps** : la case « Noms des parties et repères » affiche maintenant des étiquettes sur chaque partie, plus des repères détaillés : lobes et sillons du cerveau, lobes des poumons, lobes du foie, parties de l’estomac, os du crâne, bassin, fémur et tibia, œil, pancréas.
- **Coupes pleines** : la tranche coupée d’un organe montre un tissu plein et légèrement grainé au lieu d’une coquille vide (foie, rate, rein, cerveau aux teintes plus naturelles).

## Version 14.36 — univers plus réaliste et coupes de l’atlas chiffrées

- **Saturne** : anneaux fidèles — anneau C pâle, anneau B brillant, division de Cassini, anneau A et division d’Encke.
- **Terre** : lumières des villes, visibles seulement sur la face nuit.
- **Atmosphères** : halo autour de Vénus et de Mars, en plus de la Terre.
- **Relief** : surfaces de Mercure, des lunes, de Mars, de Pluton et de la Terre en relief.
- **Atlas du corps humain** : le pourcentage de la coupe (0 à 100 %) s’affiche à côté des barres de coupe du corps et de l’organe sorti.

## Version 14.35 — atelier 3D plus réaliste et animé

- **Matières** générées dans le code : métal brossé (moteurs, trains, titane), tissage carbone en mode « couleurs des matériaux », sculptures des pneus, vitres plus brillantes.
- **Correction de fond** : les formes de révolution décrites de l’arrière vers l’avant (cellule de l’hélicoptère, fuselage de l’avion à hydrogène, corps des moteurs…) avaient leurs faces tournées vers l’intérieur ; elles sont maintenant correctement éclairées et pleines.
- **Avion de ligne** : portes et issues au-dessus de l’aile avec joints, antennes, sondes Pitot, feux de navigation (rouge à gauche, vert à droite), feux à éclats, feux anticollision clignotants, phare, écrans du poste allumés.
- **Animations** : « Approche et atterrissage » (volets, sortie du train, toucher, inverseurs de poussée), « Décollage et vol stationnaire » de l’hélicoptère, « Démarrage du moteur » du turboréacteur (rotation qui accélère, chambre qui s’allume, flux d’air).

## Version 14.34 — écorchés de trois modèles de plus et quiz de la galerie spatiale

- **Atelier, vue en coupe (écorché)** étendue à l’hélicoptère (plancher, sièges des pilotes et passagers, planche de bord, arbre de transmission arrière), à l’avion à hydrogène (cabine de 4 sièges de front, poste de pilotage) et à la capsule (couchettes d’équipage, planche de bord, réservoirs sphériques du module de service).
- **Galerie spatiale : quiz « 🎯 reconnais l’engin »** — un engin tiré au hasard, quatre propositions, la fiche s’affiche après la réponse, score de la partie ; la réponse n’est révélée ni dans la liste ni dans l’adresse de la page.

## Version 14.33 — prototypiste : 60 sujets ; galerie spatiale : 22 engins

- **14 nouveaux chapitres de prototypiste** (46 → 60), 25 questions et une fiche chacun : robotique d’atelier, contrôle non destructif avancé, essais en vol, intégration cabine, drones, structures de satellites, maquettes et souffleries, pièces moteur, électrification, matériaux du futur, ergonomie et santé au travail, environnement et recyclage, entreprises de la filière, CV et entretiens.
- **🧊 Voir en 3D** sur chacun (atelier ou galerie NASA).
- **Molette de la souris maîtrisée** (atlas, atelier, univers, galerie) : chaque cran avance d’environ 4 %, en douceur ; un pavé tactile ou une molette libre ne fait plus sauter le zoom de 0 à 100 %.
- **Galerie spatiale : 8 engins de plus** (14 → 22) : télescope Kepler, stations Mir et Skylab, atterrisseurs Viking et InSight, capsule Gemini, sondes Dawn et Rosetta, avec leurs fiches en français.

## Version 14.32 — galerie spatiale en 3D avec de vrais modèles de la NASA

- **Nouvelle page `galerie-nasa-3d.html`** : 14 modèles 3D publiés par la NASA (dépôt public NASA 3D Resources) — ISS, Hubble, James-Webb, Perseverance, Ingenuity, Opportunity, Saturn V, navette spatiale, module lunaire Apollo, Voyager, Juno, Cassini-Huygens, sonde solaire Parker, astronaute.
- Modèles compressés (meshopt + textures WebP), 8,5 Mo au total, chargés seulement à l’ouverture de la galerie (cache hors ligne ensuite).
- Pour chaque engin : fiche en français (dates vérifiées), encadré « métier » pour le prototypage, crédit NASA et mention que la NASA ne soutient pas l’application ; aucun logo NASA dans l’interface.
- Studio clair ou fond étoilé (par défaut pour les stations, télescopes et sondes), rotation automatique, même barre de zoom 0–100 %.
- Liens : boutons « 🛰️ Galerie NASA » dans l’univers et l’atelier ; 🧊 des chapitres reliés aux bons engins (NASA, astro, astrophysicien, aéronautique et spatial).
- Crédits détaillés dans `assets/nasa/LISEZMOI.md`.

## Version 14.31 — 3D : zoom fiable partout, atlas stable, ambiance studio et avion écorché

- **Barre de zoom 0–100 %** (atlas, atelier, univers) : barre horizontale tournée de 90°, qui fonctionne de la même façon dans tous les navigateurs ; elle ne saute plus directement à 0 % ou 100 %.
- **Atlas, mode « vivant »** : chaque ligne d’état (inspiration, expiration, systole, diastole…) a une hauteur fixe ; le panneau ne bouge plus.
- **Atelier, ambiance « studio clair »** : fond dégradé clair, sol clair, ombres réelles calculées une seule fois par image ; activée par défaut sur tous les modèles sauf le rover (case à cocher pour revenir à l’atelier sombre).
- **Avion de ligne** : livrée gris-bleu satinée ; vue en coupe en écorché avec cadres de fuselage, poutres de plancher, gaines de climatisation, faisceaux électriques, tuyauteries et baie avionique.
- **Correction** : le sol et l’ombre douce ne scintillent plus.

## Version 14.30 — prototypiste en aéronautique : 46 sujets

- **14 nouveaux chapitres de 25 questions**, chacun avec sa fiche de cours : avionique et capteurs, trains d’atterrissage, commandes de vol, carburant et carburants durables, nacelles et inverseurs, peinture et finitions, outillages et gabarits, métrologie 3D, réparations composites, lean et amélioration continue, gestion de projet prototype, anglais technique, normes et réglementation, cybersécurité industrielle.
- **Prototypiste** : 32 → 46 sujets (350 questions de plus), de la 3e au Sup.
- **🧊 Voir en 3D** sur chaque nouveau chapitre ; il ouvre la pièce correspondante en examen (poste de pilotage, train, ailerons, caisson de voilure, nacelle, tronçons).

## Version 14.29 — aéronautique et spatial beaucoup plus loin, 3D partout où c’est possible

- **Prototypiste en aéronautique : 32 sujets** (21 → 32) : cotation et tolérances, CFAO, chaudronnerie, soudage, traitements de surface, calculs d’atelier, câblage, hydraulique, sécurité, maintenance, parcours. 25 questions et une fiche par sujet.
- **Aéronautique et spatial : 18 chapitres** (6 → 18), rangés en cinq domaines : Voler, Espace, Ingénierie et fabrication, Histoire et métiers, Nouveautés et futur.
- **Astrophysicien** : un chapitre « le ciel en 3D » ; le bouton d’atelier en double est retiré (il reste en prototypiste et en aéronautique-spatial).
- **Niveaux ouverts** : astrophysicien, prototypiste et aéronautique-spatial montrent tous leurs chapitres de la 3e au Sup.
- **Atelier 3D** : 11 modèles (+ satellite, station spatiale, capsule et module de service, rover martien avec Ingenuity, lanceur réutilisable) et des animations (séquence de vol, déploiement, retour sur Terre).
- **Atelier 3D, comme l’atlas du corps humain** : barre de zoom 0–100 % sur le côté ; « 🔍 Examiner la pièce » sort la pièce de l’ensemble, rend le reste transparent et la coupe de 0 à 100 %.
- **Rendu plus réel** : occlusion ambiante (GTAO), anticrénelage SMAA et rivets des panneaux en relief (ordinateur).
- **Univers 3D** : même barre de zoom 0–100 %.
- **La 3D reliée aux chapitres** : un bouton 🧊 sur chaque chapitre d’astro, de la NASA, d’astrophysicien, de prototypiste et d’aéronautique-spatial, plus des chapitres d’espace en SVT, physique, géophysique et HGGSP. Il ouvre le bon modèle, souvent directement sur la pièce examinée. Un 🫀 sur les chapitres du corps humain en SVT, EPS, NASA, STL, enseignement scientifique, défis, anglais et master ouvre le chapitre de l’atlas correspondant (145 liens vérifiés).

## Version 14.28 — la 3D à l’extrême : trous bouchés, atelier fermé et détaillé, univers complété

- Atlas anatomique 3D : les bords ouverts des modèles sont bouchés par des couvercles légèrement bombés, calculés hors ligne (js/anatomie-3d-trous.js) : le grand trou de l’estomac, le cœur, les poumons, le foie, l’intestin grêle, les yeux, le crâne, des vaisseaux, des nerfs et des muscles (58 maillages).
- Atelier du prototypiste 3D :
  - cloisons qui ferment chaque tronçon de fuselage (plus de tube vide en vue éclatée) ;
  - faces de coupe pleines et hachurées sur le turboréacteur et l’Open Fan, comme un écorché technique ;
  - vue en coupe de l’avion : plancher, sièges, coffres à bagages, office, poste de pilotage, soute et conteneurs (nouvelles fiches « Cabine » et « Soute ») ;
  - ombres portées réelles sur ordinateur ; mât profilé pour l’Open Fan.
- Univers 3D :
  - planètes placées à leur position de la date affichée ;
  - planètes naines Cérès et Éris ; lunes Déimos, Encelade et Charon ;
  - comète de Halley sur son orbite de Kepler, avec chevelure et deux queues à l’opposé du Soleil (passage de 2061 visible en avançant le temps) ;
  - Voie lactée : trou noir Sagittarius A* et son disque, nébuleuses d’Orion, de l’Aigle et du Crabe, amas Oméga du Centaure ;
  - étoiles voisines : Proxima b et TRAPPIST-1 ; univers : Laniakea, amas de la Vierge, galaxies les plus lointaines vues par James Webb.
- Tests : v14.28.

## Version 14.27 — atelier 3D : hélicoptère et avion à hydrogène ; chapitre hélicoptères

- Atelier du prototypiste en 3D : deux nouveaux modèles génériques construits en code.
  - Hélicoptère biturbine (11 pièces) : pales à double flèche, tête de rotor, plateau cyclique, boîte de transmission, turbomoteurs, rotor de queue caréné à pales espacées irrégulièrement, stabilisateurs, train ; rotors animés.
  - Avion régional à hydrogène (7 pièces) : réservoir cryogénique visible à travers le fuselage, piles à combustible, radiateurs, quatre moteurs électriques et hélices.
- Prototypiste en aéronautique : chapitre « Hélicoptères et voilures tournantes » (25 questions et fiche) : rotor et commandes, autorotation, effet de sol, pale reculante, Cornu (1907), Sikorsky (1939), Alouette II, Fenestron (1968), H160, Racer (premier vol le 25 avril 2024), record du X3 (472 km/h en 2013).
- Faits vérifiés : Airbus Helicopters, EASA (CS-29, 30 minutes après une perte de lubrification), ONERA.
- Tests : v14.27.

## Version 14.26 — les grands d’hier et d’aujourd’hui ; nouveautés 2026 ; univers 3D ; atelier du prototypiste 3D

- Les grands et les nouveautés, avec des faits vérifiés et sourcés (8 chapitres de 25 questions, 6 fiches de cours) :
  - Soins infirmiers : grandes figures (Nightingale, Henderson, Seacole, Peplau, Watson…) et profession après la loi du 27 juin 2025 et le décret du 24 décembre 2025 (11 domaines).
  - Aéronautique : grands concepteurs et prototypistes (Wright, Blériot, Dassault, Johnson et les Skunk Works, Ziegler…).
  - Espace : pionniers (Tsiolkovski, Goddard, Korolev, von Braun, Gagarine, Tereshkova, Armstrong, Chrétien, Haigneré) et actualités 2026 (Artemis II, mission εpsilon de Sophie Adenot, Ariane 6 A64).
  - Médecine : recherche 2026 (xénogreffe, interfaces cerveau-machine, cœur artificiel, thérapies cellulaires).
- Système solaire et univers en 3D (univers-3d.html), hors ligne, sans image ni bibliothèque externe :
  - 5 échelles : système solaire, voisinage du Soleil, Voie lactée, Groupe local, univers observable ;
  - 9 astres (avec Pluton), lunes, ceintures d’astéroïdes et de Kuiper, anneaux de Saturne, Soleil animé ;
  - clic pour voler jusqu’à un astre et lire sa fiche, curseur du temps, distances réelles ;
  - bouton « 🪐 Système solaire et Univers 3D » en astronomie, astrophysicien, NASA, aérospatial, physique et découvertes.
- Atelier du prototypiste en 3D (atelier-aero-3d.html), modèles génériques construits en code :
  - avion de ligne (23 pièces : tronçons, caisson central, voilure, becs, volets, empennages, mâts, nacelles, trains…) ;
  - turboréacteur double flux en demi-coupe, avec flux froid et flux chaud animés (19 injecteurs comme sur le LEAP) ;
  - moteur Open Fan (hélice non carénée, redresseur, réducteur) avec la giration de l’air redressée par le stator ;
  - lanceur spatial (coiffe, satellite, étages, moteur, propulseurs d’appoint) ;
  - vue éclatée de 0 à 100 %, couleurs des matériaux (composite carbone, titane, superalliage, CMC…), fiche de chaque pièce : rôle, matériau, fabrication, geste du prototypiste ;
  - bouton « 🛠️ Atelier du prototypiste 3D » en prototypiste aéronautique, aérospatial, NASA, astrophysicien et découvertes.
- Tests : v14.26 (contenus, univers 3D, atelier 3D).

## Version 14.25 — prototypiste en aéronautique très poussé ; ST2S « santé et social »

- Prototypiste en aéronautique : 8 chapitres « pointe », de 25 questions chacun, avec leurs fiches de cours.
  - Fabrication additive métal (LPBF, EBM, DED, WAAM, injecteur LEAP, CIC, qualification).
  - Composites thermoplastiques (PEEK, PEKK, soudage par induction, ultrasons et résistance, Gulfstream G650, H160, Wing of Tomorrow).
  - Usine numérique (PLM, MBSE, éléments finis, CFD, jumeau et fil numériques, cobots, IA supervisée).
  - Propulsion de demain (Open Fan RISE, S1MA, banc de Villaroche, SAF et ReFuelEU, hydrogène ZEROe, hybride LEIA).
  - Démonstrateurs (X-59, X-66 en pause, Wing of Tomorrow sur A321neo, eVTOL non certifiés fin 2026, Clean Aviation, CORAC).
  - Laboratoires des grands (ONERA, NASA, DLR, TRL, souffleries, laminarité, foudre, fatigue).
  - Aérostructures avancées (aluminium-lithium, formage superplastique, grenaillage, buy-to-fly, assemblage robotisé).
  - Éco-conception et fin de vie (ACV, recyclage des composites, REACH, sobriété de l’atelier).
- Les 10 chapitres de base passent de 20 à 40 questions (+200).
- Faits datés et sourcés : Airbus, Safran et CFM, NASA, EASA et Commission européenne.
- ST2S : la matière s’appelle « ST2S (santé et social) », car elle ne mène pas qu’au métier d’infirmier.
  - Nouveau chapitre « Après la ST2S » (25 questions et une fiche) : paramédical, social, BTS SP3S et ESF, BUT Carrières sociales, DE, licences, d’après l’Onisep.
- Test v14.25.

## Version 14.24 — corps humain 3D encore plus réaliste

- Tissus vivants (option cochée par défaut, désactivable) :
  - réseau de vaisseaux sur le foie, l’estomac, les intestins, la rate et les autres organes ;
  - artères coronaires et graisse à la base du cœur ;
  - fibres des muscles, os ivoire et poreux, sillons et petits vaisseaux du cerveau, lobules des poumons, grain de la peau.
- Reflets humides irréguliers et léger éclat sous la surface des tissus, selon leur nature.
- Couleurs plus justes : cœur plus sombre, cerveau moins blanc, poumons plus vivants, os ivoire.
- L’organe choisi n’est plus délavé par la surbrillance verte.
- Lumière de contour chaude qui détache la silhouette ; étalonnage cinéma (contraste, couleurs, vignettage doux) qui garde la transparence.
- Test v14.24.

## Version 14.23 — ST2S à 40 questions dans chacun des 30 chapitres

- ST2S : +664 questions expliquées (de 20 à 26 de plus par chapitre) ; les 30 chapitres comptent maintenant au moins 40 questions.
- Biologie et physiopathologie humaines : organisation, nutrition, cardio, respiration, vocabulaire, cellule, explorations, pathologies, milieu intérieur, immunité, reproduction, gènes, rein, système nerveux.
- Physique-chimie pour la santé : solutions et dilutions, sécurité (son, UV, rayons X, électricité, pictogrammes), ondes et diagnostic (échographie, ECG, spectrophotométrie, IRM), choix de consommation, acides et bases, chimie organique et médicaments.
- STSS : santé et bien-être, protection sociale, politiques de santé et sociales, démarche de projet, méthodologie et statistiques, inégalités sociales de santé, acteurs, publics vulnérables.
- Traductions conservées : les 15 chapitres déjà traduits gardent leurs questions traduites (nouveau champ nTrad) ; dans une autre langue, les séries tirent seulement parmi les questions traduites, sans mélange avec les ajouts en français.
- Test v14.23 : 40 questions minimum par chapitre, questions distinctes, explications d'au moins 80 caractères, vannes acceptées, séries traduites sans ajout français.

## Version 14.22 — STD2A et STHR à 40 questions par chapitre, atlas 3D relié à la ST2S

- STD2A : +260 questions expliquées (20 de plus dans chacun des 13 chapitres), soit 520 questions.
- STHR : +240 questions expliquées (20 de plus dans chacun des 12 chapitres), soit 480 questions.
- ST2S : bouton « 🫀 Atlas anatomique 3D » sur l'écran de la matière, et 🫀 sur les 17 chapitres liés au corps humain (BPH, CBPH, chimie et PCS liés aux organes) ; les chapitres sociaux n'en ont pas. 21 chapitres ST2S décrits dans l'atlas (organes mis en avant ou note).
- Tests : les contrôles « exactement 20 questions » deviennent « au moins 20 questions », pour permettre l'enrichissement. Test v14.22.

## Version 14.21 — nouveau métier : prototypiste en aéronautique, de la 3e à l'après-bac

- Nouvelle matière « Prototypiste en aéronautique » : 10 chapitres, 200 questions expliquées, une fiche de cours par chapitre.
- Dès la 3e : découvrir le métier (qualités, BIA, stage, bacs pro, BTS CPRP, BUT GMP, CQPM, alternance) et comment vole un avion.
- Au lycée : lire les plans (cotes, tolérances, GPS, CAO et FAO), métrologie et contrôle non destructif, prototypes et essais.
- Après le bac : matériaux aéronautiques, usinage et fabrication additive, composites, assemblage et ajustage, qualité et sécurité (EN 9100, traçabilité, FOD).
- Cartes dans « Plus loin que le programme » (de la 3e à l'après-bac) et dans « Après le bac » ; noms traduits en 6 langues (questions en français). Test v14.21.

## Version 14.20 — STD2A et STHR créées, atlas 3D plus net et plus vivant

- Nouvelle matière STD2A (design et arts appliqués) : 13 chapitres et 260 questions expliquées. En 1re : culture design, dessin et perspective, couleur, typographie et identité visuelle, matériaux et éco-conception, outils et langages numériques, physique-chimie. En Tle : analyse et méthodes, démarche de projet, design d'espace, produit et service, mode, textile et métiers d'art, design graphique. Une fiche de cours par chapitre.
- Nouvelle matière STHR (hôtellerie et restauration) : 12 chapitres et 240 questions expliquées. En 1re : économie-gestion hôtelière, techniques culinaires, service et bar, hébergement, ESAE, hygiène et HACCP. En Tle : coûts et rentabilité, mercatique, ressources humaines et droit, gastronomie, boissons et consommation responsable, nutrition et restauration durable. Une fiche de cours par chapitre.
- Cartes STD2A et STHR dans les spécialités du lycée, noms traduits en 6 langues (questions en français).
- Atlas 3D : anticrénelage SMAA en haute qualité, air visible dans la trachée et les bronches au rythme de la respiration, cœur qui s'illumine à chaque contraction, poumons qui se colorent à l'inspiration, impulsions de flux plus lumineuses.
- Tests v14.20, v14.20.1, v14.20.2.

## Version 14.19 — atlas 3D : corps vivant et rendu proche de la 4K

- Nouvel onglet « 🫁 Corps vivant » : les poumons se gonflent et le diaphragme descend à l'inspiration, le cœur bat (contraction des oreillettes, systole, diastole affichées en direct), le sang circule au rythme cardiaque (artères en rouge, veines en bleu).
- Options : influx nerveux (impulsions partant de la moelle), digestion (vagues de péristaltisme), ralenti ×0,3 ; rythmes Sommeil, Repos, Marche, Effort intense (fréquences cardiaque et respiratoire).
- Rendu « Ultra, proche de la 4K » : résolution interne de 3840 px de large, ombres 4096 px.
- Bouton « 📷 Enregistrer une image 4K » : image PNG de 3840 × 2160 avec le fond de l'atlas.
- Animation pédagogique simplifiée, amplitudes exagérées, signalée comme telle. Test v14.19.

## Version 14.18 — atlas 3D lisible sur téléphone

- Sur petit écran, le panneau devient une barre compacte : onglets et listes défilent à l'horizontale, les options (systèmes, transparence, outils, crédits) se replient derrière « ⚙️ Options et systèmes ».
- La fiche d'information se plie (▾) ou se ferme (✕), limitée à un tiers de l'écran ; elle se rouvre d'elle-même au prochain contenu.
- Rendu allégé par défaut sur téléphone (ombres et occlusion coupées, résolution plafonnée) pour rester fluide.
- Curseur de zoom de 0 à 100 % sur le côté de la vue 3D, avec boutons + et −, qui suit aussi la molette et le pincement.
- Organe sorti du corps : les étiquettes des autres organes ne flottent plus autour de lui.
- En mode Organes, une coupe du corps restée active est retirée pour montrer l'organe entier.
- Depuis une matière, l'atlas ouvre le premier chapitre qui a des structures à montrer, au lieu d'un chapitre général vide.
- Test v14.18.

## Version 14.17 — Atlas anatomique 3D (Médecine et Infirmier)

- Nouvelle page anatomie-3d.html : corps humain en 3D réaliste (8 systèmes, environ 250 structures nommées en français), à partir des modèles Z-Anatomy / BodyParts3D sous licence CC BY-SA 4.0 (assets/anatomie, attribution et provenance dans assets/anatomie/LICENSE.md ; la licence ne couvre que les modèles).
- Modes : Explorer, Sortir un organe (cœur, poumons, encéphale… agrandis, coupés pour voir l’intérieur : cavités et valves du cœur, arbre bronchique, plis du cerveau), Organes (fiches), Chapitres (les 117 chapitres de Médecine, Médecine clinique et Infirmier reliés à leur vue 3D), Maladies (13), Quiz, Perfuser, Pouls, Cœur (foyers d’auscultation), Injection IM, Gestes animés (cathéter, injections) ; coupes du corps, circulation, étiquettes.
- Accès depuis les matières Médecine, Médecine clinique et Infirmier : bouton « 🫀 Atlas anatomique 3D » et un bouton 🫀 à côté de chaque chapitre, qui ouvre directement la bonne vue.
- Three.js local (vendor/, trois modules ajoutés : OrbitControls, RoomEnvironment, CSS2DRenderer) : aucune dépendance en ligne. Les modèles (environ 5 Mo) ne sont gardés pour le hors-ligne qu’une fois l’atlas ouvert.
- Contenus pédagogiques, repères approximatifs signalés, aucune posologie.
- Nouveau test v14.17.

## Version 14.16 — STL complétée (1re et Tle)

- 12 nouveaux chapitres de STL, 20 questions chacun (240 questions) : en 1re, biochimie (biomolécules, enzymes, ADN, métabolisme), cellules et micro-organismes, microbiologie (asepsie, cultures, dénombrement, sécurité), mesure au laboratoire (solutions, dilutions, incertitudes, qualité), SPCL chimie et SPCL physique ; en Tle, immunologie, génie génétique et PCR, enzymologie, bioproduction et qualité, SPCL chimie et physique de terminale.
- La STL passe de 4 à 16 chapitres (320 questions). Une fiche de cours par nouveau chapitre (js/cours-fiches-stl-complet.js).
- Questions en français (`frSeul:true`), noms des chapitres traduits en 5 langues. Le test v13.90 ne vérifie l’ordre des niveaux que sur ses quatre chapitres d’origine.
- Nouveau test v14.16.

## Version 14.15 — STMG complétée (1re et Tle)

- 12 nouveaux chapitres de STMG, 20 questions chacun (240 questions) : en 1re, management, sciences de gestion et numérique, droit et économie approfondis, calculs commerciaux et de gestion, numérique et système d’information ; en Tle, les trois enseignements spécifiques qui manquaient (gestion et finance, ressources humaines et communication, systèmes d’information de gestion), management stratégique, droit et économie approfondis.
- La STMG passe de 8 à 20 chapitres (400 questions). Une fiche de cours par nouveau chapitre (js/cours-fiches-stmg-complet.js).
- Questions en français (`frSeul:true`), noms des chapitres traduits en 5 langues. Le test v13.87 ne compte plus que les chapitres de 1re d’origine.
- Nouveau test v14.15.

## Version 14.14 — STI2D complétée (1re et Tle)

- 16 nouveaux chapitres de STI2D, 20 questions chacun (320 questions) : en 1re, design et SysML, matériaux, énergie, électricité et électronique, information et réseaux, mécanique, algorithmique et programmation, physique-chimie et mathématiques ; en Tle, AC, EE, ITEC et SIN approfondis, structures et résistance des matériaux, commande et asservissement, développement durable et normes, physique-chimie et mathématiques.
- La STI2D passe de 4 à 20 chapitres (400 questions). Une fiche de cours par nouveau chapitre (js/cours-fiches-sti2d-complet.js).
- Questions en français (`frSeul:true`), noms des chapitres traduits en 5 langues. Le test v13.89 ne vérifie l’ordre des niveaux que sur ses quatre chapitres d’origine.
- Nouveau test v14.14.

## Version 14.13 — ST2S complétée (1re et Tle)

- 15 nouveaux chapitres de ST2S, 20 questions chacun (300 questions) : vocabulaire médical ; cellules, tissus et molécules ; techniques d’exploration ; grandes pathologies et prévention ; rein et équilibre hydrique ; système nerveux et hormones ; physique-chimie pour la santé (prévenir et sécuriser, analyser et diagnostiquer, choix autonomes et responsables) ; chimie de Tle (acides, bases, tampons ; molécules organiques et médicaments) ; STSS (méthodologie, déterminants et inégalités, institutions et acteurs, publics vulnérables).
- Une fiche de cours par chapitre (js/cours-fiches-st2s-complet.js).
- Questions en français ; noms des chapitres traduits en 5 langues. Les chapitres portent `frSeul:true`, et le test v10.17 (traductions ST2S) ne vérifie plus que les chapitres traduits : changement de portée documenté ici.
- Nouveau test v14.13.

## Version 14.12 — médecine et infirmier de pointe, cinquième lot

- Médecine clinique (domaine « Recherche et médecine de pointe ») : 6 nouveaux chapitres de 20 questions (120) : ophtalmologie (implant rétinien PRIMA, anti-VEGF, thérapie génique RPE65, myopie de l’enfant, glaucome), ORL et audition (thérapie génique OTOF, implant cochléaire de Djourno et Eyriès, audition et démence, HPV), psychiatrie (Cobenfy, chlorpromazine, lithium, clozapine, intervention précoce, TCC et EMDR), endocrinologie (insuline, insuline hebdomadaire, obésité, thyroïde, surrénales, hypophyse), chirurgie (éther, cœlioscopie de Mouret, chirurgie fœtale, chirurgie éveillée, RAAC), médecine d’urgence et de catastrophe (SAMU, régulation, gestes qui sauvent, triage, ORSAN, ECPR).
- Études d’infirmier : 2 nouveaux chapitres (40 questions) : bloc opératoire et anesthésie (consultation préanesthésique, ASA, SSPI, Aldrete, hypothermie, NVPO, IADE et IBODE) ; éthique et droits des patients (loi de 2002, consentement, personne de confiance, secret, Beauchamp et Childress, ONIAM, CDU).
- 8 fiches de cours (js/cours-fiches-pointe-5.js) ; noms des chapitres en 6 langues ; contenu éducatif, sans posologie.
- Test v14.12 ; comptages : médecine clinique 61 chapitres et 1 280 questions, infirmier 32 chapitres.

## Version 14.11 — médecine et infirmier de pointe, quatrième lot

- Médecine clinique (domaine « Recherche et médecine de pointe ») : 6 nouveaux chapitres de 20 questions (120) : pneumologie (NELSON, biothérapies de l’asthme et de la BPCO, sotatercept, fibrose, radon), gastro-entérologie et hépatologie (microbiote fécal, MICI et anti-IL-23, hépatite delta, cancers colorectaux du sujet jeune), immunologie et dermatologie (CAR-T dans le lupus à Erlangen, dupilumab, psoriasis, mélanome, JAK), maladies rares et génétique (lonafarnib, vutrisiran, Duchenne, séquençage néonatal, filières), néphrologie et urologie (Kolff, CKD-EPI 2021, gliflozines, Berger, polykystose), santé environnementale (canicule 2003, particules fines, chlordécone, PFAS, perturbateurs endocriniens, zoonoses).
- Études d’infirmier : 2 nouveaux chapitres (40 questions) : plaies et cicatrisation (milieu humide, escarres, IPS et compression, pied diabétique, pression négative, brûlures) ; addictologie, réduction des risques et handicap (naloxone, haltes soins addictions, AUDIT, repères alcool, loi de 2005, communication alternative).
- 8 fiches de cours (js/cours-fiches-pointe-4.js) ; noms des chapitres en 6 langues ; contenu éducatif, sans posologie.
- Test v14.11 ; comptages : médecine clinique 55 chapitres et 1 160 questions, infirmier 30 chapitres.

## Version 14.10 — médecine et infirmier de pointe, troisième lot

- Médecine clinique (domaine « Recherche et médecine de pointe ») : 6 nouveaux chapitres de 20 questions (120) : greffes et transplantation (1954, ciclosporine, consentement présumé, greffes de visage et d’utérus, perfusion normothermique), hématologie de pointe (émicizumab, fitusiran, drépanocytose, révuménib, BTK, greffes haplo-identiques), santé publique et épidémiologie (Snow, Doll et Hill, Framingham, cohortes françaises, gradient social, pharmacovigilance), IA et données de santé (AlphaFold, AI Act, RGPD, biais, cybersécurité), pharmacologie et douleur (suzétrigine, DPD, CYP2D6, biosimilaires, déprescription), santé des femmes et reproduction (endométriose, FIV et ICSI, DPNI, prééclampsie, HPV, droits).
- Études d’infirmier : 2 nouveaux chapitres (40 questions) : gériatrie et grand âge (ICOPE, chutes, MNA, AGGIR, aidants, bientraitance) ; santé numérique et prévention (Mon espace santé, télésoin, INS, MSSanté, hameçonnage, service sanitaire, santé scolaire et au travail).
- 8 fiches de cours (js/cours-fiches-pointe-3.js) ; noms des chapitres en 6 langues ; contenu éducatif, sans posologie.
- Test v14.10 ; comptages : médecine clinique 49 chapitres et 1 040 questions, infirmier 28 chapitres.

## Version 14.09 — médecine et infirmier de pointe, deuxième lot

- Médecine clinique (domaine « Recherche et médecine de pointe ») : 6 nouveaux chapitres de 20 questions (120) : biologie du cancer (épigénétique, effet Warburg, IDH et vorasidénib, p53, télomérase, hématopoïèse clonale, prévention et CIRC), cancers de l’enfant et de l’adolescent (LAL et blinatumomab, rétinoblastome, dordaviprone, fertilité, suivi à long terme), cœur et métabolisme (TAVI, stents, GLP-1 et essai SELECT, PCSK9, gliflozines, boucle fermée), infections et antibiorésistance (GRAM, gépotidacine, antibiotiques découverts par IA, paludisme, Wolbachia, nirsévimab), neurosciences (AMT-130, tofersen, alpha-synucléine, interfaces cerveau-machine, AVC), imagerie et radiothérapie (IRM Iseult 11,7 T, comptage photonique, TEP corps entier, IRM-linac, ALARA).
- Études d’infirmier : 2 nouveaux chapitres (40 questions) : réanimation et urgences (Sepsis-3, qSOFA, PROSEVA, CAM-ICU, RASS, ABCDEF, chaîne de survie, triage FRENCH) ; pédiatrie, néonatologie et santé mentale (méthode kangourou, NIDCAP, EVENDOL, loi de 2022 sur l’isolement et la contention, PSSM, pair-aidance, 3114).
- 8 fiches de cours (js/cours-fiches-pointe-2.js) ; noms des chapitres en 6 langues ; contenu éducatif, sans posologie.
- Test v14.09 ; comptages : médecine clinique 43 chapitres et 920 questions, infirmier 26 chapitres.

## Version 14.08 — médecine et infirmier de pointe, myélome, gamma-GT ; accueil « du CE1 au bac »

- Médecine clinique : domaine « Recherche et médecine de pointe », 10 chapitres de 20 questions (200) : immunothérapies (points de contrôle, CAR-T, TIL, TCR-T, bispécifiques, Treg), thérapies ciblées (RAS, ADC, radioligands, PARP), ARNm et vaccins anticancer (INTerpath-001), diagnostic de demain (biopsie liquide, NHS-Galleri, IA MASAI), édition du génome (CRISPR, éditeurs de base, bébé KJ), frontières (xénogreffe, optogénétique, neurotechnologies), grands chercheurs et Nobel (jusqu’à 2026), faire de la recherche (essais, thèses, publications), myélome multiple (MGUS, AQUILA, CAR-T anti-BCMA, bispécifiques, MRD), gamma-GT élevées sans alcool (MASLD, médicaments, cholestase, PNPLA3, FIB-4).
- Études d’infirmier : domaine « Infirmier de pointe et recherche », 4 chapitres de 20 questions (80) : loi n° 2025-581 et décret n° 2025-1306, pratique avancée ; sciences infirmières et recherche (théoriciennes, Aiken, RN4CAST, PHRIP) ; techniques et sécurité (NEWS2, SBAR, PICC, bundles) ; cancérologie et hématologie (CAR-T, score ICE, myélome, soins palliatifs).
- 14 fiches de cours (js/cours-fiches-pointe.js) ; noms des chapitres en 6 langues ; contenu éducatif, sans posologie.
- Accueil et écrans : « du CE1 au bac » (au lieu de CM1), programme « France · CE1 → bac », traductions alignées.
- Test v14.08 ; comptages médecine clinique (37 chapitres, 800 questions) et infirmier (24 chapitres) mis à jour.

## Version 14.07 — corps humain et santé à l’infini, français de CE en 5 langues, démarrage plus léger, PayPal prêt

- « Questionner le monde » : le corps humain et la santé à l’infini (js/mat-qlm-gen-3.js, fiche dans js/cours-fiches-qlm-gen.js), CE1 et CE2, 6 langues — rôle des organes, les 5 sens, les dents (incisives, canines, molaires ; 20 dents de lait), se brosser les dents, se laver les mains, le sommeil (environ 10 heures à 7-8 ans).
- Français de CE : les consignes, explications et vannes des chapitres ciblés (js/mat-francais-ce-gen*.js) sont aussi en allemand, en italien et en portugais (144 textes, plus les astuces des homophones) ; les exemples français restent entre « ».
- Démarrage plus léger : 12 fichiers de traduction (anglais, espagnol, allemand ; dont les gros « niveaux 2026 ») ne se chargent plus au démarrage mais seulement quand on choisit la langue (js/charge-langues.js) — environ 1,8 Mo de moins pour tout le monde ; outils/verifier-langues-a-la-demande.js : 0 différence dans les 5 langues.
- Dons : PayPal accepté (lien paypal.me/… ou paypal.com/donate/…), en plus de Liberapay, Ko-fi, Tipeee et HelloAsso ; toujours éteint tant qu’aucun lien n’est donné.
- Test v14.07 ; tests v12.78 (liens PayPal) et v10.20 (160 fiches de sciences) mis à jour.

## Version 14.06 — CE : petites phrases d’anglais, pronoms et « m devant m, b, p »

- Anglais de CE : nouveau chapitre à l’infini « petites phrases » (js/mat-anglais-ce-2.js, fiche dans js/cours-fiches-anglais-ce.js), CE1 et CE2 : « I’ve got a… », « I like… / I don’t like… », « Can I have…, please? », « It’s sunny / raining… » et, au CE2, « There is / There are… ». Consigne dans la langue de l’enfant (5 langues) ; pièges tirés des erreurs des débutants (« I am a dog », « I likes », « There is ten… », « a » oublié).
- Français de CE : les deux derniers chapitres ciblés qui utilisaient les générateurs du CM ont maintenant les leurs (js/mat-francais-ce-gen-5.js), en français, anglais et espagnol :
  - les pronoms personnels (remplacer un groupe entre crochets : il, elle, ils, elles, nous avec « moi », vous avec « toi ») ;
  - « m » devant m, b, p (28 mots, avec « n » partout ailleurs).
- Tous les chapitres ciblés de français du CE ont désormais des générateurs propres au CE.
- Test v14.06.

## Version 14.05 — 💛 don : bien visible de tous, avec une porte réservée aux adultes

- Demande du créateur : le bouton « 💛 Soutenir Ami des mots (don) » est visible de tous — grand bandeau en haut de l’accueil, bouton sur la table des matières et sur l’écran « Plus » (js/mod-dons.js).
- Ces boutons ne contiennent aucun lien. Un clic ouvre une fenêtre :
  - avertissement : le bouton mène vers un site de paiement, en dehors d’Ami des mots ; seul un adulte peut faire un don ;
  - « Êtes-vous majeur (18 ans ou plus) ? » — « Non » invite l’enfant à appeler un adulte ;
  - « Oui » demande l’année de naissance (18 ans ou plus ; elle n’est jamais enregistrée) ;
  - seulement ensuite, le lien vers la plateforme de dons, dans un nouvel onglet, sans référent.
- L’Espace parents garde sa carte avec le lien direct. Toujours éteint tant que DONS:false et DONS_LIEN vide ; seulement sur le site web (pas dans l’appli Android/iOS) ; plateformes connues en https seulement ; un don ne débloque rien.
- Textes en 6 langues ; tests v12.78 et v13.61 bis mis à jour.

## Version 14.04 — CE : géométrie à l’infini, tableaux et graphiques, se repérer dans l’espace

- Géométrie de CE à l’infini (js/maths-ce-geo.js, fiches js/cours-fiches-maths-ce-geo.js), 6 langues, 6 chapitres :
  - CE1 : les figures (côtés, sommets, angles droits, total de côtés) ; se repérer sur un quadrillage ;
  - CE2 : les polygones du triangle à l’octogone ; les solides (faces, sommets, arêtes ; gommettes sur les faces de cubes) ; se déplacer sur un quadrillage ; la symétrie des lettres majuscules.
- 6 chapitres ciblés de tableaux et graphiques (js/maths-ce-chapitres.js) : faire le total, combien de plus, lire un diagramme en barres (CE1 et CE2), avec plus de variété (graduations de 1, 2, 5, 10 au CE1 ; 2, 4, 5, 10 au CE2).
- « Questionner le monde » : se repérer dans l’espace à l’infini (js/mat-qlm-gen-2.js), 6 langues — points cardinaux (opposé, quart de tour, demi-tour), lever et coucher du soleil, le nord sur les cartes, les grands fleuves de France (CE2), reconnaître un paysage.
- Test v14.04.

## Version 14.03 — français de CE : lecture, ponctuation et lettres à l’infini

- Nouveau js/mat-francais-ce-gen-4.js, en français, en anglais et en espagnol, et 6 chapitres ciblés de plus (3 par classe) avec leurs fiches (js/cours-fiches-francais-ce-plus.js) :
  - comprendre un petit texte inventé à la demande (qui ? où ? quand ? avec qui ? et, au CE2, pourquoi ?) — la réponse est toujours écrite dans le texte ;
  - la ponctuation (point, point d’interrogation, point d’exclamation) et les majuscules (début de phrase, prénoms, villes, fleuves, montagnes) ;
  - c ou ç, g ou ge, s ou ss (avec « sc » de piscine et « gu » de bague).
- Français de CE : 17 chapitres ciblés en CE1, 29 en CE2.
- « Questionner le monde » à l’infini (v14.02) traduit aussi en allemand, en italien et en portugais (test v6.12-v6.13).
- Test v14.03 ; test v13.96 mis à jour.

## Version 14.02 — anglais et « Questionner le monde » de CE : 9 chapitres de plus

- Anglais de CE (js/mat-anglais-ce.js), 6 chapitres de plus avec leurs fiches : les vêtements et la météo, la maison et les actions, décrire (grand, petit, content…) et les couleurs, les mois de l’année, les animaux (CE1 et CE2) ; les nombres jusqu’à 100 (CE2).
- « Questionner le monde » à l’infini (js/mat-qlm-gen.js, fiches js/cours-fiches-qlm-gen.js), CE1 et CE2, dans les 6 langues :
  - le calendrier (histoire-géographie) : jour ou mois d’avant et d’après, saison d’un mois, jours dans des semaines, mois dans des années ;
  - les animaux (SVT) : herbivore, carnivore ou omnivore ; né d’un œuf ou du ventre de sa mère — uniquement des animaux au régime sans débat ;
  - les objets et les matériaux (physique-chimie) : aimant (le fer et l’acier, pas l’aluminium ni le cuivre), courant électrique (conducteurs et isolants), flotter ou couler, états de l’eau selon la température.
- Tests v14.02 (deux tests : réponses du calendrier, des animaux et des matériaux vérifiées) ; test v10.20 : 159 fiches de sciences.

## Version 14.01 — encore plus de maths de CE

- 6 nouveaux chapitres à l’infini (js/maths-ce-plus-2.js) avec leurs fiches (js/cours-fiches-maths-ce-plus-2.js), en 6 langues :
  - CE1 : compter la monnaie (billets et pièces) ; les suites de nombres (de 2, 3, 4, 5, 10 ou 100, en avançant ou en reculant) ; le calcul en ligne (ajouter ou enlever des dizaines, passer la dizaine) ;
  - CE2 : le calcul mental (× 10, × 100, compléments à 1 000, doubles et moitiés de grands nombres) ; les longueurs (ligne brisée, tour d’un carré et d’un rectangle) ; les contenances (L, dL, cL, nombre de verres).
- Lire l’heure (v14.00) : l’explication de l’heure pile n’utilise plus de guillemets français dans les autres langues (test v6.6).
- Test v14.01 (toutes les réponses recalculées sur 300 tirages par chapitre, 5 langues).

## Version 14.00 — maths de CE1 et de CE2 : 46 chapitres de plus

- 33 chapitres ciblés de maths de CE (js/maths-ce-chapitres.js), un type d’exercice par chapitre, comme au CM : chiffre d’un rang, décomposer, comparer, nombre suivant, addition, soustraction, problèmes, compléments, doubles, moitiés, ajouter 9, addition répétée, boîtes de crayons, mètres et centimètres, monnaie, durées (CE1) ; tables mélangées, ×10 et ×100, multiplication posée, partager, reste, fractions d’une quantité, kilomètres, kilogrammes, heures et minutes (CE2). Chacun reprend la fiche de son chapitre d’origine.
- 13 nouveaux chapitres (js/maths-ce-plus.js) avec leurs fiches (js/cours-fiches-maths-ce-plus.js) :
  - une table de multiplication par chapitre : 2, 3, 4, 5 et 10 au CE1 ; 6, 7, 8 et 9 au CE2 (calcul, facteur manquant, suite, problème) ;
  - lire l’heure : heures pile et demies (CE1) ; quarts, minutes de 5 en 5 et heure d’arrivée (CE2) ;
  - pair ou impair, comparer avec <, > ou = (CE1) ; encadrer entre deux dizaines ou deux centaines (CE2) ;
  - 4 nouvelles erreurs classiques avec leurs vannes, en 6 langues : aiguilles échangées, chiffre du cadran lu comme des minutes, pair-impair, signe retourné.
- Plus de variété dans les chapitres de CE : nombre suivant (passer la dizaine), compléments à 10, 20, 50 et 100, conversions composées (3 m 45 cm, 2 km 350 m, 4 kg 200 g).
- Test v14.00 (tables, heures, pair-impair, comparaisons et encadrements recalculés sur 300 tirages ; au moins 20 questions différentes par chapitre) ; test v13.94 mis à jour.

## Version 13.99 — conjugaison et accords de CE : des générateurs propres au CE1 et au CE2

- Nouveau js/mat-francais-ce-gen-3.js, en français, en anglais et en espagnol :
  - conjugaison au présent, au futur, à l’imparfait et au passé composé : verbes en -er du quotidien, verbes comme « finir » (CE2), être, avoir, aller, faire, dire, venir (CE1), plus pouvoir, vouloir, voir, prendre (CE2) ;
  - pièges : une autre personne, un autre temps, l’infinitif, les formes fautives fréquentes (« allent », « faisez », « allerai »…), le mauvais auxiliaire et l’oubli de l’accord du participe avec « être » ;
  - accord sujet-verbe, accord de l’adjectif (genre et nombre), pluriel des noms (-s, -x, -aux, noms invariables, les 7 noms en -ou), féminin des noms (-e, consonne doublée, -ère, -euse, -trice, -esse, mots différents) ; les pièges du féminin ne sont jamais de vrais mots.
- Tous les chapitres ciblés de français du CE ont maintenant leurs propres générateurs, sauf les pronoms et « m devant m, b, p » (générateurs du CM, déjà simples).
- Test v13.99 (tables de conjugaison, auxiliaires et accords vérifiés sur des centaines de questions).

## Version 13.98 — vocabulaire de CE : des générateurs propres au CE1 et au CE2

- Nouveau js/mat-francais-ce-gen-2.js, en français, en anglais et en espagnol :
  - synonymes et contraires (25 mots du quotidien ; le piège principal est toujours le contraire pour un synonyme, et l’inverse) ;
  - familles de mots (20 familles ; pièges : des mots qui commencent pareil sans être de la famille, comme « jaune » pour « jardin ») ;
  - préfixes du contraire (24 mots : im-, in-, il-, dé-, dés-, mal-, mé- ; les mots qui existent, comme « malpoli », ne sont jamais des pièges) ;
  - ordre alphabétique (première lettre au CE1, et au CE2 aussi la deuxième lettre quand la première est la même).
- Les chapitres ciblés de vocabulaire de CE n’utilisent plus les générateurs du CM ; tous les chapitres ciblés de CE sauf la conjugaison et les accords ont désormais leurs propres générateurs.
- Test v13.98 (ordre alphabétique et préfixes vérifiés sur des centaines de questions).

## Version 13.97 — français de CE : des générateurs propres au CE1 et au CE2

- Nouveau js/mat-francais-ce-gen.js : des phrases simples construites à la demande (sujets, verbes en -er au présent, compléments du quotidien), en français, en anglais et en espagnol, pour :
  - trouver le sujet (avec ou sans complément de temps en tête) et le verbe conjugué ;
  - les types de phrases (déclarative, interrogative, exclamative, impérative) ;
  - la nature des mots (nom, verbe, adjectif, déterminant ; pronom) ;
  - les homophones a / à, et / est, son / sont, on / ont, ou / où, ces / ses / c’est.
- Ces chapitres ciblés de CE n’utilisent plus les phrases du CM : fini les exemples trop avancés, et chaque chapitre a assez de variété pour une série de 20 questions.
- Nouveau chapitre ciblé « trouver le verbe conjugué » en CE2 (26 chapitres ciblés en CE2).
- Test v13.97 (bonnes réponses vérifiées sur des centaines de questions) ; test v13.96 mis à jour.

## Version 13.96 — français de CE1 et de CE2 étoffé : chapitres ciblés à l’infini

- 39 chapitres ciblés de français, une notion par chapitre, questions à l’infini (js/mat-francais-ce-cibles.js), sur le modèle des chapitres ciblés de CM. Ils réutilisent les générateurs du français de CM, réglés sur le niveau le plus simple :
  - CE1 (14) : présent des verbes en -er, présent d’être, avoir, aller, faire…, futur ; sujet, verbe conjugué, types de phrases, nature des mots ; accord de l’adjectif, homophones a / à, et / est, son / sont ; ordre alphabétique, synonymes et contraires, familles de mots ;
  - CE2 (25) : présent (-er, comme finir, irréguliers), futur, imparfait, passé composé ; sujet, types de phrases, nature des mots, pronoms ; accords sujet-verbe et adjectif, pluriel et féminin des noms, m devant m, b, p ; homophones a, et, son, on, ou, ces ; synonymes, familles, préfixes, ordre alphabétique.
- Chaque chapitre reprend la fiche de cours de la notion ; noms traduits dans les 5 langues ; consignes en anglais et en espagnol comme au CM.
- Les chapitres de 20 questions du CE restent là ; un chapitre ciblé au petit vivier est complété par son chapitre d’origine.
- Test v13.96.

## Version 13.95 — anglais de CE1 et de CE2

- L’anglais s’ouvre au CE1 et au CE2 (js/mat-anglais-ce.js) : 5 petits chapitres à l’infini, avec les mots les plus simples, en réutilisant les générateurs de l’anglais de CM :
  - les couleurs et les animaux ; la famille et le corps ; l’école et le goûter ;
  - les nombres jusqu’à 31 et les jours de la semaine ;
  - saluer, se présenter, parler en classe.
- Consignes, vannes et explications en français, espagnol, allemand, italien et portugais ; l’anglais à apprendre reste entre « ».
- Fiches de cours : js/cours-fiches-anglais-ce.js (5).
- Test v13.95.

## Version 13.94 — classes de CE1 et de CE2 : maths, français et « Questionner le monde »

- Deux nouvelles classes avant le CM1, CE1 et CE2 (js/niveaux-primaire.js pour les matières, js/maths-primaire-ce.js pour le coin maths) ; une matière n’affiche ces onglets que si elle a des chapitres de CE.
- Maths (js/maths-primaire-ce.js), 8 chapitres à l’infini par classe, correction calculée, explication pas à pas, vannes des erreurs classiques déjà traduites, 6 langues :
  - CE1 : nombres jusqu’à 1 000, addition et soustraction, calcul mental (compléments, doubles, moitiés, + 9), découverte de la multiplication (tables de 2, 3, 4, 5, 10), mesures (mètres, euros, heures), problèmes, géométrie, tableaux et graphiques ;
  - CE2 : nombres jusqu’à 10 000, opérations posées, multiplication (toutes les tables, × 10, × 100, posée), premières divisions (partage, reste), moitié, tiers, quart et conversions, problèmes, géométrie, tableaux et graphiques.
- Français (js/mat-francais-ce.js et js/mat-ce-plus.js), 4 chapitres de 20 questions par classe : la phrase, le nom, le verbe, sons et lettres ; être, avoir et verbes en -er ; lire, comprendre et vocabulaire (CE1) ; sujet, accords, pronoms, compléments ; homophones et vocabulaire ; passé composé, imparfait, futur et verbes irréguliers (CE2).
- « Questionner le monde » (js/mat-ce-plus.js), 3 chapitres de 20 questions pour le CE1 et le CE2 : le vivant, le corps et la santé (SVT) ; la matière, l’électricité et les objets (physique-chimie) ; se repérer dans le temps et l’espace (histoire-géographie).
- Traductions dans les 5 langues, à la demande (js/mat-trad-<langue>-francais-ce.js et js/mat-trad-<langue>-ce-plus.js).
- Fiches de cours : js/cours-fiches-maths-ce.js (16), js/cours-fiches-francais-ce.js (4) et js/cours-fiches-ce-plus.js (5).
- Test v13.94 ; tests des niveaux de maths (11 boutons, 5 chapitres au moins en CE) et de la v13.12 mis à jour (CE1 et CE2 devant le CM1) ; fichiers italiens et portugais à la demande : 148.

## Version 13.93 — parcours du supérieur étoffés : enseignant et informatique

- « Devenir enseignant » passe de 4 à 6 chapitres et « Informatique et cybersécurité » de 5 à 7 (js/mat-sup-enseignant-info.js), chacun de 20 questions expliquées, niveaux Tle et Sup :
  - gérer la classe et faire apprendre (différenciation, Vygotski et Bruner, enseignement explicite, charge cognitive, rétroaction, école inclusive) ;
  - le système éducatif (lois de 1905, 1882 et 2004, instruction obligatoire dès 3 ans, acteurs et collectivités, PAI, PAP, PPS, PPRE, RASED, instances) ;
  - bases de données et SQL (clés, SELECT, WHERE, ORDER BY, JOIN, COUNT, INSERT, DELETE, ACID, index, NoSQL, JSON, CSV, sauvegarde 3-2-1) ;
  - cryptographie et protection des données (symétrique et asymétrique, hachage salé, signature, HTTPS, César, Enigma, mots de passe, double authentification, RGPD, CNIL, ANSSI).
- Les nouveaux chapitres se rangent à côté de ceux du même domaine. Une fiche de cours par chapitre (js/cours-fiches-sup-enseignant-info.js), traductions dans les 5 langues (js/mat-trad-<langue>-sup-enseignant-info.js, à la demande).
- Test v13.93 ; tests v13.45 et v13.47 recentrés sur les chapitres « à l’infini » ; fichiers italiens et portugais à la demande : 144.

## Version 13.92 — histoire de 1re (Europe 1814-1848) et valeurs des temps, d’après des documents de classe

- Deux chapitres ajoutés à partir de documents de classe transmis par un parent (questions rédigées pour l’appli, sans reprise des documents), dans js/mat-europe-verbes.js :
  - histoire de 1re, « L’Europe entre restauration et révolution, de 1814 à 1848 » : abdication et Waterloo (1815), congrès de Vienne et Metternich, Sainte-Alliance, Restauration, libéralisme et nationalisme, indépendances grecque et belge, Trois Glorieuses, printemps des peuples, Deuxième République et abolition de l’esclavage, répression ; méthode de la question problématisée ;
  - français du collège (5e-3e), « Les valeurs des temps et l’analyse du verbe » : imparfait (description, habitude, arrière-plan), passé simple, présents d’énonciation, de vérité générale et de narration, plus-que-parfait, futur, conditionnel, groupes, infinitif ou participe passé, analyse complète d’un verbe.
- 20 questions expliquées chacun, une fiche de cours chacun (js/cours-fiches-europe-verbes.js), traductions dans les 5 langues (js/mat-trad-<langue>-europe-verbes.js, à la demande).
- Test v13.92 ; fichiers italiens et portugais à la demande : 142.

## Version 13.91 — spécialité EPPCS (sport)

- Quatre chapitres ajoutés à la matière EPS (js/mat-eppcs.js), d’après le programme de l’arrêté du 2 juin 2021 : les métiers du sport et le corps humain (1re), la pratique physique et la santé (1re), la technologie des activités physiques, sportives et artistiques (1re et Tle), les enjeux de la pratique physique dans le monde contemporain (Tle) ; 20 questions expliquées chacun.
- Une fiche de cours par chapitre (js/cours-fiches-eppcs.js) ; carte « EPPCS » dans le bloc des spécialités, texte traduit.
- Traductions complètes en anglais, espagnol, allemand, italien et portugais (js/mat-trad-<langue>-eppcs.js, chargées à la demande).
- Test v13.91 ; fichiers italiens et portugais à la demande : 140.

## Version 13.90 — STL : nouvelle matière de la voie technologique

- Nouvelle matière « STL » (js/mat-stl.js), d’après les programmes de 2019, 4 chapitres de 20 questions expliquées : biochimie-biologie de 1re (biomolécules, cellule, métabolisme, information génétique) ; biotechnologies de 1re (sécurité, microbiologie, mesures au laboratoire) ; sciences physiques et chimiques en laboratoire (SPCL : solutions, dosages, ondes, capteurs) ; biochimie-biologie-biotechnologies de terminale (immunologie, génie génétique, enzymes, bioproduction).
- Une fiche de cours par chapitre (js/cours-fiches-stl.js) ; carte « STL » dans le bloc des spécialités, texte traduit.
- Traductions complètes en anglais, espagnol, allemand, italien et portugais (js/mat-trad-<langue>-stl.js, chargées à la demande).
- Test v13.90 ; fichiers italiens et portugais à la demande : 138.

## Version 13.89 — STI2D : nouvelle matière de la voie technologique

- Nouvelle matière « STI2D » (js/mat-sti2d.js), d’après le programme du BO spécial n° 1 du 22 janvier 2019, 4 chapitres de 20 questions expliquées : innovation technologique (IT, 1re : besoin, cahier des charges, prototypage, FabLab, capteurs et actionneurs) ; ingénierie et développement durable (I2D, 1re : matière-énergie-information, analyse du cycle de vie, rendement, chaînes de puissance et d’information) ; 2I2D, tronc commun de terminale (réseaux intelligents, asservissement, mécanique, photovoltaïque, simulation) ; les quatre enseignements spécifiques AC, EE, ITEC, SIN.
- Une fiche de cours par chapitre (js/cours-fiches-sti2d.js) ; carte « STI2D » dans le bloc des spécialités, texte traduit.
- Traductions complètes en anglais, espagnol, allemand, italien et portugais (js/mat-trad-<langue>-sti2d.js, chargées à la demande).
- Test v13.89 ; fichiers italiens et portugais à la demande : 136.

## Version 13.88 — page admin sans trous

- La page d’administration du serveur (serveur-php/admin/index.php) utilisait une grille à deux colonnes : chaque rangée prenait la hauteur du bloc le plus haut, ce qui laissait de grands vides (par exemple sous la veille, à gauche). Les blocs sont maintenant rangés en deux colonnes « de journal » (CSS columns) : chacun se place sous le précédent, sans trou ; un bloc n’est jamais coupé entre deux colonnes. Sous 1280 px, une seule colonne, comme avant.
- Tests v13.61 et v13.69 mis à jour.

## Version 13.87 — STMG de terminale

- 4 nouveaux chapitres de terminale dans la matière STMG (js/mat-stmg-tle.js), d’après le programme du BO du 25 juillet 2019, 20 questions expliquées chacun : management, sciences de gestion et numérique (enseignement commun : production, acteurs, société, numérique) ; droit (contrat, responsabilité, travail salarié, entreprendre) ; économie (intervention de l’État, emploi et chômage, commerce international, croissance et développement durable) ; mercatique (enseignement spécifique : offre, distribution, communication).
- Une fiche de cours par chapitre (js/cours-fiches-stmg-tle.js).
- La carte « STMG » du bloc des spécialités couvre désormais la 1re et la terminale.
- Traductions complètes en anglais, espagnol, allemand, italien et portugais (js/mat-trad-<langue>-stmg-tle.js, chargées à la demande).
- Test v13.87 ; fichiers italiens et portugais à la demande : 134.

## Version 13.86 — STMG de 1re : nouvelle matière de la voie technologique

- La voie technologique STMG n’avait que des sujets de bac rédigés, aucune banque de questions. Nouvelle matière « STMG » (js/mat-stmg.js), classe de 1re, un chapitre par enseignement de spécialité du programme (BO du 22 janvier 2019), 20 questions expliquées chacun : management (organisations, diagnostic SWOT et PESTEL, choix stratégiques) ; sciences de gestion et numérique (valeur ajoutée, bilan, seuil de rentabilité, données, RGPD, PGI) ; droit (règle de droit, litiges et preuve, personnes, patrimoine, propriété) ; économie (agents, PIB, revenus, financement, concurrence).
- Une fiche de cours par chapitre (js/cours-fiches-stmg.js).
- Carte « STMG » dans le bloc des spécialités du lycée, à côté de la ST2S, avec son texte traduit.
- Traductions complètes en anglais, espagnol, allemand, italien et portugais (js/mat-trad-<langue>-stmg.js, chargées à la demande) ; nom de la matière, domaines et chapitres nommés en 5 langues.
- Test v13.86 ; fichiers italiens et portugais à la demande : 132.

## Version 13.85 — géographie de 6e étoffée

- La géographie de 6e était mince. 4 nouveaux chapitres (js/mat-geo-6e-plus.js), un par thème du programme, 20 questions expliquées chacun : habiter une métropole ; habiter un espace de faible densité ; habiter les littoraux ; le monde habité.
- Chiffres datés et sourcés : agglomération la plus peuplée en 2025 selon l’ONU (Jakarta, près de 42 millions) ; 45 % de l’humanité dans des villes en 2025 (20 % en 1950) selon la même source.
- Une fiche de cours par chapitre (js/cours-fiches-geo-6e-plus.js).
- Traductions complètes en anglais, espagnol, allemand, italien et portugais (js/mat-trad-<langue>-geo-6e-plus.js, chargées à la demande).
- Test v13.85 ; fichiers italiens et portugais à la demande : 130.

## Version 13.84 — sciences et technologie de 6e : les objets techniques

- La 6e n’avait aucun chapitre sur les objets techniques. Depuis la rentrée 2023, la technologie n’est plus une discipline à part en 6e : le programme de sciences et technologie du 22 juin 2023 reprend ces notions en physique-chimie et en SVT, avec une rubrique « Programmation d’objets techniques ». 4 nouveaux chapitres, rangés en physique-chimie de 6e (js/mat-techno-6e.js), 20 questions expliquées chacun : objets techniques, besoins et évolution ; matériaux et propriétés ; énergie et mouvements ; programmation (Scratch), informatique et réseaux. La matière « Technologie » reste masquée en 6e dans « Ma classe » (test v6.33).
- Une fiche de cours par chapitre (js/cours-fiches-techno-6e.js).
- Traductions complètes en anglais, espagnol, allemand, italien et portugais (js/mat-trad-<langue>-techno-6e.js, chargées à la demande) ; domaine « Sciences et technologie (6e) » nommé en 5 langues.
- Test v13.84 ; fichiers italiens et portugais à la demande : 128.

## Version 13.83 — français de 6e étoffé

- 4 nouveaux chapitres de français de 6e (js/mat-francais-6e-plus.js), un par entrée du programme, 20 questions expliquées chacun : le monstre, aux limites de l’humain ; récits d’aventures ; récits de création et création poétique ; résister au plus fort (ruses, mensonges et masques).
- Une fiche de cours par chapitre (js/cours-fiches-francais-6e-plus.js).
- Traductions complètes en anglais, espagnol, allemand, italien et portugais (js/mat-trad-<langue>-francais-6e-plus.js, chargées à la demande) ; titres d’œuvres et citations en français, entre guillemets.
- Test v13.83 ; fichiers italiens et portugais à la demande : 126.

## Version 13.82 — français de seconde étoffé

- 4 nouveaux chapitres de français de 2nde (js/mat-francais-2nde-plus.js), un par objet d’étude du programme, 20 questions expliquées chacun : la poésie du Moyen Âge au XVIIIe siècle ; la littérature d’idées et la presse du XIXe au XXIe siècle ; le roman et le récit du XVIIIe au XXIe siècle ; le théâtre du XVIIe au XXIe siècle.
- Une fiche de cours par chapitre (js/cours-fiches-francais-2nde-plus.js).
- Traductions complètes en anglais, espagnol, allemand, italien et portugais (js/mat-trad-<langue>-francais-2nde-plus.js, chargées à la demande) ; les titres d’œuvres et les citations restent en français, entre guillemets ; domaine « Lire les textes » ajouté en allemand.
- Test v13.82 ; fichiers italiens et portugais à la demande : 124.

## Version 13.81 — histoire-géographie de seconde étoffée

- 7 nouveaux chapitres d’histoire-géographie de 2nde (js/mat-histoire-2nde-plus.js), un par thème du programme, 20 questions expliquées chacun : la Méditerranée antique et médiévale ; XVe-XVIe siècles, un nouveau rapport au monde ; l’État à l’époque moderne (France, Angleterre) ; dynamiques et ruptures des XVIIe-XVIIIe siècles ; sociétés et environnements ; territoires dans la mondialisation (mers et océans) ; des mobilités généralisées.
- Une fiche de cours par chapitre (js/cours-fiches-histoire-2nde-plus.js).
- Traductions complètes en anglais, espagnol, allemand, italien et portugais (js/mat-trad-<langue>-histoire-2nde-plus.js, chargées à la demande) ; noms des chapitres en 5 langues.
- Test v13.81 ; fichiers italiens et portugais à la demande : 122.

## Version 13.80 — SNT (sciences numériques et technologie) en seconde

- 💻 Nouvelle matière « SNT », enseignement commun de seconde, absent jusqu’ici (js/mat-snt.js). Sept chapitres, un par thème du programme, 20 questions expliquées chacun, avec des calculs (débit, poids d’une image, temps du signal GPS, échelle d’une carte) :
  - Internet (paquets, IP, TCP, DNS, routeurs, câbles sous-marins, impact écologique) ;
  - le Web (HTML, CSS, URL, HTTP/HTTPS, moteurs de recherche, cookies, droit d’auteur, fiabilité des sources) ;
  - les réseaux sociaux (graphes, degré, distance, diamètre, petit monde, modèle économique, bulles de filtres, cyberharcèlement et 3018) ;
  - les données structurées (tables, CSV, métadonnées, open data, tri et filtre, RGPD, CNIL) ;
  - localisation, cartographie et mobilité (GPS, Galileo, trilatération, latitude et longitude, échelles, Dijkstra) ;
  - informatique embarquée et objets connectés (capteurs, actionneurs, IHM, micro:bit, sécurité) ;
  - la photographie numérique (pixels, définition, résolution, RVB, poids, JPEG et PNG, capteur, HDR, EXIF).
- Une fiche par thème (js/cours-fiches-snt.js), avec un exemple travaillé.
- Traductions en anglais, espagnol, allemand, italien et portugais, chargées à la demande (js/mat-trad-<langue>-snt.js).
- Écran des matières : cartes « SNT » (en seconde ou sans classe choisie) et « SES (2nde) » (en seconde), traduites dans les 5 langues.
- Tests : v8.7 et paquet (120 fichiers à la demande en italien et portugais), nouveau test v13.80.

## Version 13.79 — SES de seconde

- 📈 La seconde avait déjà la physique, les SVT, l’histoire et les langues, mais pas les SES, enseignement commun de tous les élèves de 2nde. Cinq chapitres, un par questionnement du programme (js/mat-ses-2nde.js), 20 questions expliquées chacun, au niveau de la seconde et avec des calculs simples :
  - comment crée-t-on des richesses et comment les mesure-t-on ? (production marchande ou non, valeur ajoutée, PIB, productivité, limites du PIB) ;
  - comment se forment les prix sur un marché ? (offre, demande, équilibre, chocs, taxe, subvention, prix plancher et plafond) ;
  - comment devenons-nous des acteurs sociaux ? (socialisation primaire et secondaire, normes, valeurs, rôles, instances, méthodes du sociologue) ;
  - comment s’organise la vie politique ? (séparation des pouvoirs, Ve République, modes de scrutin, partis et groupes d’intérêt) ;
  - quelles relations entre le diplôme, l’emploi et le salaire ? (capital humain, signal, chômage selon le diplôme, déclassement, taux de chômage).
- Une fiche par chapitre (js/cours-fiches-ses-2nde.js), avec un exemple travaillé.
- Les cinq chapitres mêlent aussi des calculs tirés au hasard (js/mat-ses-calculs.js) : croissance pour les richesses, marché pour les prix, sociologie pour la socialisation et la vie politique, chômage pour le diplôme.
- Traductions en anglais, espagnol, allemand, italien et portugais, chargées à la demande (js/mat-trad-<langue>-ses-2nde.js).
- Italien (grandes écoles) : « École nationale des ponts et chaussées » devient « École des Ponts ParisTech », pour ne plus laisser de mots français courants dans la traduction.
- Tests : v10.56 (35 chapitres de SES, 700 questions traduites en allemand), v8.7 et paquet (118 fichiers à la demande en italien et portugais), nouveau test v13.79.

## Version 13.78 — Latin et grec au lycée étoffés

- 🏛️ Deux chapitres de plus, construits sur les objets d’étude du programme (js/mat-lca-lycee-plus.js), 20 questions expliquées chacun :
  - **2nde** — l’homme et l’animal (Phèdre, Lycaon, Arachné, Actéon, Pline l’Ancien), l’homme et le divin (haruspices, auspices, Vestales, Panthéon), soi-même et l’autre (barbaros, xenia, Philémon et Baucis, l’exil d’Ovide), voyager en Méditerranée (Pythéas, Hannon, colonnes d’Hercule) ;
  - **1re-Tle** — justice des dieux et des hommes (Némésis, hybris, Tantale, Sisyphe, Douze Tables, procès de Socrate, Catilinaires, Aréopage), amours (Didon, Pyrame et Thisbé, Psyché, Héro et Léandre, Art d’aimer), cité et utopies (Atlantide, Lycurgue, Utopie de Thomas More), Méditerranée des échanges (Massalia, Hannibal, Alexandrie).
- Une fiche par chapitre (js/cours-fiches-lca-lycee-plus.js), avec un exemple travaillé (Phèdre et La Fontaine ; l’ouverture de la première Catilinaire).
- Traductions en anglais, espagnol, allemand, italien et portugais, chargées à la demande (js/mat-trad-<langue>-lca-lycee-plus.js).
- Tests : v10.36 (420 questions de latin-grec traduites par langue), v8.7 et paquet (116 fichiers à la demande en italien et portugais), nouveau test v13.78.

## Version 13.77 — LLCER allemand de 1re étoffée

- 🇩🇪 Deux chapitres de plus en 1re (js/mat-llcer-allemand-1re-plus.js), 20 questions expliquées chacun :
  - **Les arts de l’espace germanophone** (Les imaginaires) : Dürer, Cranach, Bach, Mozart, Schubert, Wagner, Die Brücke, Schiele, Otto Dix, Käthe Kollwitz, Klee, Nosferatu, Marlene Dietrich, Wenders, Pina Bausch, Kraftwerk, Beuys, le Reichstag emballé, Hundertwasser, « das Bild stellt … dar » ;
  - **La littérature de langue allemande** (Représentations et expressions de la mémoire) : Minnesang, Simplicissimus, Werther, Die Räuber, Weimar, Kleist, Büchner, Fontane, Rilke, Thomas Mann, Kafka, Remarque, Kästner, Celan, Anne Frank, Groupe 47, Böll, Herta Müller, Tschick, « meiner Meinung nach ».
- Une fiche de révision par chapitre (js/cours-fiches-llcer-allemand.js).
- Traductions en anglais, espagnol, allemand, italien et portugais, chargées à la demande (js/mat-trad-<langue>-llcer-de-1re-plus.js).
- Tests : v11.8 (10 chapitres à banque, 6 en 1re), v8.7 et paquet (114 fichiers à la demande en italien et portugais), nouveau test v13.77.

## Version 13.76 — LLCER espagnol de 1re étoffée

- 🇪🇸 Deux chapitres de plus en 1re (js/mat-llcer-espagnol-1re-plus.js), 20 questions expliquées chacun :
  - **Les arts du monde hispanique** (diversité du monde hispanophone) : Velázquez, le Greco, Goya, Guernica, Sorolla, Miró, Botero, le muralisme mexicain, Frida Kahlo, Wifredo Lam, Remedios Varo, l’Escorial, Machu Picchu, flamenco, son cubain, mariachi, le Prado, le vocabulaire pour décrire une image ;
  - **La littérature en espagnol, du Cid au boom** (circulation des hommes et des idées) : Cantar de mio Cid, Manrique, Sor Juana, Góngora et Quevedo, Lope de Vega, Bécquer, Rubén Darío, générations de 98 et de 27, Machado, Lorca, Neruda, Laforet, Cortázar, Galeano, Allende, l’exil de 1939, exprimer son avis.
- Une fiche de révision par chapitre (js/cours-fiches-llcer-espagnol.js).
- Traductions en anglais, espagnol, allemand, italien et portugais, chargées à la demande (js/mat-trad-<langue>-llcer-es-1re-plus.js).
- Tests : v11.7 (10 chapitres à banque, 6 en 1re), v8.7 et paquet (112 fichiers à la demande en italien et portugais), nouveau test v13.76.

## Version 13.75 — 📊 SES : vrais calculs pour les crises financières et la justice sociale

- `js/mat-ses-calculs.js` : les deux chapitres de terminale ajoutés en v13.70 reprenaient jusqu’ici les séries « monnaie » et « mobilité ». Ils ont maintenant leurs propres calculs, générés en 6 langues avec corrections recalculées et erreurs vannées.
  - **Crises financières** : rentabilité des fonds propres avec effet de levier, fonds propres restants après une baisse des actifs, levier, ratio de fonds propres, surévaluation d’une bulle, krach d’un indice, part d’un dépôt non couverte par la garantie, effet de richesse sur la consommation, plus le taux d’intérêt réel et les intérêts d’un crédit.
  - **Justice sociale** : impôt progressif par tranche, taux moyen et taux marginal, seuil de pauvreté à 60 % de la médiane, taux de pauvreté, revenu disponible, effet de la redistribution sur D9/D1, part des 10 % les plus aisés, revenu médian, rapport interdécile.
- L’École garde les tables de mobilité, qui lui conviennent.
- Nouveau test v13.75.

## Version 13.74 — 📄 l’Atelier IA lit les documents de la classe, 🧩 Scratch jouable au brevet blanc

- **Atelier IA du coin admin** (`serveur-php/atelier-lib.php`, `serveur-php/admin/index.php`) : on peut déposer jusqu’à 5 documents d’une classe (cours, contrôle, sujet et corrigé, en PDF ou en photo). L’IA en tire un entraînement « comme en vrai » :
  - questions jumelles aux nombres changés, leçon qui reprend le cours et la rédaction de la classe ;
  - les erreurs ou oublis d’un corrigé sont signalés dans « Remarques de l’IA », affichées avec le chapitre à valider ;
  - les noms d’élèves, de professeurs et d’établissement ne sont pas repris ; les fichiers sont reconnus par leur contenu (pas par leur nom) et effacés de la base dès l’appel terminé ;
  - rien n’est publié sans le clic « Publier ».

  Nouvelle table `ami_atelier_doc` (relancer `schema.sql`), réglage `atelier_doc_mo` (8 Mo par défaut).
- **Brevet blanc de décembre** : l’exercice Scratch, qui restait sur papier, est jouable. Les trois programmes sont décrits et la figure est dessinée. On y trouve la nature du triangle et du quadrilatère, la valeur manquante et le programme qui correspond à une figure. Le sujet compte maintenant 20 points, comme le vrai. Les épreuves peuvent désormais afficher une figure par question (`js/epreuves.js`).
- **Valeur manquante du programme Scratch** : sur les figures du sujet, le carré a le même côté que le triangle (100 pas). La correction fournie donnait 50, c’est-à-dire le déplacement de la ligne 6 ; c’est le piège que l’appli explique.
- **Thalès en 4e** : chaque calcul de longueur a sa figure, avec l’inconnue marquée « ? ». La figure de la configuration papillon est corrigée : B est bien au croisement de (ER) et (AP).
- Nouveau test v13.74.

## Version 13.73 — 🎒 brevet blanc de décembre et Thalès en 4e, comme en vrai

D’après de vrais documents de collège : un brevet blanc de maths (décembre 2026) et sa correction, un cours de 4e sur Thalès avec ses applications, et le texte du brevet blanc de français.

- **Maths 4e** (`js/maths-4e-thales.js`) : nouveau chapitre « Théorème de Thalès », que l’appli ne proposait qu’en 3e. Il compte 10 types d’exercices, correspondant aux quatre compétences du cours (4.a à 4.d) :
  - écrire l’égalité, savoir ce qu’il faut savoir (« On sait que… ») ;
  - calculer un côté du petit ou du grand triangle, ou le côté parallèle ;
  - donner une valeur exacte puis arrondie (l’application 1 du cours : BD = 28/3 ≈ 9,3 cm) ;
  - la configuration papillon (l’application 2 : EA = 1,6 cm) ;
  - la réciproque (droites parallèles) et la contraposée (droites non parallèles) ;
  - le segment restant (MB = AB − AM).

  Les erreurs classiques ont chacune leur vanne en 6 langues ; une fiche reprend la rédaction de la classe (`js/cours-fiches-college.js`).
- **Brevet blanc de maths de décembre** (`js/epreuves-blanc-decembre.js`) : un sujet jumeau, dans les examens blancs de 3e, aux nombres changés.
  - Automatismes : priorités avec des relatifs, fractions, écriture scientifique, puissances (pièges −3² et (−3)²), Pythagore, périmètres.
  - Problèmes : quadrilatère, Pythagore et sa réciproque, droites parallèles ; programme de calcul ; médailles olympiques (données réelles, Paris 2024) ; fractions d’une quantité.
  - Programme de calcul : il revient à 10x², donc un résultat de 640 vient de 8 **ou de −8**. La correction du sujet n’en donnait qu’un ; l’appli accepte les deux et le fait remarquer. L’exercice Scratch reste sur papier.
- **Français 3e** (`js/mat-francais-brevet-blanc.js`) : « Le Lion et le Moucheron » de La Fontaine (1668), le texte du brevet blanc. 20 questions : genre, vocabulaire, champ lexical de la guerre, personnification, antithèse, anaphore, gradation, alexandrin, subjonctif, les deux morales. Une fiche « Étudier une fable au brevet ». Questions traduites en anglais et en espagnol, le texte restant en français (`js/mat-francais-brevet-blanc-trad.js`) ; titres du brevet blanc traduits dans les 5 langues (`js/textes-examens.js`).
- Nouveaux tests v13.73 (maths et brevet blanc).

## Version 13.72 — 🎨 Arts de spécialité (1re et terminale)

- `js/mat-arts-spe.js` : jusqu’ici, chaque enseignement artistique n’avait qu’un chapitre pour toute la durée du lycée. Cinq d’entre eux gagnent un deuxième chapitre, plus approfondi, réservé à la spécialité de 1re et de terminale (20 questions expliquées chacun) :
  - arts plastiques : les trois questionnements du programme, représentation, matérialité et présentation de l’œuvre (Malevitch, Beuys, Buren, Abramović…) ;
  - musique : XXe siècle, écriture et analyse (dodécaphonisme, minimalisme, Cage, IRCAM, électro, cadences, leitmotiv…) ;
  - histoire des arts : patrimoine, musées, restitutions, photographie et design ;
  - cinéma-audiovisuel : grands courants du cinéma mondial et métiers du film ;
  - théâtre : histoire du théâtre, de la Grèce antique à l’écriture de plateau, et métiers de la scène.
- Une fiche de cours par chapitre (`js/cours-fiches-arts.js`).
- Questions traduites dans les 5 langues, comme le reste des arts (`js/mat-trad-<langue>-arts-spe.js`, chargés à la demande). Tests v10.37, v8.7 et `tests/paquet.test.js` mis à jour (460 questions d’arts par langue en allemand, italien et portugais ; 110 fichiers à la demande) ; nouveau test v13.72.
- `outils/peremption.js` : la fiche d’histoire des arts de spécialité est notée comme faits historiques (restitution de 2021).

## Version 13.71 — 🔬 Enseignement scientifique de 1re étoffé

- `js/mat-ens-sci-1re-plus.js` : cinq sous-thèmes du programme de 1re, qui partageaient jusqu’ici un chapitre avec un autre, ont maintenant le leur, avec 20 questions expliquées chacun :
  - une structure complexe, la cellule vivante (théorie cellulaire, organites, molécules organiques, rapport surface/volume) ;
  - le bilan radiatif terrestre (albédo, effet de serre, rétroactions, forçage, aérosols) ;
  - la photosynthèse (stomates, amidon, expérience de Ruben et Kamen, production primaire, énergie solaire fossile) ;
  - la forme de la Terre (Aristote, Ératosthène, triangulation, mètre, aplatissement, latitude et longitude, GPS) ;
  - entendre la musique (oreille, cochlée, cortex auditif, risques auditifs, durées d’exposition).
- Une fiche de cours par chapitre (`js/cours-fiches-ens-sci.js`).
- Calculs générés en 6 langues : chaque chapitre reprend la série du chapitre dont il est issu.
- Noms des chapitres traduits dans les 5 langues.
- Tests v11.1 mis à jour (14 chapitres en 1re, 520 questions) ; nouveau test v13.71.

## Version 13.70 — 📊 SES de terminale étoffées

- `js/mat-ses-tle-plus.js` : trois questionnements du programme de terminale qui n’avaient pas leur chapitre, 20 questions expliquées chacun :
  - comment expliquer les crises financières et réguler le système financier (bulles, krachs, paniques bancaires, subprimes, effet de levier, aléa moral, prêteur en dernier ressort, ratios de fonds propres, union bancaire) ;
  - l’action de l’École sur les destins individuels et sur la société (massification, démocratisation quantitative et ségrégative, Bourdieu et Passeron, Boudon, inflation des diplômes, déclassement, éducation prioritaire) ;
  - inégalités et justice sociale (D9/D1, Gini, Lorenz, patrimoine, utilitarisme, libertarisme, Rawls, égalité des chances, redistribution, logiques d’assurance, d’assistance et universelle).
- Une fiche de cours par chapitre (`js/cours-fiches-ses.js`).
- Calculs générés en 6 langues : les crises financières reprennent la série monnaie et financement ; l’École et la justice sociale reprennent la série des tables de mobilité et des rapports interdéciles (`js/mat-ses-calculs.js`).
- Questions traduites dans les 5 langues, comme le reste des SES (`js/mat-trad-<langue>-ses-tle-plus.js`, chargés à la demande).
- Tests v10.56, v10.29, v8.7 et `tests/paquet.test.js` mis à jour (30 chapitres de SES en allemand, 16 en italien et en portugais, 108 fichiers à la demande) ; nouveau test v13.70.

## Version 13.69 — 💻 NSI rangée par rubriques, ← de l’Espace parents, 🛠️ admin plus propre

- **NSI** (`js/mat-nsi-ordre.js`) : les 25 chapitres sont rangés par rubriques du programme officiel, les mêmes en 1re et en terminale. Les rubriques : histoire de l’informatique ; données et structures de données ; données en tables et bases de données ; web et interactions homme-machine ; architectures, systèmes et réseaux ; langages et programmation ; algorithmique ; cybersécurité ; révisions générales. Cela remplace la longue colonne « Première » (11 chapitres) et les colonnes « Terminale » et « Informatique ». Dans chaque rubrique, les chapitres de 1re viennent avant ceux de terminale. Aucun chapitre n’est retiré, et les noms des rubriques sont traduits dans les 5 langues.
- **Espace parents** (`js/jeu.js`) : la flèche ← ramène là d’où l’on vient (accueil, coin anglais ou matières). Avant, elle menait toujours au coin anglais.
- **Admin serveur** (`serveur-php/admin/index.php`) : le titre « Veille des programmes et annales », son explication et ses propositions (ou « Rien à valider ») restent ensemble dans la colonne de gauche. L’atelier IA est à droite.
- Nouveau test v13.69.

## Version 13.68 — 🔬 Enseignement scientifique et ⚗️ physique-chimie de terminale étoffés

- `js/mat-ens-sci-tle-plus.js` : cinq sous-thèmes du programme de terminale qui n’avaient pas leur propre chapitre — les atouts de l’électricité ; l’optimisation du transport de l’électricité (graphes, loi des nœuds, pertes) ; les choix énergétiques et leurs impacts sur les sociétés ; l’évolution comme grille de lecture du monde ; l’intelligence artificielle. « Le futur des énergies » passe de 1 à 4 chapitres, comme dans le programme. 20 questions et une fiche par chapitre (`js/cours-fiches-ens-sci.js`).
- `js/mat-physique-spe-tle-plus.js` : six chapitres d’approfondissement en physique-chimie de terminale — satellites et lois de Kepler ; fluides (Archimède, débit, Bernoulli) ; condensateur, circuit RC et capteurs ; lumière et photon ; piles, électrolyse et stockage ; radioactivité et réactions nucléaires. La spécialité passe à 28 chapitres (560 questions). Une fiche par chapitre (`js/cours-fiches-physique-spe.js`).
- Questions en français, noms des chapitres traduits dans les 5 langues. Test v10.75 mis à jour ; nouveau test v13.68.
- Les cinq chapitres d’enseignement scientifique ont aussi leurs 10 types de calculs générés, dans les 6 langues (`js/mat-ens-sci-tle-calculs.js`) : loi des nœuds, part des pertes en ligne, partage entraînement/test, taux d’erreurs, faux positifs, malades détectés, distance entre deux points, électricité d’un entraînement, nombre de poids d’une couche, images par seconde, en plus des calculs déjà présents sur l’électricité, les choix énergétiques et l’évolution. Un piège du calcul d’effet Joule qui pouvait tomber sur la bonne réponse est corrigé.

## Version 13.67 — 💻 NSI de 1re étoffée et 📖 leçon pour tous les chapitres

- `js/mat-nsi-premiere-plus.js` : cinq chapitres de plus en NSI de 1re (20 questions chacun) — histoire de l’informatique ; réseaux (couches, adresses IP et masques, routeurs, TCP et UDP, bit alterné) ; systèmes d’exploitation et ligne de commande ; traitement de données en tables ; mise au point des programmes (spécification, assertions, erreurs, tests). Une fiche de cours avec du code commenté pour chacun (`js/cours-fiches-nsi.js`), noms traduits.
- Le bouton 📖 « Je n’ai pas compris la leçon » apparaît maintenant aussi à côté des chapitres à questions générées (∞) : 346 chapitres de plus. Tous les chapitres ont une fiche de cours (`js/jeu.js`, `js/mod-lecon.js`).
- Les cinq chapitres de NSI sont traduits dans les 5 langues, comme le reste de la NSI (`js/mat-trad-<langue>-nsi-1re-plus.js`, chargés à la demande). Tests v10.67 et v8.7 mis à jour (25 chapitres de NSI en allemand ; 106 fichiers italiens et portugais à la demande).
- Nouveau test v13.67.

## Version 13.66 — ⚗️ Physique-chimie de 1re étoffée

- `js/mat-physique-spe-1re-plus.js` : six chapitres de plus en physique-chimie de spécialité, 1re (20 questions chacun, pièges expliqués) — mouvement d’un système et variation du vecteur vitesse ; énergie électrique (loi d’Ohm, générateur réel, effet Joule, rendement) ; couleur des solutions et spectrophotométrie ; lumière et photon (spectres, niveaux d’énergie, électronvolt) ; lentilles, œil et appareil photo ; ondes mécaniques (retard, double périodicité, sonar, séismes).
- Une fiche de cours par chapitre (`js/cours-fiches-physique-spe.js`), noms de chapitres traduits dans les 5 langues. La spécialité passe de 16 à 22 chapitres (440 questions) ; questions en français.
- Nouveau test v13.66 ; test v10.75 mis à jour (22 chapitres, 440 questions).

## Version 13.65 — 🔭 Défis de culture scientifique en anglais

- `js/mat-trad-en-defis-culture.js` : les 9 défis de culture scientifique (CM1 à terminale) traduits en anglais — 32 questions avec pièges et explications, 6 définitions et une fiche par classe. Le fichier est chargé à la demande quand l’interface passe en anglais (`js/charge-langues.js`) ; `outils/verifier-langues-a-la-demande.js en` : 0 différence.
- Nouveau test v13.65 (séries entièrement en anglais, réponses gentilles vérifiées, français inchangé).

## Version 13.64 — Mentions légales : éditeur anonyme

- `legal.html` : l’éditeur, particulier éditant à titre non professionnel, ne publie pas son adresse ; mention de l’article 6, III, 2 de la LCEN (coordonnées communiquées à l’hébergeur OVH SAS). Le SIRET est retiré (pas de statut). Restent 13 passages à compléter (e-mail de contact, et mentions de vente qui ne servent que si la vente est activée).

## Version 13.63 — 🎨 Culture générale

- `js/mat-culture-generale.js` : nouvelle matière « 🎨 Culture générale », un chapitre par classe du CM1 à la terminale — 16 questions de cours (pièges expliqués) et 6 définitions par classe, fiche par chapitre : peintres, instruments et inventions (CM1) ; monuments, compositeurs, argent (CM2) ; art antique, mesure, échanges (6e) ; roman, gothique, Renaissance, baroque, offre et demande (5e) ; romantisme, photographie, travail, PIB (4e) ; art moderne, cinéma, jazz, inflation (3e) ; grands économistes, histoire de l’art, musique (2nde) ; philosophes, art contemporain, Nouvelle Vague, idées politiques (1re) ; existentialisme, Piketty, Duflo, Bourdieu, Cage, Rawls (terminale). Questions en français, noms traduits.
- Carte dans « 🌟 Plus loin que le programme » pour toutes les classes. Comme la culture générale a un seul chapitre par classe, elle n’a pas de trimestres (test v6.66).
- Nouveau test v13.63.

## Version 13.62 — 🔭 Culture scientifique à 32 questions ; 🏅 parcours défis ; mentions légales

- `js/mat-defis-culture-plus.js` : 16 questions de plus par classe (144 au total) dans les défis de culture scientifique, qui passent à 32 questions par classe — fémur et insectes, Gagarine et étoiles filantes, Archimède et Galilée, dorsales et subduction, hormones et sommeil paradoxal, immunité de groupe et carbone 14, effet Doppler et hélium du Soleil, épigénétique et IRM, qubits, cellules souches, Voyager 1…
- `js/mod-defis-parcours.js` : « 🏅 Mon parcours défis », nouvelle carte dans « Plus loin que le programme » — les six défis de la classe avec leur avancement (✅ réussi, 🔸 commencé, ⬜ à faire) et des badges : 🥉 bronze (2 défis réussis), 🥈 argent (4), 🥇 or (les 6). Un défi est réussi avec au moins 10 réponses et 70 % de bonnes réponses. Une ligne dans l’Espace parents. Textes en 6 langues.
- La carte « Défis » décrit désormais les six défis (maths, logique, sciences, culture scientifique, français, histoire-géo).
- `legal.html` : éditeur « particulier (personne physique, sans société) », hébergement du jeu chez OVH SAS (2 rue Kellermann, 59100 Roubaix, RCS Lille Métropole 424 761 419). Il reste 15 passages à compléter.
- Nouveau test v13.62.

## Version 13.61 — 🎓 Niveau master ; dons annoncés sur l’accueil ; coin admin plus large

- `js/mat-master.js` : nouvelle matière « 🎓 Niveau master » dans « Après le bac », quatre chapitres de notions avancées (cours, pas calculs) — 20 questions et 6 définitions chacun, pièges expliqués, fiche :
  - mathématiques : compacité, Banach et Hilbert, point fixe, mesure de Lebesgue, convergence dominée, groupes simples, Galois, idéaux premiers, théorème central limite, martingales, Stokes, Poincaré-Perelman, hypothèse de Riemann ;
  - médecine : niveaux de preuve et essais randomisés, sensibilité, spécificité et valeurs prédictives, pharmacocinétique, aspirine, lymphocytes T, VIH, auto-immunité, vaccins à ARNm, cohortes ;
  - droit : QPC, décision de 1971, grands arrêts (Blanco, Jacques Vabre, Nicolo, Perreux, Benjamin, Morsang-sur-Orge), droit de l’Union (Van Gend en Loos, Costa, primauté, subsidiarité), CEDH, imprévision ;
  - physique fondamentale : relativité et GPS, Schrödinger, intrication (Nobel 2022), quarks, énergie sombre, ondes gravitationnelles, Hawking, Pauli, Chandrasekhar, James-Webb.
  Questions en français ; noms de la matière, des domaines et des chapitres traduits ; fiche de maths aussi en anglais. Une matière à part, pour ne pas mêler du contenu seulement en français aux matières médecine et droit, entièrement traduites.
- 💛 Dons (`js/mod-dons.js`) : quand les dons sont allumés (`DONS:true` + lien Liberapay, Ko-fi, Tipeee ou HelloAsso), l’accueil affiche aussi une phrase — « gratuit, sans publicité, fait par une seule personne ; parents : vous pouvez le soutenir depuis l’Espace parents » — sans aucun lien sortant (les enfants voient l’accueil) : elle ouvre l’Espace parents, où se trouve le bouton. Éteinte avec les dons, cachée dans l’appli Android/iOS.
- Coin admin (`serveur-php/admin/index.php`) : la page n’est plus bloquée à 980 px ; elle prend presque toute la largeur de l’écran et, à partir de 1 280 px, place les sections sur deux colonnes ; barres des graphiques plus longues.
- Coin admin : nouvelle section « 👪 Parents » — l’appli n’ayant pas de comptes, elle compte les parents connus du serveur, c’est-à-dire les accords parentaux pour l’IA confirmés par e-mail (adresses distinctes, par empreinte) : actifs, en attente, retirés, nouveaux sur 30 jours, nombre d’appareils ; et les abonnements Plus en cours. Test serveur : 138/138 (MariaDB).
- Nouveaux tests v13.61 et v13.61 bis.

## Version 13.60 — 🔭 Défis de culture scientifique

- `js/mat-defis-culture.js` : un défi de culture scientifique par classe, du CM1 à la terminale — des questions de cours (pas des calculs) sur les grandes découvertes, les savants et les notions de SVT, physique-chimie et astronomie, un cran au-dessus du programme : vivant, matière et ciel (CM1) ; corps humain, énergie et Terre (CM2) ; cellule, classification et Univers (6e) ; circulation, atomes et géologie (5e) ; système nerveux, réactions, lumière et génétique (4e) ; évolution, immunité, énergie et gravitation (3e) ; atome, ondes, Big Bang et biologie cellulaire (2nde) ; ADN, radioactivité, mécanique et climat (1re) ; relativité, quantique, évolution, neurosciences et cosmologie (terminale).
- 16 questions et 6 définitions par classe, pièges expliqués, fiche par chapitre ; noms des chapitres traduits dans les 5 autres langues.
- Chaque classe a désormais six défis : maths, logique, sciences (calculs), culture scientifique, français, histoire-géo. Nouveau test v13.60 ; tests v13.50, v13.53 et v13.58 adaptés.

## Version 13.59 — 🚀 Défis approfondis : 32 questions par classe

- `js/mat-defis-francais-plus.js` et `js/mat-defis-histoire-plus.js` : 16 questions de plus par classe et par matière (288 au total), qui rejoignent les défis de la v13.58 — chaque défi de français et d’histoire-géo compte désormais 32 questions de cours, plus 6 définitions.
- Français : pluriels et conjugaisons difficiles, mythes (Thésée, Icare, Orphée, Œdipe), expressions d’origine antique, Corneille, Rutebeuf, Mérimée, Beaumarchais, Primo Levi, Aragon, la Pléiade, Lamartine, les moralistes, Rabelais et More, OuLiPo, Jakobson, Chomsky, la francophonie…
- Histoire-géo : mégalithes et âge du bronze, guerres médiques, Colisée, Carolingiens et Vikings, guerre de Cent Ans, Versailles et la Révolution, conquistadors, Front populaire, Stalingrad et le Vél’ d’Hiv’, Tordesillas, GIEC, Commune de Paris, unités allemande et italienne, Marie Curie, OTAN, décolonisation, Simone Veil, Brexit, Hobsbawm, Lemkin, Clausewitz, Indo-Pacifique…
- Toutes les dates et attributions ont été relues ; les pièges sont tous vérifiés par le juge des vannes. Nouveau test v13.59.

## Version 13.58 — 🚀 Défis de français et d’histoire-géographie

- `js/mat-defis-francais.js` : un défi de français par classe, du CM1 à la terminale — 16 questions de cours avec pièges expliqués et 6 définitions par classe : fonctions et préfixes (CM1), mythes et étymologie (CM2), subordonnées, subjonctif et figures (6e), voix passive, Moyen Âge et Molière (5e), discours rapporté, réalisme et argumentation (4e), autobiographie et poésie engagée (3e), mouvements littéraires et versification (2nde), essai, registres et rhétorique (1re), histoire de la langue, linguistique et littérature comparée (terminale).
- `js/mat-defis-histoire.js` : un défi d’histoire-géographie par classe — premières civilisations (CM1), Grèce et Rome (CM2), Moyen Âge et Islam (6e), Lumières et Révolution (5e), guerres mondiales et totalitarismes (4e), Renaissance et Réforme (3e), XIXe siècle et industrialisation (2nde), guerre froide, décolonisation et mondialisation (1re), historiens, géopolitique et droit international (terminale).
- Chaque classe a maintenant cinq défis, dans l’ordre : maths, logique, sciences, français, histoire-géo. Questions en français pour cette première version (noms des chapitres traduits dans les 5 autres langues) ; une fiche par chapitre.
- Nouveau test v13.58 (pièges, vannes, doublons, séries de 20, fiches, ordre, quelques faits contrôlés) ; tests v13.50 et v13.53 adaptés.

## Version 13.57 — ⚡ Démarrage allégé (étape 1)

- Mesure : au démarrage, `index.html` chargeait 694 scripts, soit 35,7 Mo de JavaScript, dont 10,6 Mo de traductions des matières dans les cinq autres langues — chargées aussi pour un élève en français.
- 117 fichiers de traductions anglaises, espagnoles et allemandes (7,9 Mo) passent « à la demande » (`js/charge-langues.js`, comme l’italien et le portugais depuis la v8.7) : ils ne sont chargés que si l’interface est dans cette langue, juste après le démarrage. Le service worker les garde hors connexion. Démarrage : 577 scripts, ≈ 27,8 Mo (− 22 %).
- Seuls les fichiers dont le chargement tardif donne exactement le même résultat ont été déplacés : nouvel outil `outils/verifier-langues-a-la-demande.js`, qui compare chargement au démarrage et chargement à la demande (traductions, chapitres, fiches) pour les cinq langues — 0 différence. Les autres fichiers (qui partagent des noms de chapitres avec des fichiers chargés plus tard) restent au démarrage.
- Si l’élève est déjà sur la liste des matières ou sur une matière quand les traductions arrivent, l’écran est redessiné (jamais pendant une série).
- Tests anciens « chargé au démarrage » acceptent désormais « au démarrage ou à la demande » ; nouveau test v13.57.

## Version 13.56 — 👪 Espace parents : bilan imprimable

- `js/mod-progression.js` : la progression par matière de l’Espace parents affiche aussi le dernier bilan de rentrée (date, classe, note sur 20, score par matière) et les défis « plus loin que le programme » tentés (nombre de chapitres, réussite).
- Bouton « 🖨️ Imprimer ce bilan » et feuille d’impression (`css/jeu.css`, `@media print`) : barre, boutons et décor masqués, tableau lisible en noir et blanc. Rien n’est envoyé.
- Nouveau test v13.56.

## Version 13.55 — 🧭 Bilan de rentrée

- `js/mod-bilan-rentree.js` : nouvelle carte « 🧭 Mon bilan de rentrée » dans les outils des matières. Environ 15 minutes, sans chrono : 20 questions du programme de la classe (5 de français — de philosophie en terminale —, 5 de maths, 10 dans trois autres matières de la classe), matières alternées, sans doublon.
- Résultat par matière : 🚀 au-dessus du niveau (≥ 80 %), ✅ dans le rythme, 🔧 à consolider (< 50 %, avec la leçon guidée du chapitre le plus raté). Défi de la classe proposé si une matière est au-dessus du niveau. Le coach du jour est nourri par chaque réponse et affiche son plan dès la fin du bilan.
- Le dernier bilan (date, classe, score par matière) est gardé sur l’appareil et rappelé sur la carte ; rien n’est envoyé. Textes en 6 langues ; nouveau test v13.55.

## Version 13.54 — Audit du contenu

- Nouvel outil `outils/audit-contenu.js` (`npm run audit:contenu`, ≈ 1 min, Node seul) : tire des séries dans les 1 203 chapitres, à chaque classe et dans chaque langue traduite (≈ 126 000 questions), et signale séries trop courtes, textes cassés, mauvaise réponse égale à la bonne, vannes refusées, mots français dans une autre langue, fiches absentes, questions recopiées entre chapitres. Documenté dans `docs/TESTS.md`.
- Premier passage : 147 séries trop courtes (chapitres ciblés de CM1-CM2 au petit vivier : symboles de la République, jours de la semaine, homophones…). Corrigé : un chapitre ciblé complète sa série jusqu’à 10 questions avec son chapitre d’origine (`js/matieres.js`), et les 11 familles d’homophones de CM1-CM2 passent de 7-8 à 15-16 phrases (`js/mat-francais-cm-gen.js`).
- Résultat : aucun problème bloquant ; les mots français repérés dans les autres langues étaient des noms propres, des sigles ou de l’italien (« qui », « est ») — détecteur affiné ; 256 questions partagées entre chapitres thématiques de matières différentes, laissées volontairement ; la notation e^{2x} des maths du supérieur est admise.
- 🎯 Coach du jour (`js/mod-adaptatif.js`) : quand l’élève maîtrise déjà au moins un chapitre (ou une maîtrise estimée ≥ 14/20), le coach propose « 🚀 Prêt(e) pour un défi ? » — le défi de sa classe le moins travaillé (maths, logique ou sciences) ; pour un chapitre à consolider, un bouton « 📖 Revoir la leçon » ouvre la leçon guidée de la fiche. Textes en 6 langues.
- Nouveaux tests v13.54 (audit, coach).

## Version 13.53 — 🚀 Défis étoffés : logique et sciences

- `js/mat-defis-plus.js` : pour chaque classe du CM1 à la terminale, deux défis de plus, générés à l’infini en 6 langues, avec fiche — 🧩 logique (suites arithmétiques et géométriques, PPCM, somme de Gauss, poignées de main, Fibonacci, carrés, rangements n!, combinaisons) et 🔬 sciences (conversions, vitesse, masse volumique, P = U × I, énergie en kWh, énergie cinétique, loi d’Ohm, poids sur d’autres planètes). La difficulté monte avec la classe.
- Chaque classe a désormais trois défis (maths, logique, sciences) : les « Trimestres et contrôles » fonctionnent pour la matière Défis, et le test v6.66 n’a plus d’exception.
- Nouveau test v13.53 (dont calculs recalculés).

## Version 13.52 — Fiches du mathématicien en anglais

- `js/cours-fiches-mathematicien-infini-en.js` : les 8 fiches des chapitres ajoutés en v13.50 (démonstrations, arithmétique, nombres premiers, vecteurs, analyse, probabilités, matrices, graphes) traduites en anglais.
- Test v9.8 revenu à l’exigence complète (53 fiches expertes, toutes en anglais) ; nouveau test v13.52.

## Version 13.51 — 🧠 Études de psychologie

- `js/mat-psychologie.js` : nouvelle matière « Après le bac » (Tle et supérieur), 7 chapitres générés à l’infini, 6 langues, une fiche par chapitre — psychologue, psychiatre, psychomotricien, Psy-EN (études et métiers) ; grands courants (psychanalyse, behaviorisme, cognitif, humaniste, développement) ; expériences célèbres (Pavlov, Skinner, Asch, Milgram, Ebbinghaus, Piaget, Ainsworth, Loftus…) et éthique de la recherche ; mémoires et façons d’apprendre ; biais cognitifs et esprit critique ; stades de Piaget et Vygotski ; statistiques du psychologue (score z, médiane, pourcentages — calculs).
- Carte dans « Après le bac », textes traduits ; nouveau test v13.51 (dont le score z recalculé).
- Tests anciens adaptés aux chapitres générés de v13.50 : mathématicien à 28 chapitres (v10.95), banques filtrées (v9.6, v10.39, v10.95, v12.12, v12.29), fiches anglaises exigées seulement pour les chapitres à banque ou déjà traduits (v9.8) ; « Défis » (un chapitre hors programme par classe) n’a pas de trimestres (v6.66).

## Version 13.50 — Plus loin que le programme : Défis du CM1 à la terminale, aérospatial, mathématicien et astrophysicien étoffés

- `js/mat-defis-niveau.js` : nouvelle matière **🚀 Défis : un niveau au-dessus**, un chapitre par classe (CM1, CM2, 6e, 5e, 4e, 3e, 2nde, 1re, Tle), calculs à l’infini qui anticipent la classe suivante (ex. Pythagore en 5e, dérivée en 2nde, intégrales en 1re, séries en Tle), 6 langues, fiche par chapitre.
- `js/mat-aerospatial.js` : nouvelle matière **✈️ Aéronautique et spatial** (2nde → supérieur) — forces du vol et gouvernes, calculs de pilote (m/s, Mach, nœuds, finesse), orbites et satellites, lanceurs et puissances spatiales, histoire de la montgolfière à Mars, métiers ; **Niveau astrophysicien** +2 (petits corps du Système solaire, distances dans l’espace).
- `js/mat-mathematicien-infini.js` : **Niveau mathématicien** 20 → 28 chapitres — choisir sa démonstration, arithmétique (PGCD, PPCM, congruences, diviseurs, Euler), nombres premiers, vecteurs, limites/dérivées/intégrales, combinaisons et loi binomiale, matrices, théorie des graphes (nouveau domaine).
- Nouvelle partie **🌟 Plus loin que le programme** dans l’écran des matières (Défis, Grandes découvertes, Aérospatial) ; Grandes découvertes y quitte les niveaux experts.
- Nouveau test v13.50 (dont PGCD, déterminants et défis recalculés, leurres jamais égaux à la réponse).

## Version 13.49 — Niveau géologue étoffé et 🏆 Grandes découvertes

- `js/mat-geologue-plus.js` : **Niveau géologue et climatologue** passe de 10 à 18 chapitres (générés à l’infini, 6 langues, fiches) — minéraux et échelle de Mohs, classer les roches, calculs (carbone 14, expansion océanique, magnitude, distance au foyer), volcans et contextes (subduction, point chaud, rift), atmosphère en couches, gradients et montée de la mer (calculs), ères géologiques et datation relative, lire un paysage.
- `js/mat-decouvertes.js` : nouvelle matière **🏆 Grandes découvertes** (2nde → supérieur), 7 chapitres : grands théorèmes (Euclide → Perelman), problèmes résolus et énigmes ouvertes (Riemann, P = NP, matière noire…), physique (Newton → boson de Higgs), astronomie (Copernic → image d’un trou noir), vivant et médecine (Darwin → CRISPR, ARN messager), Terre, chimie et climat (Lavoisier → courbe de Keeling), informatique et IA (Ada Lovelace → AlphaFold). Carte en tête de « Au-delà du programme ».
- Tests v10.73 ajustés (chapitres à banque fixe) ; nouveau test v13.49 (dont le carbone 14 et la distance au foyer recalculés).

## Version 13.48 — Stabilisation après l’audit v13.40

- **Tests serveur exécutés pour de vrai (MariaDB)** : `npm run test:serveur` → 137 réussis, 0 échec. Il a révélé un test devenu faux : l’orientation exige l’accord parental depuis v13.x, mais le test l’appelait sans accord. Le test vérifie maintenant les deux cas : sans accord → 403 et rien ne part à l’IA ; avec accord confirmé → réponse.
- Nouveaux tests serveur : compteurs de sections (v13.46) acceptés ou refusés, et classement affiché dans le coin admin.
- `npm run publication` : la légende « surlignés » de legal.html a sa propre classe et n’est plus confondue avec un passage à compléter ; le contrôle annonce « 17 passages (18 balises dont 1 légende) » et regroupe les passages identiques (× 4).
- `npm run prerequis` (nouveau) dit ce qui manque pour lancer tous les tests (Node, jsdom, PHP + pdo_sqlite, pdo_mysql, MariaDB) ; `npm run test:independants` lance les tests sans jsdom.
- `docs/TESTS.md` : comment lancer toute la suite et derniers résultats ; nouveau test v13.48.
- Les 17 passages juridiques restent à remplir par l’éditeur (statut, adresse, SIRET, e-mail, hébergeur, TVA, médiateur) et à faire relire : rien n’est inventé.

## Version 13.47 — Nouveaux métiers : enseignant et architecte

- Nouveau fichier `js/mat-enseignant-architecte.js` : deux nouvelles matières « Après le bac » (Tle et supérieur), 9 chapitres générés à l’infini, en 6 langues, chacun avec sa fiche.
- **🍎 Devenir enseignant** : concours (CRPE, CAPES, CAPLP, CAPEPS, agrégation ; INSPE, titularisation), cycles de la maternelle à la troisième, types d’évaluation et taxonomie de Bloom, moyennes pondérées et taux de réussite (calculs).
- **📐 Devenir architecte** : études (DEA, HMONP, Ordre) et acteurs du chantier, autorisations d’urbanisme (aucune formalité, déclaration préalable, permis, seuil des 150 m²), échelles, surfaces et pentes (calculs), grands styles, conception bioclimatique.
- Deux cartes ajoutées dans « Après le bac », textes traduits ; nouveau test v13.47 (dont la justesse des moyennes et des échelles).

## Version 13.46 — Coin admin : les sections les plus utilisées

- Le jeu envoie un compteur anonyme quand une série commence : la classe (CM1, CM2, 6e… Tle, Sup) et la matière (ou « maths »), au plus une fois par jour et par appareil pour chaque section. Rien n’est envoyé sans serveur ni si le navigateur demande « Ne pas me suivre ».
- `serveur-php/visite.php` accepte l’événement « section » (classe sur liste blanche, matière contrôlée) et l’ajoute à la nouvelle table `ami_sections` (jour, niveau, matière, compteur) — **relancer `schema.sql`**.
- Administration (`serveur-php/admin/`) : nouvelle partie « 📊 Sections les plus utilisées (30 jours) » — classement par classe, par matière et par couple classe + matière, avec la part de chacun.
- Mentions légales et docs/SECURITE.md mis à jour ; nouveau test v13.46.

## Version 13.45 — Nouveaux métiers : ingénieur, informatique et cybersécurité

- Nouveau fichier `js/mat-ingenieur-info.js` : deux nouvelles matières « Après le bac » (Tle et supérieur), 10 chapitres générés à l’infini, en 6 langues, chacun avec sa fiche.
- **🛠️ Ingénieur** : prépas et écoles (MPSI, MP2I, PCSI, PTSI, TSI, BCPST, CTI, prépas intégrées), spécialités et conduite de projet, mécanique (puissance, contrainte, rendement, couple — calculs), électricité (loi d’Ohm, puissance, kWh, résistances — calculs), matériaux.
- **💻 Informatique et cybersécurité** : métiers du numérique (et cadre légal), binaire et hexadécimal (calculs), algorithmes et boucles Python (calculs), réseaux TCP/IP, attaques et protections.
- Deux cartes ajoutées dans « Après le bac », textes traduits ; nouveau test v13.45 (dont la justesse des conversions binaires et hexadécimales).

## Version 13.44 — Le droit s’étoffe

- Nouveau fichier `js/mat-droit-etoffe.js` : 6 chapitres générés à l’infini dans la matière Droit (27 → 33 chapitres), en 6 langues, chacun avec sa fiche.
- **Fondamentaux** : « Quelle juridiction saisir ? » (tribunal judiciaire, prud’hommes, juridiction commerciale, tribunal administratif ; appel, cassation, Tribunal des conflits) et « La hiérarchie des normes » (blocs constitutionnel, conventionnel, législatif, réglementaire ; QPC, Jacques Vabre, Nicolo).
- **Droit public** : « Qui fait la loi ? » (projet et proposition, Conseil d’État, navette, CMP, Conseil constitutionnel, promulgation).
- **Droit européen** : « Les institutions européennes » (Commission, Parlement, Conseil de l’UE, Conseil européen, CJUE, et la CEDH du Conseil de l’Europe).
- **Droit privé** : « Successions » (réserve de 1/2, 2/3 ou 3/4 selon l’article 913 du Code civil, quotité disponible — calculs) et « Contrats de travail » (CDI, CDD, intérim, alternance).
- Nouveau test v13.44, qui vérifie aussi chaque calcul de réserve.

## Version 13.43 — La santé s’étoffe

- Nouveau fichier `js/mat-sante-etoffe.js` : 6 chapitres générés à l’infini, en 6 langues, chacun avec sa fiche (niveau supérieur).
- **Médecine** : « Microbiologie » (bactéries, virus, champignons, parasites et familles de traitements), « Groupes sanguins et transfusion » (compatibilité des globules rouges calculée à partir des antigènes A, B, D ; anticorps naturels) et « Les métiers de la santé : qui fait quoi ? ».
- **Médecine clinique** : « Imagerie médicale » (rayons X, ultrasons, IRM, médecine nucléaire ; contraste, ALARA, contre-indications).
- **Infirmier** : « Bilan hydrique, diurèse et débit sur 24 h » (calculs) et « Plaies, cicatrisation et escarres » (stades 1 à 4, phases de cicatrisation, prévention).
- Comptes de chapitres mis à jour (médecine 24, médecine clinique 27, infirmier 20) ; nouveau test v13.43.

## Version 13.42 — Les métiers les plus minces s’étoffent

- Nouveau fichier `js/mat-metiers-plus.js` : 6 chapitres générés à l’infini, en 6 langues, chacun avec sa fiche.
- **Objectif NASA** : « Le corps dans l’espace » (os, cœur et liquides, oreille interne, contre-mesures) et « Planètes et lunes du Système solaire ».
- **Banque, finance et assurance** : « Budget et endettement » (taux d’endettement, norme de 35 % du HCSF, rendement réel, intérêts — calculs tirés au hasard) et « Placements et niveaux de risque ».
- **Niveau juriste** : « Contravention, délit ou crime » (peines, juridictions, cour criminelle départementale, prescription) et « Qualifier un contrat » (vente, bail, prêt, mandat, travail, entreprise).
- Tests v10.73 et v10.78 : les comptes portent sur les chapitres à banque fixe ; nouveau test v13.42.

## Version 13.41 — 🗣️ LLCER espagnol et allemand : la grammaire à l’infini

- **Un chapitre de grammaire par langue** (1re et terminale, domaine « Méthode et épreuve du bac »), à l’infini, dans les 6 langues de l’interface, avec sa fiche. Les phrases étudiées restent en espagnol ou en allemand :
  - **espagnol** : ser, estar ou hay ; subjonctif, indicatif ou infinitif (quiero que, no creo que, cuando + futur) ; indefinido, imperfecto ou futur ;
  - **allemand** : le cas après une préposition (accusatif, datif, génitif) ; la place du verbe (principale, question, subordonnée) ; le genre d’après le suffixe (-ung, -heit, -chen, -ling…).
- Chaque spécialité passe de 8 à 9 chapitres. Nouveau fichier : `js/mat-llcer-grammaire.js`. Test : v13.41.

## Version 13.40 — 🗓️ Faits datés relus

- Les 23 faits signalés « à revoir » par `npm run peremption` ont été relus un par un :
  - **corrigé** : l’espérance de vie à la naissance en France passe aux chiffres 2025 de l’Insee (85,9 ans pour les femmes, 80,3 ans pour les hommes), dans les 6 langues ;
  - **confirmés** : la suppression du 3e temps du grand oral à compter de la session 2024 (BO n° 36 du 28 septembre 2023), les 431 places de l’X pour les candidats français, la population mondiale (un peu plus de 8 milliards), l’Union européenne à 27, l’ONU à 193 membres, la loi Lemoine, la loi de bioéthique de 2021 ;
  - **fausses alertes** : phrases d’exemple de grammaire ou de méthode, faits historiques.
- L’outil garde la liste de ces vérifications avec leur année (`VERIFIES` dans `outils/peremption.js`) : un fait relu en 2026 revient « à revoir » en 2027 ; les fausses alertes ne reviennent plus.
- Rapport à jour : 0 fait à revoir pour 2026. Test : v13.40.
- **GitHub Pages** : quand on relançait le job « publier » (« Re-run »), l’archive de la tentative précédente restait dans le même run et `deploy-pages` en trouvait deux (« Multiple artifacts named github-pages… Artifact count is 2 »). L’archive porte maintenant le numéro de tentative (`github-pages-${{ github.run_attempt }}`). Test : v10.62.

## Version 13.39 — 🩺 Licence portail santé et 🗓️ faits datés

- **Médecine prête pour la rentrée 2027** : la matière s’appelle « Médecine : licence portail santé, PASS, LAS et premières années » (dans les 6 langues).
- **Nouveau chapitre « Réussir sa licence portail santé (rentrée 2027) »** dans le domaine « Orientation » (supérieur ; l’espace Grandes écoles en parle déjà dès la terminale), à l’infini, en 6 langues, avec sa fiche : les trois blocs (santé, disciplinaire, transversal), les filières MMOPK, le classement sans compensation, l’interclassement sur le bloc santé, la deuxième chance en fin de L2, la passerelle. Faits relevés sur les pages de l’Université Paris Cité le 8 décembre 2026.
- **Outil des faits datés** (`npm run peremption`, `outils/peremption.js`) : il liste les questions et les fiches qui contiennent une année, repère les faits « volatils » (classement, places, rentrée, session, calendrier…) et indique ceux à revoir quand l’année est passée. Rapport : `docs/PEREMPTION.md`. Il ne modifie rien.
- Test : v13.39.

## Version 13.38 — ⚖️ Droit : « Préparer le CRFPA »

- **Faits vérifiés** sur l’arrêté du 17 octobre 2016 modifié et les pages de la Commission nationale (CNB) pour la session 2026 : les chapitres « Devenir avocat » existants étaient à jour (4 écrits, coefficients, grand oral, anglais, 3 passages au plus, écrits du 1er au 4 septembre 2026).
- **Nouveau domaine « Préparer le CRFPA »**, juste après « Devenir avocat » : 4 chapitres à l’infini, en 6 langues, chacun avec sa fiche, pour s’entraîner aux épreuves :
  - **méthode** : ce qui est obligatoire, recommandé ou à éviter dans la note de synthèse ; les étapes du cas pratique (faits, majeure, mineure, conclusion) ;
  - **droit des obligations** : reconnaître l’erreur, le dol ou la violence dans un cas, et les grands articles (1103, 1195, 1219, 1231-1, 1240, 1242, 2224) ;
  - **grand oral** : les droits de la Déclaration de 1789, du Préambule de 1946 et de la Charte de l’environnement ; QPC, référé-liberté, CEDH, contrôle de conventionnalité, Défenseur des droits ;
  - **procédure** : calcul de délais (appel, pourvoi, délais en jours), assignation, référé, exceptions de procédure, fins de non-recevoir, procédure participative, signification.
- Nouveau fichier : `js/mat-droit-crfpa.js`. Test : v13.38.

## Version 13.37 — 📊 Maths complémentaires (option de terminale)

- **4 nouveaux chapitres de maths en terminale**, rangés dans le domaine « Maths complémentaires » (pour les élèves qui ont arrêté la spécialité après la 1re), à l’infini, 10 types d’exercices chacun, corrections calculées, erreurs classiques vannées, en 6 langues, avec une fiche chacun :
  - **suites et modèles d’évolution** : arithmétiques, géométriques, coefficient multiplicateur, hausses successives, sommes, limite de qⁿ, seuil, intérêts composés ;
  - **fonctions** : dérivées (polynômes, e^(kx), ln, 1/x), variations, tangente, convexité, équations eˣ = a, propriétés de ln ;
  - **lois de probabilité** : Bernoulli, binomiale (espérance, variance, P(X = 0)), uniforme, exponentielle, géométrique ;
  - **statistiques à deux variables et calcul intégral** : point moyen, ajustement affine, corrélation, intégrales, primitives, valeur moyenne, aire sous x².
- Comme les maths expertes, l’option reste en dehors des contrôles de trimestre de la spécialité (identifiants `MC-…`). Nouveau fichier : `js/maths-tle-complementaires.js`. Test : v13.37.

## Version 13.36 — ➗ Maths expertes (option de terminale)

- **4 nouveaux chapitres de maths en terminale**, rangés dans le domaine « Maths expertes », à l’infini, 10 types d’exercices chacun, corrections calculées, erreurs classiques vannées par Prof Pi, en 6 langues, avec une fiche chacun :
  - **nombres complexes** : somme, produit, conjugué, puissances de i, module, z × z̄, partie réelle de z², z² = −k², équations du second degré à Δ < 0, argument ;
  - **arithmétique** : division euclidienne, congruences, PGCD, PPCM, premiers entre eux, nombre de diviseurs, décomposition en facteurs premiers, puissances de 10 modulo n, Bézout, produit de congruences ;
  - **matrices** : somme, kA, produit, déterminant, inversibilité, inverse, AX, taille d’un produit, A², écriture matricielle d’un système ;
  - **graphes et chaînes de Markov** : somme des degrés, graphe complet, Euler (chaîne et cycle), ordre, chemins de longueur 2, état stable, une étape, ligne d’une matrice de transition.
- L’option reste en dehors des contrôles de trimestre de la spécialité (identifiants `ME-…`). Nouveau fichier : `js/maths-tle-expertes.js`. Test : v13.36.

## Version 13.35 — 🧹 Lycée : la classe choisie bien identifiée

- Même ménage qu’au CM et au collège, de la 2nde à la terminale : un chapitre commun à plusieurs classes s’affiche avec la classe choisie.
  - « SES 1re-Tle : … » devient « SES Tle : … » en terminale ; « 3e-Tle · Premiers secours » devient « 2nde · Premiers secours » en 2nde.
  - « Lycée · … » (arts, EPS, langues) et « Latin lycée · … » deviennent « 1re · … », « Latin 1re · … ».
  - En anglais : « Years 12-13 » devient « Year 13 » en terminale, « Upper school · » devient « Year 12 · » en 1re.
- Rien n’est renommé dans les données. Test : v13.35.

## Version 13.34 — 🏛️ Entrer à Paris Cité et à Paris-Saclay

- **Nouveau chapitre dans 🏛️ Grandes écoles** (terminale et supérieur), juste après celui sur l’Université Paris Cité : 20 questions, traduites dans les 5 langues, avec sa fiche (fr, en).
  - **Licence portail santé** à l’Université Paris Cité (rentrée 2027) : 60 ECTS, bloc santé, bloc disciplinaire et bloc transversal, 9 parcours disciplinaires, vœu « LPS Île-de-France » et sous-vœux sur Parcoursup, classement sans compensation entre les blocs, interclassement sur le bloc santé, nouvelle candidature en fin de L2, redoublement avec au moins 70 % des ECTS dans chaque bloc.
  - **Doubles licences** : les licences double diplôme (LDD) de Paris-Saclay (240 ECTS, LDD1 Mathématiques, Physique à Orsay, spécialités recommandées, semestre d’adaptation en physique-chimie) et la double licence Mathématiques / Physique de Paris Cité (deux diplômes, charge de travail plus forte).
- Faits relevés le 8 décembre 2026 sur les fiches officielles (odf.u-paris.fr, universite-paris-saclay.fr). Nouveau fichier : `js/mat-grandes-ecoles-acces.js`. Test : v13.34.

## Version 13.33 — 🔬 Niveaux experts : des calculs à l’infini

- **3 nouveaux chapitres**, à l’infini, en 6 langues, avec corrections recalculées et une fiche chacun :
  - niveau grand scientifique, **ordres de grandeur et notation scientifique** : écrire un nombre en a × 10ⁿ, préfixes (kilo → téra, milli → nano), produits de puissances de 10, repères (UA, année-lumière, Avogadro) ;
  - niveau grand scientifique, **mesures et incertitudes** : incertitude relative, chiffres significatifs, moyenne de mesures, erreurs systématiques et aléatoires, étalonnage ;
  - niveau géophysicien, **calculs de sismologie** : distance par l’écart S-P (8 km par seconde), vitesse des ondes, magnitude (amplitude × 10, énergie × 32 environ par degré), ondes P et S, foyer, épicentre, Moho.
- Les fiches existent aussi en anglais. Les chapitres sont rangés avec leur domaine (« Penser comme un scientifique », « Sismologie »). Nouveau fichier : `js/mat-experts-calculs.js`. Test : v13.33.

## Version 13.32 — 🌍 Section internationale : la 2nde étoffée

- La 2nde internationale passe de 6 à 9 chapitres, pour se rapprocher de la 1re et de la terminale. 3 chapitres de 20 questions, en anglais comme le reste de la section, chacun avec sa fiche :
  - **poetry and drama** : sonnet, iambic pentameter, blank verse, enjambment, soliloquy, aside, dramatic irony, tragic hero ;
  - **non-fiction, media and rhetoric** : ethos, pathos, logos, rule of three, bias, clickbait, fact-checking, primary sources ;
  - **DNL, geography in English** : population, migration, cities, risks, resources, sustainable development, HDI.
- Les noms des chapitres sont traduits dans les 5 langues. Les nouveaux chapitres sont rangés après les autres chapitres de 2nde. Nouveau fichier : `js/mat-anglais-inter-2nde.js`. Test : v13.32.

## Version 13.31 — 🩺 Études d’infirmier et médecine clinique plus complètes

- **4 nouveaux chapitres**, à l’infini, en 6 langues, chacun avec sa fiche :
  - IFSI, **constantes vitales** : fréquence cardiaque et respiratoire, pression artérielle, température, SpO2, glycémie, avec les repères chez l’adulte ; diurèse et score de Glasgow ;
  - IFSI, **échelles et transmissions** : douleur (EVA, Algoplus, EVENDOL…), escarre (Braden, Norton), conscience, dénutrition ; transmissions ciblées (DAR), macrocible, SAED ;
  - médecine clinique, **sémiologie** : Murphy, McBurney, Babinski, Kernig, Lasègue, signe du godet… et les symptômes à nommer ;
  - médecine clinique, **ECG de base** : fréquence par les grands carreaux, PR, QRS, rythme sinusal, fibrillation atriale.
- Les chapitres restent groupés par domaine. IFSI : 18 chapitres ; médecine clinique : 26. Nouveau fichier : `js/mat-sante-plus.js`. Test : v13.31.

## Version 13.30 — 🧹 Collège : la classe choisie bien identifiée

- De la 6e à la 3e, un chapitre ou un domaine commun à plusieurs classes s’affiche avec la classe choisie, comme au CM1 et au CM2 :
  - « EMC 6e-5e : … » devient « EMC 5e : … » en 5e ;
  - « SVT cycle 4 · … » devient « SVT 4e · … » en 4e ;
  - « Cycle 4 : le vivant… » devient « 3e : le vivant… » en 3e.
- Même chose dans les noms traduits : « Civics, Years 6–7 » devient « Civics, Year 7 » en 5e ; « Klassen 8–9 » devient « Klasse 9 » en 3e.
- Rien n’est renommé dans les données : sans classe choisie, le nom d’origine reste. Fonction `auCollege` dans `js/matieres.js`. Test : v13.30.

## Version 13.29 — 🩺 Médecine : plus complète et mieux rangée

- **4 nouveaux chapitres de PASS et LAS**, à l’infini, en 6 langues, chacun avec sa fiche :
  - **embryologie** : de la fécondation (ampoule de la trompe) au fœtus, morula, blastocyste, nidation, gastrulation et les trois feuillets, neurulation ;
  - **biostatistiques** : moyenne, médiane, sensibilité, spécificité (calculs générés), prévalence, incidence, essai randomisé ;
  - **anatomie du système nerveux** : lobes et fonctions (Broca, Wernicke), cervelet, tronc cérébral, neurone, synapse, myéline, nerfs crâniens et rachidiens ;
  - **anatomie de l’appareil digestif** : rôle de chaque organe et des glandes annexes, duodénum, chyme, villosités, vitamine B12.
- **Rangement** : le chapitre d’anatomie générale rejoint le domaine « Anatomie », avec les os, les articulations, les sens et les deux nouveaux chapitres.
- La médecine (PASS, LAS) passe de 16 à 20 chapitres. Nouveau fichier : `js/mat-medecine-plus.js`. Test : v13.29.

## Version 13.28 — 📅 CM2 : en avance sur le programme 2027

- Le nouveau programme d’histoire-géographie du cycle 3 (BO n° 22 du 28 mai 2026) arrive au CM2 à la rentrée 2027. Trois de ses thèmes, absents du CM2 actuel, sont déjà là, à l’infini, en 6 langues, chacun avec sa fiche :
  - **de la République à l’Empire (1792-1815)** : Ire République, Consulat, Code civil, préfets, lycées, Légion d’honneur, sacre, Austerlitz, Waterloo ;
  - **l’eau douce, une ressource à partager** : eau douce et salée, parcours de l’eau du robinet, usages, gestes pour l’économiser ;
  - **l’organisation du territoire français** : communes, 101 départements, 18 régions, qui gère quoi, grandes villes et régions, outre-mer.
- Rien ne change au CM1 ; les chapitres actuels du CM2 restent. Nouveau fichier : `js/mat-cm2-2027.js`. Test : v13.28.

## Version 13.27 — 🧹 Outils adaptés au CM

- Avec la classe CM1 ou CM2, les cartes d’outils (page des matières et page de maths) parlent d’école primaire : le camp d’entraînement sert à « bien réussir en classe » (plus « réussir ses examens »), la correction par Plumo corrige « un petit texte en français ou en anglais » (plus de « dissertation »), le labo maths propose « figures, constructions et programmes de calcul » (plus de « fonctions »).
- Test : v13.26 (CM1 et CM2 bien identifiés) vérifie aussi ces cartes.

## Version 13.26 — 🧹 CM1 et CM2 bien identifiés, révision du second degré, Officiel complété, lire et comprendre, EMC

- **CM1 et CM2 bien identifiés** :
  - avec la classe CM1 choisie, chaque chapitre s’affiche « CM1 : … » (les chapitres communs « CM : … », les arts et l’EPS du cycle 3 sans la mention « 6e-5e ») et les domaines « (CM1) » ; même chose au CM2 ;
  - les cartes des matières annoncent ce qu’on travaille vraiment à ce niveau (« Français · CM1 : conjugaison, accords, homophones… »), sans « jusqu’au bac » ni « oral du brevet » ;
  - en maths, la carte « Niveau mathématicien » n’apparaît plus au CM.
- **« Après le bac »** : les études supérieures (médecine, infirmier, droit, banque, astrophysique) remontent juste sous les matières, avant les niveaux experts et les outils.
- **Révision de 1re dans l’appli** : chapitre de maths « Révision : évaluation sur le second degré » qui mélange, comme un contrôle, racines et forme factorisée, équations, signe et inéquations, produit et quotient, problèmes ; corrections calculées, 6 langues, fiche de révision complète.
- **Officiel** : 6 liens de plus — tous les niveaux, cycle 2, école élémentaire (programmes et horaires), cycle 3 (CM1, CM2, 6e) avec le BO n° 24 du 11 juin 2026, nouveau programme d’histoire-géographie (BO n° 22 du 28 mai 2026), programmes du collège ; traduits. La référence du programme dans chaque matière est trouvée par titre, et s’affiche aussi au CM.

- **Lire et comprendre (CM1 et CM2)** : 8 courts textes originaux (une matinée, un phare, un hérisson, une pièce de théâtre, les hirondelles, une boîte du grenier, un club de robotique, un camping), 3 questions chacun. Questions en français, anglais ou espagnol ; chaque piège renvoie au passage du texte qui donne la réponse.
- **EMC (CM1 et CM2)**, 6 langues :
  - les droits de l’enfant et les devoirs de l’élève (Convention de 1989, UNICEF, règlement) ;
  - vivre ensemble (respect, harcèlement et numéro 3018, conseil d’élèves, tolérance, égalité filles-garçons) ;
  - la sécurité (15, 17, 18, 112, 119, casque à vélo, données personnelles en ligne).
- Chaque chapitre propose au moins 20 questions différentes. Nouveaux fichiers : `js/mat-cm-lecture-emc.js`, `js/maths-1re-revision-second-degre.js`. Tests : deux tests v13.26.

## Version 13.25 — ✍️ Français et anglais de CM : 15 chapitres à l’infini

- **Français** (questions en français, anglais et espagnol, mots français entre « ») :
  - au CM1 : c ou ç, g, ge ou gu ; m devant m, b, p ; les pronoms personnels sujets ; le féminin des noms ; l’ordre alphabétique et le dictionnaire ;
  - au CM1 et au CM2 : les mots invariables ;
  - au CM2 : les adverbes en -ment.
- **Anglais** (consignes en français, espagnol, allemand, italien et portugais) :
  - au CM1 et au CM2 : les prépositions de lieu (in, on, under, behind, next to, in front of), dire l’heure, there is / there are, like / don’t like / do you like, les mots interrogatifs (what, where, who, when, how), les lieux de la ville, les sports et les loisirs ;
  - au CM2 : ce qui se passe maintenant (am / is / are + -ing).
- Chaque chapitre propose au moins 20 questions différentes, garde la fiche et le domaine de son chapitre d’origine.
- Nouveaux fichiers : `js/mat-francais-cm-2.js`, `js/mat-anglais-cm-2.js`. Test : v13.25.

## Version 13.24 — 🎯 Chapitres ciblés de CM, deuxième lot (22 notions)

- **Une notion par chapitre**, comme pour le français et les maths de CM (v13.19, v13.20) : 22 nouveaux chapitres ciblés, tirés des chapitres à l’infini des versions 13.21 à 13.23. Chacun ne pose qu’un seul type d’exercice, garde la fiche, le domaine et les 6 langues de son chapitre d’origine.
  - **CM1 (programme 2026)** : quel roi ?, les continents, la distance-temps, grammes et kilogrammes, transparent / translucide / opaque, durées et vitesses, ovipares et vivipares, chaînes alimentaires, le rôle du cerveau, objets et besoins.
  - **CM2** : dater la République, dater les guerres mondiales, trier ses déchets, conducteurs et isolants, organes et fonctions.
  - **Arts et EPS (CM1 et CM2)** : familles d’instruments, reconnaître une technique, mélanges et couleurs complémentaires, performances et mesures, calculer son pouls, points cardinaux, règles des sports collectifs.
- Au CM1 : 19 chapitres en histoire-géographie-EMC, 9 en SVT, 6 en physique, 4 en technologie, 10 en arts, 13 en EPS. Au CM2 : 23, 10, 8, 5, 10 et 13.
- Nouveau fichier : `js/mat-cm-cibles-2.js`. Test : v13.24 ; v10.20 compte 151 fiches de sciences.
- **Publication GitHub Pages** : le déploiement échouait (« No artifacts named github-pages were found »). Le workflow passe à `actions/upload-pages-artifact@v5` et `actions/deploy-pages@v5`, avec la permission `actions: read`.

## Version 13.23 — 🎨 Arts et EPS de CM : 8 chapitres

- **8 nouveaux chapitres pour le CM1 et le CM2**, à l’infini, en 6 langues, chacun avec sa fiche :
  - **Arts plastiques** : les couleurs (primaires, mélanges, complémentaires, chaudes et froides) ; techniques et genres (peinture, collage, modelage, gravure, photographie ; portrait, paysage, nature morte, plans).
  - **Éducation musicale** : instruments par familles et vocabulaire (tempo, nuances, couplet, refrain, canon).
  - **Histoire des arts** : grandes œuvres de Léonard de Vinci, Van Gogh, Monet et Picasso, et de Vivaldi, Mozart, Saint-Saëns, Prokofiev et Ravel.
  - **EPS** : athlétisme (comparer des performances, tours de piste), jeux collectifs et fair-play (football, handball, basket, rugby), le corps et l’effort (échauffement, pouls, hydratation), s’orienter (points cardinaux, couleurs de la carte, balises).
- Les arts passent de 3 à 7 chapitres en CM, l’EPS de 5 à 9. Chaque chapitre propose au moins 21 questions différentes.
- Nouveaux fichiers : `js/mat-arts-eps-cm-plus.js`, `js/cours-fiches-arts-eps-cm.js`. Test : v13.23.

## Version 13.22 — 🎒 CM2 plus complet : 10 chapitres

- Le CM2 suit encore les programmes de 2018 cette année (les nouveaux programmes arrivent au CM2 à la rentrée 2027). **10 nouveaux chapitres de CM2**, à l’infini, en 6 langues, chacun avec sa fiche :
  - **Histoire** : le temps de la République (1870-1905, école de Jules Ferry, laïcité), l’âge industriel, les deux guerres mondiales, la construction européenne.
  - **Géographie** : mieux habiter (tri, compost, nature en ville, écoquartier), se déplacer en France, en Europe et dans le monde, communiquer grâce à Internet.
  - **Sciences** : l’électricité (circuits, conducteurs et isolants, sécurité), digestion, respiration et mouvement.
  - **Technologie** : programmer un robot.
- Les chapitres « se déplacer », « Internet » et « programmer » reprennent les exercices du CM1 2026 : ces notions sont aussi au programme du CM2.
- Chaque chapitre propose au moins 21 questions différentes. Le CM2 passe à 20 chapitres en histoire-géographie-EMC, 9 en SVT, 7 en physique et 5 en technologie.
- Nouveaux fichiers : `js/mat-cm2-plus.js`, `js/cours-fiches-cm2-plus.js`. Test : v13.22 ; v10.20 compte 142 fiches de sciences.

## Version 13.21 — 📘 CM1 aligné sur les programmes 2026

- **Programmes officiels 2026** : le CM1 suit les nouveaux programmes du cycle 3. Histoire-géographie : BO n° 22 du 28 mai 2026. Sciences et technologie : BO n° 24 du 11 juin 2026. Ils sont en vigueur au CM1 depuis la rentrée 2026 ; le CM2 suivra à la rentrée 2027.
- **17 nouveaux chapitres de CM1**, à l’infini, en 6 langues, chacun avec sa fiche de cours :
  - **Histoire** : la vie quotidienne au Moyen Âge, la monarchie (François Ier, Henri IV, Louis XIV), explorations et conquêtes (traite, commerce triangulaire, Code noir), 1789.
  - **Géographie** : se nourrir, les inégalités dans le monde, se déplacer (dont la distance-temps), communiquer avec Internet.
  - **Physique** : masses et mélanges, lumière et ombres, phases de la Lune et mouvements (durées, vitesses).
  - **SVT** : espèces et reproduction, écosystèmes et météo, le cerveau (apprendre, sommeil, puberté).
  - **Technologie** : besoins et objets, fonctionnement d’un objet (stylo, casque, vélo, lampe de poche, matériaux), programmer un robot.
- **Rien n’est supprimé** :
  - la géographie de la France et les anciens chapitres de sciences (corps, Terre, matière, énergie, objets) passent au CM2 ; « le vivant » reste aux deux niveaux ;
  - l’ancien chapitre d’histoire du CM1 reste disponible, marqué « ancien programme », rangé après les nouveaux.
- **Frise du CM1** : Alésia, le sacre de Napoléon et Waterloo sortent du CM1. Ils entrent : 476, Notre-Dame (1163), Magellan (1519), Versailles (1682), le Code noir (1685), la fin du règne de Louis XIV (1715).
- Nouveaux fichiers :
  - moteur commun : `js/mat-cm1-2026-moteur.js` ;
  - chapitres : `js/mat-cm1-2026-hg.js`, `js/mat-cm1-2026-sciences.js`, `js/mat-cm1-2026-plus.js` ;
  - alignement : `js/mat-cm1-2026-alignement.js` ;
  - fiches : `js/cours-fiches-cm1-2026.js`.
- Test : v13.21.

## Version 13.20 — 🔢 Maths de CM : 71 chapitres ciblés

- **Un type d’exercice = un chapitre** (nouveau fichier `js/maths-cm-chapitres.js`). Les maths de CM passent de 12 à **48 chapitres en CM1** et à **47 en CM2** (34 en 6e).
  - Exemples en CM1 : tables de 6 à 9, multiplier par 10, 100, 1 000, multiplication posée, quotient et reste, doubles, moitiés, compléments à 1 000, fractions et 1, fractions décimales, heure de fin, conversions, périmètres, diagrammes.
  - Exemples en CM2 : millions, arrondis, millièmes, calcul sur les décimaux, division par un nombre à deux chiffres, prix unitaire, fraction d’une quantité, recettes, vitesse, aires, angles, axes de symétrie, chances, nombre caché, suites, motifs.
- Chaque chapitre ciblé garde la correction calculée, les vannes par erreur classique, les 6 langues et la fiche de cours de son chapitre d’origine. Les 12 chapitres d’origine continuent de tout mélanger.
- Technique : `MATHS.FORCE_CM` impose un type d’exercice le temps d’une question, puis il est toujours remis à zéro.
- Test : v13.20. Le test v13.12 compte les 12 chapitres d’origine à part des chapitres ciblés.

## Version 13.19 — 🎯 92 chapitres ciblés de CM, EMC et technologie à l’infini

- **Chapitres ciblés** (nouveau fichier `js/mat-cm-chapitres.js`) : une notion par chapitre, comme au collège. Chaque chapitre a des questions à l’infini, le nom traduit, la fiche de son chapitre d’origine, et il est rangé dans le même domaine. Les grands chapitres restent, comme révision mélangée.
  - **Français CM1** : 27 chapitres au lieu de 6 :
    - présent des verbes en -er, comme finir, irréguliers ; futur ; imparfait ; passé composé ;
    - accord sujet-verbe, accord de l’adjectif, pluriels ;
    - un chapitre par homophone ;
    - sujet, verbe, types de phrases ;
    - synonymes, familles de mots, préfixes.
  - **Français CM2** : 32 chapitres au lieu de 6 :
    - passé simple, plus-que-parfait, conditionnel, impératif, révisions ;
    - participe avec être, avec avoir, COD placé avant, -é ou -er ;
    - un chapitre par homophone ;
    - COD et COI, compléments circonstanciels, sujet et attribut ;
    - compter les propositions, les relier ;
    - synonymes, niveaux de langue, sens figuré.
  - **Anglais** : un chapitre par thème de vocabulaire, plus les nombres, les jours, les mois, be, have got, can, pluriels, possessifs et présent simple (19 chapitres en CM1, 24 en CM2).
  - **Histoire-géo-EMC** : dates, frise et siècles (CM1 et CM2), fleuves, villes, montagnes, capitales, symboles, élections et mandats.
  - **Sciences et technologie** : classer les animaux, ce qu’ils mangent, aliments, ordre et records des planètes, changements d’état, énergies, énergie des objets, matériaux, conducteurs.
- Les générateurs acceptent désormais un réglage (un temps, un homophone, un thème…).
- **EMC de CM** (nouveau fichier `js/mat-emc-techno-cm-gen.js`), en 6 langues :
  - les symboles de la République (devise, hymne, drapeau, fête nationale, Marianne), avec des pièges proches (« Liberté, Égalité, Solidarité », « La Carmagnole », le 11 novembre…) ;
  - qui élit qui (président, députés, sénateurs, conseillers municipaux, maire ; qui nomme le Premier ministre) ;
  - la durée des mandats. Deux réponses qui seraient toutes les deux justes ne sont jamais proposées ensemble (« les citoyens » et « les électeurs de la commune »).
- **Technologie de CM**, en 6 langues : l’énergie qui fait fonctionner un objet, les familles de matériaux, les conducteurs et les isolants électriques (avec le piège de la mine de crayon, qui conduit le courant).
- Tests : deux tests v13.19 (EMC et technologie ; chapitres ciblés : une seule notion par chapitre, fiches, noms traduits, trimestres, affichage). Les tests v13.13 et v13.18 comptent les chapitres d’origine à part des chapitres ciblés. Le test v10.20 compte 130 fiches de sciences au lieu de 118 (les 12 chapitres ciblés de sciences et de technologie). Les chapitres ciblés de français ont aussi leur nom en allemand, en italien et en portugais (test v6.40).

## Version 13.18 — 🎒 Anglais, histoire-géo, sciences, arts et EPS de CM1 et de CM2

- **Anglais de CM** (nouveau fichier `js/mat-anglais-cm.js`) : 4 chapitres d’exercices à l’infini, avec consignes, vannes et corrections en français, espagnol, allemand, italien et portugais.
  - Les mots du quotidien : 11 thèmes (couleurs, animaux, famille, corps, école, nourriture, actions ; et au CM2, vêtements, météo, maison, adjectifs).
  - Les nombres jusqu’à 31 en CM1 et jusqu’à 100 en CM2, avec les pièges -teen et -ty ; les jours et les mois.
  - 26 phrases utiles pour se présenter, saluer et parler en classe.
  - La grammaire : be, have got, can, pluriels (y compris les irréguliers), possessifs, présent simple en CM2.
  - La carte d’anglais devient « Anglais (CM1 → bac) », traduite dans les 6 langues.
  - Une fiche de cours par chapitre (nouveau fichier `js/cours-fiches-anglais-primaire.js`) : l’essentiel, un exemple corrigé, la méthode, les pièges.
- **Histoire-géographie et sciences de CM à l’infini** (nouveau fichier `js/mat-hist-sci-cm-gen.js`), en 6 langues :
  - **Histoire** : 24 repères, d’Alésia à l’euro (CM1 jusqu’en 1815, CM2 ensuite), avec trois exercices : retrouver la date, retrouver l’événement le plus ancien, retrouver le siècle.
  - **Géographie** : les 5 grands fleuves et leurs mers, les villes sur ces fleuves, les 5 massifs, 12 capitales d’Europe.
  - **SVT** : 22 animaux (groupe et régime alimentaire), 17 aliments (familles), les 8 planètes (ordre et records).
  - **Physique** : changements d’état (avec des exemples de la vie courante), énergies renouvelables ou non.
- **Arts et EPS en CM1 et en CM2** : le programme est commun au cycle 3 (CM1, CM2, 6e), donc les chapitres du cycle 3 s’ouvrent au CM, avec leurs questions déjà traduites (nouveau fichier `js/mat-arts-eps-cm.js`). Arts : arts plastiques, écouter la musique, pratiquer la musique. EPS : savoir nager, règles, santé et sécurité, olympisme, rôles.
- Test : v13.18 (corrections des nombres et des dates recalculées, trimestres, écran de la classe CM2, langues). Le test v13.12 cherche maintenant une matière sans CM parmi le latin, l’espagnol et la philosophie, puisque les arts et l’EPS ont leurs chapitres de CM.

## Version 13.17 — ♾️ Français de CM1 et de CM2 : des exercices à l’infini

- **12 générateurs**, un par chapitre de français de CM, en plus des 15 questions écrites de chaque chapitre (nouveau fichier `js/mat-francais-cm-gen.js`) :
  - **Conjugaison** : 39 verbes (1er et 2e groupes, et être, avoir, aller, faire, dire, venir, prendre, pouvoir, vouloir, voir, partir), avec toutes les personnes. CM1 : présent, futur, imparfait, passé composé. CM2 : en plus le passé simple (3e personne), le plus-que-parfait, le conditionnel présent et l’impératif. Les pièges sont les vraies erreurs : autre personne, autre temps, « j’ai manger », « je chantait », « il parlit ».
  - **Accords** : sujet-verbe (avec des sujets pièges comme « Le chat des voisins »), accord de l’adjectif (genre et nombre) et pluriels en -al, -eau, -eu, -ou, -ail, avec les exceptions.
  - **Homophones** : CM1 a/à, et/est, son/sont, on/ont, ou/où, ces/ses ; CM2 leur/leurs, ce/se, c’est/s’est, la/là/l’a, quel/quelle/qu’elle, peu/peut/peux, sans/s’en/cent. Chaque correction rappelle l’astuce de remplacement.
  - **Classes de mots**, **sujet et verbe**, **types de phrases**, **fonctions** (COD, COI, compléments circonstanciels, attribut), **propositions** (juxtaposées, coordonnées, subordonnées).
  - **Vocabulaire et lexique** : synonymes, contraires, familles de mots, préfixes, niveaux de langue, sens propre et sens figuré.
  - **Participe passé** : avec être, avec avoir, COD placé avant, choix entre -é et -er.
- Ces exercices existent en français, en anglais et en espagnol. Chaque piège a sa vanne et chaque question son explication.
- Le bouton d’un chapitre qui a des exercices à l’infini affiche ♾️.
- Test : v13.17.

## Version 13.16 — 🖥️ Affichage : accueil plus riche, coin maths centré, « du CM1 au bac »

- **Coin maths** : l’en-tête (Prof Pi + titre) est enfin centré sur ordinateur. La mascotte gardait une marge automatique qui poussait le titre à droite.
- **Page d’accueil** : la présentation devient plus vivante, avec 4 pastilles (Du CM1 au bac, Toutes les matières, 6 langues, Corrigé pas à pas) et 6 cartes d’atouts (questions expliquées, fiches de cours, contrôles et trimestres, jeux et battles, Labo maths, sans compte).
- **Ordinateur** : à partir de 1100 px, l’accueil s’élargit (jusqu’à 1180 px), le texte grossit et les atouts passent sur 3 colonnes. **Téléphone inchangé** (une colonne).
- **Textes** : « de la 6e au bac » devient « du CM1 au bac » (accroche, programme, matières, Prof Pi, technologie CM1 → 3e, liste Plus), traduit dans les 6 langues (nouveau fichier `js/textes-primaire.js`). La carte d’anglais garde « 6e → bac » tant que l’anglais n’a pas de leçons de CM.
- Test : v13.16.

## Version 13.15 — 🏛️ Histoire, géographie et EMC de CM1 et de CM2

- Quatre chapitres de 12 questions dans la matière « Histoire-géo & EMC » (js/mat-histoire-cm.js), programme du cycle 3 :
  - CM1 — de la Préhistoire à l’Empire : Préhistoire, Lascaux, Vercingétorix et Alésia, Clovis, Charlemagne, seigneurs et paysans, Henri IV et l’édit de Nantes, Louis XIV, 14 juillet 1789, Déclaration des droits de l’homme et du citoyen, Napoléon ;
  - CM2 — de la République à l’Union européenne : abolition de l’esclavage (1848), lois Ferry, machine à vapeur, 11 novembre 1918, les poilus, appel du 18 juin 1940, Shoah, vote des femmes, Ve République, construction européenne, euro, abolition de la peine de mort ;
  - Géographie (CM1 et CM2) : fleuves et montagnes, 13 régions, mers et océan, légende et échelle, aires urbaines, trajets domicile-travail, mobilités douces, Internet, écoquartiers ;
  - EMC (CM1 et CM2) : devise et symboles de la République, laïcité, Parlement, commune et maire, droits de l’enfant, vote à 18 ans, harcèlement (3018), délégués, fraternité, règles, prudence sur Internet.
- 48 questions, chacune avec une explication complète et une vanne par piège (sobre et sans plaisanterie pour la Shoah), dans les 6 langues (allemand, italien et portugais dans js/mat-histoire-cm-trad.js).
- 4 fiches de cours (js/cours-fiches-histoire-primaire.js).
- Avec la classe CM1 ou CM2, l’histoire-géo et l’EMC apparaissent maintenant dans « Ma classe ».
- Test v13.15 ajouté ; le test v6.19 (une guerre = un chapitre « Par thème ») ne s’applique pas aux chapitres du CM, qui gardent leur frise de repères de la Préhistoire à l’Union européenne.

## Version 13.14 — 🔬 Sciences et technologie de CM1 et de CM2

- Six chapitres de 10 questions (12 pour la technologie) pour le CM1 et le CM2 (programme du cycle 3), rangés dans les matières existantes (js/mat-sciences-cm.js) :
  - SVT : le vivant (classer, chaînes alimentaires, décomposeurs, métamorphose, pollinisation, germination) ; le corps humain et la santé (digestion, cœur, respiration, muscles, hygiène, sommeil, alimentation, puberté, vaccins) ; la Terre, le ciel et l’environnement (jour et nuit, année, planètes, phases de la Lune, cycle de l’eau, séismes, volcans, tri, énergies renouvelables, saisons) ;
  - Physique-chimie : la matière (états de l’eau, changements d’état, mélanges, air, aimant, isolants, unités) ; l’énergie et l’électricité (circuit fermé, conducteurs, interrupteur, sécurité, éolienne, panneau solaire, frottements, pétrole, LED, circuit en série) ;
  - Technologie : objets techniques et programmation (besoin et fonction, levier, engrenages, boucle, algorithme, freins, schéma, piles, flottaison, « si … alors », poulie, événement « drapeau vert »).
- Les 62 questions sont traduites dans les 6 langues (anglais et espagnol dans le même fichier, allemand, italien et portugais dans js/mat-sciences-cm-trad.js), avec une explication complète et une vanne par piège.
- 6 fiches de cours (js/cours-fiches-sciences-primaire.js).
- Avec la classe CM1 ou CM2, la SVT, la physique-chimie et la technologie apparaissent maintenant dans « Ma classe ».
- Test v13.14 ajouté ; le test v13.12 vérifie l’absence d’onglet CM vide sur une matière qui n’a pas encore de chapitre de CM.

## Version 13.13 — 🎒 Le français de CM1 et de CM2

- Français de CM1 (js/mat-francais-cm1.js), programme de français du cycle 3 en vigueur en CM1 depuis la rentrée 2025 : 6 chapitres de 15 questions — les classes de mots, la phrase (sujet, verbe, compléments, types et formes), la conjugaison (présent, futur, imparfait, passé composé), les accords, les homophones (a/à, et/est, son/sont, on/ont, ou/où, ces/ses), le vocabulaire (synonymes, contraires, familles, préfixes et suffixes, sens figuré).
- Français de CM2 (js/mat-francais-cm2.js), programme en vigueur en CM2 depuis la rentrée 2026 : 6 chapitres de 15 questions — la phrase complexe (juxtaposition, coordination, subordination, liens logiques), passé simple, plus-que-parfait, conditionnel et impératif, le participe passé (avec être, avec avoir, COD placé avant), les fonctions (COD, COI, compléments circonstanciels, attribut, épithète, complément du nom), les homophones (c’est/s’est, leur/leurs, quel/qu’elle, peu/peut, la/l’a/là, ce/se), lexique et lecture (figures de style, origine des mots, expressions, types de textes).
- 180 questions, chacune avec une explication complète et une vanne par piège ; traduites en anglais et en espagnol comme les autres chapitres de français (les exemples en français restent entre « »), noms des chapitres dans les 6 langues.
- 12 fiches de cours (js/cours-fiches-francais-primaire.js).
- Avec la classe CM1 ou CM2, le français apparaît maintenant dans « Ma classe » et s’ouvre directement au bon niveau.
- Test v13.13 ajouté.

## Version 13.12 — 🎒 CM1 et CM2 : les maths du cycle 3 arrivent

- Deux nouvelles classes, avant la 6e : CM1 et CM2. On peut les choisir dans « Ma classe », dans le coin maths (onglets CM1 et CM2), dans le défi de classe du prof, le coach du jour et « prendre de l’avance ».
- Maths de CM1 (js/maths-primaire-cm1.js), programme du cycle 3 en vigueur en CM1 depuis la rentrée 2025 : 12 chapitres — nombres jusqu’à 999 999, addition et soustraction, multiplication (tables, posée, par un nombre à deux chiffres), division (quotient et reste, partages, « une boîte de plus »), calcul mental, fractions simples, décimaux (dixièmes et centièmes), problèmes en plusieurs étapes, heures et durées, mesures et périmètres, géométrie (droites, figures, cercle), tableaux et graphiques.
- Maths de CM2 (js/maths-primaire-cm2.js), programme en vigueur en CM2 depuis la rentrée 2026 : 12 chapitres — grands nombres jusqu’au milliard et arrondis, décimaux jusqu’aux millièmes, calculs avec les décimaux, division posée, fractions (d’une quantité, décimales, sommes, comparaisons), proportionnalité, durées avec les secondes, aires, conversions, angles et symétrie, premières probabilités, nombre caché, suites et motifs (initiation à la pensée algébrique).
- Comme pour le collège et le lycée : énoncés tirés au hasard à l’infini, bonne réponse calculée, explication pas à pas, pièges construits sur les erreurs classiques des élèves (retenue oubliée, décalage, reste trop grand, 100 minutes dans une heure, virgules mal alignées, périmètre et aire confondus…), avec une explication et une vanne de Plumo pour chacune, en 6 langues.
- 24 fiches de cours (js/cours-fiches-maths-primaire.js) : l’essentiel, un exemple corrigé, la méthode, les pièges.
- Une matière qui n’a pas encore de chapitre de CM n’affiche pas d’onglet CM vide ; un élève de CM qui l’ouvre arrive à son premier niveau.
- Test v13.12 ajouté.

## Version 13.11 — 🩺 Médecine, troisième lot : les hormones, le sang, les cancers et les médicaments

- Médecine clinique (js/mat-medecine-grands-3.js) : 60 questions nouvelles, en 6 langues, chacune avec une explication complète.
- Endocrinologie : +20 questions — Addison, Cushing, acromégalie, Basedow, Hashimoto, dépistage néonatal, phéochromocytome, hyperparathyroïdie, diabète insipide, analogues du GLP-1 et gliflozines, hypothalamus, glucagon, boucle fermée, ostéoporose, SOPK, prolactinome, iode radioactif, sel iodé et la première hormone (sécrétine, 1902).
- Hématologie et cancérologie : +20 questions — triade de Virchow, première chimiothérapie (1942), Farber, imatinib, trastuzumab, immunothérapie (Nobel 2018), CAR-T, greffe de moelle, curiethérapie, Doll et Hill, vaccins anticancer, drépanocytose « maladie moléculaire », thalassémie, anti-D, donneur universel, biopsie, PSA, Henrietta Lacks, Hodgkin, cancers évitables.
- Nouveau chapitre « Pharmacologie : les médicaments qui ont changé l’histoire » : aspirine, morphine, quinine, paracétamol, thalidomide, Mediator, pilule, statines, bêtabloquants, Helicobacter, ivermectine, artémisinine, AZT, génériques, phases des essais, pamplemousse, ciclosporine, héparine, warfarine, pharmacovigilance ; avec sa fiche de cours.

## Version 13.10 — 🩺 Médecine, deuxième lot : la psychiatrie, le souffle et le bloc opératoire

- Médecine clinique (js/mat-medecine-grands-2.js) : 60 questions nouvelles, en 6 langues, chacune avec une explication complète.
- Psychiatrie : +20 questions, de Pinel et Pussin, Kraepelin, Bleuler et Freud à la chlorpromazine (1952), au lithium (Cade), à l’imipramine et aux ISRS ; thérapie cognitive (Beck), DSM et CIM, électroconvulsivothérapie, autisme (Kanner), TDAH, Korsakoff, delirium tremens, syndrome malin des neuroleptiques, psychiatrie de secteur, catatonie, thérapie comportementale dialectique, effet placebo.
- Pneumologie : +20 questions — spiromètre de Hutchinson, mucoviscidose et CFTR, surfactant, pneumothorax, amiante, D-dimères, polio de Copenhague et naissance de la réanimation, légionellose, coqueluche, corticoïdes inhalés, hippocratisme digital, apnée du sommeil et PPC, corps étranger, tuberculine, VRS et nirsévimab, oxygène et BPCO, sarcoïdose, transsudat et exsudat, poumon d’acier.
- Nouveau chapitre « Chirurgie et anesthésie » : éther (Morton), chloroforme (John Snow et la reine Victoria), gants (Halsted), curare, score ASA, check-list de l’OMS, hyperthermie maligne, jeûne, cœlioscopie (Mouret), opération Lindbergh, Kocher, Billroth, cœur-poumon artificiel (Gibbon), greffe de visage, rachianesthésie (Bier), cocaïne (Koller), autoclave, lever précoce, PCA, triage de Larrey ; avec sa fiche de cours.

## Version 13.9 — 🩺 Médecine : le cœur, le cerveau, les épidémies et les grands médecins

- Médecine clinique (js/mat-medecine-grands.js) : 80 questions nouvelles, en 6 langues (français, anglais, espagnol, allemand, italien, portugais), chacune avec une explication complète.
- Cardiologie : +20 questions (nœud sinusal et ECG, tétralogie de Fallot, tako-tsubo, péricardite, rétrécissement aortique, anévrisme, NYHA, cardiomyopathie hypertrophique, DAE, pacemaker) et les grands noms du cœur : Harvey, Laennec, Withering, Forssmann, Barnard.
- Neurologie, le cerveau : +20 questions (aires de Broca et de Wernicke, thrombectomie, héminégligence, SLA, amyloïde, barrière hémato-encéphalique, neuroplasticité, hippocampe, IRM fonctionnelle, méningocoque, aura) et ses découvreurs : Charcot, Parkinson, Cajal, Sherrington, Berger, Penfield.
- Nouveau chapitre « Épidémies et pandémies » : peste, choléra et John Snow, variole et Jenner, rage et Pasteur, Koch, grippe de 1918, fièvre jaune, découverte des virus, VIH, Ebola, ARN messager, R0 et immunité collective, quarantaine, Semmelweis.
- Nouveau chapitre « Histoire de la médecine » : d’Hippocrate et Galien à Avicenne, Vésale, Paré, Claude Bernard, Lister, Röntgen, Marie Curie, Landsteiner, l’insuline, les sulfamides, les greffes, Salk, Nightingale, Dunant, Madeleine Brès, l’ADN et la médecine fondée sur les preuves.
- Une fiche de cours pour chacun des deux nouveaux chapitres (js/cours-fiches-medecine-specialites.js), utilisée aussi par « 📖 J’apprends » et le rappel de cours.

## Version 13.8 — 📖 J’apprends : la leçon avant les exercices, et plus de questions

- Nouveau parcours « 📖 J’apprends » (js/mod-apprendre.js) : quand on ouvre un chapitre jamais travaillé, l’appli propose de commencer par la leçon guidée (réglage « Leçon avant un nouveau chapitre », activé par défaut ; CONFIG_JEU.LECON_AUTO pour la valeur par défaut).
- La leçon guidée suit la fiche de cours du chapitre, en étapes courtes avec une barre de progression : l’essentiel (deux points par écran), un exemple corrigé dévoilé étape par étape, la méthode et les pièges, puis 3 questions pour vérifier qu’on a compris. 2 sur 3 : leçon validée ✅ (gardée sur l’appareil), on passe à l’entraînement ; sinon, l’appli propose de relire la leçon.
- Dans chaque correction, « 📖 Rappel de cours » donne le point de la fiche le plus proche de la question, ouvert d’office quand on s’est trompé (nouveau crochet MODULES.hooks.correction dans js/jeu.js).
- Plus de questions : histoire-géo et EMC de 1re (js/mat-histoire-1re-plus.js) — 10 questions de plus, chacune avec une explication complète, pour le cours 1H1 (Concordat, plébiscites, préfets, Austerlitz, Waterloo, Restauration…), le XIXe siècle et la IIIe République, la métropolisation et l’EMC de 1re, dans les 6 langues et dans le même ordre. Ces chapitres passent de 20 à 30 questions. L’italien et le portugais, chargés à la demande, reçoivent leur part à leur arrivée.
- Et aussi (js/mat-svt-1re-plus.js) : SVT de spécialité de 1re — mutations de l’ADN, expression du génome, système immunitaire — et repères de physique-chimie de 1re (moles, énergies, ondes, puissance, liaisons, concentration), 10 questions de plus chacun, dans les 6 langues. Les calculs des nouvelles questions de physique sont vérifiés par le test.
- Les nouvelles questions du XIXe siècle sont aussi rangées dans le thème « Le XIXe siècle et la IIIe République ».
- Français de 1re (js/mat-francais-1re-plus.js) : 10 questions de plus en grammaire du bac, figures de style et parcours du programme, en français, anglais et espagnol, toujours avec une explication complète.
- Les questions de physique ajoutées sont rangées dans les thèmes de physique (chimie, énergie, ondes) ; les vannes allemandes ont été revues pour passer le juge.

## Version 13.7 — 📊 SES : des calculs dans tous les chapitres

- Les 21 chapitres de SES qui n’avaient que leur banque écrite ont maintenant des exercices générés à l’infini, en 6 langues, avec 4 choix et des erreurs expliquées.
- Deux nouvelles séries de 10 types : sociologie et science politique (taux d’abstention et de participation, part des suffrages exprimés, marge d’erreur et intervalle de confiance d’un sondage, effectifs et proportions, variations en points, taux de plainte) ; environnement (émissions par habitant, taxe carbone, quotas à acheter, objectif de réduction, intensité carbone, part des renouvelables, empreinte carbone, coût de dépollution, indice base 100).
- Les autres chapitres reprennent la série de leur thème (marché, financement, croissance, commerce, chômage, mobilité) ; « Cours de SES » mélange toutes les séries.

## Version 13.6 — 🌍 Plus aucun générateur en français seulement

- Les quatre derniers générateurs qui ne parlaient que français parlent maintenant anglais, espagnol, allemand, italien et portugais (js/mat-gens-traduits.js) : verbes irréguliers anglais (sens du verbe dans la langue de l’élève), écriture binaire en NSI, indicateurs de santé ST2S (incidence, prévalence, mortalité, taux d’évolution) et physique-chimie pour la santé (dilution, masse de soluté, dose par kilo, pH).
- En français, chaque chapitre garde exactement son générateur d’origine. Ces quatre chapitres s’affichent désormais dans les autres langues.
- Le test vérifie la langue de chaque question (aucun mot français), les choix distincts, les vannes acceptées par le juge, la virgule décimale et les conversions binaires.

## Version 13.5 — 📐 Problèmes du second degré (1re)

- Nouveau chapitre généré « Problèmes du second degré » (js/maths-1re-problemes.js) pour l’exercice « problème, aucune indication » des évaluations de 1re. 10 types : aire maximale d’un enclos (clôturé entièrement ou contre un mur), bénéfice (où il est maximal, combien il vaut, quand il est positif), hauteur d’une balle (instant du maximum, retour au sol), entiers consécutifs, dimensions d’un rectangle, deux nombres de somme et de produit donnés.
- Chaque correction donne la mise en équation (inconnue, fonction ou équation, sommet ou Δ, retour au problème). Deux nouvelles erreurs expliquées : confondre l’endroit et la valeur du maximum, et garder une solution qui n’a pas de sens.
- 6 langues, fiche de cours avec un exemple rédigé, rangé au 1er trimestre de 1re. Le test recalcule chaque réponse à partir de l’énoncé.

## Version 13.4 — ⚡ Contrôle surprise

- Nouveau mode « ⚡ Contrôle surprise » (js/mod-surprise.js), dans les matières et dans le coin maths : sans prévenir, comme en classe. L’appli choisit elle-même 2 à 4 chapitres déjà travaillés, maths et autres matières mélangées, en tirant plus souvent ceux où l’on se trompe le plus. Elle pose 10 questions en 12 minutes, notées sur 20.
- Les chapitres ne sont dévoilés qu’à la fin, avec le score de chacun (🔴 à revoir, ✅ acquis). Les réponses comptent dans la progression et dans le carnet d’erreurs.
- La carte affiche la dernière note et la moyenne (30 dernières notes gardées sur l’appareil). Un jour sur trois environ, jamais le lendemain d’un contrôle surprise, l’accueil annonce « ⚡ Contrôle surprise ! Sortez une feuille… ».
- Sans chapitre travaillé, le contrôle prend des chapitres de la classe au hasard. 6 langues, rien n’est envoyé.

## Version 13.3 — 🏛️ Cours de 1re « Révolution et nation » et 📐 tableaux de signes du second degré

- Histoire : nouveau chapitre « Cours de 1re (1H1) : la Révolution française et l’Empire, une nouvelle conception de la nation » (js/mat-histoire-1re-h1.js), 20 questions tirées d’un vrai cours et de son sujet blanc, en français, anglais, espagnol, allemand, italien et portugais. Les pièges relevés dans le cahier ont leur question (exécution de Louis XVI le 21 janvier 1793, 17 juin / 20 juin / 9 juillet 1789, Olympe de Gouges, « la patrie en danger » proclamée par l’Assemblée législative).
- Fiche de cours 1H1 avec le plan du devoir semi-complet (introduction, partie rédigée, plan détaillé, conclusion) et la gestion des 55 minutes ; le chapitre est aussi rangé dans le thème « La Révolution française et l’Empire ».
- Maths de 1re : nouveau chapitre généré « Forme factorisée, signe d’un produit ou d’un quotient » (10 types : forme a(x − x₁)(x − x₂) et a(x − x₀)², valeur interdite, signe d’une fonction affine, inéquations quotient strictes et larges, produits trinôme × facteur affine et de deux facteurs affines), 6 langues, cinq nouvelles erreurs expliquées, une fiche de cours, rangé au 1er trimestre. Le test recalcule chaque ensemble de solutions point par point.

## Version 13.2 — 🚀 Objectif NASA et calculs d’astrophysicien en allemand, italien et portugais

- Suite de l'audit de la v13.0 : 7 chapitres restaient en français en allemand, italien et portugais, faute de générateur dans ces langues.
- `js/nasa.js` : les calculs de fusées, orbites, communications, unités et survie parlent maintenant 6 langues (T(langue, fr, en, es, de, it, pt), anglais en secours) ; virgule décimale en de/it/pt, grands nombres au format de chaque pays.
- `js/mat-sup.js` : calculs d'astrophysicien (temps de lumière, années-lumière, Wien, Kepler, Hubble, parallaxe) et débit cardiaque (médecine) en 6 langues.
- Test v13.2 : les 7 chapitres en allemand, italien et portugais — proposés dans la langue, questions dans la langue, sans reste de français, virgule décimale, 4 choix.

## Version 13.1 — 🌍 Calculs générés visibles dans toutes les langues

- Correction relevée par l'audit de la v13.0 : dans une autre langue que le français, un chapitre n'était proposé dans cette langue que si **toute** sa banque écrite était traduite. Sinon il restait entièrement en français (avec le drapeau 🇫🇷), même quand ses calculs générés parlaient déjà la langue.
- `js/matieres.js` : un chapitre dont le générateur connaît la langue est maintenant proposé dans cette langue ; il ne sert alors que ses questions générées (la banque française n'est pas mélangée). Dans les contrôles par trimestre, une tranche de banque non traduite est remplacée par le générateur traduit.
- Effet immédiat : les 16 chapitres de l'enseignement scientifique passent en anglais, espagnol, allemand, italien et portugais (80 couples chapitre/langue). Les noms de chapitres étaient déjà traduits.
- Rien ne change pour un chapitre sans générateur traduit : banque non traduite → tout le chapitre reste en français, avec le drapeau.
- Test v13.1 : enseignement scientifique dans les 5 langues (proposé, nom traduit, série sans question française), français/homophones toujours en français en allemand, contrôles par trimestre. Le test échoue sur l'ancienne règle.

## Version 13.0 — 🧪 Médecine, suite : calculs générés

- Passage en 13.0 plutôt qu'en 12.100 : le code de version Android vaut a × 10000 + b × 100 + c, et 12.100.0 aurait donné le même code que 13.0.0.
- Nouveau fichier `js/mat-med-suite-calculs.js` : 10 types de calculs pour 6 chapitres de médecine qui n'en avaient pas.
  - Hématologie et cancérologie : g/dL → g/L, réticulocytes absolus, VGM, TCMH, neutrophiles et lymphocytes absolus, survie à 5 ans, hématocrite ≈ 3 × Hb, taux de réponse, saturation de la transferrine.
  - Infectiologie : croissance bactérienne, nombre de divisions, R0 par génération, seuil d'immunité collective, incidence pour 100 000, létalité, couverture vaccinale, demi-vie d'un antibiotique, prévalence, taux d'attaque.
  - Gériatrie, douleur et soins palliatifs : test cognitif sur 30, vitesse de marche, protéines et eau par kg, chutes, révision d'ordonnance, autonomie, années de vie restantes, part des 75 ans et plus, baisse de la douleur.
  - Lecture critique d'article : risque relatif, réduction relative et absolue du risque, NNT, odds ratio, perdus de vue, risque d'un groupe, NNH, différence de moyennes, effectif à inclure.
  - Raisonnement diagnostique : sensibilité, spécificité, VPP, VPN, rapports de vraisemblance, prévalence, faux positifs attendus, exactitude, probabilité après test.
  - Interpréter la biologie : trou anionique, osmolalité calculée, calcémie corrigée, créatinine en mg/L, LDL de Friedewald, clairance, rapport albumine/créatinine, dilution, µmol/L → mmol/L, dépassement de la normale.
- Valeurs fictives pour s'entraîner aux calculs ; les formules sont écrites dans l'énoncé.
- Corrections calculées, erreurs classiques vannées, toujours 4 choix, 6 langues. Les banques écrites à la main restent.
- Test v13.0 : couples matière/chapitre, corrections recalculées (NNT, sensibilité, trou anionique, croissance bactérienne, hémoglobine), langues.

## Version 12.99 — 🩺 Géologue, fin, et médecine : calculs générés

- Nouveau fichier `js/mat-geo-med-calculs.js` : 10 types de calculs pour 6 chapitres qui n'en avaient pas.
  - Sols, altération et érosion (géologue) : perte de sol, mm perdus par an, formation du sol, ruissellement, matière organique, texture, infiltration, haies, transport des fleuves, masse volumique apparente.
  - Géologie de la France (géologue) : échelle de carte, altitudes, âges des chaînes, terrains sédimentaires, température d'un forage, carrière, érosion des montagnes, pente des rivières, galets, calcaire.
  - Cardiologie (médecine) : débit cardiaque, fréquence maximale théorique, pression artérielle moyenne et pulsée, fréquence sur l'ECG et par l'intervalle RR, fraction d'éjection, index cardiaque, durée du QRS, zone d'entraînement.
  - Pneumologie (médecine) : ventilation minute et alvéolaire, rapport VEMS/CVF, FiO2 sous lunettes, autonomie d'une bouteille, paquets-années, % de la valeur prédite, variation du débit de pointe, kPa → mmHg, ventilation protectrice.
  - Endocrinologie (médecine) : IMC, glycémie en g/L et mmol/L, rapport tour de taille/taille, perte de poids, surface corporelle, kcal d'un repas, iode, cholestérol, calcémie.
  - Urgences et réanimation (médecine) : score de Glasgow, formule de Parkland, règle des 9, index de choc, débit d'un remplissage, cycles et rythme des compressions, bilan entrées/sorties, diurèse, temps de trajet.
- Valeurs fictives pour s'entraîner aux calculs ; les formules utilisées sont écrites dans l'énoncé.
- Corrections calculées, erreurs classiques vannées, toujours 4 choix, 6 langues. Les banques écrites à la main restent.
- Test v12.99 : couples matière/chapitre, corrections recalculées (fréquence maximale, Glasgow, IMC, intervalle RR, texture), langues.

## Version 12.98 — 🌌 Astronomie, fin, et géologue : calculs générés

- Nouveau fichier `js/mat-astro-cosmo-calculs.js` : 10 types de calculs pour 6 chapitres qui n'en avaient pas.
  - Galaxies et matière noire : loi de Hubble, matière ordinaire et noire, comptage de galaxies, rencontre avec Andromède, amas, taille angulaire, trou noir central, luminosité.
  - Cosmologie : âge ≈ 978 ÷ H0, décalage vers le rouge, v ≈ c × z, facteur d'échelle, température du fond diffus, budget de l'Univers, loi de Wien en mm, hélium primordial.
  - Exoplanètes : profondeur d'un transit, rapport des rayons, zone habitable, Kepler avec la masse de l'étoile, masses de Jupiter, masse volumique, message aller-retour, température d'équilibre, vitesse radiale.
  - Objets compacts : rayon de Schwarzschild, étoile à neutrons, pulsars, ondes gravitationnelles, énergie rayonnée, déformation d'un interféromètre, fusion de trous noirs, limite de Chandrasekhar, accrétion.
  - Histoire de la Terre (géologue) : journée de 24 h, durée des périodes, carbone 14, crises biologiques, âge d'un fossile, Ga et Ma, oxygène, calendrier d'un an.
  - Paléoclimats (géologue) : cycles de Milankovitch, CO₂, remontée de la mer, carottes de glace, pollens, rythme du réchauffement, âge des sédiments.
- Le chapitre « métiers du spatial » est déplacé par `nasa.js` dans sa propre matière : il n'est pas concerné.
- Corrections calculées, erreurs classiques vannées, unités traduites, toujours 4 choix, 6 langues. Les banques écrites à la main restent.
- Test v12.98 : couples matière/chapitre (astro et géologue), corrections recalculées (Hubble, Schwarzschild, fusion de trous noirs, carbone 14, pollens), langues.

## Version 12.97 — 🔭 Astronomie : calculs générés, unités traduites en SI

- Nouveau fichier `js/mat-astro-calculs.js` : 10 types de calculs pour 6 chapitres d'astronomie qui n'en avaient pas.
  - Système solaire : UA, temps de lumière, poids sur un autre astre, troisième loi de Kepler, durée d'un voyage, maquette, Kelvin, masse volumique d'une planète.
  - Lumière et spectroscopie : longueur d'onde et fréquence, loi de Wien, énergie d'un photon, effet Doppler, magnitudes, inverse du carré, raie Hα.
  - Gravitation et Kepler : poids, effet de la distance et des masses, vitesse orbitale, demi-grand axe, chute libre, g en altitude, vitesse de libération, poids sur la Lune.
  - Vie et mort des étoiles : durée de vie, luminosité, fusion, E = mc², perte de masse du Soleil, lois en R² et T⁴, séquence principale, nébuleuse.
  - Étoiles, galaxies et Univers : années-lumière, parallaxe, parsecs, tours galactiques, calendrier cosmique, voyage vers Proxima, densité d'étoiles.
  - Télescopes et missions : grossissement, pouvoir collecteur, pouvoir séparateur, rapport f/D, surface d'un miroir, temps des signaux, orbites, volume de données, mégapixels.
- Correction des v12.94 et v12.95 : dans 7 chapitres de SI, des réponses gardaient des unités françaises dans les autres langues (« tr/min », « ko », « Mo », « octets »). Elles sont maintenant traduites (rpm, U/min, giri/min, kB, MB, bytes…), comme dans les autres fichiers de calculs.
- Tests v12.97 : couples matière/chapitre et corrections recalculées pour l'astronomie ; unités traduites dans 12 chapitres de SI et 2 d'astronomie, le français gardant ses unités.

## Version 12.96 — 🪨 Géologue : calculs générés

- Nouveau fichier `js/mat-geologue-calculs.js` : 10 types de calculs pour 6 chapitres du parcours géologue qui n'en avaient pas.
  - Roches : masse volumique, porosité, durée de sédimentation, demi-vies et âge, composition d'un granite, gradient géothermique, échelle de carte, pente.
  - Risques naturels : magnitude et amplitude, énergie des séismes, distance au foyer (écart P–S), vitesse et arrivée d'un tsunami, période de retour, débit de crue, volume de pluie, population exposée, coulée de lave.
  - Ressources : durée des réserves, teneur d'un minerai, récupération, géothermie, barils, volume d'une nappe, recyclage, pouvoir calorifique, CO₂, consommation par habitant.
  - Océans : pression, salinité, temps de résidence, sonar, marnage, courants, thermocline, niveau marin, volume, masse d'eau de mer.
  - Tectonique des plaques : expansion, âge du plancher, vitesse des plaques, plan de subduction, point chaud, surrection, épaisseur de la lithosphère, isostasie, inversions magnétiques, glissement d'une faille.
  - Glaciers : recul, glace et eau, contribution à la mer, vitesse, bilan de masse, amincissement, perte de surface, carottes, blocs erratiques, albédo.
- Les ordres de grandeur utilisés (8 km par seconde d'écart P–S, 360 Gt pour 1 mm de mer, racine ≈ 4,5 × altitude…) sont annoncés dans l'énoncé.
- Corrections calculées, erreurs classiques vannées, toujours 4 choix, 6 langues. Les banques écrites à la main restent.
- Test v12.96 : couples matière/chapitre, corrections recalculées (demi-vies, magnitudes, géotherme, expansion, pression), langues.

## Version 12.95 — 💻 Sciences de l’ingénieur, fin : calculs générés

- Nouveau fichier `js/mat-si-fin-calculs.js` : 10 types de calculs pour 6 chapitres qui n'en avaient pas.
  - Information numérique : binaire ↔ décimal, hexadécimal, plus grand entier sur n bits, quantum et valeur d'un CAN, taille d'image, durée de transfert, nombre de bits, modulo.
  - Réseaux : machines d'un réseau /n, volume transféré, ping, paquets, propagation en fibre, bits d'une trame, débit réel, messages d'un objet connecté.
  - Mesure : résolution, incertitude relative, km/h → m/s, capteur linéaire, pont diviseur, Shannon, boucle 4–20 mA.
  - Chaînes de puissance et d'information : puissance utile, énergie, vitesse d'un tapis, engrenages, CAN, MLI, résistance de LED, durée d'exécution.
  - Sciences physiques : longueur d'onde, fréquence, constante RC, énergie d'un condensateur, flux et résistance thermiques, énergie cinétique, travail, puissance, décibels.
  - Données et IA embarquée : moyenne glissante, taille d'image, couleurs, exactitude, rappel, précision, seuillage, normalisation, neurone, partage entraînement/test.
- Corrections calculées, erreurs classiques vannées, toujours 4 choix, 6 langues. Les banques écrites à la main restent.
- Test v12.95 : couples matière/chapitre, corrections recalculées (binaire, hexadécimal, IPv4, modulo, fréquence), langues.

## Version 12.94 — ⚙️ Sciences de l’ingénieur, suite : calculs générés

- Nouveau fichier `js/mat-si-suite-calculs.js` : 10 types de calculs pour 6 chapitres qui n'en avaient pas.
  - Statique (1re) : moments, levier, poids, résultantes, réactions d'appui, pression, couple de serrage, frottement.
  - Résistance des matériaux : contrainte, section, allongement, loi de Hooke, coefficient de sécurité, section minimale, module d'Young, cisaillement.
  - Systèmes asservis : erreur statique, gain, boucle fermée, temps de réponse à 5 %, dépassement, constante de temps, échantillonnage.
  - Stockage et conversion : Wh d'une batterie, autonomie, rendement, pertes, solaire, éolien, supercondensateur, stockage gravitaire, rendement global.
  - Actionneurs : puissance mécanique, rad/s, réducteur, vérin, moteur pas à pas, vis-écrou, courant absorbé.
  - Robotique : odométrie, codeur, ultrasons, freinage, correcteur P, distance de réaction, rotation sur place, autonomie.
- Corrections calculées, erreurs classiques vannées, toujours 4 choix, 6 langues. Les banques écrites à la main restent.
- Test v12.94 : couples matière/chapitre, corrections recalculées, langues.

## Version 12.93 — 🔭 Physique-chimie, suite : calculs générés

- Nouveau fichier `js/mat-pc-suite-calculs.js` : 10 types de calculs pour 6 chapitres qui n'en avaient pas encore.
  - 6e : premiers algorithmes (boucles, variables, polygones, compteurs, capteur avec « strictement supérieur », pixels, octets, bits) et familles de matériaux (recyclage, tri, dilatation, masse volumique, volume d'un pavé).
  - Univers et éléments chimiques : distances en lumière, années-lumière, neutrons, électrons d'un ion, masse d'un noyau, tailles atome/noyau.
  - 1re, structure des entités : électrons de valence, liaisons et doublets, électronégativité, extraction, solubilité, géométrie.
  - Méthode : moyenne, écart relatif, quotient |mesure − référence| ÷ u, chiffres significatifs, arrondi, notation scientifique, type A, Python.
  - Bac : barèmes fictifs pour s'entraîner (note sur 20, coefficients, minutes par exercice, moyenne pondérée, QCM).
- Corrections calculées, erreurs classiques vannées, toujours 4 choix, 6 langues. Les banques écrites à la main restent.
- Test v12.93 : couples matière/chapitre, corrections recalculées, langues.

## Version 12.92 — ⚗️ Physique-chimie : calculs générés

- Nouveau fichier `js/mat-pc-chimie-calculs.js` : 10 types de calculs pour 6 chapitres qui n'en avaient pas.
  - Collège : la matière (masse volumique, concentration, dilution, solubilité, pourcentage en masse) et électricité (loi d'Ohm, puissance, kWh, lois des circuits, fréquence, coût).
  - Seconde : transformations (moles, masse molaire, réactif limitant, avancement maximal, fusion, fission, énergie thermique).
  - Première : chimie organique (alcanes, combustion, rendement, pourcentage de carbone).
  - Terminale : équilibres, pH et piles (quotient de réaction, taux d'avancement, pH, pKa, tampon, électrolyse, mAh) et stratégies de synthèse (rendement, degré de polymérisation, économie d'atomes, pureté, sélectivité, rendement global).
- Corrections calculées, erreurs classiques vannées (inversion, unité mal convertie, oubli d'un facteur), toujours 4 choix, 6 langues. Les banques écrites à la main restent.
- Test v12.92 : couples matière/chapitre, corrections recalculées sur plusieurs types, langues.

## Version 12.91 — 💉 Calculs de doses et de débits : 10 types de calculs pour 6 chapitres

- Pharmacologie (infirmier) : dose en mg/kg, volume à prélever, nombre de comprimés, concentration, g → mg, mg → µg, solution en %, dose sur 24 h, seringue électrique, unités internationales.
- Soins (infirmier) : débit en mL/h et en gouttes par minute, durée et heure de fin d’une perfusion, IMC, diurèse en mL/kg/h, bilan entrées-sorties, glycémie en mmol/L, pression artérielle moyenne, besoins hydriques.
- Urgences (infirmier) : score de Glasgow, fréquences cardiaque et respiratoire, réanimation 30:2, rythme des compressions, règle des 9, formule de remplissage des brûlés, autonomie d’une bouteille d’oxygène, indice de choc, débit d’un remplissage.
- Pharmacocinétique (médecine) : concentration après des demi-vies, élimination, volume de distribution, clairance, ke, dose de charge, biodisponibilité (dose et AUC), débit d’entretien, plateau.
- Néphrologie : Cockcroft, créatinine en µmol/L, débit urinaire, seuil d’oligurie, DFG en %, osmolarité, volume filtré par jour, protéinurie, hémodialyse, potassium apporté.
- Mère-enfant : dose pédiatrique par prise, poids estimé, règle de Holliday, semaines avant le terme, biberons, prise de poids, score d’Apgar, contractions, âge de la grossesse, rythme cardiaque fœtal.
- Exercices de calcul aux valeurs fictives, sans nom de médicament : ils entraînent au raisonnement et ne remplacent ni une prescription ni un protocole. Toujours 4 choix, 6 langues. Les banques existantes restent.

## Version 12.90 — 🧮 Niveau mathématicien (2/2) : 10 types de calculs pour 5 chapitres

- Dérivation : dérivée de axⁿ, d’un polynôme, de 1/x, de √x, d’un carré (composée), tangente à y = x² (pente et ordonnée à l’origine), point où f′ s’annule, vitesse, approximation affine.
- Exponentielle et logarithme : ln(eᵏ), équation ln x = k, ln a + ln b, n ln a, ln a − ln b, dérivée de e^(ax), demi-vie, temps de doublement, log₁₀, eᵃ × eᵇ.
- Trigonométrie : valeurs exactes de cos et sin, degrés ↔ radians, sin² x, cos 2x, période de sin(kx), longueur d’arc, tan x, aire d’un secteur.
- Analyse : intégrales de ax, x², d’une constante et d’une fonction affine, valeur moyenne, limites (fraction rationnelle, (x² − a²)/(x − a), sin(kx)/x), dichotomie, point d’inflexion.
- Probabilités : dé, somme de deux dés, espérance et variance d’une binomiale, pièces, événements indépendants, réunion, probabilité conditionnelle, « au moins un 6 », espérance d’un jeu.
- Les réponses en fraction (1/4, √3/2, π/3…) reçoivent des erreurs plausibles, jamais des « 10/2 ». Toujours 4 choix, 6 langues. Les banques existantes restent.

## Version 12.89 — 🧮 Niveau mathématicien (1/2) : 10 types de calculs pour 6 chapitres

- Raisonnement et arithmétique : table de vérité, sous-ensembles, somme 1 + … + n, somme des impairs, reste euclidien, PGCD, PPCM, nombre de diviseurs, écriture en base 2, entiers d’un intervalle.
- Inégalités : |x − a| ≤ b, minimum de x + k/x, inéquations (y compris en divisant par un négatif), Bernoulli, inégalité triangulaire, encadrements de x + y, x − y et x², moyennes arithmétique et géométrique.
- Polynômes : valeur P(a), somme et produit des racines, discriminant, reste par (x − a), degré d’un produit, coefficient binomial, racine double, sommet, nombre de racines réelles.
- Géométrie analytique : distance, milieu, coefficient directeur, produit scalaire, norme, aire par le déterminant, vecteurs orthogonaux, ordonnée à l’origine, rayon d’un cercle, cosinus d’un angle.
- Dénombrement : factorielles, combinaisons, arrangements, codes avec répétition, anagrammes, poignées de main, chemins sur une grille, formule de Pascal, inclusion-exclusion, diagonales.
- Suites et récurrence : termes arithmétiques et géométriques, sommes, récurrence u(n+1) = 2u(n) + 1, série géométrique, point fixe, rang, Fibonacci, croissance en pourcentage.
- Une réponse égale à 0 reçoit aussi 3 erreurs distinctes. Toujours 4 choix, 6 langues. Les banques existantes restent.

## Version 12.88 — ❓ Mode d’emploi du Labo maths et 🔭 fin de l’astrophysicien

- Labo maths : chaque onglet (Grapheur, Géométrie, 3D, Programmes, GeoGebra) affiche en haut un « ❓ Mode d’emploi » : à quoi sert l’onglet, ce qu’il faut faire étape par étape, et des défis « 🎯 Essaie ceci ». Pour le Grapheur, le bouton « Préparer » tape la fonction et la trace ; pour la Géométrie, il choisit le bon outil.
- Le mode d’emploi s’ouvre la première fois qu’on visite un onglet, puis reste replié (un clic le rouvre). 6 langues, hors ligne, sans compte.
- Astrophysicien : 10 types de calculs pour les 4 derniers chapitres — astroparticules (eV, GeV, flux, neutrinos, demi-vies, annihilation, muons), astrobiologie (Drake, température d’équilibre, bactéries, messages, Proxima, O₂), lancement et rentrée (énergie, g, rotation terrestre, bouclier, traînée, pression dynamique, charge utile), vols habités (oxygène, eau recyclée, doses, gravité artificielle, délai Terre–Lune).
- Toujours 4 choix, corrections recalculées, erreurs vannées gentiment, 6 langues. Les banques existantes restent.

## Version 12.87 — 🌋🔭 Géophysicien et astrophysicien, suite : 10 types de calculs pour 6 chapitres de plus

- Volcans et planètes : indice VEI, volume d’une coulée, vitesse de lave, masse de magma, gravité d’une planète, poids sur la Lune, délai d’une nuée ardente, temps-lumière, volume d’un cône, masse volumique d’une planète.
- L’eau sur Terre : débit d’une rivière, pluie sur un bassin versant, temps de résidence, bilan hydrique, coefficient de ruissellement, porosité, loi de Darcy, consommation d’une ville, crue, évaporation.
- Ondes gravitationnelles : écart entre détecteurs, déformation d’un bras, amplitude en 1/d, volume sondé, masse rayonnée, fréquence, période, longueur d’onde, énergie, taux de détections.
- Soleil et météo de l’espace : temps-lumière, vent solaire, éjection de masse coronale, rotation, flux selon la distance, cycles, loi de Wien, loi en T⁴, perte de masse, taille des taches.
- Galaxies et quasars : tours du Soleil autour de la Galaxie, parsecs, magnitudes, distance d’un quasar, luminosités, nombre d’étoiles, rencontre avec Andromède, taille angulaire, densité d’un amas, rapport d’Eddington.
- Grandes missions spatiales : délai des signaux, distance d’une sonde, transmission des données, panneaux solaires, générateur à radio-isotopes, durée d’un voyage, temps-lumière, ergols, volume d’images, coût annuel.
- Toujours 4 choix, corrections recalculées, erreurs vannées gentiment, 6 langues. Les banques existantes restent.

## Version 12.86 — 🔭 Niveau astrophysicien : 10 types de calculs pour 6 chapitres

- Relativité : facteur de Lorentz, dilatation des durées, contraction des longueurs, E = mc², durée d’un voyage, décalage des horloges GPS, composition des vitesses, énergie cinétique relativiste, muons, temps à bord et sur Terre.
- Trous noirs et étoiles à neutrons : rayon de Schwarzschild, proportionnalité à la masse, Sgr A*, température de Hawking, luminosité d’Eddington, limite de Chandrasekhar, période d’un pulsar, vitesse à l’équateur, compacité, énergie d’accrétion.
- Exoplanètes : profondeur d’un transit et rapport des rayons, troisième loi de Kepler dans les deux sens, flux reçu, zone habitable, vitesse radiale, température d’équilibre, masse volumique relative, nombre de transits.
- Cosmologie : loi de Hubble dans les deux sens, décalage z, vitesse c z, temps de Hubble, facteur d’échelle, température du fond diffus, Ω total, loi de Wien, part de matière noire.
- Propulsion : Tsiolkovski, poussée, impulsion spécifique, rapport poussée sur poids, accélération, ergols brûlés, rapport de masse, durée de combustion, étages, consommation.
- Mécanique orbitale : vitesse et période quand le rayon change, vitesse de libération, période d’une orbite, transfert de Hohmann, demi-grand axe, excentricité, orbites par jour, altitude, délai radio vers Mars.
- Toujours 4 choix, corrections recalculées, erreurs vannées gentiment, 6 langues. Les banques existantes restent.

## Version 12.85 — 🌋 Niveau géophysicien : 10 types de calculs pour 6 chapitres

- Sismologie et intérieur de la Terre : distance du foyer par l’écart P–S, temps de trajet, énergie (× 32) et amplitude (× 10) selon la magnitude, pression lithostatique, vitesse d’une onde, distance au centre, volume d’un noyau, masse volumique, racine des montagnes.
- Géodynamique : vitesse GPS des plaques, âge du plancher océanique, déplacement en millions d’années, inversions magnétiques, g en 1/r², subduction, points chauds, inclinaison magnétique, vitesse d’une faille, glissement accumulé.
- Climat : hausse du CO₂, forçage radiatif, sensibilité climatique, loi en T⁴, albédo, niveau de la mer, kelvins, fonte des glaciers, émissions par habitant, variation de température.
- Géodésie : distance GPS, longueur d’un parallèle, degrés de latitude, méthode d’Ératosthène, rayon et vitesse d’une orbite, erreur d’horloge, pente, échelle d’une carte, rebond postglaciaire.
- Géothermie : gradient, profondeur d’une température, flux de chaleur, puissance thermique, énergie en GWh, COP d’une pompe à chaleur, flux total, rendement, coût d’un forage, rendement de Carnot.
- Météorologie : adiabatiques sèche et humide, pression et altitude, km/h → m/s, nœuds, humidité relative, volume de pluie, base des nuages, °C → °F, distance d’un orage.
- Toujours 4 choix, corrections recalculées, erreurs vannées gentiment, 6 langues. Les banques existantes restent.

## Version 12.84 — 🏦 Banque, finance et assurance : 10 types de calculs pour 6 chapitres

- Calculs financiers : intérêts simples et composés, actualisation, taux mensuel, rendement total d’une action, règle de 72, taux réel, variation d’un indice, hausse puis baisse, hausse nécessaire après une baisse.
- Crédit : mensualité, coût total, taux d’endettement, mensualité maximale à 35 %, intérêts du mois, assurance emprunteur, prêt in fine, apport, frais d’acquisition, amortissements constants.
- Épargne et marchés : livret, montant investi, prix de revient unitaire, plus-value, rendement du dividende, PER, coupon, capitalisation, baisse d’un portefeuille, répartition.
- Monnaie : inflation et prix, pouvoir d’achat, multiplicateur, création monétaire, change dans les deux sens, taux d’inflation, croissance réelle, M × V, taux directeur et marge.
- Assurance : prime pure, franchise, sinistres sur primes, bonus-malus, assurance-vie, prime commerciale, mutualisation, règle proportionnelle, ratio combiné.
- Finance d’entreprise : résultat, taux de marge, seuil de rentabilité, rentabilité des capitaux propres, BFR, amortissement linéaire, gearing, VAN, délai de récupération, marge d’EBE.
- Toujours 4 choix, corrections recalculées, erreurs vannées gentiment, 6 langues. Calculs pédagogiques, sans conseil financier. Les banques existantes restent.

## Version 12.83 — 🔧 Technologie du collège : 10 types de calculs pour 5 chapitres

- Numérique : bits et octets, ko → octets, photos sur une clé USB, nombre de pixels, poids d’une image couleur, durée d’un téléchargement, Mbit/s → Mo/s, binaire → décimal, valeurs codables sur n bits, place occupée sur un disque.
- Chaîne d’énergie et transmissions : P = U × I, énergie en Wh, coût en euros, rendement, vitesse d’une roue dentée, rapport de transmission, vitesse d’un robot, autonomie d’une batterie, consommation en veille, masse d’une pièce.
- Chaîne d’information et réseaux : nombre de mesures d’un capteur, fréquence de mesure, stockage des données, adresses libres d’un réseau /24, ping, durée d’un envoi, bits nécessaires, décimal → binaire, données d’une vidéo, taux de perte.
- Programmation : boucles (avancer, attendre, boucles imbriquées), angle d’un polygone, variables (score, x), condition sur un seuil, nombres pairs, taux de tests réussis, distance d’un robot.
- Développement durable : CO₂ d’un trajet, consommation annuelle, économie d’une LED, masse recyclable, coût total sur plusieurs années, durée de vie, fuite d’eau, échelle d’un plan, papier jeté, panneau solaire.
- Toujours 4 choix, corrections recalculées, erreurs vannées gentiment, 6 langues. Les banques existantes restent.

## Version 12.82 — ⚙️ Sciences de l’ingénieur : 10 types de calculs pour 4 chapitres

- Énergie et puissance : rendement, puissance utile, pertes, rendement d’une chaîne, énergie en kWh, Wh → J, coût de l’énergie, puissance mécanique (C × ω), puissance d’une force (F × v), tr/min → rad/s.
- Électricité : loi d’Ohm (U et I), puissance U × I, résistances en série et en parallèle, effet Joule (R I²), pont diviseur, résistance de protection d’une LED, autonomie et énergie d’une batterie.
- Cinématique et transmissions : vitesse moyenne, km/h → m/s, rapport d’engrenage, vitesse de sortie d’un réducteur, couple de sortie, vitesse d’une roue (R ω), poulies, système vis-écrou, accélération, tr/min → rad/s.
- Statique et dynamique : moment d’une force, levier à l’équilibre, poids, F = m a, pression, contrainte, coefficient de sécurité, énergies cinétique et potentielle, travail.
- Toujours 4 choix, corrections recalculées, erreurs vannées gentiment, 6 langues. Les banques existantes restent.

## Version 12.81 — 💻 NSI : 10 types de calculs pour 6 chapitres

- Représentation des données : binaire ↔ décimal, hexadécimal ↔ décimal, binaire → hexadécimal, valeurs codables sur n bits, plus grand entier, complément à 2 (écrire −x, lire un octet négatif), codes ASCII.
- Architecture : bits et octets, Kio (1024) et ko (1000), taille d’une image RVB, table de vérité, période d’horloge, bus d’adresses, durée de transfert (Mo et Mbit/s), durée d’un programme, instructions par seconde.
- Algorithmique : dichotomie, recherche séquentielle, tri par sélection, complexité linéaire et quadratique, tours de boucle (range), boucles imbriquées, somme, rendu de monnaie glouton, tri fusion (n log₂ n).
- Arbres : nœuds au plus, hauteur minimale, feuilles, arêtes, arbres binaires de recherche (parfait, filiforme), arbre strict, niveaux, taille et hauteur à partir des sous-arbres.
- Graphes : graphe complet, somme des degrés, orienté, matrice d’adjacence, arbre, plus court chemin, graphe régulier, cycle, chemin.
- Réseaux : adresses et machines d’un /n, masque décimal, adresse du réseau et de diffusion, propagation, nombre de paquets, sous-réseaux, TTL, durée de transfert.
- Corrections recalculées, erreurs vannées (conversions oubliées, 1000 au lieu de 1024, complexité de la mauvaise forme), toujours 4 choix, 6 langues. Nouveau test v12.81.

## Version 12.80 — 🧊 Labo maths : l’onglet 3D

- Solides : cube, pavé droit, pyramide à base carrée, prisme à base triangle rectangle, cylindre, cône, boule ; dimensions aux curseurs ; volume et aire totale avec la formule écrite.
- Sections : un plan parallèle à la base coupe le solide ; la section (rectangle, carré réduit de coefficient k, disque…) et son aire suivent le curseur (programme de 3e).
- Surfaces z = f(x, y) tapées comme sur la copie (x² + y², sin x cos y, √(16 − x² − y²)…), lues sans eval par js/labo-expr.js (la lettre y est permise ici seulement).
- Points dans l’espace : A et B par leurs coordonnées, segment, milieu, vecteur AB et longueur AB (lycée).
- On fait tourner la figure au doigt ou avec les curseurs « tourner » et « incliner ». JSXGraph 3D (licence MIT), servi par le site, hors ligne, 6 langues.
- Nouveau test v12.80 ; essayé dans un vrai navigateur (Chrome), sans erreur.

## Version 12.79 — 📐 Labo maths « version GeoGebra », sans rien d’extérieur

- Grapheur : curseurs a, b, c (tape a(x − b)² + c, a sin(bx), ax + b… et fais glisser ; la courbe suit en direct), tangente en M avec le nombre dérivé et l’équation de la tangente, 🔎 points remarquables dans la fenêtre : zéros, minimums et maximums locaux, intersections entre les courbes (balayage puis dichotomie).
- Géométrie : nouveaux outils intersection (droites, segments, cercles), perpendiculaire, parallèle, médiatrice, bissectrice, polygone (aire et périmètre), angle (en degrés) ; une ligne se sélectionne à 10 pixels près.
- Toujours JSXGraph (licence MIT) servi par le site, aucune évaluation de texte (CSP stricte), marche hors ligne. Le lien vers le vrai GeoGebra reste un simple lien, en usage gratuit seulement.
- Nouveau test v12.79 ; essayé dans un vrai navigateur (Chrome), sans erreur.

## Version 12.78 — 🎯 préparer un contrôle, 👪 familles réglées dans le coin admin, page d’accueil qui présente l’outil, 💛 dons prévus (éteints)

- Pour l’instant, les enfants jouent sans profil obligatoire ni mot de passe : l’Espace parents est le seul endroit protégé, par le mot de passe parent.
- Trois interrupteurs dans le coin admin (admin.html → js/offre.js, et en direct dans le coin admin du serveur, réglages signés) : profil obligatoire (éteint), mot de passe parent (allumé), mots de passe des profils d’enfants (éteint, nouveau réglage `MOTS_DE_PASSE_PROFILS`, séparé du mot de passe parent).
- Ces réglages quittent js/config-site.js, qui passait devant le coin admin. L’accord parental pour l’IA (`ACCORD_PARENT`) reste dans config-site.js et ne peut pas être coupé par l’offre.
- Page d’accueil : sous « Entrer », « 🦉 À quoi sert Ami des mots ? » (révisions de la 6e au bac, jeux de mots en 6 langues, Labo maths, pas de compte pour jouer) et « 👪 Pour les parents » : l’Espace parents, seul endroit protégé par un mot de passe, avec un bouton pour y aller. 6 langues (js/textes-accueil.js).
- 💛 « Soutenir Ami des mots » prévu mais éteint (`DONS:false`, `DONS_LIEN:''` dans config-site.js) : une fois allumé, un lien vers une plateforme de dons connue (Liberapay, Ko-fi, Tipeee, HelloAsso), seulement dans l’Espace parents, seulement sur le site web (caché dans l’appli Android/iOS), nouvel onglet sans référent ; un don ne débloque rien.
- 🎯 « Préparer un contrôle », pour tous les élèves et toutes les matières (js/mod-controle.js) : l’élève colle ce que le professeur a donné à réviser (Pronote, cahier de textes…) ; l’appli reconnaît la matière et les chapitres par mots-clés (fractions, puissances, statistiques, Pythagore, pourcentages, Scratch, Thalès, équations… et les noms de chapitres), dans la classe de l’élève et la classe d’avant (le DNB demande aussi Pythagore et les puissances de 4e). L’élève vérifie, coche ou décoche, ajoute la date du contrôle (compte à rebours).
- Le plan de révision, gardé sur l’appareil : 📖 réviser chaque chapitre (l’essentiel, l’exemple corrigé, la méthode, les pièges, les exemples corrigés de chaque type d’exercice), 🎯 s’entraîner (20 questions, tous les chapitres mélangés), 📝 contrôle blanc (20 questions en 30 minutes, noté sur 20) ; à la fin, les chapitres à revoir en priorité. Carte « Reprendre » dans les matières et le coin maths. Aucune IA, rien n’est envoyé.
- Tests v12.78 (familles, accueil, coin admin, dons, préparer un contrôle) ; anciens tests adaptés au déménagement des réglages.

## Version 12.77 — 🧬 SVT de spécialité : 10 types de calculs pour 7 chapitres

- 1re, mitose et réplication : cellules après n cycles, nombre de cycles, durée de la réplication (deux fourches), nombre d’origines, ADN en G1 et G2, indice mitotique, durée de la mitose, chromatides, cellules filles, expérience de Meselson et Stahl.
- 1re, enzymes : vitesse initiale, effet de la température, activité restante et inhibition, Vmax ÷ 2 au Km, Michaelis-Menten, produit formé, molécules transformées, dilution de l’enzyme, temps de réaction.
- 1re, structure du globe : vitesse et temps des ondes, écart S − P, profondeur du Moho (aller-retour), gradient géothermique, température en profondeur, masse volumique, rayon du noyau, épaisseur des croûtes.
- 1re, lithosphère : demi-vitesse et vitesse totale d’expansion, âge du plancher, point chaud, subduction, convergence, GPS, cm/an ↔ km par million d’années, largeur d’océan, sédimentation.
- Tle, méiose et brassages : combinaisons de gamètes (2^n), cellules-œufs, test-cross, recombinés, phénotypes parentaux, ADN d’un gamète, chromosomes, F2 (9/16), chromatides en métaphase I, trisomie.
- Tle, génétique des populations : Hardy-Weinberg (2pq, q par √, p par comptage, effectifs attendus, p = 1 − q), dérive (1 ÷ 2N), copies d’un gène, variation par génération, coefficient de sélection, migration.
- Tle, le temps et les roches : isotope restant ou désintégré après n demi-vies, âge, rapport fils/père, masse restante, durée d’un étage, sédimentation, carbone 14, milliards ↔ millions d’années, nombre de demi-vies.
- Corrections recalculées, erreurs vannées (aller-retour oublié, puissance de 2 prise pour une multiplication, unités), toujours 4 choix, 6 langues. Les banques écrites à la main restent. Nouveau test v12.77.

## Version 12.76 — 🔬 SVT : 10 types de calculs pour 7 chapitres (collège et 2nde)

- 2nde, cellules et métabolisme : grossissement du microscope, taille réelle et taille de l’image (µm, mm), divisions cellulaires (2^n), nombre de divisions, conversions, cellules alignées, multiplication des bactéries, cellules en division, chromosomes après mitose.
- Alimentation et digestion : énergie d’un aliment (4, 9 et 4 kcal/g), portion, part du besoin journalier, énergie restante, morceaux de sucre, sucre d’un yaourt, dépense d’une activité, bilan énergétique, longueur de l’intestin, verres d’eau.
- Respiration et effort : fréquence cardiaque sur 15 s, FC max, pourcentage de la FC max, débit cardiaque, volume d’air par minute, volume pompé, dioxygène prélevé, hausse de la fréquence, battements, consommation de dioxygène.
- Puberté et reproduction : jour de l’ovulation, règles suivantes, spermatozoïdes, durée de grossesse, vitesse d’un spermatozoïde, chromosomes d’un gamète, probabilité filles/garçons, échec d’une contraception, croissance à la puberté, nombre d’ovulations.
- Système nerveux et hygiène de vie : vitesse du message nerveux, durée de la nuit, manque de sommeil, temps d’écran, décibels, durée d’écoute sans danger, temps de réaction moyen, distance parcourue pendant la réaction, test d’attention, cellules d’une fibre.
- Séismes et volcans : distance du foyer, vitesse des ondes, déplacement des plaques, âge d’un océan, magnitude, température en profondeur, coulée de lave, échelle d’une carte, épaisseur de la croûte, volume émis.
- Écosystèmes et environnement : pyramide de l’énergie (10 %), espèces menacées, densité, capture-recapture, CO₂ d’un trajet, arbres pour compenser, réchauffement, variation d’une population, déchets, forêt perdue.
- Corrections recalculées, erreurs vannées, toujours 4 choix, 6 langues, sans le mot « sang ». Les banques écrites à la main restent. Nouveau test v12.76.

## Version 12.75 — 📊 SES : 10 types de calculs pour 6 chapitres

- 1re, calculs de marché : recette totale, coût total, profit, coût moyen, coût marginal, prix et quantité d’équilibre, élasticité-prix, variation de la recette, surplus du consommateur.
- 1re, monnaie et financement : multiplicateur de crédit, création monétaire maximale, taux d’intérêt réel, intérêts simples et composés, pouvoir d’achat, inflation, part de la monnaie scripturale, vitesse de circulation, agrégat M2.
- Tle, croissance : taux de variation, indice base 100, coefficient multiplicateur, taux de croissance annuel moyen, croissance en volume, PIB par habitant, productivité horaire et ses gains, règle de 70, contribution à la croissance.
- Tle, commerce international : taux de couverture, solde commercial, taux d’ouverture, taux d’exportation, termes de l’échange, part de marché, coût d’opportunité, droit de douane, taux de pénétration.
- Tle, chômage : taux de chômage, population active, taux d’activité et d’emploi, nombre de chômeurs, variation en points, chômage de longue durée, coût du travail, loi d’Okun simplifiée.
- Tle, mobilité sociale : tables de destinée et de recrutement, immobilité et mobilité observée, rapport des chances (odds ratio), mobilité nette, rapport interdécile D9/D1, part des 10 % les plus riches.
- Corrections recalculées, erreurs vannées (pourcentage calculé sur la mauvaise base, pourcentages additionnés au lieu d’être multipliés, points confondus avec des %), toujours 4 choix, 6 langues. Les banques écrites à la main restent.
- Nouveau test v12.75.

## Version 12.74 — 🧬 généticien : 10 types de calculs pour 6 chapitres

- Génétique moléculaire : nombre d’acides aminés, brin complémentaire, ARNm transcrit, règle de Chargaff, « mots » de k bases (4^k), longueur de l’ARNm codant, longueur d’un ADN (0,34 nm par paire), paires de bases par gène, part codante du génome, erreurs de l’ADN polymérase.
- Hérédité : monohybridisme (récessifs, dominants, hétérozygotes, 2/3 parmi les [A]), test-cross, dihybridisme (9/16, 3/16, 1/16), gènes liés, types de gamètes (2^n), brassage interchromosomique (2^n), effectifs attendus, hérédité liée à l’X, probabilité de plusieurs enfants, fréquence de recombinaison.
- Génétique des populations : 2pq, q à partir de q², porteurs sains d’une maladie récessive, fréquence allélique par comptage, fixation d’une mutation neutre (1/2N), perte d’hétérozygotie par dérive, coefficient de sélection, effectif attendu d’homozygotes, mélange de populations, effectif efficace.
- Cartographie : distance en cM, gamètes parentaux, chaque classe recombinée, additivité des distances, doubles crossing-over attendus, coefficient de coïncidence et interférence, recombinés attendus, cM → paires de bases.
- Génétique quantitative : h² = VA ÷ VP, VP = VG + VE, H², R = h² × S, différentielle de sélection, héritabilité réalisée, moyenne de la génération suivante, Falconer (jumeaux), VA, gain sur plusieurs générations.
- Conseil génétique : risques autosomiques récessif et dominant, 2/3 pour un frère non atteint, risque d’un couple, pénétrance, « au moins un enfant atteint », Bayes avec des fils sains, deux enfants atteints, filles conductrices.
- Toujours 4 choix ; les séquences d’ADN contiennent les 4 bases pour que les pièges ne se confondent pas. Les banques de 20 questions restent.
- Test v12.74 : au moins 10 types et 10 formes d’énoncé par chapitre dans les 6 langues, aucun mot français dans les traductions, vannes acceptées, 4 choix, corrections recalculées.

## Version 12.73 — 🩺 médecine : 10 types de calculs pour la pharmacologie, la santé publique et la biophysique

- Pharmacologie (pharmacocinétique) : concentration après n demi-vies, nombre de demi-vies écoulées, concentration initiale (D ÷ Vd), biodisponibilité, dose de charge (C × Vd), index thérapeutique, délai d’équilibre (≈ 5 demi-vies), débit d’entretien (clairance × concentration), demi-vie à partir de k (0,693 ÷ k), mg/L ↔ µg/mL.
- Santé publique et biostatistiques : prévalence, incidence pour 100 000, sensibilité, spécificité, valeur prédictive positive, risque relatif, moyenne, médiane, nombre de patients à traiter (NNT), taux de mortalité pour 1 000.
- Biophysique et imagerie : mmHg → kPa, débit cardiaque, pression artérielle moyenne, décroissance du technétium 99m, couches de demi-atténuation, nombre d’examens pour une dose en mSv, profondeur d’un écho, longueur d’onde des ultrasons, osmolarité du NaCl, colonne d’eau en mmHg.
- Valeurs d’entraînement, sans aucun nom de médicament ; toujours 4 choix. Les banques de 20 questions restent.
- Test v12.73 : au moins 10 types et 10 formes d’énoncé par chapitre dans les 6 langues, aucun mot français dans les traductions, vannes acceptées, 4 choix, corrections recalculées.

## Version 12.72 — 💉 école d’infirmier : 10 types de calculs de doses pour 3 chapitres, et un test instable réparé

- Calculs de doses et débits : dose en mg/kg, volume à prélever, débit en mL/h, gouttes par minute (perfuseur standard), durée d’une perfusion, nombre de comprimés, dose par prise, pourcentage → mg, conversions g, mg, µg, L, mL, volume perfusé.
- Calculs avancés : concentration d’une dilution, reconstitution d’une poudre, C₁V₁ = C₂V₂, glucose d’une poche, insuline U-100, µg/kg/min → mg/h, pousse-seringue, potassium d’un apport de KCl, gouttes/min → mL/h, pourcentage → mg/mL.
- Soins à l’enfant : dose par prise en mg/kg/jour, dose unique en mg/kg, volume de sirop, dose maximale journalière, débit d’apports en mL/kg/jour, règle « 4-2-1 », poids en g → kg, nombre de prises par 24 h, perte de poids en %, volume d’eau perdu.
- Chaque question générée a toujours 4 choix, comme à l’épreuve chronométrée de calculs de l’espace IFSI (si deux erreurs se confondent, une erreur d’un facteur 10 ou 2 complète).
- Valeurs d’entraînement, sans aucun nom de médicament. Nouvelle vanne « facteur 10, 100 ou 1000 », l’erreur la plus dangereuse en calcul de dose ; elle rappelle de vérifier l’ordre de grandeur et de faire recompter.
- Test v10.85 (calculatrice et brouillon) stabilisé : il dépendait de la première question tirée au hasard et échouait de temps en temps. Le hasard y est maintenant reproductible, et le message d’échec montre le texte réellement affiché.
- Test v12.72 : au moins 10 types et 10 formes d’énoncé par chapitre dans les 6 langues, aucun mot français dans les traductions, vannes acceptées, aucun nom de médicament, corrections recalculées.

## Version 12.71 — 🔭 enseignement scientifique : les 4 derniers chapitres ont leurs 10 types de calculs

- La Terre dans l’Univers : année-lumière en km, trajet de la lumière de la Lune, « regarder loin, c’est regarder dans le passé », 3e loi de Kepler (période et demi-grand axe), vitesse orbitale, parallaxe, parsecs en années-lumière, hauteur du Soleil à midi (équinoxe et solstice d’été), rotation de la Terre en degrés.
- Photosynthèse et bilan thermique du corps : chaleur dégagée au repos, durée pour dégager une énergie, kcal ↔ kJ, énergie stockée par un champ, rendement de la photosynthèse, proportions de l’équation 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ (dans les deux sens), évaporation de la sueur, puissance thermique moyenne.
- Frise, échelles et ordres de grandeur : échelle d’une frise, placement d’un événement, notation scientifique (milliards et millions d’années), histoire de la Terre ramenée à 24 h, rapport de tailles Soleil / astres, ordre de grandeur, graduations d’une échelle logarithmique, méthode de Joly, fraction restante d’un isotope.
- L’évolution humaine : horloge moléculaire, part d’ADN néandertalien, pourcentage d’identité de séquences, rapport de volumes cérébraux, écart entre fossiles, nombre de générations, vitesse de la sortie d’Afrique, fréquence de la digestion du lactose, différences humain-chimpanzé, frise en milliers d’années.
- Les 16 chapitres d’enseignement scientifique (1re et Tle) ont désormais leurs calculs générés, en plus de leurs banques de 20 questions.
- Test v12.71 : au moins 10 types et 10 formes d’énoncé par chapitre dans les 6 langues, aucun mot français dans les traductions, vannes acceptées, corrections recalculées, et les 16 chapitres tous équipés.

## Version 12.70 — 🌍 enseignement scientifique de Terminale : 10 types de calculs pour 6 chapitres

- Atmosphère et cycle du carbone : ppm et pourcentages, hausse du CO₂ depuis 280 ppm, ppm ↔ GtC, part des émissions qui reste dans l’air, hausse annuelle en ppm, CO₂ produit par le carbone brûlé (44/12), temps de résidence, unités Dobson, âge de la glace d’une carotte.
- Système climatique : ΔT = λ × ΔF, moyenne de températures, réchauffement depuis 1850-1900, hausse par décennie, montée des mers, dilatation de l’océan, équivalent CO₂ du méthane, budget carbone restant, pourcentage de baisse pour diviser les émissions, albédo banquise / océan.
- Énergie et choix de développement : économie d’isolation, kWh ↔ MJ, CO₂ d’un trajet, voiture contre train, part des fossiles, baisse d’empreinte carbone, coût de l’électricité, durée des réserves, énergie grise d’un panneau, thermostat baissé.
- Électricité : E = P × t (kW et h, W et min), rendement, puissance utile, panneau photovoltaïque, effet Joule, pertes divisées par k² en haute tension, P = U × I, I = P ÷ U, rendement d’une chaîne de conversions.
- Biodiversité et évolution : capture-marquage-recapture, Hardy-Weinberg (2pq, p², q², q à partir de q²), fréquence allélique par comptage, effectif attendu d’hétérozygotes, densité, déclin en pourcentage, sélection sur deux générations.
- Démographie et IA : suite arithmétique, croissance de x % par an, doublements, coefficient multiplicateur, natalité et mortalité en ‰, taux d’accroissement naturel, taux de bonnes réponses d’une IA, neurone artificiel (w₁x₁ + w₂x₂ + b), modèle linéaire, écart relatif d’un modèle.
- Les banques de 20 questions restent. Vannes nouvelles : pourcentage calculé sur la mauvaise base, croissance additionnée au lieu de multipliée, racine oubliée pour remonter de q² à q.
- Test v12.70 : au moins 10 types et 10 formes d’énoncé par chapitre dans les 6 langues, aucun mot français dans les traductions, vannes acceptées, corrections recalculées.

## Version 12.69 — 📐 Labo maths : grapheur, géométrie, 🧩 programmes à construire, GeoGebra

- Nouvelle page « Labo maths » (labo-maths.html), ouverte par une carte dans les outils des matières et dans le coin maths.
- 📈 Grapheur : jusqu’à 4 fonctions tapées comme sur la copie (2x+3, 2,5x, x², 3(x−1), sin x, √x, e^x, ln(x), |x|…), point M qui glisse sur la courbe avec ses coordonnées, tableau de valeurs réglable, exemples en un clic. Les fautes de frappe ont leur vanne (parenthèse seule, expression coupée…). L’expression est lue par js/labo-expr.js, sans eval ni new Function.
- 📐 Géométrie : points, segments, droites, cercles, milieux, déplacement, annuler, aimant sur la grille ; mesures mises à jour quand on déplace un point.
- 🧩 Programmes, quatre sortes :
  - Programme de construction : 7 défis (segment et milieu, cercle et diamètre, triangle rectangle 3-4-5, carré, rectangle et diagonales, cercle de diamètre donné, triangle isocèle). L’élève construit avec les outils, l’appli vérifie la figure (longueurs, milieux, angles droits, polygones fermés).
  - Remettre dans l’ordre : 4 programmes de construction (carré, médiatrice, cercle et diamètre, triangle de côtés donnés). Une étape placée trop tôt est signalée.
  - Programme de calcul : blocs (ajoute, soustrais, multiplie, divise, au carré, avec ou sans le nombre de départ), test sur un nombre étape par étape, expression obtenue, tracé dans le grapheur ; 7 défis (2x + 3, 3(x + 4), (x − 1)², x² + 1, x² + 2x, toujours 5 sans tricher avec × 0, le double en au moins 3 blocs) et un mode libre.
  - Algorithme (tortue) : blocs avancer, tourner, répéter, comme Scratch, avec la traduction en Python (module turtle) écrite en même temps ; 6 défis (carré, triangle équilatéral, rectangle, hexagone, escalier, étoile). Le dessin est comparé au modèle, quel que soit l’ordre des traits ; le symétrique est accepté ; pas de boucle sans fin.
- Le tracé utilise JSXGraph (licence MIT), servi par le site lui-même (vendor/jsxgraph) : le Labo marche hors ligne et sa sécurité du contenu reste stricte (aucun script extérieur, aucun eval).
- 🌐 GeoGebra : quatre boutons ouvrent le site officiel (calculatrice graphique, géométrie, 3D, classique) dans un nouvel onglet, sans référent. L’intégration dans la page a été testée puis écartée : GeoGebra y exige du script en ligne avec l’accès complet à l’origine du site, donc aux profils et à la progression des enfants. GeoGebra est gratuit seulement pour un usage non commercial : l’onglet disparaît dès que l’offre payante est allumée, sauf si GEOGEBRA_LICENCE:true (licence obtenue auprès de GeoGebra). Réglages GEOGEBRA et GEOGEBRA_LICENCE dans js/config-site.js.
- Confidentialité (legal.html) : le Labo calcule et dessine sur l’appareil ; le lien GeoGebra mène à un site extérieur qui ne reçoit rien d’Ami des mots.
- Textes en 6 langues. Test v12.69 : lecture des expressions, refus des écritures dangereuses, CSP stricte, fichiers hors ligne, règle GeoGebra gratuit/payant/licence, vérification des 7 constructions, de l’ordre, des 7 programmes de calcul, des 6 algorithmes et de la traduction Python, textes sans mot français, vannes acceptées.

## Version 12.68 — 🔬 enseignement scientifique de 1re : 10 types de calculs pour 6 chapitres

- Éléments chimiques et radioactivité : noyaux restants, fraction et pourcentage restants, nombre de demi-vies, datation au carbone 14, neutrons (A − Z), nombre de masse, masse restante, durée pour atteindre 1/2ⁿ, désintégration β⁻ (Z et A du noyau fils).
- Cristaux et cellule : atomes par maille (cubique simple, centrée, à faces centrées), volume de la maille, masse volumique d’un métal, compacité, grossissement et taille réelle au microscope, conversions µm, mm, nm, rapport surface ÷ volume, cellules alignées, mailles le long d’un cristal de sel.
- Rayonnement solaire : E = mc², masse perdue par une étoile, loi de Wien (température et longueur d’onde), albédo (puissance réfléchie et absorbée), division par 4, durée du trajet de la lumière, loi en 1/d², puissance reçue par un panneau.
- Forme et âge de la Terre : méthode d’Ératosthène, rayon, longueur d’un arc, écart de latitude, distance entre deux latitudes, demi-vies écoulées dans une roche, âge d’une roche, rapport père/fils, sédimentation, distance de l’horizon.
- Le son : fréquence et période, distance d’un orage, écho, harmoniques et fondamental, longueur d’onde, décibels (intensité multipliée, plusieurs sources, L = 10 log(I ÷ I₀)).
- Gammes et numérisation : octave, quinte, gamme de Pythagore, gamme tempérée, niveaux de quantification, échantillons, taille d’un fichier, débit binaire, fréquence d’échantillonnage minimale, nombre de bits.
- Les banques de 20 questions restent. Corrections calculées, chaque erreur classique a sa vanne, en 6 langues.
- Test v12.68 : au moins 10 types et 10 formes d’énoncé par chapitre dans les 6 langues, aucun mot français dans les traductions, vannes acceptées, corrections recalculées.

## Version 12.67 — 🩻 anatomie détaillée en médecine : os et articulations, récepteurs et organes des sens

- Suite de la v12.66, niveau Supérieur, dans la matière médecine.
- Crâne, bassin, articulations, croissance osseuse et muscles : les 8 os du crâne, les sutures (coronale, sagittale, lambdoïde), le foramen magnum, l’os hyoïde, l’os coxal et l’acétabulum, le sacrum, l’axis et sa dent, les trochoïdes, l’articulation en selle du pouce, les amphiarthroses, les os sésamoïdes, le cartilage de croissance, l’ossification endochondrale, ostéoblastes et ostéoclastes, le diaphragme, la coiffe des rotateurs, le sartorius.
- Récepteurs et organes des sens : corpuscules de Meissner et de Pacini, corps vitré, fovéa, muscles oculomoteurs, nerf optique, muscles ciliaires, organe de Corti, endolymphe, étrier et fenêtre ovale, les quatre papilles, l’umami, le bulbe olfactif, couche basale et mélanocytes, glandes eccrines, fuseaux neuromusculaires, proprioception, analgésie.
- 40 questions vannées en français, anglais et espagnol ; noms des chapitres en 6 langues ; 2 fiches de cours.
- Questions traduites dans les 6 langues (français, anglais, espagnol, allemand, italien, portugais), comme le reste de la médecine.
- Le domaine « Anatomie » est rangé juste après « Le corps humain » ; « Orientation » reste le dernier.
- Tests v10.77 et v12.1 (16 chapitres de médecine), v10.43 (26 chapitres traduits) et v6.7 mis à jour.
- Test v12.67 : 20 questions par chapitre sans doublon, traductions complètes, vannes acceptées, fiches complètes, séries jouables.

## Version 12.66 — 🦴 anatomie en SVT : organisation du corps, squelette et muscles, les sens

- Trois chapitres de SVT « Le corps humain », construits à partir du sommaire d’une encyclopédie illustrée envoyée par l’utilisateur. Les questions sont rédigées pour l’appli, sans reprendre le texte du livre.
- Organisation du corps (2nde, 1re) : niveaux d’organisation, quatre tissus, métabolisme (anabolisme, catabolisme), homéostasie, organites, mitose et méiose.
- Squelette et muscles (4e, 3e, 2nde) : os (diaphyse, épiphyses, périoste, moelle rouge), diarthroses, amphiarthroses et synarthroses, colonne (7 cervicales, 12 dorsales, 5 lombaires, atlas et axe), ligaments et tendons, trois types de muscles.
- Les sens (4e, 3e, 2nde) : peau et ses annexes, œil, oreille (audition et équilibre), goût et odorat.
- Les erreurs du livre sont corrigées : pas de « carte des saveurs » sur la langue, noms actuels des os (scapula, ulna, fibula).
- 60 questions vannées en 6 langues (français, anglais, espagnol, allemand, italien, portugais) et 3 fiches de cours.
- Test v10.20 mis à jour : 112 fiches de SVT, physique-chimie et technologie.
- Test v12.66 : 20 questions par chapitre sans doublon, traductions complètes, vannes acceptées par le juge, fiches complètes, séries jouables.

## Version 12.65 — 🎒 1re générale « comme en vrai » : vocabulaire anglais de l’IA et de l’environnement, lectures cursives sur la liberté

- D’après de vrais devoirs de 1re générale.
- Anglais LV1 : flash test « l’IA, les data centers et les enjeux environnementaux » (data center, carbon footprint, energy consumption, cooling, the power grid, e-waste, sustainability, faux amis actually et eventually, on the one hand… on the other hand…).
- Français : lectures cursives du parcours sur la liberté — « Une farouche liberté » (Gisèle Halimi avec Annick Cojean), « Noire » de Tania de Montaigne (Claudette Colvin), « La Désobéissance civile » de Thoreau, le lien avec La Boétie — et la méthode pour présenter une œuvre à l’oral.
- 20 questions par chapitre, chaque mauvaise réponse a sa vanne ; questions de français aussi en anglais et en espagnol ; une fiche de cours par chapitre ; noms des chapitres en 6 langues.
- Test v12.65 : 40 questions sans doublon, vannes acceptées, fiches complètes, séries jouables, noms traduits.

## Version 12.64 — ⚗️ physique-chimie de spécialité (Terminale) : 10 types de calculs pour 6 chapitres

- Acides et bases : pH et [H₃O⁺], acide fort, base forte, pKa, espèce prédominante, pH = pKa + log([A⁻] ÷ [AH]), produit ionique de l’eau, dilution, rapport [A⁻] ÷ [AH].
- Dosages : loi de Beer-Lambert (c et A), loi de Kohlrausch, titrage A + 2 B, quantité et masse titrées, pourcentage massique, conductivité, volume à l’équivalence, absorbance après dilution.
- Cinétique et radioactivité : vitesses volumiques, noyaux restants, pourcentage restant, nombre de demi-vies, constante radioactive, activité, temps de demi-réaction, ordre 1, datation au carbone 14.
- Mécanique : deuxième loi de Newton (a et ΣF), chute libre (v et z), troisième loi de Kepler, accélération centripète, tir horizontal, quantité de mouvement, recul, conservation du débit.
- Thermodynamique : gaz parfait, Q = m c ΔT, ΔT, kelvins, premier principe, flux et résistance thermiques, gaz à volume constant, Q = P × Δt, fusion.
- Ondes et signaux : niveau sonore, variation de niveau, diffraction, interfrange, effet Doppler, lunette afocale, effet photoélectrique, circuit RC (τ et 63 %), longueur d’onde seuil.
- Les banques de 20 questions restent. Corrections calculées, chaque erreur classique a sa vanne, en 6 langues.
- Test v12.64 : au moins 10 types et 10 formes d’énoncé par chapitre dans les 6 langues, aucun mot français dans les traductions, vannes acceptées, corrections recalculées.

## Version 12.63 — ⚗️ physique-chimie de spécialité (1re) : 10 types de calculs pour 4 chapitres

- Suivi d’une transformation : n = m ÷ M, m = n × M, n = C × V, C = n ÷ V, avancement maximal, réactif limitant, quantité de produit, titrage à l’équivalence, volume molaire, masse molaire.
- Interactions et champs : loi de Coulomb, effet de la distance, poids sur Mars ou la Lune, champ électrique (E = F ÷ q, F = q × E, E = U ÷ d), pression, loi de la statique des fluides, pression absolue, loi de Boyle-Mariotte.
- Énergie : énergie cinétique, potentielle de pesanteur, mécanique, chute libre, travail (force parallèle ou à 60°), théorème de l’énergie cinétique, puissance électrique, effet Joule, rendement.
- Ondes, lentilles, photon : célérité, longueur d’onde (v × T, v ÷ f), période, relation de conjugaison, grandissement, énergie d’un photon (J et eV), fréquence, couleurs complémentaires.
- Les banques de 20 questions restent. Corrections calculées, chaque erreur classique a sa vanne, en 6 langues.
- Test v12.63 : au moins 10 types et 10 formes d’énoncé par chapitre dans les 6 langues, aucun mot français dans les traductions, vannes acceptées, corrections recalculées.

## Version 12.62 — ⚗️ physique-chimie de seconde : 10 types de calculs pour 6 chapitres

- Solutions : concentration en masse (g/L et mL), masse de soluté, volume de solution, dilution (facteur, volume de solution mère), masse volumique, droite d’étalonnage, pourcentage massique.
- Atome et mole : n = N ÷ NA, N = n × NA, neutrons, électrons de l’atome et des ions, masse d’un atome, électrons de valence, période, charge du noyau, électrons d’une molécule.
- Mouvement et interactions : v = d ÷ t, d = v × t, t = d ÷ v, km/h ↔ m/s, poids, chronophotographie, gravitation (distance et masse), principe d’inertie.
- Ondes sonores : fréquence et période, écho, domaine audible, niveau sonore de deux sources, durée de propagation, longueur d’onde, oscillogramme, son dans l’eau.
- Lumière : distance et durée à la vitesse de la lumière, Snell-Descartes, indice de réfraction, vergence et distance focale, grandissement, taille de l’image, domaine visible.
- Signaux électriques : loi d’Ohm (U et I), loi des mailles, loi des nœuds, résistance en série, caractéristique, capteur linéaire, puissance, dérivation.
- Les banques écrites à la main restent. Corrections calculées, chaque erreur classique a sa vanne, en 6 langues.
- Test v12.62 : au moins 10 types et 10 formes d’énoncé par chapitre dans les 6 langues, aucun mot français dans les traductions, vannes acceptées, corrections recalculées (concentration, neutrons, km/h, écho, vergence, loi d’Ohm).

## Version 12.61 — 🧠 niveau mathématicien : 10 types calculés pour 9 chapitres (Tle experte et Supérieur)

- Arithmétique (PGCD, PPCM, reste, congruences, diviseurs, inverse modulaire, Bézout, primalité, décomposition, Gauss), nombres complexes (module, conjugué, produit, argument, puissances de i, z z̄, z² négatif, somme, e^(iθ), partie imaginaire).
- Matrices et algèbre linéaire (déterminant, trace, produit, inversibilité, valeurs propres, rang, det(kA), dimension, système 2 × 2, A²), séries (géométriques, convergence, rayon, exponentielle, télescopage, sommes partielles).
- Équations différentielles (y′ = ay, y′ = ay + b, condition initiale, équation caractéristique, racine double, oscillateur, ordre), structures algébriques (ordre dans ℤ/nℤ, indicatrice d’Euler, RSA, Lagrange, Fermat, corps ℤ/nℤ), probabilités (géométrique, Poisson, uniforme, exponentielle, variance, Bayes, E(X²)), intégration (∫ xⁿ, parties, arctan, arcsin, Riemann, intégrale impropre).
- Les banques de 20 questions écrites à la main restent. Les types hors programme de terminale (valeurs propres, rang, lois de Poisson, géométrique, exponentielle, arctan…) ne sortent qu’au niveau Supérieur.
- Corrections calculées ; chaque mauvaise réponse a sa vanne, en 6 langues.
- Test v12.61 : au moins 10 types et 8 formes d’énoncé par chapitre dans les 6 langues, aucun mot français dans les traductions, vannes acceptées par le juge, PGCD, déterminants, φ(n) et inverses recalculés ; rien du Supérieur en Tle.

## Version 12.60 — 👤 profil obligatoire à l’ouverture

- Au tout premier passage (après l’écran de bienvenue), l’enfant crée son profil : un écran « Crée ton profil » demande le prénom avant d’arriver à la table des matières. Un prénom vide est refusé avec un message clair.
- Ensuite, on entre directement : l’écran n’apparaît plus dès que le profil a un prénom. Réglage `PROFIL_OBLIGATOIRE` dans js/config-site.js (activé).
- Textes traduits dans les 6 langues.
- Test v12.60 : premier passage → formulaire, prénom vide refusé, puis accès direct aux matières.

## Version 12.59 — ⚗️ physique-chimie : 10 types de calculs pour électricité, vitesse et poids, énergie, masse volumique

- Électricité : I = U ÷ R, R = U ÷ I, intensité d’un appareil sur le secteur, additivité des tensions en série, loi des nœuds, unicité de l’intensité en série, énergie en kWh, conversion mA → A, puissance reçue par une résistance (en plus de U = R × I et P = U × I). En 5e, toujours pas de loi d’Ohm ni de puissance.
- Vitesse et poids : d = v × t, t = d ÷ v, km/h ↔ m/s, poids sur la Lune, masse à partir du poids, distance d’un orage, vitesse en m/s, durée en minutes à convertir.
- Énergie : Wh → kWh, joules, P = E ÷ t, coût d’une consommation, énergie cinétique, énergie de position, rendement, durée de chauffe, Wh → J.
- Masse volumique : m = ρ × V, V = m ÷ ρ, L → cm³, flotte ou coule, g/cm³ → kg/m³, masse d’eau, liquides superposés, g/L, mL = cm³.
- Corrections calculées ; chaque mauvaise réponse a sa vanne liée à l’erreur, en 6 langues. Correction d’une vanne allemande de la loi d’Ohm refusée par le juge.
- Test v5.76 adapté : il vérifie U = R × I sur la nouvelle forme d’énoncé.
- Test v12.59 : au moins 10 types et 10 formes d’énoncé par chapitre dans les 6 langues, aucun mot français dans les traductions, vannes acceptées, corrections recalculées.

## Version 12.58 — 🎓 maths de Terminale : les 8 derniers chapitres à 10 types — toutes les maths de la 6e à la Terminale ont 10 types par chapitre

- Représentation paramétrique (vecteur directeur, point de paramètre t, appartenance, paramètre d’un point, droite (AB), parallélisme, intersection avec z = 0), loi des grands nombres (E(Mₙ), V(Mₙ), somme, inégalité de concentration, taille d’échantillon, Tchebychev, σ(Mₙ)), comparaison de suites (comparaison, convergence monotone, encadrement, sin(n)/n), dérivées avec ln (ln(ax + b), x² ln x, ln(x)/x, (ln x)², maximum de ln x − kx), k-uplets (mots, anagrammes, bureau, pile ou face, menus, rangements, classements, mots de passe), orthogonalité (paramètre m, vecteur normal, droite orthogonale à un plan, base orthonormée, Pythagore, plans perpendiculaires), plans (d, intersections avec les axes, plans parallèles, (xOy), appartenance), valeur moyenne (constante, x, 2x, affine, eˣ, 1/x, température).
- Anciens tests v6.23, v10.5 et v12.8 limités aux énoncés de base qu’ils recalculent (les nouveaux types ont leurs propres vérifications).
- Test v12.58 : 10 types, énoncés variés, 300 tirages, vannes acceptées, corrections recalculées ; **tous les chapitres de maths de la 6e à la Terminale ont au moins 10 types d’exercices**.

## Version 12.57 — 🎓 maths de Terminale : 20 chapitres à 10 types d’exercices

- Analyse (11 chapitres) : limites (polynômes, quotients, 1/x en 0⁺ et 0⁻, e^(−x), ln en 0⁺, a + b/x), limites de suites (qⁿ, (−1)ⁿ, quotients, série géométrique, gendarmes), dérivées de composées (e^(x²), ln(ax + b), √(x² + k), (x² + 1)ⁿ, 1/(x² + k)), logarithme (quotient, puissance, ln(eᵏ), e^(ln a), ln(1/a), ln(√a)), primitives, intégrales (linéarité, Chasles, bornes égales ou échangées), équations et inéquations avec exp et ln, croissances comparées, convexité (point d’inflexion, tangentes), TVI (dichotomie, encadrement, hypothèses).
- Probabilités, espace et outils (9 chapitres) : dénombrement (n!, 2ⁿ parties, Pascal, symétrie, arrangements, codes, poignées de main), loi binomiale (P(X = 0), P(X = n), P(X ≥ 1), P(X ≤ 1), coefficient, conditions), espace (vecteurs, milieu, norme, orthogonalité, colinéarité, distance, projection), dérivées trigonométriques, primitives de e^(kx), u′/u, u′eᵘ, u′uⁿ, espérance et variance de la binomiale (σ, n et p, QCM, Y = n − X), récurrence (initialisation, hérédité, sommes, divisibilité), équations différentielles (y′ = ay, y′ = ay + b, solution constante, condition initiale), intégration par parties.
- Tests v12.57 et v12.57 (suite) : 10 types, énoncés variés, 300 tirages, vannes acceptées, pas de « + − », pas de mot français dans les explications traduites, corrections recalculées (intégrales, ln, TVI, limites de suites, poignées de main, arrangements, binomiale, norme 3D, variance, sommes de carrés, solution constante).

## Version 12.56 — 📈 maths de 1re : les 23 chapitres à 10 types d’exercices — toute la 1re traitée

- Analyse (12 chapitres) : automatismes (fractions, puissances de 10, hausses, équations, identités, écriture scientifique, inverse, images), second degré (racines, Δ, racine double, somme et produit des racines, factorisation, x² = kx, (x − a)² = b²), dérivées (k/x, √x, affine, xⁿ, f′(a), constante, (ax + b)², x³ − kx, kx²), suites (arithmétiques depuis u₀ ou u₁, raison, sens de variation, formule explicite, géométriques), exponentielle (quotient, puissance, e⁰, équations, dérivée de e^(kx), comparaison), produit scalaire (avec la norme et l’angle, orthogonalité, paramètre m, u→ · u→, linéarité, triangle équilatéral, sens contraires, ‖u→ + v→‖²), nombre de solutions, forme canonique, signe du trinôme, récurrence, sommes, tangente.
- Géométrie et probabilités (11 chapitres) : dérivée d’un produit et d’un quotient, variations et extremums, trigonométrie (radians, valeurs remarquables, angles associés, cos² + sin² = 1, mesure principale), produit scalaire et angles (Al-Kashi, angle entre deux vecteurs), cercle (centre, rayon, forme développée, diamètre), espérance (jeu équitable, linéarité, interprétation), approximation affine, dérivée de g(ax + b), projeté orthogonal (carré, rectangle), Bernoulli (aucun succès, au moins un, espérance et variance), variance (V(aX), σ(aX), König, Bernoulli).
- Corrections : une mauvaise réponse de la dérivée de √(ax + b) pouvait afficher « −1√(…) » ; elle affiche désormais « −√(…) ».
- Tests v12.56 et v12.56 (suite) : 10 types, énoncés variés, 300 tirages, vannes acceptées, pas de « + − » ni de « 1√ », corrections recalculées (Δ, f′(a), uₙ, sommes, tangente, ‖u→‖², V(aX), König, rayon, Al-Kashi, Bernoulli, espérance) ; toute la 1re a au moins 10 types.

## Version 12.55 — 📊 maths de 2nde : probabilités, logique, Python et statistiques (9 chapitres à 10 types) — toute la 2nde traitée

- Neuf chapitres passent de 1 à 10 types d’exercices :
  - fréquences conditionnelles (parmi un groupe, marginale, inverse, intersection, effectif, comparaison de groupes, tableau croisé) ;
  - tests diagnostiques (sensibilité, spécificité, faux positifs et négatifs, proportion de malades parmi les positifs, de non-malades parmi les négatifs) ;
  - probabilités conditionnelles (P_A(B), complémentaire, probabilités totales, inversion, indépendance, tirages sans remise, arbre) ;
  - ensembles et logique (négations, quantificateurs, « non (P et Q) », contraposée, réciproque fausse, complémentaire, différence, inclusion) ;
  - Python (if/else, indices de liste, L[-1], modulo, range(a, b), range avec pas, while qui double, affectations successives, somme d’une liste) ;
  - parité (x², x³, 1/x, |x|, x⁴ − 3x², x³ + 1, 5x, symétries, f(−a)) ; écart type (variance, σ = √V, moyenne, translation, dilatation, série constante, dispersion, formule de König) ;
  - boîtes à moustaches (étendue, médiane, Q₁, Q₃, 25 %, maximum, longueur de la boîte, comparaison de médianes, écart interquartile) ; simulation (dé, pièce, deux pièces, somme de deux dés, fluctuation, randint, fréquence observée, effectif attendu, urne).
- Trois nouvelles erreurs vannées : négation, suivi d’un programme Python, indices de liste.
- Correction : la question d’urne de la simulation pouvait afficher « 1 boules » ; elle tire désormais au moins 2 boules de chaque couleur, de deux nombres différents.
- Test v12.55 : 10 types, énoncés variés, 300 tirages, vannes acceptées, pas de point décimal anglais en français, corrections recalculées (P_A(B), probabilités totales, σ, König, modulo, étendue, spécificité, fréquence conditionnelle).

## Version 12.54 — 📈 maths de 2nde : calculs et statistiques (10 chapitres à 10 types)

- Dix autres chapitres de 2nde passent de 1 à 10 types d’exercices :
  - quotient nul (valeur interdite, aucune solution, x² − a² sur x − a, produit au numérateur) ; signe d’un produit et d’un quotient (tableau de signes, carré toujours positif, équation produit nul) ;
  - fonctions de référence (carré, inverse, racine carrée, cube, variations, comparaisons, antécédents) ;
  - colinéarité (déterminant, paramètre m, points alignés, droites parallèles, réel k, vecteur directeur) ; norme (exacte, isocèle, point sur un cercle, ‖k·u‖, AB², norme d’une somme) ;
  - équation cartésienne (vecteur directeur, appartenance, équation par un point et un vecteur ou par deux points, équation réduite, parallélisme, intersection avec l’axe, droite verticale) ;
  - coefficients multiplicateurs, taux d’évolution (variation absolue, indice base 100, −100 %, évolution globale), pourcentage de pourcentage (proportions emboîtées, part totale, remises successives, TVA) ;
  - quartiles (médiane paire et impaire, Q1, Q3, écart interquartile, étendue d’une série non rangée, rang de Q1).
- Corrections calculées ; chaque mauvaise réponse est une erreur classique avec sa vanne, en 6 langues. Les questions oui/non proposent aussi « on ne peut pas le savoir ».
- Test v12.54 : 10 types, énoncés variés, 300 tirages, vannes acceptées par le juge, corrections recalculées (déterminant, norme, AB², pourcentage de pourcentage, taux, Q1, coefficient).

## Version 12.53 — 📈 maths de 2nde : les bases (10 chapitres à 10 types)

- Dix chapitres de 2nde passent de 1 à 10 types d’exercices :
  - intervalles (x > a, x ≤ b, a < x < b, lecture, appartenance, intersection, réunion, nombre d’entiers, |x| ≤ r) ;
  - vecteurs (somme, différence, k·u, translation, parallélogramme, vecteur nul, Chasles, opposé, milieu) ;
  - droites (équation réduite, ordonnée à l’origine, point sur la droite, droite par un point, parallèles, verticales et horizontales, intersection avec l’axe, intersection de deux droites) ;
  - x² = a (pas de solution, x² = 0, racines exactes, (x − b)² = a², x² < a², identités remarquables) ; signe d’une fonction affine ; taux réciproques (baisse/hausse, prix avant évolution, évolutions successives) ;
  - probabilités (contraire, intersection, incompatibles, dé, deux lancers, fréquence), ensembles de nombres, valeur absolue, encadrements (opérations sur les inégalités, π, 1/3, √n).
- Nouvelle erreur vannée : identités remarquables (le 2ab oublié).
- Test v12.53 : 10 types, 300 tirages, corrections recalculées (vecteurs, parallélogramme, équation de droite, prix avant hausse, P(A ∩ B), valeurs absolues, √n arrondie).

---

## Version 12.52 — 📐 maths de 6e : géométrie — toute la 6e passe à 10 types d’exercices

- Six derniers chapitres de 6e à 10 types : symétrie axiale (cercle, lettres, symétriques dans un repère, conservation, polygones réguliers, figures), droites (perpendiculaires, parallèle unique, points communs, milieu, plus court chemin, notations), quadrilatères (rectangle, carré, losange, diagonales, somme des angles, largeur d’après le périmètre), médiatrice et bissectrice, patrons (cube, prisme, cylindre, pyramide, 11 patrons du cube, arête d’après l’aire), solides (cube, cône, prismes, pyramides, relation d’Euler, ballon, boîte de conserve).
- Les 34 chapitres de 6e ont maintenant 10 types d’exercices chacun (v12.49 à v12.52), vérifié par le test v12.52.
- Le test v10.5 garde la forme « Calcule : a × b » de 6-decimaux-produit.
- Livrée avec les v12.49, v12.50 (mentions légales corrigées) et v12.51.

---

## Version 12.51 — 📏 maths de 6e : grandeurs et mesures (10 chapitres à 10 types)

- Dix chapitres de 6e passent de 1 à 10 types d’exercices :
  - aires (carré, triangle rectangle, périmètre, largeur, figure trouée, carreaux, carré de périmètre donné, décimaux, deux rectangles) et conversions d’aires (cm², dm², m², mm², a, ha) ;
  - angles (triangle isocèle, rectangle, équilatéral, angles sur une droite, autour d’un point, quadrilatère, deux angles obtus ?) et types d’angles (horloge, moitié d’un angle droit, supplémentaire) ;
  - conversions (longueurs, masses, contenances, tonnes, m et cm mélangés), durées (minutes, secondes, trajets, début d’un cours, heures décimales, fractions d’heure, jours, semaines) ;
  - longueur du cercle (diamètre, rayon, demi-cercle, quart de cercle, roue, valeur exacte avec π, retrouver le diamètre), volumes en cubes ;
  - probabilités (dé, pièce, impossible, certain, trois couleurs, contraire, roue, cartes) et lecture de tableaux (ventes de la semaine, deux classes, températures).
- Les tests « corrections justes » gardent les formes d’origine de 6-fractions-somme et 6-durees.
- Livrée avec les v12.49 et v12.50.

---

## Version 12.50 — 🔢 maths de 6e : fractions, proportionnalité, pourcentages… et mentions légales corrigées

- Neuf autres chapitres de 6e passent de 1 à 10 types d’exercices :
  - fraction d’une quantité (gâteau, classe, minutes, ce qui reste, retrouver le tout, quelle fraction, bouteille, soldes) ;
  - fractions d’une même famille (soustraction, fractions égales, simplifier, comparer, trois termes, 1 − a/b, pizza) et fractions quelconques (plus petit dénominateur commun, livre, fraction manquante, minutes, entier + fractions) ;
  - nombres mixtes : entier + fraction, unités entières, comparer à un entier, parts de pizza, entier en fraction, décimal ;
  - divisibilité par 2, 3, 4, 5, 10, chiffre manquant, nombre de diviseurs, multiples ;
  - division euclidienne : reste, quotient, équipes, boîtes d’œufs, dividende, minutes en heures, égalité, plus grand reste ;
  - proportionnalité : tableaux, recette, vitesse, prix au kilo, coefficient, situations pièges, carte, somme de colonnes ;
  - pourcentages : 50 %, 10 %, 1 %, remise, hausse, pourcentage d’une classe, fraction d’un pourcentage ;
  - programmes de calcul : ordre des étapes, remonter un programme, carré, calcul en une ligne.
- Inclut la v12.49 (chiffres, décimaux, arrondis, encadrements, droite graduée, trous, calculs et produits décimaux, priorités).
- Audit v12.47 : les mentions légales disaient que l’accord parental n’était plus demandé depuis la v10.61, alors que le code et le serveur l’exigent (v12.30). Corrigé : l’accord est obligatoire, vérifié par le serveur avant chaque envoi à l’IA, et ne peut pas être coupé. Le README dit maintenant que le serveur est réglé, et que son état en ligne se vérifie sur le serveur.
- Les 18 surlignages des mentions légales = 17 passages à compléter + la légende « surlignés » de l’en-tête (le contrôle de publication compte bien les 17).
- Tests v12.50 et v12.50 (audit) ; le test « Prof Pi ne répète pas ses vannes » rejoue le type d’origine de 6-decimaux.

---

## Version 12.49 — 🔢 maths de 6e : nombres et calculs (9 chapitres à 10 types)

- Neuf chapitres de 6e passent de 1 à 10 types d’exercices :
  - chiffres et nombres : nombre de centaines, décomposition, chiffre des centièmes, valeur d’un chiffre, plus grand nombre avec 4 chiffres, + 1 000, unités/dixièmes/centièmes, k/100, entier juste avant ;
  - comparer les décimaux : plus petit, ordre croissant, zéro inutile, nombre intercalé, signe < ou >, entier le plus proche, chronos, prix ;
  - arrondir : à l’unité, au centième, à la dizaine, à la centaine, au millier, troncature, le cas du 5, arrondi inverse, prix à l’euro ;
  - encadrer : entre entiers, au centième, dizaines, centaines, milliers, multiples de 5, fractions, nombre intercalé, infinité de décimaux ;
  - droite graduée : dixièmes, valeur d’un intervalle, distance, milieu, pas de 5/50/100, quarts, avant un nombre, fraction entre deux entiers ;
  - opérations à trou, calculs décimaux (× et ÷ par 10, 100, 1 000, sommes, rendu de monnaie), produits de décimaux (carrés, aires, prix au kilo, pas, essence), priorités opératoires.
- Test v12.49 : 10 types, 300 tirages, calculs refaits par le test (priorités, trous, produits, arrondis, encadrements), traductions.

---

## Version 12.48 — 🔢 maths de 5e : contre-exemple, motifs, formules, symétrie centrale, programmes, droites du triangle

- Les six derniers chapitres de maths de 5e qui n’avaient qu’un type d’exercice passent à 10 types :
  - démontrer avec un contre-exemple : somme d’impairs, carré plus petit que le nombre, multiplier par 0,5, le nombre premier 2, divisibilité, n² + n + 41, rectangles de même périmètre, nombres finissant par 4, « un seul suffit » ;
  - suites de motifs : pas de la suite, terme suivant, formule du motif n, rang d’un motif, carrés, pairs, impairs, triangles d’allumettes, suite décroissante ;
  - formules « en fonction de » : aire et périmètre d’un rectangle, prix, abonnement, calculer y = ax + b et x² + b, âge, triangle équilatéral, volume du cube ;
  - symétrie centrale : milieu, angles et aires conservés, demi-tour de 180°, coordonnées avec un centre quelconque, image d’une droite, figures et lettres à centre de symétrie, longueur AA′ ;
  - programmes : ordre des instructions, boucle qui retire, compteur, condition pair/impair, figures du lutin, distance parcourue, somme 1 + 2 + … + n, comparaison ;
  - droites du triangle : médiatrice, bissectrice, demi-angle, cercle circonscrit, orthocentre, centre de gravité, point de la médiatrice, hauteur dans un triangle rectangle, rayon = moitié de l’hypoténuse.
- Nouvelles erreurs vannées : rang d’un motif, traduire une phrase en formule, symétrie centrale, ordre des instructions.
- Test v12.48 : 10 types, 300 tirages, corrections recalculées (contre-exemples vérifiés, motifs, formules, coordonnées, programmes), traductions.

---

## Version 12.47 — 🔬 niveau grand scientifique : les plus grandes connaissances de la science

- Quatre nouveaux chapitres dans le 🔬 Niveau grand scientifique (terminale et supérieur), qui en compte maintenant huit :
  - relativité et cosmologie : vitesse de la lumière, dilatation du temps, gravitation selon Einstein, GPS, Big Bang et rayonnement fossile, trous noirs, ondes gravitationnelles, exoplanètes, matière et énergie noires ;
  - les grands théorèmes des mathématiques : Pythagore, Euclide et les nombres premiers, √2 et π, Fermat-Wiles, Gödel, quatre couleurs, Newton et Leibniz, Al-Khwârizmî, Euler, Cantor, Ada Lovelace, Emmy Noether, Riemann ;
  - biologie moderne : théorie cellulaire, ADN et protéines, mitochondries et endosymbiose, photosynthèse, évolution, génome humain, vaccins, antibiotiques et virus, neurones, plasticité, sommeil, microbiote, biodiversité ;
  - la révolution numérique : algorithmes, binaire, Turing, loi de Moore, Internet et Web, apprentissage automatique, réseaux de neurones, erreurs et biais des IA, chiffrement, mots de passe, données personnelles, impact environnemental.
- 20 questions par chapitre (80 en tout), dans les 6 langues ; une vanne par mauvaise réponse ; une fiche de cours par chapitre en français et en anglais.
- Traductions italiennes et portugaises chargées à la demande.
- Test v12.47 : questions uniques dans toute l’appli, vannes validées par le juge dans les 6 langues, fiches, séries, traductions.

---

## Version 12.46 — 📐 maths de 5e : cercle et disque, volumes, angles, triangles, parallélogrammes

- Cinq chapitres de géométrie de 5e passent à 10 types d’exercices :
  - cercle et disque : périmètre par le rayon ou le diamètre, demi-disque, aire exacte avec π, pizza, rayon, quart de disque, roue de vélo, rayon doublé → aire × 4 ;
  - volumes : cube, caisse en m, prisme (aire de base × hauteur), cylindre exact avec π, hauteur manquante, litres d’un bac en dm, prisme à base triangulaire, petits cubes, verre cylindrique ;
  - angles et parallèles : correspondants, opposés par le sommet, adjacents supplémentaires, réciproque (parallèles ou non), nommer les angles, angles intérieurs du même côté, complémentaires, alternes-internes ;
  - triangles : somme des angles, triangle rectangle, équilatéral, isocèle, constructible ou non, longueur possible du troisième côté, rectangle isocèle, deux angles droits impossibles ;
  - parallélogrammes : angles opposés, angles consécutifs, diagonales, périmètre, losange, diagonales du rectangle, nature (rectangle, losange), aire base × hauteur.
- Deux nouvelles erreurs vannées (somme des angles, formule du volume).
- Test v12.46 : 10 types, 300 tirages, corrections recalculées (périmètre, pizza, hauteur d’un pavé, cylindre, angles, inégalité triangulaire, parallélogramme), traductions.
- Correction (v12.44) : une vanne italienne contenait « tue » (« le tue x »), mot refusé par le juge ; reformulée (« Queste x… »).
- Cette version contient aussi la v12.45 (équations, ratios, fréquences, probabilités, volumes), livrée avec elle.

## Version 12.45 — 🔢 maths de 5e : équations, ratios, fréquences, probabilités, volumes

- Cinq chapitres de 5e passent à 10 types d’exercices :
  - équations : x − b = c, ax + b = c, x ÷ a = c, b + x = c, nombre pensé, double / triple / quadruple, côté d’un carré par son périmètre, balance, tester une solution ;
  - ratios : partage de bonbons, sirop et eau, fraction reçue, simplifier un ratio, ratio filles : garçons, mortier, écart connu, partage en trois (1 : 2 : 3), une part connue ;
  - fréquences : fraction simplifiée, nombre décimal, effectif à partir d’un pourcentage, complément à 100 %, retrouver le total, comparer deux classes, fréquence du 6, tableau de transports ;
  - probabilités : nombre supérieur à k sur un dé, roue, cœur dans un jeu de 32 cartes, voyelles d’un mot, pièce, urne à trois couleurs, multiples de 3, comparer deux urnes, événement impossible ;
  - conversions de volumes : L → cL, m³ → L (piscine), cm³ → L, mL → L, dm³ → L, contenance d’un aquarium, cL → L, comparer deux volumes, nombre de verres.
- Corrections calculées, erreurs classiques vannées, 6 langues.
- Test v12.45 : 10 types, 300 tirages par chapitre, corrections recalculées (équations, balance, ratios, fréquences, urnes, aquarium, piscine), traductions.

## Version 12.44 — 🔐 mots de passe allumés, page d’administration sur téléphone, maths de 5e (suite)

- Mots de passe allumés (`MOTS_DE_PASSE:true` dans js/config-site.js), comme préparé en v11.9 :
  - Espace parents : à la première visite, un adulte choisit un mot de passe parent (8 caractères au moins, confirmé), qui remplace la multiplication ; un code de secours (12 caractères) s’affiche une seule fois pour le cas d’oubli ;
  - profils : chaque profil peut avoir son mot de passe (facultatif, 4 caractères au moins), demandé avant de l’ouvrir, le modifier ou le supprimer ; le mot de passe parent l’ouvre aussi ; 🔒 dans « Qui joue ? » ;
  - seules des empreintes PBKDF2-SHA-256 (sel aléatoire, 150 000 tours) sont gardées sur l’appareil ; ces verrous n’ouvrent jamais Plus.
- Administration : la page tient maintenant sur un téléphone (rien ne dépasse à gauche ou à droite ; les tableaux larges, comme les liens Stripe, défilent dans leur carte ; barres de fréquentation proportionnelles).
- Maths de 5e : cinq chapitres de plus passent à 10 types d’exercices — division par un décimal (÷ 0,1, moitiés, quarts, ruban, prix au kilo, partage, calcul équivalent, verres, plus grand ou plus petit), nombres premiers (pas premier, 1, seul premier pair, nombre de diviseurs, plus petit diviseur premier, premier ou non, suivant, combien entre deux dizaines, produit de deux premiers), décomposition (avec puissances, retrouver le nombre, plus grand facteur, simplifier une fraction, divisibilité, carré parfait, écriture complète, 100 / 1 000 / 10 000, facteur manquant), puissances (cube, 10ⁿ, 2ⁿ, comparer, priorités, décimal au carré, aire du carré, volume du cube), développer et réduire (k(a + x), k(bx + a), réduire, x × x, factoriser complètement, x(x + a), calculer pour une valeur, aire d’un rectangle). Trois nouvelles erreurs vannées (diviseurs oubliés, puissances de 10, réduire les x).
- Tests : v11.9 mis à jour (allumé sur le site) ; v12.44 (10 types, 300 tirages, corrections recalculées dont la factorisation complète, traductions, page d’administration).

## Version 12.43 — 🔢 maths de 5e : moyenne, aire du triangle, échelles, pourcentages, événement contraire

- Cinq chapitres de 5e passent de 1 à 10 types d’exercices (donc 10 exemples corrigés chacun) :
  - moyenne : températures, note manquante pour viser une moyenne, moyenne de deux nombres, somme à partir de la moyenne, tableau d’effectifs, nouvelle note, +p points à toutes les notes, comparer à un seuil, temps de trajet ;
  - aire du triangle : triangle rectangle, hauteur ou base manquante, terrain en m², hauteur extérieure, même base et même hauteur, triangle dans un rectangle, façade de maison, choisir la bonne hauteur ;
  - échelles : carte au 1/100 000 en km, réel → plan, trouver l’échelle, maquette, agrandissement, échelle graphique, dimensions d’une pièce, carte la plus détaillée, ce que représente 1 cm ;
  - pourcentages : p % de N, hausse, 10 %, 50 %, 25 % de tête, retrouver le taux de remise, part d’une classe, fraction → pourcentage, pourboire ;
  - événement contraire : fraction, pourcentage, dé, météo, sac de boules, événements contraires, nombre pair, jeu de cartes, événement certain.
- Corrections calculées, 6 nouvelles erreurs classiques vannées (note manquante, moyenne pondérée, mauvaise hauteur, aire → longueur, sens de l’échelle, calcul de pourcentage), 6 langues.
- Test v12.43 : 10 types, 300 tirages par chapitre sans doublon, vannes, corrections recalculées, traductions.
- Correction : en anglais et en allemand, « Léo » et « Léa » s’écrivent « Leo » et « Lea » dans les énoncés de 5e (le test v6.6 refuse les accents français dans ces langues).

## Version 12.42 — 📖🧬 3e, 1er trimestre : raconter la guerre et la méiose

- Français 3e « raconter la guerre » : Barbusse (Le Feu), Remarque, Dorgelès, Apollinaire, Primo Levi, le Journal d’Anne Frank, Éluard (« Liberté »), Guernica ; registres pathétique et épique, témoignage, focalisation interne, champ lexical, hyperbole, chiasme, passé simple et imparfait ; radicaux bellum, pax, chronos. 20 questions, fiche, consignes traduites en anglais et en espagnol.
- SVT 3e « méiose, fécondation et diversité génétique » : 46 chromosomes et 23 paires, gamètes à 23, mitose et méiose, cellule-œuf, chromosomes homologues, caryotype, XX / XY, gènes et allèles, 2²³ gamètes possibles, vrais et faux jumeaux, trisomie. 20 questions dans les 6 langues (italien et portugais à la demande), fiche en français et en anglais.
- Les deux chapitres sont placés au 1er trimestre de « 📅 Mes trimestres ».
- Test v12.42 : comptes, doublons, juge des vannes (toutes langues), faits attendus, fiches, séries, trimestre, traductions.

## Version 12.41 — 🇬🇧🇩🇪 langues de 3e : ce qui est vraiment travaillé au 1er trimestre

- Anglais 3e « le monde du travail » : métiers (a / an), CV et rubriques, lettre de motivation (Dear Sir or Madam… Yours faithfully, apply for), stage (work placement), qualités, entretien, prétérit ou present perfect + for / since, consignes de classe, décrire une œuvre d’art et donner son avis. 20 questions, fiche de cours.
- Allemand 3e « la ville et la Hanse » : la Hanse, Lübeck, Hambourg (HH), Brême, la Kogge ; se repérer en ville (wo / wohin, links, rechts, geradeaus, datif ou accusatif) ; le parfait (haben ou sein, participes faibles, forts, sans ge-), place du verbe. 20 questions, fiche de cours.
- Les deux chapitres sont placés en tête des chapitres de 3e : « 📅 Mes trimestres » les range au 1er trimestre. Noms traduits dans les 5 autres langues ; consignes de l’allemand traduites en anglais et en espagnol, comme les autres leçons d’allemand.
- Test v12.41 : comptes, doublons, juge des vannes, faits attendus, fiches, séries, trimestre, noms traduits.

## Version 12.40 — 📐 maths de 3e : triangles semblables et vrais trimestres

- Nouveau chapitre « Triangles semblables » (au programme de 3e) : 10 types d’exercices (longueur manquante, rapport, deux angles égaux, côtés proportionnels ou non, périmètre ×k, aire ×k², angle correspondant, réduction, côté d’origine, hauteur d’un arbre par les ombres), corrections calculées, 4 erreurs classiques vannées, 6 langues, fiche de cours.
- « 📅 Mes trimestres de maths » en 3e suit maintenant la progression la plus courante au lieu d’un simple découpage en trois : T1 Pythagore (et réciproque), fractions et puissances, arithmétique, notation scientifique, triangles semblables ; T2 calcul littéral, équations et inéquations, Thalès, homothétie, fonctions, pourcentages ; T3 trigonométrie, statistiques, probabilités, volumes, sections, grandeurs composées, Python.
- Test v12.40 : 10 types, 400 tirages sans doublon, vannes, corrections recalculées (longueurs, aires, périmètres, angles, ombres, proportionnalité), traductions, trimestres complets.

## Version 12.39 — 🔬 nouveau niveau expert : grand scientifique

- Nouvelle carte dans « 🚀 Au-delà du programme : niveaux experts » (terminale et supérieur, réservée à Plus comme les autres niveaux experts) : méthode scientifique et esprit critique (réfutabilité, expérience contrôlée, corrélation et causalité, incertitudes, chiffres significatifs, biais), grandes découvertes et grands savants (de Copernic à l’ADN), physique quantique (quanta, photons, dualité, incertitude, superposition, intrication, effet tunnel, laser, qubits), grandes idées de la chimie (mole, liaisons, pH, oxydoréduction, catalyse, équilibres, polymères, chiralité, chimie verte).
- 80 questions dans les 6 langues (italien et portugais à la demande), une vanne par mauvaise réponse, 4 fiches de cours en français et en anglais ; nom de la matière, des chapitres et de la carte traduits.
- Test v12.39 : comptes, doublons avec toutes les autres matières, juge des vannes, fiches, traductions, carte experts, et calculs refaits (quantité de matière, facteur de pH, chiffres significatifs, notation scientifique).

## Version 12.38 — médecine, niveau expert

- 🩺 Quatre chapitres de niveau expert ajoutés à « Médecine clinique et internat » (domaine Accès à l’internat) : lecture critique d’article (RR, NNT, OR, IC, valeur p, randomisation, aveugle, intention de traiter, biais, niveaux de preuve), raisonnement diagnostique (sensibilité, spécificité, VPP, VPN, rapports de vraisemblance, Bayes, ROC, dépistage), pharmacocinétique (demi-vie, état d’équilibre, Vd, clairance, biodisponibilité, interactions, pharmacodynamie), interprétation de la biologie (acide-base, trou anionique, ionogramme, DFG, marqueurs).
- Connaissances générales et calculs de raisonnement, jamais un avis médical ni une posologie de médicament précis.
- 80 questions dans les 6 langues (italien et portugais à la demande), une vanne par mauvaise réponse, 4 fiches de cours en français et en anglais.
- Test v12.38 : comptes, doublons, juge des vannes, fiches, traductions, et 18 calculs refaits (RR, NNT, OR, VPP, VPN, RV, Bayes, demi-vie, Vd, Henderson-Hasselbalch, trou anionique, osmolalité).

## Version 12.37 — niveau astrophysicien : ingénierie spatiale (fusées et espace)

- 🚀 Quatre chapitres de niveau supérieur ajoutés au niveau astrophysicien : physique des fusées (poussée, équation de Tsiolkovski, impulsion spécifique, étages), mécanique orbitale (vitesses orbitale et de libération, Kepler, orbite géostationnaire, transfert de Hohmann, point L2), lancement et rentrée atmosphérique (Max-Q, bouclier thermique, couloir de rentrée, fenêtres de tir, débris), vols habités (support-vie, santé en impesanteur, rayonnements, sorties extravéhiculaires, missions vers Mars).
- 80 questions dans les 6 langues (italien et portugais à la demande), une vanne par mauvaise réponse, 4 fiches de cours en français et en anglais.
- Test v12.37 : comptes, doublons, juge des vannes, fiches, traductions, et calculs refaits (Tsiolkovski, Iₛₚ, poussée, vitesses orbitales, période de l’ISS, Hohmann, Kepler, pression dynamique).

## Version 12.36 — niveau généticien, master

- 🧬 Quatre chapitres de niveau master pour le niveau généticien : génétique quantitative (héritabilité, équation du sélectionneur, jumeaux, QTL, scores polygéniques), évolution moléculaire (dN/dS, horloge moléculaire, duplications, transferts horizontaux, coalescence), génétique du développement (gènes Hox, morphogènes, cellules souches, évo-dévo), conseil génétique et calcul de risque (arbres, pénétrance, probabilités de Bayes, empreinte parentale).
- 80 questions dans les 6 langues (italien et portugais à la demande), une vanne par mauvaise réponse, 4 fiches de cours en français et en anglais.
- Test v12.36 : comptes, doublons, juge des vannes, fiches, traductions, et calculs refaits (h², réponse à la sélection, Falconer, horloge, Bayes, risques de récurrence).

## Version 12.35 — niveau généticien, licence

- 🧬 Quatre chapitres de niveau licence (supérieur) pour le niveau généticien : génétique des populations (Hardy-Weinberg, dérive, sélection, consanguinité), liaison et cartographie génétique (centimorgans, test trois points, lod score), régulation de l’expression des gènes (opérons, chromatine, épissage alternatif, miARN), génomique et bioinformatique (couverture, assemblage, BLAST, GWAS, exome).
- 80 questions dans les 6 langues (italien et portugais chargés à la demande), une vanne par mauvaise réponse, 4 fiches de cours en français et en anglais.
- Test v12.35 : comptes, doublons, juge des vannes, fiches, traductions, et calculs refaits (Hardy-Weinberg, distance génétique, interférence, score Phred).

## Version 12.34 — la 1re comme en vrai : histoire-géo, enseignement scientifique, français

- Géographie 1re (1er trimestre) : la métropolisation, processus mondial et inégal ; croquis, schéma et oral avec Lyon Confluence. 40 questions en 6 langues, 2 fiches.
- Enseignement scientifique 1re : l’âge de la Terre — frise à l’échelle, échelles et ordres de grandeur, calculs vérifiés. 20 questions, 1 fiche.
- Français 1re : figures de style dans les textes et méthode du mini-commentaire (citer, nommer, interpréter, rédiger). 40 questions traduites en anglais et en espagnol, 2 fiches.
- Tests v12.34 : nombre de questions, absence de doublons, juge des vannes, fiches, noms des chapitres dans les 5 langues.

## Version 12.33 — 🇬🇧 anglais, 1re, 1er trimestre « comme en vrai »

D'après de vraies évaluations de 1re (flash tests de vocabulaire, écriture d'un article et d'une breaking news, compte rendu de compréhension orale, news report de NPR) :
- **Flash test : le vocabulaire de l'information et des médias** (headline, breaking news, eyewitness, fake news, to broadcast, according to, allegedly, front page, anchor, update, coverage, press release, scoop, live, source, social media, deadline, viewer, to go viral), avec les faux amis.
- **Écrire un news report et une breaking news** : lead et 5W, pyramide inversée, temps des gros titres (présent, to + verbe), style télégraphique, passif, present perfect, citations et discours indirect, ton neutre, byline, « the police are », vérification des sources.
- **Compréhension de l'oral : écouter et rédiger un compte rendu** : anticiper, écoutes successives, prise de notes, attitude des locuteurs, mots inconnus et transparents, NPR et BBC, chiffres exacts, ne rien inventer, organiser et relire.
- 20 questions par chapitre en français (comme les autres chapitres d'anglais), une fiche chacun, noms traduits en 5 langues.

## Version 12.32 — 📈 SES, 1re, 1er trimestre « comme en vrai »

D'après de vraies évaluations de 1re (calcul économique du producteur, offre, demande et équilibre, gains à l'échange, QCM sur les marchés concurrentiels, EC1, EC2, EC3) :
- **Calculs du marché** : coût total, moyen et marginal, recette, profit, seuil de rentabilité, Cm = prix, preneur de prix, lois de l'offre et de la demande, équilibre calculé (Qd = Qo), pénurie et excédent, surplus du consommateur et du producteur, gains à l'échange, déplacements des courbes (revenu, coûts), prix plancher, taxe, taux de variation.
- **Méthode de l'épreuve composée** : barème (4, 6, 10), ce qu'attendent l'EC1, l'EC2 et l'EC3, phrase de lecture, coefficient multiplicateur, points de pourcentage, indices base 100, valeurs absolue et relative, médiane, tableau de répartition, AEI, paraphrase, corrélation et causalité, introduction, consignes, conclusion, gestion du temps, choix dissertation ou épreuve composée.
- 20 questions par chapitre, une fiche chacun (français, anglais), traductions en 5 langues, nouveau domaine « Méthode et épreuves » traduit ; le test refait tous les calculs.

## Version 12.31 — 🧬 SVT de spécialité, 1re, 1er trimestre « comme en vrai »

D'après de vraies évaluations de 1re (réaction inflammatoire, enzymes et doc banane, anti-inflammatoires et Libmol, phagocytose chez la moule, globules blancs et Mesurim, TP amylase, stratégie de TP) :
- **La réaction inflammatoire, la phagocytose et les anti-inflammatoires** : signes, sentinelles et récepteurs, médiateurs, œdème, diapédèse, neutrophiles, étapes de la phagocytose, TP hémocytes de moule avec témoin à 4 °C, pus, frottis, AINS et COX vus dans Libmol, corticoïdes, prudence avec les médicaments.
- **TP enzymes** : eau iodée et Fehling, témoins (sans enzyme, enzyme bouillie), maltose, température et pH, froid réversible, spécificité, site actif, saturation, document banane, vitesse initiale, un seul facteur qui varie, un témoin qui réagit (on ne cache pas le résultat).
- **Méthodes de TP** : grossissement, taille réelle et unités (µm, nm, Å), étalonnage Mesurim, ordres de grandeur, mise au point, coloration, pourcentages, rubans et surfaces dans Libmol, « proposer une stratégie », hypothèse et résultat attendu, moyenne, graphique, tableau, conclusion, sécurité.
- 20 questions par chapitre (vannes bienveillantes), une fiche de cours chacun (français, anglais), traductions en 5 langues ; le test refait les calculs (grossissement, taille réelle, pourcentage).

## Version 12.30 — audit : l'accord parental est vraiment exigé, et le contrôle de publication le prouve

- **Serveur** : `ami_exiger_accord_parent()` refuse (403) toute demande sans accord parental confirmé par e-mail (statut « actif »). Plus aucun réglage ne la coupe (l'ancien `'accord_parent_obligatoire' => false` de la v10.61 est ignoré). Ce que dit l'appli ne suffit pas : seul l'état gardé par le serveur compte.
- **Trois points d'entrée qui manquaient** : correction d'un texte (`correction.php`), question libre sur une leçon (`lecon.php`), question libre d'orientation (`orientation.php`). Réexpliquer un chapitre ou commenter un profil choisi dans des listes reste possible sans accord : rien de l'enfant n'est envoyé.
- **Appli** : `ACCORD_PARENT:true` ; avec un serveur, l'accord affiché vient uniquement du serveur (un booléen local ne suffit plus). Sans accord : pas de bouton d'envoi, un message pour le parent (traduit en 6 langues) ; un refus du serveur remet l'appli à « pas d'accord ».
- **Test de comportement** `tests/accord-ia.test.js`, dans `npm test` : vrai serveur PHP, base SQLite jetable, faux service d'IA. Pour les 8 points d'entrée : refus sans accord, refus avec un accord « en attente », refus même si l'appli prétend avoir l'accord, et aucun appel à l'IA dans ces cas ; accepté avec un accord confirmé (35 vérifications). Remettre l'ancien interrupteur fait échouer 24 vérifications.
- **Contrôle de publication** (`npm run publication`) : il lit les réglages effectifs (ACCORD_PARENT, code de la vérification, ordre « accord puis IA » dans chaque point d'entrée, présence du test dans npm test) et bloque si une protection manque. Il rappelle de vérifier `etat.php` sur le serveur en ligne.
- Reste bloquant : les 17 passages de `legal.html` (identité de l'éditeur, contact, hébergeur, conservation chez le fournisseur d'IA, mineurs), à remplir avec les vraies informations puis à faire relire.

## Version 12.29 — 🧠 niveau mathématicien : niveau licence (4 chapitres, 80 questions, 6 langues)

- Quatre chapitres du supérieur (niveau « Sup ») : **algèbre linéaire** (rang, déterminant, valeurs propres, diagonalisation, théorème spectral, Cayley-Hamilton, Gram-Schmidt), **séries numériques et entières** (Riemann, d’Alembert, convergence absolue, rayon, développements, Bâle, Oresme), **équations différentielles** (ordre 1 et 2, équation caractéristique, résonance, Cauchy-Lipschitz, explosion en temps fini, logistique, systèmes X′ = AX, Euler), **groupes, anneaux, corps et RSA** (Lagrange, ℤ/nℤ, Fermat, Euler, Wilson, théorème chinois, Galois, corps finis, RSA pas à pas).
- 20 questions par chapitre, une vanne bienveillante par mauvaise réponse, une règle par question ; une fiche de cours par chapitre (français, anglais), avec exemple corrigé.
- Traductions complètes en anglais, espagnol, allemand (au démarrage), italien et portugais (à la demande).
- Le test vérifie les calculs (déterminant, sommes de séries, RSA chiffrement puis déchiffrement, théorème chinois) et passe toutes les vannes au juge dans chaque langue.

## Version 12.28 — 🧪 Atelier IA dans le coin admin, ST2S rangée, Prof Pi centré

- **Atelier IA** (coin admin du serveur) : on choisit une matière, un niveau (de la 6e jusqu'à « expert » : chercheurs, ingénieurs, médecins) et un sujet. Claude fait ses recherches sur le web (outil de recherche de l'API, sources citées), puis rédige une leçon complète (l'essentiel, exemple corrigé, méthode, pièges, vanne) et 20 à 40 questions avec leurs vannes.
- **Rien n'est publié sans validation** : le chapitre arrive dans la liste « à valider » de l'admin, avec la leçon et les sources à relire. Après « Publier », il apparaît dans la matière (🧪, domaine « Atelier : nouveaux chapitres ») ; le jeu revérifie encore tout (format, longueurs, liens https seulement).
- Serveur : `atelier-lib.php` (protégé par .htaccess), `atelier.php` (ligne de commande ou jeton de la veille), table `ami_atelier`, réglages `atelier_*` (modèle, 10 demandes par jour par défaut, recherches par chapitre). `ami_claude()` accepte des outils.
- La carte ST2S quitte la grille générale des matières : elle reste dans « Spécialités du lycée ».
- L'en-tête de Prof Pi (coin maths) est centré.

## Version 12.27 — maths de 5e : fractions et calcul littéral (10 types par chapitre)

- Simplifier : fraction égale à un entier, forme irréductible, simplifier en une ou deux étapes, fraction égale, numérateur ou dénominateur manquant, décimal en fraction, par quel nombre simplifier, pourcentage en fraction.
- Comparer des fractions : même dénominateur, comparer à 1, la plus petite de trois, dénominateurs multiples, fraction et décimal, encadrer entre deux entiers, fractions égales, comparer à 1/2, même numérateur.
- Additionner et soustraire : même dénominateur, dénominateurs multiples, entier + fraction, pizza partagée, résultat à simplifier, terme manquant, trois fractions.
- Valeur d’une expression : k(x + b), deux lettres, x² + x, périmètre, c², x/2 + 1, valeur qui annule, a³, résultat négatif.
- Réduire : soustraction, quatre termes, x + x + x, 8x × 2, x × x, 2x × 5x, 2x + 1 déjà réduit, termes en x², 6x − x.
- Tester une égalité : avec x², quelle valeur est solution, égalité toujours vraie, (a + b)² ≠ a² + b², 2(x + 1) = 2x + 2, x² = 1 pour x = −1.
- Deux anciennes questions proposent maintenant trois réponses (même numérateur, tester une égalité).
- Nouvelles erreurs vannées (6 langues) : diviseur commun, 3x = 3 × x, termes non semblables, coefficient 1.

## Version 12.26 — maths de 5e : relatifs, droite graduée, priorités, distributivité (10 types par chapitre)

- Sommes de relatifs : trois termes, thermomètre, compte en banque, plongeur, décimaux, terme manquant, nombres opposés, regrouper positifs et négatifs, signe d’une somme sans calculer.
- Différences de relatifs : petit − grand, négatif − positif, écart de températures, montagne et fosse marine, a − (−b) = a + b, suite d’opérations, décimaux, terme manquant, ascenseur.
- Comparer des relatifs : le plus petit d’une liste, décimaux négatifs, opposé de l’opposé, nombre compris entre deux autres, ville la plus froide, le plus proche de 0, entiers compris entre deux nombres, le plus grand d’une liste.
- Droite graduée : milieu, lecture d’une abscisse, distance entre deux négatifs, déplacement, symétrique par rapport à 0, point le plus éloigné, symétrique par rapport à un point, graduations en dixièmes ou en quarts, distance avec des décimaux. Petites droites graduées.
- Enchaîner les opérations : × avant +, gauche à droite, ÷ puis ×, parenthèses imbriquées, quotient de deux parenthèses, carré, traduire une phrase, placer les parenthèses, a × b − c × d.
- Distributivité : k × (100 + b), 99 × k, 11 × 15, k(x + a), factoriser k × a − k × b, aire de deux rectangles, 101 × k, expression égale, 25 × 37 × 4.
- Deux anciennes questions proposent maintenant trois réponses (comparer deux relatifs, distance sur une droite graduée).
- Sécurité : le `.htaccess` refuse désormais `admin.html` et `js/admin.js` (générateur d’offre local) s’ils sont restés sur le serveur OVH.
- Correctif : dans les listes de nombres, les décimaux s’affichaient arrondis (−0,05 devenait 0).
- Nouvelles erreurs vannées (6 langues) : milieu sur une droite graduée, valeur d’une graduation, calcul de gauche à droite.

## Version 12.25 — maths de 4e terminées : tous les chapitres ont 10 types d’exercices et 10 exemples corrigés

- Pyramide et cône : base rectangulaire, cône en valeur exacte, hauteur à partir du volume, cône donné par son diamètre, cône = tiers du cylindre, pyramide et cube, cornet de glace en centilitres, base triangulaire, rayon et hauteur doublés (× 8).
- Translations et rotations : translation qui transforme A en B, déplacement en abscisse, quart de tour horaire, symétrie centrale, symétries d’axes, transformation qui ne conserve pas les longueurs, angle d’une rotation, deux translations à la suite.
- Racine carrée : √0,81, √(9 × 16), (√2)², côté d’un carré, valeur approchée, √(9 + 16) ≠ 3 + 4, x² = 16, carré parfait, comparer √35 et 6.
- Notion de fonction : image, antécédent et image dans un tableau, programme de calcul, sens de f(5) = −5, x² + x, 12/x, point sur la courbe, expression d’un programme.
- Algorithmique (blocs) : si… sinon, programme de calcul, remonter un programme, échange de variables, nombre de pas, angle pour un polygone régulier, « répéter jusqu’à », somme dans une boucle, doubler puis ajouter.
- Nouvelles erreurs vannées (6 langues) : hauteur d’une pyramide, transformations qui conservent les longueurs, racine d’une somme, image et antécédent, programme de calcul, affectation, angle d’un polygone.
- Correctif : un prénom accentué (« Inès ») était signalé comme du français dans la version anglaise ; il est remplacé par « Lina » (correctif déjà inclus dans le paquet v12.24).

## Version 12.24 — maths de 4e : notation scientifique, vitesse, proportionnalité, moyenne pondérée, deux dés, étendue (10 types par chapitre)

- Notation scientifique : petits nombres, écriture décimale, 45 × 10² et 0,5 × 10³ à normaliser, produit, quotient, comparer, distance Terre-Soleil, reconnaître une notation scientifique.
- Vitesse : distance, durée en heures et minutes, km/h ↔ m/s, coureuse en minutes, qui va le plus vite, distance d’un orage, escargot.
- Proportionnalité : prix, prix unitaire, tableau proportionnel ou non, recette, coefficient, pourcentage, carte, train, et le piège de la taille (pas proportionnelle à l’âge).
- Moyenne pondérée : tableau d’effectifs, centres de classes, note manquante avec coefficients, pourcentages comme coefficients, poids d’un coefficient, mélange de cafés, vitesse moyenne pondérée par le temps, somme des coefficients.
- Deux dés : double, somme ≥ 10, produit, somme la plus probable, au moins un 6, deux pièces, nombre d’issues, pièce et dé, somme exacte.
- Étendue et médiane : ajout d’une valeur, comparer deux séries, plus grande valeur, températures négatives, médiane (impair, pair), effet d’une multiplication, tableau d’effectifs.
- Les anciennes questions de vitesse, de quatrième proportionnelle et de moyenne pondérée proposent maintenant trois réponses au lieu de deux.
- Nouvelles erreurs vannées (6 langues) : km/h et m/s, proportionnalité additive, tableau proportionnel, situation non proportionnelle, pourcentage, diviser par les coefficients, poids d’un coefficient, comptage des issues, « au moins un », étendue avec des négatifs.

## Version 12.23 — maths de 4e : équations, développer, double distributivité, Pythagore, cosinus (10 types par chapitre)

- Équations : x des deux côtés, avec parenthèses, x/k, « je pense à un nombre », tester une valeur, coefficient négatif, périmètre d’un rectangle, âges, solution décimale.
- Développer : facteur négatif, x(x + a), −(x − a), deux parenthèses à réduire, soustraction d’une parenthèse, factoriser, réduire, calcul astucieux (7 × 99), aire d’un rectangle.
- Double distributivité : (ax + b)(cx + d), (x + a)², (x + a)(x − a), 51 × 49, valeur pour un x donné, aire, coefficient de x, terme constant, réduction avec x².
- Pythagore : hypoténuse arrondie, échelle contre un mur, diagonale d’un rectangle, d’un carré, d’un écran, valeur exacte (√13), quel côté est l’hypoténuse, distance dans un repère. Figures avec l’inconnue notée « ? ».
- Réciproque de Pythagore : quel côté comparer, en quel sommet est l’angle droit, côtés décimaux, triangle non rectangle, menuisier, cadre rectangulaire, lequel est rectangle, AB² + BC². L’ancienne question propose aussi « On ne peut pas savoir ».
- Cosinus : calculer cos(Â), l’hypoténuse, l’angle avec arccos, la bonne formule, l’angle à partir des côtés, valeur impossible, côté adjacent, rampe, cos(Ĉ).
- Correctif : en anglais, les nombres décimaux des nouveaux exercices s’écrivent avec un point (1.05, 4.5 cm).
- Nouvelles erreurs vannées (6 langues) : membres d’une équation, tester une valeur, signe en développant, « − » devant une parenthèse, x × x, double produit, hypoténuse, plus grand côté.

## Version 12.22 — maths de 4e : relatifs, fractions, puissances (10 types d’exercices par chapitre)

- Produits de relatifs : trois facteurs, signe d’un long produit, (−a)², −a², parenthèses, priorités, facteur nul, facteur manquant, (−a)³.
- Quotients de relatifs : quotient en écriture fractionnaire, produit puis quotient, inverse d’un négatif, moyenne de températures, quotient décimal, parenthèse puis quotient, signe d’un quotient, dividende manquant, division par 0 (impossible).
- Produits de fractions : simplifier, entier × fraction, fraction d’une quantité, fraction d’une fraction, fraction négative, carré d’une fraction, produit qui donne un entier, problème (les 3/4 des 2/5), produit en chaîne.
- Quotients de fractions : entier ÷ fraction, fraction ÷ entier, inverse d’une fraction, fraction de fractions, bouteilles, quotient négatif, priorités, équation x × a/b = c/d, diviser par 1/n.
- Puissances : produit, quotient, puissance de puissance, a⁰, (−1)^n, exposant négatif, comparer 2^5 et 5^2, même exposant, somme de puissances.
- Puissances de 10 : écriture décimale, 0,001 = 10^−3, décaler la virgule (× et ÷), puissance de puissance, calcul combiné, préfixes (km, mm, µm, nm…), fraction, ordre de grandeur.
- Nouvelles erreurs vannées (6 langues) : signes, carré d’un négatif, produit nul, division par 0, entier × fraction, inverse et opposé, puissance de puissance, puissance 0, somme de puissances, préfixes, ordre de grandeur.

## Version 12.21 — maths de 3e terminées : tous les chapitres ont 10 types d’exercices et 10 exemples corrigés

- Se repérer sur la Terre : équateur, pôle Nord, écart de longitude (même côté ou de part et d’autre de Greenwich), distance le long d’un méridien, décalage horaire (15° par heure), lire la latitude, antipode, longueur de l’équateur.
- Sections de solides : cylindre (parallèle à la base, parallèle à l’axe, par l’axe), cube, cône par le sommet, pyramide réduite, aire d’une section de pavé, de cône et de pyramide à mi-hauteur.
- Grandeurs composées : vitesse moyenne, distance avec des minutes, durée en heures et minutes, km/h en m/s, débit, temps de remplissage, masse volumique, énergie en kWh, vitesse moyenne d’un aller-retour.
- Lecture de fonctions : image, point sur l’axe des abscisses, sens de variation, droite passant par l’origine, intersection de deux droites, signe, droites parallèles, point sur la courbe de x², image par x² + b. La question « le point appartient-il à la courbe ? » propose aussi « On ne peut pas savoir ».
- Python : affectations successives, range(n), dernier nombre de range(a, b), if/else, boucle while, %, //, fonction à deux paramètres, **.
- Nouvelles erreurs vannées (6 langues) : distance sur un méridien, décalage horaire, latitude/longitude, minutes et heures, heures décimales, watts et kilowatts, vitesse moyenne, droite par l’origine, intersection, droites parallèles, ordre des instructions, if/else, boucle while, opérateurs Python, fonctions Python.

## Version 12.20 — maths de 3e : inéquations, antécédents, agrandissement, sphère, homothétie

- Inéquations : coefficient positif, coefficient négatif (le sens change), tester une valeur, x des deux côtés, plus grand entier solution, budget (nombre de séances), comparer deux tarifs, x/k, −x.
- Fonctions affines et antécédents : image, antécédent par une fonction linéaire, calcul de b, expression à partir de deux points, lecture d’un tableau, fonction linéaire et proportionnalité, antécédents par la fonction carré, taxi, coefficient d’une hausse ou d’une baisse.
- Agrandissement et réduction : longueurs, aires (k²), volumes (k³), trouver k, k à partir des aires ou des volumes, maquette à l’échelle, section d’un cône, réduction ou agrandissement ?
- Sphère et boule : volume à partir du diamètre, aire arrondie, grand cercle, section à une distance du centre (Pythagore), demi-boule, volume en litres, boule dans un cube, sphère ou boule ?, rayon à partir de l’aire. Petites figures.
- Homothétie : aire de l’image, position pour un rapport négatif, trouver le rapport, coordonnées, distance OA’, rapport −1 = symétrie centrale, réduction ou agrandissement, angles conservés, périmètre.
- Correctif v12.19 : en anglais, « 0,36 » s’écrit maintenant « 0.36 » (virgule décimale de chaque langue dans les exercices de fractions et de probabilités).
- Nouvelles erreurs vannées (6 langues) : inégalité stricte, arrondi d’un nombre entier, tester une valeur, x/k, ordonnée à l’origine, antécédents de la fonction carré, linéaire = proportionnel, sens du rapport, racine du coefficient, réduction/agrandissement, échelle d’une maquette, section d’une sphère, sphère ou boule, signe du rapport, rapport −1, angles conservés.

## Version 12.19 — maths de 3e : pourcentages, statistiques, probabilités, fractions, notation scientifique

- Pourcentages et évolutions : coefficient d’une baisse, nouveau prix, évolution à partir d’un coefficient (hausse et baisse), évolution entre deux valeurs, prix initial, évolutions successives, pourcentage pour revenir au départ, croissance d’une population sur deux ans.
- Statistiques : moyenne, médiane d’un nombre pair de valeurs, étendue, moyenne pondérée, fréquence en %, note manquante pour une moyenne, médiane d’un tableau d’effectifs, effet d’un ajout de points, moyenne d’une classe (pas la moyenne des moyennes).
- Probabilités : urne, événement contraire, dé (pair, multiple de 3, premier…), somme de deux dés, tirages avec et sans remise, fréquence observée, roue à secteurs, valeur impossible.
- Fractions irréductibles : reconnaître, somme, produit, quotient, simplifier avec le PGCD, fraction égale, décimal en fraction, comparer, simplifier.
- Notation scientifique : écrire un grand et un petit nombre, quotient, produit à renormaliser, écriture décimale, comparer, vitesse de la lumière, puissances de 10, masse Terre/Lune.
- Nouvelles erreurs vannées (6 langues) : base d’une évolution, pourcentages additionnés, médiane d’un nombre pair, fréquence, décalage de la moyenne, tirage sans remise, fréquence et probabilité, bornes d’une probabilité, dénominateurs additionnés, fraction égale, comparer des fractions, comparer en notation scientifique.

## Version 12.18 — maths de 3e : algèbre et nombres, 10 types d’exercices par chapitre

- Identités remarquables : (ax + b)², (ax − b)², (ax − b)(ax + b), calcul astucieux (104², 17 × 23), différence de deux carrés développée, compléter une identité, vrai ou faux, (2x + a)² − 4x².
- Factoriser : facteur commun (nombre, x, parenthèse), a²x² − b², carrés parfaits, a² − x², (x + a)² − b², factoriser jusqu’au bout.
- Équations produit nul : facteurs à coefficients, solutions fractionnaires, x(x − a) = 0, x² = a², x² + kx = 0, nombre de solutions de (x − a)² = 0, problème.
- Fonctions linéaires et affines : image, coefficient, coefficient à partir de deux images, ordonnée à l’origine, sens de variation, tarif d’une salle de sport (image et antécédent), remise en fonction linéaire, intersection de deux droites.
- Arithmétique : décomposition en facteurs premiers, reconnaître un nombre premier, nombre de diviseurs, phares (PPCM), bouquets (PGCD), divisibilité par 3, nombre de multiples, plus petit diviseur premier, division euclidienne.
- Nouvelles erreurs vannées (6 langues) : coefficient oublié dans le carré, facteur commun mal sorti, double solution imaginaire, sens de variation, inscription oubliée, facteur non premier, impair pris pour premier, diviseurs oubliés, reste trop grand.
- Test v12.18 : 10 types par chapitre, développements et factorisations vérifiés numériquement, décompositions et divisions euclidiennes recalculées.

## Version 12.17 — maths de 3e : 10 types d’exercices et 10 exemples corrigés par chapitre (géométrie)

- Moteur : un chapitre de maths peut avoir plusieurs types d’exercices (`variantes` dans `MATHS.ajouter`) ; `MATHS.exemples(id)` en tire un exemple corrigé de chaque type, `MATHS.nbTypes(id)` les compte.
- Théorème de Thalès (3e) : 10 types — triangles emboîtés (AN, MN, AB), papillon (AN, MN), réciproque (parallèles ou non), hauteur d’un arbre par son ombre, coefficient de réduction, piège « MB au lieu de AB », coefficient donné.
- Trigonométrie (3e) : 10 types — rapports, côté opposé, adjacent, avec la tangente, hypoténuse, angle par cos, sin, tan, l’échelle contre le mur, la pente d’une rampe.
- Volumes (3e) : 10 types — cylindre, contenance en litres, hauteur d’un cylindre, cône et boule en valeur exacte, fusée (cylindre + cône), silo (cylindre + demi-boule), m³ en litres, agrandissement, aquarium rempli aux trois quarts.
- Nouvelles erreurs vannées (6 langues) : MB au lieu de AB, addition dans un papillon, réciproque, multiplier au lieu de diviser, calculatrice en radians, demi-boule, fraction du volume.
- Coin maths : un bouton 📚 à côté de chaque chapitre ouvre la fiche de cours et les exemples corrigés (avec figures) ; les fiches du camp intensif les montrent aussi.

## Version 12.16 — compteur d’appareils différents (semaine, mois)

- En plus de l’« ouverture » du jour, chaque appareil envoie au plus une « semaine » par semaine ISO et un « mois » par mois civil (même requête anonyme : type d’événement et plateforme, rien d’autre ; « Ne pas me suivre » respecté).
- Page d’administration : nouvelle section « 👥 Appareils différents » (8 dernières semaines, 6 derniers mois, par plateforme), à côté de la fréquentation quotidienne.
- `visite.php` accepte les événements `semaine` et `mois` (aucune nouvelle table : `ami_visites` suffit). Mentions légales et docs/SECURITE.md mises à jour.
- Test v5.95 étendu : trois envois à la première ouverture, rien de plus le même jour, seulement l’ouverture un autre jour de la même semaine, semaines ISO aux bords d’année.

## Version 12.15 — géologue et banque étoffés

- Niveau géologue-climatologue : 4 chapitres de plus (10 au total) — tectonique des plaques (dorsales, subduction, points chauds, preuves), histoire de la Terre et de la vie (éons, extinctions, datation), sols, altération et érosion, glaciers et cryosphère.
- Banque, finance et assurance : 4 chapitres de plus (10 au total) — l’assurance (primes, franchises, sinistres, régimes obligatoires), la finance d’entreprise (bilan, trésorerie, financements), innovation et crypto-actifs (paiements, open banking, MiCA), calculs financiers (intérêts simples et composés, actualisation, pourcentages successifs, VAN).
- 160 questions, 8 fiches de cours (français et anglais), noms et questions traduits en anglais, espagnol, allemand, italien et portugais (italien et portugais chargés à la demande). Toujours pour comprendre, jamais un conseil d’investissement personnel.
- Tests : nouveau test v12.15 ; comptes des tests v10.73 (géologue 10 chapitres) et v10.78 (banque 10 chapitres, 200 questions) mis à jour.

## Version 12.14 — juriste et astrophysicien étoffés

- Niveau juriste : 4 chapitres de plus (11 au total) — droit de la santé (droits des malades, fin de vie, dons d’organes), droit du sport (fédérations, dopage, TAS, arrêt Bosman), droit des animaux (loi de 2021, maltraitance, CITES), fiscalité (impôt sur le revenu, TVA, successions, fraude et optimisation).
- Niveau astrophysicien : 4 chapitres de plus (10 au total) — le Soleil et la météo de l’espace, astroparticules (rayons cosmiques, neutrinos), astrobiologie (zone habitable, lunes océans, biosignatures), galaxies et quasars.
- 160 questions, 8 fiches de cours (français et anglais), noms et questions traduits en anglais, espagnol, allemand, italien et portugais (italien et portugais chargés à la demande).
- Tests : nouveau test v12.14 ; comptes des tests v10.73 mis à jour (juriste 11 chapitres, astrophysicien 10).

## Version 12.13 — Niveaux généticien et géophysicien étoffés

- Niveau généticien : 4 chapitres de plus (épigénétique et régulation des gènes ; biotechnologies : PCR, séquençage, CRISPR, OGM ; génétique des bactéries et des virus ; bioéthique : tests génétiques, données, édition du génome). Nouveau domaine « Outils et biotechnologies ».
- Niveau géophysicien : 4 chapitres de plus (géodésie, GPS et satellites ; l’eau sur Terre : cycle, nappes, crues, sécheresses ; chaleur interne et géothermie ; météorologie). Nouveau domaine « Eau et océans ».
- Chaque niveau passe de 4 à 8 chapitres (Tle et Sup) ; 160 questions, 8 fiches en français et en anglais, traduites en anglais, espagnol, allemand, italien et portugais (italien et portugais chargés à la demande).
- Tests : nouveau test v12.13 ; v10.40 (320 questions par langue) et v9.8 (32 fiches d’experts) mis à jour.

## Version 12.12 — Niveau mathématicien étoffé en première

- 5 nouveaux chapitres accessibles dès la 1re (et jusqu’au supérieur) : suites et récurrence (arithmético-géométriques, sommes), dérivation et étude de fonctions, fonction exponentielle, trigonométrie (cercle, formules, équations), probabilités conditionnelles et variables aléatoires.
- La 1re passe de 4 à 9 chapitres ; 100 questions, 5 fiches de cours en français et en anglais, traduites en anglais, espagnol, allemand, italien et portugais (italien et portugais chargés à la demande).
- Tests : nouveau test v12.12 ; v10.95 (16 chapitres) et v9.8 (24 fiches d’experts) mis à jour.

## Version 12.11 — Parcoursup 2027 et orientation après le bac

- 4 nouveaux chapitres dans l’espace « Grandes écoles » (1re et Tle), domaine « Parcoursup et orientation après le bac » : calendrier et vœux, dossier / fiche Avenir / projet de formation motivé, réponses / listes d’attente / phase complémentaire (Tle), filières après le bac.
- Dates du calendrier officiel 2026-2027 (parcoursup.gouv.fr) : carte des formations le 17 décembre 2026, vœux du 18 janvier au 11 mars 2027, confirmation au 1er avril, réponses dès le 1er juin, classement des vœux en attente du 4 au 7 juin, phase complémentaire du 10 juin au 9 septembre, fin de la phase principale le 10 juillet. À revérifier chaque année.
- 80 questions, 4 fiches de cours (aussi en anglais), traduites en anglais, espagnol, allemand, italien et portugais (italien et portugais chargés à la demande).
- Tests : nouveau test v12.11 ; v10.94 et v10.96 mis à jour (12 chapitres, 240 questions par langue) ; v10.20 mis à jour pour les 6 chapitres de SVT de la v12.10.

## Version 12.10 — SVT du collège étoffée

- 6 nouveaux chapitres de 20 questions (cycle 4), chacun avec sa fiche de cours :
  alimentation, digestion et microbiote ; respiration, circulation et effort ;
  puberté, reproduction et contraception (4e-3e) ; système nerveux, sens et hygiène de vie (4e-3e) ;
  séismes, volcans, plaques et risques ; écosystèmes, biodiversité, climat et action humaine.
- 120 questions avec vannes et explications, traduites en anglais, espagnol, allemand, italien et portugais.

## Version 12.9 — Anglais niveau C2 (bilingue)

- 6 nouveaux chapitres de 20 questions dans la matière Anglais, en terminale et après le bac (domaine « Niveau C2 (bilingue) »), chacun avec sa fiche :
  idioms et proverbes ; phrasal verbs et collocations ; grammaire avancée (inversion, subjonctif, phrases clivées, participiales) ;
  nuances, faux amis et registre ; formation des mots et transformations (format Cambridge C2 Proficiency) ;
  rhétorique, figures de style et analyse littéraire.
- Questions traduites en espagnol, allemand, italien et portugais (les réponses anglaises restent en anglais).

## Version 12.8 — Spécialité maths de terminale complétée

- 6 notions de plus dans le coin maths (questions fabriquées, corrections calculées, une vanne par erreur classique, 6 langues), chacune avec sa fiche :
  suites (théorème des gendarmes, comparaison, convergence monotone) ; dériver avec ln (ln(u), x ln(x)) ;
  dénombrement (k-uplets, permutations, arrangements) ; orthogonalité et normes dans l’espace ;
  équation cartésienne d’un plan (et appartenance d’un point) ; valeur moyenne d’une fonction.
- Les nouvelles notions sont rangées dans les trimestres de spé maths de terminale (entraînements et contrôles).

## Version 12.7 — LV2 du collège étoffée (espagnol et allemand)

- 6 nouveaux chapitres de 20 questions (cycle 4), chacun avec sa fiche de cours :
  espagnol et allemand : la maison, les repas, les vêtements et les achats ;
  la ville, les voyages, les transports et la météo ;
  questionner, raconter, donner son avis, l’accent tonique (espagnol) ou la prononciation (allemand), en 4e-3e.
- Les questions sont traduites pour les élèves qui jouent dans une autre langue (anglais, italien, portugais, et allemand pour l’espagnol, espagnol pour l’allemand) ;
  les réponses restent dans la langue apprise.

## Version 12.6 — EPS du collège étoffée

- 6 nouveaux chapitres de 20 questions, chacun avec sa fiche de cours :
  sports collectifs (handball, basket, football, volley, rugby : règles et tactique) ;
  athlétisme (courses, relais, haies, sauts, lancers) ;
  endurance et entraînement (fréquence cardiaque, VMA, échauffement, récupération, sommeil) ;
  rôles et arbitrage (arbitre, juge, coach, observateur, parade, assurage, fair-play) ;
  olympisme et culture sportive (Jeux olympiques et paralympiques, Paris 2024, valeurs, antidopage) ;
  santé et bien-être (60 minutes d’activité par jour, sommeil, écrans, alimentation, posture, sécurité, 112).
- 120 questions avec vannes et explications ; questions et noms traduits en anglais, espagnol, allemand, italien et portugais.

## Version 12.5 — Arts du collège étoffés : arts plastiques, musique, histoire des arts, oral du brevet, image

- 6 nouveaux chapitres de 20 questions, chacun avec sa fiche de cours :
  arts plastiques du cycle 4 (représentation, matérialité, l’œuvre, l’espace et le spectateur) ;
  éducation musicale — chanter, jouer, lire le rythme et créer (voix, notation, MAO) ;
  éducation musicale — repères d’histoire de la musique et musiques du monde ;
  histoire des arts des XXe et XXIe siècles (art moderne, architecture, cinéma, design) ;
  analyser une œuvre et réussir l’oral du brevet (15 minutes : 5 d’exposé et 10 d’entretien ; noté sur 20 : 8 pour l’expression, 12 pour le sujet) ;
  image, cinéma et photographie (cadrage, plans, montage, retouche).
- 120 questions avec vannes et explications ; questions et noms traduits en anglais, espagnol, allemand, italien et portugais.

## Version 12.4 — Technologie au collège selon le programme 2024

- Programme de technologie du cycle 4 (BO n° 9 du 29 février 2024 ; en 5e et 4e depuis 2024 et 2025, en 3e depuis la rentrée 2026) : 7 nouveaux chapitres de 20 questions, rangés par thème du programme.
- Objets et systèmes techniques (OST) : besoins, fonctions et évolution des objets ; intelligence artificielle, numérique et usages responsables (4e-3e) ; utilisateurs, ergonomie, cycle de vie et développement durable.
- Structure, fonctionnement, comportement (SFC) : chaîne d’énergie, transmissions et matériaux ; chaîne d’information, données et réseaux (4e-3e) ; pannes, réparation, fabrication et sécurité à l’atelier.
- Création, conception, réalisation, innovations (CCRI) : programmer, mener un projet, tester et valider.
- 140 questions avec vannes et explications, 7 fiches de cours, questions et noms traduits en anglais, espagnol, allemand, italien et portugais.

## Version 12.3 — La progression reste sur l’appareil, avec des copies automatiques

- Choix confirmé : la progression et la sauvegarde restent sur le téléphone ou l’ordinateur de la personne. Pas de compte en ligne, rien n’est envoyé sur un serveur.
- Copies automatiques : une fois par jour, une copie de la progression est rangée dans la base locale du navigateur (IndexedDB) ; les 3 dernières sont gardées. Dans « Réglages », « Revenir à la copie du… » (deux appuis pour confirmer) restaure une copie avec les mêmes contrôles stricts qu’un fichier ; une copie abîmée ne touche à rien.
- Fichier de sauvegarde : la date du dernier fichier s’affiche, avec un rappel discret au-delà de 30 jours ; elle revient avec une restauration.
- Textes traduits dans les 5 langues.

## Version 12.2 — Section internationale : Connaissance du monde et ACL selon le programme officiel

- Connaissance du monde : 3 chapitres sur les portails thématiques officiels (arrêté du 24 septembre 2021) — penser la société, habiter le monde, construire un avenir commun — et 1 chapitre sur le projet mené avec un partenaire international et l’oral de 20 minutes sans préparation (exposé puis échange, support obligatoire, jury de deux professeurs).
- Approfondissement culturel et linguistique (ACL) : Shakespeare approfondi, le roman britannique de Jane Austen à Kazuo Ishiguro, et les épreuves (écrit de 4 heures : résumé, commentaire, essai ; oral ; note de service du 3 septembre 2026, session 2027).
- 7 chapitres, 140 questions en anglais avec vannes et règles, 7 fiches de cours en anglais ; noms traduits dans les 5 langues.
- Rangement : deux domaines distincts, « Connaissance du monde » et « Approfondissement culturel et linguistique (ACL) », à la place du domaine « BFI » fourre-tout. « Le BFI en bref » précise le format des épreuves.

## Version 12.1 — Études de santé mieux rangées, médecine clinique à 16 spécialités

- Médecine clinique et internat : 6 nouveaux chapitres (hématologie et cancérologie ; dermatologie ; ORL et ophtalmologie ; rhumatologie et orthopédie ; urgences et réanimation ; gériatrie, douleur et soins palliatifs), soit 120 questions expliquées et 6 fiches de cours ; 16 chapitres rangés en 5 domaines (spécialités d’organes et sang ; cerveau, sens et santé mentale ; peau, os et articulations ; urgences, infections et âges de la vie ; accès à l’internat).
- Études d’infirmier (IFSI) : les 10 leçons IFSI quittent « Médecine » et rejoignent la matière infirmière, renommée « Études d’infirmier (IFSI) » (16 chapitres au même endroit, avec l’examen blanc, les calculs de doses et les études de documents). La progression déjà faite et le carnet d’erreurs suivent.
- « Médecine » devient « Médecine : PASS, LAS et premières années », avec ses domaines dans l’ordre des études (le corps humain, sciences fondamentales, médicaments et santé publique, clinique, sciences humaines, orientation).
- Questions, noms des chapitres et des domaines traduits en anglais, espagnol, allemand, italien et portugais.

## Version 12.0 — Gratuit et Plus bien définis, PayPal et Mollie préparés, administration rendue invisible

- Gratuit / Plus : l’écran ✨ Plus montre un tableau en deux colonnes, calculé à partir des réglages de l’offre (jamais en décalage). Répartition par défaut : toutes les matières, questions et fiches gratuites, 2 profils gratuits ; dans Plus : examens blancs, annales et concours blancs, niveaux experts, salon en ligne, professeur IA et plumes, jusqu’à 6 profils. Elle ne s’applique que lorsque le payant est allumé : pendant la phase de test, tout reste gratuit.
- Deux nouveaux coins réglables dans l’admin : « Examens blancs, annales et concours blancs » et « Niveaux experts ».
- Moyens de paiement : Stripe, PayPal et Mollie (carte, virement SEPA, Apple Pay, Bancontact) se cochent dans l’admin. PayPal et Mollie vendent des pass prépayés (1 mois, 12 mois, à vie) ; le prix vient du serveur, chaque paiement est relu chez le prestataire et compté une seule fois ; montant différent ou abonnement déjà en cours : rien n’est ouvert et l’admin le signale. Jamais proposés dans l’appli des stores. Préparés et éteints : il faut les clés dans la configuration du serveur.
- Offrir la gratuité : toujours possible depuis l’admin (accès offerts à un code, codes cadeaux).
- Administration : la procédure n’est plus dans le dépôt public ; le coin admin répond « page introuvable » tant qu’il n’est pas branché, et peut être limité à certaines adresses IP ; le générateur d’offre local n’est plus publié sur le site.
- Correction : « Enregistrer et publier » de l’offre dans l’admin plantait (constante déclarée trop tard) ; c’est réparé et testé.

## Version 11.9 — Mots de passe préparés (Espace parents et profils), pas encore allumés

- Tout est prêt mais éteint : l’interrupteur `MOTS_DE_PASSE` (js/config-site.js) reste à `false` pendant la phase de test. Tant qu’il est éteint, rien ne change pour les testeurs (porte calcul de l’Espace parents, profils ouverts sans mot de passe). Une fois allumé :
  - Espace parents : un vrai mot de passe parent (8 caractères au moins, confirmé) remplace la multiplication. Il est choisi à la première visite par un adulte.
  - Code de secours (12 caractères) affiché une seule fois pour choisir un nouveau mot de passe en cas d’oubli ; on peut en refaire un depuis l’Espace parents.
  - L’Espace parents se referme après 15 minutes sans activité, ou avec « Fermer l’Espace parents » ; 5 essais ratés imposent 30 secondes d’attente.
  - Chaque profil peut avoir son mot de passe (facultatif, 4 caractères au moins) : il est demandé avant d’ouvrir le profil, de le modifier ou de le supprimer ; le mot de passe parent l’ouvre aussi. Les profils protégés portent un 🔒 dans « Qui joue ? ».
  - Sécurité : seules des empreintes PBKDF2-SHA-256 (sel aléatoire, 150 000 tours) sont gardées sur l’appareil, jamais les mots de passe. Ces verrous protègent la famille ; ils n’ouvrent jamais Plus, qui reste un certificat signé par le serveur.
- Aucun accès d’administration n’apparaît dans l’appli.

## Version 11.8 — LLCER allemand : nouvelle spécialité, traduite dans les 5 langues

- Nouvelle matière « LLCER allemand (spécialité) », avec sa carte dans les spécialités du lycée, alignée sur le programme officiel : en première, « Les imaginaires » (contes des Grimm, romantisme, Hoffmann, Kafka, expressionnisme) et « Représentations et expressions de la mémoire » (mur de Berlin, RDA, travail de mémoire) ; en terminale, « Formes et fondements des liens sociaux », « Voyages : circulation des hommes et des idées », « L’espace germanophone et ses mythologies » (Nibelungen, Lorelei, Barberousse).
- Un chapitre sur l’espace germanophone (Autriche, Suisse, dialectes, arts), un chapitre de langue (cas, place du verbe, subjonctif II, faux amis) et un chapitre sur l’épreuve du bac (synthèse sur 16 points, traduction ou transposition sur 4 points, dossier et oral, AbiBac).
- 8 chapitres, 160 questions expliquées, une fiche de cours par chapitre ; questions et noms traduits en anglais, espagnol, allemand, italien et portugais.

## Version 11.7 — LLCER espagnol : nouvelle spécialité, traduite dans les 5 langues ; cartes « Pour aller plus loin » mieux ciblées

- Nouvelle matière « LLCER espagnol (spécialité) », avec sa carte dans les spécialités du lycée, alignée sur le programme officiel : en première, « Circulation des hommes et circulation des idées » (voyages et exils, mémoire) et « Diversité du monde hispanophone » ; en terminale, « Représentations culturelles : entre imaginaires et réalités », « Dominations et insoumissions », « L’Espagne et l’Amérique latine dans le monde » ; plus la langue pour traduire et l’épreuve du bac (synthèse sur 16 points, traduction ou transposition sur 4 points, dossier et oral).
- 8 chapitres, 160 questions expliquées, une fiche de cours par chapitre ; questions et noms traduits en anglais, espagnol, allemand, italien et portugais.
- « Pour aller plus loin » : les sujets rédigés STMG et STI2D ne s’affichent plus au niveau mathématicien ; « Mes trimestres » est masqué après le bac ; les études de documents ne parlent plus de brevet et de bac après le bac (médecine, IFSI).

## Version 11.6 — Sciences de l’ingénieur et LLCER anglais étoffés, traduits dans les 5 langues

- 6 nouveaux chapitres de SI : en première, matériaux et procédés, CAO et lecture de plans, capteurs et mesure ; en terminale, actionneurs et motorisation, données et intelligence artificielle, robotique et systèmes autonomes.
- 4 nouveaux chapitres de LLCER anglais : en première, la nouvelle (short story) et le théâtre de Shakespeare à Beckett ; en terminale, la poésie du romantisme à Heaney et les littératures du monde anglophone.
- 200 questions expliquées, avec les calculs vérifiés (masse volumique, puissance, rendement, énergie cinétique, échos ultrasonores) et les œuvres datées.
- Une fiche de cours par chapitre (essentiel, exemple corrigé, méthode, pièges, vanne de Plumo).
- Questions et noms des chapitres traduits en anglais, espagnol, allemand, italien et portugais.

## Version 11.5 — Latin et grec (LCA) étoffés de la 5e au lycée, traduits dans les 5 langues

- 10 nouveaux chapitres : en 5e, la vie quotidienne à Rome, dieux et héros, premiers mots et étymologie ; en 4e, les trois premières déclinaisons, les conjugaisons (présent, imparfait, futur, parfait), Rome des rois à la République ; en 3e, l’Empire romain, lire et écrire le grec, Athènes, Sparte, le théâtre et les Jeux ; au lycée, Homère, la tragédie, l’histoire et la philosophie grecques en textes.
- 200 questions expliquées, avec les formes latines et grecques vérifiées (cas, terminaisons, temps primitifs, alphabet).
- Une fiche de cours par chapitre (essentiel, exemple corrigé, méthode, pièges, vanne de Plumo).
- Questions et noms des chapitres traduits en anglais, espagnol, allemand, italien et portugais.

## Version 11.4 — HGGSP approfondie en première et en terminale, traduite dans les 5 langues

- 9 nouveaux chapitres d’approfondissement : en première, démocratie, puissances, frontières, information, États et religions ; en terminale, guerre et paix, patrimoine, environnement, connaissance.
- 180 questions expliquées, avec des repères datés vérifiés (Constitution de 1958, réunification allemande, Charte de l’ONU, loi Malraux, Accord de Paris, RGPD…).
- Une fiche de cours par chapitre (essentiel, exemple corrigé, méthode, pièges, vanne de Plumo).
- Questions et noms des chapitres traduits en anglais, espagnol, allemand, italien et portugais.

## Version 11.3 — SES de première étoffées, traduites dans les 5 langues

- 9 nouveaux chapitres, un par question du programme de première : marché concurrentiel, marchés imparfaitement concurrentiels, défaillances du marché, financement de l’économie, monnaie, socialisation, liens sociaux et déviance, opinion publique et vote, assurance, protection sociale et gouvernance des entreprises.
- 180 questions expliquées, dont des calculs vérifiés (prix d’équilibre, surplus, élasticité, coût marginal, intérêts, taux d’autofinancement, inflation, abstention, prime pure).
- Une fiche de cours par chapitre (essentiel, exemple corrigé, méthode, pièges, vanne de Plumo).
- Questions et noms des chapitres traduits en anglais, espagnol, allemand, italien et portugais.

## Version 11.2 — SVT de seconde et HLP de première étoffées, traduites dans les 5 langues

- SVT de seconde : 4 nouveaux chapitres (cellules et métabolisme, biodiversité et évolution, paysages et sols, sexualité et microorganismes), 20 questions expliquées chacun.
- HLP de première : 6 chapitres, un par entrée du programme (les pouvoirs de la parole ; les représentations du monde), 20 questions chacun.
- Une fiche de cours par chapitre (essentiel, exemple corrigé, méthode, pièges, vanne de Plumo) ; questions et noms des chapitres traduits en anglais, espagnol, allemand, italien et portugais (mêmes pièges, mêmes explications).

## Version 11.1 — Enseignement scientifique (1re et terminale)

- **Nouvelle matière 🔬 Enseignement scientifique**, le tronc commun scientifique de toute la voie générale (coefficient 6 au bac et au BFI). Elle manquait : sans spécialité scientifique, un élève de 1re ou de terminale n’avait presque rien en sciences.
- **Première** (programme de 2019), 8 chapitres : éléments chimiques et radioactivité ; cristaux et cellule vivante ; rayonnement solaire et bilan radiatif ; photosynthèse et bilan thermique du corps ; forme et âge de la Terre ; la Terre dans l’Univers ; le son et l’audition ; gammes musicales et numérisation du son.
- **Terminale**, 7 chapitres : atmosphère, vie et cycle du carbone ; système climatique et climat du futur ; énergie, choix de développement et impacts ; deux siècles d’électricité (production, transport, rendements) ; biodiversité et évolution ; évolution humaine ; modèles démographiques et intelligence artificielle.
- **300 questions**, chacune avec trois pièges, une vanne par piège et une explication d’au moins 40 caractères ; nombreux calculs (demi-vie, loi de Wien, albédo, Ératosthène, décibels, numérisation, rendements, Hardy-Weinberg, croissance exponentielle), tous vérifiés.
- **15 fiches de cours** (l’essentiel, un exemple corrigé en 4 étapes, méthode, pièges, vanne de Plumo).
- Noms de la matière, des thèmes et des chapitres dans les 5 langues ; les questions et les fiches restent en français pour l’instant (traductions dans une version suivante).
- Carte « 🔬 Enseignement scientifique (1re, Tle) » dans l’écran des matières. Un test v11.1.

## Version 11.0 — Section internationale : BFI et admission au lycée Camille-Pissarro

D’après les documents présentés par le lycée Camille-Pissarro (section internationale britannique), transmis par l’utilisateur.
- **Épreuves de fin de terminale du BFI** : littérature (écrit 4 h, oral 15 min), histoire-géographie en DNL (écrit 4 h, oral 15 min), connaissance du monde (oral 20 min).
- **Coefficients du BFI** (total 148) : spécialités de terminale 32, connaissance du monde 20, ACL 20, histoire-géographie DNL 20, français 10, Grand oral 10, philosophie 8, spécialité de 1re 8, EPS 6, enseignement scientifique 6, LVB 6, EMC 2. L’épreuve anticipée de mathématiques (2026) ne figure pas sur le document : l’écran le signale.
- **Calculateur de moyenne** : l’élève entre ses notes, la moyenne pondérée se met à jour (notes gardées sur l’appareil).
- **Admission en seconde internationale, rentrée 2027** (affiché en 3e) : réunion d’information le 1er décembre 2026, dossier le 22 février 2027, oral du 15 au 19 mars, écrit le 31 mars, résultats en juin, avec un compte à rebours ; **dossier à cocher** (fiche de renseignements avec photo, courte lettre des parents, bulletins de 4e et de 3e, deux travaux écrits) et lien vers le site du lycée.
- **Les 4 étapes** (la section est-elle faite pour toi, postuler, passer les épreuves, Affelnet : section internationale en premier vœu, dérogation si admis), **format des épreuves d’admission** (écrit d’1 h : texte avec questions de compréhension et paragraphe de 150 mots ; oral de 15 min en groupes de 2 ou 3 : questions, conversation, lecture à voix haute) et **conseils de préparation** du lycée (The Coral Island de R. M. Ballantyne, Vocable, English Grammar in Use, participer en classe, 20 minutes par jour de films ou séries sous-titrés en anglais).
- **Écrit d’admission blanc** (1 h chronométrée, texte original en anglais, 5 questions, paragraphe avec compteur de mots) et **oral d’admission blanc** (15 min, 8 questions de conversation, lecture à voix haute) : entraînements maison, signalés comme tels, rien n’est envoyé ni enregistré.
- Textes en 5 langues ; un test v11.0.

## Version 10.99 — Programmes italien et espagnol étoffés

- **14 nouveaux chapitres, 280 questions**, rédigés dans la langue du pays. Jusqu’ici, chaque matière d’un programme étranger n’avait qu’un chapitre pour le collège et un pour le lycée.
  - Italie : italiano (lessico, testi, miti e poesia ; autori, generi e tipologie A, B, C), storia (Roma antica, scoperte, rivoluzioni, geografia d’Italia ; Novecento, guerra fredda, Italia repubblicana, Costituzione, Unione europea), scienze (corpo umano, ecosistemi, energia ; chimica organica, genetica, onde, elettromagnetismo), filosofia (etica, politica, conoscenza, filosofi italiani).
  - Espagne : lengua (acentuación, léxico, textos, literatura medieval y del XIX ; Siglo de Oro, siglos XVIII-XX, boom, sintaxis, comentario crítico), historia (prehistoria, al-Ándalus, Edad Moderna, geografía ; siglos XIX y XX, Transición, Constitución de 1978, mundo contemporáneo), ciencias (cuerpo humano, ecosistemas, energía ; metabolismo, biotecnología, química orgánica, física moderna), filosofía (lógica, ética, política, pensamiento en español).
- Chaque matière a maintenant deux chapitres par classe (la philosophie, au lycée seulement, en a deux en terminale) ; chaque question a trois pièges avec leur vanne et une règle d’au moins 25 caractères.
- **Une fiche de cours par nouveau chapitre**, dans la langue du pays (14 fiches).
- Outil : `AMI_PAYS_PROGRAMMES.etoffer(matière, chapitre)` dans js/pays-commun.js, pour ajouter un chapitre à une matière d’un autre pays (nom repris dans toutes les langues de l’interface).
- Tests : un test v10.99 ; comptes des tests v6.80 et v6.81 mis à jour. Allemagne, États-Unis et Portugal suivront.

## Version 10.98 — Arts et EPS du collège étoffés

- **6 nouveaux chapitres, 120 questions** : en 6e et en 5e, les arts et l’EPS n’avaient que deux chapitres. Chaque classe du collège en a maintenant au moins quatre dans chacune des deux matières.
  - Arts : arts plastiques 6e-5e (support, médium, outil, cadrage, point de vue, objet détourné, in situ), éducation musicale de la 6e à la 3e (timbre, tempo, nuances, ostinato, canon, formes, familles d’instruments, voix), histoire des arts 5e-4e (roman, gothique, Renaissance, baroque, classicisme, romantisme, réalisme, impressionnisme, présenter une œuvre).
  - EPS de la 6e à la 3e : savoir nager et pleine nature (ASNS, nages, course d’orientation, escalade et assurage), gymnastique, acrosport, danse et cirque, sports de raquette et de combat (badminton, tennis de table, judo et son code moral).
- Chaque question a ses trois pièges, chacun avec sa vanne propre (aucune vanne réduite à « Non. »), et une explication d’au moins 40 caractères.
- **Une fiche de cours par chapitre** (l’essentiel, un exemple en 4 étapes, la méthode, les pièges, une vanne de Plumo), en français et en anglais.
- **Traductions** : les 120 questions et les noms des chapitres en anglais, espagnol, allemand, italien et portugais (du Portugal). Anglais, espagnol et allemand chargés au démarrage, italien et portugais à la demande.
- Tests : un test v10.98 (niveaux, banques, fiches, 5 langues, au moins 4 chapitres par classe) ; comptes des tests v10.35 et v10.37 mis à jour.

## Version 10.97 — « Vérifier la note » : panne de l’IA expliquée et mieux évitée

- **Réponse coupée** : sur une copie longue (histoire-géo, plusieurs pages), la réponse de l’IA pouvait dépasser la longueur permise ; le JSON arrivait coupé et l’élève voyait « code 502 · ia_indisponible ». La réponse peut maintenant être deux fois plus longue (16 000 jetons) et, si elle est encore coupée, le serveur redemande aussitôt une version courte.
- **Pannes passagères** : délai dépassé, IA surchargée (429, 500, 502, 503, 529) → une seule nouvelle tentative, deux secondes plus tard. Un refus net (clé, modèle, requête) n’est pas répété.
- **Raison visible** : toutes les fonctions d’IA (vérification, contrôles, leçons, devoirs, copies, corrections, vannes, orientation) renvoient avec « ia_indisponible » un « detail » sans aucun secret : `delai_ou_reseau`, `reponse_trop_longue`, `reponse_vide`, `reponse_illisible`, ou `http <code> <type> <message>` tel que l’API le donne (nettoyé). Il s’affiche après le code d’erreur et part aussi dans le journal d’erreurs PHP avec le nom du modèle.
- Si l’IA a mis trop de temps, l’élève lit un conseil concret : réessayer avec moins de pages à la fois. Les plumes restent rendues à chaque échec.
- Tests : 4 vérifications serveur de plus (réponse coupée puis version courte, surcharge puis réussite, refus non répété avec détail nettoyé, détail d’une réponse illisible) et un test d’affichage.

## Version 10.96 — Grandes écoles dans les 5 langues

- **800 questions traduites** : les 8 chapitres de la matière 🏛️ Grandes écoles (160 questions) en anglais, espagnol, allemand, italien et portugais (du Portugal), dans le même ordre que les banques françaises. Les vannes sont relues par le juge.
- Les noms officiels d’établissements, de concours et de diplômes restent en français (École polytechnique, Université Paris-Saclay, licence portail santé…) : ce sont eux que l’élève retrouvera sur les sites officiels.
- **Les 8 fiches de cours** de la matière existent aussi en anglais.
- Fiche de physique : la démonstration de la vitesse de la lumière est remise dans l’ordre logique (rotationnel de Maxwell-Faraday, puis identité vectorielle et Maxwell-Ampère).
- Comme les autres traductions italiennes et portugaises, elles se chargent seulement quand l’interface passe dans l’une de ces langues.

## Version 10.95 — Relecture de toutes les matières, niveau mathématicien étoffé

Après relecture des écrans de toutes les matières (250 couples matière × classe), corrections et ajouts :
- **Chapitres « Par thème » quasi vides masqués** : un chapitre « Par thème » n’apparaît plus dans une classe que s’il y a au moins 10 questions de cette classe (au lieu de 4). Une trentaine de doublons de 4 à 9 questions disparaissent en physique-chimie, histoire et SVT. Aucune question supprimée : elles restent dans leurs chapitres d’origine.
- **Chapitres de 1re retirés de la terminale** : SES « Marchés, monnaie, socialisation », HGGSP « Puissance, frontières, ONU », HLP « Les pouvoirs de la parole, les représentations du monde » et ST2S « Physique-chimie pour la santé » (spécialité de 1re seulement) restent en 1re.
- **Lien vers la spécialité** : en 1re et en terminale, l’écran de physique-chimie et celui de SVT proposent d’ouvrir la spécialité, qui contient le programme complet de la classe.
- **Niveau mathématicien étoffé** : 6 chapitres de plus (120 questions), chacun avec sa fiche de cours en français et en anglais. En 1re et au-delà : inégalités et majorations ; polynômes ; géométrie (produit scalaire, droites, cercles, espace). En terminale et dans le supérieur : dénombrement ; intégration ; matrices et chaînes de Markov. La 1re passe de 1 à 4 chapitres, la terminale et le supérieur de 5 à 11.
- **ST2S, physique-chimie pour la santé** : de 9 à 20 questions (concentrations, dilutions, doses, pH, sérum physiologique, échographie, rayons X).
- Tout est traduit dans les 5 langues de l’interface (131 questions par langue) ; l’italien et le portugais se chargent à la demande.

## Version 10.94 — Espace grandes écoles

- **Nouvelle matière 🏛️ Grandes écoles** (terminale et supérieur) : 8 chapitres de 20 questions, chacun avec sa fiche de cours.
  - Les établissements : l’École polytechnique (concours, Bachelor, cycle ingénieur), l’Université Paris-Saclay, l’Université Paris Cité (avec la licence portail santé de la rentrée 2027).
  - Le niveau concours (supérieur) : maths (algèbre, analyse, probabilités), physique (ondes, Maxwell, thermodynamique, quantique), informatique (algorithmes, graphes, SQL).
  - La méthode : khôlles, écrits de 4 h, oraux, ADS de l’X, TIPE ; l’orientation après le bac.
- **Espace grandes écoles** sur l’écran de la matière : concours blanc de 40 questions en 60 minutes (sans vanne, corrigé à la fin), révision avec les vannes de Plumo, liens vers les sites officiels.
- **Conseiller d’orientation** : on coche sa classe, sa voie, ses spécialités, ses goûts et ce qu’on vise ; des pistes s’affichent tout de suite, calculées sur l’appareil. Avec le serveur, « 🤖 Demander à Plumo » les commente (`serveur-php/orientation.php`). Seuls ces choix et une question courte partent.
- **Veille du supérieur** : nouveau système `sp` (polytechnique.edu, universite-paris-saclay.fr, u-paris.fr, enseignementsup-recherche.gouv.fr, Parcoursup). Ce qu’elle lit n’est **jamais publié sans la validation d’un adulte**, même si la configuration autorise la publication automatique ailleurs. Les fiches validées s’affichent dans « 📰 Ce qui change ».
- Les noms de la matière, des chapitres et des domaines sont traduits dans les 5 langues de l’interface ; les questions sont pour l’instant en français (le drapeau 🇫🇷 le signale).
- Serveur : `orientation.php` et la veille du supérieur ont leurs tests (`npm run test:serveur`, 116 vérifications).
- Faits vérifiés en décembre 2026 sur les sites officiels : notice du concours 2026 de l’X, statistiques du concours 2025, classement de Shanghai 2026, décrets de l’Université Paris Cité, annonce de la licence portail santé.

## Version 10.93 — SI et LLCER anglais en italien et en portugais

- **1 200 questions traduites** : les 30 chapitres de sciences de l'ingénieur et de LLCER anglais (600 questions) en italien, puis en portugais (du Portugal).
- Même ordre que les banques françaises ; les vannes sont relues par le juge.
- Dans le chapitre de traduction, les réponses attendues restent en français, puisqu'on traduit vers le français.
- Comme les autres traductions italiennes et portugaises, elles se chargent seulement quand l'interface passe dans l'une de ces langues, et restent disponibles hors connexion.
- Ces deux matières sont désormais traduites dans les 5 langues de l'interface.

## Version 10.92 — SI et LLCER anglais en espagnol et en allemand

- **1 200 questions traduites** : les 30 chapitres de sciences de l'ingénieur et de LLCER anglais (600 questions) en espagnol, puis en allemand.
- Même ordre que les banques françaises ; les vannes sont relues par le juge.
- Dans le chapitre de traduction, les réponses attendues restent en français, puisqu'on traduit vers le français.
- Les deux langues se chargent au démarrage, comme l'anglais.

## Version 10.91 — SI et LLCER anglais en anglais

- **600 questions traduites en anglais** :
  - sciences de l'ingénieur : 16 chapitres, 320 questions ;
  - LLCER anglais : 14 chapitres, 280 questions.
- Même ordre que les banques françaises ; les vannes sont relues par le juge.
- Dans le chapitre de traduction, les réponses attendues restent en français, puisqu'on traduit vers le français.
- Les questions se chargent au démarrage, comme les autres traductions anglaises.

## Version 10.90 — LLCER anglais, ST2S avec les spécialités, bacs blancs enrichis

- **LLCER anglais devient une matière de spécialité complète** : 14 chapitres de 20 questions (280 questions), chacun avec sa fiche de cours.
  - Première : « Imaginaires » (imagination visionnaire, imaginaires effrayants, utopies et dystopies) et « Rencontres » (amour et amitié, relation à l'autre).
  - Terminale : « Arts et débats d'idées », « Expression et construction de soi », « Voyages, territoires, frontières ».
  - Les 12 œuvres du programme limitatif 2026-2028 (BO n° 21 du 21 mai 2026).
  - Méthode : traduction, synthèse, analyse d'un texte ou d'un film, épreuve du bac (écrit de 3 h 30, oral de 20 minutes).
- **ST2S apparaît aussi dans « Spécialités du lycée »**, à côté de SI et de LLCER anglais.
- **Bacs blancs enrichis** :
  - SI : un deuxième sujet calculé (monte-charge : puissance, dynamique, résistance des matériaux, asservissement), tiré au hasard avec le catamaran ;
  - LLCER : un exercice « Œuvres, thématiques et analyse » qui puise dans les nouvelles banques.
- Noms des chapitres en anglais, espagnol, allemand, italien et portugais ; les questions sont pour l'instant en français. À faire relire par un professeur d'anglais.

## Version 10.89 — Sciences de l'ingénieur

- **Les sciences de l'ingénieur (SI) deviennent une matière de spécialité complète**, avec une carte dans « Spécialités du lycée ».
- **16 chapitres de 20 questions (320 questions)**, chacun avec sa fiche de cours :
  - première : analyse d'un produit et SysML, chaînes de puissance et d'information, statique, cinématique, énergie, électricité, information numérique, réseaux ;
  - terminale : dynamique, résistance des matériaux, asservissements, stockage de l'énergie, expérimenter et simuler, sciences physiques ;
  - projet en équipe et Grand oral ; épreuve du bac 2027.
- Les trimestres de 1re et de Tle se construisent automatiquement.
- Le bac blanc de SI affiche la règle 2027 : écrit de SI × 0,5, sciences physiques × 0,25, partie pratique × 0,25.
- Noms des chapitres en anglais, espagnol, allemand, italien et portugais ; les questions sont pour l'instant en français. À faire relire par un professeur de SI.

## Version 10.88 — SVT de spécialité en italien et en portugais

- **700 questions de SVT de spécialité traduites** :
  - terminale en italien : 13 chapitres, 260 questions ;
  - terminale en portugais : 13 chapitres, 260 questions ;
  - première en portugais : 9 chapitres, 180 questions.
- La SVT de spécialité est maintenant disponible dans les six langues, en première comme en terminale.
- Les questions se chargent à la demande et restent disponibles hors connexion.

## Version 10.87 — Portugais

- **1 220 questions traduites en portugais** (portugais d'Europe), dans les 61 chapitres ajoutés en 2026 :
  - juriste, astrophysicien, géologue ;
  - physique-chimie et SVT de spécialité ;
  - médecine clinique, infirmier, banque.
- Les questions se chargent à la demande, comme les autres traductions portugaises, et restent disponibles hors connexion.
- Les vannes sont validées et les noms des chapitres sont en portugais.
- Tests v10.87.

## Version 10.86 — Petites figures des exercices

- **📐 Une figure à côté de l'énoncé** quand l'exercice en a besoin. Elle montre la situation, jamais la réponse : l'inconnue est notée « ? ».
- **Maths (6e → Terminale)** :
  - rectangles, triangles avec leurs angles, hauteur d'un triangle ;
  - Pythagore et sa réciproque, cosinus, trigonométrie, Thalès (droites parallèles marquées) ;
  - parallélogrammes, triangle isocèle, médiatrice, bissectrice, droites parallèles et sécante, angles adjacents ;
  - cercles et disques (rayon ou diamètre), axes de symétrie ;
  - pavé, cylindre, cône, pyramide et boule en perspective ;
  - droites graduées, points dans un repère orthonormé, cercle dans un repère ;
  - courbe et tangente, aire sous la courbe pour les intégrales ;
  - diagramme en barres, boîte à moustaches.
- **Maths du Royaume-Uni** : aires, volumes, angles et Pythagore.
- **Physique-chimie** :
  - circuits en série et en dérivation (lampes, ampèremètre) ;
  - loi d'Ohm avec voltmètre « U = ? » ;
  - puissance électrique.
- Les figures se dessinent sur l'appareil (SVG, sans image à télécharger), marchent hors connexion et gardent la même figure dans toutes les langues.
- Corrigé : le comptage des traductions italiennes chargées à la demande oubliait les fichiers dont le nom contient un chiffre (tests v8.7 et paquet).
- Tests v10.86.

## Version 10.85 — Italien, calculatrice et brouillon

- **1 220 questions traduites en italien** (61 chapitres des ajouts 2026 : juriste, astrophysicien, géologue, physique-chimie et SVT de spécialité, médecine clinique, infirmier, banque), chargées à la demande comme les autres traductions italiennes.
- **🧮 Calculatrice** : un bouton qui n’apparaît que sur les questions avec des calculs (maths, physique-chimie, calculs de doses, banque…). Pavé tactile, virgule, parenthèses, puissance, racine et pourcentage, sans `eval`.
- **✍️ Brouillon** : un petit espace pour rédiger à côté de chaque question, gardé jusqu’à la fin de la série, ni noté ni envoyé.
- Textes traduits dans les 5 langues. Tests v10.85.

## Version 10.84 — Chrono réglable par l’élève

- **Contrôles** (trimestres, veille de contrôle, mon contrôle, stages) : avant la 1re question, l’élève choisit la durée de ses contrôles habituels (15, 20, 30, 40, 45, 55 min, 1 h, 1 h 30, 2 h, plus la durée proposée) ou **sans chrono**.
- **Examens blancs** (bac blanc, concours infirmier, avocat, épreuves étrangères et section internationale) : le **temps national** est proposé par défaut ; l’élève peut prendre un **tiers-temps** s’il y a droit, ou couper le chrono pour s’entraîner. La partie rédigée suit ce choix.
- Le dernier choix est retenu sur l’appareil (un pour les contrôles, un pour les examens). La note reste sur 20 dans tous les cas.
- Réglages traduits dans les 5 langues de l’appli. Nouveau test v10.84.

## Version 10.83 — Les ajouts de 2026 traduits en allemand

- **1 220 questions traduites en allemand** (61 chapitres), dans le même ordre que les banques françaises, avec leurs vannes et leurs explications : juriste, astrophysicien, géologue-climatologue, physique-chimie de spécialité, SVT de spécialité, médecine clinique, infirmier et banque-finance.
- En allemand, ces chapitres ne portent plus le drapeau 🇫🇷. Un test le vérifie (v10.83).
- Prochaine étape : italien et portugais, chargés à la demande.

## Version 10.82 — Les ajouts de 2026 traduits en espagnol

- **1 220 questions traduites en espagnol** (61 chapitres), dans le même ordre que les banques françaises, avec leurs vannes et leurs explications : juriste, astrophysicien, géologue-climatologue, physique-chimie de spécialité, SVT de spécialité, médecine clinique, infirmier et banque-finance.
- En espagnol, ces chapitres ne portent plus le drapeau 🇫🇷. Un test le vérifie.
- Le contrôle de traduction reprend désormais exactement la règle du test « aucun mot français » : un nom propre comme « Morsang-sur-Orge » est reformulé avant d'arriver dans l'appli.
- Prochaines étapes : allemand, puis italien et portugais.

## Version 10.81 — Les ajouts de 2026 traduits en anglais

- **1 220 questions traduites en anglais** (61 chapitres), dans le même ordre que les banques françaises, avec leurs vannes et leurs explications :
  - niveaux juriste, astrophysicien et géologue-climatologue ;
  - physique-chimie de spécialité (16 chapitres) et les 4 chapitres de SVT de spécialité qui restaient en français ;
  - médecine clinique, infirmier et banque-finance.
- En anglais, ces chapitres ne portent plus le drapeau 🇫🇷 : questions, réponses et vannes s'affichent en anglais. Un test le vérifie.
- Les noms propres et institutions françaises (Banque de France, Livret A, Piton de la Fournaise…) restent en français, avec une explication en anglais quand c'est utile.
- Prochaines étapes : espagnol, allemand, puis italien et portugais.

## Version 10.80 — Plus aucun chapitre sans fiche de cours

- **86 nouvelles fiches** : il n'existe plus aucun chapitre sans fiche de cours dans l'application (un test le vérifie désormais).
  - Section internationale d'anglais et BFI (49 fiches, rédigées en anglais) : ateliers de grammaire, vocabulaire, lecture et écriture de la 6e à la terminale, DNL histoire-géographie, méthode du brevet international et du BFI.
  - Programmes étrangers (37 fiches, chacune dans la langue du pays) : Allemagne, Espagne, Italie, Portugal, États-Unis (langue, histoire, sciences, géographie, philosophie).
- À faire relire par des professeurs de section internationale et de chaque pays.

## Version 10.79 — Fiches de cours : droit, philosophie, astrophysique, Objectif NASA

- **65 nouvelles fiches de cours**, une pour chaque chapitre qui n'en avait pas :
  - Droit (23) : institutions, introduction et histoire du droit, méthodologie, constitutionnel, administratif, libertés, finances publiques, droit européen et international, personnes, obligations, biens, pénal, affaires, travail, justice, et les quatre chapitres « Devenir avocat ».
  - Philosophie (19) : les 17 notions du programme de terminale, chacune avec un sujet traité (définitions, problématique, thèse et antithèse), et deux fiches de révision des auteurs.
  - Astrophysique (11) et Objectif NASA (12), avec un calcul ou un raisonnement pas à pas.
- Chaque fiche contient l'essentiel, un exemple corrigé pas à pas, la méthode, les pièges et une vanne de Plumo validée par le juge.

## Version 10.78 — Banque, finance et assurance

- **Nouveau niveau « Banque, finance et assurance »** (Tle et après le bac) : 6 chapitres, 120 questions et 6 fiches de cours.
  - Métiers : banque de détail et d'investissement, conformité, risques, données, alternance.
  - Comptes et paiements : IBAN, découvert, virement instantané, authentification forte, hameçonnage, droit au compte.
  - Crédit : TAEG, taux d'usure, norme du HCSF (35 % d'endettement, 25 ans), rétractation de 14 jours, loi Lemoine.
  - Épargne et marchés : Livret A (plafond de 22 950 €, 1,7 % au 1er août 2026), actions, obligations, diversification, garantie des dépôts de 100 000 €, AMF.
  - Réglementation : ACPR, BCE, LCB-FT, Tracfin, Bâle III, MiFID II, MiCA.
  - Monnaie : création monétaire, BCE et cible de 2 %, inflation, zone euro à 21 pays depuis le 1er janvier 2026.
- Pour comprendre, jamais un conseil d'investissement personnel. Chiffres datés quand ils évoluent (taux des livrets).

## Version 10.77 — Fiches de médecine et d'infirmier, niveau infirmier

- **24 fiches de cours** pour tous les chapitres de « Médecine » qui n'en avaient pas : les 14 chapitres d'études de santé (anatomie, physiologie, études de santé, sang et immunité, biochimie, cellule, histologie, génétique, biophysique, pharmacologie, santé publique, sémiologie, premiers secours, éthique) et les 10 chapitres IFSI.
- **Nouveau niveau « Infirmier : diplôme d'État et pratique »** (après le bac) : 6 chapitres, 120 questions et 6 fiches.
  - Calculs avancés : pourcentages, dilutions, pousse-seringue, unités.
  - Périopératoire et douleur.
  - Personne âgée : escarres, chutes, dénutrition, bientraitance.
  - Enfant : doses au poids, douleur, signes d'alerte, protection.
  - Soins palliatifs : loi Claeys-Leonetti, personne de confiance, directives anticipées.
  - Le métier en 2026 : décret n° 2026-130 et arrêté du 20 février 2026, formation en 3 ans, rôle propre, spécialisations.
- Noms traduits en 5 langues ; questions en français, à faire relire par des formateurs IFSI.

## Version 10.76 — Spécialités mieux rangées, médecine clinique et internat

- **Spécialités (SVT, physique-chimie, et toute matière de 1re-Tle)** : seuls les vrais niveaux s'affichent (1re et Tle, plus de 6e, 5e… vides), et les chapitres viennent tout de suite après l'entraînement mélangé et le bac blanc. Les cartes « Mes trimestres », « Mon cahier » et « Sujets rédigés » passent en dessous, sous « 🧰 Pour aller plus loin ». Les matières du collège ne changent pas.
- **Nouveau niveau « Médecine clinique et internat »** (après le bac), dans la continuité de « Médecine » : 10 chapitres, 200 questions et 10 fiches de cours.
  - Grandes spécialités : cardiologie, pneumologie, neurologie, hépato-gastro-entérologie, endocrinologie et diabète, néphrologie-urologie.
  - Infectiologie, pédiatrie et gynécologie-obstétrique, psychiatrie.
  - Accès à l'internat : EDN en octobre de 6e année (4 épreuves de 3 h, seuil de 14/20 au rang A), ECOS (10 stations, session 2027 les 19 et 20 mai), note 60 % EDN, 30 % ECOS, 10 % parcours.
- Vaccinations du nourrisson à jour : méningocoques ACWY et B obligatoires depuis le 1er janvier 2025.
- Connaissances générales d'études de santé, jamais un avis médical personnel ; à faire relire.

## Version 10.75 — Physique-chimie de spécialité au niveau de la SVT

- **Nouvelle matière « Physique-chimie (spécialité) »**, au même niveau que la SVT de spécialité : 16 chapitres et 320 questions, dans l'ordre du programme officiel.
  - 1re : suivi d'une transformation, structure des entités et propriétés, chimie organique, interactions et champs, énergie, ondes, lentilles et photon.
  - Tle : acides et bases, dosages, cinétique et radioactivité, équilibres, piles et électrolyse, stratégies de synthèse, mécanique (Newton, Kepler, fluides), thermodynamique, ondes et circuit RC.
  - Méthode (incertitudes, ECE, Python) et épreuve du bac 2027 : écrit de 3 h 30 et partie pratique d'1 h, notées chacune sur 20, note finale = 0,8 × écrit + 0,2 × pratique (note de service du 11 septembre 2026).
- **Une fiche de cours par chapitre** (16 fiches), chacune avec un exemple corrigé pas à pas.
- **Spécialités** : la carte « Physique-chimie » mène maintenant à cette matière. Les chapitres de révision déjà présents dans « Physique-chimie » y restent.
- Noms de la matière, des domaines et des chapitres traduits en 5 langues ; questions en français, à faire relire.

## Version 10.74 — Carnet de notes : plus de débordement sur téléphone

- **Carnet de notes sur téléphone** : la liste des matières (dont les noms longs des nouveaux niveaux) élargissait la page au-delà de l'écran (559 px pour 412 px de large), le formulaire était coupé à gauche et à droite. Les listes, champs de fichiers et le tableau des moyennes restent maintenant dans la largeur de l'écran.
- Vérifié dans Chrome à 360 et 412 px de large : carnet, matières, parents, cahier, devoirs, annales, leçons, bac blanc, examens.

## Version 10.73 — Niveaux experts : juriste, astrophysicien, géologue-climatologue

- **Niveau juriste** : 7 chapitres au-delà de la licence (grands arrêts, théorie du droit, procédure, droit du numérique, propriété intellectuelle, consommation, environnement), 140 questions et une fiche de cours par chapitre.
- **Niveau astrophysicien** : 6 chapitres (relativité, trous noirs et étoiles à neutrons, ondes gravitationnelles, cosmologie, exoplanètes, grandes missions spatiales), 120 questions et 6 fiches.
- **Niveau géologue et climatologue** : 6 chapitres (minéraux et roches, géologie de la France, risques naturels, ressources et énergie, paléoclimats, océans), 120 questions et 6 fiches.
- **Écran Matières** : une section « Niveaux experts » réunit mathématicien, généticien, géophysicien, juriste, astrophysicien et géologue.
- Noms des matières, domaines et chapitres traduits en anglais, espagnol, allemand, italien et portugais ; questions en français (drapeau 🇫🇷), à faire relire.

## Version 10.72 — limites de l’IA par appareil (fini le blocage de toute une classe)

- Les limites des fonctions d’IA (lecture des photos, lecture renforcée, contrôles, copies, vérification des notes, leçons expliquées) comptaient par adresse IP : toute une classe sur le Wi-Fi du lycée partageait la même limite. Elles comptent maintenant **par appareil** (le jeton d’appareil, envoyé dans l’en-tête « X-Ami-Appareil »).
- Contre celui qui changerait de jeton à chaque appel, une même adresse IP garde un plafond large : `quota_ip_facteur` × la limite (10 par défaut, réglable dans config-ami.php).
- Même chose pour la limite à la minute des fonctions d’IA (aide aux devoirs, correction comprises). Les autres limites (codes cadeaux, accord parental, classes) restent par IP.
- La lecture de leçons tapées et la lecture des photos n’utilisent plus le même compteur.
- Serveur : `ami_appareil()`, `ami_quota_jour()`, `ami_limiter(…, true)` dans lib.php. Tests serveur : 112. Nouveau test v10.72.

## Version 10.71 — la SVT de spécialité étoffée

- Quatre chapitres de plus dans « SVT (spécialité) », comme les autres spécialités (80 questions, une fiche de cours chacun) :
  - **1re · cours de l’année** : l’essentiel de la première en 20 questions qui croisent les chapitres (génome, enzymes, géologie, écosystèmes, santé, immunité) ;
  - **Tle · cours de l’année** : l’essentiel de la terminale (méiose, génomes, populations, datation, collision, plantes, climats, système nerveux, muscle, glycémie, stress) ;
  - **Raisonner en SVT** (1re et Tle) : témoin, variable, répétition, graphiques, corrélation et cause, hypothèse, ordres de grandeur, consignes (décrire, comparer, expliquer) ;
  - **Tle · le bac de SVT 2027** : la nouvelle épreuve (note de service du 11 septembre 2026, BO spécial n° 4) — écrit de 3 h 30 sur 15 (exercice 1 sur 6, exercice 2 sur 7, 2 points de maîtrise de la langue), ECE d’une heure sur 5, coefficient 16 — et la méthode de chaque exercice.
- Les cours de l’année entrent dans les contrôles par trimestre. Noms des chapitres et des domaines traduits dans les 5 langues ; les questions elles-mêmes restent en français pour l’instant (drapeau 🇫🇷).
- Fichiers : `js/mat-svt-spe-plus.js`, `js/cours-fiches-svt-spe-plus.js`. Nouveau test v10.71.

## Version 10.70 — la SVT de spécialité au même niveau que les autres, et toutes les spécialités réunies

- **SVT (spécialité)** devient une matière à part entière, comme SES, HGGSP, HLP et NSI : ses 22 chapitres (9 de première, 13 de terminale) quittent la matière « SVT » (qui garde ses chapitres de la 6e à la terminale). Évaluation de 1re et bac blanc de terminale, contrôles par trimestre, fiches de cours, traductions : tout suit. Les chapitres gardent leur identifiant ; leurs traductions et leurs fiches restent rangées sous « svt/… » (nouveau `ch.src`, et `MATIERES.parCle()` pour les retrouver).
- La progression déjà faite suit aussi : les étoiles « svt:svt-p-… » deviennent « svt-spe:svt-p-… » au prochain chargement.
- **Écran Matières** : nouvelle section « 🎓 Spécialités du lycée (1re, Tle) » qui réunit Maths, Physique-chimie, SVT, SES, HGGSP, HLP et NSI, avec le bac blanc de spécialités. Elle s’affiche en 2nde (pour choisir), en 1re, en terminale ou sans classe choisie. SES, HGGSP, HLP et NSI n’apparaissent plus en double dans la grille.
- Noms traduits de la nouvelle matière dans les 5 langues (`m.noms`), noms des chapitres repris de la SVT (`m.alias`).
- Nouveau test v10.70 ; tests v10.61, v10.64, v10.69, v6.7, v6.40, v9.0 et v10.20 adaptés.

## Version 10.69 — « Vérifier la note » plus solide, et SVT de première en italien

- **Vérifier la note** : le serveur laisse plus de temps à l’IA pour relire plusieurs pages de copie (réponse jusqu’à 8000 jetons, 180 s ; `set_time_limit(220)`), et lui demande des explications courtes (deux phrases au plus). Une copie longue d’histoire-géo ne coupait plus la réponse en plein milieu.
- En cas d’échec, le message affiche maintenant son code (par exemple « code 502 · ia_indisponible ») et distingue : serveur injoignable, photo trop lourde, limite du jour, trop de demandes.
- **SVT de première en italien** : les 9 chapitres de la spécialité (180 questions) — mitose, mutations, expression du génome, enzymes, structure du globe, lithosphère, écosystèmes, santé et génétique, immunité. Chargés à la demande (`js/mat-trad-it-svt-premiere.js`).
- Nouveaux tests v10.69 et v10.69 bis.

## Version 10.68 — contrôles du cahier : de vraies questions

- **Plus de trou sur un repère** : un nombre qui renvoie à une étape, une page, une figure ou un document (« libérées à l’étape ___ ») ne donne plus de question.
- **Leçon recopiée EN CAPITALES** : la ligne est remise en minuscules avant de fabriquer les questions ; les sigles déjà vus dans la leçon (CPA, PRR, PAMP) restent en capitales.
- **Faux noms propres** : un mot qui prend une majuscule seulement parce qu’il commence la ligne (« Autre », « Reconnaissance », « LES ») n’est plus pris pour un nom propre.
- **Réponses de même nature** : une définition n’est proposée qu’avec d’autres définitions de même longueur (fini « produisent » face à une phrase entière) ; un sigle face à des sigles, une année face à des années, un nombre face à des nombres. S’il n’y a pas assez de réponses du même genre, la question n’est pas posée.
- Contrôle fabriqué par l’IA : mêmes règles ajoutées à ses consignes.
- Nouveau test v10.68.

## Version 10.67 — HLP et NSI traduites en allemand

- **HLP** : les 11 chapitres (220 questions) sont traduits en allemand — pouvoirs de la parole, représentations du monde, recherche de soi, l’humanité en question, chapitres de révision et cours de l’année. Les titres d’œuvres sont donnés sous leur titre allemand connu.
- **NSI** : les 20 chapitres (400 questions) sont traduits en allemand — données, Python, web, architecture, structures de données, graphes, SQL, réseaux, langages, algorithmique, cybersécurité. Dans le code des exemples, les noms de variables sont en allemand (Hund, Stapel, Buch…).
- Mêmes pièges et mêmes vannes qu’en français ; chaque vanne passe le juge de Plumo.
- Noms allemands des chapitres « 1re », « Terminale » et « cours de l’année » de HLP et NSI, et de leurs domaines.
- Nouveau test v10.67.

## Version 10.66 — lecture renforcée au choix, et Plumo taquine les pattes de mouche

- **Photos de leçon** : deux boutons. « ✨ Recopier le texte des photos » (lecture normale) et « 🔍 Écriture difficile : lecture renforcée », qui utilise une IA plus forte (`anthropic_modele_lecon_fort`, `claude-opus-5-5` par défaut), plus lente, et coûte une plume de plus par page quand les plumes sont allumées (`lecon_photo_plumes_fort`).
- Quand l'élève choisit la lecture renforcée, Plumo sort une vanne sur l'écriture (jamais sur l'élève) : « Tu écris tellement en pattes de mouche que je dois appeler l'expert… et l'expert, il coûte plus cher 🪰😄 ». Trois vannes avec plumes, trois sans, dans les 5 langues, toutes acceptées par le juge.
- Serveur : la limite du jour compte maintenant des pages (`lecon_photo_pages_par_jour`, 60, remplace `lecon_photo_par_jour`) ; la lecture renforcée a sa propre limite (`lecon_photo_fort_par_jour`, 16 pages) parce que l'IA forte coûte plus cher à l'éditeur, même sans plumes. Messages clairs quand une limite du jour est atteinte. `etat.php` affiche `modele_lecon_fort`.
- Tests v10.66 ; tests serveur : 107.

## Version 10.65 — l'IA déchiffre mieux les cours manuscrits

- **Photos de leçon** : les pages sont gardées en meilleure définition (2 400 px au lieu de 1 600) ; au moment de la lecture, chaque page en hauteur est découpée en 3 bandes horizontales qui se chevauchent (haut, milieu, bas) et envoyée seule : l'IA voit chaque morceau d'écriture environ deux fois plus grand. Repli sur la page entière (par lots de 2) pour un PDF, une page en largeur ou un navigateur sans canvas. Avancement « page 3 sur 8 ».
- Consignes de lecture revues (`lecon-photo.php`) : écriture manuscrite lue mot par mot avec le vocabulaire du chapitre, abréviations de prise de notes développées (cell → cellule, ds → dans, réact° → réaction…), fautes évidentes des mots scientifiques corrigées, « [illisible] » seulement en dernier recours, schémas en légendes, tableaux ligne par ligne, feuilles collées et bilans compris, consignes du professeur et adresses web laissées de côté, rien d'inventé.
- Le serveur compte les plumes par page (et non par bande). Nouveau réglage facultatif `anthropic_modele_lecon` (par exemple un modèle plus fort pour l'écriture manuscrite), affiché par `etat.php`.
- Vérification d'une note : les photos de la copie sont aussi gardées en 2 400 px.
- Tests v10.65 ; tests serveur : 105.

## Version 10.64 — la vraie spécialité SVT de première, contrôles sans questions sur les consignes

- `js/mat-svt-premiere.js` : 9 chapitres qui suivent le programme de spécialité de première (BO spécial n° 1 du 22 janvier 2019), 20 questions chacun (180 questions), avec pièges, vannes et explication : divisions cellulaires et réplication (mitose) ; mutations et variabilité génétique ; expression du patrimoine génétique (transcription, traduction) ; enzymes ; structure du globe ; dynamique de la lithosphère ; écosystèmes et services environnementaux ; variation génétique et santé ; système immunitaire.
- `js/cours-fiches-svt-premiere.js` : une fiche de cours par chapitre (l'essentiel, un exemple corrigé pas à pas, la méthode, les pièges).
- Questions traduites en anglais, espagnol et allemand (`js/mat-trad-en-svt-premiere.js`, `js/mat-trad-es-svt-premiere.js`, `js/mat-trad-de-svt-premiere.js`) ; noms des chapitres et des domaines dans les 5 langues.
- Les chapitres entrent dans l'entraînement, les révisions, le coach et les contrôles par trimestre de première ; les anciens chapitres de 1re sont conservés. Test v10.64.
- **Contrôle tiré d'une leçon photographiée** : les consignes du professeur recopiées avec la leçon (« À FAIRE : recopier en dessous… », « à coller », « je vous remets… », « légender ») ne donnent plus de questions ; une phrase qui annonce une liste (« … : ») non plus. L'IA ne recopie plus ces consignes en lisant les photos et ne pose plus de question dessus dans le contrôle par l'IA. Test v10.64 bis.

## Version 10.63 — erreurs du serveur expliquées, état du serveur, cases à cocher lisibles

- **Serveur** : une erreur imprévue (base de données, fonction manquante, mémoire, délai) répond maintenant en JSON `{ erreur:'serveur', detail }` au lieu d'une page 500 vide. Le détail donne seulement le type d'erreur, son code (ex. SQLSTATE) et la ligne, jamais le message ni un réglage ; le message complet va dans le journal de l'hébergeur. L'appli l'affiche à la suite du code (« code 500 · serveur · PDOException 1045 @lib.php:42 »).
- **`serveur/etat.php`** (nouveau) : à ouvrir dans un navigateur pour vérifier l'installation : version de PHP, config trouvée, clé d'IA présente (oui/non), cURL, base joignable, tables manquantes, `pret`. Aucune clé, aucun mot de passe, aucun chemin.
- **« Construire mon contrôle »** : les chapitres et les leçons à cocher utilisaient la classe `case` des cases du jeu de lettres (texte géant, lignes qui se chevauchaient) ; ce sont maintenant de vraies cases à cocher lisibles.
- Tests v10.62 bis ; tests serveur : 104.

## Version 10.62 — photos de leçon lues page par page, publication plus rapide

- **Photos d'une leçon** (« Recopier le texte des photos ») : les pages partent par lots de 2, l'une après l'autre, avec l'avancement affiché (« pages 3 à 4 sur 8 »). Une leçon de 8 pages manuscrites donnait une réponse trop longue pour l'IA, qui échouait (« pas disponible pour l'instant »). Le texte et les fiches s'ajoutent au fur et à mesure ; si un lot échoue, ce qui est déjà recopié reste, et le message dit quelles pages restent.
- Message d'erreur précis : serveur injoignable (connexion, ou jeu ouvert ailleurs que sur ami-des-mots.fr), photo trop lourde, ou code de l'erreur du serveur.
- Serveur (`lecon-photo.php`) : réponse de l'IA jusqu'à 8 000 jetons, lot suivant compté 1 plume par page (sans le coût de départ), l'IA sait quelles pages de la leçon elle lit.
- **Publication plus rapide** : à chaque mise à jour de main, les tests ne tournent plus qu'une fois (au lieu de deux), découpés en 6 paquets lancés en même temps (`.github/workflows/tests.yml`, `PARTIE=i/6`) ; puis GitHub Pages et OVH sont publiés côte à côte (`publier.yml`). Tous les tests tournent toujours. Lancés à la main, « Site GitHub Pages » et « Mise en ligne OVH » refont les tests eux-mêmes.
- Tests v10.62.

## Version 10.61 — la vraie spécialité SVT de terminale

- `js/mat-svt-programme.js` : 13 chapitres qui suivent le programme de spécialité de terminale (BO spécial n° 8 du 25 juillet 2019, en vigueur pour la session 2027), 20 questions chacun (260 questions), avec pièges, vannes et explication :
  méiose et brassages ; complexification des génomes ; évolution des génomes dans les populations (Hardy-Weinberg, dérive, sélection, spéciation) ; autres mécanismes de la diversité (symbioses, comportements) ; le temps et les roches (datations) ; traces du passé de la Terre (chaînes de montagnes) ; organisation des plantes et photosynthèse ; reproduction et domestication des plantes ; climats passés ; réchauffement actuel et actions ; système nerveux et mouvement ; contraction musculaire, énergie et glycémie ; stress.
- `js/cours-fiches-svt-spe.js` : une fiche de cours par chapitre (l'essentiel, un exemple corrigé pas à pas, la méthode, les pièges).
- Les chapitres entrent dans l'entraînement, les révisions, le coach et les contrôles par trimestre ; noms des chapitres et des domaines dans les 5 langues ; questions traduites en anglais, espagnol et allemand (`js/mat-trad-en-svt-spe.js`, `js/mat-trad-es-svt-spe.js`, `js/mat-trad-de-svt-spe.js`) ; test v10.61.
- **Réponse directe de l'IA, sans accord parental** (demande de l'éditeur) : vérification de note, photos de leçon, contrôles par l'IA, correction de copie et aide aux devoirs répondent tout de suite. L'Espace parents explique ce qui part à l'IA. Interrupteur pour remettre l'accord vérifié par e-mail : `ACCORD_PARENT:true` dans `js/config-site.js` et `'accord_parent_obligatoire' => true` dans la config du serveur (les tests serveur le gardent allumé pour continuer à tester ce parcours). `legal.html` et `docs/IA.md` mis à jour.
- Photos prises au téléphone : lecture plus robuste (type de fichier vide sous Firefox Android, photos jusqu'à 40 Mo, décodage par `createImageBitmap`) ; message clair selon la raison (trop lourde, format HEIC, illisible) ; l'aide aux devoirs utilise la même conversion. Le champ photo n'est plus vidé avant la lecture de la photo : sur iPhone et Android, la photo de l'appareil est un fichier temporaire qui devenait illisible.

## Version 10.60 — photos de la leçon

- Cahier de leçons : « 📷 Prendre une photo » (appareil photo, une page à la fois) et « 🖼️ Choisir des photos » (plusieurs d'un coup, PDF accepté), 8 pages au plus par leçon ; miniatures, page en grand, retrait d'une page.
- Les photos restent sur l'appareil, avec la leçon (IndexedDB, à part de la sauvegarde du jeu) ; une leçon peut n'avoir qu'un titre et des photos.
- « ✨ Recopier le texte des photos (IA) » (`serveur-php/lecon-photo.php`, accord parental vérifié) : texte recopié fidèlement, [illisible] si besoin, fiches « question = réponse » proposées ; l'élève relit avant d'enregistrer. Rien n'est gardé côté serveur.
- Construire mon contrôle : « Questions variées par l'IA » part aussi des photos des leçons choisies (`controle.php` accepte 8 photos) ; sans IA, un message explique quoi faire pour une leçon qui n'a que des photos.
- Carnet de notes : « 📷 Prendre une photo » aussi dans « Faire vérifier une note par l'IA » (les pages du contrôle corrigé s'ajoutent une à une, 4 au plus).
- Carnet de notes : le formulaire de vérification et l'ajout des photos sont visibles même avant l'accord parental ; seul l'envoi attend l'accord (bouton « 👪 Espace parents »).
- Listes déroulantes et champs de saisie lisibles partout (texte clair sur fond sombre).
- `legal.html`, `docs/IA.md`, `config.exemple.php` (`lecon_photo_plumes`, `lecon_photo_par_jour`) et la vérification avant publication mis à jour ; 101 tests serveur, test v10.60.

## Version 10.59 — HGGSP en allemand

- Les 14 chapitres de HGGSP (280 questions) traduits en allemand : spécialité de 1re et de terminale, les 11 thèmes du programme (conquête, guerre et paix, mémoires, patrimoine, environnement, connaissance, démocratie, puissances, frontières, information, religions) et le cours de l'année.
- Mêmes pièges et mêmes vannes, explications traduites ; titres d'œuvres donnés sous leur nom allemand (« Vom Geist der Gesetze », « Über die Demokratie in Amerika »…).
- Noms des chapitres et des domaines en allemand ; test v10.59.

## Version 10.58 — l'appli reliée à son serveur OVH

- `node outils/configurer.js --serveur https://ami-des-mots.fr/serveur/` : l'aide aux devoirs, l'accord parental, la vérification des notes par l'IA et les autres fonctions du serveur s'ouvrent quand le site tourne chez OVH.
- `outils/generer-cles.js` n'affiche plus la clé privée (une capture d'écran suffisait à la divulguer) ; option `--supabase` pour l'ancien affichage.
- Serveur compatible PHP 8.5 : `curl_close()` retiré (inutile depuis PHP 8.0, obsolète en 8.5).
- `outils/configurer.js` ne remplace plus que les lignes SERVEUR, CLE_PUBLIQUE et liens Stripe de `js/config-site.js` : les autres réglages et leurs commentaires sont gardés.
- GitHub Actions : `actions/checkout@v5` et `actions/setup-node@v5` (la version 4 tournait sur Node 20, en fin de vie).
- Doc de mise en ligne : le secret `OVH_HOTE` est le serveur **FTP/SFTP** (`ftp.cluster130.hosting.ovh.net`), le SSH peut rester désactivé ; étapes faites cochées.

## Version 10.57 — le coach rangé dans les outils pour réviser

- Le grand encadré « 🎯 Ton coach du jour » ne s'affiche plus en haut de la table des matières.
- Il devient une petite carte « 🎯 Mon coach du jour » dans « 🧰 Outils pour réviser » (nombre de chapitres du jour en sous-titre).
- Un clic ouvre l'écran du coach : bilan, plan du jour, entraînement sur mesure de 20 questions, retour aux matières.
- Carnet de notes : les champs Matière, Titre et Date sont lisibles (fond sombre, texte clair).
- Les « Sujets rédigés STMG et STI2D » n'apparaissent plus dans le supérieur (droit de licence…) : seulement en 1re et en terminale.
- Textes traduits dans les 5 langues ; test v10.57.

## Version 10.56 — SES traduites en allemand

- Les 16 chapitres de SES (320 questions) en allemand : repères de 1re et de terminale, les 9 chapitres de terminale
  (croissance, commerce international, chômage, politiques européennes, structure sociale, mobilité, travail, engagement, environnement),
  les 4 chapitres de première (marchés, financement et monnaie, socialisation et déviance, opinion, vote et risques) et le cours de l'année.
- Mêmes pièges et mêmes vannes, règles traduites ; termes et sigles français expliqués (SMIC, RSA, PCS, INSEE, France Travail…).
- Noms des chapitres et des domaines en allemand ; fichier `js/mat-trad-de-specialites.js`.
- Spécialités allemandes restantes : HGGSP, HLP, NSI.
- Test v10.56 ajouté.

## Version 10.55 — Philosophie traduite en allemand

- Les 21 chapitres de philosophie (420 questions) en allemand : les deux chapitres de repères (auteurs, notions, distinctions),
  les 17 notions du programme, la méthode du bac (dissertation, explication de texte) et le Grand oral.
- Mêmes pièges et mêmes vannes, règles traduites ; citations rendues par leurs traductions allemandes usuelles
  (« Ich denke, also bin ich », « Habe Mut, dich deines eigenen Verstandes zu bedienen », « Gott ist tot »…).
- Noms des chapitres et des domaines en allemand ; fichier `js/mat-trad-de-specialites.js` (chargé au démarrage).
- Spécialités allemandes restantes : SES, HGGSP, HLP, NSI.
- Test v10.55 ajouté.

## Version 10.54 — Mon carnet de notes, avec vérification d'une note par l'IA

- 📒 Mon carnet de notes (carte dans les outils de la table des matières) :
  - noter chaque contrôle rendu : matière, titre, date, note, sur combien, coefficient (le trimestre se déduit de la date) ;
  - moyenne par matière (pondérée, ramenée sur 20), tendance (↗ ↘ →), moyenne générale ; sur l'année ou par trimestre ;
  - suppression d'une note ; résumé dans l'Espace parents ; tout reste sur l'appareil.
- 🔍 Faire vérifier une note par l'IA (`serveur-php/verif-controle.php`) :
  - 1 à 4 photos ou PDF du contrôle corrigé, la note du professeur, des précisions facultatives ;
  - l'IA revérifie chaque question (juste, partiel, faux, illisible), avec les points et une explication ; la note estimée est recalculée par le serveur ;
  - l'écart avec la note du professeur est affiché ; en cas d'écart, conseil d'en parler poliment au professeur ; le professeur reste celui qui note ;
  - accord parental vérifié (v10.52), payé en plumes si elles sont allumées (`verif_plumes`), 10 par jour au plus (`verif_par_jour`), rien n'est gardé ;
  - la note (et la note estimée) peut être gardée dans le carnet.
- Mentions légales et docs/IA.md mises à jour.
- Tests : v10.54 (appli) et 9 nouveaux tests du serveur (93 en tout).

## Version 10.53 — Moteur adaptatif et coach du jour

- Nouveau moteur adaptatif des matières et des maths (`js/moteur-adaptatif.js`, testé à part : `tests/moteur-adaptatif.test.js`) :
  - maîtrise de chaque chapitre (les 12 dernières réponses comptent double) ;
  - révision espacée : un chapitre revient après 1, 2, 4, 8 ou 16 jours selon la maîtrise, avant d'être oublié ;
  - rythme : monter d'un cran après une série presque parfaite, consolider après une série difficile.
- 🎯 Coach du jour, en haut de la table des matières : maîtrise estimée sur 20, chapitres à revoir et maîtrisés, point fort et point à consolider,
  et un plan de 3 chapitres (à consolider, à revoir avant d'oublier, à découvrir dans sa classe), chacun avec son bouton.
- 🎯 Entraînement sur mesure : 20 questions réparties entre les chapitres du plan (les plus urgents en ont plus), chapitres alternés,
  questions ratées qui reviennent, questions de la classe suivante pour un chapitre presque parfait ; le plan se met à jour à la fin.
- Tout reste sur l'appareil (réponses récentes par chapitre et questions ratées, dans la sauvegarde du joueur).
- Le suivi du vocabulaire (« Ton apprentissage ») est inchangé.
- Tests : v10.53 (appli) et 15 assertions du moteur.

## Version 10.52 — Accord parental vérifié par le serveur

- Correction de l'audit externe : jusqu'ici, le serveur croyait l'appli sur parole (« accord_parent: true »). Désormais :
  - dans l'Espace parents, on saisit l'e-mail d'un parent ; le serveur (`serveur-php/accord.php`) lui envoie un lien pour autoriser et un lien pour retirer ;
  - le parent confirme par un bouton (ouvrir le lien ne suffit pas : les logiciels qui vérifient les liens des e-mails ne peuvent pas confirmer à sa place) ; lien valable 7 jours ;
  - le serveur garde l'accord pour le jeton de l'appareil ; l'aide aux devoirs, la correction de copie et les contrôles par l'IA le vérifient à chaque envoi (`ami_exiger_accord_parent`) ;
  - retrait à tout moment, par le lien de l'e-mail ou depuis l'Espace parents ; un refus du serveur efface l'accord gardé sur l'appareil ;
  - rien en clair sur le serveur : empreintes du jeton, de l'adresse (au plus 5 demandes par jour et par adresse) et des liens ; un e-mail toutes les 2 minutes au plus.
- Nouvelle table `ami_accords_parent` (réimporter `schema.sql`) ; réglages `mail_expediteur` et `adresse_serveur` (docs/MISE-EN-LIGNE-OVH.md, étape 2 bis).
- Domaine définitif : `ami-des-mots.fr` (documentation, exemples, configuration).
- Mentions légales : ligne « Accord parental vérifié ».
- Tests : v10.52 (appli) et 19 nouveaux tests du serveur (84 en tout).

## Version 10.51 — Section internationale étoffée (3/3) : lycée

- 4 nouveaux chapitres par classe au lycée (20 questions chacun, tout en anglais) :
  - 2nde : grammaire (B2), vocabulaire (société, médias, environnement), fiction contemporaine et nouvelles (Ishiguro, Salinger, Adichie, Bradbury, Haddon, Zadie Smith…), méthode (commentaire, description d'image, médiation, oral) ;
  - BFI 1re : grammaire C1 (subjonctif, inversion, phrases clivées), poésie et théâtre (Keats, Blake, Whitman, Dickinson, Miller, Williams, Beckett), littérature américaine (Twain, Melville, Hemingway, Steinbeck, Baldwin, Morrison), DNL histoire et institutions britanniques et américaines ;
  - BFI Tle : grammaire et style C1 → C2 (registre, nominalisation, nuances), littératures du monde en anglais (Rushdie, Roy, Coetzee, Walcott, Adichie, Levy…), grandes questions de « Connaissance du monde », DNL Royaume-Uni et États-Unis contemporains.
- La section internationale passe de 740 à 980 questions (6 à 8 chapitres par classe, de la 6e à la terminale).
- Examens de la section internationale : en 3e, seulement le brevet option internationale ; au lycée, seulement le BFI (carte et page adaptées, chapitres de la classe concernée).
- Test v10.51 ajouté ; test v6.78 adapté.

## Version 10.50 — Section internationale étoffée (2/3) : 4e et 3e

- 5 nouveaux chapitres par classe en 4e et en 3e (20 questions chacun, tout en anglais) :
  - grammar workshop (4e : temps du perfect, conditionnels, passif, gérondif et infinitif, causatif ; 3e : conditionnels mixtes, modaux de déduction, inversion, regrets, phrases clivées) ;
  - vocabulary (4e : idioms, formation des mots, faux amis, collocations ; 3e : registre formel, vocabulaire académique et historique, connotation) ;
  - reading (4e : Shakespeare, roman gothique — Frankenstein, Dracula, Jekyll et Hyde —, Sherlock Holmes, Poe ; 3e : Orwell, Steinbeck, Harper Lee, Golding, Anne Frank, poésie de la Première Guerre mondiale, dystopie, satire) ;
  - writing and speaking (4e : argumentation, débat, lettre formelle, discours ; 3e : brevet option internationale — analyse de texte, citation, étude de document, oral) ;
  - DNL géographie en anglais (4e : mondialisation, mobilités, tourisme ; 3e : le territoire français, métropoles, espaces de faible densité, Union européenne).
- La section internationale passe de 540 à 740 questions. Prochaine étape : le lycée (2nde, BFI 1re et terminale).
- Test v10.50 ajouté.

## Version 10.49 — Section internationale étoffée (1/3) : 6e et 5e

- 5 nouveaux chapitres par classe en 6e et en 5e (20 questions chacun, tout en anglais, avec vannes et règles) :
  - grammar workshop (temps, questions, pronoms, comparatifs ; en 5e : passé continu, present perfect, modaux, passif, conditionnels, discours indirect) ;
  - vocabulary and spelling (familles de mots, homophones, faux amis, préfixes et suffixes ; en 5e : idioms et phrasal verbs) ;
  - reading (6e : mythes grecs, légendes arthuriennes, Robin Hood, fables, contes ; 5e : romans d’aventure — Treasure Island, Robinson Crusoe, Oliver Twist, The Jungle Book — et poésie : strophes, rimes, figures de style) ;
  - writing and speaking (phrase, ponctuation, paragraphe, lettre, description, dialogue ; en 5e : récit, « show, don’t tell », critique de livre, exposé oral) ;
  - DNL géographie en anglais (6e : habiter les villes, les littoraux, les déserts ; 5e : population, ressources, développement durable).
- Nouveau domaine « Expression écrite et orale » ; noms des chapitres dans les 6 langues de l’interface.
- La section internationale passe de 340 à 540 questions. Prochaines étapes : 4e et 3e, puis le lycée jusqu’au BFI.
- Test v10.49 ajouté.

## Version 10.48 — Cartes rangées par classe, coin maths et camp d’entraînement

- Les cartes d’examen n’apparaissent plus dans les classes qui ne sont pas concernées :
  - « Réécriture (brevet) » : à partir de la 3e ;
  - « Examens de la section internationale » (brevet option internationale, BFI) : à partir de la 3e ;
  - « Sujets rédigés de spécialité (bac 2027) » et « Sujets rédigés STMG et STI2D » : en 1re et en terminale (et dans les matières du supérieur comme le droit et le niveau mathématicien).
- « Études de documents » : en 6e, 5e et 4e, la carte ne parle plus du brevet et du bac (« apprends à lire un document »).
- Coin maths : les cartes (camp d’entraînement, trimestres, révision du jour…) sont côte à côte dans une seule grille, comme dans les autres matières, au lieu d’être empilées l’une sous l’autre.
- Camp d’entraînement : la flèche de retour ramène là d’où l’on vient (coin maths ou liste des matières) ; les écrans du camp (base de connaissances, fiches, séries, examens) reviennent au camp. Les séries sans filet sont rangées en deux lignes (programme, puis niveaux experts) et « Prendre de l’avance » a son titre.
- « Réponse écrite » (écrire la réponse avant de voir les choix) est un réglage : sa carte quitte les outils pour réviser et le coin maths, et se trouve dans ⚙️ Réglages → 🎯 Entraînement. La fonction est conservée.
- Veille de contrôle : seules les matières du programme français de la classe sont proposées (les programmes italien, espagnol, allemand, américain, portugais ont leur propre écran), avec une phrase qui explique le principe.
- Test v10.48 ajouté ; les tests de la réécriture et du BFI passent désormais par une classe où la carte existe. Les tests de la réponse écrite passent par les réglages.

## Version 10.47 — Astrophysique en allemand

- La spécialité astrophysique (10 chapitres, 200 questions) était traduite en anglais, espagnol, italien et portugais, mais pas en allemand. Elle l’est désormais, avec les mêmes pièges et les mêmes vannes, et les noms allemands des chapitres et des domaines.
- Nouveau fichier js/mat-trad-de-specialites.js, chargé au démarrage ; il accueillera aussi les prochaines spécialités en allemand (philosophie, SES, HGGSP, HLP, NSI).
- Test v10.47 ajouté.

## Version 10.46 — Droit en allemand, en italien et en portugais (3/3, matière complète)

- Les 7 derniers chapitres de droit sont traduits en allemand, en italien et en portugais : droit des affaires et des sociétés, droit du travail, organisation de la justice, et les 4 chapitres « Devenir avocat » (parcours, examen du CRFPA, déontologie, pratique). 140 questions par langue, mêmes pièges et mêmes vannes.
- Le droit (23 chapitres, 460 questions) existe désormais dans les 6 langues de l’interface.
- Les sigles et institutions françaises (CRFPA, CAPA, CARPA, bâtonnier, commissaire de justice…) restent présentés comme français, avec une explication dans la langue.
- Le test v8.0 prenait un chapitre de droit comme exemple de contenu resté en français : il utilise maintenant la matière « Français », qui reste en français par nature.
- Test v10.46 ajouté.

## Version 10.45 — Droit en allemand, en italien et en portugais (2/3)

- 8 chapitres de droit de plus traduits en allemand, en italien et en portugais : libertés fondamentales, finances publiques et fiscalité, droit de l’Union européenne et CEDH, droit international public, droit des personnes et de la famille, contrats et responsabilité, droit des biens, droit pénal et procédure pénale (160 questions par langue, mêmes pièges et mêmes vannes).
- Les articles, lois et juridictions restent présentés comme français ; les citations de la DDHC et du Code civil sont traduites.
- 16 chapitres sur 23 sont maintenant traduits. Restent : droit des affaires, droit du travail, organisation de la justice et les 4 chapitres « Avocat ».
- Test v10.45 ajouté.

## Version 10.44 — Droit en allemand, en italien et en portugais (1/3)

- Le droit (de la licence au CRFPA) était seulement en anglais et en espagnol. Les 8 premiers chapitres sont traduits en allemand, en italien et en portugais : institutions, bases du droit et métiers, droit au quotidien, introduction au droit, histoire du droit, méthodologie juridique, droit constitutionnel, droit administratif (160 questions par langue, mêmes pièges et mêmes vannes).
- Les institutions et les textes restent présentés comme français (Conseil d’État, Cour de cassation, QPC, Code civil…), avec leur nom traduit et le nom français entre parenthèses quand c’est utile.
- Les noms des 23 chapitres et des domaines du droit sont aussi traduits en allemand.
- Fichiers : js/mat-trad-de-droit.js (chargé au démarrage), js/mat-trad-it-droit.js et js/mat-trad-pt-droit.js (chargés à la demande).
- Test v10.44 ajouté.

## Version 10.43

- Médecine entièrement traduite en allemand, en italien et en portugais : les 8 derniers chapitres (Infirmier 3 à 10 : pharmacologie et administration, soins et surveillance, hygiène, urgences et AFGSU, pathologies, droit et déontologie, relation et éducation, cas cliniques), soit 160 questions de plus par langue. Les 24 chapitres (480 questions) sont désormais disponibles dans les 6 langues de l'interface.
- Les règles de sécurité gardent leur équivalent local (5 B → 5-R-Regel, regola delle 5 G, regra dos 5 certos) ; les lois, numéros et organismes français restent présentés comme français.
- Les traductions s'ajoutent aux fichiers `js/mat-trad-{de,it,pt}-medecine.js`.
- Test v10.43 ajouté : il vérifie aussi que les 24 chapitres sont complets.

## Version 10.42

- Médecine en allemand, en italien et en portugais : 8 chapitres de plus (biophysique et imagerie ; pharmacologie ; santé publique et biostatistiques ; sémiologie et spécialités ; gestes de premiers secours ; éthique et droit de la santé ; Infirmier 1, le parcours IFSI ; Infirmier 2, calculs de doses et débits), soit 160 questions de plus par langue. 16 chapitres sur 24 sont désormais traduits.
- Les numéros d'urgence, lois et organismes français (15, 18, 114, ANSM, loi Kouchner, référentiel IFSI 2026…) sont présentés comme français dans les trois langues ; le 112 européen est rappelé.
- Les traductions s'ajoutent aux fichiers `js/mat-trad-{de,it,pt}-medecine.js` créés en v10.41.
- Restent à traduire : les chapitres Infirmier 3 à 10.
- Test v10.42 ajouté.

## Version 10.41

- Médecine traduite en allemand, en italien et en portugais : 8 chapitres sur 24 (anatomie ; physiologie, microbes et essais cliniques ; études de santé ; sang, hormones et immunité ; biochimie ; biologie cellulaire ; histologie et embryologie ; génétique), soit 160 questions par langue, avec les mêmes pièges, explications et vannes qu'en français.
- Les questions propres au système français (PASS, L.AS, MMOPK, EDN, ECOS…) gardent leurs sigles et précisent « en France ».
- Nouveaux fichiers : `js/mat-trad-de-medecine.js` (chargé au démarrage, avec les noms allemands des 24 chapitres et des domaines), `js/mat-trad-it-medecine.js` et `js/mat-trad-pt-medecine.js` (chargés à la demande).
- Restent à traduire : les 6 autres chapitres de médecine et les 10 chapitres IFSI.
- Test v10.41 ajouté ; le contrôle des fichiers à la demande compte désormais 28 fichiers.

## Version 10.40

- Niveaux généticien et géophysicien traduits en espagnol, en allemand, en italien et en portugais : les 8 chapitres (génétique moléculaire, hérédité, évolution et génomique, génétique médicale ; intérieur de la Terre, géodynamique, volcans et planètes, climat), soit 160 questions par langue. Les pièges, les explications et les vannes sont les mêmes qu'en français.
- Les trois niveaux experts (mathématicien, généticien, géophysicien) existent désormais dans les 6 langues de l'interface.
- Les traductions s'ajoutent aux fichiers `js/mat-trad-{es,de,it,pt}-experts.js` créés en v10.39 ; aucun nouveau fichier.
- Test v10.40 ajouté.

## Version 10.39

- Niveau mathématicien traduit en espagnol, en allemand, en italien et en portugais : les 5 chapitres (raisonnement, arithmétique, nombres complexes, analyse, probabilités), soit 100 questions par langue, avec les mêmes pièges, explications et vannes que la version française.
- Nouveaux fichiers : `js/mat-trad-es-experts.js` et `js/mat-trad-de-experts.js` (chargés au démarrage), `js/mat-trad-it-experts.js` et `js/mat-trad-pt-experts.js` (chargés à la demande par `js/charge-langues.js`). Ils sont aussi listés dans le service worker.
- Avant cette version, le niveau mathématicien n'existait qu'en français et en anglais.
- Généticien et géophysicien : prévus pour la version suivante.
- Test v10.39 ajouté ; le contrôle des fichiers à la demande compte désormais 26 fichiers.

## Version 10.38.0 — « Objectif NASA » en allemand, en italien et en portugais

- Les 7 chapitres rédigés d’« Objectif NASA » (parcours, métiers, missions, anglais de mission, code, géopolitique de l’espace, GEOPS) traduits en allemand, italien et portugais : 140 questions par langue, mêmes pièges et explications.
- Nouveaux fichiers js/mat-trad-de-nasa.js (au démarrage), js/mat-trad-it-nasa.js et js/mat-trad-pt-nasa.js (à la demande) ; noms allemands des chapitres.
- Tests v8.7 et du paquet mis à jour : ils comptent désormais les 24 fichiers italiens et portugais chargés à la demande, y compris ceux dont le nom contient un tiret (arts-eps-lca), qui échappaient au contrôle du paquet. Nouveau test v10.38.

## Version 10.37.0 — Arts en allemand, en italien et en portugais

- Les 9 chapitres d’arts (arts plastiques, musique, histoire des arts au collège ; arts plastiques, musique, histoire des arts, cinéma, théâtre, danse au lycée) traduits en allemand, italien et portugais : 180 questions par langue, titres des œuvres sous leur nom usuel dans chaque langue.
- EPS, latin-grec et arts sont désormais disponibles dans les six langues de l’application.
- Nouveau test v10.37.

## Version 10.36.0 — Latin et grec en allemand, en italien et en portugais

- Les 9 chapitres de latin et de grec (collège et lycée) traduits en allemand, italien et portugais : 180 questions par langue, mêmes pièges et explications, titres d’œuvres dans leur traduction usuelle.
- Ajoutés aux fichiers js/mat-trad-de-arts-eps-lca.js, js/mat-trad-it-arts-eps-lca.js et js/mat-trad-pt-arts-eps-lca.js.
- Nouveau test v10.36.

## Version 10.35.0 — EPS en allemand, en italien et en portugais

- Début de la traduction en allemand, italien et portugais des matières qui n’existaient qu’en anglais et en espagnol : les 6 chapitres d’EPS (120 questions par langue, mêmes pièges et explications).
- Nouveaux fichiers js/mat-trad-de-arts-eps-lca.js (chargé au démarrage), js/mat-trad-it-arts-eps-lca.js et js/mat-trad-pt-arts-eps-lca.js (chargés à la demande) ; ils recevront ensuite le latin-grec et les arts.
- Noms allemands des anciens chapitres d’EPS, d’arts et de latin-grec du collège.
- Au carton de l’écran Matières, « Latin et grec (5e → Tle) » (depuis la v10.34).
- Nouveau test v10.35.

## Version 10.34.0 — Latin et grec (LCA) du collège au lycée

- Six nouveaux chapitres de 20 questions expliquées chacun : grammaire latine du collège (4e-3e), Rome, la Grèce, la mythologie et l’étymologie (5e-3e), la langue latine au lycée, la langue grecque au lycée, les objets d’étude de l’option LCA et de la spécialité LLCA avec le programme limitatif de terminale 2026-2027 et 2027-2028 (Lucien, « Histoires vraies », et Calvino, « Le Baron perché », en grec ; Ovide, « Tristes », livre III, en latin), les auteurs et œuvres grecs et latins.
- Une fiche de cours pour chacun des 9 chapitres de latin et de grec, y compris les trois anciens chapitres du collège.
- Versions anglaise et espagnole des 120 questions ; noms des chapitres dans les cinq langues.
- Nouveau test v10.34.

## Version 10.33.0 — EPS au lycée

- Quatre nouveaux chapitres d’EPS de 20 questions expliquées chacun : le bac d’EPS (CCF, trois épreuves de trois champs d’apprentissage, AFL1 sur 12 points, AFL2 et AFL3 sur 8 points répartis en 4-4, 6-2 ou 2-6, coefficient 6, d’après le BO n° 9 du 26 février 2026), la physiologie de l’effort et l’entraînement, les règles et la sécurité des activités, les premiers secours (de la 3e à la terminale).
- Une fiche de cours pour chaque chapitre d’EPS, collège compris (6 fiches).
- Versions anglaise et espagnole des 80 questions ; noms des chapitres dans les cinq langues.
- Nouveau test v10.33.

## Version 10.32.0

Arts au lycée :
- 6 nouveaux chapitres de 20 questions expliquées, pour la seconde, la première et la terminale (`js/mat-arts-lycee.js`) : arts plastiques (mouvements, artistes, notions de la pratique), musique (périodes, formes, écriture, jazz et musiques actuelles), histoire des arts (de Lascaux à l’architecture contemporaine), cinéma-audiovisuel (plans, montage, histoire), théâtre (vocabulaire de la scène, genres, metteurs en scène), danse (composantes du mouvement, histoire, chorégraphes).
- Une fiche de cours pour chacun des 9 chapitres d’arts, collège compris (`js/cours-fiches-arts.js`).
- Versions anglaise et espagnole des 120 nouvelles questions (`js/mat-arts-lycee-trad.js`) ; noms des chapitres dans les 5 langues.
- Test v10.32.

## Version 10.31.0

Allemand LV2 au lycée (programme du BO spécial n° 1 du 22 janvier 2019) :
- 8 nouveaux chapitres de 20 questions expliquées (`js/mat-allemand-lycee.js`) : les huit axes de seconde en trois chapitres, les huit axes du cycle terminal en deux chapitres, la grammaire de seconde (parfait, prétérit, subordonnées, prépositions mixtes, comparatif, um… zu), la grammaire du cycle terminal (subjonctif II, passif, relatives, discours indirect, je… desto, déclinaisons) et la méthode (compréhension, expression, médiation, niveaux A2 → B1).
- Une fiche de cours pour chacun des 19 chapitres d’allemand, collège compris (`js/cours-fiches-allemand.js`).
- Versions anglaise et espagnole des 160 nouvelles questions (comme les autres chapitres d’allemand) ; noms des chapitres dans les 5 langues.
- Dans les vannes, l’article « die » est remplacé par « nom féminin » : le juge des vannes le confondait avec le verbe anglais « die ».
- Les anciens chapitres sont conservés. Test v10.31.

## Version 10.30.0

Espagnol LV2 au lycée (programme du BO spécial n° 1 du 22 janvier 2019) :
- 8 nouveaux chapitres de 20 questions expliquées (`js/mat-espagnol-lycee.js`) : les huit axes de seconde (« L’art de vivre ensemble ») en trois chapitres, les huit axes du cycle terminal (« Gestes fondateurs et mondes en mouvement ») en deux chapitres, la grammaire de seconde, la grammaire du cycle terminal (subjonctif, hypothèse, concordance, style indirect) et la méthode (compréhension, expression, médiation, niveaux A2 → B1).
- Une fiche de cours pour chacun des 20 chapitres d’espagnol, collège compris (`js/cours-fiches-espagnol.js`) ; les fiches du lycée sont longues, avec un exemple corrigé en quatre étapes.
- Version anglaise des 160 nouvelles questions (comme les autres chapitres d’espagnol) et noms des chapitres dans les 5 langues de l’interface. Les anciens chapitres sont conservés.
- Test v10.30.

## Version 10.29.0

SES en italien et en portugais :
- Les 13 chapitres du programme de SES (9 questionnements de terminale, 4 de première) sont traduits en italien et en portugais : 260 questions par langue, avec les mêmes pièges, les explications et les vannes.
- Traductions ajoutées dans les fichiers existants chargés à la demande (`js/mat-trad-it-humanites.js`, `js/mat-trad-pt-humanites.js`) ; la SES est désormais disponible dans les 5 langues de l’interface (anglais et espagnol depuis la v10.23).
- Test v10.29.

## Version 10.28.0

Physique-chimie de seconde complète (programme du BO spécial n° 1 du 22 janvier 2019) :
- 7 nouveaux chapitres de 20 questions expliquées (`js/mat-physique-seconde.js`) : corps purs, mélanges et solutions (concentration en masse, dilution, étalonnage) ; atome, tableau périodique, ions, molécules et mole ; transformations physiques, chimiques et nucléaires ; mouvement et interactions (référentiel, vecteur vitesse, gravitation, principe d’inertie) ; ondes sonores ; lumière, spectres, réfraction et lentilles ; signaux électriques et capteurs.
- Une fiche de cours par chapitre, avec exemple corrigé pas à pas, méthode et pièges (`js/cours-fiches-physique-seconde.js`).
- Noms et questions traduits en anglais, espagnol, allemand, italien et portugais, dans les fichiers de physique existants.
- Les anciens chapitres de seconde sont conservés.
- Test v10.28.

## Version 10.27.0

NSI de première et partie pratique :
- 6 nouveaux chapitres de 20 questions expliquées (`js/mat-nsi-premiere.js`) : représentation des données ; types construits et données en tables (CSV) ; web (HTML, CSS, JavaScript, HTTP, formulaires) ; architecture, réseaux et Linux ; programmer en Python (spécification, tests) ; algorithmique (dichotomie, tris, invariants, gloutons, k plus proches voisins).
- Six fiches de cours longues avec code Python commenté (`js/cours-fiches-nsi.js`).
- Entraînement à la partie pratique (1 h sur ordinateur, 25 % de la note) : quatre sujets en deux parties sur 20 (écrire une fonction et ses tests, compléter un programme fourni), corrigé et barème, vérification dans « Mes copies » (fonctions complètes, tests assert). Le sujet pratique est proposé avec l’épreuve de NSI et dans « Sujets rédigés de spécialité ».
- Traductions complètes (anglais, espagnol, italien, portugais), dans les fichiers NSI existants.
- Test v10.27.

## Version 10.26.0

NSI (terminale) au niveau de la ST2S, avec la cybersécurité :
- 11 nouveaux chapitres de 20 questions expliquées (`js/mat-nsi-programme.js`) : programmation objet et types abstraits ; listes, piles, files, dictionnaires ; arbres et ABR ; graphes ; bases de données et SQL ; processus, ordonnancement, SoC ; routage RIP/OSPF et chiffrement ; récursivité, calculabilité, paradigmes, tests ; diviser pour régner, programmation dynamique, recherche textuelle ; cybersécurité : menaces et bons réflexes ; cybersécurité : protéger réseaux, serveurs et applications web (point de vue défensif). Anciens chapitres conservés.
- Fiches de cours longues (`js/cours-fiches-nsi.js`) : 7 à 10 points essentiels, du code Python ou SQL commenté (nouveau champ « code » des fiches, affiché en bloc à chasse fixe), exemple corrigé, méthode, pièges ; plus une fiche méthode de l’épreuve.
- Trois sujets rédigés type bac 2027 (SQL/piles/routage et HTTPS ; ABR/graphes/programmation dynamique ; chiffrement/sécurité web/processus), trois exercices sur 20, corrigé et barème question par question, vérification adaptée dans « Mes copies ».
- Épreuve 2027 précisée : partie écrite 3 h 30 (coefficient 0,75), partie pratique 1 h sur ordinateur (coefficient 0,25), tout le programme de terminale.
- Traductions complètes : anglais et espagnol au démarrage, italien et portugais à la demande.
- Test v10.26.

## Version 10.25.0

HLP (humanités, littérature et philosophie) au niveau de la ST2S :
- 8 nouveaux chapitres de 20 questions expliquées (`js/mat-hlp-programme.js`) : les 6 thèmes de terminale (« La recherche de soi » : éducation, transmission et émancipation ; expressions de la sensibilité ; métamorphoses du moi ; « L’humanité en question » : création, continuités et ruptures ; histoire et violence ; l’humain et ses limites) et les 2 objets d’étude de première (pouvoirs de la parole, représentations du monde). Anciens chapitres conservés.
- Une fiche de cours par chapitre, plus une fiche méthode de l’épreuve (`js/cours-fiches-hlp.js`).
- Traductions complètes : anglais et espagnol au démarrage, italien et portugais à la demande (`js/mat-trad-it-humanites.js`, `js/mat-trad-pt-humanites.js`).
- Épreuve 2027 précisée : 4 h, un texte, interprétation littéraire ou philosophique (10 pts) et essai dans l’autre discipline (10 pts), tout le programme de terminale évaluable.
- 8 essais à rédiger dans « Mes copies », avec vérification (références littéraires et philosophiques, nuance), grille sur 10 et proposition de corrigé.
- Accueil : la carte « Saison » et l’alerte « Ta série est en danger » ne se chevauchent plus dans le bloc Jeux et entraînement.
- Test v10.25.

## Version 10.24.0

- HGGSP au niveau ST2S : `js/mat-hggsp-programme.js` ajoute 11 chapitres de 20 questions expliquées, soit 220 questions. La matière passe de 60 à 280 questions.
  - Terminale : un chapitre par thème. Les titres indiquent ce qui peut tomber à l'écrit en 2027 : thèmes 2, 4, 5 et 6, selon la rotation des années impaires du BO spécial n° 4 du 17 septembre 2026. Les thèmes 1 et 3 restent au programme.
  - Première : un chapitre pour chacun des cinq thèmes (démocratie, puissances, frontières, information, États et religions).
  - Questions traduites en anglais et en espagnol (`js/mat-trad-en-hggsp.js`, `js/mat-trad-es-hggsp.js`, dans le paquet), en italien et en portugais (`js/mat-trad-it-geopol.js`, `js/mat-trad-pt-geopol.js`, chargés à la demande) ; noms des chapitres traduits dans les cinq langues.
- `js/cours-fiches-hggsp.js` : une fiche de cours par chapitre, avec un exemple corrigé (introduction de dissertation, plan, présentation de document…), plus une fiche de méthode de l'épreuve 2027.
- Épreuve de HGGSP :
  - Les deux sujets de dissertation sur les thèmes 1 et 3 (océans, mémoires de la Seconde Guerre mondiale), qui ne peuvent pas tomber à l'écrit en 2027, sont remplacés par des sujets sur les thèmes 2 et 6. Un sujet sur le cyberespace est ajouté.
  - Les six sujets ont un corrigé : problématique, plan en trois parties, exemples datés.
  - Description de l'épreuve mise à jour : un sujet au choix parmi deux, étude critique sur un autre thème.
- Test v10.24.

## Version 10.23.0

- SES au niveau ST2S : `js/mat-ses-programme.js` ajoute 13 chapitres de 20 questions expliquées, soit 260 questions. La matière passe de 60 à 320 questions.
  - Terminale : un chapitre pour chacun des neuf questionnements évaluables en 2027 (croissance, commerce international, chômage, politiques européennes, structure sociale, mobilité sociale, mutations du travail, engagement politique, environnement).
  - Première : quatre chapitres (marchés et défaillances ; financement et monnaie ; socialisation, liens sociaux et déviance ; opinion, vote, risques et entreprises).
  - Questions traduites en anglais et en espagnol (`js/mat-trad-en-ses.js`, `js/mat-trad-es-ses.js`), comme l'exigent les règles des spécialités. Noms des chapitres traduits aussi en allemand, en italien et en portugais.
- `js/cours-fiches-ses.js` : une fiche de cours par chapitre, avec un exemple corrigé (taux de chômage, avantages comparatifs, élasticité, table de mobilité…), plus une fiche de méthode de l'épreuve 2027.
- Corrigés des cinq dissertations de SES (problématique, plan détaillé, documents à exploiter).
- Épreuve de SES : barème de l'épreuve composée mis à jour (3,5 + 5,5 + 9 points, plus 2 points de maîtrise de la langue). Le sujet de dissertation sur les inégalités et l'action publique, qui relevait d'un questionnement non évaluable en 2027, est remplacé par un sujet sur l'action publique pour l'environnement.
- Test v10.23.

## Version 10.22.0

- Nouveau `js/mod-spe-sujets.js` : sujets rédigés de spécialité, au format du bac 2027 (BO spécial n° 4 du 17 septembre 2026), avec corrigé détaillé et barème.
  - Mathématiques : 2 sujets de 4 exercices (probabilités conditionnelles et loi binomiale, suites, exponentielle et intégrale, géométrie dans l'espace ; équation différentielle, dénombrement, récurrence, Bienaymé-Tchebychev). 18 points + 2 points de maîtrise de la langue.
  - Physique-chimie : 2 sujets de 3 exercices (titrage d'un vinaigre, mouvement d'un ballon, diffraction ; cinétique d'ordre 1, bouilloire, condensateur). 18 points + 2 points de langue.
  - SVT : 2 sujets sur 15 points (synthèse sur 6, documents sur 7, langue sur 2) : méiose et fécondation, climats du passé ; réflexe myotatique, datation d'un granite.
  - Carte « Sujets rédigés de spécialité » dans les matières maths, physique-chimie et SVT ; les sujets sont aussi proposés dans « Ma copie » depuis les bacs blancs de spécialité.
  - « Ma copie » vérifie la méthode propre à chaque spécialité : calculs posés et justifiés, formules et unités, documents cités, schéma, raisonnement.
- Barèmes et durées mis à jour d'après le BO :
  - LLCA latin et grec : 4 h (au lieu de 3 h 30).
  - SVT : partie écrite sur 15 (6 + 7 + 2 points de langue) et ECE sur 5.
  - Maths et physique-chimie : 2 points de maîtrise de la langue précisés.
- Test v10.22 : numérotation, total des points de chaque sujet, points de chaque question, résultats recalculés.

## Version 10.21.0

- Nouveau `js/corriges-ecrits.js` : propositions de corrigés pour les écrits les plus travaillés.
  - Brevet : les 6 sujets de rédaction (réflexion et imagination) et les 2 thèmes de développement construit.
  - Bac de français : les 4 commentaires et les 12 dissertations, une par œuvre du programme 2027, avec la même problématique que le sujet.
  - Philosophie : les 12 sujets de dissertation, avec analyse du sujet, problématique, plan en trois parties et références.
- « Ma copie » affiche la proposition après la vérification. Elle n'est pas enregistrée dans la copie, donc les copies déjà commencées en profitent aussi. Elle précise qu'un autre plan est juste s'il répond au problème posé.
- Navigation : la flèche ← et le retour du navigateur, sur un écran de pays (États-Unis, Italie, Angleterre…), ramènent au programme d'où l'on vient par les onglets, jusqu'à la table des matières française. Avant, l'écran des États-Unis renvoyait sur lui-même ou sur l'écran d'ouverture.
- Tests v10.21 (corrigés et navigation).

## Version 10.20.0

- 📚 SVT, physique-chimie et technologie : une fiche de cours rédigée pour chacun des 55 chapitres, de la 6e à la terminale (39 fiches) : l’essentiel (formules, valeurs et unités), un exemple corrigé pas à pas (calcul ou raisonnement type brevet/bac), la méthode, les pièges et une vanne de Plumo.
- Format du brevet 2027 rappelé : épreuve de sciences d’1 heure, deux disciplines parmi physique-chimie, SVT et technologie.
- Test v10.20.

## Version 10.19.0

- 📚 Histoire-géographie-EMC : une fiche de cours rédigée pour chacun des 64 chapitres, de la 6e à la terminale (33 fiches, partagées entre les chapitres qui traitent la même période) : l’essentiel avec les repères datés, un exemple corrigé pas à pas (souvent une question type brevet ou bac), la méthode, les pièges et une vanne de Plumo.
- 📖 « Je n’ai pas compris la leçon » affiche désormais la fiche de cours rédigée quand le chapitre en a une (histoire-géo-EMC, français, anglais, ST2S…), avant les règles tirées des exercices.
- Test v10.19.

## Version 10.18.0

- 🖊️ Sujets rédigés type bac 2027 pour STMG et STI2D, avec corrigé détaillé et barème question par question, d’après les définitions d’épreuves du BO spécial n° 4 du 17 septembre 2026 :
  - STMG, management, sciences de gestion et numérique (4 h, plusieurs dossiers, 2 points de langue) : « L’atelier Roue Libre » (SCIC, seuil de rentabilité, amortissement, RGPD) et « La biscuiterie Kerlo » (turnover, absentéisme, part de marché, prix psychologique, PGI, sauvegarde, IA générative).
  - STMG, droit et économie (4 h, 10 + 10 points, langue 1,5 + 0,5) : responsabilité du commettant et inflation-pouvoir d’achat-taux directeurs ; dol et nullité, chômage structurel.
  - STI2D, 2I2D (partie écrite 3 h 30) : le vélo cargo électrique (énergie, autonomie, chaînes d’énergie et d’information, matériaux, recharge solaire).
  - STI2D, physique-chimie et mathématiques (3 h, 5,5 + 12,5 + 2) : décharge exponentielle, énergie cinétique, combustion du méthane, loi d’Ohm.
- « Ma copie » vérifie la méthode de ces épreuves (toutes les questions, calculs avec unités, notions de gestion, démarche juridique en cinq étapes, chaînes fonctionnelles, formules).
- Bac blanc : chaque épreuve STMG et STI2D propose sa partie rédigée ; la STI2D a désormais ses deux épreuves (2I2D et physique-chimie-maths) ; durées et barèmes mis à jour pour 2027.
- Test v10.18.

## Version 10.17.0

- 🌍 ST2S traduite en anglais, espagnol, allemand, italien et portugais : les 225 questions (BPH, STSS, chimie pour la santé, politiques de santé et sociales, démarche de projet), avec leurs réponses, leurs « pourquoi pas » et leurs explications. Même ordre et même bonne réponse que le français. Les institutions, lois et numéros d’urgence restent ceux de la France (le programme est français) ; les sigles français sont expliqués.
- L’italien et le portugais se chargent à la demande (comme les autres traductions it/pt), l’anglais, l’espagnol et l’allemand sont dans le paquet.
- Test v10.17 : 225 questions par langue, même nombre de propositions, vannes acceptées par le juge, séries ST2S servies dans la langue de l’interface.

## Version 10.16.0

- ⚡ Démarrage plus rapide sur le site (OVH) : le paquet de scripts est compacté (esbuild, outil de développement seulement) et préparé d’avance en Brotli et gzip. À télécharger au premier lancement : environ 2,5 Mo au lieu de 3,8 Mo (−33 %). Le paquet porte une empreinte dans son nom : le navigateur le garde un an sans risque de rester sur une ancienne version.
- .htaccess : envoi de la copie Brotli ou gzip selon le navigateur, sans recompression ; vérifié avec un vrai Apache 2.4 et Chrome (contenu décompressé identique, jeu complet chargé).
- L’appli Android n’embarque pas ces copies (inutile sur place). Sans esbuild installé, le paquet reste lisible comme avant (--sans-compacter pour le forcer).
- Test paquet ajouté (7 au lieu de 6).

## Version 10.15.0

- 📊 Espace parents : progression par matière — réponses, réussite, estimation sur 20 (à partir de 10 réponses, signalée comme une estimation d’entraînement), chapitres maîtrisés et chapitres fragiles (avec un bouton pour les retravailler), notes des contrôles, trimestres et examens blancs, avancement du parcours infirmier.
- ⌨️ Accessibilité : sur une question, les touches 1 à 4 (ou A à D) choisissent une proposition, Entrée ou → passe à la suite ; le numéro de la touche s’affiche sur les propositions (écran large) ; focus toujours visible au clavier.
- Test v10.15.

## Version 10.14.0

- 🩺 Parcours « Devenir infirmier·ère » (carte dans la matière ST2S) : test de positionnement d’environ 20 questions sans vanne, réussite calculée chapitre par chapitre ; plan semaine par semaine jusqu’au bac (16-17 juin 2027 en Tle), qui commence par les chapitres fragiles, avec un sujet rédigé toutes les trois semaines et le bac blanc ST2S les deux dernières semaines ; chaque semaine se coche (gardé sur l’appareil) ; l’après-bac (Parcoursup, 3 ans d’IFSI, diplôme d’État au grade de licence) et un lien vers l’espace IFSI.
- 🔎 Correction plus complète partout : après la règle, « Pourquoi pas les autres propositions ? » reprend chaque mauvaise proposition avec son explication (les blagues qui visent l’élève sont écartées).
- Anglais 6e et 5e : deux chapitres de 20 questions qui manquaient au programme — articles, premiers prétérits irréguliers, contes et légendes (6e) ; intensité (too, enough, so … that), condition (if + présent, will), discours indirect (said, told, asked if) (5e).
- Test v10.14.

## Version 10.13.0

- F5 (rafraîchir) ne ramène plus à l’accueil : l’appli retient, pour cet onglet, le dernier écran ouvert (matière, trimestres, annales, sujets…) avec la classe et la matière choisies, et y revient après le rechargement. Une série en cours ne peut pas être reprise : on revient alors au dernier menu. Seules des actions qui ouvrent un écran sont rejouées, jamais un réglage ni une réponse. Vérifié dans Chrome (Mes trimestres · ST2S → F5 → Mes trimestres).
- ST2S plus corsée : 60 questions de niveau examen ajoutées (225 au total) — cas cliniques à raisonner (infarctus, hypoglycémie, infertilité, cancer localisé), résultats d’analyses à interpréter (NFS, HbA1c, VEMS), calculs en plusieurs étapes (débit cardiaque, prévalence et incidence, écart en points et taux d’évolution, conversion mmol/L → mg/L, doses), pièges proches de la bonne réponse.
- Programmes des pays : la carte « Maths dans ma langue » laissait croire à des maths en français ; elle s’appelle maintenant « Maths en allemand », « en italien », « en espagnol », « en portugais » ou « en anglais » selon le pays.
- Test v10.13.

## Version 10.12.0

Entraînement à l’écrit en français.

- ✍️ Réécriture (exercice du brevet, 10 points), dans la matière Français : 8 passages écrits pour l’exercice (changer de personne, de temps, de genre et de nombre, passer au discours indirect). Correction automatique sans IA, mot par mot : chaque transformation demandée rapporte sa part des 10 points, chaque faute ajoutée ailleurs retire un demi-point. La correction surligne les mots faux et ce qui manquait, et explique la règle.
- 📋 Grille d’auto-évaluation après la vérification d’une copie (rédaction /40, développement construit, commentaire, dissertation, philosophie /20). L’élève coche ce qui est réussi, le total se calcule en direct. Les grilles sur 20 comptent la langue en quatre critères : orthographe grammaticale, orthographe lexicale, syntaxe, ponctuation et vocabulaire. C’est un repère, pas le barème officiel.
- Test v10.12.

## Version 10.11.0

- Le bouton « retour » du navigateur (Alt + ←, geste retour, bouton retour du téléphone) fait maintenant comme la flèche ← de l’écran : il remonte d’un écran dans le jeu (et ferme d’abord une fenêtre ouverte) au lieu de quitter tout le site. Sur l’écran d’ouverture, sans flèche, il quitte le site comme avant.
- Test v10.11.

## Version 10.10.0

- Mise à jour forcée des appareils restés sur un ancien code : quand la nouvelle version prend la main, le service worker demande à chaque onglet ouvert s’il sait se mettre à jour seul (js/maj-auto.js, chargé sur toutes les pages). Un onglet qui ne répond pas en 3 secondes tourne sur l’ancien code : il est rechargé d’office. Les pages récentes, elles, choisissent le bon moment (jamais au milieu d’une série).
- ST2S : 6 sujets rédigés type bac 2027 — 3 dossiers de STSS (renoncement aux soins des jeunes, maintien à domicile des personnes âgées, surpoids de l’enfant ; 5 + 13 + 2 points) et 3 cas cliniques de CBPH (diabète de type 2, grippe en établissement pour personnes âgées, dépistage du cancer colorectal). Documents originaux, données fictives annoncées.
- Chaque sujet a un corrigé question par question avec le détail des points ; il s’affiche après la vérification de la copie. Vérification de méthode sans IA propre à la ST2S : toutes les questions traitées, chiffres avec unités, références aux documents, notions du programme, vocabulaire scientifique, raisonnement en étapes.
- Les bacs blancs ST2S (CBPH et STSS) ont maintenant leur partie rédigée, tirée parmi ces sujets.
- Tests v10.10 (dont un test qui exécute le service worker avec deux onglets, l’un récent, l’autre ancien).

## Version 10.9.0

Mise à jour automatique, y compris sur les ordinateurs.

- Le jeu redemande la dernière version toutes les 30 minutes, à chaque retour sur l’onglet (après 5 minutes) et au retour du réseau. Avant, il ne vérifiait qu’à l’ouverture : un onglet ou une appli installée restés ouverts des jours gardaient l’ancienne version.
- Quand la nouvelle version est prête : rechargement immédiat si le jeu vient d’être ouvert ou si l’on est sur un écran d’accueil ; sinon au prochain retour à l’accueil (jamais au milieu d’une série), avec un bandeau « Mettre à jour » pour ne pas attendre. Avant, si la version arrivait pendant une activité, rien ne se passait jusqu’à la visite suivante.
- Le service worker télécharge les fichiers de la nouvelle version sur le serveur (cache:'reload'), jamais dans le cache HTTP du navigateur : sur un hébergement qui garde les fichiers quelques minutes (GitHub Pages), d’anciens fichiers pouvaient sinon entrer dans la nouvelle version.
- Test v10.9.

## Version 10.8.0

Série ST2S (sciences et technologies de la santé et du social), la voie technologique la plus suivie pour devenir infirmier ou infirmière, vérifiée sur les programmes officiels et la note de service du 11-09-2026 (session 2027).

- Nouvelle matière « ST2S » avec 15 chapitres :
  - 1re : biologie et physiopathologie humaines (organisation et motricité, digestion et nutrition, cardio-vasculaire, respiratoire), STSS (santé, bien-être, cohésion sociale et indicateurs ; protection sociale et modes d’intervention), physique-chimie pour la santé ;
  - Tle : CBPH (milieu intérieur et diabètes ; immunité, grippe, vaccination, antibiorésistance ; reproduction ; gènes et cancer ; chimie : prévenir, analyser, choisir), STSS (politiques de santé ; politiques sociales ; démarche de projet et méthode de l’épreuve).
- 165 questions rédigées, chacune avec une explication détaillée ; des cas cliniques pour entraîner le raisonnement diagnostique demandé en 2027 ; calculs générés à l’infini (taux d’incidence, prévalence, évolution en %, dilutions, masses, doses en mg/kg, pH).
- 15 fiches de cours (essentiel, exemple corrigé, méthode, pièges), utilisées par « 💡 Comment répondre ? ».
- Épreuves corrigées : CBPH 4 h (chimie ≈ 1 h coef. 3, BPH ≈ 3 h coef. 13) au lieu de « 3 h » ; épreuve de STSS ajoutée (3 h, 5 + 13 + 2 points) ; le bac blanc ST2S contient les deux.
- Test v10.8.

## Version 10.7.0

Audit de sécurité (détail dans docs/SECURITE.md, section « Audit v10.7 »).

- CSP sur toutes les pages (professeur, 3D, Mots City, mentions légales) ; empreintes des scripts en ligne tenues par outils/csp-pages.py.
- En-têtes HTTP : HSTS, anti-cadre (X-Frame-Options, frame-ancestors), Permissions-Policy, Cross-Origin-Opener-Policy.
- docs/ n'est plus publié ; dossiers de travail refusés par .htaccess ; bibliothèques PHP credits-lib et veille-publier interdites d'accès direct.
- Veille : redirections vérifiées une à une ; jeton accepté dans l'en-tête X-Veille-Jeton.
- Échappement d'un mot de dictée et des scores venus du serveur ; .gitignore complété (réglages, clés).
- Tests v10.7 (jeu) et 2 tests serveur de plus.

## Version 10.6.1

- Écran de question rangé : le chrono est en haut à droite (il formait une grande colonne vide), « Sûr(e) / Pas sûr(e) » est sous la question, la réponse écrite prend la place des choix.
- Réponse écrite guidée : « Réponse attendue : un seul mot » (ou « 3 mots »…), et un message plus clair après « Je ne sais pas : montre les choix ».
- Questions de forme de phrase précisées : une phrase a plusieurs formes à la fois (affirmative ou négative, active ou passive, neutre ou emphatique), donc chaque question dit laquelle on cherche ; explication détaillée pour « C’est Lina qui a gagné. » (fr, en, es).
- « 💡 Comment répondre ? » sur chaque question (maths et matières) : l’aide s’ouvre sans quitter la question, avec l’essentiel de la leçon et la méthode (fiche de cours, ou explications des autres questions du chapitre). Elle ne donne jamais la réponse de la question posée.
- Test v10.6.1.

## Version 10.6.0

Français complété d’après la vérification des programmes officiels.

- Conjugaison : le générateur propose maintenant le plus-que-parfait, le futur antérieur, le passé antérieur, l’impératif présent (tu, nous, vous, sans pronom) et le subjonctif présent (« que je… », à partir de la 4e). Chaque correction donne la règle de formation puis la conjugaison complète du verbe, en français, anglais et espagnol.
- Le subjonctif n’est plus proposé en 5e dans « Conjugaison : subjonctif, impératif… » ; sept questions d’impératif, de conditionnel et de temps composés le remplacent.
- Nouveaux chapitres (20 questions chacun, traduits en anglais et en espagnol, avec fiche de cours) :
  - 6e : récits des origines, poésie, théâtre « se masquer, jouer, déjouer », récits d’aventure, monstres ;
  - 5e : comédie et société sens dessus dessous, fables, paroles rapportées, registres, néologismes, valeurs du présent et de l’imparfait ;
  - 4e : informer, s’informer, déformer ? (presse, fait et opinion, sources), la ville, discours indirect et indirect libre ;
  - 3e : se raconter, dénoncer, progrès et rêves scientifiques, dystopies ;
  - 2nde : littérature d’idées et presse, poésie du Moyen Âge au XVIIIe siècle, valeurs des temps, lexique ;
  - 1re : subordonnées circonstancielles et choix du mode.
- Test v10.6.

## Version 10.5.0 — Maths complétées d’après les programmes, Plumo vivant, bravos jamais répétés

- Maths (js/maths-2026-complements.js, 6 langues, corrections calculées, explications détaillées) : 6e multiplier et diviser des décimaux, encadrer, médiatrice / bissectrice / cercle circonscrit ; 5e hauteurs, médianes, médiatrices ; 2nde parité, écart type, boîte à moustaches, stabilisation des fréquences ; 1re approximation affine, dérivée de g(ax + b), projeté orthogonal, indépendance et épreuves de Bernoulli, variance ; terminale récurrence, équations différentielles, intégration par parties, sommes de variables aléatoires et loi des grands nombres. Une fiche de cours par notion (js/cours-fiches-complements.js).
- Plumo vivant (js/plumo-vivant.js) : respiration plus marquée, gestes au repos tirés au hasard toutes les 3 à 7 secondes (regarder autour, pencher la tête, sautiller, se dandiner, gonfler ses plumes, hocher la tête, faire un tour), le hibou se tourne vers le pointeur et réagit quand on le touche. Tout s’arrête si le système demande moins d’animations ou en mode facile.
- Bravos jamais répétés : plus de 300 phrases composées par langue (ouverture × réaction de Plumo), tirées sans remise grâce à la mémoire des vannes ; utilisées par les matières, le coin maths et le labo de sciences, et une fois sur deux en français.
- Nouveau test v10.5.

## Version 10.4.0 — Anglais du lycée au programme de 2025, premières corrections du rapport de conformité

- Anglais 2nde, 1re et terminale : les chapitres « Les axes du programme de 2nde » et « Les axes de 1re et de terminale » décrivaient le programme de 2019 (huit axes, thèmes « L’art de vivre ensemble » et « Gestes fondateurs et mondes en mouvement »). Ils suivent désormais le programme de langues vivantes du BO n° 22 du 29 mai 2025 : six axes par classe, l’axe 6 obligatoire (Commonwealth en 2nde, aires anglophones américaines en 1re, Royaume-Uni et ses nations en terminale), niveaux B1+ (2nde, 1re) et B2 (terminale) en LVA. Nouveau fichier js/mat-anglais-axes-2025.js ; fiches de cours réécrites.
- SVT (gamètes) : l’énoncé précise « chez l’être humain » ; la réponse devient « 23 chromosomes : un seul chromosome de chaque paire », avec une explication complète (46 chromosomes en 23 paires, méiose, fécondation), en 6 langues.
- Tests : la suite principale libère la mémoire après chaque test (`--expose-gc`) ; elle dépassait 4 Go sans cela.
- Nouveau test v10.4.

## Version 10.3.1 — Camp d’entraînement lisible

- Le cadre du grade avait un fond crème sous un texte presque blanc : il prend maintenant le fond translucide des autres cartes, texte clair.
- La mission du jour affichait deux numérotations (« 1. » à gauche et « ⬜ 1. » au centre) : la liste n’a plus de puces et reste groupée au centre, alignée à gauche.
- Fiches de cours, corrigés d’examen et Grand oral blanc : listes alignées à gauche, support et grille lisibles sur fond sombre.
- Nouveau test v10.3.1.

## Version 10.3.0 — Grand oral blanc au camp d’entraînement

- Nouveau module js/mod-grand-oral.js, accessible depuis le camp (carte « 🎤 Grand oral blanc »), au format de la session 2027.
- L’élève écrit ses deux questions (gardées sur l’appareil ; un thème sans point d’interrogation est refusé avec une vanne de Plumo), le jury en tire une.
- 20 minutes de préparation chronométrées avec un support facultatif, 10 minutes de présentation (arrêt automatique au bout de 10 minutes), puis 10 minutes d’échange : six questions de relance tirées parmi seize, qu’un proche peut lire à voix haute.
- Auto-évaluation sur les cinq critères de la grille indicative (quatre niveaux chacun) : note indicative sur 20, moins 2 points si la présentation dure moins de 8 minutes ; critère à travailler en priorité ; lien vers le chapitre « Grand oral ».
- Rien n’est enregistré (ni voix ni image) ; les essais apparaissent dans l’Espace parents. Écrans traduits en anglais, espagnol, allemand, italien et portugais.
- Nouveau test v10.3.

## Version 10.2.0 — Philosophie de terminale : méthode du bac et Grand oral

- Nouveau chapitre de philosophie « Méthode du bac : la dissertation et l’explication de texte » (20 questions) : analyse du sujet, problématique, plan, transitions, conclusion, explication sans paraphrase, en fait / en droit, gestion du brouillon.
- Nouveau chapitre « Le Grand oral : convaincre en 20 minutes » (20 questions) : modalités de la session 2027 (note de service du 17 septembre 2026), jury, support, grille d’évaluation, logos / ethos / pathos, attitude face au jury.
- Les deux chapitres en anglais, espagnol, italien et portugais, et une fiche de cours pour chacun.
- Correction des questions existantes sur le Grand oral : le troisième temps (projet d’orientation) a été supprimé à partir de la session 2024, et non 2026 ; le candidat peut s’appuyer sur un support préparé (il ne « parle pas sans notes »).
- Nouveau test v10.2.

## Version 10.1.0 — Français de 1re : un chapitre par objet d’étude du bac

- Quatre nouveaux chapitres de 1re (domaine « Le bac de français »), 20 questions chacun : poésie du XIXe au XXIe siècle, littérature d’idées du XVIe au XVIIIe siècle, roman et récit du Moyen Âge au XXIe siècle, théâtre du XVIIe au XXIe siècle.
- Œuvres et parcours au programme 2026-2027 (Rimbaud, Ponge, Dorion ; La Boétie, Fontenelle, Graffigny ; Chrétien de Troyes, Zola, Simone Schwarz-Bart ; Corneille, Musset, Sarraute), plus les notions d’analyse de chaque genre.
- Questions traduites en anglais et en espagnol (titres et parcours gardés en français, entre « »).
- Une fiche de cours par objet d’étude : l’essentiel, un exemple pas à pas, la méthode, les pièges, une vanne de Plumo.
- Nouveau test v10.1.

## Version 10.0.0

**📚 La base de connaissances est complète en français, anglais et maths** : les 20 notions d’anglais qui n’avaient pas de fiche en ont une (js/cours-fiches-anglais.js) — cours de l’année de la 6e à la 3e, grammaire de 6e et de 5e, jours/heures/nombres, pays et fêtes anglophones, Royaume-Uni, Irlande, États-Unis, axes de 2nde, compréhension de l’écrit, pièges de traduction, It’s time / I’d rather, et l’anglais du supérieur (certifications, anglais universitaire, scientifique, professionnel, niveau C1). Total : 264 fiches ; chaque chapitre de français, d’anglais et de maths, de la 6e au bac, a sa fiche rédigée.

**👨‍👩‍👧 Espace parents : le camp d’entraînement d’un coup d’œil** — grade, points, jours d’affilée, notions acquises, classe atteinte dans chaque matière (avec « en avance »), notes des tests de passage et meilleures notes des séries d’examen. Rien ne s’affiche tant que l’enfant n’a pas utilisé le camp.

## Version 9.9.0

**🚀 Prendre de l’avance** (camp d’entraînement) : un élève qui a appris toutes les leçons de son année peut préparer la classe suivante, **matière par matière** (français, anglais, maths).
- **Bilan de l’année** : pour chaque matière, la classe en cours et les notions acquises (validées à 7/10 dans le camp).
- **Test de passage** : 20 questions de toute l’année, 20 minutes, sans vanne pendant l’épreuve ; **15/20** pour réussir. Corrigé détaillé à la fin, dernière note gardée.
- **Classe suivante** : réussi, la matière passe au niveau supérieur (6e → 5e → … → Tle) — leçon du jour, séries sans filet, base de connaissances et fiches suivent ; +100 points. On peut en être en 5e en maths et en 6e en français.
- **Retour possible** à sa classe à tout moment ; une avance n’est jamais en dessous de la classe réelle (si l’élève change de classe, l’avance s’efface d’elle-même).
- **Au bout du programme** (1re en français, Tle en anglais et en maths) : place aux niveaux experts.
- La révision espacée des erreurs continue dans la mission du jour.

## Version 9.8.0

**📚 Fiches de cours dans la langue de l’interface** : une fiche peut maintenant avoir sa traduction (AMI_COURS.traduire / get(clé, langue)). Avec l’interface en anglais, la fiche s’affiche en anglais (balisée lang="en" pour les lecteurs d’écran) ; sans traduction, la version française reste affichée.
- **Les 13 fiches des niveaux experts sont traduites en anglais** (js/cours-fiches-en.js) : mathématicien, généticien, géophysicien. Ces trois niveaux sont donc entièrement en anglais (questions, vannes, règles et fiches).
- Les chapitres « Écrire » et « Parler » restent en français, comme toute la matière « Anglais (6e → bac) », faite pour les francophones qui apprennent l’anglais.

## Version 9.7.0

**🧬 Niveau généticien et 🌋 niveau géophysicien traduits en anglais** (js/mat-trad-en-experts.js) : 8 chapitres, 160 questions avec leurs vannes et leurs règles — génétique moléculaire, hérédité, évolution et génomique, génétique médicale ; sismologie, géodynamique, volcans et planètes, climat. Les trois niveaux experts sont maintenant entièrement disponibles en anglais (260 questions).
- Restent en français pour l’instant : chapitres « Écrire » et « Parler » d’anglais, fiches de cours.

## Version 9.6.0

**🧠 Niveau mathématicien traduit en anglais** (js/mat-trad-en-experts.js) : les 5 chapitres — raisonnement et logique, arithmétique, nombres complexes, suites et analyse, probabilités avancées — soit 100 questions avec leurs vannes et leurs règles. Avec l’interface en anglais, les séries de ce niveau sortent maintenant en anglais.
- Restent en français pour l’instant : niveaux généticien et géophysicien, chapitres « Écrire » et « Parler » d’anglais, fiches de cours (prochaines livraisons).

## Version 9.5.0

**📚 Toutes les notions de maths, de la 6e à la terminale, ont leur fiche de cours** (js/cours-fiches-maths-lycee.js) : 44 fiches de plus.
- **2nde** : intervalles, fonction carré, signe d’une fonction affine, évolutions réciproques, ensembles de nombres, valeur absolue, encadrement de racines, quotient nul, tableaux de signes, colinéarité, norme, équation cartésienne, coefficient multiplicateur, proportion de proportion, quartiles, fréquences conditionnelles, tests de dépistage, logique, Python.
- **1re** : automatismes de l’épreuve anticipée, discriminant, forme canonique, signe du trinôme, suites récurrentes, sommes de termes, tangente, dérivée d’un produit, variations, produit scalaire et angle, équation de cercle, espérance.
- **Tle** : limites de suites, dérivées composées, primitives, géométrie dans l’espace, équations avec exp et ln, croissances comparées, convexité, TVI, sinus et cosinus, primitives de eˣ et 1/x, loi binomiale (espérance, variance), représentation paramétrique.
- La base de connaissances compte maintenant 244 fiches.

## Version 9.4.0

**📚 Toutes les notions de maths du collège ont leur fiche de cours** (js/cours-fiches-maths-college.js) : 61 fiches de plus, de la 6e à la 3e — arrondis, nombres mixtes, divisibilité, programmes de calcul, unités d’aire et de volume, probabilités, droite graduée, symétrie axiale, quadrilatères, patrons ; relatifs, expressions littérales, remises, événement contraire, décomposition en facteurs premiers, carrés et cubes, développer et factoriser, contre-exemple, suites de motifs, fréquences, aire du disque, angles et parallélisme, parallélogrammes, Scratch ; puissances de 10, produit en croix, moyenne pondérée, deux dés, translation et rotation, fonctions, étendue, variables et boucles ; volumes, fractions irréductibles, notation scientifique, antécédents, latitude et longitude, sections, débit, lecture graphique, Python.
- La base de connaissances compte maintenant 200 fiches : tout le français, toutes les maths du collège, l’essentiel des maths du lycée et de l’anglais, et les niveaux experts.

## Version 9.3.0

**📚 44 nouvelles fiches de cours** (js/cours-fiches-plus.js) — la base de connaissances passe à 139 fiches :
- **Français : toutes les notions ont maintenant leur fiche** — cours de l’année de la 6e à la 1re, « Œuvres, mouvements et épreuve du bac » (programme 2026-2027), orthographe rectifiée de 1990, « Dire l’amour », groupe nominal et étymologie, « Voyager en poésie, devenir héros ».
- **Maths du collège : 30 notions de plus** — décimaux, division euclidienne, conversions, durées, angles, cercle, solides, fractions (simplifier, comparer, multiplier, diviser), réduire, aire du triangle, échelles, nombres premiers, volumes (pavé, cylindre, pyramide, cône, boule), triangles, symétrie centrale, ratio, double distributivité, vitesse, réciproque de Pythagore, racine carrée, produit nul, évolutions, inéquations, agrandissement, homothétie.

**Niveaux experts : un chapitre de plus chacun** (js/mat-experts-plus2.js), 20 questions et une fiche :
- 🧠 Mathématicien : probabilités avancées (Bayes et tests médicaux, Monty Hall, paradoxe des anniversaires, lois usuelles, théorème central limite).
- 🧬 Généticien : génétique médicale (modes de transmission, drépanocytose et paludisme, cancers, thérapie génique, dépistage, éthique).
- 🌋 Géophysicien : climat, océans et atmosphère (effet de serre, albédo, montée des mers, circulation océanique, El Niño, carottes de glace, accords de Montréal et de Paris).

## Version 9.2.0

**📝 Séries d’examen au camp d’entraînement** : pour le brevet, le bac de français, les maths anticipées, le bac et le niveau supérieur (niveaux experts), 20 questions au format de l’examen (brevet : français, maths, histoire-géo, SVT, physique ; bac : philosophie, maths, anglais, histoire-géo…), chronométrées (20 minutes), sans vanne ni correction pendant l’épreuve comme un vrai examen. À la fin : note sur 20, verdict de Plumo, corrigé de chaque erreur (ta réponse, la bonne réponse, la règle) ; meilleure note gardée. L’examen choisi comme objectif apparaît en premier.

**📚 28 fiches de cours du lycée** (js/cours-fiches-lycee.js), avec l’essentiel, un exemple corrigé, la méthode, les pièges et une vanne :
- **Maths** : vecteurs, équations de droites, fonctions de référence, taux d’évolution, probabilités (2nde) ; dérivation, suites, exponentielle, produit scalaire, probabilités conditionnelles, cercle trigonométrique (1re) ; limites, logarithme, primitives et intégrales, loi binomiale, dénombrement (Tle).
- **Anglais** : present perfect en be + -ing, déduction, wish, phrasal verbs, mots de liaison, conditionnel passé, have something done, V-ing ou to, inversion, insistance, axes du cycle terminal, bac et attestation de langues (oral de 10 minutes, session 2027).
- La base de connaissances compte maintenant 95 fiches.

## Version 9.1.0

**📚 46 nouvelles fiches de cours** (js/cours-fiches-college.js) — la base de connaissances couvre maintenant l’essentiel du collège :
- **Français** : conjugaison, nature et fonctions des mots, vocabulaire, figures de style, auteurs et mouvements, types et formes de phrases, modes (subjonctif, impératif, conditionnel).
- **Anglais** : be et have got, présent simple, there is/are, can et impératif, possessifs et génitif, be + -ing, prétérit, comparatifs, quantifieurs, verbes irréguliers, futur, passif, relatives, discours indirect, faux amis.
- **Maths** : priorités, fractions, proportionnalité, pourcentages, aire et périmètre, relatifs, équations, distributivité, moyenne, puissances, notation scientifique, cosinus, factorisation, fonctions affines, trigonométrie, probabilités, arithmétique, médiane.
- Chaque fiche : l’essentiel, un exemple corrigé pas à pas, la méthode, les pièges et une vanne de Plumo. Elles servent aussi de « leçon du jour » dans le camp d’entraînement.

**Un chapitre de plus par niveau expert** (js/mat-experts-plus.js), 20 questions et une fiche chacun :
- 🧠 Mathématicien : suites, limites et analyse (croissances comparées, TVI, primitives, convexité).
- 🧬 Généticien : évolution, phylogénie et génomique (spéciation, homologies, horloge moléculaire, paléogénomique).
- 🌋 Géophysicien : volcans, risques et planètes (types d’éruptions, surveillance, tsunamis, Olympus Mons, Io, Vénus).

## Version 9.0.0

**🎖️ Le camp d’entraînement** (Matières et Maths → « Camp d’entraînement », js/mod-intensif.js) — un entraînement intensif pour qui le veut :
- **Mission du jour, dans un ordre imposé** : 1) revoir ses erreurs (révision espacée), 2) la leçon du jour — fiche de cours (l’essentiel, un exemple corrigé pas à pas, la méthode, les pièges), puis 10 questions, 7 pour valider la notion —, 3) une série commando sans filet, 4) ses propres fiches (cahier). La leçon tourne entre français, anglais et maths, dans la classe de l’élève.
- **Séries sans filet** : chrono serré (25 s par question), une erreur et la série s’arrête ; records par matière.
- **Grades** de Recrue à Général, points, jours de service d’affilée, **compte à rebours** vers l’examen choisi (brevet, bac de français, maths anticipées, bac, diplôme du supérieur), accès direct aux examens blancs et au cahier.
- **📚 Base de connaissances** : toutes les notions du programme par classe (ou toutes classes), avec leur fiche rédigée ou l’essentiel tiré des questions, la marque « acquise », et les **fiches écrites par l’élève** (📒 Mon cahier, sur l’appareil) ; bouton « Écrire ma fiche » sur chaque notion.
- Plumo joue le sergent instructeur : il taquine la réponse, jamais l’élève.

**📚 21 fiches de cours rédigées** (js/cours-fiches.js) : français (grammaire de l’oral, méthode commentaire/dissertation, accords et phrase complexe, participe passé, homophones), anglais (écrire, parler, present perfect, conditionnel, modaux), maths (Pythagore, Thalès, second degré, identités remarquables), et les niveaux experts.

**Français du lycée renforcé** (js/mat-francais-bac.js, traduit en anglais et en espagnol) : « Bac : la question de grammaire de l’oral » (2nde, 1re), « Bac : méthode du commentaire et de la dissertation » (1re), « Langue en 2nde : accords et phrase complexe » — 20 questions chacun. La 1re passe de 80 à 120 questions.

**Anglais** (js/mat-anglais-ecrire.js) : « Écrire en anglais : l’expression écrite (B1 → B2) » et « Parler en anglais : prise de parole et interaction » (dont l’interrogation orale de 10 minutes de l’attestation de langues, session 2027) — 20 questions chacun.

**Niveaux experts**, au-delà du programme (Tle, supérieur ; visibles avec « Voir toutes les matières » pour les plus jeunes) :
- **🧠 Niveau mathématicien** : raisonnement et logique, arithmétique (PGCD, Bézout, Gauss, congruences, Fermat), nombres complexes.
- **🧬 Niveau généticien** : génétique moléculaire (de l’ADN à la protéine, mutations, PCR, CRISPR), hérédité, méiose et génétique des populations (Hardy-Weinberg).
- **🌋 Niveau géophysicien** : sismologie et intérieur de la Terre, géodynamique (plaques, paléomagnétisme, isostasie, gravité). Les chapitres GEOPS d’Objectif NASA restent en place.
- 20 questions par chapitre, une vanne par mauvaise réponse, une fiche de cours par chapitre. Questions en français pour l’instant (noms traduits dans les 5 langues).

## Version 8.9.0

- **Astronomie traduite en italien et en portugais** : les 10 chapitres joués (étoiles, Système solaire, lumière, gravitation, vie des étoiles, galaxies, cosmologie, exoplanètes, instruments, objets compacts), 20 questions chacun, avec leurs vannes et leurs règles. Fichiers chargés à la demande (`js/mat-trad-it-sup.js`, `js/mat-trad-pt-sup.js`).
- **Après le bac, la carte d'anglais change d'intitulé** : « Anglais du supérieur — TOEIC, IELTS, anglais universitaire, scientifique et professionnel, niveau C1 » au lieu de « Anglais (6e → bac) ». Le contenu ne change pas (les 5 leçons du supérieur existaient déjà) ; la carte habituelle reste pour les autres classes. Textes traduits en 5 langues.
- Restent en français en italien/portugais : droit et médecine (prochaines livraisons).

## Version 8.8.0 — Spécialités HGGSP, HLP et NSI en italien et en portugais

- HGGSP (1re, Tle, cours), HLP (1re, Tle, cours) et NSI (1re, Tle, cours) entièrement traduits : 180 questions par langue, titres d’œuvres traduits, aucune citation inventée.
- Le test qui vérifie qu’une matière non traduite reste en français porte maintenant sur l’astronomie.

## Version 8.7.0 — Chargement à la demande des traductions italiennes et portugaises

- Les dix fichiers de traduction des matières en italien et en portugais (≈ 1,7 Mo sur 11,3 Mo de scripts) ne sont plus chargés au démarrage pour tout le monde. `js/charge-langues.js` les charge, dans l’ordre, quand la langue de l’interface passe à l’italien ou au portugais, une fois le jeu chargé.
- Ils restent dans le cache du service worker : le jeu en italien ou en portugais fonctionne toujours hors connexion.
- Dans la version publiée, le paquet de scripts ne les contient plus ; ils restent des fichiers à part.
- Tests : chargeur (rien en français, ordre des fichiers, pas de double chargement) et paquet de production.
- **Correctif d’affichage** : après une erreur, le bouton « J’ai compris — continuer » pouvait passer sur deux lignes et recouvrir la fin de l’explication de Plumo. La bulle se place maintenant juste au-dessus de la rangée de boutons, quelle que soit sa hauteur (et à chaque redimensionnement) ; sur grand écran, le bouton tient sur une ligne.

## Version 8.6.0 — Copies de SES, de HGGSP et note de synthèse du CRFPA

- **SES (terminale)** : deux sujets de dissertation à rédiger dans « 🖊️ Mes copies » depuis l’examen de spécialité. Vérification de méthode adaptée : exemples chiffrés, mécanismes expliqués, auteurs et théories.
- **HGGSP (terminale)** : comme le jour J, une dissertation ET une étude critique de document (déclaration Schuman du 9 mai 1950 ou préambule de la Charte des Nations unies, extraits exacts vérifiés). Vérification : dates et repères, présentation du document, citations, regard critique.
- **Note de synthèse blanche (CRFPA)**, dans « ⚖️ Devenir avocat » : deux dossiers de cinq documents (le droit à l’oubli numérique ; la garde à vue et les droits de la défense), résumés pédagogiques de textes réels, avec la méthode. Vérification : références aux documents, neutralité (repère « à mon avis », « je pense »…), plan annoncé en deux parties ; pas de conclusion exigée.
- **Correction par l’IA** (serveur) : quatre nouveaux barèmes sur 20 (SES, HGGSP dissertation, HGGSP étude critique, note de synthèse).

## Version 8.5.0 — Examens à jour du BO spécial n° 4 du 17 septembre 2026

- **Brevet 2027** : le brevet blanc devient « Brevet blanc 2027 » ; barèmes officiels mis à jour (histoire-géographie notée sur 40 avec un exercice sur documents de 15 points et un exercice de 25 points : développement construit d’au moins 30 lignes + croquis, schéma ou frise ; sciences : deux disciplines sur trois annoncées deux mois avant, 1 point de maîtrise de la langue chacune ; maths : 2 points de maîtrise de la langue ; pas de QCM au vrai brevet en maths et en sciences). Coefficients inchangés.
- **Développement construit** (Mes copies) : sujet et longueur attendue passés à « au moins trente lignes ».
- **Épreuve anticipée de maths** : automatismes en questions à réponses courtes, 2 points de maîtrise de la langue.
- **Grand oral (session 2027)** : présentation d’une question (10 min) puis échange avec le jury (10 min) ; le temps sur le projet d’orientation est supprimé. Questions du quiz corrigées.
- **Correction des copies** : le serveur rappelle la règle 2027 (une copie très défaillante en maîtrise de la langue ne peut pas avoir la moyenne).
- Espace Officiel : lien vers le BO spécial n° 4.
- Le test v5.78 vérifie le nouveau libellé des automatismes.
- **Correctif publication GitHub Pages** : `outils/preparer-www.js _site` recopiait le dossier `_site` dans lui-même à l’infini (`_site/_site/_site/…`), ce qui faisait échouer l’étape « publier » (la 5e vérification en rouge sur chaque fusion). Le dossier de destination est maintenant exclu (`_site`, `_ovh` aussi pour OVH) ; nouveau test dans `tests/paquet.test.js`.

## Version 8.4.0 — 📼 Le défi rétro étoffé

- **La vraie dictée** (`js/mod-retro-plus.js`) : 8 textes du domaine public (La Fontaine, Daudet, Hugo, Verlaine). Plumo lit groupe par groupe en disant la ponctuation (voix de synthèse, rien n’est enregistré), l’élève écrit, puis correction mot à mot : barème du certificat d’études (dictée sur 10, une faute = 2 points, accent ou majuscule = 1 point, ponctuation non comptée). Le texte peut aussi être dicté par un adulte.
- **Quatre nouvelles épreuves** : histoire par cœur, leçons de choses, les mots de l’école d’autrefois, problèmes à l’ancienne (20 questions chacune).
- **40 questions** pour chacune des cinq épreuves d’origine ; chaque partie tire 20 questions. Le BEPC rétro reste à 20 questions, réparties sur les 9 épreuves.
- **Le Certificat d’études** : la dictée puis 20 questions, note sur 20, reçu à 10 sauf zéro à la dictée (éliminatoire comme autrefois). Page « Le certif, c’était quoi ? » avec repères et sources (circulaire Duruy de 1866, loi du 28 mars 1882, décret de 1989).
- **Le duel des générations** : deux joueurs, les mêmes 10 questions, chacun son tour ; les prénoms ne sont pas enregistrés.
- **Récompenses d’époque** : un bon point par bonne réponse, une image tous les dix bons points (12 à collectionner), tableau d’honneur des meilleures notes.
- Le test v6.47 suit ces nouveaux chiffres (9 épreuves, séries de 20).

## Version 8.3.0 — Toute la philosophie en italien et en portugais

- Les sept dernières notions sont traduites : la raison, la religion, la science, la technique, le temps, le travail, la vérité (140 questions par langue).
- La philosophie est désormais entière en italien et en portugais : repères, auteurs, méthode et les 17 notions.
- Le test qui vérifie qu’une matière non traduite reste en français porte maintenant sur la HGGSP.

## Version 8.2.0 — ⚖️ Devenir avocat, et cinq notions de philosophie en italien et en portugais

- **Devenir avocat** (Droit, niveau Sup) : 4 leçons de 20 questions, en français, anglais et espagnol (noms en italien et portugais) — le parcours (master 1, CRFPA, 18 mois d’école, CAPA, master 2 depuis 2025, serment), l’examen d’entrée (épreuves et coefficients de la session 2026 publiés par le CNB), la déontologie et la vie du cabinet, la pratique (procès, garde à vue, plaidoirie).
- **Espace « ⚖️ Devenir avocat »** sur l’écran Droit (`js/mod-avocat.js`) : CRFPA blanc (40 questions, 60 min, sans vanne, note sur 20 et corrigé), révision avec les vannes, grand oral blanc (12 sujets sur les libertés et droits fondamentaux, 1 h de préparation chronométrée, méthode de l’exposé, questions possibles du jury), liens officiels du CNB.
- **Philosophie en italien et en portugais** : l’inconscient, la justice, le langage, la liberté, la nature (100 questions par langue).
- Le test qui vérifiait qu’une notion non traduite reste en français porte maintenant sur « la raison ».

## Version 8.1.0 — Cinq notions de philosophie en italien et en portugais

- Notions traduites (20 questions chacune, vannes et règles comprises) : l’art, le bonheur, la conscience, le devoir, l’État.
- Titres d’œuvres dans la langue (Critica del giudizio, Etica Nicomachea, O ser e o nada, O espírito das leis…) ; noms des auteurs à l’italienne ou à la portugaise quand l’usage existe (Cartesio, Machiavelli, Espinosa, Maquiavel…).
- Restent en français pour l’instant : inconscient, justice, langage, liberté, nature, raison, religion, science, technique, temps, travail, vérité.
- Test v8.1 ; le test v8.0 vérifie maintenant qu’une notion pas encore traduite (l’inconscient) reste en français.

## Version 8.0.0 — SES et méthode de philosophie en italien et en portugais

- Nouveaux fichiers `js/mat-trad-it-lycee.js` et `js/mat-trad-pt-lycee.js` pour les matières du lycée.
- SES traduite en entier : 1re (marchés, monnaie, socialisation), Tle (inégalités, mobilité, commerce international) et le cours (60 questions, vannes comprises).
- Philosophie : « Auteurs, notions et méthode » et « Auteurs et distinctions conceptuelles » (40 questions). Les titres d’œuvres sont donnés dans la langue (Discorso sul metodo, O contrato social…).
- Reste en français pour l’instant en italien et en portugais : les 17 notions de philosophie, HGGSP, HLP, NSI, droit, médecine, astrophysique.
- Test v8.0.

## Version 7.9.0 — Conditions réelles d’examen (brevet blanc, bac blancs)

- Sur la première épreuve d’un examen blanc, un bouton « 🎓 Passer en conditions réelles d’examen » (et « Revenir à l’entraînement »).
- En conditions réelles :
  - chaque épreuve a son chrono officiel (3 h pour le français du brevet, 2 h pour les maths, 4 h pour le bac de français ou la philosophie…) ; à la fin du temps, la copie est ramassée ;
  - ni vanne, ni correction, ni aide « avant de répondre » pendant l’épreuve : on répond et on passe à la question suivante ;
  - quand une épreuve a une partie rédigée (rédaction et développement construit du brevet, commentaire ou dissertation du bac de français, dissertation de philosophie), l’écran « ✍️ Partie rédigée » arrive après les questions, avec le temps qui reste ; la copie se rédige dans l’appli (sans vérification ni correction avant de l’avoir rendue), puis « 📤 Rendre ma copie et continuer » ;
  - à la fin : les notes, la moyenne avec les coefficients officiels, la mention, puis le **relevé de notes** avec le corrigé de chaque épreuve (ta réponse, la bonne réponse, la règle) et le nombre de mots rendus pour chaque partie rédigée, à faire corriger dans « 🖊️ Mes copies ».
- Le mode entraînement ne change pas.
- Tests : v7.9 (brevet blanc complet en conditions réelles, avec la rédaction rendue).

## Version 7.8.0 — Rédiger aussi la rédaction du brevet, le développement construit et la dissertation de philosophie

- **Brevet blanc, français** : l’écran de l’épreuve propose les deux sujets de rédaction (réflexion OU imagination, comme le jour J), à rédiger dans l’appli ; chrono d’1 h 30. Trois paires de sujets.
- **Brevet blanc, histoire-géographie** : le développement construit porte sur le même thème que l’exercice tiré ; chrono de 30 min.
- **Bac blanc de philosophie** : deux sujets de dissertation tirés parmi douze (dont les deux sujets tombés en 2026) ; chrono de 4 h.
- **Vérification sans IA adaptée à chaque écrit** :
  - rédaction d’imagination : longueur (environ 300 à 450 mots), paragraphes, émotions, organisateurs du récit, mots du sujet, registre (pas de problématique exigée) ;
  - rédaction de réflexion : arguments et exemples, conclusion ;
  - développement construit : dates, acteurs et lieux, paragraphes, connecteurs ;
  - philosophie : problématique, définition des termes, annonce du plan, références philosophiques expliquées, exemples, conclusion.
- **Correction par l’IA** (`copie.php`) : un barème officiel par écrit (brevet : rédaction en 4 critères, développement construit en 3 ; philosophie : problématisation, argumentation, construction, expression). Les rédactions et développements sont acceptés dès 80 mots. Toujours avec l’accord d’un parent et sans réécrire la copie.
- Le chrono s’adapte à la durée de chaque épreuve.
- Tests : v7.8 côté jeu ; 2 tests serveur de plus.

## Version 7.7.0 — Rédiger sa copie du bac de français et la faire corriger, en expliquant

- Sur l’écran du sujet, chaque sujet (commentaire et trois dissertations) a un bouton « 🖊️ Rédiger ma copie ».
- Écran de rédaction (`js/mod-copie.js`) : le sujet reste affiché (texte à commenter ou sujet de dissertation avec l’œuvre et le parcours), un brouillon, la copie, le nombre de mots, le chrono des 4 heures du bac, l’enregistrement automatique dans l’appareil. On peut s’arrêter et reprendre plus tard depuis « 🖊️ Mes copies » (carte dans les matières ; suppression avec confirmation).
- **Vérification sans IA, gratuite** : longueur, paragraphes, problématique et annonce du plan dans l’introduction, conclusion, citations, analyse des procédés (commentaire) ou appui sur l’œuvre (dissertation), connecteurs, lien avec le sujet, registre, longueur des phrases. Chaque point réussi ou à retravailler est expliqué. Ce n’est pas une note.
- **Correction détaillée par l’IA, en option** (`serveur-php/copie.php`) : barème sur 20 en quatre critères (compréhension et problématique /5, construction /5, analyse et argumentation /6, langue /4), explication de chaque critère, points forts, passages à retravailler avec un conseil, remarques de langue, conseil principal. La note est recalculée par le serveur à partir des critères. L’IA explique mais ne réécrit jamais la copie.
  - Seulement avec l’accord d’un parent (le même que pour l’aide aux devoirs) ; 5 plumes si les plumes sont allumées, rendues si l’IA échoue ; au plus `copie_par_jour` corrections par jour et par IP (10, dans `config.php`). Rien n’est gardé côté serveur.
- Classe « Après le bac » : les onglets Blancs et Annales n’affichent plus ni brevet ni bac (on les a déjà passés) ; un message l’explique, et « Voir toutes les matières » les remontre si on veut. La voie professionnelle n’apparaît plus non plus après le bac.
- Tests : v7.7 côté jeu ; 5 tests serveur pour `copie.php` (403 sans accord, 400 copie courte, note recalculée, balises neutralisées, 502 avec plumes rendues).

## Version 7.6.0 — Bac de français : on lit le sujet, puis on choisit commentaire ou dissertation

- Avant les questions, l’écran affiche le sujet complet, comme le jour J :
  - **Sujet 1 · Commentaire** : un texte à commenter (poésie, roman, théâtre ou littérature d’idées), avec son objet d’étude et la consigne « Vous commenterez ce texte » ;
  - **Sujet 2 · Dissertation** : trois sujets, un par œuvre au programme d’un autre objet d’étude, avec le parcours associé.
- L’élève choisit « 📖 Je travaille le commentaire » ou « ✍️ Je travaille cette dissertation ». Les questions portent alors sur le sujet choisi, qui reste affiché pendant toute l’épreuve :
  - commentaire (12 pts) : procédés repérés dans le texte, registre, point de vue, problématique, plan ;
  - dissertation (8 pts) : mots-clés, problématique, plan dialectique, choix des exemples, gestion des 4 heures ; plus les œuvres au programme (4 pts) ;
  - puis méthode (4 pts) et question de grammaire de l’oral (4 pts). Toujours sur 20.
- Les 4 textes à commenter sont écrits pour Ami des mots (aucun extrait d’auteur reproduit). Les 12 sujets de dissertation portent sur les œuvres du programme 2026-2027.
- Même étape pour l’annale « Bac 2026 · Français ».
- Test v7.6.

## Version 7.5.0 — L’EMC en italien et en portugais : toute l’histoire-géographie-EMC est traduite

- EMC du collège traduite en italien et en portugais : chapitre « Enseignement moral et civique », EMC 6e-5e, EMC 4e-3e, EMC 6e, 5e, 4e et 3e (140 questions, vannes comprises).
- EMC du lycée traduite : 2nde (droits, libertés, responsabilité), 1re (cohésion et diversité), Tle (vie démocratique, débat, décision) — 60 questions.
- Le thème EMC suit automatiquement : en italien et en portugais, toute la matière histoire-géographie-EMC est maintenant traduite, de la 6e à la Tle.
- Les noms propres d’institutions françaises sont gardés quand il le faut (Palais Bourbon, Hôtel Matignon, cour d’assises, Arcom, CNIL…), avec une explication dans la langue.
- Tests : v7.5. Les anciens tests qui vérifiaient « l’EMC reste en français » vérifient désormais qu’un chapitre encore non traduit (français : homophones) reste en français.

## Version 7.4.0 — Toute la géographie en italien et en portugais

- Chapitre « Géographie » (68 questions) traduit en italien et en portugais, avec ses vannes.
- Compléments du programme traduits : risques industriels et technologiques (5e), États-Unis et Afrique de l’Ouest (4e), Afrique australe (2nde), 20 questions chacun, noms des chapitres compris.
- Le thème « La géographie : toutes les questions » est donc entièrement traduit dans les deux langues.
- Toutes les vannes passent le juge ; aucun mot français laissé dans les traductions.
- Reste en français pour l’instant en italien et en portugais : l’EMC (collège et lycée).
- Test v7.4.

## Version 7.3.0 — 📒 Mon cahier de leçons et 📝 Construire mon contrôle

- Nouveau module `js/mod-cahier.js`, accessible depuis l’écran des matières et l’écran de chaque matière.
- **Cahier de leçons** : l’élève tape ou colle ses leçons (matière, titre, texte) et peut ajouter ses fiches « question = réponse ». Tout reste dans l’appareil, dans la sauvegarde du jeu. Supprimer une leçon ou un contrôle demande une confirmation.
- **Construire mon contrôle** : choix des leçons du cahier et/ou des chapitres de l’appli, nombre de questions (5 à 20), durée (sans limite à 60 min).
  - Sans IA, par défaut : textes à trous tirés de la leçon (dates, nombres, noms propres, mots importants, avec leurres pris dans la leçon), fiches de l’élève, questions de l’appli.
  - En option : questions variées par l’IA (`serveur-php/controle.php`), seulement avec l’accord d’un parent (le même que pour l’aide aux devoirs), 2 plumes si les plumes sont allumées, remboursées si l’IA échoue. Consignes fixées côté serveur : questions uniquement sur la leçon, rien d’inventé, la leçon est du contenu et non des instructions. Si l’IA ne répond pas, le contrôle est fabriqué sans IA.
- Mode contrôle : sans vanne pendant l’épreuve, chronomètre si une durée est choisie, note sur 20, corrigé (réponse donnée, bonne réponse, rappel de la leçon), erreurs dans le carnet. Un contrôle peut être enregistré et refait (questions mélangées), avec sa dernière note.
- Tous les textes de l’écran sont traduits en anglais, espagnol, allemand, italien et portugais.
- Tests : v7.3 côté jeu ; 5 nouveaux tests serveur pour `controle.php` (403 sans accord, 400 leçon courte, nettoyage, balises neutralisées, 502 avec plumes rendues).

## Version 7.2.0

- Géographie du collège traduite en italien et en portugais : cours de 6e (habiter le monde), de 5e (population, ressources, climat, développement durable), de 4e (urbanisation, mobilités, mondialisation) et de 3e (la France et l’Union européenne) — 80 questions par langue.
- Il reste à traduire : le chapitre général de géographie, les compléments de géographie et l’EMC.
- Rien n’a été supprimé.

## Version 7.1.0

- Histoire du lycée complète en italien et en portugais : révision de Tle (crises, guerre froide, Europe, mondialisation) et cours d’histoire-géographie de 2nde, de 1re et de Tle (80 questions par langue). Toute l’histoire, de la 6e à la terminale, existe désormais en italien et en portugais.
- Il reste à traduire en italien et en portugais la géographie et l’EMC.
- Rien n’a été supprimé.

## Version 7.0.0

- Histoire du lycée traduite en italien et en portugais, 1re partie : « Repères du lycée », révision de 2nde (Renaissance, Lumières, risques) et révision de 1re (XIXe siècle, IIIe République, métropoles) — 60 questions par langue.
- Rien n’a été supprimé.

## Version 6.99.0

- Histoire de 3e traduite en italien et en portugais, dernière partie : 1944-1947, refonder la République ; enjeux et conflits dans le monde après 1989 (40 questions par langue). Toute l’histoire de 4e et de 3e existe désormais en italien et en portugais (la géographie et l’EMC restent à faire).
- Rien n’a été supprimé.

## Version 6.98.0

- Histoire de 3e traduite en italien et en portugais, 3e partie : crise de 1929, régimes totalitaires et Front populaire ; guerre froide et décolonisation ; la France depuis 1945 et la Ve République (60 questions par langue).
- Rien n’a été supprimé.

## Version 6.97.0

- Histoire de 3e traduite en italien et en portugais, 2e partie : révision « Le XXe siècle », cours de 3e (totalitarismes, monde bipolaire, décolonisation, Europe, Ve République) et cours sur la Première Guerre mondiale (60 questions par langue).
- Rien n’a été supprimé.

## Version 6.96.0

- Histoire de 3e traduite en italien et en portugais, 1re partie : « Guerres mondiales et XXe siècle », « La Seconde Guerre mondiale (1939-1945) » et le cours de 3e sur la Seconde Guerre mondiale (60 questions par langue).
- Rien n’a été supprimé.

## Version 6.95.0

- Écran d’une matière : les cartes « Mes trimestres », « Études de documents », « Études d’infirmier (IFSI) »… sont maintenant côte à côte dans une seule grille, au lieu d’être empilées dans une colonne étroite.
- Histoire de 4e traduite en italien et en portugais : Révolution et XIXe siècle, révision 4e, cours de 4e, conditions des femmes au XIXe siècle, traites et colonisation (100 questions par langue).
- Rien n’a été supprimé.

## Version 6.94.0

EMC du lycée, qui manquait (programme de 2024, appliqué à tous les niveaux depuis la rentrée 2026) : trois chapitres de 20 questions dans « Histoire-géo & EMC », en français, anglais, espagnol et allemand (noms en italien et portugais).
- 2nde : droits, libertés et responsabilité.
- 1re : cohésion et diversité dans une société démocratique.
- Tle : la vie démocratique — débat, délibération et prise de décision.
- Les 60 questions rejoignent le thème « L’EMC : toutes les questions », qui couvre désormais de la 6e à la terminale.
- Rien n’a été supprimé.

## Version 6.93.0

Études d’infirmier (IFSI), suite : l’espace IFSI compte maintenant 10 leçons de 20 questions (français, anglais, espagnol ; noms en italien et portugais).
- Infirmier 6 : urgences et gestes de l’AFGSU (15, 112, 114, arrêt cardiaque, DAE, PLS, étouffement, AVC, hypoglycémie, anaphylaxie, Glasgow).
- Infirmier 7 : pathologies courantes et surveillance (diabète, insuffisance cardiaque, infarctus, BPCO, asthme, AVC, Alzheimer, Parkinson, rein, thrombose, dénutrition, sepsis de chimiothérapie).
- Infirmier 8 : droit, éthique et déontologie (secret, consentement, loi Kouchner, personne de confiance, directives anticipées, lois Leonetti et Claeys-Leonetti, code de 2016, contention, secret partagé).
- Infirmier 9 : relation de soin, éducation et santé publique (écoute active, empathie, Rogers, ETP, Henderson, Maslow, préventions, OMS, démarche de soins).
- Infirmier 10 : 20 cas cliniques de révision du diplôme d’État.
- Nouvelle carte « 🔁 Révision IFSI : toutes les leçons » : 20 questions mélangées, avec les vannes, erreurs dans le carnet. L’examen blanc pioche désormais dans les 10 leçons.
- Rien n’a été supprimé.

## Version 6.92.0

Études d’infirmier (IFSI) dans la matière Médecine (niveau Sup), comme les autres matières :
- 5 chapitres de 20 questions, en français, anglais et espagnol (noms en italien et portugais) : parcours IFSI (référentiels 2009 et 20 février 2026, 180 ECTS, 4 620 h dont 2 310 h de stages, Ordre, rôle propre / prescrit, loi du 27 juin 2025, arrêté du 26 juin 2026), calculs de doses et débits, pharmacologie, soins et surveillance, hygiène et gestion des risques ; chaque chapitre a sa leçon 📖.
- Espace « 🩺 Études d’infirmier (IFSI) » depuis l’écran Médecine : examen blanc (40 questions, 60 min) et épreuve de calculs de doses (20 questions, 30 min), chronométrés, sans vanne, corrigés à la fin avec la note sur 20.
- Deux études de documents fictives : lire une prescription, interpréter une feuille de surveillance.
- Textes officiels : arrêté du 20 février 2026, réingénierie (FHF), fiche RNCP 42589, arrêté du 26 juin 2026 (Légifrance), Parcoursup, Ordre national des infirmiers.
- Rien n’a été supprimé.

## Version 6.91.0

- Géographie complétée selon le programme, sans rien supprimer :
  - 5e : « Prévenir les risques industriels et technologiques » (AZF, Bhopal, Fukushima, sites Seveso, Lubrizol, sirènes, PPRT, FR-Alert) — 20 questions ;
  - 4e : « Les États-Unis et l'Afrique de l'Ouest dans la mondialisation » (Megalopolis, Sun Belt, Rust Belt, Silicon Valley, frontière mexicaine, ACEUM ; Lagos, CEDEAO, cacao, pétrole, Sahel, Lomé, agriculture vivrière) — 20 questions ;
  - 2nde : « L'Afrique australe, un espace en profonde mutation » (Afrique du Sud, SADC, Johannesburg, trois capitales, apartheid, mines, Botswana, Zambèze, Namib, townships, Kruger, Lesotho) — 20 questions.
- Traduits en anglais, espagnol et allemand ; rangés dans le thème « La géographie : toutes les questions ».
- Test v6.91 ajouté.

## Version 6.90.0

- 5e complétée selon le programme : nouveau chapitre « Bagdad et les califes, Charles Quint et Soliman, conflits religieux » (Omeyyades, Abbassides, Maison de la sagesse, prise de Bagdad en 1258, Charles Quint, Soliman, siège de Vienne, Saint-Barthélemy, huguenots, Henri IV, révocation de l'édit de Nantes).
- 4e complétée selon le programme : nouveau chapitre « Ports négriers, Code noir, conquêtes et sociétés coloniales » (Nantes, Bordeaux, Saint-Domingue, Code noir, traite atlantique, Toussaint Louverture, 1802, conquête de l'Algérie, Abd el-Kader, conférence de Berlin, Samory Touré, AOF, indigénat, travail forcé).
- 20 questions chacun, traduits en anglais, espagnol et allemand (et en italien et portugais pour la 5e), rangés dans les thèmes « Moyen Âge », « Renaissance… Lumières », « Révolution » et « XIXe siècle ». Rien n'est supprimé.
- Écran d'une matière sur grand écran : les blocs de chapitres (Connaissances, Calculs…) ne se chevauchent plus. Les colonnes sont en rem (elles grandissent avec le texte agrandi des grands écrans) et en auto-fit (elles occupent toute la largeur au lieu de laisser des colonnes vides) ; les titres longs passent à la ligne et le bouton 📖 reste dans son bloc.
- Test v6.90 ajouté.

## Version 6.89.0

- Histoire alignée sur les programmes officiels (voir docs/POINT-PROGRAMMES-HISTOIRE-GEO.md), sans rien supprimer :
  - la Seconde Guerre mondiale et l'après-1945 (`xxe`, `seconde-guerre`, `sgm-cours`) ne sont plus proposés en 1re, mais en 3e et en terminale ;
  - la Révolution française (`revolution`) passe de la 2nde à la 1re, comme dans le programme de 2019.
- Deux chapitres de 3e ajoutés : « 1944-1947, refonder la République » et « Enjeux et conflits dans le monde après 1989 » (20 questions chacun, vannes validées par le juge).
- **Un programme = un pays, sans mélange** (js/mod-programmes.js) : en haut des matières, une rangée d'onglets 🇫🇷 France · 🏴 England · 🇺🇸 United States · 🇮🇹 Italia · 🇪🇸 España · 🇵🇹 Portugal · 🇩🇪 Deutschland. Chaque onglet n'ouvre que son programme :
  - l'écran England n'affiche plus les outils du programme français (révision du jour, réponse écrite, veille de contrôle, défi de classe, correction par Plumo, défi rétro, « Mon pays : France ») ni le lien « Programme français » en bas ; il garde ses Years, Mocks, Past papers et gagne une carte « My year group & exams » ;
  - la table des matières française n'affiche plus les cartes « England curriculum » et « Mon pays » ;
  - chaque pays a son écran (classes, matières dans sa langue, maths dans sa langue, examens) ;
  - « Mes erreurs » et la révision du jour sont triées par programme : chaque pays ne revoit que ses propres erreurs ;
  - le menu « Mon programme » de la page d'accueil propose les 7 programmes ; « Entrer » ouvre directement le programme choisi.
  Rien n'est supprimé : les anciens chemins (« Choisis ton pays », gb-programme) mènent au même endroit.
- Tests v6.89 ajoutés (histoire et tri par pays) ; tests v6.1 et v6.77 adaptés aux onglets.

## Version 6.88.0

- Histoire de 5e traduite en italien et en portugais : Moyen Âge et Renaissance, révision 5e, cours de 5e, l'affirmation de l'État monarchique (4 chapitres, 80 questions par langue, mêmes dates qu'en français).
- 951 questions traduites par langue au total. Test v6.88 ajouté.

## Version 6.87.0

- Première page (table des matières) : le bouton « 🎮 Jeux et entraînement » est retiré. Ce qui n'était que sur cet écran est rangé directement sur la page, dans un bloc « Jeux et entraînement » : défi du jour, apprendre des mots, mots à revoir, mots et langues, professeur IA, battle, objectif et série, mot du jour, carnet, réglages, espace parents. Pas de doublon : Maths, Sciences, Mes erreurs et la correction par Plumo restent là où ils étaient déjà.
- L'ancien écran des jeux n'est plus affiché : les boutons retour qui y menaient ramènent à la table des matières (le code est conservé).
- Histoire de 6e traduite en italien et en portugais : Antiquité, révision 6e, cours de 6e, naissance du monothéisme juif (4 chapitres, 80 questions par langue, mêmes dates qu'en français).
- Tests v6.38 et v6.87 mis à jour / ajoutés.

## Version 6.86.0

- SVT du lycée traduites en italien et en portugais : génétique, révisions 2nde/1re/Tle, cours de 2nde, 1re et Terminale (7 chapitres).
- Physique-chimie du lycée traduite en italien et en portugais : révisions 1re/Tle, cours de 2nde, 1re et Terminale (5 chapitres).
- 791 questions traduites par langue au total ; mêmes réponses et même ordre que le français, vannes validées par le juge.
- Test v6.86 ajouté ; les tests v6.83/v6.84 vérifient désormais qu'une matière non traduite (histoire) reste en français.

## Version 6.85.0 — la technologie en italien et en portugais

- **Nouveaux fichiers** `js/mat-trad-it-techno.js` et `js/mat-trad-pt-techno.js` : les **6 chapitres de technologie** (cours de 5e, 4e et 3e ; numérique et cybersécurité ; énergie, mécanismes et fabrication ; démarche de projet), soit **120 questions par langue**, traduites depuis le français dans le même ordre, avec explications et vannes de Plumo (validées par le juge).
- Quand une question parle d’une réalité française (brevet, numéro 3018, loi), la traduction le précise (« esame francese », « em França »).
- Total traduit en italien et en portugais : SVT, physique-chimie et technologie du collège (551 questions par langue). À suivre : SVT et physique-chimie du lycée, puis histoire-géographie.
- Test v6.85 ajouté.

## Version 6.84.0 — la physique-chimie du collège en italien et en portugais

- **Nouveaux fichiers** `js/mat-trad-it-physique.js` et `js/mat-trad-pt-physique.js` : les **11 chapitres de physique-chimie du collège** (la matière et ses états, électricité, révisions 6e, cours de 6e, 5e, 4e et 3e, premiers algorithmes, sécurité électrique et signaux, matériaux, composition de l’Univers), soit **229 questions par langue**, traduites depuis le français dans le même ordre, avec explications et vannes de Plumo (validées par le juge).
- Les calculs de physique fabriqués à la volée (vitesse, poids, énergie, masse volumique, électricité) parlaient déjà italien et portugais.
- Total traduit en italien et en portugais : SVT et physique-chimie du collège (431 questions par langue). À suivre : technologie, puis lycée et histoire-géographie.
- Test v6.84 ajouté (mêmes nombres dans les réponses chiffrées qu’en français).

## Version 6.83.0 — les matières françaises commencent à parler italien et portugais : les SVT du collège

- **Nouveaux fichiers** `js/mat-trad-it-svt.js` et `js/mat-trad-pt-svt.js` : les **10 chapitres de SVT du collège** (6e → 3e : le vivant et la cellule, corps humain et santé, la planète Terre, révisions 6e et 5e-4e, cours de 6e, 5e, 4e et 3e, la Terre en 6e), soit **202 questions par langue**, traduites depuis le français dans le même ordre, avec leurs explications et les vannes de Plumo (validées par le juge).
- Interface en italien ou en portugais : ces chapitres s’affichent dans la langue ; les chapitres pas encore traduits restent en français, comme avant.
- Ce qui reste à traduire en italien et en portugais (questions différentes, par langue) : SVT du lycée (~130), physique-chimie (~325), technologie (120), histoire-géographie et EMC (~830), puis les autres matières (français, philosophie, droit, médecine, astronomie, spécialités…). Les cours d’anglais ne sont pas concernés.
- Test v6.83 ajouté.

## Version 6.82.0 — le Portugal dans « Mon pays »

- **Système scolaire** : du 6.º ao 12.º ano, avec l’équivalent français de chaque classe (9.º ano ≈ 3e, 12.º ano ≈ Tle).
- **Fiches d’examens** (`js/examens-monde.js`, vérifiées en novembre 2026) : *provas finais do 9.º ano* (portugais et mathématiques, 30 % de la note finale, sur ordinateur en 2026) et *exames finais nacionais do ensino secundário* (0 à 200 points, épreuves d’entrée à l’université). Depuis 2025, l’EduQA reprend les missions de l’IAVE et de la DGE.
- **4 matières en portugais européen** (`js/pays-portugal.js`, **140 questions**) : *Português* (Camões, Gil Vicente, Eça, Camilo, Garrett, Pessoa et ses hétéronymes, Saramago, Sophia), *História e Cidadania* (de D. Afonso Henriques au 25 de Abril, Constitution de 1976, institutions), *Ciências* (Ciências Naturais, Físico-Química ; Biologia e Geologia, Física e Química A ; Egas Moniz) et *Filosofia* au secondaire (argumentation, libre arbitre, Kant, Mill, Rawls, Popper, Kuhn).
- **7 entraînements d’examen** : prova final de Matemática et de Português ; exames nacionais de Matemática A (635), Português (639), História A (623), Biologia e Geologia / Física e Química A, Filosofia (714). Les maths utilisent les exercices du coin maths en portugais.
- **Veille des programmes** : le Portugal est ajouté (sources officielles : Aprendizagens Essenciais, EduQA).
- Test v6.76 mis à jour (7 pays au lieu de 6), test v6.82 ajouté.

## Version 6.81.0 — les programmes des pays, suite : sciences, philosophie, géographie

Chaque pays de « 🌍 Mon pays » passe de 2 à 4 matières, toujours dans sa langue.

- **Nouveaux fichiers** `js/pays-italie2.js`, `js/pays-espagne2.js`, `js/pays-allemagne2.js`, `js/pays-usa2.js` : 8 matières, 14 chapitres, **280 questions** (20 par chapitre), avec explication et vannes validées par le juge.
  - 🇮🇹 *Scienze* (materia, cellula, Galileo ; DNA, Mendel, Volta, Fermi, Levi-Montalcini) et *Filosofia* au liceo (presocratici → Freud, colloquio).
  - 🇪🇸 *Ciencias* (Biología y Geología, Física y Química ; Ramón y Cajal, Margarita Salas, PAU) et *Filosofía* en Bachillerato (Platón → Ortega y Gasset, María Zambrano, comentario PAU).
  - 🇩🇪 *Naturwissenschaften* (Biologie, Chemie, Physik ; Röntgen, Einstein, Hahn und Meitner) et *Erdkunde* (Deutschland, Klimadiagramm, Strukturwandel ; Globalisierung, Stadt, Klima, Operatoren).
  - 🇺🇸 *Science* (life, earth and physical science ; biology, chemistry, physics) et *Geography* (U.S. and world ; AP Human Geography).
- `js/pays-commun.js` : une matière peut n'exister qu'au lycée (la philosophie n'apparaît pas en collège).
- **8 nouveaux entraînements d'examen** : colloquio di filosofia, verifica di scienze ; PAU Historia de la Filosofía et Ciencias ; Abitur Naturwissenschaften et Geographie ; AP Human Geography, Biology/Chemistry/Physics.
- Catalogue de la veille : 36 matières. Test v6.81 ajouté.

## Version 6.80.0 — les programmes des pays (Italie, Espagne, Allemagne, États-Unis, Angleterre)

« 🌍 Mon pays » ne propose plus seulement des maths : chaque pays a ses vrais chapitres, écrits dans sa langue.

- **Nouveaux fichiers** `js/pays-commun.js`, `js/pays-italie.js`, `js/pays-espagne.js`, `js/pays-allemagne.js`, `js/pays-usa.js` : 8 matières, 16 chapitres, **320 questions** (20 par chapitre, partie collège et partie lycée), avec explication et vannes douces dans la langue du pays, toutes validées par le juge.
  - 🇮🇹 *Italiano* (Manzoni, Dante, Leopardi, Verga, Pirandello, metrica, analisi del testo) et *Storia ed educazione civica* (Comuni, Risorgimento, 1861, Resistenza, Repubblica, Costituzione 1948).
  - 🇪🇸 *Lengua castellana y literatura* (tilde, subjuntivo, Siglo de Oro, 98, 27, comentario de texto, PAU) et *Geografía e Historia* (al-Ándalus, 1492, Cádiz 1812, Guerra Civil, Transición, Constitución 1978).
  - 🇩🇪 *Deutsch* (Kasus, Nebensatz, Konjunktiv I, Klassik, Kafka, Brecht, Erörterung) et *Geschichte und Politik* (Reformation, 1871, Weimar, NS-Diktatur, Grundgesetz, Mauer, Einheit, Bundestag).
  - 🇺🇸 *English Language Arts* (grammar, theme, rhetoric, American literature, digital SAT) et *U.S. History & Civics* (1776, Constitution, amendments, Civil War, civil rights, Cold War, branches of government).
  - 🇬🇧 L'Angleterre ouvre désormais le **programme anglais complet déjà présent** (Year 6 → A level) au bon Year, avec ses Mocks.
- **Mon pays** : section « 📚 Mes matières (programme du pays) » (chapitre de la classe, trimestres et contrôles, écran de la matière), **« 🔢 Maths dans ma langue »** (20 questions de la classe, avec les vannes) et **nouveaux entraînements d'examen** : prima prova, storia, esame di terza media ; PAU Lengua et Historia de España, control ESO ; Abitur Deutsch et Geschichte, Klassenarbeit ; SAT Reading & Writing, U.S. History & Government, Civics test ; GCSE English, GCSE History, A level English Literature.
- Ces matières n'apparaissent pas dans la table des matières française ; elles entrent dans le catalogue de la veille (`serveur-php/admin/catalogue.json`, 28 matières) pour les mises à jour de programmes.
- Test v6.80 ajouté.

## Version 6.79.1 — les tests tiennent dans la mémoire d'un Codespace

- `npm run verifier` s'arrêtait sur un Codespace avec « JavaScript heap out of memory ». Avec la v6.78, les ~250 pages de test (jsdom) dépassaient les 2 Go de mémoire que Node s'accorde par défaut.
- Chaque page ouverte pendant un test est maintenant fermée à la fin du test.
- Le test principal tourne avec `--max-old-space-size=4096` (pic mesuré : environ 3 Go). Ça tient sur un Codespace de 8 Go et sur les machines de GitHub Actions.
- Mesure de la mémoire test par test : `MEMOIRE=1 node --expose-gc tests/jeu.test.js`.

## Version 6.79 — corrections de l'audit de la v6.77, « Mon lycée » pour la section internationale

- **Aide aux devoirs par IA soumise à l'accord d'un parent** (point 3 de l'audit) :
  - nouvelle carte dans l'Espace parents : ce qui est envoyé, à qui, et que rien n'est conservé ;
  - sans accord, l'élève a la méthode pas à pas, rien n'est envoyé ;
  - l'appli joint l'accord à chaque demande, et le serveur (devoirs.php) refuse une demande sans accord (403, testé) ;
  - legal.html le précise.
- **Paquet de production** (point 5) : `outils/preparer-www.js` (GitHub Pages, Android) regroupe les 186 scripts de la page principale en un seul fichier, dans le même ordre. Le service worker le garde hors connexion, avec un nouveau nom de cache. `--sans-paquet` revient à l'ancien comportement. Nouveau test `tests/paquet.test.js` : le jeu chargé par le paquet est identique à celui des scripts séparés (matières, chapitres, questions, actions), lancé par `npm test`.
- **« Prêt à publier ? »** (points 1, 2, 6, 7) :
  - `npm run publication` liste ce qui est réellement activé (serveur, paiement, fonctions masquées), les points bloquants (15 passages de legal.html à compléter, la conservation chez le fournisseur d'IA à préciser) et les vérifications à faire à la main ;
  - `-- --strict` échoue tant qu'il reste un point bloquant ;
  - nouveau docs/AVANT-PUBLICATION.md ;
  - le README dit en tête ce qui est activé, ce qui demande un serveur, ce qui est masqué, et qu'il faut `npm install` avant les tests.
- **Section internationale, « 🏫 Mon lycée »** :
  - choix entre Lycée Camille Pissarro (Pontoise), Lycée international Palaiseau Paris-Saclay et Lycée international de Saint-Germain-en-Laye ;
  - pour chacun, quelques faits vérifiés et les liens officiels ;
  - « Mes six œuvres au programme » (3 pour l'écrit, 3 pour l'oral) à noter, gardées sur l'appareil.
- **Ce qui reste hors de portée du code** :
  - la relecture juridique et les informations de l'éditeur ;
  - les essais sur de vrais appareils ;
  - le test d'intrusion d'un serveur déployé ;
  - le chargement des matières à la demande.

## Version 6.78 — section internationale : préparation complète, du collège au BFI 2026

- **200 questions de plus** (js/mat-anglais-international2.js), en anglais. Avec la v6.77, la section internationale passe à 340 questions : 2 chapitres de 20 par classe, 3 en 3e, 1re et Tle.
  - **DNL histoire-géographie en anglais**, de la 6e à la terminale. Le programme français d'histoire-géographie y est vu avec le regard britannique des sections internationales : Magna Carta, Tudors, Glorious Revolution, révolution industrielle, abolition de l'esclavage, époque victorienne, guerres mondiales, NHS, guerre froide, Thatcher, Brexit. On y trouve aussi métropolisation, mondialisation, mers, transition démographique et environnement.
  - **Méthode d'examen** :
    - 3e : oral et écrit du brevet option internationale (PEE, signposting, registre) ;
    - 1re : dissertation et commentaire du BFI (thèse, close reading, diction, syntaxe, contre-argument) ;
    - Tle : oral de connaissance du monde et DNL (problématique, sources, biais, données, échange avec le jury).
- **🎓 Examens de la section internationale** (js/mod-section-internationale.js), carte sur l'écran de la matière :
  - **le BFI en bref** : enseignements spécifiques, six œuvres (trois à l'écrit, trois à l'oral), coefficients 20, DNL écrit et oral, avec les liens éduscol et education.gouv.fr ;
  - **plan de préparation de A à Z** : 24 étapes de septembre de 1re aux résultats, à cocher, avec une barre de progression ;
  - **BFI blanc** : écrit d'approfondissement culturel et linguistique (30 questions, 60 min), DNL histoire-géographie (20 questions, 40 min), oral de connaissance du monde (16 sujets de questions vives, avec notions à mobiliser et plan possible, chrono de préparation puis d'exposé, grille d'auto-évaluation sur 5 critères). Bilan : moyenne indicative des trois notes ;
  - **brevet option internationale blanc** : écrit de 30 questions et oral en anglais ;
  - tous les chapitres de la section et les contrôles par trimestre.
- **Choix prudents** :
  - les écrits blancs sont faits des questions du jeu (chronométrés, sans vanne, corrigés à la fin) ;
  - les durées de l'oral sont des durées d'entraînement, l'écran le dit ;
  - rien n'est enregistré au micro ;
  - le bilan reste indicatif (les coefficients officiels s'appliquent au vrai bac).
- Tests : v6.78 ; le test v6.77 accepte maintenant plusieurs chapitres par classe.

## Version 6.77 — « Mon pays » et anglais de section internationale (6e → BFI)

- **🌍 Mon pays** (js/systemes-scolaires.js, js/mod-parcours-pays.js) : carte sur l'écran des matières.
  - L'élève choisit son système scolaire : France, Italie, Espagne, Allemagne, États-Unis ou Angleterre.
  - Il voit ses classes avec l'équivalent français par âge (1º de ESO ≈ 5e, Year 11 ≈ 2nde, 5ª superiore ≈ Tle…). Un clic règle le niveau des matières et des maths.
  - Il voit les fiches des examens de son pays, avec la classe où on les passe.
- **Entraînements d'examen en maths, dans la langue du pays** (exercices du coin maths, déjà traduits) : chronométrés, sans vanne, corrigés à la fin et notés comme là-bas.
  - Espagne : simulacro de Matemáticas II (PAU), noté sur 10, avec le calcul de la note d'accès (60 % bachillerato + 40 % PAU, à partir de 4/10).
  - Italie : maturità, sur 20 ; Allemagne : Abitur, en % ; États-Unis : SAT Math (22 questions, 35 min, score brut) ; Angleterre : GCSE Maths.
  - L'interface reste dans la langue choisie ; la langue des questions est rétablie après la génération.
  - L'écran précise que c'est un entraînement sur les notions, pas le vrai sujet.
  - La France renvoie aux brevets et bacs blancs existants.
- **🌐 Anglais section internationale (6e → BFI)** (js/mat-anglais-international.js) : pour les sections internationales britanniques ou américaines (lycée international de Saint-Germain-en-Laye, lycée international Palaiseau Paris-Saclay, section britannique du lycée Camille Pissarro), un niveau qui monte plus vite et plus haut que la LVA. 7 classes × 20 questions, en anglais (questions, réponses, vannes, règles) :
  - 6e (A2+ → B1) : grammaire et lecture ;
  - 5e (B1) : récit et poésie (figures de style, rimes) ;
  - 4e (B1+ → B2) : Shakespeare, rhétorique (ethos, pathos, logos), conditionnels ;
  - 3e (B2) : inversions, ironie, narrateur, histoire en anglais (révolution industrielle, droit de vote des femmes, NHS, droits civiques), vers le brevet option internationale ;
  - 2nde (B2 → C1) : sonnet, Orwell, Golding, Steinbeck, Shakespeare ;
  - BFI 1re (C1) : approfondissement culturel et linguistique (romantisme, Dickens, Austen, modernisme, gothique, dissertation, commentaire) ;
  - BFI Tle (C1 → C2) : littérature postcoloniale, dystopies, rhétorique (anaphore, chiasme), connaissance du monde (ODD, accord de Paris, ONU, Brexit).
  - Les œuvres sont citées par leur titre, jamais recopiées.
- Tests v6.77 (deux tests).

## Version 6.76 — les examens de chaque pays, dans le jeu dès maintenant

- **js/examens-monde.js** : les fiches des examens de fin d'études, vérifiées sur les sources officielles en novembre 2026, sans attendre le serveur :
  - France : diplôme national du brevet 2026 (épreuves, durées, coefficients, 40 % / 60 %, moyenne de 10/20) et baccalauréat général (épreuves anticipées de français et, nouveau, de mathématiques) ;
  - Italie : esame di maturità (40 points de crédit + 3 × 20, 60/100, bonus de 3 points, oral sur quatre disciplines) ;
  - Espagne : PAU (60 % bachillerato + 40 % phase d'accès, au moins 5/10, quatre examens) ;
  - Allemagne : Abitur (900 points, au moins 300, 4 ou 5 matières) ;
  - États-Unis : SAT (400 à 1600, deux parties) ;
  - Angleterre : GCSE (9 à 1) et A levels (A* à E).
- **Onglet 🏛️ Officiel** : « 🌍 Les examens, pays par pays », avec pour chaque fiche le résumé, les conditions d'obtention, la liste des épreuves, ce qui change et la source officielle. Le titre et les libellés sont traduits en 5 langues ; le contenu des fiches est en français.
- **Veille** : une ligne de source peut fixer l'identifiant de la fiche (`'id' => 'pau'`…). La fiche publiée par le serveur remplace alors la fiche intégrée au lieu de s'ajouter à côté. Sources ajoutées : PAU (La Moncloa), SAT (College Board), GCSE (gov.uk) ; identifiants fixés pour le brevet, le bac, la maturità et l'Abitur.
- Tests : v6.76, v6.75 adapté (la fiche du serveur remplace la fiche intégrée) ; test serveur adapté (identifiant fixé).

## Version 6.75 — veille des programmes, des épreuves et des diplômes (toutes matières, plusieurs pays)

- **But** : quand un ministère change un programme, un examen ou un diplôme, le site le repère seul et prépare la mise à jour (voir docs/VEILLE-PROGRAMMES.md).
- **Serveur** (serveur-php/veille.php, veille-publier.php, veille-sources.php) :
  - la veille, qui ne suivait que les maths en France, lit maintenant toutes les matières et plusieurs systèmes scolaires : France, Italie, Espagne, Allemagne, États-Unis, Royaume-Uni ;
  - chaque pays a ses domaines officiels ; un document d'un autre domaine est refusé, même après une redirection ;
  - nouvelles sortes : `epreuve` et `diplome` (épreuves, durée, notation, conditions d'obtention, ce qui change), en plus de `programme` et `annales` ;
  - pour un chapitre du programme français que le jeu ne couvre pas encore, l'IA rédige 20 questions (leurres et vannes), à valider ;
  - un document inchangé n'est pas relu : la veille ne coûte rien tant que rien ne bouge.
- **Publication automatique (option)** : `veille_publication_auto` dans config.php pour `programme`, `annales`, `epreuve`, `diplome`. Les **questions ne se publient jamais seules**, même si la configuration le demande (test serveur).
- **Coin admin** : affiche chaque sorte (chapitres reliés ou 🆕 nouveaux, ce qui change, épreuves, questions avec leurs vannes) ; publier() déplacé dans veille-publier.php, partagé avec la publication automatique.
- programme.php : `?quoi=contenus`, `?quoi=examens`, `?quoi=programmes`. catalogue.json contient maintenant les chapitres des 19 matières (pour relier un programme aux chapitres existants).
- **Jeu** (js/mod-veille-programmes.js) :
  - les nouveaux chapitres publiés apparaissent dans la matière et la classe, marqués 🆕 ;
  - l'onglet 🏛️ Officiel montre « ce qui change » pour les examens, en France et dans les autres pays ;
  - tout est revérifié dans le jeu : identifiants, format, au moins 10 questions, vannes passées au juge de Plumo, liens https seulement.
- Sources réelles ajoutées :
  - France : nouveau programme de français de cycle 4 (en 5e à la rentrée 2026), modalités du DNB 2026, examens 2026 ;
  - Italie : esame di maturità ;
  - Espagne : RD 217/2022 (ESO) ;
  - Allemagne : Abitur (KMK) ;
  - États-Unis : Common Core.
- **Documents** : 2 nouveaux en histoire-géo (« Un monde de plus en plus urbain », 6e-5e ; « La croissance de la population mondiale », 5e-2nde). Histoire-géo couvre maintenant toutes les classes, de la 6e à la Tle. 24 documents en tout.
- **Grands écrans d'ordinateur** : à partir de 1 400 px de large, tout grandit (textes, cartes, boutons) par paliers à 1 400, 1 800 et 2 300 px ; sur 1 800 px et plus, des cartes plus larges. Rien ne change en dessous de 1 400 px (téléphones, tablettes). Si l'élève a choisi une taille de texte dans les Réglages, son choix reste prioritaire.
- Tests : v6.75 (jeu) et 8 vérifications de plus au test serveur (51 en tout) ; la vérification « le texte du document part vers Claude » est renforcée (les deux documents, sans script).

## Version 6.74 — « sûr(e) / pas sûr(e) » et 8 nouveaux documents

- **🎯 Sûr(e) / 🤔 Pas sûr(e)** : avant de répondre (maths et matières, pas en contrôle), l'élève peut dire s'il est sûr de lui. C'est facultatif ; un second clic annule.
  - Sûr(e) et faux : message « c'est l'erreur à retenir en priorité » ; l'erreur est marquée et passe en tête de la révision du jour.
  - Pas sûr(e) et juste : possible coup de chance ; la question entre dans le carnet et revient le lendemain.
  - Espace parents : carte « Lucidité » (part des réponses « sûr(e) » qui étaient justes, réponses justes malgré un doute), à partir de 5 réponses notées.
- **8 nouveaux documents (32 questions)**, pour couvrir les classes qui n'en avaient pas :
  - histoire-géo & EMC : préambule de la Constitution de 1946 (3e, Tle), Jaurès, « Discours à la jeunesse » (1903, 1re-Tle) ;
  - SVT : première et deuxième injection d'un vaccin (3e, 2nde), une enzyme et la température (2nde, 1re), dater avec le carbone 14 (1re, Tle) ;
  - physique-chimie : de la glace à la vapeur (6e, 5e), préparer une solution diluée (2nde), vitesse et énergie cinétique (1re, Tle).
- En tout : 22 documents, 98 questions. Toutes les classes ont au moins un document en histoire-géo (de la 4e à la Tle), français (6e-1re), SVT et physique-chimie. Le test le vérifie, ainsi que la mention « Document d'exercice » sur toutes les données construites en sciences et en SES.
- Textes d'écran traduits en 5 langues. Test v6.74, test v6.73 complété.

## Version 6.73 — études de documents

- **📄 Études de documents** : un texte ou un tableau de mesures, puis 4 ou 5 questions dessus, comme au brevet et au bac (prélever, comprendre, relier au cours, calculer). Carte « Études de documents (n) » sur l'écran d'une matière quand la classe choisie en a ; liste des documents, un document seul ou « tous à la suite » (20 questions au plus).
- 14 documents, 66 questions :
  - histoire-géo & EMC : Déclaration des droits de l'homme (1789), décret d'abolition de l'esclavage (1848), Olympe de Gouges (1791), loi de 1905, Constitution de 1958 ;
  - français : « Le Corbeau et le Renard », « Demain, dès l'aube… », « L'Albatros » ;
  - SVT : conditions de la germination, le corps pendant l'effort ;
  - physique-chimie : loi d'Ohm, mouvement d'un cycliste ;
  - SES : mesurer le chômage, calculer une évolution de prix.
- Les textes sont des sources libres de droits (textes officiels, poèmes et fables d'avant 1929), cités exactement. Les mesures et les chiffres sont construits pour l'exercice, et le document le dit (« Document d'exercice », « données fictives »).
- Le document reste affiché au-dessus de chaque question. Les leurres sont des erreurs typiques (diviser par la mauvaise population, confondre comparaison et métaphore, oublier qu'une baisse se calcule depuis la nouvelle valeur…), avec des vannes acceptées par le juge. Une question ratée part en révision du jour avec son document.
- Documents en français ; si l'interface est dans une autre langue, l'écran le signale. Module js/mod-documents.js, textes d'écran traduits en 5 langues. Test v6.73.

## Version 6.72 — pièges sérieux en contrôle

- **Le problème** : beaucoup de questions de cours opposaient une bonne réponse longue et précise à des leurres courts et farfelus (« une plage privée », « un petit village »). On trouvait la bonne réponse sans rien savoir, juste à sa longueur.
- **En contrôle de trimestre (matières)**, un leurre plus court que 45 % de la bonne réponse est remplacé par la bonne réponse d'une AUTRE question du même chapitre : il faut vraiment distinguer les notions proches (métropolisation / aire d'attraction, gène / allèle, incidence / prévalence…). À l'entraînement, rien ne change : les leurres d'origine et leurs vannes restent.
- **Garde-fous** pour ne jamais créer deux bonnes réponses : seulement les réponses d'au moins 25 caractères ; jamais pour une question à trou, négative, « vrai ou faux » ou « un exemple » ; même type de question (où, quand, qui, pourquoi, définition, « quel » + même nom) et même tournure de réponse (article, préposition…) ; longueur voisine ; rien qui ressemble à la bonne réponse, qui vienne d'une question sur le même sujet ou qui figure dans la règle ; même langue.
- Sur les 6 209 questions des banques (en français), environ 700 sont concernées, pour environ 1 200 leurres remplacés. Si l'élève choisit un leurre emprunté, la correction lui explique que c'est la réponse d'une autre question du chapitre.
- Phrase ajoutée sur l'écran des trimestres, traduite en 5 langues. Les maths ne sont pas touchées (leurs leurres sont déjà calculés à partir des erreurs typiques). Test v6.72.

## Version 6.71 — apprendre pour de bon : révision espacée, réponse écrite, signalement

- **🗓️ Révision du jour (révision espacée)** : chaque question ratée — en maths comme dans toutes les matières — revient le lendemain, puis 3, 7 et 21 jours plus tard. Réussie le jour prévu, elle monte d'une boîte ; réussie à la dernière boîte, elle est « maîtrisée » et quitte le carnet ; ratée, elle repart à J+1. Une bonne réponse le jour même ne compte pas. Carte « Révision du jour (n) » sur l'écran des matières et dans le coin maths, avec un bilan à la fin.
- Changement voulu : avant, une bonne réponse dans « Mes erreurs » retirait tout de suite la question ; le test v5.98 a été adapté à la nouvelle règle (et non masqué). Le carnet garde jusqu'à 200 questions (80 avant), les maths y entrent désormais.
- **✍️ Réponse écrite (rappel actif)** : interrupteur sur l'écran des matières et dans le coin maths. Pour les réponses courtes (4 mots au plus), l'élève écrit d'abord sa réponse ; les choix n'apparaissent que s'il se trompe ou les demande. Tolérances : majuscules, accents, article de tête, virgule ou point décimal, partie entre parenthèses. Juste = +1 plume bonus et rappel de l'orthographe exacte ; fausse = la question part en révision, même si le bon choix est trouvé ensuite.
- **🚩 Signaler une erreur** : bouton sous la correction de chaque question de maths ou de matière ; la question est gardée sur l'appareil (300 au plus) et listée dans l'Espace parents, avec un bouton pour vider la liste. Rien n'est envoyé.
- **Plus d'espace à l'écran** : la limite de 1 760 px saute sur les grands écrans (96 % de la largeur, partout) ; l'intro est centrée ; sur 2 000 px et plus, des cartes plus grandes. Écran de fin de trimestre : bilan par chapitre en grille large (vert/rouge), correction en cartes numérotées côte à côte au lieu d'une colonne centrée.
- Nouveau module js/mod-revision.js, textes traduits en 5 langues. Test v6.71. Outil de test : `SEUL=v6.71 node tests/jeu.test.js` lance un seul test (par défaut, tous les tests tournent).

## Version 6.70 — Français, espagnol et allemand du lycée : chaque chapitre à 20 questions (le lycée est complet)

- +109 questions dans `js/mat-langues-lycee-fin.js`.
- Français (fr, en, es) :
  - r-f1 de 7 à 20 (œuvres, mouvements, apologue, roman épistolaire, anaphore, dissertation) ;
  - cours-2nde de 12 à 20 (Du Bellay, narrateur omniscient, quatrain, rimes, didascalie, registres) ;
  - cours-1re de 12 à 20 (explication linéaire, oral, contraction et essai, métaphore, relative, interrogation indirecte, parcours).
- Espagnol (fr, en) :
  - es-ser de 4 à 20 (ser ou estar, pronoms, enclise) ;
  - es-lycee de 5 à 20 (subjonctif, concordance, hypothèse, faux amis, périphrases) ;
  - es-bases-lycee de 10 à 20.
- Allemand (fr, en, es) :
  - de-2nde de 5 à 20 (prétérit, comparatif, wenn ou als, ob, obwohl, dass) ;
  - de-lycee de 5 à 20 (Konjunktiv I et II, passif, relatives, um … zu, faux amis) ;
  - de-revisions de 11 à 20.
- Les vannes allemandes évitent l’article « die » : le juge le lit comme le mot anglais.
- Tous les chapitres à banque du lycée ont maintenant au moins 20 questions.
- Nouveau test v6.70 : 20 questions par chapitre, traductions alignées, vannes validées, séries complètes, trimestres d’au moins 12 questions.

## Version 6.69 — Spécialités HGGSP, HLP, NSI et SES : chaque chapitre à 20 questions

- +146 questions en français, anglais et espagnol, dans deux fichiers :
  - `js/mat-specialites-fin.js` : HGGSP et HLP ;
  - `js/mat-specialites-fin2.js` : NSI et SES.
- HGGSP : chapitre de 1re de 5 à 20 questions, chapitre de Tle de 6 à 20, cours 1re-Tle de 12 à 20. Thèmes : puissance, démocratie, frontières, information, mers et espace, mémoire, environnement, connaissance.
- HLP : 1re de 5 à 20, Tle de 6 à 20, cours de 12 à 20. Titres d’œuvres traduits.
- NSI : 1re de 6 à 20, Tle de 5 à 20, cours de 12 à 20. Python, web, réseaux, SQL, graphes, programmation objet, complexité, systèmes.
- SES : 1re de 9 à 20, Tle de 4 à 20, cours de 12 à 20. Marchés, monnaie, socialisation, croissance, chômage, stratification, école, mondialisation, action publique.
- `MATIERES.trimestres` : un chapitre à banque qui a aussi un générateur (NSI 1re) est maintenant coupé en trois tranches, comme les autres. Les contrôles de chaque trimestre ont ainsi au moins 12 questions.
- Nouveau test v6.69 : 20 questions par chapitre, traductions alignées, vannes validées, séries complètes dans chaque langue, trimestres d’au moins 12 questions.

## Version 6.68 — Histoire-géographie du lycée : chaque chapitre à 20 questions

- Histoire-géographie (2nde, 1re, Tle) : +88 questions dans `js/mat-histoire-lycee-fin.js`, en français, anglais, espagnol et allemand.
- Les chapitres de 2nde, 1re et Tle passent à 20 questions :
  - « Repères du lycée » : de 5 à 20 ;
  - r-h2 (Renaissance, Lumières, risques) : de 4 à 20 ;
  - r-h1 (XIXe siècle, IIIe République, métropoles) : de 3 à 20 ;
  - r-ht (crises, Europe, mondialisation) : de 4 à 20 ;
  - cours de l’année cours-hg2, cours-hg1 et cours-hgt : de 12 à 20.
- Les nouvelles questions sont rangées dans les chapitres « Par thème » de leur époque, ajoutées en fin de liste pour ne pas déplacer les compléments de 3e (`js/themes.js`).
- Aucune question nouvelle ne mentionne une guerre hors de son chapitre de guerre (règle v6.19 respectée).
- Contrôles par trimestre d’histoire-géo au lycée : 20 questions à chaque trimestre, en 2nde, 1re et Tle (au lieu de 10 à 17).
- Nouveau test v6.68 : 20 questions par chapitre, traductions alignées, vannes validées, séries complètes, questions de révision rangées dans un thème.

## Version 6.67 — Physique-chimie du lycée : chaque chapitre à 20 questions

- Physique-chimie (2nde, 1re, Tle) : +45 questions dans `js/mat-physique-lycee-fin.js`, en français, anglais, espagnol et allemand.
- Révision r-p1 : de 10 à 20 questions (masse molaire, polarité, concentration, travail, puissance, gravitation, champ électrique, retard d’une onde, synthèse additive, combustion).
- Révision r-pt : de 9 à 20 questions (pKa, base de Brønsted, t½, projectile, satellite, circuit RC, diffraction, photon, transferts thermiques, désintégration α, électrolyse).
- Cours de l’année cours-pc2, cours-pc1 et cours-pct : de 12 à 20 questions chacun.
- Les nouvelles questions de révision sont rangées dans les thèmes de physique (`js/themes.js`).
- Contrôles par trimestre de physique : 20 questions en 2nde ; de 7-8 à 12-14 questions en 1re et en Tle (deux chapitres à banque par classe, coupés en trois).
- Nouveau test v6.67.

## Version 6.66 — Contrôles par trimestre dans toutes les matières, contrôles sans vanne, corrections de l’audit v6.49

**Contrôles par trimestre partout**
- Maths : toutes les classes, de la 6e à la Tle, ont « 📅 Mes trimestres ». La 1re et la Tle gardent leur progression de spé ; les autres classes sont coupées en trois dans l’ordre du programme.
- Matières : chaque matière, dans chaque classe, a une carte « 📅 Mes trimestres » sur son écran (77 couples matière-classe).
  - `MATIERES.trimestres(id, niveau)` coupe les chapitres du niveau en trois tiers, dans l’ordre.
  - Les cours de l’année (cours-…) et les révisions (r-…) sont coupés en trois tranches de questions, sans chevauchement.
  - `MATIERES.serieParts` tire une série dans ces morceaux, avec les mêmes règles de langue que les séries habituelles.
- Pour chaque trimestre : un entraînement (avec vannes) et un contrôle chronométré noté sur 20, plus un contrôle bilan de l’année. Les notes sont gardées et bornées.
- Quand une classe a encore moins de 20 questions sur un trimestre, le contrôle en a moins (« au plus 20 » à l’écran). Le remplissage du lycée en cours augmentera ces séries.

**Contrôles sans vanne**
- Nouvelle option `sansVanne` de `questionsGo` (js/jeu.js). Pendant un contrôle : aucune vanne, aucune vanne IA demandée, aucune correction. La réponse est gardée et on passe à la question suivante.
- À la fin : une appréciation sobre (Très bien, Bien, Assez bien, Passable, Insuffisant), le bilan par chapitre et la correction détaillée de chaque erreur (ta réponse, la bonne réponse, la règle).
- Les entraînements gardent l’humour de Prof Pi et de Plumo.

**Corrections de l’audit v6.49**
- Confidentialité (`legal.html`) :
  - nouvelle ligne « Aide aux devoirs » dans le tableau des traitements : texte, photo (JPEG, PNG, WebP) ou PDF, questions, travail de l’élève ;
  - la fiche Anthropic dit maintenant que les devoirs envoyés par l’élève (texte, photo, PDF) lui sont transmis ;
  - paragraphe sur les enfants, avec un point à faire valider par un juriste.
- README : les langues annoncées correspondent au code (6 langues d’interface, 6 à apprendre ; les autres langues restent masquées dans les données).
- Accessibilité : `user-scalable=no` et `maximum-scale=1` retirés de `mots-city.html` et `monde-3d.html`, pour que le zoom reste possible.
- Tests serveur (`npm run test:serveur`, PHP + MariaDB) passés en entier : 43 réussis.
- Restent à compléter par l’éditeur dans `legal.html` : statut, adresse, SIRET, e-mail de contact, hébergeur final, TVA, médiateur, clauses de transfert et durée de conservation chez Anthropic, validation juridique.

**Tests**
- Nouveau test v6.66.
- Test v6.65 mis à jour : contrôle sans vanne ni bouton « suivant », correction à la fin, trimestres en 6e.

## Version 6.65 — Spé maths : entraînements et contrôles par trimestre (1re et Tle)

- Nouveau module `js/mod-trimestres.js` : une carte « 📅 Mes trimestres de spé maths » dans le coin maths, en 1re et en Tle.
- Pour chaque trimestre (T1 septembre → novembre, T2 décembre → mars, T3 mars → juin) :
  - un entraînement de 20 questions, corrigé, sans chrono ;
  - un contrôle de 20 questions en 40 minutes, noté sur 20. La dernière et la meilleure note sont gardées.
- Un contrôle bilan de l’année mélange les trois trimestres.
- La fin d’un contrôle affiche un bilan par chapitre. Les chapitres sous 60 % sont proposés « à retravailler » et ouvrent directement l’entraînement du chapitre.
- Progression 1re : second degré et suites, puis dérivation, probabilités conditionnelles et produit scalaire, puis exponentielle, trigonométrie, cercle et variables aléatoires.
- Progression Tle : suites et fonctions (limites, TVI, dérivation, convexité), puis logarithme, sinus et cosinus, dénombrement et binomiale, puis primitives, intégrales, espérance et variance.
- La progression suit l’ordre le plus courant : c’est un repère, pas le vrai contrôle de la classe (dit à l’écran).
- `js/maths.js` : `MATHS.serie` accepte une liste de chapitres et les mélange comme un niveau.
- `js/jeu.js` : zone de cartes `maths` pour les modules ; actions ajoutées au coin maths.
- Textes traduits en 5 langues. Les notes lues sur l’appareil sont vérifiées et bornées entre 0 et 20.
- Nouveau test v6.65 : couverture du programme par les trimestres, séries de 20 sans doublon, chrono, notes gardées, bilan, interface anglaise.

## Version 6.64 — SVT du lycée : chaque chapitre à 20 questions

- SVT (2nde, 1re, Tle) : +54 questions dans `js/mat-svt-lycee-fin.js`, en français, anglais, espagnol et allemand.
  - Révisions r-s2, r-s1 et r-st : de 10 à 20 questions chacune.
  - Cours de l’année cours-sv2, cours-sv1 et cours-svt : de 12 à 20 questions chacun.
- Les nouvelles questions de révision sont rangées dans les chapitres « Par thème » (`js/themes.js`) : cellule et ADN, plantes, écosystèmes, immunité, corps humain, Terre.
- Vannes validées par le juge en français, anglais et espagnol.
- Nouveau test v6.64 : au moins 20 questions par chapitre, aucun doublon, traductions alignées dans les trois langues, séries de 20 complètes à chaque niveau.

## Version 6.63 — Anglais du lycée : chaque leçon à 20 questions

- Anglais (2nde, 1re, Tle) : +280 questions dans `js/mat-anglais-lycee-fin.js`.
- Les 16 leçons du lycée passent chacune à 20 questions :
  - grammaire : present perfect en be + -ing, déduction, wish, phrasal verbs, mots de liaison, conditionnel passé, have something done, V-ing ou to, inversion, I’d rather, insistance ;
  - pièges de traduction et compréhension de l’écrit ;
  - axes de 2nde et du cycle terminal ;
  - bac et attestation de langues.
- La banque reste en français, comme les chapitres d’origine : consignes en français, phrases en anglais.
- Vannes validées par le juge.
- Nouveau test v6.63 : chaque leçon de lycée a au moins 20 questions, aucun doublon, trois pièges distincts, séries de 20 sans répétition à chaque niveau.

## Version 6.62 — Philosophie : chaque notion à 20 questions

- Philosophie (Tle) : +292 questions réparties dans trois nouveaux fichiers, `js/mat-philo-plus.js`, `js/mat-philo-plus2.js` et `js/mat-philo-plus3.js`.
- Le cours de l’année (r-philo, r-philo2) et les 17 notions (art, bonheur, conscience, devoir, État, inconscient, justice, langage, liberté, nature, raison, religion, science, technique, temps, travail, vérité) passent chacun à 20 questions.
- Tout est en français, en anglais et en espagnol. Les titres d’œuvres et les citations sont traduits.
- Les vannes sont validées par le juge.
- Nouveau test v6.62 : au moins 20 questions par chapitre, aucun doublon, traductions alignées, vannes validées, séries de 20 complètes.

## Version 6.61

- Anglais après le bac : les 5 chapitres (certifications, anglais universitaire, scientifique, professionnel, niveau C1) passent de 8 à 20 questions (60 questions de plus).
- Objectif NASA : les 7 chapitres à banque (parcours, métiers, missions, anglais de mission, code, géopolitique, GEOPS) passent à 20 questions (73 questions de plus), traduites en anglais et en espagnol ; les chapitres de calcul restent générés.
- Nouveau test v6.61 : 20 questions minimum par chapitre, sans doublon, traductions NASA alignées, séries de 20.

## Version 6.60

- Droit (Sup) : les 19 chapitres passent à 20 questions (288 questions de plus) — institutions, bases et métiers, droit au quotidien, introduction, histoire du droit, méthodologie, droit constitutionnel, administratif, libertés fondamentales, finances publiques, droit européen, droit international, personnes et famille, obligations, biens, pénal, affaires, travail, organisation de la justice.
- Toutes les nouvelles questions sont traduites en anglais et en espagnol, dans le même ordre ; vannes validées par le juge (pas de « nul », pas de dates qui ressemblent à un numéro).
- Nouveau test v6.60 : 20 questions minimum par chapitre de droit, sans doublon, traductions alignées, séries de 20 dans les 3 langues.

## Version 6.59

- Médecine (Sup) : les 14 chapitres passent à 20 questions (214 questions de plus) — anatomie, physiologie, études de santé (PASS, L.AS, EDN, ECOS, internat), sang et immunité, biochimie, biologie cellulaire, histologie et embryologie, génétique, biophysique et imagerie, pharmacologie, santé publique et biostatistiques, sémiologie, premiers secours, éthique et droit de la santé.
- Toutes les nouvelles questions sont traduites en anglais et en espagnol, dans le même ordre ; les vannes passent le juge (aucun mot de violence, aucun « Non. » sec).
- Nouveau test v6.59 : 20 questions minimum par chapitre de médecine, sans doublon, traductions alignées, séries de 20 dans les 3 langues.

## Version 6.58

- Géographie et EMC du collège : les 10 cours de l’année (géographie 6e, 5e, 4e, 3e ; EMC 6e, 5e, 4e, 3e, cycle 3 et cycle 4) passent de 12 à 20 questions (80 questions de plus), traduites en anglais, espagnol et allemand dans le même ordre.
- Le collège est complet : toutes les leçons de toutes les matières, de la 6e à la 3e, ont maintenant au moins 20 questions.
- Chapitres « Par thème » : une même question n’y entre plus qu’une fois, même quand un cours de l’année la reprend.
- Nouveau test v6.58 : aucune leçon du collège sous 20 questions ; géographie et EMC traduites en 4 langues, vannes validées, série complète de 20.

## Version 6.57

- Espagnol LV2 du collège : chaque leçon de la 5e à la 3e passe à au moins 20 questions (48 questions de plus : se présenter, présent irrégulier, vocabulaire, culture, grammaire, passé, cours de l’année 5e, 4e et 3e), traduites en anglais.
- Allemand LV2 du collège : chaque leçon de la 5e à la 3e passe à au moins 20 questions (44 questions de plus : bases, vocabulaire, culture, grammaire, modaux et parfait, cours de l’année 5e, 4e et 3e), traduites en anglais et en espagnol.
- Nouveau test v6.57 : 20 questions minimum par leçon d’espagnol et d’allemand, sans doublon, traductions alignées, vannes validées par le juge, série complète de 20.

## Version 6.56

- Français du collège : chaque leçon de la 6e à la 3e passe à au moins 20 questions (120 questions de plus : nature, fonctions, vocabulaire, types et formes de phrases, orthographe rectifiée, groupe nominal et étymologie, accords, modes et temps composés, voyage et héros, figures de style, dire l’amour, littérature, cours de l’année).
- Toutes les nouvelles questions sont traduites en anglais et en espagnol, dans le même ordre ; les mots français étudiés restent entre guillemets.
- Nouveau test v6.56 : 20 questions minimum par leçon de français, traductions alignées, vannes validées par le juge, série complète de 20.

## Version 6.55

```text
Ami des mots — version 6.55
- Anglais du collège (LV1) : toutes les leçons de la 6e à la 3e ont au moins 20 questions
  (js/mat-anglais-college-fin.js, environ 155 questions) : be et have got, présent simple, there is,
  can et impératif, possessifs, vocabulaire, présent en be + -ing, prétérit, comparatifs, quantifieurs,
  culture, present perfect, futur, modaux, passif, conditionnel, discours indirect, relatives, faux amis,
  cours de la 6e à la 3e, Royaume-Uni, Irlande, États-Unis.
- Test : chaque leçon d'anglais du collège à 20 questions, sans doublon, vannes validées par le juge.
```

---

## Version 6.54

```text
Ami des mots — version 6.54
- 📖 « Je n'ai pas compris la leçon » (js/mod-lecon.js + serveur-php/lecon.php) :
  · un bouton 📖 à côté de chaque chapitre, et en fin de série quand on a moins de 70 % ;
  · la fiche de la leçon s'affiche toujours, même sans IA : l'essentiel (les explications des questions
    du niveau, sans doublon) et des exemples question → bonne réponse ;
  · avec le serveur et la clé Claude : « ✨ Explique-moi la leçon » (idée principale, exemples, astuce),
    puis 3 questions de l'élève au plus ; 1 plume par réponse si les plumes sont allumées,
    30 réponses par jour et par IP (lecon_par_jour) ; seuls le chapitre, ses règles et la question partent ;
    questions avec lien, adresse ou numéro refusées ;
  · « ✅ Vérifier que j'ai compris » lance 5 questions du chapitre.
- Écran « 🎮 Jeux et entraînement » : l'ancien accueil, ouvert depuis la table des matières, perd le grand
  panneau du hibou et les menus de langue (déjà sur la page d'entrée) et la porte « Mes matières » en double ;
  un bouton retour ramène aux matières. Défi du jour, apprendre 5 mots, à revoir, mot du jour, professeur IA,
  battle, carnet, réglages et espace parents restent là.
- Technologie du collège à 20 questions (v6.53) incluse.
```

---

## Version 6.53

```text
Ami des mots — version 6.53
- Technologie du collège : toutes les leçons de la 5e à la 3e ont au moins 20 questions, en français,
  anglais, espagnol et allemand (js/mat-techno-college-plus.js, 52 questions) : cours de 5e, 4e et 3e,
  numérique (données, sécurité, droit à l'image), mécanismes et fabrication, démarche de projet.
```

---

## Version 6.52

```text
Ami des mots — version 6.52
- Physique-chimie du collège (et sciences et technologie de 6e) : toutes les leçons de la 6e à la 3e
  ont au moins 20 questions, en français, anglais, espagnol et allemand (js/mat-physique-college-plus.js,
  110 questions) : cours de 6e, 5e, 4e et 3e, algorithmes et programmes, familles de matériaux,
  électricité (sécurité, signaux, information), composition de l'Univers et éléments chimiques,
  électricité, la matière et ses états, révisions 6e-5e.
- Chapitres « Par thème » de physique enrichis (états de la matière, chimie, pH, électricité,
  mouvement, énergie, ondes et lumière).
- Test « défi du jour » corrigé : il lisait une liste de thèmes gratuits écrite en dur, plus à jour
  depuis la modification de js/offre.js (habits, musique, atelier) ; il échouait selon la date.
  Il force maintenant le mode payant et lit les thèmes gratuits dans js/offre.js.
```

---

## Version 6.51

```text
Ami des mots — version 6.51
- Vannes qui ne se répètent plus d'un exercice à l'autre :
  · mémoire des vannes déjà dites portée de 400 à 2000 par joueur (gardée sur l'appareil et dans la sauvegarde) ;
  · quand toutes les vannes d'une réserve ont été dites, on reprend seulement les plus anciennes (le dixième le plus ancien) ;
  · environ 330 vannes nouvelles (js/vannes-fraiches.js) : tchatche, entrées de round, bonnes réponses en trash talk,
    séries gagnées ou perdues, bonne réponse en ton « tout doux », « taquin » et « cash », réponse lente ou éclair,
    mot difficile, et bonnes réponses en anglais. Toutes visent la réponse, jamais la personne, et passent le juge.
- Astrophysique (Sup) : les 10 chapitres de connaissances passent de 4-7 questions à 20, en français, anglais
  et espagnol (js/mat-astro-plus.js, 152 questions).
- Tests : réserves de vannes, mémoire de 2000, astrophysique à 20 par chapitre.
```

---

## Version 6.50

```text
Ami des mots — version 6.50
- SVT du collège : toutes les leçons de la 6e à la 3e ont au moins 20 questions, en français,
  anglais, espagnol et allemand (js/mat-svt-college-plus.js, 87 questions).
  Corps humain et santé, cours de 6e, 5e, 4e et 3e, la planète Terre en 6e, génétique,
  révisions 6e et 5e-4e, la planète Terre, le vivant et la cellule.
- Chapitres « Par thème » de SVT enrichis avec les nouvelles questions (chaque question de révision
  reste rangée dans un thème ; « Cellule, ADN et génétique » reste hors 6e).
- Test : chaque leçon de SVT du collège à 20 questions, traductions alignées, séries complètes.
```

---

## Version 6.49

```text
Ami des mots — version 6.49
- Labo des sciences : 20 questions par thème (avant : 9 à 12). 39 nouvelles questions,
  en français, anglais, espagnol, allemand, italien et portugais (js/sciences-plus.js).
  · Planètes et espace : face cachée de la Lune, étoiles filantes, le Soleil est une étoile,
    la Voie lactée, traces de pas sur la Lune, Olympus Mons, poids sur la Lune, Neptune.
  · Fusées et astronautes : Spoutnik 1, Laïka, Valentina Terechkova, Apollo 11, Hubble, GPS,
    carburant, étages, rovers sur Mars, miettes en apesanteur.
  · Corps humain : battements du cœur, muscles, pupille, colonne vertébrale, cage thoracique,
    crâne, plaquettes, estomac, neurones, sommeil.
  · Médecine et microbes : taille des virus, fièvre, Jenner, Marie Curie, microscope,
    groupes sanguins, scorbut, thermomètre, caries, IRM, échographie.
- Séries du labo à 20 questions (« Tout mélangé » aussi) ; la fête du résultat à 80 % de bonnes réponses.
- Test : 20 questions par thème, traduites dans les 5 langues, série de 20 jouée en entier.
```

---

## Version 6.48

```text
Ami des mots — version 6.48
- Labo des sciences, corps humain : la question « Combien d’enfants ont-ils de dents de lait ? »
  (qui demandait en fait un nombre d'enfants) devient « Combien de dents de lait un enfant a-t-il ? ».
  Les traductions (en, es, de, it, pt) étaient déjà justes.
- Test ajouté contre la tournure « Combien d’X ont-ils de… » dans le labo des sciences.
```

---

## Version 6.47

```text
Ami des mots — version 6.47

📼 Le défi rétro : l'école des années 70, pour le fun et en famille (js/mod-retro.js), en français seulement.
- Carte « 📼 Le défi rétro » dans les outils de la table des matières (masquée si l'appli est dans une autre langue).
- Cinq épreuves de 20 questions : dictée et orthographe d'autrefois (imparfait du subjonctif, pluriels pièges),
  analyse logique et grammaticale (avec les termes d'époque), maths modernes (ensembles, bases de numération),
  calcul mental et mesures (preuve par neuf, ares, stères, quintaux, nouveau franc), géographie par cœur
  (préfectures, fleuves, affluents, numéros de départements).
- « 🎓 Le Grand BEPC rétro » : 4 questions de chaque épreuve, note sur 20 et mention (assez bien, bien, très bien).
- « 📜 Le programme des années 70 » : tiers-temps de 1969, mercredi libéré en 1972, maths modernes (programme du
  2 janvier 1970, allègement fin des années 1970), loi Haby du 11 juillet 1975 et collège unique en 1977, BEPC,
  latin repoussé en 4e (1968-1969), programmes du primaire de 1977-1980. Chaque repère est sourcé (liens en bas de page).
Les questions sont inspirées des programmes de l'époque : ce ne sont pas de vrais sujets d'examen.
Tests : 198 réussis (npm run verifier).
```

---

## Version 6.46

```text
Ami des mots — version 6.46

Histoire de 3e complète : toutes les leçons ont 20 questions, en français, anglais, espagnol et allemand
(js/mat-histoire-3e-plus.js). L'histoire du collège (6e à 3e) est donc entièrement à 20 questions par leçon.
- Années 1920-1930 : fascisme, Mein Kampf, Gestapo, goulag, collectivisation, propagande, culte du chef,
  6 février 1934, accords Matignon, Nuit de cristal, crise de 1929, New Deal.
- Guerre froide et décolonisation : plan Marshall, pacte de Varsovie, rideau de fer, blocus de Berlin, Corée, Chine 1949,
  course aux armements, Spoutnik, Diên Biên Phu, Gandhi, Bandung, détente.
- France depuis 1945 : Giscard, abolition de la peine de mort, cohabitation, Pompidou, euro, choc pétrolier, Chirac,
  quinquennat, Édith Cresson, TGV, immigration de travail, parité.
- 14-18 (+5), 39-45 (+6) ; XXe siècle (+12), révisions (+13), cours de l'année (+8).
Règle respectée : les questions qui parlent de guerre sont seulement dans les chapitres 14-18, 39-45 et guerre froide.
Tests : 197 réussis (npm run verifier).
```

---

## Version 6.45

```text
Ami des mots — version 6.45

Histoire 6e-5e-4e complète : toutes les leçons ont maintenant 20 questions, en français, anglais, espagnol et allemand
(js/mat-histoire-6-4-suite.js).
- Antiquité 6e (12 → 20) : Hammurabi, momification, Rê, Achille, Périclès, Pompéi, Constantinople, routes de la soie.
- Moyen Âge 5e (13 → 20) : cathédrale, Notre-Dame, Reconquista, 1453, mosquée, Coran, foires de Champagne.
- Révolution 4e (14 → 20) : Louis XVI, serment du Jeu de paume, Marseillaise, système métrique, départements, île d'Elbe.
- Cours de l'année 6e, 5e et 4e (12 → 20 chacun) : polythéisme, mythes, esclavage antique, Sparte, oracle, apôtres ;
  clergé, paroisse, dîme, Compostelle, Renaissance, Florence, monarchie absolue, Incas ;
  traite atlantique, commerce triangulaire, 1776, suffrage censitaire, syndicats, Schœlcher, Germinal, électricité.
Tests : 196 réussis (npm run verifier).
```

---

## Version 6.44

```text
Ami des mots — version 6.44

1. Histoire 6e-5e-4e : six leçons passent à 20 questions, en français, anglais, espagnol et allemand
   (js/mat-histoire-6-4-plus.js) : Hébreux (6e), Capétiens et Valois (5e), conditions des femmes au XIXe siècle (4e),
   révisions de 6e, de 5e et de 4e. Les chapitres « Par thème » (Antiquité, Moyen Âge, XIXe siècle) les reprennent.
2. Page d'accueil sur toute la largeur de l'écran, avec en bas : Mentions légales, Confidentialité,
   Conditions d'utilisation, Cookies (liens vers legal.html, traduits dans les 5 langues).
3. Ménage : les 111 fichiers VERSION-*.txt de la racine sont réunis dans un seul document,
   docs/HISTORIQUE-VERSIONS.md (de la plus récente à la plus ancienne). Rien n'est perdu.
Tests : 195 réussis (npm run verifier).
```

---

## Version 6.43

```text
Ami des mots — version 6.43

Histoire-géo, partie 1 : EMC et géographie à 20 questions par classe (6e, 5e, 4e, 3e), en français, anglais,
espagnol et allemand (js/mat-geo-emc-plus.js).

- EMC (5 → 20) : maire et conseil municipal, suffrage universel, Premier ministre, palais Bourbon, Luxembourg,
  Élysée, la loi, droit à l'image, instruction obligatoire, 112, drapeau européen, impôt, service public, article 1er de 1789.
- Géographie 6e (+13) : continents, déserts, Everest, Nil, espaces ruraux, milieux polaires, carte (légende, nord),
  station balnéaire, altitude, Atlantique.
- Géographie 5e (+13) : réchauffement climatique, énergies fossiles, espérance de vie, montée des mers, ressources
  renouvelables, agriculture bio, malnutrition, pays émergents, Nigeria, recyclage, dessalement, inondations, empreinte écologique.
- Géographie 4e (+13) : conteneur, exode rural, réfugiés, Internet, façades maritimes, Northern Range, hubs,
  canal de Panama, quartier d'affaires, ville durable, délocalisation, « made in monde », mobilités pendulaires.
- Géographie 3e (+10) : mont Blanc, Commission européenne, métropoles régionales, espaces productifs, tertiaire,
  Marseille, PAC, Guyane, parcs nationaux, TGV.

Chaque question est rattachée à sa classe ; les chapitres « Par thème » (géographie, EMC) les reprennent sans doublon.
Tests : 194 réussis (npm run verifier).
Suite : histoire 6e-5e-4e (v6.44), puis histoire 3e (v6.45).
```

---

## Version 6.42

```text
Ami des mots — version 6.42

Arts, EPS, latin et grec : 20 questions par leçon (au lieu de 8 à 10), en français, anglais et espagnol.
Les séries de 20 de ces leçons sont donc complètes, sans répétition.

- Arts plastiques (+10) : nature morte, couleurs chaudes et froides, camaïeu, cadrage, ronde-bosse, bas-relief, pointillisme, esquisse.
- Éducation musicale (+10) : quatuor, cuivres, nuance piano, canon, refrain, durées des notes, clé de sol, gamme, Beethoven.
- Histoire des arts 3e (+10) : Joconde, Nuit étoilée, Versailles, surréalisme, fresque, Louvre, chapelle Sixtine, art roman, vitrail, Impression soleil levant.
- EPS santé (+10) : hydratation, entorse, endurance, essoufflement, chaussures, petit-déjeuner, récupération, plongeon, parade, casque.
- EPS règles (+12) : football, basket, tennis de table, faux départ, zone du handball, orientation, volley, badminton, saut en hauteur, relais.
- Latin 5e (+12), latin 4e-3e (+12), grec ancien 3e (+12) : vocabulaire, chiffres romains, dieux, vie romaine, cas, racines grecques.

Toutes les vannes passent le juge ; aucun mot français dans les traductions ; aucun doublon.
Tests : 193 réussis (npm run verifier).
```

---

## Version 6.41

```text
Ami des mots — version 6.41

Mise à jour visible dès la première visite.
L'appli garde ses fichiers pour fonctionner hors connexion (sw.js). Jusqu'ici, après une mise à jour, le premier
chargement montrait encore l'ancienne version ; il fallait revenir une deuxième fois.
Maintenant, quand la nouvelle version prend la main, la page se recharge une seule fois, seulement sur la page
d'accueil ou dans les 15 premières secondes (jamais au milieu d'une série). Le navigateur va aussi toujours chercher
le dernier sw.js (updateViaCache:'none').

Contient aussi tout le contenu de la v6.40 (page d'accueil avec « Entrer », séries de 20 questions, traductions).
Tests : 192 réussis (npm run verifier).
```

---

## Version 6.40

```text
Ami des mots — version 6.40

1. Une vraie page d'accueil, en plein écran
   À chaque visite : Plumo, « Ami des mots », le choix de la langue et du programme, et un bouton « Entrer ».
   « Entrer » mène à la table des matières (après « Qui joue ? » s'il y a plusieurs profils).
   La flèche en haut de la table des matières ramène à cette page d'accueil.
   C'est sur cette page que viendront plus tard le profil et le mot de passe.

2. Séries de 20 questions
   Une série d'exercices (chapitre, entraînement mélangé, maths) compte maintenant 20 questions au lieu de 10,
   sans jamais reposer deux fois la même : une leçon de 16 questions donne une série de 16.
   Le bouton de chaque chapitre affiche le vrai nombre (▶ 20, ▶ 16…).

3. Traductions
   - Titres des blancs, des épreuves et des annales, et tout l'écran « Officiel » : anglais, espagnol, allemand,
     italien, portugais (js/textes-examens.js). Les sigles officiels (brevet, bac, CAP, BO, STMG…) restent tels quels.
   - Noms des 297 chapitres et des domaines en italien et en portugais (js/mat-noms-it-pt.js).
   Les questions elles-mêmes restent en français en italien et en portugais (le drapeau 🇫🇷 le signale) : prochaine étape.
   Traductions à faire relire par des locuteurs natifs.

Tests : 191 réussis (npm run verifier).
```

---

## Version 6.39

```text
Ami des mots — version 6.39

1. Plumo revient sur l'écran d'ouverture
   L'appli s'ouvre toujours sur la table des matières, mais avec le ciel d'Ami en tête :
   Plumo sur sa branche, « Bonjour… », le choix de la langue et du programme.
   Sur ordinateur : Plumo à gauche (fixe), les matières à droite. Sur téléphone : Plumo au-dessus.
   Changer de langue reste sur l'écran d'ouverture. L'accueil des jeux est toujours derrière « 🎮 Jeux et entraînement ».

2. Français : 16 questions par leçon
   Nature des mots, fonctions dans la phrase, vocabulaire et accord du participe passé passent de 5-8 à 16 questions,
   en français, anglais et espagnol (js/mat-college-plus-final.js).

3. Test du serveur dans Codespaces
   outils/tests-serveur/lancer-local.sh lance MariaDB sans AIO natif (--innodb-use-native-aio=0) :
   c'était la cause du « Segmentation fault » dans les conteneurs. Si MariaDB ne démarre pas, le script affiche
   la fin du journal au lieu d'une erreur de socket.

Tests : 190 réussis (npm run verifier) ; test serveur local 43/43.
Suite prévue : arts, EPS, latin-grec à 14-16 questions ; titres d'examens et écran « Officiel » en italien et portugais.
```

---

## Version 6.38

```text
Ami des mots — v6.38.0

La table des matières devient l'écran d'arrivée ; l'aide aux devoirs est mise en avant ; plus de doublons.

1. À chaque visite, l'appli s'ouvre sur la table des matières (OUVRIR_MATIERES:true dans js/config-site.js).
   - Plusieurs profils : « Qui joue ? » d'abord, puis la table des matières.
   - Premier passage : la question « Tu es en quelle classe ? ».
   - Tout passe par une seule fonction (accueilDepart dans js/jeu.js) : c'est là que se branchera plus tard
     l'écran de connexion (profil et mot de passe).
2. En tête de la table des matières : une grande carte « Un devoir à faire ? On t'aide à démarrer » (aide aux devoirs).
3. Sous les matières : une ligne « Outils pour réviser » (Veille de contrôle, Mes erreurs, Défi de classe,
   Correction par Plumo, England curriculum, Sciences rigolotes), puis un bouton « Jeux et entraînement ».
4. Accueil des jeux : Maths et Matières n'y sont plus en double ; une porte « Mes matières » ramène à la table.
   Maths ramène aussi à la table des matières.
5. Options cachées inchangées (paiement, village 3D, voix de Plumo, bouche, Mots City) : choix confirmé.
6. Textes nouveaux traduits en anglais, espagnol, allemand, italien et portugais.
7. Test v6.38. npm run verifier : 189 réussis, 0 échoué.
```

---

## Version 6.37

```text
Ami des mots — v6.37.0

Consolidation après l'audit de la v6.35.

1. Serveur PHP réellement testé sur une base MariaDB : 43 vérifications réussies sur 43
   (abonnements Stripe, certificats Plus, vannes IA, salon, veille, coin admin, aide aux devoirs).
   - Nouveau : bash outils/tests-serveur/lancer-local.sh (ou npm run test:serveur) crée une base JETABLE,
     des clés et une config de test, lance le test, puis efface tout. Sans prérequis, le test explique quoi installer
     au lieu d'échouer 14 fois.
   - 6 nouvelles vérifications sur devoirs.php (règles envoyées par le serveur, signes < gardés, photo, fichier refusé,
     balises neutralisées, plumes rendues si l'IA échoue).
2. Défauts corrigés grâce à ce test :
   - devoirs.php, correction.php, explique.php : avertissement PHP et langue vide quand l'appli n'envoyait pas de langue.
   - devoirs.php : 8 demandes par minute au lieu de 4 (aide + question + relecture d'affilée étaient bloquées).
3. npm test sans « npm install » : message clair au lieu de « Cannot find module 'jsdom' ».
4. Traductions : nom de chaque matière en anglais, espagnol, allemand, italien et portugais (js/mat-noms.js) ;
   commentaire de textes-plus.js corrigé (6 langues d'interface, et non 11).
5. npm run verifier : 188 réussis, 0 échoué.
```

---

## Version 6.36

```text
Ami des mots — v6.36.0

Étoffer chaque leçon du collège (4/5) : l'histoire-géographie, en français, anglais, espagnol et allemand.

1. Antiquité (6e) 4 → 12 questions : écriture, Égypte, Athènes, Homère, Rome, Constantin.
2. Moyen Âge (5e) 5 → 13 : seigneurie, hommage, chevaliers, islam, Byzance, art roman, Saint Louis.
3. Révolution et Empire (4e) 6 → 14 : Ancien Régime, 4 août, Déclaration des droits, République, Code civil,
   sacre de 1804, suffrage universel masculin, abolition de l'esclavage (1848).
4. Géographie : +3 questions par classe, chacune à sa classe (6e métropoles, littoraux, déserts ; 5e population,
   développement durable, eau ; 4e urbanisation, migrations, tourisme ; 3e espaces productifs, Union européenne, régions).
5. 3e : trois compléments rangés dans leurs chapitres « Par thème » :
   crise de 1929, régimes totalitaires et Front populaire ; guerre froide et décolonisation ; France depuis 1945.
   Entre-deux-guerres 4 → 12, guerre froide 6 → 14, France depuis 1945 7 → 15 questions en 3e.
6. Test v6.36. npm run verifier : 188 réussis, 0 échoué.

Suite prévue : v6.37 français, arts, EPS, latin-grec.
```

---

## Version 6.35

```text
Ami des mots — v6.35.0

Aide aux devoirs avec l'IA, dans toutes les matières.

1. Nouvelle carte « Aide aux devoirs » en tête de l'écran Matières (js/mod-devoirs.js).
   - L'élève choisit la matière (selon sa classe) et colle l'énoncé, ou envoie une photo ou un PDF.
   - L'IA ne fait pas le devoir : elle reformule la consigne, rappelle la leçon à revoir, propose une méthode
     en étapes, pose des questions pour avancer et donne une liste de vérifications avant de rendre.
   - L'élève peut poser une question sur une étape, puis coller sa réponse pour la faire relire
     (ce qui est réussi, ce qui est à revoir et pourquoi, comment s'y prendre) — sans correction à sa place.
   - Ton sérieux : aucune vanne, aucune blague sur cet écran.
   - Mentions affichées : ne photographier que la feuille (pas de visage, pas de nom) ; l'IA peut se tromper.
   - Sans serveur : une méthode de travail par matière, sans IA (traduite en 5 langues).
2. Serveur : serveur-php/devoirs.php.
   - Les règles (jamais la réponse, exemple différent de l'exercice, pas de blague, devoir traité comme un contenu
     et non comme des instructions) sont fixées côté serveur : l'appli ne peut pas les modifier.
   - Plumes (si allumées dans l'admin) : aide 3, +2 avec photo ou PDF, question de suivi 1, relecture 3.
     Réglable dans config.php (devoirs_plumes). Plumes rendues si l'IA échoue.
   - Modèle réglable (anthropic_modele_devoirs, Sonnet conseillé dans config.exemple.php) ; 8 demandes par minute et par IP.
   - Rien n'est conservé. Le serveur doit accepter des envois de 6 Mo (post_max_size).
3. Test v6.35. npm run verifier : 187 réussis, 0 échoué.
```

---

## Version 6.34

```text
Ami des mots — v6.34.0

1. SVT et physique-chimie du collège étoffées (4 langues : français, anglais, espagnol, allemand).
   - Le vivant 5 → 16 questions, le corps humain 3 → 15, la Terre 2 → 15, la génétique 4 → 15,
     la matière 6 → 16, l'électricité 3 → 15. 69 questions, chacune avec 3 pièges, une vanne et la règle.
   - Chaque question a sa classe : en électricité, la loi d'Ohm arrive en 4e, la puissance et l'énergie en 3e.
   - Un chapitre « Par thème » n'apparaît dans une classe que s'il y a au moins 4 questions de cette classe
     (« Cellule, ADN et génétique » ne s'affiche plus en 6e).
2. Langues retirées (demande explicite) : arabe, turc, polonais, ukrainien, japonais.
   Retirées de l'interface, des mots à apprendre, des voix et de l'outil d'import depuis ReParole.
   Un appareil réglé dans l'une de ces langues ouvre l'appli en français ; un élève qui en apprenait une passe à l'anglais.
   Restent : français, anglais, espagnol, allemand, italien, portugais (et, dans les données seulement, coréen, kabyle,
   darijas algérienne, marocaine et tunisienne, comme avant).
3. package-lock.json réparé : il était resté à 5.49.0, il porte maintenant la version de package.json. Un test le vérifie.
4. Tests v6.34 ; 6 anciens tests qui vérifiaient ces langues ont été réécrits pour vérifier leur retrait.
   npm run verifier : 186 réussis, 0 échoué.

Suite prévue : v6.35 histoire-géographie, v6.36 français, arts, EPS, latin-grec.
```

---

## Version 6.33

```text
Ami des mots — v6.33.0

« Ma classe » sur l'écran Matières.

1. Un sélecteur de classe (6e, 5e, 4e, 3e, 2nde, 1re, Tle, Après le bac) en haut de Matières, Blancs et Annales.
   Au premier passage, l'écran demande « Tu es en quelle classe ? ». La classe est gardée par profil.
2. Matières : seules les matières de la classe sont affichées (en 6e : pas de philo, spécialités, LV2, latin, technologie).
   Les cartes Mes erreurs, Veille de contrôle, Défi de classe, England curriculum, Sciences rigolotes restent.
   « Voir toutes les matières » / « Seulement ma classe » pour basculer.
3. Chaque matière, maths comprises, s'ouvre directement à la classe ; les onglets de niveau restent pour réviser une autre année.
4. Blancs et Annales suivent la classe : brevet de la 6e à la 3e (avec une phrase d'explication avant la 3e),
   épreuves anticipées en 2nde et 1re, bac de terminale en Tle. L'onglet Officiel ne change pas.
5. Correction : les équivalences de classes en anglais étaient décalées d'un an dans plusieurs titres
   (6e = Year 7 … 3e = Year 10, comme dans le reste de l'appli).
6. Test v6.33. npm run verifier : 184 réussis, 0 échoué.

Suite prévue : v6.34 SVT et physique-chimie, v6.35 histoire-géographie, v6.36 français, arts, EPS, latin-grec.
```

---

## Version 6.32

```text
Ami des mots — v6.32.0

Étoffer chaque leçon du collège (2/5) : l'espagnol et l'allemand.

1. Espagnol (5e-3e) : 6 leçons passent à 16 questions — se présenter et gustar, présent irrégulier, vocabulaire,
   passé et futur proche, culture du monde hispanique, grammaire de 4e-3e. 61 questions ajoutées, en français et en anglais.
2. Allemand (5e-3e) : 5 leçons passent à 16 questions — bases, vocabulaire, modaux, parfait et datif, culture,
   grammaire de 4e-3e. 48 questions ajoutées, en français, anglais et espagnol.
3. Chaque question a 3 pièges, une vanne et la règle ; les traductions suivent exactement le même ordre.
4. Nouveau fichier : js/mat-langues-college-plus.js.
5. Test v6.32 : au moins 16 questions par leçon, mêmes nombres dans chaque traduction, pas de doublon.
   npm run verifier : 183 réussis, 0 échoué.

Suite prévue : v6.33 SVT et physique-chimie, v6.34 histoire-géographie, v6.35 français, arts, EPS, latin-grec.
```

---

## Version 6.31

```text
Ami des mots — v6.31.0

Étoffer chaque leçon du collège (1/5) : l'anglais.

1. Les 19 leçons d'anglais de la 6e à la 3e passent de 2-6 questions à 16-18 (244 questions ajoutées) :
   be/have got, présent simple, there is, can et impératif, possessifs, vocabulaire de 6e, be + -ing, prétérit,
   comparatifs, quantités, culture, present perfect, futur, modaux, passif, conditionnel, discours indirect,
   relatifs, faux amis. Chaque question a 3 pièges, une vanne bienveillante et la règle.
2. Nouveaux fichiers : js/mat-anglais-college-plus.js (6e-5e), js/mat-anglais-college-plus2.js (4e-3e).
3. Test v6.31 : au moins 16 questions par leçon d'anglais du collège, pas de doublon, pas de répétition dans une série de 10.
   npm run verifier : 182 réussis, 0 échoué.

Suite prévue : v6.32 espagnol et allemand, v6.33 SVT et physique-chimie, v6.34 histoire-géographie,
v6.35 français, arts, EPS, latin-grec.
```

---

## Version 6.30

```text
Ami des mots — v6.30.0

Collège de A à Z : audit relancé, 0 notion absente, 2 partielles (sur 179), 177 couvertes.

1. Maths : 16 générateurs ajoutés (6e, 4e, 3e) dont algorithmique et Python (js/maths-2026-college.js).
2. Notions partielles complétées : monothéisme juif, Capétiens, matériaux, Univers, groupe nominal, entrées de 5e (js/mat-cpl-partiels.js).
3. Langues vivantes : grammaire et culture en anglais, espagnol, allemand (js/mat-langues-cpl.js).
4. Brevet : l'épreuve de sciences tire 2 disciplines sur 3, dont la technologie (js/epreuves-dnb-techno.js).
   Correction de l'audit v6.28 : les épreuves, l'oral et le brevet blanc existaient déjà.
5. Nouvelles matières : arts (arts plastiques, musique, histoire des arts), EPS (connaissances), latin et grec,
   en français, anglais et espagnol (js/mat-arts-eps-lca.js).
6. Test v6.30 ajouté. npm run verifier : 181 réussis, 0 échoué.

Reste : italien et portugais hors maths ; allemand pour arts, EPS, latin-grec ; titres de certains thèmes en 6e.
```

---

## Version 6.29

```text
Ami des mots — v6.29.0

Suite de l'audit du collège (docs/AUDIT-COLLEGE-2026.md) : 0 notion absente au lieu de 13.

1. Questions hors niveau corrigées
   - Les chapitres « Par thème » ne proposent plus que les questions de la classe choisie (niveau gardé par question : nivQ).
   - Classe précise pour quelques questions de chapitres larges (js/mat-niveaux.js).
   - Plus d'ADN, d'allèles, de pH ni de radioactivité en 6e et en 5e ; la 3e garde la génétique.
2. EMC : un cours par classe, programme 2024 (6e démocratie au collège, 5e égalité-fraternité-solidarité,
   4e droits et libertés, 3e faire vivre la démocratie : élections, sondages, infox, IA, engagement). fr/en/es/de.
3. Notions ajoutées :
   - histoire 4e : les femmes au XIXe siècle ;
   - SVT 6e : jour et nuit, saisons, volcans, séismes ;
   - sciences 6e : premiers algorithmes ;
   - physique-chimie 4e-3e : sécurité électrique, signaux et information ;
   - technologie : numérique et IA, énergie et fabrication, projet et validation ;
   - français : types et formes de phrases, subjonctif/impératif/conditionnel/temps composés,
     orthographe rectifiée de 1990, « Dire l'amour » (4e) ;
   - conditionnel ajouté au générateur de conjugaison de 5e.
Nouveaux fichiers : js/mat-cours-emc.js, js/mat-cpl-sciences.js, js/mat-cpl-lettres.js, js/mat-niveaux.js.
Tests : 2 nouveaux tests v6.29. npm run verifier → 180 réussi(s), 0 échoué(s).
```

---

## Version 6.28

```text
Ami des mots — v6.28.0

Collège complet : chaque matière du collège a son cours de l'année dans chaque classe (12 questions, 3 pièges, règle expliquée).
- NOUVELLE MATIÈRE : Technologie (5e, 4e, 3e) — objets techniques, cahier des charges, matériaux, énergie, chaîne d'information et d'énergie,
  capteurs et actionneurs, programmation (Scratch, conditions, variables, événements), réseaux, objets connectés, écoconception, RGPD,
  épreuve de sciences du brevet. Examens de 5e, 4e et brevet blanc. fr / en / es / de. Carte dans l'écran Matières.
- Physique-chimie 6e : cours « Sciences et technologie » (états de la matière, mélanges, masse, énergie, mouvement, circuit, son et lumière). fr / en / es / de.
- Anglais LV1 : cours de 6e, 5e, 4e et 3e (be/have got, présent simple et be + -ing, prétérit, present perfect, modaux, relatifs, conditionnel, passif, discours rapporté, culture).
- Espagnol LV2 : cours de 5e, 4e et 3e (A1 → A2). fr / en.
- Allemand LV2 : cours de 5e, 4e et 3e (A1 → A2). fr / en / es.
Récapitulatif collège : français, histoire, géographie, EMC, SVT, physique-chimie, technologie, maths, anglais, espagnol, allemand.
Nouveaux fichiers : js/mat-cours-college-fin.js, js/mat-techno.js (chargés avant themes.js, ajoutés au service worker).
Nouveau test « v6.28 » : un cours de l'année par matière et par classe du collège, pièges, juge, traductions, carte Technologie.
Vérification : npm run verifier → 178 réussi(s), 0 échoué(s).
```

---

## Version 6.27

```text
Ami des mots — v6.27.0

Lycée et spécialités : un cours de l'année par classe (12 questions chacun).
- Français : 2nde (de l'humanisme au XXe siècle, outils d'analyse) et 1re (épreuve anticipée : écrit, oral, méthode, grands repères). fr / en / es.
- Histoire-géographie : 2nde, 1re, Tle (Méditerranée médiévale → monde depuis 1945 ; risques, métropolisation, mers et océans, mondialisation). fr / en / es / de.
- SVT : 2nde, 1re, Tle (cellule, génome, géologie, immunité, climat, cerveau, plantes). fr / en / es / de.
- Physique-chimie : 2nde, 1re, Tle (mole, lois de Newton, ondes, oxydoréduction, acides-bases, cinétique, thermodynamique). fr / en / es / de.
- Spécialités 1re-Tle : SES, HGGSP, HLP, NSI. fr / en / es.
Nouveaux fichiers : js/mat-cours-lycee-lettres.js, js/mat-cours-lycee-sciences.js, js/mat-cours-specialites.js (chargés avant themes.js, ajoutés au service worker).
Nouveau test « v6.27 » : présence par classe, 3 pièges, juge, traductions en/es.
Vérification : npm run verifier → 177 réussi(s), 0 échoué(s).
```

---

## Version 6.26

```text
Ami des mots — v6.26 : SVT et physique-chimie du collège, un cours de l'année par classe

- SVT : 6e (sciences), 5e, 4e, 3e — 12 questions chacun.
- Physique-chimie : 5e, 4e, 3e — 12 questions chacun.
Traduits en anglais, espagnol et allemand, et rangés dans les chapitres « Par thème » de chaque matière
(cellule et génétique, corps humain, Terre, électricité, mouvement, énergie, ondes…).

Avec la v6.25, chaque classe du collège a désormais un cours de l'année en français, histoire, géographie,
EMC, SVT et physique-chimie, en plus des maths complètes.

Tests : npm run verifier → 176 réussis, 0 échoué.
```

---

## Version 6.25

```text
Ami des mots — v6.25 : cours de l'année en français, histoire, géographie et EMC (collège)

Nouveaux chapitres « Cours de l'année », au niveau de la classe, traduits (anglais, espagnol ; allemand pour l'histoire-géo-EMC) :
- Français : 6e, 5e (programme 2026), 4e, 3e — 15 questions chacun (grammaire, orthographe, conjugaison, lexique, œuvres).
- Histoire : 6e, 5e, 4e, 3e — 12 questions chacun (de la Préhistoire à la Ve République).
- Géographie : 6e, 5e, 4e, 3e — 12 questions chacun.
- EMC : cycle 3 (6e-5e) et cycle 4 (4e-3e) — 12 questions chacun.
Les questions d'histoire sont aussi rangées dans les chapitres « Par thème » (une période ou une guerre = un chapitre),
la géographie et l'EMC dans leurs thèmes.

Tests : npm run verifier → 176 réussis, 0 échoué.
```

---

## Version 6.24

```text
Ami des mots — v6.24 : maths complètes de la 6e à la terminale

Nouveaux chapitres (tous traduits en anglais, espagnol, allemand, italien, portugais) :
- 6e (26 chapitres) : rang des chiffres dans les grands nombres, droite graduée (fractions et décimaux), calculer avec les
  décimaux (× et ÷ par 10, 100, 1 000), division euclidienne, longueur du cercle, axes de symétrie, solides (faces, arêtes, sommets).
- 4e (18 chapitres) : diviser des relatifs, puissances de 10, quatrième proportionnelle, moyenne pondérée, probabilités avec deux dés,
  réciproque de Pythagore, cosinus, volumes de la pyramide et du cône.
- 3e (17 chapitres) : fractions irréductibles, calcul en notation scientifique, inéquations, fonctions affines (antécédent,
  coefficient), agrandissement et réduction (k² et k³), sphère et boule.
- Terminale (18 chapitres) : équations avec exp et ln, croissances comparées, convexité, théorème des valeurs intermédiaires,
  dérivées de sinus et cosinus, primitives de eˣ et 1/x, loi binomiale (espérance, variance), représentation paramétrique d'une droite.

Avec la v6.23 (5e, seconde, première) : 160 chapitres de maths en tout.
Correctif : plus jamais de décimales à rallonge (ex. 58,666666667) dans les mauvaises réponses proposées.

Tests : npm run verifier → 176 réussis, 0 échoué.
```

---

## Version 6.23

```text
Ami des mots — v6.23 : programmes de maths 2026 de 5e, seconde et première au complet

Maths 5e (nouveau programme de cycle 4, BO n° 10 du 5 mars 2026) : 37 chapitres (27 nouveaux)
- Calcul : enchaîner des opérations, distributivité, division par un décimal
- Nombres : nombres premiers, décomposition en facteurs premiers, relatifs (comparer, opposé), droite graduée, carrés et cubes
- Fractions : comparer, additionner et soustraire
- Algèbre : développer/factoriser k(a + b), tester une égalité, équations x + b = c et ax = c, contre-exemple, suites de motifs
- Fonctions (« en fonction de »), ratio, fréquences, probabilités (équiprobabilité)
- Grandeurs : unités de volume, aire du disque, volumes (pavé, prisme, cylindre)
- Géométrie : angles et parallélisme, triangles, parallélogrammes, symétrie centrale
- Pensée informatique : boucles et conditions

Maths seconde (BO n° 14 du 2 avril 2026) : 25 chapitres (18 nouveaux)
ensembles de nombres, valeur absolue, encadrement de racines, quotient nul, tableaux de signes, fonctions de référence,
déterminant et colinéarité, norme, équation cartésienne, coefficient multiplicateur, taux d'évolution, proportion de proportion,
quartiles et étendue, fréquences conditionnelles, tests de dépistage (sensibilité, spécificité), probabilités conditionnelles,
ensembles et logique (réciproque, contraposée), Python (for, range, while, fonctions).

Maths première spécialité (BO n° 14 du 2 avril 2026) : 19 chapitres (12 nouveaux)
discriminant, forme canonique, signe du trinôme, récurrence, sommes de termes, tangente, dérivée d'un produit,
variations, trigonométrie (cercle, radians, valeurs remarquables), produit scalaire avec angle, équation de cercle, espérance.

Chaque question est fabriquée et corrigée par le calcul ; chaque mauvaise réponse est une erreur classique avec son
explication et sa vanne de Prof Pi (doux, taquin, cash, trash). Tout est traduit en anglais, espagnol, allemand, italien, portugais.
Les programmes Python s'affichent ligne par ligne, avec l'indentation.

Tests : npm run verifier → 176 réussis, 0 échoué (nouveau test v6.23 : chapitres, corrections recalculées, traductions).
```

---

## Version 6.22

```text
Ami des mots — version 6.22

Accueil repensé (l'appli n'est plus seulement un jeu de vocabulaire) :
- « Je parle / J'apprends » remplacés par « 🌐 Ma langue » et « 📚 Mon programme »
  (France 6e → bac ou Angleterre Year 6 → A level), directement sur l'accueil.
- La langue étrangère apprise se choisit maintenant dans la porte « 🗣️ Langues »
  (anciennement « Mots & anglais »), qui affiche la langue choisie.
- Nouvelle phrase d'accroche : « Toutes les matières, de la 6e au bac, avec un
  hibou qui te vanne » (6 langues).

Retours d'un testeur :
- « Le ton de Prof Pi, c'est quoi ? » : une phrase explique maintenant les tons
  sous les boutons (maths et matières), en 6 langues.
- Le professeur IA (anglais ET maths) a sa propre porte sur l'accueil ; on ne le
  trouvait qu'en ouvrant « Mots & anglais ».

Plus de questions dans les cours :
- Nouveau chapitre « Cours de 3e : la Première Guerre mondiale, une guerre
  totale » (15 questions, FR/EN/ES/DE), rangé aussi dans le thème 14-18, qui
  passe de 3 à 18 questions.

Vérification : npm run verifier → 175 tests réussis, 0 échec ; captures dans Chrome
sans erreur (accueil, histoire 3e avec « Par thème », porte Langues).
```

---

## Version 6.21

```text
Ami des mots — version 6.21

Programme français suivi en allemand, premières matières complètes :
- Histoire-géo & EMC : les 16 chapitres (128 questions, dont le cours de 3e
  sur la Seconde Guerre mondiale) et les 13 chapitres « Nach Themen ».
- SVT : 9 chapitres (62 questions) et les 6 thèmes.
- Physique-chimie : 8 chapitres (38 questions, les calculs l'étaient déjà)
  et les 7 thèmes.
- Plus aucun badge 🇫🇷 sur ces trois matières en allemand. Guillemets
  allemands „ “, virgule décimale, noms allemands (Code civil, Vichy… expliqués).

Nouveaux fichiers : js/mat-trad-de-histoire.js, js/mat-trad-de-sciences.js.
Vérification : npm run verifier → 175 tests réussis, 0 échec.
```

---

## Version 6.20

```text
Ami des mots — version 6.20

Programme français suivi en espagnol : c'est complet.
- Matière « Français » pour un hispanophone : les 9 chapitres (90 questions).
  Les phrases, mots et titres étudiés restent en français ; consignes, vannes
  et explications sont en espagnol.
- Conjugaison générée en espagnol : formes françaises vérifiées, temps nommés
  en espagnol avec leur nom français (imperfecto (imparfait)…).
- En anglais comme en espagnol, seules restent en français la matière
  « Anglais » (l'anglais appris par un élève français) et, en espagnol,
  la matière « Espagnol » (l'espagnol appris par un élève français), comme prévu.

Nouveau fichier : js/mat-trad-es-francais.js. Tests complétés.
Vérification : npm run verifier → 175 tests réussis, 0 échec.
```

---

## Version 6.19

```text
Ami des mots — version 6.19

Chaque sujet à sa place :
- Histoire-géo & EMC : nouvelle rubrique « Par thème », en tête de la matière.
  Une guerre = un chapitre : Première Guerre mondiale, Seconde Guerre mondiale
  (toutes les questions réunies : xxe, cours de 3e, chapitre 1939-1945),
  guerre froide et décolonisation. Et aussi : Antiquité, Moyen Âge,
  Renaissance-Lumières, Révolution et Empire, XIXe siècle, entre-deux-guerres,
  France depuis 1945, Europe-ONU-mondialisation, géographie, EMC.
- SVT (6 thèmes) et physique-chimie (7 thèmes) : les questions des chapitres
  de révision sont aussi rangées par sujet (cellule et ADN, immunité, corps
  humain, Terre ; matière, chimie, pH, électricité, mouvement, énergie, ondes).
- Rien n'est supprimé : les questions restent aussi dans leur chapitre d'origine,
  et l'entraînement mélangé ne les compte pas deux fois. Les doublons sont écartés.
- Les thèmes sont traduits automatiquement en anglais et en espagnol.

Espagnol : la matière Allemand (37 questions) est expliquée en espagnol.

Nouveaux fichiers : js/themes.js, js/mat-trad-es-allemand.js. Nouveau test v6.19.
Vérification : npm run verifier → 175 tests réussis, 0 échec.
```

---

## Version 6.18

```text
Ami des mots — version 6.18

Programme français suivi en espagnol, suite :
- Objectif NASA : les 12 chapitres en espagnol (67 questions) et les calculs
  (fusées, orbites, communications, unités, vie à bord) fabriqués directement
  en espagnol, avec la virgule décimale.
- Spécialités du bac : SES, HGGSP, HLP et NSI en espagnol (46 questions).
- Plus aucun badge 🇫🇷 sur ces matières en espagnol.

Nouveaux fichiers : js/mat-trad-es-nasa.js, js/mat-trad-es-specialites.js ;
js/nasa.js : calculs en français, anglais et espagnol.
Test : chapitres espagnols complets et calculs NASA en espagnol vérifiés (aucun mot français, vannes validées).
Vérification : npm run verifier → 174 tests réussis, 0 échec.
```

---

## Version 6.17

```text
Ami des mots — version 6.17

Programme français suivi en espagnol, matières « après le bac » :
- Droit : 19 chapitres, 92 questions. Les institutions françaises gardent leur
  nom (Cour de cassation, Conseil d'État, prud'hommes…), expliqué en espagnol.
- Médecine : 14 chapitres, 66 questions, plus le calcul du débit cardiaque en espagnol.
- Astrophysique : 10 chapitres, 52 questions, plus les 6 calculs d'astrophysicien
  fabriqués directement en espagnol (virgule décimale).
- Plus aucun badge 🇫🇷 sur ces trois matières en espagnol.

Nouveau fichier : js/mat-trad-es-sup.js ; js/mat-sup.js : calculs en fr, en, es.
Vérification : npm run verifier → 174 tests réussis, 0 échec.
```

---

## Version 6.16

```text
Ami des mots — version 6.16

Programme français suivi en espagnol :
- SVT : 9 chapitres (62 questions) ; physique-chimie : 8 chapitres (38 questions,
  plus les calculs déjà fabriqués en espagnol) ; philosophie : 2 chapitres de
  révision et les 17 notions (88 questions). Plus aucun badge 🇫🇷 sur ces trois
  matières en espagnol.
- Typographie espagnole (¿ ?, « », virgule décimale), titres d'œuvres sous leur
  nom espagnol (Discurso del método, El contrato social…).

Nouveau fichier : js/mat-trad-es-sciences.js. Test v6.12-v6.13 complété pour l'espagnol.
Vérification : npm run verifier → 174 tests réussis, 0 échec.
```

---

## Version 6.15

```text
Ami des mots — version 6.15

Matière « Français » (programme français) pour un anglophone :
- Les 9 chapitres : homophones (37), accord du participe passé, nature et
  fonction des mots, vocabulaire, figures de style, auteurs et mouvements,
  œuvres et épreuve du bac (90 questions).
- Les phrases, mots et titres étudiés restent en français ; consignes, vannes
  et explications sont en anglais (« Conjugate… », « In “Le chat dort”, what is “dort”? »).
- La conjugaison générée parle aussi anglais : formes françaises vérifiées,
  temps nommés en anglais avec leur nom français (the imperfect (imparfait)…),
  mêmes erreurs typiques expliquées en anglais.

Côté anglais, seule la matière « Anglais » (l'anglais appris par un élève
français) reste volontairement en français.
Test v6.7 : pour la matière « Français », aucun mot français hors des citations.
Vérification : npm run verifier → 174 tests réussis, 0 échec.
```

---

## Version 6.14

```text
Ami des mots — version 6.14

Programme français suivi en anglais, suite :
- Objectif NASA : les 12 chapitres en anglais (67 questions et les 5 familles
  de calculs : fusées, orbites, communications, unités, vie à bord).
  Les chapitres identiques à « Road to NASA » reprennent ses questions ; les
  chapitres propres au parcours français (parcours depuis la France, anglais de
  mission, géopolitique de l'espace) sont traduits à part.
- Espagnol (LVB) : 7 chapitres, 38 questions ; Allemand (LVB) : 6 chapitres,
  37 questions. Les réponses restent en espagnol ou en allemand ; consignes,
  vannes et explications sont en anglais (faux amis adaptés : embarazada,
  constipado, bekommen, Gymnasium).

Nouveaux fichiers : js/mat-trad-en-nasa.js, js/mat-trad-en-langues.js.
Il ne reste en français, côté anglais, que les matières « Français » et « Anglais ».
Vérification : npm run verifier → 174 tests réussis, 0 échec.
```

---

## Version 6.13

```text
Ami des mots — version 6.13

Matières « après le bac » entièrement traduites en anglais :
- Droit : 19 chapitres, 92 questions (institutions, introduction au droit,
  constitutionnel, administratif, libertés, finances publiques, droit européen
  et international, personnes et famille, obligations, biens, pénal, affaires,
  travail, organisation de la justice…). Les institutions françaises gardent
  leur nom (Cour de cassation, Conseil d'État…), expliqué en anglais.
- Médecine : 14 chapitres, 66 questions, plus le calcul du débit cardiaque.
- Astrophysique : 10 chapitres, 52 questions, plus les 6 calculs
  d'astrophysicien (lumière, années-lumière, Wien, Kepler, Hubble, parallaxe),
  fabriqués directement en anglais avec le point décimal.
- Plus aucun badge 🇫🇷 sur ces trois matières en anglais ; en français, rien ne change.

Nouveau fichier : js/mat-trad-en-sup.js. Test v6.12-v6.13 étendu.
Vérification : npm run verifier → 174 tests réussis, 0 échec.
```

---

## Version 6.12

```text
Ami des mots — version 6.12

Traductions des matières (programme français suivi dans une autre langue) :
- Anglais : SVT (9 chapitres), physique-chimie (8 chapitres) et philosophie
  (2 chapitres de révision + les 17 notions) entièrement traduites.
  Plus aucun badge 🇫🇷 sur ces trois matières en anglais.
- Calculs de physique (vitesse, poids, énergie, masse volumique, loi d'Ohm,
  puissance) fabriqués directement en anglais, espagnol, allemand, italien et
  portugais, avec virgule ou point décimal selon la langue.
- Allemand, italien, portugais : socle commun (phrases douces, cash, bravo,
  noms de la physique-chimie) pour que ces calculs restent 100 % dans la langue.
- Moteur des matières : un chapitre traduit ne mélange jamais une question
  française avec des questions traduites ; un chapitre non traduit reste
  entièrement en français avec le badge 🇫🇷.

Nouveaux fichiers : js/mat-trad-en-sciences.js, js/mat-trad-communs.js.
Nouveau test v6.12 (traductions anglaises complètes, calculs dans les 5 langues,
aucun mot français, vannes validées par le juge).

Vérification : npm run verifier → 174 tests réussis, 0 échec.
```

---

## Version 6.11

```text
Ami des mots — version 6.11

Nouveau chapitre d'histoire, tiré du cours de 3e de l'élève :
« Cours de 3e : la Seconde Guerre mondiale, une guerre d'anéantissement »
- 18 questions (niveaux 3e et 1re), en français, anglais et espagnol.
- Contenus : Axe et Alliés, les deux phases et le tournant de 1942-1943
  (Stalingrad, Midway), juin 1940, juin 1941, Katyn, Nankin, génocide des
  Tsiganes, guerre idéologique, projet Manhattan, V1/V2, Victory Program,
  Hollywood, travail forcé, bilan humain (60 à 80 millions de morts),
  pays et régions les plus touchés.
- Vannes relues pour passer le juge (pas de plages d'années, pas de
  vocabulaire violent dans les pièges).

Vérification : npm run verifier → 173 tests réussis, 0 échec.
```

---

## Version 6.10

```text
Ami des mots — version 6.10 : matières du programme français en anglais (1er lot)

- 🇬🇧 Interface en anglais + programme français : traduits en anglais, avec vannes, explications, noms de chapitres :
  - Histoire-géographie & EMC (15 chapitres, 92 questions, Seconde Guerre mondiale comprise) ;
  - HGGSP (dont « Puissance, frontières, ONU »), SES, HLP, NSI (spécialités de 1re et Tle, 46 questions).
- 🔤 Sécurité langues : après une restauration de sauvegarde, « Je parle » et « J'apprends » ne peuvent plus être
  la même langue.
- 🦉 Prof Pi garde son « Bravo » même quand une punchline de réponse éclair s'affiche.

Reste à traduire : SVT, physique-chimie, philosophie, droit, médecine, astrophysique, NASA, français (consignes) en
anglais ; puis tout en allemand, italien, portugais ; et l'espagnol pour tout sauf l'histoire.
```

---

## Version 6.9

```text
Ami des mots — version 6.9 : punchlines arrogantes sur les bonnes réponses, nouvelles vannes et blagues

- 😎 Bonne réponse : des punchlines bien arrogantes (« Une performance aussi insolente devrait être taxée. »).
  - Réponse éclair (moins de 3 secondes) : série spéciale (« Le chrono vient de déposer sa démission. »).
  - Mot difficile trouvé (mot long) : série spéciale (« CE MOT ?! Même les profs ont dû vérifier ! »).
  - Dans les jeux de mots, de temps en temps : « Le dictionnaire demande ton autographe. »
  - Séries : « {k} d’affilée ! Tu comptes laisser quelque chose aux autres ? »
- 🐢 Réponse lente (plus de 25 secondes) : « On attend la réponse ou on commande une pizza ? »
- 💥 Mauvaise réponse : 19 nouvelles expressions sur la RÉPONSE (« Erreur 404 : bonne réponse introuvable. »).
- 🥊 Battles : nouvelles provocations avant chaque tour et nouvelles fins de match (gagnant et dernier).
- 😂 Blagues de Plumo : 13 nouvelles devinettes et jeux de mots, 4 nouvelles chutes absurdes.
- Tri selon la règle du jeu : on chambre la réponse, la situation ou Plumo, jamais la personne. Les phrases qui
  insultaient le joueur (« deux neurones », « la bêtise comme sport », « criminel », « massacre »…) ont été écartées
  ou réécrites. Le ton « Tout doux » ne reçoit aucune de ces vannes. Toutes passent le juge.
```

---

## Version 6.8

```text
Ami des mots — version 6.8 : Droit, Médecine, Astrophysique et Philosophie complétés

- ⚖️ Droit (licence) : 16 nouveaux chapitres, 76 questions : introduction au droit, histoire du droit, méthodologie
  (cas pratique, fiche d'arrêt, dissertation), droit constitutionnel, droit administratif, libertés fondamentales,
  finances publiques, droit de l'Union européenne et CEDH, droit international public, droit des personnes et de la
  famille, contrats et responsabilité, droit des biens, droit pénal et procédure pénale, droit des affaires,
  droit du travail, organisation de la justice et métiers. Nouveau « Partiel blanc de droit ».
- 🩺 Médecine (PASS / LAS) : 10 nouveaux chapitres, 48 questions : biochimie, biologie cellulaire, histologie et
  embryologie, génétique, biophysique et imagerie, pharmacologie, santé publique et biostatistiques, sémiologie,
  premiers secours, éthique et droit de la santé. Nouveau « Concours blanc PASS / LAS ».
- 🔭 Astrophysique : 9 nouveaux chapitres, 41 questions : système solaire, lumière et spectroscopie, gravitation et
  lois de Kepler, vie des étoiles, galaxies et matière noire, cosmologie, exoplanètes, télescopes et missions,
  trous noirs et ondes gravitationnelles. Nouveau « Partiel blanc d'astrophysique ».
- 🤔 Philosophie (Tle) : les 17 notions du programme, chacune son chapitre (68 questions avec auteurs et œuvres) :
  l'art, le bonheur, la conscience, le devoir, l'État, l'inconscient, la justice, le langage, la liberté, la nature,
  la raison, la religion, la science, la technique, le temps, le travail, la vérité.
- Toutes les vannes passent le juge ; les nouveaux chapitres sont marqués 🇫🇷 dans les autres langues tant qu'ils ne
  sont pas traduits.
```

---

## Version 6.7

```text
Ami des mots — version 6.7 : programme du pays et langue de l'appli séparés, début de la traduction des matières

- 📚 Réglages : nouveau choix « Programme scolaire suivi » (🇫🇷 France ou 🏴 Angleterre), indépendant de la langue de
  l'appli, dans les 6 langues. Un Anglais peut suivre le programme français, un Français le programme anglais, etc.
- 🌍 Matières du programme français : système de traduction (js/mat-trad-xx.js), même ordre que la banque française.
  Une série traduite ne mélange jamais de questions françaises ; les vannes françaises ne s'ajoutent pas.
  Noms de la matière, des domaines et des chapitres traduits ; bravo de Plumo dans la langue.
- 🇪🇸 Premier lot : toute l'Histoire-géographie & EMC en espagnol (15 chapitres, 92 questions, y compris
  la Seconde Guerre mondiale).
- 🏷️ Pas de mélange caché : un chapitre pas encore traduit est marqué 🇫🇷 ; dans le programme anglais, une ligne
  indique clairement que le contenu est encore en anglais quand l'appli est dans une autre langue.
- ✅ Nouveau test : pour chaque langue traduite, même nombre de questions et de pièges que le français, aucun mot
  français, toutes les vannes validées par le juge, et les séries sortent bien dans la langue.

Reste à faire (prochaines versions) : les autres matières et langues (SVT, physique-chimie, philo, SES, HGGSP, HLP, NSI,
médecine, droit, astro, NASA en es/de/it/pt/en ; histoire en de/it/pt/en) ; les références officielles affichées en
haut des matières ; la traduction du programme anglais vers le français et les autres langues ; puis tout le
programme 2026 de A à Z (maths lycée, maths 5e, français, histoire-géo-EMC, sciences, spécialités).
```

---

## Version 6.6

```text
Ami des mots — version 6.6 : maths et sciences traduites dans toutes les langues en ligne, GEOPS, Seconde Guerre mondiale

- 🌍 Coin maths de Prof Pi et labo des sciences entièrement traduits dans les 5 langues proposées dans l'appli :
  anglais, espagnol, allemand, italien, portugais (js/maths-xx.js, js/sciences-xx.js).
  - Maths : énoncés, réponses, règles, les 118 erreurs classiques avec leurs vannes, la montée en pression,
    niveaux, domaines, 73 chapitres, examens blancs.
  - Sciences : 41 questions, 82 vannes, explications, thèmes, punchlines « cash » et « bravo » propres à chaque langue
    (exemples adaptés : Alexander Gerst en allemand, Samantha Cristoforetti en italien, Tim Peake en anglais).
  - Écriture : point décimal en anglais, virgule ailleurs ; « ¿ » en espagnol ; heures en 16:47 ; guillemets „ “ en allemand.
  - Les vannes françaises (trash talk, bande de Plumo) ne s'affichent plus sur une question traduite.
- 🐛 Corrigé au passage (aussi en français) : « 110°° », « 17,5 € € », « 12 cm³ cubes » dans certaines vannes ;
  suite géométrique annoncée avec une « différence » au lieu d'une « raison » en anglais ; le « bravo » de Prof Pi
  remplacé par « Yes! » en interface non française.
- 🪨 GEOPS (Géosciences Paris-Saclay, UMR 8148, CNRS / Université Paris-Saclay) : nouveau chapitre dans
  « Objectif NASA » et « Road to NASA » : les 4 thèmes du labo (Bassins & Ressources, Évolution de la Terre et des
  Planètes, Paléoclimats & Dynamique sédimentaire, Zone critique), les formations (licence Sciences de la Terre,
  double diplôme Géosciences-Physique, master Sciences de la Terre et des Planètes, Environnement), géologie de Mars,
  de la Lune et de la Terre (15 questions en français, 15 en anglais).
- 🏛️ Histoire : nouveau chapitre « La Seconde Guerre mondiale (1939-1945) » (3e, 1re, Tle), 16 questions : début et
  fin, appel du 18 juin, Vichy et collaboration, Jean Moulin, Shoah, Vél d'Hiv, Auschwitz-Birkenau, Stalingrad,
  Pearl Harbor, Débarquement, Libération de Paris, Hiroshima et Nagasaki, guerre d'anéantissement, Nuremberg.
  Sur la Shoah et les crimes nazis : aucune blague, une correction simple.
- ✅ Test : dans chacune des 5 langues, écrans, 7 niveaux × 3 tons de maths et les 41 questions de sciences générés sans
  un mot de français, et toutes les vannes passent le juge.

Pas fait : les langues cachées pour l'instant (arabe, turc, polonais, ukrainien, japonais) ; les matières du programme
français (histoire, SVT…) restent en français dans les autres langues d'interface.
```

---

## Version 6.5

```text
Ami des mots — version 6.5 : le coin maths et le labo des sciences entièrement en anglais quand l'appli est en anglais

- 🔢 Coin maths de Prof Pi (6e → Terminale) : avec l'interface en anglais, TOUT passe en anglais.
  - Énoncés, réponses, mauvaises réponses, règles : 199 morceaux de phrases traduits (226 emplacements) (js/maths-en.js).
  - Les 118 erreurs classiques : explication + vannes taquines + vannes cash, réécrites en anglais
    (toutes passent le juge, elles visent l'erreur, jamais l'élève).
  - Niveaux (6e = Year 7…), domaines, 73 chapitres et examens blancs (Mock brevet, Mock bac…) traduits.
  - Typographie anglaise : 12.5 au lieu de 12,5 ; 1,200 au lieu de 1 200 ; €12.50 ; 16:47 au lieu de 16 h 47 ;
    intervalles [2, 5) au lieu de [2 ; 5[ ; pas d'espace avant ? ! : %.
  - La montée en pression (même erreur refaite) a sa version anglaise ; les listes de vannes françaises
    (trash talk, expressions imagées, bande de Plumo) ne s'affichent plus sur une question de maths en anglais.
  - Défi de maths entre potes : les questions suivent la langue de l'interface.
  - En français, rien ne change (même graine = mêmes questions).
- 🚀 Labo des sciences : les 41 questions (planètes, fusées, corps humain, médecine), leurs 82 vannes, les explications,
  les thèmes et les punchlines « cash » traduits (js/sciences-en.js). Exemple adapté : Thomas Pesquet → Tim Peake.
- 🌍 Traductions d'écrans : les guillemets français « » dans 17 textes anglais remplacés par “ ”.
- ✅ Nouveau test : avec l'interface en anglais, 7 niveaux × 3 tons × 25 questions générés sans un mot de français ;
  écran du coin maths, question, retour et examen blanc vérifiés ; les 41 questions de sciences dans les 3 tons aussi.
  Parcours automatique des écrans principaux en anglais : plus aucun écran avec du français (hors « mot du jour », qui est
  le mot français à apprendre).

Pas encore fait : si on choisit le programme FRANÇAIS en interface anglaise, ses matières (histoire, SVT, physique…) et
ses épreuves restent en français (le programme anglais, lui, est en anglais). En espagnol, allemand, italien et portugais,
les écrans sont traduits mais les exercices de maths et de sciences restent en français.
```

---

## Version 6.4

```text
Ami des mots — version 6.4 : Objectif NASA, anglais « Sup », et la bande de Plumo une seule fois

- 🚀 Nouvelle matière « Objectif NASA » (programme français, 2nde → Sup) et « Road to NASA » (programme anglais, Year 10 → University) :
  parcours et diplômes (conditions NASA 2026 : citoyenneté américaine, master STEM, 3 ans d'expérience ; stages OSTEM/Pathways
  réservés aux Américains ; voie européenne : ESA Graduate Trainee, CNES, industrie), métiers, et tous les exercices :
  fusées (Tsiolkovski, poussée/poids), orbites (vitesse, période, libération, gravité en altitude), communications (délais radio,
  antennes), unités (lbf, mph, °F — l'erreur de Mars Climate Orbiter), vie à bord (oxygène, eau recyclée), missions (Apollo, ISS,
  Artemis II d'avril 2026, Mars, Webb), anglais de mission, code et logiciels de vol, géopolitique de l'espace.
  Calculs générés et vérifiés par les tests. Examen blanc « Road to NASA » au niveau University.
- 🇬🇧 Anglais (programme français) : niveau « Sup » — certifications (TOEIC, IELTS, Cambridge, CLES), anglais universitaire,
  anglais scientifique (et de la NASA), anglais professionnel, grammaire et expressions C1, test de niveau C1.
- 📞 La bande de potes de Plumo ne débarque plus qu'une fois par série (fini le rappel à 8, 12… bonnes réponses).
171 tests.
```

---

## Version 6.3

```text
Ami des mots — version 6.3 : toutes les matières du français, côté anglais, et les études pour la NASA

Programme anglais (England) :
- 🇪🇸 Spanish et 🇩🇪 German : KS3, nouveau GCSE (premières épreuves 2026 : dictée, lecture à voix haute) et A level.
- 🤔 Philosophy, 🗳️ Politics, 👥 Sociology (A level), à côté d'Economics et Psychology.
- Nouveau niveau « University » (après le A level) : 🩺 Medicine (anatomie, éthique, NHS, UCAT 2025+ sans Abstract
  Reasoning), ⚖️ Law (système juridique anglais, contrat, responsabilité, pénal, LNAT : 42 QCM + essai), 🔭 Astrophysics.
- Examens blancs : GCSE Spanish/German, A level Philosophy/Politics/Sociology, entrée à l'université (UCAT, LNAT).
- 🚀 « Careers in space: NASA & ESA » : conditions NASA (citoyenneté américaine, master STEM, 3 ans d'expérience),
  la voie européenne (ESA), les A levels et diplômes qui mènent au spatial ; liens officiels NASA et ESA.
Programme français :
- 🚀 Astrophysique : nouveau chapitre « Travailler à la NASA, à l'ESA ou au CNES » (1re, Tle, Sup).
Plus de 1 500 questions anglaises ; 169 tests.
```

---

## Version 6.2

```text
Ami des mots — version 6.2 : le vrai programme anglais et les vrais SATs

- ✅ Vrais sujets SATs 2025 et 2026 (Standards and Testing Agency, Open Government Licence v3.0) :
  calcul (36 questions, 40 points, réponses officielles vérifiées par le calcul), grammaire et ponctuation,
  dictée (20 mots lus à voix haute). Jouables en examen blanc, score estimé avec les seuils officiels 2025 et 2026.
  Raisonnement (schémas) et lecture (textes d'auteurs, hors licence) : sujets jumeaux.
- GCSE et A level : les sujets appartiennent à AQA, Pearson et OCR (copie interdite) → sujets jumeaux + liens officiels.
- 📜 Programme officiel point par point dans chaque matière (National Curriculum 2014, contenus GCSE et A level) :
  29 chapitres ajoutés (dont l'Holocauste, obligatoire en KS3, traité sans blague), chaque partie couverte,
  au moins 8 questions par chapitre. ~1 300 questions au total.
- Mention de licence OGL dans le jeu et dans la page légale.
```

---

## Version 6.1

```text
Ami des mots — version 6.1 : le programme anglais (England)

Comme le programme français, mais pour l'Angleterre, tout en anglais (Plumo vanne en anglais) :
- 📚 Matières → « 🏴 England curriculum » (on revient avec « 🇫🇷 Programme français »).
- 📖 Revise : Year 6 → Year 13 (KS2, KS3, GCSE, A level), 12 matières : Maths (questions générées), English, Biology,
  Chemistry, Physics, History, Geography, Citizenship & RE, Computer Science, French (nouveau GCSE 2026),
  Economics et Psychology (A level). Chapitres par domaine, étoiles, entraînement mélangé, quiz d'examen avec grade estimé.
- 📝 Mocks : KS2 SATs (GPS, Reading, Maths : mêmes papers, durées et points que 2026, scaled score estimé avec les
  seuils 2026 publiés), GCSE (Maths Foundation/Higher, English Language/Literature, Combined Science, History,
  Geography, Computer Science, French), A level (Maths, Sciences, English, Economics/Psychology/CS). Grades estimés.
- ✖️ Multiplication tables check (Year 4) : 25 questions, 6 secondes chacune, réponse tapée.
- 🗂️ Past papers 2026 : un sujet jumeau pour chaque vraie session 2026 + lien vers le vrai sujet (gov.uk, AQA, Pearson).
- 🏛️ Official : programme national (2014, toujours en vigueur), rapport de 2025 (nouveau programme en septembre 2028),
  annales officielles.
- ⏱️ Veille de contrôle (« Night before the test ») et carnet d'erreurs marchent aussi avec le programme anglais.
- English Language : après la lecture, la partie écriture renvoie vers « ✍️ Correction par Plumo ».

Technique : js/gb-*.js (moteur, contenus, examens) + js/mod-angleterre.js (écrans). ~1 000 questions (479 écrites + générateurs).
Toutes les vannes passent le juge de Plumo. Tests : 166 (dont 6 pour l'Angleterre) + test navigateur test-angleterre.js.
```

---

## Version 6.0

```text
Ami des mots — version 6.0

Nouveautés
- 🏆 Ligue de la semaine entre potes : chaque bonne réponse = 1 point, classement remis à zéro le lundi, lien d'invitation.
- 🏅 Saisons : 150 bonnes réponses dans le mois = un badge et une tenue exclusive pour Plumo (bonnet, fleur, casquette, chapeau de sorcière).
- ⏱️ Veille de contrôle : 15 minutes chrono sur un chapitre, les erreurs du carnet en premier, note sur 20.
- 🎙️ Oral noté en anglais : 5 phrases, Plumo dit si on te comprend ; seulement si un parent l'autorise (Espace parents).
- 👩‍🏫 Défi de classe : le prof crée un défi (code + clé), toute la classe a la même série, le prof voit scores et moyenne.
- 🤝 Parrainage : un mois offert quand une famille invitée prend Plus ; entonnoir de Plus suivi dans l'admin.
- 🦉 Plumo réexplique autrement après 3 erreurs sur la même notion (IA ; sans serveur : la règle et les bonnes réponses).
- ✍️ Correction par Plumo : texte en anglais ou paragraphe de dissertation, noté, avec points forts, conseils et version corrigée.
- 🎁 Admin : offrir Plus à qui tu veux (1 à 12 mois ou à vie) et le retirer.
- Ami des mots est séparé de ReParole : sons dans audio/ (outils/copier-sons.js), contact réglable (outils/configurer.js --contact).

Technique
- Les nouveautés sont dans des modules (js/mod-*.js) branchés sur jeu.js (actions, cartes, accessoires, crochets) :
  jeu.js n'a pas été découpé entièrement, mais il ne grossit plus.
- Serveur : ligue.php, classe.php, parrainage.php, explique.php, correction.php ; tables dans schema.sql.
- Tests : 160 (dont 10 pour la v6.0) ; parcours serveur vérifiés de bout en bout (SQLite + faux Stripe/Claude).

À faire sur le serveur après la mise à jour : exécuter les nouvelles tables de serveur-php/schema.sql (CREATE TABLE IF NOT EXISTS).
```

---

## Version 5.99.3

```text
Ami des mots 5.99.3

🌍 Écrans traduits en anglais, espagnol, allemand, italien et portugais (js/textes-ecrans.js, ≈600 textes) :
  accueil, portes, coin anglais, pièges, situations, dictée, battles (potes, famille, rap, Clash libre, défis, salon),
  maths, matières, brevet & bac blancs, annales, sciences, maison, réglages, espace parents, bilan.
  Le contenu scolaire français (questions, programmes officiels, sujets) reste en français ; les vannes suivent
  le réglage « Langue des blagues » (français ou anglais).
🦉 Le hibou s'appelle aussi Plumo en allemand, polonais, ukrainien, japonais et arabe (il restait « Ami »).
🎒 Arabe retiré des listes « Je parle » / « J'apprends » pour l'instant (gardé dans les données).
Vérifié : 150 tests, dont un balayage des écrans en espagnol et en allemand (plus de phrases françaises hors contenu
  scolaire) et le contrôle des balises HTML de chaque traduction. À faire relire par des locuteurs natifs.
```

---

## Version 5.99.2

```text
Ami des mots 5.99.2

🎒 Langues de l'école seulement dans les listes de l'accueil :
  - « Je parle » : français, anglais, espagnol, allemand, italien, portugais, arabe.
  - « J'apprends » : anglais, espagnol, allemand, italien, portugais, arabe (+ français pour les élèves qui parlent
    une autre langue). On n'apprend jamais la langue qu'on parle.
  - Turc, polonais, ukrainien, japonais et les autres restent dans les données (rien n'est supprimé) ; un joueur qui
    les avait déjà choisis les garde.
Vérifié : 149 tests ; les jeux de mots se lancent dans chaque langue scolaire (français → espagnol, allemand, italien,
  portugais, arabe ; espagnol → anglais ; arabe → français).
```

---

## Version 5.99.1

```text
Ami des mots 5.99.1

Retiré : la mention « dans 16 langues » (description du site, « À propos » dans les 11 langues de l'interface,
manifeste de l'appli, README, message des phrases relues). Les langues elles-mêmes sont toutes conservées.
Le manifeste dit maintenant « Plumo le hibou » (il restait « Ami le hibou »).
```

---

## Version 5.99

```text
Ami des mots 5.99.0

🪶 Plumes magiques (crédits d'IA), éteintes tant que tu ne les allumes pas dans le coin admin.
  - Une vanne écrite par l'IA = 1 plume (le tri d'une vanne du Clash libre aussi). Si l'IA ne livre pas, la plume est rendue.
  - Quota mensuel inclus dans Plus (réglable), puis le solde acheté. Sans plumes : Plumo garde ses vannes, rien n'est bloqué.
  - Packs (petit / moyen / grand) : Stripe sur le site (reconnu par le prix price_… — un pack n'ouvre jamais Plus « à vie »),
    produits consommables Google Play / App Store vérifiés auprès des stores. Chaque achat crédité une seule fois ;
    un remboursement Stripe retire le pack.
  - Solde gardé sur le serveur (plumes.php), retrait atomique ; achat derrière une question pour adultes ; textes en 11 langues.
  - Admin : réglages des plumes dans l'offre (signée), suivi du mois, « offrir des plumes » à un code.
  - CGV : section plumes. docs/ADMIN.md : comment entrer dans l'admin et mettre les plumes en route.
Vérifié : 148 tests ; essai réel PHP + SQLite avec faux Stripe / Google / Apple / IA : achat Stripe (rejoué : 1 seul crédit),
  pack ≠ « à vie », quota Plus, plumes rendues, Google (valide, rejoué, faux), Apple, remboursement, 6 appels simultanés,
  plumes éteintes = comportement d'avant ; enregistrement des réglages dans l'admin (valeurs pirates écartées).
À la mise en ligne : relancer schema.sql (tables ami_credits, ami_credits_mouvements).
```

---

## Version 5.98

```text
Ami des mots 5.98.0

🤖 Chaque vanne écrite par l'IA est marquée « 🤖 » : le joueur sait quand il lit une IA (obligatoire pour un produit
  utilisé par des mineurs selon les règles d'Anthropic). Page de confidentialité mise à jour.
🎯 Carnet d'erreurs : les questions de matières ratées sont gardées (80 au plus, sur l'appareil). Carte « Mes erreurs (N) »
  dans Matières : 20 questions au hasard pour réviser avant un contrôle ; une bonne réponse retire la question du carnet.
🔠 Taille du texte réglable (A, A+, A++) dans les réglages, en 11 langues.
🎩 Chapeau et 👑 couronne redessinés en relief (dégradés, reflets, pierres).
Vérifié : 147 tests ; accessibilité 10/10.
```

---

## Version 5.97

```text
Ami des mots 5.97.0

🚀 Mise en ligne automatique chez OVH (.github/workflows/ovh.yml) : à chaque fusion sur main, tests puis envoi
  du jeu et du serveur en SFTP dans www/. Ne fait rien tant que les secrets OVH ne sont pas réglés. N'envoie jamais
  config-ami.php ni les clés ; s'arrête s'il trouve un secret ; n'efface rien chez OVH ; vérifie l'empreinte du
  serveur ; contrôle à la fin que le site répond et que serveur/lib.php est interdit.
🔧 Corrigé : le serveur cherchait config-ami.php dans www/ au lieu d'un dossier au-dessus (comme le dit la doc).
🔒 .htaccess : HTTPS obligatoire ; fichiers de réglages et clés jamais lisibles depuis le web.
📋 docs/MISE-EN-LIGNE-OVH.md (liste à cocher, de la commande au site en ligne) et docs/IA.md (ce que fait l'IA).
Vérifié : 146 tests.
```

---

## Version 5.96

```text
Ami des mots 5.96.0

🦉 Plumo ne saute plus quand la souris passe dessus. Cause : avec les graphismes « ultra », l'effet de survol
  des boutons remplaçait le centrage de Plumo ; il partait sur le côté, la souris ne le touchait plus, il revenait,
  et ainsi de suite. Survol : maintenant un simple halo doré, sans mouvement.
👓 Nouvelles lunettes dessinées sur l'image 3D : un verre centré sur chaque œil, inclinées comme la tête,
  l'œil droit plus petit (vu de trois quarts), reflets dans les verres.
🧣 Écharpe redessinée autour du cou (dégradé, pan qui tombe, franges) ; ombre douce sous tous les accessoires.
Vérifié : 145 tests ; survol testé dans un navigateur avec les graphismes « ultra » (Plumo immobile).
```

---

## Version 5.95

```text
Ami des mots 5.95.0

🌍 Traductions : écran Plus (formules, restaurer, code cadeau, messages d'achat), liens légaux et bilan des parents
  dans les 11 langues de l'interface (js/textes-plus.js, à faire relire par des locuteurs natifs).
  Clash libre : en français pour l'interface française, en anglais pour toutes les autres (la ligne 🇫🇷 des vannes
  n'apparaît qu'en interface française).

♿ Accessibilité : audit axe-core (WCAG 2.1 A et AA) sur 9 écrans + la page légale (outils/tests-navigateur/
  test-accessibilite.js). Seul défaut grave trouvé et corrigé : contraste des listes déroulantes dans les réglages.

📈 Fréquentation anonyme : serveur-php/visite.php (+ table ami_visites). Au plus une « ouverture » et une « partie »
  par jour et par appareil ; ni cookie, ni identifiant, ni IP gardée ; « Ne pas me suivre » respecté.
  Tableau des 30 derniers jours dans le compte admin (📈). Page de confidentialité mise à jour.

⏰ Rappels pour revenir jouer (appli Android / iPhone) : réglage « Rappel » (heure au choix), désactivé par défaut,
  permission demandée seulement à l'activation ; alerte « série en danger » à 20 h si on n'a pas joué.
  Notifications locales, sans serveur (@capacitor/local-notifications ajouté à la fabrication Android).
  Sur l'accueil (site et appli) : bandeau « 🔥 Ta série de N jours est en danger ».
  Les questions des matières comptent maintenant aussi pour la série de jours.

📚 Contenu : spécialités du lycée SES, HGGSP, HLP, NSI (1re et Tle, bacs blancs de connaissances, générateur
  binaire ↔ décimal en NSI) ; renfort philo (6 questions), droit (4), médecine (4).

🧪 Solidité : test « scènes absurdes » rendu reproductible ; contrôles de cohérence (chaque script de la page existe,
  est en cache hors ligne et est testé ; chaque bouton data-a a sa réponse dans le jeu).

Vérifié : 144 tests ; tests navigateur (accessibilité 10/10, maths-sciences, quêtes, coin anglais, hors ligne) ;
essai réel PHP de visite.php (comptage, refus des valeurs inconnues, limite 429, affichage admin).
À la mise en ligne : relancer schema.sql (table ami_visites).
```

---

## Version 5.94

```text
Ami des mots 5.94.0

💳 Tous les moyens de payer Plus (réglés dans le compte admin, voir docs/PAIEMENT.md)
- Formules : mensuel, annuel, famille, à vie (paiement unique). Prix, lien Stripe, texte d'essai gratuit et « proposée
  dans les stores » pour chacune. Écran Plus : une carte par formule.
- Site : Stripe (abonnements + paiement unique « à vie » ; codes promo Stripe ; portail de résiliation).
  Webhook : paiement unique → Plus à vie ; remboursement → accès coupé.
- Codes cadeaux : créés par lots dans le compte admin (nombre, durée, nom du lot), CADEAU-XXXX-XXXX, à usage unique,
  cumulables, gardés seulement en empreinte ; saisis dans « ✨ Plus » → « J'ai un code cadeau » (serveur : cadeau.php).
- Appli Android / iPhone : Google Play Billing et achat intégré Apple (module cordova-plugin-purchase, ajouté à la
  fabrication Android). Pas de lien Stripe dans l'appli des stores. Chaque achat est VÉRIFIÉ par le serveur
  (magasin.php) directement chez Google (compte de service) ou Apple (App Store Server API) ; « Restaurer mes achats » ;
  abonnement renouvelé repris automatiquement.
- Toujours : Plus seulement par certificat signé par le serveur ; aucun secret dans le jeu.
- Nouvelles tables : ami_cadeaux, ami_magasin (schema.sql). Nouveaux réglages : config.exemple.php.
- Pages légales : formules, à vie, essai, codes cadeaux, paiement dans les stores.

😈 La bande vanne Plumo version CASH (18 répliques) ; version douce gardée pour le ton « Tout doux ».

Vérifié : 138 tests (dont achat Google simulé, code cadeau, formules) ; essai réel PHP : achats Google (abonnement,
à vie, faux jeton refusé), Apple (valide, achat d'une autre appli refusé), restauration sur un nouveau code,
codes cadeaux (créés dans l'admin, déjà utilisé, prolongation, compte à vie), Stripe « à vie » + remboursement,
webhook mal signé refusé.
Contient aussi les v5.84 à v5.93.
```

---

## Version 5.93

```text
Ami des mots 5.93.0

🦉 Plumo plus beau et plus calme
- Toujours le Plumo en 3D (img/ami-3d-560.webp), même avec les accessoires du vestiaire, posés par-dessus l'image.
- Il respire doucement au lieu de flotter et de sauter ; fête et surprise en un seul petit mouvement.
- La bande (Pico, Zaza, Rocket) est dessinée (plus d'émojis) et rit doucement. Le jeu affiche automatiquement des images 3D
  dans le style de Plumo dès qu'elles sont déposées dans img/bande/ (voir docs/PERSONNAGES.md, descriptions prêtes).

🔒 Pages légales (legal.html, liens sur l'accueil et l'espace parents, dispo hors ligne)
- Mentions légales, confidentialité (mineurs, voix jamais envoyée, tableau de ce qui part au serveur), conditions d'utilisation
  (règles des vannes, 3018), conditions de vente de Plus. Champs à compléter surlignés ; à faire relire par un juriste.

👪 Bilan de la semaine (espace parents)
- Comparaison avec la semaine d'avant, dernières notes (évaluations, brevet et bacs blancs), conseil de Plumo sur la matière
  à retravailler, bouton « Partager le bilan » (partage du téléphone ou copie).

⚡ Chargement
- Image de Plumo : 375 Ko → 77 Ko. Scripts chargés sans bloquer l'affichage (defer).
- Premier chargement en 4G moyenne : environ 20 s → 10 s sans compression ; .htaccess pour OVH (compression : 1,5 Mo de scripts → ~500 Ko, cache).

🇪🇸🇩🇪 Espagnol et allemand (LVB) de la 5e au bac
- 54 questions, une évaluation par niveau (A1 en 5e, A2 en 3e, B1 en Tle), vannes validées par le juge.

📋 Pour la suite
- docs/RELECTURE-PROFS.md (message prêt, quoi vérifier) ; les listes à relire contiennent désormais TOUTES les questions écrites.
- docs/TEST-ADOS.md (déroulé de 20 min, questions, grille).
- docs/STORES.md (fiche Play Store, formulaires, point bloquant du paiement) + 5 captures dans docs/stores/captures/.

Corrigé : « Ami des Mots » (M majuscule) était devenu « Plumo des Mots » sur quelques pages.
Vérifié : 136 tests ; navigateur : maths-sciences 7/7, quêtes 9/9, coin anglais 7/7, hors ligne OK.
Contient aussi les v5.84 à v5.92.
```

---

## Version 5.92

```text
Ami des mots 5.92.0

🦉 Le hibou s'appelle maintenant PLUMO (l'appli reste « Ami des mots »)
- Renommé partout : écrans, vannes, bande de potes (« Plumo, tu nous as appelés pour ça ? »), bêtisier, boutique,
  coins de l'admin, serveur (consignes de l'IA), guides et tests — 988 remplacements.
- Français : « d'Ami » → « de Plumo », « qu'Ami » → « que Plumo ». Turc décliné : « Plumo'nun », « Plumo'yu ».
- « Hooty » écarté : c'est le hibou d'une série Disney (The Owl House).
- Test navigateur du coin anglais rendu fiable (la réplique de battle peut venir des clashs).
Vérifié : 134 tests ; suites navigateur maths-sciences 7/7, quêtes 9/9, coin anglais 7/7, hors ligne OK.
Contient aussi les v5.84 à v5.91.
```

---

## Version 5.91

```text
Ami des mots 5.91.0

📞 « J'appelle mes potes ! » (toutes les matières, maths, épreuves)
- 3 bonnes réponses d'affilée : « Wwwwaaaaa, t'es un ouf toi !! La prochaine bonne réponse, j'appelle mes potes… 📞 »
  (version douce en « Tout doux » : il appelle ses amis pour applaudir).
- La 4e : la bande d'Ami débarque (2 ou 3 personnages, bulles qui arrivent une à une) et vanne… Ami, pas le joueur :
  🦔 Pico le hérisson, 🐸 Zaza la grenouille, 🦊 Rocket le renard (4 répliques chacun). Ami prend un air surpris.
- Se répète toutes les 4 bonnes réponses (annonce à 7, bande à 8…).
- Erreur juste après l'annonce : « 😮‍💨 Ouf ! J'ai raccroché, mes potes ne viendront pas cette fois. »
- Animation coupée si l'appareil demande moins de mouvement. Toutes les répliques passent le juge.
Vérifié : 134 tests (dont 4 bonnes réponses réelles d'affilée puis l'erreur après l'annonce), captures sur téléphone.
Contient aussi les v5.84 à v5.90.
```

---

## Version 5.90

```text
Ami des mots 5.90.0

😏 Des vannes aussi quand la réponse est BONNE (toutes les matières, maths, épreuves, anglais)
- Tout doux : compliments rigolos (« Même la cloche de la récré veut ton autographe ») ;
  taquin : « Juste. Bon, je vérifie quand même que tu n'as pas regardé sur le voisin… 👀 » ;
  cash : « Wesh, t'es un ouf : bonne réponse ! Bon, calme-toi, c'en est qu'une. 🔥 » ; trash talk : inchangé.
- Séries : « 3 bonnes d'affilée ! Ami appelle les renforts. 🚨 ». Jeux en anglais : vannes en anglais (« No cap, that was clean »).
- Boutons 😂 / 🙄 aussi sur ces vannes (l'IA apprend ce qui fait rire).

📚 Renfort des matières (nouveau fichier js/mat-renfort.js, ~150 questions)
- Histoire-géo-EMC : repères de la 6e à la Tle (Néolithique, Rome, Hégire, 1492, 1789, 1848, 1918, 1940, 1958, 1989, 1929, plan Marshall, traité de Rome…).
- SVT : 6e (besoins des plantes, cellule, classification), 5e-4e (effort, digestion, séismes, puberté, microbiote), 2nde, 1re, Tle (méiose, évolution, climat, synapse, glycémie).
- Physique-chimie : 6e (états de la matière, mélanges, circuits, énergies), 1re (moles, énergies, ondes, Lewis, lentilles), Tle (Newton, pH, radioactivité, condensateur, gaz parfaits, Kepler).
- Français de 1re : œuvres, mouvements, épreuve du bac de français.
- Nouvelle matière 🤔 Philosophie (Tle) : auteurs, notions, méthode, bac blanc.
- Une évaluation sur 20 à chaque niveau où la matière existe.
- Sujets graves (guerres) : la vanne vise la confusion de date, jamais l'événement.
Vérifié : 133 tests ; toutes les vannes passent le juge.
Contient aussi les v5.84 à v5.89.
```

---

## Version 5.89

```text
Ami des mots 5.89.0

🇬🇧 Anglais du programme, de la 6e au bac (Matières → Anglais (6e → bac))
- 36 chapitres, 110 questions écrites à la main + un générateur de verbes irréguliers (30 verbes, prétérit et participe passé).
  Chaque mauvaise réponse a sa vanne (sur la réponse, jamais l'élève) et chaque question son explication.
- Progression calée sur les niveaux européens (CECRL) : 6e A1 (be, have got, présent simple, there is, can, possessifs, heures, jours…),
  5e (be + -ing, prétérit, comparatifs, much/many), 4e A2 (irréguliers, present perfect for/since, will/going to, modaux),
  3e A2→B1 (passif, conditionnel, discours indirect, relatives, faux amis), 2nde B1 (have been + -ing, déduction, wish, phrasal verbs,
  mots de liaison, axes de 2nde), 1re-Tle B2 (If… had…, have something done, V-ing ou to, pièges de traduction, inversion,
  It's time / I'd rather, insistance, axes du cycle terminal, compréhension de l'écrit, méthode du bac).
- Une évaluation sur 20 par niveau (20 questions) : fin de 6e, 5e, 4e ; fin de 3e « A2, socle du brevet » (le brevet n'a pas
  d'épreuve écrite d'anglais) ; fin de 2nde B1 ; bac blanc de 1re ; bac blanc LVA de Tle (B2, logique de l'attestation :
  au bac, l'anglais compte en contrôle continu, avec une attestation par compétence).
- Battle entre potes : nouveau mode « 🎓 Anglais du programme » (questions du niveau choisi), avec les vannes.
- Toutes les vannes passent le juge d'Ami (test automatique). « sing / sang » remplacé par « ring / rang » (le juge lit « sang » en français).
Vérifié : 131 tests, captures sur téléphone.
Contient aussi les v5.84 à v5.88.
```

---

## Version 5.88

```text
Ami des mots 5.88.0

🗯️ Clash libre : +65 vannes (sélection de David), en anglais ET en français — 124 vannes en tout
- Nouvelles catégories : 🧠 Réparties du tac au tac, 🌀 Absurde, 📐 Matières (maths, français, philo, langues, histoire-géo,
  HGGSP, physique-chimie, SVT, NSI, SI, arts, SES), 📝 Contrôles, bac & Parcoursup, 🏫 Vie de classe.
- Triées comme le ferait l'IA du jeu : on garde ce qui vise la copie, les révisions, le code, les excuses ;
  reformulé ce qui visait la personne (« ton cerveau », « ton QI », « t'es inutile » → « ta réponse », « ta copie », « tes excuses ») ;
  écartées : famille (« ton père / ta mère »), bégaiement, accent et « pays d'origine », vêtements « moches », QI, conscience morale,
  « l'évolution a fait marche arrière », cimetière, minute de silence, frontières coloniales.
- Les marques remplacées quand ce n'est pas utile (Siri → l'assistant vocal, Ikea → la notice).
- Toutes passent le juge d'Ami (test automatique).
Contient aussi les v5.84 à v5.87.
```

---

## Version 5.87

```text
Ami des mots 5.87.0

⭐ Ajouter ses vannes au paquet du Clash libre — l'IA trie
- Clash libre → « ➕ Ajouter des vannes au paquet » : la vanne en français (+ l'anglais si on sait).
  Après une vanne écrite en jeu : « ➕ Garder cette vanne dans le paquet ».
- Tri en deux temps :
  1. le juge d'Ami (règles, tout de suite, même hors ligne) : gros mots, insultes, physique, famille, origine, religion, argent, violence, infos perso ;
  2. l'IA du serveur (serveur-php/vanne-juge.php) : refuse ce que les règles ne voient pas (moquerie déguisée, harcèlement,
     sous-entendu, verlan, personne réelle visée…), « dans le doute, refuse », et corrige l'anglais s'il est faux.
     Elle garde les vannes qui piquent fort tant qu'elles visent ce que la personne FAIT.
- Serveur muet : la vanne est « en attente » et ne sort pas en jeu ; elle repasse devant l'IA à la prochaine ouverture du clash.
  Sans serveur configuré : le juge d'Ami seul.
- Les vannes ⭐ sortent dans les cartes comme une catégorie. « 🚫 Là, c'est trop méchant » sur une vanne ⭐ la retire du paquet.
- Liste des vannes du paquet avec leur état (🤖✅ IA / ✅ juge d'Ami / ⏳ attend l'IA) et bouton 🗑️. 100 vannes au plus, gardées sur l'appareil.
- Seul le texte de la vanne part au serveur (ni prénom, ni code). Limites : 20 par minute, 60 par jour par appareil (vanne_juge_par_jour).

Vérifié : 130 tests ; essai réel de vanne-juge.php avec une fausse IA (acceptée + anglais corrigé, refusée, GET refusé, prénom non transmis).
Contient aussi les v5.84 à v5.86.
```

---

## Version 5.86

```text
Ami des mots 5.86.0

🗯️ Clash libre : on se vanne, tout simplement (coin Battle de vannes, première carte)
- Deux joueurs, un téléphone, chacun son tour : 3, 5 ou 8 vannes chacun.
- 3 cartes à chaque tour (catégories différentes) : « Wesh gros (ça pique) », Skill issue (le jeu), Aura & NPC,
  Devoirs & école, Téléphone & réseaux, La vie de tous les jours, Ripostes — 59 vannes, toutes en anglais ET en français.
- « ✍️ J'écris la mienne » : vanne libre (140 caractères), passée au juge d'Ami.
- Celui qui reçoit réagit : 😂 Wesh, il m'a eu (+3 d'aura), 🔥 T'es un ouf, quelle punchline (+5), 🙄 Bof, gros (0),
  🚫 Là, c'est trop méchant (−2 et carton jaune).
- Fin : gagnant, titres (Apprenti vanneur → Aura infinie), et la liste de l'anglais appris pendant le clash. Revanche avec les mêmes noms.
- Règle d'or : on vise ce que fait l'autre, jamais qui il est. Refusé : physique, famille, origine, religion, argent,
  insultes, gros mots, violence, infos personnelles.
- Juge d'Ami : « wesh gros », « …, gros » (on interpelle un pote) ne sont plus pris pour une moquerie ; « t'es gros » reste refusé.
- docs/a-relire : les vannes du Clash libre sont ajoutées aux listes à faire relire.

Vérifié : 129 tests (dont une partie complète), captures sur téléphone.
Contient aussi la v5.85 (compte admin, offre signée) et la v5.84 (voie pro).
```

---

## Version 5.85

```text
Ami des mots 5.85.0

🔐 Compte admin du serveur : régler le payant EN DIRECT
- https://ton-domaine.fr/serveur/admin/ (mot de passe haché dans config-ami.php, hors www ; session, jeton anti-falsification,
  limite d'essais) : nouvelle section « 💰 Offre et paiement ».
- On y règle : payant activé ou non, prix affiché, joueurs gratuits (1 à 6), lien de paiement Stripe, portail client Stripe,
  coins réservés à Plus (21), thèmes gratuits (8), jeux gratuits (19). « Enregistrer et publier » : en ligne à la prochaine ouverture.
- serveur-php/offre.php : donne l'offre au jeu, SIGNÉE avec la clé privée du serveur. Le jeu la vérifie (CLE_PUBLIQUE) et
  ne l'applique que si la signature est bonne ; copie signée gardée pour le hors-ligne (une copie trafiquée est ignorée).
- L'offre ne dit que ce qui est payant : elle n'ouvre jamais Plus (Plus = certificat d'abonnement signé, inchangé).
- Le serveur n'accepte que des valeurs connues : serveur-php/admin/catalogue.json, refait depuis le jeu (outils/construire-catalogue.js,
  lancé par npm run verifier). Liens acceptés : uniquement https://buy.stripe.com/… et https://billing.stripe.com/…
- Quand le payant s'allume, l'abonnement de chaque joueur est revérifié tout de suite.
- admin.html (sans serveur) et js/offre.js restent possibles.

Vérifié : 128 tests ; essai réel PHP (SQLite) : mauvais mot de passe refusé, envoi sans jeton refusé (403), coin inventé et lien
non Stripe rejetés, signature PHP acceptée par le jeu, Plus jamais ouvert par l'offre.
Contient aussi la v5.84 (voie professionnelle, vannes) — voir VERSION-5.84.txt.
```

---

## Version 5.84

```text
Ami des mots 5.84.0

🔧 Voie professionnelle
- Bac pro blanc (épreuves générales) : français, histoire-géo-EMC, maths et physique-chimie, PSE (secours, risques professionnels, budget),
  économie-droit / économie-gestion (contrat de travail, prud'hommes, facture et TVA), langue vivante (anglais professionnel).
- CAP blanc (épreuves générales) : français et HG-EMC, maths et physique-chimie, PSE.
- Espace Officiel : pages du bac pro et du CAP, base nationale des sujets de l'enseignement professionnel.
- Les épreuves professionnelles (propres à chaque métier) ne sont pas couvertes : leurs sujets ne sont pas publics, sauf en CAP.

😂 Vannes : 124 vannes plates (« Non. ») remplacées par de vraies vannes ; un test vérifie qu'il n'en reste plus aucune.
Tests : 127 tests unitaires OK.
```

---

## Version 5.83

```text
Ami des mots 5.83.0

🏛️ Espace « Officiel » (nouvel onglet dans Matières)
- Liens directs vers tous les programmes officiels : cycle 3, cycle 4, lycée général et technologique, spécialités, maths, langues, SVT, séries technologiques.
- Liens directs vers toutes les annales officielles : brevet depuis 2018, bac général et technologique depuis 2021, tous les sujets 2026,
  définitions officielles des épreuves (brevet, bac général, bac technologique, Grand oral).

📜 Dans chaque matière : la référence du programme officiel du niveau (BO) et le lien éduscol.

🎤 Les oraux
- Oral du brevet (15 min, noté sur 20), oral de français (20 min), Grand oral (20 min) : déroulé, attendus et méthode, avec Ami qui vanne.
- Le brevet blanc inclut maintenant l'oral (coefficient 2), comme le vrai DNB ; le bac blanc de terminale inclut le Grand oral (coefficient 8 à partir de 2027).

Limites : l'appli ne peut pas noter une prise de parole ni recopier les sujets officiels (droits du ministère) : elle renvoie vers eux et propose des sujets jumeaux.
Tests : 126 tests unitaires OK ; captures Chrome (téléphone) sans erreur.
```

---

## Version 5.82

```text
Ami des mots 5.82.0

🎒 Toutes les spécialités du bac général
- Ajoutées : arts (histoire des arts, cinéma-audiovisuel, musique, théâtre, arts plastiques, danse), biologie-écologie, EPPCS (sport),
  LLCA latin et grec, LLCER espagnol, allemand, italien, portugais et anglais monde contemporain (les langues qui ont une épreuve écrite de spécialité).
- Elles rejoignent maths, physique-chimie, SVT, SES, HGGSP, HLP, NSI, SI, LLCER anglais : 24 épreuves de spécialité, toutes disponibles
  dans le bac blanc de terminale (2 spécialités au choix + philo).

🛠️ Bac technologique (7 séries)
- STMG (gestion : coût, TVA, marge, seuil de rentabilité ; droit et économie), STI2D, ST2S, STL (dilutions), STD2A, STHR (coût matière, ratio), S2TMD.
- Un bac techno blanc par série : spécialités coefficient 16 + philosophie.

🎓 Après le bac : Médecine, Droit, Astrophysique
- Nouvelles matières (niveau « Sup ») dans la porte Matières :
  médecine (anatomie, physiologie, essais cliniques, études de santé PASS/L.AS), droit (institutions, bases du droit, métiers),
  astrophysique (étoiles, galaxies, Univers + calculs : vitesse de la lumière, années-lumière, loi de Wien, 3e loi de Kepler, loi de Hubble, parallaxe).

😂 Vannes : une vanne trop courte (« Non. ») est maintenant toujours relevée par une expression imagée ou de la tchatche.

Limites : les parties créatives ou rédigées (dissertations, synthèses, pratique artistique ou sportive) restent sur papier ;
pas de LLCER en arabe, chinois, russe ou langues régionales tant qu'un locuteur ne peut pas relire.
Tests : 125 tests unitaires OK ; captures Chrome (téléphone) sans erreur.
```

---

## Version 5.81

```text
Ami des mots 5.81.0

😂 Expressions imagées : 36 de plus (66 au total)
- Après recherche des expressions françaises, belges et québécoises les plus connues :
  « ne pas être une lumière », « ne pas avoir inventé le fil à couper le beurre », « pédaler dans la choucroute », « sauter du coq à l'âne »,
  « se mettre le doigt dans l'œil », « raconter des salades », « en faire tout un fromage », « c'est la fin des haricots »,
  « parler à travers son chapeau » et « avoir de la broue dans le toupet » (Québec), « carabistouille » (Belgique), « partir à Pétaouchnok »…
- Toujours retournées sur la RÉPONSE ou sur Ami, jamais sur le joueur ; expressions grossières écartées. Tests : juge, pas de doublon, cible.
Tests : 123 tests unitaires OK.
```

---

## Version 5.80

```text
Ami des mots 5.80.0

😂 Expressions imagées
- 30 nouvelles vannes avec des expressions françaises détournées : « cette réponse n'a pas la lumière à tous les étages »,
  « elle pédale dans la semoule », « elle est complètement à l'ouest », « elle a une araignée au plafond », « elle cherche midi à quatorze heures »…
- Elles visent toujours la RÉPONSE (ou Ami lui-même, en autodérision), jamais le joueur : un test le vérifie.
- Où : en ton Trash talk (mélangées aux phrases de champion et à la tchatche), et de temps en temps en ton Taquin ou Cash
  dans les maths, les matières et les examens blancs.
- L'IA (quand le serveur sera en ligne) a aussi ce style dans sa boîte à outils.

Tests : 123 tests unitaires OK.
```

---

## Version 5.79

```text
Ami des mots 5.79.0

🎓 Bac de terminale : toutes les spécialités de la voie générale + philosophie
- 9 spécialités construites comme les sujets 2026 :
  maths (4 exercices : probabilités et loi binomiale, vrai/faux justifié, géométrie dans l'espace, fonction + intégrale),
  physique-chimie (diffraction, solaire, circuit RC, électrolyse, titrage), SVT (connaissances pour la synthèse + datation isotopique),
  SES (épreuve composée : connaissances, étude de document chiffrée, raisonnement), HGGSP, HLP, NSI (SQL, Python, réseaux RIP/OSPF, chiffrement, objets),
  sciences de l'ingénieur (catamaran électrique + sciences physiques), LLCER anglais (traduction, faux amis, méthode de synthèse).
- Philosophie : notions, auteurs, méthode ; sujets 2026 proposés sur papier.
- Bac blanc de terminale : l'élève choisit ses 2 spécialités, la philo s'ajoute ; coefficients officiels 16 + 16 + 8.
- Annales : 10 jumeaux de sujets de terminale 2026 avec le lien vers le PDF officiel.
- Les parties rédigées (dissertations, synthèses, essais) sont proposées à faire sur papier ; l'appli entraîne et note ce qui se corrige automatiquement.
- Les données « de dossier » (SES…) sont inventées pour l'entraînement et indiquées comme telles.
- Calculs vérifiés par les tests (loi binomiale, électrolyse, puissance…), toutes les vannes passent le juge.

À relire par un prof : docs/a-relire/epreuves.csv (contient maintenant les spécialités).
Pas encore couvert : arts, LLCA (latin, grec), biologie-écologie, EPPCS, autres langues en LLCER.
Tests : 122 tests unitaires OK ; captures Chrome (téléphone) sans erreur.
```

---

## Version 5.78

```text
Ami des mots 5.78.0

📝 Brevet & bac blancs construits comme les vrais sujets 2026
- Brevet blanc en 5 épreuves, avec les coefficients officiels du DNB 2026 : français (2), maths (2), histoire-géographie (1,5), EMC (0,5, note séparée), sciences (2).
  Une note sur 20 par épreuve, puis la moyenne et la mention.
- Maths du brevet : partie 1 « automatismes » (6 pts, QCM et réponses directes), puis exercices de résolution de problèmes (14 pts) :
  géométrie (Pythagore, trigonométrie, Thalès, homothétie), programme de calcul et Scratch, tarifs et tableur, fonctions, statistiques et écriture scientifique, programmation.
- Français du brevet : compréhension et grammaire sur un texte (50 pts), dictée (10 pts) ; la rédaction (40 pts) est proposée, à faire sur papier.
- Histoire-géo : documents de géographie, développement construit, repères ; EMC : situation pratique.
- Sciences : physique-chimie (10 pts) + SVT (10 pts), comme la session 2026.
- Bac : épreuve anticipée de maths de 1re (nouvelle en 2026), 8 automatismes en QCM (6 pts) + exercices (14 pts), versions avec et sans spécialité ;
  bac de français : œuvres au programme 2026-2027, méthode du commentaire et de la dissertation, question de grammaire de l'oral.
- Toutes les valeurs sont tirées au hasard : un nouveau sujet à chaque fois, avec des calculs justes (vérifiés par les tests).

🗂️ Annales 2026
- Nouvel onglet : pour 8 vrais sujets 2026 (brevet maths ×2, français, histoire-géo-EMC, sciences ; bac maths spé et sans spé, français),
  un sujet jumeau construit pareil, avec le lien vers le sujet officiel sur education.gouv.fr.
- Les textes et les nombres sont différents des sujets officiels : les sujets du ministère ne peuvent pas être repris dans une appli payante sans licence.

😂 Vannes
- L'IA s'adapte toute seule à la famille : elle reçoit les vannes notées 😂 (le style qui fait rire) et 🙄 (à éviter).
- Nouvelles techniques d'humour pour l'IA : stand-up, roast, règle de trois, pince-sans-rire, tchatche, chambrage de copains, conférence de presse et commentaire de combat.
  Ce sont des techniques : l'IA n'imite aucun humoriste ni aucun sportif réel et ne reprend aucun sketch.
- Trash talk : 16 nouvelles phrases « tchatche » (débit rapide, autodérision, jeux de mots).

Correction : l'énoncé de l'exercice s'affiche avant la question ; les longs titres ne débordent plus sur téléphone.
À relire par un prof : docs/a-relire/epreuves.csv.
Tests : 121 tests unitaires OK ; maths-sciences 7/7 et hors ligne OK dans Chrome.
```

---

## Version 5.77

```text
Ami des mots 5.77.0

🥊 Trash talk
- Nouveau ton « 🥊 Trash talk » (maths, français, histoire-géo, SVT, physique, brevet & bac blancs) : Ami se la raconte comme un champion de ring
  (pesée, face-à-face, conférence de presse, ceinture), chambre les mauvaises réponses et fait semblant de ne pas être impressionné par les bonnes.
- Séries : 3 bonnes réponses d'affilée → Ami panique ; 3 erreurs d'affilée → Ami relance pour le comeback.
- Battle entre potes : interrupteur « 🥊 Trash talk : ON/OFF » ; Ami chambre avant chaque tour (le score à battre) et à la fin.
- Règle : on chambre la réponse ou le score, jamais la personne. Perso inventé, aucun vrai combattant imité. Toutes les phrases passent le juge ;
  un test refuse les mots qui viseraient la personne. Ami ne répète pas ses phrases tant qu'il en a des neuves.

Corrections
- Le brevet/bac blanc (v5.76) avait une fonction du même nom que l'examen d'anglais : l'une écrasait l'autre. Renommée, et un test empêche que ça revienne.

Tests : 120 tests unitaires OK ; captures Chrome (téléphone) sans erreur.
```

---

## Version 5.76

```text
Ami des mots 5.76.0

Nouvelles matières du programme (6e → bac), avec vannes et explications :
- 📝 Français : conjugaison (tableaux vérifiés), homophones, accords, nature des mots, figures de style, vocabulaire, littérature.
- 🏛️ Histoire-géo & EMC : repères de l'Antiquité au XXe siècle, géographie, citoyenneté.
- 🧬 SVT : le vivant, le corps humain, la Terre, la génétique.
- ⚗️ Physique-chimie : matière, électricité (loi d'Ohm et puissance calculées), vitesse, poids, énergie, masse volumique.
- Accueil : la porte « Sciences » devient « 📚 Matières » (les sciences rigolotes sont dedans).
- Onglet « 📝 Brevet & bac blancs » : brevet blanc en 4 épreuves (français, maths, histoire-géo, sciences) avec une note /20 chacune et la moyenne + mention ; bac de français blanc (1re) ; maths 1re et terminale.
- Examen blanc par matière quand il existe pour le niveau (note /20 gardée).
- Battle entre potes : nouveau mode « 📚 Culture G ».
- Espace parents : le résumé de la semaine compte les nouvelles matières ; erreurs fréquentes lisibles.
- docs/a-relire/francais.csv, histoire.csv, svt.csv, physique.csv : à faire relire par un prof.

À savoir : le lycée est encore léger (français en terminale et physique-chimie en 1re/Tle arrivent plus tard).
Tests : 118 tests unitaires OK, maths-sciences 7/7 et hors ligne OK dans Chrome.
```

---

## Version 5.75

```text
AMI DES MOTS — VERSION 5.75
L'essentiel, mieux rangé

Accueil (ACCUEIL_SIMPLE:true dans js/config-site.js — false = ancien accueil)
- Défi du jour, Apprendre 5 mots, puis 4 grandes portes : 🇬🇧 Mots & anglais, 🔢 Maths, 🚀 Sciences, ⚔️ Battle.
  Derrière « Mots & anglais » : jouer, à revoir, atelier des phrases, coin anglais, professeur (et village /
  Mots City quand ils reviendront). « À revoir » reste sur l'accueil quand il y a des mots à revoir.
- Rangés pour l'instant : l'astuce d'Ami, Trophées, Vestiaire, Astuces. Restent : mot du jour, Mon carnet,
  Réglages, et un nouveau raccourci 👪 Parents.

Après une erreur, tout se voit
- La bulle de vanne n'apparaissait qu'une fois sur quatre (selon l'humeur d'Ami) et se cachait parfois sous l'écran
  ou sous « J'ai compris » : le plateau de jeu (#app, .partie) avait un contexte 3D qui capturait les éléments
  fixes. Corrigé : la bulle est au-dessus, puis une rangée « Je la garde · J'ai compris — continuer · Pas drôle ».

Maths : chapitres rangés en blocs par domaine (Analyse, Suites, Probabilités…) côte à côte.
Titres : l'émoji au début d'un titre en dégradé n'est plus un carré blanc.

Parents (👪, protégé par une multiplication)
- « Cette semaine » : jours de jeu, minutes, une barre par jour, réussite par matière (mots, anglais, maths,
  sciences), et les vannes notées 😂 / 🙄. Les vannes de maths, sciences et anglais ont maintenant 😂 / 🙄.

Chargement plus léger : la 3D (≈ 10 Mo : village, Mots City, three.js, modèles) n'est plus téléchargée d'avance ;
l'essentiel (≈ 6 Mo) reste disponible hors connexion.

Listes de travail (node outils/listes-a-relire.js)
- docs/a-relire/maths-6e … maths-Tle.csv et sciences.csv : à faire relire par un prof (colonnes OK / remarque).
- docs/a-enregistrer/phrases-en.csv : 360 phrases des jeux d'écoute, avec le nom du MP3 attendu. Une fois
  enregistrées : colonne « oui » puis node outils/marquer-enregistrees.js → le jeu joue le vrai enregistrement.
Tests : 117/117.
```

---

## Version 5.74

```text
AMI DES MOTS — VERSION 5.74
Exception : les jeux d'écoute restent

- Les jeux où il faut écouter reviennent, avec leur voix : Écoute, Écoute le mot, la dictée, Répète après Ami,
  le jeu des oreilles, les questions « qu'a dit Ami ? » des battles. Les boutons 🔊 🐢 🎤 reviennent partout,
  ainsi que le réglage « La voix d'Ami ».
- VOIX_COUPEES ne coupe plus que les commentaires d'Ami à voix haute : consignes lues, vannes, répliques
  automatiques, professeur hibou. Nouveau réglage JEUX_ECOUTE_CACHE:false (true pour cacher les jeux d'écoute).
- Toujours cachés : 👄 « Comment la bouche fait ce mot », Mots City, le village. Tests : 116/116.
```

---

## Version 5.73

```text
AMI DES MOTS — VERSION 5.73
On reste sur l'essentiel pour l'instant (réglages dans js/config-site.js, rien n'est supprimé)

- BOUCHE_CACHE:true — « Comment la bouche fait ce mot » (👄) n'apparaît plus nulle part.
- VOIX_COUPEES:true — aucune voix : ni enregistrements des mots, ni voix du téléphone (consignes, vannes,
  professeur). Les boutons 🔊 🐢 🎤 sont cachés ; les jeux qui demandent d'écouter (Écoute, Écoute le mot,
  dictée, Répète après Ami, Le jeu des oreilles, questions « qu'a dit Ami ? ») sont retirés des menus et des
  battles ; un ancien lien vers un jeu d'écoute ouvre un jeu d'images. Le prof hibou bouge toujours le bec,
  sa bulle affiche le texte ; le réglage « La voix d'Ami » est caché.
- MOTS_CITY_CACHE:true — Mots City n'est plus sur l'accueil ; mots-city.html ramène à l'accueil
  (mots-city.html?voir=1 pour le tester).
- Avec VILLAGE_CACHE (v5.72), tout revient en mettant false. Tests : 116/116.
```

---

## Version 5.72

```text
AMI DES MOTS — VERSION 5.72
Village caché pour l'instant

- Les boutons « Explorer le village » et « Jouer dans le village 3D » ne s'affichent plus sur l'accueil.
- Le jeu n'ouvre plus le village 3D tout seul au démarrage ; une ancienne adresse monde-3d.html ramène à l'accueil.
- Rien n'est supprimé : pour le remettre, passer VILLAGE_CACHE à false dans js/config-site.js
  (ou ouvrir monde-3d.html?voir=1 pour le tester sans le montrer aux joueurs).
- Mots City, maths, sciences, professeur et battles restent là. Tests : 115/115.
```

---

## Version 5.71

```text
AMI DES MOTS — VERSION 5.71
La nuit sur téléphone, le bandeau du village, et Prof Pi qui ironise

Village 3D
- Nuit en Ultra : l'écran devenait presque noir. L'étalonnage « cinéma » utilisait un contraste qui mettait
  à zéro toutes les couleurs sombres. Il est remplacé par un contraste qui multiplie (il ne soustrait plus),
  avec un léger relevé des ombres la nuit ; l'occlusion ambiante est adoucie la nuit.
- Le bandeau du haut floutait toute la scène derrière lui (bande floue sur téléphone) : seul chaque panneau
  floute maintenant ce qui est derrière lui.
- Téléphone : bandeau compact (titre court, mission plus petite), les boutons se rangent derrière ☰ ;
  l'aide « ZQSD / flèches » est cachée sur écran tactile.

Maths
- js/vannes-ironie.js : 2 vannes ironiques de plus pour 97 erreurs classiques (médiane, Pythagore, signes,
  pourcentages, dérivées…). Ex. : « Bravo, 10,6 : superbe moyenne ! Dommage, on avait demandé la médiane.
  C'est comme apporter des frites quand on a commandé une glace. 🍟 »
- Prof Pi sort d'abord les vannes qui piquent, puis les plus sages ; l'explication reste dessous.
- Tests : 114/114.
```

---

## Version 5.70

```text
AMI DES MOTS — VERSION 5.70
Le professeur hibou s'anime comme un dessin animé

- Ami le prof (professeur.html) est maintenant un dessin articulé (js/prof-anime.js) : corps, tête, ailes,
  aigrettes, paupières, pupilles, sourcils, bec.
- Au repos : il respire, cligne des yeux (parfois deux fois), suit la souris du regard, remue les aigrettes.
- Il parle : une bulle affiche la phrase et le bec bouge avec la voix (mot par mot). Bouton « 🦉 Ami m'explique »
  dans chaque leçon : il lit la leçon et l'exemple. Bouton 🔊 Voix / 🔇 Muet (gardé sur l'appareil).
- Réactions : il salue en arrivant ; aile au menton et « ? » quand tu réfléchis ; bonne réponse = saut avec
  écrasement, ailes qui battent, yeux rieurs, étoiles ; erreur = il secoue la tête, lève un sourcil et se tape
  le front de l'aile ; chatouilles quand on le touche.
- Un petit hibou identique suit la leçon dans le coin de l'écran quand le grand n'est plus visible.
- Respecte « moins d'animations » du système ; rien n'est envoyé. Tests : 113/113.
```

---

## Version 5.69

```text
AMI DES MOTS — VERSION 5.69
Battle entre potes : beaucoup plus de questions, beaucoup plus drôle

- Longueur au choix : ⚡ Courte (9 questions par joueur), 🔥 Normale (15), 🏃 Marathon (24) en mélange ;
  6 / 10 / 16 pour une seule matière.
- 50 nouveaux clashs d'Ami (js/clash-plus.js) : 80 en tout. Chaque mauvaise réplique contient une vraie erreur
  d'anglais (passé irrégulier, -s, a/an, its/their…) expliquée par une vanne.
- 30 nouveaux « vrai ou faux » surprenants et vrais (les pieuvres ont trois cœurs, la tour Eiffel grandit en été,
  certaines tortues respirent par les fesses…) : 50 en tout.
- Ami met la pression avant chaque question de maths (« Celle-là, Ami l'a ratée hier. Ne le dis à personne : »)
  et chambre les bonnes réponses (« Banger ! Ami écrit ton nom en lettres d'or. »).
- Tout passe le juge d'Ami : on clashe les réponses et Ami, jamais les joueurs. Tests : 112/112.
```

---

## Version 5.68

```text
AMI DES MOTS — VERSION 5.68
⚔️ Battle entre potes, directement sur l'accueil

- Nouveau bouton d'accueil « Battle entre potes — maths, anglais et vannes ».
- 2 à 4 joueurs sur le même téléphone, chacun son tour. Au choix : Le grand mélange (3 maths, 3 anglais,
  3 vannes, à tour de rôle), Maths (au niveau choisi, de la 6e à la terminale), Anglais (pièges, oreille,
  vrai ou faux), Vannes (Ami clashe : trouve la meilleure punchline anglaise).
- Entre deux joueurs, Ami commente la course (« Score à battre : 6/9. Ami a déjà sorti le pop-corn. »).
  Podium à la fin avec titres rigolos, et revanche avec de nouvelles questions. Les mauvaises réponses
  sont vannées comme d'habitude (vannes de l'IA si un serveur est branché).
- Le même écran regroupe les autres battles : défi par lien (anglais ou maths), salon en direct, contre Ami.
- Vannes : la remarque « même initiale » ou « ça rime » repasse avant la vanne sur les objets (plus rare, plus maligne).
- Tests : 111/111.
```

---

## Version 5.67

```text
AMI DES MOTS — VERSION 5.67
Graphismes ULTRA (réglage Auto / Normal / Ultra)

Réglage
- Réglages › 🎨 Graphismes : Auto (Ultra sur les appareils puissants, Normal ailleurs), Normal, Ultra. Gardé sur
  l'appareil, partagé par le jeu, le village 3D et Mots City (js/graphismes.js). Le rendu logiciel et les vieux
  processeurs graphiques restent en Normal. Si le système demande moins d'animations, les effets restent coupés.

Mondes 3D (village + Mots City), mode Ultra
- Occlusion ambiante GTAO : les coins, le dessous des objets et les pieds des personnages s'assombrissent.
- Rayons de soleil qui passent entre les arbres et les bâtiments (au lever, au coucher).
- Rendu « cinéma » : contraste, couleurs plus vives, lumières chaudes, ombres bleutées, vignette, grain fin,
  légère aberration d'objectif ; lueurs plus fortes ; anticrénelage SMAA ; ombres 4096 sur PC.
- Poussières dorées qui flottent dans la lumière (lucioles bleutées la nuit).
- Garde-fou : si ça rame, l'occlusion puis les rayons se retirent tout seuls (message dans le village).
- Mots City : trois niveaux (Rapide, Haute, Ultra) dans le téléphone.
- three.js r160 : GTAOPass, SMAAPass et leurs shaders ajoutés dans vendor/jsm (licence MIT) ; GTAOPass modifié
  pour ignorer étiquettes, sprites, vitres et ciel.

Écrans de jeu, mode Ultra (css/ultra.css, js/ultra-ecrans.js)
- Fond animé : nébuleuses qui dérivent, étoiles en parallaxe, étoiles filantes (canvas demi-résolution, 30 i/s,
  en pause quand l'onglet est caché).
- Bonne réponse : explosion de 90 étincelles avec gravité et double onde de choc ; erreur : secousse et éclair rouge.
- Images et cartes en relief qui s'inclinent sous la souris, avec reflet ; boutons à reflet qui balaie ;
  barres de progression qui chatoient ; titres en dégradé ; écrans qui entrent en cascade.

Correctif
- v5.66 : le bouton « Vannes inventées en direct par l'IA » des réglages ouvrait par erreur le générateur de vannes
  pour adultes (deux actions portaient le même nom). Renommé ; un test vérifie qu'aucune action n'est en double.

Tests : jeu 110/110 ; navigateur : maths-sciences 7, village 13, collisions 9, quêtes 9, sens city 5, voitures 8,
Mots City 43, coin anglais 7, accueil 3D, hors ligne : aucune erreur.
```

---

## Version 5.66

```text
AMI DES MOTS — VERSION 5.66
Les vannes sont écrites en direct par l'IA (avec la 5.65 : voix sans émojis, images à la bonne taille sur PC)

- Nouveau serveur-php/vannes-direct.php : dès qu'une question s'affiche (images, maths, sciences, anglais), le jeu
  demande à Claude une vanne neuve pour chaque mauvaise réponse possible. L'IA reçoit les 30 dernières vannes déjà
  dites (interdites) et un angle imposé tiré au hasard : elle ne se répète pas.
- Chaque vanne de l'IA passe le juge d'Ami et ne sert qu'une fois. Sans serveur, hors ligne ou si l'IA tarde,
  Ami reprend ses propres vannes (aucun blocage du jeu).
- Rien de personnel n'est envoyé : seulement la question, les réponses, le ton et les vannes déjà dites.
- Réglages : « Vannes inventées en direct par l'IA » (oui/non), visible quand un serveur est branché.
- Tests : jeu 109/109 (dont le parcours IA simulé), serveur PHP 36/36 (dont 3 pour les vannes directes).
```

---

## Version 5.65

```text
AMI DES MOTS — VERSION 5.65
- La voix ne lit plus les émojis (😂, 🔥, drapeaux…) ni les guillemets : elle dit seulement la phrase.
- PC : l'image d'une question tient dans l'écran (38 % de la hauteur au plus, 520 px de large) ; la carte
  « Découvrir » rapetisse aussi, les boutons restent visibles sans défiler.
- « Voir la bouche » : l'animation ne part plus avant le son. Les petits silences au début et à la fin des
  enregistrements sont retirés du calcul, la bouche bouge en même temps que la voix.
```

---

## Version 5.64

```text
AMI DES MOTS — VERSION 5.64
Ombres lisibles, voix moins robot, vannes qui parlent vraiment des objets

- Jeu « Ombres » : l'ancien filtre transformait les photos en bouillie noire. Chaque image a maintenant une vraie
  silhouette découpée à l'avance (img/ombres, 117 images, outils/fabriquer-ombres.py). Les 5 photos sans fond blanc
  (plage, piano, tableau, puzzle, fenêtre) passent en « lampe torche » : la scène sort de la nuit petit à petit.
- Voix : les voix du téléphone/PC sont classées (Natural/Online, Google, Premium d'abord ; Hortense, Zira, eSpeak
  en dernier). Nouveau réglage « La voix d'Ami » : choisir sa voix et l'essayer, avec l'astuce Edge/Chrome/Android.
- Vannes françaises : js/vannes-mots.js décrit les 122 objets (ce que c'est, ce qu'on en fait). Ami fabrique des
  vannes sur LES DEUX mots confondus : « Le soleil ?! Essaie de poser ta serviette sur le soleil, pour voir. 😂 ».
  4 niveaux, passées au juge, sans répétition. La lecture facile garde les vannes courtes.
```

---

## Version 5.63

```text
AMI DES MOTS — VERSION 5.63
Labo des sciences : des clashs vraiment cash, puis la bonne réponse

- Les 82 clashs du labo (planètes, fusées, corps humain, médecine) sont réécrits : d'abord la punchline, puis la
  bonne réponse en clair. Ex. « Thomas Pesquet ?! En 1969, il n'était même pas encore au programme : il est né en
  1978 ! C'est Neil Armstrong. » ; « 3 840 km ? À ce compte-là, on irait sur la Lune en car scolaire pendant les
  vacances. Il manque deux zéros : 384 000 km. »
- Les faits restent exacts (dates, chiffres) et chaque clash passe le juge d'Ami : il démonte la réponse, pas la personne.
```

---

## Version 5.62

```text
AMI DES MOTS — VERSION 5.62
Prof Pi ne répète jamais ses vannes, et il s'énerve quand on refait la même erreur

- Mémoire des vannes (par joueur, gardée sur l'appareil) : Prof Pi sort d'abord les vannes jamais dites pour cette
  erreur, puis les vannes générales, puis la FABRIQUE À VANNES : amorce + « Même … » + chute, plus de 70 000
  combinaisons (accordées au féminin et au masculin). Testé : 300 erreurs de suite, 300 vannes différentes.
  Ex. « Allô ? 5,23 ? Même la règle de 30 cm a demandé un remboursement. Réponse officielle : 5,5. »
- Même erreur refaite dans la série, en ton 🔥 Cash :
  2e fois : « Encore ?! Mais genre, tu fais exprès ou quoi !!!! 😤 » (ou une variante qui clashe fort) ;
  3e fois : « Sérieux, tu vas à l'école toi ??? 🏫 » (ou une variante) ;
  4e fois et plus : « Là, c'est plus une erreur, c'est une tradition. Prof Pi va l'encadrer. 🖼️ »
  En Taquin, ça reste joueur ; en Tout doux, c'est un encouragement.
- Labo des sciences (ton Cash) : la punchline ne se répète pas non plus.
- Toutes les vannes passent le juge d'Ami ; l'explication 💡 reste toujours affichée.

Tests : 107 + 22 réussis ; maths et sciences dans Chrome : OK.
```

---

## Version 5.61

```text
AMI DES MOTS — VERSION 5.61
Vannes plus drôles et plus cash

- 110 nouvelles vannes pour Prof Pi (maths), réparties sur les erreurs les plus fréquentes de la 6e à la Terminale,
  plus des vannes générales quand l'erreur n'est pas classée. Exemples :
  « Plus long ≠ plus grand. Sinon le mot « anticonstitutionnellement » serait milliardaire. »
  « Additionner les dénominateurs ? Avec ta méthode, deux moitiés de pizza font… moins d'une pizza. »
- Le ton « Sans pitié » s'appelle maintenant « 🔥 Cash (ados) ».
- Labo des sciences en ton Cash : le clash de chaque mauvaise réponse est suivi d'une punchline qui change.
- Règle inchangée et testée : on démonte la RÉPONSE, jamais la personne ni sa famille ; chaque vanne passe le juge d'Ami.

Tests : 105 + 22 réussis ; maths et sciences dans Chrome : OK.
```

---

## Version 5.60

```text
AMI DES MOTS — VERSION 5.60
Graphisme, voitures dans le bon sens, clashs plus forts, plein écran sur ordinateur

VOITURES
- Vérifié une par une (page de contrôle outils/tests-navigateur/garage.html) : chaque véhicule a son avant du côté
  où il roule. Les bus, le car scolaire et l'ambulance n'avaient pas de phares nommés : leur avant est maintenant
  donné par leur forme (AVANT_Q dans js/kit3d.js).
- Nouveau test test-sens-voitures.js : dans le village et dans Mots City, aucun véhicule ne roule en marche arrière
  (3 relevés par monde).
- Bus, car scolaire, ambulance, vélo, feux et cônes avaient perdu leurs couleurs (tout gris, vitres « en triangles ») :
  couleurs d'origine du pack rétablies et découpe des faces corrigée (outils/preparer-nature.mjs).

GRAPHISME
- Ciel en dégradé franc (bleu profond en haut, clair à l'horizon, halo du soleil, couchant et nuit) dans le village
  et Mots City, au lieu d'un ciel blanc délavé. La pluie garde son ciel gris.
- Village : la caméra se place directement derrière le joueur au départ (avant, elle partait de la fontaine) et suit
  à la même vitesse sur tous les ordinateurs.
- Portails du village : icônes au-dessus des noms, libellé « Le coin anglais » raccourci (plus de chevauchement).

ORDINATEUR
- Les écrans utilisent toute la largeur (jusqu'à ~1760 px) au lieu d'une colonne de 1000 px au milieu.
- Coin anglais, maths, sciences : cartes en grille large. Questions : grande question à gauche, grosses touches de
  réponse à droite, sur toute la hauteur. Accueil : grands boutons sur deux colonnes.
- Boutons de choix (ton de Prof Pi…) enfin lisibles. Rien ne change sur téléphone.

CLASHS
- 30 manches de battle au lieu de 9 (21 nouvelles, originales) : chaque mauvaise réplique cache une vraie erreur
  d'anglais que la vanne explique.
- Ami contre-attaque quand tu rates ta réplique (sur la réplique ratée, jamais sur toi).
- Le public : jauge d'énergie, ovations quand tu réussis du premier coup, séries (« Série de 3 : Ami est KO
  debout ! »), dernière manche en FINALE.

TESTS : 104 + 22 réussis ; navigateur : voitures (8), sens Mots City (5), village 5.42 (13), collisions (9),
quêtes (9), maths et sciences (7), Mots City, coin anglais, accueil 3D, hors ligne : OK.
```

---

## Version 5.59

```text
AMI DES MOTS — VERSION 5.59
Remise en ordre après la consolidation 5.58

- Mots City est de retour : dans la 5.58, mots-city.html avait été remplacé par une copie du village 3D
  (plus de conduite, de missions, de radio, d'étiquettes ni de véhicules Quaternius). Le vrai Mots City est restauré.
- Direction vérifiée dans un vrai Chrome : flèche droite = le héros (à pied ET en véhicule) tourne vers la droite de
  l'écran, gauche vers la gauche (nouveau test outils/tests-navigateur/test-sens-city.js).
- Phase « tout gratuit » conservée. Liste des thèmes gratuits corrigée : elle citait des thèmes qui n'existent pas
  (corps, école, transports) et oubliait habits, musique et atelier.
- Tests de l'abonnement Plus : ils activent maintenant eux-mêmes le mode payant, pour continuer à vérifier la
  protection (certificat signé, triche impossible) même pendant la phase gratuite. Test du coin admin corrigé
  (une case de coin cochée = gratuit).

Tests : 102 + 22 (moteur adaptatif, tuteur, professeur) réussis ; navigateur : Mots City, sens de direction
(village et Mots City), village 5.42, collisions, quêtes, maths et sciences, coin anglais, hors ligne : OK.
```

---

## Version 5.58

```text
AMI DES MOTS — VERSION 5.58

- Finition transversale de l’interface : confort tactile, focus clavier, lisibilité et adaptation aux grands écrans.
- Professeur local enrichi avec six leçons supplémentaires : couleurs, division, comparatif anglais, pourcentages, voix passive et discriminant.
- Les profils, la progression locale, les modules existants et le fonctionnement hors ligne sont conservés.

Limites : cette version n’ajoute pas de pack de modèles 3D photoréalistes ni de carte AAA. Le rendu 4K dépend de l’écran, du navigateur et du GPU. Le professeur reste un tuteur local à contenus vérifiés, pas un modèle génératif connecté. Validation visuelle sur appareils réels encore nécessaire.
```

---

## Version 5.49

```text
Ami des Mots v5.49 — Renaissance graphique
```

---

## Version 5.46

```text
Ami des mots v5.46 — humour renforcé et refonte visuelle premium

- Punchlines supplémentaires après les erreurs des pièges d’anglais, en français et en anglais.
- Les répliques visent les phrases, la grammaire et le hibou Ami, jamais l’enfant.
- Refonte responsive des écrans pièges, coin anglais, cartes et retours : fond glass, profondeur, typographie, boutons et animations légères.
- Respect de prefers-reduced-motion et conservation des règles pédagogiques existantes.
```

---

## Version 5.45

```text
AMI DES MOTS — VERSION 5.45
Correctifs de direction dans les univers 3D

- La commande droite utilise désormais l'axe horizontal réel de la caméra, pour que droite/gauche restent cohérentes à l'écran même après rotation de la caméra.
- Les voitures du quartier 3D sont orientées selon leur sens de circulation, y compris les voitures roulant vers -Z.
- Les roues des voitures animées tournent désormais avec un signe cohérent avec leur sens de déplacement.
- Dans Mots City, la rotation des roues du trafic tient également compte du sens de circulation.
- Ajout d'un test navigateur de non-régression : flèche droite, orientation des voitures et rotation des roues.

À vérifier dans Chrome : lancer le serveur local puis exécuter
node outils/tests-navigateur/test-sens-univers.js
```

---

## Version 5.44

```text
AMI DES MOTS — VERSION 5.44
Maths de la 6e au bac avec Prof Pi, labo des sciences, serveur PHP sans Supabase, appli Android

MATHS (6e → TERMINALE)
- 🔢 Coin maths : 7 niveaux, 73 sortes d'exercices rattachées aux programmes de la rentrée 2026
  (6e programme 2025, 5e nouveau cycle 4, 4e/3e cycle 4 en vigueur, 2nde/1re nouveaux programmes, Tle).
- Exercices fabriqués par le code : nombres au hasard, correction CALCULÉE (jamais devinée), à l'infini.
- Chaque mauvaise réponse proposée est une erreur classique (dénominateurs additionnés, oubli du double produit,
  racine oubliée dans Pythagore, signes des racines…), avec sa vanne de Prof Pi (raton laveur prof de maths) ET l'explication.
- Ton de Prof Pi : tout doux (petits), taquin, sans pitié (ados). Les vannes visent l'erreur, jamais l'élève.
- Brevet blanc (3e), épreuve anticipée blanche (1re), bac blanc (Tle), note sur 20.
- Battles de maths : défi par lien (même niveau, mêmes questions), salon en direct (le chef choisit maths).
- Veille IA : le serveur lit les programmes et sujets OFFICIELS (education.gouv.fr, Eduscol), propose la carte des
  chapitres et la liste des sujets (liens vers le ministère) ; rien n'est publié sans validation dans admin/.

SCIENCES
- 🚀 Labo des sciences : 41 questions (planètes et espace, fusées et astronautes, corps humain, médecine et microbes),
  un clash par mauvaise réponse + l'explication.

SERVEUR PHP (sans Supabase)
- serveur-php/ : abonnement Stripe (webhook signé, certificats Plus signés), vannes IA, salon des battles
  (rafraîchissement ~1 s, marche sur un mutualisé OVH), carte des programmes, veille, coin admin protégé.
- node outils/configurer.js --serveur … : branche le jeu sur le serveur sans toucher au code.

APPLI
- 📲 Bouton « Installer l'appli » (Android/PC) ; iPhone : Partager → Sur l'écran d'accueil.
- Appli Android fabriquée par GitHub Actions (Capacitor) : APK de test, AAB Play Store si la clé est fournie.
  Voix du téléphone dans l'appli, micro pour « Répète après Ami ».
- Site sur GitHub Pages par GitHub Actions.

TESTS
- 102 tests automatiques (dont corrections de maths recalculées autrement, 150 tirages par exercice).
- Serveur PHP : 33 vérifications sur une vraie base MariaDB (Stripe et Claude simulés).
- Navigateur : maths et sciences (7), salon à deux navigateurs par le serveur PHP (9) et par Supabase simulé (9).

LIMITES
- L'APK n'a pas pu être compilé ici (outils Android inaccessibles depuis cet environnement) : la fabrique GitHub
  est prête, le projet Capacitor a été généré et vérifié, la compilation se fera au premier lancement sur GitHub.
- Serveur testé sur MariaDB locale, pas encore chez OVH. Veille testée avec des documents simulés.
- Maths : les cartes des programmes de 5e (nouveau) et de lycée (nouveaux programmes 2026) sont à confirmer par la veille.
```

---

## Version 5.43

```text
AMI DES MOTS — VERSION 5.43
Ami propose des vannes (IA), un adulte choisit

- Espace parents → « ✨ Ami propose des vannes (IA) » : on choisit un thème et un ton (tout doux, taquin,
  corsé), l'IA (Claude) propose 6 vannes, le juge d'Ami retire les mauvaises, et un adulte garde ✅ ou jette ❌.
  Rien n'entre dans le jeu sans un adulte. Les vannes gardées rejoignent les vannes de la famille.
- Réservé aux abonnés Plus, 5 demandes par jour. La clé Claude reste sur le serveur (fonction ami-vannes).
- À brancher : voir VANNES-IA.md (clé API, SQL, déploiement, API_VANNES).
- Tests : 96 automatiques (dont générateur : juge, adulte, quota, aucune clé dans le client).
- Limite : la fonction serveur est vérifiée (types, nettoyage des réponses) mais pas encore appelée sur ton
  vrai Supabase avec ta vraie clé.
```

---

## Version 5.42

```text
AMI DES MOTS — VERSION 5.42
Rire et apprendre en même temps, battles entre potes, salon en ligne, coin admin

POUR RIRE (Coin anglais → 😂 Pour rire)
- 🦉 Ami se trompe exprès : il dit une bêtise en anglais, à toi de le corriger (il se vexe, il boude…).
- 👂 Les oreilles d'Ami : 14 paires qui se ressemblent (ship/sheep, beach/…), avec la vanne qui va avec.
- ✅ Vrai ou faux rigolo : 20 affirmations, réponse et explication en français.
- 🎄 Calendrier de l'Avent : 24 cases (une par jour en décembre), mot + phrase + vanne, +2 plumes.
- 📺 Bêtisier : l'émission de tes plus belles confusions de la semaine.
- 🏠 Maison d'Ami : on achète des objets avec ses plumes en apprenant leur nom anglais.
- Ami a de nouvelles têtes : vexé, mort de rire, choqué, fier, boudeur, malin, endormi.

BATTLES
- 🎧 Rap battle (scène, beat boom-bap, foule, applaudimètre) : Ami rappe, tu complètes tes rimes.
  Paroles 100 % originales ; les vannes visent Ami, jamais une personne.
- 🏆 Tournoi en famille. 🔗 Défi entre potes : un lien, les mêmes questions, on compare.
- 🚀 Salon en ligne (Supabase Realtime) : salons privés (code) et publics, réactions, chat privé si un parent
  l'autorise, filtre, muet. À brancher : voir SALON-EN-LIGNE.md.

AMI APPREND (le juge des vannes)
- Chaque vanne a un score familial (😂 +2, 🙄 -3) : les mauvaises disparaissent, les bonnes reviennent plus.
- Le juge refuse les vannes qui visent une personne ou sa famille (« ta mère… »), la violence, les
  discriminations, les infos personnelles. Les parents ajoutent leurs vannes de famille : le juge dit pourquoi
  il refuse.

VILLAGE 3D
- 🏃 Coach Kim : « Ami says » (Jacques a dit en anglais).
- ☕ Le café (Tom, le serveur) et 🏫 l'école (Mr Brown : « Show me the… ») : on entre vraiment.
- 🏷️ Étiquettes : on passe près d'une chose, son nom anglais s'affiche (touche pour l'entendre).
- 🌦️ Météo (soleil, pluie, neige du 1er décembre au 6 janvier) et 📷 mode photo avec légende anglaise
  (la photo reste sur l'appareil).

MOTS CITY
- 🏷️ Étiquettes anglaises près des lieux, des palmiers et des véhicules (car, taxi, bus, school bus, ambulance).

COIN ADMIN (admin.html)
- Choisir ce qui est gratuit et ce qui est dans Plus : thèmes, jeux, coins, joueurs gratuits, prix.
- Fabrique js/offre.js à remplacer dans le dépôt (voir COIN-ADMIN.md). Ne peut jamais ouvrir Plus.

TESTS
- 94 tests automatiques (npm run verifier).
- Navigateur : village v5.42 (13), salon en direct à deux navigateurs sur faux serveur (9), Mots City (43),
  coin anglais, quêtes, collisions, ruines, Quaternius, accueil 3D, hors ligne : tous OK.

LIMITES
- Salon testé sur un faux serveur, pas encore sur ton vrai Supabase.
- Pages 3D : fermées depuis le jeu, mais une adresse tapée à la main y entre encore.
- Vrai téléphone (fluidité, voix) non testé ici.
```

---

## Version 5.41

```text
AMI DES MOTS — VERSION 5.41
Apprendre plus loin, rire plus fort, un monde plus beau

APPRENTISSAGE (Coin anglais, Français → Anglais)
- 🧭 Mon parcours : 3 niveaux (Premiers pas · Premières phrases · Petites conversations).
  Chaque étape se fait en jouant (mots, pièges, situations, histoires, dictée, répéter, battles).
  Examen de fin de niveau : 8 questions, 6 pour réussir (+10 plumes) ; il ouvre le niveau suivant.
- 🔁 Ma révision du jour : un seul paquet de 6 à 8 questions avec tout ce qui est fragile
  (mots dus, pièges ratés, une réplique de situation, une question d'histoire). Série de jours 🔥.
- 📖 Mini-histoires : 5 histoires originales du village (Ami, Paco, Mina, Captain Finn…),
  une phrase à la fois avec la voix anglaise et la traduction cachée, puis 2 questions.
- 🗣️ Répète après Ami : 20 phrases utiles. On écoute, on s'enregistre, on se réécoute, puis Ami.
  La voix reste sur l'appareil (ni gardée, ni envoyée). Sans micro : « 👍 Bien dit ! ».
- 👪 Espace parents (petit calcul pour entrer) : niveau, mots, pièges, situations, histoires,
  dictées, phrases dites, battles, série de révisions, et « Ce qui coince » (confusions fréquentes).

VANNES
- Elles se souviennent : à la 3e, 5e, 8e fois de la même confusion, Ami le remarque
  (« C'est la 3e fois que « la tortue » se déguise en « le chat »… carnet secret ! 📒 »).
  Pièges : « Encore ce piège ! Il t'aime bien, on dirait. »
- Personnages récurrents : Paco, Mina et Professor Puzzle passent dans les vannes.
- Petit « boing » avant la vanne (si le son est activé et l'humour pas sur « tout doux »).
- Scènes animées : dans les scènes absurdes, le bon mot se transforme en mauvais (désactivé si
  l'appareil demande moins d'animations).
- 😂 La blague anglaise du jour (20 vraies devinettes : mouse, school, two tired…) avec le jeu de
  mots expliqué en français.
- Battle de vannes : contre Ami, EN FAMILLE (équipes 🦊/🐼, 4 manches), ou ✍️ INVENTE TA VANNE
  (3 choix → une phrase anglaise toujours juste : « Ami, you dance like a penguin on ice skates! »).
- 🙄 Pas drôle : la vanne notée ne ressort plus.

GRAPHISME
- Mots City : vraie circulation Quaternius (voitures, taxi, bus, bus scolaire, ambulance),
  chaque véhicule freine et a une zone de collision à sa taille.
- Village : 🏛️ les ruines perdues au sud-est (arches, colonnes, statues, coffre…) avec une
  CHASSE AU TRÉSOR en anglais (« Go through the arch », « Look behind the fox statue »,
  « Find the barrel next to the column », « Go up the stairs », « Open the chest under the flag! »).
  Ajoutée au carnet de quêtes.
- Portails en arches de pierre (même style que les ruines).
- Vie du village : oiseaux, feuilles qui tombent, étincelles quand on trouve une plume.
- Qualité automatique : si le téléphone peine (< 25 images/s), on allège (résolution, ombres,
  feuilles, oiseaux) et on s'en souvient.

Packs Quaternius (CC0) : voitures, transports, ruines. Crédits : assets/3d/CREDITS.md.
Tests : 81 (npm test) + Chrome : Mots City, habitants, collisions, quêtes, coin anglais,
ruines et véhicules (14), accueil 3D, jambes, Paco, hors ligne.
```

---

## Version 5.40

```text
AMI DES MOTS — VERSION 5.40
Le coin anglais : parler pour de vrai, en rigolant

Sur l'accueil (Français → Anglais) : un bouton 🇬🇧 Le coin anglais, avec 4 activités.

🪤 Les pièges (v5.39) — 28 erreurs typiques des francophones, une vanne par erreur, révision espacée.

🎤 Battle de vannes (nouveau)
- Ami se vante en anglais (« I’m the king of this village! ») ; on choisit LA réplique juste et drôle
  (« The king? You can’t even find your own feathers! »).
- Les mauvaises répliques sont soit fausses (« can’t even to find » : la vanne explique la règle),
  soit hors sujet (« I like cheese »). Point seulement du premier coup. 3 manches, 9 répliques.
- Ami encaisse avec humour (« Ouch! Good one! »). Les vannes visent Ami, jamais l'enfant.
- Bouton 🇫🇷 Traduire (caché par défaut, pour pousser à comprendre en anglais).

☕ Situations de la vie (nouveau)
- 5 scènes : Au café, Un nouveau copain, Au magasin, Demander son chemin, Dîner chez un ami.
- On écoute la personne (voix anglaise), on choisit sa réplique ; une étape de compréhension
  (« Go straight on, then turn left » : qu’est-ce qu’elle t’a dit ?).
- Erreur = vanne (« I am two pounds » : tu pèses deux livres ? Léger comme une plume !) et on réessaie.

✍️ Dictée rigolote (nouveau)
- Ami dit une phrase (🔊 normal ou 🐢 lentement), on l'écrit, on vérifie.
- Correction tolérante : majuscules, ponctuation, apostrophes, contractions (where's = where is).
- Les mots faux sont soulignés ; vanne spéciale pour les mots jumeaux (see/sea, sun/son, two/too,
  ate/eight…) qui explique les deux sens. 14 phrases, 5 par dictée.

Village 3D
- Nouveau portail 🇬🇧 « Le coin anglais » (au nord, entre « Apprendre 5 mots » et « Atelier des phrases »).
- Professor Puzzle (anneau orange, au nord-ouest) tend des pièges de l'anglais, avec série de réussites.

Progression (situations réussies, victoires, dictées parfaites) gardée et vérifiée à la restauration.
Tests : 76 (npm test) + Chrome : coin anglais (7), collisions (9), quêtes (9), habitants (14),
accueil 3D, jambes, Paco, hors ligne.
```

---

## Version 5.39

```text
AMI DES MOTS — VERSION 5.39
Des vannes qui racontent quelque chose, et les pièges de l'anglais

Vannes : les scènes absurdes
- Quand on confond deux mots, Ami peut maintenant raconter ce qui arrive avec le MAUVAIS mot :
  « Tu voulais caresser le chat… et tu caresses la tortue ! Surprise au bout des doigts. »
  « Tu commandes le fromage au restaurant… et le serveur t’apporte la fourchette sur un plateau ! »
- Si on apprend l'anglais, la vanne se termine par la bonne phrase anglaise :
  🇬🇧 « I want to pet the cat. » — on rit ET on apprend une phrase utile.
- 2 à 3 scènes par thème (animaux, manger, maison, habits, nature, ville, musique, atelier),
  en français et en anglais, articles et contractions justes (du, de la, de l’).
- Pas de scènes en Lecture facile (phrases trop longues) ; jamais deux fois la même de suite.

Nouveau : 🪤 Les pièges de l'anglais (français → anglais)
- 28 erreurs typiques des francophones : « I have 10 years », « I am agree », « a car red »,
  « two mouses », « I'm eating pain », « library » pour librairie, « actually » pour actuellement…
- 5 familles : Être, avoir ou faire ? · L'ordre des mots · Les petits mots · Les pluriels rebelles ·
  Les faux amis.
- Chaque mauvaise réponse a SA vanne, qui montre ce qu'un anglophone comprendrait
  (« I call myself Léa » : on dirait que tu te téléphones à toi-même ! 📞), puis la bonne phrase
  dite à voix haute et la règle en une ligne.
- Révision espacée : un piège raté revient dès la séance suivante ; un piège réussi revient
  après 1, 3, 7 puis 21 jours. Score « Pièges déjoués x/28 ». +2 plumes par piège évité.
- Progression gardée dans la sauvegarde (et vérifiée à la restauration).

Tests : 73 (npm test), dont scènes absurdes, contenu des pièges, révision espacée, écran complet.
```

---

## Version 5.38

```text
AMI DES MOTS — VERSION 5.38
Des quêtes avec un vrai but, et on ne traverse plus les murs

Collisions (village 3D)
- On ne traverse plus les bâtiments, la fontaine, les arbres, les bancs, les lampadaires,
  le tableau, les piliers des portails, les habitants, les animaux ni les voitures.
- Les voitures s'arrêtent quand Ami est devant elles, puis repartent quand la voie est libre.
- (Mots City avait déjà ses collisions : murs, voitures, véhicules.)

Quête « Les plumes perdues d'Ami » (le but des plumes)
- Le vent a emporté 10 plumes d'Ami : sans elles, il ne peut plus voler.
- Les plumes sont maintenant petites, près du sol, cachées (derrière l'école, sous le grand arbre,
  dans les hautes herbes…) et ne sont plus affichées sur la carte.
- Pour savoir où chercher : réussir le défi d'un habitant à l'anneau bleu (ou de Paco et Mina).
  Il donne un INDICE EN ANGLAIS (« Look under the big tree », « It's between the lamp and the bench »)
  avec la traduction : on pratique behind, under, next to, in front of, on, between…
- Ami prévient quand une plume dont on a l'indice est tout près.
- Récompense des 10 plumes : Ami revole (saut géant + vol plané en gardant Espace ou ⤒).

Carnet de quêtes (📖 Quêtes)
- 4 quêtes, chacune avec son but, sa progression et sa récompense : Aide tes voisins,
  Les plumes perdues d'Ami (avec la liste des indices, 🔊 pour les réécouter), Hello, village!,
  Paco et Mina.
- Les défis déjà réussis avant cette version donnent leur indice automatiquement.

Corrigé
- Le saut ne montait presque pas (le balancement de la marche écrasait la hauteur) ;
  il est maintenant identique sur tous les appareils.
- Bouton ⤒ (sauter) sur écran tactile.

Tests : 69 (npm test) + collisions du village (9) + quêtes (9) dans Chrome
(outils/tests-navigateur/test-collisions-village.js, test-quetes.js).
```

---

## Version 5.37

```text
AMI DES MOTS — VERSION 5.37
Les vrais habitants et la vraie nature (packs Quaternius, CC0)

Village 3D
- Les 4 amis (Léa, Max, Zoé, Milo le chef) ont de nouveaux personnages animés.
- 8 nouveaux habitants qui parlent anglais : Mrs Taylor (teacher), Doctor Lee (doctor),
  Farmer Joe (farmer), Bob (builder), Granny Rose (grandmother), Captain Finn (pirate),
  Wizard Pip (wizard) et Daisy (une amie déguisée en vache).
  On s'approche, E : il se présente en anglais (voix anglaise), avec la traduction française,
  puis propose un petit défi (« Comment dit-on trésor en anglais ? »). Erreur = vanne gentille
  qui cite les deux mots ; réussite = l'habitant fait un geste de joie. Progression gardée (x/8).
- Une vraie forêt autour du quartier (bouleaux, chênes, saules, sapins), des fleurs, herbes,
  buissons et rochers sur les pelouses. Rien ne bloque les chemins ni les portails.

Mots City
- Une foule variée sur les trottoirs (chefs, médecins, ouvriers, mamies, cow-boys…).
- 4 nouvelles tenues : Pirate, Cheffe, Sorcière, Vache rigolote (8 au total).
- Vrais palmiers et arbres ; certains pâtés deviennent de petits parcs fleuris.

Technique
- Modèles compressés (meshopt) : 28 habitants = 3,2 Mo, nature = 0,9 Mo, en cache hors ligne.
- Animations de combat retirées (jeu familial). Une seule copie des animations.
- Scripts : outils/preparer-quaternius.mjs, outils/preparer-nature.mjs. Crédits : assets/3d/CREDITS.md.
- Si un modèle manque, le jeu reprend les personnages KayKit ou le décor dessiné.

Tests : 68 (npm test) + Mots City dans Chrome (40 vérifications) +
habitants/nature (14 vérifications : outils/tests-navigateur/test-quaternius.js).
```

---

## Version 5.36

```text
AMI DES MOTS — VERSION 5.36
L'accueil devient le village 3D

- En ouvrant le site, on arrive dans le village 3D (automatique sur les appareils capables).
  Restent en version classique (2D) : mode Lecture facile, « réduire les animations »,
  appareil sans 3D, ou quand on a choisi « 🏠 Version classique ».
- 14 portails dans le village : les 8 lieux (forêt des animaux, marché gourmand, maison bavarde,
  jardin, place du village, scène, boutique des costumes, laboratoire), Défi du jour,
  Apprendre 5 mots, Atelier des phrases, À revoir, Mon carnet, Mots City.
  On s'approche, on appuie sur E (ou le bouton) : « Entrer ». Les portails sont sur la carte.
- Les jeux restent ceux de l'application (rien n'est perdu). Leur bouton Accueil / retour
  ramène dans le village 3D.
- Accueil classique : bouton « 🌍 Jouer dans le village 3D » pour y revenir (et retenir ce choix).
- Les lieux réservés à Plus restent protégés par l'application (écran Plus).
- Liens directs : index.html?aller=lieu:animaux, defi, lecon, phrases, revoir, carnet,
  reglages, classique.

Tests : 65 (npm test) + parcours accueil 3D dans Chrome (8 vérifications :
outils/tests-navigateur/test-accueil3d.js).
```

---

## Version 5.35

```text
AMI DES MOTS — VERSION 5.35
« Tu peux faire mieux ? » — le village 3D refait, Mots City plus réaliste

Monde 3D (le village)
- Immeubles KayKit détaillés (façades, auvents, châteaux d'eau) ; les enseignes LE MARCHÉ,
  ÉCOLE, MAISON, CAFÉ sont conservées.
- Léa, Max, Zoé et Milo sont de vrais personnages animés (squelette : marche, repos).
- Voitures KayKit aux roues qui tournent, lampadaires, bancs.
- Ciel réaliste, reflets dosés, lueur des lampes la nuit, sols texturés.
- Ami (le joueur), Paco, Mina, missions, plumes, carte : inchangés.
- Corrigé : l'icône d'onglet manquante (erreur 404).

Mots City
- Tours de verre qui reflètent le ciel (ligne d'horizon), antennes lumineuses, fenêtres
  allumées la nuit.
- Ciel plus bleu, route plus claire, lueur réservée aux vraies lumières (plus de voile blanc).

Commun (js/kit3d.js)
- Seuil de lueur au-dessus de 1 : seuls néons, lampes et phares brillent.
- Reflets du ciel dosés matériau par matériau.

Tests : 65 (npm test) + 40 vérifications Chrome (Mots City) + village (jambes, habitants
animés, défi de Paco) + démarrage hors connexion.
```

---

## Version 5.34

```text
AMI DES MOTS — VERSION 5.34
Graphismes : vrais modèles 3D animés, ciel réaliste, lueurs ; fenêtres décalées corrigées

Corrigé : fenêtres « en décalé »
- Une règle CSS (perspective sur <body>) faisait de toute la page le repère des fenêtres fixes :
  après défilement, la fenêtre « Comment la bouche fait ce mot » (et les bulles) s'ouvraient
  décalées, coupées en haut. Défaut présent depuis la v5.30. Test ajouté pour qu'il ne revienne pas.

Mots City — graphismes
- Personnages : vrais modèles 3D avec squelette et animations (repos, marche, course, saut,
  assis en véhicule, joie, ramasser, esquive) — KayKit Adventurers, CC0. 4 personnages au choix.
  Armes et animations de combat retirées des fichiers.
- Ville : immeubles détaillés KayKit (façades, auvents, châteaux d'eau), lampadaires, bancs,
  buissons, bouches d'incendie ; voitures KayKit (taxi, berline, break) avec roues qui tournent.
  Tours art déco conservées pour la ligne d'horizon.
- Ciel physique (soleil, dégradé réaliste), reflets du ciel sur les surfaces, étoiles la nuit,
  lueur des néons et lampadaires (bloom), mer avec vaguelettes scintillantes, sols texturés.
- Téléphone → « Graphismes » : Haute qualité (ordinateur) ou Rapide (téléphone modeste).
- Performances : tout le décor fixe fusionné en 1 à 2 objets ; 9 passants sur téléphone.
- Si les modèles ne se chargent pas, le jeu garde son décor dessiné par le code.

Tests : npm test + 40 vérifications dans Chrome (outils/tests-navigateur/test-city.js).
```

---

## Version 5.33

```text
AMI DES MOTS — VERSION 5.33
Mots City devient un vrai monde ouvert (original, familial)

Monde 3D (monde-3d.html)
- Corrigé : Ami, le personnage du joueur, avait des pattes collées au corps et glissait.
  Ses pattes sont maintenant articulées à la hanche, se balancent en opposition (±34°)
  au rythme de la vitesse, et reviennent droites à l'arrêt.

Mots City (mots-city.html)
- Héros à pied, articulé (hanches, genoux, épaules, coudes) : marche, course (Maj ou 🏃),
  saut (Espace ou ⤒), pose assise en véhicule. Animation procédurale (pas de squelette importé).
- Monter / descendre (E ou 🚪) : 2 scooters et 3 cabriolets à emprunter. Pas de vol de voiture,
  pas de violence : la circulation et les passants ne sont jamais attaqués.
- Ville côtière au coucher du soleil : immeubles pastel art déco, néons, palmiers, plage,
  promenade, ponton avec grande roue, voilier, océan animé.
- Cycle jour/nuit (une journée = 6 min) : ciel, soleil, fenêtres et néons qui s'allument,
  lampadaires, phares la nuit. Heure affichée sous le plan.
- Radios dans les véhicules (R) : musique composée par le jeu en direct (synthwave, pop),
  et une radio parlée d'expressions anglaises. Aucun fichier, aucune musique protégée.
- 20 plumes dorées cachées : chacune apprend un mot anglais (image + voix + sens).
- Écran titre, 4 tenues au choix (sauvegardées), caméra que l'on peut tourner en glissant.
- Missions : livraison (à pied ou en véhicule), taxi (il faut un véhicule ; le passager monte
  à bord), chasse aux lettres. Les vannes citent toujours l'erreur commise.
- Performances : palmiers, lampadaires et halos instanciés ; pas d'ombres sur téléphone.

Tests : 64 réussis (npm test) + 40 vérifications dans Chrome (outils/tests-navigateur/test-city.js)
+ jambes du monde 3D + démarrage hors connexion.
```

---

## Version 5.32

```text
AMI DES MOTS — VERSION 5.32
Toutes les idées de vannes + Mots City

1. Genre des mots (js/genres.js, À FAIRE VALIDER) : « la tortue s'est déguisée », « l'abeille », « le hibou ».
   Nouvelles vannes accordées en français (jamais « de le » / « à le »).
2. « À toi ! » : une vanne après l'enregistrement. Elle ne juge pas la prononciation (rien n'est analysé).
3. Ami réagit à sa vanne (🙈 👓 🪶 💥 selon le niveau). Rien si « réduire les animations » ou Lecture facile.
4. Familles de confusions (js/confusions.js, 36 paires) : « 💡 Cat fait miaou, dog fait wouf. »
   Seulement quand on apprend l'anglais.
5. Carnet des fous rires : « 😂 Je la garde » après une erreur ; Carnet → Mes fous rires (réécouter, retirer).
6. Lecture facile : Ami reste « Tout doux » avec des vannes courtes ; les Réglages l'indiquent.
7. Autres langues : PAS de traduction automatique des vannes (à écrire et relire par des locuteurs).
   L'interface espagnole, arabe… garde les blagues douces déjà traduites.
8. Monde 3D : Paco et Mina ont un « Défi anglais » rejouable, avec des vannes qui citent l'erreur.
   Le monde 3D charge three.js en local (vendor/) : il marche hors connexion.

NOUVEAU JEU : MOTS CITY (mots-city.html) — l'anglais en rigolant, en ville ouverte
- Jeu original, familial, sans violence : Ami le hibou en scooter dans une ville 3D.
- Livraison express : le client commande en anglais, on passe sous le bon étal du marché.
- Taxi des mots : le passager dit où aller en anglais ; on retrouve le lieu sur le plan.
- Chasse aux lettres : attraper les lettres du mot anglais dans l'ordre.
- Radio Plume FM (vraies expressions anglaises + sens), klaxon, passants qui parlent anglais,
  tremplins, « niveau de rigolade » en étoiles, plan de la ville, flèche GPS.
- Chaque erreur = une vanne qui cite ce qu'on a choisi ET ce qui était demandé, puis la correction.
- Commandes : flèches / ZQSD / WASD, boutons tactiles ; gauche = gauche à l'écran (testé).
- Caméra qui ne traverse pas les immeubles ; collisions ; passants aux jambes animées.
- Voix anglaises : voix de synthèse de l'appareil (bouton Lentement).
- Sauvegarde locale validée (plumes, missions, mots appris) ; fonctionne hors connexion.

Corrigé au passage : sur téléphone (≤ 560 px), la bulle de vanne sortait à gauche de l'écran
(défaut déjà présent en 5.30.1).

Tests : 64 réussis (npm test) + 29 vérifications dans Chrome (outils/tests-navigateur) + hors ligne.
```

---

## Version 5.31

```text
AMI DES MOTS — VERSION 5.31
Les vannes d'Ami, réécrites

Les vannes parlent de l'erreur réellement commise :
- Nouveau fichier js/vannes.js : 592 vannes, en français et en anglais, sur 4 niveaux
  (Tout doux, Taquin, Piquant, Corsé). Chacune cite le mot choisi et le mot attendu.
- Ami se moque de lui-même, des mots ou de la situation, jamais du joueur
  (comme le promet l'écran Réglages). Plus de marque (Pokémon, IKEA…), plus d'accord cassé (« Un « tortue » »).
- Une vanne adaptée à chaque jeu :
  · écoute : Ami accuse sa propre voix (« J'ai dit "tortue", le vent a traduit "loutre" ») ;
  · vrai ou faux : la vanne parle de l'étiquette affichée (avant : « tu confonds « 0 » et « crabe » ») ;
  · première lettre / lettre manquante : la vanne montre le mot fabriqué par la lettre choisie (« slamant ») ;
  · lettres en vrac : la vanne montre l'ordre essayé ;
  · l'intrus, le bon panier, relier : la vanne cite l'image et le panier choisis.
- Vannes « malignes » quand la confusion s'y prête : même première lettre, mots qui riment,
  mot raté une 2e fois dans la partie, belle série (3 ou plus) qui s'arrête.
- Jamais deux fois la même vanne de suite.
- Interface dans une autre langue (espagnol, arabe…) : les blagues douces de cette langue et
  « C'était » traduit, au lieu de vannes en français.
- Correction du panier dans la langue des blagues (avant : « The correct answer was: Animaux »).
- La vanne est lue par la voix du téléphone : on ne demande plus au serveur des voix un MP3
  qui n'existe pas (ce qui faisait attendre ~2 s avant de parler).

Tests : 54 réussis, 0 échec (9 nouveaux tests sur les vannes).
```

---

## Version 5.30

```text
AMI DES MOTS — VERSION 5.30
Le quartier vivant : édition aventure

Nouveautés conservées de la v5.25 :
- Voitures animées, oiseaux en vol, papillons, lucioles, soleil/lune/étoiles.
- Quatre ambiances : journée, crépuscule, nuit magique et averse avec pluie.
- Habitants qui se promènent et animations 3D.

Nouvelles activités :
- Paco le chien et Mina la chatte : deux compagnons 3D animés, avec promenades, oreilles, pattes et queues mobiles.
- Deux mini-missions de vocabulaire autour des animaux, avec réponses et retours humoristiques liés à l'erreur.
- Atelier des mots : un tableau dans le quartier propose un défi de grammaire, puis un défi bonus.
- Interactions accessibles avec la touche E et le bouton à l'écran.
- Progression des missions bonus sauvegardée localement.

Le jeu conserve son univers graphique original et ses exercices existants.

Correctif 5.30.1 : le test des langues vérifie que français/anglais sont seuls affichés, tout en contrôlant que les traductions coréennes, arabes et kabyles restent présentes dans les données.

Correctif 5.30.2 :
- Tests remis à jour après le masquage des langues : un joueur francophone apprend l'anglais par défaut ; un ancien choix masqué (ex. espagnol) est conservé dans « cibleMasquee ».
- Test du flux d'erreur aligné sur le comportement actuel : correction affichée, choix bloqués, puis « J'ai compris — continuer ».
- Blagues : rétablit la règle « jamais deux fois la même vanne de suite » (la variable existait mais n'était plus utilisée).
- Service worker régénéré (npm run sw). Résultat : 45 tests réussis, 0 échec.
```

---

## Version 5.25

```text
AMI DES MOTS — VERSION 5.25
Le quartier prend vie

Nouveautés :
- Circulation douce : trois petites voitures animées parcourent la rue.
- Oiseaux en vol avec battements d'ailes.
- Papillons qui butinent au-dessus des massifs, avec ailes animées.
- Lucioles scintillantes dans l'ambiance nocturne.
- Soleil, lune et ciel étoilé selon l'ambiance choisie.
- Nouvelle ambiance Averse : pluie animée, ciel couvert et éclairage adapté.
- Les quatre habitants continuent leurs promenades articulées et leurs interactions pédagogiques.
- Les commandes et la progression de la version précédente sont conservées.

Le jeu conserve son identité visuelle originale ; il ne reproduit pas les assets ou personnages d'une autre franchise.
```

---

## Version 5.24

```text
AMI DES MOTS — VERSION 5.24
Le quartier vivant : habitants animés

Nouveautés :
- Les quatre habitants se déplacent maintenant seuls sur des petites promenades autour de leur lieu de vie.
- Personnages articulés : bras et jambes bougent pendant la marche, le corps accompagne le pas.
- Les habitants s'arrêtent brièvement, repartent et se tournent dans le sens de leur déplacement.
- Les personnages s'immobilisent pendant une conversation.
- Les interactions restent possibles en s'approchant des habitants en mouvement.
- Commandes fléchées corrigées et relatives à l'écran : haut avance, bas recule, droite va à droite, gauche va à gauche.
- Caméra et rendu améliorés : ombres plus fines, exposition retravaillée, caméra plus cinématographique.
```

---

## Version 5.23

```text
AMI DES MOTS — VERSION 5.23
Commandes corrigées et quartier 3D enrichi

Commandes :
- Haut : avancer à l'écran.
- Bas : reculer à l'écran.
- Droite : aller à droite à l'écran.
- Gauche : aller à gauche à l'écran.
- La direction droite/gauche est calculée dans l'axe réel de la caméra, même après rotation.
- Les touches fléchées et ZQSD/WASD utilisent le même repère.

Améliorations visuelles :
- Toits à deux pans, façades détaillées, fenêtres encadrées, volets, portes et auvents.
- Place pavée, bordures, passage piéton et mobilier urbain.
- Arbres plus détaillés et légèrement animés.
- Ombres améliorées et caméra plus cinématographique.

Le jeu reste un univers 3D original d'Ami des Mots, avec sa propre identité graphique.
```

---

## Version 5.22

```text
AMI DES MOTS — VERSION 5.22
Le quartier vivant — aventure 3D enrichie

Nouveautés :
- Quatrième personnage interactif : Milo, au café.
- Quatre missions liées avec progression sauvegardée.
- Dix plumes cachées et sauvegarde des objets collectés.
- Mini-carte du quartier.
- Ambiances jour, crépuscule et nuit avec éclairage des lampadaires.
- Nuages animés, jardinières et détails supplémentaires.
- Course, saut, zoom et rotation de caméra tactile.
- Carnet avec bouton de remise à zéro pour faciliter les tests.

Pour tester : décompresser, publier le contenu sur GitHub Pages comme précédemment,
puis ouvrir le jeu et choisir « Explorer le monde 3D ».
Le monde 3D utilise Three.js depuis jsDelivr et demande une connexion Internet.
```
