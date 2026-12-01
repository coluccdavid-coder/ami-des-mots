// Ami des mots — v10.78 : fiches de cours du niveau BANQUE, FINANCE ET ASSURANCE, une par chapitre.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('banque/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('metiers', 'Les métiers de la banque et de la finance',
    ['Banque de détail (particuliers, professionnels) et banque de financement et d’investissement (grandes entreprises, marchés).', 'Métiers : conseiller clientèle, analyste crédit, chargé d’affaires, gestionnaire de patrimoine, trader, risk manager, conformité, audit.', 'Métiers en croissance : données, cybersécurité, conformité, finance durable.', 'Formations : BTS, BUT, licences et masters de finance, écoles de commerce et d’ingénieurs, souvent en alternance.'],
    'Un élève aime les maths et l’informatique. Quel métier de la finance peut lui convenir ?',
    ['Relier ses goûts aux missions : modéliser, analyser des données, programmer.', 'Métiers possibles : data scientist, analyste quantitatif, risk manager, actuaire.', 'Parcours : spécialité maths (et maths expertes), puis prépa, école d’ingénieurs ou master de finance quantitative.'],
    ['Partir des missions du métier, pas seulement du salaire.', 'Rencontrer des professionnels (stages, forums, alternance).', 'Vérifier les formations sur des sources officielles (Onisep, Parcoursup).'],
    ['Croire que tous les métiers de la banque sont des métiers de guichet.', 'Négliger les qualités humaines (éthique, relation client).', 'Oublier le secret bancaire.'],
    'Plumo voulait devenir trader pour crier des chiffres. Aujourd’hui, les marchés se jouent surtout sur écran, dans le calme. 📈');

  f('comptes-paiements', 'Comptes, paiements et sécurité',
    ['RIB et IBAN pour recevoir des virements ; carte, virement, prélèvement, chèque (valable un an et huit jours).', 'Découvert autorisé : solde négatif limité, avec des agios.', 'Sécurité : authentification forte, jamais de code communiqué, opposition immédiate en cas de perte.', 'Droit au compte via la Banque de France ; paiement en espèces limité à 1 000 € auprès d’un professionnel.'],
    'Tu reçois un SMS « de ta banque » demandant de confirmer ton code via un lien. Que faire ?',
    ['Une banque ne demande jamais tes codes par SMS, courriel ou téléphone.', 'Ne pas cliquer : c’est probablement du hameçonnage.', 'Contacter ta banque par le numéro habituel et signaler le message (33700 pour les SMS indésirables).'],
    ['Lire ses relevés et tenir un budget.', 'Comparer les frais bancaires.', 'Activer les alertes de l’application bancaire.'],
    ['Confondre IBAN (public) et code de carte (secret).', 'Croire que le découvert est gratuit.', 'Attendre pour faire opposition.'],
    'Plumo a caché son code de carte sous la carte elle-même. Les voleurs l’ont remercié pour cette organisation. 🔒');

  f('credit', 'Le crédit',
    ['TAEG : coût total du crédit (intérêts et frais obligatoires), pour comparer les offres.', 'Taux d’usure : taux maximal légal, publié chaque trimestre.', 'Crédit immobilier : 35 % d’endettement maximum et 25 ans (norme du HCSF).', 'Crédit à la consommation : 14 jours de rétractation ; assurance emprunteur changeable à tout moment (loi Lemoine).'],
    'Un couple gagne 4 000 € nets par mois et paie déjà 400 € de crédit auto. Quelle mensualité immobilière maximale selon la norme de 35 % ?',
    ['35 % de 4 000 € = 1 400 € de mensualités au total.', 'On retire les crédits en cours : 1 400 − 400 = 1 000 €.', 'La mensualité immobilière ne devrait pas dépasser environ 1 000 €, assurance comprise.'],
    ['Calculer le taux d’endettement avant tout projet.', 'Comparer le TAEG et le coût de l’assurance.', 'Lire le tableau d’amortissement.'],
    ['Comparer seulement les mensualités, sans le coût total.', 'Oublier l’assurance emprunteur dans le calcul.', 'Croire qu’un crédit renouvelable est bon marché.'],
    'Plumo voulait emprunter pour acheter un nid de luxe. Avec son revenu en graines, le taux d’endettement a explosé. 🪺');

  f('epargne-marches', 'Épargne et marchés financiers',
    ['Livret A : plafond de 22 950 €, intérêts exonérés ; taux de 1,7 % au 1er août 2026 (révisé deux fois par an).', 'Action : part du capital d’une entreprise ; obligation : titre de dette.', 'Couple rendement-risque et diversification ; garantie des dépôts jusqu’à 100 000 € par banque.', 'L’AMF protège les épargnants et publie des listes noires d’arnaques.'],
    'Une publicité promet 15 % par an « sans aucun risque ». Comment réagir ?',
    ['Un rendement élevé s’accompagne toujours d’un risque : la promesse est suspecte.', 'Vérifier sur le site de l’AMF si l’acteur est autorisé ou sur liste noire.', 'Ne rien verser et signaler en cas de doute.'],
    ['Constituer d’abord une épargne de précaution disponible.', 'Diversifier et adapter la durée au projet.', 'Comparer le rendement à l’inflation.'],
    ['Croire qu’un placement peut être très rentable et sans risque.', 'Confondre action et obligation.', 'Mettre toute son épargne sur un seul support.'],
    'Plumo a voulu placer ses graines en bourse. Le marché des graines de tournesol n’était pas coté au CAC 40. 🌻');

  f('regulation', 'Réglementation et conformité',
    ['Supervision : ACPR (adossée à la Banque de France) et BCE pour les grandes banques ; AMF pour les marchés.', 'LCB-FT : connaître ses clients (KYC), surveiller, déclarer les soupçons à Tracfin.', 'Bâle III : fonds propres et liquidité pour résister aux crises ; stress tests.', 'Protection du client : devoir de conseil, test d’adéquation (MiFID II), RGPD, médiation.'],
    'Un client nouveau dépose chaque semaine de grosses sommes en espèces sans explication. Que doit faire la banque ?',
    ['Appliquer la vigilance : demander l’origine des fonds et des justificatifs.', 'Si les explications ne suffisent pas, faire une déclaration de soupçon à Tracfin.', 'Ne pas prévenir le client de cette déclaration.'],
    ['Identifier l’autorité compétente pour chaque sujet.', 'Documenter chaque décision de conformité.', 'Se former régulièrement aux nouvelles règles.'],
    ['Confondre ACPR (banques, assurances) et AMF (marchés).', 'Croire que le blanchiment ne concerne que les grosses sommes.', 'Informer le client d’une déclaration de soupçon.'],
    'Plumo a voulu blanchir un billet en le mettant à la machine. Le billet est ressorti propre, mais le blanchiment, c’est autre chose. 🧺');

  f('monnaie', 'Monnaie, inflation et banques centrales',
    ['Fonctions de la monnaie : intermédiaire des échanges, unité de compte, réserve de valeur.', 'Les banques créent de la monnaie en accordant des crédits ; le remboursement en détruit.', 'La BCE vise une inflation proche de 2 % à moyen terme et fixe les taux directeurs.', 'Zone euro : 21 pays au 1er janvier 2026, avec l’entrée de la Bulgarie.'],
    'L’inflation monte fortement. Comment la BCE réagit-elle en général, et avec quel effet ?',
    ['Elle relève ses taux directeurs.', 'Le crédit devient plus cher, la demande ralentit.', 'La pression sur les prix diminue progressivement : ce fut le cas en 2022-2023.'],
    ['Distinguer politique monétaire (BCE) et politique budgétaire (États).', 'Relier taux, crédit, demande et prix.', 'Utiliser des données officielles (Insee, BCE, Banque de France).'],
    ['Croire que les banques commerciales impriment les billets.', 'Confondre inflation et hausse d’un seul prix.', 'Oublier que la monnaie repose sur la confiance.'],
    'Plumo a voulu lutter contre l’inflation en imprimant ses propres billets. La Banque de France lui a rappelé qui s’en charge. 💶');
})();
