// Ami des mots — v10.97 : fiches de cours des 6 nouveaux chapitres d’arts et d’EPS du collège (js/mat-arts-eps-college.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('arts/ap-cycle3', 'Arts plastiques 6e-5e : représenter, matières et outils, l’objet, l’espace',
    ['Trois mots à distinguer : le support (papier, toile), le médium (gouache, encre, fusain) et l’outil (pinceau, brosse, éponge).', 'Représenter, c’est donner à voir ; on peut ressembler au modèle ou s’en écarter volontairement (couleurs, formes, proportions).', 'Le cadrage choisit ce qu’on montre : gros plan, plan d’ensemble ; le hors-champ fait travailler l’imagination.', 'Le point de vue change l’effet : la plongée rapetisse, la contre-plongée grandit.', 'Un objet peut être fabriqué, transformé ou détourné pour faire œuvre (Picasso, Tête de taureau, 1942).'],
    'Présenter ta réalisation : un objet du quotidien détourné en personnage.',
    ['Je nomme l’objet de départ et ce qu’il devient.', 'J’explique mes choix : matériaux, couleurs, point de vue de présentation.', 'Je dis l’effet recherché (surprise, humour, poésie).', 'J’écoute ce que les autres perçoivent et je compare avec mon intention.'],
    ['Avant de commencer, se demander : quel support, quel médium, quel outil ?', 'Faire des croquis pour essayer plusieurs idées.', 'Utiliser le vocabulaire précis pour parler de son travail.'],
    ['Confondre le médium (la matière) et l’outil (ce qui l’applique).', 'Croire qu’une œuvre doit toujours ressembler au modèle.', 'Oublier d’expliquer ses choix lors de la présentation.'],
    'Plumo a détourné une plume en pinceau. Résultat : un autoportrait très ressemblant, mais il a fallu repeindre le hibou. 🪶');

  f('arts/mu-ecoute', 'Éducation musicale : écouter et comparer',
    ['Le timbre est la couleur du son ; la hauteur dit grave ou aigu ; l’intensité dit fort (forte) ou doux (piano) ; le tempo est la vitesse de la pulsation.', 'Nuances : crescendo (de plus en plus fort), decrescendo ; tempo : accelerando, ritardando.', 'Procédés : ostinato (motif répété), canon (même mélodie décalée), unisson, a cappella (sans instruments).', 'Formes : couplet-refrain, ABA, thème et variations ; monodie (une voix) et polyphonie (plusieurs voix).', 'Familles d’instruments : cordes (frottées, pincées, frappées), bois, cuivres, percussions.'],
    'Comparer deux extraits : un chant grégorien et le Boléro de Ravel.',
    ['Effectif : une voix d’hommes sans instruments, contre un grand orchestre.', 'Texture : monodie d’un côté, superposition d’instruments de l’autre.', 'Dynamique : nuances stables d’un côté, long crescendo de l’autre, porté par un ostinato de caisse claire.', 'Conclusion : deux époques et deux façons d’organiser le son.'],
    ['Écouter plusieurs fois : d’abord l’impression générale, puis les détails.', 'Classer ses remarques : effectif, tempo, nuances, forme, caractère.', 'Justifier chaque remarque par un moment précis de l’extrait.'],
    ['Confondre tempo (vitesse) et intensité (volume).', 'Classer la flûte traversière dans les cuivres parce qu’elle est en métal.', 'Dire « j’aime » ou « je n’aime pas » sans argument.'],
    'Plumo a chanté Frère Jacques en canon tout seul. Il attend encore que sa deuxième voix le rattrape. 🦉');

  f('arts/hda-5e4e', 'Histoire des arts 5e-4e : du Moyen Âge au XIXe siècle',
    ['Moyen Âge : art roman (murs épais, voûte en berceau) puis gothique (croisée d’ogives, arcs-boutants, vitraux) ; enluminures, tapisserie de Bayeux.', 'Renaissance (XVe-XVIe siècles) : perspective, retour à l’Antiquité ; Léonard de Vinci, Michel-Ange.', 'XVIIe siècle : baroque (mouvement, contrastes, Le Bernin) et classicisme (ordre, symétrie, Versailles).', 'XIXe siècle : romantisme (Delacroix), réalisme (Courbet), impressionnisme (Monet, Impression, soleil levant, 1872).', 'Présenter une œuvre : identifier, décrire, analyser, situer dans son contexte, donner un avis argumenté.'],
    'Présenter La Liberté guidant le peuple d’Eugène Delacroix.',
    ['Identification : huile sur toile, 1830, musée du Louvre.', 'Description : une femme brandit le drapeau tricolore au milieu des combattants, sur une barricade.', 'Analyse : composition en pyramide, couleurs du drapeau reprises dans le tableau, mouvement vers le spectateur.', 'Contexte : les Trois Glorieuses de juillet 1830 ; le tableau est romantique par son élan et son émotion.'],
    ['Toujours commencer par la carte d’identité de l’œuvre.', 'Relier ce qu’on voit aux choix de l’artiste.', 'Situer l’œuvre dans son époque et son mouvement.'],
    ['Confondre art roman et art gothique.', 'Attribuer La Joconde à Michel-Ange.', 'Donner un avis sans l’appuyer sur l’œuvre.'],
    'Plumo a voulu poser pour un vitrail gothique. On lui a dit qu’il était déjà assez coloré comme ça. 🦉');

  f('eps/eps-nager', 'Savoir nager et activités de pleine nature',
    ['Savoir nager en sécurité : l’attestation du savoir-nager en sécurité (ASNS), en principe en fin de cycle 3.', 'Quatre nages : crawl, brasse, dos, papillon ; on souffle dans l’eau et on inspire hors de l’eau ; le corps gainé glisse mieux.', 'Course d’orientation : on oriente la carte avec le nord ; bleu = eau, vert = végétation dense, jaune = terrain découvert, marron = relief, noir = éléments humains.', 'Escalade : nœud en huit, baudrier serré, vérification croisée avant chaque montée ; la main de freinage ne lâche jamais la corde.', 'En pleine nature : on part avec un plan et un moyen d’alerte ; si l’on est perdu, on s’arrête et on prévient.'],
    'Choisir un itinéraire vers la balise 4, séparée de toi par un étang.',
    ['J’oriente la carte avec la boussole.', 'Je repère l’étang (bleu) et les chemins (noir) autour.', 'Je choisis le chemin qui contourne l’étang plutôt que la ligne droite.', 'Je repère un point d’appui (un carrefour) pour vérifier que je suis sur la bonne route.'],
    ['Toujours vérifier la sécurité avant l’action (profondeur, matériel, nœud).', 'Lire et orienter la carte avant de courir.', 'Respirer régulièrement en nageant.'],
    ['Plonger sans vérifier la profondeur.', 'Courir en ligne droite sans regarder le terrain.', 'Lâcher la corde côté freinage en escalade.'],
    'Plumo a fait la course d’orientation en volant. Il a trouvé toutes les balises, mais l’arbitre a refusé les raccourcis par les airs. 🦉');

  f('eps/eps-gym-danse', 'Gymnastique, acrosport, danse et arts du cirque',
    ['Gymnastique : roulade (menton rentré, dos rond), ATR (équilibre sur les mains), roue, rondade ; on juge la difficulté et l’exécution.', 'Acrosport : porteur (base), voltigeur, pareur ; figure tenue environ 3 secondes, montage et démontage contrôlés.', 'Danse : jouer sur l’espace, le temps et l’énergie ; unisson, canon, niveaux, directions.', 'Arts du cirque : jonglerie, équilibre, acrobatie, jeu d’acteur.', 'Sécurité : échauffement des poignets et de la nuque, tapis en place, parade.'],
    'Construire une figure d’acrosport à trois.',
    ['Je choisis les rôles : deux porteurs, un voltigeur, et un pareur.', 'Les porteurs se gainent, le dos droit ; le voltigeur monte sur les zones solides.', 'On tient la figure 3 secondes, de façon stable.', 'On démonte dans l’ordre inverse, sans sauter.'],
    ['S’échauffer et vérifier le matériel avant tout.', 'Se gainer pour être stable.', 'Répéter en petit, puis enchaîner.'],
    ['Monter sur le creux du dos du porteur.', 'Sauter de la figure au lieu de la démonter.', 'Oublier le rôle du pareur.'],
    'Plumo a proposé une pyramide avec lui en voltigeur. Les porteurs ont accepté : il ne pèse presque rien. 🪶');

  f('eps/eps-raquette-combat', 'Sports de raquette et de combat',
    ['Badminton : un volant ; service en diagonale frappé par en dessous ; set en 21 points (2 points d’écart, 30 au plus), 2 sets gagnants.', 'Tennis de table : manche en 11 points (2 points d’écart) ; service tous les 2 points ; un rebond de chaque côté au service.', 'Tactique : envoyer loin de l’adversaire, alterner long et court, se replacer au centre.', 'Judo : salut, tatami, judogi ; d’abord apprendre à chuter ; ippon = victoire immédiate ; coups interdits.', 'Code moral du judo : politesse, courage, sincérité, honneur, modestie, respect, contrôle de soi, amitié.'],
    'Gagner un point au badminton contre un adversaire resté au fond du terrain.',
    ['J’observe sa position : il est loin du filet.', 'Je joue un amorti qui tombe près du filet.', 'S’il revient au filet, je joue long au fond.', 'Je me replace au centre après chaque frappe.'],
    ['Observer l’adversaire avant de choisir son coup.', 'Se replacer après chaque frappe.', 'Respecter l’adversaire, l’arbitre et les règles.'],
    ['Smasher au service.', 'Oublier de saluer au judo.', 'Rester immobile après sa frappe.'],
    'Plumo a voulu jouer au badminton avec une de ses plumes. L’arbitre a refusé : un volant compte seize plumes, pas une. 🏸');
  // Fiches en anglais (les autres langues retombent sur la fiche française).
  const t = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.traduire && C.traduire('en', cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  t('arts/ap-cycle3', 'Visual arts 6e-5e: depicting, materials and tools, the object, space',
    ['Three words to tell apart: the support (paper, canvas), the medium (gouache, ink, charcoal) and the tool (brush, sponge).', 'Depicting means showing; you can resemble the model or deliberately move away from it (colours, shapes, proportions).', 'Framing chooses what is shown: close-up, long shot; off-screen space makes the imagination work.', 'The viewpoint changes the effect: a high angle shrinks, a low angle enlarges.', 'An object can be made, transformed or diverted to become a work of art (Picasso, Bull’s Head, 1942).'],
    'Presenting your work: an everyday object turned into a character.',
    ['I name the starting object and what it becomes.', 'I explain my choices: materials, colours, how it is displayed.', 'I say the effect I wanted (surprise, humour, poetry).', 'I listen to what the others see and compare it with my intention.'],
    ['Before starting, ask: which support, which medium, which tool?', 'Make sketches to try out several ideas.', 'Use precise vocabulary to talk about your work.'],
    ['Mixing up the medium (the material) and the tool (what applies it).', 'Thinking a work must always look like the model.', 'Forgetting to explain your choices when presenting.'],
    'Plumo turned a feather into a brush. Result: a very lifelike self-portrait, but the owl had to be repainted. 🪶');
  t('arts/mu-ecoute', 'Music education: listening and comparing',
    ['Timbre is the colour of the sound; pitch says low or high; intensity says loud (forte) or soft (piano); tempo is the speed of the beat.', 'Dynamics: crescendo (louder and louder), decrescendo; tempo: accelerando, ritardando.', 'Devices: ostinato (repeated pattern), canon (same melody staggered), unison, a cappella (no instruments).', 'Forms: verse-chorus, ABA, theme and variations; monophony (one voice) and polyphony (several voices).', 'Instrument families: strings (bowed, plucked, struck), woodwind, brass, percussion.'],
    'Comparing two extracts: a Gregorian chant and Ravel’s Boléro.',
    ['Ensemble: male voices without instruments, against a large orchestra.', 'Texture: monophony on one side, layered instruments on the other.', 'Dynamics: steady on one side, a long crescendo on the other, carried by a snare-drum ostinato.', 'Conclusion: two periods and two ways of organising sound.'],
    ['Listen several times: first the overall impression, then the details.', 'Sort your remarks: ensemble, tempo, dynamics, form, character.', 'Back up each remark with a precise moment in the extract.'],
    ['Confusing tempo (speed) and intensity (volume).', 'Putting the transverse flute in the brass because it is made of metal.', 'Saying “I like it” or “I don’t” without an argument.'],
    'Plumo tried Frère Jacques as a canon all by himself. He is still waiting for his second voice to catch up. 🦉');
  t('arts/hda-5e4e', 'Art history 5e-4e: from the Middle Ages to the 19th century',
    ['Middle Ages: Romanesque art (thick walls, barrel vault) then Gothic (rib vault, flying buttresses, stained glass); illuminations, the Bayeux Tapestry.', 'Renaissance (15th-16th centuries): perspective, return to antiquity; Leonardo da Vinci, Michelangelo.', '17th century: Baroque (movement, contrast, Bernini) and classicism (order, symmetry, Versailles).', '19th century: Romanticism (Delacroix), Realism (Courbet), Impressionism (Monet, Impression, Sunrise, 1872).', 'Presenting a work: identify, describe, analyse, place in context, give a reasoned opinion.'],
    'Presenting Liberty Leading the People by Eugène Delacroix.',
    ['Identification: oil on canvas, 1830, Louvre museum.', 'Description: a woman raises the French flag among fighters on a barricade.', 'Analysis: pyramid composition, the flag’s colours echoed across the painting, movement towards the viewer.', 'Context: the July Revolution of 1830; the painting is Romantic in its energy and emotion.'],
    ['Always start with the work’s identity card.', 'Link what you see to the artist’s choices.', 'Place the work in its period and movement.'],
    ['Confusing Romanesque and Gothic art.', 'Attributing the Mona Lisa to Michelangelo.', 'Giving an opinion without basing it on the work.'],
    'Plumo wanted to pose for a Gothic stained-glass window. He was told he was colourful enough already. 🦉');
  t('eps/eps-nager', 'Swimming safely and outdoor activities',
    ['Swimming safely: the safe-swimming certificate (ASNS), normally at the end of cycle 3.', 'Four strokes: front crawl, breaststroke, backstroke, butterfly; breathe out in the water, in above it; a braced body glides better.', 'Orienteering: orient the map to north; blue = water, green = thick vegetation, yellow = open ground, brown = relief, black = man-made features.', 'Climbing: figure-of-eight knot, harness done up tight, partner check before every climb; the brake hand never lets go of the rope.', 'Outdoors: set off with a plan and a way to raise the alarm; if you are lost, stop and alert someone.'],
    'Choosing a route to control 4, with a pond between you and it.',
    ['I orient the map with the compass.', 'I spot the pond (blue) and the paths (black) around it.', 'I choose the path round the pond rather than the straight line.', 'I pick a checkpoint (a junction) to make sure I am on the right route.'],
    ['Always check safety before acting (depth, equipment, knot).', 'Read and orient the map before running.', 'Breathe regularly when swimming.'],
    ['Diving without checking the depth.', 'Running in a straight line without looking at the ground.', 'Letting go of the rope on the brake side when climbing.'],
    'Plumo did the orienteering course by flying. He found every control, but the referee refused the shortcuts through the air. 🦉');
  t('eps/eps-gym-danse', 'Gymnastics, acrosport, dance and circus arts',
    ['Gymnastics: forward roll (chin in, rounded back), handstand, cartwheel, round-off; difficulty and execution are judged.', 'Acrosport: base, flyer, spotter; hold the figure about 3 seconds, controlled build-up and dismount.', 'Dance: play with space, time and energy; unison, canon, levels, directions.', 'Circus arts: juggling, balance, acrobatics, acting.', 'Safety: warm up wrists and neck, mats in place, spotting.'],
    'Building an acrosport figure with three people.',
    ['I choose the roles: two bases, a flyer, and a spotter.', 'The bases brace, backs straight; the flyer climbs onto solid areas.', 'We hold the figure 3 seconds, steadily.', 'We dismount in reverse order, without jumping.'],
    ['Warm up and check the equipment first.', 'Brace your body to stay stable.', 'Practise in small parts, then link them.'],
    ['Climbing onto the hollow of the base’s back.', 'Jumping off the figure instead of dismounting.', 'Forgetting the spotter’s role.'],
    'Plumo offered to be the flyer in a pyramid. The bases agreed: he weighs almost nothing. 🪶');
  t('eps/eps-raquette-combat', 'Racket and combat sports',
    ['Badminton: a shuttlecock; diagonal serve hit from below; games to 21 points (2-point lead, 30 at most), best of three games.', 'Table tennis: games to 11 points (2-point lead); serve every 2 points; one bounce on each side on the serve.', 'Tactics: send the shot away from the opponent, alternate long and short, return to the centre.', 'Judo: bow, tatami, judogi; learn to fall first; ippon = immediate win; strikes forbidden.', 'Judo’s moral code: politeness, courage, sincerity, honour, modesty, respect, self-control, friendship.'],
    'Winning a badminton point against an opponent who stays at the back of the court.',
    ['I watch their position: they are far from the net.', 'I play a drop shot that lands near the net.', 'If they come back to the net, I play long to the back.', 'I return to the centre after each shot.'],
    ['Watch the opponent before choosing your shot.', 'Get back into position after each shot.', 'Respect the opponent, the referee and the rules.'],
    ['Smashing on the serve.', 'Forgetting to bow in judo.', 'Standing still after your shot.'],
    'Plumo wanted to play badminton with one of his feathers. The referee said no: a shuttlecock has sixteen feathers, not one. 🏸');
})();
