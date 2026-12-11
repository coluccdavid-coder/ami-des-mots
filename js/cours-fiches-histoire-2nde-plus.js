// Ami des mots — v13.81 : fiches de cours d’histoire-géographie de seconde, une par chapitre de js/mat-histoire-2nde-plus.js.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('histoire/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('h2-mediterranee', 'La Méditerranée antique et médiévale',
    ['Athènes invente au Ve siècle av. J.-C. une démocratie directe, réservée aux citoyens hommes (Périclès, l’Ecclésia).', 'Rome bâtit un empire autour du « mare nostrum » : Auguste, la pax romana, l’édit de Caracalla (212).', 'Au Moyen Âge, trois mondes se partagent la Méditerranée : Occident chrétien, Empire byzantin, monde musulman.', 'Croisades (1095), Reconquista (achevée en 1492), prise de Constantinople (1453) : des affrontements.', 'Mais aussi des échanges : Venise et Gênes, Cordoue, Averroès, chiffres « arabes », papier.'],
    'Montre que la Méditerranée médiévale est à la fois un espace d’affrontements et d’échanges.',
    ['Définir les trois civilisations présentes et leurs capitales (Rome, Constantinople, Bagdad puis Cordoue).', 'Donner deux exemples d’affrontements datés : la première croisade (1095), la prise de Constantinople (1453).', 'Donner deux exemples d’échanges : le commerce vénitien, les traductions d’Averroès.', 'Conclure : la mer sépare autant qu’elle relie, ses empreintes demeurent (mots, institutions, savoirs).'],
    ['Toujours situer : une date, un lieu, un acteur.', 'Distinguer citoyen (droits politiques) et habitant.', 'Dans un développement, alterner arguments et exemples précis.'],
    ['Croire que tous les Athéniens votaient : femmes, métèques et esclaves en étaient exclus.', 'Confondre Empire byzantin (orthodoxe, Constantinople) et Empire ottoman (musulman, à partir de 1453).', 'Oublier les échanges en ne parlant que des guerres.'],
    'Plumo a voulu voter à l’Ecclésia. On lui a rappelé qu’il était un oiseau, et en plus pas athénien. 🏛️');

  f('h2-nouveau-monde', 'XVe-XVIe siècles : un nouveau rapport au monde',
    ['Les Grandes découvertes : Colomb (1492), Vasco de Gama (1498), Magellan et Elcano (premier tour du monde, de 1519 à 1522).', 'Le traité de Tordesillas (1494) partage le monde entre Espagne et Portugal ; Cortés et Pizarro conquièrent les empires aztèque et inca.', 'Les Amérindiens sont décimés par les maladies et le travail forcé ; Las Casas les défend à Valladolid.', 'L’imprimerie de Gutenberg (vers 1450) diffuse l’humanisme (Érasme) et la Renaissance (Léonard de Vinci).', 'La Réforme de Luther (1517) brise l’unité chrétienne ; l’Église répond par le concile de Trente.'],
    'Explique pourquoi le XVIe siècle marque un nouveau rapport au monde pour les Européens.',
    ['Rappeler l’élargissement de l’horizon : nouvelles routes maritimes, nouveaux continents.', 'Montrer les conséquences pour les peuples conquis : effondrement démographique, controverse de Valladolid.', 'Montrer le renouveau intellectuel : imprimerie, humanisme, Copernic.', 'Montrer la rupture religieuse : Luther, Calvin, puis la Réforme catholique.'],
    ['Classer les changements : géographiques, économiques, intellectuels, religieux.', 'Utiliser les bons mots : humanisme, Renaissance, Réforme.', 'Toujours donner le point de vue des peuples conquis, pas seulement celui des Européens.'],
    ['Confondre Renaissance (arts), humanisme (idées) et Réforme (religion).', 'Croire que Colomb savait qu’il arrivait sur un nouveau continent.', 'Attribuer la chute de la population amérindienne aux seules guerres.'],
    'Plumo a tenté le tour du monde en pédalo. Il est arrivé au bout du lac, c’est déjà ça. ⛵');

  f('h2-etat-moderne', 'L’État à l’époque moderne : France et Angleterre',
    ['En France, la monarchie absolue de droit divin culmine avec Louis XIV (règne personnel de 1661 à 1715), à Versailles.', 'L’État se renforce : intendants, armée, impôts (taille, gabelle), Colbert et le mercantilisme, Académie française.', 'La révocation de l’édit de Nantes (1685) interdit le protestantisme.', 'En Angleterre, après l’exécution de Charles Ier (1649) et la Glorieuse Révolution (1688), le Bill of Rights (1689) limite le roi.', 'Locke justifie un pouvoir fondé sur le consentement : l’Angleterre devient une monarchie parlementaire.'],
    'Compare l’exercice du pouvoir en France et en Angleterre vers 1700.',
    ['Présenter le modèle français : le roi décide seul, au nom de Dieu, entouré de ministres choisis par lui.', 'Présenter le modèle anglais : le Parlement vote l’impôt et l’armée, l’Habeas Corpus protège contre l’arbitraire.', 'Relever un point commun : deux États qui se renforcent (armée, administration, impôts).', 'Conclure sur la différence : pouvoir concentré en France, pouvoir partagé en Angleterre.'],
    ['Pour une comparaison, construire un tableau : qui fait les lois, qui lève l’impôt, quelles libertés.', 'Citer un texte fondateur pour chaque pays.', 'Ne pas juger avec nos valeurs actuelles sans expliquer le contexte.'],
    ['Croire que « absolu » veut dire sans aucune limite : le roi respecte les lois fondamentales du royaume et la religion.', 'Confondre la Fronde (France) et la Glorieuse Révolution (Angleterre).', 'Penser que le Parlement anglais est élu par tous : seule une minorité vote.'],
    'Plumo a demandé à assister au lever du roi. On l’a mis au coucher : il dormait déjà. 👑');

  f('h2-xviie-xviiie', 'Dynamiques et ruptures des XVIIe-XVIIIe siècles',
    ['La révolution scientifique : Galilée, Newton (1687), Harvey, Lavoisier ; l’expérience et le calcul s’imposent.', 'Les Lumières défendent la raison, la tolérance et la liberté : Montesquieu, Voltaire, Rousseau, Diderot et l’Encyclopédie.', 'Les idées circulent dans les salons, cafés, académies ; des souverains se veulent « éclairés ».', 'Le commerce triangulaire déporte environ 12 millions d’Africains ; le Code noir (1685) encadre l’esclavage.', 'Saint-Domingue se révolte avec Toussaint Louverture : Haïti indépendant en 1804 ; abolition française en 1848.'],
    'Montre que le XVIIIe siècle est à la fois un siècle de progrès des idées et un siècle de l’esclavage.',
    ['Présenter les progrès scientifiques et les idées des Lumières, avec deux auteurs précis.', 'Présenter le commerce triangulaire et le système des plantations.', 'Souligner la contradiction : on proclame la liberté pendant que la traite s’intensifie.', 'Montrer les ruptures : révolte de Saint-Domingue, abolitions de 1794 et de 1848.'],
    ['Associer chaque philosophe à une idée et une œuvre.', 'Toujours donner des ordres de grandeur pour la traite et les populations.', 'Montrer les acteurs de l’abolition, y compris les esclaves révoltés eux-mêmes.'],
    ['Confondre Montesquieu (séparation des pouvoirs) et Rousseau (souveraineté du peuple).', 'Croire que la Révolution de 1789 a aboli l’esclavage tout de suite : c’est en 1794, puis 1848.', 'Oublier que des philosophes ont aussi critiqué l’esclavage.'],
    'Plumo a voulu écrire un article de l’Encyclopédie sur les plumes. Diderot a dit : « trop léger ». 📚');

  f('g2-environnements', 'Sociétés et environnements : des équilibres fragiles',
    ['Un risque = un aléa (séisme, crue, cyclone) qui menace des enjeux (habitants, bâtiments).', 'La vulnérabilité dépend du niveau de développement, de la préparation et de l’organisation.', 'Le changement climatique, étudié par le GIEC, est dû surtout au CO₂ des énergies fossiles ; l’accord de Paris (2015) veut le limiter.', 'Les ressources (eau, énergie, forêts) sont inégalement réparties et parfois surexploitées (mer d’Aral, Amazonie).', 'Le développement durable concilie économie, société et environnement ; la transition énergétique en est un levier.'],
    'Explique pourquoi un même séisme ne fait pas les mêmes dégâts partout.',
    ['Distinguer l’aléa (la force du séisme) et les enjeux exposés (population, bâtiments).', 'Expliquer la vulnérabilité : normes de construction, plans de secours, richesse du pays.', 'Prendre deux exemples contrastés : un pays riche préparé, un pays pauvre peu préparé.', 'Conclure : risque = aléa × vulnérabilité, la prévention réduit les pertes.'],
    ['Toujours définir les notions (aléa, enjeu, vulnérabilité, résilience).', 'Partir d’un exemple localisé pour monter en généralité.', 'Sur un croquis, distinguer les zones exposées et les aménagements de protection.'],
    ['Confondre aléa et risque.', 'Croire qu’une catastrophe est uniquement « naturelle » : les choix humains comptent.', 'Confondre météo d’un jour et climat sur trente ans.'],
    'Plumo a construit un nid parasismique. Il tremble quand même, mais de froid. 🌍');

  f('g2-mondialisation-mers', 'Territoires dans la mondialisation : mers et océans',
    ['La mondialisation met en relation les territoires par des flux de marchandises, de personnes, de capitaux et d’informations.', 'Environ 80 à 90 % des marchandises voyagent par la mer, grâce au conteneur et aux grands ports (Shanghai, Rotterdam).', 'Les détroits et canaux (Malacca, Ormuz, Suez, Panama) sont des passages stratégiques.', 'La ZEE donne à un État l’exploitation des ressources jusqu’à 200 milles marins ; la France a la deuxième du monde.', 'Les océans subissent pollution plastique et rivalités (Arctique, piraterie, câbles sous-marins).'],
    'Décris le trajet d’un conteneur de Shanghai à Rotterdam.',
    ['Partir du port de Shanghai, premier port à conteneurs du monde, sur une façade maritime chinoise.', 'Traverser le détroit de Malacca, l’océan Indien puis la mer Rouge.', 'Emprunter le canal de Suez et la Méditerranée, puis le détroit de Gibraltar.', 'Remonter jusqu’à Rotterdam, à l’embouchure du Rhin, d’où le conteneur repart en train, péniche ou camion.'],
    ['Nommer les passages stratégiques sur une carte.', 'Distinguer flux (ce qui circule) et territoires (ports, façades, arrière-pays).', 'Penser aux acteurs : États, armateurs, ports, organisations internationales.'],
    ['Croire que l’avion transporte l’essentiel des marchandises.', 'Confondre ZEE et eaux territoriales (12 milles).', 'Oublier les effets négatifs : pollution, inégalités entre territoires.'],
    'Plumo a voulu voyager dans un conteneur. Il a fini entre 4 000 paires de baskets. 📦');

  f('g2-mobilites', 'Des mobilités généralisées',
    ['Environ 280 millions de migrants internationaux, soit autour de 3,6 % de l’humanité ; beaucoup de migrations se font entre pays du Sud.', 'Un réfugié fuit des persécutions (convention de Genève, 1951) ; un déplacé interne reste dans son pays ; le HCR les aide.', 'Les migrants envoient des remises à leur famille, parfois plus importantes que l’aide au développement.', 'Le tourisme international explose grâce à l’avion ; la France est la première destination ; le surtourisme pose problème.', 'Les mobilités du quotidien (pendulaires) organisent la vie des métropoles.'],
    'Classe les différentes mobilités selon leur durée et leur cause.',
    ['Mobilités quotidiennes : trajets domicile-travail (pendulaires).', 'Mobilités temporaires : tourisme, études, travail saisonnier.', 'Mobilités durables choisies : migrations de travail, fuite des cerveaux.', 'Mobilités contraintes : réfugiés, déplacés internes, déplacés climatiques.'],
    ['Toujours préciser l’échelle : locale, nationale, internationale.', 'Utiliser des chiffres arrondis et sourcés (ONU, HCR).', 'Présenter les effets pour le pays de départ et pour le pays d’arrivée.'],
    ['Croire que la plupart des migrants vont du Sud vers le Nord.', 'Confondre réfugié et migrant économique.', 'Oublier que le tourisme est aussi une mobilité.'],
    'Plumo migre chaque hiver vers le radiateur du salon. Il appelle ça une mobilité saisonnière. 🐦');
})();
