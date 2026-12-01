// Ami des mots — v10.77 : fiches de cours du niveau INFIRMIER, DIPLÔME D'ÉTAT ET PRATIQUE, une par chapitre.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('infirmier/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('calculs-avances', 'Calculs avancés',
    ['Une solution à X % contient X g pour 100 mL (G5 % = 50 g/L ; NaCl 0,9 % = 9 g/L).', '1 g = 1 000 mg = 1 000 000 µg ; on n’écrit jamais « ,5 » mais « 0,5 ».', 'Volume à prélever = dose voulue / concentration.', 'Pousse-seringue : débit (mL/h) = dose horaire (mg/h) / concentration (mg/mL).'],
    'Prescription : 3 mg/h. Seringue : 60 mg dans 60 mL. Quel débit régler ?',
    ['Concentration : 60 mg / 60 mL = 1 mg/mL.', 'Débit = 3 mg/h / 1 mg/mL = 3 mL/h.', 'Durée de la seringue : 60 mL / 3 mL/h = 20 heures ; double contrôle si médicament à risque.'],
    ['Écrire les unités à chaque ligne.', 'Estimer l’ordre de grandeur avant le calcul exact.', 'Faire contrôler les calculs des médicaments à risque.'],
    ['Confondre mg et µg.', 'Calculer un pourcentage pour 1 litre au lieu de 100 mL.', 'Arrondir trop tôt.'],
    'Plumo a voulu calculer un débit en comptant les moutons. Il s’est endormi avant la fin de la seringue. 🐑');

  f('perioperatoire', 'Périopératoire et douleur',
    ['Avant : jeûne, préparation cutanée, vérification de l’identité et des allergies, check-list.', 'Au réveil : surveillance en SSPI (constantes, douleur, nausées, saignement).', 'Après : lever précoce, prévention des thromboses, surveillance des urines et du pansement.', 'Douleur : échelle numérique ou EVA, antalgiques par paliers, réévaluation systématique.'],
    'Un patient opéré il y a 2 heures cote sa douleur à 8/10. Que faire ?',
    ['Vérifier les antalgiques prescrits et les donner selon la prescription.', 'Installer confortablement et rechercher une cause anormale (pansement, saignement).', 'Réévaluer 30 à 60 minutes après et prévenir le médecin si la douleur reste élevée.'],
    ['Évaluer, traiter, réévaluer, tracer.', 'Surveiller les signes d’hémorragie et d’infection.', 'Transmettre de façon structurée.'],
    ['Oublier la réévaluation.', 'Laisser un patient opéré immobile sans raison.', 'Négliger les effets indésirables de la morphine.'],
    'Plumo a voulu réveiller un patient d’anesthésie avec un réveil-matin. La salle de réveil a ses propres méthodes. ⏰');

  f('personne-agee', 'Soins à la personne âgée',
    ['Escarres : échelle de Braden, changements de position, matelas adapté, nutrition.', 'Chutes : aménagement, activité physique, revue des médicaments.', 'Déshydratation et dénutrition fréquentes : proposer à boire, peser régulièrement.', 'Confusion aiguë : jamais normale, toujours chercher une cause.'],
    'Une résidente de 88 ans devient confuse depuis ce matin. Que rechercher ?',
    ['Une confusion brutale est un signe d’alerte, pas un effet de l’âge.', 'Rechercher fièvre, déshydratation, rétention urinaire, douleur, nouveau médicament.', 'Prendre les constantes, alerter le médecin et tracer.'],
    ['Évaluer l’autonomie et la fragilité.', 'Adapter la communication et respecter les choix.', 'Travailler en équipe pluridisciplinaire.'],
    ['Attribuer tout symptôme à l’âge.', 'Faire à la place de la personne quand elle peut agir.', 'Oublier la douleur chez une personne qui ne communique plus.'],
    'Plumo a voulu prévenir les chutes en collant des coussins partout. Retirer les tapis glissants marche mieux. 🛋️');

  f('enfant', 'Soins à l’enfant',
    ['Doses calculées selon le poids ; on pèse toujours l’enfant.', 'Douleur : échelles adaptées à l’âge (visages, observation), crème anesthésiante, distraction.', 'Signes d’alerte : détresse respiratoire, déshydratation, fièvre avant 3 mois.', 'Protection : information préoccupante, 119 ; ne jamais secouer un bébé.'],
    'Un enfant de 12 kg doit recevoir 15 mg/kg de paracétamol. Le sirop contient 24 mg/mL. Quel volume ?',
    ['Dose : 12 × 15 = 180 mg.', 'Volume : 180 / 24 = 7,5 mL.', 'Utiliser la pipette doseuse fournie et faire vérifier.'],
    ['Associer les parents aux soins.', 'Expliquer avec des mots adaptés à l’âge.', 'Toujours vérifier dose, poids et concentration.'],
    ['Utiliser une dose adulte.', 'Mentir à l’enfant sur la douleur.', 'Négliger le tirage respiratoire chez le nourrisson.'],
    'Plumo a voulu distraire un enfant pendant une piqûre en chantant très faux. Ça a marché, mais surtout pour faire rire l’enfant. 🎤');

  f('soins-palliatifs', 'Soins palliatifs et fin de vie',
    ['Objectif : soulager la douleur et les symptômes, préserver la qualité de vie.', 'Droits : personne de confiance, directives anticipées, refus de l’obstination déraisonnable.', 'Loi Claeys-Leonetti (2016) : sédation profonde et continue dans des situations précises, après procédure collégiale.', 'Accompagner les proches et soutenir les soignants.'],
    'Un patient en fin de vie est très essoufflé et angoissé. Quelles actions infirmières ?',
    ['Installer en position demi-assise, aérer la pièce, rester présent.', 'Évaluer les symptômes et appliquer les traitements prescrits.', 'Prévenir le médecin, informer les proches et tracer.'],
    ['Évaluer régulièrement le confort.', 'Respecter les volontés du patient.', 'Décider en équipe pour les situations complexes.'],
    ['Confondre soins palliatifs et arrêt des soins.', 'Confondre personne de confiance et personne à prévenir.', 'Oublier les soins de bouche.'],
    'Plumo a voulu apporter du confort avec une fanfare complète. Une présence calme et attentive suffit souvent. 🎺');

  f('metier-2026', 'Le métier infirmier en 2026',
    ['Nouveau référentiel : décret n° 2026-130 et arrêté du 20 février 2026, pour les étudiants entrés à partir de septembre 2026.', 'Formation de 3 ans, renforcement du raisonnement clinique et de l’universitarisation.', 'Rôle propre et rôle prescrit ; prescription infirmière pour certains produits.', 'Évolutions : IADE, IBODE, puéricultrice, IPA, cadre de santé ; inscription à l’Ordre.'],
    'Une étudiante entrée en IFSI en septembre 2025 relève-t-elle du nouveau référentiel ?',
    ['Le nouveau référentiel s’applique aux étudiants entrés à partir de septembre 2026.', 'Les étudiants entrés avant restent sous l’arrêté du 31 juillet 2009.', 'Elle suit donc le référentiel de 2009 jusqu’à son diplôme.'],
    ['Vérifier toujours la date d’entrée en formation.', 'Distinguer rôle propre et rôle prescrit.', 'Suivre l’actualité des textes (actes autorisés, prescription).'],
    ['Croire que la formation dure maintenant 4 ans.', 'Penser que l’inscription à l’Ordre est facultative.', 'Confondre IPA et médecin.'],
    'Plumo a voulu valider son diplôme d’infirmier en un week-end. Le référentiel prévoit un peu plus que deux jours. 📅');
})();
