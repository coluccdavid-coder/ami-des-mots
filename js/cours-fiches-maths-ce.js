// Ami des mots — v13.94 : fiches de cours des maths de CE1 et de CE2 (cycle 2), une par chapitre de js/maths-primaire-ce.js.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  // ═════════ CE1 ═════════
  f('maths/CE1-nombres', 'Les nombres jusqu’à 1 000',
    ['Un nombre s’écrit avec des chiffres ; la place du chiffre donne sa valeur : unités, dizaines, centaines.', '10 unités font 1 dizaine ; 10 dizaines font 1 centaine ; 10 centaines font 1 000.', '347, c’est 3 centaines, 4 dizaines et 7 unités : 300 + 40 + 7.', 'Pour comparer : on regarde d’abord les centaines, puis les dizaines, puis les unités.', 'Après 199 vient 200 : les 9 deviennent des 0 et le chiffre d’à côté augmente de 1.'],
    'Écris le nombre qui a 6 centaines, 0 dizaine et 8 unités.',
    ['6 centaines = 600.', '0 dizaine = 0.', '8 unités = 8.', '600 + 0 + 8 = 608 : le zéro garde la place des dizaines.'],
    ['Range le nombre dans un tableau : centaines, dizaines, unités.', 'Lis le nombre à voix haute pour vérifier.', 'Pour comparer, aligne les deux nombres.'],
    ['Oublier le zéro : écrire 68 au lieu de 608.', 'Croire que 98 est plus grand que 102 parce que 9 > 1.', 'Confondre le chiffre des dizaines et celui des unités.'],
    'Plumo a voulu écrire 608 sans le zéro. Le 6 a perdu sa maison et a atterri chez les dizaines. 🏠');
  f('maths/CE1-addsous', 'Additionner et soustraire',
    ['Additionner, c’est réunir ou ajouter ; soustraire, c’est enlever ou chercher un écart.', 'On pose l’opération en alignant les unités sous les unités, les dizaines sous les dizaines.', 'Quand les unités dépassent 9, on fait une retenue : 10 unités deviennent 1 dizaine.', 'Pour soustraire quand le chiffre du haut est trop petit, on échange 1 dizaine contre 10 unités.', 'On vérifie une soustraction par une addition : 52 − 17 = 35, car 35 + 17 = 52.'],
    'Calcule 47 + 38 en posant l’addition.',
    ['Unités : 7 + 8 = 15 ; on écrit 5 et on retient 1 dizaine.', 'Dizaines : 4 + 3 + 1 (la retenue) = 8.', 'Résultat : 85.', 'Vérification rapide : 47 + 38, c’est presque 50 + 40 = 90, donc 85 est cohérent.'],
    ['Aligne toujours les unités à droite.', 'Écris la retenue en petit au-dessus de la colonne suivante.', 'Vérifie avec l’opération inverse.'],
    ['Oublier la retenue.', 'Soustraire le petit chiffre du grand dans chaque colonne, même à l’envers.', 'Additionner au lieu de soustraire quand on « perd » des objets.'],
    'Plumo a oublié sa retenue. Elle l’attend encore, toute seule, en haut de la colonne. 🎈');
  f('maths/CE1-calcul-mental', 'Calcul mental : compléments, doubles, moitiés',
    ['Les compléments à 10 : 1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5.', 'Les compléments à 100 avec les dizaines : 30 + 70, 40 + 60…', 'Le double d’un nombre, c’est ce nombre ajouté à lui-même : le double de 14 est 28.', 'La moitié, c’est partager en deux parts égales : la moitié de 18 est 9.', 'Ajouter 9, c’est ajouter 10 puis enlever 1.'],
    'Calcule de tête 37 + 9.',
    ['On ajoute 10 : 37 + 10 = 47.', 'On enlève 1 : 47 − 1 = 46.', 'Donc 37 + 9 = 46.'],
    ['Apprends les compléments à 10 par cœur.', 'Pour un double, sépare dizaines et unités : double de 24 = 40 + 8.', 'Vérifie une moitié en faisant le double.'],
    ['Confondre double et moitié.', 'Ajouter 10 sans enlever 1 pour + 9.', 'Ajouter au lieu de chercher le complément.'],
    'Plumo a demandé la moitié du gâteau. On lui a donné le double. Il n’a pas réclamé. 🍰');
  f('maths/CE1-multiplication', 'Découvrir la multiplication',
    ['Multiplier, c’est ajouter plusieurs fois le même nombre : 4 + 4 + 4 = 3 × 4.', 'On lit 3 × 4 : « 3 fois 4 ».', 'Tables à connaître au CE1 : 2, 3, 4, 5 et 10.', 'L’ordre ne change pas le résultat : 3 × 4 = 4 × 3 = 12.', 'Pour un problème de paquets égaux : nombre de paquets × nombre dans chaque paquet.'],
    'Il y a 5 boîtes de 4 crayons. Combien de crayons en tout ?',
    ['On a 5 paquets de 4.', '4 + 4 + 4 + 4 + 4 = 20.', 'C’est plus rapide avec la table de 4 : 5 × 4 = 20 crayons.'],
    ['Récite les tables chaque jour, un peu.', 'Utilise ce que tu sais : 5 × 4, c’est la moitié de 10 × 4.', 'Dessine les paquets si tu hésites.'],
    ['Ajouter les deux nombres au lieu de les multiplier.', 'Se tromper d’une ligne dans la table.', 'Oublier qu’on peut inverser l’ordre.'],
    'Plumo a fait 5 + 4 pour compter ses crayons. Il lui en manquait onze pour colorier le dessin. ✏️');
  f('maths/CE1-mesures', 'Mesures : mètres, euros et heures',
    ['1 mètre = 100 centimètres ; on mesure avec une règle ou un mètre ruban.', '1 euro = 100 centimes ; on utilise des pièces et des billets de 5, 10, 20, 50 euros.', 'Pour rendre la monnaie, on cherche ce qui manque pour aller du prix au billet.', 'Une journée dure 24 heures ; 1 heure = 60 minutes.', 'Pour trouver une heure de fin, on ajoute la durée à l’heure de début.'],
    'Tu paies un livre à 13 € avec un billet de 20 €. Combien te rend-on ?',
    ['On cherche ce qui manque de 13 à 20.', '13 + 7 = 20.', 'On te rend 7 €.'],
    ['Vérifie toujours l’unité de la réponse (cm, m, €, h).', 'Pour la monnaie, compte en avançant à partir du prix.', 'Pour les heures, avance sur une horloge.'],
    ['Confondre centimètres et mètres.', 'Additionner le prix et le billet.', 'Oublier qu’une heure fait 60 minutes, pas 100.'],
    'Plumo a voulu payer avec une feuille de dessin en forme de billet. La boulangère a aimé le dessin, pas le paiement. 🎨');
  // ═════════ CE2 ═════════
  f('maths/CE2-nombres', 'Les nombres jusqu’à 10 000',
    ['Les milliers s’ajoutent aux centaines, dizaines et unités : 10 centaines font 1 millier.', '4 382 = 4 milliers + 3 centaines + 8 dizaines + 2 unités.', 'On laisse un petit espace entre les milliers et les centaines : 4 382.', 'Pour comparer, on regarde le nombre de chiffres, puis les chiffres de gauche à droite.', 'Après 4 999 vient 5 000.'],
    'Range du plus petit au plus grand : 3 095, 3 509, 3 059.',
    ['Les trois nombres ont 3 milliers.', 'On compare les centaines : 0, 5, 0 ; 3 509 est le plus grand.', 'Entre 3 095 et 3 059, on compare les dizaines : 9 > 5.', 'Ordre : 3 059 < 3 095 < 3 509.'],
    ['Utilise un tableau de numération avec la colonne des milliers.', 'Compare toujours de gauche à droite.', 'Lis le nombre à voix haute en séparant les milliers.'],
    ['Oublier un zéro qui garde une place.', 'Comparer par le dernier chiffre.', 'Confondre 3 095 et 3 509.'],
    'Plumo a rangé 3 509 avant 3 059 parce que « 9, c’est beaucoup ». Les milliers ont souri. 😄');
  f('maths/CE2-addsous', 'Addition et soustraction posées',
    ['On pose en alignant les chiffres de même rang : unités, dizaines, centaines, milliers.', 'Addition : on commence par les unités et on reporte les retenues.', 'Soustraction : si le chiffre du haut est trop petit, on échange une dizaine (ou une centaine) contre 10.', 'On estime d’abord le résultat avec des nombres ronds.', 'On vérifie une soustraction par l’addition.'],
    'Calcule 1 304 − 586.',
    ['Unités : 4 − 6 impossible, on échange : 14 − 6 = 8.', 'Dizaines : il reste 9 dizaines (après échange avec les centaines), 9 − 8 = 1.', 'Centaines : il reste 2 centaines, échange avec le millier : 12 − 5 = 7.', 'Résultat : 718. Vérification : 718 + 586 = 1 304.'],
    ['Estime avant de calculer : 1 300 − 600 ≈ 700.', 'Écris les échanges proprement.', 'Vérifie par l’addition.'],
    ['Faire « petit moins grand » dans une colonne.', 'Oublier les retenues de l’addition.', 'Mal aligner les nombres.'],
    'Plumo a soustrait à l’envers dans chaque colonne. Le résultat est parti en vacances sans prévenir. 🏖️');
  f('maths/CE2-multiplication', 'Multiplier : tables, ×10, ×100 et multiplication posée',
    ['Au CE2, on connaît toutes les tables, de 2 à 9.', 'Multiplier par 10, c’est écrire un 0 à droite ; par 100, deux 0 : 34 × 10 = 340, 34 × 100 = 3 400.', 'Multiplication posée par un chiffre : on multiplie les unités, puis les dizaines, puis les centaines, en ajoutant les retenues.', 'Pour un problème : nombre de groupes × nombre par groupe.', 'On estime : 48 × 5, c’est environ 50 × 5 = 250.'],
    'Calcule 47 × 6.',
    ['Unités : 7 × 6 = 42 ; on écrit 2 et on retient 4.', 'Dizaines : 4 × 6 = 24, plus la retenue 4 : 28.', 'Résultat : 282.', 'Estimation : 50 × 6 = 300, le résultat est cohérent.'],
    ['Révise une table par jour.', 'Écris les retenues au-dessus.', 'Estime pour vérifier l’ordre de grandeur.'],
    ['Oublier d’ajouter la retenue.', 'Écrire trop ou pas assez de zéros.', 'Confondre × et +.'],
    'Plumo a multiplié par 100 en ajoutant trois zéros. Son nombre s’est senti dix fois trop important. 🎩');
  f('maths/CE2-division', 'Partager et grouper : premières divisions',
    ['Partager équitablement : chacun reçoit la même part.', 'Grouper : on cherche combien de groupes de même taille on peut faire.', 'On s’aide des tables : 24 partagé entre 6, c’est 4, car 6 × 4 = 24.', 'Parfois il reste quelque chose : le reste est toujours plus petit que la taille d’un groupe.', '27 œufs par boîtes de 6 : 4 boîtes (24 œufs) et il reste 3 œufs.'],
    'On range 38 billes par sachets de 5. Combien de sachets pleins, et combien de billes restent ?',
    ['On cherche dans la table de 5 le plus grand résultat sans dépasser 38 : 5 × 7 = 35.', 'On peut faire 7 sachets pleins.', 'Reste : 38 − 35 = 3 billes.', 'Le reste 3 est plus petit que 5 : c’est correct.'],
    ['Cherche dans la table du diviseur.', 'Vérifie : groupes × taille + reste = total.', 'Le reste doit être plus petit que la taille d’un groupe.'],
    ['Oublier le reste.', 'Laisser un reste plus grand que la taille d’un groupe.', 'Multiplier au lieu de partager.'],
    'Plumo a partagé 12 bonbons entre 3 amis : 11 pour lui, 1 pour les autres. La division n’a pas validé. 🍬');
  f('maths/CE2-fractions-mesures', 'Moitié, tiers, quart et conversions de mesures',
    ['La moitié : partager en 2 parts égales ; le tiers : en 3 ; le quart : en 4.', 'Le quart de 20, c’est 20 ÷ 4 = 5.', '1 km = 1 000 m ; 1 m = 100 cm.', '1 kg = 1 000 g.', '1 h = 60 min : 1 h 15 min = 75 min.'],
    'Combien de minutes dans 2 h 20 min ?',
    ['1 h = 60 min, donc 2 h = 120 min.', 'On ajoute les 20 minutes.', '120 + 20 = 140 minutes.'],
    ['Pour une fraction d’une quantité, divise par le nombre de parts.', 'Pour convertir, rappelle-toi l’égalité de base (1 km = 1 000 m).', 'Écris toujours l’unité dans la réponse.'],
    ['Croire qu’une heure fait 100 minutes.', 'Confondre le tiers et le quart.', 'Multiplier au lieu de diviser pour une fraction.'],
    'Plumo a mangé le quart de la pizza… quatre fois. Le reste de la famille a fait le calcul. 🍕');
  // ═════════ v13.94 (suite) : problèmes, géométrie, données ═════════
  f('maths/CE1-problemes', 'Résoudre des problèmes',
    ['On lit l’énoncé deux fois et on repère la question.', 'On cherche si l’on ajoute (gagner, monter, en plus), si l’on enlève (perdre, descendre) ou si l’on cherche un écart (« de combien de plus »).', 'Des paquets égaux : on multiplie (3 paquets de 4 = 3 × 4).', 'Un problème peut avoir deux étapes : on fait la première, puis la seconde.', 'On écrit une phrase réponse avec l’unité.'],
    'Dans un train, il y a 32 voyageurs. 8 descendent et 5 montent. Combien sont-ils maintenant ?',
    ['Ceux qui descendent, on les enlève : 32 − 8 = 24.', 'Ceux qui montent, on les ajoute : 24 + 5 = 29.', 'Phrase réponse : il y a 29 voyageurs dans le train.'],
    ['Souligne la question.', 'Fais un petit dessin ou un schéma.', 'Vérifie que le résultat est vraisemblable.'],
    ['Ajouter tous les nombres de l’énoncé sans réfléchir.', 'Oublier la deuxième étape.', 'Oublier l’unité dans la réponse.'],
    'Plumo a additionné le nombre de voyageurs et le numéro du train. Le contrôleur a demandé à revoir le calcul. 🚆');
  f('maths/CE1-geometrie', 'Figures, solides et outils de géométrie',
    ['Le carré : 4 côtés égaux et 4 angles droits ; le rectangle : 4 angles droits, côtés opposés égaux.', 'Le triangle a 3 côtés ; le cercle n’a pas de côté droit.', 'Le cube a 6 faces carrées.', 'La règle trace des traits droits ; l’équerre vérifie les angles droits.', 'Une figure se reconnaît à ses propriétés, même si on la tourne.'],
    'Une figure a 4 côtés et 4 angles droits, mais ses côtés ne sont pas tous égaux. Laquelle est-ce ?',
    ['Elle a 4 côtés : c’est un quadrilatère.', 'Elle a 4 angles droits : carré ou rectangle.', 'Ses côtés ne sont pas tous égaux : ce n’est pas un carré.', 'C’est donc un rectangle.'],
    ['Compte les côtés et les sommets.', 'Vérifie les angles droits à l’équerre.', 'Mesure les côtés à la règle.'],
    ['Croire qu’un carré tourné devient un losange.', 'Confondre la règle et l’équerre.', 'Compter les faces d’un cube en oubliant celle du dessous.'],
    'Plumo a voulu tracer un cercle à la règle. Il a obtenu un très bel octogone un peu tremblant. ⭕');
  f('maths/CE1-donnees', 'Lire un tableau et un graphique',
    ['Un tableau range des informations en lignes et en colonnes.', 'Pour lire une case, on croise la bonne ligne et la bonne colonne.', 'Un graphique en barres montre des quantités : plus la barre est haute, plus il y en a.', 'Sur un graphique, on regarde ce que vaut un carreau.', 'Pour comparer, on cherche l’écart par une soustraction.'],
    'Lundi, 12 enfants mangent à la cantine, mardi 15 et jeudi 9. Combien en tout ces trois jours ?',
    ['On relève les trois nombres du tableau : 12, 15 et 9.', 'On les additionne : 12 + 15 = 27, puis 27 + 9 = 36.', 'Il y a eu 36 repas en tout.'],
    ['Lis le titre du tableau et des colonnes.', 'Suis la ligne avec le doigt.', 'Relis la question : un total, une valeur ou un écart ?'],
    ['Lire une seule case quand il faut tout additionner.', 'Oublier ce que vaut un carreau.', 'Additionner au lieu de chercher un écart.'],
    'Plumo a lu le graphique à l’envers. Selon lui, la barre la plus basse avait gagné. 📊');
  f('maths/CE2-problemes', 'Problèmes en une ou deux étapes',
    ['On identifie la question, puis les données utiles ; certaines données ne servent à rien.', 'Les mots « de plus », « de moins » indiquent souvent une comparaison.', 'Des groupes égaux : multiplication ; un partage équitable : division.', 'Quand on range dans des cars ou des boîtes, le reste peut obliger à en prendre un de plus.', 'On vérifie que la réponse est vraisemblable et on écrit l’unité.'],
    'Un car a 25 places. Il faut transporter 58 élèves. Combien de cars faut-il ?',
    ['2 cars : 2 × 25 = 50 places, il reste 8 élèves.', 'Les 8 élèves restants ont besoin d’un car de plus.', 'Il faut donc 3 cars.'],
    ['Barre les données inutiles.', 'Écris les calculs étape par étape.', 'Relis la question avant d’écrire la réponse.'],
    ['Utiliser une donnée inutile.', 'Oublier les élèves du reste.', 'Faire une seule étape quand il en faut deux.'],
    'Plumo a pris 2 cars pour 58 élèves. Huit enfants ont dû suivre en trottinette. 🛴');
  f('maths/CE2-geometrie', 'Polygones, cercle, solides et symétrie',
    ['Polygones : triangle (3 côtés), quadrilatère (4), pentagone (5), hexagone (6).', 'Le losange a 4 côtés égaux ; le carré est un losange avec 4 angles droits.', 'Le compas trace un cercle : tous ses points sont à la même distance du centre.', 'Le cube a 6 faces, 12 arêtes et 8 sommets ; le pavé droit a 6 faces rectangulaires.', 'Une figure symétrique se superpose à elle-même quand on la plie le long de son axe.'],
    'Combien de sommets a un pavé droit ?',
    ['On compte les sommets du dessus : 4.', 'On compte ceux du dessous : 4.', '4 + 4 = 8 sommets.'],
    ['Nomme une figure grâce à ses propriétés.', 'Pour un solide, compte faces, arêtes et sommets séparément.', 'Pour la symétrie, imagine le pliage.'],
    ['Confondre arêtes et sommets.', 'Croire qu’un losange a toujours des angles droits.', 'Tracer un cercle sans garder l’écartement du compas.'],
    'Plumo a plié son dessin pour vérifier la symétrie. Le papillon s’est envolé, le chien est resté de travers. 🦋');
  f('maths/CE2-donnees', 'Tableaux et diagrammes en barres',
    ['Un tableau à double entrée se lit en croisant une ligne et une colonne.', 'Dans un diagramme en barres, chaque carreau a une valeur (l’échelle) : 1, 2, 5 ou 10.', 'Valeur d’une barre = nombre de carreaux × valeur d’un carreau.', 'Pour comparer deux barres, on calcule l’écart.', 'Pour un total, on additionne toutes les valeurs utiles.'],
    'Chaque carreau vaut 5 élèves. La barre du foot monte à 7 carreaux. Combien d’élèves ont choisi le foot ?',
    ['On lit l’échelle : un carreau = 5 élèves.', 'On compte les carreaux : 7.', '7 × 5 = 35 élèves.'],
    ['Lis d’abord l’échelle du graphique.', 'Pose les calculs.', 'Vérifie l’ordre de grandeur.'],
    ['Compter les carreaux sans les multiplier par l’échelle.', 'Confondre total et écart.', 'Lire la mauvaise ligne du tableau.'],
    'Plumo a dit que 7 carreaux, c’est 7 élèves. L’échelle, vexée, est restée en bas de l’affiche. 📏');
})();
