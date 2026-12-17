# Ami des Mots v14.73.0 — amélioration du rendu 3D

Cette version est une évolution de la v14.72 complète. Elle conserve les pages, matières, exercices, contenus, modèles, traductions et parcours existants.

## Modifications

- `js/realisme-3d.js` : utilitaires partagés de finition des modèles glTF. Ils conservent les matériaux et cartes d'origine, augmentent le filtrage anisotrope selon les capacités du GPU et préparent les maillages aux ombres.
- `js/galerie-nasa-3d.js` : finition des modèles NASA, Space Radar et Vinish chargés dans la galerie.
- `js/atelier-aero-3d.js` : finition des modèles de l'atelier aéronautique.
- `js/anatomie-3d.js` : finition des couches anatomiques après application des matériaux pédagogiques existants.
- `js/univers-3d.js` : géométrie plus fine des planètes, atmosphères, anneaux et lunes sur ordinateur. Le profil mobile reste volontairement plus léger.
- `outils/construire-sw.js` et `sw.js` : ajout du nouveau module au cache applicatif.
- version npm : 14.73.0.

## Vérifications réalisées

- 1 217 fichiers JavaScript contrôlés avec `node --check` : aucune erreur de syntaxe.
- 36 fichiers PHP contrôlés avec `php -l` : aucune erreur de syntaxe.
- Service worker régénéré : 1 574 ressources listées.
- `npm test` n'a pas pu démarrer : dépendance `jsdom` absente dans l'environnement de travail.

## Limites

Ce paquet n'est pas présenté comme un rendu photoréaliste final. Le rendu doit encore être vérifié visuellement dans des navigateurs réels et sur plusieurs appareils. Les améliorations concernent la finition des modèles chargés et la densité géométrique de l'univers ; elles ne remplacent pas les modèles existants par de nouveaux scans photogrammétriques ou des actifs médicaux/aéronautiques de qualité studio.

La licence de l'application et les licences/attributions des ressources existantes ne sont pas modifiées.
