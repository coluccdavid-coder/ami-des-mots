// Ami des mots — v14.13 : fiches de cours des quinze chapitres ST2S ajoutés (js/mat-st2s-complet.js, js/mat-st2s-complet-2.js).
// Connaissances du programme ; jamais un avis médical personnel.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const s = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('st2s/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  s('st2s-bph-vocab', 'Vocabulaire médical : racines, préfixes, suffixes',
    ['Un terme médical se découpe : préfixe + racine + suffixe (ex. : hypo-glyc-émie).',
     'Racines d’organes : cardi- (cœur), hépat- (foie), néphr- et rén- (rein), gastr- (estomac), pneum- (poumon), encéphal- (cerveau).',
     'Suffixes : -ite (inflammation), -ose (maladie non inflammatoire), -algie (douleur), -ectomie (ablation), -scopie (examen visuel), -émie (dans le sang).',
     'Préfixes : hyper- (excès), hypo- (insuffisance), tachy- (rapide), brady- (lent), dys- (anomalie), a- ou an- (absence).',
     'On lit un mot de la fin vers le début : gastr-ite = inflammation de l’estomac.'],
    'Que signifie « bradycardie » ?',
    ['Repérer le préfixe brady- : lent.', 'Repérer la racine cardi- : cœur.', 'Repérer le suffixe -ie : état.', 'Assembler : un rythme cardiaque lent.'],
    ['Découper le mot en morceaux.', 'Traduire chaque morceau.', 'Recomposer le sens en partant du suffixe.'],
    ['Confondre hyper- et hypo-.', 'Confondre -ite (inflammation) et -ose (maladie non inflammatoire).', 'Oublier que -ectomie veut dire retirer, pas examiner.'],
    'Plumo a lu « céphalée » et a cru que c’était une recette de chou-fleur. C’est un mal de tête : la sienne, après la lecture. 🤕');

  s('st2s-bph-cellule', 'Cellules, tissus et molécules du vivant',
    ['La cellule est l’unité du vivant : membrane plasmique, cytoplasme, noyau qui contient l’ADN, mitochondries qui produisent l’énergie.',
     'Les cellules semblables forment des tissus : épithélial, conjonctif, musculaire, nerveux ; les tissus forment des organes.',
     'Les grandes molécules : glucides (énergie), lipides (réserves, membranes), protéines (structure, enzymes, anticorps), acides nucléiques (information).',
     'Échanges : diffusion (du plus concentré au moins concentré), osmose (passage de l’eau), transport actif (avec énergie).',
     'Le milieu intérieur (plasma, lymphe, liquide interstitiel) baigne les cellules et doit rester stable : c’est l’homéostasie.'],
    'Pourquoi un globule rouge placé dans l’eau pure gonfle-t-il ?',
    ['L’eau pure est moins concentrée que le cytoplasme.', 'L’eau entre par osmose dans la cellule.', 'La cellule gonfle.', 'Elle peut éclater : c’est l’hémolyse ; on perfuse donc des solutés isotoniques.'],
    ['Partir du niveau cellule pour monter vers tissu, organe, appareil.', 'Associer chaque molécule à sa fonction.', 'Raisonner sur les concentrations pour les échanges.'],
    ['Confondre diffusion et osmose.', 'Croire que toutes les cellules ont la même forme.', 'Oublier que le globule rouge mature n’a pas de noyau.'],
    'Plumo voulait faire une osmose avec son lit : il espérait que le sommeil passe tout seul du côté le moins reposé. 😴');

  s('st2s-bph-explo', 'Techniques d’exploration et de diagnostic',
    ['Examens biologiques : bilan sanguin (NFS, glycémie, ionogramme), analyse d’urine (ECBU, bandelette), biopsie et anatomopathologie.',
     'Imagerie : radiographie et scanner (rayons X), échographie (ultrasons), IRM (champ magnétique), scintigraphie et TEP (traceurs radioactifs).',
     'Explorations fonctionnelles : ECG (cœur), EEG (cerveau), spirométrie (souffle), endoscopie (vision directe d’une cavité).',
     'Un examen se caractérise par sa sensibilité (détecter les malades) et sa spécificité (écarter les non-malades).',
     'Le diagnostic associe interrogatoire, examen clinique et examens complémentaires.'],
    'Quel examen choisir pour suivre la croissance d’un fœtus ?',
    ['Exclure les rayons X, à éviter pendant la grossesse.', 'Choisir une technique sans rayonnement ionisant.', 'L’échographie convient et se répète sans danger connu.', 'Elle mesure le fœtus et repère des anomalies.'],
    ['Associer chaque examen à son principe physique.', 'Se demander s’il expose à des rayonnements.', 'Relier examen et organe exploré.'],
    ['Confondre scanner (rayons X) et IRM (aimant).', 'Croire qu’un examen normal exclut tout.', 'Oublier les contre-indications de l’IRM avec certains objets métalliques.'],
    'Plumo a demandé une IRM pour voir s’il avait des idées. Le radiologue a cherché longtemps. 🧲');

  s('st2s-bph-patho', 'Grandes pathologies et prévention',
    ['Maladies cardiovasculaires : athérosclérose, hypertension, infarctus, AVC ; facteurs de risque : tabac, sédentarité, alimentation, diabète.',
     'Maladies respiratoires : asthme, BPCO (surtout liée au tabac), infections.',
     'Maladies métaboliques : diabète de type 1 (auto-immun) et de type 2 (mode de vie), obésité.',
     'Cancers : prolifération anarchique de cellules ; dépistages organisés (sein, côlon, col de l’utérus).',
     'Prévention primaire (éviter la maladie), secondaire (la dépister tôt), tertiaire (limiter les complications et les rechutes).'],
    'Classer : vaccination, mammographie, rééducation après un infarctus.',
    ['La vaccination empêche la maladie : primaire.', 'La mammographie dépiste tôt : secondaire.', 'La rééducation limite les séquelles : tertiaire.', 'Rédiger une phrase pour chaque niveau.'],
    ['Nommer la maladie, sa cause et ses facteurs de risque.', 'Décrire les conséquences.', 'Proposer une prévention adaptée à chaque niveau.'],
    ['Confondre diabète de type 1 et de type 2.', 'Mélanger les trois niveaux de prévention.', 'Oublier que plusieurs facteurs de risque se cumulent.'],
    'Plumo pratique la prévention : il évite les escaliers pour ne pas risquer de les monter. On lui a expliqué que c’était l’inverse. 🪜');

  s('st2s-cbph-rein', 'Rein, appareil urinaire et équilibre hydrique',
    ['L’appareil urinaire : deux reins, deux uretères, la vessie, l’urètre ; l’unité du rein est le néphron (environ un million par rein).',
     'Trois étapes : filtration du sang dans le glomérule, réabsorption (eau, glucose, ions), sécrétion de déchets dans le tubule.',
     'Le rein élimine l’urée et la créatinine, règle l’eau, les ions, le pH, et produit EPO et rénine.',
     'L’hormone antidiurétique (ADH) augmente la réabsorption d’eau quand l’organisme manque d’eau.',
     'Pathologies : insuffisance rénale (dialyse, greffe), calculs, infections urinaires ; la créatininémie évalue la fonction rénale.'],
    'Pourquoi les urines sont-elles foncées après un effort par forte chaleur ?',
    ['La transpiration fait perdre de l’eau.', 'L’hypothalamus détecte le manque d’eau.', 'L’ADH est libérée et le rein réabsorbe plus d’eau.', 'Les urines, moins abondantes, sont plus concentrées.'],
    ['Suivre le trajet du sang puis de l’urine.', 'Distinguer filtration, réabsorption et sécrétion.', 'Relier hormone, organe cible et effet.'],
    ['Croire que l’urine se forme dans la vessie.', 'Oublier que le glucose est normalement réabsorbé en totalité.', 'Confondre urée et acide urique.'],
    'Plumo a voulu filtrer ses devoirs comme un rein. Tout est reparti dans la poubelle, rien n’a été réabsorbé. 🗑️');

  s('st2s-cbph-nerf', 'Système nerveux, hormones et régulations',
    ['Le système nerveux central (encéphale, moelle épinière) et périphérique (nerfs) traitent et transmettent l’information.',
     'Le neurone transmet un message électrique ; à la synapse, un neurotransmetteur passe le relais chimiquement.',
     'Le système endocrinien utilise des hormones transportées par le sang jusqu’à des cellules cibles qui ont des récepteurs.',
     'Exemple : la glycémie (environ 1 g/L à jeun) est réglée par l’insuline (hypoglycémiante) et le glucagon (hyperglycémiante), produits par le pancréas.',
     'Une régulation comprend un capteur, un centre intégrateur, des effecteurs et un rétrocontrôle.'],
    'Que se passe-t-il après un repas riche en sucres ?',
    ['La glycémie augmente.', 'Le pancréas sécrète de l’insuline.', 'Le foie et les muscles stockent le glucose en glycogène.', 'La glycémie revient vers sa valeur de référence.'],
    ['Identifier le paramètre réglé et sa valeur de référence.', 'Nommer capteur, centre, messager, effecteurs.', 'Décrire le retour à l’équilibre.'],
    ['Confondre message nerveux (rapide) et hormonal (plus lent et durable).', 'Inverser les rôles d’insuline et de glucagon.', 'Oublier le rétrocontrôle.'],
    'Plumo a un réflexe incroyable : il esquive toutes les questions avant même qu’on les pose. 🦉');

  s('st2s-pcs-securite', 'Prévenir et sécuriser : sons, rayonnements, électricité, chimie',
    ['Le niveau sonore se mesure en décibels (dB) ; au-delà d’environ 85 dB, une exposition prolongée abîme l’audition.',
     'Rayonnements : UV (coups de soleil, cancers de la peau), rayons X et gamma (ionisants) ; on se protège par distance, durée et écran.',
     'Électricité : risque d’électrisation ; disjoncteur différentiel, prise de terre et appareils isolés protègent.',
     'Chimie : pictogrammes de danger, fiches de données de sécurité, gants, lunettes et blouse.',
     'Radioactivité : la demi-vie est la durée au bout de laquelle la moitié des noyaux radioactifs s’est désintégrée.'],
    'Un radiomanipulateur veut réduire son exposition. Que fait-il ?',
    ['Il s’éloigne de la source.', 'Il limite la durée d’exposition.', 'Il se place derrière un écran plombé.', 'Il porte un dosimètre pour suivre la dose reçue.'],
    ['Identifier le danger et la situation d’exposition.', 'Appliquer distance, durée, écran.', 'Lire les pictogrammes et consignes.'],
    ['Croire que les ultrasons sont ionisants.', 'Penser que l’échelle des décibels est proportionnelle.', 'Oublier la protection des yeux en chimie.'],
    'Plumo protège ses oreilles en ne répondant jamais quand on l’appelle. Méthode efficace, mais pas validée. 🔇');

  s('st2s-pcs-diagnostic', 'Analyser et diagnostiquer : ondes, imagerie, signaux, dosages',
    ['Un signal périodique a une période T (en s) et une fréquence f = 1/T (en Hz).',
     'Échographie : ultrasons (plus de 20 000 Hz), profondeur d = v × t / 2, avec v ≈ 1 540 m/s dans les tissus mous ; Doppler pour la vitesse du sang.',
     'Radiographie : rayons X arrêtés par les os ; IRM : champ magnétique et ondes radio.',
     'Spectrophotométrie : l’absorbance est proportionnelle à la concentration (loi de Beer-Lambert) ; on utilise une droite d’étalonnage.',
     'pH : acide si inférieur à 7, basique si supérieur ; le pH du sang est réglé vers 7,4.'],
    'Sur un ECG, deux pics R sont séparés de 0,8 s. Quelle est la fréquence cardiaque ?',
    ['Période T = 0,8 s.', 'f = 1 / 0,8 = 1,25 Hz.', 'Convertir en battements par minute : 1,25 × 60.', 'Résultat : 75 battements par minute.'],
    ['Écrire la formule avant de calculer.', 'Vérifier les unités.', 'Interpréter le résultat dans le contexte médical.'],
    ['Oublier de diviser par deux l’aller-retour de l’écho.', 'Confondre période et fréquence.', 'Lire la concentration sur le mauvais axe de la droite d’étalonnage.'],
    'Plumo a fait une échographie de son cartable : on n’y a trouvé aucun devoir, seulement un écho. 🎒');

  s('st2s-pcs-choix', 'Faire des choix autonomes et responsables : énergie, aliments, environnement',
    ['L’énergie se mesure en joules ; 1 kcal ≈ 4,18 kJ ; E = P × t.',
     'Apports : glucides et protides environ 4 kcal/g, lipides environ 9 kcal/g.',
     'Respiration cellulaire : glucose + dioxygène → dioxyde de carbone + eau + énergie.',
     'Bilan énergétique : si les apports dépassent les dépenses, l’organisme stocke ; l’activité physique augmente les dépenses.',
     'Choix responsables : énergies renouvelables, sobriété, tri des déchets (DASRI à l’hôpital), médicaments non utilisés rapportés à la pharmacie.'],
    'Un biscuit contient 20 g de glucides, 5 g de lipides et 2 g de protides. Quelle énergie apporte-t-il ?',
    ['Glucides : 20 × 4 = 80 kcal.', 'Lipides : 5 × 9 = 45 kcal.', 'Protides : 2 × 4 = 8 kcal.', 'Total : 133 kcal, soit environ 556 kJ.'],
    ['Relever les données de l’étiquette pour 100 g ou par portion.', 'Appliquer les valeurs énergétiques par gramme.', 'Comparer avec les besoins et argumenter un choix.'],
    ['Confondre puissance (W) et énergie (J ou Wh).', 'Oublier que vitamines et minéraux n’apportent pas d’énergie.', 'Jeter les médicaments dans l’évier.'],
    'Plumo fait des économies d’énergie : il ne réfléchit qu’une fois par semaine. 💡');

  s('st2s-chimie-acidobase', 'Acides, bases, pH et solutions tampons',
    ['Acide : espèce qui cède un ion H⁺ ; base : espèce qui le capte ; ils forment un couple acide/base.',
     'pH = −log [H₃O⁺] ; une unité de pH en moins = acidité multipliée par 10.',
     'Une solution tampon limite les variations de pH ; le tampon CO₂, H₂O / HCO₃⁻ maintient le pH sanguin vers 7,4.',
     'Acidose : pH sanguin trop bas ; alcalose : pH trop haut ; poumons et reins corrigent.',
     'Titrage : à l’équivalence, Ca × Va = Cb × Vb pour une réaction mole à mole.'],
    'Une solution acide a [H₃O⁺] = 10⁻² mol/L. On la dilue 10 fois. Quel est le nouveau pH ?',
    ['pH initial : −log(10⁻²) = 2.', 'Après dilution : [H₃O⁺] = 10⁻³ mol/L.', 'Nouveau pH : 3.', 'Diluer un acide fort 10 fois augmente son pH d’une unité.'],
    ['Écrire le couple acide/base.', 'Utiliser la définition du pH.', 'Relier le résultat à l’organisme (sang, estomac, peau).'],
    ['Croire que le pH est proportionnel à la concentration.', 'Verser l’eau dans l’acide concentré.', 'Confondre acidose et alcalose.'],
    'Plumo a un pH très stable : il reste neutre dans tous les débats, surtout quand il n’a pas lu le sujet. ⚖️');

  s('st2s-chimie-orga', 'Molécules organiques, médicaments et biomolécules',
    ['Les molécules organiques ont un squelette carboné ; groupes caractéristiques : hydroxyle (alcools), carboxyle (acides), amine, ester.',
     'Biomolécules : glucides (glucose, amidon, glycogène), lipides (triglycérides, acides gras saturés ou insaturés), protéines (acides aminés liés par liaison peptidique), ADN.',
     'Médicament : principe actif + excipients ; DCI = nom de la molécule ; générique = même principe actif, même dose.',
     'Forme galénique : comprimé, gélule, sirop, injectable, patch ; une forme gastro-résistante ne s’écrase pas.',
     'Conservation : date de péremption, chaîne du froid pour certains vaccins et médicaments.'],
    'Pourquoi ne pas cumuler deux médicaments contenant du paracétamol ?',
    ['Lire la composition des deux boîtes.', 'Repérer la même DCI : paracétamol.', 'Comprendre que les doses s’additionnent.', 'Le risque de surdosage menace le foie : demander conseil au pharmacien.'],
    ['Repérer les groupes caractéristiques.', 'Classer la molécule dans sa famille.', 'Relier structure et rôle dans l’organisme ou le médicament.'],
    ['Confondre nom de marque et DCI.', 'Croire qu’un générique est moins efficace.', 'Écraser un comprimé gastro-résistant.'],
    'Plumo pensait que l’excipient était un excès de pain. Il a cherché la baguette dans la notice. 🥖');

  s('st2s-stss-methodo', 'Méthodologie : démarche d’étude, enquête et statistiques',
    ['Démarche : question → méthode et outils → recueil → analyse → conclusion et communication.',
     'Outils : questionnaire (quantitatif), entretien semi-directif (qualitatif), observation, analyse documentaire.',
     'Échantillon représentatif : quotas ou tirage aléatoire ; attention aux biais.',
     'Indicateurs : prévalence (cas existants), incidence (nouveaux cas), taux pour 1 000 ou 100 000 ; évolution en % = (arrivée − départ) / départ × 100.',
     'Éthique : consentement, anonymat, confidentialité ; sources fiables (INSEE, DREES, Santé publique France).'],
    'Lire : « en 2022, 12 % des 18-24 ans déclarent un épisode dépressif, selon Santé publique France ».',
    ['Identifier la source et la date.', 'Identifier la population (18-24 ans).', 'Formuler : en 2022, 12 jeunes de 18 à 24 ans sur 100 déclarent un épisode dépressif.', 'Comparer, si possible, à une autre année ou à un autre groupe.'],
    ['Toujours citer la source et la date.', 'Faire une phrase de lecture avant d’interpréter.', 'Distinguer corrélation et causalité.'],
    ['Confondre prévalence et incidence.', 'Diviser par la valeur d’arrivée pour une évolution.', 'Oublier qu’un échantillon peut être biaisé.'],
    'Plumo a fait une enquête sur son talent auprès d’un échantillon représentatif : lui-même. Résultat : 100 % de satisfaction. 📊');

  s('st2s-stss-inegalites', 'Déterminants de santé et inégalités sociales',
    ['Santé selon l’OMS (1946) : bien-être physique, mental et social, pas seulement absence de maladie.',
     'Déterminants : biologiques, comportementaux, environnementaux, socio-économiques, système de soins (modèle de Dahlgren et Whitehead).',
     'Inégalités sociales de santé : différences systématiques et évitables entre groupes sociaux ; gradient social.',
     'Facteurs : revenus, logement, travail, éducation, accès aux soins, déserts médicaux, renoncement aux soins.',
     'Réponses : universalisme proportionné, santé dans toutes les politiques, actions dès les 1 000 premiers jours.'],
    'Expliquer pourquoi l’espérance de vie diffère selon le niveau de vie.',
    ['Constater l’écart grâce aux données de l’INSEE.', 'Citer les déterminants : conditions de travail, logement, comportements.', 'Ajouter l’accès aux soins et le renoncement.', 'Conclure sur le cumul des désavantages.'],
    ['Partir d’un constat chiffré et sourcé.', 'Classer les déterminants.', 'Proposer des réponses publiques adaptées.'],
    ['Réduire la santé à l’absence de maladie.', 'Expliquer les inégalités par la seule génétique.', 'Oublier la dimension territoriale.'],
    'Plumo a une santé sociale excellente : il discute avec tout le monde, même avec le grille-pain. 🍞');

  s('st2s-stss-acteurs', 'Institutions, acteurs et professionnels du sanitaire et social',
    ['État : ministères, HAS, Santé publique France ; région : ARS ; département : action sociale (ASE, APA, RSA) ; commune : CCAS.',
     'Sécurité sociale (1945) : branches maladie, famille, retraite, accidents du travail, recouvrement, et autonomie depuis 2021.',
     'Assurance (cotisations) et assistance (aide sans cotisation préalable) ; principe de subsidiarité.',
     'Acteurs privés : établissements lucratifs, associations, mutuelles, fondations (économie sociale et solidaire).',
     'Professionnels : assistant de service social, éducateur spécialisé, conseiller en ESF, infirmier, aide-soignant…'],
    'Une personne âgée a besoin d’aide à domicile. Quels acteurs interviennent ?',
    ['Le médecin traitant repère la perte d’autonomie.', 'Le conseil départemental évalue avec la grille AGGIR et verse l’APA.', 'Un service d’aide à domicile intervient.', 'Le CCAS ou un dispositif d’appui à la coordination peut aider à organiser le parcours.'],
    ['Situer chaque acteur à son échelle (nationale, régionale, départementale, communale).', 'Préciser sa mission et son financement.', 'Montrer la coordination entre acteurs.'],
    ['Confondre ARS (santé) et conseil départemental (social).', 'Croire que la Sécurité sociale est une entreprise privée.', 'Oublier les associations.'],
    'Plumo a voulu créer sa propre branche de la Sécurité sociale : la branche sieste. Le dossier est toujours à l’étude. 🛌');

  s('st2s-stss-publics', 'Publics vulnérables : handicap, dépendance, précarité, enfance',
    ['Handicap (loi du 11 février 2005) : limitation d’activité dans un environnement donné ; MDPH, PCH, AAH, école inclusive, accessibilité.',
     'Dépendance : besoin d’aide pour les actes de la vie quotidienne ; grille AGGIR, APA, maintien à domicile, EHPAD, proches aidants.',
     'Précarité et pauvreté : seuil à 60 % du revenu médian ; RSA, minima sociaux, 115, PASS ; non-recours aux droits.',
     'Enfance : aide sociale à l’enfance, protection administrative ou judiciaire, 119 pour signaler un enfant en danger.',
     'Établissements médico-sociaux : projet personnalisé, livret d’accueil, contrat de séjour (loi du 2 janvier 2002).'],
    'Une famille monoparentale n’ose pas demander d’aide. Comment l’accompagner ?',
    ['Repérer le non-recours (méconnaissance, complexité, honte).', 'Informer sur les droits : CAF, RSA, complémentaire santé solidaire.', 'Orienter vers un assistant de service social ou le CCAS.', 'Accompagner les démarches dans le respect de la personne.'],
    ['Identifier le public et ses besoins.', 'Citer les dispositifs et les acteurs.', 'Montrer les limites (non-recours, reste à charge, places).'],
    ['Confondre APA (personnes âgées) et PCH (handicap).', 'Réduire le handicap à une incapacité visible.', 'Oublier la participation de la personne à son projet.'],
    'Plumo se déclare vulnérable chaque lundi matin. Le dispositif d’aide existe : il s’appelle le café. ☕');
})();
