// Ami des mots — v10.94 : fiches de cours des GRANDES ÉCOLES, une par chapitre (établissements, niveau concours, méthode, orientation).
// Faits vérifiés en décembre 2026 sur les sites officiels (notice du concours 2026 de l'X, communiqués de Shanghai 2026,
// Université Paris Cité, ministère de l'Enseignement supérieur). Les informations à jour restent celles des écoles.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('grandes-ecoles/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('ge-x', 'L’École polytechnique (l’X)',
    ['À Palaiseau depuis 1976, sous la tutelle du ministère des Armées ; membre de l’Institut Polytechnique de Paris (6 écoles depuis juillet 2024).', 'Cycle ingénieur en 4 ans : concours après une prépa (MP, MPI, PC, PSI, BCPST, PT, TSI) ou voie universitaire (FUF, FUI).', 'Écrits de 4 h (banque X-ENS en MP et MPI, X-ESPCI-ENS en PC), puis oraux : maths, physique, ADS, français, langue, et sport (100 m, 1 000 m, 50 m nage libre).', 'Concours 2025 : 431 places pour les candidats français, 140 pour les internationaux.', 'Bachelor of Science : 3 ans après le bac, en anglais, grade de licence.'],
    'Une candidate en MP-informatique veut savoir sur quoi elle sera jugée à l’écrit.',
    ['Écrits d’admissibilité (coefficient total 39) : maths A (8), maths B (7), physique, informatique A, français (6), langue (6).', 'Si elle est admissible : oraux de maths (2 × 16), physique (20), chimie (9), ADS (15), français (8), langue (8).', 'Plus le sport (coefficient 5) : course et natation.', 'Elle vérifie tout cela dans la notice de l’année, publiée par l’école.'],
    ['Lire la notice de l’année : elle seule fait foi pour les dates et les coefficients.', 'S’entraîner sur les annales et lire les rapports du jury.', 'Ne pas négliger le français et la langue : leurs coefficients comptent.'],
    ['Croire que l’X ne recrute qu’en MP.', 'Confondre le Bachelor (post-bac) et le cycle ingénieur (après une prépa ou une licence).', 'Oublier les épreuves sportives.'],
    'Plumo s’est inscrit à l’X en filière « Hibou » : la notice 2026 n’a que sept filières de prépa, et aucune n’accepte les plumes. 🦉');

  f('ge-saclay', 'L’Université Paris-Saclay',
    ['Créée en 2020, 13e mondiale au classement de Shanghai 2025 et 2026 : 1re en France et en Europe continentale.', 'Quatre grandes écoles : CentraleSupélec, AgroParisTech, ENS Paris-Saclay, Institut d’Optique Graduate School.', 'Une école d’ingénieurs universitaire (Polytech Paris-Saclay), trois IUT (Cachan, Orsay, Sceaux), deux universités membres associées (UVSQ, Évry).', 'Partenaires de recherche : CNRS, CEA, INRAE, Inria, Inserm, ONERA, et l’IHES.', 'Prix Nobel 2025 : Philippe Aghion (économie) et Michel Devoret (physique) ; médaille Fields 2026 : Hong Wang.'],
    'Un lycéen passionné de physique veut entrer à l’Université Paris-Saclay après le bac.',
    ['Il regarde sur Parcoursup les licences, doubles licences et cycles préparatoires de l’université.', 'Il compare les attendus et le rythme de chaque formation.', 'Il note les dates des journées portes ouvertes (souvent de janvier à mars).', 'Plus tard, il pourra viser un master de l’université ou une de ses écoles.'],
    ['Distinguer l’université (le regroupement) et ses écoles (qui ont leurs propres concours).', 'Vérifier chaque formation sur Parcoursup et sur le site de l’université.', 'Utiliser les journées portes ouvertes pour parler à des étudiants.'],
    ['Croire que l’X fait partie de l’Université Paris-Saclay : elle fait partie de l’Institut Polytechnique de Paris.', 'Confondre les 10 composantes universitaires et les 4 grandes écoles.', 'Penser qu’on entre en licence par concours.'],
    'Plumo a cherché le campus de Paris-Saclay dans Paris intra-muros. Il a fini au plateau… de fromages. 🧀');

  f('ge-paris-cite', 'L’Université Paris Cité',
    ['Créée par le décret du 20 mars 2019 (fusion de Paris Descartes, Paris Diderot et intégration de l’IPGP), en fonctionnement depuis le 1er janvier 2020.', 'Nom officiel « Université Paris Cité » depuis le décret du 4 mars 2022 (avant : « Université de Paris »).', 'Trois facultés : Santé, Sciences, Sociétés et Humanités, plus l’IPGP ; l’Institut Pasteur est partenaire.', '57e au classement de Shanghai 2026 (60e en 2025), 4e université française.', 'Santé : PASS et L.AS jusqu’en 2026 ; licence portail santé, voie unique, à partir de la rentrée 2027.'],
    'Une élève de terminale vise la médecine pour la rentrée 2027.',
    ['Elle demandera sur Parcoursup la licence portail santé (vœu principal, avec un sous-vœu disciplinaire).', 'Elle devra valider le bloc santé et le bloc disciplinaire, chacun avec au moins 10/20.', 'Elle pourra candidater aux filières MMOPK deux fois : en fin de 1re et en fin de 2e année.', 'Sinon, elle poursuit dans la discipline de sa licence.'],
    ['Suivre les annonces officielles : la réforme entre en vigueur à la rentrée 2027.', 'Choisir une discipline de licence qui plaît vraiment : c’est aussi un plan B.', 'Se renseigner auprès de la Faculté de Santé de l’université.'],
    ['Croire que la PACES revient : elle a été supprimée en 2020.', 'Penser que l’accès devient libre : la sélection reste.', 'Confondre l’université (UFR, facultés) et l’Institut Pasteur (partenaire).'],
    'Plumo voulait s’inscrire en « MMOPK » pour faire de la Musique, des Maths et de l’Origami. Le jury a trouvé ça très… pliant. 🪁');

  f('ge-maths', 'Maths niveau concours',
    ['Théorème du rang : dim E = dim Ker f + rg f.', 'Diagonalisable si un polynôme annulateur est scindé à racines simples ; symétrique réelle ⇒ diagonalisable en base orthonormée.', 'Séries : ∑ 1/n^α converge si α > 1 ; ∑ qⁿ converge si |q| < 1, de somme 1/(1 − q).', 'Analyse : accroissements finis, développements limités, intégrale de Gauss √π/2 sur [0, +∞[.', 'Probabilités : loi binomiale, E = np, V = np(1 − p).'],
    'Montrer qu’une matrice A vérifiant A² = A (projecteur) est diagonalisable.',
    ['Le polynôme X² − X = X(X − 1) annule A.', 'Il est scindé à racines simples (0 et 1).', 'Donc A est diagonalisable, et ses valeurs propres sont dans {0, 1}.', 'Conclusion : A est semblable à une matrice diagonale de 0 et de 1, et rg A = tr A.'],
    ['Chercher un polynôme annulateur avant de calculer le polynôme caractéristique.', 'Vérifier les hypothèses d’un théorème avant de l’appliquer.', 'Rédiger chaque étape : à l’oral comme à l’écrit, la justification compte.'],
    ['Oublier que la série harmonique (α = 1) diverge.', 'Appliquer les accroissements finis à une fonction non dérivable.', 'Confondre trace (somme des valeurs propres) et déterminant (produit).'],
    'Plumo a voulu diagonaliser son emploi du temps. Polynôme annulateur trouvé : la sieste. 😴');

  f('ge-physique', 'Physique niveau concours',
    ['Ondes : équation de d’Alembert, solutions f(x − ct) + g(x + ct).', 'Maxwell : div E = ρ/ε₀ ; div B = 0 ; rot E = −∂B/∂t ; rot B = μ₀ j + μ₀ε₀ ∂E/∂t ; c = 1/√(μ₀ε₀).', 'Thermodynamique : PV = nRT ; entropie créée ≥ 0 ; rendement de Carnot 1 − Tf/Tc.', 'Mécanique : T = 2π√(m/k), pendule T = 2π√(L/g), force centrale ⇒ moment cinétique conservé, Coriolis −2mΩ ∧ v.', 'Quantique : λ = h/p, Δx·Δp ≥ ħ/2, effet photoélectrique hν − W.'],
    'Retrouver la vitesse de la lumière à partir des équations de Maxwell dans le vide.',
    ['Dans le vide : ρ = 0 et j = 0.', 'On prend le rotationnel de Maxwell-Faraday : rot(rot E) = −∂(rot B)/∂t.', 'Avec rot(rot E) = grad(div E) − ΔE, div E = 0 et Maxwell-Ampère, on obtient ΔE = μ₀ε₀ ∂²E/∂t².', 'C’est une équation de d’Alembert de célérité c = 1/√(μ₀ε₀) ≈ 3,0 × 10⁸ m/s.'],
    ['Vérifier l’homogénéité de chaque formule (analyse dimensionnelle).', 'Faire un schéma avant de calculer.', 'Commenter les ordres de grandeur du résultat.'],
    ['Oublier le signe moins de Maxwell-Faraday (loi de Lenz).', 'Exprimer les températures en degrés Celsius dans le rendement de Carnot.', 'Inverser la fraction dans les périodes d’oscillation.'],
    'Plumo a voulu mesurer c avec un chronomètre de cuisine. Résultat : la lumière était déjà arrivée avant qu’il appuie. 💡');

  f('ge-info', 'Informatique niveau concours',
    ['Complexités : tri fusion O(n log n), tri rapide O(n²) au pire, dichotomie O(log n), tas : extraction O(log n).', 'Graphes : largeur (file), profondeur (pile), Dijkstra (poids ≥ 0), Kruskal (arbre couvrant minimal), Floyd-Warshall O(n³).', 'Preuves : invariant (correction) et variant (terminaison).', 'Programmation dynamique : mémoriser les sous-problèmes qui se recoupent.', 'SQL : SELECT, WHERE, JOIN, GROUP BY, HAVING ; clé primaire et clé étrangère.'],
    'Prouver que la recherche dichotomique se termine.',
    ['Variant : la longueur de l’intervalle de recherche, un entier positif.', 'À chaque tour, l’intervalle est au moins divisé par deux, donc il décroît strictement.', 'Un entier positif ne peut pas décroître indéfiniment : la boucle se termine, en O(log n) tours.', 'La correction se prouve à part, avec un invariant : si la valeur est présente, elle est dans l’intervalle.'],
    ['Annoncer la complexité de chaque algorithme et la justifier.', 'Tester son programme sur un petit exemple à la main.', 'Choisir la structure de données adaptée (file, pile, tas, dictionnaire).'],
    ['Utiliser Dijkstra avec des poids négatifs.', 'Confondre WHERE (avant le regroupement) et HAVING (après).', 'Oublier le cas de base d’une fonction récursive.'],
    'Plumo a trié ses plumes avec un tri à bulles. Trois jours plus tard, il en était encore à la plume numéro 12. 🫧');

  f('ge-oraux', 'Réussir les écrits et les oraux',
    ['Khôlles (colles) : interrogations orales régulières en prépa, au tableau, en petit groupe.', '3/2 : deuxième année pour la première fois ; 5/2 : on refait la deuxième année.', 'À l’X : ADS (2 h de préparation, 15 min d’exposé, 25 min d’entretien), français (45 min de préparation, 30 min d’oral), langue (30 min, 20 min).', 'TIPE : travail d’initiative personnelle présenté à plusieurs concours (pas à l’X).', 'Annales et rapports du jury : les meilleurs outils de préparation.'],
    'Préparer un oral de maths de 50 minutes.',
    ['Lire l’énoncé deux fois et écrire au tableau ce que l’on cherche.', 'Expliquer à voix haute la méthode, même si elle échoue.', 'Écouter les indications de l’examinateur et rebondir.', 'Conclure en résumant le résultat et la méthode.'],
    ['À l’écrit : tout lire, commencer par ce qu’on sait faire, admettre un résultat si besoin.', 'À l’oral : parler, justifier, dialoguer.', 'Toute l’année : refaire les exercices sans regarder le corrigé.'],
    ['Lire le corrigé sans avoir cherché.', 'Se taire quand on bloque.', 'Négliger le sommeil avant les épreuves.'],
    'À sa première khôlle, Plumo a répondu « hou hou » à toutes les questions. L’examinateur a noté : « bonne voix, à approfondir ». 🦉');

  f('ge-orientation', 'S’orienter vers une grande école',
    ['Après le bac : Parcoursup pour les prépas (MPSI, MP2I, PCSI, PTSI, BCPST, TSI…), les licences, les CUPGE, les prépas intégrées et les Bachelors.', 'L’X recrute aussi par la voie universitaire (FUF) et propose un Bachelor post-bac.', 'Santé : licence portail santé à partir de la rentrée 2027 (fin du PASS et de la L.AS).', 'Le diplôme d’ingénieur confère le grade de master ; il est habilité par la CTI.', 'Seules la notice de l’année et les sites officiels font foi.'],
    'Un élève de terminale aime les maths et l’informatique, et hésite entre prépa et université.',
    ['Il compare MP2I ou MPSI (prépa) et une double licence maths-informatique (université).', 'Il interroge des étudiants des deux voies aux journées portes ouvertes.', 'Il regarde les attendus de chaque formation sur Parcoursup.', 'Il formule plusieurs vœux sur Parcoursup pour garder des portes ouvertes.'],
    ['Partir de ses goûts et de ses points forts, pas du prestige seul.', 'Vérifier les attendus de chaque formation.', 'Garder des vœux variés.'],
    ['Croire qu’une seule voie mène aux grandes écoles.', 'Se fier à un forum plutôt qu’à la notice officielle.', 'Attendre le dernier jour pour formuler ses vœux.'],
    'Plumo a mis un seul vœu sur Parcoursup : « Nid douillet, option grasse matinée ». Formation introuvable, mais très demandée. 🪺');
  // v10.96 : versions anglaises (interface en anglais). Les noms officiels d'établissements restent en français.
  const t = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.traduire && C.traduire('en', 'grandes-ecoles/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  t('ge-x', 'The École polytechnique (the X)',
    ['In Palaiseau since 1976, under the Ministry of the Armed Forces; a member of the Institut Polytechnique de Paris (6 schools since July 2024).', 'A 4-year engineering programme: entrance exam after a prépa (MP, MPI, PC, PSI, BCPST, PT, TSI) or the university route (FUF, FUI).', '4-hour written papers (X-ENS bank in MP and MPI, X-ESPCI-ENS in PC), then orals: maths, physics, ADS, French, language, and sport (100 m, 1,000 m, 50 m freestyle).', '2025 exam: 431 places for French candidates, 140 for international ones.', 'Bachelor of Science: 3 years after the baccalauréat, in English, licence degree level.'],
    'A candidate in MP-computer science wants to know what she will be assessed on in the written papers.',
    ['Admissibility papers (total weighting 39): maths A (8), maths B (7), physics, computer science A, French (6), language (6).', 'If she is admissible: orals in maths (2 × 16), physics (20), chemistry (9), ADS (15), French (8), language (8).', 'Plus sport (weighting 5): running and swimming.', 'She checks all of this in the year’s notice, published by the school.'],
    ['Read the notice for the year: only it is authoritative for dates and weightings.', 'Practise on past papers and read the examiners’ reports.', 'Do not neglect French and the language: their weightings count.'],
    ['Believing that the X only recruits in MP.', 'Mixing up the Bachelor (after the baccalauréat) and the engineering programme (after a prépa or a licence).', 'Forgetting the sports events.'],
    'Plumo applied to the X in the “Owl” track: the 2026 notice only has seven prépa tracks, and none of them accepts feathers. 🦉');
  t('ge-saclay', 'Université Paris-Saclay',
    ['Created in 2020, 13th in the world in the 2025 and 2026 Shanghai rankings: 1st in France and in continental Europe.', 'Four grandes écoles: CentraleSupélec, AgroParisTech, ENS Paris-Saclay, Institut d’Optique Graduate School.', 'A university engineering school (Polytech Paris-Saclay), three IUTs (Cachan, Orsay, Sceaux), two associate member universities (UVSQ, Évry).', 'Research partners: CNRS, CEA, INRAE, Inria, Inserm, ONERA, and the IHES.', '2025 Nobel Prizes: Philippe Aghion (economics) and Michel Devoret (physics); 2026 Fields Medal: Hong Wang.'],
    'A sixth-form pupil who loves physics wants to enter Université Paris-Saclay after the baccalauréat.',
    ['He looks up the university’s licences, double licences and preparatory cycles on Parcoursup.', 'He compares the expectations and the pace of each programme.', 'He notes the dates of the open days (often from January to March).', 'Later, he can aim for one of the university’s master’s degrees or one of its schools.'],
    ['Distinguish the university (the grouping) from its schools (which have their own entrance exams).', 'Check each programme on Parcoursup and on the university’s website.', 'Use open days to talk to students.'],
    ['Believing that the X belongs to Université Paris-Saclay: it belongs to the Institut Polytechnique de Paris.', 'Mixing up the 10 university components and the 4 grandes écoles.', 'Thinking that you enter a licence by competitive exam.'],
    'Plumo looked for the Paris-Saclay campus inside Paris itself. He ended up on a plateau… a cheese plateau. 🧀');
  t('ge-paris-cite', 'Université Paris Cité',
    ['Created by the decree of 20 March 2019 (merger of Paris Descartes and Paris Diderot, with the IPGP), operating since 1 January 2020.', 'Official name “Université Paris Cité” since the decree of 4 March 2022 (formerly “Université de Paris”).', 'Three faculties: Health, Sciences, Societies and Humanities, plus the IPGP; the Institut Pasteur is a partner.', '57th in the 2026 Shanghai ranking (60th in 2025), 4th French university.', 'Health: PASS and L.AS until 2026; the licence portail santé, a single route, from autumn 2027.'],
    'A final-year pupil is aiming for medicine for autumn 2027.',
    ['She will apply on Parcoursup for the licence portail santé (main choice, with a subject sub-choice).', 'She will have to pass the health block and the subject block, each with at least 10/20.', 'She will be able to apply to the MMOPK tracks twice: at the end of the 1st and of the 2nd year.', 'Otherwise, she continues in the subject of her licence.'],
    ['Follow the official announcements: the reform takes effect in autumn 2027.', 'Choose a licence subject you really enjoy: it is also a plan B.', 'Ask the university’s Faculty of Health for information.'],
    ['Believing that PACES is coming back: it was abolished in 2020.', 'Thinking that access becomes open: selection remains.', 'Mixing up the university (UFRs, faculties) and the Institut Pasteur (a partner).'],
    'Plumo wanted to enrol in “MMOPK” to study Music, Maths and Origami. The jury found it very… foldable. 🪁');
  t('ge-maths', 'Competitive-exam maths',
    ['Rank–nullity theorem: dim E = dim Ker f + rk f.', 'Diagonalisable if an annihilating polynomial splits with simple roots; real symmetric ⇒ diagonalisable in an orthonormal basis.', 'Series: ∑ 1/n^α converges if α > 1; ∑ qⁿ converges if |q| < 1, with sum 1/(1 − q).', 'Analysis: mean value theorem, Taylor expansions, Gaussian integral √π/2 over [0, +∞[.', 'Probability: binomial distribution, E = np, V = np(1 − p).'],
    'Show that a matrix A with A² = A (a projection) is diagonalisable.',
    ['The polynomial X² − X = X(X − 1) annihilates A.', 'It splits with simple roots (0 and 1).', 'So A is diagonalisable, and its eigenvalues are in {0, 1}.', 'Conclusion: A is similar to a diagonal matrix of 0s and 1s, and rk A = tr A.'],
    ['Look for an annihilating polynomial before computing the characteristic polynomial.', 'Check a theorem’s hypotheses before applying it.', 'Write every step: in orals as in written papers, the justification counts.'],
    ['Forgetting that the harmonic series (α = 1) diverges.', 'Applying the mean value theorem to a non-differentiable function.', 'Mixing up trace (sum of the eigenvalues) and determinant (product).'],
    'Plumo tried to diagonalise his timetable. Annihilating polynomial found: the nap. 😴');
  t('ge-physique', 'Competitive-exam physics',
    ['Waves: d’Alembert’s equation, solutions f(x − ct) + g(x + ct).', 'Maxwell: div E = ρ/ε₀; div B = 0; curl E = −∂B/∂t; curl B = μ₀ j + μ₀ε₀ ∂E/∂t; c = 1/√(μ₀ε₀).', 'Thermodynamics: PV = nRT; entropy created ≥ 0; Carnot efficiency 1 − Tc/Th.', 'Mechanics: T = 2π√(m/k), pendulum T = 2π√(L/g), central force ⇒ angular momentum conserved, Coriolis −2mΩ ∧ v.', 'Quantum: λ = h/p, Δx·Δp ≥ ħ/2, photoelectric effect hν − W.'],
    'Recover the speed of light from Maxwell’s equations in a vacuum.',
    ['In a vacuum: ρ = 0 and j = 0.', 'Take the curl of the Maxwell-Faraday equation: curl(curl E) = −∂(curl B)/∂t.', 'With curl(curl E) = grad(div E) − ΔE, div E = 0 and Maxwell-Ampère, you get ΔE = μ₀ε₀ ∂²E/∂t².', 'It is a d’Alembert equation with speed c = 1/√(μ₀ε₀) ≈ 3.0 × 10⁸ m/s.'],
    ['Check that every formula is dimensionally consistent.', 'Draw a diagram before calculating.', 'Comment on the orders of magnitude of the result.'],
    ['Forgetting the minus sign in Maxwell-Faraday (Lenz’s law).', 'Using degrees Celsius in the Carnot efficiency.', 'Turning the fraction upside down in oscillation periods.'],
    'Plumo tried to measure c with a kitchen timer. Result: the light had already arrived before he pressed the button. 💡');
  t('ge-info', 'Competitive-exam computer science',
    ['Complexities: merge sort O(n log n), quicksort O(n²) worst case, binary search O(log n), heap: extraction O(log n).', 'Graphs: breadth-first (queue), depth-first (stack), Dijkstra (weights ≥ 0), Kruskal (minimum spanning tree), Floyd-Warshall O(n³).', 'Proofs: invariant (correctness) and variant (termination).', 'Dynamic programming: store the overlapping subproblems.', 'SQL: SELECT, WHERE, JOIN, GROUP BY, HAVING; primary key and foreign key.'],
    'Prove that binary search terminates.',
    ['Variant: the length of the search interval, a non-negative integer.', 'At each iteration, the interval is at least halved, so it strictly decreases.', 'A non-negative integer cannot decrease forever: the loop terminates, in O(log n) iterations.', 'Correctness is proved separately, with an invariant: if the value is present, it is in the interval.'],
    ['State the complexity of each algorithm and justify it.', 'Test your program by hand on a small example.', 'Choose the right data structure (queue, stack, heap, dictionary).'],
    ['Using Dijkstra with negative weights.', 'Mixing up WHERE (before grouping) and HAVING (after).', 'Forgetting the base case of a recursive function.'],
    'Plumo sorted his feathers with bubble sort. Three days later, he was still on feather number 12. 🫧');
  t('ge-oraux', 'Succeeding in written and oral exams',
    ['Khôlles (colles): regular oral tests in prépa, at the board, in small groups.', '3/2: second year for the first time; 5/2: repeating the second year.', 'At the X: ADS (2 hours of preparation, 15-minute talk, 25-minute discussion), French (45 minutes of preparation, 30-minute oral), language (30 minutes, 20 minutes).', 'TIPE: a personal initiative project presented in several exams (not at the X).', 'Past papers and examiners’ reports: the best preparation tools.'],
    'Prepare for a 50-minute maths oral.',
    ['Read the question twice and write on the board what you are looking for.', 'Explain your method out loud, even if it fails.', 'Listen to the examiner’s hints and build on them.', 'Conclude by summarising the result and the method.'],
    ['In written papers: read everything, start with what you can do, assume a result if needed.', 'In orals: speak, justify, hold a dialogue.', 'All year: redo exercises without looking at the solution.'],
    ['Reading the solution without having tried.', 'Staying silent when stuck.', 'Neglecting sleep before the exams.'],
    'At his first khôlle, Plumo answered “hoo hoo” to every question. The examiner wrote: “good voice, needs more depth”. 🦉');
  t('ge-orientation', 'Heading for a grande école',
    ['After the baccalauréat: Parcoursup for prépas (MPSI, MP2I, PCSI, PTSI, BCPST, TSI…), licences, CUPGEs, integrated prépas and Bachelors.', 'The X also recruits through the university route (FUF) and offers a post-baccalauréat Bachelor.', 'Health: the licence portail santé from autumn 2027 (end of PASS and L.AS).', 'The engineering diploma confers the master’s degree level; it is accredited by the CTI.', 'Only the year’s notice and official websites are authoritative.'],
    'A final-year pupil likes maths and computer science, and hesitates between prépa and university.',
    ['He compares MP2I or MPSI (prépa) with a maths-computer science double licence (university).', 'He asks students from both routes at open days.', 'He checks the expectations of each programme on Parcoursup.', 'He makes several choices on Parcoursup to keep doors open.'],
    ['Start from your interests and strengths, not from prestige alone.', 'Check the expectations of each programme.', 'Keep varied choices.'],
    ['Believing that only one route leads to the grandes écoles.', 'Trusting a forum rather than the official notice.', 'Waiting until the last day to make your choices.'],
    'Plumo made a single choice on Parcoursup: “Cosy nest, lie-in option”. The programme does not exist, but it is in high demand. 🪺');
})();
