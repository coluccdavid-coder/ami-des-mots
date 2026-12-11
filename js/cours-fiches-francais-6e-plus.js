// Ami des mots — v13.83 : fiches de cours de français de 6e, une par entrée du programme (js/mat-francais-6e-plus.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('francais/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('fr6-monstre', 'Le monstre, aux limites de l’humain',
    ['Les monstres de la mythologie grecque : Minotaure, Hydre de Lerne, Cerbère, Gorgones (Méduse), Sphinx, sirènes, Charybde et Scylla.', 'Le monstre hybride mélange plusieurs êtres : centaure, Chimère, griffon.', 'Dans les contes : l’ogre (« Le Petit Poucet »), Barbe-Bleue, la Bête qui se révèle humaine.', 'Le monstre « aux limites de l’humain » : Quasimodo, la créature de Frankenstein, qui souffrent du regard des autres.', 'Vocabulaire de la peur et de la laideur : effroi, terreur, épouvante ; hideux, difforme, repoussant.'],
    'Décris un monstre en faisant peur au lecteur.',
    ['Choisir un monstre hybride : mélanger deux ou trois animaux ou un humain et un animal.', 'Décrire de loin puis de près : silhouette, puis détails (yeux, peau, griffes).', 'Utiliser des adjectifs forts et des comparaisons (« des yeux rouges comme des braises »).', 'Montrer la réaction d’un personnage : effroi, souffle coupé, fuite.'],
    ['Organiser la description : du général au détail.', 'Employer le vocabulaire des sens : voir, entendre, sentir.', 'Se demander ce que le monstre représente : une peur, une différence ?'],
    ['Croire qu’un monstre est toujours méchant : la Bête et Quasimodo ont bon cœur.', 'Confondre le savant Frankenstein et sa créature.', 'Accumuler les adjectifs sans organiser la description.'],
    'Plumo a dessiné un monstre terrifiant. Puis il lui a ajouté un nœud papillon. C’est raté pour la peur. 🦕');

  f('fr6-aventure', 'Récits d’aventures',
    ['Le récit d’aventures entraîne un héros loin de chez lui : île, mer, jungle, Grand Nord.', 'Œuvres célèbres : « Robinson Crusoé », « L’Île au trésor », « Vingt mille lieues sous les mers », « Le Tour du monde en quatre-vingts jours », « Les Trois Mousquetaires ».', 'Schéma narratif : situation initiale, élément perturbateur, péripéties, élément de résolution, situation finale.', 'Les personnages : le héros, ses adjuvants (alliés) et ses opposants.', 'Temps du récit : passé simple pour les actions, imparfait pour les descriptions.'],
    'Construis le schéma narratif d’un récit d’aventures.',
    ['Situation initiale : présenter le héros et son monde tranquille.', 'Élément perturbateur : un événement lance l’aventure (naufrage, carte au trésor, pari).', 'Péripéties : deux ou trois épreuves, avec un adjuvant et un opposant.', 'Résolution puis situation finale : le héros a changé.'],
    ['Utiliser des connecteurs de temps : soudain, alors, le lendemain, enfin.', 'Alterner action (passé simple) et description (imparfait).', 'Créer du suspense en retardant la solution.'],
    ['Confondre adjuvant (qui aide) et opposant (qui gêne).', 'Écrire tout au présent puis passer au passé sans raison.', 'Oublier la situation finale.'],
    'Plumo est parti à l’aventure au fond du jardin. Péripétie : une limace. Il est rentré en héros. 🐌');

  f('fr6-creation', 'Récits de création et création poétique',
    ['Les récits de création racontent l’origine du monde et des humains : la Genèse, les « Métamorphoses » d’Ovide, les mythes grecs.', 'Mythes grecs : Gaïa et Ouranos, Prométhée, Pandore, Deucalion et Pyrrha, Narcisse, Pygmalion.', 'Récits bibliques : la Création, le jardin d’Éden, le Déluge et l’arche de Noé, la tour de Babel.', 'Un récit étiologique explique l’origine d’une chose ou d’un nom (Narcisse, Atlas).', 'En poésie : vers, strophes, rimes ; comparaison, métaphore, personnification ; allitération, assonance ; vers libre, haïku.'],
    'Écris un court poème sur la naissance d’une chose de la nature.',
    ['Choisir un élément : la mer, une montagne, la première étoile.', 'Raconter sa naissance comme un petit mythe : qui l’a créé, pourquoi ?', 'Utiliser au moins une comparaison et une personnification.', 'Organiser en strophes et soigner les sonorités (rimes ou répétitions).'],
    ['Pour identifier une figure, chercher un outil de comparaison (« comme ») : s’il y en a un, c’est une comparaison.', 'Lire le poème à voix haute pour entendre les sons.', 'Se demander ce que le mythe explique.'],
    ['Confondre comparaison (avec outil) et métaphore (sans outil).', 'Confondre allitération (consonnes) et assonance (voyelles).', 'Croire qu’un poème doit toujours rimer.'],
    'Plumo a écrit un mythe sur la naissance de la plume. Il s’est donné le rôle du dieu, évidemment. 🪶');

  f('fr6-ruses', 'Résister au plus fort : ruses, mensonges et masques',
    ['Le « Roman de Renart » (XIIe-XIIIe siècles) : Renart le rusé contre Ysengrin le loup et Noble le lion.', 'Les fables de La Fontaine : le faible ruse contre le fort (« Le Corbeau et le Renard », « Le Renard et la Cigogne », « Le Lion et le Rat »).', 'Les ruses d’Ulysse : le cheval de Troie, « Personne » face au cyclope.', 'Les contes : le Chat botté et le marquis de Carabas, le Petit Poucet ; Shéhérazade qui raconte pour gagner du temps.', 'Le théâtre et les masques : farces, fabliaux, commedia dell’arte (Arlequin), Molière (Scapin, Sganarelle).'],
    'Explique comment le plus faible l’emporte dans « Le Corbeau et le Renard ».',
    ['Identifier le fort (le corbeau, en hauteur, avec le fromage) et le faible (le renard, en bas, sans rien).', 'Repérer la ruse : la flatterie sur la voix du corbeau.', 'Montrer le résultat : le corbeau ouvre le bec, le fromage tombe.', 'Dégager la morale : « Tout flatteur vit aux dépens de celui qui l’écoute. »'],
    ['Pour une ruse : qui trompe, qui est trompé, comment, pourquoi ?', 'Relever les mots du mensonge : faire semblant, feindre, se déguiser.', 'Distinguer la ruse qui sauve et le mensonge qui nuit.'],
    ['Croire que le plus fort gagne toujours.', 'Oublier la morale d’une fable.', 'Confondre « trompeur » et « trompé ».'],
    'Plumo s’est déguisé en aigle pour impressionner les pigeons. Ils l’ont reconnu à son bonnet. 🎭');
})();
