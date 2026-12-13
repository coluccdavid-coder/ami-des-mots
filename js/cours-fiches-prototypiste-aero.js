// Ami des mots — v14.21 : fiches de cours des dix chapitres « Prototypiste en aéronautique ».
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const s = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('prototypiste-aero/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  s('proto-decouverte', 'Le métier de prototypiste et ses parcours',
    ['Le prototypiste fabrique pièces, maquettes et prototypes uniques pour tester une conception avant la série.',
     'Qualités : précision, rigueur, habileté manuelle, goût des problèmes, travail en équipe.',
     'Dès le collège : stage de 3e, aéroclub, BIA, modélisme, fablab, technologie.',
     'Formations : bacs pro (aéronautique, réalisation de produits mécaniques, plasturgie et composites), BTS CPRP, Aéronautique, composites, BUT GMP, CQPM, alternance.',
     'Évolutions : chef d’équipe, technicien méthodes ou essais, spécialiste d’un procédé.'],
    'Construire un parcours depuis la 3e pour devenir prototypiste.',
    ['3e : stage d’observation dans une entreprise aéronautique ou un atelier.', 'Après la 3e : bac pro Aéronautique ou réalisation de produits mécaniques, ou voie générale ou technologique (STI2D).', 'Après le bac : BTS ou BUT, souvent en alternance.', 'En entreprise : CQPM et formation continue pour se spécialiser.'],
    ['Découvrir le métier concrètement.', 'Choisir une formation qui mêle théorie et pratique.', 'Construire un réseau grâce aux stages.'],
    ['Croire qu’il faut attendre le bac pour commencer.', 'Confondre prototypiste et pilote.', 'Négliger les mathématiques et l’anglais technique.'],
    'Plumo est un prototype unique : impossible à produire en série, et aucun essai ne l’a jamais fait voler. ✈️');

  s('proto-vol', 'Comment vole un avion',
    ['Quatre forces : portance (ailes), poids, poussée (moteurs), traînée (résistance de l’air).',
     'Gouvernes : profondeur (tangage), ailerons (roulis), direction (lacet) ; volets pour voler lentement.',
     'Décrochage si l’incidence devient trop grande ; centre de gravité à maintenir dans des limites.',
     'Structure : fuselage, voilure, empennages ; pressurisation et fatigue des matériaux.',
     'Essais au sol (soufflerie, statiques, fatigue) avant les essais en vol.'],
    'En vol horizontal stabilisé, un avion pèse 600 000 N. Quelle portance doit produire l’aile ?',
    ['Identifier l’équilibre vertical : portance = poids.', 'Portance = 600 000 N.', 'Identifier l’équilibre horizontal : poussée = traînée.', 'Conclure : toute variation rompt l’équilibre (montée, descente, accélération).'],
    ['Associer chaque force à sa cause.', 'Relier gouverne et rotation.', 'Penser masse et centre de gravité pour chaque pièce ajoutée.'],
    ['Confondre roulis et lacet.', 'Croire que la portance vient du moteur.', 'Oublier la fatigue due aux cycles de vol.'],
    'Plumo connaît parfaitement le décrochage : à chaque saut raté sur l’étagère, il en fait la démonstration. 🐈');

  s('proto-plans', 'Lire les plans : cotes, tolérances, CAO et FAO',
    ['Dessin de définition : forme, cotes en mm, tolérances, matériau, cartouche, indice de révision.',
     'Tolérances : 25 ± 0,02 donne 24,98 à 25,02 ; classes ISO (H7, g6) et ajustements.',
     'Cotation GPS (planéité, perpendicularité, localisation) ; rugosité Ra.',
     'Vues, coupes et hachures ; échelles (2:1 agrandi) ; nomenclature.',
     'CAO (modèle 3D), FAO (trajectoires d’outils, code G), jumeau numérique ; cohérence 2D et 3D.'],
    'Une cote vaut 40 ± 0,03 mm. La pièce mesure 40,02 mm. Est-elle conforme ?',
    ['Calculer la limite basse : 40 − 0,03 = 39,97 mm.', 'Calculer la limite haute : 40 + 0,03 = 40,03 mm.', 'Comparer : 39,97 ≤ 40,02 ≤ 40,03.', 'Conclure : la pièce est conforme.'],
    ['Vérifier d’abord l’indice de révision.', 'Calculer les limites de chaque cote critique.', 'Demander au bureau d’études en cas de doute.'],
    ['Mesurer sur le papier.', 'Fabriquer sur un plan périmé.', 'Confondre échelle 2:1 et 1:2.'],
    'Plumo respecte une tolérance très large : sa sieste dure entre trois heures et toute la journée. 📐');

  s('proto-materiaux', 'Matériaux aéronautiques',
    ['Alliages d’aluminium : légers, usinables, à protéger de la corrosion (anodisation).',
     'Titane : résistant, léger, tenue à la chaleur, difficile à usiner.',
     'Composites : fibres (carbone, verre, aramide) dans une matrice ; plis orientés ; sandwich nid d’abeille.',
     'Corrosion galvanique carbone-aluminium : pli de verre isolant ou fixations compatibles.',
     'Certificats matière, traitements thermiques, compromis masse, résistance, coût et recyclage.'],
    'Choisir un matériau pour un support placé près d’un moteur chaud.',
    ['Lister les contraintes : chaleur, résistance, masse.', 'Écarter l’aluminium, moins bon à haute température.', 'Retenir le titane, résistant et léger.', 'Prévoir un usinage adapté (vitesse faible, arrosage abondant).'],
    ['Justifier par les propriétés.', 'Vérifier la compatibilité entre matériaux en contact.', 'Exiger le certificat matière.'],
    ['Mettre carbone et aluminium en contact direct.', 'Utiliser un prépreg périmé.', 'Croire que le plus léger est toujours le meilleur choix.'],
    'Plumo est un matériau composite : une âme très moelleuse prise entre deux couches de fourrure. 🧶');

  s('proto-usinage', 'Usinage et fabrication additive',
    ['Fraisage (outil tournant), tournage (pièce tournante), machines 3 et 5 axes, électroérosion, formage.',
     'Vitesse de coupe Vc et fréquence N = (1 000 × Vc) ÷ (π × D) ; avance ; lubrification.',
     'Préparation : bridage, origine programme, simulation du programme (code G), ébauche puis finition.',
     'Fabrication additive : couche par couche, prototypes rapides, finitions (supports, traitement thermique, usinage).',
     'Pièces minces : contraintes internes et déformations ; titane : chaleur et usure d’outil.'],
    'Calculer N pour une fraise de 20 mm à Vc = 250 m/min.',
    ['Écrire la formule : N = (1 000 × Vc) ÷ (π × D).', 'Remplacer : (1 000 × 250) ÷ (3,14 × 20).', 'Calculer : 250 000 ÷ 62,8, soit environ 3 980 tr/min.', 'Arrondir à une valeur disponible sur la machine.'],
    ['Simuler avant d’usiner.', 'Adapter les conditions au matériau.', 'Noter les paramètres pour reproduire la pièce.'],
    ['Oublier la simulation.', 'Mal définir l’origine programme.', 'Croire qu’une pièce imprimée en 3D est prête sans finition.'],
    'Plumo pratique la fabrication additive : chaque jour, une nouvelle couche de poils sur le canapé. 🛋️');

  s('proto-composites', 'Composites : drapage, cuisson, défauts',
    ['Drapage : plis posés sur un moule selon un plan (ordre, orientations).',
     'Mise sous vide et cuisson en autoclave ou infusion de résine ; polymérisation.',
     'Défauts : porosités, délaminages ; contrôle par ultrasons ; éprouvettes témoins.',
     'Prépreg conservé au froid, durée de vie suivie ; agent démoulant ; détourage.',
     'Sécurité : aspiration, masque, gants, lunettes ; résines sensibilisantes.'],
    'Préparer le drapage d’un petit carénage prototype.',
    ['Nettoyer le moule et appliquer l’agent démoulant.', 'Poser les plis selon le plan de drapage en vérifiant chaque orientation.', 'Réaliser la mise sous vide et vérifier l’absence de fuite.', 'Lancer le cycle de cuisson et enregistrer ses paramètres.'],
    ['Suivre le plan de drapage pli par pli.', 'Tracer matières et cycles.', 'Signaler immédiatement toute erreur.'],
    ['Oublier l’agent démoulant.', 'Utiliser un prépreg trop longtemps hors du froid.', 'Poncer sans aspiration ni masque.'],
    'Plumo est un expert du drapage : il s’allonge pli après pli sur chaque couverture propre. 🛏️');

  s('proto-assemblage', 'Assemblage et ajustage',
    ['Rivets et fixations aéronautiques ; trous précis, ébavurés ; mastic d’interposition.',
     'Couple de serrage à la clé dynamométrique, ordre de serrage, freinage contre les vibrations.',
     'Ajustage manuel : limes, alésoirs ; jeux fonctionnels ; cales pelables.',
     'Collage structural : préparation de surface, gants propres, cycle de cuisson.',
     'Prévention des corps étrangers : comptage des outils avant et après la tâche.'],
    'Monter une ferrure prototype sur une structure d’essai.',
    ['Vérifier pièces, plan et nomenclature.', 'Percer, aléser et ébavurer les trous.', 'Poser les fixations et serrer au couple, dans l’ordre indiqué.', 'Compter les outils et nettoyer la zone avant de signer.'],
    ['Préparer avant d’assembler.', 'Respecter couples et ordres de serrage.', 'Signaler tout montage difficile.'],
    ['Forcer une pièce qui ne s’assemble pas.', 'Oublier d’ébavurer.', 'Laisser un outil dans la structure.'],
    'Plumo est la fixation la plus solide de la maison : impossible de le décoller du radiateur. 🔩');

  s('proto-metrologie', 'Métrologie et contrôle',
    ['Instruments : pied à coulisse, micromètre, comparateur, tampons, rugosimètre, MMT, scanner 3D.',
     'Étalonnage obligatoire ; mesure vers 20 °C (dilatation) ; incertitude de mesure.',
     'Contrôles non destructifs : ultrasons (composites), ressuage (fissures débouchantes), radiographie.',
     'Rapport de contrôle, inspection du premier article, traçabilité.',
     'Pièce non conforme : identifier, isoler, déclarer ; décision par une personne habilitée.'],
    'Une cote de 12 ± 0,01 mm est mesurée à 12,015 mm. Que faire ?',
    ['Calculer la limite haute : 12,01 mm.', 'Constater que 12,015 > 12,01 : pièce non conforme.', 'Vérifier la mesure (instrument étalonné, température).', 'Identifier, isoler et déclarer la non-conformité.'],
    ['Choisir un instrument adapté à la tolérance.', 'Vérifier la validité d’étalonnage.', 'Consigner chaque mesure.'],
    ['Mesurer une pièce encore chaude.', 'Accepter une pièce « presque » bonne.', 'Mélanger pièces conformes et non conformes.'],
    'Plumo a été mesuré au micromètre : il dépasse toujours la tolérance de longueur sur le canapé. 📏');

  s('proto-qualite', 'Qualité et sécurité aéronautiques',
    ['EN 9100 : management de la qualité de l’aéronautique ; gestion de configuration ; AMDEC.',
     'Traçabilité : gamme de fabrication signée, certificats, rapports ; dérogation formelle si écart.',
     'Prévention FOD : ordre, comptage des outils, 5S ; culture du signalement.',
     'Sécurité : EPI, consignation des machines, fiches de données de sécurité, habilitations.',
     'Amélioration continue : roue de Deming, 5 pourquoi, retour d’expérience ; autorités (EASA, DGAC).'],
    'Un technicien constate qu’une vis manque dans sa boîte à outils après une intervention.',
    ['Arrêter et signaler immédiatement.', 'Rechercher la vis dans la zone de travail et l’ensemble assemblé.', 'Ne pas signer la tâche tant que la vis n’est pas retrouvée.', 'Analyser la cause pour éviter que cela se reproduise.'],
    ['Signaler sans attendre.', 'Ne signer que ce qui est fait et vérifié.', 'Demander en cas de doute.'],
    ['Cacher une erreur.', 'Intervenir sur une machine non consignée.', 'Utiliser une pièce non conforme sans dérogation.'],
    'Plumo applique la prévention des corps étrangers : tout objet qui traîne finit sous le meuble, bien rangé. 🧹');

  s('proto-essais', 'Prototypes et essais',
    ['Essais statiques, de fatigue, de vibration, d’impact ; bancs d’essais ; jauges de déformation.',
     'Itérations : concevoir, fabriquer, tester, corriger ; prototypes rapides et représentatifs.',
     'Soufflerie : maquettes précises ; maquettes d’aménagement cabine à l’échelle 1.',
     'Protocole d’essai écrit, comparaison mesures et calculs, retour d’expérience.',
     'Certification par les autorités, puis industrialisation de la pièce validée.'],
    'Organiser l’essai d’un support imprimé en 3D avant sa version en titane.',
    ['Rédiger le protocole : charges, mesures, critères de réussite, sécurité.', 'Tester d’abord le prototype rapide pour la forme et le montage.', 'Fabriquer une version représentative en titane pour la résistance.', 'Comparer mesures et calculs, puis faire évoluer la conception.'],
    ['Préparer chaque essai par écrit.', 'Choisir un prototype représentatif de ce qu’on veut prouver.', 'Documenter et partager les résultats.'],
    ['Conclure sur la résistance avec un prototype non représentatif.', 'Improviser un essai sans protocole.', 'Oublier de noter la version testée.'],
    'Plumo a passé tous les essais de fatigue : après chaque test, il fait une sieste réglementaire. 🧪');
})();
