// Ami des mots — v11.7 : fiches de cours de la spécialité LLCER espagnol (js/mat-llcer-espagnol.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (k, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('llcer-espagnol/' + k, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const DOC = ['Situer chaque document : auteur, date, nature, contexte.', 'Relier le document à la thématique et à l’axe du programme.', 'Rédiger en espagnol, avec des connecteurs et un vocabulaire précis.'];

  f('lles1-voyages', 'Voyages, découvertes et exils',
    ['1492 : Colomb atteint l’Amérique ; Cortés (Mexique, 1521) et Pizarro (Pérou, 1532) conquièrent les empires aztèque et inca.', 'Magellan puis Elcano accomplissent le premier tour du monde (1519-1522).', 'En 1939, la Retirada pousse près d’un demi-million de républicains vers la France ; beaucoup partent ensuite au Mexique ou au Chili.', 'Au XXe siècle, les Espagnols émigrent vers l’Europe ; aujourd’hui, l’Amérique latine connaît de fortes migrations vers le nord.', 'Vocabulaire clé : emigrar, inmigrar, exilio, frontera, acoger, desarraigo.'],
    'Comparer l’exil d’Antonio Machado (1939) et celui d’un migrant contemporain sur « La Bestia ».',
    ['Identifier les causes du départ : guerre, persécution, pauvreté.', 'Repérer les sentiments exprimés : nostalgie, peur, espoir.', 'Montrer ce qui change et ce qui demeure d’une époque à l’autre.'],
    DOC,
    ['Confondre emigrar (partir) et inmigrar (arriver).', 'Présenter la conquête sans évoquer le point de vue des peuples autochtones.', 'Réciter des dates sans les relier à un document.'],
    'Plumo voulait suivre Colomb jusqu’aux Indes. Il a fini aux Bahamas, comme lui : au moins, la plage était belle. 🏝️');
  f('lles1-memoire', 'Mémoire(s) : écrire l’histoire, écrire son histoire',
    ['Guerre civile de 1936 à 1939, puis dictature de Franco jusqu’à sa mort en 1975 ; Transition et Constitution de 1978.', 'Loi d’amnistie de 1977, loi de mémoire historique (2007), loi de mémoire démocratique (2022).', 'Chili : coup d’État du 11 septembre 1973, référendum de 1988 ; Argentine : dictature de 1976 à 1983 et quelque 30 000 disparus.', 'Mères et Grands-mères de la place de Mai, rapport « Nunca más » (1984).', 'Œuvres : Guernica de Picasso, Soldados de Salamina de Cercas, El laberinto del fauno de Guillermo del Toro.'],
    'Analyser une photo des Mères de la place de Mai.',
    ['Décrire : le foulard blanc, les pancartes, les photos des disparus.', 'Interpréter : un combat pacifique pour la vérité et la justice.', 'Relier à l’axe « Mémoire(s) » et à la notion de transmission entre générations.'],
    DOC,
    ['Confondre la guerre civile (1936-1939) et la dictature (1939-1975).', 'Oublier que la mémoire reste un sujet de débat en Espagne.', 'Juger sans nuancer : présenter les points de vue des documents.'],
    'Plumo a voulu écrire ses mémoires. Il a oublié où il avait posé son stylo : la mémoire, c’est tout un travail. 🖊️');
  f('lles1-diversite', 'Diversité du monde hispanophone',
    ['Al-Andalus (711-1492) : Cordoue, Grenade et Tolède, carrefours des cultures chrétienne, musulmane et juive.', 'En Espagne, le catalan, le galicien et le basque sont co-officiels dans leurs communautés.', 'En Amérique, l’espagnol côtoie le quechua, le guarani, le nahuatl ou le maya ; le métissage est au cœur des identités.', 'Variétés de l’espagnol : seseo, voseo, ustedes en Amérique latine, spanglish aux États-Unis.', 'Plus de 60 millions d’hispaniques vivent aux États-Unis ; la RAE veille sur la langue depuis 1713.'],
    'Expliquer pourquoi on dit « chocolate », « tomate » et « ojalá ».',
    ['Chercher l’origine des mots : nahuatl pour chocolate et tomate.', 'Remonter à l’arabe pour ojalá, almohada ou aceite.', 'Conclure : la langue garde la trace des rencontres entre peuples.'],
    DOC,
    ['Croire que le basque vient du latin.', 'Penser que « vosotros » s’emploie partout en Amérique latine.', 'Réduire le monde hispanophone à l’Espagne.'],
    'Plumo a dit « vos sos genial » à Buenos Aires et « vosotros sois geniales » à Madrid. Résultat : deux fois des compliments. 🧉');
  f('llest-imaginaires', 'Représentations culturelles : entre imaginaires et réalités',
    ['Don Quijote (1605 et 1615) : un héros qui lit trop de romans de chevalerie et prend les moulins pour des géants.', 'Le roman picaresque (Lazarillo de Tormes, 1554) fait la satire de la société à travers un marginal rusé.', 'Mythes : Don Juan (Tirso de Molina, puis Zorrilla), Carmen, El Dorado, la Llorona, Quetzalcóatl, la Pachamama.', 'Réalisme magique : García Márquez (Macondo), Juan Rulfo (Comala) ; Borges et ses labyrinthes.', 'L’art déforme ou rêve le réel : Goya, Dalí, l’esperpento de Valle-Inclán.'],
    'Montrer comment Don Quichotte transforme la réalité.',
    ['Relever ce que voit le héros (des géants) et ce qui existe (des moulins).', 'Expliquer la cause : l’influence des lectures.', 'Dégager le sens : une réflexion sur la fiction et sur notre rapport au réel.'],
    DOC,
    ['Confondre réalisme magique et fantastique : chez García Márquez, le surnaturel n’étonne personne.', 'Prendre un stéréotype (Carmen) pour un portrait fidèle de l’Espagne.', 'Résumer l’œuvre au lieu d’analyser ses procédés.'],
    'Plumo a pris un moulin pour un géant. Le moulin, lui, l’a pris pour une girouette. Égalité. 🌬️');
  f('llest-dominations', 'Dominations et insoumissions',
    ['Conquête et colonisation : encomienda, dénonciation de Las Casas (1552), controverse de Valladolid.', 'Résistances et indépendances : Túpac Amaru II (1780), le Grito de Dolores (1810), Bolívar el Libertador.', 'Révolutions : Mexique (1910, Zapata), Cuba (1959) ; « ¡No pasarán! » pendant la guerre d’Espagne.', 'Émancipations : vote des femmes en 1931, Movida après la dictature, Rigoberta Menchú, Ni una menos.', 'L’art comme arme : muralisme mexicain, Nueva Canción, Fuenteovejuna de Lope de Vega.'],
    'Étudier une fresque de Diego Rivera.',
    ['Décrire les groupes représentés : paysans, ouvriers, conquistadors.', 'Identifier le message : rendre au peuple son histoire.', 'Relier à l’axe « Culture officielle et émancipations culturelles ».'],
    DOC,
    ['Confondre l’indépendance du Mexique (1810-1821) et la révolution mexicaine (1910).', 'Oublier les femmes et les peuples autochtones dans le récit des luttes.', 'Accumuler les exemples sans problématique.'],
    'Plumo a lancé son propre « grito » pour libérer les graines du poulailler. Les poules ont voté contre. 🐔');
  f('llest-monde', 'L’Espagne et l’Amérique latine dans le monde',
    ['Prix Nobel de littérature : Gabriela Mistral (1945), Neruda (1971), García Márquez (1982), Octavio Paz (1990), Vargas Llosa (2010).', 'Le « boom » des années 1960 rend la littérature latino-américaine mondiale.', 'L’Espagne entre dans la CEE en 1986 ; Mercosur (1991) ; Instituto Cervantes (1991).', 'Rayonnement : Almodóvar, Gaudí, Frida Kahlo, le Guggenheim de Bilbao, la musique en espagnol.', 'Enjeux : inégalités, lithium, démocratie et mobilisations (Chili 2019).'],
    'Préparer une présentation sur l’« effet Guggenheim ».',
    ['Présenter le musée de Frank Gehry, ouvert à Bilbao en 1997.', 'Montrer ses effets : tourisme, image, renouveau urbain.', 'Nuancer : coûts, gentrification, débat sur ce modèle.'],
    DOC,
    ['Confondre Instituto Cervantes (diffusion) et RAE (norme).', 'Attribuer le Nobel à un mauvais auteur ou à une mauvaise année.', 'Oublier l’Amérique latine en ne parlant que de l’Espagne.'],
    'Plumo vise le prix Cervantes. Pour l’instant, il a le prix du plus gros dormeur du perchoir. 🏆');
  f('lles-langue', 'La langue pour traduire',
    ['Ser (identité, profession, origine) et estar (état passager, lieu, résultat).', 'Subjonctif après cuando à valeur de futur, ojalá, aunque (concession), et dans si + subjonctif imparfait + conditionnel.', 'Tournures : llevar + gérondif (depuis), acabar de (venir de), volver a (re-), soler (avoir l’habitude), hace… que (depuis).', 'Faux amis : embarazada (enceinte), constipado (enrhumé), éxito (succès), suceso (fait divers), largo (long), en absoluto (pas du tout).', 'Apocope : buen, mal, gran ; por (cause, moyen) et para (but, destinataire).'],
    'Traduire : « Cuando llegues, llámame. Llevo una hora esperándote. »',
    ['Repérer le subjonctif après cuando : action future.', 'Traduire llevar + gérondif par « depuis ».', 'Proposer : « Quand tu arriveras, appelle-moi. Je t’attends depuis une heure. »'],
    ['Lire tout le texte avant de traduire.', 'Traduire le sens et le registre, pas les mots un à un.', 'Relire en français : la phrase doit sonner naturelle.'],
    ['Traduire « embarazada » par « embarrassée ».', 'Mettre un futur après cuando.', 'Calquer « me gusta » en « me plaît » au lieu de « j’aime ».'],
    'Plumo a dit qu’il était « embarazado » parce qu’il avait oublié sa réplique. Toute la classe l’a félicité. 🍼');
  f('lles-bac', 'L’épreuve de LLCER espagnol',
    ['Écrit de 3 h 30 : synthèse en espagnol d’environ 500 mots (16 points) et traduction ou transposition (4 points).', 'Oral de 20 minutes appuyé sur un dossier personnel de trois à cinq documents.', 'Le dossier comprend au moins un extrait d’une œuvre intégrale et au moins un texte littéraire.', 'Niveau visé : B2 en fin de première, C1 en fin de terminale.', 'Connecteurs utiles : sin embargo, además, por lo tanto, en cambio, en conclusión.'],
    'Construire le plan d’une synthèse sur l’exil.',
    ['Lire les documents et dégager leur point commun.', 'Formuler une problématique : « ¿En qué medida el exilio transforma la identidad? ».', 'Organiser deux ou trois parties qui croisent les documents.', 'Conclure en répondant à la question posée.'],
    ['Problématiser avant de rédiger.', 'Croiser les documents dans chaque partie.', 'Garder dix minutes pour relire accords, accents et conjugaisons.'],
    ['Paraphraser les documents un par un.', 'Dépasser largement la longueur demandée.', 'Traduire mot à mot.'],
    'Plumo a rendu une synthèse de 5 000 mots. Le correcteur a demandé une synthèse de la synthèse. 📜');
  // v13.76 : deux chapitres de plus en 1re (js/mat-llcer-espagnol-1re-plus.js).
  f('lles1-arts', 'Les arts du monde hispanique',
    ['Siècle d’or : le Greco à Tolède, Velázquez (Las Meninas, 1656), Murillo et Zurbarán.', 'Goya dénonce la guerre (El tres de mayo, 1814) ; Picasso peint Guernica (1937), exposée au Reina Sofía depuis 1992.', 'Mexique : muralisme de Rivera, Orozco et Siqueiros après la révolution de 1910 ; Frida Kahlo et ses autoportraits.', 'Surréalisme et métissages : Dalí, Miró, Remedios Varo, Wifredo Lam ; Botero et ses volumes en Colombie.', 'Patrimoine : l’Escorial, l’Alhambra, Machu Picchu ; musiques et danses : flamenco (UNESCO 2010), son cubain, mariachi (UNESCO 2011).'],
    'Présenter « El tres de mayo de 1808 » de Goya à l’oral, en espagnol.',
    ['Situer : Goya, 1814, après l’occupation napoléonienne de Madrid.', 'Décrire avec « en primer plano », « en el centro », « al fondo » : les soldats sans visage, la lanterne, l’homme en chemise blanche.', 'Interpréter : une dénonciation de la violence de la guerre, reprise plus tard par Picasso.'],
    ['Nommer l’artiste, l’œuvre, la date et le lieu de conservation.', 'Décrire avant d’interpréter : plans, couleurs, lumière, regard.', 'Relier l’œuvre à la thématique : diversité, identité, mémoire ou engagement.'],
    ['Confondre le Prado (Velázquez, Goya) et le Reina Sofía (Guernica, art moderne).', 'Écrire « el Greco » comme un nom espagnol : c’est un surnom, « le Grec ».', 'Oublier l’article en espagnol : « el cuadro representa », pas « cuadro representa ».'],
    'Plumo a voulu poser pour Botero. Il est ressorti du tableau deux fois plus rond, mais très fier de son ventre. 🎨');
  f('lles1-litterature', 'La littérature en espagnol, du Cid au boom',
    ['Moyen Âge : le Cantar de mio Cid ; Jorge Manrique et ses Coplas (vers 1476).', 'Siècle d’or : Cervantes, Lope de Vega, Góngora et Quevedo ; au Mexique, Sor Juana Inés de la Cruz.', 'XIXe siècle : Bécquer (Rimas), puis Rubén Darío et le modernisme qui circule entre l’Amérique et l’Europe.', 'XXe siècle : génération de 98 (Unamuno, Machado), génération de 27 (Lorca), exils après 1939.', 'Amérique latine : Neruda, le boom (Cortázar, García Márquez, Vargas Llosa), Galeano, Allende.'],
    'Commenter les vers de Machado : « Caminante, no hay camino, / se hace camino al andar ».',
    ['Situer : Antonio Machado, Campos de Castilla (1912), génération de 98.', 'Expliquer l’image : le chemin n’existe pas d’avance, il naît des pas du marcheur.', 'Élargir : Machado mourra en exil à Collioure en 1939 ; ses vers parlent aussi de ceux qui partent.'],
    ['Situer l’auteur dans son siècle et son mouvement.', 'Citer un vers ou une phrase précise, puis l’expliquer.', 'Relier le texte à l’axe : circulation des idées, exil, identité.'],
    ['Confondre la génération de 98 et celle de 27.', 'Croire que le boom est espagnol : c’est un phénomène latino-américain des années 1960.', 'Citer sans expliquer : chaque citation doit servir l’argument.'],
    'Plumo a lu « Rayuela » dans le désordre. Puis dans l’ordre. Puis dans le désordre. Il dit que c’était le même roman, mais en mieux. 📚');
})();
