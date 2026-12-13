// Ami des mots — v14.20 : fiches de cours des douze chapitres STHR (js/mat-sthr.js, js/mat-sthr-2.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const s = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('sthr/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  s('sthr-egh-1re', 'Entreprises, marchés et clientèles',
    ['Secteur HCR (hôtels, cafés, restaurants) : restauration commerciale et collective, hôtellerie indépendante, chaînes intégrées, franchise.',
     'Clientèles : affaires (semaine) et loisirs (week-ends, vacances) ; forte saisonnalité.',
     'Classement hôtelier de 1 à 5 étoiles délivré par Atout France ; distinction Palace.',
     'Indicateurs : chiffre d’affaires = couverts × ticket moyen ; vente additionnelle.',
     'Parties prenantes et RSE : clients, salariés, fournisseurs, territoire, environnement.'],
    'Un restaurant sert 200 couverts pour 6 000 € de chiffre d’affaires. Quel est son ticket moyen ?',
    ['Rappeler la formule : ticket moyen = CA ÷ couverts.', 'Calculer : 6 000 ÷ 200.', 'Résultat : 30 € par couvert.', 'Proposer un levier : desserts et boissons chaudes pour l’augmenter.'],
    ['Définir avant d’analyser.', 'Toujours préciser l’unité des indicateurs.', 'Relier l’offre à la clientèle visée.'],
    ['Confondre chiffre d’affaires et bénéfice.', 'Confondre franchise et chaîne intégrée.', 'Oublier la saisonnalité.'],
    'Plumo a un ticket moyen record : il commande toujours le plateau de fromages en entier. 🧀');

  s('sthr-cuisine-1re', 'Techniques culinaires',
    ['Tailles : julienne (filaments), brunoise (petits dés), macédoine, paysanne, mirepoix ; ciseler sans écraser.',
     'Fonds blanc et brun ; roux ; sauces mères d’Escoffier : béchamel, velouté, espagnole, tomate, hollandaise.',
     'Cuissons : pocher, sauter, rôtir, griller, braiser, vapeur, sous vide ; réaction de Maillard.',
     'Émulsions (mayonnaise), blancs en neige, pâtes (brisée, choux, feuilletée), blanchir, déglacer.',
     'Brigade : chef, second, chefs de partie (saucier, garde-manger…), commis ; fiche technique et mise en place.'],
    'Réaliser une béchamel pour un gratin.',
    ['Préparer un roux blanc : beurre fondu et farine, cuits sans coloration.', 'Ajouter le lait froid en fouettant pour éviter les grumeaux.', 'Porter à ébullition et cuire quelques minutes en remuant.', 'Assaisonner (sel, poivre, muscade) et vérifier la consistance.'],
    ['Suivre la fiche technique.', 'Soigner la mise en place.', 'Goûter et rectifier l’assaisonnement.'],
    ['Confondre julienne et brunoise.', 'Verser un liquide chaud sur un roux chaud.', 'Saler fortement au début d’une réduction.'],
    'Plumo maîtrise la réaction de Maillard : dès qu’il sent une odeur de croûte dorée, il accourt. 🍞');

  s('sthr-service-1re', 'Service en salle, accueil et bar',
    ['Brigade de salle : maître d’hôtel, chefs de rang, commis, sommelier.',
     'Services : à l’assiette, à l’anglaise, à la française, au guéridon ; on sert et débarrasse par la droite.',
     'Étapes : mise en place, accueil, prise de commande (allergènes, cuissons), service, encaissement, prise de congé.',
     'Information sur les 14 allergènes majeurs obligatoire ; gestion des réclamations.',
     'Bar : expresso (arabica, robusta), thés et infusions, jus ; hygiène et présentation.'],
    'Un client signale que son plat est froid.',
    ['Écouter sans interrompre et s’excuser.', 'Proposer de réchauffer ou de refaire le plat rapidement.', 'Informer la cuisine et le maître d’hôtel.', 'Revenir vers le client pour vérifier sa satisfaction.'],
    ['Placer le client au centre.', 'Respecter l’ordre et le côté du service.', 'Transmettre clairement les informations à la cuisine.'],
    ['Oublier de demander les allergies.', 'Débarrasser avant que tous les convives aient fini.', 'Contredire un client devant la salle.'],
    'Plumo pratique le service au guéridon : il guette chaque table, au cas où une miette tomberait. 🍽️');

  s('sthr-hebergement-1re', 'Hébergement : réception, étages, indicateurs',
    ['Réception : check-in, check-out, réservations garanties, no-show, surbooking, PMS.',
     'Étages : gouvernante, recouches et départs, gestion du linge.',
     'Taux d’occupation = chambres occupées ÷ chambres disponibles × 100.',
     'Prix moyen = CA hébergement ÷ chambres occupées ; RevPAR = TO × prix moyen.',
     'Yield management, OTA et vente directe, taxe de séjour, sécurité incendie.'],
    'Un hôtel de 50 chambres en vend 40 pour 4 000 €. Calculer TO, prix moyen et RevPAR.',
    ['TO = 40 ÷ 50 × 100 = 80 %.', 'Prix moyen = 4 000 ÷ 40 = 100 €.', 'RevPAR = 4 000 ÷ 50 = 80 €.', 'Vérifier : 80 % × 100 € = 80 €.'],
    ['Distinguer chambres disponibles et occupées.', 'Vérifier chaque indicateur par un second calcul.', 'Interpréter : remplissage et prix ensemble.'],
    ['Inverser numérateur et dénominateur du TO.', 'Confondre prix moyen et RevPAR.', 'Oublier de transmettre les demandes clients entre équipes.'],
    'Plumo a un taux d’occupation de 100 % : le meilleur fauteuil est toujours pris, par lui. 🛋️');

  s('sthr-esae-1re', 'Nutriments, micro-organismes et environnement',
    ['Nutriments énergétiques : glucides et protéines (4 kcal/g), lipides (9 kcal/g) ; vitamines, minéraux, fibres, eau.',
     'Micro-organismes utiles (fermentations) ou dangereux (listeria, salmonelles) ; TIAC.',
     'Multiplication favorisée par chaleur modérée, humidité, nutriments, temps ; zone de risque entre +10 et +63 °C.',
     'Chaîne du froid ; surgelés à −18 °C ; cuisson à cœur.',
     'Environnement : gaspillage, biodéchets, produits de saison, circuits courts, énergie.'],
    'Calculer l’énergie apportée par 30 g de glucides, 10 g de protéines et 15 g de lipides.',
    ['Glucides : 30 × 4 = 120 kcal.', 'Protéines : 10 × 4 = 40 kcal.', 'Lipides : 15 × 9 = 135 kcal.', 'Total : 295 kcal.'],
    ['Retenir les coefficients énergétiques.', 'Relier facteurs de croissance et règles d’hygiène.', 'Penser au cycle complet de l’aliment.'],
    ['Croire que le froid tue toutes les bactéries.', 'Oublier que la listeria se multiplie au réfrigérateur.', 'Confondre DLC et DDM.'],
    'Plumo pratique la fermentation : posé sur le radiateur, il lève comme une pâte à brioche. 🥐');

  s('sthr-hygiene-1re', 'Hygiène, HACCP et sécurité au travail',
    ['HACCP : analyse des dangers et maîtrise des points critiques ; plan de maîtrise sanitaire.',
     'Marche en avant, séparation propre-sale, planches dédiées, contamination croisée.',
     'Liaison chaude ≥ +63 °C ; refroidissement rapide de +63 °C à +10 °C en moins de 2 h ; stockage entre 0 et +3 °C.',
     'Traçabilité, contrôle à réception, plats témoins, DLC, enregistrement des températures.',
     'Hygiène du personnel (mains, tenue, plaies) et prévention des risques (brûlures, coupures, chutes).'],
    'Des restes de rôti cuit doivent être servis froids le lendemain.',
    ['Refroidir en cellule de +63 °C à +10 °C à cœur en moins de 2 heures.', 'Filmer et étiqueter avec la date de fabrication.', 'Stocker entre 0 et +3 °C, sous les produits crus interdits au-dessus.', 'Servir dans le délai prévu par le plan de maîtrise sanitaire.'],
    ['Mesurer et noter les températures.', 'Respecter la marche en avant.', 'Se laver les mains à chaque changement de tâche.'],
    ['Laisser refroidir à température ambiante.', 'Recongeler un produit cru décongelé.', 'Mélanger des produits d’entretien.'],
    'Plumo applique la marche en avant : il avance toujours vers la gamelle, jamais en arrière. 🐾');

  s('sthr-gestion-tle', 'Coûts, prix et rentabilité',
    ['Coût matières, ratio matières (coût ÷ CA), coefficient multiplicateur, prix HT et TTC (TVA 10 % sur place, 20 % alcools).',
     'Charges fixes et variables ; marge sur coût variable ; seuil de rentabilité = charges fixes ÷ taux de marge.',
     'Stocks : inventaire, méthode premier entré premier sorti, écarts sur coût matières.',
     'Masse salariale, budget prévisionnel, investissements, capacité d’autofinancement.',
     'Tableau de bord et menu engineering pour piloter la carte.'],
    'Charges fixes : 12 000 € par mois ; taux de marge sur coût variable : 60 %. Seuil de rentabilité ?',
    ['Rappeler la formule : seuil = charges fixes ÷ taux de marge.', 'Calculer : 12 000 ÷ 0,60.', 'Résultat : 20 000 € de chiffre d’affaires mensuel.', 'Traduire : avec un ticket moyen de 25 €, 800 couverts par mois.'],
    ['Poser les formules avant les chiffres.', 'Distinguer HT et TTC.', 'Interpréter le résultat pour la décision.'],
    ['Confondre marge et bénéfice.', 'Appliquer la TVA sur un prix déjà TTC.', 'Oublier l’inventaire dans le coût matières.'],
    'Plumo a atteint son seuil de rentabilité : trois câlins reçus couvrent largement une sieste. 💶');

  s('sthr-mercatique-tle', 'Mercatique, distribution et e-réputation',
    ['Démarche : études, segmentation, ciblage, positionnement.',
     'Plan de marchéage : produit, prix, distribution, communication (et personnel, preuves physiques, processus).',
     'Distribution directe (site, téléphone) et indirecte (OTA, tour-opérateurs, commissions).',
     'E-réputation : avis clients, réponses professionnelles ; faux avis interdits ; RGPD et CRM.',
     'Fidélisation, prix différenciés, offres packagées, marketing expérientiel, tourisme durable.'],
    'Répondre à un avis : « Chambre bruyante, petit-déjeuner décevant. »',
    ['Remercier le client pour son retour.', 'Reconnaître les points soulevés sans se justifier longuement.', 'Présenter les mesures prises (chambres côté cour, nouveau buffet).', 'Inviter le client à revenir constater les améliorations.'],
    ['Relier chaque action à la cible.', 'Rester factuel et courtois en ligne.', 'Respecter la protection des données.'],
    ['Publier de faux avis.', 'Confondre segmentation et positionnement.', 'Oublier le coût des commissions.'],
    'Plumo a une e-réputation excellente : cinq étoiles, surtout pour la qualité de ses ronronnements. ⭐');

  s('sthr-rh-tle', 'Ressources humaines et droit du travail',
    ['Convention collective HCR ; contrats : CDI, CDD saisonnier, extra (CDD d’usage), apprentissage.',
     'Recrutement, intégration, formation continue, entretien professionnel.',
     'Planning, durées maximales et repos ; règles renforcées pour les moins de 18 ans.',
     'Avantages en nature repas, égalité professionnelle, pourboires facultatifs.',
     'Prévention des risques psychosociaux et du harcèlement ; management participatif ; turn-over.'],
    'Un hôtel de montagne doit renforcer son équipe pour l’hiver.',
    ['Identifier les postes et la période d’activité.', 'Choisir des contrats saisonniers adaptés.', 'Prévoir l’intégration : livret d’accueil, tuteur, règles d’hygiène.', 'Organiser un planning respectant repos et durées légales.'],
    ['Citer la règle juridique applicable.', 'Relier décisions RH et qualité de service.', 'Penser à la fidélisation des équipes.'],
    ['Confondre CDD saisonnier et CDI.', 'Oublier les règles spécifiques aux mineurs.', 'Croire que le pourboire est obligatoire.'],
    'Plumo a signé un contrat très particulier : nourri, logé, et payé en caresses. 📜');

  s('sthr-gastronomie-tle', 'Gastronomie, patrimoine et création culinaire',
    ['Grandes figures : Carême, Escoffier (Guide culinaire, brigade), Bocuse ; nouvelle cuisine.',
     'Repas gastronomique des Français au patrimoine immatériel de l’UNESCO.',
     'Signes de qualité : AOP, IGP, Label Rouge ; mention « fait maison ».',
     'Tendances : cuisine végétale, fusion, moléculaire ; saveurs dont l’umami.',
     'Création : thème, produits, techniques, fiche technique, coût, dressage, accord mets et boissons.'],
    'Créer un plat végétal de saison pour l’automne.',
    ['Choisir des produits : courge, lentilles, noisettes, champignons.', 'Associer textures (velouté, croustillant) et saveurs (umami des champignons).', 'Rédiger la fiche technique avec le coût portion.', 'Soigner le dressage et proposer un accord sans alcool.'],
    ['Partir d’une intention claire.', 'Vérifier faisabilité et coût.', 'Présenter la démarche à l’oral.'],
    ['Confondre AOP et Label Rouge.', 'Créer un plat irréalisable au service.', 'Négliger le dressage.'],
    'Plumo a inventé la cuisine moléculaire : il transforme chaque gâteau en molécules dispersées sur le sol. 🍰');

  s('sthr-boissons-tle', 'Boissons, sommellerie et consommation responsable',
    ['Vin : cépages, assemblage, appellations (AOC/AOP), millésime ; dégustation en trois étapes.',
     'Températures de service : blancs secs vers 8 à 12 °C, rouges souvent 14 à 18 °C, effervescents 6 à 8 °C.',
     'Carafer (aérer un vin jeune) et décanter (séparer un vin vieux de son dépôt) ; conservation couchée.',
     'Boissons sans alcool : eaux, jus, cafés, thés, infusions, cocktails sans alcool.',
     'Loi : vente d’alcool interdite aux mineurs, licences ; consommation responsable et refus de servir une personne ivre.'],
    'Un client mineur commande une boisson alcoolisée.',
    ['Refuser poliment en rappelant la loi.', 'Demander une pièce d’identité en cas de doute.', 'Proposer une alternative sans alcool attractive.', 'Informer le responsable si la situation se tend.'],
    ['Connaître la réglementation.', 'Conseiller en fonction du plat et du client.', 'Valoriser l’offre sans alcool.'],
    ['Confondre carafer et décanter.', 'Servir un vin blanc à température ambiante élevée.', 'Pousser à la consommation.'],
    'Plumo est sommelier de l’eau : il goûte chaque gamelle avec le plus grand sérieux. 💧');

  s('sthr-nutrition-tle', 'Nutrition, régimes et restauration durable',
    ['Équilibre alimentaire : variété, fruits, légumes, légumineuses, céréales complètes ; limiter sel, sucre, ultra-transformés.',
     'Lipides essentiels (oméga-3), besoins énergétiques selon l’âge et l’activité.',
     'Régimes particuliers : végétarien, sans gluten (maladie cœliaque), allergies ; éviter les contaminations.',
     'Restauration durable : gaspillage, empreinte carbone, emballages, tri des déchets, dons d’invendus.',
     'Restauration collective : produits durables et bio, option végétarienne ; carafe d’eau gratuite.'],
    'Réduire le gaspillage d’un self de 300 repas.',
    ['Peser les déchets par catégorie pendant une semaine.', 'Ajuster les portions et proposer des petites ou grandes faims.', 'Réutiliser les parures et cuisiner les produits proches de leur date.', 'Donner les invendus à une association en respectant l’hygiène.'],
    ['Partir de données mesurées.', 'Relier nutrition, environnement et coût.', 'Associer les convives aux actions.'],
    ['Supprimer toutes les matières grasses.', 'Oublier les contaminations au gluten.', 'Croire que trier suffit sans réduire.'],
    'Plumo est un champion antigaspillage : aucune croquette n’a jamais quitté sa gamelle sans être mangée. ♻️');
})();
