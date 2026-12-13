// Ami des mots — v14.20 : fiches de cours des treize chapitres STD2A (js/mat-std2a.js, js/mat-std2a-2.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const s = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('std2a/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  s('std2a-culture-1re', 'Histoire et culture du design',
    ['Arts & Crafts (William Morris) : retour à l’artisanat face à l’industrie du XIXe siècle.',
     'Art nouveau vers 1900 (courbes végétales, Guimard, Gallé, Mucha) puis Art déco vers 1925 (géométrie, luxe).',
     'Bauhaus (Gropius, 1919) et De Stijl : formes simples, fonctionnalisme, « la forme suit la fonction ».',
     'Après-guerre : design scandinave, Eames, Charlotte Perriand ; puis pop art et Memphis (postmodernisme).',
     'Enjeux contemporains : métiers d’art, design durable, éco-conception, lutte contre l’obsolescence.'],
    'Situer une chaise en bois courbé produite en très grande série et livrée en pièces détachées.',
    ['Décrire : bois de hêtre cintré, peu de pièces, assemblage par vis.', 'Repérer l’innovation : cintrage à la vapeur permettant la série.', 'Relier à l’époque : XIXe siècle, début de l’industrialisation du mobilier.', 'Conclure : la chaise Thonet n° 14, jalon du design industriel.'],
    ['Associer chaque courant à des dates, des noms et des formes.', 'Décrire avant de juger.', 'Relier l’objet aux techniques et à la société de son temps.'],
    ['Confondre Art nouveau (courbes) et Art déco (géométrie).', 'Croire que le design se limite à la décoration.', 'Réciter des noms sans analyser un objet.'],
    'Plumo suit le principe « la forme suit la fonction » : sa forme de coussin suit sa fonction de sieste. 🛋️');

  s('std2a-arts-1re', 'Dessin, perspective et composition',
    ['Croquis : dessin rapide pour chercher ; dessin d’observation : proportions, lumière, matières.',
     'Perspective conique (un ou deux points de fuite sur la ligne d’horizon) et cavalière (fuyantes parallèles).',
     'Ombre propre (sur l’objet) et ombre portée (projetée) : elles donnent le volume.',
     'Composition : règle des tiers, nombre d’or, rythme, contraste de formats, cadrage (plongée, contre-plongée).',
     'Le carnet de recherche garde la trace des observations, essais et références.'],
    'Dessiner un cube posé au sol en perspective à un point de fuite.',
    ['Tracer la ligne d’horizon à hauteur des yeux et placer le point de fuite.', 'Dessiner la face avant en carré, de face.', 'Relier chaque angle au point de fuite par des fuyantes.', 'Fermer la face arrière par des parallèles aux côtés de la face avant.'],
    ['Placer d’abord la ligne d’horizon.', 'Comparer les proportions au crayon tendu.', 'Annoter les croquis pour expliquer.'],
    ['Faire converger des lignes verticales en perspective à un point.', 'Oublier l’ombre portée.', 'Centrer systématiquement le sujet sans réfléchir à la composition.'],
    'Plumo pratique la perspective atmosphérique : vu de loin, son bureau paraît beaucoup plus rangé. 🌫️');

  s('std2a-couleur-1re', 'La couleur, de la lumière à l’impression',
    ['Synthèse additive (lumière, écrans) : rouge, vert, bleu ; leur somme donne du blanc.',
     'Synthèse soustractive (encres) : cyan, magenta, jaune, plus le noir : CMJN pour l’imprimerie.',
     'Teinte, saturation, luminosité ; couleurs chaudes et froides ; complémentaires opposées sur le cercle.',
     'Les sept contrastes d’Itten, dont le contraste simultané ; harmonies analogue, monochrome (camaïeu).',
     'Outils : nuancier Pantone, codes hexadécimaux du web, calibrage des écrans, symbolique culturelle.'],
    'Un logo rouge vif s’affiche bien à l’écran mais paraît terne à l’impression. Pourquoi et que faire ?',
    ['Identifier : le fichier est en RVB, la gamme d’écran est plus large que celle du CMJN.', 'Convertir en CMJN et vérifier le rendu sur une épreuve.', 'Choisir un ton direct Pantone si la couleur est essentielle à la marque.', 'Noter les valeurs RVB, CMJN et Pantone dans la charte graphique.'],
    ['Savoir si l’on travaille pour l’écran ou pour l’impression.', 'Utiliser le cercle chromatique pour construire une harmonie.', 'Vérifier la lisibilité par le contraste de valeurs.'],
    ['Mélanger en lumière comme en peinture.', 'Envoyer un fichier RVB à l’imprimeur.', 'Croire que la symbolique des couleurs est la même partout.'],
    'Plumo vit en synthèse additive : chaque compliment ajouté rend sa journée plus lumineuse. 🌈');

  s('std2a-typo-1re', 'Typographie, graphisme et identité visuelle',
    ['Familles : polices à empattements (Garamond, Didot) et linéales sans empattement (Helvetica).',
     'Réglages : corps (en points), graisse, interlignage, crénage, alignement (fer à gauche, justifié).',
     'Grille de mise en page : colonnes, marges, rythme ; hiérarchie titre, sous-titre, texte.',
     'Identité visuelle : logotype ou symbole, couleurs, polices, décrits dans une charte graphique.',
     'Signalétique et pictogrammes ; un logo se fait en vectoriel pour s’agrandir sans perte.'],
    'Concevoir l’affiche d’un concert à lire à 5 mètres.',
    ['Réduire le message : nom du groupe, date, lieu.', 'Choisir une police lisible et un corps très grand pour le titre.', 'Assurer un fort contraste entre texte et fond.', 'Organiser les éléments sur une grille avec une hiérarchie nette.'],
    ['Limiter le nombre de polices (souvent deux).', 'Hiérarchiser par la taille, la graisse et la couleur.', 'Tester la lisibilité à la bonne distance.'],
    ['Mettre trop de petit texte sur une affiche.', 'Confondre logo et identité visuelle.', 'Agrandir un logo en pixels qui devient flou.'],
    'Plumo a réglé son interlignage avec soin : il laisse toujours beaucoup d’espace entre deux réveils. 🔤');

  s('std2a-materiaux-1re', 'Matériaux, procédés et éco-conception',
    ['Familles : bois (massif, contreplaqué), métaux (aluminium, acier), verre, céramique, plastiques, textiles.',
     'Thermoplastiques (refondables, recyclables) et thermodurcissables (non refondables).',
     'Procédés : injection, thermoformage, usinage CN (soustractif), impression 3D (additif), soufflage du verre.',
     'Métiers d’art : marqueterie, émaillage, patronage, soufflage ; savoir-faire de haut niveau.',
     'Éco-conception et analyse du cycle de vie : matériaux biosourcés ou recyclés, réparabilité, fin de vie.'],
    'Choisir un matériau pour une lampe de bureau légère, durable et recyclable.',
    ['Lister les contraintes : légèreté, résistance à la chaleur de l’ampoule, recyclabilité.', 'Comparer aluminium, bois et plastique à l’aide de fiches techniques.', 'Retenir l’aluminium plié : léger, résistant, recyclable, finition anodisée.', 'Prévoir un assemblage par vis pour démonter et réparer.'],
    ['Justifier le matériau par des propriétés.', 'Associer chaque matériau à ses procédés de mise en forme.', 'Penser au cycle de vie complet.'],
    ['Croire que biosourcé veut toujours dire biodégradable.', 'Confondre procédé additif et soustractif.', 'Coller toutes les pièces, ce qui empêche la réparation.'],
    'Plumo est un matériau très élastique : il revient toujours à sa forme initiale, celle du canapé. 🪵');

  s('std2a-numerique-1re', 'Outils et langages numériques',
    ['Image matricielle (pixels, JPEG, PNG) et vectorielle (formes calculées, SVG) ; courbes de Bézier.',
     'Résolution (300 ppp pour l’impression), profondeur de couleur, compression avec ou sans perte.',
     'Web : HTML structure le contenu, CSS gère la présentation ; responsive design et accessibilité.',
     'Modélisation 3D, rendus, fichiers STL ; fabrication au fablab : impression 3D, découpe laser.',
     'UX (expérience) et UI (interface), wireframes, prototypes interactifs ; droit d’auteur et organisation des fichiers.'],
    'Préparer un logo pour un site web et pour une enseigne de 2 mètres.',
    ['Dessiner le logo en vectoriel avec des courbes de Bézier.', 'Exporter en SVG pour le web, léger et net à toutes tailles.', 'Exporter en PDF vectoriel pour l’enseigne, aux couleurs prévues.', 'Ranger les versions avec des noms clairs et une sauvegarde.'],
    ['Choisir le format selon l’usage final.', 'Travailler en calques, de façon non destructive.', 'Vérifier les droits des images utilisées.'],
    ['Agrandir une image matricielle de faible résolution.', 'Réenregistrer un JPEG plusieurs fois.', 'Oublier les textes alternatifs pour l’accessibilité.'],
    'Plumo est entièrement vectoriel : on peut l’agrandir à l’infini, il reste aussi net et aussi endormi. 💻');

  s('std2a-pc-1re', 'Physique-chimie : lumière, couleur et matériaux',
    ['Lumière visible entre 400 et 800 nm ; dispersion par un prisme ; spectres continus et de raies.',
     'Couleur des objets : absorption et diffusion ; un objet blanc diffuse tout, un noir absorbe presque tout.',
     'Peintures : pigment (insoluble) + liant ; colorant (soluble) pour teindre ; fluorescence et interférences.',
     'Matériaux : polymères, composites, oxydation des métaux, acier inoxydable, masse volumique ρ = m / V.',
     'Sécurité : pictogrammes de danger, ventilation pour solvants et vernis, gants et lunettes.'],
    'Une planche de bois de 2 kg occupe 0,0025 m³. Flotte-t-elle sur l’eau ?',
    ['Calculer la masse volumique : ρ = m / V.', 'ρ = 2 / 0,0025 = 800 kg/m³.', 'Comparer à l’eau : 1 000 kg/m³.', 'Conclure : 800 < 1 000, la planche flotte.'],
    ['Relier couleur perçue, lumière reçue et matière.', 'Écrire les formules avec les unités.', 'Lire les pictogrammes avant de manipuler.'],
    ['Confondre pigment et colorant.', 'Croire qu’un objet a une couleur sans lumière.', 'Confondre fluorescence et phosphorescence.'],
    'Plumo est un corps noir parfait : il absorbe toute l’énergie disponible et n’en restitue presque rien. 🌑');

  s('std2a-analyse-tle', 'Analyser, questionner, argumenter',
    ['Analyser un objet : description objective, puis fonctions d’usage et d’estime, puis interprétation.',
     'Dimension sémantique : valeurs et message communiqués ; contexte historique, technique et social.',
     'Demande : brief du commanditaire, problématique, cahier des charges, usager et persona.',
     'Méthodes : veille et références, carte mentale, moodboard, design thinking, diverger puis converger.',
     'Argumenter ses choix à l’oral ; note d’intention ; étude de cas d’un projet réel.'],
    'Analyser une bouilloire en inox aux formes arrondies et à la poignée en bois.',
    ['Décrire : matériaux, formes, dimensions, commandes.', 'Identifier les fonctions : chauffer l’eau, verser sans se brûler, plaire en cuisine.', 'Interpréter : chaleur du bois, tradition revisitée, qualité.', 'Conclure sur la cible et les choix du designer.'],
    ['Décrire avant d’interpréter.', 'Utiliser un vocabulaire précis.', 'Relier chaque observation à une intention.'],
    ['Se limiter à « j’aime » ou « je n’aime pas ».', 'Oublier l’usager.', 'Confondre problématique et titre du projet.'],
    'Plumo a rédigé une note d’intention très claire : il a l’intention de ne rien faire, et il argumente bien. 📝');

  s('std2a-demarche-tle', 'La démarche de projet',
    ['Étapes : analyse de la demande, recherches, pistes, développement, prototype, communication.',
     'La démarche est itérative : concevoir, tester, améliorer.',
     'Outils : croquis annotés, maquettes à l’échelle, dessin technique coté, planning (Gantt).',
     'Exploration plastique et recherche documentaire sourcée nourrissent les pistes.',
     'Communication : planches hiérarchisées, mises en situation, oral argumenté.'],
    'Une maquette de banc mesure 9 cm de long à l’échelle 1/20. Quelle est la longueur réelle ?',
    ['Comprendre l’échelle : 1 cm sur la maquette = 20 cm en réalité.', 'Calculer : 9 × 20 = 180 cm.', 'Convertir : 1,80 m.', 'Vérifier la vraisemblance pour un banc de deux ou trois places.'],
    ['Garder la trace de chaque étape.', 'Développer plusieurs pistes avant de choisir.', 'Penser tôt aux contraintes de fabrication.'],
    ['Inverser le sens de l’échelle.', 'Cacher les essais ratés.', 'Fabriquer sans avoir testé.'],
    'Plumo itère beaucoup : sieste, test de la sieste, amélioration de la sieste, nouvelle sieste. 🔁');

  s('std2a-espace-tle', 'Design d’espace, architecture et scénographie',
    ['Représentations : plan (vue de dessus coupée), coupe (tranche verticale), élévation (façade).',
     'Échelles courantes : 1/50, 1/100 ; dimensionner selon les usages et l’ergonomie.',
     'Circulations, lumière naturelle et artificielle, acoustique, ambiances, modularité.',
     'Scénographie d’exposition, signalétique, mobilier urbain, espaces éphémères, réhabilitation.',
     'Accessibilité de tous, notamment des personnes à mobilité réduite, et design biophilique.'],
    'Une salle mesure 6 cm sur 4 cm sur un plan au 1/100. Quelle est sa surface réelle ?',
    ['Convertir : 6 cm × 100 = 6 m ; 4 cm × 100 = 4 m.', 'Calculer la surface : 6 × 4 = 24 m².', 'Vérifier l’usage possible (une classe de 24 m² est petite).', 'Prévoir circulations et mobilier en conséquence.'],
    ['Lire ensemble plan, coupe et élévation.', 'Tracer les circulations sur le plan.', 'Vérifier l’accessibilité dès le départ.'],
    ['Confondre plan et élévation.', 'Calculer une surface sans convertir l’échelle.', 'Oublier la lumière et l’acoustique.'],
    'Plumo a conçu un espace très modulable : le canapé se transforme en lit, puis en lit, puis encore en lit. 🛏️');

  s('std2a-produit-tle', 'Design de produit et de service',
    ['Le design de produit concilie usage, forme, fabrication, coût et environnement.',
     'Le design de service conçoit toute l’expérience d’un usager (parcours, supports, interactions).',
     'Affordance, ergonomie, design universel, design d’interaction, objets connectés.',
     'Économie circulaire, démontabilité, indice de réparabilité, lutte contre l’obsolescence programmée, upcycling.',
     'Fabrication en série, étude de marché, co-conception avec les usagers, design émotionnel.'],
    'Améliorer un grille-pain que les usagers jettent dès qu’une pièce casse.',
    ['Observer les pannes : résistance, bouton, ressort.', 'Rendre l’appareil démontable avec des vis standard.', 'Prévoir des pièces détachées disponibles et une notice de réparation.', 'Tester le démontage avec des usagers et améliorer.'],
    ['Partir de l’usage réel.', 'Penser au cycle de vie complet.', 'Faire tester des prototypes.'],
    ['Ajouter des fonctions inutiles.', 'Oublier la réparation et la fin de vie.', 'Concevoir pour soi au lieu de l’usager.'],
    'Plumo a une affordance remarquable : rien qu’en le voyant, on comprend qu’il faut le caresser. 🐾');

  s('std2a-mode-tle', 'Mode, textile et métiers d’art',
    ['Collection : ensemble cohérent autour d’un thème ; silhouette, gamme colorée, matières.',
     'Tissage (chaîne et trame ; toile, sergé, satin) et maille ; fibres naturelles, artificielles, synthétiques.',
     'Patronage à plat et moulage sur mannequin ; croquis de mode et dessin à plat technique.',
     'Haute couture (sur mesure, appellation protégée) et prêt-à-porter ; enjeux de la fast fashion.',
     'Métiers d’art : broderie, dentelle, tapisserie, maroquinerie, orfèvrerie ; ennoblissement et sérigraphie.'],
    'Concevoir une veste éco-conçue pour une petite collection.',
    ['Choisir une matière durable (laine recyclée, lin) et une gamme colorée réduite.', 'Dessiner la silhouette, puis le dessin à plat technique.', 'Réaliser le patron en respectant le droit-fil.', 'Prévoir des finitions solides et réparables.'],
    ['Construire la cohérence de la collection.', 'Associer croquis expressif et dessin technique.', 'Connaître l’origine et l’entretien des fibres.'],
    ['Confondre tissu tissé et maille.', 'Confondre haute couture et prêt-à-porter.', 'Oublier l’impact environnemental.'],
    'Plumo défile tous les jours dans la même tenue : une collection intemporelle, en fourrure naturelle. 👗');

  s('std2a-graphisme-tle', 'Design graphique et communication visuelle',
    ['Affiche : message rapide, lisible à distance ; affichistes comme Cassandre.',
     'Édition (livres, magazines), packaging, infographie, motion design, interface (UI).',
     'Analyse d’image : dénoté (ce qui est montré) et connoté (ce qui est suggéré) ; sémiologie.',
     'Identité et image de marque, slogan, déclinaisons du logo, ligne éditoriale.',
     'Communication responsable : pas de messages trompeurs, de stéréotypes ni d’écoblanchiment ; épreuves avant impression.'],
    'Analyser une affiche de campagne pour le tri des déchets.',
    ['Décrire le dénoté : image, couleurs, texte, cadrage, composition.', 'Interpréter le connoté : valeurs, émotions, public visé.', 'Évaluer la lisibilité et la hiérarchie du message.', 'Proposer une amélioration argumentée.'],
    ['Décrire puis interpréter.', 'Adapter le graphisme au support.', 'Vérifier exactitude et sources des informations.'],
    ['Confondre dénoté et connoté.', 'Surcharger une affiche.', 'Oublier les contraintes d’impression.'],
    'Plumo a créé son infographie : 90 % sieste, 10 % croquettes, et les données sont parfaitement vérifiées. 📊');
})();
