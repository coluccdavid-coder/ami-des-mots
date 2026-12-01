// Ami des mots — v10.90 : fiches de cours de la spécialité LLCER ANGLAIS, une par chapitre.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('llcer-anglais/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('ll1-visionnaire', 'Imagination créatrice et visionnaire',
    ['Romantisme anglais : Lyrical Ballads (Wordsworth et Coleridge, 1798), Blake, « Kubla Khan ».', 'Mondes imaginaires : Alice (Carroll, 1865), Peter Pan, Narnia (C. S. Lewis), The Hobbit (Tolkien, 1937).', 'Science-fiction : H. G. Wells, The Time Machine (1895), The War of the Worlds (1898).', 'Vocabulaire : vivid imagination, visionary, to daydream, larger than life, speculative fiction.'],
    'Comment montrer en anglais qu’un auteur est « visionnaire » ?',
    ['Identifier ce qu’il imagine : un monde, une technologie, une société.', 'Montrer en quoi c’est en avance sur son temps : « Wells foresaw… ».', 'Relier au présent : « Today, his vision echoes… ».'],
    ['Situer l’œuvre (auteur, date, genre).', 'Analyser les procédés qui créent l’imaginaire (description, point de vue).', 'Dire ce que l’imaginaire révèle du réel.'],
    ['Confondre Lewis Carroll et C. S. Lewis.', 'Résumer l’histoire au lieu d’analyser.', 'Oublier que l’imaginaire parle souvent du présent.'],
    'Plumo a voulu entrer à Narnia par le placard de la cuisine. Il a trouvé des biscottes, pas de lion. 🦁');

  f('ll1-effrayants', 'Imaginaires effrayants',
    ['Roman gothique : The Castle of Otranto (1764), Frankenstein (Mary Shelley, 1818), Dracula (Bram Stoker, 1897).', 'Double et part d’ombre : Strange Case of Dr Jekyll and Mr Hyde (Stevenson, 1886).', 'Récit d’angoisse : Poe (« The Raven », « The Tell-Tale Heart »), Henry James (The Turn of the Screw), Shirley Jackson.', 'Vocabulaire : uncanny, spooky, haunted, suspense, to send shivers down one’s spine.'],
    'Pourquoi la créature de Frankenstein fait-elle peur, et que dit-elle de nous ?',
    ['Elle est créée puis abandonnée par Victor Frankenstein.', 'Rejetée par tous, elle devient violente.', 'Le roman interroge la responsabilité du savant et le rejet de la différence.'],
    ['Repérer les lieux, l’atmosphère et le vocabulaire de la peur.', 'Se demander quelle angoisse collective le monstre représente.', 'Analyser la narration (lettres, journaux, narrateur peu fiable).'],
    ['Appeler la créature « Frankenstein ».', 'Confondre Mary Shelley et son mari, Percy.', 'Ne voir que l’horreur, sans le sens.'],
    'Plumo a lu Dracula à minuit. Il a dormi avec une gousse d’ail sous l’oreiller et le chat a déménagé. 🧄');

  f('ll1-utopies', 'Utopies et dystopies',
    ['Utopia (Thomas More, 1516) : société idéale, « nulle part ».', 'Dystopies : 1984 (Orwell, 1949), Brave New World (Huxley, 1932), Fahrenheit 451 (Bradbury, 1953), The Handmaid’s Tale (Atwood, 1985).', 'Contrôle : surveillance (Big Brother), langue (Newspeak), plaisir (soma), censure (livres brûlés).', 'Une dystopie est un « cautionary tale » : elle met en garde contre des dérives possibles.'],
    'Comparer 1984 et Brave New World en une phrase anglaise.',
    ['Orwell : contrôle par la peur et la surveillance.', 'Huxley : contrôle par le plaisir et le conditionnement.', '« While Orwell feared oppression, Huxley feared distraction. »'],
    ['Repérer les mécanismes de contrôle.', 'Chercher l’écho dans notre société.', 'Utiliser les connecteurs de comparaison : whereas, while, unlike.'],
    ['Confondre utopie et dystopie.', 'Dire que 1984 a été écrit en 1984.', 'Oublier la dimension d’avertissement.'],
    'Plumo a proposé une utopie : devoirs interdits, bonbons obligatoires. Les dentistes y voient une dystopie. 🍬');

  f('ll1-rencontres', 'L’amour et l’amitié',
    ['Shakespeare : Romeo and Juliet (Vérone, Montague et Capulet), sonnet 18 ; le sonnet compte 14 vers.', 'Roman : Pride and Prejudice (Austen, 1813), Wuthering Heights (Emily Brontë, 1847), Jane Eyre (Charlotte Brontë, 1847).', 'Amitié : Of Mice and Men (Steinbeck, 1937), Huckleberry Finn (Twain, 1884).', 'Vocabulaire : soulmate, to fall in love, unrequited love, star-crossed lovers, friendship.'],
    'Comment parler en anglais d’un amour impossible ?',
    ['Nommer l’obstacle : famille, rang social, destin.', 'Citer l’exemple : « Romeo and Juliet are star-crossed lovers. »', 'Montrer l’effet : tragédie, critique sociale ou réconciliation.'],
    ['Identifier la nature de la relation (amour, amitié, rivalité).', 'Repérer les obstacles et ce qu’ils révèlent de la société.', 'Analyser le point de vue (qui raconte la rencontre ?).'],
    ['Confondre les sœurs Brontë.', 'Croire que Romeo and Juliet finit bien.', 'Oublier l’ironie d’Austen.'],
    'Plumo a écrit un sonnet de 13 vers. Sa bien-aimée a compté sur ses doigts et lui a rendu la copie. 💌');

  f('ll1-autre', 'La relation à l’autre et la confrontation à la différence',
    ['To Kill a Mockingbird (Harper Lee, 1960) : racisme, empathie, regard de Scout sur son père Atticus.', 'Colonisation : Robinson Crusoe (Defoe, 1719), The Tempest (Caliban), Heart of Darkness (Conrad, 1899), Things Fall Apart (Achebe, 1958).', 'Diversité : Beloved (Toni Morrison), White Teeth (Zadie Smith), Wonder (R. J. Palacio).', 'Vocabulaire : prejudice, outcast, the Other, to fit in, to stand in someone else’s shoes.'],
    'Quel point de vue Things Fall Apart apporte-t-il face à Heart of Darkness ?',
    ['Conrad raconte l’Afrique à travers un narrateur européen.', 'Achebe montre la société igbo de l’intérieur, avant et pendant la colonisation.', 'Les deux œuvres posent la question : qui raconte l’Autre, et comment ?'],
    ['Repérer qui parle et qui est raconté.', 'Analyser les stéréotypes et leur remise en cause.', 'Relier l’œuvre à son contexte historique.'],
    ['Juger les personnages sans le contexte.', 'Confondre Chinua Achebe et Chimamanda Ngozi Adichie.', 'Réduire l’Autre à un décor.'],
    'Plumo a voulu se mettre à la place de quelqu’un. Il lui a emprunté ses chaussures : deux pointures de trop. 👟');

  f('llt-arts', 'Art et contestation',
    ['Chansons engagées : « Strange Fruit » (Billie Holiday, 1939), Bob Dylan, « We Shall Overcome », Kendrick Lamar.', 'Harlem Renaissance (années 1920) : Langston Hughes (« I, Too »), Zora Neale Hurston.', 'Satire : « A Modest Proposal » (Swift, 1729), Hard Times (Dickens, 1854), Modern Times (Chaplin, 1936).', 'Droits civiques : Rosa Parks (1955), Norman Rockwell, Maya Angelou (« Still I Rise »).'],
    'Présenter « Strange Fruit » en deux phrases anglaises.',
    ['« Strange Fruit, sung by Billie Holiday in 1939, denounces the lynching of African Americans in the South. »', '« Its haunting metaphor turns a peaceful landscape into a scene of horror. »', 'On relie ensuite l’œuvre à l’axe « art et contestation ».'],
    ['Identifier la cible de la contestation.', 'Analyser les moyens artistiques (image, rythme, ironie).', 'Évaluer l’effet sur le public de l’époque et d’aujourd’hui.'],
    ['Prendre une satire au premier degré.', 'Oublier le contexte historique.', 'Décrire l’œuvre sans dire ce qu’elle conteste.'],
    'Plumo a écrit une protest song contre les épinards. La cantine a répondu par une pétition en faveur des épinards. 🥬');

  f('llt-debat', 'L’art qui fait débat et l’art du débat',
    ['Persuasion : ethos (crédibilité), pathos (émotion), logos (raisonnement) ; anaphore, question rhétorique.', 'Grands discours : Gettysburg (Lincoln, 1863), « We shall fight on the beaches » (Churchill, 1940), « I Have a Dream » (King, 1963).', 'Œuvres qui font débat : procès de Lady Chatterley’s Lover (1960), The Satanic Verses (Rushdie, 1988), « Fountain » (Duchamp, 1917), « My Bed » (Emin, 1998).', '12 Angry Men (Lumet, 1957) : un juré fait naître le doute raisonnable.'],
    'Repérer les procédés dans « I have a dream that one day… ».',
    ['Anaphore : « I have a dream » répété.', 'Pathos : images d’enfants unis, d’espoir.', 'Ethos et logos : références à la Constitution et à la Déclaration d’indépendance.'],
    ['Classer les arguments selon ethos, pathos, logos.', 'Repérer les figures de rhétorique et leur effet.', 'Situer le discours : qui parle, à qui, quand, pourquoi ?'],
    ['Confondre ethos et pathos.', 'Citer un discours sans date ni contexte.', 'Résumer sans analyser l’efficacité.'],
    'Plumo a tenté l’ethos, le pathos et le logos pour obtenir un dessert de plus. Le jury a délibéré : doute raisonnable. 🍰');

  f('llt-soi', 'Expression et construction de soi',
    ['Émotions : romantisme (Wordsworth : la poésie comme débordement de sentiments), Emily Dickinson.', 'Mise en scène de soi : The Picture of Dorian Gray (Wilde, 1890), autobiographies (Douglass, Angelou), selfie, persona.', 'Initiation : Bildungsroman (Great Expectations, Jane Eyre, The Catcher in the Rye, Little Women).', 'Techniques : récit à la première personne, courant de conscience (Woolf, Joyce).'],
    'En quoi Jane Eyre est-il un roman d’apprentissage ?',
    ['Jane grandit, de l’enfance maltraitée à l’indépendance.', 'Chaque lieu marque une étape (Gateshead, Lowood, Thornfield…).', 'Elle se construit en affirmant ses choix : « Reader, I married him. »'],
    ['Repérer les étapes de la transformation du personnage.', 'Analyser la voix narrative (je, il, distance).', 'Relier l’identité au contexte social.'],
    ['Confondre narrateur et auteur.', 'Oublier la mise à distance dans un récit autobiographique.', 'Réduire « mise en scène de soi » au théâtre.'],
    'Plumo a pris cent selfies pour se construire une image. La galerie de son téléphone a demandé un congé. 🤳');

  f('llt-voyages', 'Voyages, territoires, frontières',
    ['Exploration : Gulliver’s Travels (Swift, 1726), Lewis et Clark (1804-1806), On the Road (Kerouac, 1957), Into the Wild (Krakauer, 1996).', 'Frontière et Ouest américain : Mayflower (1620), Manifest Destiny, The Grapes of Wrath (Steinbeck, 1939).', 'Migration et exil : Ellis Island, « The New Colossus », Grande Famine irlandaise, Windrush (1948), Partition (1947).', 'Ancrage et héritage : « Digging » (Seamus Heaney, 1966) ; vocabulaire : homesick, exile, heritage, to settle down.'],
    'Comment relier Brooklyn (Tóibín) à l’axe « migration et exil » ?',
    ['Eilis quitte l’Irlande pour New York dans les années 1950.', 'Elle vit le mal du pays (homesickness), puis s’adapte.', 'Le roman pose la question du choix entre deux attaches.'],
    ['Distinguer départ choisi et départ contraint.', 'Repérer ce que le personnage perd et gagne.', 'Situer historiquement les mouvements de population.'],
    ['Confondre « exile » et « exit ».', 'Oublier la dimension historique (famine, colonisation, guerres).', 'Voir le voyage seulement comme du tourisme.'],
    'Plumo a voulu traverser les États-Unis comme Kerouac. Il est arrivé au bout de la rue, puis il a eu le mal du pays. 🛣️');

  f('llt-oeuvres', 'Les œuvres du programme limitatif 2026-2028',
    ['Trois œuvres intégrales en terminale : deux littéraires et une filmique, choisies par le professeur.', 'Littérature : Americanah (Adichie, 2013), The Handmaid’s Tale (Atwood, 1985), Pride and Prejudice (Austen, 1813), Moon Palace (Auster, 1989), Boyhood (Coetzee, 1997), The Caretaker (Pinter, 1960), The God of Small Things (Roy, 1997), Brooklyn (Tóibín, 2009).', 'Films : Much Ado About Nothing (Branagh, 1993), The Piano (Campion, 1993), 12 Angry Men (Lumet, 1957), Killers of the Flower Moon (Scorsese, 2023).', 'Note de service du 28 avril 2026, BO n° 21 du 21 mai 2026.'],
    'Relier une œuvre du programme à chaque thématique de terminale.',
    ['Arts et débats d’idées : 12 Angry Men (débat, doute raisonnable).', 'Expression et construction de soi : Boyhood ou The Piano.', 'Voyages, territoires, frontières : Americanah, Brooklyn ou Killers of the Flower Moon.'],
    ['Connaître pour chaque œuvre : auteur, date, cadre, personnages, enjeux.', 'Préparer deux ou trois citations ou scènes clés.', 'Relier l’œuvre à plusieurs axes.'],
    ['Confondre Brooklyn (Irlande → New York) et Americanah (Nigeria → États-Unis).', 'Oublier que l’œuvre filmique est obligatoire.', 'Raconter l’intrigue au lieu de l’analyser.'],
    'Plumo a voulu étudier les douze œuvres en une soirée. Il a fini comme le juré numéro 8 : plein de doutes. ⚖️');

  f('ll-traduction', 'Traduire de l’anglais vers le français',
    ['Faux amis : actually (en fait), eventually (finalement), sensible (raisonnable), library (bibliothèque), lecture (conférence), to achieve (accomplir).', 'Temps : present perfect + for → présent + « depuis » ; prétérit narratif → passé simple ou imparfait ; used to → imparfait ; must have → « a dû ».', 'Chassé-croisé : « She swam across the river » → « Elle traversa la rivière à la nage ».', 'Procédés : transposition (catégorie grammaticale), modulation (point de vue), équivalence (expressions figées).'],
    'Traduire : « Eventually, he ran into the library. »',
    ['« Eventually » : finalement (pas « éventuellement »).', '« Ran into » : entrer en courant (chassé-croisé).', '« Finalement, il entra dans la bibliothèque en courant. »'],
    ['Lire tout le passage avant de traduire.', 'Repérer temps, faux amis et structures à transposer.', 'Relire en français pour vérifier que le texte sonne naturel.'],
    ['Traduire mot à mot.', 'Oublier une phrase ou un adjectif.', 'Changer le temps du récit sans raison.'],
    'Plumo a traduit « It’s raining cats and dogs » mot à mot. La SPA a envoyé un camion sous la pluie. 🐱🐶');

  f('ll-synthese', 'La synthèse de documents',
    ['Synthèse en anglais d’un dossier (texte littéraire obligatoire et autres documents), environ 500 mots, 16 points.', 'Elle est guidée par deux ou trois questions ou consignes ; elle peut être complétée par un écrit argumentatif, dans la même limite.', 'Dictionnaire unilingue non encyclopédique autorisé.', 'Connecteurs : whereas, however (opposition), therefore, thus (conséquence), furthermore, moreover (ajout).'],
    'Construire le plan d’une synthèse sur « art and protest » à partir d’un poème, d’une photo et d’un article.',
    ['Introduction : présenter les trois documents et l’enjeu commun.', 'Partie 1 : ce que chaque document dénonce (croiser les documents).', 'Partie 2 : les moyens artistiques et leur efficacité ; conclusion qui répond à l’enjeu.'],
    ['Lire les consignes avant les documents.', 'Classer les idées par thème, pas par document.', 'Garder du temps pour la traduction et la relecture.'],
    ['Résumer les documents l’un après l’autre.', 'Recopier de longues citations.', 'Dépasser largement les 500 mots.'],
    'Plumo a rendu une synthèse de 5 000 mots. Le correcteur a demandé une synthèse de la synthèse. 📚');

  f('ll-analyse', 'Analyser un texte ou un film',
    ['Narration : first-person narrator, omniscient narrator, unreliable narrator, free indirect speech, stream of consciousness.', 'Figures : metaphor, simile, personification, alliteration, oxymoron, dramatic irony, foreshadowing.', 'Poésie et théâtre : sonnet (14 vers), iambic pentameter (10 syllabes), blank verse, soliloquy.', 'Cinéma : close-up, long shot, high-angle shot (plongée), low-angle shot (contre-plongée), voice-over.'],
    'Analyser en une phrase : « The wind whispered through the trees. »',
    ['Figure : personnification (le vent « chuchote »).', 'Effet : atmosphère douce et mystérieuse.', '« The personification of the wind creates a hushed, mysterious atmosphere. »'],
    ['Nommer le procédé, puis expliquer son effet.', 'Toujours appuyer l’analyse sur une citation précise.', 'Relier l’effet au sens global de l’œuvre.'],
    ['Repérer un procédé sans dire son effet.', 'Confondre metaphor et simile.', 'Confondre plongée et contre-plongée.'],
    'Plumo a filmé son goûter en contre-plongée. Le croissant a pris des airs de héros. 🥐');

  f('ll-bac', 'L’épreuve de LLCER anglais',
    ['Écrit de 3 h 30 : synthèse en anglais (16 points) et traduction vers le français (4 points).', 'Oral de 20 minutes sans préparation, à partir d’un dossier personnel : présentation puis entretien.', 'Coefficient 16 ; l’écrit et l’oral comptent chacun pour moitié.', 'Niveau B2-C1 (C1 pour anglais monde contemporain, où le texte de presse remplace le texte littéraire).'],
    'Organiser ses 3 h 30 d’écrit.',
    ['Environ 30 minutes : lecture du dossier et des consignes, plan.', 'Environ 2 heures : rédaction de la synthèse ; 40 minutes : traduction.', 'Environ 20 minutes : relecture (accords, temps, nombre de mots).'],
    ['Préparer l’oral avec des documents qu’on maîtrise et relie aux thématiques.', 'S’entraîner à parler sans lire ses notes.', 'Garder toujours un temps de relecture à l’écrit.'],
    ['Négliger la traduction parce qu’elle ne compte que 4 points.', 'Réciter un texte appris par cœur à l’oral.', 'Oublier que le dictionnaire bilingue est interdit.'],
    'Plumo a demandé si l’oral pouvait se faire par écrit. L’examinateur lui a répondu, à l’oral. 🗣️');
})();
