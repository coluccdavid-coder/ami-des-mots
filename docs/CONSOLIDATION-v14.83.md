# Consolidation v14.83 — ce qui a été vérifié, et ce qui reste

Bilan fait le 17 décembre 2026, avant d’ajouter de nouvelles fonctions. Il répond aux points ouverts de l’audit (note 8/10 sur l’archive complète v14.72).

## 1. Les pages 3D

Pages passées dans Chrome (rendu logiciel SwiftShader), sur ordinateur (1600 × 850) et sur un écran de téléphone simulé (390 × 844, tactile) :
atlas anatomique, atelier du prototypiste, galerie NASA, Univers, monde 3D, Mots City, labo maths.

- Chargement : aucune erreur JavaScript, aucun fichier manquant (404), aucun débordement horizontal sur téléphone.
- Atlas : les 12 onglets ouverts un par un, sans erreur.
- Atelier : les 11 modèles chargés, vue éclatée à 100 %, sans erreur.

Corrigé :
- Atelier : la vue éclatée ne bougeait pas sur les modèles réalistes (v14.82) ; en relâchant le curseur, la vue se recadre maintenant pour montrer toutes les pièces écartées, sauf si l’élève a déplacé la vue lui-même.
- Atlas, mode Chapitres : systèmes des structures citées affichés, squelette lisible (v14.82).
- Atlas sur téléphone : la rangée d’onglets s’estompe à droite pour montrer qu’elle défile.
- Galerie sur téléphone : la fiche de l’engin est plus courte et se plie en touchant son titre ; elle cachait le modèle et passait sous le zoom.
- Téléphone (atlas, atelier, galerie, Univers) : bloc de zoom compact (+, −, ✥), panneaux limités en hauteur, plus rien ne se superpose ; vérifié sur un écran de 412 × 800.
- Univers : le nom d’une lune n’apparaît que si elle se détache de sa planète à l’écran (Encelade et Titan étaient empilés sur Saturne).

Limite : ces essais utilisent un rendu logiciel et un téléphone simulé. Ils ne remplacent pas un essai sur de vrais appareils (fluidité, chaleur, mémoire, tactile réel).

## 2. Contenus et traductions

- Aucun chapitre vide ; chaque chapitre à banque de questions a sa fiche de cours.
- Aucune traduction désalignée (traduction d’une longueur différente de la banque française).
- Questions identiques entre chapitres : celles qui restent sont voulues (même phrase française à traduire en espagnol et en allemand, chapitres de révision, même notion en physique et en SI).
- Environ 120 noms de chapitres et de domaines restaient en français en anglais, espagnol et allemand (cours d’anglais, d’espagnol et d’allemand, français, NASA, arts…). Ils sont traduits dans js/mat-noms-en-es-de.js, sans remplacer un nom existant. À faire relire par des locuteurs natifs, comme js/mat-noms-it-pt.js.
- Les noms identiques restants s’écrivent pareil dans la langue visée (« Much, many, some, any », « Latin », « Philosophie », « Anatomie »).

## 3. Tests et serveur

- Suite principale et suites indépendantes : voir le résultat de `npm run verifier` dans la livraison.
- Serveur PHP : `npm run test:serveur` lancé pour la première fois de bout en bout, avec PHP 8.3 et une base MariaDB jetable : **138 réussis, 0 échec** (webhooks Stripe signés, quotas, photos de leçon, contrôle, état du serveur sans secret…).
- Correctif du script : MariaDB écrivait son fichier PID dans /run/mysqld, absent dans les conteneurs ; il est maintenant dans le dossier temporaire.
- Sécurité côté client : aucune clé secrète dans le code envoyé au navigateur ; Plus reste un certificat signé par le serveur (les mots de passe de famille n’ouvrent jamais Plus).
- Hébergement : fichiers sensibles bloqués, en-têtes de sécurité, HTTPS imposé, dossiers de travail jamais servis (.htaccess à la racine et dans serveur-php).

## 4. Ce qui reste (hors de portée d’une vérification automatique)

- Essais sur de vrais appareils : un ordinateur, un téléphone Android, un iPhone ; pages 3D, hors ligne, son.
- Mentions légales : informations à compléter par l’éditeur (TVA, médiateur, base légale, prestataire IA…) puis relecture par un juriste.
- Relecture des traductions par des locuteurs natifs.
- Paiements (Plus, plumes) et dons : toujours désactivés tant que le statut et les informations légales ne sont pas prêts.

## Suite (v14.84) : téléphone et accessibilité

- Écrans de l’appli passés sur un téléphone de 412 × 800 : voir docs/HISTORIQUE-VERSIONS.md, version 14.84.
- Accessibilité vérifiée avec axe-core 4.14 (règles WCAG 2.0, 2.1 et 2.2 niveaux A et AA, plus bonnes pratiques) sur 11 écrans : accueil, matières, maths, question, correction, leçon, Espace parents, atlas, atelier, Univers, galerie. Aucune alerte restante (70 au départ). Contrastes, noms des boutons et étiquettes des champs étaient déjà corrects.
- Limite : un outil automatique ne détecte qu’une partie des problèmes. Un essai avec TalkBack (Android) ou VoiceOver (iPhone) reste utile.

