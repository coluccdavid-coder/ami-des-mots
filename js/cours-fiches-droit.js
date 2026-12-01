// Ami des mots — v10.79 : fiches de cours de la matière DROIT, une par chapitre (23 chapitres, dont « Devenir avocat »).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('droit/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('institutions', 'Les institutions',
    ['Constitution du 4 octobre 1958 : la Ve République.', 'Exécutif : président de la République (5 ans) et Gouvernement ; législatif : Assemblée nationale et Sénat.', 'Conseil constitutionnel : 9 membres nommés, plus les anciens présidents de droit.', 'Justice : Cour de cassation (ordre judiciaire), Conseil d’État (ordre administratif).'],
    'Qui vote les lois en France et qui peut vérifier qu’elles respectent la Constitution ?',
    ['Le Parlement (Assemblée nationale et Sénat) vote les lois.', 'Le Conseil constitutionnel peut être saisi avant la promulgation.', 'Après, un justiciable peut poser une QPC lors d’un procès.'],
    ['Classer chaque institution dans un pouvoir (exécutif, législatif, judiciaire).', 'Citer l’article de la Constitution utile.', 'Distinguer ordre judiciaire et ordre administratif.'],
    ['Confondre Conseil constitutionnel et Conseil d’État.', 'Croire que le Sénat est élu au suffrage direct (il est élu au suffrage indirect).', 'Oublier que le mandat présidentiel est de 5 ans depuis 2002.'],
    'Plumo a voulu se présenter au Sénat. Il lui manquait l’âge minimum, et un peu de plumage. 🏛️');

  f('bases', 'Les bases du droit et ses métiers',
    ['Code civil de 1804 ; présomption d’innocence ; principe de légalité : pas de crime ni de peine sans loi.', 'Infractions : contraventions, délits, crimes.', 'Droit public (État, administrations) et droit privé (relations entre personnes).', 'Métiers : avocat, magistrat, notaire, commissaire de justice, juriste d’entreprise, greffier.'],
    'Un voisin fait du bruit la nuit. Quelle branche du droit et quelle catégorie d’infraction ?',
    ['Le tapage nocturne est réprimé par le droit pénal.', 'C’est une contravention (la catégorie la moins grave).', 'Une démarche amiable ou la médiation peuvent précéder une plainte.'],
    ['Qualifier d’abord la situation (public ou privé, civil ou pénal).', 'Chercher le texte applicable.', 'Envisager les solutions amiables.'],
    ['Confondre droit civil et droit pénal.', 'Croire que la présomption d’innocence empêche toute enquête.', 'Confondre avocat et magistrat.'],
    'Plumo a voulu porter plainte contre le réveil pour tapage matinal. Le juge a classé l’affaire. ⏰');

  f('droit-quotidien', 'Le droit au quotidien',
    ['Majorité à 18 ans : capacité de signer seul des contrats.', 'Contrat : accord de volontés qui crée des obligations.', 'Cour d’assises ou cour criminelle départementale pour les crimes en premier ressort.', 'QPC : tout justiciable peut contester une loi au cours d’un procès.'],
    'Un mineur de 16 ans achète un téléphone à 900 € sans accord. Le contrat est-il valable ?',
    ['Le mineur est en principe incapable de conclure seul des actes importants.', 'Il peut faire seul des actes courants de la vie quotidienne de faible valeur.', 'Un achat de 900 € n’est pas un acte courant : il peut être annulé à la demande des parents.'],
    ['Identifier les personnes et leur capacité.', 'Qualifier l’acte (courant ou non).', 'Proposer une conclusion pratique.'],
    ['Croire qu’un mineur ne peut jamais rien acheter.', 'Confondre majorité civile et majorité pénale.', 'Oublier la preuve écrite pour les contrats importants.'],
    'Plumo a signé un contrat pour un abonnement de graines à vie. Il a appris ce qu’est une clause abusive. 📝');

  f('introduction', 'Introduction au droit',
    ['Hiérarchie des normes : Constitution (bloc de constitutionnalité), traités, lois, règlements.', 'Bloc de constitutionnalité : Constitution de 1958, DDHC de 1789, Préambule de 1946, Charte de l’environnement de 2004.', 'Sources : loi, jurisprudence, coutume, doctrine.', 'Article 2 du Code civil : la loi ne dispose que pour l’avenir (non-rétroactivité).'],
    'Un décret contredit une loi. Lequel s’applique ?',
    ['La loi est au-dessus du décret dans la hiérarchie des normes.', 'Un décret contraire à la loi est illégal.', 'Il peut être annulé par le juge administratif (Conseil d’État).'],
    ['Placer chaque norme dans la pyramide.', 'Identifier le juge qui contrôle chaque norme.', 'Citer les articles précisément.'],
    ['Placer les traités au-dessus de la Constitution en droit interne.', 'Oublier la Charte de l’environnement.', 'Confondre loi et règlement.'],
    'Plumo a voulu ranger les normes par ordre de taille de papier. Kelsen a préféré la pyramide. 📐');

  f('histoire-droit', 'Histoire du droit et des institutions',
    ['Code d’Hammurabi (vers 1750 av. J.-C.) ; Corpus juris civilis de Justinien (VIe siècle).', 'Ordonnance de Villers-Cotterêts (1539) : le français dans les actes juridiques.', 'Avant 1789 : droit écrit au sud, coutumes au nord.', 'Révolution : DDHC (1789) ; Napoléon : Code civil (1804).'],
    'Pourquoi le Code civil de 1804 marque-t-il une rupture ?',
    ['Avant, le droit était morcelé entre coutumes et droit écrit.', 'Le Code civil unifie le droit privé pour toute la France.', 'Il consacre des principes de la Révolution : égalité devant la loi, propriété, liberté contractuelle.'],
    ['Dater et situer chaque texte.', 'Relier chaque texte à son contexte politique.', 'Montrer continuités et ruptures.'],
    ['Croire que le Code civil n’a jamais changé.', 'Confondre DDHC (1789) et Déclaration universelle (1948).', 'Oublier le rôle du droit romain.'],
    'Plumo a cherché le Code civil de 1804 sur une tablette d’argile. Il était imprimé sur papier. 📜');

  f('methodologie', 'Méthodologie juridique',
    ['Cas pratique : faits, problème de droit, règle applicable, application, solution.', 'Fiche d’arrêt : faits, procédure, prétentions, problème de droit, solution.', 'Dissertation : deux parties et deux sous-parties, une introduction rigoureuse.', 'Commentaire d’arrêt : sens, valeur et portée de la décision.'],
    'Comment formuler un problème de droit à partir d’un litige sur un contrat de vente ?',
    ['Résumer les faits en termes juridiques (vendeur, acquéreur, défaut).', 'Poser une question générale et abstraite.', 'Exemple : « Le vendeur doit-il garantir un défaut caché qu’il ignorait ? »'],
    ['Toujours partir des faits utiles, sans les recopier tous.', 'Utiliser un vocabulaire juridique précis.', 'Annoncer le plan et le respecter.'],
    ['Formuler le problème de droit avec les noms des parties.', 'Réciter le cours sans l’appliquer aux faits.', 'Oublier la conclusion du cas pratique.'],
    'Plumo a fait un plan en trois parties et quatre sous-parties. Le professeur de droit a soupiré. ✍️');

  f('constitutionnel', 'Droit constitutionnel (Ve République)',
    ['Président élu pour 5 ans au suffrage universel direct ; article 16 : pouvoirs exceptionnels.', 'Gouvernement responsable devant l’Assemblée nationale (motion de censure).', 'Article 49 alinéa 3 : adoption d’un texte sans vote, sauf motion de censure.', 'QPC (article 61-1) depuis 2010.'],
    'Le Gouvernement engage sa responsabilité sur un texte avec le 49.3. Que peut faire l’opposition ?',
    ['Déposer une motion de censure dans les 24 heures.', 'Si la majorité absolue des députés la vote, le Gouvernement doit démissionner et le texte est rejeté.', 'Sinon, le texte est considéré comme adopté.'],
    ['Relier chaque mécanisme à son article.', 'Distinguer régime parlementaire et pouvoirs propres du président.', 'Illustrer par un exemple récent.'],
    ['Croire que le 49.3 supprime tout contrôle.', 'Confondre révision constitutionnelle et loi ordinaire.', 'Oublier la cohabitation possible.'],
    'Plumo a voulu faire adopter sa loi sur les graines par 49.3. Il n’était pas Premier ministre. 🏛️');

  f('administratif', 'Droit administratif',
    ['Arrêt Blanco (1873, Tribunal des conflits) : autonomie du droit administratif.', 'Conseil d’État : plus haute juridiction administrative.', 'Recours pour excès de pouvoir : annulation d’un acte illégal.', 'Lois de Rolland : continuité, égalité, mutabilité du service public.'],
    'Une mairie refuse un permis de construire sans motif valable. Quel recours ?',
    ['Le refus est un acte administratif.', 'Le demandeur peut former un recours gracieux, puis un recours pour excès de pouvoir.', 'Il saisit le tribunal administratif dans le délai (en principe deux mois).'],
    ['Identifier l’acte et l’autorité.', 'Vérifier les délais de recours.', 'Choisir entre annulation et indemnisation.'],
    ['Saisir le tribunal judiciaire pour un acte administratif.', 'Oublier les délais.', 'Confondre service public et entreprise privée.'],
    'Plumo a contesté un arrêté municipal interdisant les pigeons sur la place. Le juge a vérifié la légalité, pas l’amour des pigeons. 🐦');

  f('libertes', 'Libertés fondamentales',
    ['DDHC : article 9 (présomption d’innocence), article 11 (liberté d’expression).', 'Principe de légalité des délits et des peines.', 'Libertés limitées par la loi : diffamation, injure, provocation à la haine.', 'Protection par le Conseil constitutionnel, les juges et la CEDH.'],
    'Une publication accuse publiquement une personne d’un fait précis faux. Est-ce protégé par la liberté d’expression ?',
    ['La liberté d’expression n’est pas absolue.', 'Imputer un fait précis portant atteinte à l’honneur est une diffamation.', 'La personne visée peut agir en justice, sauf si l’auteur prouve la vérité ou sa bonne foi.'],
    ['Identifier la liberté en cause et sa source.', 'Chercher les limites prévues par la loi.', 'Raisonner en proportionnalité.'],
    ['Croire qu’une liberté est illimitée.', 'Confondre diffamation (fait précis) et injure (expression outrageante).', 'Oublier la CEDH.'],
    'Plumo a crié « liberté d’expression » pour justifier ses vannes trop piquantes. La loi fixe des limites, même pour les oiseaux. 🗣️');

  f('finances', 'Finances publiques et fiscalité',
    ['Le Parlement vote la loi de finances (budget de l’État) chaque année.', 'La TVA est l’impôt qui rapporte le plus à l’État.', 'La Cour des comptes contrôle la régularité des comptes publics.', 'Impôt direct (payé par le redevable) et indirect (répercuté sur le consommateur).'],
    'Pourquoi la TVA est-elle un impôt indirect ?',
    ['L’entreprise la collecte et la reverse à l’État.', 'Elle est incluse dans le prix payé par le consommateur.', 'Celui qui la paie réellement n’est pas celui qui la verse au Trésor.'],
    ['Distinguer recettes et dépenses.', 'Relier chaque impôt à son assiette.', 'Citer l’autorité de contrôle.'],
    ['Croire que la TVA est payée par l’entreprise seule.', 'Confondre budget de l’État et de la Sécurité sociale.', 'Oublier le rôle du Parlement.'],
    'Plumo a voulu déduire ses graines de ses impôts. Il n’avait pas de revenus déclarés. 🧾');

  f('europeen', 'Droit de l’Union européenne et CEDH',
    ['CJUE à Luxembourg ; primauté du droit de l’Union (arrêt Costa c/ ENEL, 1964).', 'Règlement : applicable directement ; directive : objectif à transposer.', 'CEDH (Strasbourg) : Conseil de l’Europe, pas Union européenne.', 'Convention européenne des droits de l’homme (1950).'],
    'Une directive n’est pas transposée à temps. Un particulier peut-il l’invoquer ?',
    ['Une directive doit être transposée par l’État.', 'Après le délai, certaines dispositions claires et inconditionnelles peuvent être invoquées contre l’État (effet direct vertical).', 'L’État peut aussi engager sa responsabilité.'],
    ['Distinguer Union européenne et Conseil de l’Europe.', 'Citer les grands arrêts.', 'Préciser l’effet de chaque norme.'],
    ['Confondre CJUE et CEDH.', 'Croire qu’une directive s’applique toujours directement.', 'Oublier la primauté.'],
    'Plumo a déposé un recours à Strasbourg contre l’Union européenne. Il s’est trompé de cour, et de ville en partie. 🇪🇺');

  f('international', 'Droit international public',
    ['CIJ à La Haye : différends entre États.', '« Pacta sunt servanda » : les traités se respectent de bonne foi.', 'Statut de Rome (1998) : Cour pénale internationale.', 'Conseil de sécurité de l’ONU : résolutions obligatoires pour la paix.'],
    'Deux États se disputent une frontière maritime. Qui peut trancher ?',
    ['Ils peuvent négocier ou recourir à la médiation.', 'S’ils l’acceptent, la Cour internationale de justice peut trancher.', 'Sa décision s’impose aux parties.'],
    ['Distinguer juridictions d’États et juridictions pénales.', 'Identifier le consentement des États.', 'Citer le traité applicable.'],
    ['Confondre CIJ (États) et CPI (individus).', 'Croire que l’ONU est un gouvernement mondial.', 'Oublier le droit de veto au Conseil de sécurité.'],
    'Plumo a voulu saisir la CIJ pour une dispute de nid avec un voisin. Elle juge les États, pas les oiseaux. 🌍');

  f('personnes', 'Droit des personnes et de la famille',
    ['Personnalité juridique : à la naissance, si l’enfant naît vivant et viable.', 'Majorité à 18 ans ; protection des majeurs : sauvegarde de justice, curatelle, tutelle.', 'Mariage ouvert aux couples de même sexe depuis 2013 ; PACS depuis 1999.', 'Autorité parentale exercée en principe conjointement.'],
    'Une personne âgée ne peut plus gérer seule ses comptes. Quelle protection ?',
    ['On choisit la mesure la moins contraignante adaptée.', 'La curatelle assiste la personne ; la tutelle la représente.', 'Le juge des contentieux de la protection décide, après certificat médical.'],
    ['Graduer les mesures de protection.', 'Respecter l’autonomie de la personne.', 'Citer le juge compétent.'],
    ['Confondre curatelle et tutelle.', 'Croire que le PACS donne les mêmes droits que le mariage.', 'Oublier la condition de viabilité.'],
    'Plumo a voulu se pacser avec son nid. Le droit de la famille exige deux personnes. 🪺');

  f('obligations', 'Contrats et responsabilité',
    ['Validité du contrat (article 1128) : consentement, capacité, contenu licite et certain.', 'Vices du consentement : erreur, dol, violence.', 'Responsabilité pour faute (article 1240) : faute, dommage, lien de causalité.', 'Force majeure : imprévisible, irrésistible, extérieure au contrôle du débiteur.'],
    'Un vendeur cache volontairement un défaut grave d’une voiture d’occasion. Recours de l’acheteur ?',
    ['Le mensonge volontaire pour obtenir le consentement est un dol.', 'Le contrat peut être annulé et des dommages-intérêts demandés.', 'L’acheteur peut aussi invoquer la garantie des vices cachés.'],
    ['Vérifier les conditions de validité.', 'Qualifier précisément le vice.', 'Choisir la sanction (nullité, dommages-intérêts).'],
    ['Confondre erreur et dol.', 'Oublier le lien de causalité.', 'Croire que tout événement difficile est une force majeure.'],
    'Plumo a vendu une plume en disant qu’elle était magique. Le dol a rattrapé la magie. 🪶');

  f('biens', 'Droit des biens',
    ['Propriété (article 544) : jouir et disposer des choses de la manière la plus absolue, dans le respect des lois.', 'Usufruit + nue-propriété = pleine propriété.', 'Meubles et immeubles ; « en fait de meubles, possession vaut titre ».', 'Servitudes et copropriété.'],
    'Un parent transmet la nue-propriété d’un appartement à son enfant et garde l’usufruit. Que peut faire chacun ?',
    ['L’usufruitier peut habiter ou louer l’appartement et percevoir les loyers.', 'Le nu-propriétaire est propriétaire mais n’en a pas l’usage.', 'Au décès de l’usufruitier, l’enfant devient plein propriétaire.'],
    ['Identifier le bien et sa catégorie.', 'Distinguer les droits démembrés.', 'Citer l’article du Code civil.'],
    ['Croire que la propriété est sans limite.', 'Confondre usufruit et location.', 'Classer une maison parmi les meubles.'],
    'Plumo a voulu l’usufruit du nid du voisin. Il faut un titre, pas juste l’envie. 🏠');

  f('penal', 'Droit pénal et procédure pénale',
    ['Infractions : contraventions (tribunal de police), délits (tribunal correctionnel), crimes (cour d’assises ou cour criminelle).', 'Éléments : légal, matériel, moral.', 'Garde à vue : 24 heures, renouvelable une fois en principe, avec droit à un avocat.', 'Présomption d’innocence et droits de la défense.'],
    'Un vol simple est commis. Quelle juridiction et quels éléments prouver ?',
    ['Le vol simple est un délit : tribunal correctionnel.', 'Élément légal : texte du Code pénal ; matériel : soustraction de la chose d’autrui ; moral : intention.', 'La personne poursuivie bénéficie de la présomption d’innocence.'],
    ['Qualifier l’infraction avant tout.', 'Vérifier les trois éléments.', 'Respecter les droits de la défense.'],
    ['Confondre délit et crime.', 'Oublier l’élément moral.', 'Croire qu’on peut être puni sans texte.'],
    'Plumo a été accusé d’avoir volé une miette. Le parquet a jugé l’affaire trop légère, même pour un délit. 🍞');

  f('affaires', 'Droit des affaires et des sociétés',
    ['Immatriculation au registre du commerce et des sociétés (RCS).', 'SAS : grande liberté statutaire ; SARL : 100 associés au plus ; SA : capital minimum de 37 000 €.', 'Responsabilité des associés limitée à leurs apports dans les sociétés de capitaux.', 'Procédures collectives : sauvegarde, redressement, liquidation.'],
    'Deux amis créent une start-up avec peu de capital et veulent des statuts souples. Quelle forme ?',
    ['Ils veulent peu de capital et beaucoup de liberté.', 'La SAS laisse rédiger librement les règles de fonctionnement.', 'Leur responsabilité sera limitée à leurs apports.'],
    ['Comparer formes sociales dans un tableau.', 'Lire les statuts.', 'Anticiper les difficultés.'],
    ['Confondre SA et SAS.', 'Croire que les associés répondent toujours de toutes les dettes.', 'Oublier l’immatriculation.'],
    'Plumo a créé une SAS avec un capital de trois graines. Le greffe a accepté, mais pas sans statuts. 🏢');

  f('travail', 'Droit du travail',
    ['CDI : forme normale du contrat de travail ; CDD : cas limités.', 'Durée légale : 35 heures par semaine.', 'Conseil de prud’hommes pour les litiges salarié-employeur.', 'Licenciement : cause réelle et sérieuse et procédure.'],
    'Un salarié en CDI est licencié par SMS sans entretien. Que peut-il faire ?',
    ['Le licenciement exige un entretien préalable et une lettre motivée.', 'La procédure n’est pas respectée et la cause n’est pas exposée.', 'Il peut saisir le conseil de prud’hommes pour obtenir une indemnisation.'],
    ['Identifier le contrat et la règle.', 'Vérifier la procédure.', 'Citer la juridiction compétente.'],
    ['Croire qu’un CDD peut toujours être renouvelé sans limite.', 'Confondre durée légale et durée maximale.', 'Oublier les délais pour agir.'],
    'Plumo a voulu travailler 70 heures par semaine pour finir son nid. Le Code du travail fixe des limites. 🪺');

  f('justice', 'Organisation de la justice et métiers',
    ['Cour de cassation : juge le droit, pas les faits.', 'Tribunal judiciaire : né en 2020 (fusion TGI et TI).', 'Parquet : procureurs, qui représentent la société ; siège : juges.', 'Commissaires de justice depuis 2022 (huissiers et commissaires-priseurs).'],
    'Un jugement de première instance déplaît à une partie. Quels recours ?',
    ['Faire appel devant la cour d’appel, qui rejuge en fait et en droit.', 'Former ensuite un pourvoi en cassation, qui ne porte que sur le droit.', 'La Cour de cassation casse et renvoie, ou rejette.'],
    ['Distinguer degrés de juridiction.', 'Distinguer siège et parquet.', 'Respecter les délais de recours.'],
    ['Croire que la Cour de cassation rejuge les faits.', 'Confondre procureur et avocat.', 'Oublier la réforme de 2020.'],
    'Plumo a fait appel d’une décision de son goûter. La cour d’appel ne juge pas les biscuits. 🍪');

  f('avocat-parcours', 'Avocat 1 : le parcours',
    ['Master en droit, puis examen d’entrée au CRFPA.', 'École d’avocats : au moins 18 mois (enseignements, projet pédagogique individuel, stage en cabinet).', 'CAPA (certificat d’aptitude à la profession d’avocat), puis prestation de serment.', 'Inscription au barreau.'],
    'Une étudiante en master 1 de droit veut devenir avocate. Quelles étapes ?',
    ['Préparer et réussir l’examen d’entrée au CRFPA.', 'Suivre au moins 18 mois de formation à l’école d’avocats, avec stage.', 'Obtenir le CAPA, prêter serment et s’inscrire au barreau.'],
    ['Préparer l’examen tôt (note de synthèse, spécialité).', 'Choisir des stages en lien avec son projet.', 'Construire un réseau professionnel.'],
    ['Croire qu’on devient avocat juste après la licence.', 'Négliger le stage en cabinet.', 'Oublier la prestation de serment.'],
    'Plumo a voulu prêter serment devant son miroir. Il faut une cour d’appel. ⚖️');

  f('avocat-crfpa', 'Avocat 2 : l’examen d’entrée au CRFPA',
    ['Quatre épreuves écrites d’admissibilité.', 'Note de synthèse : 5 heures, coefficient 3, uniquement à partir des documents.', 'Épreuves de spécialité et de procédure.', 'Admission : grand oral sur les libertés fondamentales, et anglais.'],
    'Comment réussir une note de synthèse ?',
    ['Lire et classer tous les documents par idées.', 'Construire un plan objectif en deux parties.', 'Rédiger sans ajouter de connaissances personnelles, en citant les documents.'],
    ['S’entraîner en temps réel.', 'Gérer son temps entre lecture et rédaction.', 'Rester neutre et précis.'],
    ['Ajouter ses opinions personnelles.', 'Oublier des documents.', 'Négliger le grand oral.'],
    'Plumo a fait une note de synthèse de 40 pages. Le mot « synthèse » l’attendait au tournant. 📄');

  f('avocat-deonto', 'Avocat 3 : déontologie et vie du cabinet',
    ['Secret professionnel : général, absolu et illimité dans le temps.', 'Interdiction des conflits d’intérêts.', 'Convention d’honoraires écrite obligatoire (loi du 6 août 2015), sauf urgence.', 'Honoraire fondé uniquement sur le résultat : interdit ; un complément de résultat est possible.'],
    'Un avocat est sollicité par l’adversaire d’un de ses clients actuels. Que doit-il faire ?',
    ['Il y a un risque de conflit d’intérêts.', 'Il doit refuser le dossier.', 'Il conserve le secret sur tout ce qu’il sait du premier client.'],
    ['Repérer les conflits dès l’ouverture du dossier.', 'Formaliser la convention d’honoraires.', 'Consulter le bâtonnier en cas de doute.'],
    ['Croire que le secret cesse à la fin du dossier.', 'Fixer un honoraire au seul résultat.', 'Oublier l’écrit pour les honoraires.'],
    'Plumo a voulu défendre les deux camps pour doubler ses honoraires. La déontologie a dit non, deux fois. 🙅');

  f('avocat-pratique', 'Avocat 4 : la pratique',
    ['Garde à vue : avocat dès le début, entretien confidentiel de 30 minutes.', 'Durée de principe : 24 heures, renouvelable une fois.', 'Représentation obligatoire en principe devant le tribunal judiciaire, sauf exceptions.', 'Plaidoirie : structurée, claire, fondée sur le dossier.'],
    'Un client est placé en garde à vue. Que fait l’avocat lors de son arrivée ?',
    ['Il s’entretient 30 minutes en confidentialité avec son client.', 'Il consulte les pièces auxquelles il a accès et l’informe de ses droits (dont le droit de se taire).', 'Il assiste aux auditions et peut présenter des observations écrites.'],
    ['Préparer chaque audience avec un plan clair.', 'Connaître les délais de procédure.', 'Défendre avec loyauté et dignité.'],
    ['Oublier le droit de garder le silence.', 'Plaider sans connaître le dossier.', 'Croire que l’avocat est toujours facultatif.'],
    'Plumo a plaidé en sifflant. Le tribunal a préféré les arguments aux mélodies. 🎶');
})();
