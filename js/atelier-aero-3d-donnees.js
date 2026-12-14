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
      intro:'Un lanceur générique à deux étages et deux propulseurs d’appoint (ce n’est pas un modèle réel). Écarte la coiffe et les étages pour voir le satellite et les moteurs.',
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
    }
  }
};
