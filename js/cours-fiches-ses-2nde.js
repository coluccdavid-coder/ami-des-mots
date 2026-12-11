// Ami des mots — v13.79 : fiches de cours des cinq chapitres de SES de seconde (js/mat-ses-2nde.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('ses/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('ses-s-richesses', 'Comment crée-t-on des richesses et comment les mesure-t-on ?',
    ['Les producteurs : entreprises (production marchande), administrations publiques (production non marchande), associations de l’économie sociale et solidaire.', 'Produire, c’est combiner du travail et du capital ; le capital fixe sert plusieurs années, les consommations intermédiaires disparaissent dans la production.', 'Valeur ajoutée = chiffre d’affaires − consommations intermédiaires ; le PIB est la somme des valeurs ajoutées du pays.', 'La productivité mesure la production par travailleur ou par heure ; l’innovation l’augmente.', 'Le PIB a des limites : il oublie le travail domestique, le bénévolat et les dégâts écologiques ; l’IDH ajoute santé et éducation.'],
    'Une boulangerie vend pour 180 000 € de pain et achète 70 000 € de farine, d’électricité et d’emballages. Quelle richesse crée-t-elle ?',
    ['Repérer le chiffre d’affaires : 180 000 €.', 'Repérer les consommations intermédiaires : 70 000 €.', 'Calculer la valeur ajoutée : 180 000 − 70 000 = 110 000 €.', 'Interpréter : ces 110 000 € servent à payer les salaires, les impôts et à dégager un profit.'],
    ['Toujours distinguer une valeur de départ et une valeur d’arrivée avant un calcul.', 'Pour un taux de variation : (arrivée − départ) ÷ départ × 100.', 'Préciser qui produit et si la production est vendue ou non.'],
    ['Additionner les chiffres d’affaires au lieu des valeurs ajoutées : on compterait la farine deux fois.', 'Confondre capital fixe (machines) et consommations intermédiaires (farine).', 'Croire que le PIB mesure le bonheur.'],
    'Plumo a voulu calculer la valeur ajoutée de ses plumes. Résultat : magnifique, mais rien à vendre. 🪶');
  f('ses-s-prix', 'Comment se forment les prix sur un marché ?',
    ['Un marché réunit offreurs et demandeurs ; la demande baisse quand le prix monte, l’offre augmente quand le prix monte.', 'Le prix d’équilibre se lit au croisement des courbes : quantité offerte = quantité demandée.', 'Excès d’offre : le prix baisse ; excès de demande : le prix monte.', 'Un choc (gelée, mode, nouvelle technique) déplace une courbe et change l’équilibre.', 'L’État intervient : taxe, subvention, prix plancher (SMIC) ou plafond (encadrement des loyers).'],
    'Une gelée détruit une partie de la récolte de pommes. Que deviennent le prix et la quantité échangée ?',
    ['Identifier la courbe touchée : les producteurs ont moins de pommes, c’est l’offre qui baisse.', 'Déplacer la courbe d’offre vers la gauche.', 'Lire le nouvel équilibre : le prix monte, la quantité échangée diminue.', 'Conclure : la rareté fait monter le prix, toutes choses égales par ailleurs.'],
    ['Se demander d’abord : l’événement touche-t-il les vendeurs (offre) ou les acheteurs (demande) ?', 'Raisonner toutes choses égales par ailleurs.', 'Dessiner le graphique avant de répondre.'],
    ['Confondre « la demande augmente » (la courbe se déplace) et « la quantité demandée augmente » (on se déplace sur la courbe).', 'Sur le marché du travail, inverser : l’offre vient des travailleurs, la demande des entreprises.', 'Croire qu’un prix plafond bas fait apparaître plus de produits : il crée une pénurie.'],
    'Plumo a fixé le prix de ses câlins à zéro euro. Pénurie immédiate : il y a maintenant une file d’attente. 🤗');
  f('ses-s-socialisation', 'Comment devenons-nous des acteurs sociaux ?',
    ['La socialisation est le processus par lequel on apprend et intériorise les normes et les valeurs de la société.', 'Socialisation primaire (enfance : famille, école) et secondaire (vie adulte : travail, couple, associations).', 'Instances : famille, école, groupe de pairs, médias et réseaux sociaux.', 'La socialisation est différenciée selon le sexe et le milieu social.', 'Normes, valeurs, statuts, rôles et sanctions ; l’individu garde une marge de choix.'],
    'Pourquoi les filles et les garçons ne choisissent-ils pas toujours les mêmes sports ?',
    ['Repérer les instances en jeu : famille (cadeaux, encouragements), école, pairs, médias.', 'Montrer que les attentes diffèrent selon le sexe dès l’enfance.', 'Ajouter le milieu social : coût, habitudes familiales, accès aux clubs.', 'Nuancer : chacun peut faire d’autres choix, et les pratiques évoluent.'],
    ['Définir le mot clé avant de l’utiliser.', 'Illustrer chaque idée par un exemple concret de la vie quotidienne.', 'Nuancer : socialisation ne veut pas dire conditionnement total.'],
    ['Confondre norme (règle concrète) et valeur (idéal).', 'Croire que la socialisation s’arrête à la fin de l’enfance.', 'Expliquer les goûts par la seule génétique.'],
    'Plumo a été socialisé par trois humains, deux chats et un aspirateur robot. Ça explique beaucoup de choses. 🤖');
  f('ses-s-politique', 'Comment s’organise la vie politique ?',
    ['L’État exerce le pouvoir sur un territoire et une population ; en démocratie, ce pouvoir est limité par le droit.', 'Séparation des pouvoirs : législatif (Parlement), exécutif (président, gouvernement), judiciaire (juges).', 'Sous la Ve République : président élu au suffrage universel direct, gouvernement responsable devant l’Assemblée nationale.', 'Modes de scrutin : majoritaire (majorités stables) ou proportionnel (représentation fidèle des opinions).', 'Acteurs : partis politiques, groupes d’intérêt, médias, citoyens qui votent, militent ou manifestent.'],
    'Expliquer pourquoi le gouvernement peut être renversé par l’Assemblée nationale mais pas par le Sénat.',
    ['Rappeler que le gouvernement est responsable devant le Parlement : c’est un trait du régime parlementaire.', 'Préciser que la motion de censure est votée par l’Assemblée nationale, élue directement par les citoyens.', 'Indiquer que le Sénat, élu au suffrage indirect, représente les collectivités territoriales.', 'Conclure : la légitimité du suffrage universel direct donne ce pouvoir aux députés.'],
    ['Nommer précisément l’institution et son mode de désignation.', 'Relier chaque institution à l’un des trois pouvoirs.', 'Comparer avec un autre régime, comme les États-Unis.'],
    ['Confondre Parlement (Assemblée + Sénat) et gouvernement.', 'Croire que le président vote les lois.', 'Confondre parti politique et groupe d’intérêt.'],
    'Plumo s’est présenté aux élections du poulailler. Programme : plus de graines, moins de réveils à l’aube. Élu au premier tour. 🐔');
  f('ses-s-diplome', 'Quelles relations entre le diplôme, l’emploi et le salaire ?',
    ['Le diplôme protège du chômage : les diplômés du supérieur ont le taux de chômage le plus faible.', 'Il est associé en moyenne à un salaire plus élevé : théorie du capital humain (Becker) et du signal.', 'Mais d’autres facteurs comptent : secteur, expérience, sexe, réseau, origine sociale, région.', 'Le diplôme ne garantit pas tout : déclassement, inflation des diplômes, emplois précaires.', 'Calculs utiles : taux de chômage = chômeurs ÷ population active ; coefficient multiplicateur = arrivée ÷ départ.'],
    'Un tableau montre 15 % de chômage chez les non-diplômés et 5 % chez les diplômés du supérieur. Que peut-on en conclure ?',
    ['Lire les données : le taux est trois fois plus élevé chez les non-diplômés.', 'Interpréter : le diplôme protège du chômage.', 'Expliquer : capital humain et signal envoyé aux employeurs.', 'Nuancer : corrélation n’est pas causalité ; l’origine sociale joue aussi.'],
    ['Lire un tableau en citant les chiffres avec leur unité.', 'Distinguer écart en points et rapport (« trois fois plus »).', 'Toujours nuancer un lien statistique.'],
    ['Calculer le taux de chômage sur toute la population au lieu de la population active.', 'Confondre corrélation et causalité.', 'Croire qu’un diplôme garantit un emploi.'],
    'Plumo a obtenu un diplôme de sieste avancée. Le marché de l’emploi n’a pas encore suivi. 🎓');
})();
