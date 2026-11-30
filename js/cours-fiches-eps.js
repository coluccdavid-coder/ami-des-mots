// Ami des mots — v10.33 : 📚 FICHES DE COURS D’EPS (collège et lycée), une par chapitre.
// Même forme que les autres fiches : l’essentiel, un exemple corrigé pas à pas, la méthode, les pièges, une vanne de Plumo.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cles, titre, essentiel, enonce, etapes, methode, pieges, vanne) => cles.forEach(k => C.ajouter('eps/' + k, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne }));

  // ═════════ Collège ═════════
  f(['eps-sante'], 'EPS au collège : s’échauffer, l’effort, la santé et la sécurité',
    ['L’échauffement prépare le corps : il est progressif (course lente, mobilisation des articulations, gestes de l’activité).',
     'Pendant l’effort, la fréquence cardiaque et la fréquence respiratoire augmentent pour apporter l’oxygène aux muscles.',
     'On boit régulièrement, on dort suffisamment et on mange équilibré pour récupérer.',
     'Sécurité : tenue adaptée, cheveux attachés, pas de bijoux, respect des consignes et du matériel.',
     'L’OMS recommande au moins 60 minutes d’activité physique par jour en moyenne pour les jeunes.'],
    'Prépare un échauffement de 10 minutes avant un match de handball.',
    ['3 minutes de course lente autour du terrain.', 'Mobilisation des chevilles, genoux, hanches, épaules et poignets.', 'Gammes : montées de genoux, talons-fesses, pas chassés.', 'Passes et tirs à faible intensité, puis plus vite.'],
    ['Aller du général (tout le corps) au spécifique (gestes de l’activité).', 'Augmenter l’intensité petit à petit.', 'Écouter ses sensations et signaler une douleur.'],
    ['Commencer par un sprint à froid.', 'Croire qu’un échauffement fatigue inutilement.', 'Ne boire qu’après la séance.'],
    'Plumo s’est échauffé si longtemps que le match était fini quand il est arrivé. 🕰️');
  f(['eps-regles'], 'EPS au collège : règles des sports collectifs et de l’athlétisme',
    ['Football : 11 joueurs ; handball : 7 (dont le gardien) ; basket : 5 ; volley : 6.',
     'Handball : 3 pas et 3 secondes avec le ballon, la zone des 6 mètres est réservée au gardien.',
     'Basket : pas de « marcher », pas de reprise de dribble ; panier à 2 ou 3 points, lancer franc à 1 point.',
     'Volley : 3 touches maximum par équipe, on ne touche pas deux fois de suite le ballon.',
     'Athlétisme : courses (vitesse, haies, demi-fond, relais), sauts (longueur, hauteur), lancers (poids, javelot).'],
    'Ton coéquipier fait quatre pas avec le ballon au handball. Que siffle l’arbitre ?',
    ['Compter les appuis : 4 pas, c’est plus que les 3 autorisés.', 'La faute s’appelle un « marcher ».', 'Le ballon est rendu à l’équipe adverse (jet franc).'],
    ['Connaître le nombre de joueurs et les fautes principales de chaque sport.', 'Respecter l’arbitre et les adversaires.', 'Apprendre les gestes de l’arbitre (bras, sifflet).'],
    ['Confondre les règles du basket et du handball.', 'Croire qu’on peut toucher le filet au volley.', 'Oublier que le relais se transmet dans une zone.'],
    'Plumo a voulu marquer trois paniers d’un coup pour faire 9 points. L’arbitre a compté zéro. 🏀');

  // ═════════ Lycée ═════════
  f(['eps-bac'], 'Le bac d’EPS : CCF, champs d’apprentissage, AFL, spécialité EPPCS',
    ['Au bac général et technologique, l’EPS se passe en contrôle en cours de formation (CCF) : trois épreuves en terminale, à des dates annoncées.',
     'Les trois épreuves relèvent obligatoirement de trois champs d’apprentissage (CA) distincts.',
     'CA1 : performance maximale mesurable (demi-fond, relais, natation) ; CA2 : adapter ses déplacements à des environnements variés (escalade, course d’orientation).',
     'CA3 : prestation vue et appréciée (danse, acrosport, gymnastique) ; CA4 : affrontement (badminton, volley, handball) ; CA5 : s’entretenir (musculation, step, course en durée).',
     'Chaque épreuve est notée sur 20 : AFL1 (produire une performance, s’engager) sur 12 points, le jour de l’épreuve.',
     'AFL2 (s’entraîner, analyser) et AFL3 (rôles et coopération) : 8 points, répartis au choix de l’élève en 4-4, 6-2 ou 2-6.',
     'La note finale est la moyenne des trois épreuves, harmonisée par une commission académique ; l’EPS a un coefficient 6 au bac.',
     'La spécialité EPPCS (éducation physique, pratiques et culture sportives) existe au lycée général ; l’UNSS propose le sport scolaire et la formation de jeunes officiels.'],
    'Choisis ta répartition des 8 points en badminton si tu es bon arbitre mais que tu progresses peu.',
    ['Identifier les AFL : AFL2 = s’entraîner et progresser ; AFL3 = tenir un rôle (arbitre, coach).', 'Repérer son point fort : ici, le rôle d’arbitre (AFL3).', 'Choisir 2 points pour l’AFL2 et 6 points pour l’AFL3.', 'Annoncer ce choix avant l’évaluation, comme le prévoit le protocole.'],
    ['Connaître les 5 champs et classer chaque activité.', 'Préparer l’AFL1 (la performance) mais ne pas négliger l’AFL2 et l’AFL3, qui comptent 8 points sur 20.', 'Tenir un carnet d’entraînement : objectifs, séances, ressentis, progrès.'],
    ['Croire que seule la performance compte.', 'Choisir trois activités du même champ.', 'Penser qu’on peut répartir 8 points en 8-0.'],
    'Plumo a choisi trois activités du champ « sieste ». Le jury cherche encore ce champ. 😴');
  f(['eps-effort'], 'Physiologie de l’effort et entraînement',
    ['Fréquence cardiaque maximale estimée : 220 − âge ; on prend le pouls 15 secondes et on multiplie par 4.',
     'Trois filières énergétiques : anaérobie alactique (quelques secondes, très intense), anaérobie lactique (environ une minute), aérobie (effort long, avec oxygène).',
     'La VMA (vitesse maximale aérobie) se mesure par un test (navette de Luc Léger, VAMEVAL) et sert à régler les allures d’entraînement.',
     'Qualités physiques : endurance, force, vitesse, souplesse, coordination.',
     'Muscles agoniste et antagoniste : quand le biceps se contracte pour plier le coude, le triceps se relâche.',
     'Musculation : séries, répétitions, charge, récupération ; dos droit et geste maîtrisé avant d’ajouter du poids.',
     'Récupérer : retour au calme, hydratation, alimentation équilibrée, 8 à 10 heures de sommeil pour un adolescent.',
     'Le dopage est interdit : il triche avec les règles et met la santé en danger.'],
    'Calcule une zone d’endurance pour un élève de 16 ans.',
    ['FC max estimée : 220 − 16 = 204 battements par minute.', 'Zone d’endurance : environ 70 % à 80 % de la FC max.', '0,70 × 204 ≈ 143 et 0,80 × 204 ≈ 163.', 'L’élève court entre 143 et 163 battements par minute, à une allure où il peut encore parler.'],
    ['Fixer un objectif (santé, endurance, force) avant de construire la séance.', 'Noter fréquence cardiaque et ressentis pour ajuster l’entraînement.', 'Progresser par petites étapes et prévoir des jours de repos.'],
    ['Croire que la formule 220 − âge est exacte pour tout le monde.', 'Confondre endurance (longtemps) et vitesse (vite).', 'Ajouter de la charge avant de maîtriser le geste.'],
    'Plumo a calculé sa FC max : 220 − 3 ans. Son cœur de perroquet trouve que ça fait beaucoup. 🦜');
  f(['eps-activites'], 'Règles et sécurité des activités au lycée',
    ['Badminton : set en 21 points avec 2 points d’écart (maximum 30), deux sets gagnants, service sous la taille en diagonale.',
     'Volley-ball : 6 joueurs, 3 touches maximum, rotation dans le sens des aiguilles d’une montre, set en 25 points.',
     'Handball : 7 joueurs, 3 pas et 3 secondes ; basket : 5 joueurs, 24 secondes pour tirer ; rugby : passe vers l’arrière, essai à 5 points.',
     'Tennis de table : manche en 11 points avec 2 points d’écart, service qui change tous les deux points.',
     'Natation : crawl, brasse, dos et papillon ; 4 nages dans l’ordre papillon, dos, brasse, crawl.',
     'Escalade : nœud en huit, vérification mutuelle avant de grimper, l’assureur garde toujours une main sur la corde de freinage.',
     'Athlétisme : relais transmis dans une zone de 30 mètres, disqualification au faux départ, Fosbury flop au saut en hauteur.',
     'Acrosport et gymnastique : porteur, voltigeur, pareur ; figure tenue environ 3 secondes, parade obligatoire pour les éléments risqués.'],
    'Ton équipe de volley récupère le service. Que se passe-t-il ?',
    ['Rappeler la règle : quand l’équipe gagne le droit de servir, elle fait une rotation.', 'Chaque joueur avance d’une position dans le sens des aiguilles d’une montre.', 'Le joueur arrivé en position arrière droite sert.', 'L’équipe reste dans le bon ordre de rotation, sinon c’est une faute.'],
    ['Lire le règlement de chaque activité avant le cycle.', 'Faire le lien entre règles et sécurité (parade, vérification, zones).', 'S’entraîner à arbitrer : connaître les gestes et les fautes.'],
    ['Confondre le score du badminton (21) et celui du tennis de table (11).', 'Faire une passe en avant au rugby.', 'Grimper sans vérifier le nœud ou le baudrier.'],
    'Plumo a fait une rotation au volley tellement bien qu’il est revenu dans son nid. 🏐');
  f(['eps-secours'], 'Premiers secours : protéger, alerter, secourir',
    ['Trois étapes : protéger (éviter un sur-accident), alerter (prévenir les secours), secourir (faire les gestes adaptés).',
     'Numéros : 15 (SAMU), 18 (pompiers), 17 (police ou gendarmerie), 112 (urgence européenne), 114 (urgence par SMS).',
     'Alerter : dire qui appelle, le lieu exact, ce qui s’est passé, l’état de la victime, et ne raccrocher que si l’opérateur le demande.',
     'Victime inconsciente qui respire : position latérale de sécurité (PLS), puis surveillance.',
     'Victime inconsciente qui ne respire pas : alerter, massage cardiaque (100 à 120 compressions par minute), défibrillateur (DAE).',
     'Étouffement : jusqu’à 5 claques dans le dos, puis 5 compressions abdominales si besoin.',
     'Saignement abondant : appuyer fortement sur la plaie ; brûlure : refroidir à l’eau tempérée une vingtaine de minutes.',
     'Choc à la tête avec des signes de commotion : arrêter l’activité et prévenir un adulte ; ne pas déplacer une victime d’une chute grave sauf danger.'],
    'Un camarade s’effondre au gymnase et ne répond pas. Que fais-tu ?',
    ['Protéger : vérifier qu’aucun danger ne menace (ballon, agrès, autre élève).', 'Apprécier : il ne répond pas ; regarder s’il respire en libérant les voies aériennes.', 'Alerter : faire appeler le 15 ou le 112 et demander qu’on apporte le défibrillateur.', 'S’il ne respire pas : commencer le massage cardiaque et suivre les consignes vocales du DAE jusqu’à l’arrivée des secours.'],
    ['Retenir l’ordre : protéger, alerter, secourir.', 'Préparer un message d’alerte clair.', 'Suivre une formation PSC1 pour pratiquer les gestes.'],
    ['Mettre en PLS une victime qui ne respire pas.', 'Raccrocher avant la fin de l’appel.', 'Mettre du beurre ou de la glace sur une brûlure.'],
    'Plumo a appelé les secours pour signaler que son chocolat était trop chaud. L’opérateur lui a conseillé d’attendre cinq minutes. ☕');
})();
