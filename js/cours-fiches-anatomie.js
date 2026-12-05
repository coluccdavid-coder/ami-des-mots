// Ami des mots — v12.66 : fiches de cours des chapitres d’anatomie en SVT (js/mat-anatomie.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('svt/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('anat-organisation', 'Le corps humain : niveaux d’organisation, métabolisme, cellule et tissus',
    ['Niveaux : molécules → cellules → tissus → organes → systèmes → organisme.',
     'Quatre tissus : épithélial (recouvrir), conjonctif (relier, soutenir : sang, os, graisse), musculaire (bouger), nerveux (transmettre).',
     'Métabolisme = toutes les réactions chimiques du corps : anabolisme (construire) et catabolisme (dégrader pour libérer l’énergie).',
     'Organites : noyau (ADN), mitochondrie (respiration cellulaire), ribosomes (protéines), appareil de Golgi (emballer, expédier), lysosomes (digérer).',
     'Mitose : deux cellules identiques (croissance, réparation) ; méiose : gamètes à 23 chromosomes.'],
    'Classe du plus petit au plus grand : cœur, cellule musculaire cardiaque, système circulatoire, tissu musculaire.',
    ['Repérer le plus petit : la cellule.', 'Des cellules semblables forment un tissu : le tissu musculaire.', 'Plusieurs tissus forment un organe : le cœur.', 'Plusieurs organes forment un système : le système circulatoire.'],
    ['Toujours se demander « de quoi est-ce fait ? » pour placer un niveau.', 'Associer chaque organite à un verbe : stocker, produire, fabriquer, expédier, digérer.', 'Retenir l’ordre de la mitose : P-M-A-T.'],
    ['Confondre mitose (cellules identiques) et méiose (gamètes).', 'Croire que le sang n’est pas un tissu.', 'Oublier que l’homéostasie est un équilibre, pas un organe.'],
    'Plumo a voulu ranger ses cellules par taille. Les mitochondries ont demandé une prime d’énergie. ⚡');

  f('anat-squelette', 'Le corps humain : squelette, articulations et muscles',
    ['Environ 206 os chez l’adulte ; le plus long : le fémur ; le plus petit : l’étrier (oreille moyenne).',
     'Os long : épiphyses (extrémités), diaphyse (corps), périoste autour, os spongieux et moelle rouge à l’intérieur.',
     'Articulations : diarthroses (mobiles : épaule, genou), amphiarthroses (semi-mobiles : entre les vertèbres), synarthroses (immobiles : sutures du crâne).',
     'Colonne : 7 cervicales (atlas, axe), 12 dorsales (avec les côtes), 5 lombaires, sacrum et coccyx.',
     'Muscles : squelettiques (volontaires, attachés par des tendons), lisses (organes creux), cardiaque (le cœur). Un muscle tire, il ne pousse jamais.'],
    'Explique comment on plie puis tend le coude.',
    ['Le biceps se contracte et tire sur l’avant-bras par son tendon : le coude se plie.', 'Le triceps est alors relâché.', 'Pour tendre le bras, le triceps se contracte et le biceps se relâche.', 'Les muscles travaillent donc par paires opposées.'],
    ['Distinguer : ligament (os–os) et tendon (muscle–os).', 'Compter la colonne avec « 7-12-5 ».', 'Utiliser les noms actuels : scapula, ulna, fibula.'],
    ['Croire qu’un muscle peut pousser.', 'Confondre vertèbres dorsales et lombaires.', 'Penser que les os du crâne sont mobiles chez l’adulte.'],
    'Plumo a demandé à son triceps de pousser une porte. Le triceps a répondu qu’il ne savait que tirer. 🚪');

  f('anat-sens', 'Le corps humain : les sens (peau, vue, ouïe, goût, odorat)',
    ['Cinq sens : vue, ouïe, odorat, goût, toucher ; les récepteurs envoient des messages nerveux, le cerveau crée la sensation.',
     'Peau : épiderme (dessus, sans vaisseaux), derme (vaisseaux, récepteurs), hypoderme (graisse) ; ongles et cheveux en kératine.',
     'Œil : cornée, iris et pupille, cristallin (mise au point), rétine (cônes : couleurs ; bâtonnets : faible lumière), nerf optique.',
     'Oreille : externe (pavillon, conduit), moyenne (tympan, marteau, enclume, étrier), interne (cochlée pour l’audition, canaux semi-circulaires pour l’équilibre).',
     'Goût et odorat sont des sens chimiques ; la langue perçoit toutes les saveurs sur toute sa surface, et l’odorat compte beaucoup dans le goût.'],
    'Suis le trajet d’un son jusqu’au cerveau.',
    ['Le pavillon capte le son et le conduit vers le tympan.', 'Le tympan vibre et transmet la vibration aux osselets.', 'Les osselets amplifient et la transmettent à la cochlée.', 'La cochlée crée un message nerveux envoyé au cerveau par le nerf auditif.'],
    ['Pour chaque sens : organe, récepteur, message, cerveau.', 'Retenir épi- (dessus) et hypo- (dessous).', 'Se méfier des idées reçues comme la « carte des saveurs ».'],
    ['Confondre l’iris (muscle coloré) et la pupille (ouverture).', 'Croire que l’oreille ne sert qu’à entendre : elle sert aussi à l’équilibre.', 'Penser que chaque saveur a sa zone sur la langue.'],
    'Plumo a voulu goûter un gâteau avec le nez bouché. Le gâteau s’est senti incompris. 🍰');

  const g = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  g('medecine/anat-os-articulations', 'Anatomie détaillée : crâne, bassin, articulations, croissance osseuse et muscles',
    ['Crâne : 8 os (frontal, 2 pariétaux, 2 temporaux, occipital, sphénoïde, ethmoïde) + 14 os de la face ; seule la mandibule est mobile.',
     'Sutures : coronale (frontal–pariétaux), sagittale (entre pariétaux), lambdoïde (pariétaux–occipital) ; foramen magnum dans l’occipital.',
     'Os coxal = ilion + ischion + pubis, réunis dans l’acétabulum ; sacrum = 5 vertèbres soudées ; l’hyoïde ne s’articule à aucun os.',
     'Articulations mobiles : trochoïde (pivot : atlas–axis), en selle (pouce), sphéroïde (épaule, hanche) ; amphiarthrose : symphyse pubienne.',
     'Os : croissance en longueur au cartilage de croissance, en épaisseur par le périoste ; ostéoblastes construisent, ostéoclastes résorbent.'],
    'Explique pourquoi on peut tourner la tête pour dire « non ».',
    ['L’atlas porte le crâne grâce aux condyles occipitaux.', 'L’axis possède une dent (processus odontoïde).', 'L’atlas tourne autour de cette dent : c’est une trochoïde.', 'La rotation de la tête se fait donc surtout entre l’atlas et l’axis.'],
    ['Associer chaque articulation à un mouvement typique.', 'Réciter les sutures d’avant en arrière : coronale, sagittale, lambdoïde.', 'Retenir « blaste construit, claste casse ».'],
    ['Confondre ostéoblastes et ostéoclastes.', 'Croire que le maxillaire est mobile.', 'Confondre acétabulum (hanche) et cavité glénoïde (épaule).'],
    'Plumo a voulu faire dire « oui » à son atlas. Seul l’axis savait tourner la tête pour dire « non ». 🙅');
  g('medecine/anat-recepteurs-sens', 'Anatomie détaillée : récepteurs de la peau, œil, oreille, goût et odorat',
    ['Peau : Meissner (contact léger), Pacini (pression profonde, vibrations), terminaisons libres (douleur, température) ; mélanocytes (mélanine) ; couche basale (renouvellement).',
     'Œil : fovéa (acuité maximale, cônes), corps vitré (forme), muscles ciliaires (accommodation), six muscles oculomoteurs, nerf optique (II).',
     'Oreille : chaîne tympan–marteau–enclume–étrier–fenêtre ovale ; organe de Corti dans la cochlée ; endolymphe dans le labyrinthe membraneux.',
     'Langue : papilles caliciformes (V lingual), fongiformes, foliées, filiformes (sans bourgeons du goût) ; cinq saveurs dont l’umami.',
     'Odorat : récepteurs → bulbe olfactif, sans relais préalable par le thalamus ; proprioception : fuseaux neuromusculaires, tendons, oreille interne.'],
    'Décris le trajet d’une vibration sonore jusqu’au message nerveux.',
    ['Le tympan vibre au rythme du son.', 'Marteau, enclume et étrier amplifient la vibration.', 'L’étrier pousse la fenêtre ovale et met en mouvement les liquides de la cochlée.', 'Dans l’organe de Corti, les cellules ciliées créent le message nerveux.'],
    ['Pour chaque récepteur : stimulus, localisation, message.', 'Distinguer structures de transmission et structures de transduction.', 'Vérifier les idées reçues (carte des saveurs).'],
    ['Confondre Meissner (léger) et Pacini (profond).', 'Placer la vision fine dans la tache aveugle.', 'Croire que toutes les papilles portent des bourgeons du goût.'],
    'Plumo a chatouillé ses corpuscules de Pacini avec une plume. Ce sont les Meissner qui ont ri. 🪶');
})();
