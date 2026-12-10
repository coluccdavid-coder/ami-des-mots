// Ami des mots — v10.32 : 📚 FICHES DE COURS D’ARTS (collège et lycée), une par chapitre.
// Même forme que les autres fiches : l’essentiel, un exemple corrigé pas à pas, la méthode, les pièges, une vanne de Plumo.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cles, titre, essentiel, enonce, etapes, methode, pieges, vanne) => cles.forEach(k => C.ajouter('arts/' + k, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne }));

  // ═════════ Collège ═════════
  f(['ap-bases'], 'Arts plastiques au collège : couleurs, composition, techniques',
    ['Couleurs primaires (magenta, jaune, cyan) ; secondaires obtenues par mélange (vert, orange, violet) ; complémentaires opposées sur le cercle chromatique.',
     'Couleurs chaudes (rouge, orange, jaune) et froides (bleu, vert, violet) ; valeurs : du clair au foncé.',
     'Composition : premier plan, arrière-plan, lignes de force, point de fuite et ligne d’horizon pour la perspective.',
     'Techniques : dessin, peinture, collage, modelage, assemblage, photographie, vidéo, numérique.',
     'Repères : Renaissance (Léonard de Vinci), impressionnisme (Monet), cubisme (Picasso), surréalisme (Magritte), pop art (Warhol).'],
    'Décris un tableau en trois étapes.', ['Identifier : « Impression, soleil levant », Claude Monet, 1872, huile sur toile.', 'Décrire : un port au lever du soleil, un soleil orange qui se reflète dans l’eau bleue, des touches rapides.', 'Interpréter : Monet cherche à saisir une impression fugace de lumière, pas le détail.'],
    ['Décris toujours avant d’interpréter.', 'Utilise le vocabulaire : plan, couleur, matière, geste, cadrage.', 'Justifie tes choix plastiques à l’oral.'],
    ['Confondre couleurs primaires et secondaires.', 'Donner son avis sans décrire.', 'Oublier le titre, l’artiste et la date.'],
    'Plumo a mélangé toutes les couleurs pour avoir une couleur « super ». Il a obtenu du marron. 🟤');
  f(['mu-bases'], 'Éducation musicale au collège : son, instruments, genres',
    ['Paramètres du son : hauteur (grave / aigu), durée, intensité (piano / forte), timbre (couleur).',
     'Familles d’instruments : cordes (frottées, pincées, frappées), vents (bois, cuivres), percussions, voix.',
     'Notes : do, ré, mi, fa, sol, la, si ; tempo (lent à rapide) ; pulsation et rythme.',
     'Formes simples : couplet / refrain, canon, ostinato, thème et variations.',
     'Repères : Bach (baroque), Mozart (classique), Beethoven, Debussy, jazz, rock, rap.'],
    'Présente une écoute en trois phrases.', ['C’est « Le Printemps » des « Quatre Saisons » de Vivaldi, une musique baroque.', 'On entend un orchestre à cordes et un violon soliste, le tempo est rapide et joyeux.', 'Des trilles imitent le chant des oiseaux : la musique décrit la nature.'],
    ['Repère d’abord les instruments, puis le tempo et les nuances.', 'Utilise le vocabulaire précis plutôt que « c’est joli ».', 'Situe l’œuvre dans son époque.'],
    ['Confondre tempo (vitesse) et nuance (volume).', 'Classer le piano dans les vents : c’est une corde frappée.', 'Dire « une chanson » pour toute œuvre instrumentale.'],
    'Plumo chante « piano » parce qu’il pense que c’est un instrument. Personne ne l’a entendu. 🎹');
  f(['hda-3e'], 'Histoire des arts en 3e : grandes œuvres et oral du brevet',
    ['L’oral du brevet porte sur un projet ou un parcours, dont l’histoire des arts ; il dure 15 minutes (exposé puis entretien).',
     'Analyse d’une œuvre : identifier (auteur, titre, date, technique, lieu), décrire, interpréter, situer dans son contexte.',
     'Grands repères : Lascaux, Parthénon, cathédrales gothiques, Renaissance, Versailles, Romantisme, impressionnisme, XXe siècle.',
     'Œuvres engagées du XXe siècle : « Guernica » (Picasso, 1937), affiches de propagande, photographie de guerre.',
     'Arts du son et du spectacle, architecture, cinéma et design font aussi partie de l’histoire des arts.'],
    'Prépare l’introduction d’un oral sur « Guernica ».', ['« Guernica » est une huile sur toile de Pablo Picasso, peinte en 1937.', 'Elle est conservée au musée Reina Sofía de Madrid.', 'Picasso dénonce le bombardement de la ville basque de Guernica pendant la guerre civile espagnole.', 'Problématique : comment un tableau peut-il dénoncer la violence de la guerre ?'],
    ['Pose une problématique simple et réponds-y.', 'Prépare des notes, pas un texte à lire.', 'Prévois deux ou trois réponses aux questions possibles du jury.'],
    ['Réciter une biographie de l’artiste.', 'Oublier de décrire l’œuvre.', 'Lire ses notes sans regarder le jury.'],
    'Plumo a présenté « La Joconde ». Il a regardé le jury droit dans les yeux. La Joconde aussi. 🖼️');

  // ═════════ Lycée ═════════
  f(['ap-lycee'], 'Arts plastiques au lycée : mouvements, artistes, notions',
    ['Notions de la pratique : forme, espace, lumière, couleur, matière, corps, support, outil, temps.',
     'Ruptures du début du XXe siècle : cubisme (Picasso, « Les Demoiselles d’Avignon », 1907), collage (1912), abstraction (Kandinsky, vers 1910), ready-made (Duchamp, « Fontaine », 1917).',
     'Surréalisme : Magritte, « La Trahison des images » (1929) ; Dalí.',
     'Après 1945 : dripping de Pollock, monochromes d’Yves Klein (IKB), pop art (Warhol), outrenoir de Soulages.',
     'Art contemporain : installation, performance (Abramović), land art (Smithson), in situ (Buren), empaquetages de Christo et Jeanne-Claude, street art (Banksy).',
     'Lieux : Centre Pompidou (1977), musée d’Orsay, Louvre.',
     'Pour aller plus loin : relier une pratique personnelle à une référence d’artiste, et expliquer ce choix.'],
    'Présente une démarche plastique à l’oral.', ['Intention : j’ai voulu travailler la lumière comme un matériau.', 'Moyens : un carton percé de trous, éclairé de l’intérieur, posé dans une pièce sombre.', 'Référence : comme l’outrenoir de Soulages, la lumière naît d’une surface sombre.', 'Bilan : le spectateur doit se déplacer, l’œuvre change selon son point de vue.'],
    ['Intention, moyens, référence, bilan : quatre étapes pour présenter un projet.', 'Cite au moins une œuvre précise (artiste, titre, date).', 'Emploie le vocabulaire des notions.'],
    ['Confondre installation et accrochage.', 'Croire que le ready-made est une sculpture fabriquée par l’artiste.', 'Citer un artiste sans expliquer le lien avec son travail.'],
    'Plumo a exposé une branche d’arbre et l’a appelée « ready-made ». Duchamp aurait été fier. Le jardinier, moins. 🌳');
  f(['mu-lycee'], 'Musique au lycée : périodes, formes, écriture, musiques actuelles',
    ['Périodes : Moyen Âge (chant grégorien), Renaissance, baroque (vers 1600-1750 : Bach, Vivaldi, Haendel), classique (Haydn, Mozart), romantique (Chopin, Liszt, Wagner), XXe siècle (Debussy, Stravinsky, Schaeffer).',
     'Formes : fugue (contrepoint), forme sonate (exposition, développement, réexposition), rondo (A B A C A), thème et variations, suite de danses.',
     'Écriture : gamme majeure (T T ½ T T T ½), accord parfait (do-mi-sol), monodie et polyphonie, ostinato.',
     'Tempo (largo → presto) et nuances (pianissimo → fortissimo, crescendo, decrescendo).',
     'Orchestre symphonique : cordes, bois, cuivres, percussions.',
     'Musiques actuelles : jazz (La Nouvelle-Orléans), blues (12 mesures), rock, hip-hop (Bronx, années 1970), musique électronique.',
     'Opéra : Mozart (« La Flûte enchantée »), Verdi, Bizet (« Carmen », 1875), Puccini.'],
    'Commente une écoute du « Boléro » de Ravel.', ['Identifier : Maurice Ravel, « Boléro », 1928, pour orchestre.', 'Décrire : une caisse claire répète le même ostinato rythmique du début à la fin.', 'Deux mélodies passent d’instrument en instrument : le timbre change sans cesse.', 'Interpréter : un immense crescendo crée une tension qui explose à la fin.'],
    ['Écoute d’abord le tout, puis repère un paramètre par écoute (instruments, forme, nuances).', 'Situe l’œuvre dans sa période avec un argument musical.', 'Utilise le vocabulaire précis : ostinato, crescendo, timbre.'],
    ['Confondre baroque et classique.', 'Dire « fort » au lieu de « forte » ou de « nuance ».', 'Oublier de citer le compositeur et la date.'],
    'Plumo a écouté le « Boléro » en entier. À la fin, il hululait en crescendo lui aussi. 🦉');
  f(['hda-lycee'], 'Histoire des arts au lycée : de Lascaux à l’architecture contemporaine',
    ['Préhistoire : Lascaux (environ 18 000 ans), Chauvet (environ 36 000 ans).',
     'Antiquité : Parthénon (Athènes, Ve siècle av. J.-C.), Colisée (Rome, 80 apr. J.-C.).',
     'Moyen Âge : art roman (voûte en berceau, murs épais) puis gothique (croisée d’ogives, arcs-boutants, vitraux).',
     'Renaissance : Léonard de Vinci (« La Joconde »), Michel-Ange (chapelle Sixtine) ; XVIIe siècle : baroque (le Bernin) et classicisme (Versailles).',
     'XVIIIe-XIXe siècles : néoclassicisme (David), romantisme (Delacroix, 1830), réalisme (Courbet), impressionnisme, Exposition universelle de 1889 (tour Eiffel), Art nouveau (Guimard).',
     'XXe-XXIe siècles : Dada (1916), Le Corbusier (villa Savoye, 1931), pyramide du Louvre (Pei, 1989), Guggenheim de Bilbao (Gehry, 1997).',
     'Méthode : identifier, décrire, interpréter, contextualiser ; comparer deux œuvres d’époques différentes.'],
    'Compare une église romane et une cathédrale gothique.', ['Roman : murs épais, petites fenêtres, voûte en berceau, intérieur sombre (Conques).', 'Gothique : croisée d’ogives et arcs-boutants qui reportent le poids à l’extérieur.', 'Conséquence : murs plus hauts et plus fins, grands vitraux, lumière abondante (Chartres).', 'Sens : la lumière est symbole de Dieu ; la cathédrale affirme aussi la richesse des villes.'],
    ['Pour comparer : points communs, différences, explication des différences.', 'Appuie chaque idée sur un élément visible.', 'Termine par le sens ou la fonction de l’œuvre.'],
    ['Confondre arc en plein cintre (roman) et arc brisé (gothique).', 'Situer la Renaissance au Moyen Âge.', 'Décrire sans jamais interpréter.'],
    'Plumo habite une cathédrale gothique. Il trouve qu’il y a beaucoup trop de lumière. 🦉');
  f(['cine-lycee'], 'Cinéma-audiovisuel : plans, mouvements, montage, histoire',
    ['Échelle des plans : plan d’ensemble, plan général, plan moyen (en pied), plan américain (mi-cuisse), plan rapproché, gros plan, très gros plan.',
     'Angles : plongée (sujet écrasé), contre-plongée (sujet puissant), plan subjectif.',
     'Mouvements : panoramique (la caméra pivote), travelling (elle se déplace), zoom (changement de focale).',
     'Montage : champ-contrechamp, raccord, fondu enchaîné, effet Koulechov ; hors-champ ; son diégétique ou extradiégétique.',
     'Histoire : Lumière (28 décembre 1895), Méliès (1902), cinéma parlant (1927), Chaplin, Hitchcock, Nouvelle Vague (Truffaut 1959, Godard 1960).',
     'Préparation : scénario, découpage technique, storyboard ; plan-séquence = une scène en un seul plan.',
     'Pour aller plus loin : relier chaque choix technique à un effet sur le spectateur.'],
    'Analyse un plan de 10 secondes.', ['Échelle : gros plan sur le visage d’une jeune fille.', 'Angle : légère plongée, elle paraît fragile.', 'Son : sa respiration est diégétique, une musique lente est extradiégétique.', 'Effet : le spectateur partage son inquiétude, renforcée par un bruit de pas hors-champ.'],
    ['Pour chaque plan : échelle, angle, mouvement, son, effet.', 'Utilise le vocabulaire technique exact.', 'Relie toujours la technique au sens.'],
    ['Confondre panoramique et travelling.', 'Confondre plongée et contre-plongée.', 'Raconter l’histoire au lieu d’analyser la mise en scène.'],
    'Plumo a filmé un plan-séquence de nuit. On ne voit rien, mais pour lui c’est parfaitement net. 🎬');
  f(['theatre-lycee'], 'Théâtre : vocabulaire de la scène, genres, metteurs en scène',
    ['Texte : réplique, tirade, monologue, aparté, didascalie, stichomythie ; structure : exposition, nœud, péripéties, dénouement.',
     'Espace : côté cour (droite vu de la salle), côté jardin (gauche), avant-scène, coulisses, quatrième mur.',
     'Genres : tragédie (règle des trois unités, catharsis d’Aristote), comédie (quiproquo, Molière), drame romantique, théâtre de l’absurde (Beckett, Ionesco).',
     'Antiquité : Sophocle (« Œdipe roi »), le chœur ; commedia dell’arte (masques, improvisation).',
     'Théoriciens : Stanislavski (vérité psychologique), Brecht (distanciation).',
     'Institutions : Comédie-Française (1680), Festival d’Avignon (Jean Vilar, 1947), Théâtre du Soleil (Ariane Mnouchkine, 1964).',
     'Mise en scène : scénographie, lumière, son, costumes, direction d’acteurs : une même pièce peut être lue de façons très différentes.'],
    'Compare deux mises en scène d’une même scène.', ['Présentation : la scène d’exposition du « Malade imaginaire » de Molière.', 'Mise en scène A : décor réaliste du XVIIe siècle, Argan comique et capricieux.', 'Mise en scène B : chambre d’hôpital moderne, Argan inquiet et seul.', 'Bilan : la première fait rire, la seconde fait aussi réfléchir à la peur de la maladie.'],
    ['Observe : espace, corps, voix, lumière, costumes, son.', 'Relie chaque choix à un effet sur le spectateur.', 'Conclus sur la lecture de la pièce proposée par le metteur en scène.'],
    ['Confondre metteur en scène et auteur.', 'Inverser cour et jardin.', 'Résumer la pièce au lieu d’analyser le jeu.'],
    'Plumo a joué un aparté. Tout le monde l’a entendu : il hulule très fort. 🎭');
  f(['danse-lycee'], 'Danse : composantes du mouvement, histoire, chorégraphes',
    ['Composantes : le corps, l’espace (niveaux, directions, kinésphère de Laban), le temps (rythme, vitesse), l’énergie (fluide, saccadée), la relation aux autres.',
     'Procédés : unisson, canon, accumulation, répétition, solo, duo, pas de deux, improvisation.',
     'Ballet classique : cinq positions, pointes, Académie royale de danse (Louis XIV, 1661), « Le Lac des cygnes » (Tchaïkovski, 1877), palais Garnier (1875).',
     'Rupture : « Le Sacre du printemps » (Stravinsky et Nijinski, 1913).',
     'Danse moderne et contemporaine : Isadora Duncan, Martha Graham, Merce Cunningham (avec John Cage), Pina Bausch (danse-théâtre), Maurice Béjart (« Boléro »).',
     'Danses du monde et urbaines : tango (UNESCO, 2009), flamenco (UNESCO, 2010), hip-hop, breaking (Jeux de Paris 2024).',
     'Pour aller plus loin : décrire une pièce avec les composantes du mouvement, puis l’intention du chorégraphe.'],
    'Décris un extrait de « Café Müller » de Pina Bausch.', ['Espace : un café encombré de chaises, que des personnages déplacent.', 'Corps et énergie : une danseuse aux yeux fermés avance, tombe contre les murs.', 'Relation : un homme écarte les chaises devant elle pour qu’elle ne se blesse pas.', 'Intention : la solitude et le besoin de l’autre, exprimés par des gestes du quotidien.'],
    ['Décris avec les quatre composantes : corps, espace, temps, énergie.', 'Cite le chorégraphe, l’œuvre et la date.', 'Termine par l’intention ou l’émotion produite.'],
    ['Confondre chorégraphe et danseur.', 'Confondre canon et unisson.', 'Juger « beau / pas beau » sans décrire.'],
    'Plumo a dansé un solo d’improvisation. Il a surtout tourné la tête à 270 degrés. 🦉');
  // ═════════ v13.72 : spécialités de 1re et de terminale (js/mat-arts-spe.js) ═════════
  f(['ap-spe'], 'Arts plastiques de spécialité : représentation, matérialité, présentation',
    ['Trois questionnements : la représentation (ressemblance, abstraction, image), la matérialité (matériaux, supports, gestes), la présentation de l’œuvre (lieu, accrochage, public).', 'Monochrome et abstraction : Malevitch (« Carré noir », 1915), Klein (IKB).', 'Matière porteuse de sens : Beuys (feutre, graisse), Niki de Saint Phalle (« Tirs »), Pollock (dripping).', 'Présentation : cartel, accrochage, white cube, œuvre in situ (Buren, Palais-Royal, 1986).', 'Processus et performance : œuvre en train de se faire, Abramović (« The Artist Is Present », 2010).', 'Valeur de l’art : Cattelan (« Comedian », 2019) prolonge la question posée par le ready-made.', 'Au bac : carnet de recherches et oral qui relient pratique, analyse et références.'],
    'Analyser une installation in situ de Daniel Buren pour l’oral.',
    ['Décrire : lieu, dimensions, matériaux, couleurs (bandes de 8,7 cm).', 'Relier au questionnement : présentation de l’œuvre et rapport au lieu.', 'Comparer avec une œuvre montrée dans un white cube.', 'Conclure : l’œuvre transforme la perception du lieu, et le lieu fait l’œuvre.'],
    ['Toujours nommer le questionnement mobilisé.', 'Citer artiste, titre, date et matériaux.', 'Relier chaque référence à sa propre pratique.'],
    ['Décrire sans analyser.', 'Confondre matérialité et prix de l’œuvre.', 'Oublier le rôle du spectateur et du lieu.'],
    'Plumo a présenté une plume collée au mur avec du scotch. Il attend toujours un acheteur. 🪶');

  f(['mu-spe'], 'Musique de spécialité : XXe siècle, écriture et analyse',
    ['Rupture avec la tonalité : Schoenberg et le dodécaphonisme (série de douze sons).', 'Nouveaux sons : musique concrète puis acousmatique, électronique (Kraftwerk), sampling, IRCAM (1977).', 'Répétition et temps : minimalisme (Steve Reich), silence de Cage (« 4’33” », 1952).', 'Écriture tonale : modulation, cadence parfaite (V-I), tutti et solo, leitmotiv chez Wagner.', 'Rythme : polyrythmie, rythmes irréguliers du « Sacre du printemps » (Stravinsky, 1913).', 'Musiques actuelles : reggae, chanson (couplet-refrain), Piaf, hip-hop.', 'Analyse à l’écoute : forme, instrumentation, style, contexte, intention.'],
    'Commenter un extrait de « Music for 18 Musicians » de Steve Reich.',
    ['Repérer les motifs courts répétés.', 'Noter les décalages progressifs et les entrées d’instruments.', 'Nommer le courant : minimalisme américain des années 1970.', 'Conclure sur l’effet : une transe lente, où le changement se perçoit peu à peu.'],
    ['Écouter plusieurs fois, en notant une seule chose par écoute.', 'Utiliser le vocabulaire précis : timbre, tempo, nuance, forme.', 'Situer l’œuvre dans son époque.'],
    ['Confondre tonalité et tempo.', 'Dire « c’est joli » sans décrire.', 'Oublier que le silence et le bruit peuvent être musicaux.'],
    'Plumo a joué « 4’33” » en entier. Ses voisins l’ont applaudi : pour une fois, il n’a pas chanté. 🎵');

  f(['hda-spe'], 'Histoire des arts de spécialité : patrimoine, musées, photographie et design',
    ['Patrimoine : UNESCO (convention de 1972), monuments historiques (Mérimée, loi de 1913), patrimoine immatériel.', 'Restauration : Viollet-le-Duc au XIXe siècle ; aujourd’hui intervention minimale, réversible, documentée (charte de Venise, 1964).', 'Musées : conservateur, commissaire d’exposition, recherche de provenance ; Louvre Abu Dhabi (2017).', 'Restitutions : débat sur les objets acquis pendant la colonisation (trésor d’Abomey restitué au Bénin en 2021).', 'Photographie : Niépce (1826-1827), Cartier-Bresson et l’instant décisif, Dorothea Lange.', 'Design et arts décoratifs : Bauhaus (1919), Art déco (1925).', 'Architecture contemporaine : Zaha Hadid, première femme prix Pritzker (2004).'],
    'Présenter un objet du Bauhaus à l’oral.',
    ['Identifier : nom, date, créateur, matériaux.', 'Expliquer le lien entre forme et fonction.', 'Situer : école fondée par Gropius en 1919, fermée en 1933.', 'Montrer l’héritage dans les objets d’aujourd’hui.'],
    ['Distinguer œuvre, objet, monument et patrimoine immatériel.', 'Nommer les métiers et les institutions.', 'Toujours interroger la provenance et le contexte.'],
    ['Confondre conservateur et restaurateur.', 'Oublier la date et le lieu de création.', 'Réduire le patrimoine aux seuls monuments.'],
    'Plumo a demandé que son nid soit classé monument historique. Le dossier est à l’étude depuis trois printemps. 🏛️');

  f(['cine-spe'], 'Cinéma-audiovisuel de spécialité : courants et métiers',
    ['Courants : expressionnisme allemand (1920), cinéma soviétique et montage (Eisenstein), néoréalisme italien, film noir, Nouvelle Vague.', 'Cinéastes du monde : Kurosawa, Satyajit Ray, Bong Joon-ho (« Parasite », Palme d’or 2019).', 'Langage : profondeur de champ (« Citizen Kane »), plan subjectif, mise en abyme, raccords et faux raccords.', 'Technique : 24 images par seconde, animation en volume.', 'Métiers : réalisateur, chef opérateur, chef monteur, scénariste, producteur.', 'Économie : blockbusters, cinéma d’auteur, soutien du CNC.', 'Analyser une séquence : cadre, mouvement, lumière, son, montage, sens.'],
    'Analyser la scène de l’escalier d’Odessa (« Le Cuirassé Potemkine », 1925).',
    ['Découper la séquence en plans.', 'Repérer le rythme du montage et les contrastes (soldats, foule, landau).', 'Expliquer l’effet : l’émotion naît du montage des attractions.', 'Relier au contexte : cinéma soviétique de propagande des années 1920.'],
    ['Toujours partir de ce que l’on voit et entend.', 'Nommer précisément plans et mouvements.', 'Relier la forme au sens et au contexte.'],
    ['Raconter l’histoire au lieu d’analyser la mise en scène.', 'Confondre réalisateur et producteur.', 'Oublier le son.'],
    'Plumo a tourné son premier film en plan-séquence. Il a oublié d’enlever le cache de l’objectif. 🎬');

  f(['theatre-spe'], 'Théâtre de spécialité : histoire et métiers',
    ['Antiquité : théâtre grec en plein air (Épidaure), chœur dans l’orchestra.', 'Moyen Âge : mystères sur le parvis ; Renaissance : théâtre à l’italienne ; Shakespeare au Globe.', 'XIXe siècle : drame romantique (préface de « Cromwell », bataille d’Hernani), vaudeville (Feydeau), réalisme (Ibsen).', 'XXe siècle : théâtre de l’absurde (Ionesco, Beckett), Peter Brook et l’espace vide, écriture de plateau.', 'Théâtres du monde : nô japonais, Fringe d’Édimbourg.', 'Métiers : metteur en scène, dramaturge, régisseur, scénographe, comédien.', 'Répétitions : italienne, filage, générale, première.'],
    'Présenter un projet de mise en scène d’une scène de « Cyrano de Bergerac ».',
    ['Lire la scène et repérer les enjeux des personnages.', 'Choisir un espace et une scénographie.', 'Proposer des choix de jeu, de lumière et de son.', 'Justifier chaque choix par le sens de la scène.'],
    ['Tenir un carnet de bord toute l’année.', 'Relier pratique et analyse de spectacles vus.', 'Employer le vocabulaire de la scène.'],
    ['Confondre metteur en scène et régisseur.', 'Oublier le public et l’espace.', 'Résumer la pièce au lieu de parler de scène.'],
    'Plumo a fait une italienne si rapide qu’il a fini la pièce avant le lever du rideau. 🎭');
})();
