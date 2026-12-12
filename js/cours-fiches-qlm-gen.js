// Ami des mots — v14.02 : fiches de cours des chapitres « Questionner le monde » à l’infini (js/mat-qlm-gen.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  f('histoire/qlm-calendrier', 'CE · Le calendrier : jours, mois, saisons, durées',
    ['Une semaine a 7 jours : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.', 'Une année a 12 mois : janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre.', 'En France, il y a 4 saisons : le printemps, l’été, l’automne, l’hiver.', 'Après dimanche, on recommence à lundi ; après décembre, on recommence à janvier.', 'Pour compter des jours dans des semaines, on multiplie par 7 ; des mois dans des années, par 12.'],
    'Combien de jours y a-t-il dans 3 semaines ?',
    ['Une semaine a 7 jours.', '3 semaines, c’est 3 fois 7 jours.', '3 × 7 = 21.', 'Il y a 21 jours.'],
    ['Récite les jours et les mois dans l’ordre.', 'Utilise un calendrier pour vérifier.', 'Pense au tour complet : après le dernier, on revient au premier.'],
    ['Oublier qu’après dimanche vient lundi.', 'Confondre « avant » et « après ».', 'Compter 5 jours par semaine (les jours d’école seulement).'],
    'Plumo a cherché le 8ᵉ jour de la semaine toute la journée. Il l’a appelé « Plumodi », mais personne ne l’a trouvé sur le calendrier. 📆');
  f('svt/qlm-animaux', 'CE · Les animaux : que mangent-ils ? comment naissent-ils ?',
    ['Un herbivore mange des plantes : la vache, le lapin, le cheval, la girafe.', 'Un carnivore mange d’autres animaux : le lion, le loup, l’aigle, le serpent.', 'Un omnivore mange de tout : le cochon, l’ours, la poule, et aussi l’être humain.', 'Un ovipare naît d’un œuf : la poule, la grenouille, le serpent, l’escargot.', 'Un vivipare naît du ventre de sa mère : la vache, le chien, l’éléphant, l’être humain.'],
    'Le loup est-il herbivore, carnivore ou omnivore ?',
    ['On se demande ce que mange le loup.', 'Il chasse d’autres animaux.', 'Il est donc carnivore.'],
    ['Pense à ce que l’animal mange dans la nature.', 'Demande-toi s’il pond des œufs.', 'Range les animaux dans un tableau.'],
    ['Croire que tous les gros animaux sont carnivores (l’éléphant est herbivore).', 'Penser que seuls les oiseaux pondent des œufs.', 'Confondre omnivore et carnivore.'],
    'Plumo a proposé une salade au lion. Le lion a poliment refusé : il n’est pas herbivore, et il avait déjà déjeuné. 🦁');
  f('physique/qlm-materiaux', 'CE · Les objets et les matériaux : aimant, courant, flotter, états de l’eau',
    ['Un aimant attire le fer et l’acier, pas le bois, le plastique, le papier ni le verre.', 'Attention : l’aluminium et le cuivre sont des métaux, mais l’aimant ne les attire pas.', 'Le courant électrique passe dans les métaux (conducteurs) ; il ne passe pas dans le bois, le plastique ou le verre (isolants).', 'Le bois, le liège et la glace flottent ; le fer, le verre et les cailloux coulent.', 'L’eau est solide (glace) sous 0 °C, liquide entre 0 °C et 100 °C, et devient de la vapeur à 100 °C.'],
    'Un aimant attire-t-il une canette en aluminium ?',
    ['L’aluminium est un métal.', 'Mais l’aimant n’attire que le fer et l’acier.', 'Non, il n’attire pas la canette en aluminium.'],
    ['Fais l’expérience avec un aimant et des objets de la classe.', 'Classe les objets dans un tableau : oui ou non.', 'Pour flotter ou couler, teste dans une bassine d’eau.'],
    ['Croire que l’aimant attire tous les métaux.', 'Penser qu’un gros objet coule toujours (un gros morceau de bois flotte).', 'Oublier que la glace est de l’eau.'],
    'Plumo a voulu ramasser une canette en aluminium avec un aimant. La canette n’a pas bougé, mais Plumo a ramassé tous les trombones de la classe. 🧲');
  f('histoire/qlm-espace', 'CE · Se repérer dans l’espace : points cardinaux, cartes, fleuves, paysages',
    ['Les 4 points cardinaux : le nord, l’est, le sud et l’ouest. Le nord est à l’opposé du sud, l’est à l’opposé de l’ouest.', 'Le soleil se lève à l’est et se couche à l’ouest.', 'Sur une carte, le nord est en haut, le sud en bas, l’est à droite, l’ouest à gauche.', 'Les grands fleuves de France : la Seine (Paris), la Loire (Nantes), la Garonne (Bordeaux), le Rhône (Lyon), le Rhin (Strasbourg).', 'On reconnaît un paysage à ses indices : littoral, montagne, campagne ou ville.'],
    'Tu regardes vers le nord. Tu fais un quart de tour vers ta droite. Vers où regardes-tu ?',
    ['Sur la boussole, dans le sens des aiguilles d’une montre : nord, est, sud, ouest.', 'Un quart de tour à droite fait passer au point suivant.', 'Après le nord vient l’est : tu regardes vers l’est.'],
    ['Dessine une rose des vents et place-toi au centre.', 'Tourne vraiment sur toi-même pour vérifier.', 'Retiens : le soleil se lève à l’est.'],
    ['Confondre l’est et l’ouest.', 'Tourner dans le mauvais sens.', 'Croire que le nord est toujours devant soi.'],
    'Plumo a voulu voir le lever du soleil en regardant vers l’ouest. Il a attendu toute la matinée… et a vu le coucher, le soir. 🌅');
  f('svt/qlm-corps', 'CE · Le corps humain et la santé : organes, sens, dents, hygiène, sommeil',
    ['On respire avec les poumons, on digère avec l’estomac, on pense avec le cerveau, on bouge grâce aux muscles ; le squelette soutient le corps.', 'Nous avons 5 sens : la vue (yeux), l’ouïe (oreilles), l’odorat (nez), le goût (langue), le toucher (peau).', 'Les incisives coupent, les canines déchirent, les molaires broient ; un enfant a 20 dents de lait.', 'On se brosse les dents au moins 2 fois par jour et on se lave les mains avant de manger et après les toilettes.', 'Un enfant de 7 ou 8 ans a besoin d’environ 10 heures de sommeil.'],
    'Avec quelle partie du corps a-t-on l’odorat ?',
    ['L’odorat, c’est le sens qui permet de sentir les odeurs.', 'On sent les odeurs avec le nez.', 'Réponse : le nez.'],
    ['Associe chaque sens à une partie du corps.', 'Touche la partie du corps quand tu dis son rôle.', 'Pense à tes gestes de tous les jours (manger, respirer, courir).'],
    ['Confondre l’ouïe (entendre) et l’odorat (sentir).', 'Croire que l’on respire avec l’estomac.', 'Oublier de se brosser les dents le soir.'],
    'Plumo a essayé de sentir une fleur avec ses oreilles. La fleur sentait bon, mais Plumo n’a rien entendu. 🌸');
})();
