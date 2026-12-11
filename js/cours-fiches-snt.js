// Ami des mots — v13.80 : fiches de cours de SNT (sciences numériques et technologie, 2nde), une par thème du programme (js/mat-snt.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('snt/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('snt-internet', 'Internet',
    ['Internet est un réseau mondial de réseaux, né d’ARPANET en 1969 ; il est décentralisé.', 'Les données voyagent en paquets ; le protocole IP les adresse, TCP vérifie qu’ils arrivent tous et dans l’ordre.', 'Une adresse IPv4 compte 32 bits (4 octets) ; IPv6 en compte 128.', 'Le DNS traduit un nom de domaine en adresse IP ; les routeurs acheminent les paquets.', 'Le débit se mesure en bits par seconde ; durée d’un téléchargement = taille ÷ débit.'],
    'Combien de temps faut-il pour télécharger une vidéo de 1,5 Go avec un débit de 30 Mo/s ?',
    ['Convertir dans la même unité : 1,5 Go = 1 500 Mo.', 'Appliquer la formule : durée = taille ÷ débit.', 'Calculer : 1 500 ÷ 30 = 50 secondes.', 'Vérifier l’ordre de grandeur : moins d’une minute, c’est cohérent pour la fibre.'],
    ['Toujours vérifier les unités (Mo ou Mbit, Go ou Mo) avant de calculer.', 'Distinguer Internet (le réseau) et le Web (un service).', 'Décrire le trajet d’une donnée étape par étape : DNS, paquets, routeurs, serveur.'],
    ['Confondre octet (o) et bit (b) : 1 octet = 8 bits.', 'Croire qu’Internet passe surtout par satellite : ce sont surtout des câbles.', 'Croire que le numérique ne pollue pas.'],
    'Plumo a essayé d’envoyer une plume par Internet. Elle est arrivée en 4 000 paquets, et toujours aussi légère. 🪶');
  f('snt-web', 'Le Web',
    ['Le Web, inventé par Tim Berners-Lee en 1989 au CERN, est un ensemble de pages reliées par des liens hypertextes.', 'Une page est écrite en HTML (structure) et mise en forme en CSS (apparence).', 'Le navigateur (client) envoie une requête HTTP ; le serveur répond ; HTTPS chiffre les échanges.', 'Une URL contient le protocole, le nom de domaine et le chemin de la ressource.', 'Les moteurs de recherche explorent, indexent et classent les pages ; il faut vérifier les sources et respecter le droit d’auteur.'],
    'Que se passe-t-il entre le moment où tu tapes une adresse et celui où la page s’affiche ?',
    ['Le navigateur demande au DNS l’adresse IP correspondant au nom de domaine.', 'Il envoie une requête HTTP (ou HTTPS) au serveur.', 'Le serveur répond avec le HTML, le CSS et les images.', 'Le navigateur assemble le tout et affiche la page.'],
    ['Repérer les parties d’une URL avant de répondre.', 'Dire qui est le client et qui est le serveur.', 'Pour une information, vérifier l’auteur, la date et croiser les sources.'],
    ['Croire que HTTPS garantit qu’un site est honnête : il garantit seulement le chiffrement.', 'Croire qu’une image trouvée en ligne est libre de droits.', 'Confondre HTML (structure) et CSS (style).'],
    'Plumo a créé son site web. Une seule page, un seul lien… vers lui-même. Le référencement reste à travailler. 🕸️');
  f('snt-reseaux-sociaux', 'Les réseaux sociaux',
    ['Un réseau social se modélise par un graphe : sommets (personnes) et arêtes (liens).', 'Degré d’un sommet, distance entre deux sommets, diamètre, centre : des outils pour analyser le graphe.', 'Expérience de Milgram (1967) : le monde est « petit », environ six intermédiaires.', 'Modèle économique : publicité ciblée grâce aux données ; algorithmes qui retiennent l’attention, bulles de filtres.', 'Identité numérique, e-réputation, droit à l’image, cyberharcèlement : le 3018 aide les victimes.'],
    'Dans un groupe, A connaît B et C ; B connaît D ; C connaît D ; D connaît E. Quelle est la distance entre A et E ?',
    ['Dessiner le graphe : A–B, A–C, B–D, C–D, D–E.', 'Chercher les chemins de A à E : A–B–D–E ou A–C–D–E.', 'Compter les arêtes du plus court : 3.', 'Conclure : la distance entre A et E vaut 3.'],
    ['Toujours dessiner le graphe avant de calculer.', 'La distance compte les arêtes du chemin le plus court, pas les sommets.', 'Relier chaque notion technique à un enjeu : vie privée, information, harcèlement.'],
    ['Compter les sommets au lieu des arêtes.', 'Croire qu’un réseau gratuit ne gagne pas d’argent.', 'Partager un message de harcèlement « pour rire » : c’est y participer.'],
    'Plumo a 12 abonnés. Dont 11 comptes de sa grand-mère. Il dit que c’est une communauté très soudée. 👵');
  f('snt-donnees', 'Les données structurées et leur traitement',
    ['Une donnée structurée suit un format précis, souvent une table : colonnes = descripteurs, lignes = enregistrements.', 'Le format CSV sépare les valeurs par des virgules ou des points-virgules.', 'Trier, filtrer, supprimer les doublons, calculer : les traitements de base avec un tableur ou Python.', 'Métadonnées, open data, cloud et centres de données.', 'Données personnelles : le RGPD (2018) et la CNIL protègent la vie privée (consentement, accès, effacement).'],
    'Une table liste 1 200 élèves avec 6 descripteurs. On garde seulement ceux de seconde, soit 400 lignes. Combien de valeurs reste-t-il ?',
    ['Identifier l’opération : c’est un filtre sur les lignes.', 'Le nombre de colonnes ne change pas : 6.', 'Calculer : 400 × 6 = 2 400 valeurs.', 'Comparer : avant le filtre, il y en avait 1 200 × 6 = 7 200.'],
    ['Repérer ce qui est une ligne et ce qui est une colonne.', 'Dire précisément quel traitement on applique : tri, filtre, calcul.', 'Pour une donnée personnelle, se demander qui la collecte et pourquoi.'],
    ['Confondre trier (changer l’ordre) et filtrer (garder certaines lignes).', 'Croire que seul le nom est une donnée personnelle.', 'Oublier que les photos contiennent des métadonnées.'],
    'Plumo a trié ses amis par ordre de gentillesse. Il s’est classé premier. Méthode à revoir. 📊');
  f('snt-localisation', 'Localisation, cartographie et mobilité',
    ['GPS (États-Unis), Galileo (Europe), GLONASS (Russie), BeiDou (Chine) : des satellites à environ 20 200 km d’altitude.', 'Le récepteur mesure la durée du signal : distance = vitesse de la lumière × durée.', 'Il faut au moins 4 satellites : trois pour la position, un pour l’horloge (trilatération).', 'Une position s’exprime en latitude et longitude ; une carte a une échelle.', 'Un réseau routier est un graphe pondéré ; l’algorithme de Dijkstra trouve le plus court chemin.'],
    'Sur une carte au 1/50 000, deux villages sont à 6 cm l’un de l’autre. Quelle est la distance réelle ?',
    ['Comprendre l’échelle : 1 cm sur la carte = 50 000 cm en réalité.', 'Multiplier : 6 × 50 000 = 300 000 cm.', 'Convertir : 300 000 cm = 3 000 m = 3 km.', 'Vérifier : 3 km entre deux villages, c’est plausible.'],
    ['Convertir les unités pas à pas : cm, m, km.', 'Pour le GPS, écrire la formule distance = vitesse × durée.', 'Pour un itinéraire, dessiner le graphe avec les poids.'],
    ['Croire qu’un seul satellite suffit.', 'Confondre latitude (nord-sud) et longitude (est-ouest).', 'Oublier que la géolocalisation révèle beaucoup sur la vie privée.'],
    'Plumo a activé le GPS pour retrouver son nid. Résultat : « Vous êtes arrivé ». Il était déjà dedans. 🧭');
  f('snt-embarque', 'Informatique embarquée et objets connectés',
    ['Un système embarqué est un ordinateur intégré dans un objet : voiture, électroménager, montre, robot.', 'Capteurs (entrées) mesurent ; actionneurs (sorties) agissent ; un microcontrôleur exécute le programme.', 'L’interface homme-machine permet de dialoguer avec l’objet : écran, boutons, voix.', 'Le programme tourne en boucle : lire les capteurs, décider avec des conditions, commander les actionneurs.', 'Objets connectés : pratiques, mais enjeux de sécurité (mots de passe) et de vie privée.'],
    'Écrire l’algorithme d’un éclairage automatique de couloir.',
    ['Identifier le capteur : un détecteur de mouvement et un capteur de luminosité.', 'Identifier l’actionneur : la lampe.', 'Écrire la condition : si mouvement et luminosité < seuil, allumer la lampe pendant 2 minutes.', 'Placer le tout dans une boucle infinie pour réagir à chaque passage.'],
    ['Classer chaque élément : capteur, actionneur ou interface.', 'Écrire l’algorithme avec « si… alors… sinon » dans une boucle.', 'Penser aux risques : sécurité, données, consommation.'],
    ['Confondre capteur (mesure) et actionneur (action).', 'Garder le mot de passe par défaut d’un objet connecté.', 'Oublier la boucle : sans elle, l’objet ne réagit qu’une fois.'],
    'Plumo a installé un capteur de faim. Il se déclenche toutes les dix minutes. Le capteur fonctionne parfaitement. 🍪');
  f('snt-photo', 'La photographie numérique',
    ['Une image numérique est faite de pixels ; la définition est leur nombre (largeur × hauteur).', 'La résolution est le nombre de pixels par pouce (ppp) à l’impression.', 'Couleurs en RVB : 3 composantes de 8 bits, 256 niveaux chacune, environ 16,7 millions de couleurs.', 'Poids sans compression = nombre de pixels × 3 octets ; JPEG compresse avec perte, PNG sans perte.', 'Capteur, matrice de Bayer et algorithmes (HDR, mode nuit) : la photo est aussi un calcul ; les métadonnées EXIF peuvent révéler le lieu.'],
    'Quel est le poids, sans compression, d’une photo de 3 000 × 2 000 pixels en RVB 24 bits ?',
    ['Calculer le nombre de pixels : 3 000 × 2 000 = 6 millions.', 'Chaque pixel occupe 24 bits, soit 3 octets.', 'Multiplier : 6 millions × 3 = 18 millions d’octets.', 'Conclure : environ 18 Mo, d’où l’intérêt de la compression JPEG.'],
    ['Distinguer définition (pixels) et résolution (pixels par pouce).', 'Convertir bits en octets : diviser par 8.', 'Pour une couleur, raisonner composante par composante (R, V, B).'],
    ['Confondre définition et résolution.', 'Additionner les niveaux de couleur au lieu de les multiplier.', 'Publier une photo sans penser aux métadonnées de localisation.'],
    'Plumo a pris un selfie en 48 mégapixels. On voit chaque plume. Il regrette un peu. 📸');
})();
