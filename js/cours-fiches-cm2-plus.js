// Ami des mots — v13.22 : fiches de cours des nouveaux chapitres de CM2 (programmes de 2018, en vigueur au CM2 jusqu’en 2027).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('histoire/cm2-h-republique', 'CM2 : le temps de la République (1870-1905)',
    ['La IIIe République est proclamée en 1870 ; elle s’installe durablement dans les années 1870-1880.',
     'Ses symboles : Marianne, le drapeau tricolore, la Marseillaise (hymne national en 1879), le 14 juillet (fête nationale en 1880), la devise « Liberté, Égalité, Fraternité ».',
     'Les lois Jules Ferry rendent l’école primaire gratuite (1881), obligatoire de 6 à 13 ans et laïque (1882).',
     'En 1892, la République fête son centenaire (la Ire République date de 1792).',
     'En 1905, la loi de séparation des Églises et de l’État installe la laïcité.'],
    'Pourquoi dit-on que l’école de Jules Ferry est « gratuite, obligatoire et laïque » ?',
    ['Gratuite : les familles ne paient plus l’école publique.', 'Obligatoire : tous les enfants de 6 à 13 ans doivent être instruits.', 'Laïque : l’école publique ne donne pas d’enseignement religieux.'],
    ['Place les dates sur une frise : 1870, 1879, 1880, 1882, 1892, 1905.', 'Associe chaque symbole à ce qu’il représente.', 'Explique la laïcité avec tes mots : séparer l’État et les religions.'],
    ['Confondre 1792 (Ire République) et 1870 (IIIe République).', 'Croire que la laïcité interdit les religions (elle garantit la liberté de croire ou non).', 'Penser que l’école obligatoire date de la Révolution.'],
    'Plumo a voulu chanter la Marseillaise en hululant. Le maire lui a proposé de garder ça pour le 15 juillet. 🇫🇷');
  f('histoire/cm2-h-industrie', 'CM2 : l’âge industriel en France',
    ['Au XIXe siècle, la machine à vapeur, chauffée au charbon, transforme le travail et les transports.',
     'Le charbon est extrait dans les mines ; les usines rassemblent de nombreux ouvriers autour de machines.',
     'Le chemin de fer se développe à partir des années 1830-1840.',
     'Beaucoup de paysans partent vers les villes : c’est l’exode rural ; des cités ouvrières se construisent.',
     'Les conditions de travail sont dures : lois sur le travail des enfants (1841), syndicats autorisés (1884), repos du dimanche (1906).'],
    'Pourquoi des villes industrielles grandissent-elles près des mines de charbon ?',
    ['Les usines ont besoin de charbon pour leurs machines à vapeur.', 'S’installer près de la mine évite de longs transports.', 'Les ouvriers viennent habiter près des usines : la ville grandit.'],
    ['Relie chaque énergie à ses usages : charbon, vapeur, puis électricité et pétrole.', 'Compare le travail à l’atelier, à l’usine et à la mine.', 'Range les grandes inventions sur une frise.'],
    ['Croire que tous les Français travaillent à l’usine au XIXe siècle (beaucoup restent paysans).', 'Confondre la machine à vapeur et le moteur à essence.', 'Oublier que des enfants travaillaient à la mine.'],
    'Plumo voulait une locomotive à vapeur dans sa chambre. Ses parents ont proposé une bouilloire. 🚂');
  f('histoire/cm2-h-guerres', 'CM2 : les deux guerres mondiales',
    ['La Première Guerre mondiale dure de 1914 à 1918 ; les soldats français, les « poilus », vivent dans les tranchées (Verdun, 1916).',
     'L’armistice est signé le 11 novembre 1918 ; chaque commune a son monument aux morts.',
     'La Seconde Guerre mondiale dure de 1939 à 1945 ; la France est occupée et le régime de Vichy collabore avec l’Allemagne nazie.',
     'Le 18 juin 1940, le général de Gaulle appelle à continuer le combat ; la Résistance s’organise.',
     'Les nazis exterminent les Juifs d’Europe : c’est la Shoah. Le débarquement du 6 juin 1944 et la victoire du 8 mai 1945 mettent fin à la guerre en Europe.'],
    'Pourquoi le 11 novembre et le 8 mai sont-ils des jours fériés ?',
    ['Le 11 novembre rappelle l’armistice de 1918.', 'Le 8 mai rappelle la fin de la Seconde Guerre mondiale en Europe, en 1945.', 'Ces jours servent à se souvenir et à défendre la paix.'],
    ['Fais deux frises : 1914-1918 et 1939-1945.', 'Pour chaque date, retiens une phrase : ce qui se passe et ce que ça change.', 'Observe le monument aux morts de ta commune.'],
    ['Confondre l’armistice de 1918 et la victoire de 1945.', 'Croire que la Résistance n’était faite que de soldats.', 'Oublier que les femmes votent pour la première fois en 1945.'],
    'Plumo a demandé si les poilus étaient très poilus. La maîtresse a expliqué que c’était surtout un surnom affectueux. 🕊️');
  f('histoire/cm2-h-europe', 'CM2 : la construction européenne',
    ['Après 1945, des pays d’Europe décident de coopérer pour garantir la paix.',
     '1951 : la CECA ; 1957 : le traité de Rome ; 1992 : le traité de Maastricht crée l’Union européenne.',
     'L’Union européenne compte aujourd’hui 27 États membres ; le Royaume-Uni l’a quittée en 2020.',
     'Les citoyens élisent le Parlement européen depuis 1979 ; il siège notamment à Strasbourg.',
     'Symboles : le drapeau aux douze étoiles, l’hymne européen, l’euro (pièces et billets en 2002).'],
    'Pourquoi des pays qui s’étaient fait la guerre ont-ils voulu s’unir ?',
    ['Après deux guerres mondiales, ils veulent éviter un nouveau conflit.', 'Mettre en commun le charbon et l’acier rend la guerre plus difficile.', 'La coopération s’étend ensuite au commerce, à la monnaie, aux voyages.'],
    ['Place les grandes dates sur une frise.', 'Repère sur une carte quelques pays membres et non membres.', 'Distingue l’Europe (un continent) et l’Union européenne (une association de pays).'],
    ['Croire que tous les pays d’Europe sont dans l’Union européenne.', 'Penser que l’euro est utilisé partout dans l’Union.', 'Confondre le Parlement européen et l’Assemblée nationale.'],
    'Plumo a essayé de payer sa baguette en plumes européennes. Le boulanger n’accepte que les euros. 💶');
  f('histoire/cm2-g-mieux-habiter', 'CM2 : mieux habiter',
    ['Mieux habiter, c’est rendre les lieux de vie plus agréables et plus respectueux de l’environnement.',
     'La nature en ville (parcs, arbres, jardins partagés) rafraîchit l’air et accueille la biodiversité.',
     'Trier ses déchets permet de les recycler : verre, emballages et papiers, déchets de cuisine pour le compost.',
     'Un écoquartier utilise des énergies renouvelables, limite la voiture et favorise les transports en commun et le vélo.',
     'Chacun peut agir : trier, réduire ses déchets, économiser l’eau et l’énergie.'],
    'Où jeter un pot de confiture vide, une boîte en carton et des épluchures ?',
    ['Le pot en verre va au conteneur à verre.', 'La boîte en carton va dans le bac des emballages et papiers.', 'Les épluchures vont au composteur.'],
    ['Classe les déchets selon leur matière.', 'Pour un aménagement, demande-toi : à qui sert-il et que protège-t-il ?', 'Observe ton quartier : espaces verts, transports, tri.'],
    ['Mettre la vaisselle cassée avec le verre recyclable.', 'Croire que tout se recycle.', 'Oublier que réduire ses déchets compte encore plus que trier.'],
    'Plumo a voulu composter ses devoirs de maths. Le composteur n’accepte que les épluchures. 🌱');
  f('physique/cm2-s-electricite', 'CM2 : l’électricité',
    ['Un circuit électrique simple : un générateur (pile), des fils, un récepteur (lampe, moteur) et souvent un interrupteur.',
     'Le courant ne circule que si le circuit est fermé ; un interrupteur ouvert coupe le circuit.',
     'Les métaux et le graphite sont conducteurs ; le plastique, le bois, le verre et le caoutchouc sont isolants.',
     'Un court-circuit (relier directement les deux bornes de la pile) est dangereux : les fils chauffent.',
     'Les piles de 1,5 V ou 4,5 V sont sans danger ; le courant des prises (230 V) est dangereux.'],
    'Une lampe reliée à une pile ne s’allume pas. Que vérifier ?',
    ['Le circuit est-il bien fermé, sans fil débranché ?', 'L’interrupteur est-il fermé ?', 'La pile est-elle chargée et la lampe en bon état ?'],
    ['Suis le trajet du courant avec ton doigt, d’une borne à l’autre.', 'Teste les matériaux avec un circuit et une lampe.', 'Schématise le circuit avec les symboles.'],
    ['Croire qu’un seul fil suffit à allumer une lampe.', 'Penser que le bois laisse passer le courant.', 'Jouer avec les prises électriques.'],
    'Plumo a voulu brancher sa lampe sur un ver luisant. Le ver luisant a refusé, poliment. 💡');
  f('svt/cm2-s-digestion-respiration', 'CM2 : digestion, respiration et mouvement',
    ['Les aliments traversent le tube digestif : bouche, œsophage, estomac, intestin grêle, gros intestin.',
     'La digestion transforme les aliments en nutriments, qui passent dans le corps à travers la paroi de l’intestin grêle.',
     'À l’inspiration, l’air entre dans les poumons par la trachée ; à l’expiration, il en sort.',
     'Le corps prend l’oxygène de l’air et rejette du dioxyde de carbone.',
     'Pour bouger, les muscles se contractent et tirent sur les os, au niveau des articulations.'],
    'Que devient une bouchée de pain ?',
    ['Dans la bouche, les dents la broient et la salive la mouille.', 'Elle descend par l’œsophage jusqu’à l’estomac, où elle est brassée.', 'Dans l’intestin grêle, les nutriments passent dans le corps ; le reste va au gros intestin.'],
    ['Récite le trajet des aliments dans l’ordre.', 'Associe chaque organe à sa fonction.', 'Pose la main sur ton ventre pour sentir l’inspiration et l’expiration.'],
    ['Croire que l’air va dans l’estomac.', 'Confondre l’œsophage (aliments) et la trachée (air).', 'Penser que les muscles poussent les os (ils tirent).'],
    'Plumo a essayé de respirer avec l’estomac. Il a juste eu le hoquet. 🫁');
  // Chapitres repris du CM1 2026 (mêmes notions au programme du CM2 de 2018) : même fiche, titre de CM2.
  for(const [src, dst, titre] of [['histoire/cm1-g-se-deplacer', 'histoire/cm2-g-se-deplacer', 'CM2 : se déplacer en France, en Europe et dans le monde'],
    ['histoire/cm1-g-internet', 'histoire/cm2-g-internet', 'CM2 : communiquer d’un bout à l’autre du monde grâce à Internet'], ['techno/cm1-s-programmer', 'techno/cm2-s-programmer', 'CM2 : programmer un robot']]){
    const x = C.get(src); if(x) C.ajouter(dst, Object.assign({}, x, { titre }));
  }
})();
