// Ami des mots — v11.6 : fiches de cours des nouveaux chapitres de SI et de LLCER anglais (js/mat-si-llcer-plus.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (k, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(k, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const CALC = ['Écrire la formule littérale avant de remplacer par les valeurs.', 'Convertir toutes les grandeurs en unités du système international.', 'Vérifier l’ordre de grandeur et l’unité du résultat.'];
  const LIT = ['Situer l’œuvre : auteur, date, genre, contexte.', 'Repérer les procédés (narration, images, rythme) et les relier au sens.', 'Rédiger en anglais une analyse construite, citations courtes à l’appui.'];

  f('si/si1-materiaux', 'Matériaux et procédés',
    ['Quatre grandes familles : métaux, polymères, céramiques et verres, composites (sans oublier les matériaux naturels comme le bois).', 'Propriétés clés : masse volumique ρ, module d’Young E (rigidité), limite élastique, ductilité, conductivités thermique et électrique.', 'Procédés : usinage (soustractif), moulage par injection (grande série), fabrication additive (prototypes), mise en forme des tôles.', 'Le choix se fait avec le cahier des charges et un diagramme d’Ashby.', 'Écoconception : mono-matériau, matériaux recyclables ou biosourcés, analyse du cycle de vie.'],
    'Choisir un matériau pour un cadre de trottinette léger et rigide.',
    ['Traduire le besoin en critères : faible ρ, grand E, bonne résistance.', 'Comparer acier, aluminium et composite carbone sur un diagramme d’Ashby.', 'Ajouter les critères de coût, de fabrication et de recyclage.', 'Retenir l’aluminium : bon compromis rigidité-masse, recyclable, prix raisonnable.'], CALC,
    ['Confondre rigidité (E) et résistance (limite élastique).', 'Confondre composite et alliage.', 'Oublier le procédé : un matériau n’est intéressant que si on sait le mettre en forme.'],
    'Plumo a cherché un matériau léger, rigide et pas cher pour son nid. Le diagramme d’Ashby lui a répondu : « des brindilles ». 🪶');
  f('si/si1-cao', 'Représenter et concevoir',
    ['La CAO part d’une esquisse 2D contrainte, puis des fonctions : extrusion, révolution, perçage, congé, chanfrein.', 'Le modèle paramétré se met à jour quand on change une cote.', 'Dessin technique : vues normalisées (projection européenne), traits normalisés, coupes hachurées, cotes et tolérances.', 'Schéma cinématique : classes d’équivalence et liaisons normalisées (pivot, glissière, rotule, encastrement…).', 'Un solide libre a 6 degrés de liberté ; chaque liaison en supprime certains.'],
    'Modéliser une poulie en CAO.',
    ['Tracer la demi-section dans une esquisse et la contraindre totalement.', 'Appliquer une révolution autour de l’axe.', 'Ajouter le perçage central et un congé sur les arêtes vives.', 'Renseigner le matériau pour obtenir la masse.'],
    ['Lire le cahier des charges et repérer les fonctions de la pièce.', 'Choisir les fonctions CAO les plus simples et paramétrer les cotes importantes.', 'Vérifier par simulation (interférences, contraintes) avant de fabriquer.'],
    ['Placer la vue de dessus au-dessus de la vue de face (c’est la méthode américaine).', 'Laisser une esquisse non contrainte qui se déforme au moindre changement.', 'Confondre liaison pivot (rotation) et glissière (translation).'],
    'Plumo a modélisé son perchoir en CAO. Il a oublié de le contraindre : à la première bourrasque, l’esquisse s’est envolée. 🌬️');
  f('si/si1-mesure', 'Mesurer et acquérir',
    ['Capteur : étendue de mesure, résolution, sensibilité, temps de réponse.', 'Capteurs analogiques (tension continue), numériques et tout ou rien.', 'Exemples : ultrasons (d = v·t/2), photorésistance, jauge de déformation, codeur incrémental, accéléromètre.', 'Un résultat s’écrit valeur ± incertitude, avec l’unité ; on distingue erreurs aléatoires et systématiques.', 'Conditionnement : pont diviseur, filtrage (moyenne), étalonnage.'],
    'Un capteur à ultrasons mesure un écho de 5,0 ms. Quelle distance ?',
    ['Formule : d = v × t / 2.', 'Conversion : t = 0,005 s, v = 340 m/s.', 'Calcul : d = 340 × 0,005 / 2 = 0,85 m.', 'Vérification : moins d’un mètre, cohérent pour un robot en intérieur.'], CALC,
    ['Oublier de diviser par deux pour un aller-retour.', 'Confondre résolution et précision.', 'Donner un résultat avec trop de chiffres significatifs.'],
    'Plumo a mesuré la hauteur de sa branche au capteur à ultrasons. Résultat : 3,2 ± 0,1 m. Il en est très fier, surtout de l’incertitude. 📏');
  f('si/sit-actionneurs', 'Actionneurs : choisir et dimensionner',
    ['Moteur à courant continu : vitesse liée à la tension, couple proportionnel au courant (C = k·I).', 'Moteurs sans balais, pas à pas (positionnement, 1,8° par pas), asynchrones (industrie, variateur de fréquence), servomoteurs.', 'Vérins pneumatiques : F = p × S.', 'Réducteur : vitesse divisée, couple multiplié (puissance conservée aux pertes près).', 'Puissance P = C·ω ; rendement η = P utile / P absorbée.'],
    'Choisir un moteur pour lever 20 kg à 0,5 m/s avec un treuil de rayon 0,1 m.',
    ['Force : F = m g ≈ 20 × 9,8 = 196 N ; couple au treuil C = F × r ≈ 19,6 N·m.', 'Vitesse angulaire du treuil : ω = v / r = 5 rad/s.', 'Puissance utile : P = C × ω ≈ 98 W.', 'Avec un rendement de 0,8, choisir un moteur d’au moins 125 W, avec réducteur.'], CALC,
    ['Oublier le rendement et sous-dimensionner le moteur.', 'Croire qu’un réducteur augmente à la fois vitesse et couple.', 'Confondre tension (vitesse) et courant (couple).'],
    'Plumo a voulu un réducteur pour ses battements d’ailes : moins de vitesse, plus de couple. Résultat : il plane très lentement, mais avec beaucoup de force. 🦉');
  f('si/sit-donnees', 'Données et intelligence artificielle',
    ['Traitement du signal : moyenne glissante, filtrage, seuillage d’image.', 'Apprentissage supervisé : données étiquetées, entraînement, test ; risque de surapprentissage.', 'Classifieur des k plus proches voisins ; neurone artificiel (somme pondérée + activation), poids ajustés.', 'Évaluation : matrice de confusion, faux positifs et faux négatifs.', 'Enjeux : biais, données personnelles, consommation énergétique, règlement européen sur l’IA (2024).'],
    'Détecter des pièces défectueuses sur une chaîne avec une caméra.',
    ['Collecter et étiqueter des images de pièces bonnes et défectueuses.', 'Séparer les données en entraînement et test, puis entraîner le modèle.', 'Évaluer avec une matrice de confusion : combien de faux négatifs ?', 'Ajuster le seuil selon le coût d’un défaut non détecté.'],
    ['Préparer et vérifier les données (équilibre, biais) avant tout calcul.', 'Mesurer la performance sur des données jamais vues.', 'Interpréter les erreurs selon les conséquences réelles.'],
    ['Évaluer un modèle sur ses propres données d’entraînement.', 'Confondre faux positif et faux négatif.', 'Croire qu’une IA est neutre parce qu’elle calcule.'],
    'Plumo a entraîné une IA à reconnaître les hiboux. Elle a vu 1 000 photos de lui seul : elle pense désormais que tous les hiboux portent ses lunettes. 🤓');
  f('si/sit-robotique', 'Robotique et véhicules autonomes',
    ['Boucle percevoir, décider, agir ; fusion de capteurs (caméra, LIDAR, ultrasons, centrale inertielle).', 'Odométrie : distance = nombre de tours × 2πr ; robot différentiel qui tourne par différence de vitesse.', 'Correcteur PID : P réagit à l’erreur, I annule l’erreur statique, D amortit.', 'Bras robot : 6 axes, modèle géométrique direct et inverse, espace de travail.', 'Sécurité : cobots, vitesse limitée (Ec = ½ m v²), arrêt d’urgence ; niveaux 0 à 5 des véhicules autonomes.'],
    'Un robot mobile doit avancer de 2 m. Ses roues ont un rayon de 0,04 m.',
    ['Périmètre d’une roue : 2π × 0,04 ≈ 0,25 m.', 'Nombre de tours : 2 / 0,25 ≈ 8 tours.', 'Avec un codeur de 500 impulsions par tour : environ 4 000 impulsions.', 'Corriger la dérive avec un autre capteur (centrale inertielle, repères).'], CALC,
    ['Croire l’odométrie parfaite : les roues glissent.', 'Mettre trop d’action intégrale et faire osciller le système.', 'Confondre modèle direct et modèle inverse.'],
    'Plumo a programmé un robot suiveur de ligne. Il a confondu la ligne noire avec son ombre : le robot le suit partout depuis. 🤖');
  f('llcer-anglais/ll1-nouvelle', 'La nouvelle anglophone',
    ['La « short story » : récit bref, peu de personnages, une tension, souvent une chute (O. Henry).', 'Poe : effet unique, narrateur non fiable, gothique (The Tell-Tale Heart, The Masque of the Red Death).', 'Joyce (Dubliners, épiphanie), Mansfield (impressionnisme), Hemingway (théorie de l’iceberg).', 'Carver (minimalisme), Munro (Nobel 2013), Jackson (The Lottery), Gilman (The Yellow Wallpaper).', 'Outils d’analyse : in medias res, point de vue, climax, chute, non-dit.'],
    'Analyser la fin de « The Gift of the Magi ».',
    ['Rappeler la situation : un couple pauvre veut s’offrir des cadeaux de Noël.', 'Montrer l’ironie du retournement : chaque cadeau devient inutile.', 'Dégager le sens : la vraie valeur est le sacrifice, comme les Rois mages.'], LIT,
    ['Résumer l’histoire au lieu de l’analyser.', 'Confondre narrateur et auteur.', 'Oublier que la brièveté est un choix esthétique, pas un défaut.'],
    'Plumo a écrit une nouvelle avec une chute. Le lecteur est tombé de sa chaise : objectif atteint. 📚');
  f('llcer-anglais/ll1-theatre', 'Le théâtre anglophone',
    ['Shakespeare et le Globe (1599) : tragédies (Hamlet, Macbeth, Othello, King Lear) et comédies (A Midsummer Night’s Dream).', 'Le vers de Shakespeare : pentamètre iambique, souvent non rimé (blank verse).', 'Procédés : soliloque, aparté, didascalies, comic relief, quatrième mur.', 'Wilde et Shaw : comédies sociales ; Miller (The Crucible, Death of a Salesman) et Williams (A Streetcar Named Desire).', 'Beckett et l’absurde ; les « Angry Young Men » d’Osborne.'],
    'Analyser le soliloque « To be, or not to be ».',
    ['Situer : Hamlet doute de son action et du sens de la vie.', 'Repérer l’opposition entre agir et souffrir, vivre et mourir.', 'Montrer comment le soliloque nous fait entrer dans sa conscience.'], LIT,
    ['Confondre soliloque (seul) et aparté (au public, en présence d’autres personnages).', 'Oublier que le théâtre est écrit pour la scène.', 'Mélanger Arthur Miller et Tennessee Williams.'],
    'Plumo a joué Hamlet au théâtre du square. Son soliloque : « Hou, or not hou ». Ovation des pigeons. 🎭');
  f('llcer-anglais/llt-poesie', 'La poésie de langue anglaise',
    ['Romantiques : Wordsworth et Coleridge (Lyrical Ballads, 1798), Blake, Keats (odes), Shelley (Ozymandias).', 'Whitman et le vers libre (Leaves of Grass) ; Frost (The Road Not Taken).', 'Harlem Renaissance : Langston Hughes ; Beat Generation : Ginsberg (Howl).', 'Poésie confessionnelle : Plath (Ariel), Lowell, Sexton ; Heaney (Digging), Walcott (Omeros).', 'Outils : rythme, vers libre, enjambement, anaphore, images, voix du « je ».'],
    'Comparer la place du « je » chez Whitman et chez Plath.',
    ['Whitman : un « je » qui s’élargit au peuple et à l’Amérique entière.', 'Plath : un « je » intime, blessé, qui affronte la famille et la mort.', 'Conclure : deux façons de construire et d’exprimer le soi en poésie.'], LIT,
    ['Paraphraser le poème sans analyser sa forme.', 'Confondre le « je » du poème avec la biographie de l’auteur.', 'Citer de très longs passages au lieu de mots clés.'],
    'Plumo a écrit une ode à sa branche préférée. La branche n’a rien dit, mais elle a clairement apprécié. 🌳');
  f('llcer-anglais/llt-monde', 'Littératures du monde anglophone',
    ['Postcolonial : Achebe (Things Fall Apart) répond à Conrad (Heart of Darkness) ; Rushdie (Midnight’s Children).', 'Langue et pouvoir : Ngũgĩ wa Thiong’o choisit le kikuyu ; les « World Englishes ».', 'Réécritures : Jean Rhys (Wide Sargasso Sea) donne une voix à Bertha.', 'Diasporas : Windrush (Andrea Levy, Small Island), Zadie Smith (White Teeth), Mohsin Hamid (Exit West).', 'Concepts : double conscience (Du Bois), hybridité (Bhabha), mémoire de l’esclavage (Morrison, Beloved).'],
    'Comment Things Fall Apart répond-il à Heart of Darkness ?',
    ['Conrad montre l’Afrique vue par un narrateur européen, sans voix africaine.', 'Achebe raconte de l’intérieur une société igbo complexe, avec ses lois et ses conflits.', 'La colonisation apparaît comme une destruction culturelle : le titre dit que « tout s’effondre ».'], LIT,
    ['Présenter la colonisation sans le point de vue des colonisés.', 'Confondre Nigeria (Achebe) et Kenya (Ngũgĩ).', 'Réduire l’identité à une seule appartenance.'],
    'Plumo a écrit ses mémoires de migrant : « Du chêne au platane, un hibou entre deux arbres ». Grand succès dans le square. 🌍');
})();
