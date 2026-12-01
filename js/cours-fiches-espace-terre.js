// Ami des mots — v10.73 : fiches de cours des niveaux ASTROPHYSICIEN et GÉOLOGUE-CLIMATOLOGUE, une par chapitre.
// Même forme que les autres fiches : l'essentiel, un exemple corrigé pas à pas, la méthode, les pièges, une vanne de Plumo.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (k, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(k, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('astrophysicien/relativite', 'Relativité restreinte et générale',
    ['Relativité restreinte (1905) : les lois de la physique sont les mêmes dans tous les référentiels inertiels et la lumière y va toujours à c ≈ 300 000 km/s.',
     'Conséquences : dilatation du temps (facteur γ = 1/√(1 − v²/c²)), contraction des longueurs, équivalence E = mc².',
     'Relativité générale (1915) : la gravitation est la courbure de l’espace-temps par la masse et l’énergie.',
     'Preuves : avance du périhélie de Mercure, déviation de la lumière (éclipse de 1919), décalage gravitationnel, lentilles, ondes gravitationnelles, GPS.'],
    'Un muon vit 2,2 µs dans son propre référentiel. Il va à 0,995 c (γ ≈ 10). Combien de temps vit-il vu du sol ?',
    ['Identifier la durée propre : Δt₀ = 2,2 µs.', 'Appliquer la dilatation : Δt = γ × Δt₀ ≈ 10 × 2,2 = 22 µs.', 'Conclure : vu du sol, il vit dix fois plus longtemps, ce qui lui permet d’atteindre la surface.'],
    ['Repérer toujours la durée propre (mesurée dans le référentiel de l’objet).', 'Calculer γ avant toute autre chose.', 'Vérifier que le résultat est plus grand que la durée propre.'],
    ['Croire que la relativité « remplace » Newton : Newton reste valable aux faibles vitesses.', 'Oublier que rien de massif n’atteint c.', 'Confondre relativité restreinte (vitesse) et générale (gravitation).'],
    'Plumo a voulu ralentir son temps pour finir ses devoirs. Il a couru très vite autour du bureau. Les devoirs, eux, n’ont pas bougé. ⏱️');

  f('astrophysicien/trous-noirs', 'Trous noirs, étoiles à neutrons et fin des étoiles',
    ['Une étoile comme le Soleil finit en naine blanche (limite de Chandrasekhar ≈ 1,4 masse solaire).',
     'Au-delà d’environ 8 masses solaires : supernova, puis étoile à neutrons (pulsar, magnétar) ou trou noir.',
     'Horizon des événements : rayon de Schwarzschild Rs = 2GM/c², environ 3 km par masse solaire.',
     'Images de l’Event Horizon Telescope : M87* (2019), Sagittarius A* (2022). Nobel 2020 : Penrose, Genzel, Ghez.'],
    'Calculez le rayon de Schwarzschild d’un trou noir de 10 masses solaires.',
    ['Retenir l’ordre de grandeur : environ 3 km par masse solaire.', 'Multiplier : 10 × 3 km = 30 km.', 'Conclure : l’horizon fait environ 30 km de rayon.'],
    ['Classer les astres par masse initiale de l’étoile.', 'Relier chaque objet à ce qui le soutient (électrons, neutrons, ou rien).', 'Citer une observation pour chaque objet.'],
    ['Croire qu’un trou noir « aspire » tout : loin de lui, il attire comme une étoile de même masse.', 'Dire qu’un trou noir a une surface solide.', 'Confondre pulsar et quasar.'],
    'Plumo pensait que la spaghettification était une recette. Il a mis une casserole sur le trou noir. La casserole n’est jamais revenue. 🍝');

  f('astrophysicien/ondes-gravitationnelles', 'Ondes gravitationnelles et astronomie multimessager',
    ['Prédites par Einstein (1916), ce sont des déformations de l’espace-temps qui se propagent à la vitesse de la lumière.',
     'Première détection directe : 14 septembre 2015 (LIGO), fusion de deux trous noirs. Nobel 2017 : Weiss, Barish, Thorne.',
     'GW170817 (17 août 2017) : fusion d’étoiles à neutrons vue aussi en lumière, naissance de l’astronomie multimessager.',
     'Détecteurs : LIGO, Virgo (Italie), KAGRA ; futur : LISA dans l’espace.'],
    'Pourquoi faut-il au moins trois détecteurs éloignés pour bien localiser une source ?',
    ['Un détecteur seul ne donne pas la direction.', 'Le décalage d’arrivée entre deux détecteurs donne un anneau de directions possibles.', 'Un troisième détecteur réduit cet anneau à une petite zone du ciel.'],
    ['Distinguer onde gravitationnelle (espace-temps) et onde électromagnétique (lumière).', 'Retenir les dates et les noms des événements fondateurs.', 'Expliquer le « chirp » : fréquence qui monte avant la fusion.'],
    ['Dire que les ondes gravitationnelles sont des ondes sonores.', 'Croire qu’elles vont plus vite que la lumière.', 'Oublier qu’elles emportent de l’énergie.'],
    'Plumo a collé l’oreille contre le mur pour entendre une onde gravitationnelle. Il a seulement entendu le voisin. 👂');

  f('astrophysicien/cosmologie-avancee', 'Cosmologie : Big Bang, matière noire, énergie noire',
    ['Âge de l’Univers : environ 13,8 milliards d’années. Fond diffus cosmologique : 2,7 K, émis 380 000 ans après le Big Bang.',
     'Composition : environ 5 % de matière ordinaire, 27 % de matière noire, 68 % d’énergie noire (modèle ΛCDM).',
     'Expansion : loi de Hubble-Lemaître v = H₀ × d ; accélération découverte en 1998 (Nobel 2011).',
     'Questions ouvertes : nature de la matière et de l’énergie noires, tension de Hubble, inflation.'],
    'Une galaxie s’éloigne à 7 000 km/s. Avec H₀ ≈ 70 km/s/Mpc, à quelle distance est-elle ?',
    ['Écrire la loi : d = v / H₀.', 'Calculer : 7 000 / 70 = 100 Mpc.', 'Convertir si besoin : 1 Mpc ≈ 3,26 millions d’années-lumière, donc environ 326 millions d’années-lumière.'],
    ['Vérifier les unités de H₀ avant de calculer.', 'Relier chaque preuve du Big Bang à une observation.', 'Distinguer ce qui est mesuré et ce qui reste hypothétique.'],
    ['Croire que le Big Bang est une explosion dans un espace vide.', 'Confondre matière noire et trous noirs.', 'Penser que les galaxies s’éloignent de la Terre parce que nous sommes au centre.'],
    'Plumo a cherché la matière noire avec une lampe torche. Il n’a rien trouvé. Normal : elle n’aime pas la lumière. 🔦');

  f('astrophysicien/exoplanetes-avancees', 'Exoplanètes : méthodes de détection et habitabilité',
    ['Première exoplanète autour d’une étoile de type solaire : 51 Pegasi b (1995, Mayor et Queloz, Nobel 2019).',
     'Méthodes : transits (rayon), vitesses radiales (masse), imagerie directe, microlentilles.',
     'Missions : Kepler, TESS, James Webb (atmosphères), futurs très grands télescopes.',
     'Zone habitable : distance où l’eau peut être liquide en surface ; biosignatures à confirmer avec prudence.'],
    'Une étoile perd 1 % de sa luminosité pendant un transit. Que peut-on dire du rayon de la planète ?',
    ['La baisse relative vaut (Rp / Rétoile)².', 'Donc Rp / Rétoile = √0,01 = 0,1.', 'La planète a un rayon égal à un dixième de celui de l’étoile, ce qui correspond à peu près à Jupiter devant le Soleil.'],
    ['Associer chaque méthode à la grandeur qu’elle mesure.', 'Combiner masse et rayon pour obtenir la densité.', 'Repérer les biais d’observation.'],
    ['Confondre zone habitable et planète habitée.', 'Croire que toutes les exoplanètes sont photographiées.', 'Oublier qu’un indice de vie doit exclure les causes non biologiques.'],
    'Plumo a voulu réserver un week-end sur TRAPPIST-1e. L’agence lui a dit : « départ prévu dans quarante ans-lumière ». 🧳');

  f('astrophysicien/missions-spatiales', 'Grandes missions spatiales',
    ['Télescopes : Hubble (1990), James Webb (2021, au point L2), Gaia (2013), Euclid (2023).',
     'Système solaire : Voyager 1 (1977), New Horizons (Pluton, 2015), Rosetta et Philae (comète, 2014), Perseverance et Ingenuity (Mars, 2021).',
     'Défense planétaire : DART (2022) a dévié Dimorphos. Échantillons : Hayabusa 2 (Ryugu), OSIRIS-REx (Bennu), Chang’e 6 (face cachée de la Lune).',
     'Prochaines étapes : Juice et Europa Clipper (lunes de Jupiter), programme Artemis (retour sur la Lune).'],
    'Pourquoi place-t-on le télescope James Webb au point L2 plutôt qu’en orbite basse ?',
    ['Webb observe en infrarouge : il doit rester très froid.', 'À L2, Soleil, Terre et Lune sont toujours du même côté : un seul pare-soleil les masque.', 'L’engin y reste avec peu de carburant, loin de la chaleur terrestre.'],
    ['Retenir pour chaque mission : agence, date, cible, résultat principal.', 'Relier l’instrument à la lumière observée.', 'Classer les missions par destination.'],
    ['Confondre Hubble et James Webb.', 'Croire que les télescopes spatiaux vont « plus près » des étoiles.', 'Oublier les agences non américaines (ESA, JAXA, CNSA).'],
    'Plumo a voulu envoyer son cartable au point L2. Il a dit que c’était pour le garder au frais. Les devoirs ont trouvé ça suspect. 🎒');

  f('geologue/roches', 'Minéraux, roches et datation',
    ['Minéral : composition et structure cristalline définies. Roche : assemblage de minéraux.',
     'Trois familles : magmatiques (granite, basalte), sédimentaires (calcaire, grès, craie), métamorphiques (marbre, schiste).',
     'Datation relative : superposition, recoupement, continuité, fossiles stratigraphiques.',
     'Datation absolue : désintégration radioactive (uranium-plomb sur zircons, potassium-argon).'],
    'Un granite contient des cristaux visibles à l’œil nu. Que peut-on en déduire ?',
    ['Les grands cristaux signifient un refroidissement lent.', 'Un refroidissement lent a lieu en profondeur.', 'C’est donc une roche plutonique, mise à l’affleurement par l’érosion.'],
    ['Observer la texture avant de nommer la roche.', 'Ordonner les événements d’une coupe du plus ancien au plus récent.', 'Préciser toujours la méthode de datation utilisée.'],
    ['Confondre minéral et roche.', 'Dater une roche magmatique par ses fossiles.', 'Oublier que le principe de superposition suppose des couches non retournées.'],
    'Plumo a voulu dater un caillou en lui demandant son âge. Le caillou est resté de marbre. 🪨');

  f('geologue/geologie-france', 'Géologie de la France',
    ['Massifs anciens (orogenèse hercynienne, environ 300 millions d’années) : Massif armoricain, Massif central, Vosges.',
     'Chaînes récentes : Alpes (collision Afrique-Europe), Pyrénées (Ibérie-Europe), Jura.',
     'Bassins sédimentaires : Bassin parisien (assiettes empilées), Bassin aquitain.',
     'Volcanisme : chaîne des Puys (Unesco, 2018) ; rift : fossé rhénan ; outre-mer : piton de la Fournaise, montagne Pelée.'],
    'Pourquoi les couches les plus jeunes du Bassin parisien affleurent-elles au centre ?',
    ['Le bassin s’est enfoncé lentement en accumulant des sédiments.', 'Les couches forment des cuvettes emboîtées, de plus en plus petites vers le haut.', 'Au centre, on voit donc les couches supérieures, les plus récentes.'],
    ['Lire une carte géologique : couleurs, légende, âges.', 'Relier chaque relief à son histoire tectonique.', 'Utiliser un exemple local précis.'],
    ['Croire que le Massif central est une chaîne jeune.', 'Confondre volcans endormis et volcans éteints.', 'Penser que la France n’a aucun risque sismique.'],
    'Plumo a cherché un volcan sous Paris. Il n’a trouvé que les catacombes et un pigeon. 🗼');

  f('geologue/risques-naturels', 'Risques naturels : séismes, volcans, inondations, cyclones',
    ['Risque = aléa × vulnérabilité des enjeux.',
     'Magnitude (énergie au foyer) et intensité (effets en un lieu) sont différentes.',
     'Volcans effusifs (lave fluide) et explosifs (magma visqueux, nuées ardentes).',
     'Prévention : PPR, construction parasismique, vigilance Météo-France, FR-Alert, culture du risque.'],
    'Deux villes subissent le même séisme. Pourquoi les dégâts peuvent-ils être très différents ?',
    ['La magnitude est la même pour les deux villes.', 'L’intensité varie avec la distance, le sol et la qualité des bâtiments.', 'La vulnérabilité (constructions, préparation) change donc fortement le bilan.'],
    ['Toujours séparer aléa et enjeux.', 'Donner un exemple français pour chaque risque.', 'Proposer des mesures de prévention concrètes.'],
    ['Confondre magnitude et intensité.', 'Croire qu’on peut prévoir la date exacte d’un séisme.', 'Oublier l’effet du réchauffement climatique sur certains aléas.'],
    'Plumo a voulu arrêter une crue avec un parapluie. Le parapluie a démissionné. ☂️');

  f('geologue/ressources', 'Ressources, énergie et matières premières',
    ['Énergies fossiles : formées en millions d’années, consommées en quelques siècles, sources de CO₂.',
     'Ressources minérales : lithium, terres rares, métaux critiques, sable.',
     'Eau souterraine : nappes dans des roches poreuses et perméables.',
     'Transition : nucléaire, hydraulique, éolien, solaire, géothermie, sobriété et recyclage.'],
    'Expliquez pourquoi un gisement de pétrole a besoin d’une roche couverture.',
    ['Le pétrole, plus léger que l’eau, tend à remonter.', 'Une roche imperméable au-dessus de la roche réservoir l’empêche de s’échapper.', 'Sans couverture, il fuit vers la surface et le gisement ne se forme pas.'],
    ['Distinguer roche mère, roche réservoir et roche couverture.', 'Parler à la fois de ressources et d’impacts.', 'Chiffrer quand c’est possible.'],
    ['Croire que les ressources fossiles se renouvellent vite.', 'Penser que les terres rares sont rares dans la croûte.', 'Oublier l’eau parmi les ressources stratégiques.'],
    'Plumo a voulu faire le plein avec de la géothermie. La pompe à essence ne savait pas quoi faire. ⛽');

  f('geologue/paleoclimats', 'Paléoclimats et changement climatique',
    ['Archives : carottes de glace (environ 800 000 ans), sédiments marins (foraminifères), pollens, cernes des arbres.',
     'Cycles glaciaires : variations orbitales (Milankovitch) amplifiées par le CO₂ et l’albédo.',
     'CO₂ actuel : plus de 420 ppm, contre 180 à 300 ppm sur les 800 000 dernières années.',
     'GIEC (6e rapport) : le réchauffement actuel est sans équivoque d’origine humaine.'],
    'Comment les carottes de glace montrent-elles le lien entre CO₂ et température ?',
    ['Les isotopes de la glace donnent la température passée.', 'Les bulles d’air donnent la teneur en CO₂ de la même époque.', 'Les deux courbes varient ensemble sur des centaines de milliers d’années.'],
    ['Nommer l’archive, l’indicateur et ce qu’il mesure.', 'Distinguer causes naturelles et forçage humain actuel.', 'Expliquer une rétroaction avec un exemple.'],
    ['Confondre météo et climat.', 'Croire que la fonte de la banquise fait monter la mer.', 'Penser que des variations passées rendent le réchauffement actuel naturel.'],
    'Plumo a voulu lire le climat dans un glaçon de son soda. Il n’a appris que le parfum. 🧊');

  f('geologue/oceans', 'Océans : courants, chaleur, carbone',
    ['Les océans couvrent environ 71 % de la Terre et absorbent environ 90 % de la chaleur en excès.',
     'Circulation thermohaline : eaux froides et salées qui plongent ; Gulf Stream et dérive nord-atlantique.',
     'Puits de carbone : environ un quart du CO₂ émis ; conséquence : acidification.',
     'Phénomènes : El Niño et La Niña, tsunamis, blanchissement des coraux, zones mortes.'],
    'Pourquoi l’eau de l’Atlantique Nord plonge-t-elle en profondeur ?',
    ['En se refroidissant, l’eau devient plus dense.', 'La formation de banquise rejette du sel : l’eau devient plus salée, donc encore plus dense.', 'Cette eau dense plonge et entraîne la circulation profonde.'],
    ['Relier chaque courant à sa cause (vent ou densité).', 'Expliquer les échanges océan-atmosphère.', 'Utiliser des ordres de grandeur.'],
    ['Confondre marée et tsunami.', 'Croire que l’océan absorbe le CO₂ sans conséquence.', 'Oublier le rôle du sel dans la densité.'],
    'Plumo a voulu prendre le Gulf Stream pour aller en Bretagne. Il est arrivé, mais en plusieurs siècles. 🌊');
})();
