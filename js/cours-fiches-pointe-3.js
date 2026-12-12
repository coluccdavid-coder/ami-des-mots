// Ami des mots — v14.10 : fiches de cours du troisième lot de médecine et d’infirmier de pointe
// (js/mat-medecine-pointe-3.js, js/mat-infirmier-pointe-3.js). Connaissances générales, jamais un avis médical personnel ni une posologie.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (mid, id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(mid + '/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const m = (...a) => f('medecine-clinique', ...a), i = (...a) => f('infirmier', ...a);

  m('pointe-greffes', 'Greffes et transplantation',
    ['Histoire : rein entre jumeaux (Boston, 1954, Murray), ciclosporine (années 1980), visage (Amiens, 2005), utérus (Suède 2014 ; Foch, naissance en 2021).',
     'Éthique française : consentement présumé et registre national des refus, gratuité, anonymat ; Agence de la biomédecine.',
     'Donneurs : décédés (mort encéphalique, arrêt circulatoire Maastricht III), vivants (rein, lobe de foie), don croisé.',
     'Immunologie : compatibilité HLA, rejet, GVH après greffe de cellules souches, recherche de tolérance ; infections comme le CMV.',
     'Innovations : machines de perfusion normothermique, îlots de Langerhans, xénogreffes.'],
    'Une famille hésite à accepter un prélèvement. Que rappelle la loi et comment l’équipe procède-t-elle ?',
    ['Le défunt est présumé donneur sauf refus exprimé, notamment sur le registre.', 'L’équipe de coordination recherche la volonté du défunt auprès des proches.', 'Elle accompagne la famille avec temps et empathie.', 'Gratuité et anonymat sont garantis.'],
    ['Pour chaque greffe : type de donneur, risque principal, innovation récente.', 'Relier immunologie et traitements antirejet.', 'Toujours penser à l’éthique et aux proches.'],
    ['Croire qu’il faut signer une carte pour être donneur.', 'Confondre rejet et GVH.', 'Penser qu’un donneur vivant peut donner ses deux reins.'],
    'Plumo a voulu s’inscrire comme donneur de plumes. L’Agence de la biomédecine lui a gentiment rappelé qu’elle ne gérait pas les oreillers. 🪶');

  m('pointe-hematologie', 'Hématologie de pointe : hémophilie, drépanocytose, leucémies',
    ['Hémophilie : émicizumab (bispécifique qui imite le facteur VIII), fitusiran (ARN interférent anti-antithrombine, FDA 2025), thérapie génique.',
     'Drépanocytose : maladie génétique la plus fréquente en France, dépistage néonatal généralisé, hydroxyurée, Casgevy.',
     'Leucémies : classification moléculaire (FLT3, NPM1, IDH), inhibiteurs de la ménine (révuménib, FDA 2024), inhibiteurs de BTK dans la LLC, LAP guérie par ATRA et arsenic.',
     'Greffe : donneurs haplo-identiques, cyclophosphamide après greffe, registre France Greffe de Moelle.',
     'Outils : cytométrie en flux, séquençage ; autres maladies : PTI, thalassémie, JAK2, carence en B12, G6PD.'],
    'Une leucémie aiguë myéloïde vient d’être diagnostiquée. Pourquoi attendre quelques jours les résultats moléculaires ?',
    ['Les mutations (FLT3, NPM1, IDH…) changent le pronostic.', 'Certaines ouvrent droit à un traitement ciblé ajouté à la chimiothérapie.', 'Elles orientent aussi vers une greffe ou non.', 'La décision se prend en réunion d’hématologie.'],
    ['Associer chaque maladie à sa cible et à son traitement innovant.', 'Distinguer apporter un facteur et rééquilibrer la balance.', 'Retenir les grands noms (Jean Bernard) et les dates clés.'],
    ['Confondre hémophilie A (facteur VIII) et B (facteur IX).', 'Croire que la drépanocytose est rare en France.', 'Oublier la recherche d’un donneur dans la famille.'],
    'Plumo a demandé sa cytométrie en flux. Il s’attendait à une piste de danse. Il a eu un très bel histogramme. 🕺');

  m('pointe-sante-publique', 'Santé publique et épidémiologie',
    ['Fondateurs : John Snow (choléra, 1854), Doll et Hill (tabac, 1950), Framingham (1948), critères de Bradford Hill.',
     'Méthodes : cohortes (Constances, E3N, Elfe), essais randomisés, études en vie réelle (SNDS), R₀.',
     'Prévention : primaire, secondaire, tertiaire ; dépistages organisés ; vaccination et immunité de groupe ; paquet neutre, Mois sans tabac, Nutri-Score.',
     'Inégalités : gradient social, universalisme proportionné (Marmot), littératie en santé, exposome.',
     'Sécurité du médicament : pharmacovigilance, affaire du Mediator (Irène Frachon), HAS, ANSM, Santé publique France.'],
    'Une étude observe que les buveurs de café ont moins de maladies du foie. Peut-on conclure que le café protège ?',
    ['C’est une association observée dans une cohorte.', 'Des facteurs de confusion peuvent l’expliquer (mode de vie, revenus).', 'On applique les critères de Bradford Hill (cohérence, dose-effet, plausibilité).', 'Seul un essai randomisé prouverait la causalité, s’il est faisable.'],
    ['Toujours identifier le type d’étude.', 'Chercher les biais et les facteurs de confusion.', 'Relier chaque action de prévention à son niveau.'],
    ['Confondre association et causalité.', 'Croire que la santé ne dépend que des gènes.', 'Oublier les inégalités sociales.'],
    'Plumo a fait une étude de cohorte sur ses amis hiboux. Conclusion : tous dorment le jour. L’épidémiologiste a parlé de biais de sélection. 🦉');

  m('pointe-ia-donnees', 'Intelligence artificielle et données de santé',
    ['Avancées : AlphaFold (Nobel de chimie 2024), IA autonome de dépistage de la rétinopathie (FDA 2018), dermatologie (Nature 2017), ECG augmenté, IA en mammographie.',
     'Cadre : RGPD, règlement européen sur l’IA (2024), loi de bioéthique de 2021 (information du patient, contrôle humain), Health Data Hub.',
     'Risques : hallucinations, biais (Science 2019), biais d’automatisation, dérive des modèles, cybersécurité (rançongiciels).',
     'Bonnes pratiques : IA en deuxième lecture, explicabilité, apprentissage fédéré, pseudonymisation, surveillance après mise en service.',
     'Perspectives : découverte de médicaments, médecine prédictive, assistants de rédaction.'],
    'Un service veut utiliser une IA qui classe les radiographies thoraciques. Quelles questions poser ?',
    ['Sur quelles données a-t-elle été entraînée et validée ?', 'Est-elle marquée CE comme dispositif médical ?', 'Comment le médecin garde-t-il la décision et comment informe-t-on les patients ?', 'Comment surveille-t-on ses performances dans le temps ?'],
    ['Distinguer aide à la décision et décision.', 'Chercher les biais possibles des données.', 'Penser sécurité et confidentialité dès le départ.'],
    ['Croire qu’une IA a toujours raison.', 'Utiliser un outil grand public avec des données de patients.', 'Oublier la responsabilité humaine.'],
    'Plumo a demandé à une IA de corriger ses devoirs. Elle a inventé une bibliographie entière. Plumo a appris le mot « hallucination ». 🤖');

  m('pointe-pharmacologie', 'Pharmacologie de pointe et douleur',
    ['Douleur : suzétrigine (NaV1.8, FDA 2025), paliers de l’OMS, douleur neuropathique (DN4), PCA, neurostimulation ; crise des opioïdes et naloxone.',
     'Pharmacogénétique : dépistage du déficit en DPD obligatoire depuis 2019, CYP2D6 et codéine chez l’enfant.',
     'Nouvelles molécules : biosimilaires, PROTAC, peptides oraux, antidotes des anticoagulants ; noms en -mab, -tinib, -siran.',
     'Pharmacocinétique et interactions : absorption, métabolisme, élimination ; pamplemousse et CYP3A4.',
     'Sécurité : iatrogénie, conciliation médicamenteuse, déprescription (STOPP/START), médicaments orphelins.'],
    'Un patient âgé de 82 ans prend onze médicaments et chute souvent. Que proposer ?',
    ['Faire la liste complète des médicaments, y compris en automédication.', 'Repérer ceux qui favorisent les chutes (somnifères, hypotenseurs…).', 'Proposer au médecin une révision et une déprescription encadrée.', 'Réévaluer les chutes et la tolérance ensuite.'],
    ['Pour chaque médicament : cible, mécanisme, risque principal.', 'Penser au patient : âge, reins, foie, gènes.', 'Toujours vérifier les interactions.'],
    ['Croire que « plus de médicaments » veut dire « mieux soigné ».', 'Oublier l’automédication et les plantes.', 'Confondre pharmacocinétique et pharmacodynamie.'],
    'Plumo a voulu prendre son jus de pamplemousse avec tous ses comprimés de vitamines. Son pharmacien a levé un sourcil, puis deux. 🍊');

  m('pointe-sante-femmes', 'Santé des femmes et reproduction',
    ['Maladies fréquentes et longtemps négligées : endométriose (environ une femme sur dix), SOPK, dépression du post-partum, ostéoporose.',
     'Procréation : FIV (Louise Brown 1978, Amandine 1982), ICSI (1992), vitrification ovocytaire, greffe d’utérus, greffe de tissu ovarien ; loi de bioéthique de 2021.',
     'Grossesse : DPNI, rapport sFlt-1/PlGF dans la prééclampsie, entretien postnatal précoce.',
     'Prévention : vaccination HPV, autoprélèvement, dépistages ; médecine sexo-spécifique (infarctus, doses de médicaments, essais cliniques).',
     'Droits : loi Veil (1975), délai de 14 semaines (2022), IVG dans la Constitution (2024).'],
    'Une jeune femme décrit des règles si douloureuses qu’elle manque l’école chaque mois. Quelle démarche ?',
    ['Prendre la douleur au sérieux et l’évaluer.', 'Penser à l’endométriose et orienter vers un médecin.', 'Proposer des examens adaptés (échographie, IRM) et un centre expert si besoin.', 'Associer traitement de la douleur et suivi.'],
    ['Écouter la plainte sans la banaliser.', 'Relier chaque innovation à sa date et à son cadre légal.', 'Penser aux différences entre les sexes dans les maladies et les traitements.'],
    ['Croire que des règles très douloureuses sont toujours normales.', 'Penser que l’infarctus touche surtout les hommes.', 'Confondre baby blues et dépression du post-partum.'],
    'Plumo a voulu suivre une conférence sur la santé des femmes. Il a pris des notes avec beaucoup de sérieux, et appris qu’il avait encore beaucoup à apprendre. 📝');

  i('inf-pointe-geriatrie', 'Gériatrie et grand âge : prévenir la dépendance',
    ['Repérage : ICOPE (OMS), Timed Up and Go, MNA, critères HAS 2021 de dénutrition, G8 en oncogériatrie, évaluation gériatrique standardisée.',
     'Risques : chutes (plan antichute 2022), sarcopénie, polymédication, syndrome de glissement, perte auditive.',
     'Autonomie : grille AGGIR et APA, HAD, EHPAD hors les murs, activité physique adaptée.',
     'Alzheimer : approches non médicamenteuses (Montessori adapté, Humanitude), éviter la contention.',
     'Aidants et éthique : épuisement des aidants, répit, congé de proche aidant, bientraitance et 3977.'],
    'Une dame de 85 ans vivant seule a perdu 5 kg en trois mois et chute. Que fait l’infirmier ?',
    ['Peser et calculer la perte de poids, faire un MNA.', 'Évaluer la mobilité (Timed Up and Go) et les médicaments.', 'Alerter le médecin pour un bilan de dénutrition et de chutes.', 'Proposer aides à domicile, portage de repas, activité adaptée et suivi.'],
    ['Penser global : nutrition, mobilité, cognition, entourage.', 'Utiliser les échelles validées.', 'Associer la personne et ses proches aux décisions.'],
    ['Croire que maigrir est normal avec l’âge.', 'Attacher une personne agitée au lieu de chercher la cause.', 'Oublier l’aidant.'],
    'Plumo a passé le test « Timed Up and Go ». Il s’est envolé au lieu de marcher. Le chronomètre n’a pas su comment noter ça. ⏱️');

  i('inf-pointe-numerique-prevention', 'Santé numérique et prévention',
    ['Outils : Mon espace santé (2022), dossier médical partagé, INS (2021), MSSanté, télésoin (loi de 2019), PECAN pour les applications.',
     'Cybersécurité : hameçonnage, postes verrouillés et identifiants personnels, secret professionnel sur les réseaux sociaux.',
     'Prévention : service sanitaire (2018), Mois sans tabac, prescription de substituts nicotiniques, dépistage colorectal, éducation à la santé.',
     'Métiers : infirmier scolaire, infirmier en santé au travail, maisons de santé, CPTS, parcours coordonné, « aller vers ».',
     'Équité : fracture numérique, accompagnement des patients.'],
    'Un collègue reçoit un courriel « urgent » lui demandant ses identifiants pour « éviter la fermeture de son compte ». Que faire ?',
    ['Ne pas cliquer ni répondre.', 'Vérifier l’expéditeur et signaler au service informatique.', 'Supprimer le message selon la procédure.', 'Changer son mot de passe si on a cliqué par erreur.'],
    ['Protéger la confidentialité à chaque échange.', 'Choisir des outils sécurisés et validés.', 'Adapter la prévention au public et à son accès au numérique.'],
    ['Envoyer des données de santé par une messagerie personnelle.', 'Laisser son poste déverrouillé.', 'Publier une anecdote de soin identifiable.'],
    'Plumo a voulu envoyer un compte rendu par pigeon voyageur. On lui a présenté la messagerie sécurisée. Le pigeon a été soulagé. 🕊️');
})();
