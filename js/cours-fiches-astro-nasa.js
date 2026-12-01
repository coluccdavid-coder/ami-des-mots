// Ami des mots — v10.79 : fiches de cours des matières ASTROPHYSIQUE (11 chapitres) et OBJECTIF NASA (12 chapitres).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (k, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(k, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const MA = ['Vérifier les unités et les ordres de grandeur.', 'Faire un schéma de la situation.', 'Relier chaque résultat à une observation réelle.'];

  f('astro/etoiles', 'Étoiles, galaxies et Univers', ['Les étoiles brillent par fusion nucléaire de l’hydrogène en hélium.', 'Une galaxie rassemble des milliards d’étoiles ; la Voie lactée est une galaxie spirale.', 'L’année-lumière est une distance : environ 9 500 milliards de km.', 'Observer loin, c’est observer dans le passé.'],
    'Une étoile est à 100 années-lumière. Quand sa lumière observée aujourd’hui est-elle partie ?', ['Une année-lumière est la distance parcourue par la lumière en un an.', 'La lumière a donc mis 100 ans à nous parvenir.', 'Nous voyons l’étoile telle qu’elle était il y a 100 ans.'], MA,
    ['Prendre l’année-lumière pour une durée.', 'Confondre étoile et planète.', 'Croire que toutes les étoiles visibles existent encore exactement comme on les voit.'],
    'Plumo a voulu compter les étoiles de la Voie lactée avant le dîner. Il en restait environ 100 milliards. ⭐');
  f('astro/calculs', 'Calculs d’astrophysicien', ['Vitesse de la lumière c ≈ 3,0 × 10⁸ m/s ; unité astronomique ≈ 1,5 × 10¹¹ m.', 'Distance = vitesse × durée ; puissances de dix indispensables.', 'Loi de Wien : λmax × T ≈ 2,9 × 10⁻³ m·K.', 'Loi de la gravitation : F = G m₁ m₂ / d².'],
    'Combien de temps la lumière du Soleil met-elle pour arriver sur Terre ?', ['Distance : 1,5 × 10¹¹ m ; vitesse : 3,0 × 10⁸ m/s.', 'Durée = distance / vitesse = 500 s.', 'Soit environ 8 minutes et 20 secondes.'], MA,
    ['Oublier de convertir les km en m.', 'Mal gérer les puissances de dix.', 'Donner un résultat sans unité.'],
    'Plumo a voulu calculer la distance de la Lune en comptant ses battements d’ailes. La notation scientifique a été plus efficace. 🔢');
  f('astro/systeme-solaire', 'Le système solaire', ['8 planètes : 4 telluriques (Mercure, Vénus, Terre, Mars) et 4 géantes (Jupiter, Saturne, Uranus, Neptune).', 'Pluton est une planète naine depuis 2006.', 'Ceinture d’astéroïdes entre Mars et Jupiter ; ceinture de Kuiper au-delà de Neptune.', 'Âge : environ 4,6 milliards d’années.'],
    'Pourquoi Vénus est-elle plus chaude que Mercure alors qu’elle est plus loin du Soleil ?', ['Mercure n’a presque pas d’atmosphère : la chaleur s’échappe.', 'Vénus a une atmosphère épaisse riche en CO₂.', 'Un effet de serre intense y piège la chaleur : plus de 460 °C.'], MA,
    ['Croire que la distance au Soleil suffit à prévoir la température.', 'Compter encore Pluton parmi les planètes.', 'Confondre astéroïde et comète.'],
    'Plumo a voulu passer ses vacances sur Vénus pour le soleil. Le climat était un peu trop chaud. 🌋');
  f('astro/lumiere', 'Lumière et spectroscopie', ['La lumière blanche se décompose en spectre continu.', 'Raies d’absorption ou d’émission : signature des éléments chimiques.', 'Décalage vers le rouge : la source s’éloigne.', 'Loi de Wien : la couleur d’une étoile renseigne sur sa température.'],
    'Comment sait-on de quoi est fait le Soleil sans y aller ?', ['On analyse son spectre : des raies noires y apparaissent.', 'Chaque élément absorbe des longueurs d’onde précises.', 'En comparant avec les spectres en laboratoire, on identifie hydrogène, hélium, etc.'], MA,
    ['Confondre spectre d’émission et d’absorption.', 'Croire qu’une étoile rouge est plus chaude qu’une bleue.', 'Oublier que l’hélium a été découvert d’abord dans le Soleil.'],
    'Plumo a voulu faire un spectre avec un prisme en sucre. Il a surtout fait un caramel. 🌈');
  f('astro/gravitation', 'Gravitation et lois de Kepler', ['Gravitation universelle : F = G m₁ m₂ / d².', 'Kepler 1 : orbites elliptiques, le Soleil à un foyer.', 'Kepler 2 : une planète va plus vite près du Soleil (loi des aires).', 'Kepler 3 : T² / a³ constant pour un même astre central.'],
    'Une planète a une période de 8 ans. Quel est son demi-grand axe en unités astronomiques ?', ['Pour le Soleil, avec T en années et a en UA : T² = a³.', 'T² = 64, donc a³ = 64.', 'a = 4 UA.'], MA,
    ['Confondre période et distance.', 'Croire que les orbites sont des cercles parfaits.', 'Oublier que la loi s’applique pour un même astre central.'],
    'Plumo a voulu tourner autour du Soleil en un an et demi. Kepler lui a demandé de changer d’orbite. 🌍');
  f('astro/vie-etoiles', 'Vie et mort des étoiles', ['Naissance dans des nébuleuses ; séquence principale (fusion de l’hydrogène).', 'Étoile comme le Soleil : géante rouge puis naine blanche.', 'Étoile massive : supernova, puis étoile à neutrons ou trou noir.', 'Les éléments lourds viennent des étoiles : « nous sommes des poussières d’étoiles ».'],
    'Que deviendra le Soleil dans environ 5 milliards d’années ?', ['Il aura épuisé l’hydrogène de son cœur.', 'Il gonflera en géante rouge.', 'Il finira en naine blanche entourée d’une nébuleuse planétaire.'], MA,
    ['Croire que le Soleil deviendra un trou noir.', 'Confondre supernova et nova.', 'Oublier que la masse décide du destin.'],
    'Plumo s’inquiétait de la fin du Soleil pour demain. Il lui reste environ 5 milliards d’années de goûters. ☀️');
  f('astro/galaxies', 'Galaxies et matière noire', ['Types : spirales, elliptiques, irrégulières.', 'La Voie lactée et Andromède se rapprochent.', 'La vitesse de rotation des étoiles indique une masse invisible : la matière noire.', 'Au centre des grandes galaxies : un trou noir supermassif.'],
    'Pourquoi pense-t-on qu’il existe de la matière noire ?', ['On mesure la vitesse des étoiles loin du centre d’une galaxie.', 'Elle reste élevée, alors qu’elle devrait diminuer avec la seule matière visible.', 'Il faut donc une masse supplémentaire invisible.'], MA,
    ['Confondre matière noire et trou noir.', 'Croire que la matière noire a été observée directement.', 'Oublier les autres indices (lentilles gravitationnelles).'],
    'Plumo a cherché la matière noire sous son lit. Il n’a trouvé que des chaussettes. 🧦');
  f('astro/cosmologie', 'Cosmologie', ['Univers en expansion : loi de Hubble-Lemaître v = H₀ × d.', 'Big Bang : environ 13,8 milliards d’années.', 'Fond diffus cosmologique : lumière la plus ancienne, à 2,7 K.', 'Énergie noire : accélération de l’expansion.'],
    'Une galaxie s’éloigne deux fois plus vite qu’une autre. Que peut-on dire de sa distance ?', ['La loi de Hubble-Lemaître dit que la vitesse est proportionnelle à la distance.', 'Deux fois plus de vitesse signifie deux fois plus de distance.', 'Elle est donc environ deux fois plus loin.'], MA,
    ['Imaginer le Big Bang comme une explosion dans un espace vide.', 'Croire que nous sommes au centre de l’Univers.', 'Confondre âge de l’Univers et âge du Soleil.'],
    'Plumo a gonflé un ballon pour comprendre l’expansion. Le ballon a éclaté, l’Univers non. 🎈');
  f('astro/exoplanetes', 'Exoplanètes', ['Première autour d’une étoile de type solaire : 51 Pegasi b (1995).', 'Méthodes : transits et vitesses radiales.', 'Zone habitable : eau liquide possible en surface.', 'Plusieurs milliers d’exoplanètes confirmées.'],
    'Que mesure-t-on avec la méthode des transits ?', ['La planète passe devant son étoile.', 'La luminosité de l’étoile baisse légèrement.', 'La profondeur de la baisse donne la taille de la planète, la répétition sa période.'], MA,
    ['Confondre zone habitable et planète habitée.', 'Croire que toutes les exoplanètes sont photographiées.', 'Oublier les biais d’observation.'],
    'Plumo a guetté un transit devant sa lampe de chevet. C’était une mouche. 🪐');
  f('astro/instruments', 'Télescopes et missions spatiales', ['Lunette (lentilles) et télescope (miroirs).', 'Plus le diamètre est grand, plus on capte de lumière et de détails.', 'Télescopes spatiaux : Hubble (1990), James Webb (2021).', 'Radiotélescopes et réseaux (Event Horizon Telescope).'],
    'Pourquoi construire des télescopes de plus en plus grands ?', ['Un grand miroir collecte plus de lumière.', 'On voit des objets plus faibles et plus lointains.', 'Le pouvoir séparateur augmente : on distingue plus de détails.'], MA,
    ['Confondre grossissement et taille du miroir.', 'Croire que les télescopes spatiaux vont « plus près » des étoiles.', 'Oublier l’intérêt des autres longueurs d’onde.'],
    'Plumo a construit un télescope avec un rouleau d’essuie-tout. Il a vu… l’intérieur du rouleau. 🔭');
  f('astro/objets-compacts', 'Trous noirs, étoiles à neutrons, ondes gravitationnelles', ['Étoile à neutrons : très dense, parfois pulsar.', 'Trou noir : rien ne s’échappe de son horizon.', 'Ondes gravitationnelles : première détection le 14 septembre 2015 (LIGO).', 'Images de trous noirs : M87* (2019), Sagittarius A* (2022).'],
    'Comment « voit-on » un trou noir s’il n’émet pas de lumière ?', ['On observe la matière chaude autour, qui brille.', 'On suit les étoiles qui tournent autour.', 'On détecte les ondes gravitationnelles des fusions.'], MA,
    ['Croire qu’un trou noir aspire tout l’Univers.', 'Confondre pulsar et quasar.', 'Oublier que les ondes gravitationnelles vont à la vitesse de la lumière.'],
    'Plumo a voulu photographier un trou noir avec son téléphone. Il a obtenu une très belle photo noire. 🕳️');

  const MN = ['Lire les données en anglais technique sans paniquer.', 'Vérifier unités et conversions avant tout calcul.', 'Relier la notion à une mission réelle.'];
  f('nasa/parcours', 'Parcours et diplômes', ['La NASA recrute surtout des citoyens américains ; l’ESA recrute des Européens.', 'Voies : ingénieur, scientifique, pilote, médecin ; études longues en sciences.', 'Anglais indispensable.', 'En France : CNES, écoles d’ingénieurs, universités, ISAE-Supaéro.'],
    'Un élève français rêve de devenir astronaute. Quelle voie réaliste ?', ['Viser un master ou un diplôme d’ingénieur scientifique, avec de l’expérience professionnelle.', 'Maîtriser l’anglais et garder une excellente forme physique.', 'Postuler lors des campagnes de recrutement de l’ESA, qui sont rares.'], MN,
    ['Croire qu’on postule directement à la NASA sans être américain.', 'Négliger l’anglais.', 'Oublier les nombreux métiers du spatial au sol.'],
    'Plumo a envoyé sa candidature d’astronaute avec une photo de ses plumes. L’ESA attend aussi des diplômes. 🚀');
  f('nasa/metiers', 'Métiers de la NASA et du spatial', ['Ingénieurs (propulsion, structures, logiciels), scientifiques, contrôleurs de mission.', 'Médecins et spécialistes de la vie à bord.', 'Techniciens, opérateurs, data scientists.', 'Le spatial emploie beaucoup plus au sol que dans l’espace.'],
    'Quels métiers interviennent pour lancer un satellite ?', ['Ingénieurs qui conçoivent et testent le satellite.', 'Équipes du lanceur et de la base de lancement.', 'Contrôleurs qui suivent et pilotent le satellite en orbite.'], MN,
    ['Réduire le spatial aux astronautes.', 'Oublier les métiers du numérique.', 'Négliger les métiers techniques.'],
    'Plumo a voulu être contrôleur de mission pour pouvoir dire « Houston ». Il a appris qu’il faut aussi surveiller des écrans. 🛰️');
  f('nasa/fusees', 'Fusées et propulsion', ['Principe : action-réaction (troisième loi de Newton).', 'Les gaz éjectés vers le bas poussent la fusée vers le haut.', 'Étages : on se débarrasse de la masse inutile.', 'Vitesse de satellisation en orbite basse : environ 7,9 km/s.'],
    'Pourquoi une fusée a-t-elle plusieurs étages ?', ['Une fois un réservoir vide, il devient un poids inutile.', 'Le larguer allège la fusée.', 'Les étages suivants accélèrent plus facilement la charge utile.'], MN,
    ['Croire qu’une fusée prend appui sur l’air.', 'Oublier la masse du carburant.', 'Confondre vitesse et accélération.'],
    'Plumo a voulu décoller en battant des ailes très fort. Newton aurait préféré des moteurs. 🔥');
  f('nasa/orbites', 'Orbites et gravitation', ['Un satellite tombe en permanence mais avance assez vite pour ne jamais toucher le sol.', 'Orbite basse (ISS, environ 400 km) ; orbite géostationnaire (environ 36 000 km).', 'Plus l’orbite est haute, plus la période est longue.', 'Lois de Kepler et gravitation de Newton.'],
    'Pourquoi un satellite géostationnaire semble-t-il immobile dans le ciel ?', ['Il tourne au-dessus de l’équateur.', 'Sa période est égale à celle de la rotation de la Terre.', 'Il reste donc au-dessus du même point.'], MN,
    ['Croire qu’il n’y a pas de gravité en orbite.', 'Confondre altitude et vitesse.', 'Oublier que l’ISS fait le tour de la Terre en 90 minutes environ.'],
    'Plumo a voulu se mettre en orbite autour du lampadaire. Il lui manquait 7,9 km/s. 🌍');
  f('nasa/communications', 'Communications et distances', ['Les signaux radio voyagent à la vitesse de la lumière.', 'Délai Terre-Lune : un peu plus d’une seconde ; Terre-Mars : de quelques minutes à plus de 20 minutes.', 'Les grandes antennes du Deep Space Network suivent les sondes lointaines.', 'Les sondes doivent être autonomes à cause du délai.'],
    'Pourquoi un rover sur Mars ne peut-il pas être piloté en direct comme une voiture téléguidée ?', ['Le signal met plusieurs minutes à faire l’aller.', 'La réponse met autant de temps au retour.', 'Le rover reçoit donc des séquences de commandes et décide seul de certains gestes.'], MN,
    ['Croire que la communication est instantanée.', 'Oublier que la distance Terre-Mars varie.', 'Confondre radio et son.'],
    'Plumo a voulu appeler Mars en visio. La connexion avait 20 minutes de décalage. 📡');
  f('nasa/unites', 'Unités et conversions', ['Système international : mètre, kilogramme, seconde.', 'La NASA utilise aussi des unités anglo-saxonnes (pieds, livres, miles).', 'Mars Climate Orbiter (1999) a été perdue à cause d’une erreur de conversion d’unités.', 'Toujours écrire les unités dans les calculs.'],
    'Une équipe donne une force en livres-force, l’autre l’utilise comme des newtons. Quel risque ?', ['1 livre-force vaut environ 4,45 N.', 'Les calculs de trajectoire sont faux d’un facteur 4,45.', 'C’est ce type d’erreur qui a causé la perte de Mars Climate Orbiter.'], MN,
    ['Recopier un nombre sans son unité.', 'Mélanger deux systèmes d’unités.', 'Arrondir trop tôt.'],
    'Plumo a mesuré sa fusée en pieds et sa piste en mètres. La fusée n’a pas trouvé la piste. 📏');
  f('nasa/survie', 'Vie à bord', ['En apesanteur, muscles et os s’affaiblissent : 2 heures de sport par jour environ.', 'L’eau est recyclée (y compris l’urine) à bord de l’ISS.', 'Les rayonnements sont un risque majeur pour les longues missions.', 'Le sommeil, l’alimentation et la santé mentale sont suivis de près.'],
    'Pourquoi les astronautes font-ils du sport tous les jours dans l’ISS ?', ['Sans pesanteur, les muscles et les os travaillent peu.', 'Ils perdent de la masse musculaire et osseuse.', 'Le sport limite ces pertes pour le retour sur Terre.'], MN,
    ['Croire qu’il n’y a aucune gravité dans l’ISS (elle est en chute libre).', 'Oublier le risque des rayonnements.', 'Négliger la santé mentale.'],
    'Plumo a voulu flotter dans l’ISS sans faire de sport. Ses ailes ont protesté au retour. 🏋️');
  f('nasa/exploration', 'Missions : Apollo, ISS, Artemis, Mars', ['Apollo 11 (1969) : premiers pas sur la Lune.', 'ISS : occupée en permanence depuis novembre 2000.', 'Artemis : retour humain vers la Lune ; Artemis I (2022) sans équipage.', 'Mars : rovers Curiosity et Perseverance, hélicoptère Ingenuity.'],
    'Quel est l’objectif du programme Artemis ?', ['Ramener des humains sur la Lune.', 'Y établir une présence durable, notamment près du pôle Sud.', 'Préparer de futures missions humaines vers Mars.'], MN,
    ['Confondre Apollo et Artemis.', 'Croire que l’ISS est sur la Lune.', 'Oublier les partenaires internationaux (ESA, JAXA, CSA).'],
    'Plumo a voulu planter un drapeau sur la Lune. Il a dû se contenter du jardin. 🌕');
  f('nasa/anglais', 'Anglais de mission', ['Vocabulaire clé : launch, liftoff, orbit, payload, crew, mission control.', '« Houston, we’ve had a problem » (Apollo 13, 1970).', 'Communication claire et brève, avec confirmation (« copy », « roger »).', 'Les procédures techniques sont rédigées en anglais.'],
    'Que signifie « T-minus 10 seconds » ?', ['« T » désigne l’heure du lancement.', '« minus 10 » : il reste 10 secondes avant cet instant.', 'C’est le compte à rebours avant le décollage.'], MN,
    ['Traduire mot à mot les expressions techniques.', 'Confondre « launch » (lancement) et « lunch » (déjeuner).', 'Oublier de confirmer un message reçu.'],
    'Plumo a répondu « lunch » au lieu de « launch ». Le compte à rebours s’est arrêté pour le goûter. 🥪');
  f('nasa/code', 'Code et logiciels de vol', ['Les logiciels de vol doivent être fiables : tests, redondance, revues de code.', 'Apollo 11 : le logiciel de Margaret Hamilton a géré des alarmes pendant l’alunissage.', 'Langages courants : C, C++, Python pour l’analyse.', 'Une erreur logicielle peut détruire une mission (Ariane 5, vol 501 en 1996).'],
    'Pourquoi tester un logiciel spatial dans toutes les situations possibles ?', ['Dans l’espace, on ne peut pas toujours corriger facilement.', 'Une erreur peut entraîner la perte de la mission.', 'Les tests et la redondance limitent ce risque.'], MN,
    ['Croire qu’un code qui marche une fois est fiable.', 'Oublier les cas limites.', 'Négliger la documentation.'],
    'Plumo a codé sa fusée sans tester. Elle a décollé… dans le mauvais sens. 💻');
  f('nasa/geopolitique', 'Géopolitique de l’espace', ['Course à l’espace pendant la guerre froide : Spoutnik (1957), Gagarine (1961), Apollo 11 (1969).', 'Coopération : la Station spatiale internationale.', 'Nouveaux acteurs : Chine, Inde, entreprises privées.', 'Traité de l’espace (1967) : pas d’appropriation nationale de l’espace.'],
    'Pourquoi l’espace est-il un enjeu de puissance ?', ['Les satellites sont essentiels pour les communications, le GPS et la défense.', 'Les réussites spatiales donnent du prestige.', 'L’accès autonome à l’espace est un enjeu de souveraineté (Europe avec Ariane 6).'], MN,
    ['Réduire l’espace à la science.', 'Oublier les acteurs privés.', 'Ignorer le droit de l’espace.'],
    'Plumo a revendiqué un cratère lunaire. Le traité de l’espace de 1967 l’a gentiment refusé. 🛰️');
  f('nasa/geops', 'GEOPS : géosciences de la Terre et des planètes', ['Les planètes telluriques ont des structures comparables (noyau, manteau, croûte).', 'Mars : volcans géants (Olympus Mons), traces d’eau ancienne.', 'Les satellites observent le climat et les océans terrestres.', 'Les météorites renseignent sur la formation du système solaire.'],
    'Quels indices montrent que de l’eau liquide a coulé sur Mars ?', ['Des vallées et des deltas anciens visibles en orbite.', 'Des minéraux formés en présence d’eau, analysés par les rovers.', 'Des sédiments en couches, comme dans le cratère Jezero.'], MN,
    ['Croire que Mars a de l’eau liquide abondante aujourd’hui en surface.', 'Confondre géologie et astronomie.', 'Oublier l’apport des météorites.'],
    'Plumo a cherché de l’eau sur Mars avec une paille. Les rovers ont des outils plus précis. 🔴');
})();
