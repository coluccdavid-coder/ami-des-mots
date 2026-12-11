// Ami des mots — v13.82 : fiches de cours de français de seconde, une par objet d’étude (js/mat-francais-2nde-plus.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('francais/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('fr2-poesie', 'La poésie du Moyen Âge au XVIIIe siècle',
    ['Moyen Âge : formes fixes à refrain (ballade, rondeau) ; Villon, Christine de Pizan, Charles d’Orléans.', 'XVIe siècle : la Pléiade (Ronsard, Du Bellay) imite les Anciens et impose le sonnet ; Louise Labé chante la passion.', 'Baroque (fin XVIe - début XVIIe) : mouvement, illusion, contrastes ; d’Aubigné engagé dans « Les Tragiques ».', 'Classicisme (XVIIe) : ordre, clarté, « plaire et instruire » ; Boileau, La Fontaine.', 'Outils : compter les syllabes (e muet, diérèse), repérer la césure, les rimes (plates, croisées, embrassées ; pauvres, suffisantes, riches).'],
    'Analyse la forme d’un quatrain d’alexandrins aux rimes ABBA.',
    ['Compter les syllabes de chaque vers : douze, en prononçant les e muets devant consonne.', 'Repérer la césure à l’hémistiche, après la sixième syllabe.', 'Identifier les rimes : ABBA, ce sont des rimes embrassées ; noter leur richesse.', 'Relier la forme au sens : la rime ou l’enjambement met en valeur quels mots ?'],
    ['Toujours relier une remarque de forme à un effet de sens.', 'Citer le vers entre guillemets et nommer le procédé.', 'Situer le poème : siècle, mouvement, forme.'],
    ['Oublier de compter les e muets prononcés.', 'Confondre rimes croisées (ABAB) et embrassées (ABBA).', 'Décrire la forme sans dire à quoi elle sert.'],
    'Plumo a écrit un sonnet de quinze vers. Il dit que le quinzième est un bonus. 🪶');

  f('fr2-idees-presse', 'La littérature d’idées et la presse du XIXe au XXIe siècle',
    ['La littérature d’idées défend une thèse : essai, discours, lettre ouverte, pamphlet, article.', 'Grands textes : Hugo contre la misère, Zola « J’accuse…! » (1898), Beauvoir « Le Deuxième Sexe » (1949), Césaire « Discours sur le colonialisme » (1950).', 'La presse : éditorial, chronique, reportage, fait divers ; loi de 1881 sur la liberté de la presse.', 'Argumenter : thèse, arguments, exemples, concession, réfutation ; persuader par l’éthos, le pathos, le logos.', 'Esprit critique : recouper les sources, repérer la ligne éditoriale, débusquer les infox.'],
    'Repère la stratégie argumentative d’une lettre ouverte.',
    ['Identifier l’émetteur, le destinataire et le support de publication.', 'Formuler la thèse en une phrase.', 'Relever les arguments, les exemples et les éventuelles concessions.', 'Repérer les procédés pour toucher (pathos) et pour convaincre (logos).'],
    ['Distinguer convaincre (raison) et persuader (émotions).', 'Pour une source de presse : qui écrit, quand, dans quel journal ?', 'Utiliser les connecteurs logiques : certes, mais, donc, en effet.'],
    ['Confondre thèse et argument.', 'Prendre un article d’opinion pour une information neutre.', 'Oublier que la liberté de la presse a des limites (diffamation).'],
    'Plumo a rédigé un éditorial sur les graines. Tirage : un exemplaire, lu par le pigeon d’à côté. 📰');

  f('fr2-roman', 'Le roman et le récit du XVIIIe au XXIe siècle',
    ['XVIIIe siècle : roman épistolaire (Laclos), roman de la passion (Prévost).', 'XIXe siècle : réalisme (Stendhal, Balzac, Flaubert), naturalisme (Zola), nouvelle (Maupassant).', 'XXe-XXIe siècles : Proust et la mémoire, Camus et l’absurde, le Nouveau Roman, Annie Ernaux (Nobel 2022).', 'Outils : narrateur, focalisation (zéro, interne, externe), ordre du récit (analepse, prolepse, ellipse).', 'Paroles rapportées : discours direct, indirect, indirect libre.'],
    'Étudie l’incipit d’un roman : que nous apprend-il ?',
    ['Repérer le cadre : lieu, époque, atmosphère.', 'Identifier les personnages présentés et la manière de les présenter.', 'Déterminer le narrateur et la focalisation.', 'Formuler les attentes créées chez le lecteur (genre, intrigue, ton).'],
    ['Relier chaque procédé à un effet sur le lecteur.', 'Citer de courts passages pour appuyer l’analyse.', 'Situer l’œuvre dans son mouvement littéraire.'],
    ['Confondre auteur et narrateur.', 'Confondre analepse (retour en arrière) et prolepse (anticipation).', 'Résumer l’histoire au lieu d’analyser l’écriture.'],
    'Plumo a commencé un roman en vingt tomes. Il en est à la première phrase, mais elle est très bien. 📖');

  f('fr2-theatre', 'Le théâtre du XVIIe au XXIe siècle',
    ['XVIIe siècle : tragédie (Corneille, Racine) et comédie (Molière) ; règles classiques : trois unités, vraisemblance, bienséance.', 'XVIIIe siècle : Marivaux (marivaudage), Beaumarchais (critique des privilèges).', 'XIXe siècle : le drame romantique (« Hernani », 1830 ; « Lorenzaccio »).', 'XXe-XXIe siècles : Jarry, théâtre de l’absurde (Ionesco, Beckett), théâtre contemporain (Mouawad).', 'Outils : réplique, tirade, monologue, aparté, stichomythie, didascalie, double énonciation, quiproquo.'],
    'Analyse une scène d’exposition.',
    ['Repérer les informations données : qui, où, quand, quel conflit.', 'Observer la forme du dialogue : répliques, tirades, apartés.', 'Montrer comment le spectateur est informé sans artifice (double énonciation).', 'Dire quelles attentes la scène crée : tragédie ou comédie ?'],
    ['Penser à la représentation : jeu, décor, mise en scène.', 'Utiliser le vocabulaire du théâtre avec précision.', 'Toujours rattacher la pièce à son époque et à son genre.'],
    ['Confondre monologue (seul en scène) et aparté (pour soi, devant d’autres).', 'Oublier les didascalies dans l’analyse.', 'Lire une pièce comme un roman, sans imaginer la scène.'],
    'Plumo a joué Rodrigue. Au moment du dilemme, il a choisi le goûter. 🎭');
})();
