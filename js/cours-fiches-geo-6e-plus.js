// Ami des mots — v13.85 : fiches de cours de géographie de 6e, une par chapitre de js/mat-geo-6e-plus.js.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('histoire/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('g6-metropole', 'Habiter une métropole',
    ['Une métropole est une grande ville qui concentre habitants, emplois, services et pouvoirs de décision.', 'L’agglomération réunit la ville-centre et sa banlieue ; au-delà s’étend l’espace périurbain, entre ville et campagne.', 'Les métropoles attirent pour l’emploi, les études, les soins et les loisirs, mais connaissent embouteillages, pollution et logements chers.', 'Dans les pays pauvres, une partie des habitants vit dans des bidonvilles ; partout, la ségrégation spatiale sépare quartiers riches et pauvres.', 'Les villes cherchent à devenir plus durables : transports en commun, écoquartiers, végétalisation.'],
    'Décris une journée d’un habitant de la banlieue qui travaille dans le centre d’une métropole.',
    ['Situer son logement : en banlieue ou dans le périurbain.', 'Décrire ses déplacements pendulaires : RER, métro, voiture, temps de trajet.', 'Citer ce que la métropole lui offre : emploi, commerces, loisirs.', 'Relever les difficultés : bouchons, bruit, coût du logement, et une solution possible.'],
    ['Lire un plan de ville du centre vers la périphérie.', 'Utiliser le vocabulaire : ville-centre, banlieue, périurbain, mobilités pendulaires.', 'Comparer une métropole d’un pays riche et une d’un pays pauvre.'],
    ['Confondre ville-centre et agglomération.', 'Croire que tous les habitants d’une métropole vivent au centre.', 'Penser qu’une mégapole est simplement une ville un peu grande : il faut plus de 10 millions d’habitants.'],
    'Plumo a pris le métro aux heures de pointe. Il a voyagé collé à un parapluie et à un croissant, sans savoir lequel était à lui. 🚇');

  f('g6-faible-densite', 'Habiter un espace de faible densité',
    ['Un espace de faible densité compte peu d’habitants par kilomètre carré : déserts chauds et froids, haute montagne, forêts, campagnes isolées.', 'Les contraintes y sont fortes : climat, relief, isolement, éloignement des services.', 'Les habitants s’adaptent : oasis et puits dans le désert, transhumance et terrasses en montagne, élevage de rennes dans le Grand Nord.', 'Ces espaces ont des ressources : agriculture, tourisme (sports d’hiver, parcs naturels), calme et nature.', 'Internet et les services itinérants réduisent l’isolement, mais certaines zones restent mal desservies.'],
    'Explique comment les habitants d’une oasis du Sahara s’adaptent à leur milieu.',
    ['Décrire la contrainte principale : le manque d’eau et la chaleur.', 'Montrer l’adaptation : puits, irrigation, palmiers-dattiers qui protègent les cultures basses.', 'Citer les activités : agriculture, élevage, commerce, tourisme.', 'Conclure : l’accès à l’eau organise toute la vie de l’oasis.'],
    ['Calculer une densité : habitants ÷ superficie.', 'Chercher pour chaque espace une contrainte et une adaptation.', 'Repérer ces espaces sur un planisphère des densités.'],
    ['Dire qu’un espace de faible densité est vide : on y vit, mais peu nombreux.', 'Oublier les atouts de ces espaces.', 'Confondre désert chaud et désert froid.'],
    'Plumo voulait vivre au calme dans un hameau. Le coq du voisin n’a pas lu le même programme. 🐓');

  f('g6-littoraux', 'Habiter les littoraux',
    ['Les littoraux attirent de plus en plus d’habitants et d’activités : c’est la littoralisation.', 'Un littoral touristique est aménagé pour les vacanciers : stations balnéaires, ports de plaisance, hôtels.', 'Un littoral industriel et portuaire accueille de grands ports, des raffineries, des usines.', 'Les littoraux sont exposés à des risques : érosion, submersion marine lors des tempêtes, montée du niveau de la mer, pollutions.', 'Pour les protéger : loi Littoral (1986), Conservatoire du littoral (1975), digues, et partage entre les usages.'],
    'Compare une station balnéaire et un grand port de commerce.',
    ['Situer les deux exemples sur une carte : Cancún et Shanghai.', 'Décrire les aménagements de chacun : hôtels et plages, quais et conteneurs.', 'Nommer les habitants et les travailleurs concernés.', 'Relever un risque ou un conflit d’usage pour chacun.'],
    ['Classer les aménagements : tourisme, industrie, pêche, protection.', 'Lire une photographie de paysage littoral par plans.', 'Relier chaque risque à une solution.'],
    ['Confondre port de plaisance et port de commerce.', 'Croire que les littoraux sont immobiles : la côte avance ou recule.', 'Oublier que plusieurs activités se partagent le même espace.'],
    'Plumo a construit un château de sable très solide. La marée a fait une inspection surprise. 🏖️');

  f('g6-monde-habite', 'Le monde habité',
    ['Plus de 8 milliards d’êtres humains sont très inégalement répartis.', 'Trois grands foyers de peuplement : Asie de l’Est, Asie du Sud, Europe ; l’Asie rassemble près de 60 % de l’humanité.', 'Les vallées fertiles, les littoraux et les plaines attirent ; les déserts, la haute montagne et les régions très froides sont presque vides.', 'La population mondiale a beaucoup augmenté depuis 1950 grâce à la médecine, à l’hygiène et à l’alimentation ; c’est en Afrique qu’elle croît le plus vite.', 'La part des citadins augmente : la planète s’urbanise.'],
    'Explique pourquoi la population de l’Égypte vit presque entièrement le long du Nil.',
    ['Localiser l’Égypte et le Nil sur un planisphère.', 'Décrire le milieu : un désert chaud traversé par un grand fleuve.', 'Montrer que le Nil apporte eau et terres fertiles, surtout dans le delta.', 'Conclure : plus de 90 % des Égyptiens vivent sur moins de 10 % du territoire.'],
    ['Lire une carte des densités : plus la couleur est foncée, plus il y a d’habitants.', 'Toujours relier un foyer de peuplement à des conditions naturelles et historiques.', 'Situer les continents, les océans et l’équateur.'],
    ['Confondre pays le plus peuplé et pays le plus grand.', 'Croire que la population est répartie uniformément.', 'Oublier que les projections démographiques peuvent changer.'],
    'Plumo a voulu compter tous les habitants de la Terre. Il en est à 37, son chat compris. 🌍');
})();
