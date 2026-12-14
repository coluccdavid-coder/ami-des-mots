// Ami des mots — v14.26 : données du système solaire et de l’univers en 3D (valeurs moyennes arrondies, sources NASA et ESA).
// d = demi-grand axe en unités astronomiques (UA), r = rayon moyen en km, rev = révolution en jours, rot = rotation en heures
// (négatif : rotation rétrograde), incl = inclinaison de l’axe en degrés.
window.UNIVERS3D = {
  soleil: { nom:'Soleil', type:'Étoile naine jaune', r:696340,
    tab:[['Diamètre', '1 392 700 km (109 fois la Terre)'], ['Âge', 'environ 4,6 milliards d’années'], ['Surface', 'environ 5 500 °C'], ['Cœur', 'environ 15 millions de °C'], ['Masse', 'plus de 99 % de la masse du système solaire']],
    faits:['Il brille grâce à la fusion de l’hydrogène en hélium dans son cœur.', 'Sa lumière met environ 8 minutes et 20 secondes pour atteindre la Terre.', 'Il deviendra une géante rouge dans environ 5 milliards d’années.'] },
  planetes: [
    { id:'mercure', l0:252.25, nom:'Mercure', type:'Planète tellurique', d:0.387, r:2440, rev:87.97, rot:1407.6, incl:0.03, coul:[0.62,0.6,0.58], tex:'crateres',
      tab:[['Diamètre', '4 879 km'], ['Distance au Soleil', '0,39 UA (58 millions de km)'], ['Année', '88 jours terrestres'], ['Jour sidéral', '58,6 jours terrestres'], ['Températures', 'de −180 °C à 430 °C']],
      faits:['C’est la plus petite planète et la plus proche du Soleil.', 'Presque sans atmosphère, elle garde mal la chaleur : écarts de température énormes.', 'La mission européenne et japonaise BepiColombo l’étudie.'] },
    { id:'venus', l0:181.98, nom:'Vénus', type:'Planète tellurique', d:0.723, r:6052, rev:224.7, rot:-5832.5, incl:177.4, coul:[0.93,0.82,0.55], tex:'nuages',
      tab:[['Diamètre', '12 104 km'], ['Distance au Soleil', '0,72 UA'], ['Année', '225 jours terrestres'], ['Jour sidéral', '243 jours, sens rétrograde'], ['Surface', 'environ 465 °C']],
      faits:['C’est la planète la plus chaude, à cause d’un effet de serre très fort dû au dioxyde de carbone.', 'Elle tourne sur elle-même à l’envers des autres planètes.', 'Ses nuages d’acide sulfurique reflètent beaucoup la lumière : c’est l’« étoile du Berger ».'] },
    { id:'terre', l0:100.46, nom:'Terre', type:'Planète tellurique', d:1, r:6371, rev:365.25, rot:23.93, incl:23.44, coul:[0.25,0.45,0.85], tex:'terre',
      tab:[['Diamètre', '12 742 km'], ['Distance au Soleil', '1 UA (149,6 millions de km)'], ['Année', '365,25 jours'], ['Jour sidéral', '23 h 56 min'], ['Inclinaison', '23,4°, à l’origine des saisons']],
      faits:['Seule planète connue à abriter la vie, avec de l’eau liquide en surface.', 'Son champ magnétique la protège du vent solaire.', 'Son satellite, la Lune, stabilise l’inclinaison de son axe.'] },
    { id:'mars', l0:355.45, nom:'Mars', type:'Planète tellurique', d:1.524, r:3390, rev:686.98, rot:24.62, incl:25.19, coul:[0.78,0.38,0.22], tex:'mars',
      tab:[['Diamètre', '6 779 km'], ['Distance au Soleil', '1,52 UA'], ['Année', '687 jours terrestres'], ['Jour', '24 h 37 min'], ['Lunes', 'Phobos et Déimos']],
      faits:['Sa couleur rouge vient de l’oxyde de fer de ses poussières.', 'Elle abrite Olympus Mons, le plus grand volcan connu du système solaire.', 'Des rovers comme Curiosity et Perseverance y cherchent des traces de vie passée.'] },
    { id:'ceres', nom:'Cérès', type:'Planète naine', d:2.77, r:470, rev:1680, rot:9.07, incl:4, coul:[0.55,0.53,0.5], tex:'crateres', naine:true,
      tab:[['Diamètre', '939 km'], ['Distance au Soleil', '2,77 UA, dans la ceinture d’astéroïdes'], ['Année', '4,6 ans'], ['Statut', 'planète naine depuis 2006'], ['Exploration', 'sonde Dawn, en orbite de 2015 à 2018']],
      faits:['C’est le plus gros objet de la ceinture d’astéroïdes.', 'Giuseppe Piazzi l’a découverte en 1801.', 'Dawn a photographié des taches brillantes de sels dans le cratère Occator.'] },
    { id:'jupiter', l0:34.4, nom:'Jupiter', type:'Géante gazeuse', d:5.203, r:69911, rev:4332.6, rot:9.93, incl:3.13, coul:[0.82,0.7,0.55], tex:'bandes',
      tab:[['Diamètre', '139 820 km (11 fois la Terre)'], ['Distance au Soleil', '5,2 UA'], ['Année', '11,9 ans'], ['Jour', '9 h 56 min'], ['Grandes lunes', 'Io, Europe, Ganymède, Callisto']],
      faits:['C’est la plus grande planète, plus massive que toutes les autres réunies.', 'Sa Grande Tache rouge est une tempête plus grande que la Terre.', 'Galilée a découvert ses quatre grandes lunes en 1610.'] },
    { id:'saturne', l0:49.94, nom:'Saturne', type:'Géante gazeuse', d:9.537, r:58232, rev:10759, rot:10.66, incl:26.73, coul:[0.9,0.8,0.58], tex:'bandes-pales', anneaux:true,
      tab:[['Diamètre', '116 460 km'], ['Distance au Soleil', '9,5 UA'], ['Année', '29,5 ans'], ['Jour', '10 h 34 min'], ['Grande lune', 'Titan, avec une atmosphère épaisse']],
      faits:['Ses anneaux sont faits de milliards de morceaux de glace et de roche.', 'Sa densité moyenne est inférieure à celle de l’eau.', 'La sonde Cassini l’a étudiée de 2004 à 2017.'] },
    { id:'uranus', l0:313.23, nom:'Uranus', type:'Géante de glaces', d:19.19, r:25362, rev:30687, rot:-17.24, incl:97.77, coul:[0.6,0.85,0.9], tex:'lisse', anneauxFins:true,
      tab:[['Diamètre', '50 724 km'], ['Distance au Soleil', '19,2 UA'], ['Année', '84 ans'], ['Jour', '17 h 14 min, sens rétrograde'], ['Découverte', 'par William Herschel en 1781']],
      faits:['Son axe est couché à près de 98° : elle roule presque sur son orbite.', 'Le méthane de son atmosphère lui donne sa couleur bleu-vert.', 'Seule la sonde Voyager 2 l’a survolée, en 1986.'] },
    { id:'neptune', l0:304.88, nom:'Neptune', type:'Géante de glaces', d:30.07, r:24622, rev:60190, rot:16.11, incl:28.32, coul:[0.25,0.42,0.9], tex:'bandes-bleues',
      tab:[['Diamètre', '49 244 km'], ['Distance au Soleil', '30,1 UA'], ['Année', '165 ans'], ['Jour', '16 h 6 min'], ['Découverte', 'en 1846, prédite par le calcul d’Urbain Le Verrier']],
      faits:['Ses vents sont les plus rapides du système solaire.', 'Sa position a été calculée avant son observation : un triomphe de la mécanique céleste.', 'Sa grande lune Triton tourne dans le sens inverse de sa rotation.'] },
    { id:'pluton', l0:238.93, nom:'Pluton', type:'Planète naine', d:39.48, r:1188, rev:90560, rot:-153.3, incl:122.5, coul:[0.8,0.7,0.6], tex:'pluton', naine:true,
      tab:[['Diamètre', '2 377 km'], ['Distance au Soleil', '39,5 UA en moyenne'], ['Année', '248 ans'], ['Statut', 'planète naine depuis 2006'], ['Survol', 'sonde New Horizons, 2015']],
      faits:['Elle a été reclassée planète naine par l’Union astronomique internationale en 2006.', 'Elle porte une grande plaine glacée en forme de cœur.', 'Elle appartient à la ceinture de Kuiper, au-delà de Neptune.'] }
    ,{ id:'eris', nom:'Éris', type:'Planète naine', d:67.7, r:1163, rev:204180, rot:378, incl:0, coul:[0.88,0.86,0.84], tex:'pluton', naine:true,
      tab:[['Diamètre', '2 326 km'], ['Distance au Soleil', '67,7 UA en moyenne (de 38 à 97 UA)'], ['Année', 'environ 559 ans'], ['Découverte', '2005, par Mike Brown, Chad Trujillo et David Rabinowitz'], ['Lune', 'Dysnomie']],
      faits:['Sa découverte a conduit l’Union astronomique internationale à définir les planètes naines en 2006.', 'Un peu plus petite que Pluton, elle est pourtant plus massive.', 'Son orbite est très inclinée, d’environ 44° : ici, elle est dessinée à plat.'] }
  ],
  // comète de Halley : orbite elliptique (orientation du grand axe indicative), passage au périhélie le 9 février 1986
  comete: { nom:'Comète de Halley', type:'Comète périodique (1P/Halley)', a:17.8, e:0.967, periode:75.3, perihelie:'1986-02-09', retrograde:true,
    tab:[['Période', 'environ 75 à 76 ans'], ['Dernier passage près du Soleil', '9 février 1986'], ['Prochain passage', 'en 2061'], ['Orbite', 'très allongée, de 0,6 à 35 UA, parcourue à l’envers des planètes'], ['Noyau', 'environ 15 km sur 8 km']],
    faits:['Edmond Halley a prédit son retour en comprenant qu’il s’agissait de la même comète.', 'Près du Soleil, la glace se sublime : une chevelure et deux queues apparaissent, toujours à l’opposé du Soleil.', 'La sonde européenne Giotto a photographié son noyau en 1986.'] },
  lunes: [
    { de:'terre', nom:'Lune', r:1737, a:384400, rev:27.32, coul:[0.75,0.75,0.74], fait:'Seul astre hors de la Terre où des humains ont marché, de 1969 à 1972.' },
    { de:'mars', nom:'Phobos', r:11, a:9376, rev:0.32, coul:[0.5,0.45,0.42], fait:'Petite lune irrégulière qui se rapproche lentement de Mars.' },
    { de:'mars', nom:'Déimos', r:6.2, a:23460, rev:1.26, coul:[0.55,0.5,0.46], fait:'La plus petite lune de Mars, aux contours adoucis par la poussière.' },
    { de:'jupiter', nom:'Io', r:1822, a:421700, rev:1.77, coul:[0.95,0.85,0.4], fait:'Le corps le plus volcanique du système solaire.' },
    { de:'jupiter', nom:'Europe', r:1561, a:671000, rev:3.55, coul:[0.85,0.8,0.7], fait:'Un océan d’eau liquide existerait sous sa croûte de glace.' },
    { de:'jupiter', nom:'Ganymède', r:2634, a:1070400, rev:7.15, coul:[0.6,0.58,0.55], fait:'La plus grande lune du système solaire, plus grande que Mercure.' },
    { de:'jupiter', nom:'Callisto', r:2410, a:1882700, rev:16.69, coul:[0.45,0.42,0.4], fait:'Une surface parmi les plus cratérisées du système solaire.' },
    { de:'saturne', nom:'Titan', r:2575, a:1221870, rev:15.95, coul:[0.9,0.7,0.35], fait:'Une atmosphère épaisse et des lacs de méthane liquide.' },
    { de:'saturne', nom:'Encelade', r:252, a:238000, rev:1.37, coul:[0.95,0.97,1], fait:'Des geysers d’eau jaillissent de son pôle Sud, alimentés par un océan caché.' },
    { de:'pluton', nom:'Charon', r:606, a:19591, rev:6.39, coul:[0.62,0.6,0.6], fait:'Si grande par rapport à Pluton que les deux tournent autour d’un point situé entre eux.' },
    { de:'neptune', nom:'Triton', r:1353, a:354800, rev:-5.88, coul:[0.8,0.75,0.75], fait:'Elle orbite à l’envers : sans doute un objet capturé.' }
  ],
  voisinage: [
    ['Proxima du Centaure', 4.24, 'naine rouge', 'L’étoile la plus proche du Soleil. Sa planète Proxima b, découverte en 2016, tourne dans sa zone habitable.'],
    ['Alpha du Centaure A et B', 4.37, 'étoiles proches du Soleil en taille', 'Un système double, visible depuis l’hémisphère Sud.'],
    ['Étoile de Barnard', 5.96, 'naine rouge', 'L’étoile qui se déplace le plus vite dans notre ciel.'],
    ['Wolf 359', 7.9, 'naine rouge', 'Une petite étoile très peu lumineuse.'],
    ['Sirius', 8.6, 'étoile blanche', 'L’étoile la plus brillante du ciel nocturne.'],
    ['Epsilon Eridani', 10.5, 'étoile orangée', 'Une jeune étoile entourée d’un disque de poussières.'],
    ['Procyon', 11.46, 'étoile blanc-jaune', 'Une des étoiles les plus brillantes, dans le Petit Chien.'],
    ['Tau Ceti', 11.9, 'étoile jaune', 'Une étoile semblable au Soleil, très étudiée.'],
    ['Altaïr', 16.7, 'étoile blanche', 'Elle tourne si vite qu’elle est aplatie.'],
    ['Véga', 25, 'étoile blanche', 'Référence historique de la luminosité des étoiles.'],
    ['TRAPPIST-1', 40.7, 'naine rouge ultra-froide', 'Sept planètes de la taille de la Terre, annoncées en 2017, dont plusieurs dans la zone habitable.']
  ],
  // v14.28 : objets remarquables de la Voie lactée (position relative au Soleil, en milliers d’années-lumière)
  galaxie: [
    { nom:'Sagittarius A*', type:'Trou noir supermassif', centre:true, tab:[['Masse', 'environ 4 millions de masses solaires'], ['Distance', 'environ 26 000 années-lumière'], ['Image', 'Event Horizon Telescope, publiée en 2022']], faits:['Les étoiles qui tournent très vite autour de lui ont permis de mesurer sa masse (prix Nobel de physique 2020).', 'Ici, sa taille et son disque sont très exagérés pour être visibles.'] },
    { nom:'Nébuleuse d’Orion (M42)', type:'Pouponnière d’étoiles', d:1.35, dir:[1, 0.1, 0.4], coul:'255,120,170', tab:[['Distance', 'environ 1 350 années-lumière']], faits:['La région de formation d’étoiles massives la plus proche de nous.', 'Visible à l’œil nu sous la ceinture d’Orion.'] },
    { nom:'Nébuleuse de l’Aigle (M16)', type:'Nuage de gaz et de poussières', d:5.7, dir:[-0.9, 0.05, 0.45], coul:'255,170,110', tab:[['Distance', 'environ 5 700 années-lumière']], faits:['Elle abrite les « Piliers de la création », photographiés par Hubble en 1995 puis par James Webb en 2022.'] },
    { nom:'Nébuleuse du Crabe (M1)', type:'Reste de supernova', d:6.5, dir:[0.95, -0.05, -0.3], coul:'140,200,255', tab:[['Distance', 'environ 6 500 années-lumière'], ['Explosion observée', 'en 1054, par des astronomes chinois']], faits:['Au centre tourne un pulsar, une étoile à neutrons d’environ 30 tours par seconde.'] },
    { nom:'Oméga du Centaure', type:'Amas globulaire', d:17, dir:[-0.6, 0.45, -0.66], coul:'255,235,200', tab:[['Distance', 'environ 17 000 années-lumière'], ['Étoiles', 'environ 10 millions']], faits:['Le plus grand amas globulaire de la Voie lactée ; ses étoiles comptent parmi les plus anciennes.'] }
  ],
  niveaux: {
    solaire:'Les planètes sont placées à leur position de la date affichée (orbites circulaires approchées). Distances resserrées pour tout voir. Unité : l’unité astronomique (UA), distance moyenne Terre-Soleil, environ 150 millions de km.',
    voisinage:'Une année-lumière est la distance parcourue par la lumière en un an : environ 9 500 milliards de km.',
    galaxie:'La Voie lactée mesure environ 100 000 années-lumière ; le Soleil se trouve à environ 26 000 années-lumière de son centre.',
    groupe:'Andromède, la grande galaxie voisine, est à environ 2,5 millions d’années-lumière.',
    univers:'L’univers a environ 13,8 milliards d’années ; sa partie observable mesure environ 93 milliards d’années-lumière de diamètre.'
  },
  faits: {
    solaire:['Le système solaire s’est formé il y a environ 4,6 milliards d’années à partir d’un nuage de gaz et de poussières.', 'Quatre planètes telluriques, deux géantes gazeuses, deux géantes de glaces, et des planètes naines comme Pluton.', 'Les sondes Voyager, lancées en 1977, ont quitté la zone dominée par le vent solaire.'],
    voisinage:['Même l’étoile la plus proche est à plus de 40 000 milliards de km.', 'Les naines rouges sont les étoiles les plus nombreuses de la galaxie.', 'Beaucoup d’étoiles voisines ont des planètes : on parle d’exoplanètes.'],
    galaxie:['La Voie lactée est une galaxie spirale barrée de plusieurs centaines de milliards d’étoiles.', 'En son centre se trouve un trou noir supermassif, Sagittarius A*, d’environ 4 millions de masses solaires.', 'Le Soleil met environ 230 millions d’années pour en faire le tour.'],
    groupe:['Le Groupe local réunit la Voie lactée, Andromède, la galaxie du Triangle et des dizaines de galaxies naines.', 'Les Nuages de Magellan sont des galaxies satellites visibles à l’œil nu depuis l’hémisphère Sud.', 'Andromède et la Voie lactée se rapprochent et pourraient fusionner dans plusieurs milliards d’années.'],
    univers:['Les galaxies se regroupent en amas et en filaments : c’est la toile cosmique.', 'Le fond diffus cosmologique est la plus ancienne lumière observable, émise environ 380 000 ans après le Big Bang.', 'Les télescopes James Webb et Euclid explorent les galaxies lointaines et la structure de l’univers.']
  }
};
