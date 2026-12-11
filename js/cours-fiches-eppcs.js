// Ami des mots — v13.91 : fiches de cours de la spécialité EPPCS, une par chapitre de js/mat-eppcs.js.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('eps/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('eppcs-metiers-corps', 'EPPCS 1re : les métiers du sport et le corps humain',
    ['La filière STAPS mène à l’enseignement (CAPEPS), à l’entraînement, au management du sport et à l’activité physique adaptée (APA).', 'Encadrer contre rémunération exige un diplôme reconnu par le code du sport, comme le BPJEPS.', 'Les tendons relient les muscles aux os, les ligaments relient les os entre eux ; un muscle agoniste produit le mouvement, l’antagoniste s’y oppose.', 'Fibres lentes (endurance) et fibres rapides (puissance) ; le système nerveux commande la contraction.', 'Qualités physiques : endurance (VO2 max, VMA), force, vitesse, souplesse, coordination.'],
    'Lors d’une flexion du coude pour soulever une charge, quels muscles et quelles structures interviennent ?',
    ['Le cerveau envoie l’ordre par les nerfs moteurs.', 'Le biceps, agoniste, se contracte et raccourcit.', 'Le triceps, antagoniste, se relâche.', 'Les tendons transmettent la force du biceps à l’avant-bras ; les ligaments stabilisent l’articulation du coude.'],
    ['Toujours nommer la structure, puis son rôle.', 'Relier chaque métier à un diplôme et à un public.', 'Pour l’effort, préciser la qualité physique sollicitée.'],
    ['Confondre tendon et ligament.', 'Croire que le baccalauréat suffit pour enseigner l’EPS.', 'Oublier que le muscle antagoniste se relâche.'],
    'Plumo voulait devenir préparateur physique. Pour s’entraîner, il a soulevé… un paquet de chips. Une seule fois. 🏋️');

  f('eppcs-sante', 'EPPCS 1re : la pratique physique et la santé',
    ['La santé, selon l’OMS, est un état de complet bien-être physique, mental et social.', 'Recommandation de l’OMS pour un adulte : 150 à 300 min d’activité modérée par semaine, ou 75 à 150 min d’activité intense, plus du renforcement musculaire deux jours par semaine.', 'Inactivité (recommandations non atteintes) et sédentarité (longues périodes assises) sont deux risques distincts.', 'Glucides pour l’énergie, protéines pour les muscles, eau pour l’hydratation ; le sommeil est le premier temps de récupération.', 'Signes d’alerte : surentraînement, commotion cérébrale (arrêt immédiat), coup de chaleur.'],
    'Un lycéen fait 2 h de sport par semaine mais reste assis 10 h par jour. Est-il protégé ?',
    ['Il n’atteint pas tout à fait les recommandations d’activité : il est encore un peu inactif.', 'Rester assis 10 h par jour le rend aussi très sédentaire.', 'Les deux risques s’additionnent.', 'Conseil : bouger un peu chaque heure et ajouter des séances d’endurance et de renforcement.'],
    ['Distinguer toujours inactivité et sédentarité.', 'Citer un chiffre de l’OMS pour appuyer un argument.', 'Relier chaque conseil à un effet sur le corps.'],
    ['Croire que le sport rend toute blessure impossible.', 'Confondre courbatures et blessure grave.', 'Négliger le sommeil et l’hydratation.'],
    'Plumo a compté le temps passé à regarder du sport à la télé comme de l’activité physique. Son canapé n’a pas validé. 🛋️');

  f('eppcs-technologie', 'EPPCS 1re-Tle : la technologie des activités physiques, sportives et artistiques',
    ['La biomécanique étudie les forces et les mouvements du corps : actions réciproques (3e loi de Newton), centre de gravité, bras de levier.', 'Énergie cinétique : Ec = ½ m v² ; amortir, c’est allonger la durée du choc pour réduire la force.', 'Le matériel évolue : perches en composites, plaques de carbone, tapis de réception.', 'Mesures : chronométrage électronique, cardiofréquencemètre, capteur de puissance, GPS, vidéo-analyse.', 'Technique (manière efficace de faire un geste) et tactique (choix pendant le jeu) se travaillent ensemble.'],
    'Un sauteur en longueur arrive deux fois plus vite sur la planche. Que devient son énergie cinétique ?',
    ['Écrire la formule : Ec = ½ m v².', 'Si v est multipliée par 2, v² est multipliée par 4.', 'La masse ne change pas.', 'Son énergie cinétique est donc multipliée par 4 : la vitesse d’élan est décisive.'],
    ['Partir d’une loi physique, puis l’appliquer au geste.', 'Utiliser la vidéo pour comparer avant et après correction.', 'Citer un exemple d’innovation et son effet sur la performance.'],
    ['Croire que l’énergie double quand la vitesse double.', 'Confondre technique et tactique.', 'Oublier que le centre de gravité se déplace avec la position du corps.'],
    'Plumo a filmé son saut en hauteur pour l’analyser. Il ne voit que le plafond : il tenait la caméra à l’envers. 🎥');

  f('eppcs-enjeux', 'EPPCS Tle : les enjeux de la pratique physique dans le monde contemporain',
    ['L’olympisme moderne naît en 1896 à l’initiative de Pierre de Coubertin ; le CIO dirige le mouvement olympique ; Paris a accueilli les Jeux en 1900, 1924 et 2024.', 'Le sport est médiatisé, marchandisé et mondialisé : droits télévisés, transferts, parrainage.', 'Enjeux de société : inclusion, sport féminin et parité, sport-santé, environnement et événements éco-responsables.', 'Éthique : fair-play et lutte contre le dopage (AMA au niveau mondial, AFLD en France).', 'À l’écrit, une dissertation de culture sportive porte sur ces enjeux.'],
    'Sujet : « Les grands événements sportifs servent-ils la pratique de tous ? »',
    ['Définir les termes : grand événement, pratique sportive, « tous ».', 'Partie 1 : ils inspirent et laissent un héritage (équipements, envie de pratiquer).', 'Partie 2 : coûts, impact environnemental et effet parfois limité sur la pratique quotidienne.', 'Conclure de façon nuancée, en s’appuyant sur un exemple comme Paris 2024.'],
    ['Problématiser avant de développer.', 'Appuyer chaque argument sur un exemple précis et daté.', 'Présenter des points de vue opposés avant de conclure.'],
    ['Réciter des faits sans répondre au sujet.', 'Confondre le CIO et la FIFA.', 'Oublier la dimension éthique (dopage, fair-play).'],
    'Plumo a voulu organiser des Jeux éco-responsables dans le jardin. Seul spectateur : un hérisson, venu à pied. 🦔');
})();
