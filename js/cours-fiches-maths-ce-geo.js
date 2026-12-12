// Ami des mots — v14.04 : fiches de cours de la géométrie de CE à l’infini (js/maths-ce-geo.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('maths/' + cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const FIG = [['Un polygone est une figure fermée faite de côtés droits.', 'Un triangle a 3 côtés, un quadrilatère 4, un pentagone 5, un hexagone 6, un octogone 8.', 'Un polygone a autant de sommets que de côtés.', 'Le carré a 4 angles droits et 4 côtés égaux.', 'Le rectangle a 4 angles droits et ses côtés opposés de même longueur ; le losange a 4 côtés égaux.'],
    'Combien de côtés a un hexagone ?', ['« Hexa » veut dire six.', 'Un hexagone a 6 côtés.', 'Il a aussi 6 sommets.'],
    ['Compte les côtés en posant un doigt sur chacun.', 'Vérifie l’angle droit avec l’équerre.', 'Repasse le contour pour ne rien oublier.'],
    ['Compter deux fois le même côté.', 'Croire que tout quadrilatère est un carré.', 'Confondre losange et carré.']];
  f('CE1-geo-figures', 'CE1 : les figures (côtés, sommets, angles droits)', ...FIG, 'Plumo a dit qu’un triangle avait 4 côtés. Il en a compté un deux fois, par politesse. 🔺');
  f('CE2-geo-figures', 'CE2 : les polygones, du triangle à l’octogone', ...FIG, 'Plumo a appelé son octogone « l’araignée » : 8 côtés, 8 sommets… mais aucune patte. 🛑');
  const QUAD = [['Sur un quadrillage, chaque case a un nom : une lettre et un nombre (C4).', 'La lettre donne la colonne, de gauche à droite : A, B, C…', 'Le nombre donne la ligne, de bas en haut : 1, 2, 3…', 'Aller vers la droite ou la gauche change la lettre.', 'Aller vers le haut ou le bas change le nombre.'],
    'Tu pars de B2 et tu avances de 3 cases vers la droite. Où arrives-tu ?', ['Vers la droite, la lettre change : B → C → D → E.', 'Le nombre ne change pas : 2.', 'On arrive en E2.'],
    ['Pose ton doigt sur la case de départ.', 'Compte les cases une par une.', 'Écris d’abord la lettre, puis le nombre.'],
    ['Changer le nombre au lieu de la lettre.', 'Compter la case de départ.', 'Aller dans le mauvais sens.']];
  f('CE1-geo-quadrillage', 'CE1 : se repérer sur un quadrillage', ...QUAD, 'Plumo est allé à droite en changeant le nombre. Il est arrivé au plafond de la grille, très surpris. 🗺️');
  f('CE2-geo-quadrillage', 'CE2 : se déplacer sur un quadrillage', ...QUAD, 'Plumo a compté sa case de départ dans son déplacement. Il a raté la case trésor d’une case. 💎');
  f('CE2-geo-solides', 'CE2 : les solides (faces, sommets, arêtes)',
    ['Un solide a des faces (les surfaces plates), des arêtes (les bords) et des sommets (les pointes).', 'Le cube a 6 faces carrées, 8 sommets et 12 arêtes.', 'Le pavé droit (une boîte) a 6 faces rectangulaires, 8 sommets et 12 arêtes.', 'La pyramide à base carrée a 5 faces, 5 sommets et 8 arêtes.', 'La boule n’a ni face plate, ni arête, ni sommet.'],
    'Combien d’arêtes a un cube ?', ['Les arêtes sont les bords du cube.', 'En haut : 4 ; en bas : 4 ; sur les côtés : 4.', '4 + 4 + 4 = 12 arêtes.'],
    ['Prends une boîte et compte en posant un doigt.', 'Marque ce que tu as déjà compté.', 'Ne confonds pas face, arête et sommet.'],
    ['Confondre arêtes et sommets.', 'Oublier les faces cachées (dessous, derrière).', 'Croire que la boule a une face.'],
    'Plumo a compté les faces du cube en oubliant celle de dessous. Le cube s’est senti un peu vexé de sa face cachée. 🎲');
  f('CE2-geo-symetrie', 'CE2 : la symétrie (axe vertical)',
    ['Une figure a un axe de symétrie si on peut la plier en deux et que les deux moitiés se superposent exactement.', 'L’axe vertical va de haut en bas.', 'Les lettres A, H, I, M, O, T, U, V, W, X, Y ont un axe de symétrie vertical.', 'Les lettres F, G, J, L, N, P, R, S, Z n’en ont pas.', 'On peut vérifier avec un miroir posé sur l’axe.'],
    'La lettre T a-t-elle un axe de symétrie vertical ?', ['On trace un trait vertical au milieu du T.', 'À gauche et à droite, la barre du haut est pareille.', 'Oui, T a un axe de symétrie vertical.'],
    ['Plie un papier où tu as écrit la lettre.', 'Pose un miroir sur le trait.', 'Compare les deux moitiés.'],
    ['Confondre axe vertical et axe horizontal.', 'Croire que toutes les lettres « rondes » ont un axe (S n’en a pas).', 'Regarder une lettre écrite en attaché.'],
    'Plumo a plié la lettre S en deux. Les deux moitiés se sont regardées sans se reconnaître. 🪞');
})();
