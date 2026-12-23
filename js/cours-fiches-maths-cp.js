// Ami des mots — v15.27 : fiches de cours des maths de CP (js/maths-primaire-cp.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('maths/' + cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  f('CP-compter-10', 'CP : compter jusqu’à 10',
    ['Pour compter, on dit un nombre pour chaque objet, dans l’ordre : 1, 2, 3…', 'On touche chaque objet une seule fois.', 'Le dernier nombre dit donne combien il y a d’objets.', 'On peut ranger les objets en ligne pour ne pas se perdre.', 'Les doigts d’une main font 5, les deux mains font 10.'],
    'Combien y a-t-il d’étoiles : ⭐⭐⭐⭐⭐⭐ ?', ['On touche la première étoile : 1.', 'On continue sans en sauter : 2, 3, 4, 5, 6.', 'Le dernier nombre est 6 : il y a 6 étoiles.'],
    ['Pose ton doigt sur chaque objet.', 'Dis un seul nombre par objet.', 'Retiens le dernier nombre dit.'],
    ['Compter deux fois le même objet.', 'Sauter un objet.', 'Dire deux nombres pour un seul objet.'],
    'Plumo a compté ses plumes en recommençant à chaque fois. Il en a trouvé 3, puis 7, puis 5. 🪶');
  f('CP-compter-20', 'CP : compter jusqu’à 20 avec les rangées de 10',
    ['Une rangée pleine contient 10 objets : c’est une dizaine.', 'Après 10 viennent 11, 12, 13… jusqu’à 19, puis 20.', 'Pour compter vite : 10, puis on continue avec la deuxième rangée.', '10 et 4, c’est 14 ; 10 et 7, c’est 17.', '20, c’est deux rangées pleines, deux dizaines.'],
    'Une rangée pleine de 10 pommes et 3 pommes à côté : combien de pommes ?', ['La rangée pleine fait 10.', 'On compte à partir de 10 : 11, 12, 13.', 'Il y a 13 pommes.'],
    ['Repère d’abord la rangée pleine.', 'Dis « dix » sans recompter.', 'Continue avec les objets qui restent.'],
    ['Recompter la rangée pleine un par un et se perdre.', 'Confondre 12 et 21.', 'Oublier la rangée de 10.'],
    'Plumo a recompté la rangée de 10 pommes quatre fois. Les pommes ont eu le temps de mûrir. 🍎');
  f('CP-suivant', 'CP : le nombre d’avant, le nombre d’après',
    ['Le nombre d’après, c’est un de plus : on ajoute 1.', 'Le nombre d’avant, c’est un de moins : on enlève 1.', 'Après 29 vient 30 : quand les unités dépassent 9, on passe à la dizaine suivante.', 'Avant 40 vient 39.', 'La bande numérique aide à voir les voisins d’un nombre.'],
    'Quel nombre vient juste après 39 ?', ['Juste après, c’est un de plus.', '39 + 1 = 40.', 'La réponse est 40.'],
    ['Pose ton doigt sur le nombre.', 'Avance d’une case pour l’après, recule d’une case pour l’avant.', 'Fais attention au passage de la dizaine.'],
    ['Confondre avant et après.', 'Écrire 310 au lieu de 40.', 'Ajouter 10 au lieu de 1.'],
    'Plumo a dit qu’après 39 venait 310. Le nombre 40 attend encore son tour. 🔢');
  const COMP = [['Pour comparer deux nombres, on regarde d’abord les dizaines (le chiffre de gauche).', 'Le nombre qui a le plus de dizaines est le plus grand.', 'Si les dizaines sont égales, on compare les unités.', '42 est plus grand que 24 : 4 dizaines, c’est plus que 2 dizaines.', 'On peut vérifier sur la bande numérique : le plus grand est plus loin.'],
    'Quel est le plus grand : 35, 53 ou 38 ?', ['On regarde les dizaines : 3, 5 et 3.', '53 a le plus de dizaines.', 'Le plus grand est 53.'],
    ['Commence par le chiffre de gauche.', 'Ne regarde les unités qu’en cas d’égalité.', 'Relis la question : plus grand ou plus petit ?'],
    ['Regarder d’abord le chiffre de droite.', 'Confondre 35 et 53.', 'Répondre le plus grand quand on demande le plus petit.']];
  f('CP-comparer', 'CP : trouver le plus grand nombre', ...COMP, 'Plumo a choisi 35 contre 53 parce que le 5 était à la fin. Les dizaines n’ont pas apprécié. 🦉');
  f('CP-ranger', 'CP : trouver le plus petit nombre', ...COMP, 'Plumo cherchait le plus petit nombre et a pris le plus gros. Il a dit que c’était pour être sûr. 🔍');
  f('CP-dizaines-unites', 'CP : dizaines et unités jusqu’à 99',
    ['Un nombre à deux chiffres a des dizaines et des unités.', 'Le chiffre de gauche donne les dizaines, celui de droite les unités.', '47, c’est 4 dizaines et 7 unités : 40 + 7.', 'Une dizaine, c’est un paquet de 10.', '10 dizaines font 100.'],
    'Quel nombre fait 6 dizaines et 2 unités ?', ['6 dizaines, c’est 60.', 'On ajoute 2 unités : 60 + 2.', 'Le nombre est 62.'],
    ['Écris d’abord le chiffre des dizaines.', 'Écris ensuite le chiffre des unités.', 'Vérifie avec des paquets de 10.'],
    ['Inverser dizaines et unités (26 au lieu de 62).', 'Ajouter les deux chiffres (6 + 2).', 'Oublier le zéro quand il n’y a pas d’unité.'],
    'Plumo a rangé 6 paquets de 10 et 2 billes seules, puis il a annoncé 26. Les paquets ont protesté. 📦');
  f('CP-suites', 'CP : les suites de nombres',
    ['Une suite avance toujours du même pas.', 'De 1 en 1 : 4, 5, 6, 7…', 'De 2 en 2 : 2, 4, 6, 8…', 'De 5 en 5 : 5, 10, 15, 20…', 'De 10 en 10 : 10, 20, 30, 40…'],
    'Continue : 15, 20, 25, 30, …', ['On regarde l’écart : de 15 à 20, on avance de 5.', 'Le pas est 5.', '30 + 5 = 35.'],
    ['Trouve le pas entre deux nombres voisins.', 'Vérifie le pas sur toute la suite.', 'Ajoute le pas au dernier nombre.'],
    ['Ajouter 1 quel que soit le pas.', 'Se tromper de pas.', 'Repartir du premier nombre.'],
    'Plumo comptait de 5 en 5 et a soudain sauté de 1. Il a dit qu’il avait eu le hoquet. 🐾');
  f('CP-additions-10', 'CP : additions jusqu’à 10',
    ['Additionner, c’est ajouter, réunir, mettre ensemble.', 'Le signe + se lit « plus ».', 'On peut partir du plus grand nombre et avancer.', '3 + 4 = 4 + 3 : l’ordre ne change pas le résultat.', 'Les doigts et la bande numérique aident à calculer.'],
    'Calcule : 6 + 3', ['On part de 6.', 'On avance de 3 : 7, 8, 9.', '6 + 3 = 9.'],
    ['Pars du plus grand nombre.', 'Avance d’autant de pas que le deuxième nombre.', 'Vérifie avec tes doigts.'],
    ['Compter le nombre de départ dans les pas.', 'Enlever au lieu d’ajouter.', 'Se tromper d’un.'],
    'Plumo a compté 6 en disant « six » puis encore « six ». Le résultat a perdu un pas en route. ➕');
  f('CP-soustractions-10', 'CP : soustractions jusqu’à 10',
    ['Soustraire, c’est enlever, retirer.', 'Le signe − se lit « moins ».', 'On part du premier nombre et on recule.', 'Le résultat est plus petit que le nombre de départ.', 'On vérifie : résultat + nombre enlevé = nombre de départ.'],
    'Calcule : 9 − 4', ['On part de 9.', 'On recule de 4 : 8, 7, 6, 5.', '9 − 4 = 5. Vérification : 5 + 4 = 9.'],
    ['Pars du premier nombre.', 'Recule d’autant de pas que le nombre enlevé.', 'Vérifie avec une addition.'],
    ['Ajouter au lieu d’enlever.', 'Commencer par le petit nombre.', 'Oublier un pas.'],
    'Plumo devait enlever 4 biscuits et en a ajouté 4. Il dit que c’était une erreur très savoureuse. 🍪');
  f('CP-complements-10', 'CP : les compléments à 10',
    ['Les paires qui font 10 : 1 et 9, 2 et 8, 3 et 7, 4 et 6, 5 et 5.', 'Les deux mains montrent ces paires : doigts levés et doigts baissés.', 'Pour trouver ce qui manque, on compte de n jusqu’à 10.', 'Ces paires servent dans beaucoup de calculs.', 'On les apprend par cœur comme une comptine.'],
    'Combien faut-il ajouter à 7 pour faire 10 ?', ['On compte à partir de 7 : 8, 9, 10.', 'On a fait 3 pas.', '7 + 3 = 10.'],
    ['Montre le nombre avec tes doigts.', 'Compte les doigts baissés.', 'Vérifie : la somme fait 10.'],
    ['Donner 17 en ajoutant 10.', 'Compter le 7 dans les pas.', 'Répondre le nombre de départ.'],
    'Plumo a montré 7 doigts et a oublié de regarder les autres. Ils lui faisaient pourtant signe. ✋');
  f('CP-additions-20', 'CP : additions jusqu’à 20 en passant par 10',
    ['Pour ajouter au-delà de 10, on complète d’abord jusqu’à 10.', '8 + 5 : 8 + 2 = 10, il reste 3, 10 + 3 = 13.', 'On découpe le deuxième nombre en deux morceaux.', 'Les compléments à 10 sont très utiles ici.', 'Le résultat est entre 11 et 20.'],
    'Calcule : 7 + 6', ['7 + 3 = 10.', 'Il reste 3 à ajouter (6 = 3 + 3).', '10 + 3 = 13.'],
    ['Cherche combien il manque pour faire 10.', 'Découpe le deuxième nombre.', 'Ajoute le reste à 10.'],
    ['Oublier la dizaine et répondre 3.', 'Se tromper dans le découpage.', 'Compter sur ses doigts et en perdre un.'],
    'Plumo a fait 7 + 6 et a trouvé 3. La dizaine est restée à la porte, toute vexée. 🔟');
  f('CP-soustractions-20', 'CP : soustractions jusqu’à 20',
    ['On enlève un petit nombre à un nombre jusqu’à 20.', 'On peut reculer sur la bande numérique.', '15 − 7 : 15 − 5 = 10, puis 10 − 2 = 8.', 'On peut aussi chercher ce qu’il faut ajouter : 7 + 8 = 15.', 'On vérifie avec une addition.'],
    'Calcule : 14 − 6', ['14 − 4 = 10.', 'Il reste 2 à enlever : 10 − 2 = 8.', '14 − 6 = 8. Vérification : 8 + 6 = 14.'],
    ['Enlève d’abord pour arriver à 10.', 'Enlève ensuite le reste.', 'Vérifie avec une addition.'],
    ['Ajouter au lieu d’enlever.', 'Oublier une étape.', 'Se tromper de dizaine.'],
    'Plumo a enlevé 6 à 14 et a trouvé 18. Il a reculé en marchant vers l’avant. 🔙');
  f('CP-doubles-moities', 'CP : doubles et moitiés',
    ['Le double, c’est deux fois le même nombre : le double de 4 est 8.', 'La moitié, c’est partager en deux parts égales : la moitié de 8 est 4.', 'Double et moitié vont ensemble.', 'Doubles à connaître : 1+1, 2+2, 3+3… jusqu’à 10+10.', 'Seuls les nombres pairs ont une moitié entière.'],
    'Quelle est la moitié de 12 ?', ['On cherche le nombre qui, ajouté à lui-même, fait 12.', '6 + 6 = 12.', 'La moitié de 12 est 6.'],
    ['Pour le double, ajoute le nombre à lui-même.', 'Pour la moitié, partage en deux tas égaux.', 'Vérifie avec le double.'],
    ['Confondre double et moitié.', 'Ajouter 2 au lieu de doubler.', 'Faire deux parts inégales.'],
    'Plumo a partagé 12 biscuits en deux : 11 pour lui, 1 pour son ami. Il appelle ça une moitié généreuse. 🍪');
  f('CP-dizaines-entieres', 'CP : calculer avec les dizaines',
    ['30, c’est 3 dizaines ; 40, c’est 4 dizaines.', '30 + 40 : 3 dizaines + 4 dizaines = 7 dizaines = 70.', '70 − 20 : 7 dizaines − 2 dizaines = 5 dizaines = 50.', 'On calcule comme avec 3 + 4, puis on remet le zéro.', 'Le résultat se termine toujours par 0.'],
    'Calcule : 50 + 30', ['50, c’est 5 dizaines ; 30, c’est 3 dizaines.', '5 + 3 = 8 dizaines.', '50 + 30 = 80.'],
    ['Lis chaque nombre en dizaines.', 'Calcule avec les dizaines.', 'Remets le zéro à la fin.'],
    ['Oublier le zéro et répondre 8.', 'Ajouter au lieu d’enlever.', 'Se tromper d’une dizaine.'],
    'Plumo a calculé 50 + 30 = 8. Le zéro s’est caché sous son aile. 0️⃣');
  f('CP-additions-100', 'CP : ajouter un petit nombre jusqu’à 100',
    ['On ajoute d’abord les unités.', 'Si les unités dépassent 9, on fait une dizaine de plus.', '34 + 5 : 4 + 5 = 9, donc 39.', '37 + 6 : 7 + 6 = 13, donc une dizaine de plus : 43.', 'On peut passer par la dizaine : 37 + 3 = 40, puis 40 + 3 = 43.'],
    'Calcule : 48 + 5', ['8 + 5 = 13 : c’est plus que 9.', 'On garde 3 unités et une dizaine de plus.', '48 + 5 = 53.'],
    ['Ajoute les unités.', 'Regarde si tu dépasses 9.', 'Pense à la dizaine en plus.'],
    ['Oublier la dizaine en plus (43 au lieu de 53).', 'Ajouter le petit nombre aux dizaines.', 'Enlever au lieu d’ajouter.'],
    'Plumo a oublié la dizaine en plus. Elle est partie se promener toute seule sur la bande numérique. 🚶');
  f('CP-soustractions-100', 'CP : enlever un petit nombre jusqu’à 100',
    ['On enlève d’abord aux unités.', 'Si les unités ne suffisent pas, on passe par la dizaine.', '47 − 3 : 7 − 3 = 4, donc 44.', '42 − 5 : 42 − 2 = 40, puis 40 − 3 = 37.', 'On vérifie avec une addition.'],
    'Calcule : 53 − 6', ['53 − 3 = 50.', 'Il reste 3 à enlever : 50 − 3 = 47.', '53 − 6 = 47. Vérification : 47 + 6 = 53.'],
    ['Regarde les unités.', 'Passe par la dizaine si besoin.', 'Vérifie avec une addition.'],
    ['Ajouter au lieu d’enlever.', 'Oublier de changer la dizaine (57 au lieu de 47).', 'Enlever le petit nombre aux dizaines.'],
    'Plumo a enlevé 6 à 53 et a trouvé 57. Il a enlevé dans le mauvais sens, avec beaucoup d’assurance. ↩️');
  f('CP-plus-moins-10', 'CP : ajouter 10, enlever 10',
    ['Ajouter 10, c’est ajouter une dizaine : le chiffre des dizaines augmente de 1.', 'Enlever 10, c’est enlever une dizaine : le chiffre des dizaines baisse de 1.', 'Le chiffre des unités ne change pas.', '36 + 10 = 46 ; 36 − 10 = 26.', 'Sur un tableau de 100, on descend ou on monte d’une ligne.'],
    'Calcule : 58 + 10', ['On ajoute une dizaine : 5 dizaines deviennent 6.', 'Les unités restent 8.', '58 + 10 = 68.'],
    ['Repère le chiffre des dizaines.', 'Ajoute ou enlève 1 à ce chiffre.', 'Garde les unités.'],
    ['Changer les unités au lieu des dizaines.', 'Ajouter 1 au lieu de 10.', 'Confondre + et −.'],
    'Plumo a ajouté 10 en changeant les unités. Les dizaines attendent toujours qu’on les remarque. 🔟');
  f('CP-calcul-ligne', 'CP : calculer malin avec les paires qui font 10',
    ['Pour ajouter trois nombres, on cherche deux nombres qui font 10.', 'On les ajoute en premier : c’est plus facile.', '3 + 8 + 7 : 3 + 7 = 10, puis 10 + 8 = 18.', 'L’ordre des nombres ne change pas le résultat d’une addition.', 'Les compléments à 10 servent ici.'],
    'Calcule : 4 + 9 + 6', ['4 + 6 = 10.', 'Il reste 9.', '10 + 9 = 19.'],
    ['Repère la paire qui fait 10.', 'Ajoute-la d’abord.', 'Ajoute le nombre qui reste.'],
    ['Calculer dans l’ordre et se perdre.', 'Oublier un des trois nombres.', 'Se tromper de paire.'],
    'Plumo a additionné les trois nombres en oubliant celui du milieu. Il l’a retrouvé plus tard, tout seul au milieu du calcul. 🧮');
  f('CP-signes', 'CP : le bon signe, + ou −',
    ['Si le résultat est plus grand que le premier nombre, on a ajouté : +.', 'Si le résultat est plus petit, on a enlevé : −.', 'Le signe = veut dire « c’est pareil que ».', '5 … 3 = 8 : 8 est plus grand que 5, c’est +.', '9 … 4 = 5 : 5 est plus petit que 9, c’est −.'],
    'Quel signe manque ? 12 … 5 = 7', ['Le résultat 7 est plus petit que 12.', 'On a donc enlevé.', '12 − 5 = 7.'],
    ['Compare le résultat au premier nombre.', 'Plus grand : +, plus petit : −.', 'Vérifie le calcul.'],
    ['Choisir + parce que c’est le plus connu.', 'Mettre = à la place d’un signe d’opération.', 'Ne pas vérifier.'],
    'Plumo met des + partout parce qu’il trouve ça plus gai. Les − se sentent un peu oubliés. ➖');
  f('CP-monnaie', 'CP : compter les euros',
    ['Il y a des pièces (1 €, 2 €) et des billets (5 €, 10 €, 20 €…).', 'Un billet de 10 € vaut 10 pièces de 1 €.', 'Pour compter, on commence par les billets les plus gros.', 'On ajoute ensuite les pièces une par une.', 'Compter les objets ne suffit pas : il faut compter leur valeur.'],
    'Tu as 1 billet de 10 €, 1 billet de 5 € et 3 pièces de 1 €. Combien as-tu ?', ['10 + 5 = 15.', 'On ajoute 3 pièces de 1 € : 15 + 3 = 18.', 'Tu as 18 €.'],
    ['Commence par les billets.', 'Ajoute la valeur de chaque pièce.', 'Écris le symbole €.'],
    ['Compter le nombre de billets au lieu de leur valeur.', 'Oublier une pièce.', 'Confondre 5 € et 10 €.'],
    'Plumo a compté 5 billets et a dit « 5 € ». Les billets de 10 € se sont sentis un peu sous-estimés. 💶');
  f('CP-longueurs', 'CP : comparer des longueurs',
    ['On mesure une longueur avec une règle graduée en centimètres (cm).', 'On place le 0 de la règle au bout de l’objet.', 'Le plus long a la plus grande mesure.', 'Pour savoir de combien un objet est plus long, on enlève : grand − petit.', 'Un double décimètre mesure 20 cm.'],
    'Un crayon mesure 15 cm et une gomme 4 cm. De combien le crayon est-il plus long ?', ['On cherche l’écart.', '15 − 4 = 11.', 'Le crayon est plus long de 11 cm.'],
    ['Repère les deux mesures.', 'Enlève la petite de la grande.', 'N’oublie pas l’unité cm.'],
    ['Ajouter les deux longueurs.', 'Donner seulement la longueur du crayon.', 'Commencer la mesure à 1 au lieu de 0.'],
    'Plumo a mesuré son aile en partant du 1 de la règle. Il a perdu un centimètre au passage. 📏');
  f('CP-heures', 'CP : lire l’heure pile',
    ['Une horloge a une petite aiguille et une grande aiguille.', 'La petite aiguille montre les heures.', 'Quand la grande aiguille est sur le 12, il est l’heure pile.', 'La petite sur le 3 et la grande sur le 12 : il est 3 h.', 'Dans 2 heures, la petite aiguille avance de 2 nombres.'],
    'La petite aiguille est sur le 8, la grande sur le 12. Quelle heure est-il ?', ['La grande aiguille sur le 12 : heure pile.', 'La petite aiguille montre 8.', 'Il est 8 h.'],
    ['Regarde d’abord la petite aiguille.', 'Vérifie que la grande est sur le 12.', 'Dis l’heure.'],
    ['Lire la grande aiguille comme l’heure (12 h).', 'Confondre les deux aiguilles.', 'Se tromper d’un nombre.'],
    'Plumo a lu la grande aiguille et annonce midi toute la journée. Son ventre est ravi. 🕛');
  f('CP-jours', 'CP : les jours de la semaine',
    ['Une semaine a 7 jours.', 'Dans l’ordre : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.', 'Après dimanche, on recommence à lundi.', 'Hier, aujourd’hui, demain : avant, maintenant, après.', 'Le samedi et le dimanche forment le week-end.'],
    'Quel jour vient juste après jeudi ?', ['On récite les jours dans l’ordre.', 'Après jeudi vient vendredi.', 'La réponse est vendredi.'],
    ['Récite les jours depuis lundi.', 'Arrête-toi au jour donné.', 'Avance ou recule d’un seul jour.'],
    ['Confondre avant et après.', 'Sauter un jour.', 'Oublier qu’après dimanche vient lundi.'],
    'Plumo a sauté du mardi au jeudi. Mercredi l’attend encore pour jouer. 📅');
  f('CP-masses', 'CP : lourd et léger',
    ['La masse dit si un objet est lourd ou léger.', 'On la mesure en kilogrammes (kg) avec une balance.', 'Le plus lourd a la plus grande masse.', 'Pour peser deux objets ensemble, on ajoute leurs masses.', 'Un gros objet n’est pas toujours le plus lourd.'],
    'Un melon pèse 2 kg et un sac 5 kg. Combien pèsent-ils ensemble ?', ['« Ensemble » : on ajoute.', '2 + 5 = 7.', 'Ils pèsent 7 kg ensemble.'],
    ['Repère les masses.', 'Ajoute pour « ensemble », compare pour « le plus lourd ».', 'Écris l’unité kg.'],
    ['Enlever au lieu d’ajouter.', 'Croire que le plus gros est forcément le plus lourd.', 'Oublier l’unité.'],
    'Plumo a voulu peser un ballon et une pierre. Il croyait le ballon plus lourd parce qu’il était plus gros. ⚖️');
  f('CP-figures', 'CP : triangle, carré, rectangle, cercle',
    ['Le triangle a 3 côtés et 3 sommets.', 'Le carré a 4 côtés de même longueur et 4 angles droits.', 'Le rectangle a 4 côtés et 4 angles droits ; ses côtés opposés ont la même longueur.', 'Le cercle (le rond) n’a aucun côté droit.', 'On compte les côtés en passant le doigt sur chacun.'],
    'Combien de côtés a un triangle ?', ['On pose le doigt sur un côté.', 'On fait le tour : 1, 2, 3.', 'Un triangle a 3 côtés.'],
    ['Passe ton doigt sur le contour.', 'Compte chaque côté une seule fois.', 'Regarde si les côtés ont la même longueur.'],
    ['Croire que le cercle a des côtés.', 'Confondre carré et rectangle.', 'Compter deux fois un côté.'],
    'Plumo a cherché les coins du cercle toute la récré. Il en a conclu que le cercle était très timide. ⭕');
  f('CP-positions', 'CP : à gauche, à droite',
    ['On lit une rangée de gauche à droite, comme un livre.', 'La main qui écrit est souvent la droite, mais on peut s’aider d’un repère.', 'Juste à droite de quelqu’un, c’est son voisin vers la fin de la rangée.', 'Juste à gauche, c’est son voisin vers le début de la rangée.', 'Le premier de la rangée est tout à gauche.'],
    'Dans la rangée 🐶 🐱 🐰, qui est juste à droite du chat ?', ['On lit de gauche à droite : chien, chat, lapin.', 'Après le chat vient le lapin.', 'Le lapin 🐰 est juste à droite du chat.'],
    ['Repère le personnage cité.', 'Regarde son voisin du côté demandé.', 'Vérifie le sens gauche-droite.'],
    ['Confondre gauche et droite.', 'Prendre un voisin trop loin.', 'Lire la rangée à l’envers.'],
    'Plumo est allé à droite en partant vers la gauche. Il dit que c’était un raccourci. 🧭');
  f('CP-quadrillage', 'CP : se déplacer sur un petit quadrillage',
    ['Chaque case a un nom : une lettre et un chiffre, par exemple B3.', 'La lettre donne la colonne, de gauche à droite : A, B, C, D.', 'Le chiffre donne la ligne, de bas en haut : 1, 2, 3, 4.', 'Vers la droite ou la gauche, la lettre change.', 'Vers le haut ou le bas, le chiffre change.'],
    'Tu pars de A2 et tu avances de 2 cases vers la droite. Où arrives-tu ?', ['Vers la droite, la lettre change : A → B → C.', 'Le chiffre ne change pas : 2.', 'Tu arrives en C2.'],
    ['Pose ton doigt sur la case de départ.', 'Compte les cases une par une.', 'Écris la lettre puis le chiffre.'],
    ['Changer le chiffre au lieu de la lettre.', 'Compter la case de départ.', 'Aller dans le mauvais sens.'],
    'Plumo a compté sa case de départ et s’est arrêté une case trop tôt. Le trésor était juste à côté. 🗺️');
  f('CP-problemes', 'CP : petits problèmes, gagner et perdre',
    ['Dans un problème, on lit l’histoire en entier avant de calculer.', 'Gagner, recevoir, ajouter : on fait une addition.', 'Perdre, donner, manger : on fait une soustraction.', 'On écrit le calcul, puis la phrase réponse.', 'On vérifie que la réponse a du sens.'],
    'Nina a 12 billes. Elle en perd 5. Combien en a-t-elle maintenant ?', ['Perdre, c’est enlever.', '12 − 5 = 7.', 'Nina a 7 billes.'],
    ['Lis l’histoire deux fois.', 'Repère le mot qui dit s’il faut ajouter ou enlever.', 'Écris une phrase réponse.'],
    ['Ajouter quand on perd.', 'Recopier un nombre de l’énoncé.', 'Oublier la phrase réponse.'],
    'Plumo a perdu 5 billes et en a ajouté 5 sur son cahier. Il est le seul à s’enrichir en perdant. 🔮');
  f('CP-problemes-comparer', 'CP : combien de plus ?',
    ['« Combien de plus » demande l’écart entre deux nombres.', 'On enlève le petit nombre au grand.', 'Sam a 4 images, Nina 9 : Nina en a 5 de plus (9 − 4).', 'On peut aussi compter du petit jusqu’au grand.', 'Ce n’est pas une addition.'],
    'Sam a 6 images et Nina 11. Combien Nina en a-t-elle de plus ?', ['On cherche l’écart.', '11 − 6 = 5.', 'Nina a 5 images de plus.'],
    ['Repère les deux nombres.', 'Enlève le petit au grand.', 'Vérifie en comptant de l’un à l’autre.'],
    ['Ajouter les deux nombres.', 'Donner le plus grand nombre.', 'Se tromper d’un en comptant.'],
    'Plumo a additionné les images de Sam et de Nina. Il a inventé une collection qui n’existe pas. 🃏');
  f('CP-tableau', 'CP : lire un petit tableau',
    ['Un tableau range des informations pour les lire vite.', 'Chaque case donne un nombre pour une chose.', 'Pour savoir combien en tout, on ajoute toutes les cases.', 'Pour savoir le plus nombreux, on cherche le plus grand nombre.', 'On relit la question pour savoir quoi chercher.'],
    'Dans le panier : 🍎 3, 🍌 5, 🍐 2. Combien de fruits en tout ?', ['On ajoute les trois nombres.', '3 + 5 + 2 = 10.', 'Il y a 10 fruits.'],
    ['Lis la question.', 'Repère les cases utiles.', 'Calcule ou compare.'],
    ['Oublier une case.', 'Donner un seul nombre au lieu du total.', 'Confondre le plus grand nombre et le total.'],
    'Plumo a compté les pommes et les bananes, mais pas les poires. Les poires boudent dans le panier. 🍐');
})();
