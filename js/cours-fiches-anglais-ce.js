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
})();
