// Ami des mots — v14.25 : fiches de cours des huit chapitres « pointe » du prototypiste en aéronautique.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const s = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('prototypiste-aero/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  s('proto-additive', 'Fabrication additive métal',
    ['Procédés : fusion laser sur lit de poudre (LPBF), faisceau d’électrons (EBM), dépôt sous énergie concentrée (DED), fil et arc (WAAM), binder jetting.',
     'Exemple célèbre : l’injecteur du moteur LEAP, imprimé d’un bloc au lieu d’une vingtaine de pièces.',
     'Conception pour l’additif : optimisation topologique, canaux internes, pièces consolidées, orientation et supports.',
     'Post-traitements : détensionnement, compression isostatique à chaud (CIC), usinage des surfaces fonctionnelles, contrôle par tomographie.',
     'Qualification : poudre tracée, paramètres figés, essais et accord de l’autorité de navigabilité.'],
    'Préparer l’impression d’un support de moteur en titane.',
    ['Optimiser la forme et choisir l’orientation pour limiter supports et déformations.', 'Imprimer sous argon avec un lot de poudre tracé et un bain de fusion surveillé.', 'Détensionner, découper du plateau, passer en CIC, usiner les portées.', 'Contrôler par tomographie et mesurer, puis tester des éprouvettes du même lot.'],
    ['Penser la pièce pour le procédé dès la conception.', 'Tracer poudre, machine et paramètres.', 'Ne jamais sauter les post-traitements prévus.'],
    ['Imprimer telle quelle une pièce dessinée pour l’usinage.', 'Oublier les contraintes résiduelles.', 'Négliger la sécurité des poudres fines.'],
    'Plumo a voulu s’imprimer en 3D : la machine a refusé, trop de plumes en porte-à-faux. 🖨️');

  s('proto-thermoplastiques', 'Composites thermoplastiques et soudage',
    ['Matrice thermoplastique (PEEK, PEKK, PAEK) : refondable, pas de congélateur, meilleure recyclabilité, mais mise en œuvre vers 340 °C et plus.',
     'Soudage par induction, ultrasons ou résistance : moins de fixations, moins de masse, assemblage plus rapide.',
     'Procédés : estampage d’organosheets, consolidation in situ en placement de fibres, co-consolidation.',
     'Exemples : gouvernes du Gulfstream G650 soudées par induction, nervures du démonstrateur Wing of Tomorrow, moyeu de rotor du H160 en carbone et PEEK.',
     'Points clés : cristallinité maîtrisée, pression pendant le refroidissement, contrôle par ultrasons.'],
    'Souder par induction un raidisseur sur une peau thermoplastique.',
    ['Nettoyer et sécher les pièces, les positionner dans l’outillage.', 'Régler la puissance et la vitesse de l’inducteur, surveiller la température à l’interface.', 'Maintenir la pression pendant le refroidissement pour une bonne consolidation.', 'Contrôler la soudure par ultrasons et tester des éprouvettes représentatives.'],
    ['Maîtriser la température et la pression.', 'Soigner la propreté des interfaces.', 'Valider chaque paramètre par des essais.'],
    ['Chauffer sans maintien et déformer la pièce.', 'Refroidir n’importe comment et rater la cristallinité.', 'Croire que soudé veut dire non contrôlé.'],
    'Plumo est un thermoplastique : on peut le refondre, mais il garde toujours son caractère. 🔥');

  s('proto-numerique', 'L’usine numérique',
    ['PLM et continuité numérique : un modèle de référence partagé de la conception au contrôle.',
     'Simulation : éléments finis, CFD, simulation des procédés ; toujours validée par des essais (corrélation).',
     'Jumeau numérique de la pièce, de l’avion ou de l’usine ; fil numérique qui relie toutes les données.',
     'Atelier connecté : réalité augmentée, cobots, tablettes au poste, maintenance prédictive, IA supervisée.',
     'Enjeux : cybersécurité, archivage long, esprit critique face aux modèles.'],
    'Utiliser le numérique pour fabriquer un prototype de raidisseur.',
    ['Récupérer le modèle de référence et son indice dans le PLM.', 'Simuler le procédé et le programme machine avant de fabriquer.', 'Fabriquer en suivant la gamme sur tablette et enregistrer chaque contrôle.', 'Comparer mesures et modèle, puis partager l’écart avec le bureau d’études.'],
    ['Travailler toujours sur la bonne version.', 'Simuler avant de lancer.', 'Valider les modèles par la mesure.'],
    ['Faire confiance aveuglément à une simulation.', 'Utiliser un fichier non maîtrisé.', 'Oublier la cybersécurité.'],
    'Plumo a un jumeau numérique : c’est le seul qui ne rate jamais une question, car il ne joue pas. 💻');

  s('proto-propulsion', 'La propulsion de demain',
    ['Open Fan (programme RISE de CFM, Safran et GE, lancé en 2021) : grande soufflante non carénée, objectif plus de 20 % de consommation en moins.',
     'Essais : soufflerie S1MA de l’ONERA, banc de 8 m à Villaroche, essais en vol prévus sur un A380 d’essais d’ici la fin de la décennie.',
     'Carburants durables (SAF) : ReFuelEU impose 2 % en 2025, 6 % en 2030, 70 % en 2050, dont des carburants de synthèse (1,2 % en 2030).',
     'Hydrogène : liquide vers −253 °C ; Airbus a choisi en 2025 les piles à combustible pour son concept ZEROe et repoussé l’entrée en service de 5 à 10 ans.',
     'Hybride-électrique : projets SWITCH puis LEIA chez Airbus ; batteries encore limitées en énergie par kilogramme.'],
    'Comparer trois voies pour réduire les émissions d’un futur moyen-courrier.',
    ['Moteur plus sobre (Open Fan) : gain sur chaque vol, défis de bruit et d’intégration.', 'SAF : utilisable sans changer l’avion, mais production encore limitée et chère.', 'Hydrogène : pas de CO₂ en vol, mais réservoirs cryogéniques et infrastructures à créer.', 'Conclusion : ces voies se combinent, avec des avions plus légers et des ailes plus efficaces.'],
    ['Dater chaque fait et vérifier les sources.', 'Comparer avantages et défis de chaque voie.', 'Penser cycle de vie, pas seulement vol.'],
    ['Croire qu’une seule technologie suffira.', 'Confondre annonce et produit en service.', 'Oublier les infrastructures au sol.'],
    'Plumo fonctionne au carburant durable : des encouragements, recyclés à l’infini. ♻️');

  s('proto-demonstrateurs', 'Démonstrateurs et avions X',
    ['X-59 (NASA, Lockheed Martin) : vol supersonique silencieux, premier vol le 28 octobre 2025 (67 minutes, train sorti).',
     'X-66 de Boeing : aile haubanée transsonique, démonstrateur volant mis en pause en 2025 au profit d’un banc au sol sur l’aile fine.',
     'Wing of Tomorrow (Airbus, Filton) : aile longue et fine, bout d’aile repliable ; campagne de 3 ans d’essais en vol sur A321neo annoncée en 2026.',
     'eVTOL : aucun taxi volant certifié par la FAA fin 2026 ; faillites ou reprises de pionniers européens.',
     'Clean Aviation (UE) et CORAC (France) coordonnent et financent les grands démonstrateurs.'],
    'Suivre la vie d’un démonstrateur, de l’idée au premier vol.',
    ['Définir ce que le démonstrateur doit prouver et à quel niveau de maturité (TRL).', 'Passer les revues de conception, fabriquer les pièces uniques, instrumenter.', 'Essais au sol (vibrations, systèmes), puis premier vol prudent.', 'Élargir le domaine de vol par étapes et analyser les données.'],
    ['Distinguer démonstrateur et produit.', 'Retenir les dates et les résultats publiés.', 'Comprendre pourquoi un projet est réorienté.'],
    ['Croire qu’un démonstrateur deviendra forcément un avion de série.', 'Confondre essai au sol et essai en vol.', 'Oublier le rôle des ateliers de prototypage.'],
    'Plumo est un démonstrateur : il prouve chaque jour qu’on peut rater avec élégance. ✈️');

  s('proto-recherche', 'Les laboratoires et méthodes des grands',
    ['ONERA (France), NASA (États-Unis), DLR (Allemagne) : centres de recherche aérospatiale avec souffleries et avions de recherche.',
     'S1MA à Modane : plus grande soufflerie sonique du monde, entraînée par l’énergie hydraulique.',
     'Échelle TRL de 1 à 9 pour mesurer la maturité ; revues PDR puis CDR avant fabrication.',
     'Outils : maquettes instrumentées, PIV, souffleries cryogéniques et givrantes, essais de foudre et de fatigue grandeur nature.',
     'Thèmes : laminarité (A340 BLADE), bruit (chevrons), aéroélasticité des ailes longues.'],
    'Préparer une maquette de soufflerie avec prises de pression.',
    ['Recevoir les exigences : échelle, nombre de Reynolds visé, mesures attendues.', 'Usiner la maquette au centième et percer les prises de pression.', 'Relier les prises aux capteurs, contrôler les fuites et la géométrie.', 'Accompagner l’essai et ajuster les pièces interchangeables.'],
    ['Respecter les lois de similitude.', 'Documenter pour la reproductibilité.', 'Viser une précision adaptée à la mesure.'],
    ['Négliger l’état de surface d’une maquette laminaire.', 'Confondre nombre de Mach et nombre de Reynolds.', 'Oublier de dater et sourcer les résultats.'],
    'Plumo est passé en soufflerie : résultat, une coiffure parfaitement laminaire. 🌬️');

  s('proto-aerostructures', 'Aérostructures avancées',
    ['Alliages aluminium-lithium, titane TA6V, aciers à très haute résistance pour les trains.',
     'Procédés : formage superplastique et soudage par diffusion, formage et grenaillage, forgeage, usinage dans la masse.',
     'Rapport buy-to-fly : masse achetée sur masse qui vole ; l’additif cherche à le réduire.',
     'Assemblage : perçage-rivetage automatique, laser tracker, assemblage sans gabarit, collage structural.',
     'Composites : plus de la moitié de la structure de l’A350 XWB ; environ 50 % pour le Boeing 787.'],
    'Choisir un procédé pour une nervure de prototype.',
    ['Analyser forme, matériau, efforts et quantité.', 'Comparer usinage dans la masse, formage et fabrication additive.', 'Évaluer masse, coût, délai et contrôle possible.', 'Fabriquer, contrôler, puis documenter le choix pour la série.'],
    ['Comparer plusieurs procédés.', 'Penser fatigue et tolérance aux dommages.', 'Prévoir le contrôle dès le choix du procédé.'],
    ['Choisir seulement sur le coût.', 'Oublier le flambage des pièces minces.', 'Négliger la protection anticorrosion.'],
    'Plumo est une structure intégrale : impossible de lui démonter le sourire. 😄');

  s('proto-durable', 'Éco-conception et fin de vie',
    ['Éco-conception et analyse de cycle de vie (ACV) : on évalue tous les impacts, de la matière à la fin de vie.',
     'Alléger reste le premier levier : la phase de vol domine les émissions d’un avion.',
     'Fin de vie : démantèlement, réutilisation de pièces certifiées, recyclage des métaux ; composites recyclés par pyrolyse ou solvolyse.',
     'REACH : substitution du chrome hexavalent et d’autres substances dans les traitements de surface.',
     'Atelier sobre : cuisson hors autoclave, imbrication des découpes, pièce bonne du premier coup, tri des déchets.'],
    'Réduire l’impact environnemental d’un prototype de carénage.',
    ['Comparer les matériaux possibles par ACV simplifiée.', 'Optimiser les découpes et choisir un procédé moins énergivore.', 'Viser une pièce conforme du premier coup grâce à la simulation.', 'Trier chutes et consommables, documenter les gains.'],
    ['Raisonner sur tout le cycle de vie.', 'Mesurer avant d’affirmer un gain.', 'Combiner plusieurs petits leviers.'],
    ['Croire qu’une pièce légère est toujours la plus durable.', 'Oublier la fin de vie.', 'Penser que l’atelier n’a aucun rôle.'],
    'Plumo est recyclable à 100 % : ses vannes ressortent toujours, à peine retouchées. ♻️');
})();
