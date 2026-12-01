// Ami des mots — v10.76 : fiches de cours du niveau MÉDECINE CLINIQUE ET INTERNAT, une par chapitre.
// Connaissances générales d'études de santé, jamais un avis médical personnel.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('medecine-clinique/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('cardiologie', 'Cardiologie',
    ['Hypertension : 140/90 mmHg ou plus au cabinet, confirmée par des mesures répétées.', 'Infarctus : douleur thoracique constrictive, sus-décalage du segment ST, troponine élevée : appeler le 15.', 'Fibrillation atriale : rythme irrégulier, risque d’AVC, anticoagulation selon le score CHA₂DS₂-VASc.', 'Insuffisance cardiaque : essoufflement, œdèmes, fraction d’éjection mesurée à l’échographie.'],
    'Un homme de 58 ans, fumeur, a une douleur thoracique serrante depuis 30 minutes, qui irradie dans le bras gauche. Que faire ?',
    ['Évoquer un syndrome coronarien aigu devant une douleur typique chez un patient à risque.', 'Appeler le 15 sans attendre, mettre le patient au repos.', 'À l’arrivée des secours : ECG immédiat ; un sus-décalage de ST impose une reperfusion urgente.'],
    ['Repérer les facteurs de risque (tabac, HTA, diabète, cholestérol).', 'Relier chaque signe à un examen (ECG, troponine, échographie).', 'Penser toujours à l’urgence vitale avant le diagnostic fin.'],
    ['Attendre que la douleur passe avant d’appeler.', 'Oublier les formes atypiques (femmes, diabétiques, personnes âgées).', 'Confondre ECG (électricité) et échographie (anatomie et fonction).'],
    'Plumo a voulu prendre sa tension avec un mètre ruban. Le résultat était en centimètres, pas en millimètres de mercure. 📏');

  f('pneumologie', 'Pneumologie',
    ['Saturation normale : 95 à 100 % ; on la mesure à l’oxymètre de pouls.', 'Asthme : inflammation des bronches, crises réversibles ; bronchodilatateur de courte durée pour la crise.', 'BPCO : liée au tabac, obstruction (VEMS/CVF inférieur à 0,7) ; l’arrêt du tabac est le premier traitement.', 'Embolie pulmonaire : caillot venu des jambes ; angioscanner, anticoagulation.'],
    'Une femme de 35 ans, sous pilule, revient d’un long vol et devient brutalement essoufflée avec un mollet douloureux. Quelle hypothèse ?',
    ['Le mollet douloureux après immobilisation évoque une thrombose veineuse profonde.', 'L’essoufflement brutal fait craindre une embolie pulmonaire.', 'C’est une urgence : appel au 15, puis angioscanner thoracique et anticoagulation si confirmée.'],
    ['Partir du symptôme (toux, dyspnée, douleur) et lister les causes graves.', 'Choisir l’examen adapté (spirométrie, radiographie, angioscanner).', 'Associer prévention (vaccins, arrêt du tabac).'],
    ['Donner des antibiotiques dans une crise d’asthme.', 'Confondre pneumothorax (air) et épanchement (liquide).', 'Oublier que la BPCO est sous-diagnostiquée.'],
    'Plumo a voulu mesurer son VEMS en soufflant ses bougies d’anniversaire. Il a éteint le gâteau, pas la question. 🎂');

  f('neurologie', 'Neurologie',
    ['AVC : « VITE » (Visage, Inertie, Trouble de la parole, En urgence le 15) ; heure de début capitale.', 'Thrombolyse possible en général jusqu’à 4 h 30 après le début, après imagerie.', 'Méningite : fièvre, céphalées, raideur de nuque ; purpura fébrile = urgence absolue.', 'Glasgow de 3 à 15 ; Parkinson : déficit en dopamine ; sclérose en plaques : maladie de la myéline.'],
    'À 10 h, une femme ne peut plus lever le bras droit et parle mal depuis 9 h 40. Que faire ?',
    ['Les signes brutaux (bras, parole) évoquent un AVC de l’hémisphère gauche.', 'Appeler le 15 et noter l’heure de début (9 h 40).', 'Imagerie en urgence pour distinguer ischémie et hémorragie avant une éventuelle thrombolyse.'],
    ['Toujours dater le début des symptômes.', 'Localiser la lésion à partir des signes (côté opposé, langage à gauche).', 'Éliminer les causes graves avant les causes bénignes.'],
    ['Attendre que les signes régressent : un AIT reste une alerte.', 'Mettre un objet dans la bouche pendant une crise d’épilepsie.', 'Confondre hémiplégie et paraplégie.'],
    'Plumo a voulu tester ses réflexes avec une cuillère en bois. Le marteau à réflexes reste quand même plus précis. 🥄');

  f('gastro', 'Hépato-gastro-entérologie',
    ['Appendicite : douleur de la fosse iliaque droite, fièvre ; urgence chirurgicale.', 'Ulcère : Helicobacter pylori et anti-inflammatoires ; cirrhose : alcool, hépatites, surpoids.', 'Pancréatite : lipase plus de trois fois la normale ; causes : calculs biliaires et alcool.', 'Dépistage du cancer colorectal : test dans les selles de 50 à 74 ans, coloscopie si positif.'],
    'Un adolescent a mal autour du nombril depuis la veille, puis en bas à droite, avec 38,2 °C et des nausées. Hypothèse ?',
    ['La migration de la douleur vers la fosse iliaque droite est typique.', 'La fièvre et les nausées complètent le tableau d’appendicite.', 'Consultation en urgence : examen clinique, biologie, échographie, avis chirurgical.'],
    ['Localiser la douleur selon les quadrants de l’abdomen.', 'Rechercher les signes de gravité (défense, vomissements, arrêt du transit).', 'Penser dépistage et vaccination (hépatite B).'],
    ['Donner un laxatif devant un ventre douloureux inexpliqué.', 'Croire que le foie stocke la bile (c’est la vésicule).', 'Confondre hématémèse, hémoptysie et épistaxis.'],
    'Plumo a voulu digérer plus vite en mangeant debout. L’intestin grêle a quand même pris ses 6 mètres. 🍝');

  f('endocrino', 'Endocrinologie et diabète',
    ['Diabète : glycémie à jeun de 1,26 g/L ou plus à deux reprises ; HbA1c = moyenne sur 3 mois.', 'Type 1 : destruction auto-immune, insuline ; type 2 : insulinorésistance, hygiène de vie et metformine.', 'Hypoglycémie : sueurs, tremblements ; resucrer avec environ 15 g de sucre rapide si la personne est consciente.', 'Thyroïde : TSH élevée dans l’hypothyroïdie, basse dans l’hyperthyroïdie.'],
    'Un diabétique traité par insuline devient pâle, en sueur et confus avant le repas. Que faire s’il peut avaler ?',
    ['Évoquer une hypoglycémie et contrôler la glycémie si possible.', 'Donner environ 15 g de sucre rapide (3 morceaux de sucre ou un petit verre de jus).', 'Recontrôler après 15 minutes, puis donner un en-cas ; s’il ne peut pas avaler : position latérale et 15.'],
    ['Distinguer les signes d’hypo- et d’hyperglycémie.', 'Relier chaque hormone à sa glande.', 'Penser complications : yeux, reins, nerfs, pieds.'],
    ['Donner de l’insuline à une personne en hypoglycémie.', 'Faire boire une personne inconsciente.', 'Inverser le sens de variation de la TSH.'],
    'Plumo a voulu contrôler sa glycémie en goûtant son sirop. La méthode n’est pas validée par la Haute Autorité de santé. 🍯');

  f('nephro-uro', 'Néphrologie et urologie',
    ['Fonction rénale : créatinine et DFG estimé ; insuffisance chronique si DFG inférieur à 60 pendant plus de 3 mois.', 'Causes principales : diabète et hypertension ; danger : hyperkaliémie.', 'Infections urinaires : E. coli ; cystite (brûlures) et pyélonéphrite (fièvre, douleur lombaire).', 'Colique néphrétique : calcul, douleur lombaire vers l’aine ; boire beaucoup en prévention.'],
    'Une femme a des brûlures en urinant depuis la veille, sans fièvre ni douleur du dos. Hypothèse et examen ?',
    ['Les brûlures et les envies pressantes sans fièvre évoquent une cystite simple.', 'Une bandelette urinaire oriente le diagnostic.', 'En cas de fièvre ou de douleur lombaire, penser pyélonéphrite : ECBU et avis médical rapide.'],
    ['Séparer infection basse et haute selon la fièvre et la douleur lombaire.', 'Adapter les médicaments à la fonction rénale.', 'Lire un ionogramme en cherchant le potassium.'],
    ['Donner des anti-inflammatoires à un insuffisant rénal.', 'Confondre anurie (pas d’urine) et rétention (vessie pleine).', 'Oublier l’EPO dans l’anémie de l’insuffisant rénal.'],
    'Plumo a voulu filtrer son jus d’orange avec un rein en pâte à modeler. Le néphron, lui, filtre 180 litres par jour. 🍊');

  f('infectiologie', 'Infectiologie',
    ['Antibiotiques : actifs contre les bactéries, pas contre les virus ; durée prescrite à respecter.', 'Sepsis : défaillance d’organe due à une infection ; antibiotiques précoces.', 'Paludisme : moustique anophèle ; toute fièvre au retour d’une zone d’endémie impose un frottis et une goutte épaisse.', 'Prévention : hygiène des mains, vaccination, immunité collective, PrEP pour le VIH.'],
    'Un voyageur rentré du Mali il y a dix jours a 39 °C et des frissons. Quel examen en urgence ?',
    ['Toute fièvre au retour d’une zone d’endémie est un paludisme jusqu’à preuve du contraire.', 'Faire en urgence un frottis sanguin et une goutte épaisse.', 'Évaluer la gravité ; le traitement dépend du parasite et des signes de gravité.'],
    ['Identifier le microbe probable selon le site et le contexte.', 'Prélever (hémocultures, ECBU) avant les antibiotiques si possible.', 'Adapter le traitement à l’antibiogramme.'],
    ['Prescrire un antibiotique pour un rhume.', 'Arrêter le traitement dès que la fièvre tombe.', 'Croire que le VIH se transmet par la salive.'],
    'Plumo a voulu chasser un virus avec un antibiotique. Le virus a haussé les épaules et a continué sa route. 🦠');

  f('mere-enfant', 'Pédiatrie et gynécologie-obstétrique',
    ['Fièvre avant 3 mois : consultation en urgence.', 'Bronchiolite : VRS ; nourrisson couché sur le dos, sans oreiller ni couette.', 'Grossesse : environ 41 semaines d’aménorrhée ; prématurité avant 37 SA ; prééclampsie après 20 SA.', 'Vaccinations obligatoires du nourrisson, dont méningocoques ACWY et B depuis le 1er janvier 2025.'],
    'Un nourrisson de 7 semaines a 38,5 °C, il boit moins bien. Que conseiller aux parents ?',
    ['Avant 3 mois, toute fièvre est une urgence, même si l’enfant semble aller bien.', 'Consulter le jour même en urgence (pédiatre, urgences ou 15).', 'Le bilan recherche une infection bactérienne grave (urines, sang, parfois ponction lombaire).'],
    ['Adapter les seuils à l’âge de l’enfant.', 'Compter la grossesse en semaines d’aménorrhée.', 'Repérer les signes d’alerte : déshydratation, détresse respiratoire, somnolence.'],
    ['Attendre 48 heures de fièvre chez un nourrisson de moins de 3 mois.', 'Confondre semaines de grossesse et semaines d’aménorrhée.', 'Coucher un bébé sur le ventre.'],
    'Plumo a voulu calculer le terme de la grossesse en semaines de vacances. Le résultat n’était pas fiable. 🤰');

  f('psychiatrie', 'Psychiatrie',
    ['Épisode dépressif : symptômes presque tous les jours pendant au moins deux semaines, dont tristesse ou perte d’intérêt.', 'Trouble bipolaire : épisodes dépressifs et maniaques ; schizophrénie : hallucinations, délire, désorganisation.', 'Troubles anxieux : psychothérapie (notamment TCC) en première intention.', 'Crise suicidaire : écouter, ne pas laisser seul en danger, orienter ; le 3114 répond 24 h/24.'],
    'Un étudiant dit à un ami qu’il ne voit plus de sens à rien depuis plusieurs semaines. Que doit faire l’ami ?',
    ['Prendre la parole au sérieux et l’écouter sans juger.', 'Lui demander directement s’il pense au suicide : en parler ne donne pas l’idée.', 'L’aider à joindre un professionnel ou le 3114 ; en cas de danger immédiat, appeler le 15.'],
    ['Décrire les symptômes avec précision (durée, intensité, retentissement).', 'Toujours évaluer le risque suicidaire.', 'Associer patient, proches et équipe de soins.'],
    ['Confondre schizophrénie et dédoublement de la personnalité.', 'Arrêter brutalement un traitement anxiolytique.', 'Penser qu’un psychologue prescrit des médicaments.'],
    'Plumo a voulu soigner son trac avec une montagne de croissants. Le psychologue lui a proposé une méthode plus efficace. 🥐');

  f('internat', 'Accès à l’internat : EDN et ECOS',
    ['EDN en octobre de la 6e année : 4 épreuves de 3 heures (dossiers progressifs, questions isolées, lecture critique d’article).', 'Seuil : 14/20 aux connaissances de rang A ; seconde session pour les étudiants en dessous.', 'ECOS au printemps : 10 stations en deux circuits de 5 ; session 2027 les 19 et 20 mai.', 'Note finale : 60 % EDN, 30 % ECOS, 10 % parcours ; affectation selon le rang et les postes.'],
    'Une étudiante a 15/20 au rang A, de bonnes notes aux EDN et aux ECOS. Comment se fait son choix de spécialité ?',
    ['Elle dépasse le seuil de 14/20 au rang A : elle peut accéder à l’internat.', 'Sa note combine EDN (60 %), ECOS (30 %) et parcours (10 %).', 'Elle choisit sa spécialité et sa ville selon son rang et les postes ouverts.'],
    ['Maîtriser d’abord le rang A, indispensable.', 'S’entraîner aux dossiers progressifs en temps limité.', 'Préparer les ECOS en situation réelle avec des retours.'],
    ['Négliger le rang A en visant seulement le rang B.', 'Préparer les ECOS uniquement par cœur.', 'Oublier la part « parcours ».'],
    'Plumo a voulu passer les ECOS en mimant le patient et le médecin à la fois. Le jury a demandé un seul rôle à la fois. 🎭');
})();
