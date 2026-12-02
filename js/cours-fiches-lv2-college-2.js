// Ami des mots — v12.7 : fiches de cours des 6 nouveaux chapitres de LV2 du collège (js/mat-lv2-college-2.js).
// La vanne de Plumo taquine la confusion, jamais l’élève.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  // ── Espagnol ──
  f('lespagnol/es-c4-quotidien', 'Espagnol : la maison, les repas, les vêtements, les achats',
    ['La maison : la cocina, el salón, el dormitorio, el baño ; hay (il y a) + nom indéfini, estar pour situer un objet précis.',
     'Les repas : el desayuno, la comida (vers 14 h), la merienda, la cena (vers 21 h) ; poner la mesa.',
     'Les vêtements : llevar (porter) ; los zapatos, la camisa, el pantalón ; la couleur se place après le nom.',
     'Les achats : ¿Cuánto cuesta? / ¿Cuánto cuestan? ; quisiera… ; un kilo de, una botella de ; caro ≠ barato.',
     'La routine : verbes pronominaux (me levanto, me despierto, me lavo los dientes) ; a las siete.'],
    'Demande poliment un kilo de pommes et le prix au marché.',
    ['Saluer : Buenos días.',
     'Demander : Quisiera un kilo de manzanas, por favor.',
     'Demander le prix : ¿Cuánto cuesta?',
     'Remercier : Gracias, adiós.'],
    ['Repère le genre du nom (el / la) avant d’accorder l’adjectif.', 'Avec une partie du corps, mets l’article, pas le possessif.', 'Pense aux diphtongues : cuesta, despierto.'],
    ['Confondre hay et está.', 'Écrire mí (pronom) au lieu de mi (possessif).', 'Traduire « mettre la table » par meter la mesa.'],
    'Meter la mesa ? La table ne rentre pas dans le placard : en espagnol, on la « pose » ! 🍽️');

  f('lespagnol/es-c4-ville', 'Espagnol : la ville, les voyages, les transports, la météo',
    ['Se repérer : ¿Dónde está…? ; a la derecha, a la izquierda, todo recto ; cerca de, lejos de.',
     'Les transports : ir a + lieu ; en tren, en autobús, en avión, mais a pie ; un billete de ida y vuelta.',
     'La météo : hace calor, frío, sol, buen tiempo ; llueve, nieva ; las estaciones del año.',
     'Raconter un voyage : passé simple (fui, viajé, visité) ; projets : ir a + infinitif.',
     'Le monde hispanique : 20 pays environ ; l’Espagne entre Méditerranée et Atlantique ; le Machu Picchu au Pérou.'],
    'Explique à un touriste comment aller à la gare.',
    ['Situer : La estación está cerca.',
     'Donner la direction : Sigue todo recto.',
     'Tourner : Luego gira a la derecha.',
     'Conclure : Está al final de la calle.'],
    ['Pour situer, utilise estar ; pour la météo, hacer.', 'Destination avec a, moyen de transport avec en.', 'Impératif avec tú : 3e personne du présent (gira, sigue, cruza).'],
    ['Dire « es » pour situer un lieu.', 'Oublier que bueno devient buen devant un nom masculin.', 'Confondre billete (transport) et entrada (musée).'],
    'La plaga está lejos ? Tant mieux pour le fléau… mais pour bronzer, cherche la playa ! 🏖️');

  f('lespagnol/es-c4-communiquer', 'Espagnol : questionner, raconter, donner son avis, l’accent tonique',
    ['Questionner : ¿…? encadre la question ; ¿por qué? (pourquoi) ≠ porque (parce que) ; ¿qué?, ¿dónde?, ¿cuándo?',
     'Donner son avis : en mi opinión, para mí, creo que, pienso que ; estar de acuerdo.',
     'Raconter : primero, luego, después, al final ; passé simple pour un fait terminé, imparfait pour l’habitude et la description.',
     'Goûts : me gusta (singulier), me gustan (pluriel), prefiero ; obligation : hay que + infinitif.',
     'L’accent tonique : mot terminé par voyelle, n ou s → avant-dernière syllabe ; sinon la dernière ; sinon accent écrit (canción, café).'],
    'Raconte ton week-end en trois phrases.',
    ['Commencer : Primero, el sábado fui al cine.',
     'Enchaîner : Luego comí con mis amigos.',
     'Finir : Al final, el domingo descansé.',
     'Donner son avis : Para mí, fue un fin de semana genial.'],
    ['Utilise des mots de liaison pour ordonner ton récit.', 'Vérifie la personne du verbe (yo : comí, él : comió).', 'Lis le mot à voix haute pour placer l’accent tonique.'],
    ['Écrire porque pour poser la question « pourquoi ».', 'Oublier le ¿ du début.', 'Employer l’imparfait pour un fait unique et daté.'],
    '¿Porque? Parce que quoi ? En espagnol, la question « pourquoi » se coupe en deux : ¿por qué? ✂️');

  // ── Allemand ──
  f('lallemand/de-c4-quotidien', 'Allemand : la maison, les repas, les vêtements, les achats',
    ['La maison : die Küche, das Wohnzimmer, das Schlafzimmer, das Bad ; es gibt + accusatif = il y a.',
     'Les repas : das Frühstück, das Mittagessen, das Abendessen ; zu Abend essen ; den Tisch decken.',
     'Les vêtements : tragen (du trägst, er trägt) ; die Schuhe, die Hose, das Hemd ; ein blaues Hemd.',
     'Les achats : Wie viel kostet das? ; ich möchte… ; ein Kilo Tomaten (pas de « von ») ; zu teuer ≠ billig.',
     'La routine : verbes séparables (ich stehe um sieben Uhr auf) ; sich die Zähne putzen ; ins Bett gehen.'],
    'Demande poliment un kilo de pommes et le prix au marché.',
    ['Saluer : Guten Tag!',
     'Demander : Ich möchte ein Kilo Äpfel, bitte.',
     'Demander le prix : Wie viel kostet das?',
     'Remercier : Danke schön, auf Wiedersehen!'],
    ['Apprends chaque nom avec son article (der, die, das).', 'Le verbe conjugué est toujours en 2e position.', 'Sépare la particule des verbes séparables : ich kaufe … ein.'],
    ['Mettre « von » après une quantité.', 'Oublier la terminaison de l’adjectif épithète.', 'Écrire « Hosen » pour un seul pantalon : die Hose suffit.'],
    'Wasser, bitter ? Un verre d’eau amer, non merci : un seul t et c’est « s’il te plaît » ! 💧');

  f('lallemand/de-c4-ville', 'Allemand : la ville, les voyages, les transports, la météo',
    ['Se repérer : Wo ist…? ; rechts, links, geradeaus ; abbiegen ; in der Nähe ≠ weit weg.',
     'Les transports : fahren (en véhicule) ≠ gehen (à pied) ; mit dem Zug, mit dem Bus ; nach + ville ou pays.',
     'La météo : es regnet, es schneit ; es ist warm, kalt, sonnig ; die Jahreszeiten sont masculines.',
     'Raconter un voyage : parfait avec sein pour les déplacements (ich bin nach Wien gefahren) ; futur : werden + infinitif.',
     'Les pays germanophones : Allemagne (16 Länder), Autriche (Vienne, sur le Danube), Suisse (Berne).'],
    'Explique à un touriste comment aller à la gare.',
    ['Situer : Der Bahnhof ist nicht weit weg.',
     'Donner la direction : Geh geradeaus!',
     'Tourner : Dann bieg links ab!',
     'Conclure : Der Bahnhof ist am Ende der Straße.'],
    ['Wo? (sans mouvement) + datif ; wohin? (mouvement) + accusatif.', 'Impératif avec du : radical seul (geh!, nimm!).', 'Après un complément en tête, inverse : Heute ist es warm.'],
    ['Dire « gehen » pour un trajet en train.', 'Traduire « il fait beau » par « es macht schön ».', 'Oublier sein au parfait des verbes de déplacement.'],
    'Es macht schön ? En allemand, la météo ne « fait » rien : elle « est » ! ☀️');

  f('lallemand/de-c4-communiquer', 'Allemand : questionner, raconter, donner son avis, la prononciation',
    ['Questionner : mots en W (wer, was, wo, wann, wie, warum) ; question fermée : verbe en 1re position (Kommst du?).',
     'Donner son avis : meiner Meinung nach, ich finde, ich denke, dass… (verbe à la fin) ; einverstanden sein.',
     'Raconter : zuerst, dann, danach, zum Schluss ; parfait (habe … gegessen, bin … gefahren) ; als pour le passé unique.',
     'Goûts : gern, lieber, am liebsten ; das gefällt mir (datif) ; obligation : man muss + infinitif.',
     'Prononciation : ei = aï, ie = i, eu/äu = oï, ß = s sourd ; l’accent est le plus souvent sur la première syllabe.'],
    'Raconte ton week-end en trois phrases.',
    ['Commencer : Zuerst bin ich am Samstag ins Kino gegangen.',
     'Enchaîner : Dann habe ich mit meinen Freunden gegessen.',
     'Finir : Zum Schluss habe ich am Sonntag gelesen.',
     'Donner son avis : Meiner Meinung nach war das Wochenende toll.'],
    ['Après un mot de liaison en tête, le verbe vient juste après.', 'Choisis haben ou sein avant d’écrire le participe.', 'Dans une subordonnée, envoie le verbe conjugué à la fin.'],
    ['Lire « ei » comme en français.', 'Confondre als et wenn au passé.', 'Mettre zu après un verbe de modalité.'],
    'Mein, dein, sein : en allemand, « ei » se dit « aï »… et ça marche à tous les coups, aïe ! 🗣️');
})();
