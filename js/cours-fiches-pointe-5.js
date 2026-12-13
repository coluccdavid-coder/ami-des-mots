// Ami des mots — v14.12 : fiches de cours du cinquième lot de médecine et d’infirmier de pointe
// (js/mat-medecine-pointe-5.js, js/mat-infirmier-pointe-5.js). Connaissances générales, jamais un avis médical personnel ni une posologie.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (mid, id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(mid + '/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const m = (...a) => f('medecine-clinique', ...a), i = (...a) => f('infirmier', ...a);

  m('pointe-ophtalmologie', 'Ophtalmologie de pointe',
    ['DMLA : anti-VEGF dans la forme humide, inhibiteurs du complément (États-Unis, 2023), implant rétinien PRIMA (NEJM, 2025).',
     'Thérapie génique et optogénétique : voretigène néparvovec (2017), lunettes optogénétiques dans la rétinite pigmentaire (2021).',
     'Maladies fréquentes : glaucome (dépistage après 40 ans), cataracte (chirurgie la plus pratiquée), rétinopathie diabétique, kératocône.',
     'Enfant : épidémie de myopie (temps dehors, atropine faiblement dosée), amblyopie et strabisme à dépister tôt.',
     'Technologies : OCT, laser femtoseconde (Nobel de physique 2018 pour la technique sous-jacente), IA et oculomique, protonthérapie oculaire.'],
    'Une personne de 75 ans voit soudain les lignes droites déformées d’un œil. Que faire ?',
    ['Penser à une DMLA humide (métamorphopsies).', 'Consulter rapidement un ophtalmologiste.', 'Un OCT confirme le diagnostic.', 'Des injections d’anti-VEGF débutées vite préservent la vision.'],
    ['Associer chaque maladie à son examen et à son traitement.', 'Repérer les urgences ophtalmologiques.', 'Penser au dépistage chez le diabétique et l’enfant.'],
    ['Attendre devant une baisse brutale de vision.', 'Croire que le glaucome fait toujours mal.', 'Négliger un strabisme chez un petit enfant.'],
    'Plumo a demandé un implant rétinien pour voir dans le noir. On lui a rappelé que, pour ça, il était déjà le champion. 🦉');

  m('pointe-orl-audition', 'ORL et audition',
    ['Thérapie génique de la surdité OTOF : The Lancet (janvier 2024), cinq enfants sur six entendent ; essais confirmés (NEJM, 2025).',
     'Implant cochléaire : Djourno et Eyriès (Paris, 1957) ; dépistage néonatal de la surdité.',
     'Audition et cerveau : perte auditive, facteur de risque de démence ; appareillage « 100 % santé » ; bruit et cellules ciliées qui ne repoussent pas.',
     'Cancers : HPV et oropharynx, chirurgie robotique transorale, préservation du larynx.',
     'Autres : vertige positionnel (manœuvre de Semont), surdité brusque (urgence), anosmie, apnées et stimulation du nerf hypoglosse, chirurgie endonasale.'],
    'Un homme de 50 ans se réveille avec une oreille qui n’entend presque plus. Que faire ?',
    ['Penser à une surdité brusque.', 'Consulter en urgence un ORL.', 'Faire un audiogramme pour confirmer.', 'Un traitement débuté tôt améliore les chances de récupération.'],
    ['Associer chaque innovation à son mécanisme (son, nerf, gène).', 'Repérer les urgences ORL.', 'Penser au lien entre audition, isolement et cognition.'],
    ['Croire qu’une perte auditive est toujours normale avec l’âge.', 'Écouter de la musique très fort sans protection.', 'Banaliser une surdité brutale.'],
    'Plumo a monté le son du concert de la forêt au maximum. L’ORL lui a conseillé des bouchons, même pour les chants d’oiseaux. 🎶');

  m('pointe-psychiatrie', 'Psychiatrie de pointe',
    ['Histoire : chlorpromazine (Delay et Deniker, 1952), lithium (Cade, 1949), psychiatrie de secteur (1960).',
     'Nouveautés : Cobenfy (FDA 2024), premier antipsychotique muscarinique ; clozapine dans les formes résistantes ; stimulation cérébrale profonde des TOC sévères.',
     'Psychothérapies : TCC, EMDR, psychoéducation, pair-aidance ; « Mon soutien psy » (2022).',
     'Neurodéveloppement : TDAH de l’adulte, trouble du spectre de l’autisme, repérage précoce.',
     'Santé globale : intervention précoce dans les psychoses, inflammation et dépression, sommeil, santé physique (espérance de vie réduite), santé mentale des jeunes, lutte contre la stigmatisation.'],
    'Un étudiant de 20 ans s’isole, dort mal et entend des voix depuis quelques semaines. Quelle démarche ?',
    ['Prendre ces signes au sérieux sans dramatiser.', 'Orienter rapidement vers une équipe d’intervention précoce ou un psychiatre.', 'Associer l’entourage avec l’accord du jeune.', 'Un traitement précoce et un accompagnement global améliorent le pronostic.'],
    ['Associer chaque traitement à son mécanisme et à son indication.', 'Penser psychothérapie, médicament et accompagnement social ensemble.', 'Surveiller aussi la santé physique.'],
    ['Croire que les troubles psychiques sont un manque de volonté.', 'Oublier la santé physique.', 'Retarder la prise en charge d’un premier épisode.'],
    'Plumo a voulu faire une thérapie comportementale pour arrêter de hululer la nuit. Le thérapeute lui a rappelé que c’était son métier. 🦉');

  m('pointe-endocrinologie', 'Endocrinologie : hormones, thyroïde, diabète',
    ['Diabète : insuline (Banting et Best, 1921), insuline hebdomadaire (Europe, 2024), capteurs en continu, glucagon nasal, diabète MODY, diabète gestationnel.',
     'Obésité : maladie chronique, formes génétiques (setmélanotide), nouvelle définition préclinique ou clinique (Lancet, 2025).',
     'Thyroïde : lévothyroxine et TSH, Tchernobyl et iode stable, surdiagnostic des petits cancers, orbitopathie (téprotumumab).',
     'Surrénales et hypophyse : insuffisance surrénale (carte d’urgence), Cushing, phéochromocytome, acromégalie, chirurgie endonasale.',
     'Calcium : hyperparathyroïdie primaire ; perturbateurs endocriniens et grossesse.'],
    'Un patient sous corticoïdes au long cours veut les arrêter brutalement. Que lui expliquer ?',
    ['Les corticoïdes freinent la production naturelle de cortisol.', 'Un arrêt brutal expose à une insuffisance surrénale.', 'La baisse doit être progressive et encadrée par le médecin.', 'En cas de malaise ou d’infection pendant cette période, il faut consulter.'],
    ['Pour chaque glande : hormone, excès, déficit.', 'Relier signes cliniques et dosages.', 'Penser aux urgences endocriniennes.'],
    ['Arrêter brutalement des corticoïdes.', 'Croire que tout nodule thyroïdien est un cancer.', 'Confondre hypo- et hyperglycémie.'],
    'Plumo a voulu doser ses hormones de la bonne humeur. Le laboratoire lui a répondu : « résultat : très au-dessus de la moyenne ». 😄');

  m('pointe-chirurgie', 'Chirurgie de pointe et grandes premières',
    ['Fondations : anesthésie à l’éther (Morton, 1846), prothèse de hanche (Charnley), valves cardiaques (Carpentier).',
     'Mini-invasif : cœlioscopie (Mouret, Lyon, 1987), arthroscopie, endoprothèses aortiques, chirurgie robotisée.',
     'Grandes premières : greffe de main (Lyon, 1998), chirurgie fœtale du spina bifida (MOMS, 2011), chirurgie éveillée (Duffau).',
     'Organisation : RAAC, ambulatoire, antibioprophylaxie, ganglion sentinelle, réalité augmentée (IRCAD).',
     'Urgence : damage control surgery ; éthique : « primum non nocere ».'],
    'Une patiente doit être opérée d’une colectomie. Quelles mesures de RAAC proposer ?',
    ['Informer et préparer la patiente avant l’opération (nutrition, arrêt du tabac).', 'Limiter le jeûne et les sondes, privilégier une anesthésie adaptée.', 'Lever et réalimenter tôt après l’opération.', 'Contrôler la douleur avec moins de morphiniques et préparer la sortie.'],
    ['Associer chaque technique à son inventeur et à son bénéfice.', 'Penser au patient avant, pendant et après.', 'Peser bénéfices et risques.'],
    ['Croire que le robot opère seul.', 'Prolonger l’antibioprophylaxie sans raison.', 'Garder le patient alité trop longtemps.'],
    'Plumo a demandé une chirurgie ambulatoire. Il voulait repartir en volant le soir même. L’équipe a préféré qu’il rentre en marchant. 🚶');

  m('pointe-urgences', 'Médecine d’urgence et de catastrophe',
    ['Organisation française : SAMU (Lareng, Toulouse, 1968), régulation médicale au 15, SMUR, service d’accès aux soins.',
     'Arrêt cardiaque et chaîne de survie : gestes qui sauvent, drones porteurs de défibrillateurs, ECPR.',
     'Traumatologie : golden hour, trauma centers, scanner corps entier, compression et garrot, damage control.',
     'Environnement : monoxyde de carbone, hypothermie, noyade, plan grand froid.',
     'Catastrophes : triage, plan blanc, ORSAN, ORSEC, médecine humanitaire (MSF, Nobel de la paix 1999) ; outils : lactates, échographie, télémédecine.'],
    'Toute une famille se plaint de maux de tête et de nausées un soir d’hiver. Que suspecter ?',
    ['Penser à une intoxication au monoxyde de carbone.', 'Faire sortir tout le monde et aérer, appeler le 15 ou le 18.', 'Mesurer le CO et administrer de l’oxygène.', 'Faire vérifier l’appareil de chauffage avant de revenir.'],
    ['Alerter tôt et structurer la réponse.', 'Prioriser selon la gravité.', 'Former le public aux gestes qui sauvent.'],
    ['Attendre que les symptômes passent.', 'Frictionner une victime en hypothermie sévère.', 'Oublier de noter l’heure de pose d’un garrot.'],
    'Plumo s’est porté volontaire pour livrer les défibrillateurs par les airs. Le drone a été plus rapide, mais Plumo a été plus élégant. 🚁');

  i('inf-pointe-bloc-anesthesie', 'Bloc opératoire et anesthésie',
    ['Avant : consultation préanesthésique obligatoire, score ASA, jeûne raisonné, préparation cutanée.',
     'Pendant : installation, prévention de l’hypothermie, comptage des compresses, plaque du bistouri électrique, tenue et circulation.',
     'Après : SSPI, score d’Aldrete, douleur, NVPO (score d’Apfel), prévention thromboembolique, appel du lendemain en ambulatoire.',
     'Complications : allergies (curares, antibiotiques, latex), hyperthermie maligne (dantrolène).',
     'Métiers : IADE (anesthésie) et IBODE (actes exclusifs depuis 2015), travail en équipe.'],
    'En SSPI, un patient opéré il y a une heure a une douleur cotée à 7 sur 10 et des nausées. Que fait l’infirmier ?',
    ['Évaluer la douleur et les autres paramètres (tension, fréquence, saturation, pansement).', 'Appliquer le protocole antalgique et antiémétique prescrit.', 'Réévaluer après le traitement et tracer.', 'Alerter l’anesthésiste si la douleur ou les nausées persistent.'],
    ['Suivre le parcours avant, pendant, après.', 'Utiliser les scores validés.', 'Communiquer avec l’équipe à chaque étape.'],
    ['Oublier la plaque du bistouri.', 'Négliger la prévention de l’hypothermie.', 'Laisser sortir un patient de SSPI sans score suffisant.'],
    'Plumo a voulu assister au comptage des compresses. Il en a trouvé une de trop : c’était une de ses plumes. 🪶');

  i('inf-pointe-ethique-droits', 'Éthique et droits des patients',
    ['Loi du 4 mars 2002 : information, consentement libre et éclairé, accès au dossier, personne de confiance, ONIAM.',
     'Principes : autonomie, bienfaisance, non-malfaisance, justice (Beauchamp et Childress).',
     'Secret professionnel et ses dérogations encadrées ; refus de soins du patient respecté et tracé.',
     'Populations particulières : mineurs, majeurs protégés (tutelle, curatelle) ; non-discrimination ; clause de conscience.',
     'Institutions et pratiques : charte de la personne hospitalisée, commission des usagers, comités d’éthique, décision partagée, annonce d’un dommage associé aux soins.'],
    'Une patiente âgée refuse une prise de sang prescrite. Quelle attitude ?',
    ['Comprendre les raisons de son refus et lui réexpliquer l’intérêt de l’examen.', 'Respecter sa décision si elle est capable de décider.', 'Informer le médecin et tracer le refus et l’information donnée.', 'Proposer de reparler plus tard ou avec une personne de confiance si elle le souhaite.'],
    ['Partir des principes éthiques pour analyser une situation.', 'Toujours informer et tracer.', 'Discuter en équipe des situations difficiles.'],
    ['Forcer un soin chez un patient capable qui refuse.', 'Partager une information sans nécessité de soin.', 'Confondre personne de confiance et personne à prévenir.'],
    'Plumo a voulu appliquer la décision partagée avec son poisson rouge. Le poisson n’a pas répondu, mais il a semblé d’accord. 🐟');
})();
