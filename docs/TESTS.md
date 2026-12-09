# Lancer tous les tests d’Ami des mots

Le zip livré ne contient **jamais** `node_modules` (dépendances) ni les extensions PHP : un audit qui ouvre seulement le zip ne peut donc pas lancer la suite complète. Voici comment la lancer sur n’importe quelle machine.

## 1. Vérifier les prérequis

```
npm ci
npm run prerequis
```

`npm run prerequis` (v13.48) dit exactement ce qui manque : Node 18 ou plus, `jsdom`, PHP 8 avec `pdo_sqlite` (test d’accord parental) et, pour les tests serveur, `pdo_mysql` et MariaDB.
Sur Debian ou Ubuntu : `sudo apt install php-cli php-sqlite3 php-mysql mariadb-server`.

## 2. Les commandes

| Commande | Ce qu’elle lance | Besoin |
|---|---|---|
| `npm run verifier` | service worker + catalogue, puis `npm test` (jeu, moteurs adaptatifs, tuteur, professeur IA, paquet navigateur, accord parental) | Node + jsdom + PHP/pdo_sqlite |
| `npm run test:independants` | les tests qui ne demandent pas jsdom (moteurs, tuteur, professeur IA, accord parental) | Node + PHP/pdo_sqlite |
| `npm run test:serveur` | le vrai serveur PHP sur une base MariaDB jetable (paiements simulés, accord parental, quotas, veille, coin admin, sections les plus utilisées…) | PHP + pdo_mysql + MariaDB |
| `npm run audit:contenu` | audit de toutes les matières (1 203 chapitres, ~126 000 questions tirées) : séries complètes, textes cassés, mauvaise réponse égale à la bonne, vannes, mots français dans les autres langues, fiches, questions recopiées ; `--matiere=<id>`, `--tout` | Node seul (≈ 1 min) |
| `npm run publication` | ce qui bloque encore la mise en ligne (mentions légales…) | Node |

## 3. Derniers résultats (v13.48, Node 22, PHP 8.3, MariaDB)

- `npm run verifier` : 561 tests du jeu, 7 tests du paquet navigateur, 35 tests d’accord parental, moteurs (10 + 15), tuteur (5), professeur IA (7) — **0 échec**.
- `npm run test:serveur` (MariaDB) : **137 réussis, 0 échec**, dont l’accord parental vérifié par e-mail sur tous les points d’entrée IA (orientation comprise) et les compteurs de sections du coin admin.

## 4. Ce que les tests ne remplacent pas

- La vérification du serveur **en ligne** : ouvrir `https://<ton-site>/serveur/etat.php` et contrôler `"accord_parent_obligatoire": true`.
- Les sauvegardes de la base sur l’hébergeur.
- Les essais sur de vrais téléphones (hors ligne, synchronisation, six profils).
- La relecture juridique des mentions légales (`npm run publication` liste les 17 passages à compléter ; la légende « surlignés » du début n’est pas comptée).
