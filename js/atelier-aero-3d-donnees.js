// Ami des mots — v14.26 et v14.27 : atelier du prototypiste en 3D (aéronautique et spatial). Données pédagogiques des pièces.
// Modèles génériques construits en code (aucun modèle réel copié). Faits datés vérifiés auprès d’Airbus, GE et CFM, Safran, ESA.
window.ATELIER3D = {
  materiaux: {
    cfrp:   { nom:'Composite carbone (CFRP)', couleur:0x2e3a4a, note:'Fibres de carbone noyées dans une résine. Très léger et rigide ; pas de corrosion.' },
    gfrp:   { nom:'Composite verre ou quartz', couleur:0xe8e1cf, note:'Laisse passer les ondes radio et radar : idéal pour un radôme.' },
    alli:   { nom:'Aluminium-lithium', couleur:0xc5ccd6, note:'Aluminium allégé au lithium, plus rigide et moins sensible à la fatigue.' },
    alu:    { nom:'Alliage d’aluminium', couleur:0xa9b2bf, note:'Le métal historique des avions : léger, facile à usiner et à réparer.' },
    titane: { nom:'Titane', couleur:0x8c857a, note:'Résistant, léger, supporte la chaleur moyenne et ne rouille pas.' },
    nickel: { nom:'Superalliage de nickel', couleur:0xc7a15e, note:'Garde sa résistance à très haute température, vers 1 000 °C : zones les plus chaudes des moteurs.' },
    tial:   { nom:'Aluminure de titane (TiAl)', couleur:0x9c8f74, note:'Intermétallique environ deux fois plus léger que les superalliages de nickel.' },
    acier:  { nom:'Acier à très haute résistance', couleur:0x6f7782, note:'Pour les pièces qui encaissent des chocs énormes (trains d’atterrissage).' },
    cmc:    { nom:'Composite céramique (CMC)', couleur:0xe6ddcb, note:'Fibres et matrice céramiques : encore plus chaud que les superalliages, et plus léger.' },
    acryl:  { nom:'Acrylique étiré', couleur:0x1b2a3c, note:'Verre organique multicouche des hublots : transparent, résistant, léger.' }
  },
  modeles: {
    avion: {
      nom:'Avion de ligne', icone:'✈️',
      intro:'Un biréacteur long-courrier générique, inspiré des avions récents (ce n’est pas un modèle réel). Écarte les pièces et clique dessus pour savoir de quoi elles sont faites et comment on les fabrique.',
      faits:[
        'L’A350 d’Airbus contient 53 % de composite carbone, environ 14 % de titane, 19 % d’aluminium et 6 % d’acier.',
        'Le Boeing 787 est lui aussi composé d’environ 50 % de composites : fuselage et ailes en carbone.',
        'Les revêtements de l’aile de l’A350 mesurent environ 32 m sur 6 m : parmi les plus grandes pièces en carbone de l’aviation civile.',
        'Le carbone est entré chez Airbus par la dérive de l’A310, dans les années 1980.'
      ],
      pieces: {
        radome:   { nom:'Radôme', role:'Coiffe du nez qui protège l’antenne du radar météo.', mat:'gfrp', procede:'Drapage de tissus de verre ou de quartz, cuisson, puis mesure de la transparence aux ondes.', geste:'Le prototypiste vérifie l’épaisseur au dixième de millimètre : une erreur déforme l’image du radar.', savais:'Il porte des bandes métalliques fines qui écoulent la foudre sans gêner le radar.' },
        poste:    { nom:'Poste de pilotage', role:'Tronçon avant : cockpit, pare-brise et train avant.', mat:'alu', procede:'Cadres usinés dans la masse, panneaux formés, assemblage rivé ; pare-brise en verre feuilleté chauffant.', geste:'Gabarits d’assemblage et contrôle 3D au laser tracker.', savais:'Le pare-brise doit résister à un oiseau de près de 2 kg à grande vitesse (essai au canon à oiseaux).' },
        fus_av:   { nom:'Tronçon de fuselage avant', role:'Cabine passagers avant ; supporte la pressurisation.', mat:'cfrp', procede:'Placement automatique de fibres (AFP) sur un moule, cuisson en autoclave, puis contrôle par ultrasons.', geste:'Le prototypiste prépare les essais d’impact (chute d’outil, grêle) sur des panneaux tests.', savais:'Un fuselage en composite permet une cabine plus pressurisée et plus humide, donc plus confortable.' },
        fus_c:    { nom:'Tronçon central', role:'Cœur de l’avion : il reçoit l’aile et le train principal.', mat:'cfrp', procede:'Grands panneaux de peau raidis de lisses, posés sur des cadres ; certains avions récents assemblent le fuselage en quatre panneaux.', geste:'Ajustage des jonctions : on mesure les jeux et on pose des cales (shims) liquides ou solides.', savais:'Le carbone conduit mal le courant : on y ajoute un grillage de cuivre ou de bronze contre la foudre.' },
        fus_ar:   { nom:'Tronçon arrière', role:'Cabine arrière ; porte les empennages.', mat:'cfrp', procede:'Fibres posées par robot, cuisson, perçage robotisé de milliers de trous.', geste:'Contrôle de chaque perçage : diamètre, perpendicularité, état de surface.', savais:'Un long-courrier compte plusieurs centaines de milliers de fixations.' },
        cone:     { nom:'Cône arrière et APU', role:'Pointe arrière ; abrite le groupe auxiliaire de puissance (APU) qui fournit électricité et air au sol.', mat:'titane', procede:'Tôles et pièces en titane autour de l’APU chaud, composite ailleurs.', geste:'Essais de tenue au feu de la cloison pare-feu.', savais:'L’APU est une petite turbine : on l’entend souvent à l’arrière de l’avion à l’embarquement.' },
        hublots:  { nom:'Hublots', role:'Fenêtres de cabine à plusieurs vitres.', mat:'acryl', procede:'Acrylique étiré, usiné puis poli ; joint et cadre forgé.', geste:'Essais de pression cyclique et de rayure.', savais:'Le petit trou dans la vitre intérieure équilibre la pression entre les vitres et évite la buée.' },
        caisson:  { nom:'Caisson central de voilure', role:'Poutre-caisson qui relie les deux ailes à travers le fuselage ; contient du carburant.', mat:'cfrp', procede:'Longerons et panneaux composites assemblés ; sur l’A380, il était déjà en partie en carbone.', geste:'Essai statique : on tord et on plie le caisson jusqu’à 1,5 fois la charge maximale prévue.', savais:'C’est la pièce la plus chargée de l’avion : tout le poids passe par elle en vol.' },
        aile:     { nom:'Voilure', role:'Les ailes portent l’avion et contiennent l’essentiel du carburant.', mat:'cfrp', procede:'Revêtements géants en carbone (AFP, autoclave), longerons, nervures métalliques ou composites.', geste:'Pendant l’essai de flexion, le bout d’aile monte de plusieurs mètres sans casser.', savais:'Les revêtements de l’aile de l’A350 mesurent environ 32 m sur 6 m.' },
        becs:     { nom:'Becs de bord d’attaque', role:'Ils glissent vers l’avant pour augmenter la portance à basse vitesse.', mat:'alu', procede:'Tôles formées et usinées ; souvent dégivrés par air chaud.', geste:'Essai des rails et des vérins sur un banc de cycles.', savais:'Ils protègent aussi l’aile des impacts d’oiseaux et de grêle.' },
        volets:   { nom:'Volets', role:'Ils reculent et s’abaissent au décollage et à l’atterrissage.', mat:'cfrp', procede:'Moulage composite par infusion ou injection de résine (RTM).', geste:'Mesure des jeux entre volet et aile, essentiels pour l’écoulement.', savais:'Volets sortis, une aile peut augmenter fortement sa portance pour voler lentement.' },
        ailerons: { nom:'Ailerons', role:'Gouvernes de roulis : l’avion s’incline pour virer.', mat:'cfrp', procede:'Sandwich composite à âme nid d’abeille.', geste:'Équilibrage de la gouverne pour éviter les vibrations (flottement).', savais:'Le flottement est une vibration qui peut détruire une aile : on le teste en vol avec soin.' },
        winglets: { nom:'Ailettes marginales', role:'Elles réduisent le tourbillon en bout d’aile, donc la traînée.', mat:'cfrp', procede:'Moulage composite, bord d’attaque protégé.', geste:'Essais en soufflerie puis en vol pour mesurer le gain de carburant.', savais:'Le tourbillon marginal est visible quand l’air est humide : deux spirales derrière les ailes.' },
        htp:      { nom:'Empennage horizontal', role:'Stabilise l’avion en tangage ; son calage se règle en vol.', mat:'cfrp', procede:'Caisson composite ; carbone utilisé depuis longtemps sur les empennages.', geste:'Essais de fatigue sur des millions de cycles simulés.', savais:'Il « pousse » souvent vers le bas pour équilibrer l’avion.' },
        profondeur:{ nom:'Gouvernes de profondeur', role:'Elles font monter ou descendre le nez.', mat:'cfrp', procede:'Sandwich composite et ferrures métalliques.', geste:'Réglage des butées et vérification des débattements.', savais:'Commandes électriques : l’ordinateur filtre les ordres du pilote (commandes de vol électriques).' },
        derive:   { nom:'Dérive', role:'Stabilise l’avion en lacet (gauche-droite).', mat:'cfrp', procede:'Caisson composite : Airbus utilise le carbone pour la dérive depuis l’A310.', geste:'Essai de foudroiement sur la pointe de dérive.', savais:'La dérive doit permettre de garder l’avion droit si un moteur tombe en panne au décollage.' },
        direction:{ nom:'Gouverne de direction', role:'Fait tourner le nez à gauche ou à droite.', mat:'cfrp', procede:'Sandwich nid d’abeille et peaux en carbone.', geste:'Mesure de la masse et du centrage de la gouverne.', savais:'Elle sert surtout au sol, par vent de travers et en cas de panne moteur.' },
        mat:      { nom:'Mâts réacteurs', role:'Ils accrochent les moteurs sous l’aile et transmettent la poussée.', mat:'titane', procede:'Pièces en titane et en acier usinées, assemblées ; ferrures « fusibles » qui protègent l’aile.', geste:'Essai statique de la poussée maximale et des charges d’atterrissage dur.', savais:'Le mât transmet toute la poussée du moteur à l’avion.' },
        nacelle:  { nom:'Nacelles et inverseurs', role:'Carénage du moteur ; l’inverseur renvoie l’air vers l’avant pour freiner.', mat:'cfrp', procede:'Composite et panneaux acoustiques nid d’abeille percés de milliers de micro-trous.', geste:'Mesures de bruit sur banc et réglage de l’ouverture des capots.', savais:'Les panneaux acoustiques « piègent » une partie du bruit de la soufflante.' },
        moteur:   { nom:'Turboréacteurs', role:'Ils produisent la poussée (ouvre le modèle « Turboréacteur » pour l’intérieur).', mat:'titane', procede:'Assemblage de milliers de pièces ; injecteurs imprimés en 3D sur les moteurs récents.', geste:'Essais au banc : ingestion d’eau, de grêle, d’oiseaux, perte d’aube.', savais:'Un moteur LEAP contient 19 injecteurs de carburant imprimés en 3D.' },
        train_p:  { nom:'Train principal', role:'Encaisse l’atterrissage et porte l’avion au sol.', mat:'acier', procede:'Forgeage d’acier à très haute résistance et de titane, usinage, traitement thermique, grenaillage.', geste:'Essai de chute (drop test) : on lâche le train lesté comme un atterrissage dur.', savais:'Les freins sont en carbone : ils supportent des températures très élevées lors d’un freinage d’urgence.' },
        cabine:   { nom:'Cabine et plancher', role:'Plancher, sièges, coffres à bagages et office : l’aménagement des passagers.', mat:'alu', procede:'Poutres de plancher en aluminium ou en composite, panneaux sandwich nid d’abeille, sièges en alliage léger.', geste:'Essais d’évacuation et essais dynamiques des sièges (16 g).', savais:'La certification impose de pouvoir évacuer l’avion en 90 secondes avec la moitié des sorties utilisables.' },
        soute:    { nom:'Soute et conteneurs', role:'Sous le plancher : bagages et fret rangés dans des conteneurs standard.', mat:'alu', procede:'Conteneurs en aluminium ou en composite, rouleaux et verrous au plancher de soute.', geste:'Essais de chargement et de détection de fumée.', savais:'Les soutes sont surveillées par des détecteurs de fumée et la plupart ont un système d’extinction.' },
        train_a:  { nom:'Train avant', role:'Oriente l’avion au roulage.', mat:'acier', procede:'Jambe forgée et usinée, amortisseur oléopneumatique.', geste:'Essais de rétraction et d’orientation au banc.', savais:'L’amortisseur contient de l’huile et de l’azote sous pression.' }
      }
    },
    turbofan: {
      nom:'Turboréacteur double flux', icone:'🌀',
      intro:'Un turboréacteur double flux générique, en coupe. Le flux froid (bleu) contourne le moteur et donne la majeure partie de la poussée ; le flux chaud (orange) traverse compresseurs, chambre et turbines.',
      faits:[
        'Le moteur LEAP (CFM International, coentreprise de Safran et GE) a 19 injecteurs imprimés en 3D : une seule pièce au lieu de 20, 25 % plus légère et 5 fois plus durable.',
        'Ses aubes de soufflante et son carter sont en composite carbone tissé en 3D puis injecté de résine (RTM).',
        'Dans la turbine haute pression, les gaz sont plus chauds que le point de fusion du métal : les aubes sont refroidies de l’intérieur et protégées par une barrière thermique.',
        'Les composites céramiques (CMC) entrent dans les parties chaudes des moteurs récents : plus légers et plus résistants à la chaleur.'
      ],
      pieces: {
        entree:   { nom:'Entrée d’air', role:'Guide l’air vers la soufflante sans turbulence.', mat:'alu', procede:'Lèvre en aluminium dégivrée par air chaud, panneaux acoustiques.', geste:'Essais d’ingestion de glace et de grêle.', savais:'La lèvre doit rester parfaitement lisse : une simple bosse fait perdre du rendement.' },
        carter:   { nom:'Carter de soufflante', role:'Enveloppe qui doit retenir une aube cassée (essai de perte d’aube).', mat:'cfrp', procede:'Composite tissé en 3D et injecté (RTM) sur les moteurs récents.', geste:'Essai de perte d’aube : on fait exploser la racine d’une aube à pleine vitesse.', savais:'Si une aube se détache, le carter doit la contenir : c’est une exigence de certification.' },
        cone_e:   { nom:'Cône d’entrée', role:'Oriente l’air vers les aubes ; souvent marqué d’une spirale.', mat:'cfrp', procede:'Moulage composite.', geste:'Équilibrage dynamique de l’ensemble tournant.', savais:'La spirale peinte avertit le personnel au sol que le moteur tourne.' },
        soufflante:{ nom:'Soufflante', role:'Grande hélice carénée qui accélère l’air froid.', mat:'cfrp', procede:'Aubes en fibres de carbone tissées en 3D puis injectées de résine (RTM), bord d’attaque en titane.', geste:'Contrôle tomographique de l’intérieur de chaque aube.', savais:'Plus la soufflante est grande, plus le taux de dilution est élevé : plus de 10 sur les moteurs récents.' },
        booster:  { nom:'Compresseur basse pression', role:'Premiers étages de compression de l’air chaud.', mat:'titane', procede:'Aubes et disques en titane.', geste:'Mesure des jeux entre aubes et carter.', savais:'Il tourne à la même vitesse que la soufflante, sur l’arbre basse pression.' },
        veine:    { nom:'Carter de veine primaire', role:'Sépare le flux chaud du flux froid.', mat:'titane', procede:'Pièces usinées et soudées.', geste:'Instrumentation de capteurs de pression et de température.', savais:'Le bec de séparation partage l’air entre les deux flux.' },
        hp:       { nom:'Compresseur haute pression', role:'Comprime fortement l’air avant la combustion.', mat:'titane', procede:'Disques aubagés monoblocs (DAM, ou blisks), usinés dans la masse ou soudés par friction linéaire ; derniers étages en superalliage.', geste:'Essais de pompage : on cherche la limite où l’écoulement décroche.', savais:'L’air y est comprimé des dizaines de fois et chauffe fortement.' },
        chambre:  { nom:'Chambre de combustion', role:'Le carburant y brûle avec l’air comprimé.', mat:'nickel', procede:'Superalliage de nickel, barrière thermique ; injecteurs imprimés en 3D par fusion laser sur lit de poudre.', geste:'Mesure des émissions d’oxydes d’azote (NOx) et de la stabilité de la flamme.', savais:'Sur le LEAP, 20 pièces soudées ont été remplacées par un injecteur imprimé d’une seule pièce.' },
        thp:      { nom:'Turbine haute pression', role:'Récupère l’énergie des gaz pour entraîner le compresseur.', mat:'nickel', procede:'Aubes monocristallines coulées à la cire perdue, percées de canaux de refroidissement, revêtues de céramique.', geste:'Contrôle de chaque canal de refroidissement (radiographie, débit d’air).', savais:'Une aube monocristalline est faite d’un seul cristal de métal : pas de joints de grains, donc moins de fluage.' },
        tbp:      { nom:'Turbine basse pression', role:'Entraîne la soufflante par l’arbre basse pression.', mat:'tial', procede:'Aubes en superalliage et, sur certains moteurs, en aluminure de titane (TiAl).', geste:'Essais d’endurance de milliers de cycles.', savais:'Le TiAl permet d’alléger les derniers étages.' },
        arbres:   { nom:'Arbres basse et haute pression', role:'Deux arbres concentriques tournant à des vitesses différentes.', mat:'acier', procede:'Aciers spéciaux et superalliages, rectification de précision.', geste:'Équilibrage et essais de vibrations (dynamique des rotors).', savais:'L’arbre haute pression tourne bien plus vite que l’arbre basse pression.' },
        tuyere:   { nom:'Tuyère et cône d’éjection', role:'Accélère les gaz chauds en sortie.', mat:'cmc', procede:'Pièces chaudes en superalliage ou en composite céramique (CMC).', geste:'Mesures de température et de bruit du jet.', savais:'Les CMC résistent à des températures plus élevées que les superalliages, pour un poids plus faible.' }
      }
    },
    openfan: {
      nom:'Moteur Open Fan', icone:'🔆',
      intro:'Une architecture « Open Fan » générique : une grande hélice non carénée et un redresseur, comme le démonstrateur RISE de CFM. Regarde le flux : il tourbillonne derrière l’hélice et le redresseur le remet droit.',
      faits:[
        'Le programme RISE (CFM, Safran et GE) vise plus de 20 % de carburant en moins par rapport aux moteurs actuels.',
        'Il prévoit d’être compatible avec 100 % de carburant durable (SAF) et d’étudier l’hydrogène.',
        'Les essais d’aube ont lieu en soufflerie (S1MA de l’ONERA) ; des essais en vol sur un A380 sont prévus d’ici la fin de la décennie.',
        'Sans carénage, la soufflante peut être bien plus grande, donc plus efficace ; le défi est le bruit et l’intégration sur l’avion.'
      ],
      pieces: {
        cone_o:   { nom:'Cône avant', role:'Profile l’entrée de l’air vers l’hélice.', mat:'cfrp', procede:'Moulage composite.', geste:'Essais en soufflerie.', savais:'Il cache le moyeu à pas variable.' },
        rotor:    { nom:'Hélice non carénée (rotor)', role:'Grandes aubes qui accélèrent l’air sans carter autour.', mat:'cfrp', procede:'Aubes composites à pas variable, forme en sabre pour réduire le bruit.', geste:'Maquettes à échelle réduite en soufflerie acoustique et aérodynamique.', savais:'Le pas variable permet d’adapter l’angle des aubes à chaque phase de vol, et même d’inverser la poussée.' },
        stator:   { nom:'Redresseur (stator)', role:'Aubes fixes à calage variable qui suppriment la giration de l’air.', mat:'cfrp', procede:'Aubes composites.', geste:'Mesure de l’interaction acoustique entre rotor et stator.', savais:'Sans redresseur, l’énergie de rotation de l’air serait perdue.' },
        reducteur:{ nom:'Réducteur', role:'Fait tourner l’hélice plus lentement que la turbine.', mat:'acier', procede:'Engrenages en acier rectifiés, lubrification sous pression.', geste:'Essais d’endurance et de rendement au banc.', savais:'Une hélice lente et grande est plus efficace et moins bruyante.' },
        corps:    { nom:'Nacelle du corps', role:'Carénage du générateur de gaz.', mat:'cfrp', procede:'Composite et panneaux démontables.', geste:'Essais d’intégration sous l’aile.', savais:'Le moteur est plus long et plus haut qu’un turboréacteur classique : l’avion doit être pensé autour.' },
        generateur:{ nom:'Générateur de gaz compact', role:'Compresseur, chambre et turbines qui fournissent la puissance.', mat:'nickel', procede:'Superalliages, CMC et pièces imprimées en 3D.', geste:'Essais au banc complet du cœur.', savais:'Le cœur peut intégrer une assistance hybride-électrique, étudiée dans RISE.' },
        tuyere_o: { nom:'Tuyère', role:'Évacue les gaz chauds du cœur.', mat:'cmc', procede:'Composite céramique ou superalliage.', geste:'Mesures de température en sortie.', savais:'Ici, l’essentiel de la poussée vient de l’hélice, pas du jet chaud.' }
      }
    },
    lanceur: {
      nom:'Lanceur spatial', icone:'🚀',
      intro:'Un lanceur générique à deux étages et deux propulseurs d’appoint (ce n’est pas un modèle réel). Écarte la coiffe et les étages pour voir le satellite, ou lance la séquence de vol : décollage, largage des propulseurs, de la coiffe, séparation des étages.',
      faits:[
        'Ariane 6 a fait son premier vol le 9 juillet 2024 ; sa version à quatre propulseurs (Ariane 64) a volé pour la première fois le 12 février 2026.',
        'L’hydrogène liquide est stocké vers −253 °C et l’oxygène liquide vers −183 °C.',
        'Les premiers étages réutilisables reviennent se poser depuis 2015 ; l’Europe prépare le démonstrateur Themis et le moteur Prometheus (méthane-oxygène).',
        'Un moteur rallumable sur l’étage supérieur permet de placer plusieurs satellites sur des orbites différentes.'
      ],
      pieces: {
        coiffe:   { nom:'Coiffe', role:'Protège le satellite pendant la traversée de l’atmosphère, puis s’ouvre en deux.', mat:'cfrp', procede:'Sandwich carbone et nid d’abeille en aluminium ; séparation pyrotechnique.', geste:'Essai de séparation en chambre à vide et essais acoustiques.', savais:'Elle est larguée dès que l’air devient assez rare, pour alléger le lanceur.' },
        charge:   { nom:'Charge utile (satellite)', role:'Ce que le lanceur doit mettre en orbite.', mat:'alu', procede:'Structure en nid d’abeille, couverture isolante multicouche, panneaux solaires repliés.', geste:'Essais de vibrations et de vide thermique avant le lancement.', savais:'La feuille dorée est une isolation multicouche contre les écarts de température.' },
        adaptateur:{ nom:'Adaptateur et séparation', role:'Fixe le satellite et le libère en orbite.', mat:'cfrp', procede:'Cône composite et collier de serrage à ressorts.', geste:'Essais de choc de séparation.', savais:'Le choc de séparation doit rester assez doux pour ne pas abîmer le satellite.' },
        etage_sup:{ nom:'Étage supérieur', role:'Achève la mise en orbite ; son moteur peut se rallumer.', mat:'alli', procede:'Réservoirs cryogéniques soudés, isolation en mousse.', geste:'Essais à feu au banc et essais de rallumage.', savais:'Il doit garder l’hydrogène très froid pendant des heures de mission.' },
        inter:    { nom:'Inter-étage', role:'Relie les deux étages et se sépare après extinction du premier.', mat:'cfrp', procede:'Coque composite.', geste:'Essais de séparation et de charges.', savais:'La séparation dure une fraction de seconde.' },
        principal:{ nom:'Étage principal', role:'Grands réservoirs d’hydrogène et d’oxygène liquides.', mat:'alu', procede:'Réservoirs en alliage d’aluminium soudés par friction-malaxage, isolation thermique.', geste:'Essais d’épreuve en pression et de remplissage cryogénique.', savais:'La paroi des réservoirs est mince : c’est la pression interne qui les rigidifie.' },
        moteur_l: { nom:'Moteur principal et tuyère', role:'Brûle hydrogène et oxygène pour pousser le lanceur.', mat:'nickel', procede:'Tuyère refroidie par circulation d’hydrogène ; pièces imprimées en 3D sur les nouveaux moteurs.', geste:'Essais à feu longs sur banc, mesures de vibrations.', savais:'Le refroidissement régénératif fait passer le carburant très froid dans les parois avant de le brûler.' },
        boosters: { nom:'Propulseurs d’appoint', role:'Moteurs à poudre qui donnent l’essentiel de la poussée au décollage.', mat:'cfrp', procede:'Carter bobiné en composite carbone, propergol solide coulé.', geste:'Essais de tir au banc et contrôle aux rayons X du chargement.', savais:'Une fois allumé, un moteur à poudre ne peut pas être éteint.' }
      }
    },
    helico: {
      nom:'Hélicoptère', icone:'🚁',
      intro:'Un hélicoptère biturbine générique de taille moyenne (ce n’est pas un modèle réel). Le rotor principal porte et propulse ; le rotor de queue caréné compense le couple qui ferait tourner la cabine.',
      faits:[
        'L’H160 d’Airbus Helicopters est le premier hélicoptère civil à cellule entièrement en composite.',
        'Ses pales Blue Edge à double flèche réduisent le bruit d’interaction pale-tourbillon ; elles ont été étudiées depuis les années 1990 avec l’ONERA et le DLR.',
        'Le Fenestron, rotor de queue caréné, a volé pour la première fois en 1968 sur un prototype de Gazelle ; ses pales sont espacées de façon irrégulière pour étaler le bruit.',
        'La boîte de transmission principale d’un gros hélicoptère doit pouvoir fonctionner au moins 30 minutes après une perte de lubrification (certification CS-29).'
      ],
      pieces: {
        pales:    { nom:'Pales du rotor principal', role:'Elles portent l’hélicoptère et le font avancer en s’inclinant.', mat:'cfrp', procede:'Longeron en fibres de verre et de carbone, peau composite, bord d’attaque protégé par une bande métallique ; extrémité en double flèche sur les pales récentes.', geste:'Équilibrage et réglage du « tracking » : toutes les pales doivent tourner dans le même plan.', savais:'Une forme de pale en « crosse de hockey » éloigne le tourbillon de la pale suivante, d’où moins de claquements.' },
        moyeu:    { nom:'Tête de rotor', role:'Relie les pales au mât et leur permet de battre, de traîner et de changer de pas.', mat:'titane', procede:'Moyeu en titane ou composite, butées en élastomère à la place des articulations classiques.', geste:'Contrôle des butées élastomères et des efforts au banc de fatigue.', savais:'Les têtes « sans articulation » remplacent les roulements par des matériaux qui se déforment.' },
        plateau:  { nom:'Plateau cyclique', role:'Transmet les ordres du pilote : pas collectif (monter, descendre) et pas cyclique (incliner le disque).', mat:'titane', procede:'Plateau tournant et plateau fixe usinés, biellettes de commande.', geste:'Mesure des débattements et des jeux dans la chaîne de commande.', savais:'Le cyclique change l’angle de chaque pale à chaque tour : c’est ce qui fait pencher l’hélicoptère.' },
        btp:      { nom:'Boîte de transmission principale', role:'Réduit la très grande vitesse des turbines à celle du rotor.', mat:'acier', procede:'Carter en alliage léger, engrenages en acier cémenté rectifiés.', geste:'Essai de fonctionnement sans huile (au moins 30 minutes) et essais d’endurance.', savais:'Certains appareils récents ont un double circuit de lubrification pour voler plus longtemps après une fuite.' },
        turbines: { nom:'Turbomoteurs', role:'Deux turbines à gaz qui entraînent la transmission.', mat:'nickel', procede:'Compresseur centrifuge, chambre et turbine en superalliage.', geste:'Essais au banc et contrôle des vibrations.', savais:'Avec deux moteurs, l’hélicoptère peut continuer à voler si l’un tombe en panne.' },
        cellule:  { nom:'Cellule', role:'Structure principale : cabine, réservoirs, train.', mat:'cfrp', procede:'Panneaux composites moulés, collés et rivetés.', geste:'Essais de crash et de résistance des sièges.', savais:'Une cellule composite permet des formes plus aérodynamiques et allège l’appareil.' },
        verriere: { nom:'Verrière', role:'Grandes vitres du poste de pilotage pour bien voir en vol stationnaire.', mat:'acryl', procede:'Acrylique ou polycarbonate formé à chaud.', geste:'Essais d’impact d’oiseau.', savais:'La vision vers le bas est essentielle pour poser l’appareil.' },
        poutre:   { nom:'Poutre de queue', role:'Porte le rotor de queue loin du rotor principal.', mat:'cfrp', procede:'Coque composite ou métallique.', geste:'Essais de flexion et de torsion.', savais:'Plus la poutre est longue, moins le rotor de queue a besoin de pousser.' },
        fenestron:{ nom:'Rotor de queue caréné (Fenestron)', role:'Compense le couple du rotor principal et dirige l’appareil.', mat:'cfrp', procede:'Petites pales composites à pas variable dans un carénage.', geste:'Mesures acoustiques avec différents espacements de pales.', savais:'Le carénage protège les personnes au sol et la pale elle-même.' },
        stab:     { nom:'Stabilisateurs', role:'Dérive et plans horizontaux qui stabilisent l’appareil en vol d’avancement.', mat:'cfrp', procede:'Profils composites ; l’H160 a un stabilisateur biplan.', geste:'Essais en soufflerie sur maquette.', savais:'Le stabilisateur biplan améliore le vol à basse vitesse et le stationnaire.' },
        train_h:  { nom:'Train d’atterrissage', role:'Supporte l’hélicoptère au sol ; rentrant sur les appareils rapides.', mat:'acier', procede:'Jambes usinées ; commande électrique sur certains appareils récents.', geste:'Essais de chute et de rétraction.', savais:'Un train électrique évite un circuit hydraulique lourd.' }
      }
    },
    hydrogene: {
      nom:'Avion à hydrogène', icone:'💧',
      intro:'Un concept générique d’avion régional à hydrogène : des piles à combustible produisent l’électricité qui fait tourner quatre hélices. Une piste étudiée pour une aviation sans émission de CO₂ en vol.',
      faits:[
        'L’hydrogène liquide doit être stocké vers −253 °C.',
        'À masse égale, l’hydrogène contient environ trois fois plus d’énergie que le kérosène, mais il prend environ quatre fois plus de place.',
        'Une pile à combustible combine l’hydrogène et l’oxygène de l’air : elle produit de l’électricité, de la chaleur et de l’eau.',
        'En 2025, Airbus a choisi les piles à combustible pour son projet ZEROe et annoncé un report de 5 à 10 ans de la mise en service.'
      ],
      pieces: {
        fus_hy:   { nom:'Fuselage', role:'Cabine passagers, plus longue pour loger le réservoir.', mat:'cfrp', procede:'Composite ou aluminium-lithium selon les études.', geste:'Études d’intégration du réservoir et des cloisons.', savais:'Le réservoir prend la place de plusieurs rangées de sièges.' },
        reservoir:{ nom:'Réservoir cryogénique', role:'Garde l’hydrogène liquide à −253 °C.', mat:'alli', procede:'Double paroi avec vide d’isolation, comme une bouteille thermos ; métal ou composite.', geste:'Essais de remplissage, de fuite et d’évaporation sur banc.', savais:'Le réservoir est souvent cylindrique ou sphérique : c’est la forme qui résiste le mieux à la pression.' },
        piles:    { nom:'Piles à combustible', role:'Transforment l’hydrogène en électricité.', mat:'titane', procede:'Empilements de cellules (membranes, plaques bipolaires).', geste:'Mesures de rendement, de chaleur et de durée de vie.', savais:'La pile chauffe beaucoup : il faut de grands radiateurs pour la refroidir.' },
        moteurs_e:{ nom:'Moteurs électriques et hélices', role:'Quatre moteurs électriques entraînent les hélices.', mat:'cfrp', procede:'Moteurs à aimants, hélices composites, électronique de puissance.', geste:'Essais de puissance et de refroidissement au banc.', savais:'Un moteur électrique a un excellent rendement, souvent supérieur à 90 %.' },
        aile_hy:  { nom:'Voilure', role:'Grande aile qui porte les nacelles électriques.', mat:'cfrp', procede:'Revêtements composites, longerons.', geste:'Essais de flexion et d’aéroélasticité.', savais:'Plusieurs moteurs répartis permettent de mieux souffler sur l’aile.' },
        radiateurs:{ nom:'Radiateurs et refroidissement', role:'Évacuent la chaleur des piles.', mat:'alu', procede:'Échangeurs en aluminium brasé, prises d’air.', geste:'Essais en soufflerie chaude.', savais:'Évacuer la chaleur est l’un des grands défis de l’avion à hydrogène.' },
        emp_hy:   { nom:'Empennage', role:'Stabilité et contrôle.', mat:'cfrp', procede:'Caissons composites.', geste:'Essais de fatigue.', savais:'Le centrage change peu car l’hydrogène consommé pèse peu.' }
      }
    },
    satellite: {
      nom:'Satellite de télécommunications', icone:'🛰️',
      intro:'Un satellite géostationnaire générique (ce n’est pas un modèle réel). Lance l’animation : comme en orbite, les panneaux solaires et les réflecteurs d’antenne se déploient puis les propulseurs électriques s’allument.',
      faits:[
        'Un satellite géostationnaire tourne à 35 786 km d’altitude en 23 h 56 min : il paraît immobile dans le ciel.',
        'Beaucoup de satellites récents rejoignent leur orbite avec une propulsion électrique : du xénon ionisé, éjecté très vite par un champ électrique.',
        'Tout est replié sous la coiffe au décollage : le déploiement en orbite est un moment critique, répété de nombreuses fois au sol.',
        'Au sol, on teste le satellite en vibrations, en vide thermique et en compatibilité électromagnétique avant le lancement.'
      ],
      pieces: {
        corps_s:   { nom:'Plateforme', role:'Structure, électronique, réservoirs, contrôle d’attitude : le « bus » qui fait vivre le satellite.', mat:'cfrp', procede:'Tube central et panneaux sandwich carbone et nid d’abeille, couverture isolante multicouche.', geste:'Intégration en salle blanche, mesures de masse et de centrage.', savais:'La feuille dorée est une isolation multicouche : de nombreuses couches très fines séparées par du vide.' },
        panneaux_s:{ nom:'Ailes solaires', role:'Produisent l’électricité ; elles s’orientent vers le Soleil.', mat:'cfrp', procede:'Panneaux carbone recouverts de cellules à plusieurs jonctions, charnières à ressorts.', geste:'Essais de déploiement au sol sur des supports qui compensent la pesanteur.', savais:'Pendant les éclipses, des batteries prennent le relais.' },
        reflecteurs:{ nom:'Réflecteurs d’antenne', role:'Concentrent les ondes vers la zone de la Terre à couvrir.', mat:'cfrp', procede:'Coques en carbone très stables à la chaleur, surface mesurée au dixième de millimètre.', geste:'Mesures d’antenne en chambre anéchoïque.', savais:'Le carbone se dilate très peu : l’antenne garde sa forme entre le jour et la nuit.' },
        propulsion_e:{ nom:'Propulseurs électriques', role:'Font monter le satellite vers son orbite puis le maintiennent à sa place.', mat:'titane', procede:'Propulseurs à effet Hall et réservoir de xénon sous haute pression.', geste:'Essais d’endurance de milliers d’heures en caisson à vide.', savais:'La poussée est minuscule, mais elle dure très longtemps et consomme peu.' },
        radiateurs_s:{ nom:'Radiateurs', role:'Évacuent dans l’espace la chaleur de l’électronique.', mat:'alu', procede:'Panneaux couverts de petits miroirs (OSR) qui renvoient la lumière du Soleil.', geste:'Essais en vide thermique de plusieurs semaines.', savais:'Dans le vide, la chaleur ne part que par rayonnement.' },
        capteurs:  { nom:'Senseurs stellaires', role:'Repèrent les étoiles pour connaître l’orientation exacte du satellite.', mat:'alu', procede:'Petites caméras avec pare-soleil.', geste:'Alignement optique au micron près.', savais:'Ils reconnaissent des constellations comme un navigateur d’autrefois.' }
      }
    },
    station: {
      nom:'Station spatiale', icone:'🛸',
      intro:'La Station spatiale internationale, d’après le modèle 3D publié par la NASA (NASA 3D Resources ; la NASA ne soutient ni ne parraine cette application), découpée en pièces pour la vue éclatée. Sans connexion, une version simplifiée s’affiche. Ses grandes ailes solaires suivent le Soleil.',
      faits:[
        'La Station spatiale internationale est assemblée depuis 1998 ; elle tourne vers 400 km d’altitude et fait le tour de la Terre en environ 90 minutes.',
        'Sa poutre principale mesure environ 109 m : à peu près la longueur d’un terrain de football.',
        'Le laboratoire européen Columbus y est installé depuis 2008.',
        'Les astronautes voient environ 16 levers de Soleil par jour.'
      ],
      pieces: {
        modules:   { nom:'Modules habitables', role:'Lieux de vie et de travail pressurisés, reliés par des nœuds.', mat:'alu', procede:'Cylindres en aluminium usinés et soudés, bouclier anti-météorites.', geste:'Essais de pression et de fuite.', savais:'Une couche extérieure espacée de la coque fragmente les micrométéorites.' },
        laboratoire:{ nom:'Laboratoires (dont Columbus, européen)', role:'Expériences en microgravité : biologie, physique, matériaux.', mat:'alu', procede:'Module cylindrique équipé de baies d’expériences standard.', geste:'Intégration des baies et essais fonctionnels.', savais:'Le laboratoire européen Columbus a été construit sous la responsabilité d’Airbus (alors EADS Astrium).' },
        poutre:    { nom:'Poutre principale', role:'Colonne vertébrale qui porte les ailes solaires et les radiateurs.', mat:'alu', procede:'Treillis de tubes et de nœuds, assemblé en orbite tronçon par tronçon.', geste:'Essais d’assemblage avec des gabarits identiques à ceux de l’orbite.', savais:'Chaque tronçon est arrivé dans la soute d’une navette ou d’un lanceur.' },
        ailes_st:  { nom:'Ailes solaires', role:'Fournissent l’électricité de la station.', mat:'cfrp', procede:'Couvertures souples de cellules dépliées sur un mât extensible ; ailes plus récentes enroulées.', geste:'Essais de déploiement et de rotation.', savais:'Elles tournent pour suivre le Soleil pendant chaque orbite.' },
        radiateurs_st:{ nom:'Radiateurs', role:'Évacuent la chaleur grâce à un fluide qui circule dans des panneaux.', mat:'alu', procede:'Panneaux déployables traversés de tubes d’ammoniac.', geste:'Essais de fuite et de circulation.', savais:'Les radiateurs sont blancs pour mieux renvoyer la lumière du Soleil.' },
        bras:      { nom:'Bras robotique', role:'Déplace des modules, capture des cargos, aide les sorties extravéhiculaires.', mat:'cfrp', procede:'Segments en composite et articulations motorisées.', geste:'Essais d’articulations et logiciels de commande.', savais:'Il peut « marcher » d’un point d’accroche à l’autre le long de la station.' },
        vaisseau:  { nom:'Vaisseau amarré', role:'Transporte l’équipage ou le ravitaillement.', mat:'alu', procede:'Capsule pressurisée et module de service.', geste:'Essais d’amarrage automatique.', savais:'L’amarrage se fait souvent automatiquement, sous la surveillance de l’équipage.' }
      }
    },
    capsule: {
      nom:'Capsule et module de service', icone:'🌙',
      intro:'Une capsule habitée générique avec son module de service européen, inspirée d’Orion (ce n’est pas un modèle réel). Lance l’animation : séparation, retournement, rentrée dans l’atmosphère puis parachutes.',
      faits:[
        'Le module de service européen d’Orion est construit par Airbus à Brême pour l’ESA ; il fournit propulsion, électricité, eau et air à l’équipage.',
        'Il compte 33 moteurs : un moteur principal, 8 moteurs auxiliaires et 24 petits propulseurs d’orientation.',
        'Ses quatre ailes solaires de 7 m, chacune faite de trois panneaux, ont une envergure de 19 m et produisent environ 11 kW.',
        'Le moteur principal du premier vol était un moteur de manœuvre orbitale ayant déjà volé sur la navette spatiale.'
      ],
      pieces: {
        cabine_c:  { nom:'Module d’équipage', role:'Capsule pressurisée qui transporte jusqu’à quatre astronautes et revient sur Terre.', mat:'alu', procede:'Structure en aluminium-lithium, panneaux de protection thermique sur les flancs.', geste:'Essais de pression, de chute dans l’eau et d’évacuation.', savais:'Sa forme conique est stable pendant la rentrée, bouclier en avant.' },
        bouclier:  { nom:'Bouclier thermique', role:'Protège la capsule de la chaleur de la rentrée atmosphérique.', mat:'cmc', procede:'Matériau ablatif qui se consume lentement en emportant la chaleur.', geste:'Essais en soufflerie à plasma et inspection après chaque vol.', savais:'L’air comprimé devant le bouclier devient un plasma brûlant : la capsule freine de dizaines de milliers de km/h.' },
        tour:      { nom:'Tour de sauvetage', role:'Arrache la capsule du lanceur en cas de problème au décollage.', mat:'cfrp', procede:'Moteurs à poudre très puissants et carénage.', geste:'Essais d’abandon en vol.', savais:'Elle est larguée peu après le décollage quand tout se passe bien.' },
        esm:       { nom:'Module de service européen', role:'Propulsion, électricité, eau, oxygène et azote pour l’équipage.', mat:'alu', procede:'Plus de 20 000 pièces et environ 12 km de câbles ; protection en Kevlar contre les micrométéorites.', geste:'Essais de vibrations et de déploiement des ailes.', savais:'L’ESA a commandé plusieurs modules à Airbus pour les missions Artemis.' },
        ailes_c:   { nom:'Ailes solaires', role:'Quatre ailes de 7 m qui suivent le Soleil sur deux axes.', mat:'cfrp', procede:'Trois panneaux par aile, 15 000 cellules solaires au total.', geste:'Essais de déploiement dans une grande chambre à vide de la NASA.', savais:'Elles produisent de quoi alimenter deux foyers.' },
        moteur_c:  { nom:'Moteur principal', role:'Grandes manœuvres : départ vers la Lune, retour vers la Terre.', mat:'nickel', procede:'Moteur à ergols stockables, monté sur cardan.', geste:'Essais à feu et de pivotement.', savais:'Huit moteurs auxiliaires peuvent le remplacer en cas de panne.' },
        parachutes:{ nom:'Parachutes', role:'Ralentissent la capsule avant l’amerrissage.', mat:'acier', procede:'Voilures en tissu technique, suspentes et réducteurs de déploiement.', geste:'Largages d’essai depuis des avions.', savais:'Plusieurs parachutes s’ouvrent l’un après l’autre pour freiner sans à-coup.' }
      }
    },
    rover: {
      nom:'Rover martien', icone:'🔴',
      intro:'Le rover Perseverance, d’après le modèle 3D publié par la NASA (NASA 3D Resources ; la NASA ne soutient ni ne parraine cette application), découpé en pièces pour la vue éclatée. Sans connexion, une version simplifiée s’affiche. Lance l’animation : il roule et le petit hélicoptère Ingenuity décolle.',
      faits:[
        'Perseverance s’est posé dans le cratère Jezero le 18 février 2021.',
        'Son générateur nucléaire (MMRTG) transforme la chaleur du plutonium 238 en environ 110 watts d’électricité, et sa chaleur garde les instruments à bonne température.',
        'L’hélicoptère Ingenuity a réalisé 72 vols sur Mars entre 2021 et 2024, alors que 5 étaient prévus.',
        'La suspension « rocker-bogie » permet de franchir des obstacles aussi gros qu’une roue.'
      ],
      pieces: {
        chassis:   { nom:'Châssis et caisson chaud', role:'Abrite l’ordinateur, les batteries et les instruments, au chaud.', mat:'alu', procede:'Caisson en aluminium et isolants, alimenté en chaleur par le générateur.', geste:'Essais en caisson martien (froid, basse pression, poussière).', savais:'Les nuits martiennes peuvent descendre bien en dessous de −70 °C.' },
        roues:     { nom:'Roues', role:'Six roues motorisées ; les quatre roues des coins sont orientables.', mat:'alu', procede:'Roues en aluminium usinées, rayons en titane courbés pour amortir.', geste:'Essais de roulage sur des roches pointues.', savais:'Les roues de Perseverance mesurent environ 52,5 cm de diamètre et ont été renforcées après l’usure de celles de Curiosity.' },
        suspension:{ nom:'Suspension rocker-bogie', role:'Garde les six roues au sol sur un terrain accidenté, sans ressorts.', mat:'titane', procede:'Balanciers en titane reliés par un différentiel.', geste:'Essais de franchissement d’obstacles.', savais:'Le rover peut passer sur des obstacles ou dans des creux aussi grands qu’une roue.' },
        mat_r:     { nom:'Mât et caméras', role:'Yeux du rover : navigation, panoramas, analyse des roches à distance par laser.', mat:'alu', procede:'Mât orientable, tête optique, instrument laser franco-américain SuperCam.', geste:'Étalonnage des caméras et du laser.', savais:'SuperCam, en partie construit en France, vaporise un petit point de roche pour en lire la composition.' },
        bras_r:    { nom:'Bras robotique', role:'Pose les instruments sur les roches et fore des échantillons.', mat:'titane', procede:'Bras à cinq articulations et tourelle d’outils.', geste:'Essais de précision et de forage.', savais:'Perseverance a mis de côté des échantillons pour un futur retour sur Terre.' },
        mmrtg:     { nom:'Générateur nucléaire (MMRTG)', role:'Fournit électricité et chaleur jour et nuit.', mat:'alu', procede:'Thermocouples qui transforment la chaleur du plutonium 238 en électricité ; ailettes de refroidissement.', geste:'Essais de sûreté et d’intégration très encadrés.', savais:'Il ne dépend pas de la poussière ni des saisons, contrairement aux panneaux solaires.' },
        ingenuity: { nom:'Hélicoptère Ingenuity', role:'Petit hélicoptère éclaireur : premier vol motorisé et contrôlé sur une autre planète.', mat:'cfrp', procede:'Deux rotors coaxiaux contrarotatifs de 1,2 m, panneau solaire qui recharge des batteries.', geste:'Essais en chambre à vide remplie d’un gaz aussi peu dense que l’atmosphère martienne.', savais:'Premier vol le 19 avril 2021 ; prévu pour 5 vols, il en a fait 72, jusqu’en janvier 2024.' },
        antenne_r: { nom:'Antennes', role:'Communiquent avec la Terre directement ou par des satellites en orbite de Mars.', mat:'alu', procede:'Antenne à grand gain orientable et antenne UHF.', geste:'Essais de liaison radio.', savais:'Selon la position des planètes, un message met entre 4 et 24 minutes environ pour arriver.' }
      }
    },
    reutilisable: {
      nom:'Lanceur réutilisable', icone:'🛬',
      intro:'Un lanceur réutilisable générique dont le premier étage revient se poser (ce n’est pas un modèle réel). Lance l’animation : retour, grilles déployées, rallumage du moteur, sortie des pieds et atterrissage.',
      faits:[
        'Le 21 décembre 2015, un premier étage de Falcon 9 s’est posé à Cap Canaveral : une première pour un lanceur orbital.',
        'Le premier atterrissage sur une barge en mer a suivi en avril 2016 ; un étage déjà posé a revolé en mars 2017.',
        'Pour se poser, l’étage utilise quatre grilles de pilotage et déploie quatre pieds au dernier moment.',
        'L’Europe prépare la réutilisation avec le moteur Prometheus (méthane-oxygène) et le démonstrateur Themis.'
      ],
      pieces: {
        etage1:    { nom:'Premier étage', role:'Donne l’essentiel de la poussée puis revient se poser.', mat:'alli', procede:'Réservoirs en aluminium-lithium soudés par friction-malaxage.', geste:'Inspection et remise en état entre deux vols.', savais:'Réutiliser l’étage, c’est garder la partie la plus chère du lanceur.' },
        moteurs_r: { nom:'Moteurs', role:'Plusieurs moteurs en grappe ; certains se rallument pour freiner.', mat:'nickel', procede:'Moteurs à kérosène ou méthane, pièces imprimées en 3D.', geste:'Essais de rallumage et d’endurance.', savais:'Le moteur se rallume pour freiner l’étage avant la rentrée et pour l’atterrissage.' },
        grilles:   { nom:'Grilles de pilotage', role:'Dirigent l’étage pendant la descente dans l’atmosphère.', mat:'titane', procede:'Grilles en titane qui résistent à la chaleur de la rentrée.', geste:'Essais en soufflerie et en vol.', savais:'Elles restent repliées pendant la montée et s’ouvrent au retour.' },
        pieds:     { nom:'Pieds d’atterrissage', role:'Se déploient juste avant le contact avec le sol.', mat:'cfrp', procede:'Jambes en composite carbone et amortisseurs.', geste:'Essais de chute et de déploiement.', savais:'Pendant la montée, ils sont rabattus le long de l’étage.' },
        etage2:    { nom:'Deuxième étage', role:'Termine la mise en orbite de la charge utile.', mat:'alli', procede:'Réservoirs et moteur adapté au vide, à grande tuyère.', geste:'Essais de rallumage dans le vide.', savais:'Il est le plus souvent perdu après la mission.' },
        coiffe_r:  { nom:'Coiffe', role:'Protège les satellites ; ses moitiés peuvent être récupérées.', mat:'cfrp', procede:'Sandwich composite, parachutes de récupération sur certains lanceurs.', geste:'Essais de séparation.', savais:'Récupérer la coiffe économise aussi beaucoup d’argent.' }
      }
    }
  }
};
// v15.47 : fiches dans la langue de l’appli (js/langue-3d.js + js/trad-3d/atelier-xx.js) ; rien ne change en français.
if(window.TRADUIRE_3D) window.TRADUIRE_3D(window.ATELIER3D, ['mat', 'icone']);
