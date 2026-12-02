// Ami des mots — v12.9 : fiches de cours des 6 chapitres d’anglais de niveau C2 (js/mat-anglais-c2.js).
// La vanne de Plumo taquine la confusion, jamais l’élève.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('langlais/c2-idioms', 'C2 : idioms et proverbes',
    ['Un idiom ne se traduit pas mot à mot : on cherche l’équivalent français (to let the cat out of the bag = vendre la mèche).',
     'Images courantes : animaux (a red herring, the elephant in the room), météo (a storm in a teacup, every cloud has a silver lining), corps (to pull someone’s leg).',
     'Beaucoup de proverbes ont un équivalent français proche, mais pas toujours la même image (chickens / peau de l’ours).',
     'Registre : les idioms sont surtout oraux et journalistiques ; on les dose dans un essai formel.',
     'Au niveau C2, on les reconnaît à l’écrit et on en emploie quelques-uns à bon escient à l’oral.'],
    'Traduis : « Il ne faut pas vendre la peau de l’ours avant de l’avoir tué. »', ['Repère le sens : ne pas se réjouir trop tôt.', 'Cherche le proverbe anglais au même sens, pas la même image.', 'Réponse : Don’t count your chickens before they hatch.', 'Vérifie le registre : proverbe courant, utilisable à l’oral comme à l’écrit.'],
    ['Apprends chaque idiom avec une phrase d’exemple.', 'Classe-les par thème (animaux, météo, corps).', 'Méfie-toi du sens littéral : il est presque toujours faux.'],
    ['Traduire mot à mot.', 'Confondre deux proverbes proches (eggs in one basket / chickens).', 'Placer trop d’idioms dans un essai formel.'],
    'Plumo a traduit « it’s raining cats and dogs » au pied de la lettre. Il a passé l’après-midi à chercher les chats sous la pluie. 🐱');

  f('langlais/c2-phrasal', 'C2 : phrasal verbs et collocations',
    ['Un phrasal verb = verbe + particule ; le sens change avec la particule : put up (construire, héberger), put up with (supporter), put off (reporter), put out (éteindre).',
     'Paires à connaître : look up to (admirer) ≠ look down on (mépriser) ; fall out (se brouiller) ≠ make up (se réconcilier).',
     'Collocations : make a mistake / a decision ; do homework ; take a risk ; pay attention.',
     'Adjectifs de collocation : heavy rain, strong wind, strong coffee, thick fog.',
     'Noms collectifs : a swarm of bees, a flock of sheep, a herd of cows, a pack of wolves.'],
    'Complète : « I can’t ___ ___ ___ this noise any more. »', ['Le sens attendu : supporter.', 'Le phrasal verb : put up with (trois mots).', 'Réponse : I can’t put up with this noise any more.'],
    ['Apprends les phrasal verbs par verbe de base (put, take, get) avec chaque particule.', 'Note les collocations en bloc, sans les décomposer.', 'Relis ta phrase à voix haute : une collocation fausse « sonne » mal.'],
    ['Confondre put off (reporter) et call off (annuler).', 'Dire do a mistake.', 'Dire strong rain au lieu de heavy rain.'],
    'Plumo voulait reporter la réunion. Il a dit « call it off ». Plus de réunion du tout : les autres hiboux étaient ravis. 🦉');

  f('langlais/c2-grammaire', 'C2 : grammaire avancée',
    ['Inversion après une expression négative ou restrictive en tête : Never have I…, Not until… did I…, Under no circumstances should you…, No sooner had… than…',
     'Conditions inversées (style soutenu) : Had I known = If I had known ; Should you need = If you need ; Were it not for = If it were not for.',
     'Subjonctif de recommandation : It is essential that he be ; They recommended that it be rejected (base verbale).',
     'Phrases clivées : What I need is… ; It was Tom who… ; participiales : Having read the email, she…',
     'Structures soutenues : She is said to have lived… ; Much as I admire him… ; I wish you would stop…'],
    'Réécris avec une inversion : « I had never seen such a thing. »', ['Place l’adverbe négatif en tête : Never.', 'Inverse sujet et auxiliaire : had I.', 'Réponse : Never had I seen such a thing.'],
    ['Repère le mot négatif ou restrictif en tête de phrase.', 'Inverse l’auxiliaire et le sujet ; ajoute do/does/did s’il n’y a pas d’auxiliaire.', 'Garde ces structures pour l’écrit soutenu et les discours.'],
    ['Oublier l’inversion après Not until ou Little.', 'Écrire that he is au lieu de that he be.', 'Confondre no sooner… than et hardly… when.'],
    'Plumo a inversé le sujet et le verbe… dans toutes ses phrases. Même pour commander une pizza. 🍕');

  f('langlais/c2-nuances', 'C2 : nuances, faux amis et registre',
    ['Paronymes : imply (sous-entendre) / infer (déduire) ; affect (verbe) / effect (nom) ; eminent / imminent ; principal / principle.',
     'Faux amis : actually (en fait), eventually (finalement), sensible (raisonnable), disinterested (impartial).',
     'Dénombrable ou non : fewer people, less water ; continual (répété) ≠ continuous (ininterrompu).',
     'Registre : get going < start < commence ; Got your letter! < We acknowledge receipt of your letter.',
     'Hedging et understatement : would seem to suggest, it could be argued ; not bad at all = très bien.'],
    'Corrige : « Actually, the president is visiting Japan. » (= actuellement)', ['Repère le faux ami : actually = en fait.', 'Pour « actuellement », on dit currently ou at present.', 'Réponse : Currently, the president is visiting Japan.'],
    ['Tiens une liste de faux amis avec une phrase pour chacun.', 'Adapte le registre au destinataire (ami, professeur, entreprise).', 'Dans un essai, nuance avec le hedging plutôt qu’avec obviously.'],
    ['Traduire actuellement par actually.', 'Confondre affect et effect.', 'Écrire less people.'],
    'Plumo a écrit « Eventually, I will come » pour dire « peut-être ». Ses amis l’attendent encore, persuadés qu’il finira par venir. ⏳');

  f('langlais/c2-transformations', 'C2 : formation des mots et transformations',
    ['Formation des mots : repère la nature du mot attendu (nom, adjectif, adverbe, verbe) puis le préfixe ou suffixe : decide → decision ; rely → reliability.',
     'Préfixes négatifs : im- (impractical), un- (unlikely), in- (inefficient), dis- (dishonest) ; suffixe -en pour un verbe (widen).',
     'Transformations (key word) : garder le sens, employer le mot donné sans le modifier, 3 à 8 mots.',
     'Structures fréquentes : It is years since… ; may have + participe ; He is said to be ; I wish I had ; such a… that ; have something done ; needn’t have ; But for… ; There’s no point in…',
     'C2 Proficiency : épreuve Reading and Use of English en 7 parties (1 h 30) ; le C2 correspond à la maîtrise de la langue.'],
    'Transforme avec SINCE : « I haven’t played tennis for two years. »', ['Le sens : la dernière fois, c’était il y a deux ans.', 'Structure : It is + durée + since + sujet + last + prétérit.', 'Réponse : It is two years since I last played tennis.'],
    ['Lis toute la phrase avant de choisir la forme du mot.', 'Vérifie le pluriel et le sens (positif ou négatif) du mot formé.', 'Compte les mots de ta transformation et garde le mot donné intact.'],
    ['Former un adjectif là où il faut un nom.', 'Changer le mot clé imposé.', 'Changer le sens de la phrase de départ.'],
    'Plumo devait écrire « impractical ». Il a inventé « dispractical ». Le dictionnaire a fait semblant de ne pas le voir. 📖');

  f('langlais/c2-rhetorique', 'C2 : rhétorique, figures de style et analyse littéraire',
    ['Figures : anaphora (I have a dream…), oxymoron (deafening silence), simile (as brave as a lion), metaphor (time is a thief), alliteration, hyperbole, antithesis, metonymy.',
     'Rhétorique d’Aristote : ethos (crédibilité), pathos (émotion), logos (raisonnement).',
     'Essai argumentatif : thèse à la fin de l’introduction, paragraphes argumentés, concession (admittedly), contre-argument (critics contend), conclusion.',
     'Narration : free indirect speech (discours indirect libre), unreliable narrator ; versification : iambic pentameter (5 accents).',
     'Genres et tons : satire (Swift, Orwell), registre formel d’une lettre (Yours sincerely / Yours faithfully).'],
    'Analyse : « It was the best of times, it was the worst of times. »', ['Repère la structure répétée : it was the … of times.', 'Repère l’opposition : best / worst.', 'Figure : antithèse (et anaphore) ; effet : une époque pleine de contradictions.', 'Rédige : Dickens opens with an antithesis that captures the contradictions of the age.'],
    ['Nomme la figure, cite l’exemple, explique l’effet.', 'Emploie le vocabulaire anglais de l’analyse (the author conveys, highlights, suggests).', 'Dans l’essai, annonce ta thèse dès l’introduction.'],
    ['Confondre simile et metaphor.', 'Nommer une figure sans en expliquer l’effet.', 'Oublier la thèse dans l’introduction.'],
    'Plumo a écrit un essai entier en hyperboles. Le correcteur a dit : « a million times better » ne vaut pas une bonne note. 📝');
})();
