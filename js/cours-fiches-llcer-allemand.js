// Ami des mots — v11.8 : fiches de cours de la spécialité LLCER allemand (js/mat-llcer-allemand.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (k, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('llcer-allemand/' + k, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const DOC = ['Situer chaque document : auteur, date, nature, contexte.', 'Relier le document à la thématique et à l’axe du programme.', 'Rédiger en allemand, avec des connecteurs et un vocabulaire précis.'];

  f('llal1-imaginaires', 'Les imaginaires',
    ['Les frères Grimm publient leurs contes à partir de 1812 : Schneewittchen, Rotkäppchen, Hänsel und Gretel.', 'Le romantisme cultive la Sehnsucht, la fleur bleue de Novalis et la nature mystérieuse.', 'Le fantastique (Hoffmann, Der Sandmann) fait hésiter entre réel et surnaturel ; Kafka (Die Verwandlung, 1915) pousse l’absurde.', 'Goethe : Faust et son pacte avec Méphisto, Der Erlkönig, Der Zauberlehrling.', 'Cinéma expressionniste : Caligari (1920), Nosferatu (1922), Metropolis (1927).'],
    'Analyser la ballade « Der Erlkönig ».',
    ['Repérer les trois voix : le père, l’enfant, le roi des aulnes.', 'Montrer la montée de l’angoisse et le rythme du galop.', 'Interpréter : fièvre réelle ou appel du surnaturel ? Le doute est fantastique.'],
    DOC,
    ['Confondre conte populaire (Volksmärchen) et conte d’auteur (Kunstmärchen).', 'Raconter l’histoire au lieu d’analyser les procédés.', 'Oublier le contexte : romantisme, expressionnisme, après-guerre.'],
    'Plumo a cherché la fleur bleue des romantiques. Il n’a trouvé qu’un myosotis, mais il l’a trouvé très poétique. 🌼');
  f('llal1-memoire', 'Représentations et expressions de la mémoire',
    ['1933 : autodafés ; la Rose blanche résiste en 1942 et 1943 ; 1945 : « Stunde Null », procès de Nuremberg.', '1949 : naissance de la RFA (23 mai) et de la RDA (7 octobre) ; 1961 : construction du mur.', '9 novembre 1989 : chute du mur ; 3 octobre 1990 : réunification, fête nationale.', 'Lieux de mémoire : Stolpersteine, Mémorial de Berlin (2005), Checkpoint Charlie ; geste de Willy Brandt à Varsovie (1970).', 'Œuvres : Der Vorleser, Die Blechtrommel, Der geteilte Himmel, Good Bye, Lenin!, Das Leben der Anderen.'],
    'Présenter un « Stolperstein » trouvé dans une rue.',
    ['Décrire : un pavé de laiton gravé d’un nom, de dates et d’un destin.', 'Expliquer : une mémoire individuelle, au pied du dernier domicile choisi.', 'Relier à la notion de « Vergangenheitsbewältigung ».'],
    DOC,
    ['Confondre la construction du mur (1961) et sa chute (1989).', 'Confondre la Stasi (RDA) et la Gestapo (nazisme).', 'Juger sans nuancer : présenter les points de vue des documents.'],
    'Plumo voulait écrire ses mémoires sur un Stolperstein. On lui a expliqué que ce n’était pas un bloc-notes. 📝');
  f('llalt-liens', 'Formes et fondements des liens sociaux',
    ['Bismarck crée les premières assurances sociales (1883, 1884, 1889).', 'La Loi fondamentale de 1949 (article 1 : la dignité humaine est intangible) fonde un État fédéral de 16 Länder.', 'Économie sociale de marché, cogestion (Mitbestimmung), formation duale, vie associative (Vereine).', 'Migrations : Gastarbeiter depuis 1955, accueil des réfugiés en 2015 (« Wir schaffen das »).', 'Le théâtre de la société : Lessing (Nathan der Weise), Schiller, Hauptmann (Die Weber), Brecht, Dürrenmatt, Frisch.'],
    'Expliquer le mécanisme de « Der Besuch der alten Dame ».',
    ['Situation : une ville ruinée reçoit une offre d’un milliard.', 'Évolution : les habitants refusent, puis achètent à crédit et se préparent à céder.', 'Sens : la communauté sacrifie sa morale à son intérêt.'],
    DOC,
    ['Confondre RFA (Ouest) et RDA (Est).', 'Réduire l’Allemagne à Berlin : le fédéralisme compte.', 'Oublier que les liens sociaux évoluent avec les migrations.'],
    'Plumo a fondé un Verein des amateurs de graines. Président, trésorier et unique membre : quelle organisation ! 🌻');
  f('llalt-voyages', 'Voyages : circulation des hommes et des idées',
    ['Luther affiche ses thèses en 1517 et traduit la Bible ; l’imprimerie de Gutenberg diffuse les idées.', 'La Hanse relie les villes marchandes du Nord ; les compagnons font leur « Walz ».', 'Goethe en Italie (1786-1788), Humboldt en Amérique (1799-1804), Forster avec Cook.', 'Exils : Heine à Paris, Thomas Mann aux États-Unis, Anna Seghers (Transit).', 'Europe : traité de l’Élysée (1963), Schengen (1985), Erasmus (1987).'],
    'Comparer le voyage de Goethe et celui d’un étudiant Erasmus.',
    ['Identifier le but : se former, découvrir une autre culture.', 'Montrer ce qui change : moyens de transport, liberté de circulation.', 'Conclure : le voyage reste une étape de la formation de soi (Bildung).'],
    DOC,
    ['Confondre « Fernweh » (envie de partir) et « Heimweh » (mal du pays).', 'Oublier les voyages contraints : exil, émigration.', 'Énumérer des noms sans les relier à la thématique.'],
    'Plumo a voulu faire sa « Walz » de compagnon. Au bout de trois jours, il est rentré au perchoir : la nostalgie l’a rattrapé. 🧳');
  f('llalt-mythologies', 'L’espace germanophone et ses mythologies',
    ['Le Nibelungenlied (vers 1200) : Siegfried, Kriemhild, Hagen et le trésor englouti dans le Rhin ; Wagner en tire le Ring.', 'Le Rhin et la Lorelei (Heine, 1824) ; la forêt, protectrice et inquiétante.', 'Faust : du livre populaire de 1587 à Goethe et Thomas Mann.', 'Légendes : joueur de flûte de Hamelin, Barberousse au Kyffhäuser, Walpurgisnacht, Golem, Rübezahl, Guillaume Tell.', 'Mythes nationaux : Arminius (Hermann), Neuschwanstein, et leur détournement par la propagande nazie.'],
    'Analyser la figure de la Lorelei.',
    ['Raconter la légende : une jeune femme chante sur un rocher du Rhin.', 'Analyser le poème de Heine : beauté, danger, mélancolie.', 'Montrer comment le mythe nourrit le tourisme et l’identité rhénane.'],
    DOC,
    ['Confondre « Sage » (légende liée à un lieu) et « Märchen » (conte).', 'Oublier la dimension critique : un mythe peut être manipulé.', 'Réciter une légende sans l’interpréter.'],
    'Plumo a chanté sur un rocher du Rhin comme la Lorelei. Les bateliers ont simplement mis des bouchons d’oreille. 🎶');
  f('llal-espace', 'L’espace germanophone',
    ['L’allemand est langue officielle en Allemagne, Autriche, Suisse, Liechtenstein et Luxembourg, et langue régionale au Tyrol du Sud et en Belgique de l’Est.', 'La Suisse a quatre langues nationales ; on y parle le Schwyzerdütsch, et l’on y écrit sans ß.', 'Vienne : Habsbourg, cafés, Klimt, Freud, Zweig ; Salzbourg : Mozart.', 'Dialectes et salutations : Grüß Gott, Grüezi, Moin ; le Plattdeutsch au nord.', 'Le Duden (1880) et la réforme de l’orthographe (1996) fixent la norme écrite.'],
    'Présenter la diversité de l’espace germanophone en une minute.',
    ['Citer les pays et les régions germanophones.', 'Donner un exemple de dialecte et de salutation.', 'Ajouter une figure culturelle par pays : Mozart, Klimt, Tell, Beethoven.'],
    DOC,
    ['Réduire l’espace germanophone à l’Allemagne.', 'Croire que la Suisse ne parle qu’allemand.', 'Confondre Berne (ville fédérale) et Zurich (plus grande ville).'],
    'Plumo a dit « Grüß Gott » à Hambourg. On lui a répondu « Moin », et tout le monde a souri. 👋');
  f('llal-langue', 'La langue pour traduire',
    ['Les cas : nominatif, accusatif, datif, génitif ; « mit » demande le datif, « warten auf » l’accusatif.', 'Place du verbe : deuxième position dans la principale, à la fin dans la subordonnée (weil, dass, obwohl).', 'Subjonctif II : « Wenn ich Zeit hätte, würde ich reisen » ; passif : werden + participe passé.', 'Faux amis : Gift (poison), also (donc), bekommen (recevoir), brav (sage), Rock (jupe), eventuell (peut-être).', 'Mots composés : le dernier élément donne le sens principal et le genre.'],
    'Traduire : « Obwohl es regnet, gehen wir spazieren, weil wir Zeit haben. »',
    ['Repérer les subordonnées : verbes conjugués à la fin.', 'Identifier la principale : « gehen wir spazieren ».', 'Proposer : « Bien qu’il pleuve, nous allons nous promener, parce que nous avons le temps. »'],
    ['Lire tout le texte avant de traduire.', 'Chercher d’abord le verbe et le sujet de chaque phrase.', 'Relire en français : la phrase doit sonner naturelle.'],
    ['Traduire « Gift » par « cadeau ».', 'Laisser le verbe à la fin en français.', 'Oublier que les diminutifs en -chen sont neutres.'],
    'Plumo a offert « ein Gift » à son ami pour son anniversaire. Il voulait dire « ein Geschenk ». L’ami a préféré le gâteau. 🎁');
  f('llal-bac', 'L’épreuve de LLCER allemand',
    ['Écrit de 3 h 30 : synthèse en allemand d’environ 500 mots (16 points) et traduction ou transposition (4 points).', 'Oral de 20 minutes appuyé sur un dossier personnel de trois à cinq documents.', 'Le dossier comprend au moins un extrait d’une œuvre intégrale et au moins un texte littéraire.', 'Niveau visé : B2 en fin de première, C1 en fin de terminale.', 'Connecteurs utiles : jedoch, außerdem, deshalb, einerseits… andererseits, zusammenfassend.'],
    'Construire le plan d’une synthèse sur le mur de Berlin.',
    ['Lire les documents et dégager leur point commun.', 'Formuler une problématique : « Inwiefern prägt die Mauer noch heute das Gedächtnis? ».', 'Organiser deux ou trois parties qui croisent les documents.', 'Conclure en répondant à la question posée.'],
    ['Problématiser avant de rédiger.', 'Croiser les documents dans chaque partie.', 'Garder dix minutes pour relire cas, genres et place du verbe.'],
    ['Paraphraser les documents un par un.', 'Oublier l’inversion sujet-verbe après un connecteur en tête de phrase.', 'Traduire mot à mot.'],
    'Plumo a mis tous ses verbes à la fin de sa synthèse, même dans les titres. Le correcteur a apprécié l’effort, pas le résultat. 📜');
  // v13.77 : deux chapitres de plus en 1re (js/mat-llcer-allemand-1re-plus.js).
  f('llal1-arts', 'Les arts de l’espace germanophone',
    ['Renaissance : Dürer à Nuremberg, Cranach et ses portraits de Luther ; musique : Bach à Leipzig, Mozart, Schubert et le lied, Wagner à Bayreuth.', 'Expressionnisme : Die Brücke (Dresde, 1905), le Blaue Reiter, Schiele à Vienne ; cinéma : Nosferatu (1922), Metropolis (1927).', 'Années 1920 : Nouvelle Objectivité d’Otto Dix, Käthe Kollwitz, le Bauhaus de Gropius, Klee et Kandinsky.', 'Après 1945 : Beuys, Richter, Kiefer ; Pina Bausch et le Tanztheater ; Kraftwerk et la musique électronique.', 'Berlin, ville d’art : Les Ailes du désir de Wenders (1987), le Reichstag emballé par Christo et Jeanne-Claude (1995).'],
    'Décrire « Der Wanderer über dem Nebelmeer » de Friedrich ou une œuvre de Kollwitz à l’oral, en allemand.',
    ['Présenter : « Das Bild stammt von … und wurde … gemalt. »', 'Décrire : « Im Vordergrund sieht man …, im Hintergrund … », couleurs, lumière, regard.', 'Interpréter : « Das Bild stellt … dar » ; relier à l’axe « Les imaginaires » ou à la mémoire.'],
    ['Nommer l’artiste, l’œuvre, la date et le mouvement.', 'Décrire avant d’interpréter, du premier plan à l’arrière-plan.', 'Employer des verbes précis : darstellen, zeigen, symbolisieren, wirken.'],
    ['Confondre Die Brücke (Dresde, 1905) et le Blaue Reiter (Munich, 1911).', 'Oublier la particule séparable : « Das Bild stellt eine Stadt dar », pas « darstellt » en principale.', 'Réduire l’art allemand au romantisme : penser aussi au XXe siècle et à l’art contemporain.'],
    'Plumo a voulu se faire emballer comme le Reichstag. Il a fini en papillote, très fier, mais incapable de voler. 🎁');
  f('llal1-litterature', 'La littérature de langue allemande',
    ['Moyen Âge : le Minnesang de Walther von der Vogelweide ; XVIIe siècle : Simplicissimus de Grimmelshausen.', 'Sturm und Drang puis classicisme de Weimar : Werther de Goethe (1774), Die Räuber de Schiller (1781).', 'XIXe siècle : Kleist, Büchner (Woyzeck), Fontane (Effi Briest) ; vers 1900 : Rilke, Thomas Mann, Kafka.', 'Guerres et mémoire : Remarque (1929), autodafés de 1933, Celan (Todesfuge), le Journal d’Anne Frank, le Groupe 47.', 'Prix Nobel : Thomas Mann (1929), Böll (1972), Grass (1999), Jelinek (2004), Herta Müller (2009) ; jeunesse : Kästner, Herrndorf (Tschick).'],
    'Présenter « Im Westen nichts Neues » dans un dossier sur la mémoire.',
    ['Situer : Remarque, 1929, un ancien soldat de 1914 à 1918.', 'Résumer : Paul Bäumer et ses camarades, une génération perdue.', 'Relier à la mémoire : le livre est brûlé en 1933, puis devient un classique contre la guerre.'],
    ['Situer l’auteur dans son siècle et son mouvement littéraire.', 'Citer un passage court et l’expliquer en allemand.', 'Donner son avis : « meiner Meinung nach … », « ich finde, dass … ».'],
    ['Confondre Sturm und Drang (années 1770) et romantisme (vers 1800).', 'Croire que Kafka écrivait en tchèque : il écrivait en allemand, à Prague.', 'Oublier les auteurs autrichiens et suisses : la littérature de langue allemande dépasse l’Allemagne.'],
    'Plumo a lu « Tschick » et voulu partir en Lada. Il a fini sur un vélo d’appartement : le paysage était moins varié. 🚲');
})();
