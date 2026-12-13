// Ami des mots — v14.15 : fiches de cours des douze chapitres STMG ajoutés (js/mat-stmg-complet.js, js/mat-stmg-complet-2.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const s = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('stmg/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  s('stmg-mana-plus-1re', 'Management : finalités, décision, stratégie et performance',
    ['Trois types d’organisations : entreprises (lucratives), organisations publiques (intérêt général), associations (non lucratives).',
     'Parties prenantes internes et externes ; RSE et raison d’être.',
     'Décisions stratégiques, tactiques et opérationnelles ; rationalité limitée (Simon).',
     'Diagnostic : PESTEL (externe général) et SWOT (forces, faiblesses, opportunités, menaces).',
     'Stratégies génériques : domination par les coûts, différenciation ; pilotage par objectifs SMART et indicateurs.'],
    'Classer la décision « ouvrir une filiale en Espagne ».',
    ['Repérer l’horizon : long terme.', 'Repérer l’engagement : ressources importantes, peu réversible.', 'Identifier le décideur : la direction générale.', 'Conclure : décision stratégique.'],
    ['Identifier le type d’organisation et sa finalité.', 'Mobiliser un outil de diagnostic.', 'Justifier chaque réponse par un critère.'],
    ['Confondre efficacité et efficience.', 'Placer une opportunité dans les forces internes.', 'Croire qu’une association ne peut faire aucun excédent.'],
    'Plumo a fait son SWOT : force, la sieste ; faiblesse, le réveil ; menace, le lundi. 📊');

  s('stmg-sgn-plus-1re', 'SGN : valeur ajoutée, données, coûts et rentabilité',
    ['Valeur ajoutée = production − consommations intermédiaires ; elle est partagée entre les parties prenantes.',
     'Donnée brute et information ; base de données relationnelle (tables, clés primaires et étrangères, SQL).',
     'RGPD : protection des données personnelles, droits d’accès, de rectification, d’effacement ; contrôle de la CNIL.',
     'Charges fixes et variables ; marge sur coût variable = CA − charges variables.',
     'Seuil de rentabilité = charges fixes / taux de marge sur coût variable.'],
    'Charges fixes 45 000 € ; taux de marge sur coût variable 30 %. Seuil de rentabilité ?',
    ['Écrire la formule : SR = CF / taux de MCV.', 'Remplacer : 45 000 / 0,30.', 'SR = 150 000 €.', 'Au-delà de ce chiffre d’affaires, l’entreprise est bénéficiaire.'],
    ['Distinguer flux et stocks.', 'Écrire la formule avant le calcul.', 'Interpréter le résultat pour la décision.'],
    ['Confondre valeur ajoutée et bénéfice.', 'Diviser par la marge en euros au lieu du taux.', 'Oublier que le loyer est une charge fixe.'],
    'Plumo a calculé son seuil de rentabilité : trois goûters par jour, sinon il travaille à perte. 🍪');

  s('stmg-droit-plus-1re', 'Droit : sources, juridictions, personnes, propriété et preuve',
    ['Hiérarchie des normes : Constitution, traités et droit européen, lois, règlements ; jurisprudence.',
     'Ordre judiciaire (tribunal judiciaire, prud’hommes, commerce, Cour de cassation) et ordre administratif (Conseil d’État).',
     'Personnes physiques et morales ; personnalité et capacité juridiques ; patrimoine.',
     'Propriété : usus, fructus, abusus ; propriété intellectuelle (droit d’auteur, brevet, marque).',
     'Preuve : celui qui réclame doit prouver ; écrit, témoignage, aveu, serment, présomptions ; écrit électronique.'],
    'Un salarié conteste son licenciement. Quelle juridiction saisir ?',
    ['Qualifier les parties : un salarié et son employeur.', 'Qualifier le litige : lié au contrat de travail.', 'Identifier l’ordre : judiciaire.', 'Juridiction compétente : le conseil de prud’hommes.'],
    ['Qualifier juridiquement les faits.', 'Identifier la règle applicable.', 'Appliquer la règle et conclure (syllogisme).'],
    ['Confondre Cour de cassation et Conseil d’État.', 'Confondre personnalité et capacité juridiques.', 'Oublier qui supporte la charge de la preuve.'],
    'Plumo a voulu prouver qu’il avait fait ses devoirs par témoignage : le seul témoin était son doudou. 🧸');

  s('stmg-eco-plus-1re', 'Économie : marchés, monnaie, financement, revenus et défaillances',
    ['Marché : rencontre de l’offre et de la demande ; prix d’équilibre ; élasticité-prix.',
     'Structures : concurrence, oligopole, monopole ; Autorité de la concurrence.',
     'Monnaie : intermédiaire des échanges, unité de compte, réserve de valeur ; créée par le crédit ; BCE et inflation.',
     'Financement direct (actions, obligations) et indirect (crédit bancaire) ; autofinancement.',
     'Revenus primaires, redistribution, revenu disponible ; défaillances de marché (externalités, biens publics, asymétries).'],
    'Expliquer pourquoi une usine polluante justifie une intervention de l’État.',
    ['Identifier l’externalité négative : la pollution subie par les riverains.', 'Constater que le marché ne la fait pas payer.', 'Proposer un outil : taxe, norme ou quotas.', 'Conclure sur le principe pollueur-payeur.'],
    ['Définir les notions mobilisées.', 'Construire un raisonnement cause-conséquence.', 'Illustrer par un exemple.'],
    ['Confondre action et obligation.', 'Confondre inflation et hausse du prix d’un seul produit.', 'Oublier les revenus de transfert dans le revenu disponible.'],
    'Plumo est en monopole sur le canapé : un seul offreur, de nombreux demandeurs, et aucun prix d’équilibre. 🛋️');

  s('stmg-calculs-1re', 'Calculs commerciaux et de gestion',
    ['TTC = HT × (1 + taux de TVA) ; HT = TTC / (1 + taux) ; taux : 20 %, 10 %, 5,5 %, 2,1 %.',
     'Marge = prix de vente HT − coût d’achat HT ; taux de marge = marge / coût d’achat ; taux de marque = marge / prix de vente HT.',
     'Taux d’évolution = (arrivée − départ) / départ ; coefficients multiplicateurs successifs.',
     'Intérêts simples I = C × t × n ; intérêts composés C × (1 + t)ⁿ.',
     'Indices base 100, moyenne pondérée, part de marché, rentabilité commerciale.'],
    'Coût d’achat 120 € HT, prix de vente 180 € TTC (TVA 20 %). Calculer le taux de marge.',
    ['Prix de vente HT : 180 / 1,2 = 150 €.', 'Marge : 150 − 120 = 30 €.', 'Taux de marge : 30 / 120 = 25 %.', 'Taux de marque : 30 / 150 = 20 %.'],
    ['Repérer HT ou TTC dans l’énoncé.', 'Poser la formule avant le calcul.', 'Vérifier l’ordre de grandeur.'],
    ['Retirer 20 % du TTC pour trouver le HT.', 'Additionner des remises successives.', 'Confondre taux de marge et taux de marque.'],
    'Plumo a appliqué une remise de 100 % sur ses devoirs. Le professeur n’a pas validé la promotion. 🏷️');

  s('stmg-numerique-1re', 'Numérique et système d’information',
    ['Système d’information : ressources qui collectent, stockent, traitent et diffusent l’information.',
     'Outils collaboratifs, intranet, extranet, cloud, PGI.',
     'Identité numérique, e-réputation, veille informationnelle.',
     'Données personnelles et RGPD : information, consentement, droits des personnes.',
     'Sécurité : hameçonnage, rançongiciel, sauvegardes (règle 3-2-1), authentification forte.'],
    'Un salarié reçoit un courriel lui demandant ses identifiants. Que faire ?',
    ['Vérifier l’adresse réelle de l’expéditeur.', 'Ne pas cliquer sur le lien ni répondre.', 'Signaler le message au service informatique.', 'Supprimer le courriel.'],
    ['Identifier la ressource ou le risque.', 'Relier à la règle (RGPD, sécurité).', 'Proposer une mesure concrète.'],
    ['Confondre système d’information et système informatique.', 'Croire qu’une case précochée vaut consentement.', 'Garder une seule sauvegarde au même endroit.'],
    'Plumo a activé l’authentification forte sur son goûter : un mot de passe et un code reçu par SMS. 🔐');

  s('stmg-gf-tle', 'Gestion et finance',
    ['Bilan : actif (emplois) = passif (capitaux propres et dettes) ; compte de résultat : produits − charges.',
     'Immobilisations et amortissements ; capacité d’autofinancement.',
     'FRNG, BFR, trésorerie nette = FRNG − BFR ; budget de trésorerie.',
     'Financements : apports, emprunts, crédit-bail, autofinancement ; effet de levier.',
     'Analyse : profitabilité, rentabilité, solvabilité, délai de récupération d’un investissement.'],
    'FRNG 80 000 € ; BFR 95 000 €. Quelle est la trésorerie nette ?',
    ['Écrire : trésorerie nette = FRNG − BFR.', 'Calculer : 80 000 − 95 000.', 'Résultat : −15 000 €.', 'Interpréter : l’entreprise dépend de concours bancaires à court terme.'],
    ['Repérer le document (bilan ou compte de résultat).', 'Calculer les indicateurs.', 'Interpréter pour une décision de financement.'],
    ['Placer les capitaux propres à l’actif.', 'Confondre résultat et trésorerie.', 'Oublier que l’amortissement n’est pas décaissé.'],
    'Plumo a un BFR énorme : il dépense son argent de poche avant même de l’avoir reçu. 🏦');

  s('stmg-rhc-tle', 'Ressources humaines et communication',
    ['GPEC : anticiper les besoins en emplois et compétences ; recrutement sans discrimination.',
     'Motivation : Maslow, Herzberg ; rémunération fixe et variable ; intéressement.',
     'Formation : entretien professionnel, CPF, plan de développement des compétences.',
     'Dialogue social : CSE, accords collectifs ; climat social (absentéisme, turnover) ; QVCT.',
     'Communication : schéma émetteur-message-canal-récepteur ; interne, externe, de crise ; marque employeur.'],
    'Le taux d’absentéisme passe de 3 % à 7 %. Que proposer ?',
    ['Analyser les causes : conditions de travail, organisation, management.', 'Consulter les représentants du personnel.', 'Mettre en place des actions de QVCT.', 'Suivre l’indicateur dans le temps.'],
    ['Diagnostiquer avec des indicateurs RH.', 'Mobiliser une théorie de la motivation.', 'Proposer des actions concrètes et mesurables.'],
    ['Croire que seul le salaire motive.', 'Utiliser un critère discriminatoire.', 'Confondre entretien professionnel et entretien d’évaluation.'],
    'Plumo a une communication parfaite : un émetteur, un message (« goûter ? ») et un récepteur toujours disponible. 🗣️');

  s('stmg-sio-tle', 'Systèmes d’information de gestion',
    ['Modèle conceptuel : entités, propriétés, associations, cardinalités.',
     'Base relationnelle : clés primaires et étrangères ; SQL (SELECT, WHERE, jointure, COUNT, GROUP BY).',
     'Sécurité : disponibilité, intégrité, confidentialité ; habilitations et moindre privilège ; plan de continuité.',
     'Applications web (HTML, CSS, serveur), API, interopérabilité.',
     'Cycle de vie : recette, maintenance corrective et évolutive, dette technique.'],
    'Afficher le nombre de commandes par client.',
    ['Identifier les tables : CLIENT et COMMANDE.', 'Faire la jointure sur le numéro de client.', 'Regrouper par client avec GROUP BY.', 'Compter avec COUNT.'],
    ['Partir des règles de gestion.', 'Traduire en modèle puis en tables.', 'Tester la requête sur un petit jeu de données.'],
    ['Confondre clé primaire et clé étrangère.', 'Oublier la condition de jointure.', 'Donner à chacun tous les droits d’accès.'],
    'Plumo a créé une base de données de ses siestes : clé primaire, l’heure ; aucune clé étrangère, personne n’est invité. 🗄️');

  s('stmg-strategie-tle', 'Management : stratégies, gouvernance et entrepreneuriat',
    ['Stratégies : spécialisation, diversification, intégration verticale, externalisation, internationalisation.',
     'Croissance interne ou externe ; alliances stratégiques.',
     'Outils : chaîne de valeur, cinq forces de Porter, compétences clés, avantage concurrentiel.',
     'Gouvernance, société à mission, entrepreneuriat et start-up, modèle économique.',
     'Changement organisationnel, organisation apprenante, performance globale.'],
    'Une PME de cosmétiques rachète son fournisseur de flacons. Quelle stratégie ?',
    ['Repérer la position du fournisseur : en amont.', 'Identifier le mode : croissance externe (rachat).', 'Nommer la stratégie : intégration verticale en amont.', 'Évaluer : sécurisation des approvisionnements, mais coûts et risques.'],
    ['Identifier la stratégie et son mode de mise en œuvre.', 'Mobiliser un modèle (Porter, chaîne de valeur).', 'Discuter avantages et limites.'],
    ['Confondre diversification et spécialisation.', 'Confondre alliance et fusion.', 'Oublier les dimensions sociale et environnementale de la performance.'],
    'Plumo a une stratégie de spécialisation : il n’excelle que dans une activité, mais il y est imbattable. 😴');

  s('stmg-droit-plus-tle', 'Droit : contrats, consommateur, travail, sociétés',
    ['Validité du contrat : consentement, capacité, contenu licite et certain ; vices du consentement.',
     'Inexécution : exécution forcée, réduction du prix, résolution, dommages et intérêts.',
     'Responsabilité civile : faute, dommage, lien de causalité ; produits défectueux.',
     'Consommateur : rétractation de 14 jours à distance, garantie légale de conformité, clauses abusives.',
     'Travail et sociétés : CDI, durée légale de 35 h, rupture conventionnelle, licenciement ; SARL, SA, entreprise individuelle.'],
    'Un client achète en ligne et change d’avis 10 jours après la livraison. Peut-il se rétracter ?',
    ['Qualifier : contrat conclu à distance entre un professionnel et un consommateur.', 'Règle : délai de rétractation de 14 jours.', 'Application : 10 jours, le délai est respecté.', 'Conclusion : il peut se rétracter, sauf exception légale.'],
    ['Qualifier juridiquement les faits.', 'Énoncer la règle.', 'Appliquer et conclure.'],
    ['Croire qu’un contrat doit toujours être écrit.', 'Confondre démission et rupture conventionnelle.', 'Oublier le lien de causalité.'],
    'Plumo a voulu se rétracter de sa rentrée scolaire. Le délai était dépassé depuis longtemps. 📚');

  s('stmg-eco-plus-tle', 'Économie : État, emploi, mondialisation, croissance durable',
    ['Fonctions de l’État : allocation, redistribution, stabilisation ; politiques budgétaire et monétaire.',
     'Déficit et dette publics ; prélèvements obligatoires.',
     'Chômage au sens du BIT ; chômage conjoncturel et structurel ; flexibilité.',
     'Commerce international : balance commerciale, libre-échange, protectionnisme, OMC, compétitivité.',
     'Croissance : facteurs, productivité, progrès technique ; développement durable, IDH, outils contre la pollution.'],
    'Expliquer l’effet d’une hausse des taux directeurs.',
    ['Le crédit devient plus coûteux.', 'Ménages et entreprises empruntent moins.', 'La demande ralentit.', 'L’inflation tend à baisser, mais la croissance peut ralentir.'],
    ['Définir les notions.', 'Enchaîner les mécanismes économiques.', 'Nuancer avec les effets inverses.'],
    ['Confondre déficit et dette.', 'Confondre politique budgétaire et monétaire.', 'Assimiler croissance et développement.'],
    'Plumo mène une politique de relance : il relance la sonnerie de son réveil toutes les cinq minutes. ⏰');
})();
