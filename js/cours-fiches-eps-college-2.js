// Ami des mots — v12.6 : fiches de cours des 6 nouveaux chapitres d’EPS du collège (js/mat-eps-college-2.js).
// La vanne de Plumo taquine la confusion, jamais l’élève.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('eps/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('eps-collectifs', 'Sports collectifs : règles et tactique',
    ['Handball : 7 joueurs dont le gardien ; 3 pas et 3 secondes au plus ; zone des 6 m réservée au gardien ; exclusion de 2 minutes.',
     'Basket : 5 joueurs ; panier à 2 ou 3 points, lancer franc à 1 point ; pas de reprise de dribble ; 24 secondes pour tirer (FIBA).',
     'Football : 11 joueurs ; hors-jeu ; penalty à 11 m ; cartons jaune (avertissement) et rouge (exclusion).',
     'Volley : 6 joueurs ; 3 touches au plus ; set en 25 points avec 2 d’écart ; rotation à chaque reprise de service. Rugby : passe en arrière, essai à 5 points.',
     'Tactique : se démarquer, occuper la largeur, contre-attaquer ; défendre en individuel ou en zone.'],
    'Ton équipe de handball perd le ballon : que faire ?',
    ['Repli défensif immédiat : tout le monde revient entre le ballon et son but.',
     'Choisir le type de défense annoncé : individuelle ou de zone.',
     'Récupérer le ballon (interception, tir arrêté par le gardien).',
     'Lancer la contre-attaque vite, avant que l’adversaire se replace.'],
    ['Lève la tête avant de passer.', 'Après une passe, déplace-toi pour te démarquer.', 'Communique avec ta voix et tes gestes.'],
    ['Tous se précipiter sur le ballon.', 'Oublier de se replier en défense.', 'Contester les décisions de l’arbitre.'],
    'Plumo a tenté de marquer un panier en volant au-dessus du terrain. L’arbitre a sifflé : « reprise d’ailes ». 🏀');

  f('eps-athle', 'Athlétisme : courses, sauts et lancers',
    ['Vitesse : départ en starting-blocks, un faux départ disqualifie ; record du monde du 100 m : 9,58 s (Bolt, 2009).',
     'Relais : transmission du témoin dans la zone prévue ; le receveur part sur une marque. Haies : 110 m (hommes), 100 m (femmes), 400 m haies.',
     'Demi-fond (800 à 3 000 m) : gérer son allure ; fond : marathon de 42,195 km.',
     'Sauts : longueur (mesurée depuis la planche), triple saut (cloche-pied, foulée, saut), hauteur (Fosbury flop), perche.',
     'Lancers : poids (poussé depuis le cou), disque, javelot (la pointe touche en premier), marteau ; sécurité du secteur avant tout.'],
    'Préparer un saut en longueur.',
    ['Mesurer son élan et poser une marque.',
     'Courir en accélérant, sans ralentir avant la planche.',
     'Impulsion sur un pied, bras et genou libres vers le haut.',
     'Ramener les jambes devant pour la réception et ne pas retomber en arrière.'],
    ['Répète ton élan pour qu’il soit régulier.', 'Regarde loin devant, pas tes pieds.', 'Respecte les consignes de sécurité aux lancers.'],
    ['Mordre la planche.', 'Ralentir juste avant l’impulsion.', 'Lancer quand quelqu’un est dans le secteur.'],
    'Plumo a gagné le saut en longueur. Le juge a précisé que battre des ailes n’était pas réglementaire. 🪶');

  f('eps-endurance', 'Endurance et entraînement',
    ['Endurance : capacité à prolonger un effort ; elle se travaille à allure modérée (on peut encore parler).',
     'Le cœur : fréquence cardiaque au repos, pendant et après l’effort ; estimation de la fréquence maximale : 220 – âge.',
     'VMA (vitesse maximale aérobie) : sert à régler les allures ; fractionné = alternance effort intense / récupération.',
     'Échauffement progressif avant, retour au calme et étirements doux après ; hydratation régulière.',
     'Récupération : sommeil (8 à 10 h pour un adolescent), repos entre les séances ; une douleur vive impose l’arrêt.'],
    'Prendre son pouls après une course.',
    ['Poser deux doigts sur le poignet ou le cou (pas le pouce).',
     'Compter les battements pendant 15 secondes.',
     'Multiplier par 4 pour obtenir les battements par minute.',
     'Comparer avec le pouls de repos et noter dans son carnet.'],
    ['Pars lentement et accélère si tu te sens bien.', 'Note tes séances et tes sensations.', 'Varie les exercices dans la semaine.'],
    ['Partir trop vite.', 'Négliger l’échauffement.', 'Continuer malgré une douleur vive.'],
    'Plumo a fait du fractionné : 30 secondes de vol, 30 secondes de sieste. Il trouve la récupération excellente. 😴');

  f('eps-roles', 'Rôles et arbitrage',
    ['En EPS, on est aussi arbitre, juge, chronométreur, observateur, coach, pareur ou assureur.',
     'L’arbitre fait respecter les règles avec impartialité : bon placement, coup de sifflet net, gestes clairs ; il peut laisser l’avantage.',
     'Le juge note selon des critères connus ; l’observateur relève des données pour aider un camarade.',
     'Sécurité active : parade en gymnastique, vérification du nœud et du baudrier en escalade, matériel rangé.',
     'Fair-play et esprit d’équipe : respecter règles, adversaires, partenaires et arbitre.'],
    'Arbitrer un match de handball en classe.',
    ['Revoir les règles principales avant le match (pas, zone, contacts).',
     'Se placer près de l’action sans gêner le jeu.',
     'Siffler fort, faire le geste et indiquer la direction du jeu.',
     'Expliquer calmement sa décision si besoin.'],
    ['Connais les gestes officiels.', 'Reste neutre, même avec tes amis.', 'Concentre-toi sur l’action en cours.'],
    ['Changer d’avis sous la pression.', 'Siffler sans geste clair.', 'Se placer au milieu des passes.'],
    'Plumo a arbitré un match entre pigeons. Il a sifflé un hors-jeu… en plein vol. Décision très discutée. 🐦');

  f('eps-olympisme', 'Olympisme et culture sportive',
    ['Pierre de Coubertin rénove les Jeux (1894) ; premiers Jeux modernes : Athènes 1896. Paris : 1900, 1924, 2024.',
     'Symboles : cinq anneaux, flamme allumée à Olympie, devise « Citius, Altius, Fortius – Communiter » (2021).',
     'Valeurs olympiques : excellence, amitié, respect ; paralympiques : détermination, égalité, inspiration, courage.',
     'Jeux paralympiques : nés à Stoke Mandeville (1948), premiers Jeux à Rome (1960) ; handisport et sport adapté.',
     'Paris 2024 : parité des athlètes, breaking, Léon Marchand (4 titres). À venir : Los Angeles 2028, Alpes françaises 2030. Lutte antidopage : AMA (1999), AFLD.'],
    'Présenter en une minute les Jeux de Paris 2024.',
    ['Dire où et quand : Paris, été 2024, puis les Jeux paralympiques.',
     'Une nouveauté : la parité entre femmes et hommes, le breaking.',
     'Un exploit : les 4 médailles d’or individuelles de Léon Marchand.',
     'Une valeur illustrée : le respect ou l’inspiration des athlètes paralympiques.'],
    ['Retiens les dates clés sur une frise.', 'Associe chaque symbole à sa signification.', 'Cite un athlète olympique et un athlète paralympique.'],
    ['Confondre Coubertin et les Jeux antiques.', 'Croire que les Paralympiques sont récents.', 'Penser que le dopage est sans danger.'],
    'Plumo voulait porter la flamme olympique. On lui a confié une bougie d’anniversaire : il faut bien commencer quelque part. 🕯️');

  f('eps-sante-vie', 'Santé et bien-être',
    ['L’OMS recommande au moins 60 minutes d’activité physique par jour aux 5-17 ans ; limiter la sédentarité.',
     'Sommeil : 8 à 10 heures pour un adolescent ; éviter les écrans le soir.',
     'Alimentation variée, petit-déjeuner, eau comme boisson principale ; pas de boissons énergisantes.',
     'Posture : sac sur les deux épaules, soulever avec les jambes, dos droit.',
     'Sécurité : baignade surveillée (drapeaux), casque à vélo, prévenir un adulte en cas de blessure ; 112 en urgence.'],
    'Organiser une journée active.',
    ['Aller au collège à pied ou à vélo si c’est possible.',
     'Bouger aux récréations et prendre les escaliers.',
     'Pratiquer une activité qui plaît (club, jeux, balade).',
     'Couper les écrans avant de dormir et se coucher à heure régulière.'],
    ['Bouge un peu chaque jour plutôt que beaucoup une seule fois.', 'Bois de l’eau régulièrement.', 'Écoute ton corps et adapte ton effort.'],
    ['Croire qu’il faut un club pour être actif.', 'Sauter le petit-déjeuner avant l’EPS.', 'Ignorer une douleur ou un malaise.'],
    'Plumo a compté ses pas de la journée. Il a surtout volé : son podomètre est resté à zéro. 🪶');
})();
