// Ami des mots — v11.5 : fiches de cours des nouveaux chapitres de latin et de grec (js/mat-lca-plus.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('lca/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const TRAD = ['Repérer le verbe conjugué et son temps grâce à sa terminaison.', 'Chercher le sujet au nominatif, puis les compléments d’après leurs cas.', 'Traduire en bon français, sans oublier aucun mot, puis relire pour vérifier le sens.'];
  const ETYMO = ['Isoler le radical du mot français (enlever préfixes et suffixes).', 'Retrouver le mot latin ou grec correspondant et son sens.', 'Vérifier en cherchant d’autres mots de la même famille.'];
  const CIVI = ['Situer : quand, où, qui ?', 'Expliquer avec le vocabulaire latin ou grec précis (et sa traduction).', 'Relier à aujourd’hui : mots, lieux, institutions qui en viennent.'];

  f('lca5-domus', 'La vie quotidienne à Rome',
    ['La domus des riches : atrium (avec l’impluvium), triclinium (salle à manger), péristyle (jardin à colonnes) ; les plus modestes vivent dans des insulae.', 'La familia réunit parents, enfants et esclaves sous l’autorité du pater familias ; le citoyen porte trois noms (tria nomina).', 'Les enfants : bulla protectrice, école du magister, tablettes de cire et stylet, jeux d’osselets et de noix.', 'Les repas : jentaculum le matin, prandium à midi, cena le soir ; le garum, sauce de poisson, remplace le sel.', 'Les loisirs et la ville : thermes (tepidarium, caldarium, frigidarium), courses au Circus Maximus, aqueducs, marché des nundinae.'],
    'Décrire une journée d’un enfant romain de famille aisée.',
    ['Le matin : il se lève, prend un léger jentaculum et part à l’école avec son pédagogue.', 'Chez le magister : il écrit sur sa tablette de cire avec un stylet.', 'L’après-midi : il joue aux osselets ou accompagne son père aux thermes.', 'Le soir : la famille dîne dans le triclinium, allongée sur des lits.'], CIVI,
    ['Confondre la domus (maison de ville des riches) et la villa (domaine à la campagne).', 'Croire que « familia » désigne seulement les parents et les enfants.', 'Imaginer que tous les Romains vivaient dans de grandes maisons à atrium.'],
    'Plumo voulait un atrium dans son nid. Il a obtenu un trou dans le toit… et l’impluvium quand il pleut. 🏛️');

  f('lca5-mythes', 'Dieux et héros de la mythologie gréco-romaine',
    ['Les Olympiens et leurs noms latins : Zeus-Jupiter, Héra-Junon, Aphrodite-Vénus, Héphaïstos-Vulcain, Hermès-Mercure, Hadès-Pluton.', 'Les grands héros : Héraclès (douze travaux), Persée (Méduse), Thésée (Minotaure), Jason (Toison d’or), Ulysse (Odyssée), Énée (ancêtre des Romains).', 'Les mythes d’origine : Prométhée vole le feu, Pandore libère les maux, Icare vole trop près du soleil.', 'Les créatures : Sirènes, Cyclope, Cerbère, Minotaure, Gorgones ; les Muses inspirent les arts.', 'Beaucoup de mots en viennent : odyssée, panique, dédale, narcissique, talon d’Achille, boîte de Pandore.'],
    'Expliquer l’expression « talon d’Achille ».',
    ['Raconter le mythe : Thétis plonge Achille dans le Styx en le tenant par le talon.', 'Conséquence : tout son corps est invulnérable, sauf le talon.', 'Fin : Pâris le tue d’une flèche au talon pendant la guerre de Troie.', 'Sens actuel : le point faible d’une personne ou d’un système.'],
    ['Identifier le personnage et son mythe.', 'Donner son équivalent grec ou latin.', 'Expliquer le mot ou l’expression français qui en vient.'],
    ['Confondre Héraclès (grec) et Hercule (latin) : c’est le même héros.', 'Mélanger Thésée (Minotaure) et Persée (Méduse).', 'Croire qu’Apollon change de nom chez les Romains : il garde le même.'],
    'Plumo a voulu imiter Icare. Il s’est arrêté à mi-hauteur : « Je suis un hibou, pas un héros tragique. » 🦉');

  f('lca5-mots', 'Premiers mots latins et étymologie',
    ['Le français vient en grande partie du latin : mater (maternel), terra (terrestre), mare (marin), urbs (urbain), vox (vocal).', 'Les préfixes latins : bi- (deux), sub- (sous), omni- (tout), ex- (hors de), in- (dans).', 'Les jours et les mois gardent la trace de Rome : lundi (la Lune), mardi (Mars), décembre (decem, dix).', 'Première déclinaison : rosa au singulier, rosae au pluriel ; la terminaison indique la fonction.', 'Devises et expressions : Fluctuat nec mergitur, carpe diem, alter ego, veni vidi vici.'],
    'Trouver l’origine du mot « omnivore ».',
    ['Découper le mot : omni- + -vore.', 'Omni- vient de « omnis », tout ; -vore vient de « vorare », dévorer.', 'Sens : qui mange de tout.', 'Famille : herbivore, carnivore, insectivore, dévorer, vorace.'], ETYMO,
    ['Les faux amis : « fuit » ne veut pas dire « il fuit », et une « library » anglaise est une bibliothèque.', 'Confondre sol (soleil) et solum (sol).', 'Croire que « pédiatre » vient du pied : il vient du grec « pais », l’enfant.'],
    'Plumo a cherché l’étymologie de « hibou ». Le dictionnaire dit « origine incertaine ». Plumo dit « origine mystérieuse ». 🦉');

  f('lca4-declinaisons', 'Les trois premières déclinaisons et les fonctions',
    ['Six cas : nominatif (sujet), vocatif (on appelle), accusatif (COD, mouvement), génitif (complément du nom), datif (attribution), ablatif (moyen, lieu, manière).', 'On reconnaît la déclinaison au génitif singulier : -ae (1re, rosa), -i (2e, dominus), -is (3e, rex, regis).', 'Les neutres ont le même nominatif et le même accusatif, en -a au pluriel : templum, templa.', 'Les prépositions : ad + accusatif (vers) ; in + ablatif (dans, lieu où l’on est) ; in + accusatif (vers, lieu où l’on va).', 'L’adjectif s’accorde en genre, nombre et cas : bonus, bona, bonum.'],
    'Traduire « Servus domino rosam dat ».',
    ['Verbe : dat, 3e personne du singulier du présent de « dare », il donne.', 'Sujet au nominatif : servus, l’esclave.', 'Accusatif : rosam, la rose (COD) ; datif : domino, au maître.', 'Traduction : « L’esclave donne une rose au maître. »'], TRAD,
    ['Prendre -ae toujours pour un pluriel : il peut être génitif ou datif singulier.', 'Oublier que nauta et agricola sont masculins malgré leur -a.', 'Traduire dans l’ordre des mots latins sans regarder les cas.'],
    'Plumo décline son invitation à la 3e déclinaison : « Trop de radicaux pour un seul hibou. » 🦉');

  f('lca4-verbes', 'Conjugaisons : présent, imparfait, futur, parfait',
    ['Quatre conjugaisons (amare, monere, legere, audire) plus la mixte (capere) ; on apprend les temps primitifs : amo, amas, amare, amavi, amatum.', 'Terminaisons personnelles : -o/-m, -s, -t, -mus, -tis, -nt.', 'Imparfait avec -ba- (amabat) ; futur en -bo, -bis (1re et 2e) ou -am, -es (3e et 4e).', 'Parfait sur un radical propre : -i, -isti, -it, -imus, -istis, -erunt (amavi, vidi, dixi, fui).', 'Le verbe « esse » est irrégulier : sum, eram, ero, fui ; « possum » se forme sur lui.'],
    'Analyser « audiebant ».',
    ['Radical : audi-, du verbe « audire », écouter (4e conjugaison).', 'Marque de temps : -eba-, imparfait.', 'Terminaison : -nt, 3e personne du pluriel.', 'Traduction : « ils écoutaient ».'], TRAD,
    ['Confondre « fuit » (il a été) et le verbe français « fuir ».', 'Former le futur de « legere » en -bo : c’est « legam ».', 'Oublier qu’un parfait se traduit par le passé simple dans un récit.'],
    'Plumo conjugue « dormire » à tous les temps. Surtout au présent, pendant le cours de latin. 😴');

  f('lca4-republique', 'Rome, des rois à la République',
    ['Sept rois légendaires, de Romulus à Tarquin le Superbe, chassé en 509 av. J.-C. ; les Étrusques influencent Rome.', 'Institutions de la République : deux consuls élus pour un an, Sénat, comices, tribuns de la plèbe (veto), dictateur en cas de crise, cursus honorum.', 'Patriciens et plébéiens : longue lutte pour l’égalité des droits ; loi des Douze Tables vers 450 av. J.-C.', 'Conquêtes : guerres puniques contre Carthage (Hannibal, Scipion), Méditerranée devenue « Mare nostrum », provinces.', 'Crise de la République : Spartacus, triumvirat, César franchit le Rubicon (49 av. J.-C.), assassiné aux ides de mars 44 av. J.-C.'],
    'Expliquer le rôle des tribuns de la plèbe.',
    ['Contexte : les plébéiens réclament des droits face aux patriciens.', 'Création : des magistrats chargés de les protéger.', 'Pouvoir : le veto, « j’interdis », qui bloque une décision.', 'Héritage : le mot « veto » existe encore dans la vie politique actuelle.'], CIVI,
    ['Confondre la République romaine et une démocratie moderne : le pouvoir reste aux plus riches.', 'Croire que César était roi ou empereur : il était dictateur.', 'Mélanger Hannibal (Carthage) et Vercingétorix (Gaule).'],
    'Plumo s’est présenté au consulat du square. Élu pour un an, il a demandé un second consul… pour faire le travail. 🦉');

  f('lca3-empire', 'L’Empire romain',
    ['Octave reçoit le titre d’Auguste en 27 av. J.-C. : naissance du Principat ; la pax romana dure deux siècles.', 'Les frontières : le limes, le mur d’Hadrien ; l’Empire est à son apogée sous Trajan, vers 117.', 'Romanisation des provinces : voies romaines, villes (Lugdunum, Lutèce), langue latine ; en 212, l’édit de Caracalla étend la citoyenneté.', 'Les spectacles : amphithéâtre (gladiateurs : rétiaire, mirmillon), cirque, et la critique de Juvénal sur « du pain et des jeux ».', 'Christianisme : persécutions (Néron), conversion de Constantin, religion officielle en 380 (Théodose) ; fin de l’Empire d’Occident en 476.'],
    'Expliquer ce qu’est la romanisation de la Gaule.',
    ['Après la conquête par César (58-52 av. J.-C.), la Gaule devient plusieurs provinces.', 'On construit des villes, des routes, des thermes, des théâtres.', 'Les Gaulois adoptent peu à peu le latin, le droit et le mode de vie romains.', 'Héritage : le français vient du latin parlé en Gaule.'], CIVI,
    ['Croire qu’Auguste se fait appeler roi : il se dit « princeps ».', 'Confondre l’amphithéâtre (gladiateurs) et le cirque (courses de chars).', 'Oublier que l’Empire d’Orient dure jusqu’en 1453.'],
    'Plumo a construit un limes autour de son nid. Les écureuils l’ont franchi en sautant. Comme quoi. 🐿️');

  f('gr3-langue', 'Lire et écrire le grec',
    ['L’alphabet grec compte 24 lettres, d’alpha à oméga ; certaines se transcrivent par deux lettres : θ (th), φ (ph), χ (ch), ψ (ps).', 'Pièges de lecture : ρ se lit r, π se lit p, η est un ê long, ω un ô long.', 'Racines utiles : hydr- (eau), gê (terre), micro- (petit), télé- (loin), graph- (écrire), kratos (pouvoir), sophia (sagesse).', 'Premiers mots : kai (et), adelphos (frère), hippos (cheval), pais, paidos (enfant), logos (parole, raison).', 'Premières formes : nominatif masculin en -os (logos) ; présent en -ô à la 1re personne (graphô, j’écris).'],
    'Lire et expliquer le mot φιλοσοφία.',
    ['Transcrire lettre à lettre : ph-i-l-o-s-o-ph-i-a.', 'Découper : philo- (qui aime) + sophia (la sagesse).', 'Sens : l’amour de la sagesse.', 'Famille : philosophe, philanthrope, sophiste.'], ETYMO,
    ['Lire ρ comme un p.', 'Confondre ε (e bref) et η (ê long), ο (o bref) et ω (ô long).', 'Croire que « sophia » a donné « sofa » !'],
    'Plumo a écrit son nom en grec : ΠΛΟΥΜΟ. Il trouve que ça lui donne un petit air de philosophe. 🦉');

  f('gr3-cite', 'Athènes, Sparte, le théâtre et les Jeux',
    ['Athènes : cité d’Athéna, Acropole et Parthénon, démocratie de Périclès ; seuls les citoyens hommes votent à l’Ecclésia.', 'Sparte : cité militaire, éducation de l’agôgê, citoyens « Égaux » servis par les hilotes.', 'Guerres médiques : Marathon (490 av. J.-C.), Thermopyles et Salamine (480 av. J.-C.) ; trières et hoplites.', 'Théâtre : né des fêtes de Dionysos, acteurs masqués, chœur dans l’orchestra, concours de tragédies et de comédies.', 'Jeux olympiques en l’honneur de Zeus, tous les quatre ans, depuis 776 av. J.-C. selon la tradition ; couronne d’olivier.'],
    'Comparer l’éducation à Athènes et à Sparte.',
    ['Sparte : éducation collective et militaire (agôgê) dès 7 ans.', 'Athènes : école, musique, gymnastique et lecture d’Homère, avec un pédagogue.', 'Point commun : préparer des citoyens capables de défendre la cité.', 'Différence : Athènes valorise aussi la parole et les arts.'], CIVI,
    ['Croire que tous les Athéniens votaient : femmes, esclaves et métèques en étaient exclus.', 'Confondre Thermopyles (défaite héroïque) et Salamine (victoire navale).', 'Imaginer des médailles d’or aux Jeux antiques.'],
    'Plumo a participé à la course du stade. Il a volé au lieu de courir. Disqualifié, mais très fier. 🦉');

  f('gr-lycee-textes', 'Homère, la tragédie, l’histoire et la philosophie',
    ['Épopée : l’Iliade (la colère d’Achille) et l’Odyssée (le retour d’Ulysse), en hexamètres dactyliques, attribuées à Homère.', 'Tragédie : Eschyle (l’Orestie et le premier tribunal), Sophocle (Œdipe roi, Antigone), Euripide (Médée) ; Aristote et la catharsis.', 'Comédie : Aristophane (Les Nuées, Lysistrata), qui se moque des puissants et défend la paix.', 'Histoire : Hérodote (guerres médiques, l’« enquête ») et Thucydide (guerre du Péloponnèse, recherche des causes).', 'Philosophie : Socrate (maïeutique, « je sais que je ne sais rien »), Platon (Apologie, allégorie de la caverne), Aristote (Lycée), Épicure (ataraxie).'],
    'Commenter la ruse d’Ulysse face au Cyclope (Odyssée, chant IX).',
    ['Situer : Ulysse et ses compagnons sont prisonniers de la grotte de Polyphème.', 'Analyser la ruse : le faux nom « Personne » et le pieu brûlant.', 'Interpréter : la mètis, l’intelligence rusée, triomphe de la force brute.', 'Ouvrir : la ruse d’Ulysse rappelle celle du cheval de Troie.'],
    ['Lire le texte en traduction puis repérer quelques mots grecs clés.', 'Situer l’œuvre (auteur, genre, époque) et le passage.', 'Analyser les procédés (épithètes, discours, images) au service d’une idée.'],
    ['Confondre Hérodote (guerres médiques) et Thucydide (guerre du Péloponnèse).', 'Croire que l’Iliade raconte toute la guerre de Troie : elle n’en couvre que quelques semaines.', 'Prendre « épicurien » au sens de « gourmand » : Épicure prône des plaisirs simples.'],
    'Plumo a lu l’Odyssée. Depuis, quand on lui demande qui a mangé les biscuits, il répond « Personne ». 🍪');
})();
