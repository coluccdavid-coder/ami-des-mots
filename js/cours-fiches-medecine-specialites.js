// Ami des mots — v13.9 : fiches de cours des deux chapitres nouveaux de « Médecine clinique » (js/mat-medecine-grands.js) :
// épidémies et pandémies, histoire de la médecine ; v13.10 : chirurgie et anesthésie (js/mat-medecine-grands-2.js) ;
// v13.11 : pharmacologie, les médicaments qui ont changé l’histoire (js/mat-medecine-grands-3.js). Connaissances générales, jamais un avis médical personnel.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('medecine-clinique/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('epidemies', 'Épidémies et pandémies : de la peste à la Covid-19, vaccins et épidémiologie',
    ['Endémie (toujours présente dans une région), épidémie (hausse brutale des cas), pandémie (épidémie étendue à plusieurs continents).',
     'R0 : nombre moyen de personnes contaminées par un malade dans une population sans immunité ; au-dessus de 1 l’épidémie s’étend, en dessous elle recule ; seuil d’immunité collective ≈ 1 − 1/R0.',
     'Grandes épidémies : Peste noire (1347-1352, Yersinia pestis, puces des rats), choléra (eau, John Snow en 1854), grippe « espagnole » (1918-1919, H1N1), VIH (identifié en 1983), Ebola (2014-2016), Covid-19.',
     'Vaccins : variolisation, puis vaccine de Jenner (1796), rage de Pasteur (1885), BCG (1921), polio de Salk (1955), ARN messager (2020) ; la variole est éradiquée depuis 1980.',
     'Moyens de lutte : hygiène des mains (Semmelweis, 1847), isolement et quarantaine (40 jours à l’origine), lutte contre les vecteurs (moustiques, puces), antibiotiques pour les bactéries seulement.'],
    'Une maladie a un R0 de 4. Quelle part de la population faut-il immuniser pour stopper sa circulation ?',
    ['Écrire le seuil d’immunité collective : 1 − 1/R0.', 'Remplacer R0 par 4 : 1 − 1/4 = 3/4.', 'Convertir en pourcentage : 75 %.', 'Conclure : il faut qu’au moins 75 % de la population soit immunisée ; pour la rougeole, avec un R0 de 12 à 18, il en faut environ 95 %.'],
    ['Classer chaque microbe : bactérie (antibiotiques possibles), virus, parasite, champignon.', 'Pour une épidémie historique, retenir le microbe, le mode de transmission et la date.', 'Toujours relier R0 et couverture vaccinale.'],
    ['Croire que les antibiotiques soignent les virus.', 'Confondre incubation (avant les symptômes) et contagiosité : on peut transmettre avant d’être malade.', 'Penser qu’une pandémie est forcément plus grave qu’une épidémie : c’est l’étendue qui compte.'],
    'Plumo a voulu mettre son rhume en quarantaine pendant 40 jours. Le rhume est parti au bout de 7. 🤧');

  f('histoire-medecine', 'Histoire de la médecine : grands médecins et grandes découvertes',
    ['Antiquité : Hippocrate (causes naturelles des maladies, serment, « d’abord ne pas nuire »), Galien (Rome, théorie des humeurs).',
     'Moyen Âge et Renaissance : Avicenne et son Canon (vers 1025), Vésale et la Fabrica (1543), Ambroise Paré (ligature des vaisseaux), Harvey et la circulation (1628).',
     'XIXe siècle : Laennec (stéthoscope, 1816), Semmelweis (lavage des mains), Claude Bernard (médecine expérimentale), Pasteur et Koch (microbes), Lister (antisepsie), Röntgen (rayons X, 1895).',
     'XXe siècle : Landsteiner (groupes sanguins, 1901), insuline (1921), sulfamides (1935) puis pénicilline (Fleming, Florey, Chain), greffes (rein 1954, cœur 1967), double hélice de l’ADN (1953).',
     'Méthode : de l’autorité des anciens à la preuve, avec James Lind (scorbut, 1747) puis les essais randomisés en double aveugle et les méta-analyses.'],
    'Range dans l’ordre : rayons X, circulation du sang, stéthoscope, insuline.',
    ['Repérer les dates : circulation (Harvey, 1628), stéthoscope (Laennec, 1816), rayons X (Röntgen, 1895), insuline (Banting et Best, 1921).', 'Classer du plus ancien au plus récent.', 'Ordre : circulation, stéthoscope, rayons X, insuline.', 'Vérifier en situant chaque découverte dans son siècle : XVIIe, XIXe, fin XIXe, XXe.'],
    ['Associer chaque nom à une découverte et à une date.', 'Grouper par siècle pour mémoriser.', 'Se demander à chaque fois : qu’est-ce que cette découverte a changé pour les malades ?'],
    ['Confondre Pasteur (vaccins, microbes) et Lister (antisepsie en chirurgie).', 'Attribuer la vaccination à Pasteur : c’est Jenner, en 1796, contre la variole.', 'Oublier Rosalind Franklin dans la découverte de la double hélice.'],
    'Plumo a voulu ausculter un livre d’histoire avec un stéthoscope. Il n’a entendu que des pages tourner. 📖');
  f('chirurgie-anesthesie', 'Chirurgie et anesthésie : grandes premières et sécurité au bloc',
    ['Anesthésie générale : éther (Morton, 1846), chloroforme (Simpson, 1847 ; John Snow pour la reine Victoria, 1853), curare (Griffith, 1942) ; anesthésie locale à la cocaïne (Koller, 1884) puis lidocaïne ; rachianesthésie (Bier, 1898).',
     'Asepsie et hygiène : antisepsie de Lister (1867), autoclave de Chamberland (1879), gants de Halsted (vers 1890), check-list de l’OMS (2008, obligatoire en France depuis 2010).',
     'Grandes premières : gastrectomie (Billroth, 1881), thyroïde (Kocher, Nobel 1909), cœur-poumon artificiel (Gibbon, 1953), cœlioscopie de la vésicule (Mouret, 1987), téléchirurgie Lindbergh (2001), greffe de visage (Amiens, 2005).',
     'Avant l’anesthésie : consultation obligatoire pour une intervention programmée, score ASA (I à VI), jeûne (risque d’inhalation, syndrome de Mendelson), recherche d’antécédents (hyperthermie maligne, traitée par dantrolène).',
     'Après l’opération : lever précoce (moins de phlébites, d’infections pulmonaires et d’escarres), douleur traitée (PCA), récupération améliorée (RAAC) ; en urgence de masse, triage par gravité hérité de Larrey.'],
    'Un patient doit être opéré demain. Quelles vérifications de sécurité vont jalonner son parcours ?',
    ['La veille ou avant : consultation d’anesthésie, classe ASA, antécédents personnels et familiaux, consignes de jeûne.', 'En salle, avant l’endormissement : identité, site et côté à opérer, allergies, matériel (premier temps de la check-list).', 'Avant l’incision puis avant la sortie de salle : pause de l’équipe, compte des compresses et instruments, consignes de suite.', 'Après : surveillance en salle de réveil, douleur contrôlée, lever précoce et prévention des thromboses.'],
    ['Classer chaque découverte : endormir (anesthésie), éviter les microbes (asepsie), opérer mieux (techniques), sécuriser (check-list, ASA).', 'Retenir une date et un nom par grande étape.', 'Pour chaque règle de sécurité, savoir quel risque elle prévient.'],
    ['Confondre antisepsie (détruire les microbes) et asepsie (empêcher leur arrivée).', 'Croire que le jeûne sert à perdre du poids : il protège les poumons.', 'Attribuer le chloroforme à Morton : lui, c’est l’éther ; le chloroforme, c’est Simpson.'],
    'Plumo a voulu faire la check-list du bloc pour son goûter. Identité : biscuit. Côté : gauche. Il l’a mangé quand même. 🍪');

  f('pharmacologie-histoire', 'Pharmacologie : les médicaments qui ont changé l’histoire',
    ['Des plantes aux molécules : morphine isolée de l’opium (Sertürner, 1804), quinine du quinquina (Pelletier et Caventou, 1820), aspirine dérivée du saule (Hoffmann, 1897), digitale (Withering, 1785).',
     'Les anti-infectieux et au-delà : sulfamides (1935), pénicilline, AZT (1987) puis trithérapies (1996), ivermectine et artémisinine (Nobel 2015), ciclosporine contre le rejet (1972).',
     'Les grands médicaments du cœur et du métabolisme : bêtabloquants (James Black), statines (Akira Endo, 1976), héparine (1916), warfarine née du mélilot moisi.',
     'La sécurité : la thalidomide (années 1960) puis le Mediator (2009) ont renforcé la pharmacovigilance ; essais en phases I à IV ; patients et soignants peuvent déclarer les effets indésirables.',
     'Bien utiliser : générique bioéquivalent, interactions (pamplemousse et CYP3A4), surdosage de paracétamol dangereux pour le foie ; toujours suivre la prescription et la notice.'],
    'Un nouveau médicament est découvert dans un laboratoire. Quelles étapes avant qu’il soit prescrit, puis après ?',
    ['Études précliniques en laboratoire (cellules, animaux) : efficacité possible et toxicité.', 'Phase I (tolérance, dose) chez quelques personnes, puis phase II (dose et premiers signes d’efficacité), puis phase III (comparaison sur un grand nombre de patients).', 'Autorisation de mise sur le marché par les autorités de santé, avec une notice.', 'Phase IV : pharmacovigilance ; les déclarations d’effets indésirables peuvent conduire à modifier la notice ou à retirer le médicament.'],
    ['Pour chaque médicament : origine (plante, champignon, synthèse), découvreur, date, maladie traitée.', 'Relier chaque scandale à la règle de sécurité qu’il a fait naître.', 'Retenir le mécanisme en une phrase : ce que la molécule bloque ou remplace.'],
    ['Croire qu’un produit « naturel » est forcément sans danger : la digitale et la morphine viennent de plantes.', 'Penser qu’un générique est moins efficace : il est bioéquivalent.', 'Oublier qu’un même principe actif peut se cacher dans plusieurs produits : attention aux surdosages.'],
    'Plumo a lu la notice de son sirop en entier. Il a découvert qu’il fallait aussi lire la date de péremption. Le sirop datait des dinosaures. 🦕');
})();
