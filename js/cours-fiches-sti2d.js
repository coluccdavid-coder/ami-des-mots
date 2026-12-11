// Ami des mots — v13.89 : fiches de cours de STI2D, une par chapitre de js/mat-sti2d.js.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('sti2d/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('sti2d-it-1re', 'Innovation technologique de 1re : projet et prototypage',
    ['Un projet part d’un besoin (bête à cornes) formalisé dans un cahier des charges : fonctions, critères, niveaux, contraintes.', 'La créativité (remue-méninges) produit des solutions ; l’analyse de la valeur cherche à satisfaire le besoin au meilleur coût.', 'L’innovation peut être incrémentale (amélioration) ou de rupture (nouveaux usages).', 'On conçoit en CAO, on simule sur une maquette numérique, puis on prototype au FabLab : impression 3D, découpe laser, microcontrôleur.', 'Un système réagit à son environnement grâce à des capteurs (mesure) et des actionneurs (action), pilotés par un programme.'],
    'Ta classe veut concevoir un distributeur de croquettes connecté pour un chat. Comment démarrer le projet ?',
    ['Exprimer le besoin : à qui ? (le propriétaire) ; sur quoi ? (la ration du chat) ; dans quel but ? (le nourrir à heure fixe).', 'Rédiger le cahier des charges : quantité, horaires, autonomie, sécurité, coût.', 'Chercher des solutions en remue-méninges, puis choisir avec l’analyse de la valeur.', 'Modéliser en CAO, imprimer un prototype en 3D, programmer un microcontrôleur avec un capteur et un moteur.'],
    ['Partir toujours du besoin, pas de la solution.', 'Planifier avec un diagramme de Gantt et faire des revues de projet.', 'Tester le prototype par rapport aux critères du cahier des charges.'],
    ['Confondre capteur (il mesure) et actionneur (il agit).', 'Confondre fonction principale et fonction contrainte.', 'Oublier l’ergonomie et la fin de vie du produit.'],
    'Plumo a conçu un réveil qui recule de cinq minutes quand on appuie dessus. Le cahier des charges disait l’inverse. ⏰');

  f('sti2d-i2d-1re', 'Ingénierie et développement durable de 1re',
    ['Tout produit agit sur le triptyque matière, énergie, information.', 'La chaîne de puissance alimente, distribue, convertit et transmet ; la chaîne d’information acquiert, traite et communique.', 'Rendement η = puissance utile ÷ puissance absorbée, toujours inférieur à 1 ; P = U × I en courant continu ; l’énergie se facture en kWh.', 'L’analyse du cycle de vie (ACV) évalue les impacts de l’extraction à la fin de vie : empreinte carbone, énergie grise, recyclage.', 'Matériaux (composites, isolants), énergies renouvelables, bâtiments à énergie positive et objets connectés sont au cœur du développement durable ; SysML sert à modéliser les systèmes.'],
    'Une trottinette électrique absorbe 360 W sur sa batterie et fournit 288 W au niveau de la roue. Calcule le rendement et les pertes.',
    ['Écrire la formule : η = Pu ÷ Pa.', 'Calculer : 288 ÷ 360 = 0,8, soit 80 %.', 'Calculer les pertes : 360 − 288 = 72 W.', 'Interpréter : les pertes sont surtout de la chaleur dans le moteur et le variateur.'],
    ['Toujours vérifier les unités (W, V, A, kWh, J).', 'Identifier chaque bloc d’une chaîne de puissance ou d’information.', 'Comparer deux solutions avec des critères environnementaux chiffrés.'],
    ['Annoncer un rendement supérieur à 100 %.', 'Confondre puissance (W) et énergie (Wh ou J).', 'Oublier l’énergie grise dans le bilan d’un produit.'],
    'Plumo a calculé le rendement de sa sieste : 100 % d’énergie absorbée en goûter, 0 % d’énergie utile. 😴');

  f('sti2d-2i2d-tle', '2I2D de terminale : énergie, mécanique, réseaux, simulation',
    ['Gérer l’énergie : stockage (batteries, STEP), conversion (onduleur, variateur, éolienne), efficacité énergétique, réseaux intelligents.', 'Contrôler : un système asservi compare sa sortie à la consigne et corrige l’écart.', 'Dimensionner : la contrainte (en MPa) doit rester sous la limite élastique, avec un coefficient de sécurité.', 'Communiquer : adresses IP, protocoles, objets connectés ; le réseau électrique européen est à 50 Hz.', 'Simuler puis mesurer : l’écart entre le simulé et le réel permet d’améliorer le modèle ; jumeau numérique et maintenance prédictive exploitent les données.'],
    'Une pièce subit une contrainte de 40 MPa ; son matériau a une limite élastique de 200 MPa. Le coefficient de sécurité demandé est 3. La pièce convient-elle ?',
    ['Calculer le coefficient réel : 200 ÷ 40 = 5.', 'Comparer : 5 est supérieur au coefficient demandé, 3.', 'Conclure : la pièce résiste avec une bonne marge.', 'Piste d’éco-conception : on pourrait l’alléger tant que le coefficient reste au moins égal à 3.'],
    ['Partir du cahier des charges et de ses critères chiffrés.', 'Comparer systématiquement les résultats simulés et mesurés.', 'Justifier chaque choix technique par un critère énergétique, mécanique ou environnemental.'],
    ['Confondre boucle ouverte et boucle fermée.', 'Confondre puissance crête et production réelle d’un panneau.', 'Croire que la simulation suffit sans essai réel.'],
    'Plumo a installé un asservissement sur son goûter : dès que l’assiette est vide, une alarme sonne. Elle sonne beaucoup. 🍪');

  f('sti2d-specifiques-tle', '2I2D de terminale : AC, EE, ITEC, SIN',
    ['AC (architecture et construction) : fondations, poutres, ponts thermiques, réglementation RE2020, maquette BIM partagée.', 'EE (énergies et environnement) : mix énergétique, pompes à chaleur et COP, intermittence du solaire, cogénération, stockage par STEP.', 'ITEC (innovation technologique et éco-conception) : liaisons mécaniques (pivot, glissière, encastrement, rotule), simulation par éléments finis, allègement, usinage et fabrication additive.', 'SIN (systèmes d’information et numérique) : octet et codage, routeurs et réseaux, conversion analogique-numérique, serveurs web, chiffrement.', 'Les quatre enseignements partagent la démarche de projet et la recherche d’un développement durable.'],
    'Une pompe à chaleur de COP 4 doit fournir 12 000 kWh de chaleur par an à une maison. Combien d’électricité consomme-t-elle ?',
    ['Rappeler la définition : COP = chaleur fournie ÷ électricité consommée.', 'Isoler l’inconnue : électricité = chaleur ÷ COP.', 'Calculer : 12 000 ÷ 4 = 3 000 kWh.', 'Interpréter : les 9 000 kWh restants sont puisés gratuitement dans l’environnement.'],
    ['Identifier l’enseignement spécifique concerné par la question.', 'Toujours relier une solution technique à une contrainte du cahier des charges.', 'Faire un schéma (liaisons, réseau, chaîne d’énergie) avant de répondre.'],
    ['Confondre glissière (translation) et pivot (rotation).', 'Confondre bit et octet.', 'Croire qu’un COP de 4 viole la conservation de l’énergie.'],
    'Plumo a conçu une maison à énergie positive. Seul problème : il a oublié la porte. Les plans sont très performants. 🏠');
})();
