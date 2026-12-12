// Ami des mots — v14.00 : fiches de cours des nouveaux chapitres de maths de CE (js/maths-ce-plus.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('maths/' + cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const VANNES = { 2:'Plumo compte de 2 en 2 en sautant à cloche-pied. À 20, il a demandé une pause. 🦶', 3:'Plumo récite la table de 3 en valsant : un, deux, trois… et il recommence. 💃',
    4:'Plumo a quatre pattes de chaise pour réviser la table de 4. La chaise, elle, la connaît par cœur. 🪑', 5:'Plumo compte de 5 en 5 sur ses doigts : une main, deux mains… il attend encore sa troisième main. ✋',
    10:'Plumo a cru que la table de 10 était difficile. Il suffit d’ajouter un zéro : il a ajouté un zéro à son goûter, ça marche moins bien. 🍪', 6:'Plumo a rangé ses œufs par boîtes de 6. Il en a cassé un en récitant 6 × 7 : 41 et demi. 🥚',
    7:'La table de 7 fait peur à Plumo. Il a appris 7 × 8 = 56 en chantant « 5, 6, 7, 8 ». 🎵', 8:'Plumo a donné 8 pattes à chaque araignée de son dessin. Pour 4 araignées, il a compté 32 pattes, et un peu le tournis. 🕷️',
    9:'Plumo a découvert le truc des doigts pour la table de 9. Depuis, il plie les doigts même pour dire bonjour. 🖐️' };
  for(const a of [2, 3, 4, 5, 10, 6, 7, 8, 9]){
    const niv = a <= 5 || a === 10 ? 'CE1' : 'CE2', lignes = [];
    for(let b = 1; b <= 10; b += 1) lignes.push(a + ' × ' + b + ' = ' + a * b);
    const astuce = { 2:'Multiplier par 2, c’est prendre le double.', 3:'La table de 3 avance de 3 en 3 : 3, 6, 9, 12…', 4:'Multiplier par 4, c’est prendre le double du double : 4 × 6 = double de 12 = 24.', 5:'Les résultats de la table de 5 se terminent par 0 ou par 5.',
      10:'Multiplier par 10, c’est écrire un zéro à droite du nombre.', 6:'6 × b, c’est 5 × b plus encore b : 6 × 7 = 35 + 7 = 42.', 7:'Retiens les plus difficiles : 7 × 7 = 49, 7 × 8 = 56.', 8:'Multiplier par 8, c’est prendre trois fois le double : 8 × 6 = 12 → 24 → 48.', 9:'9 × b, c’est 10 × b moins b : 9 × 7 = 70 − 7 = 63.' }[a];
    f(niv + '-table-' + a, niv + ' : la table de ' + a,
      [lignes.slice(0, 5).join(' ; '), lignes.slice(5).join(' ; '), astuce, 'On peut échanger les deux nombres : ' + a + ' × 3 = 3 × ' + a + '.', 'Multiplier, c’est ajouter plusieurs fois le même nombre : 3 × ' + a + ' = ' + a + ' + ' + a + ' + ' + a + '.'],
      'Il y a 4 sachets de ' + a + ' billes. Combien de billes en tout ?',
      ['4 sachets de ' + a + ', c’est 4 fois ' + a + '.', 'On écrit 4 × ' + a + '.', 'Dans la table de ' + a + ' : 4 × ' + a + ' = ' + 4 * a + '.', 'Il y a ' + 4 * a + ' billes en tout.'],
      ['Récite la table à voix haute, dans l’ordre puis dans le désordre.', 'Si tu as un trou, pars d’un résultat que tu connais et ajoute ' + a + '.', 'Vérifie en échangeant les deux nombres.'],
      ['Confondre × et + : ' + a + ' × 4 n’est pas ' + a + ' + 4.', 'Sauter une ligne de la table en comptant.', 'Oublier que 0 fois un nombre fait 0.'],
      VANNES[a]);
  }
  f('CE1-heure', 'CE1 : lire l’heure (heures pile et demies)',
    ['La petite aiguille montre les heures, la grande aiguille montre les minutes.', 'Quand la grande aiguille est sur le 12, c’est l’heure pile : 3 h.', 'Quand la grande aiguille est sur le 6, c’est la demie : 30 minutes, 3 h 30.', 'À la demie, la petite aiguille est entre deux chiffres.', 'Une heure dure 60 minutes ; une demi-heure dure 30 minutes.'],
    'La petite aiguille est entre le 7 et le 8, la grande aiguille est sur le 6. Quelle heure est-il ?',
    ['La petite aiguille a dépassé le 7 : c’est 7 heures et quelque.', 'La grande aiguille sur le 6, c’est 30 minutes.', 'Il est 7 h 30, sept heures et demie.'],
    ['Regarde d’abord la petite aiguille pour l’heure.', 'Puis la grande aiguille pour les minutes.', 'Dis l’heure à voix haute, puis écris-la.'],
    ['Échanger la petite et la grande aiguille.', 'Lire « 6 minutes » quand la grande aiguille est sur le 6.', 'Prendre le chiffre après la petite aiguille au lieu de celui d’avant.'],
    'Plumo a lu l’heure en inversant les aiguilles. Il est arrivé à l’école à 6 h 15 au lieu de 3 h 30. Le gardien dormait encore. ⏰');
  f('CE2-heure', 'CE2 : lire l’heure, les minutes et les durées',
    ['La grande aiguille compte les minutes de 5 en 5 : sur le 1, 5 min ; sur le 3, 15 min (le quart) ; sur le 6, 30 min (la demie) ; sur le 9, 45 min.', 'La petite aiguille montre l’heure qui vient de passer.', '1 heure = 60 minutes.', 'Pour trouver l’heure plus tard, on ajoute les minutes ; à 60 minutes, on passe à l’heure suivante.', 'On écrit l’heure ainsi : 8 h 45.'],
    'Il est 8 h 45. Quelle heure sera-t-il dans 30 minutes ?',
    ['45 + 30 = 75 minutes.', '75 minutes, c’est 60 minutes + 15 minutes.', '60 minutes font une heure : 8 h devient 9 h.', 'Il sera 9 h 15.'],
    ['Compte les minutes de 5 en 5 sur le cadran.', 'Ajoute d’abord jusqu’à l’heure pile, puis le reste.', 'Vérifie qu’il n’y a jamais plus de 59 minutes.'],
    ['Lire 3 minutes quand la grande aiguille est sur le 3 (c’est 15).', 'Écrire 8 h 75 au lieu de 9 h 15.', 'Oublier de passer à l’heure suivante.'],
    'Plumo a voulu ajouter 30 minutes à 8 h 45 et a écrit 8 h 75. Sa montre a fait une petite crise de nerfs. ⌚');
  f('CE1-pair-comparer', 'CE1 : pair ou impair ? Comparer avec <, > ou =',
    ['Un nombre pair se termine par 0, 2, 4, 6 ou 8 : on peut le partager en deux parts égales.', 'Un nombre impair se termine par 1, 3, 5, 7 ou 9.', 'Pour comparer deux nombres de trois chiffres, on compare les centaines, puis les dizaines, puis les unités.', '< veut dire « plus petit que », > veut dire « plus grand que », = veut dire « égal à ».', 'La pointe du signe montre toujours le plus petit nombre.'],
    'Compare 352 et 325.',
    ['Les centaines sont égales : 3 et 3.', 'On compare les dizaines : 5 est plus grand que 2.', 'Donc 352 est plus grand que 325.', 'On écrit 352 > 325.'],
    ['Pour pair ou impair, regarde seulement le chiffre des unités.', 'Pour comparer, commence par le chiffre de gauche.', 'Vérifie que la pointe du signe montre le plus petit.'],
    ['Regarder tout le nombre au lieu du chiffre des unités.', 'Retourner le signe < ou >.', 'Comparer les unités en premier.'],
    'Plumo a dessiné le signe > comme un crocodile affamé. Le crocodile a mangé le plus petit nombre : erreur, il doit ouvrir la bouche vers le plus grand ! 🐊');
  f('CE2-encadrer', 'CE2 : encadrer un nombre entre deux dizaines ou deux centaines',
    ['Encadrer, c’est trouver le nombre rond juste avant et le nombre rond juste après.', 'Entre deux dizaines : 347 est entre 340 et 350.', 'Entre deux centaines : 347 est entre 300 et 400.', 'On garde les chiffres de gauche et on remplace la fin par des zéros, puis on ajoute 10 (ou 100).', 'On écrit 340 < 347 < 350.'],
    'Entre quelles centaines se trouve 2 678 ?',
    ['On garde les chiffres jusqu’aux centaines : 2 6…', 'On remplace la fin par des zéros : 2 600.', 'La centaine suivante est 2 700.', '2 600 < 2 678 < 2 700.'],
    ['Repère le rang demandé : dizaines ou centaines.', 'Écris le nombre rond juste en dessous, puis ajoute 10 ou 100.', 'Vérifie que ton nombre est bien entre les deux.'],
    ['Confondre dizaines et centaines.', 'Prendre la dizaine d’après comme point de départ.', 'Oublier de vérifier que le nombre est bien entre les deux.'],
    'Plumo a encadré 347 entre 0 et 1 000. C’est vrai, mais le cadre est un peu grand pour la photo. 🖼️');
})();
