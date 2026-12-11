// Ami des mots — v13.90 : fiches de cours de STL, une par chapitre de js/mat-stl.js.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('stl/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('stl-bb-1re', 'Biochimie-biologie de 1re : biomolécules, cellule, métabolisme, gènes',
    ['Quatre familles de biomolécules : glucides, lipides, protéines (chaînes d’acides aminés), acides nucléiques.', 'Toute cellule est délimitée par une membrane plasmique ; les procaryotes (bactéries) n’ont pas de noyau, les eucaryotes en ont un.', 'Les enzymes catalysent les réactions de façon spécifique ; la chaleur les dénature ; l’ATP fournit l’énergie ; respiration et fermentation dégradent le glucose.', 'Un gène est transcrit en ARN messager dans le noyau, puis traduit en protéine par les ribosomes.', 'Hormones et système nerveux assurent l’homéostasie, par exemple la régulation de la glycémie par l’insuline et le glucagon.'],
    'Une solution d’amylase agit sur de l’amidon à 37 °C, puis à 70 °C. Prévois et explique les résultats.',
    ['À 37 °C, l’enzyme est proche de son optimum : l’amidon est rapidement hydrolysé.', 'À 70 °C, la chaleur dénature la protéine : son site actif se déforme.', 'Le substrat ne peut plus s’y fixer : l’amidon reste présent (test à l’eau iodée positif).', 'Conclure : l’activité enzymatique dépend de la température.'],
    ['Relier structure et fonction de chaque biomolécule.', 'Toujours préciser où se déroule chaque étape (noyau, cytoplasme, mitochondrie).', 'Utiliser un schéma légendé pour la cellule et la membrane.'],
    ['Confondre transcription (ADN vers ARN) et traduction (ARN vers protéine).', 'Croire que toutes les cellules ont un noyau.', 'Confondre osmose (eau) et diffusion (solutés).'],
    'Plumo a voulu observer une enzyme au microscope. Elle était trop timide, elle s’est cachée dans son site actif. 🔬');

  f('stl-biotech-1re', 'Biotechnologies de 1re : sécurité, microbiologie, mesures',
    ['Au laboratoire, on prévient les risques : équipements de protection, pictogrammes, travail aseptique près d’une flamme ou sous un poste de sécurité microbiologique.', 'La stérilisation (autoclave) élimine tous les micro-organismes ; la désinfection en réduit seulement le nombre.', 'On cultive les micro-organismes sur des milieux ; on dénombre les colonies ; la coloration de Gram et l’antibiogramme aident à identifier et à soigner.', 'Mesurer, c’est aussi estimer l’incertitude ; micropipettes, dilutions, spectrophotomètre et gamme d’étalonnage permettent des dosages fiables.', 'Outils de biologie moléculaire : électrophorèse, PCR ; la bioproduction fait fabriquer des molécules utiles par des cellules.'],
    'On prépare 10 mL d’une dilution au dixième d’une solution mère. Quels volumes faut-il prélever ?',
    ['Comprendre : au dixième, la solution fille est 10 fois moins concentrée.', 'Volume de solution mère : 10 mL ÷ 10 = 1 mL, prélevé à la pipette.', 'Volume de diluant : 10 − 1 = 9 mL.', 'Homogénéiser, puis étiqueter le tube (nom, dilution, date).'],
    ['Toujours vérifier les unités (µL, mL, L).', 'Refaire mentalement le calcul de dilution avant de pipeter.', 'Inclure un témoin dans chaque expérience.'],
    ['Confondre stérilisation et désinfection.', 'Croire qu’une colonie est une seule bactérie.', 'Prendre des antibiotiques contre un virus.'],
    'Plumo a fait une dilution au dixième de son chocolat chaud. Il préfère les mesures non diluées. ☕');

  f('stl-spcl-1re', 'Sciences physiques et chimiques en laboratoire',
    ['Chimie des solutions : pH et solutions tampons, quantité de matière n = m ÷ M, titrage et équivalence.', 'Séparer et identifier : distillation, chromatographie sur couche mince.', 'Analyser par la lumière : l’absorbance se mesure au spectrophotomètre ; loi de Beer-Lambert A = ε × ℓ × c.', 'Transformer : catalyseurs, rendement de synthèse, oxydoréduction, piles ; la chimie verte limite déchets et énergie.', 'Mesurer le monde physique : ondes sonores, longueur d’onde λ = v × T, capteurs et étalonnage des instruments.'],
    'On dose 10,0 mL d’acide chlorhydrique par une solution de soude à 0,100 mol/L. L’équivalence est atteinte pour 12,0 mL versés. Quelle est la concentration de l’acide ?',
    ['Écrire la réaction : H₃O⁺ + HO⁻ → 2 H₂O, une mole pour une mole.', 'À l’équivalence : n(acide) = n(soude) = 0,100 × 0,0120 = 1,20 × 10⁻³ mol.', 'Concentration : 1,20 × 10⁻³ ÷ 0,0100 = 0,120 mol/L.', 'Vérifier la cohérence : plus de soude versée que d’acide initial, donc l’acide est un peu plus concentré que la soude.'],
    ['Convertir les volumes en litres avant de calculer.', 'Repérer l’équivalence par un indicateur coloré ou par le saut de pH.', 'Donner le résultat avec un nombre de chiffres significatifs cohérent.'],
    ['Confondre masse molaire (g/mol) et masse volumique (g/L).', 'Oublier que le son ne se propage pas dans le vide.', 'Croire qu’un catalyseur est consommé.'],
    'Plumo a titré sa limonade : équivalence atteinte après un seul verre. Ensuite, il ne restait plus rien à titrer. 🍋');

  f('stl-bbb-tle', 'Biochimie-biologie-biotechnologies de terminale',
    ['Immunologie : un antigène déclenche la production d’anticorps par les plasmocytes ; chaque anticorps est spécifique ; la vaccination crée une mémoire immunitaire ; le test ELISA utilise ces anticorps.', 'Génie génétique : enzymes de restriction, ligase, plasmides vecteurs, organismes génétiquement modifiés, séquençage, bio-informatique.', 'Enzymologie : vitesse initiale, vitesse maximale, constante de Michaelis Km (affinité), inhibiteurs compétitifs.', 'Microbiologie et bioproduction : courbe de croissance (latence, phase exponentielle, phase stationnaire, déclin), temps de génération, fermenteurs, biocarburants.', 'La démarche qualité garantit des résultats d’analyse fiables et traçables.'],
    'Une population de 1 000 bactéries a un temps de génération de 20 minutes. Combien de bactéries y aura-t-il au bout de 2 heures en phase exponentielle ?',
    ['Compter les générations : 120 min ÷ 20 min = 6 générations.', 'À chaque génération, la population double : facteur 2⁶ = 64.', 'Calculer : 1 000 × 64 = 64 000 bactéries.', 'Rappeler la limite : la croissance ralentit quand les nutriments s’épuisent.'],
    ['Relier chaque technique à son but (couper, coller, multiplier, lire l’ADN).', 'Lire les courbes en repérant les phases et les axes.', 'Comparer deux enzymes par leur Km.'],
    ['Confondre antigène et anticorps.', 'Croire qu’un vaccin à ARN modifie l’ADN.', 'Oublier qu’un Km faible signifie une forte affinité.'],
    'Plumo a voulu faire un PCR de ses devoirs pour en avoir des millions de copies. Son professeur ne voulait que l’original. 📄');
})();
