// Ami des mots — v10.89 : fiches de cours des SCIENCES DE L'INGÉNIEUR, une par chapitre (1re, Tle, projet, bac 2027).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('si/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('si1-analyse', 'Analyser un produit',
    ['Le cahier des charges exprime le besoin et les exigences (critère + niveau), sans imposer de solution.', 'SysML : cas d’utilisation (services), exigences, définition de blocs (composition), blocs internes (flux), séquence (échanges dans le temps), états.', 'La matière d’œuvre est ce que le système transforme ; la valeur ajoutée est cette transformation.', 'Écoconception et analyse du cycle de vie : réduire les impacts de l’extraction à la fin de vie.'],
    'Une trottinette électrique doit avoir « une autonomie d’au moins 25 km ». Comment l’écrire et la vérifier ?',
    ['Critère : autonomie ; niveau : 25 km au minimum.', 'On la place dans le diagramme des exigences, reliée au bloc batterie.', 'On la vérifie par un essai sur parcours (mesure) ou par une simulation (énergie / consommation).'],
    ['Lire d’abord le diagramme des exigences pour savoir ce qu’on doit vérifier.', 'Repérer les flux (énergie, information, matière) dans le diagramme de blocs internes.', 'Toujours relier une conclusion à une exigence chiffrée.'],
    ['Confondre diagramme de séquence (temps) et diagramme d’états (états et transitions).', 'Écrire une exigence non mesurable (« rapide », « léger »).', 'Confondre le critère et le niveau.'],
    'Plumo a écrit son cahier des charges : « un goûter très bon ». Le jury lui a demandé le niveau, en grammes de chocolat. 🍫');

  f('si1-chaines', 'Chaînes de puissance et d’information',
    ['Chaîne de puissance : alimenter → distribuer → convertir → transmettre → agir (effecteur).', 'Chaîne d’information : acquérir (capteurs) → traiter (microcontrôleur) → communiquer (IHM, réseau).', 'La chaîne d’information envoie des ordres au distributeur ; les capteurs lui renvoient l’état du système.', 'Capteur TOR : deux états ; capteur analogique : valeur continue, à convertir en numérique.'],
    'Classer les composants d’un portail automatique : batterie, carte de commande, variateur, moteur, réducteur, capteur de fin de course, télécommande.',
    ['Alimenter : batterie ; distribuer : variateur ; convertir : moteur ; transmettre : réducteur.', 'Acquérir : capteur de fin de course et récepteur de la télécommande.', 'Traiter : carte de commande ; communiquer : voyant et signal radio.'],
    ['Partir de l’énergie (source) et la suivre jusqu’à l’effecteur.', 'Se demander pour chaque composant : énergie ou information ?', 'Vérifier qu’un ordre relie bien « traiter » à « distribuer ».'],
    ['Mettre le capteur dans la chaîne de puissance.', 'Confondre distribuer (doser l’énergie) et convertir (changer sa forme).', 'Oublier que le réducteur transmet sans augmenter la puissance.'],
    'Plumo a branché un capteur sur la batterie et un moteur sur le microcontrôleur. Le portail a ouvert… le frigo. 🧊');

  f('si1-statique', 'Statique',
    ['Une force : point d’application, direction, sens, intensité (N).', 'Moment par rapport à un point : M = F × d (bras de levier), en N·m.', 'PFS : un solide en équilibre a une somme des forces nulle et une somme des moments nulle.', 'Liaisons : pivot (1 rotation), glissière (1 translation), rotule (3 rotations), encastrement (0), hélicoïdale (rotation et translation liées).'],
    'Une brouette porte 600 N à 0,4 m de l’axe de la roue ; on soulève les poignées à 1,2 m de l’axe. Quelle force faut-il ?',
    ['On isole la brouette et on écrit l’équilibre des moments autour de l’axe de la roue.', 'F × 1,2 = 600 × 0,4.', 'F = 240 / 1,2 = 200 N.'],
    ['Isoler le solide, faire le bilan des actions extérieures.', 'Choisir le point de calcul des moments là où passent les inconnues.', 'Vérifier les unités et le sens des forces.'],
    ['Prendre une distance qui n’est pas perpendiculaire à la droite d’action.', 'Oublier une action de liaison dans le bilan.', 'Confondre masse (kg) et poids (N).'],
    'Plumo a voulu soulever la brouette par la roue. Le bras de levier a refusé de coopérer. 🛞');

  f('si1-cinematique', 'Cinématique et transmissions',
    ['v = ω × R ; ω (rad/s) = 2π × N (tr/min) / 60.', 'Engrenage : ωs / ωe = Ze / Zs ; poulies : ωs / ωe = De / Ds ; rapports multipliés pour un train.', 'Vis-écrou : déplacement = pas × nombre de tours ; pignon-crémaillère : v = ω × R.', 'Mouvement uniformément accéléré : v = a × t et d = ½ a t².'],
    'Un moteur tourne à 1 500 tr/min ; un réducteur de rapport 1/25 entraîne une roue de rayon 0,1 m. Vitesse du véhicule ?',
    ['ω moteur = 2π × 1 500 / 60 ≈ 157 rad/s.', 'ω roue = 157 / 25 ≈ 6,3 rad/s.', 'v = ω × R ≈ 6,3 × 0,1 ≈ 0,63 m/s.'],
    ['Convertir les tr/min en rad/s avant tout calcul.', 'Écrire le rapport de chaque étage, puis les multiplier.', 'Contrôler l’ordre de grandeur du résultat.'],
    ['Inverser le rapport de dents (la grande roue tourne moins vite).', 'Oublier la division par 60.', 'Utiliser le diamètre au lieu du rayon dans v = ω × R.'],
    'Plumo a monté le réducteur à l’envers. Sa trottinette est devenue une fusée… pendant deux secondes. 🚀');

  f('si1-energie', 'Énergie et puissance',
    ['P = F × v (translation) ; P = C × ω (rotation) ; P = U × I (électrique).', 'Rendement η = P utile / P absorbée < 1 ; rendement global = produit des rendements.', 'E = P × t ; 1 Wh = 3 600 J ; batterie : E (Wh) = U × capacité (Ah).', 'Un réducteur idéal conserve la puissance : il échange vitesse contre couple.'],
    'Un moteur absorbe 120 W ; rendement du moteur 0,8 et du réducteur 0,9. Quelle puissance arrive à la roue ?',
    ['Rendement global : 0,8 × 0,9 = 0,72.', 'P roue = 0,72 × 120 ≈ 86 W.', 'Pertes : 120 − 86 ≈ 34 W, surtout en chaleur.'],
    ['Tracer la chaîne d’énergie avec une puissance à chaque étage.', 'Multiplier les rendements, jamais les additionner.', 'Vérifier que la puissance utile reste inférieure à la puissance absorbée.'],
    ['Utiliser N en tr/min dans P = C × ω.', 'Confondre énergie (Wh) et puissance (W).', 'Trouver un rendement supérieur à 1 en inversant le quotient.'],
    'Plumo a annoncé un moteur de rendement 1,2. Le moteur a demandé un autographe à Plumo, qui venait d’inventer l’énergie gratuite. ⚡');

  f('si1-electricite', 'Électricité et moteur à courant continu',
    ['Loi d’Ohm U = R × I ; loi des mailles ; loi des nœuds.', 'Série : R = R1 + R2 ; parallèle : 1/R = 1/R1 + 1/R2 ; effet Joule P = R × I².', 'Moteur à courant continu : E = k × Ω ; C = k × I ; U = E + R × I.', 'Hacheur : U moyenne = α × U alimentation ; un pont en H inverse le sens de rotation.'],
    'Un moteur (k = 0,05 V·s/rad, R = 1 Ω) est alimenté sous 12 V et appelle 2 A. Vitesse et couple ?',
    ['E = U − R × I = 12 − 2 = 10 V.', 'Ω = E / k = 10 / 0,05 = 200 rad/s.', 'C = k × I = 0,05 × 2 = 0,1 N·m.'],
    ['Écrire l’équation électrique avant de chercher la vitesse.', 'Relier couple et courant, vitesse et fém.', 'Placer ampèremètre en série, voltmètre en dérivation.'],
    ['Oublier la chute de tension R × I.', 'Additionner des résistances en parallèle.', 'Confondre tension moyenne et tension d’alimentation d’un hacheur.'],
    'Plumo a mesuré le courant avec le voltmètre en série. L’aiguille n’a pas bougé, Plumo non plus. 📟');

  f('si1-numerique', 'Information numérique',
    ['1 octet = 8 bits = 256 valeurs ; binaire, décimal, hexadécimal (F = 15, FF = 255).', 'Logique : ET (1 si tout à 1), OU (1 si au moins un 1), NON (inverse) ; table de vérité à 2ⁿ lignes.', 'CAN de n bits sur une plage U : résolution q = U / 2ⁿ ; échantillonner à plus du double de la fréquence maximale.', 'Programme embarqué : variables, conditions, boucles ; boucle principale qui lit, décide, commande.'],
    'Un capteur 0-5 V est lu par un CAN 10 bits. La valeur lue est 512. Quelle tension ?',
    ['Résolution : 5 / 1 024 ≈ 4,9 mV.', 'Tension ≈ 512 × 5 / 1 024.', 'U ≈ 2,5 V (milieu de la plage).'],
    ['Convertir en binaire par puissances de 2 décroissantes.', 'Dresser la table de vérité ligne par ligne.', 'Toujours relier la valeur numérique à la grandeur physique.'],
    ['Confondre 255 (plus grande valeur) et 256 (nombre de valeurs).', 'Diviser par 1 000 au lieu de 1 024.', 'Oublier qu’une sortie logique vaut 0 ou 1.'],
    'Plumo a compté en binaire sur ses doigts. Il est arrivé à 1 023, puis il a manqué de doigts. 🖐️');

  f('si1-reseaux', 'Réseaux et communication',
    ['Protocole : règles d’échange ; trame : en-tête, données, contrôle.', 'IPv4 : 32 bits ; MAC : identifie la carte réseau ; masque /24 : 24 bits pour le réseau.', 'Commutateur : réseau local ; routeur : entre réseaux ; DNS : nom → adresse IP.', 'TCP fiable (accusés de réception), UDP rapide ; débit en bit/s ; chiffrer pour sécuriser.'],
    'Combien de temps pour transférer une photo de 4 Mo sur une liaison à 2 Mbit/s ?',
    ['4 Mo = 4 × 8 = 32 Mbit.', 't = 32 / 2 = 16 s.', 'En pratique, un peu plus à cause des en-têtes et des répétitions.'],
    ['Convertir octets et bits avant de calculer.', 'Comparer la partie réseau des adresses pour savoir si un routeur est nécessaire.', 'Identifier le rôle de chaque équipement du schéma.'],
    ['Confondre Mo et Mbit.', 'Confondre adresse MAC et adresse IP.', 'Penser qu’un switch relie deux réseaux différents.'],
    'Plumo a voulu envoyer une trame par la poste. Le facteur a demandé l’adresse IP de la boîte aux lettres. 📮');

  f('sit-dynamique', 'Dynamique',
    ['Translation : ΣF = m × a ; rotation : ΣC = J × dω/dt.', 'J (kg·m²) : inertie en rotation ; disque plein : J = ½ m R².', 'Régime permanent : somme des couples nulle ; démarrage : couple moteur = couple résistant + J × dω/dt.', 'Énergie cinétique de rotation : ½ J ω².'],
    'Un tambour (J = 0,5 kg·m²) doit atteindre 20 rad/s en 2 s, avec un couple résistant de 3 N·m. Couple moteur ?',
    ['Accélération angulaire : 20 / 2 = 10 rad/s².', 'J × α = 0,5 × 10 = 5 N·m.', 'C moteur = 3 + 5 = 8 N·m pendant le démarrage.'],
    ['Isoler le solide et lister forces ou couples.', 'Choisir le bon principe : translation ou rotation.', 'Distinguer phase d’accélération et régime permanent.'],
    ['Oublier le couple résistant.', 'Confondre masse et moment d’inertie.', 'Dimensionner le moteur seulement en régime permanent.'],
    'Plumo a voulu démarrer la grande roue d’un coup de pouce. L’inertie lui a répondu : « plus tard ». 🎡');

  f('sit-rdm', 'Résistance des matériaux',
    ['Contrainte normale σ = F / S (MPa = N/mm²) ; allongement relatif ε = ΔL / L₀.', 'Loi de Hooke (élastique) : σ = E × ε ; E de l’acier ≈ 210 GPa.', 'Limite élastique Re ; coefficient de sécurité s = Re / σ max.', 'Flexion : fibres tendues et comprimées ; section en I rigide et légère ; attention aux concentrations de contraintes.'],
    'Un tirant en acier (Re = 235 MPa) de section 100 mm² supporte 4 700 N. Est-il sûr avec s ≥ 3 exigé ?',
    ['σ = 4 700 / 100 = 47 MPa.', 's = 235 / 47 = 5.', '5 ≥ 3 : l’exigence est respectée.'],
    ['Identifier la sollicitation : traction, compression, flexion, torsion, cisaillement.', 'Calculer la contrainte maximale, puis la comparer à la limite.', 'Conclure avec le coefficient de sécurité exigé.'],
    ['Oublier de mettre la section en mm² pour obtenir des MPa.', 'Inverser le coefficient de sécurité.', 'Ignorer les trous et angles vifs.'],
    'Plumo a testé la poutre en sautant dessus. Coefficient de sécurité : excellent. Coefficient de dignité : à revoir. 🪵');

  f('sit-asservissement', 'Systèmes asservis',
    ['Boucle fermée : consigne, comparateur (écart = consigne − mesure), correcteur, préactionneur, actionneur, capteur.', 'Performances : stabilité, précision (erreur statique), rapidité (t5%), dépassement.', 'Gain proportionnel plus fort : plus rapide et plus précis, mais risque d’oscillations ; l’action intégrale annule l’erreur statique.', 'Premier ordre : 63 % à τ, t5% ≈ 3τ.'],
    'Un four (premier ordre, τ = 4 min) reçoit une consigne de 200 °C et se stabilise à 190 °C. Rapidité et précision ?',
    ['t5% ≈ 3 × 4 = 12 min.', 'Erreur statique = 200 − 190 = 10 °C, soit 5 %.', 'Pour l’annuler : ajouter une action intégrale (correcteur PI).'],
    ['Repérer sur la courbe la valeur finale, puis la bande de ± 5 %.', 'Relier chaque bloc du schéma à un composant réel.', 'Comparer les performances aux exigences du cahier des charges.'],
    ['Confondre t5% et temps pour atteindre 5 %.', 'Croire qu’un gain toujours plus grand améliore tout.', 'Confondre consigne et perturbation.'],
    'Plumo a réglé le thermostat sur « très chaud ». Le correcteur a demandé une valeur en degrés, pas en émotions. 🌡️');

  f('sit-stockage', 'Énergie : stockage et conversion',
    ['Batterie : E (Wh) = U × capacité (Ah) ; autonomie = E / P.', 'Supercondensateur : forte puissance, courte durée ; E = ½ C U².', 'Onduleur : continu → alternatif ; MLI : réglage de puissance avec peu de pertes ; freinage régénératif.', 'Éolienne : P ∝ v³ ; panneau PV : rendement ≈ 20 %, puissance crête en Wc ; intermittence compensée par le stockage.'],
    'Une batterie de 36 V et 14 Ah alimente un vélo qui consomme 12 Wh/km. Autonomie ?',
    ['E = 36 × 14 = 504 Wh.', 'Autonomie = 504 / 12 = 42 km.', 'En gardant une réserve de 20 % pour protéger la batterie : environ 34 km.'],
    ['Convertir toutes les énergies dans la même unité.', 'Multiplier les rendements de la chaîne.', 'Prendre en compte la profondeur de décharge.'],
    ['Confondre Ah et Wh.', 'Additionner les rendements.', 'Oublier que la puissance d’une éolienne varie avec le cube du vent.'],
    'Plumo a voulu recharger son vélo en pédalant à l’envers. La batterie a apprécié l’effort, la descente beaucoup moins. 🚲');

  f('sit-simulation', 'Expérimenter, simuler, valider',
    ['Trois performances : attendue (cahier des charges), mesurée (essai), simulée (modèle).', 'Attendu-mesuré : le produit respecte-t-il l’exigence ? Mesuré-simulé : le modèle est-il valide ? Attendu-simulé : la solution peut-elle convenir ?', 'Recaler un modèle : ajuster ses paramètres pour réduire l’écart avec les mesures.', 'Une mesure a une incertitude ; un écart plus petit que l’incertitude n’est pas significatif.'],
    'Vitesse exigée : 6 m/s ; mesurée : 5,4 m/s ; simulée : 6,1 m/s. Que conclure ?',
    ['Écart attendu-mesuré : 10 % sous l’exigence, le produit ne la respecte pas.', 'Écart mesuré-simulé : le modèle surestime d’environ 13 %.', 'Recaler le modèle (frottements, rendement), puis chercher une amélioration du produit.'],
    ['Nommer précisément l’écart calculé et ce qu’il permet de conclure.', 'Exprimer l’écart en pourcentage.', 'Proposer une cause et une action.'],
    ['Modifier les mesures pour qu’elles collent au modèle.', 'Confondre valider le modèle et valider le produit.', 'Oublier les hypothèses simplificatrices.'],
    'Plumo a simulé sa note au contrôle : 20/20. L’écart avec la mesure l’a poussé à recaler son modèle de révisions. 📈');

  f('sit-physique', 'Sciences physiques en SI',
    ['Ondes : v = λ × f ; lumière 3,0 × 10⁸ m/s, son ≈ 340 m/s dans l’air ; effet Doppler.', 'Condensateur : q = C × u ; circuit RC : τ = R × C, 63 % à τ.', 'Transferts thermiques : conduction, convection, rayonnement ; Φ = ΔT / Rth ; Q = m c ΔT.', 'Mécanique : lois de Newton, conservation de l’énergie mécanique sans frottements ; photon E = h × ν.'],
    'Un mur a une résistance thermique de 0,5 K/W. Dedans 20 °C, dehors 0 °C. Quel flux thermique le traverse ?',
    ['ΔT = 20 − 0 = 20 K (même écart en °C).', 'Φ = ΔT / Rth = 20 / 0,5 = 40 W.', 'Mieux isoler, c’est augmenter Rth pour diminuer Φ.'],
    ['Écrire la relation littérale, puis l’application numérique.', 'Vérifier les unités et les puissances de 10.', 'Contrôler l’ordre de grandeur.'],
    ['Inverser λ et f dans v = λ × f.', 'Oublier que τ = R × C demande des unités SI (Ω, F).', 'Multiplier ΔT par Rth au lieu de diviser.'],
    'Plumo a isolé sa chambre avec des chaussettes. Résistance thermique correcte, odeur thermique discutable. 🧦');

  f('si-projet', 'Projet et Grand oral',
    ['Le projet de terminale (environ 48 h) se mène en équipe, comme dans un bureau d’études.', 'Étapes : besoin et cahier des charges, solutions, choix justifié, prototype, essais, validation.', 'Outils : Gantt, revues de projet, carnet de bord, matrice de décision, versionnage des fichiers.', 'Grand oral : 20 minutes, coefficient 8 ; le projet peut servir d’appui à la question présentée.'],
    'L’équipe hésite entre deux moteurs pour un robot. Comment décider ?',
    ['Lister les critères (couple, masse, coût, consommation) et leur poids.', 'Noter chaque moteur sur chaque critère, puis calculer le total pondéré.', 'Choisir, justifier dans le carnet de bord et prévoir un essai de validation.'],
    ['Toujours relier un choix au cahier des charges.', 'Garder une trace datée des essais et décisions.', 'Préparer l’oral autour du besoin, de la démarche et des écarts constatés.'],
    ['Acheter le matériel avant d’avoir le cahier des charges.', 'Cacher un essai raté au lieu de l’analyser.', 'Présenter seulement des photos sans démarche.'],
    'Plumo a fait un Gantt avec une seule tâche : « tout faire la veille ». La revue de projet a été instructive. 📅');

  f('si-bac', 'L’épreuve de SI au bac 2027',
    ['Écrit de 3 h 30 : une partie de SI et une partie de sciences physiques, indépendantes, sur deux copies séparées.', 'Partie pratique d’1 h : valider les performances d’un produit par expérimentations et simulations, situation tirée d’une banque nationale.', 'Note finale : 0,5 × SI écrite + 0,25 × sciences physiques + 0,25 × pratique ; coefficient 16.', 'Programme de terminale (notions de première mobilisables) ; calculatrice en mode examen.'],
    'Un candidat obtient 12 en SI écrite, 10 en sciences physiques et 16 en partie pratique. Quelle note finale ?',
    ['0,5 × 12 = 6.', '0,25 × 10 = 2,5 et 0,25 × 16 = 4.', 'Note = 6 + 2,5 + 4 = 12,5 sur 20.'],
    ['Lire tout le sujet et repérer les questions indépendantes.', 'Rédiger chaque calcul : relation, valeurs, résultat avec unité.', 'Conclure en comparant au niveau exigé par le cahier des charges.'],
    ['Rester bloqué sur une question au lieu d’admettre un résultat donné.', 'Oublier de rendre les documents réponses.', 'Donner un résultat sans unité ni ordre de grandeur vérifié.'],
    'Plumo a demandé si on pouvait passer le bac de SI en simulation seulement. Le modèle a été jugé non valide. 🎓');
})();
