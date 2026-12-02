// Ami des mots — v12.10 : fiches de cours des 6 nouveaux chapitres de SVT du collège (js/mat-svt-college-2.js).
// La vanne de Plumo taquine la confusion, jamais l’élève.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('svt/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('svt-c4-nutrition', 'Alimentation, digestion et microbiote',
    ['La digestion transforme les aliments en nutriments grâce à des actions mécaniques (dents, estomac) et chimiques (enzymes).',
     'Amidon → glucose (amylase de la salive et du pancréas) ; protéines → acides aminés ; lipides → acides gras et glycérol (aidés par la bile du foie).',
     'Les nutriments passent dans la circulation au niveau de l’intestin grêle, dont les villosités offrent une immense surface.',
     'Le microbiote (bactéries de l’intestin) aide à digérer les fibres et protège contre des microbes.',
     'Une alimentation variée couvre les besoins : glucides (énergie), protéines (construction), lipides, fibres, vitamines, calcium, fer.'],
    'Comment prouver que la salive digère l’amidon ?', ['Tube 1 : amidon + salive à 37 °C ; tube 2 (témoin) : amidon + eau à 37 °C.', 'Après 10 minutes, on ajoute de l’eau iodée.', 'Tube 1 : pas de couleur bleu-noir ; tube 2 : bleu-noir.', 'Conclusion : la salive a transformé l’amidon.'],
    ['Pour chaque aliment, cherche le nutriment obtenu.', 'Repère l’organe où agit chaque suc digestif.', 'Dans une expérience, compare toujours au témoin.'],
    ['Croire que les aliments passent par le foie.', 'Confondre le foie (fabrique la bile) et la vésicule (la stocke).', 'Oublier le tube témoin.'],
    'Plumo pensait que l’intestin grêle était petit. Il l’a déplié : il mesure plusieurs mètres. Il a dû appeler des renforts. 🦉');

  f('svt-c4-respiration', 'Respiration, circulation et effort',
    ['Dans les alvéoles pulmonaires, le dioxygène passe de l’air vers le sang et le dioxyde de carbone fait le trajet inverse.',
     'Le cœur (4 cavités) propulse le sang : les artères partent du cœur, les veines y reviennent, les capillaires permettent les échanges.',
     'La circulation est double : cœur → poumons → cœur → organes → cœur.',
     'Les cellules respirent : glucose + dioxygène → énergie + dioxyde de carbone + eau.',
     'À l’effort, fréquences cardiaque et respiratoire augmentent pour approvisionner les muscles ; le tabac abîme alvéoles et vaisseaux.'],
    'Pourquoi le cœur bat-il plus vite pendant une course ?', ['Les muscles travaillent plus et ont besoin de plus d’énergie.', 'Ils consomment plus de dioxygène et de glucose.', 'Le cœur accélère pour leur en apporter davantage.', 'La respiration accélère aussi pour renouveler l’air des poumons.'],
    ['Suis le trajet du dioxygène de l’air jusqu’à la cellule.', 'Retiens : artère = part du cœur ; veine = revient au cœur.', 'Pour l’eau de chaux : trouble = dioxyde de carbone.'],
    ['Croire que les artères transportent toujours du sang riche en dioxygène (l’artère pulmonaire, non).', 'Confondre ventilation (poumons) et respiration cellulaire.', 'Penser que l’air expiré ne contient plus de dioxygène.'],
    'Plumo a voulu courir un marathon en retenant sa respiration. Il a fait 12 mètres. Record personnel quand même. 🏃');

  f('svt-c4-reproduction', 'Puberté, reproduction et contraception',
    ['La puberté rend l’organisme capable de se reproduire ; elle est déclenchée par des hormones commandées par le cerveau (hypophyse).',
     'Les testicules produisent spermatozoïdes et testostérone ; les ovaires produisent ovocytes et hormones féminines, de façon cyclique.',
     'Fécondation dans une trompe ; l’embryon s’implante dans l’utérus ; le placenta assure les échanges avec la mère ; grossesse d’environ 9 mois.',
     'Cycle d’environ 28 jours : règles au début, ovulation vers le milieu.',
     'Contraception : pilule, stérilet, implant, préservatif ; seul le préservatif protège aussi des IST ; le dépistage est simple et gratuit dans de nombreux centres.'],
    'Pourquoi un enfant hérite-t-il de 46 chromosomes ?', ['Le spermatozoïde apporte 23 chromosomes.', 'L’ovocyte apporte 23 chromosomes.', 'La fécondation les réunit : 23 + 23 = 46.', 'Le chromosome X ou Y du spermatozoïde détermine le sexe génétique.'],
    ['Associe chaque organe à sa fonction (produire, conduire, accueillir).', 'Situe les événements sur le cycle (règles, ovulation).', 'Pour la contraception, distingue « éviter une grossesse » et « se protéger des IST ».'],
    ['Placer la fécondation dans l’utérus.', 'Croire que la pilule protège des IST.', 'Penser que tout le monde vit la puberté au même âge.'],
    'Plumo a demandé où naissent les bébés hiboux. Réponse : dans un œuf. Il a trouvé ça beaucoup plus simple. 🥚');

  f('svt-c4-nerveux', 'Système nerveux, sens et hygiène de vie',
    ['Chaîne nerveuse : récepteur (organe des sens) → nerf sensitif → centre nerveux (cerveau, moelle épinière) → nerf moteur → effecteur (muscle).',
     'Le message nerveux est électrique le long des neurones et chimique au niveau des synapses.',
     'Un réflexe est involontaire et passe par la moelle épinière ; un mouvement volontaire est décidé par le cerveau.',
     'Alcool, drogues, manque de sommeil et sons trop forts perturbent ou abîment le système nerveux ; les cellules de l’oreille ne repoussent pas.',
     'Le cerveau est plastique : apprendre et s’entraîner renforcent les connexions entre neurones.'],
    'Que se passe-t-il quand tu retires ta main d’un objet brûlant ?', ['Récepteurs de la peau : ils détectent la chaleur.', 'Nerf sensitif : il conduit le message vers la moelle épinière.', 'Moelle épinière : elle envoie aussitôt un ordre par un nerf moteur.', 'Muscle du bras : il se contracte, la main se retire (réflexe).'],
    ['Dessine la chaîne nerveuse avec des flèches.', 'Repère si la réponse est volontaire (cerveau) ou réflexe (moelle).', 'Relie chaque comportement à risque à son effet sur les neurones.'],
    ['Confondre nerf sensitif et nerf moteur.', 'Croire que le message nerveux voyage dans les vaisseaux.', 'Penser que les écrans le soir aident à dormir.'],
    'Plumo dort 18 heures par jour. Il dit que c’est pour la plasticité cérébrale. Ses parents ne sont pas convaincus. 😴');

  f('svt-c4-geologie', 'Séismes, volcans, plaques et risques',
    ['Séisme : rupture brutale de roches en profondeur (foyer) ; l’épicentre est à la verticale, en surface ; la magnitude mesure l’énergie libérée.',
     'Volcans : éruptions effusives (lave fluide, coulées) ou explosives (lave visqueuse, nuées ardentes).',
     'La lithosphère est découpée en plaques qui bougent de quelques centimètres par an : écartement aux dorsales, subduction, collision.',
     'Volcans et séismes se concentrent aux frontières des plaques (ceinture de feu du Pacifique).',
     'Risque = aléa × enjeux ; on ne prévoit pas les séismes, mais on s’y prépare (constructions parasismiques, consignes, alertes).'],
    'Pourquoi le Japon connaît-il beaucoup de séismes et de volcans ?', ['Situer le Japon sur une carte des plaques.', 'Constater qu’il est à la frontière de plusieurs plaques.', 'Une plaque océanique y plonge sous une autre : subduction.', 'La subduction provoque séismes et volcans explosifs.'],
    ['Distingue foyer (en profondeur) et épicentre (en surface).', 'Associe chaque frontière de plaques à son mouvement.', 'Pour un risque, cherche l’aléa ET les enjeux.'],
    ['Confondre magnitude (énergie) et intensité (dégâts).', 'Croire qu’on peut prévoir la date d’un séisme.', 'Prendre l’ascenseur pendant les secousses.'],
    'Plumo a voulu arrêter la dérive des continents avec son aile. Les plaques ont continué, à 2 cm par an. Il n’a rien senti. 🌍');

  f('svt-c4-environnement', 'Écosystèmes, biodiversité, climat et action humaine',
    ['Un écosystème réunit un milieu et des êtres vivants en relation : producteurs (végétaux), consommateurs, décomposeurs.',
     'La biodiversité s’étudie à trois échelles : écosystèmes, espèces, gènes.',
     'L’effet de serre naturel rend la Terre habitable ; nos émissions de CO₂ le renforcent et réchauffent le climat (montée des mers, événements extrêmes).',
     'Menaces : destruction et fragmentation des habitats, pollutions (pesticides), espèces exotiques envahissantes, surexploitation, changement climatique.',
     'Solutions : corridors écologiques, énergies renouvelables, agriculture plus durable, compostage, protection des forêts (puits de carbone).'],
    'Construis une chaîne alimentaire de forêt.', ['Producteur : le chêne (ses feuilles et glands).', 'Consommateur primaire : l’écureuil mange les glands.', 'Consommateur secondaire : la martre mange l’écureuil.', 'Chaîne : chêne → écureuil → martre (la flèche signifie « est mangé par »).'],
    ['Commence toujours une chaîne par un végétal chlorophyllien.', 'Distingue météo (quelques jours) et climat (30 ans et plus).', 'Pour une menace, propose une action concrète qui la réduit.'],
    ['Inverser le sens des flèches.', 'Confondre effet de serre et trou dans la couche d’ozone.', 'Croire qu’un hiver froid contredit le réchauffement climatique.'],
    'Plumo a voulu planter une forêt pour stocker du carbone. Il a commencé par un gland. C’est un début, et c’est comme ça qu’on fait. 🌳');
})();
