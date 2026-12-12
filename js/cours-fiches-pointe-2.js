// Ami des mots — v14.09 : fiches de cours du deuxième lot de médecine et d’infirmier de pointe
// (js/mat-medecine-pointe-2.js, js/mat-infirmier-pointe-2.js). Connaissances générales, jamais un avis médical personnel ni une posologie.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (mid, id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(mid + '/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const m = (...a) => f('medecine-clinique', ...a), i = (...a) => f('infirmier', ...a);

  m('pointe-biologie-cancer', 'Biologie du cancer : épigénétique, métabolisme, génome',
    ['Oncogènes (accélérateurs) et gènes suppresseurs (freins) ; hypothèse des deux coups de Knudson ; p53, gardien du génome.',
     'Épigénétique : méthylation de l’ADN, histones ; hypométhylants (azacitidine) ; mutations IDH et oncométabolite, vorasidénib (INDIGO).',
     'Métabolisme : effet Warburg (Nobel 1931), base de la TEP au FDG ; télomérase (Nobel 2009).',
     'Génome : chromosome de Philadelphie (1960), TCGA, signatures mutationnelles, hématopoïèse clonale, syndrome de Lynch.',
     'Écologie de la tumeur : microenvironnement, cellules souches cancéreuses, « graine et sol » de Paget ; prévention : environ 40 % des cancers liés à des facteurs évitables, CIRC.'],
    'Un enfant a un rétinoblastome dans les deux yeux dès un an. Comment l’expliquer avec Knudson ?',
    ['Le gène RB1 est un suppresseur : il faut perdre ses deux copies.', 'Dans la forme héréditaire, une copie est mutée dès la naissance dans toutes les cellules.', 'Un seul « coup » supplémentaire suffit, d’où des tumeurs précoces et multiples.', 'D’où le conseil génétique et la surveillance de la famille.'],
    ['Classer chaque gène : accélérateur ou frein.', 'Relier chaque mécanisme à un médicament ou un examen.', 'Retenir une découverte et une date par grande idée.'],
    ['Confondre épigénétique et épidémiologie.', 'Croire qu’une marque épigénétique change la séquence de l’ADN.', 'Penser que tous les cancers sont évitables.'],
    'Plumo a voulu tester l’effet Warburg. Il a mangé trois croissants et attendu de briller à la TEP. Il a surtout brillé au petit déjeuner. 🥐');

  m('pointe-cancers-enfant', 'Cancers de l’enfant et de l’adolescent',
    ['Environ 2 500 cas par an en France chez les moins de 18 ans ; survie globale à cinq ans de plus de 80 % dans les pays riches.',
     'Leucémie aiguë lymphoblastique : la plus fréquente, environ 90 % de guérison ; blinatumomab ajouté à la chimiothérapie (AALL1731) ; première CAR-T en 2017.',
     'Tumeurs solides : cerveau, neuroblastome, néphroblastome, rétinoblastome (reflet blanc), ostéosarcome et sarcome d’Ewing ; dordaviprone dans les gliomes H3 K27M (FDA 2025).',
     'Protéger l’avenir : protonthérapie, préservation de la fertilité, suivi à long terme des effets tardifs.',
     'Accompagnement : unités AJA, école à l’hôpital, AJPP pour les parents, SFCE et règlement européen pédiatrique (2007).'],
    'Des parents remarquent un reflet blanc dans la pupille de leur enfant sur une photo. Que faire ?',
    ['Reconnaître une leucocorie.', 'Consulter rapidement un ophtalmologiste.', 'Le diagnostic précoce d’un rétinoblastome permet souvent de sauver l’œil et la vision.', 'Penser au conseil génétique si une forme héréditaire est confirmée.'],
    ['Associer chaque cancer à un âge, un organe et un signe d’appel.', 'Penser aux effets tardifs dès le choix du traitement.', 'Ne jamais oublier la famille et l’école.'],
    ['Croire que les cancers de l’enfant sont les mêmes que ceux de l’adulte.', 'Banaliser une douleur osseuse nocturne persistante.', 'Oublier la préservation de la fertilité.'],
    'Plumo a demandé à rejoindre l’école à l’hôpital. On lui a rappelé qu’il était en pleine forme et qu’il avait déjà la sienne. 🎒');

  m('pointe-coeur-metabolisme', 'Cœur et métabolisme : TAVI, GLP-1, PCSK9, diabète',
    ['Cardiologie interventionnelle : Forssmann (1929), Grüntzig (angioplastie, 1977), stents actifs, TAVI de Cribier (Rouen, 2002).',
     'Rythme : défibrillateur implantable, pacemaker sans sonde, ablation par champ pulsé, montres connectées.',
     'Lipides : statines (Akira Endo), PCSK9 (découverte française, 2003), lipoprotéine(a) à doser au moins une fois.',
     'Métabolisme : analogues du GLP-1 (Lasker 2024), tirzépatide, essai SELECT (environ 20 % d’évènements en moins) ; gliflozines dans l’insuffisance cardiaque ; sacubitril-valsartan.',
     'Diabète de type 1 : boucle fermée, téplizumab, îlots dérivés de cellules souches (2025).'],
    'Pourquoi un médicament de l’obésité peut-il être jugé sur des infarctus et des AVC ?',
    ['Le critère qui compte pour le patient est la survenue d’évènements graves, pas seulement le poids.', 'SELECT a comparé sémaglutide et placebo chez des personnes à risque.', 'Le critère principal regroupait décès cardiovasculaires, infarctus et AVC.', 'La baisse d’environ 20 % a montré un bénéfice au-delà de la balance.'],
    ['Pour chaque innovation : l’inventeur, l’année, le patient qui en bénéficie.', 'Distinguer critère clinique et marqueur (poids, cholestérol).', 'Relier découvertes génétiques et nouveaux médicaments (PCSK9).'],
    ['Confondre TAVI et chirurgie à cœur ouvert.', 'Croire qu’une montre connectée pose un diagnostic seule.', 'Penser que la lipoprotéine(a) se corrige par le régime.'],
    'Plumo a demandé un TAVI pour sa cage. On lui a expliqué que ses barreaux n’étaient pas des valves. 🫀');

  m('pointe-infections', 'Infections de demain et antibiorésistance',
    ['Antibiorésistance : 1,14 million de décès directs en 2021 et plus de 39 millions prévus de 2025 à 2050 sans action (GRAM, The Lancet 2024) ; BHRe, colistine et mcr-1.',
     'Nouveaux antibiotiques : gépotidacine (FDA 2025), halicine et abaucine découvertes par IA, zosurabalpine contre Acinetobacter.',
     'Vaccins et anticorps : paludisme (RTS,S, R21), nirsévimab contre le VRS des nourrissons, variole éradiquée en 1980.',
     'Vecteurs : moustique tigre, moustiques Wolbachia contre la dengue ; approche « Une seule santé ».',
     'Préparation : « maladie X », séquençage des variants, mpox, tuberculose multirésistante en six mois (BPaLM), patient de Berlin, élimination de l’hépatite C.'],
    'Un patient réclame un antibiotique pour un rhume. Que lui expliquer ?',
    ['Le rhume est presque toujours viral.', 'Les antibiotiques n’agissent pas sur les virus.', 'Un antibiotique inutile expose à des effets indésirables et sélectionne des bactéries résistantes.', 'Proposer des conseils de confort et dire quand reconsulter.'],
    ['Distinguer virus et bactéries à chaque question.', 'Retenir les chiffres clés de l’antibiorésistance.', 'Penser humains, animaux et environnement ensemble.'],
    ['Croire qu’un antibiotique soigne la grippe.', 'Penser que la résistance concerne seulement l’hôpital.', 'Oublier la prévention (hygiène, vaccination).'],
    'Plumo a voulu prendre un antibiotique contre son rhume. Le virus a haussé les épaules, et Plumo a éternué. 🤧');

  m('pointe-neurosciences', 'Neurosciences et neurologie de pointe',
    ['Maladies génétiques : Huntington (répétition CAG ; AMT-130, ralentissement d’environ 75 % à trois ans), SLA SOD1 (tofersen), amyotrophie spinale (nusinersen), Dravet (SCN1A).',
     'Parkinson : test d’amplification de l’alpha-synucléine, hypothèse de Braak, greffes de neurones issus de cellules souches (2025).',
     'Interfaces cerveau-machine : curseur piloté par la pensée (2024), parole restaurée dans la SLA (NEJM 2024).',
     'Urgences et immunologie : AVC « time is brain », thrombectomie (2015) ; sclérose en plaques et virus d’Epstein-Barr, ocrélizumab.',
     'Autres avancées : système glymphatique, APOE4, anti-CGRP, stimulation magnétique transcrânienne, eskétamine, neurofilaments.'],
    'Une personne a soudain la bouche déviée et un bras qui ne répond plus. Que faire ?',
    ['Penser AVC devant des signes brutaux (VITE).', 'Appeler immédiatement le 15 en notant l’heure de début.', 'L’imagerie en urgence permet de décider d’une thrombolyse ou d’une thrombectomie.', 'Chaque minute gagnée préserve des neurones.'],
    ['Associer chaque maladie à son gène et à son traitement innovant.', 'Repérer le niveau de preuve : petit essai ou grand essai randomisé ?', 'Retenir les marqueurs biologiques (neurofilaments, alpha-synucléine).'],
    ['Présenter un ralentissement comme une guérison.', 'Attendre devant des signes d’AVC.', 'Croire qu’une interface lit toutes les pensées.'],
    'Plumo a voulu tester une interface cerveau-machine. Il a fixé l’écran très fort en pensant « graines ». Le distributeur n’a rien compris. 🧠');

  m('pointe-imagerie', 'Imagerie et radiothérapie de demain',
    ['Pionniers : Röntgen (rayons X, 1895), Hounsfield et Cormack (scanner, Nobel 1979), Lauterbur et Mansfield (IRM, Nobel 2003), les Curie.',
     'Très haut champ : IRM Iseult à 11,7 teslas (NeuroSpin), premières images du cerveau vivant en 2024 ; IRM fonctionnelle.',
     'Nouveaux appareils : scanner à comptage photonique, TEP corps entier, échographie de poche, IRM-linac.',
     'Radiothérapies : stéréotaxie, protons, ions carbone, curiethérapie, contourage assisté par IA, théranostique.',
     'Sécurité : principe ALARA, questionnaire avant IRM, produits de contraste (allergie, reins), technétium 99m.'],
    'Un enfant doit passer un examen pour une douleur abdominale. Comment appliquer ALARA ?',
    ['Se demander quelle question l’examen doit résoudre.', 'Préférer un examen sans rayons X (échographie, IRM) s’il répond aussi bien.', 'Si un scanner est nécessaire, adapter les réglages à l’enfant.', 'Tracer la dose et éviter de répéter l’examen inutilement.'],
    ['Pour chaque technique : le principe physique, l’intérêt, la limite.', 'Associer imagerie et traitement (théranostique, IRM-linac).', 'Penser sécurité avant tout examen.'],
    ['Croire que l’IRM utilise des rayons X.', 'Oublier les implants métalliques avant une IRM.', 'Penser que l’IA décide seule du traitement.'],
    'Plumo a voulu passer l’IRM Iseult. On lui a fait remarquer qu’une citrouille l’avait précédé. Il a trouvé ça vexant mais historique. 🎃');

  i('inf-pointe-rea-urgences', 'Réanimation et urgences : sepsis, arrêt cardiaque, triage',
    ['Sepsis-3 : défaillance d’organe due à une réponse déréglée à l’infection ; qSOFA et NEWS2 pour repérer ; paquet de la première heure.',
     'Réanimation : décubitus ventral (PROSEVA, 2013), RASS, CAM-ICU, paquet ABCDEF, journal de bord, syndrome post-réanimation.',
     'Arrêt cardiaque : chaîne de survie, 100 à 120 compressions par minute, DAE utilisable par tous, capnographie, prévention de la fièvre.',
     'Urgences : IOA et échelle FRENCH, plan blanc et ORSAN, IPA mention urgences (2021).',
     'Sécurité : contrôle ultime prétransfusionnel, simulation in situ.'],
    'Un patient fébrile respire à 24 par minute, est confus et a une tension systolique à 95. Que fait l’infirmier ?',
    ['Reconnaître un qSOFA à 3 sur 3 : risque de sepsis grave.', 'Alerter immédiatement le médecin avec une transmission SBAR.', 'Préparer les prélèvements (hémocultures, lactates) et la voie veineuse.', 'Administrer les traitements prescrits sans délai et tracer chaque heure.'],
    ['Repérer, alerter, agir, réévaluer.', 'Utiliser les échelles validées.', 'Penser aussi au patient après la réanimation.'],
    ['Attendre la fin du tour pour signaler une aggravation.', 'Débuter les antibiotiques avant les hémocultures sans raison.', 'Interrompre trop souvent le massage cardiaque.'],
    'Plumo s’est porté volontaire pour le décubitus ventral. Il a dormi sur le ventre pendant toute la formation. Technique validée, attention moins. 😴');

  i('inf-pointe-pediatrie-psy', 'Pédiatrie, néonatologie et santé mentale',
    ['Néonatologie : méthode kangourou, soins de développement (NIDCAP), soins centrés sur la famille.',
     'Douleur de l’enfant : EVENDOL, solution sucrée et succion, MEOPA, vérité adaptée à l’âge.',
     'Prévention : couchage sur le dos, 1 000 premiers jours, vaccination, puéricultrice, nirsévimab.',
     'Psychiatrie : loi du 22 janvier 2022 sur l’isolement et la contention, CMP, électroconvulsivothérapie, IPA psychiatrie.',
     'Rétablissement : PSSM, médiateurs de santé pairs, entretien motivationnel, 3114 pour la prévention du suicide.'],
    'Un enfant de 5 ans arrive aux urgences avec une fracture. Comment évaluer et soulager sa douleur ?',
    ['Évaluer avec EVENDOL et noter le score.', 'Installer confortablement, immobiliser, rassurer avec les parents présents.', 'Administrer l’antalgie prescrite ou prévue par protocole, et le MEOPA pour les gestes.', 'Réévaluer la douleur après le traitement et tracer.'],
    ['Adapter les mots et les outils à l’âge.', 'Associer les parents à chaque étape.', 'En psychiatrie, chercher toujours l’alternative la moins contraignante.'],
    ['Promettre qu’un soin ne fera pas mal.', 'Oublier la douleur du nouveau-né.', 'Considérer l’isolement comme une mesure banale.'],
    'Plumo a testé la méthode kangourou. Il a sauté partout dans le service. Ce n’était pas tout à fait ça, mais il était très motivé. 🦘');
})();
