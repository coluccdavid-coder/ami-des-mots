// Ami des mots — v13.15 : fiches de cours d’histoire, de géographie et d’EMC de CM1 et de CM2 (programme du cycle 3).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('histoire/cm1-histoire', 'CM1 (ancien programme) : de la Préhistoire à l’Empire',
    ['Préhistoire : avant l’écriture ; peintures de Lascaux (plus de 15 000 ans). Antiquité : les Gaulois, puis la conquête romaine (Alésia, 52 av. J.-C.).',
     'Moyen Âge : Clovis baptisé vers 500, Charlemagne empereur en 800 ; seigneurs, châteaux forts, paysans qui paient taxes et corvées.',
     'Le temps des rois : François Ier (Renaissance), Henri IV et l’édit de Nantes (1598), Louis XIV le Roi-Soleil à Versailles.',
     'La Révolution : prise de la Bastille (14 juillet 1789), Déclaration des droits de l’homme et du citoyen (26 août 1789), fin de la monarchie (1792).',
     'L’Empire : Napoléon Bonaparte, empereur en 1804, crée le Code civil, les lycées et les préfets.'],
    'Range dans l’ordre : sacre de Napoléon, baptême de Clovis, prise de la Bastille, couronnement de Charlemagne.',
    ['Baptême de Clovis : vers 500.', 'Couronnement de Charlemagne : 800.', 'Prise de la Bastille : 1789.', 'Sacre de Napoléon : 1804.'],
    ['Place chaque événement sur une frise chronologique.', 'Repère le siècle : l’an 800 est au IXe siècle, 1789 au XVIIIe.', 'Associe chaque personnage à une image clé (Versailles, Bastille, Code civil).'],
    ['Confondre Charlemagne et Clovis.', 'Croire que Louis XIV a fait la Révolution.', 'Oublier qu’« avant J.-C. » compte à rebours.'],
    'Plumo a voulu inviter Vercingétorix au sacre de Napoléon. Le carton d’invitation s’est perdu quelque part entre Alésia et Notre-Dame. 🎟️');
  f('histoire/cm2-histoire', 'CM2 : de la République à l’Union européenne',
    ['1848 : abolition définitive de l’esclavage et suffrage universel masculin. 1881-1882 : lois de Jules Ferry, école gratuite, laïque et obligatoire.',
     'Âge industriel (XIXe siècle) : machine à vapeur, usines, chemins de fer, exode rural vers les villes.',
     'Première Guerre mondiale (1914-1918) : guerre des tranchées, les poilus ; armistice le 11 novembre 1918.',
     'Seconde Guerre mondiale (1939-1945) : appel du 18 juin 1940 (de Gaulle), Résistance, Shoah ; capitulation de l’Allemagne le 8 mai 1945.',
     'Après 1945 : vote des femmes (1944-1945), Ve République (1958), construction européenne, abolition de la peine de mort (1981), euro (2002).'],
    'Pourquoi le 11 Novembre et le 8 Mai sont-ils des jours fériés en France ?',
    ['Le 11 novembre 1918, l’armistice met fin aux combats de la Première Guerre mondiale.', 'Le 8 mai 1945, l’Allemagne nazie capitule : la Seconde Guerre mondiale se termine en Europe.', 'Ce sont des jours de mémoire pour les victimes et pour la paix.'],
    ['Construis une frise des grandes dates du XIXe et du XXe siècle.', 'Relie chaque date à ce qu’elle change dans la vie des gens (école, vote, travail).', 'Distingue bien les deux guerres mondiales.'],
    ['Confondre 1918 et 1945.', 'Croire que les femmes votent depuis la Révolution.', 'Mélanger la Ve République et la Révolution.'],
    'Plumo a fêté l’euro en 1848. Le boulanger lui a rendu la monnaie… en francs. 💶');
  f('histoire/cm-geo', 'CM : géographie — la France, lire une carte, habiter, se déplacer',
    ['Une carte a un titre, une orientation (le nord), une échelle et une légende qui explique couleurs et symboles.',
     'La France métropolitaine (Europe de l’Ouest) : 13 régions, des montagnes (Alpes, mont Blanc ; Pyrénées ; Massif central), des fleuves (Loire, Seine, Rhône, Garonne).',
     'Elle est bordée par la mer du Nord, la Manche, l’Atlantique et la Méditerranée.',
     'La plupart des Français vivent dans des aires urbaines ; beaucoup font chaque jour des trajets domicile-travail.',
     'Mieux habiter : écoquartiers, transports en commun, vélo ; Internet relie le monde grâce aux câbles sous-marins et aux satellites.'],
    'Sur une carte à l’échelle 1 cm = 20 km, deux villes sont à 4 cm. Quelle distance les sépare ?',
    ['1 cm représente 20 km.', '4 cm représentent 4 × 20 = 80 km.', 'Les deux villes sont à 80 km à vol d’oiseau.'],
    ['Lis d’abord le titre et la légende.', 'Oriente-toi avec le nord.', 'Utilise l’échelle pour calculer les distances.'],
    ['Confondre fleuve et rivière, ou région et département.', 'Oublier que l’échelle donne une distance à vol d’oiseau.', 'Lire la carte sans regarder la légende.'],
    'Plumo a lu la carte à l’envers et a cherché la Méditerranée à Lille. Les mouettes du Nord l’ont gentiment raccompagné. 🧭');
  f('histoire/cm-emc', 'CM : enseignement moral et civique',
    ['La République a une devise (« Liberté, Égalité, Fraternité ») et des symboles : drapeau tricolore, Marseillaise, Marianne, 14 Juillet.',
     'La laïcité garantit la liberté de conscience : l’école publique est neutre et respecte toutes les convictions.',
     'Les lois sont votées par le Parlement (Assemblée nationale et Sénat) ; la commune est dirigée par le maire ; on vote à 18 ans.',
     'Les enfants ont des droits (Convention internationale des droits de l’enfant, 1989) et des devoirs.',
     'Vivre ensemble : respecter les règles, élire des délégués, refuser le harcèlement (en parler, 3018), être prudent sur Internet.'],
    'Un élève se fait moquer tous les jours dans la cour. Que faire ?',
    ['Ne pas rire ni participer : ce serait aider les harceleurs.', 'Soutenir l’élève et en parler à un adulte de confiance (enseignant, parent).', 'Si cela se passe aussi en ligne, ne pas partager, et appeler le 3018.'],
    ['Repère les valeurs en jeu (respect, égalité, solidarité).', 'Pense aux droits et aux devoirs de chacun.', 'Cherche l’adulte ou l’institution qui peut agir.'],
    ['Croire que la laïcité interdit de croire.', 'Penser que le président vote seul les lois.', 'Croire que parler du harcèlement, c’est « balancer ».'],
    'Plumo voulait voter à 9 ans. On lui a proposé de commencer par élire le délégué de classe. Il a fait campagne avec des graines. 🗳️');
})();
