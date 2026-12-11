// Ami des mots — v13.94 (suite) : fiches de cours des chapitres de CE de js/mat-ce-plus.js.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('francais/ce1-lecture-vocabulaire', 'CE1 : lire, comprendre et enrichir son vocabulaire',
    ['Pour comprendre un texte, on cherche qui, où, quand, quoi et pourquoi.', 'Les petits mots « car », « parce que » donnent une raison ; « puis », « ensuite », « avant de » donnent l’ordre.', 'Synonymes (même sens), contraires (sens opposé), familles de mots (même radical).', 'On range les mots par catégories : fruits, animaux de la ferme, outils de la trousse.', 'Le dictionnaire donne le sens des mots, rangés par ordre alphabétique.'],
    '« Tom prend son parapluie parce qu’il pleut, puis il part à l’école. » Pourquoi prend-il son parapluie ? Que fait-il ensuite ?',
    ['On repère « parce que » : la raison suit, il pleut.', 'On repère « puis » : l’action suivante est de partir à l’école.', 'Réponse 1 : parce qu’il pleut.', 'Réponse 2 : il part à l’école.'],
    ['Lis la question, puis relis le texte pour trouver la réponse.', 'Souligne les mots qui donnent la raison ou l’ordre.', 'Réponds par une phrase.'],
    ['Inventer une réponse qui n’est pas dans le texte.', 'Prendre une expression imagée au pied de la lettre.', 'Croire que deux mots qui commencent pareil sont de la même famille.'],
    'Plumo a cru qu’« il pleut des cordes » voulait dire qu’on pouvait grimper au ciel. Il attend encore la première corde. 🪢');

  f('francais/ce2-conjugaison', 'CE2 : passé composé, imparfait, futur et verbes irréguliers',
    ['Passé composé = auxiliaire avoir ou être au présent + participe passé : j’ai mangé, elle est partie.', 'Avec être, le participe s’accorde avec le sujet : elles sont venues.', 'Imparfait : -ais, -ais, -ait, -ions, -iez, -aient (habitudes, descriptions du passé).', 'Futur : on ajoute -ai, -as, -a, -ons, -ez, -ont ; certains verbes changent de radical (j’irai, je ferai, je verrai, je pourrai, je viendrai).', 'Participes à connaître : pris, vu, dit, fait, mis, venu, allé.'],
    'Mets au passé composé : « Les filles vont au parc et prennent leur goûter. »',
    ['« Aller » se conjugue avec être : elles sont allées (accord féminin pluriel).', '« Prendre » se conjugue avec avoir : elles ont pris.', 'Phrase : « Les filles sont allées au parc et ont pris leur goûter. »', 'On vérifie l’accord du participe avec être, pas avec avoir.'],
    ['Repère d’abord l’auxiliaire, puis le participe.', 'Pour l’imparfait, pars de « nous » au présent.', 'Apprends par cœur les futurs irréguliers.'],
    ['Écrire « elle est allé » sans accord.', 'Dire « il a tombé » au lieu de « il est tombé ».', 'Écrire « j’allerai » au lieu de « j’irai ».'],
    'Plumo a dit « demain, j’allerai à la plage ». La plage n’a pas compris le rendez-vous et l’a attendu au futur irrégulier. 🏖️');

  f('svt/qlm-vivant', 'CE1-CE2 · Le vivant, le corps et la santé',
    ['Les animaux se nourrissent : herbivores (plantes), carnivores (viande), omnivores (de tout).', 'Ils naissent d’un œuf (ovipares) ou du ventre de leur mère (vivipares) ; certains se transforment (chenille, têtard).', 'Les plantes ont besoin d’eau, de lumière et de sels minéraux ; la graine germe avec de l’eau et de la chaleur.', 'Le corps : squelette, muscles, cœur, poumons, 5 sens, dents de lait puis définitives.', 'Hygiène et santé : se laver les mains, bien manger, dormir environ 10 heures, bouger.'],
    'On sème deux haricots : l’un reçoit de l’eau et de la lumière, l’autre seulement de l’eau, dans un placard. Que se passe-t-il ?',
    ['Les deux graines peuvent germer, car elles ont de l’eau.', 'La plante à la lumière devient verte et pousse bien.', 'La plante dans le placard devient pâle et faible.', 'Conclusion : pour bien grandir, la plante a besoin de lumière.'],
    ['Observe, puis compare deux situations en ne changeant qu’une chose.', 'Note tes observations dans un tableau.', 'Conclus par une phrase.'],
    ['Croire qu’une plante se nourrit seulement de terre.', 'Confondre ovipare et vivipare.', 'Oublier que l’être humain est un mammifère.'],
    'Plumo a arrosé son cactus tous les jours avec du chocolat chaud. Le cactus a demandé de l’eau, avec politesse mais fermeté. 🌵');

  f('physique/qlm-matiere', 'CE1-CE2 · La matière, l’électricité et les objets',
    ['L’eau existe sous trois états : solide (glace), liquide, gaz (vapeur).', 'Elle gèle à 0 °C et bout à 100 °C ; une flaque s’évapore au soleil.', 'Un aimant attire le fer, pas le bois, le plastique ou le papier.', 'Une ampoule s’allume si le circuit est fermé : pile, fils, ampoule ; la prise électrique est dangereuse.', 'Matériaux : naturels (bois, laine) ou fabriqués (plastique, verre) ; on trie pour recycler.'],
    'On fabrique un circuit avec une pile, deux fils et une ampoule, mais l’ampoule ne s’allume pas. Que vérifier ?',
    ['Vérifier que chaque fil touche bien une borne de la pile.', 'Vérifier que l’ampoule est bien reliée aux deux fils.', 'Vérifier que la pile n’est pas usée et que l’ampoule n’est pas grillée.', 'Quand la boucle est fermée, le courant passe et l’ampoule s’allume.'],
    ['Fais une expérience et observe ce qui change.', 'Dessine le circuit pour trouver l’endroit ouvert.', 'Ne touche jamais une prise électrique.'],
    ['Croire que l’eau qui s’évapore disparaît.', 'Penser que tous les métaux sont attirés par l’aimant.', 'Oublier qu’un circuit doit être fermé.'],
    'Plumo a voulu faire geler son jus au soleil pour gagner du temps. Le soleil a refusé, il est plutôt spécialiste de l’inverse. ☀️');

  f('histoire/qlm-temps-espace', 'CE1-CE2 · Se repérer dans le temps et l’espace',
    ['Le temps : 24 heures par jour, 7 jours par semaine, 12 mois par an, 4 saisons, 100 ans par siècle.', 'Une frise chronologique se lit de gauche (le plus ancien) à droite (le plus récent).', 'Les générations : grands-parents, parents, enfants ; on compare hier et aujourd’hui.', 'L’espace : plan vu d’en haut, carte, globe ; nord, est, sud, ouest ; le soleil se lève à l’est.', 'La France est en Europe ; Paris est sa capitale ; paysages : ville, campagne, montagne, littoral.'],
    'Place sur une frise trois naissances d’une même famille : celle du grand-père, celle de la mère et celle de l’enfant.',
    ['Le plus ancien : la naissance du grand-père, à gauche.', 'Ensuite : la naissance de la mère, au milieu.', 'Le plus récent : la naissance de l’enfant, à droite.', 'La frise montre trois générations dans l’ordre.'],
    ['Range toujours du plus ancien au plus récent.', 'Sur un plan, oriente-toi avec le nord en haut.', 'Utilise le calendrier pour compter les jours et les mois.'],
    ['Placer le plus récent à gauche.', 'Confondre l’est et l’ouest.', 'Confondre un plan (vu d’en haut) et une photo.'],
    'Plumo a rangé sa frise à l’envers. Selon lui, il est né avant son grand-père, qui n’a pas été d’accord. 👴');
})();
