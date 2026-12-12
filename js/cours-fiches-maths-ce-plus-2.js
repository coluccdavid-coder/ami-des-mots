// Ami des mots — v14.01 : fiches de cours des chapitres de js/maths-ce-plus-2.js.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('maths/' + cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  f('CE1-monnaie', 'CE1 : compter la monnaie',
    ['En euros, il y a des billets (5 €, 10 €, 20 €, 50 €…) et des pièces (1 €, 2 €…).', 'Pour compter, on regroupe ce qui est pareil : 3 pièces de 2 €, c’est 3 × 2 = 6 €.', 'On commence par les plus grosses valeurs, puis on ajoute les petites.', 'On ne compte pas le nombre de pièces : on compte leur valeur.', '100 centimes font 1 euro.'],
    'Tu as 2 billets de 10 €, 1 billet de 5 € et 3 pièces de 1 €. Combien as-tu ?',
    ['2 billets de 10 € : 2 × 10 = 20 €.', '1 billet de 5 € : 5 €.', '3 pièces de 1 € : 3 €.', '20 + 5 + 3 = 28 €.'],
    ['Trie les billets et les pièces par valeur.', 'Calcule chaque groupe, puis additionne.', 'Vérifie en recomptant dans un autre ordre.'],
    ['Compter le nombre de pièces au lieu de leur valeur.', 'Oublier un groupe.', 'Confondre un billet de 5 € et une pièce de 2 €.'],
    'Plumo a compté ses pièces : « 7 ! ». Il était très riche… jusqu’à ce qu’on regarde : 7 pièces de 1 €. 🪙');
  f('CE1-suites', 'CE1 : les suites de nombres',
    ['Une suite avance (ou recule) toujours du même pas : de 2 en 2, de 5 en 5, de 10 en 10…', 'Pour trouver le pas, on calcule l’écart entre deux nombres qui se suivent.', 'De 10 en 10, seul le chiffre des dizaines change : 34, 44, 54…', 'De 100 en 100, seul le chiffre des centaines change : 215, 315, 415…', 'Une suite peut aussi reculer : 50, 45, 40, 35…'],
    'Continue la suite : 7, 12, 17, 22, …',
    ['12 − 7 = 5 : on avance de 5 en 5.', 'On vérifie : 17 − 12 = 5, 22 − 17 = 5.', '22 + 5 = 27.', 'Le nombre suivant est 27.'],
    ['Calcule l’écart entre deux nombres.', 'Vérifie que l’écart est toujours le même.', 'Regarde si la suite monte ou descend.'],
    ['Ajouter 1 au lieu du pas.', 'Ne pas voir que la suite descend.', 'Se tromper en passant la dizaine.'],
    'Plumo a continué la suite 2, 4, 6, 8 par… 9. Il a dit qu’il avait envie de changer un peu. 🦘');
  f('CE1-calcul-ligne', 'CE1 : le calcul en ligne',
    ['Ajouter des dizaines : seul le chiffre des dizaines change. 34 + 20 = 54.', 'Enlever des dizaines : 67 − 30 = 37.', 'Passer la dizaine : on complète d’abord jusqu’à la dizaine, puis on ajoute le reste. 47 + 8 = 47 + 3 + 5 = 55.', 'Pour enlever : 52 − 7 = 52 − 2 − 5 = 45.', 'On peut vérifier une soustraction par une addition.'],
    'Calcule 38 + 6.',
    ['Pour aller à 40, il manque 2 : 38 + 2 = 40.', '6 = 2 + 4, il reste 4 à ajouter.', '40 + 4 = 44.', '38 + 6 = 44.'],
    ['Repère si tu ajoutes des dizaines ou des unités.', 'Pour passer la dizaine, coupe le nombre en deux morceaux.', 'Vérifie avec l’opération inverse.'],
    ['Oublier de passer à la dizaine suivante (38 + 6 = 34).', 'Ajouter des dizaines aux unités (34 + 20 = 36).', 'Faire une addition au lieu d’une soustraction.'],
    'Plumo a calculé 38 + 6 = 314. Il a collé les nombres au lieu de les ajouter. Joli collage, mauvais calcul. 🎨');
  f('CE2-calcul-mental', 'CE2 : calcul mental (× 10, × 100, compléments à 1 000, doubles et moitiés)',
    ['Multiplier par 10, c’est écrire un zéro à droite : 37 × 10 = 370.', 'Multiplier par 100, c’est écrire deux zéros : 37 × 100 = 3 700.', 'Compléter à 1 000 : de 340 à 400, il faut 60 ; de 400 à 1 000, il faut 600 ; en tout, 660.', 'Le double d’un grand nombre : on double les centaines, puis le reste. Double de 234 = 400 + 68 = 468.', 'La moitié : on partage chaque morceau en deux. Moitié de 460 = 200 + 30 = 230.'],
    'Combien faut-il ajouter à 370 pour obtenir 1 000 ?',
    ['De 370 à 400, il faut 30.', 'De 400 à 1 000, il faut 600.', '30 + 600 = 630.', 'Vérification : 370 + 630 = 1 000.'],
    ['Découpe le nombre en centaines, dizaines et unités.', 'Passe par un nombre rond.', 'Vérifie toujours avec l’opération inverse.'],
    ['Compléter chaque chiffre à 10 (370 → 730 au lieu de 630).', 'Oublier un zéro en multipliant par 100.', 'Doubler seulement les centaines.'],
    'Plumo a multiplié 25 par 100 et a écrit 25 100. Il a juste posé le 100 à côté, comme un chapeau. 🎩');
  f('CE2-longueurs', 'CE2 : longueur d’une ligne brisée et tour d’une figure',
    ['Une ligne brisée est faite de plusieurs segments mis bout à bout.', 'Sa longueur est la somme des longueurs de tous ses segments.', 'Le tour d’une figure s’appelle son périmètre : on ajoute la longueur de tous ses côtés.', 'Un carré a 4 côtés égaux : tour = 4 × côté.', 'Un rectangle a 2 longueurs et 2 largeurs : tour = longueur + largeur + longueur + largeur.'],
    'Un rectangle mesure 12 cm de long et 5 cm de large. Quelle est la longueur de son tour ?',
    ['On fait le tour : 12 + 5 + 12 + 5.', '12 + 12 = 24 et 5 + 5 = 10.', '24 + 10 = 34.', 'Le tour mesure 34 cm.'],
    ['Repasse le contour avec ton doigt en comptant chaque côté.', 'N’oublie aucun côté.', 'Écris l’unité à la fin : cm, m…'],
    ['Oublier deux côtés du rectangle (12 + 5 = 17).', 'Multiplier longueur et largeur (c’est l’aire, pas le tour).', 'Compter un côté du carré seulement 3 fois.'],
    'Plumo a fait le tour du jardin en ne comptant que deux côtés. Il est arrivé au milieu de la pelouse, très étonné. 🌱');
  f('CE2-contenances', 'CE2 : les contenances (L, dL, cL)',
    ['La contenance, c’est la quantité de liquide qu’un récipient peut contenir.', 'L’unité est le litre (L) : une grande bouteille d’eau contient 1 L ou 1,5 L.', '1 L = 10 dL (décilitres).', '1 L = 100 cL (centilitres) ; un verre contient environ 20 cL.', 'Pour convertir des litres, on multiplie par 10 (dL) ou par 100 (cL).'],
    'Une bouteille de 2 L sert à remplir des verres de 25 cL. Combien de verres peut-on remplir ?',
    ['2 L = 2 × 100 = 200 cL.', 'Combien de fois 25 dans 200 ?', '25 × 8 = 200.', 'On remplit 8 verres.'],
    ['Convertis d’abord dans la même unité.', 'Retiens : 1 L = 10 dL = 100 cL.', 'Vérifie que le résultat est raisonnable.'],
    ['Oublier de convertir les litres en centilitres.', 'Confondre dL et cL.', 'Multiplier au lieu de diviser pour compter les verres.'],
    'Plumo a voulu verser 2 L de jus dans un verre de 20 cL. La table a eu sa part de jus, elle aussi. 🧃');
})();
