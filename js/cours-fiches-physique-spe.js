// Ami des mots — v10.75 : fiches de cours de la PHYSIQUE-CHIMIE DE SPÉCIALITÉ, une par chapitre (1re, Tle, méthode, bac 2027).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('physique-spe/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('pc1-avancement', 'Suivi d’une transformation chimique',
    ['Quantité de matière : n = m / M ; n = C × V ; n = V(gaz) / Vm.', 'Tableau d’avancement : réactifs n₀ − a·x, produits + c·x ; xmax donné par le réactif limitant.', 'Oxydoréduction : l’oxydant capte des électrons, le réducteur en cède ; on combine deux demi-équations.', 'Titrage : à l’équivalence, n(A)/a = n(B versé)/b.'],
    'On titre 20,0 mL de Fe²⁺ par MnO₄⁻ à 0,020 mol/L ; Véq = 10,0 mL. Équation : MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O. Concentration de Fe²⁺ ?',
    ['n(MnO₄⁻) versé = 0,020 × 10,0 × 10⁻³ = 2,0 × 10⁻⁴ mol.', 'À l’équivalence : n(Fe²⁺) = 5 × n(MnO₄⁻) = 1,0 × 10⁻³ mol.', 'C(Fe²⁺) = 1,0 × 10⁻³ / 20,0 × 10⁻³ = 0,050 mol/L.'],
    ['Écrire l’équation ajustée avant tout calcul.', 'Convertir les volumes en litres.', 'Utiliser les coefficients au bon endroit (au dénominateur).'],
    ['Oublier les coefficients stœchiométriques.', 'Confondre réactif limitant et réactif le moins lourd.', 'Mettre les électrons du mauvais côté d’une demi-équation.'],
    'Plumo a voulu titrer son goûter. Il a trouvé l’équivalence : un gâteau pour cinq copains. ⚗️');

  f('pc1-structure', 'De la structure des entités aux propriétés',
    ['Schéma de Lewis : doublets liants et non liants ; règle de l’octet (duet pour H).', 'Géométrie : tétraédrique (CH₄), pyramidale (NH₃), coudée (H₂O), linéaire (CO₂).', 'Liaison polarisée si les électronégativités diffèrent ; molécule polaire si les charges partielles ne se compensent pas.', 'Solubilité : « qui se ressemble s’assemble » ; extraction par un solvant non miscible où l’espèce est plus soluble.'],
    'Pourquoi l’eau dissout-elle le sel mais pas l’huile ?',
    ['L’eau est polaire (molécule coudée, O très électronégatif).', 'Le sel est formé d’ions : l’eau polaire les entoure et les sépare (solvatation).', 'L’huile est apolaire : elle ne crée pas d’interactions favorables avec l’eau.'],
    ['Dessiner le schéma de Lewis, puis compter les doublets autour de l’atome central.', 'En déduire la géométrie, puis la polarité.', 'Relier polarité et solubilité.'],
    ['Croire qu’une molécule aux liaisons polarisées est toujours polaire (CO₂ ne l’est pas).', 'Oublier les doublets non liants dans la géométrie.', 'Confondre densité et polarité dans une ampoule à décanter.'],
    'Plumo a voulu mélanger de l’huile et de l’eau en criant très fort. Elles se sont séparées quand même. 🫒');

  f('pc1-organique', 'Chimie organique, synthèse et combustions',
    ['Groupes caractéristiques : alcool –OH, aldéhyde et cétone C=O, acide carboxylique –COOH, ester –COO–, amine, amide.', 'Nomenclature : préfixe du nombre de carbones (méth-, éth-, prop-, but-…), terminaison de la famille.', 'Synthèse : transformation, isolement, purification, identification ; rendement = n obtenu / n max.', 'Combustion complète d’un alcane : CO₂ + H₂O ; pouvoir calorifique en J/kg.'],
    'On obtient 8,8 g d’un ester (M = 88 g/mol) alors que 0,15 mol étaient attendues. Rendement ?',
    ['n obtenu = 8,8 / 88 = 0,10 mol.', 'Rendement = 0,10 / 0,15 ≈ 0,67.', 'Le rendement est d’environ 67 %.'],
    ['Repérer le groupe caractéristique avant de nommer.', 'Identifier le réactif limitant pour la quantité maximale.', 'Justifier chaque étape d’un protocole (rôle du chauffage, du lavage…).'],
    ['Confondre aldéhyde et cétone.', 'Calculer un rendement avec des masses de réactifs.', 'Oublier que la combustion incomplète produit du CO toxique.'],
    'Plumo a voulu reconnaître un ester à son odeur de banane. Il a fini par manger la banane. 🍌');

  f('pc1-champs', 'Interactions, champs et fluides au repos',
    ['Loi de Coulomb : F = k |q₁q₂| / d². Gravitation : F = G m₁m₂ / d².', 'Champs : F⃗ = q E⃗ et P⃗ = m g⃗ ; condensateur plan : E = U / d.', 'Pression : P = F / S (Pa) ; gaz : P × V = constante à température constante (Mariotte).', 'Statique des fluides : P(B) − P(A) = ρ g (zA − zB).'],
    'Quelle est la pression à 20 m sous l’eau (ρ = 1 000 kg/m³, g = 9,8 N/kg, P en surface 1,0 × 10⁵ Pa) ?',
    ['Écart de pression : ρ g h = 1 000 × 9,8 × 20 ≈ 2,0 × 10⁵ Pa.', 'P = 1,0 × 10⁵ + 2,0 × 10⁵.', 'P ≈ 3,0 × 10⁵ Pa, soit environ 3 bars.'],
    ['Faire un schéma avec les forces et leurs directions.', 'Vérifier les unités (m, kg, C, Pa).', 'Repérer les lois en 1/d².'],
    ['Oublier le carré de la distance.', 'Confondre poids (N) et masse (kg).', 'Oublier la pression atmosphérique de surface.'],
    'Plumo a plongé avec un ballon de baudruche. À dix mètres, le ballon avait beaucoup moins d’ambition. 🎈');

  f('pc1-energie', 'Énergie mécanique et électrique',
    ['Ec = ½ m v² ; Epp = m g z ; Em = Ec + Epp.', 'Théorème de l’énergie cinétique : ΔEc = Σ W(F) ; W = F × AB × cos α.', 'Sans frottements, Em se conserve ; avec frottements, elle diminue.', 'Électricité : P = U × I ; effet Joule P = R I² ; E = P Δt ; rendement η = utile / reçue.'],
    'Une bille de 50 g est lâchée de 1,8 m sans frottements. Vitesse au sol (g = 10 N/kg) ?',
    ['Conservation : m g h = ½ m v².', 'v = √(2 g h) = √(2 × 10 × 1,8) = √36.', 'v = 6,0 m/s (la masse ne compte pas).'],
    ['Choisir le système et l’origine des altitudes.', 'Lister les forces et dire si elles travaillent.', 'Écrire le bilan avant de remplacer par les valeurs.'],
    ['Oublier le carré de la vitesse.', 'Compter le travail d’une force perpendiculaire au mouvement.', 'Mélanger kWh et joules.'],
    'Plumo a voulu monter la colline en énergie cinétique pure. Il a découvert l’énergie potentielle à mi-pente. ⛰️');

  f('pc1-ondes', 'Ondes, lentilles, couleurs et photon',
    ['Onde mécanique : propagation d’une perturbation sans transport de matière ; v = d / Δt.', 'Onde périodique : T, f = 1/T, λ = v × T.', 'Lentille convergente : 1/OA′ − 1/OA = 1/f′ ; γ = OA′ / OA.', 'Photon : E = h ν = h c / λ ; niveaux d’énergie quantifiés dans l’atome.'],
    'Un objet est à 30 cm devant une lentille de focale 10 cm. Où est l’image ?',
    ['OA = −30 cm, f′ = 10 cm.', '1/OA′ = 1/f′ + 1/OA = 1/10 − 1/30 = 2/30.', 'OA′ = 15 cm, et γ = 15 / (−30) = −0,5 : image réelle, renversée, deux fois plus petite.'],
    ['Respecter les signes des mesures algébriques.', 'Faire un schéma à l’échelle avec trois rayons.', 'Convertir les nm en m pour E = h c / λ.'],
    ['Confondre période et longueur d’onde.', 'Oublier le signe de OA.', 'Penser que le rouge a des photons plus énergétiques que le violet.'],
    'Plumo a voulu regarder la Lune avec une loupe. Il a surtout vu son pouce, très net. 🔍');

  f('pct-acide-base', 'Acides, bases et pH',
    ['Acide de Brønsted : donneur de H⁺ ; base : accepteur ; couple AH/A⁻.', 'pH = −log[H₃O⁺] ; Ke = 10⁻¹⁴ à 25 °C.', 'Acide fort : réaction totale avec l’eau ; acide faible : réaction limitée, caractérisée par Ka et pKa.', 'pH = pKa + log([A⁻]/[AH]) ; AH prédomine si pH < pKa.'],
    'On mélange autant d’acide éthanoïque que d’ions éthanoate (pKa = 4,8), puis on ajoute un peu d’acide. Que se passe-t-il ?',
    ['Au départ, [A⁻] = [AH] donc pH = pKa = 4,8.', 'L’acide ajouté réagit avec A⁻ : le rapport [A⁻]/[AH] varie peu.', 'Le pH reste proche de 4,8 : c’est une solution tampon.'],
    ['Distinguer force (Ka) et concentration.', 'Tracer le diagramme de prédominance.', 'Utiliser les logarithmes sans oublier le signe moins.'],
    ['Croire qu’un acide concentré est forcément fort.', 'Inverser les zones du diagramme de prédominance.', 'Oublier que pH = 7 n’est neutre qu’à 25 °C.'],
    'Plumo a voulu calmer un acide avec une berceuse. Il aurait fallu une base, ou au moins un tampon. 🧪');

  f('pct-dosages', 'Déterminer une composition',
    ['Spectrophotométrie : A = k × C (Beer-Lambert), mesure à λmax, droite d’étalonnage.', 'Conductimétrie : σ = Σ λᵢ [Xᵢ] (Kohlrausch).', 'Titrage pH-métrique : saut de pH ; titrage conductimétrique : changement de pente.', 'Spectroscopie IR : bande large O–H vers 3 300 cm⁻¹, C=O vers 1 700 cm⁻¹.'],
    'Une droite d’étalonnage donne A = 250 × C (C en mol/L). Une solution a A = 0,50. Concentration ?',
    ['C = A / 250.', 'C = 0,50 / 250 = 2,0 × 10⁻³ mol/L.', 'Vérifier que A est dans la zone de la droite d’étalonnage.'],
    ['Choisir la méthode adaptée (espèce colorée ou non, ions ou non).', 'Lire l’équivalence avec une méthode graphique justifiée.', 'Exprimer le résultat avec son incertitude.'],
    ['Appliquer Beer-Lambert à une solution trop concentrée.', 'Oublier le « blanc ».', 'Confondre étalonnage et titrage.'],
    'Plumo a voulu doser la confiture au spectrophotomètre. La cuve a refusé de rendre la tartine. 🍓');

  f('pct-cinetique', 'Évolution temporelle d’un système',
    ['Vitesse volumique de disparition : v = −d[A]/dt (opposé de la pente de la tangente).', 'Facteurs cinétiques : température, concentrations, catalyseur.', 'Ordre 1 : v = k[A], [A] = [A]₀ e^(−kt), t½ = ln 2 / k indépendant de [A]₀.', 'Décroissance radioactive : N(t) = N₀ e^(−λt), demi-vie t½ = ln 2 / λ.'],
    'Un isotope a une demi-vie de 8 jours. Quelle fraction reste-t-il après 24 jours ?',
    ['24 jours = 3 demi-vies.', 'Fraction restante : (1/2)³.', 'Il reste 1/8, soit 12,5 % des noyaux.'],
    ['Lire graphiquement t½ (moitié de l’avancement final).', 'Tracer ln[A] en fonction de t pour vérifier l’ordre 1 (droite).', 'Expliquer un mécanisme avec des flèches courbes.'],
    ['Croire qu’un catalyseur change l’état final.', 'Confondre t½ et la moitié de la durée totale.', 'Oublier le signe moins dans la vitesse de disparition.'],
    'Plumo a mis ses devoirs au frigo pour qu’ils s’abîment moins vite. La cinétique était juste, l’idée beaucoup moins. 🧊');

  f('pct-equilibres', 'Prévoir l’état final : équilibres, piles, électrolyse',
    ['Quotient de réaction Qr ; à l’équilibre Qr = K (qui ne dépend que de la température).', 'Qr < K : évolution dans le sens direct ; Qr > K : sens inverse.', 'Pile : oxydation à l’anode (−), réduction à la cathode (+) ; Q = I Δt = n(e⁻) × F.', 'Électrolyse : transformation forcée par un générateur.'],
    'Une pile débite 0,20 A pendant 2,0 h. Quelle quantité d’électrons a circulé ? (F = 96 500 C/mol)',
    ['Q = I × Δt = 0,20 × 7 200 = 1 440 C.', 'n(e⁻) = Q / F = 1 440 / 96 500.', 'n(e⁻) ≈ 1,5 × 10⁻² mol.'],
    ['Calculer Qr à l’état initial et le comparer à K.', 'Écrire les demi-équations aux électrodes.', 'Relier quantité d’électricité et quantité de matière.'],
    ['Croire qu’à l’équilibre plus rien ne se passe à l’échelle microscopique.', 'Inverser anode et cathode.', 'Oublier de convertir les heures en secondes.'],
    'Plumo a voulu recharger une pile ordinaire en la posant au soleil. Elle a juste pris un coup de chaud. 🔋');

  f('pct-synthese', 'Stratégies de synthèse organique',
    ['Réactions : substitution, addition, élimination ; sites donneurs et accepteurs de doublets.', 'Estérification lente et non totale ; on améliore le rendement avec un réactif en excès ou en éliminant l’eau.', 'Groupe protecteur : bloquer un groupe, faire réagir l’autre, déprotéger.', 'Rendement global = produit des rendements ; chimie verte : économie d’atomes, solvants sûrs.'],
    'Une synthèse a trois étapes de rendements 80 %, 75 % et 90 %. Rendement global ?',
    ['Multiplier les rendements : 0,80 × 0,75 × 0,90.', '= 0,54.', 'Le rendement global est de 54 %.'],
    ['Identifier la catégorie de chaque réaction.', 'Justifier le choix du protocole (chauffage, catalyseur, excès).', 'Discuter coût, sécurité et environnement.'],
    ['Additionner les rendements.', 'Croire qu’un catalyseur augmente le rendement final.', 'Confondre hydrolyse et saponification.'],
    'Plumo a protégé son groupe hydroxyle avec un parapluie. Le correcteur a demandé un vrai groupe protecteur. ☂️');

  f('pct-mecanique', 'Mouvements et lois de Newton',
    ['Vitesse et accélération : v⃗ = dOM⃗/dt, a⃗ = dv⃗/dt ; mouvement circulaire uniforme : a = v²/R vers le centre.', 'Deuxième loi de Newton : ΣF⃗ = m a⃗ dans un référentiel galiléen.', 'Champ uniforme (pesanteur ou électrique) : trajectoire parabolique ; Kepler : T²/a³ constant.', 'Fluides : poussée d’Archimède, débit Dv = S v, relation de Bernoulli.'],
    'Une balle est lancée horizontalement à 5,0 m/s depuis 1,25 m de haut. À quelle distance touche-t-elle le sol (g = 10 m/s²) ?',
    ['Verticalement : h = ½ g t² donc t = √(2 × 1,25 / 10) = 0,50 s.', 'Horizontalement : x = v₀ × t = 5,0 × 0,50.', 'Elle touche le sol à 2,5 m.'],
    ['Définir système, référentiel et repère.', 'Projeter la deuxième loi de Newton sur les axes.', 'Intégrer pour obtenir vitesse puis position.'],
    ['Oublier que la vitesse horizontale reste constante.', 'Mettre l’accélération vers l’extérieur dans un virage.', 'Confondre période et demi-grand axe dans Kepler.'],
    'Plumo a voulu rester en orbite en sautant très fort. Il lui manquait environ 7,9 km/s. 🛰️');

  f('pct-thermo', 'Thermodynamique et transferts thermiques',
    ['Gaz parfait : P V = n R T (T en kelvins).', 'Premier principe : ΔU = W + Q ; pour un solide ou un liquide, ΔU = m c ΔT.', 'Transferts : conduction, convection, rayonnement ; flux Φ = ΔT / Rth.', 'Loi de Newton : refroidissement exponentiel ; bilan radiatif et effet de serre.'],
    'Énergie pour chauffer 2,0 L d’eau de 15 °C à 65 °C (c = 4 180 J·kg⁻¹·K⁻¹) ?',
    ['Masse : 2,0 kg ; ΔT = 50 K.', 'Q = m c ΔT = 2,0 × 4 180 × 50.', 'Q ≈ 4,2 × 10⁵ J.'],
    ['Préciser le système et les échanges (W et Q, signes).', 'Convertir les températures en kelvins pour P V = n R T.', 'Résoudre l’équation différentielle du refroidissement.'],
    ['Confondre chaleur et température.', 'Utiliser des °C dans la loi des gaz parfaits.', 'Oublier que le rayonnement traverse le vide.'],
    'Plumo a voulu refroidir son chocolat en le regardant intensément. Seul le transfert thermique a fonctionné. ☕');

  f('pct-ondes', 'Ondes et signaux en terminale',
    ['Niveau sonore L = 10 log(I/I₀) ; ×10 en intensité = +10 dB.', 'Diffraction θ ≈ λ/a ; interférences d’Young : i = λ D / b.', 'Effet Doppler : fréquence perçue plus haute à l’approche ; lunette afocale : G = f′₁ / f′₂.', 'Effet photoélectrique (photon) ; circuit RC : τ = R C, charge exponentielle.'],
    'Un condensateur de 100 µF se charge à travers 10 kΩ. Constante de temps ?',
    ['τ = R × C = 10 × 10³ × 100 × 10⁻⁶.', 'τ = 1,0 s.', 'Il est chargé à environ 99 % au bout de 5τ, soit 5 s.'],
    ['Identifier le phénomène (diffraction, interférences, Doppler).', 'Utiliser les puissances de dix avec soin.', 'Exploiter une courbe pour lire τ (63 %).'],
    ['Croire que les décibels s’additionnent comme les intensités.', 'Inverser f′₁ et f′₂ dans le grossissement.', 'Penser qu’une lumière très intense suffit à l’effet photoélectrique.'],
    'Plumo a crié deux fois plus fort pour gagner 20 dB. Il n’en a gagné que 3, et il est enroué. 📢');

  f('pc-methode', 'Méthode : incertitudes, rédaction et ECE',
    ['Un résultat s’écrit avec une unité, des chiffres significatifs adaptés et une incertitude.', 'Incertitude de type A : statistique (σ/√n) ; type B : instrument.', 'Comparaison à une référence : z-score = |x − xref| / u(x), compatible si inférieur à 2.', 'ECE : protocole précis, appels au professeur, analyse critique des mesures.'],
    'Dix mesures d’une période donnent une moyenne de 1,42 s et un écart-type de 0,03 s. Incertitude-type ?',
    ['u = σ / √n = 0,03 / √10.', 'u ≈ 0,0095 s, arrondi à 0,01 s.', 'Résultat : T = 1,42 s avec u(T) = 0,01 s.'],
    ['Formule littérale, puis application numérique, puis unité.', 'Vérifier l’homogénéité et l’ordre de grandeur.', 'Conclure en répondant à la question posée.'],
    ['Recopier tous les chiffres de la calculatrice.', 'Cacher un résultat aberrant au lieu de l’analyser.', 'Oublier les appels obligatoires pendant l’ECE.'],
    'Plumo a annoncé une mesure avec douze chiffres après la virgule. Sa règle n’avait que des millimètres. 📏');

  f('pc-bac', 'Le bac de physique-chimie 2027',
    ['Écrit : 3 h 30, sur 20, trois exercices indépendants, dont 2 points de maîtrise de la langue.', 'Partie pratique (ECE) : 1 h, sur 20, du 1er au 4 juin 2027.', 'Note finale = 0,8 × écrit + 0,2 × pratique ; coefficient 16.', 'Oral de contrôle : 20 min de préparation, 20 min d’épreuve, deux questions de deux domaines.'],
    'Un élève a 11 à l’écrit et 16 à la pratique. Quelle est sa note de spécialité ?',
    ['0,8 × 11 = 8,8.', '0,2 × 16 = 3,2.', 'Note finale : 8,8 + 3,2 = 12/20.'],
    ['Lire tout le sujet et répartir le temps (environ 1 h 10 par exercice).', 'Soigner la rédaction : elle rapporte 2 points.', 'S’entraîner sur des sujets officiels en temps limité.'],
    ['Laisser une question vide au lieu d’écrire une démarche.', 'Oublier les unités et les conversions.', 'Négliger la partie pratique, qui compte pour un cinquième.'],
    'Plumo a révisé la veille au soir avec une lampe frontale. Il a surtout appris que la lumière se propage en ligne droite. 🔦');
})();
