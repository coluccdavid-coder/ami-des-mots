// Ami des mots — v13.94 : fiches de cours du français de CE1 et de CE2, une par chapitre de js/mat-francais-ce.js.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('francais/ce1-grammaire', 'CE1 : la phrase, le nom, le verbe, les sons et les lettres',
    ['Une phrase a du sens, commence par une majuscule et finit par un point (. ? !).', 'Le nom désigne une personne, un animal ou une chose ; le déterminant (le, la, un, une…) se place devant.', 'Le verbe dit ce que l’on fait ; il change avec le temps (il joue, il jouait, il jouera).', 'Pluriel : on ajoute souvent un s (des amis), parfois un x (des chevaux).', 'Sons et lettres : c devant e, i fait [s] ; g devant e, i fait [j] ; m devant m, b, p ; ss entre deux voyelles.'],
    'Dans « Le petit chien noir court dans le jardin », trouve le verbe, les noms et les adjectifs.',
    ['Le verbe : « court » (il change si on dit « hier, il courait »).', 'Les noms : « chien » et « jardin » (on peut mettre « le » devant).', 'Les adjectifs : « petit » et « noir » (ils disent comment est le chien).', 'Les déterminants : « le » devant chaque nom.'],
    ['Pour trouver le verbe, change le temps de la phrase.', 'Pour trouver le nom, essaie de mettre « le » ou « un » devant.', 'Relis-toi en vérifiant majuscule et point.'],
    ['Oublier le s du pluriel.', 'Écrire « garcon » sans cédille.', 'Écrire « tanbour » au lieu de « tambour ».'],
    'Plumo a écrit une phrase sans point. Elle court encore, personne n’arrive à l’arrêter. 🏃');

  f('francais/ce1-conjugaison', 'CE1 : être, avoir et les verbes en -er',
    ['Le présent dit ce qui se passe maintenant ; le futur, ce qui va se passer ; l’imparfait, ce qui se passait avant.', 'Être : je suis, tu es, il est, nous sommes, vous êtes, ils sont.', 'Avoir : j’ai, tu as, il a, nous avons, vous avez, ils ont.', 'Verbes en -er au présent : -e, -es, -e, -ons, -ez, -ent ; au futur : -erai, -eras, -era, -erons, -erez, -eront.', 'Verbes à connaître : aller, faire, dire, venir, pouvoir, prendre.'],
    'Conjugue « jouer » au présent, avec « tu » puis avec « ils ».',
    ['Le verbe est « jouer », du 1er groupe (en -er).', 'Avec « tu », la terminaison est -es : tu joues.', 'Avec « ils », la terminaison est -ent : ils jouent.', 'On n’entend pas le -ent, mais on l’écrit toujours.'],
    ['Repère d’abord le sujet (je, tu, il…).', 'Cherche la terminaison qui va avec ce sujet.', 'Repère le temps grâce aux mots comme « hier », « maintenant », « demain ».'],
    ['Oublier le s avec « tu ».', 'Écrire « ils joue » sans -ent.', 'Écrire « vous faisez » au lieu de « vous faites ».'],
    'Plumo a conjugué « dormir » au futur : « je dormirai ». Il a tenu parole tout l’après-midi. 😴');

  f('francais/ce2-grammaire', 'CE2 : sujet, verbe, accords, pronoms et compléments',
    ['Le sujet fait l’action ; on le trouve en demandant « qui est-ce qui… ? ».', 'Le verbe s’accorde avec son sujet : les fleurs poussent.', 'Dans le groupe nominal, le déterminant, le nom et l’adjectif s’accordent en genre et en nombre.', 'Le pronom remplace un nom déjà cité : il, elle, ils, elles.', 'Les compléments précisent : le complément du verbe (quoi ? qui ?) et le complément de phrase (quand ? où ? comment ?).'],
    'Accorde : « Les (petit) souris (grignoter) le fromage. »',
    ['Le nom « souris » est féminin et ici au pluriel.', 'L’adjectif s’accorde : « petites ».', 'Le sujet est « les petites souris » = « elles », donc le verbe prend -ent : « grignotent ».', 'Phrase : « Les petites souris grignotent le fromage. »'],
    ['Trouve d’abord le sujet, puis accorde le verbe.', 'Fais une flèche du nom vers l’adjectif pour l’accord.', 'Remplace le groupe sujet par un pronom pour vérifier.'],
    ['Accorder le verbe avec le mot le plus proche au lieu du sujet.', 'Oublier le e du féminin.', 'Confondre le sujet et le complément.'],
    'Plumo a accordé le verbe avec le fromage. Les souris ont protesté : c’est elles qui grignotent. 🐭');

  f('francais/ce2-homophones', 'CE2 : homophones et vocabulaire',
    ['a / à : « a » est le verbe avoir (on peut dire « avait ») ; « à » indique un lieu ou une direction.', 'est / et : « est » est le verbe être (« était ») ; « et » relie deux mots (« et puis »).', 'son / sont, on / ont : « sont » = « étaient », « son » = « mon » ; « ont » = « avaient », « on » = « il ».', 'Vocabulaire : synonymes (même sens), contraires (sens opposé), familles de mots (même radical).', 'Préfixes et suffixes : re- (de nouveau), in- ou im- (le contraire), -on (un petit).'],
    'Complète : « Ils … partis à la mer … ils … emporté … ballon. »',
    ['Premier mot : on peut dire « ils étaient partis », donc « sont ».', 'Deuxième mot : il relie deux parties, donc « et ».', 'Troisième mot : on peut dire « avaient emporté », donc « ont ».', 'Quatrième mot : on peut dire « leur ballon » ou « mon ballon », donc « son ».'],
    ['Remplace par l’imparfait (avait, était, étaient, avaient) pour tester.', 'Si le remplacement marche, c’est le verbe.', 'Sinon, c’est l’autre homophone.'],
    ['Écrire « a » avec un accent devant un lieu… ou l’inverse.', 'Confondre « on » et « ont ».', 'Croire que deux mots qui se ressemblent sont de la même famille (terre / taire).'],
    'Plumo a écrit « il et content ». Le verbe être est parti bouder chez les homophones. 😤');
})();
