// Ami des mots — v13.93 : fiches de cours des chapitres de js/mat-sup-enseignant-info.js.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('enseignant/ens-classe', 'Gérer la classe et faire apprendre',
    ['Différencier : même objectif, mais supports, aides, temps ou productions adaptés.', 'Vygotski (zone proximale de développement) et Bruner (étayage) : viser ce que l’élève réussit avec de l’aide, puis retirer l’aide peu à peu.', 'Enseignement explicite : modelage, pratique guidée, pratique autonome ; consignes courtes et reformulées.', 'Mémoire : charge cognitive limitée (Sweller), répétition espacée, rétroaction précise et rapide.', 'Climat de classe : règles claires et constantes, rituels, gestion calme des conflits, école inclusive avec les AESH.'],
    'Une classe de CM1 découvre les fractions : trois élèves bloquent, cinq ont déjà compris. Comment organiser la séance ?',
    ['Modeler devant tous un exemple simple, en verbalisant chaque étape.', 'Pratique guidée : exercices courts, vérifiés à l’ardoise.', 'Différencier : un atelier dirigé avec manipulation pour les trois élèves, un défi plus difficile pour les cinq.', 'Terminer par une rétroaction et une question de métacognition : « Qu’as-tu appris ? Comment ? »'],
    ['Partir de l’objectif d’apprentissage, pas de l’activité.', 'Prévoir l’aide et le défi avant la séance.', 'Vérifier souvent la compréhension, pas seulement à la fin.'],
    ['Confondre différencier et baisser les exigences.', 'Donner une consigne longue une seule fois.', 'Commenter la personne au lieu du travail.'],
    'Plumo a voulu appliquer la répétition espacée à sa sieste : une le matin, une à midi, une le soir. Le cerveau a validé, l’emploi du temps moins. 😴');

  f('enseignant/ens-systeme', 'Le système éducatif : laïcité, acteurs, élèves à besoins particuliers',
    ['Laïcité : loi de 1905 (séparation des Églises et de l’État), loi Ferry de 1882 (école laïque), loi de 2004 (pas de signes religieux ostensibles pour les élèves) ; neutralité stricte des enseignants.', 'Instruction obligatoire de 3 à 16 ans depuis 2019, puis obligation de formation jusqu’à 18 ans.', 'Acteurs : ministère, recteur d’académie, inspecteurs (IEN, IA-IPR), chef d’établissement, CPE ; la commune gère les écoles, le département les collèges, la région les lycées.', 'Besoins particuliers : PAI (santé), PAP (troubles des apprentissages), PPS (handicap, après la MDPH), PPRE (difficultés), RASED, AESH.', 'Instances : conseil d’école (au moins une fois par trimestre), conseil d’administration (budget du collège ou du lycée), conseil de classe.'],
    'Une élève allergique à l’arachide arrive en 6e. Que met-on en place, et avec qui ?',
    ['Identifier le besoin : il s’agit de santé, donc d’un PAI.', 'Réunir la famille, le médecin et l’établissement pour le rédiger.', 'Informer les adultes concernés : cantine, sorties, trousse d’urgence.', 'Revoir le PAI chaque année ou si la situation change.'],
    ['Associer chaque sigle à une situation précise.', 'Distinguer qui décide (MDPH, chef d’établissement) et qui applique.', 'Citer la loi et sa date dans les questions de laïcité.'],
    ['Confondre PAI, PAP et PPS.', 'Croire que la région gère les collèges.', 'Croire que la loi de 2004 vise les enseignants : elle concerne les élèves, les enseignants étant tenus à la neutralité.'],
    'Plumo a demandé un PAI pour son allergie aux devoirs. Le médecin scolaire a conclu que ce n’était pas une allergie reconnue. 📚');

  f('informatique/info-donnees', 'Bases de données et langage SQL',
    ['Une base relationnelle range les données en tables liées ; chaque ligne est identifiée par une clé primaire, et une clé étrangère renvoie à une autre table.', 'Lire : SELECT colonnes FROM table WHERE condition ORDER BY colonne ; compter avec COUNT, additionner avec SUM, moyenne avec AVG.', 'Relier : JOIN sur une colonne commune ; écrire : INSERT INTO, UPDATE, DELETE (toujours avec WHERE).', 'Un SGBD (PostgreSQL, MySQL, SQLite) garantit des transactions ACID ; un index accélère les recherches.', 'Autres formats : NoSQL, JSON, CSV ; sauvegardes selon la règle 3-2-1.'],
    'Tables eleves(id, nom, classe) et notes(id_eleve, matiere, note). Écris la requête qui affiche le nom de chaque élève de 1re avec sa note de maths.',
    ['Choisir les colonnes : eleves.nom et notes.note.', 'Relier les tables : FROM eleves JOIN notes ON notes.id_eleve = eleves.id.', 'Filtrer : WHERE eleves.classe = \'1re\' AND notes.matiere = \'maths\'.', 'Trier si besoin : ORDER BY eleves.nom ; tester la requête sur quelques lignes.'],
    ['Écrire d’abord en français ce que l’on cherche, puis traduire en SQL.', 'Repérer la colonne commune avant toute jointure.', 'Tester un DELETE ou un UPDATE avec un SELECT et la même condition.'],
    ['Oublier le WHERE d’un DELETE.', 'Confondre clé primaire et clé étrangère.', 'Confondre WHERE (filtrer) et ORDER BY (trier).'],
    'Plumo a lancé SELECT * FROM frigo WHERE gateau = vrai; Résultat : 0 ligne. Quelqu’un était passé avant lui. 🎂');

  f('informatique/info-crypto', 'Cryptographie, mots de passe et protection des données',
    ['Chiffrement symétrique (une même clé, ex. AES) et asymétrique (clé publique pour chiffrer, clé privée pour déchiffrer ou signer, ex. RSA).', 'Hachage (ex. SHA-256) : empreinte non réversible ; les mots de passe sont stockés hachés et salés.', 'HTTPS (TLS) chiffre la connexion et vérifie un certificat, sans prouver l’honnêteté du site.', 'Bonnes pratiques : mots de passe longs et uniques, gestionnaire, double authentification, mises à jour, moindre privilège, sauvegardes.', 'RGPD (2018) : droits des personnes, minimisation des données, notification à la CNIL sous 72 heures en cas de fuite ; l’ANSSI protège les systèmes de l’État.'],
    'Avec le chiffre de César de décalage 3, chiffre le mot « AMI », puis explique pourquoi ce chiffrement est faible.',
    ['Décaler chaque lettre de 3 rangs : A → D, M → P, I → L.', 'Le mot chiffré est donc « DPL ».', 'Faiblesse : il n’existe que 25 décalages possibles, que l’on peut tous essayer.', 'Les chiffrements modernes, comme AES, utilisent des clés immenses qui rendent cette recherche impossible en pratique.'],
    ['Pour chaque outil, dire ce qu’il protège : confidentialité, intégrité ou identité.', 'Distinguer chiffrer (réversible avec la clé) et hacher (irréversible).', 'Relier chaque règle du RGPD à un exemple concret.'],
    ['Croire que le cadenas HTTPS garantit un site honnête.', 'Chiffrer avec la clé privée du destinataire.', 'Réutiliser le même mot de passe partout.'],
    'Plumo a chiffré son journal intime avec le chiffre de César, décalage 0. Sa sœur a tout décodé en une seconde. 🔐');
})();
