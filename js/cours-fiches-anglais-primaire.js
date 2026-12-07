// Ami des mots — v13.19 : fiches de cours d’anglais de CM1 et de CM2 (langues vivantes, cycle 3, niveau A1).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('langlais/cm-en-mots', 'CM : les mots du quotidien en anglais',
    ['Les couleurs : red, blue, green, yellow, black, white, pink, purple, brown, grey.',
     'Les animaux : dog, cat, horse, bird, fish, rabbit, cow, pig, sheep, lion, elephant, monkey.',
     'La famille : mother, father, brother, sister, grandmother, grandfather, uncle, aunt.',
     'Le corps et l’école : head, hand, foot, eye, ear, nose, mouth ; book, pen, pencil, ruler, schoolbag, teacher.',
     'En anglais, l’adjectif se place avant le nom et ne s’accorde jamais : a red car, two red cars.'],
    'Dis en anglais : « un chat noir » et « deux chats noirs ».',
    ['On cherche le nom : chat = cat ; au pluriel, cats.', 'On cherche l’adjectif : noir = black, placé avant le nom.', 'Résultat : a black cat, two black cats (black ne prend pas de -s).'],
    ['Apprends les mots par thème, avec une image dans la tête.', 'Dis chaque mot à voix haute, puis fais une petite phrase : « I like… », « I have got… ».', 'Révise souvent et peu à la fois : cinq mots par jour valent mieux que cinquante le dimanche.'],
    ['Mettre l’adjectif après le nom, comme en français (a cat black).', 'Ajouter un -s à l’adjectif au pluriel (blacks cats).', 'Confondre les faux amis qui se ressemblent (« pain » ne veut pas dire pain).'],
    'Plumo a commandé « a pain » à la boulangerie de Londres. Le boulanger lui a proposé… un pansement. 🍞');
  f('langlais/cm-en-nombres', 'CM : les nombres, les jours et les mois en anglais',
    ['De 1 à 12 : one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve.',
     'De 13 à 19, on ajoute -teen : thirteen, fourteen, fifteen… nineteen.',
     'Les dizaines finissent par -ty : twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety ; puis one hundred.',
     'Pour 21 à 99 : dizaine + tiret + unité (forty-seven = 47).',
     'Les jours et les mois prennent toujours une majuscule : Monday, Tuesday… ; January, February…'],
    'Écris en anglais : 14, 40 et 47.',
    ['14 est entre 13 et 19 : fourteen.', '40 est une dizaine : forty (attention, sans u !).', '47 = 40 + 7 : forty-seven, avec un tiret.'],
    ['Repère si le nombre est entre 13 et 19 (-teen) ou une dizaine (-ty).', 'Pour un grand nombre, écris d’abord la dizaine, puis l’unité.', 'Récite les jours et les mois dans l’ordre, comme une comptine.'],
    ['Confondre fourteen (14) et forty (40).', 'Écrire « fourty » au lieu de forty.', 'Oublier la majuscule des jours et des mois (monday).'],
    'Plumo devait arriver à fourteen heures. Il est arrivé à forty… et la fête était finie depuis longtemps. ⏰');
  f('langlais/cm-en-phrases', 'CM : se présenter, saluer, parler en classe',
    ['Saluer : Hello! Good morning! Goodbye! See you tomorrow!',
     'Se présenter : My name is… I’m ten years old. I live in…',
     'Poser des questions : What’s your name? How old are you? Where do you live? How are you?',
     'En classe : Sit down. Open your book. Can you repeat, please? I don’t understand.',
     'Pour l’âge, l’anglais utilise le verbe be : I’m ten (je « suis » dix ans), pas I have ten.'],
    'Réponds en anglais : « How old are you? » si tu as dix ans.',
    ['La question parle de l’âge (how old).', 'En anglais, on dit l’âge avec be : I am, en abrégé I’m.', 'Réponse : I’m ten years old (ou simplement I’m ten).'],
    ['Repère le mot interrogatif : what (quoi), where (où), how (comment), how old (quel âge).', 'Réponds avec le même verbe que la question.', 'Apprends les phrases de classe par cœur : elles servent tous les jours.'],
    ['Dire « I have ten years » comme en français.', 'Mettre une espace avant le point d’interrogation (comme en français).', 'Confondre Good morning (le matin) et Good night (pour aller se coucher).'],
    'Plumo a dit « Good night! » en arrivant à l’école à 8 h. Toute la classe a cru qu’il repartait se coucher. 🌙');
  f('langlais/cm-en-grammaire', 'CM : be, have got, can, pluriels, possessifs, présent simple',
    ['Be : I am, you are, he / she / it is, we / you / they are.',
     'Have got (posséder) : I / you / we / they have got ; he / she / it has got.',
     'Can (savoir, pouvoir) : I can swim, she can’t fly ; jamais de -s, jamais de to après.',
     'Pluriel : + s en général (dogs) ; + es après s, x, ch, sh (boxes) ; irréguliers : children, mice, men, women, feet, teeth.',
     'Possessifs : my, your, his (à lui), her (à elle), our, their. Présent simple : he / she / it plays (avec un -s).'],
    'Complète : « Lily ___ got a bike. It’s ___ bike. »',
    ['Lily est une seule personne (she) : she has got.', 'Le vélo est à elle : her.', 'Réponse : Lily has got a bike. It’s her bike.'],
    ['Cherche le sujet : une personne (he, she, it) ou plusieurs (they) ?', 'Choisis la forme du verbe qui va avec ce sujet.', 'Pour un possessif, regarde à qui appartient l’objet (garçon : his ; fille : her).'],
    ['Écrire « she have got » au lieu de she has got.', 'Ajouter un -s à can (she cans).', 'Dire « childs » au lieu de children.'],
    'Plumo a écrit « two mouses » dans sa rédaction. Les deux souris ont demandé à être rebaptisées mice. 🐭');
})();
