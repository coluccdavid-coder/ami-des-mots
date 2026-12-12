// Ami des mots — v13.95 : fiches de cours de l’anglais de CE1 et de CE2 (js/mat-anglais-ce.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('langlais/ce-en-couleurs-animaux', 'CE : les couleurs et les animaux en anglais',
    ['Les couleurs : red (rouge), blue (bleu), green (vert), yellow (jaune), black (noir), white (blanc).', 'Encore : pink (rose), purple (violet), brown (marron), grey (gris).', 'Les animaux : dog (chien), cat (chat), bird (oiseau), fish (poisson), rabbit (lapin), horse (cheval).', 'À la ferme et au zoo : cow, pig, sheep, duck, lion, elephant, monkey, bear.', 'En anglais, la couleur se met avant l’animal : a red fish, a black cat.'],
    'Dis en anglais : « un chien marron ».',
    ['Chien se dit dog.', 'Marron se dit brown.', 'La couleur passe devant : a brown dog.'],
    ['Montre un objet de la maison et dis sa couleur en anglais.', 'Mime un animal, et qu’on devine son nom en anglais.', 'Dis les mots à voix haute, plusieurs fois.'],
    ['Mettre la couleur après le nom comme en français (a dog brown).', 'Confondre « blue » (bleu) et « black » (noir).', 'Prononcer « pig » comme un mot français.'],
    'Plumo a commandé un « green dog » au magasin d’animaux. On lui a gentiment proposé une grenouille à la place. 🐸');

  f('langlais/ce-en-famille-corps', 'CE : la famille et le corps en anglais',
    ['La famille : mother (mère), father (père), brother (frère), sister (sœur).', 'Encore : grandmother, grandfather, uncle (oncle), aunt (tante).', 'Le corps : head (tête), hand (main), foot (pied), eye (œil), ear (oreille), nose (nez), mouth (bouche).', 'Encore : arm (bras), leg (jambe), tooth (dent).', 'Pour présenter quelqu’un : « This is my sister. »'],
    'Présente ton frère en anglais.',
    ['Frère se dit brother.', 'Mon se dit my.', 'On dit : « This is my brother. »'],
    ['Chante une comptine en touchant chaque partie du corps : head, shoulders, knees and toes.', 'Dessine ta famille et écris le mot anglais sous chacun.', 'Répète chaque mot à voix haute.'],
    ['Confondre « brother » (frère) et « mother » (mère), qui finissent pareil.', 'Confondre « ear » (oreille) et « eye » (œil).', 'Oublier « my » devant le nom de la personne.'],
    'Plumo a montré son nez en disant « foot ». Tout le monde a regardé ses chaussures, très perplexe. 👃');

  f('langlais/ce-en-ecole-nourriture', 'CE : l’école et le goûter en anglais',
    ['L’école : school (école), teacher (maîtresse ou maître), book (livre), pen (stylo), pencil (crayon).', 'Encore : ruler (règle), schoolbag (cartable), scissors (ciseaux), chair (chaise), table (table).', 'Le goûter : bread (pain), milk (lait), water (eau), apple (pomme), banana (banane).', 'Encore : cheese (fromage), egg (œuf), cake (gâteau), strawberry (fraise).', 'Pour dire ce qu’on aime : « I like apples. » ; ce qu’on n’aime pas : « I don’t like cheese. »'],
    'Dis en anglais que tu aimes les gâteaux.',
    ['Gâteau se dit cake ; au pluriel, cakes.', 'J’aime se dit I like.', 'On dit : « I like cakes. »'],
    ['Nomme en anglais les objets de ta trousse.', 'Au goûter, dis en anglais ce que tu manges.', 'Fais une phrase avec « I like ».'],
    ['Confondre « pen » (stylo) et « pencil » (crayon).', 'Croire que « pain » veut dire pain : en anglais, pain veut dire douleur.', 'Oublier le -s quand on parle de plusieurs choses (I like apples).'],
    'Plumo a demandé du « pain » à la cantine anglaise. On lui a apporté un pansement, par précaution. 🍞');

  f('langlais/ce-en-nombres-jours', 'CE : les nombres jusqu’à 31 et les jours de la semaine',
    ['De 1 à 10 : one, two, three, four, five, six, seven, eight, nine, ten.', 'De 11 à 20 : eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty.', 'Ensuite : twenty-one, twenty-two… thirty, thirty-one.', 'Les jours : Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.', 'En anglais, les jours prennent toujours une majuscule.'],
    'Dis en anglais : « J’ai sept ans. »',
    ['Sept se dit seven.', 'En anglais, on dit « je suis sept ans d’âge » : I am seven.', 'On dit : « I am seven » ou « I am seven years old ».'],
    ['Compte en anglais en montant l’escalier.', 'Dis chaque matin le jour en anglais : « Today is Monday. »', 'Retiens que les nombres de 13 à 19 finissent par -teen.'],
    ['Confondre « thirteen » (13) et « thirty » (30).', 'Écrire les jours sans majuscule.', 'Dire « I have seven » au lieu de « I am seven ».'],
    'Plumo a dit « I have seven ». On lui a demandé sept quoi : sept bonbons, sept chaussettes ? Il voulait juste dire son âge. 🎂');

  f('langlais/ce-en-saluer', 'CE : saluer, se présenter, parler en classe',
    ['Saluer : « Hello! », « Hi! », « Good morning! » (le matin), « Goodbye! » (au revoir).', 'Se présenter : « My name is Léa. », « I am eight. »', 'Demander : « What’s your name? », « How are you? » ; répondre : « I’m fine, thank you. »', 'La politesse : « please » (s’il te plaît), « thank you » (merci), « sorry » (pardon).', 'En classe : « Listen! », « Stand up! », « Sit down! », « Open your book! »'],
    'Un enfant anglais te dit « Hello! What’s your name? ». Que réponds-tu ?',
    ['On salue à son tour : « Hello! »', 'On donne son prénom : « My name is… »', 'On peut ajouter son âge : « I am eight. »'],
    ['Joue une petite scène avec un camarade ou une peluche.', 'Écoute les consignes en anglais et fais le geste demandé.', 'Dis « please » et « thank you » chaque fois que tu peux.'],
    ['Confondre « Hello » (bonjour) et « Goodbye » (au revoir).', 'Répondre « I’m eight » à la question « How are you? ».', 'Oublier le « please » quand on demande quelque chose.'],
    'Plumo a répondu « Goodbye! » à quelqu’un qui venait d’arriver. La visite a été très courte. 👋');

  // ═════════ v14.02 ═════════
  f('langlais/ce-en-vetements-meteo', 'CE : les vêtements et la météo en anglais',
    ['Les vêtements : shoes (chaussures), dress (robe), coat (manteau), hat (chapeau), T-shirt, trousers (pantalon).', 'La météo : sun (soleil), rain (pluie), snow (neige), wind (vent), cloud (nuage).', 'Pour dire le temps qu’il fait : « It’s sunny. », « It’s raining. », « It’s snowing. »', 'Pour dire ce qu’on porte : « I’m wearing a coat. »', 'En anglais, « shoes » et « trousers » sont toujours au pluriel.'],
    'Il neige : que mets-tu ? Dis-le en anglais.',
    ['Il neige se dit « It’s snowing ».', 'Manteau se dit « coat ».', 'On dit : « It’s snowing, I’m wearing a coat. »'],
    ['Regarde par la fenêtre et dis le temps en anglais.', 'Nomme en anglais les vêtements que tu portes.', 'Associe chaque temps à un vêtement.'],
    ['Confondre « rain » (pluie) et « snow » (neige).', 'Dire « a shoe » pour une paire de chaussures.', 'Prononcer « coat » comme le mot français « côte ».'],
    'Plumo a mis son « dress » pour aller au foot. Il a couru très vite, mais il a eu un peu froid aux genoux. 👗');
  f('langlais/ce-en-maison-actions', 'CE : la maison et les actions en anglais',
    ['La maison : house (maison), bedroom (chambre), kitchen (cuisine), bathroom (salle de bain), garden (jardin).', 'Les actions : run (courir), swim (nager), jump (sauter), sing (chanter), dance (danser), read (lire).', 'Pour dire ce qu’on sait faire : « I can swim. »', 'Pour dire où l’on est : « I’m in the kitchen. »', 'Les verbes anglais ne changent presque pas : I run, you run, we run.'],
    'Dis en anglais : « Je saute dans le jardin. »',
    ['Sauter se dit « jump ».', 'Jardin se dit « garden ».', 'On dit : « I jump in the garden. »'],
    ['Mime une action et dis son nom en anglais.', 'Fais le tour de ta maison en nommant chaque pièce.', 'Utilise « I can… » pour dire ce que tu sais faire.'],
    ['Confondre « kitchen » (cuisine) et « chicken » (poulet).', 'Confondre « swim » (nager) et « sing » (chanter).', 'Oublier « the » devant le nom de la pièce.'],
    'Plumo a dit « I’m in the chicken ». Il voulait dire la cuisine, mais le poulet a eu très peur. 🐔');
  f('langlais/ce-en-decrire', 'CE : décrire en anglais (grand, petit, content…) et les couleurs',
    ['Pour décrire : big (grand), small (petit), happy (content), sad (triste), old (vieux), new (neuf).', 'Les couleurs : red, blue, green, yellow, black, white, pink, orange.', 'En anglais, l’adjectif se place avant le nom : a big dog, a red apple.', 'L’adjectif ne s’accorde jamais : a big dog, two big dogs.', 'Pour décrire quelqu’un : « She is happy. »'],
    'Dis en anglais : « un petit chat noir ».',
    ['Petit se dit « small », noir se dit « black ».', 'Chat se dit « cat ».', 'Les adjectifs passent devant le nom : « a small black cat ».'],
    ['Place toujours l’adjectif avant le nom.', 'N’ajoute jamais de -s à l’adjectif.', 'Décris un objet de ta chambre en anglais.'],
    ['Mettre l’adjectif après le nom (a cat small).', 'Ajouter un -s à l’adjectif au pluriel (bigs dogs).', 'Confondre « happy » et « sad ».'],
    'Plumo a écrit « two bigs dogs ». Les chiens étaient grands, mais l’adjectif n’avait pas besoin de grossir aussi. 🐕');
  f('langlais/ce-en-mois', 'CE : les mois de l’année en anglais',
    ['January, February, March, April, May, June.', 'July, August, September, October, November, December.', 'En anglais, les mois prennent toujours une majuscule.', 'Pour dire son anniversaire : « My birthday is in May. »', 'Après December, on recommence à January.'],
    'Quel mois vient après « April » ?',
    ['April, c’est avril.', 'Après avril vient mai.', 'Mai se dit « May ».'],
    ['Récite les mois en chanson.', 'Repère ton mois d’anniversaire en anglais.', 'Écris les mois avec une majuscule.'],
    ['Confondre « June » (juin) et « July » (juillet).', 'Écrire les mois sans majuscule.', 'Oublier de revenir à January après December.'],
    'Plumo fête son anniversaire en « Juné ». Personne n’a trouvé ce mois sur le calendrier, mais tout le monde est venu au goûter. 🎂');
  f('langlais/ce-en-animaux', 'CE : les animaux en anglais',
    ['À la maison : dog (chien), cat (chat), rabbit (lapin), fish (poisson), bird (oiseau).', 'À la ferme : cow (vache), pig (cochon), horse (cheval), sheep (mouton), duck (canard), hen (poule).', 'Au zoo : lion, elephant, monkey (singe), tiger (tigre), giraffe (girafe), bear (ours).', 'Pour dire qu’on a un animal : « I’ve got a dog. »', 'Pour dire ce qu’on préfère : « My favourite animal is the lion. »'],
    'Dis en anglais : « J’ai un lapin. »',
    ['Lapin se dit « rabbit ».', 'J’ai se dit « I’ve got ».', 'On dit : « I’ve got a rabbit. »'],
    ['Range les animaux en trois groupes : maison, ferme, zoo.', 'Imite le cri d’un animal et dis son nom en anglais.', 'Parle de ton animal préféré.'],
    ['Confondre « horse » (cheval) et « house » (maison).', 'Dire « sheeps » : le pluriel de « sheep » est « sheep ».', 'Confondre « monkey » (singe) et « donkey » (âne).'],
    'Plumo a dit qu’il habitait dans un « horse ». Le cheval était d’accord, mais il a demandé un loyer en carottes. 🐴');
  f('langlais/ce-en-nombres-100', 'CE2 : les nombres jusqu’à 100 en anglais',
    ['Les dizaines : ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred.', 'Pour 21 à 99 : la dizaine, un trait d’union, puis l’unité : twenty-one, forty-five, ninety-nine.', 'Attention : forty s’écrit sans u (pas « fourty »).', 'De 13 à 19, on dit -teen : thirteen, fourteen… ; les dizaines finissent par -ty : thirty, forty…', '100 se dit « one hundred ».'],
    'Écris 47 en anglais.',
    ['47, c’est 40 et 7.', '40 se dit « forty », 7 se dit « seven ».', 'On écrit « forty-seven », avec un trait d’union.'],
    ['Découpe le nombre en dizaine et unité.', 'N’oublie pas le trait d’union.', 'Compare bien -teen et -ty.'],
    ['Confondre « fourteen » (14) et « forty » (40).', 'Écrire « fourty » avec un u.', 'Oublier le trait d’union.'],
    'Plumo a écrit « fourty » avec un u en plus. Le u est reparti tout seul, il ne se sentait pas à sa place. 🔢');
  // ═════════ v14.06 ═════════
  f('langlais/ce-en-petites-phrases', 'CE : petites phrases en anglais',
    ['J’ai… : « I’ve got a dog. » (n’oublie pas « a » ou « an »).', 'J’aime… / je n’aime pas… : « I like apples. », « I don’t like spiders. »', 'Demander poliment : « Can I have an apple, please? »', 'Le temps qu’il fait : « It’s sunny. », « It’s raining. »', 'Il y a… : « There is a teacher. » (un seul), « There are ten tables. » (plusieurs).'],
    'Dis en anglais : « Est-ce que je peux avoir un crayon, s’il te plaît ? »',
    ['On demande poliment avec « Can I have… ».', 'Un crayon se dit « a pencil ».', 'On finit par « please » : « Can I have a pencil, please? »'],
    ['Apprends les phrases par cœur, comme des chansons.', 'Joue la scène avec quelqu’un.', 'Vérifie le « a » devant le nom et le « s » du pluriel.'],
    ['Dire « I am a dog » pour « j’ai un chien » (ça veut dire « je suis un chien » !).', 'Dire « I likes » : avec « I », pas de « s ».', 'Dire « There is ten tables » : plusieurs choses → « There are ».'],
    'Plumo a voulu dire « j’ai un chien » et a dit « I am a dog ». Il a dû aboyer toute la journée pour rester cohérent. 🐶');
})();
