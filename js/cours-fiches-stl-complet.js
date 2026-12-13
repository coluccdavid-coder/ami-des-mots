// Ami des mots — v14.16 : fiches de cours des douze chapitres STL ajoutés (js/mat-stl-complet.js, js/mat-stl-complet-2.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const s = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('stl/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  s('stl-biochimie-1re', 'Biomolécules, enzymes, ADN et métabolisme',
    ['Glucides (oses, amidon, glycogène), lipides (acides gras, phospholipides), protéines (acides aminés, liaison peptidique), acides nucléiques (nucléotides).',
     'Tests : eau iodée (amidon), biuret (protéines), liqueur de Fehling (sucres réducteurs).',
     'Enzymes : catalyseurs protéiques, double spécificité, site actif, optimum de température et de pH.',
     'ADN : bases complémentaires A-T et G-C ; transcription (noyau) et traduction (ribosomes).',
     'Métabolisme : respiration (ATP abondant) et fermentation (peu d’ATP) ; ATP, monnaie énergétique.'],
    'Montrer que l’amylase hydrolyse l’amidon.',
    ['Préparer un tube amidon + amylase et un tube témoin amidon + eau, à 37 °C.', 'Tester régulièrement à l’eau iodée.', 'Constater la disparition de la coloration bleu-noir dans le tube avec enzyme.', 'Confirmer l’apparition de sucres réducteurs à la liqueur de Fehling.'],
    ['Toujours prévoir un témoin.', 'Relier structure et fonction.', 'Interpréter chaque résultat de test.'],
    ['Confondre transcription et traduction.', 'Croire que le froid dénature les enzymes.', 'Oublier que l’ARN contient U à la place de T.'],
    'Plumo est une enzyme très spécifique : il ne catalyse qu’une seule réaction, la disparition des gâteaux. 🍪');

  s('stl-cellule-1re', 'Cellules, micro-organismes et microscopie',
    ['Procaryotes (sans noyau, ex. bactéries) et eucaryotes (noyau, organites : mitochondries, chloroplastes…).',
     'Bactéries : paroi, coloration de Gram, formes (coques, bacilles), plasmides, division binaire.',
     'Virus : non cellulaires, multiplication dans une cellule hôte, insensibles aux antibiotiques.',
     'Microscope : grossissement = oculaire × objectif ; huile à immersion à ×100.',
     'Croissance bactérienne : latence, exponentielle, stationnaire, déclin ; temps de génération.'],
    'Une bactérie se divise toutes les 20 minutes. Combien de bactéries après 2 heures à partir d’une seule ?',
    ['Nombre de générations : 120 / 20 = 6.', 'Nombre de bactéries : 2⁶.', 'Résultat : 64 bactéries.', 'Cela suppose une croissance exponentielle sans limitation.'],
    ['Repérer le type de cellule.', 'Associer structure et fonction.', 'Calculer avec les puissances de 2 pour la croissance.'],
    ['Confondre bactérie et virus.', 'Additionner les grossissements.', 'Oublier la phase de latence.'],
    'Plumo se multiplie par division binaire : un Plumo affamé, puis deux Plumo affamés. 🦉');

  s('stl-microbio-1re', 'Microbiologie : asepsie, cultures, dénombrement, sécurité',
    ['Asepsie, désinfection, stérilisation (autoclave, filtration 0,22 µm).',
     'Milieux de culture, milieux sélectifs, colonies isolées par stries, incubation.',
     'Dénombrement : dilutions, 30 à 300 colonies, C = N / V × facteur de dilution (UFC/mL).',
     'Antibiogramme : diamètre d’inhibition ; résistance aux antibiotiques.',
     'Sécurité : groupes de risque, PSM, pictogramme danger biologique, déchets autoclavés.'],
    '60 colonies après étalement de 0,1 mL de la dilution 10⁻³. Concentration initiale ?',
    ['C = 60 / 0,1.', 'C = 600 UFC/mL dans la dilution.', 'Multiplier par 10³.', 'Résultat : 6 × 10⁵ UFC/mL.'],
    ['Travailler en conditions d’asepsie.', 'Prévoir des témoins.', 'Vérifier que le nombre de colonies est comptable.'],
    ['Oublier le facteur de dilution.', 'Confondre désinfection et stérilisation.', 'Jeter des déchets contaminés à la poubelle ordinaire.'],
    'Plumo pratique l’asepsie parfaite : sa chambre est si vide qu’aucun microbe n’ose y entrer. 🧫');

  s('stl-mesure-1re', 'Mesure au laboratoire : solutions, dilutions, incertitudes, qualité',
    ['Verrerie précise : pipette jaugée, fiole jaugée ; micropipettes.',
     'Cm = m / V ; C = n / V ; n = m / M ; dilution : C1 × V1 = C2 × V2.',
     'Spectrophotométrie : loi de Beer-Lambert, blanc, gamme d’étalonnage.',
     'Incertitudes : écart type, incertitude-type, écart normalisé, chiffres significatifs.',
     'Qualité : étalonnage, étiquetage, traçabilité, cartes de contrôle.'],
    'Préparer 50 mL d’une solution à 0,1 mol/L à partir d’une solution à 1 mol/L.',
    ['V1 = C2 × V2 / C1 = 0,1 × 50 / 1.', 'V1 = 5 mL.', 'Prélever 5 mL à la pipette jaugée et les verser dans une fiole de 50 mL.', 'Compléter au trait de jauge avec de l’eau et homogénéiser.'],
    ['Choisir la verrerie adaptée à la précision voulue.', 'Écrire les relations avant de calculer.', 'Exprimer le résultat avec son incertitude.'],
    ['Utiliser un bécher pour un volume précis.', 'Oublier le blanc au spectrophotomètre.', 'Donner trop de chiffres significatifs.'],
    'Plumo mesure tout avec précision : l’heure du goûter est connue à la seconde près. ⏱️');

  s('stl-spcl-chimie-1re', 'SPCL chimie : réactions, titrages, chromatographie, sécurité',
    ['Réactif limitant, avancement, masse molaire, quantité de matière.',
     'Oxydoréduction (transfert d’électrons) et acide-base (transfert de protons), pKa.',
     'Titrage : équivalence repérée par couleur, pH ou conductivité.',
     'CCM et rapport frontal ; spectres d’absorption et couleur complémentaire.',
     'Sécurité : pictogrammes, hotte, dilution de l’acide dans l’eau ; rendement d’une synthèse.'],
    'Titrage : 10,0 mL d’acide sont neutralisés par 12,5 mL de soude à 0,100 mol/L (réaction mole à mole). Concentration de l’acide ?',
    ['À l’équivalence : Ca × Va = Cb × Vb.', 'Ca = 0,100 × 12,5 / 10,0.', 'Ca = 0,125 mol/L.', 'Vérifier la cohérence avec l’ordre de grandeur attendu.'],
    ['Écrire l’équation de la réaction.', 'Exploiter l’équivalence.', 'Conclure avec unité et chiffres significatifs adaptés.'],
    ['Confondre oxydant et réducteur.', 'Verser l’eau dans l’acide.', 'Inverser les distances dans le calcul de Rf.'],
    'Plumo a fait une CCM de ses excuses : elles ont toutes migré au même endroit, très loin de la vérité. 🧪');

  s('stl-spcl-physique-1re', 'SPCL physique : ondes, optique, capteurs, fluides, thermique',
    ['Ondes : v = λ × f ; son à 340 m/s dans l’air ; diffraction θ = λ / a.',
     'Optique : réfraction (Snell-Descartes), lentilles (vergence, conjugaison, grandissement).',
     'Mouvements : v = d / t ; conversion km/h → m/s en divisant par 3,6.',
     'Électricité et capteurs : loi d’Ohm, thermistance CTN, photodiode, étalonnage, P = U × I.',
     'Fluides et thermique : p = F / S, Δp = ρ g Δh, Q = m c Δθ, modes de transfert.'],
    'Un laser (λ = 650 nm) éclaire un fil : l’écart angulaire vaut 0,013 rad. Quelle est l’épaisseur du fil ?',
    ['Relation : θ = λ / a, donc a = λ / θ.', 'a = 650 × 10⁻⁹ / 0,013.', 'a = 5 × 10⁻⁵ m.', 'Soit 50 µm, l’ordre de grandeur d’un cheveu.'],
    ['Écrire la relation littérale.', 'Convertir en unités SI.', 'Vérifier l’ordre de grandeur.'],
    ['Multiplier par 3,6 au lieu de diviser.', 'Oublier les nanomètres.', 'Confondre réflexion et réfraction.'],
    'Plumo a mesuré sa vitesse de réaction au réveil : le résultat s’exprime en heures par mètre. 🐢');

  s('stl-immuno-tle', 'Immunologie et immunodiagnostic',
    ['Immunité innée (inflammation, phagocytose) et adaptative (lymphocytes B et T, mémoire).',
     'Antigène, anticorps (IgG en Y), plasmocytes, lymphocytes T auxiliaires et cytotoxiques, CMH.',
     'Vaccination, réponses primaire et secondaire, immunité collective, vaccins à ARN messager.',
     'Sérothérapie et anticorps monoclonaux.',
     'Tests : ELISA, immunochromatographie, séroconversion et fenêtre sérologique.'],
    'Interpréter un autotest dont seule la ligne de contrôle apparaît.',
    ['Vérifier la ligne de contrôle : elle est présente, le test est valide.', 'Observer la ligne test : absente.', 'Conclure : résultat négatif.', 'Rappeler la possibilité d’un test trop précoce (fenêtre sérologique).'],
    ['Identifier les acteurs de la réponse.', 'Relier la courbe d’anticorps à la mémoire.', 'Interpréter un test avec ses contrôles.'],
    ['Confondre vaccination et sérothérapie.', 'Croire que les antibiotiques agissent sur les virus.', 'Ignorer la ligne de contrôle.'],
    'Plumo a une mémoire immunitaire exceptionnelle : il reconnaît une odeur de crêpes à trois étages de distance. 🥞');

  s('stl-genie-genetique-tle', 'Génie génétique, PCR et biologie moléculaire',
    ['PCR : dénaturation (95 °C), hybridation des amorces, élongation (72 °C) ; ADN polymérase thermostable.',
     'RT-PCR (ARN) et qPCR (quantification par fluorescence, Ct).',
     'Enzymes de restriction, ligase, plasmides vecteurs, sélection par antibiotique, transgenèse.',
     'Électrophorèse sur gel d’agarose et marqueur de taille ; séquençage.',
     'CRISPR-Cas9, OGM, mutations, prévention des contaminations.'],
    'Après 25 cycles de PCR, combien de copies obtient-on à partir d’une seule molécule (en théorie) ?',
    ['Chaque cycle double le nombre de copies.', 'Nombre de copies : 2²⁵.', 'Résultat : environ 33,5 millions.', 'En pratique, le rendement est un peu inférieur à 100 % par cycle.'],
    ['Décrire chaque étape et son rôle.', 'Justifier les témoins et précautions.', 'Interpréter un gel d’électrophorèse avec le marqueur.'],
    ['Confondre enzyme de restriction et ligase.', 'Oublier que les petits fragments migrent plus loin.', 'Négliger les contaminations en PCR.'],
    'Plumo a amplifié ses excuses par PCR : 30 cycles plus tard, il y en avait un milliard, toutes aussi peu convaincantes. 🧬');

  s('stl-enzymo-tle', 'Enzymologie et cinétique enzymatique',
    ['Vitesse initiale : pente à l’origine de la courbe produit = f(temps).',
     'Michaelis-Menten : Vi = Vmax × [S] / (Km + [S]) ; Km faible = forte affinité.',
     'Lineweaver-Burk : 1/Vi = f(1/[S]) pour déterminer Km et Vmax.',
     'Inhibiteurs compétitifs (Km apparent augmente) et irréversibles ; cofacteurs.',
     'Applications : dosages enzymatiques, enzymes immobilisées, biocapteurs, lessives.'],
    'Déterminer Vmax et Km sur une droite de Lineweaver-Burk.',
    ['Lire l’ordonnée à l’origine : 1/Vmax.', 'En déduire Vmax.', 'Lire l’intersection avec l’axe des abscisses : −1/Km.', 'En déduire Km et comparer l’affinité.'],
    ['Mesurer des vitesses initiales dans des conditions contrôlées.', 'Tracer et exploiter les représentations.', 'Interpréter Km et Vmax.'],
    ['Mesurer la vitesse en fin de réaction.', 'Confondre Km et Vmax.', 'Croire qu’un inhibiteur compétitif modifie Vmax.'],
    'Plumo a un Km très faible pour le chocolat : une seule miette suffit à le saturer. 🍫');

  s('stl-bioproduction-tle', 'Bioproduction, procédés et qualité',
    ['Bioréacteur : régulation de température, pH, aération, agitation ; batch et continu.',
     'Opérations aval : centrifugation, filtration, chromatographie d’affinité, lyophilisation.',
     'Produits : insuline recombinante, vaccins, aliments fermentés, biocarburants, biogaz.',
     'Qualité : BPF, salles blanches, contrôle qualité, traçabilité des lots.',
     'Environnement : méthanisation, traitement biologique des eaux usées.'],
    'Décrire la production d’insuline humaine recombinante.',
    ['Insérer le gène humain dans un plasmide.', 'Transformer des bactéries ou des levures et sélectionner les cellules modifiées.', 'Cultiver en bioréacteur dans des conditions contrôlées.', 'Récupérer, purifier et contrôler l’insuline.'],
    ['Distinguer amont, culture et aval.', 'Justifier chaque paramètre régulé.', 'Relier qualité et sécurité du patient.'],
    ['Oublier l’aération des cultures aérobies.', 'Autoclaver un produit sensible à la chaleur.', 'Négliger la traçabilité.'],
    'Plumo a construit un bioréacteur dans sa chambre : il ne produit que des chaussettes orphelines. 🧦');

  s('stl-spcl-chimie-tle', 'SPCL chimie : synthèse, analyse, équilibres, électrochimie',
    ['Synthèse : chauffage à reflux, extraction, recristallisation, température de fusion, rendement.',
     'Analyse : spectroscopie infrarouge (C=O vers 1 700 cm⁻¹, O–H large), chromatographie en phase gazeuse.',
     'Estérification, équilibre chimique, déplacement d’équilibre, catalyse.',
     'Mécanismes réactionnels : sites nucléophiles et électrophiles, flèches courbes.',
     'Électrochimie (piles, électrolyse), polymérisation, chimie verte et économie d’atomes.'],
    'Une synthèse d’ester donne 9,0 g pour 15,0 g attendus. Calculer le rendement et proposer une amélioration.',
    ['Rendement = 9,0 / 15,0 = 0,60 soit 60 %.', 'L’estérification est limitée par l’équilibre.', 'Utiliser un réactif en excès.', 'Ou éliminer l’eau formée pour déplacer l’équilibre.'],
    ['Suivre les étapes de la synthèse.', 'Identifier le produit par plusieurs méthodes.', 'Évaluer le rendement et l’impact environnemental.'],
    ['Croire qu’un catalyseur déplace l’équilibre.', 'Confondre pile et électrolyse.', 'Lire une bande O–H comme une bande C=O.'],
    'Plumo a synthétisé un ester à odeur de banane. Il l’a mangé : ce n’était pas une banane. 🍌');

  s('stl-spcl-physique-tle', 'SPCL physique : mécanique, fluides, ondes, thermodynamique',
    ['Deuxième loi de Newton ; énergie mécanique ; mouvement circulaire (a = v² / R), centrifugation.',
     'Fluides : débit Qv = S × v, conservation du débit, relation de Bernoulli, effet Venturi.',
     'Électricité : circuit RC, constante de temps τ = R × C ; chaîne de mesure et capteurs.',
     'Ondes : interférences, effet Doppler, laser, effet photoélectrique (E = h × f).',
     'Thermodynamique : premier principe, flux thermique, Stefan-Boltzmann ; radioactivité et demi-vie.'],
    'Un tuyau passe d’une section de 4 cm² à 1 cm². L’eau entre à 0,5 m/s. Vitesse en sortie ?',
    ['Conservation du débit : S₁ × v₁ = S₂ × v₂.', 'v₂ = 4 × 0,5 / 1.', 'v₂ = 2 m/s.', 'La pression diminue là où la vitesse augmente (Bernoulli).'],
    ['Identifier le système et les lois applicables.', 'Calculer avec les unités SI.', 'Interpréter physiquement le résultat.'],
    ['Oublier les puissances de 10 (µF, cm²).', 'Confondre débit et vitesse.', 'Croire qu’il ne reste rien après deux demi-vies.'],
    'Plumo a une énergie potentielle énorme au fond du canapé ; sa conversion en énergie cinétique reste théorique. 🛋️');
})();
