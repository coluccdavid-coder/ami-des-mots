// Ami des mots — v12.1 : fiches de cours des 6 nouveaux chapitres de MÉDECINE CLINIQUE ET INTERNAT
// (hématologie et cancérologie, dermatologie, ORL et ophtalmologie, rhumatologie et orthopédie, urgences, gériatrie et soins palliatifs).
// Connaissances générales d'études de santé, jamais un avis médical personnel.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('medecine-clinique/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('hemato-onco', 'Hématologie et cancérologie',
    ['Anémie : hémoglobine sous 13 g/dL chez l’homme, sous 12 g/dL chez la femme ; on regarde le volume globulaire (micro, normo, macro).', 'Carence en fer : cause n°1 d’anémie ; ferritine basse ; on cherche toujours la cause (saignement).', 'Neutropénie fébrile : urgence vitale, antibiotiques probabilistes après les prélèvements.', 'Coagulation : AVK surveillés par l’INR ; héparine neutralisée par la protamine ; hémophilie A = facteur VIII.', 'Cancers : stade TNM, décision en RCP, dépistages organisés (sein, côlon-rectum, col de l’utérus).'],
    'Une femme de 42 ans est fatiguée et essoufflée à l’effort. Hémoglobine 9 g/dL, globules rouges petits, ferritine effondrée. Que retenir ?',
    ['Anémie (9 g/dL sous le seuil de 12 g/dL chez la femme), microcytaire.', 'La ferritine basse confirme une carence en fer.', 'On cherche la cause : règles abondantes, saignement digestif, apports insuffisants.', 'On traite la cause et on supplémente en fer, puis on contrôle l’hémoglobine.'],
    ['Classer l’anémie par le volume globulaire avant de chercher la cause.', 'Relier chaque traitement anticoagulant à son examen de surveillance et à son antidote.', 'Pour un cancer : diagnostic (biopsie), bilan d’extension (TNM), décision collective, annonce.'],
    ['Donner du fer sans chercher d’où vient la carence.', 'Confondre hémophilie A (facteur VIII) et B (facteur IX).', 'Retarder les antibiotiques chez un patient fébrile après une chimiothérapie.'],
    'Plumo a voulu compter ses globules rouges un par un. Arrivé à 4 millions, il a perdu le fil et recommencé. 🔴');

  f('dermato', 'Dermatologie',
    ['Mélanome : règle ABCDE (asymétrie, bords, couleur, diamètre > 6 mm, évolution).', 'Carcinome basocellulaire : cancer de la peau le plus fréquent, rarement métastatique.', 'Psoriasis : plaques rouges squameuses (coudes, genoux, cuir chevelu), non contagieux.', 'Eczéma atopique : émollients tous les jours, dermocorticoïdes en poussée.', 'Urgences : œdème de Quincke avec gêne respiratoire (adrénaline), purpura fébrile qui s’étend (antibiotique immédiat).'],
    'Un enfant de 4 ans a de la fièvre depuis quelques heures et une tache violacée qui ne s’efface pas à la pression d’un verre. Que faire ?',
    ['Une tache qui ne s’efface pas à la vitropression est un purpura.', 'Purpura et fièvre font craindre un purpura fulminans (méningocoque).', 'Appeler le 15 et injecter un antibiotique (ceftriaxone) le plus vite possible.', 'Ne pas attendre les résultats d’examens pour traiter.'],
    ['Décrire la lésion élémentaire (tache, papule, vésicule, bulle, croûte, squame).', 'Préciser la topographie et l’évolution dans le temps.', 'Chercher les signes de gravité avant le diagnostic fin.'],
    ['Confondre érythème (s’efface à la pression) et purpura (ne s’efface pas).', 'Penser que l’eczéma est contagieux.', 'Oublier de traiter tout l’entourage dans la gale.'],
    'Plumo a voulu tester sa crème solaire en se mettant au four. Mauvais protocole : le four n’émet pas d’UVB. 🧴');

  f('orl-ophtalmo', 'ORL et ophtalmologie',
    ['Angine : test rapide du streptocoque avant tout antibiotique ; otite moyenne aiguë : amoxicilline si un antibiotique est indiqué.', 'Épistaxis : compression des narines 10 minutes, tête penchée en avant.', 'Paralysie faciale : périphérique = front touché ; centrale = front épargné, penser à l’AVC.', 'Œil rouge douloureux avec baisse de vision : urgence (glaucome aigu, uvéite, kératite).', 'Glaucome chronique silencieux (dépistage après 40 ans), cataracte (chirurgie), DMLA (grille d’Amsler), décollement de rétine (urgence).'],
    'Un homme de 65 ans a brutalement l’œil droit rouge, très douloureux, avec une vue floue et des nausées. Hypothèse et conduite ?',
    ['Œil rouge, douloureux, avec baisse de vision : on élimine d’abord une urgence.', 'Les nausées et la pupille semi-dilatée évoquent un glaucome aigu par fermeture de l’angle.', 'Avis ophtalmologique en urgence pour faire baisser la pression de l’œil.', 'L’autre œil sera aussi traité en prévention.'],
    ['Devant un œil rouge : douleur ? baisse de vision ? Si oui, urgence.', 'Devant une surdité : Rinne et Weber pour distinguer transmission et perception.', 'Penser au cancer devant un symptôme ORL qui dure plus de 3 semaines chez un fumeur.'],
    ['Pencher la tête en arrière pour un saignement de nez.', 'Donner un antibiotique pour une angine virale.', 'Prendre une baisse de vision brutale pour de la simple fatigue.'],
    'Plumo a voulu lire la grille d’Amsler de loin, sans lunettes. Il a vu un filet de pêche et proposé d’aller à la mer. 🎣');

  f('rhumato-ortho', 'Rhumatologie et orthopédie',
    ['Douleur mécanique (arthrose) : pire à l’effort, calmée au repos ; douleur inflammatoire : réveils nocturnes, raideur matinale longue.', 'Polyarthrite rhumatoïde : mains symétriques, anticorps anti-CCP ; goutte : gros orteil, acide urique.', 'Ostéoporose : T-score ≤ −2,5 ; bisphosphonates, calcium, vitamine D, prévention des chutes.', 'Urgences : syndrome de la queue de cheval, arthrite septique, syndrome des loges, fracture ouverte.', 'Maladie de Horton : corticoïdes sans attendre pour protéger la vue.'],
    'Un homme de 45 ans a une sciatique depuis 10 jours ; ce matin, il ne sent plus son périnée et a du mal à uriner. Que faire ?',
    ['Une sciatique simple guérit souvent en quelques semaines.', 'Mais la perte de sensibilité du périnée et les troubles urinaires signent un syndrome de la queue de cheval.', 'C’est une urgence chirurgicale : IRM en urgence et avis du chirurgien.', 'Plus la décompression est rapide, meilleures sont les chances de récupération.'],
    ['Classer la douleur : mécanique ou inflammatoire.', 'Compter les articulations atteintes et regarder leur répartition.', 'Toujours chercher les signes d’alerte avant de rassurer.'],
    ['Faire une infiltration sur une articulation peut-être infectée.', 'Imposer le repos au lit pour un lumbago banal.', 'Oublier le bilan d’ostéoporose après une fracture du poignet chez une femme âgée.'],
    'Plumo a voulu tester ses réflexes avec un marteau de bricolage. Le rhumatologue a confisqué l’outil. 🔨');

  f('urgences-rea', 'Urgences et réanimation',
    ['Arrêt cardiaque : appeler, masser (100 à 120/min, 5 à 6 cm), défibriller ; 30 compressions pour 2 insufflations.', 'Adrénaline : 1 mg toutes les 3 à 5 minutes dans l’arrêt cardiaque ; 0,5 mg intramusculaire dans l’anaphylaxie de l’adulte.', 'Glasgow de 3 à 15 ; 8 ou moins = coma.', 'Choc : lactates élevés ; choc septique : remplissage, noradrénaline, antibiotiques dans l’heure.', 'Antidotes : N-acétylcystéine (paracétamol), naloxone (opioïdes), flumazénil (benzodiazépines).'],
    'Dans la rue, un homme s’effondre. Il ne répond pas et ne respire pas normalement. Quelle est la suite des gestes ?',
    ['Vérifier que la zone est sûre, puis l’absence de réponse et de respiration normale.', 'Appeler le 15 ou le 112 (haut-parleur) et faire chercher un défibrillateur.', 'Commencer tout de suite le massage cardiaque, 100 à 120 compressions par minute.', 'Poser le défibrillateur dès qu’il arrive et suivre ses consignes, sans interrompre longtemps le massage.'],
    ['Suivre l’ordre ABCDE : traiter chaque menace vitale dès qu’on la trouve.', 'Toujours associer geste immédiat et alerte.', 'Réévaluer après chaque traitement.'],
    ['Perdre du temps à chercher le pouls.', 'Donner à manger ou à boire à une victime inconsciente.', 'Se fier au saturomètre dans une intoxication au monoxyde de carbone.'],
    'Plumo a révisé le massage cardiaque sur un oreiller au rythme de sa chanson préférée. Problème : c’était une berceuse. 🎵');

  f('geriatrie', 'Gériatrie, douleur et soins palliatifs',
    ['Fragilité (critères de Fried) et chutes (Timed Up and Go) : repérer tôt pour prévenir.', 'Confusion aiguë : début brutal, fluctuante, toujours chercher une cause (infection, médicament, déshydratation).', 'Douleur : EVA de 0 à 10 ; Algoplus si la personne ne peut pas communiquer ; paliers de l’OMS.', 'Opioïdes : laxatif dès le début ; surveiller somnolence et respiration.', 'Fin de vie : soins palliatifs, personne de confiance, directives anticipées, loi Claeys-Leonetti (2016).'],
    'Une femme de 86 ans devient brutalement confuse et agitée depuis hier soir. Elle a une démence légère connue. Que faire ?',
    ['Un changement brutal n’est pas l’évolution de la démence : c’est une confusion aiguë.', 'On cherche une cause : infection, rétention d’urine, constipation, déshydratation, nouveau médicament, douleur.', 'On traite la cause et on rassure, en évitant si possible la contention et les sédatifs.', 'On réévalue la cognition une fois l’épisode passé.'],
    ['Évaluer l’autonomie, la nutrition, les chutes, la cognition et les médicaments.', 'Revoir l’ordonnance à chaque consultation (STOPP/START).', 'Associer le patient et ses proches aux décisions.'],
    ['Mettre une confusion brutale sur le compte de l’âge.', 'Prescrire un opioïde sans laxatif.', 'Penser que les soins palliatifs signifient arrêter de soigner.'],
    'Plumo a voulu faire le test « Timed Up and Go » en volant. Le chronomètre n’a rien compris. 🦉');
})();
