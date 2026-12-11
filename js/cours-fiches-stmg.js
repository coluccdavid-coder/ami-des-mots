// Ami des mots — v13.86 : fiches de cours de STMG (1re), une par chapitre de js/mat-stmg.js.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('stmg/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('stmg-mana-1re', 'Management de 1re : organisations, diagnostic et choix stratégiques',
    ['Une organisation coordonne l’action de plusieurs personnes vers des objectifs : entreprise (but lucratif), organisation publique (intérêt général), association (but non lucratif).', 'Le management dirige l’organisation : fixer des objectifs, organiser, décider, animer, contrôler.', 'Les décisions sont stratégiques (long terme), tactiques (moyen terme) ou opérationnelles (court terme).', 'Le diagnostic stratégique croise l’interne (forces, faiblesses) et l’externe (opportunités, menaces, analyse PESTEL) : c’est la matrice SWOT.', 'Choix stratégiques : domination par les coûts, différenciation, internationalisation, externalisation ; la RSE intègre les enjeux sociaux et environnementaux.'],
    'Une petite chaîne de cafés veut ouvrir des boutiques à l’étranger. Réalise son diagnostic.',
    ['Repérer les forces internes : recettes originales, marque connue localement.', 'Repérer les faiblesses : peu de trésorerie, aucune expérience à l’étranger.', 'Analyser l’environnement avec PESTEL : goûts des consommateurs, réglementation, concurrence.', 'Conclure : une internationalisation prudente, en partenariat, peut s’appuyer sur la différenciation.'],
    ['Classer chaque élément : interne ou externe, favorable ou défavorable.', 'Toujours justifier un choix stratégique par le diagnostic.', 'Formuler les objectifs de manière SMART.'],
    ['Confondre une menace (externe) avec une faiblesse (interne).', 'Croire qu’une association ne peut pas avoir de stratégie.', 'Confondre décision stratégique et décision opérationnelle.'],
    'Plumo a fait le SWOT de sa chambre : force, le lit ; faiblesse, le rangement ; menace, la visite surprise de sa mère. 🛏️');

  f('stmg-sgn-1re', 'Sciences de gestion et numérique de 1re',
    ['Valeur ajoutée = chiffre d’affaires − consommations intermédiaires ; elle est partagée entre les acteurs.', 'Le bilan montre, à une date donnée, l’actif (ce que l’entreprise possède) et le passif (comment c’est financé) ; le compte de résultat compare produits et charges.', 'Charges fixes et variables permettent de calculer le seuil de rentabilité ; la trésorerie mesure l’argent disponible tout de suite.', 'Une donnée devient information quand elle est mise en forme et interprétée ; les données personnelles sont protégées par le RGPD et la CNIL.', 'Le système d’information s’appuie sur des outils numériques : PGI, cloud, tableaux de bord, travail collaboratif (intelligence collective).'],
    'Un commerce achète un article 30 € et le vend 50 €. Ses charges fixes sont de 6 000 € par mois. Combien d’articles doit-il vendre pour atteindre son seuil de rentabilité ?',
    ['Calculer la marge par article : 50 − 30 = 20 €.', 'Diviser les charges fixes par la marge unitaire : 6 000 ÷ 20 = 300.', 'Interpréter : à partir de 300 articles vendus dans le mois, le commerce fait un bénéfice.', 'Vérifier : 300 × 20 = 6 000 €, les charges fixes sont couvertes.'],
    ['Toujours écrire la formule avant de calculer.', 'Distinguer une grandeur à une date (bilan, trésorerie) et une grandeur sur une période (résultat, chiffre d’affaires).', 'Lire un tableau de bord en cherchant les écarts entre prévu et réalisé.'],
    ['Confondre chiffre d’affaires et bénéfice.', 'Confondre salaire net et coût du travail.', 'Croire qu’une entreprise rentable a forcément de la trésorerie.'],
    'Plumo a calculé son seuil de rentabilité pour sa vente de limonade : il doit vendre 300 verres. Il en a déjà bu 12. 🍋');

  f('stmg-droit-1re', 'Droit de 1re : règle de droit, litiges, personnes et droits',
    ['La règle de droit est générale, impersonnelle, obligatoire et sanctionnée par l’État ; la règle morale relève de la conscience.', 'Hiérarchie des normes : Constitution, traités, lois, règlements ; la jurisprudence précise l’interprétation du droit.', 'Un litige se règle à l’amiable (négociation, médiation, conciliation) ou devant le juge : tribunal judiciaire, conseil de prud’hommes, tribunal de commerce… La preuve incombe à celui qui réclame.', 'Les personnes juridiques sont physiques ou morales ; la capacité peut être limitée (mineur, majeur protégé par curatelle ou tutelle) ; chacun a un patrimoine.', 'Droits extrapatrimoniaux (vie privée, image) et droit de propriété (usus, fructus, abusus), y compris sur les biens incorporels : marques, brevets, œuvres.'],
    'Léa, 17 ans, achète seule une moto de 8 000 €. Ses parents veulent annuler la vente. Analyse la situation.',
    ['Qualifier les faits : une mineure non émancipée conclut un contrat important.', 'Rappeler la règle : un mineur non émancipé est en principe incapable d’accomplir seul les actes graves.', 'Appliquer : un achat de 8 000 € n’est pas un acte courant de la vie quotidienne.', 'Conclure : les parents, représentants légaux, peuvent demander la nullité du contrat.'],
    ['Suivre la méthode : faits, problème de droit, règle, application, solution.', 'Citer la source de la règle (Code civil, loi, jurisprudence).', 'Employer le vocabulaire juridique exact.'],
    ['Confondre personnalité juridique et capacité.', 'Confondre médiation (le tiers aide) et jugement (le juge tranche).', 'Oublier que le règlement intérieur doit respecter les normes supérieures.'],
    'Plumo a voulu breveter sa sieste. L’INPI lui a répondu que l’invention n’était pas nouvelle. 😴');

  f('stmg-eco-1re', 'Économie de 1re : agents, richesse, revenus, financement, concurrence',
    ['Les ressources sont rares : chaque choix a un coût d’opportunité ; les agents (ménages, entreprises, administrations, institutions financières, reste du monde) échangent sur des marchés.', 'La production combine travail et capital ; le PIB additionne les valeurs ajoutées, avec des limites (travail domestique, environnement).', 'Les revenus primaires sont corrigés par la redistribution ; le revenu disponible se partage entre consommation et épargne.', 'Le financement peut être interne (autofinancement) ou externe : indirect (crédit bancaire) ou direct (actions, obligations).', 'La concurrence varie selon les marchés (concurrence, oligopole, monopole) ; les ententes sont interdites ; innover permet d’échapper à la concurrence par les prix.'],
    'Un ménage a un revenu disponible de 2 500 € par mois et consomme 2 200 €. Calcule son taux d’épargne.',
    ['Calculer l’épargne : 2 500 − 2 200 = 300 €.', 'Appliquer la formule : 300 ÷ 2 500 × 100.', 'Résultat : 12 %.', 'Interpréter : le ménage met de côté 12 € sur 100 € de revenu disponible.'],
    ['Lire un taux comme une part sur 100.', 'Distinguer valeur (en euros) et volume (corrigé de la hausse des prix).', 'Relier chaque notion à un exemple concret.'],
    ['Confondre revenu disponible et salaire brut.', 'Confondre inflation et hausse du prix d’un seul produit.', 'Croire que le PIB mesure le bien-être.'],
    'Plumo a calculé le coût d’opportunité de ses devoirs : un épisode de série. Il a quand même fait ses devoirs, il est très fier. 📺');
})();
