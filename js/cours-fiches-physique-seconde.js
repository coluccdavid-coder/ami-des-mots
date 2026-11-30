// Ami des mots — v10.28 : 📚 FICHES DE COURS DE PHYSIQUE-CHIMIE DE SECONDE, une par chapitre (js/mat-physique-seconde.js).
// Même forme que js/cours-fiches-physique.js : l'essentiel, un exemple corrigé pas à pas, la méthode, les pièges, une vanne de Plumo.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cles, titre, essentiel, enonce, etapes, methode, pieges, vanne) => cles.forEach(k => C.ajouter('physique/' + k, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne }));

  f(['pc2-solutions'], 'Corps purs, mélanges et solutions',
    ['Corps pur : une seule espèce chimique (palier de température lors d’un changement d’état). Mélange : plusieurs espèces ; homogène ou hétérogène.',
     'Masse volumique ρ = m / V (eau : 1 g/mL = 1 000 kg/m³) ; densité d = ρ / ρ_eau, sans unité.',
     'Identification d’une espèce : températures de changement d’état, masse volumique, chromatographie sur couche mince, tests caractéristiques (eau, CO₂, O₂, H₂).',
     'Solution : solvant + soluté(s) dissous. Concentration en masse Cm = m_soluté / V_solution (g/L) ; solubilité = concentration maximale (solution saturée).',
     'Dissolution : peser le soluté, l’introduire dans une fiole jaugée, compléter au trait de jauge, agiter.',
     'Dilution : la masse de soluté se conserve : Cm1 × V1 = Cm2 × V2 ; facteur de dilution F = Cm1 / Cm2 = V2 / V1 ; pipette jaugée + fiole jaugée.',
     'Dosage par étalonnage : on mesure une grandeur (masse volumique, couleur, absorbance) pour des solutions connues, on trace la courbe et on lit la concentration inconnue.',
     'Air : environ 78 % de diazote et 21 % de dioxygène en volume.'],
    'On veut préparer 100,0 mL d’une solution à 2,0 g/L à partir d’une solution mère à 20 g/L. Quel volume prélever ?',
    ['Facteur de dilution : F = 20 / 2,0 = 10.', 'Volume à prélever : V1 = V2 / F = 100,0 / 10 = 10,0 mL.', 'On prélève 10,0 mL à la pipette jaugée, on les verse dans une fiole jaugée de 100,0 mL.', 'On complète avec de l’eau distillée jusqu’au trait de jauge et on agite.'],
    ['Convertis toujours les volumes en litres pour Cm en g/L.', 'Écris la relation de conservation avant de calculer.', 'Nomme la verrerie précise (pipette jaugée, fiole jaugée).'],
    ['Diviser par le volume de solvant au lieu du volume de solution.', 'Confondre masse volumique et concentration en masse.', 'Utiliser un bécher pour un volume précis.'],
    'Plumo a dilué son jus de fruits dix fois. Il appelle ça « eau aromatisée ». 🧃');

  f(['pc2-atome'], 'Atome, tableau périodique, ions, molécules et mole',
    ['Atome : noyau (Z protons, N neutrons, A = Z + N nucléons) entouré de Z électrons ; neutre. Notation ᴬ_Z X. Isotopes : même Z, A différent.',
     'Ordres de grandeur : atome ≈ 10⁻¹⁰ m, noyau ≈ 10⁻¹⁵ m (structure lacunaire) ; la masse est presque toute dans le noyau (nucléon ≈ 1,67 × 10⁻²⁷ kg).',
     'Configuration électronique : 1s 2s 2p 3s 3p (2 électrons par sous-couche s, 6 par sous-couche p) ; électrons de valence = ceux de la dernière couche.',
     'Tableau périodique : classement par Z croissant ; une colonne = même nombre d’électrons de valence = propriétés chimiques voisines. Gaz nobles : couche de valence saturée, très stables.',
     'Pour être stables, les atomes forment des ions monoatomiques (Na⁺, Mg²⁺, Cl⁻, O²⁻) ou des molécules par liaisons covalentes (mise en commun de doublets).',
     'Schéma de Lewis : liaisons (traits entre atomes) et doublets non liants ; H forme 1 liaison, O 2, N 3, C 4.',
     'Mole : paquet de N_A = 6,02 × 10²³ entités ; n = N / N_A ; masse d’une entité = somme des masses des atomes.'],
    'Combien de molécules d’eau dans 18 g d’eau ? (masse d’une molécule d’eau : 2,99 × 10⁻²⁶ kg)',
    ['Convertir : m = 18 g = 0,018 kg.', 'Nombre de molécules : N = m / m_molécule = 0,018 / 2,99 × 10⁻²⁶ ≈ 6,0 × 10²³.', 'Quantité de matière : n = N / N_A ≈ 6,0 × 10²³ / 6,02 × 10²³ ≈ 1,0 mol.', '18 g d’eau correspondent donc à une mole de molécules.'],
    ['Écris Z, N et A avant toute question sur un noyau.', 'Pour un ion, compte les électrons gagnés ou perdus pour atteindre la configuration d’un gaz noble.', 'Vérifie les unités (kg) dans les calculs de masse.'],
    ['Confondre A (nucléons) et Z (protons).', 'Croire que les électrons sont dans le noyau.', 'Mettre plus de 2 électrons dans une sous-couche s ou plus de 6 dans une sous-couche p.', 'Multiplier par N_A au lieu de diviser.'],
    'Plumo a compté les atomes de sa graine une par une. Il en est à 3. Il reste 10²³ à faire. 🌰');

  f(['pc2-transfo'], 'Transformations physiques, chimiques et nucléaires',
    ['Transformation physique : changement d’état ou dissolution ; les espèces ne changent pas (fusion, vaporisation, sublimation, solidification, liquéfaction, condensation).',
     'Énergie de changement d’état : Q = m × L ; fusion et vaporisation sont endothermiques, solidification et liquéfaction exothermiques.',
     'Transformation chimique : des réactifs disparaissent, des produits apparaissent ; modélisée par une équation de réaction ajustée (conservation des éléments et des charges).',
     'Réactif limitant : entièrement consommé ; on le trouve en comparant les quantités initiales divisées par les coefficients stœchiométriques. Mélange stœchiométrique : tous consommés en même temps.',
     'Synthèse : fabriquer une espèce chimique (naturelle ou artificielle) ; on vérifie son identité par chromatographie ou par ses températures de changement d’état.',
     'Transformation nucléaire : des noyaux changent ; conservation du nombre total de nucléons A et de la charge Z. Fission (noyau lourd cassé), fusion (noyaux légers réunis), radioactivité.',
     'Les énergies mises en jeu : faibles en physique, plus grandes en chimie, énormes en nucléaire (E = mc²).'],
    'On fait réagir 3 mol de fer avec 3 mol de dioxygène : 4 Fe + 3 O₂ → 2 Fe₂O₃. Quel est le réactif limitant et quelle quantité d’oxyde obtient-on ?',
    ['Pour le fer : 3 / 4 = 0,75 ; pour le dioxygène : 3 / 3 = 1.', 'Le plus petit rapport désigne le limitant : le fer.', '3 mol de fer consomment 3 × 3 / 4 = 2,25 mol de O₂ : il en reste 0,75 mol.', 'Produit : 3 × 2 / 4 = 1,5 mol de Fe₂O₃.'],
    ['Ajuste l’équation avant tout calcul.', 'Divise chaque quantité initiale par son coefficient pour trouver le limitant.', 'Dans une équation nucléaire, vérifie les sommes de A et de Z.'],
    ['Comparer les quantités sans tenir compte des coefficients.', 'Croire que la masse disparaît dans une transformation chimique.', 'Confondre fusion (changement d’état) et fusion nucléaire.'],
    'Plumo a fait une transformation chimique : il a mangé la graine. Le réactif limitant, c’était la graine. 🌰');

  f(['pc2-mouvement'], 'Mouvement et interactions',
    ['Un mouvement se décrit dans un référentiel (terrestre, géocentrique, héliocentrique…) : trajectoire, vitesse.',
     'Vitesse moyenne v = d / Δt ; 1 m/s = 3,6 km/h. Vecteur vitesse : tangent à la trajectoire, dans le sens du mouvement ; v ≈ M₁M₂ / Δt sur une chronophotographie.',
     'Mouvements : rectiligne ou curviligne ou circulaire ; uniforme, accéléré ou ralenti.',
     'Une action mécanique se modélise par une force (vecteur) : point d’application, direction, sens, valeur en newtons.',
     'Gravitation universelle : F = G × m × m′ / d² (G = 6,67 × 10⁻¹¹ N·m²/kg²). Poids : P = m × g, avec g ≈ 9,8 N/kg sur Terre.',
     'Principe des actions réciproques : A sur B et B sur A ont la même valeur et des sens opposés.',
     'Principe d’inertie : si les forces se compensent (ou en l’absence de force), l’objet est immobile ou en mouvement rectiligne uniforme, et réciproquement.'],
    'Une balle de 0,50 kg est lâchée. Que vaut son poids et pourquoi ne garde-t-elle pas une vitesse constante ?',
    ['P = m × g = 0,50 × 9,8 = 4,9 N, vertical et vers le bas.', 'En négligeant l’air, le poids est la seule force : il n’est pas compensé.', 'D’après le principe d’inertie, le mouvement ne peut pas être rectiligne uniforme.', 'La balle accélère vers le bas : les points de la chronophotographie s’espacent.'],
    ['Précise toujours le référentiel.', 'Fais le bilan des forces avant de conclure.', 'Convertis les vitesses en m/s.'],
    ['Croire qu’il faut une force pour maintenir un mouvement uniforme.', 'Confondre masse (kg) et poids (N).', 'Oublier le carré de la distance dans la loi de gravitation.'],
    'Plumo a appliqué le principe d’inertie : il est resté immobile sur sa branche toute la journée. Pour la science. 🦉');

  f(['pc2-son'], 'Ondes sonores',
    ['Un son est produit par une vibration et se propage dans un milieu matériel (pas dans le vide).',
     'Vitesse du son : environ 340 m/s dans l’air, 1 500 m/s dans l’eau, environ 5 000 m/s dans l’acier.',
     'Signal périodique : période T (s), fréquence f = 1 / T (Hz). Audible : 20 Hz à 20 kHz ; en dessous, infrasons ; au-dessus, ultrasons.',
     'Hauteur ↔ fréquence (grave ou aigu) ; timbre ↔ forme du signal ; intensité ↔ amplitude.',
     'Niveau d’intensité sonore en décibels (dB), mesuré au sonomètre ; danger à partir d’environ 85 dB en exposition prolongée, douleur vers 120 dB.',
     'Microphone : son → signal électrique ; haut-parleur : signal électrique → son.',
     'Mesure de distance par écho : d = v × Δt / 2.'],
    'Sur un oscillogramme, 4 motifs occupent 10 ms. Quelle est la fréquence du son ? Est-il audible ?',
    ['Période : T = 10 ms / 4 = 2,5 ms = 0,0025 s.', 'Fréquence : f = 1 / T = 1 / 0,0025 = 400 Hz.', '400 Hz est compris entre 20 Hz et 20 000 Hz.', 'Le son est audible, plutôt grave-médium (un peu plus grave que le la à 440 Hz).'],
    ['Mesure plusieurs périodes pour plus de précision.', 'Convertis les ms en s avant de calculer f.', 'Distingue hauteur, timbre et intensité.'],
    ['Croire que le son voyage dans le vide.', 'Confondre période et fréquence.', 'Oublier de diviser par 2 pour un écho.'],
    'Plumo hulule à 400 Hz. Les voisins aimeraient qu’il passe aux ultrasons. 🦉');

  f(['pc2-lumiere'], 'Lumière, spectres, réfraction et lentilles',
    ['Lumière : vitesse 3,00 × 10⁸ m/s dans le vide ; domaine visible de 400 nm (violet) à 800 nm (rouge).',
     'Lumière blanche : polychromatique ; un prisme la disperse en spectre continu. Spectre de raies d’émission : caractéristique d’un élément chimique.',
     'Réflexion : angle de réflexion = angle d’incidence. Réfraction (Snell-Descartes) : n₁ sin i₁ = n₂ sin i₂ (air 1,00 ; eau 1,33 ; verre ≈ 1,5).',
     'Dispersion : l’indice dépend de la longueur d’onde, chaque couleur est déviée différemment (arc-en-ciel).',
     'Lentille mince convergente : centre optique O, foyers F et F′, distance focale f′ = OF′, vergence C = 1 / f′ (dioptries).',
     'Construction de l’image : rayon passant par O non dévié ; rayon parallèle à l’axe qui émerge en passant par F′ ; rayon passant par F qui émerge parallèle à l’axe.',
     'Grandissement γ = A′B′ / AB = OA′ / OA ; γ < 0 : image renversée. Modèle de l’œil : cristallin = lentille, rétine = écran.',
     'Couleur d’un objet : il diffuse certaines radiations et absorbe les autres.'],
    'Un rayon passe de l’air (n = 1,00) dans l’eau (n = 1,33) avec un angle d’incidence de 30°. Quel est l’angle de réfraction ?',
    ['Loi de Snell-Descartes : 1,00 × sin 30° = 1,33 × sin i₂.', 'sin i₂ = 0,50 / 1,33 ≈ 0,376.', 'i₂ = arcsin(0,376) ≈ 22°.', 'Le rayon se rapproche de la normale, car l’eau est plus réfringente que l’air.'],
    ['Mesure les angles par rapport à la normale, pas à la surface.', 'Fais une construction soignée à l’échelle pour les lentilles.', 'Vérifie la calculatrice en degrés.'],
    ['Mesurer l’angle par rapport à la surface.', 'Confondre spectre continu et spectre de raies.', 'Oublier le signe du grandissement.'],
    'Plumo a regardé à travers une loupe. Il a vu un hibou géant. C’était lui. 🔍');

  f(['pc2-signaux'], 'Signaux électriques et capteurs',
    ['Intensité I (A) mesurée par un ampèremètre en série ; tension U (V) mesurée par un voltmètre en dérivation.',
     'Loi des nœuds : la somme des intensités entrantes est égale à la somme des intensités sortantes.',
     'Loi des mailles : la somme algébrique des tensions le long d’une maille est nulle ; en série, la tension du générateur se partage.',
     'Loi d’Ohm pour un conducteur ohmique : U = R × I (R en ohms) ; sa caractéristique est une droite passant par l’origine, de coefficient directeur R.',
     'En série, les résistances s’additionnent ; l’intensité est la même partout. En dérivation, les tensions sont égales.',
     'Capteurs : convertissent une grandeur physique en grandeur électrique (thermistance CTN : R diminue quand T augmente ; photorésistance : R diminue quand l’éclairement augmente).',
     'Étalonnage d’un capteur : on relève la grandeur électrique pour des valeurs connues et on trace la courbe pour mesurer ensuite des valeurs inconnues.'],
    'Une thermistance a une résistance de 2,0 kΩ à 25 °C. Sous 5,0 V, quel courant la traverse ?',
    ['Convertir : R = 2,0 kΩ = 2 000 Ω.', 'Loi d’Ohm : I = U / R = 5,0 / 2 000 = 0,0025 A.', 'Soit I = 2,5 mA.', 'Si la température monte, R diminue (CTN) et I augmente.'],
    ['Repère les branchements (série, dérivation) avant d’appliquer une loi.', 'Convertis kΩ et mA en unités du système international.', 'Lis la résistance comme coefficient directeur sur la caractéristique.'],
    ['Brancher un voltmètre en série.', 'Additionner des tensions de branches en dérivation.', 'Oublier qu’une thermistance n’est pas un conducteur ohmique sur une grande plage de températures.'],
    'Plumo a branché une photorésistance sur sa veilleuse. Quand il fait nuit, elle s’allume. Quand il dort, elle reste allumée. 💡');
})();
