// Ami des mots — v13.84 : fiches de cours de sciences et technologie de 6e (objets techniques, rangés en physique-chimie), une par chapitre de js/mat-techno-6e.js.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('physique/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('t6-objets', 'Objets techniques, besoins et évolution',
    ['Un objet technique est fabriqué par l’être humain pour répondre à un besoin.', 'Sa fonction d’usage dit à quoi il sert (un verbe : éclairer, couper, protéger) ; sa fonction d’estime, pourquoi il plaît.', 'Une famille d’objets répond au même besoin avec des solutions différentes (sablier, horloge, montre).', 'Les objets évoluent grâce aux nouvelles techniques, aux nouveaux matériaux et aux nouveaux besoins.', 'Le cycle de vie : matières premières, fabrication, transport, utilisation, fin de vie (réparer, réutiliser, recycler).'],
    'Présente l’évolution des objets qui servent à mesurer le temps.',
    ['Identifier le besoin commun : mesurer le temps.', 'Classer les objets dans l’ordre : cadran solaire, clepsydre, sablier, horloge mécanique, montre à quartz, smartphone.', 'Pour chaque objet, noter la source d’énergie et le matériau principal.', 'Conclure : la précision augmente, la taille diminue, de nouvelles fonctions apparaissent.'],
    ['Exprimer la fonction d’usage avec un verbe à l’infinitif.', 'Construire une frise chronologique pour l’évolution d’un objet.', 'Faire un croquis légendé avant un démontage.'],
    ['Confondre fonction d’usage et fonction d’estime.', 'Croire qu’un objet technique est forcément électronique.', 'Oublier la fin de vie dans le cycle de vie.'],
    'Plumo a démonté un réveil pour comprendre. Il sait maintenant qu’il reste trois vis en trop. ⏰');

  f('t6-materiaux', 'Les matériaux et leurs propriétés',
    ['Familles de matériaux : métaux, matières plastiques, matériaux organiques (bois, coton, cuir), céramiques et verre.', 'Chaque matériau vient d’une matière première : pétrole pour les plastiques, sable pour le verre, minerai pour les métaux, argile pour la céramique.', 'Propriétés : conducteur ou isolant (électricité, chaleur), transparent, élastique, magnétique (le fer), résistance à la rouille.', 'On choisit un matériau selon les propriétés dont l’objet a besoin.', 'Fin de vie : recyclable (verre, aluminium), biodégradable (bois, papier) ; trier ses déchets.'],
    'Choisis les matériaux d’une casserole et explique pourquoi.',
    ['Le fond doit chauffer vite : métal, bon conducteur de chaleur.', 'Le manche ne doit pas brûler la main : plastique ou bois, isolants thermiques.', 'Le couvercle peut être en verre pour voir la cuisson : transparent et résistant à la chaleur.', 'Vérifier la fin de vie : le métal se recycle.'],
    ['Faire un tableau : matériau, propriété, usage.', 'Tester une propriété par une expérience (circuit, aimant, eau).', 'Toujours relier le choix du matériau à la fonction de l’objet.'],
    ['Croire que l’aluminium est attiré par un aimant.', 'Confondre conducteur électrique et conducteur de chaleur (souvent les mêmes, mais ce sont deux propriétés).', 'Mettre le verre dans la poubelle des emballages au lieu du conteneur à verre.'],
    'Plumo a testé si une plume conduit le courant. La lampe est restée éteinte, la plume est restée fière. 🪶');

  f('t6-energie', 'Énergie et mouvements dans les objets',
    ['Sources d’énergie renouvelables (soleil, vent, eau) et non renouvelables (pétrole, charbon, gaz, uranium).', 'Les objets transforment l’énergie : un moteur transforme l’électricité en mouvement, une lampe en lumière, un panneau solaire la lumière en électricité.', 'Chaîne d’énergie simplifiée : source, transformation, utilisation.', 'Circuit électrique : il faut un générateur et une boucle fermée ; l’interrupteur ouvre ou ferme le circuit.', 'Mouvements : rotation (roue), translation (tiroir) ; transmission par chaîne, engrenages, leviers.'],
    'Décris la chaîne d’énergie d’un ventilateur à piles.',
    ['Source : les piles, qui stockent de l’énergie chimique.', 'Commande : l’interrupteur ferme le circuit.', 'Transformation : le moteur transforme l’énergie électrique en mouvement de rotation (et un peu de chaleur).', 'Utilisation : l’hélice tourne et brasse l’air.'],
    ['Dessiner un schéma avec les symboles normalisés (pile, lampe, moteur, interrupteur).', 'Nommer à chaque fois l’énergie reçue et l’énergie produite.', 'Ne faire des expériences qu’avec des piles, jamais avec le secteur.'],
    ['Croire qu’une énergie « disparaît » : elle se transforme, souvent en chaleur.', 'Penser que le soleil est une énergie non renouvelable.', 'Laisser un circuit ouvert en s’étonnant que la lampe ne s’allume pas.'],
    'Plumo a voulu fabriquer une éolienne avec ses plumes. Il a surtout produit beaucoup de courants d’air. 🌬️');

  f('t6-numerique', 'Informatique, programmation et réseaux',
    ['Un ordinateur a du matériel (ce qu’on touche) et des logiciels (les programmes).', 'Périphériques d’entrée (clavier, souris, micro) et de sortie (écran, imprimante, haut-parleurs).', 'Un algorithme est une suite d’étapes ; un programme le traduit pour la machine (Scratch : blocs, boucles « répéter », conditions « si … alors »).', 'Un réseau relie des appareils ; Internet relie des réseaux du monde entier ; la box (routeur) connecte la maison.', 'Sécurité : mot de passe secret, pas d’informations personnelles aux inconnus, vérifier ses sources.'],
    'Écris un programme Scratch qui trace un carré.',
    ['Commencer par « quand le drapeau vert est cliqué » puis « stylo en position d’écriture ».', 'Mettre un bloc « répéter 4 fois ».', 'À l’intérieur : « avancer de 100 » puis « tourner de 90 degrés ».', 'Tester, puis corriger si le carré n’est pas fermé (déboguer).'],
    ['Écrire l’algorithme en français avant de programmer.', 'Tester petit à petit et corriger un bug à la fois.', 'Nommer et ranger ses fichiers dans des dossiers.'],
    ['Confondre Internet (le réseau) et le Web (un service).', 'Confondre périphérique d’entrée et de sortie.', 'Partager son mot de passe avec un camarade.'],
    'Plumo a programmé un lutin pour qu’il danse. Le lutin danse mieux que lui, c’est vexant. 💃');
})();
