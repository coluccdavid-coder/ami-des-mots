// Ami des mots — v14.11 : fiches de cours du quatrième lot de médecine et d’infirmier de pointe
// (js/mat-medecine-pointe-4.js, js/mat-infirmier-pointe-4.js). Connaissances générales, jamais un avis médical personnel ni une posologie.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (mid, id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(mid + '/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const m = (...a) => f('medecine-clinique', ...a), i = (...a) => f('infirmier', ...a);

  m('pointe-pneumologie', 'Pneumologie de pointe',
    ['Dépistage : scanner faible dose chez les fumeurs (NELSON, NLST), programme pilote en France ; radon, deuxième cause de cancer du poumon.',
     'Biothérapies : asthme sévère (anti-IL-5, anti-IL-4/13, anti-IgE, anti-TSLP), dupilumab dans certaines BPCO (2024), FeNO.',
     'Maladies chroniques : BPCO (tabac, spirométrie, réhabilitation respiratoire, valves endobronchiques), fibrose pulmonaire (antifibrosants), apnées du sommeil.',
     'Innovations : sotatercept dans l’hypertension artérielle pulmonaire (FDA 2024), EBUS, poumons réhabilités ex vivo, thérapies ciblées (EGFR).',
     'Histoire et prévention : Laennec (1816), BCG de Calmette et Guérin (1921), vaccins VRS des personnes âgées, vape comme outil de réduction des risques.'],
    'Un fumeur de 60 ans s’essouffle depuis deux ans en montant les escaliers. Quelle démarche ?',
    ['Penser à une BPCO.', 'Faire une spirométrie pour confirmer l’obstruction.', 'Proposer et accompagner l’arrêt du tabac, vacciner, adapter les bronchodilatateurs.', 'Orienter vers une réhabilitation respiratoire et discuter un dépistage du cancer du poumon.'],
    ['Associer chaque maladie à son examen clé.', 'Relier biomarqueurs et biothérapies.', 'Toujours penser au tabac et à l’environnement.'],
    ['Croire que l’essoufflement est normal avec l’âge.', 'Oublier la spirométrie.', 'Penser que la vape est sans aucun risque.'],
    'Plumo a passé une spirométrie. Il a soufflé si fort que la feuille s’est envolée. Les pneumologues ont noté : souffle excellent, rangement à revoir. 🌬️');

  m('pointe-gastro-hepato', 'Gastro-entérologie et hépatologie de pointe',
    ['Microbiote : transplantation de microbiote fécal (Clostridioides difficile), axe intestin-cerveau, intestin irritable (FODMAP, hypnose).',
     'MICI : maladie de Crohn et rectocolite, anti-TNF, anti-intégrines, anti-IL-23, inhibiteurs de JAK.',
     'Foie : hépatite delta (bulévirtide), MASLD et cancer du foie, élastographie et FIB-4, immunothérapie du carcinome hépatocellulaire (IMbrave150).',
     'Cancers : hausse des cancers colorectaux avant 50 ans, coloscopie préventive assistée par IA, œsophage de Barrett, pancréas et inhibiteurs de RAS, Helicobacter pylori.',
     'Endoscopie et chirurgie : CPRE, écho-endoscopie, vidéocapsule, chirurgie bariatrique.'],
    'Un jeune adulte a des diarrhées et des douleurs abdominales depuis trois mois, avec un amaigrissement. Quelle démarche ?',
    ['Les signes d’alarme (amaigrissement, durée) imposent un bilan.', 'Doser la calprotectine fécale et rechercher une maladie cœliaque.', 'Proposer une endoscopie pour rechercher une MICI.', 'Ne pas conclure trop vite à un intestin irritable.'],
    ['Distinguer trouble fonctionnel et maladie organique.', 'Associer chaque cible à sa biothérapie.', 'Penser prévention : vaccination, dépistage, alcool, poids.'],
    ['Banaliser du sang dans les selles chez un jeune.', 'Croire que l’ulcère est dû au stress seul.', 'Oublier le dépistage du cancer du foie en cas de cirrhose.'],
    'Plumo a voulu une vidéocapsule. Il espérait un film d’action. Il a eu un documentaire très détaillé sur son intestin. 🎥');

  m('pointe-immuno-dermato', 'Immunologie, auto-immunité et dermatologie',
    ['CAR-T dans les maladies auto-immunes : Erlangen (Schett), 15 patients (lupus, myosite, sclérodermie), rémissions sans immunosuppresseurs (NEJM 2024).',
     'Biothérapies : dupilumab (eczéma), anti-IL-17 et anti-IL-23 (psoriasis), omalizumab (urticaire), anti-FcRn (myasthénie), inhibiteurs du complément, inhibiteurs de JAK.',
     'Rhumatologie : polyarthrite rhumatoïde, « treat to target », vascularites à ANCA (rituximab, avacopan).',
     'Peau et cancer : immunothérapie du mélanome, traitement néoadjuvant (NADINA), carcinome de Merkel et polyomavirus, dermatoscopie, ABCDE, protection solaire.',
     'Autres : vitiligo (ruxolitinib crème), hidradénite suppurée, immunosénescence.'],
    'Une femme de 30 ans a un lupus sévère résistant à tous les traitements. Quelles pistes la recherche explore-t-elle ?',
    ['Comprendre que les lymphocytes B fabriquent les auto-anticorps.', 'Les biothérapies anti-B ou anti-interféron ont déjà été essayées.', 'Les CAR-T anti-CD19 ou les bispécifiques anti-B visent une « remise à zéro » immunitaire.', 'Ces traitements se font dans des essais, en centre expert, avec une surveillance étroite.'],
    ['Pour chaque maladie : la cellule ou la cytokine en cause et le médicament qui la cible.', 'Viser la rémission, pas seulement le soulagement.', 'Penser aux risques infectieux des immunosuppresseurs.'],
    ['Croire que les CAR-T ne servent qu’en cancérologie.', 'Confondre arthrose et polyarthrite.', 'Négliger un grain de beauté qui change.'],
    'Plumo a demandé une biothérapie pour ses plumes ébouriffées. Le dermatologue lui a conseillé un simple peigne. 🪮');

  m('pointe-maladies-rares', 'Maladies rares et génétique',
    ['Plus de 7 000 maladies rares, environ 3 millions de personnes en France ; errance diagnostique ; centres de référence et 23 filières.',
     'Nouveaux traitements : lonafarnib (progéria), vutrisiran et tafamidis (amylose à transthyrétine), microdystrophine (Duchenne), enzymothérapies (Gaucher, Fabry, Pompe), modulateurs de CFTR.',
     'Médecine sur mesure : milasen (2018), édition de base du bébé KJ (2025), essais panier.',
     'Génétique : transmissions dominante, récessive, liée à l’X ; maladies à répétitions (X fragile, Huntington) ; diagnostic préimplantatoire.',
     'Dépistage et société : séquençage néonatal (Generation Study), amyotrophie spinale, phénylcétonurie et test de Guthrie ; AFM-Téléthon ; coût des médicaments orphelins.'],
    'Deux parents en bonne santé ont un enfant atteint d’une maladie récessive. Quel est le risque pour une nouvelle grossesse ?',
    ['Chaque parent est porteur sain d’une copie mutée.', 'Chaque enfant a 1 chance sur 4 d’être malade, 2 sur 4 d’être porteur sain, 1 sur 4 d’être indemne.', 'Ce risque est le même à chaque grossesse.', 'Une consultation de génétique présente les options possibles.'],
    ['Identifier le mode de transmission avant tout calcul.', 'Associer chaque maladie à son mécanisme et à son traitement.', 'Penser aux associations et aux filières.'],
    ['Croire que les maladies rares sont toutes incurables.', 'Confondre porteur sain et malade.', 'Oublier l’impact familial d’un diagnostic génétique.'],
    'Plumo a demandé quelle maladie rare il avait. Le généticien a répondu : « une curiosité très fréquente chez les hiboux ». 🦉');

  m('pointe-nephrologie', 'Néphrologie et urologie de pointe',
    ['Histoire : rein artificiel de Kolff (1943), shunt de Scribner (1960), greffe de rein (1954).',
     'Maladie rénale chronique : environ un adulte sur dix, dépistage (créatinine, albuminurie), CKD-EPI 2021 sans critère ethnique, néphroprotection (bloqueurs du SRA, gliflozines, finérénone).',
     'Maladies spécifiques : polykystose (tolvaptan), néphropathie à IgA (maladie de Berger), APOL1, cystinose, SHU de l’enfant.',
     'Urgences : insuffisance rénale aiguë, hyperkaliémie, anti-inflammatoires à éviter.',
     'Urologie : lithotritie et laser, prostatectomie robotisée et surveillance active, immunothérapie du cancer du rein ; dialyse péritonéale et greffe préemptive.'],
    'Un patient diabétique et hypertendu a une albuminurie élevée et une fonction rénale qui baisse. Que proposer ?',
    ['Confirmer la maladie rénale chronique et son stade.', 'Contrôler la tension et le diabète.', 'Proposer au médecin les traitements néphroprotecteurs (bloqueur du SRA, gliflozine, éventuellement finérénone).', 'Éviter les toxiques rénaux et suivre régulièrement.'],
    ['Toujours adapter les médicaments à la fonction rénale.', 'Penser au rein chez tout diabétique ou hypertendu.', 'Préparer tôt le patient aux options (dialyse, greffe).'],
    ['Croire qu’une créatinine normale exclut toute maladie rénale.', 'Donner des anti-inflammatoires sans précaution.', 'Oublier la greffe préemptive.'],
    'Plumo a voulu boire beaucoup d’eau pour ses reins. Il a vidé la piscine du quartier. On lui a expliqué que « suffisamment » n’était pas « tout ». 💧');

  m('pointe-sante-environnement', 'Santé environnementale et climat',
    ['Chaleur : canicule de 2003 (environ 15 000 décès en excès), îlots de chaleur, plan canicule.',
     'Air : environ 40 000 décès par an liés aux particules fines (Santé publique France, 2021), air intérieur, radon.',
     'Substances : chlordécone aux Antilles, PFAS (loi de 2025), perturbateurs endocriniens (bisphénol A, distilbène), amiante, plomb, pesticides et Parkinson, microplastiques.',
     'Infections et climat : moustique tigre et dengue, tiques et maladie de Lyme, zoonoses et biodiversité, surveillance des eaux usées.',
     'Santé planétaire : empreinte carbone du système de santé, éco-anxiété, PNSE, approche « Une seule santé ».'],
    'Une vague de chaleur est annoncée. Que peut faire un service de soins à domicile ?',
    ['Identifier les patients vulnérables (âgés, isolés, cardiaques, sous certains médicaments).', 'Organiser des appels ou des visites supplémentaires.', 'Conseiller hydratation, rafraîchissement et logement frais.', 'Alerter le médecin en cas de signe de déshydratation ou de coup de chaleur.'],
    ['Relier chaque exposition à ses effets et aux populations sensibles.', 'Penser prévention collective et individuelle.', 'Distinguer association et causalité dans les études environnementales.'],
    ['Croire que la pollution ne concerne que l’extérieur.', 'Oublier les personnes isolées pendant une canicule.', 'Penser qu’un polluant interdit disparaît aussitôt.'],
    'Plumo a voulu réduire son empreinte carbone. Il a décidé de voler plutôt que de prendre la voiture. Pour une fois, il avait une longueur d’avance. 🌍');

  i('inf-pointe-plaies', 'Plaies et cicatrisation',
    ['Phases : détersion, bourgeonnement, épidermisation, remodelage ; milieu humide (Winter, 1962).',
     'Escarres : stades 1 à 4, prévention (mobilisation, supports, nutrition), dermite associée à l’incontinence.',
     'Ulcères et pied diabétique : compression après mesure de l’IPS, mise en décharge, monofilament, éducation thérapeutique.',
     'Techniques : pression négative, débridement, larvothérapie, photographie et télé-expertise, consultation spécialisée.',
     'Brûlures : règle des neuf de Wallace, refroidissement à l’eau tempérée, signes d’infection d’une plaie.'],
    'Un patient diabétique présente une plaie sous le gros orteil, indolore, qui ne guérit pas depuis trois semaines. Que fait l’infirmier ?',
    ['Reconnaître un mal perforant plantaire possible.', 'Évaluer la plaie, rechercher une infection et vérifier les pouls.', 'Alerter le médecin et organiser la mise en décharge.', 'Éduquer le patient à l’examen des pieds et assurer le suivi.'],
    ['Évaluer avant de choisir un pansement.', 'Traiter la cause, pas seulement la plaie.', 'Tracer et photographier l’évolution.'],
    ['Comprimer une jambe sans mesurer l’IPS.', 'Appliquer des antiseptiques en continu sur une plaie propre.', 'Oublier la nutrition.'],
    'Plumo a voulu soigner une égratignure avec un pansement à pression négative. On lui a proposé, plus simplement, un pansement classique et un câlin. 🩹');

  i('inf-pointe-addicto-handicap', 'Addictologie, réduction des risques et handicap',
    ['Réduction des risques : naloxone, matériel stérile, haltes soins addictions (2016), CSAPA et CAARUD, traitements de substitution.',
     'Repérage : AUDIT, intervention brève, repères alcool (10 verres par semaine au maximum), zéro alcool pendant la grossesse.',
     'Soins : entretien motivationnel, sevrage alcoolique surveillé, vitamine B1, addictions comportementales, protoxyde d’azote.',
     'Handicap : loi du 11 février 2005, MDPH et PCH, accessibilité, communication alternative, autodétermination (Convention de l’ONU, 2006).',
     'Posture : accueil sans jugement, langage non stigmatisant, évaluation adaptée de la douleur.'],
    'Une personne vivant avec une dépendance aux opioïdes vient pour un pansement. Quelle attitude ?',
    ['L’accueillir sans jugement et réaliser le soin demandé.', 'Proposer une information sur la réduction des risques et la naloxone.', 'Proposer une orientation vers un CSAPA ou un CAARUD si elle le souhaite.', 'Respecter son rythme et garder le lien.'],
    ['Partir des besoins et des objectifs de la personne.', 'Utiliser des outils de repérage validés.', 'Adapter la communication à chaque situation de handicap.'],
    ['Refuser un soin à cause d’une consommation.', 'Croire qu’un peu d’alcool pendant la grossesse est sans risque.', 'Parler à l’accompagnant à la place de la personne handicapée.'],
    'Plumo a fait un entretien motivationnel avec lui-même pour arrêter les chips. Il a trouvé ses propres raisons, puis un paquet caché. Le chemin continue. 🥔');
})();
