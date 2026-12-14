// Ami des mots — v14.26 : fiches des chapitres « les grands et les nouveautés » (infirmier, médecine, aéronautique, espace).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const s = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  s('infirmier/inf-grandes-figures', 'Les grandes figures des soins infirmiers',
    ['Florence Nightingale (guerre de Crimée, hygiène, statistiques, école de Saint-Thomas en 1860) ; le 12 mai, sa date de naissance, est la Journée internationale des infirmières.',
     'Mary Seacole, Clara Barton (Croix-Rouge américaine), Henry Dunant (Croix-Rouge, 1863), Cicely Saunders (soins palliatifs, 1967).',
     'Théoriciennes : Henderson (14 besoins), Orem (autosoins), Peplau (relation), Watson (caring), Benner (de novice à expert).',
     'En France : Léonie Chaptal (diplôme d’État de 1922), Marie-Françoise Collière (« Promouvoir la vie »).',
     'Institutions : Conseil international des infirmières (1899), Ordre national des infirmiers (2006), section universitaire des sciences infirmières (2019), IPA (2018).'],
    'Relier une théorie de soins à une situation concrète.',
    ['Situation : une personne âgée ne peut plus se laver seule après une fracture.', 'Henderson : repérer les besoins perturbés (se mouvoir, être propre).', 'Orem : compenser ce qu’elle ne peut pas faire et l’aider à retrouver ses autosoins.', 'Peplau et Watson : construire une relation de confiance qui soutient la personne.'],
    ['Associer chaque figure à son apport principal.', 'Retenir quelques dates clés.', 'Relier théories et pratique.'],
    ['Confondre Nightingale et Seacole.', 'Croire que la profession n’a pas de théorie.', 'Oublier les pionnières françaises.'],
    'Plumo connaît les 14 besoins par cœur : le 15e, c’est une bonne vanne avant la relève. 🩺');

  s('infirmier/inf-profession-2026', 'La profession infirmière après la réforme de 2025',
    ['Loi du 27 juin 2025 : consultation infirmière, diagnostic infirmier, prescription infirmière encadrée, missions socles.',
     'Décret du 24 décembre 2025 : onze domaines d’activités et de compétences, modalités de la consultation infirmière.',
     'Environ 640 000 infirmiers en France ; exercice à l’hôpital, en libéral, à l’école, en entreprise, en EHPAD.',
     'IPA (2018) et accès direct dans certains cadres (2023) ; exercice coordonné et protocoles de coopération.',
     'Recherche et pratique fondée sur les preuves ; numérique (dossier patient, télésurveillance) sous secret professionnel.'],
    'Expliquer à un patient ce qu’est une consultation infirmière.',
    ['Elle relève du champ infirmier : par exemple le suivi d’une plaie simple ou l’éducation à la santé.', 'L’infirmier recueille les données et pose un diagnostic infirmier.', 'Il propose un projet de soins et peut prescrire ce que les textes autorisent.', 'Il oriente vers le médecin si la situation le demande.'],
    ['Citer les textes avec leur date.', 'Distinguer rôle propre et rôle prescrit.', 'Vérifier les sources officielles.'],
    ['Croire que la consultation infirmière remplace le médecin.', 'Confondre loi et décret.', 'Oublier les limites de la prescription infirmière.'],
    'Plumo a fait une consultation infirmière : diagnostic, besoin urgent de réviser. 📝');

  s('prototypiste-aero/proto-grands', 'Les grands de l’aéronautique',
    ['Pionniers : Ader (Éole, 1890), les Wright (17 décembre 1903), Santos-Dumont (14-bis, 1906), Blériot (Manche, 1909), Garros (Méditerranée, 1913).',
     'Grandes traversées : Aéropostale (Mermoz, Saint-Exupéry), Lindbergh (1927), Earhart (1932), Bolland (Andes, 1921).',
     'Pionnières françaises : Hélène Boucher, Jacqueline Auriol, pilote d’essai.',
     'Ingénieurs et industriels : Whittle (turboréacteur), Marcel Dassault, William Boeing, Kelly Johnson (Skunk Works), Bernard Ziegler (commandes de vol électriques de l’A320).',
     'Avions marquants : Boeing 747 et Concorde (1969), A300 (1972), A320 (1987).'],
    'Retrouver la démarche des frères Wright.',
    ['Constat : les données publiées sur les profils d’aile étaient fausses.', 'Ils construisent leur propre soufflerie et testent de nombreux profils.', 'Ils inventent un contrôle du roulis par gauchissement des ailes.', 'Ils testent en planeur, puis motorisent : vol réussi en 1903.'],
    ['Associer chaque nom à un exploit et une date.', 'Retenir la démarche essai-erreur.', 'Relier histoire et métier de prototypiste.'],
    ['Confondre Blériot et Garros.', 'Croire que tout a réussi du premier coup.', 'Oublier les pionnières.'],
    'Plumo a traversé la Manche : en ferry, pour le contrôle qualité des vagues. ⛴️');

  s('astrophysicien/ast-pionniers', 'Les pionniers de l’espace',
    ['Théorie et premières fusées : Tsiolkovski (équation, 1903), Goddard (ergols liquides, 1926), Oberth, Korolev, von Braun (Saturn V).',
     'Premières : Spoutnik 1 (4 octobre 1957), Gagarine (12 avril 1961), Terechkova (1963), Leonov (sortie en 1965), Apollo 11 (juillet 1969).',
     'Calcul et logiciel : Katherine Johnson, Margaret Hamilton.',
     'Français : Jean-Loup Chrétien (1982), Claudie Haigneré (1996 et 2001), Thomas Pesquet (Proxima et Alpha), Sophie Adenot (εpsilon, 2026).',
     'Europe spatiale : Ariane 1 (24 décembre 1979), Kourou ; télescopes Hubble (1990) et James Webb (25 décembre 2021, par Ariane 5).'],
    'Classer les grandes étapes de l’espace.',
    ['1903 : équation de Tsiolkovski ; 1926 : fusée de Goddard.', '1957 : Spoutnik ; 1961 : Gagarine ; 1963 : Terechkova.', '1969 : Apollo 11 ; 1979 : Ariane 1 ; 1998 : début de l’ISS.', '2021 : James Webb ; 2026 : Artemis II et εpsilon.'],
    ['Construire une frise chronologique.', 'Associer chaque nom à un rôle.', 'Retenir les retombées sur Terre.'],
    ['Confondre premier satellite et premier humain.', 'Oublier les ingénieurs et calculatrices.', 'Mélanger Hubble et James Webb.'],
    'Plumo voulait être astronaute : il a déjà la tête dans les étoiles pendant les révisions. 🚀');

  s('astrophysicien/ast-actualites-2026', 'Espace : missions récentes',
    ['Ariane 6 : vol inaugural le 9 juillet 2024 ; versions 62 et 64 ; premier vol d’Ariane 64 le 12 février 2026 ; moteur Vinci rallumable.',
     'Artemis II : décollage le 1er avril 2026, équipage Wiseman, Glover, Koch et Hansen ; record de distance le 6 avril ; amerrissage le 10 avril 2026.',
     'Module de service européen d’Orion ; programme Artemis : retour durable sur la Lune puis Mars.',
     'Sophie Adenot : mission εpsilon partie le 13 février 2026, retour le 8 octobre 2026, plus de 237 jours, record européen.',
     'Enjeux : débris spatiaux, constellations, médecine spatiale, coopération internationale.'],
    'Comparer Artemis II et un séjour sur l’ISS.',
    ['Distance : environ 400 km pour l’ISS, environ 384 000 km pour la Lune.', 'Durée : une dizaine de jours pour Artemis II, environ huit mois pour εpsilon.', 'Retour : rentrée très rapide d’Orion avec bouclier thermique, contre une capsule Dragon depuis l’orbite basse.', 'Objectifs : tester un vaisseau lunaire d’un côté, faire de la science en orbite de l’autre.'],
    ['Dater chaque mission avec une source officielle.', 'Distinguer lanceur, vaisseau et station.', 'Relier missions et métiers techniques.'],
    ['Croire qu’Artemis II s’est posée sur la Lune.', 'Confondre Ariane 62 et Ariane 64.', 'Se fier à des rumeurs.'],
    'Plumo a suivi Artemis II en direct : il a fait le tour de la Lune… de son canapé. 🌕');

  s('medecine-clinique/pointe-recherche-2026', 'Médecine : recherches en cours',
    ['Xénogreffes de rein de porc génétiquement modifié : 271 jours sans dialyse, puis greffe humaine (The Lancet, septembre 2026).',
     'Dons d’organes : record d’environ 6 150 greffes en France en 2025, mais plus de 23 000 personnes en attente début 2026.',
     'Interfaces cerveau-machine : pont digital de Lausanne et Clinatec (2023) ; stimulation cérébrale profonde d’Alim-Louis Benabid.',
     'Cœur artificiel Aeson de Carmat : innovation de pointe, entreprise en redressement en 2025 puis reprise.',
     'Méthode : essais cliniques par phases, consentement éclairé, ANSM et comités de protection des personnes, publications relues par les pairs.'],
    'Analyser une « première mondiale » annoncée dans les médias.',
    ['Identifier la source : revue scientifique, hôpital, agence officielle.', 'Préciser le stade : un patient, un essai pilote ou un essai à grande échelle.', 'Repérer les bénéfices et les risques rapportés.', 'Conclure avec prudence : piste prometteuse ou traitement validé.'],
    ['Vérifier la source et la date.', 'Distinguer expérimental et validé.', 'Penser éthique et sécurité.'],
    ['Croire qu’une première mondiale est disponible pour tous.', 'Oublier les complications rapportées.', 'Négliger le consentement des patients.'],
    'Plumo s’est porté volontaire pour un essai : mesurer l’effet des vannes sur la motivation. 🧪');
})();
