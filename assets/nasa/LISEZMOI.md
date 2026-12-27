# Modèles 3D de la galerie spatiale

Source : NASA, dépôt public « NASA 3D Resources » — https://github.com/nasa/NASA-3D-Resources

Les fichiers ont été convertis (géométrie compressée meshopt, textures WebP de 1024 px au plus) ;
le modèle de l’ISS a perdu sept petits objets isolés, éloignés de la station. Aucune autre modification.

Selon les règles d’utilisation des médias de la NASA, ces contenus ne sont en général pas soumis au droit d’auteur aux États-Unis ;
la NASA doit être citée comme source, ses logos et insignes restent protégés et rien ne doit laisser croire que la NASA soutient l’application.
Ami des mots n’utilise aucun logo NASA dans son interface et indique sous chaque fiche que la NASA ne soutient ni ne parraine l’application.

| Fichier | Modèle d’origine |
|---|---|
| iss.glb | International Space Station (ISS) (B) |
| iss-pieces.glb | International Space Station (ISS) (B), découpé en six pièces (modules, laboratoires, poutre, ailes solaires, radiateurs, vaisseau amarré) et compressé (meshopt, WebP) pour l’atelier ; v14.45 |
| hubble.glb | Hubble Space Telescope (A) |
| jwst.glb | James Webb Space Telescope (A) |
| perseverance.glb | Mars 2020 Perseverance Rover |
| ingenuity.glb | Ingenuity Mars Helicopter |
| opportunity.glb | Mars Exploration Rover - Spirit and Opportunity (fichier .blend converti en GLB avec Blender, rover déployé ; v14.38) |
| saturn-v.glb | Saturn V |
| navette.glb | Space Shuttle (A) |
| module-lunaire.glb | Apollo Lunar Module |
| voyager.glb | Voyager Probe (A) |
| juno.glb | Juno (A) |
| cassini.glb | Cassini-Huygens (A) |
| parker.glb | Parker Solar Probe |
| astronaute.glb | Astronaut |
| kepler.glb | Kepler (A) |
| mir.glb | Mir |
| skylab.glb | Skylab |
| viking.glb | Viking Lander |
| insight.glb | InSight Cruise Lander (panels deployed) — textures réduites à 512 px |
| gemini.glb | Gemini |
| dawn.glb | Dawn |
| rosetta.glb | Rosetta |


## Cartes des planètes (v14.38, dossier assets/planetes)

- terre.jpg : Natural Earth II (domaine public, naturalearthdata.com), assemblée à partir des tuiles livrées avec CesiumJS (paquet npm @cesium/engine, licence Apache 2.0).
- mars.jpg, jupiter.jpg, saturne.jpg, neptune.jpg, pluton.jpg : NASA 3D Resources, dossier « Images and Textures ».

La NASA ne soutient ni ne parraine cette application.

## Cartes haute définition (v15.53, dossier assets/planetes, fichiers hd-*.jpg, hd-anneaux-saturne.png, voie-lactee.jpg)

- hd-soleil, hd-mercure (+ relief), hd-terre (+ relief, rugosité tirée de la carte des océans, nuages), hd-lune (+ relief), hd-mars (+ relief), hd-jupiter, hd-saturne, hd-anneaux-saturne, hd-uranus, hd-neptune, voie-lactee : Solar System Scope (https://www.solarsystemscope.com/textures/), licence Creative Commons Attribution 4.0 (https://creativecommons.org/licenses/by/4.0/), copiées depuis l’exemple « planets-qml » de Qt 3D. Modifications : réencodage JPEG ; rugosité = inverse de la carte des océans ; anneaux redécoupés en bande radiale ; carte du ciel éclaircie.
- hd-terre-nuit : lumières des villes, NASA (Earth Observatory), copiée depuis les exemples de three.js (r160).
- Les anciennes cartes (terre, mars, jupiter, saturne, neptune, pluton) restent comme secours.
