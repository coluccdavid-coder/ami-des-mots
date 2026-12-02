// Ami des mots — v11.2 : fiches de cours des SES de première (js/mat-ses-1re-plus.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('ses/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const CALC = ['Écrire la formule (taux de variation, élasticité, part en %) avant de calculer.', 'Faire une phrase de lecture avec l’unité et la source du chiffre.', 'Interpréter : que signifie ce résultat pour la question posée ?'];
  const ARG = ['Définir les notions clés dès l’introduction.', 'Construire chaque argument : idée, explication, exemple ou chiffre.', 'Nuancer : limites, contre-exemples, autres facteurs.'];

  f('ses1-marche-concurrentiel', 'Comment un marché concurrentiel fonctionne-t-il ?',
    ['Un marché confronte offre (croissante avec le prix) et demande (décroissante) ; le prix d’équilibre égalise quantités offertes et demandées.', 'Au-dessus de l’équilibre : offre excédentaire, le prix baisse ; en dessous : pénurie, le prix monte.', 'Surplus du consommateur (prix maximal accepté − prix payé) et du producteur ; gains à l’échange.', 'Élasticité-prix = variation en % de la quantité / variation en % du prix ; la demande est élastique si |e| > 1.', 'Concurrence parfaite : atomicité, homogénéité, libre entrée, transparence, mobilité ; l’entreprise produit jusqu’à coût marginal = prix.'],
    'Offre : Qo = 3P − 20 ; demande : Qd = 100 − P. Trouver l’équilibre.',
    ['Écrire l’égalité : 3P − 20 = 100 − P.', 'Résoudre : 4P = 120, donc P = 30.', 'Calculer la quantité : Q = 100 − 30 = 70 (et 3 × 30 − 20 = 70).', 'Conclure : prix d’équilibre 30, quantité échangée 70.'], CALC,
    ['Confondre déplacement de la courbe et déplacement le long de la courbe.', 'Oublier le signe négatif de l’élasticité-prix.', 'Confondre coût marginal et coût moyen.'],
    'Plumo a vendu ses plumes au-dessus du prix d’équilibre. Résultat : un grenier plein d’invendus et un éternuement géant. 🪶');
  f('ses1-marches-imparfaits', 'Comment les marchés imparfaitement concurrentiels fonctionnent-ils ?',
    ['Monopole (un vendeur), oligopole (quelques vendeurs), concurrence monopolistique (produits différenciés).', 'Pouvoir de marché : fixer un prix au-dessus du coût marginal ; le monopole produit moins et vend plus cher.', 'Barrières à l’entrée : brevets, coûts fixes, effets de réseau ; monopole naturel.', 'Ententes interdites, abus de position dominante, contrôle des fusions : rôle de l’Autorité de la concurrence et de la Commission européenne.', 'Oligopole et théorie des jeux : le dilemme du prisonnier explique la fragilité des ententes.'],
    'Pourquoi l’arrivée d’un nouvel opérateur mobile en 2012 a-t-elle fait baisser les prix ?',
    ['Situation de départ : un oligopole de trois opérateurs, avec un pouvoir de marché.', 'Changement : un nouvel entrant propose des forfaits moins chers.', 'Réaction : les autres opérateurs baissent leurs prix pour garder leurs clients.', 'Conclusion : plus de concurrence, prix plus bas, surplus des consommateurs plus élevé.'], ARG,
    ['Croire qu’être en position dominante est interdit (c’est l’abus qui l’est).', 'Penser qu’un monopole fixe un prix infini.', 'Confondre monopole naturel et ressource naturelle.'],
    'Plumo a voulu le monopole des nids du parc. L’Autorité de la concurrence des pigeons a ouvert une enquête. 🐦');
  f('ses1-defaillances', 'Quelles sont les principales défaillances du marché ?',
    ['Externalités négatives (pollution) ou positives (vaccination) : coût social ≠ coût privé.', 'Biens collectifs (non rivaux, non excluables) : passager clandestin ; biens communs (rivaux, non excluables) : surexploitation (Hardin) ou gestion collective (Ostrom).', 'Asymétries d’information : sélection adverse (Akerlof, voitures d’occasion) et aléa moral (assurance).', 'Instruments : taxe (principe pollueur-payeur), marché de quotas (SEQE-UE, 2005), normes, subventions.', 'Le pouvoir de marché est aussi une défaillance.'],
    'Comparer une taxe carbone et un marché de quotas pour réduire les émissions.',
    ['Taxe : l’État fixe le prix de la tonne de CO₂ ; la quantité émise s’ajuste.', 'Quotas : l’État fixe la quantité totale ; le prix résulte des échanges.', 'Point commun : internaliser l’externalité négative.', 'Limites : niveau de la taxe, prix trop bas des quotas, risque de délocalisation.'], ARG,
    ['Confondre bien commun et bien collectif.', 'Confondre sélection adverse (avant le contrat) et aléa moral (après).', 'Croire que la taxe fixe une quantité.'],
    'Plumo a joué au passager clandestin du lampadaire public. Il a payé sa part… en hululant toute la nuit. 💡');
  f('ses1-financement', 'Comment les agents économiques se financent-ils ?',
    ['Agents à capacité de financement (souvent les ménages) et à besoin de financement (entreprises, État en déficit).', 'Autofinancement (épargne propre) ; financement externe indirect (crédit bancaire) ou direct (actions, obligations).', 'Action : titre de propriété, dividende ; obligation : titre de dette, intérêts et remboursement.', 'Taux d’intérêt : prix de l’argent, il intègre une prime de risque ; effet de levier de l’endettement.', 'Taux d’autofinancement = épargne brute / investissement × 100.'],
    'Une entreprise investit 2 M€ avec 1,5 M€ d’épargne brute. Calculer son taux d’autofinancement et dire comment financer le reste.',
    ['Formule : épargne brute / investissement × 100.', 'Calcul : 1,5 / 2 × 100 = 75 %.', 'Reste à financer : 0,5 M€.', 'Solutions : emprunt bancaire, émission d’obligations ou d’actions.'], CALC,
    ['Confondre action (propriété) et obligation (dette).', 'Inverser financement direct et indirect.', 'Croire que l’autofinancement est toujours suffisant.'],
    'Plumo a voulu financer son nid par émission d’actions. Seul actionnaire : un écureuil, qui exige des noisettes en dividende. 🌰');
  f('ses1-monnaie', 'Qu’est-ce que la monnaie et comment est-elle créée ?',
    ['Trois fonctions : unité de compte, intermédiaire des échanges, réserve de valeur ; la monnaie repose sur la confiance.', 'Formes : fiduciaire (billets, pièces) et scripturale (dépôts), la plus importante ; agrégats M1, M2, M3.', 'Les banques commerciales créent la monnaie en accordant des crédits ; le remboursement la détruit.', 'La BCE conduit la politique monétaire (taux directeurs) ; objectif d’inflation de 2 % à moyen terme.', 'Inflation (hausse générale des prix), déflation (baisse) ; les cryptoactifs n’ont pas cours légal.'],
    'Un panier passe de 250 € à 260 €. Calculer le taux d’inflation et l’interpréter.',
    ['Formule : (valeur finale − valeur initiale) / valeur initiale × 100.', 'Calcul : (260 − 250) / 250 × 100 = 4 %.', 'Phrase : les prix de ce panier ont augmenté de 4 % en un an.', 'Interprétation : avec le même revenu, le pouvoir d’achat baisse.'], CALC,
    ['Croire que la banque prête l’argent des autres clients sans créer de monnaie.', 'Confondre moyen de paiement (chèque) et monnaie.', 'Confondre inflation et hausse d’un seul prix.'],
    'Plumo a tenté de payer en plumes. La boulangère a refusé : pas d’unité de compte, et réserve de valeur trop volatile au vent. 🪶');
  f('ses1-socialisation', 'Comment la socialisation contribue-t-elle à expliquer les différences de comportement ?',
    ['La socialisation : intériorisation de normes (règles) et de valeurs (idéaux) ; primaire (enfance) et secondaire (âge adulte).', 'Instances : famille, école, pairs, médias, travail ; sanctions positives et négatives.', 'Socialisation différenciée selon le milieu social (habitus, capital culturel, Bourdieu) et selon le genre (jouets, orientation scolaire).', 'Socialisation par anticipation (Merton) ; transfuges de classe ; « homme pluriel » (Lahire).', 'La socialisation n’est pas un conditionnement total : l’individu interprète et combine des influences.'],
    'Expliquer pourquoi les filles sont moins nombreuses dans les écoles d’ingénieurs.',
    ['Constat : moins de 30 % de filles dans ces écoles.', 'Explication 1 : socialisation familiale différenciée (jouets, encouragements).', 'Explication 2 : stéréotypes transmis par l’école, les pairs et les médias.', 'Nuance : les écarts se réduisent, et des politiques volontaristes agissent.'], ARG,
    ['Confondre socialisation et sociabilité.', 'Présenter des différences sociales comme naturelles.', 'Oublier la socialisation secondaire.'],
    'Plumo a été socialisé chez les pigeons. Il hulule toujours, mais il a appris à réclamer des miettes. 🦉');
  f('ses1-liens-deviance', 'Liens sociaux, groupes et déviance',
    ['Groupes primaires (relations directes) et secondaires ; PCS de l’INSEE ; sociabilité.', 'Durkheim : solidarité mécanique (ressemblance) et organique (division du travail, 1893) ; anomie.', 'Transformations des liens : individualisation, numérique ; force des liens faibles (Granovetter, 1973) ; isolement.', 'Déviance (transgression des normes, relative) et délinquance (transgression de la loi pénale).', 'Becker (1963) : étiquetage, entrepreneurs de morale, carrière déviante ; mesure : statistiques policières et enquêtes de victimation.'],
    'Pourquoi les statistiques de police ne mesurent-elles pas toute la délinquance ?',
    ['Elles enregistrent les faits déclarés ou constatés.', 'Beaucoup de victimes ne portent pas plainte : c’est le « chiffre noir ».', 'Elles dépendent aussi de l’activité et des priorités des services.', 'Les enquêtes de victimation complètent la mesure.'], ARG,
    ['Confondre déviance et délinquance.', 'Croire que la déviance est innée.', 'Inverser solidarité mécanique et organique.'],
    'Plumo a été étiqueté « déviant » pour avoir dormi le jour. Il a expliqué que chez les hiboux, c’est la norme. 🦉');
  f('ses1-opinion-vote', 'Opinion publique et vote',
    ['Opinion publique : opinions exprimées sur les questions d’intérêt général ; espace public (Habermas).', 'Sondages : échantillon représentatif, marge d’erreur (≈ ± 3 points pour 1 000 personnes) ; critique de Bourdieu (1973) ; réglementation (loi de 1977).', 'Participation : abstention = abstentionnistes / inscrits ; facteurs : âge, diplôme, intégration ; « cens caché » (Gaxie).', 'Vote : influences sociales (religion, milieu) et individualisation (vote sur enjeux, volatilité).', 'Médias : agenda setting (1972) ; effets bandwagon et underdog discutés.'],
    'Sur 48 millions d’inscrits, 36 millions votent. Calculer le taux d’abstention.',
    ['Abstentionnistes : 48 − 36 = 12 millions.', 'Formule : abstentionnistes / inscrits × 100.', 'Calcul : 12 / 48 × 100 = 25 %.', 'Phrase : un inscrit sur quatre ne s’est pas déplacé.'], CALC,
    ['Confondre abstention, vote blanc et non-inscription.', 'Prendre un sondage pour une certitude.', 'Croire que le vote est purement individuel.'],
    'Plumo a voté blanc. Il précise que c’est la couleur de ses plumes d’hiver. 🗳️');
  f('ses1-risques-entreprise', 'Assurance, protection sociale et gouvernance des entreprises',
    ['Risque : événement incertain et dommageable ; l’assurance mutualise les risques (loi des grands nombres).', 'Prime pure = probabilité du sinistre × coût du sinistre ; aléa moral et sélection adverse.', 'Protection sociale (Sécurité sociale, 1945) : logique d’assurance (cotisations) et d’assistance (impôt, conditions de ressources) ; elle redistribue.', 'Entreprise : organisation productive ; gouvernance (AG, conseil d’administration, direction) ; responsabilité limitée des actionnaires.', 'Parties prenantes, raison d’être (loi PACTE, 2019), économie sociale et solidaire (« une personne, une voix »).'],
    '2 000 assurés ont chacun 2 % de risque d’un sinistre de 3 000 €. Quelle prime pure demander ?',
    ['Nombre de sinistres attendus : 2 000 × 0,02 = 40.', 'Coût total attendu : 40 × 3 000 = 120 000 €.', 'Prime pure : 120 000 / 2 000 = 60 € (ou 0,02 × 3 000).', 'L’assureur ajoute ensuite ses frais et une marge.'], CALC,
    ['Confondre assurance et assistance.', 'Réduire les parties prenantes aux actionnaires.', 'Croire que l’actionnaire répond de toutes les dettes sur ses biens personnels.'],
    'Plumo a voulu assurer son nid contre le vent. L’assureur a classé le risque « inassurable : hibou trop léger ». 🌬️');
})();
