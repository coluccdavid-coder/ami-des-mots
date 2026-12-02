// Ami des mots — v12.5 : fiches de cours des 6 nouveaux chapitres d’arts du collège (js/mat-arts-college-2.js).
// La vanne de Plumo taquine la confusion, jamais l’élève.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('arts/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('ap-cycle4', 'Arts plastiques 4e-3e : représentation, matérialité, œuvre et spectateur',
    ['Représenter : figuratif (on reconnaît le monde visible) ou abstrait (Kandinsky, Malevitch, Mondrian) ; l’écart au modèle crée du sens.',
     'Matérialité : matériaux, texture, épaisseur, traces du geste ; collage (Braque, Picasso), assemblage, ready-made (Duchamp).',
     'L’œuvre et l’espace : installation, œuvre in situ (Buren), land art, street art ; le dispositif de présentation change le sens.',
     'Le spectateur : il regarde, parcourt, parfois agit (œuvres interactives, performances).',
     'Repères : fauvisme (1905), cubisme, dada, pop art (Warhol), art contemporain ; le carnet de recherche garde la démarche.'],
    'Présenter une production : « mon objet détourné ».',
    ['Dire l’intention : transformer un objet du quotidien pour lui donner un autre sens.',
     'Décrire les choix plastiques : matériaux, couleurs, assemblage, échelle.',
     'Expliquer le dispositif : posé au sol, sur un socle, suspendu, éclairé.',
     'Citer une référence : la « Tête de taureau » de Picasso ou un ready-made de Duchamp.'],
    ['Utilise le vocabulaire : support, médium, geste, cadrage, dispositif.', 'Relie toujours ta production à une œuvre de référence.', 'Garde une trace des essais dans ton carnet.'],
    ['Confondre figuratif et réaliste.', 'Croire qu’une œuvre doit être « jolie ».', 'Oublier la place du spectateur.'],
    'Plumo a présenté une plume posée sur un socle. Titre : « Ready-made de moi-même ». Le jury a souri. 🪶');

  f('mu-pratique', 'Éducation musicale : chanter, jouer, lire le rythme et créer',
    ['La voix : s’échauffer (souffle, posture, vocalises), tessitures (soprano, alto, ténor, basse), mue des garçons à l’adolescence.',
     'Le rythme : pulsation, tempo, mesure (3/4 = trois noires par mesure) ; ronde 4 temps, blanche 2, noire 1, croche ½ ; silences : pause, demi-pause, soupir.',
     'Les hauteurs : dièse (+ ½ ton), bémol (– ½ ton), bécarre (annule).',
     'Chanter ensemble : unisson, canon, polyphonie, a cappella ; nuances de pianissimo à fortissimo.',
     'Créer : improviser, ostinato, arrangement, MAO (pistes, boucles, échantillons) en respectant les droits d’auteur.'],
    'Lire le rythme : noire, noire, blanche dans une mesure à 4 temps.',
    ['Repérer la mesure : 4 temps.',
     'Compter : noire = 1, noire = 1, blanche = 2.',
     'Vérifier : 1 + 1 + 2 = 4, la mesure est complète.',
     'Frapper le rythme en disant « ta, ta, ta-a ».'],
    ['Compte à voix haute en frappant la pulsation.', 'Écoute les autres pour chanter juste ensemble.', 'Enregistre-toi pour t’écouter avec du recul.'],
    ['Confondre pulsation et rythme.', 'Forcer sa voix pendant la mue.', 'Confondre dièse et bémol.'],
    'Plumo a chanté un canon tout seul. Il a attendu sa propre entrée pendant tout le morceau. 🎶');

  f('mu-reperes', 'Repères d’histoire de la musique et musiques du monde',
    ['Moyen Âge : chant grégorien (une voix, en latin). Baroque (vers 1600-1750) : Bach, Vivaldi, Haendel ; naissance de l’opéra (Monteverdi, 1607).',
     'Classique (vers 1750-1820) : Haydn, Mozart, Beethoven ; symphonie, concerto, sonate.',
     'Romantisme (XIXe) : Chopin, Liszt, Berlioz. Début XXe : Debussy (« La Mer »), Ravel (« Boléro »), Stravinsky (« Le Sacre du printemps », 1913).',
     'Musiques populaires : jazz (La Nouvelle-Orléans), rock’n’roll (années 1950), reggae (Jamaïque), hip-hop (Bronx, années 1970), techno (Detroit, années 1980).',
     'Musiques du monde : flamenco (Andalousie), gamelan (Indonésie), kora (Afrique de l’Ouest), minimalisme (Reich, Glass).'],
    'Situer « Les Quatre Saisons » de Vivaldi.',
    ['Époque : baroque, vers 1725.',
     'Genre : quatre concertos pour violon et orchestre.',
     'Particularité : chaque concerto évoque une saison (oiseaux, orage, froid…).',
     'Comparer : un concerto classique de Mozart, plus équilibré, sans programme descriptif.'],
    ['Associe chaque période à deux compositeurs et une œuvre.', 'Écoute en repérant formation, tempo, caractère.', 'Place les œuvres sur une frise.'],
    ['Confondre baroque et classique.', 'Croire que le jazz est né en Europe.', 'Oublier les musiques non occidentales.'],
    'Plumo a rangé sa playlist par époque. Le grégorien et la techno se sont retrouvés côte à côte : ambiance étonnante. 🎧');

  f('hda-xxe', 'Histoire des arts : XXe et XXIe siècles',
    ['Ruptures : cubisme (Picasso, Braque), abstraction, dada (Zurich, 1916), surréalisme (Breton, 1924 ; Dalí, Magritte).',
     'L’art face aux guerres : « Guernica » (Picasso, 1937), Otto Dix ; Chaplin, « Les Temps modernes » (1936).',
     'Architecture et design : Le Corbusier (Villa Savoye, 1931), Bauhaus (1919-1933), Centre Pompidou (1977), pyramide du Louvre (1989).',
     'Après 1950 : pop art (Warhol), Nouveau Réalisme (Arman, César, Niki de Saint Phalle), Louise Bourgeois, Frida Kahlo, street art (JR, Banksy).',
     'Cinéma : frères Lumière (1895), Méliès (1902), Nouvelle Vague (Truffaut, Godard).'],
    'Présenter « Guernica » en une minute.',
    ['Carte d’identité : Pablo Picasso, 1937, huile sur toile, 3,49 × 7,77 m, musée Reina Sofía (Madrid).',
     'Contexte : bombardement de la ville basque de Guernica pendant la guerre d’Espagne.',
     'Description : noir, gris et blanc ; corps déformés, cheval, taureau, lampe.',
     'Interprétation : un cri contre la violence de la guerre, devenu symbole universel.'],
    ['Retiens une œuvre par mouvement avec sa date.', 'Relie toujours l’œuvre à son contexte historique.', 'Compare deux œuvres d’un même thème.'],
    ['Confondre cubisme et surréalisme.', 'Oublier l’architecture et le design.', 'Donner un avis sans arguments.'],
    'Plumo a voulu faire un collage cubiste. Il a collé chaque plume sous un angle différent. Picasso aurait approuvé. 🎨');

  f('hda-oral', 'Analyser une œuvre et réussir l’oral du brevet',
    ['L’oral : 15 minutes en individuel (5 minutes d’exposé, 10 minutes d’entretien), 25 minutes en groupe, devant un jury de deux enseignants.',
     'Notation sur 20 : 8 points pour l’expression orale, 12 pour la maîtrise du sujet. Une partie peut se faire dans une langue étudiée.',
     'Sujets : un objet d’étude d’histoire des arts, un projet interdisciplinaire ou un projet d’un parcours éducatif (avenir, citoyen, santé, PEAC).',
     'Méthode d’analyse : carte d’identité, description (plans, lignes de force, couleurs), analyse, interprétation, contexte, avis argumenté.',
     'Le jour J : regarder le jury, s’appuyer sur une reproduction et des mots clés, répondre honnêtement aux questions.'],
    'Construire le plan d’un exposé de 5 minutes.',
    ['Introduction (30 s) : présenter l’œuvre et la problématique.',
     'Description et analyse (2 min) : ce qu’on voit et comment c’est construit.',
     'Contexte et interprétation (1 min 30) : pourquoi et pour qui l’œuvre a été créée, ce qu’elle signifie.',
     'Conclusion (1 min) : réponse à la problématique, avis personnel, ouverture.'],
    ['Répète avec un chronomètre, devant quelqu’un.', 'Prépare des réponses aux questions probables.', 'Écris des mots clés, pas un texte entier.'],
    ['Lire ses notes sans regarder le jury.', 'Réciter sans comprendre.', 'Oublier la problématique.'],
    'Plumo a répété son oral devant le miroir. Le miroir n’a posé aucune question. Il faut un vrai public. 🪞');

  f('arts-image', 'Image, cinéma et photographie',
    ['Plans : du plan d’ensemble au très gros plan ; angles : plongée (écrase), contre-plongée (grandit).',
     'Mouvements : travelling (la caméra se déplace), panoramique (elle pivote) ; champ-contrechamp pour les dialogues ; hors-champ pour le suspense.',
     'Montage : choisir et ordonner les plans ; il crée le rythme et le sens (effet Koulechov). Le storyboard prépare le tournage.',
     'Photographie : profondeur de champ, règle des tiers, retouche (mention « photographie retouchée » obligatoire en France pour certaines publicités).',
     'Animation (image par image, stop motion), fond vert, bande-son (dialogues, bruitages, musique) ; droit d’auteur sur les images.'],
    'Analyser un plan : un personnage filmé en contre-plongée devant un ciel immense.',
    ['Identifier le cadrage : plan moyen ou rapproché.',
     'Identifier l’angle : contre-plongée.',
     'Effet : le personnage paraît grand, puissant ou héroïque.',
     'Relier au récit : à quel moment du film ce plan arrive-t-il et pourquoi ?'],
    ['Décris d’abord, interprète ensuite.', 'Nomme cadrage, angle et mouvement de caméra.', 'Vérifie la source d’une image avant de la partager.'],
    ['Confondre plongée et contre-plongée.', 'Croire qu’une photo montre toujours la réalité.', 'Oublier le son dans l’analyse d’un film.'],
    'Plumo a filmé son nid en plongée. Il paraissait minuscule. Il a refait la prise en contre-plongée. Bien mieux. 🎥');
})();
