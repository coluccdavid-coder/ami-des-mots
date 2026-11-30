// Ami des mots — v10.21 : PROPOSITIONS DE CORRIGÉS pour les écrits les plus travaillés.
// • Brevet : rédaction (réflexion et imagination) et développement construit d'histoire-géographie.
// • Bac de français (épreuve anticipée) : commentaire des quatre textes écrits pour l'appli, dissertation sur chacune des douze
//   œuvres du programme national 2026-2027 (session 2027).
// • Philosophie : les douze sujets de dissertation.
// Ce sont des propositions : d'autres plans sont valables s'ils répondent au problème posé. Les références aux œuvres et aux
// auteurs sont des repères connus ; l'élève les vérifie dans son édition et son cours.
// « Ma copie » affiche le corrigé après la vérification de méthode (js/mod-copie.js).
(function(){
  'use strict';
  const bas = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’'«»"]/g, ' ').replace(/\s+/g, ' ').trim();

  // ═════════ BREVET — RÉDACTION ═════════
  const REDACTION = [
    ['le silence peut-il etre plus inquietant que le bruit', [
      ['Analyser le sujet', ['« Selon vous » : on attend ton avis, argumenté.', 'Mots clés : le silence (absence de bruit, mais aussi se taire), « plus inquiétant » (comparaison), le bruit (agitation, danger visible).', 'Une réponse nuancée convient : le silence inquiète souvent davantage, mais il peut aussi apaiser.']],
      ['Plan possible', ['Introduction : une amorce (une maison trop calme la nuit), la question reformulée, l’annonce du plan.', 'I. Le silence peut inquiéter plus que le bruit : on imagine le pire quand on ne sait pas (la forêt qui se tait avant l’orage, le silence d’un ami fâché, le suspense au cinéma).', 'II. Pourtant, le bruit peut être la vraie menace : sirènes, disputes, vacarme qui empêche de penser.', 'III. Le silence est aussi un refuge : la lecture, la nature, le recueillement d’une minute de silence.', 'Conclusion : réponse claire (le silence inquiète quand il cache quelque chose, il apaise quand on le choisit) et ouverture.']],
      ['Exemples utilisables', ['Littérature : le silence des personnages de récits fantastiques avant l’apparition étrange.', 'Vie quotidienne : attendre une réponse qui ne vient pas.', 'Histoire : la minute de silence du 11 novembre, un silence qui rassemble.']],
      ['Ce qui rapporte des points', ['Un texte organisé en paragraphes, avec des connecteurs (d’abord, cependant, enfin).', 'Des exemples précis et variés, pas seulement « par exemple, moi… ».', 'Une langue correcte : relire les accords, la ponctuation, les homophones.']]
    ]],
    ['le narrateur raconte, des annees plus tard, ce qu il a decouvert cette nuit-la', [
      ['Ce qui est demandé', ['Un récit rétrospectif : le narrateur est adulte et se souvient (« Je n’ai jamais oublié… »).', 'Deux temps : le présent de l’écriture (« aujourd’hui encore ») et le passé du souvenir (imparfait et passé simple).', 'Des émotions : peur, surprise, émerveillement, regret, et un regard d’adulte sur l’enfant qu’il était.']],
      ['Construire le récit', ['Situation initiale : où, quand, qui ; une nuit précise (une coupure de courant, une veillée chez les grands-parents).', 'Élément déclencheur : un bruit, une lumière, un objet découvert.', 'Péripéties : l’enquête, l’hésitation, la tension monte.', 'Dénouement : la découverte (un secret de famille, une lettre, un animal blessé…).', 'Fin : retour au présent, ce que la découverte a changé.']],
      ['Exemple d’ouverture', ['« J’avais douze ans cette nuit-là, et je crois que c’est la dernière fois que j’ai eu vraiment peur du noir. Aujourd’hui encore, quand j’entends le parquet craquer, je revois la porte du grenier entrouverte… »']],
      ['Ce qui rapporte des points', ['La cohérence des temps (imparfait pour le décor, passé simple pour les actions).', 'Des descriptions qui créent une atmosphère et des émotions nommées ou suggérées.', 'Un vocabulaire précis et une orthographe soignée ; le sujet est respecté jusqu’au bout.']]
    ]],
    ['faut-il toujours dire la verite a ses amis', [
      ['Analyser le sujet', ['« Toujours » invite à nuancer : la sincérité est une valeur de l’amitié, mais toute vérité n’est pas bonne à dire n’importe comment.', 'On distingue mentir, se taire et dire avec délicatesse.']],
      ['Plan possible', ['I. Oui, l’amitié repose sur la confiance : un ami vrai ose dire ce qui ne va pas (une erreur, un danger), et un mensonge découvert peut briser l’amitié.', 'II. Mais certaines vérités blessent inutilement : une critique sur le physique, un jugement cruel ; se taire peut être une forme de respect.', 'III. L’essentiel est la manière : choisir le moment, les mots, et penser au bien de l’ami.', 'Conclusion : il faut être sincère, mais avec bienveillance.']],
      ['Exemples utilisables', ['Littérature : dans Le Misanthrope de Molière, Alceste veut tout dire, Philinte prône la politesse.', 'Fables : « Le Corbeau et le Renard », la flatterie au lieu de la vérité.', 'Vie quotidienne : prévenir un ami qu’on se moque de lui en ligne.']],
      ['Ce qui rapporte des points', ['Une introduction qui pose la question et annonce le plan, une conclusion qui répond.', 'Un argument par paragraphe, illustré d’un exemple précis.', 'Une langue correcte et un registre soutenu.']]
    ]],
    ['un objet oublie au fond d un grenier change soudain le regard', [
      ['Ce qui est demandé', ['Un récit avec un objet central (une boîte, une photo, un carnet, une médaille…).', 'Un changement de regard sur la famille : on découvre un passé, un sacrifice, un talent caché.', 'Récit, description et émotions doivent être mêlés.']],
      ['Construire le récit', ['Situation : un rangement, un déménagement, une après-midi de pluie.', 'Découverte : description précise de l’objet (matière, odeur, détails).', 'Enquête : questions, souvenirs, discussion avec un parent ou un grand-parent.', 'Révélation : ce que l’objet apprend (une grand-mère championne, un grand-père exilé, une lettre jamais envoyée).', 'Fin : le narrateur regarde sa famille autrement.']],
      ['Pistes de style', ['Utiliser les cinq sens dans la description.', 'Faire parler les personnages (dialogue bien ponctué).', 'Exprimer l’émotion par des gestes autant que par des mots.']],
      ['Ce qui rapporte des points', ['Un récit cohérent qui respecte toutes les consignes.', 'Une description vivante et précise de l’objet.', 'Des temps du récit maîtrisés et une orthographe soignée.']]
    ]],
    ['les voyages nous changent-ils vraiment', [
      ['Analyser le sujet', ['« Vraiment » invite à discuter : le voyage peut transformer, ou n’être qu’une parenthèse.', 'On peut élargir le voyage : partir loin, mais aussi découvrir près de chez soi, ou voyager par les livres.']],
      ['Plan possible', ['I. Oui, voyager change : on découvre d’autres cultures, d’autres langues, on devient plus autonome.', 'II. Mais un voyage peut ne rien changer si l’on reste entre soi, sans curiosité (tourisme rapide, photos sans rencontres).', 'III. Ce qui change, c’est le regard : un voyage, même proche ou imaginaire (la lecture), transforme si l’on s’ouvre.', 'Conclusion : le voyage change celui qui accepte d’être surpris.']],
      ['Exemples utilisables', ['Littérature : Montaigne recommande de « frotter et limer notre cervelle contre celle d’autrui ».', 'Récits de voyage, échanges scolaires, séjours linguistiques.', 'Un voyage par la lecture : un roman qui fait découvrir un pays.']],
      ['Ce qui rapporte des points', ['Une progression logique entre les parties.', 'Des exemples précis, variés, expliqués.', 'Des connecteurs et une langue correcte.']]
    ]],
    ['le jour de la rentree, le narrateur croise un eleve que personne ne semble voir', [
      ['Ce qui est demandé', ['Une suite de récit au point de départ mystérieux : un élève « invisible ».', 'Deux lectures possibles : fantastique (un fantôme, un élève d’une autre époque) ou réaliste (un élève isolé que tout le monde ignore).', 'Des émotions : curiosité, malaise, compassion.']],
      ['Construire le récit', ['Situation : la cour, le bruit de la rentrée, le narrateur un peu perdu lui aussi.', 'Rencontre : description de l’élève (gestes, regard, silence).', 'Doute : le narrateur remarque que personne ne lui parle, enquête.', 'Révélation : selon le choix, une explication surnaturelle ou la solitude d’un élève harcelé.', 'Dénouement : le narrateur agit (il lui parle, il alerte un adulte) ou garde un mystère troublant.']],
      ['Pistes de style', ['Entretenir l’hésitation entre réel et étrange (fantastique).', 'Alterner récit, description et dialogue.', 'Finir sur une phrase forte.']],
      ['Ce qui rapporte des points', ['Le respect du point de départ et la cohérence de la suite.', 'Des émotions exprimées avec justesse.', 'Une langue soignée, des paragraphes, une ponctuation du dialogue correcte.']]
    ]]
  ];

  // ═════════ BREVET — DÉVELOPPEMENT CONSTRUIT ═════════
  const DEVELOPPEMENT = [
    ['la construction europeenne depuis 1945', [
      ['Introduction', ['Situer : après la Seconde Guerre mondiale, l’Europe est ruinée et divisée.', 'Problématique : comment les Européens se sont-ils unis depuis 1945, et dans quels buts ?']],
      ['Paragraphe 1 — Faire la paix', ['La construction européenne veut rendre la guerre impossible entre la France et l’Allemagne.', 'Déclaration Schuman (9 mai 1950) et CECA (1951) : mise en commun du charbon et de l’acier.', 'Contexte de guerre froide : s’unir face au bloc de l’Est.']],
      ['Paragraphe 2 — Approfondir et s’élargir', ['Traité de Rome (1957) : la CEE, un marché commun à six pays.', 'Traité de Maastricht (1992) : l’Union européenne, la citoyenneté européenne ; euro en circulation en 2002.', 'Élargissements : 27 États membres depuis le départ du Royaume-Uni (2020).']],
      ['Paragraphe 3 — Une Union aux limites', ['Débats sur la souveraineté, Brexit, crises économiques et migratoires.', 'Mais l’UE reste un espace de paix, de libre circulation et de coopération.']],
      ['Conclusion et ce qui rapporte des points', ['Conclusion : une union d’abord économique, devenue politique, qui a garanti la paix entre ses membres.', 'Au moins trois dates, des acteurs (Schuman, Monnet) et des lieux (Rome, Maastricht).', 'Un texte rédigé d’au moins trente lignes, organisé en paragraphes avec des connecteurs.']]
    ]],
    ['la premiere guerre mondiale, une guerre totale', [
      ['Introduction', ['Situer : 1914-1918, un conflit d’abord européen devenu mondial.', 'Problématique : pourquoi la Première Guerre mondiale est-elle une guerre totale ?']],
      ['Paragraphe 1 — Une mobilisation militaire massive', ['Des millions de soldats mobilisés, y compris dans les colonies.', 'Guerre de position dans les tranchées ; Verdun (1916) symbolise la violence des combats.']],
      ['Paragraphe 2 — L’arrière mobilisé', ['L’économie tourne pour la guerre : usines d’armement, « munitionnettes ».', 'Les femmes remplacent les hommes aux champs et à l’usine ; propagande et censure.']],
      ['Paragraphe 3 — Les civils dans la guerre', ['Violences contre les civils : génocide des Arméniens (1915), occupation, bombardements.', 'Bilan : environ 10 millions de soldats morts, des millions de blessés et de « gueules cassées ».']],
      ['Conclusion et ce qui rapporte des points', ['Conclusion : une guerre totale, qui mobilise tout et frappe toute la société ; armistice du 11 novembre 1918.', 'Le vocabulaire précis : guerre totale, tranchées, front, arrière, propagande, génocide.', 'Des dates (1914, 1916, 1915, 1918), des lieux et des acteurs, dans un texte organisé.']]
    ]]
  ];

  // ═════════ BAC DE FRANÇAIS — COMMENTAIRE (textes écrits pour l'appli) ═════════
  const COMMENTAIRE = [
    ['la ville apres la pluie', [
      ['Introduction', ['Amorce : la poésie fait souvent d’un instant banal un événement.', 'Présentation : un poème de quatorze alexandrins à rimes plates, qui décrit une ville au matin après l’orage.', 'Problématique : comment le poème transforme-t-il un matin ordinaire après la pluie en une renaissance du monde et du poète ?', 'Annonce du plan : une ville transfigurée, puis un paysage qui accueille l’émotion du poète et annonce un renouveau.']],
      ['I. Une ville transfigurée par la pluie', ['A. Le ciel descend sur terre : « Les trottoirs ont gardé le ciel dans leurs flaques », un enfant « fait trembler un astre » : la métaphore rapproche le bas et le haut.', 'B. Une ville vivante : personnifications des « gouttières bavardes », des vitres qui « ont des yeux », des murs qui « ont des paupières ».', 'C. Une touche d’humour : le chat « digne comme un vieux notaire » (comparaison) donne au tableau une légèreté familière.']],
      ['II. Un paysage qui accueille l’émotion et annonce un renouveau', ['A. Le lyrisme : le « je » apparaît (« Et moi, qui marche seul ») et partage son chagrin avec la ville, dans une apostrophe (« Ô ville »).', 'B. La lumière qui revient : le soleil est un « peintre sans patience », métaphore de la création.', 'C. Une renaissance : « le monde, rincé comme un linge d’été, / Recommence à sourire » ; la conjonction « Mais » marque le passage de la tristesse à l’espoir.']],
      ['Conclusion', ['Bilan : par les images (personnifications, métaphores, comparaisons), le poème change un matin ordinaire en renaissance, et le paysage reflète puis apaise le chagrin du poète.', 'Ouverture : rapprochement possible avec la poésie de Verlaine (« Il pleure dans mon cœur / Comme il pleut sur la ville »), où la pluie accompagne au contraire la mélancolie.']],
      ['Ce qui rapporte des points', ['Des citations courtes, toujours analysées : procédé + effet.', 'Un plan qui suit des idées, pas l’ordre des vers.', 'Une introduction complète et une conclusion qui répond à la problématique.']]
    ]],
    ['le depart', [
      ['Introduction', ['Amorce : partir, c’est souvent quitter une part de soi.', 'Présentation : un récit à la troisième personne, en focalisation interne, qui raconte le départ de Lucie.', 'Problématique : comment ce récit fait-il ressentir le déchirement d’une jeune fille entre la volonté de partir et l’attachement à son village ?', 'Annonce : un départ voulu et préparé, puis un attachement qui résiste et finit par l’emporter.']],
      ['I. Un départ voulu et préparé', ['A. L’avance : Lucie est sur le quai « dès six heures moins le quart » alors que le train part à sept heures : impatience ou peur de renoncer.', 'B. Une décision affirmée : « Elle avait décidé, la veille, qu’elle ne se retournerait pas » (plus-que-parfait, répétition du verbe).', 'C. Le refus de regarder : « Lucie ne se retourna pas » ; la valise « comme un chien fidèle » est sa seule compagnie.']],
      ['II. Un attachement qui résiste et l’emporte', ['A. Le village la retient : l’odeur du pain « tenace, presque insolente, comme pour la retenir » (personnification).', 'B. La mémoire : énumération de ce qu’elle « connaissait par cœur » (la fontaine, le platane, la fenêtre de sa mère) ; le rideau qui bouge suggère la mère qui regarde.', 'C. Le déchirement final : la comparaison avec la lettre déchirée, puis la chute « Alors seulement, elle se retourna » : la décision cède.']],
      ['Conclusion', ['Bilan : par la focalisation interne, les images et la chute, le texte fait sentir le conflit intérieur d’une jeune fille.', 'Ouverture : les départs de jeunes provinciaux dans les romans du XIXe siècle (par exemple chez Balzac).']],
      ['Ce qui rapporte des points', ['L’analyse des temps (imparfait, passé simple, plus-que-parfait) et de la focalisation.', 'Les procédés nommés avec exactitude et toujours interprétés.', 'Une langue claire et des transitions entre les parties.']]
    ]],
    ['l avare et le bal', [
      ['Introduction', ['Amorce : la comédie fait rire des travers humains depuis Molière.', 'Présentation : une scène de comédie entre M. Grippel, un avare, et sa servante Toinon.', 'Problématique : comment cette scène fait-elle rire du conflit entre l’avarice et l’ambition de M. Grippel ?', 'Annonce : un avare ridicule, puis un personnage déchiré, mis à nu par la servante.']],
      ['I. Un avare ridicule', ['A. Un monologue d’indignation : exclamations (« Trois cents écus ! »), répétition, raisonnement absurde (une robe dure une saison, un écu « toute une vie »).', 'B. Le comique de mots : « Et qui paiera les chandelles ? » ; la réplique de Toinon souligne l’absurdité.', 'C. Le comique de geste et de caractère : il se tient la poitrine et pleure « Ma pauvre bourse ! » comme un être aimé.']],
      ['II. Un personnage déchiré, mis à nu par la servante', ['A. Le retournement : l’aparté révèle son calcul (un duc a « peut-être un fils à marier ») ; il passe brusquement au « Qu’elle danse beaucoup ! ».', 'B. Le conflit : la robe à payer ramène l’avarice ; le personnage oscille comme une mécanique.', 'C. Toinon, servante lucide : son aparté final nomme le conflit pour le public (« partagé entre son avarice et son ambition ») ; complicité avec les spectateurs.']],
      ['Conclusion', ['Bilan : la scène fait rire d’un caractère tiraillé, grâce aux apartés, au rythme et à une servante qui voit clair.', 'Ouverture : Harpagon dans L’Avare de Molière, autre avare dominé par son argent.']],
      ['Ce qui rapporte des points', ['Les outils du théâtre : didascalies, aparté, rythme des répliques, types de comique.', 'Des citations analysées.', 'Une conclusion qui répond à la question.']]
    ]],
    ['lettre a un jeune lecteur', [
      ['Introduction', ['Amorce : à l’ère des écrans, la place de la lecture fait débat.', 'Présentation : une lettre argumentative adressée à un jeune (« tu »), qui défend la lecture.', 'Problématique : comment cette lettre cherche-t-elle à convaincre un jeune lecteur que lire fait grandir ?', 'Annonce : une argumentation proche et vivante, puis un éloge nuancé et engagé.']],
      ['I. Une argumentation proche et vivante', ['A. Le dialogue : la lettre répond à une question du destinataire et le tutoie : relation de confiance.', 'B. La question rhétorique : « à quoi sert un ami ? » rend l’argument concret.', 'C. Les exemples et l’énumération : « tu es marin, juge, exilé, amoureux » ; antithèse entre l’écran qui donne « des réponses » et le livre qui donne « des questions ».']],
      ['II. Un éloge nuancé et engagé', ['A. L’objection réfutée : « On dira que c’est du temps perdu. Mais… » ; la lecture forme « les citoyens ».', 'B. La concession : « Certes, les livres ne rendent pas meilleur à coup sûr » rend l’auteur crédible.', 'C. La métaphore finale et l’impératif : « Ils sont des fenêtres. À toi de les ouvrir » : une invitation à agir.']],
      ['Conclusion', ['Bilan : la lettre persuade par la proximité et les images, et convainc par une argumentation qui accepte la nuance.', 'Ouverture : l’éloge de la lecture chez Montaigne ou dans les lettres de Voltaire.']],
      ['Ce qui rapporte des points', ['Distinguer convaincre (arguments) et persuader (émotions, adresse).', 'Nommer les mouvements argumentatifs : thèse, objection, concession, exemple.', 'Une langue soignée.']]
    ]]
  ];

  // ═════════ BAC DE FRANÇAIS — DISSERTATION (œuvres du programme 2026-2027) ═════════
  const intro = (sujet, pb) => ['Amorce : partir d’une idée générale ou d’une citation liée au sujet.', 'Sujet recopié ou reformulé, mots clés définis.', 'Problématique : ' + pb.charAt(0).toUpperCase() + pb.slice(1), 'Annonce du plan en une phrase.'];
  const fin = ['Une citation précise ou un épisode situé par partie au minimum.', 'Les mots du sujet repris dans chaque partie.', 'Une conclusion qui répond clairement, puis une ouverture.'];
  const DISSERTATION = [
    ['le chevalier de la charrette', [
      ['Introduction', intro('', 'l’amour est-il dans le roman une force qui élève le chevalier ou une épreuve qui le diminue ?')],
      ['I. L’amour pousse le héros à se dépasser', ['Pour Guenièvre, Lancelot affronte les épreuves les plus dures : le pont de l’Épée, les combats contre Méléagant.', 'L’amour courtois fait du chevalier un serviteur de sa dame : l’amour est la source de sa prouesse.']],
      ['II. Mais il l’expose à l’humiliation et à la soumission', ['Il monte dans la charrette d’infamie, réservée aux criminels, après une courte hésitation que la reine lui reprochera.', 'Au tournoi, il obéit à l’ordre de combattre « au pis » et accepte d’être moqué ; l’amour le rend parfois aveugle (l’extase devant les cheveux de la reine restés dans un peigne).']],
      ['III. Le roman invente un amour qui fait de l’abaissement une grandeur', ['L’humiliation acceptée devient preuve d’amour : le héros est grand parce qu’il se soumet.', 'Chrétien de Troyes invente ainsi un héros nouveau, défini par l’amour plus que par la gloire.']],
      ['Ce qui rapporte des points', fin]
    ]],
    ['pot-bouille', [
      ['Introduction', intro('', 'le roman se contente-t-il de dévoiler les secrets d’une société ou cherche-t-il aussi à la juger ?')],
      ['I. Le roman dévoile ce que la façade respectable cache', ['L’immeuble bourgeois de la rue de Choiseul, avec son grand escalier solennel, cache adultères, mariages arrangés et hypocrisie.', 'Octave Mouret, nouveau venu, sert de regard qui découvre peu à peu les coulisses.']],
      ['II. Ce dévoilement est aussi une critique', ['La cour intérieure où les domestiques déversent ragots et ordures inverse la façade : Zola juge la morale bourgeoise.', 'Les mères qui « placent » leurs filles (Mme Josserand) et la bonne Adèle, abandonnée de tous, montrent la violence sociale.']],
      ['III. Le roman fait réfléchir le lecteur', ['La satire et l’ironie invitent le lecteur bourgeois à se reconnaître.', 'Le naturalisme prétend observer comme un savant, mais l’observation devient un réquisitoire.']],
      ['Ce qui rapporte des points', fin.concat(['Voie technologique : l’œuvre au programme est Thérèse Raquin, pas Pot-Bouille.'])]
    ]],
    ['pluie et vent sur telumee miracle', [
      ['Introduction', intro('', 'se souvenir aide-t-il les personnages à habiter le monde, ou les enferme-t-il dans le passé ?')],
      ['I. La mémoire transmise donne des racines et du courage', ['Télumée raconte la lignée des femmes Lougandor ; sa grand-mère Reine Sans Nom lui transmet sagesse, contes et dignité.', 'Le récit ancre les personnages dans la Guadeloupe et dans l’histoire de l’esclavage et de ses suites.']],
      ['II. Mais le passé pèse aussi, avec ses blessures', ['La misère, le travail dans les champs de canne, l’abandon par Élie : la mémoire est aussi celle des souffrances.', 'Certains personnages sont écrasés par le malheur et le désespoir.']],
      ['III. Raconter devient une manière de rester debout', ['Le récit à la première personne fait de la mémoire une force : Télumée se tient « debout » face aux épreuves.', 'Le roman tisse les mémoires individuelles et collectives pour habiter le monde.']],
      ['Ce qui rapporte des points', fin]
    ]],
    ['cahier de douai', [
      ['Introduction', intro('', 'les poèmes expriment-ils seulement un désir de liberté, ou inventent-ils aussi une nouvelle manière d’écrire ?')],
      ['I. Un jeune poète qui crie son besoin de liberté', ['Les fugues et la route : « Ma Bohème », « Au Cabaret-Vert » ; la liberté des sens dans « Sensation ».', 'La révolte contre l’ordre et la guerre : « Le Mal », « Le Dormeur du val », « Rages de Césars ».']],
      ['II. Une liberté qui passe par le travail des formes', ['Rimbaud reprend le sonnet et l’alexandrin, mais les bouscule (enjambements, familiarités, images inattendues).', 'L’ironie et le jeu : « On n’est pas sérieux, quand on a dix-sept ans » (« Roman »).']],
      ['III. L’émancipation devient création poétique', ['La liberté de vivre se change en liberté d’écrire : le poète invente sa propre voix.', 'Le recueil annonce le « dérèglement » poétique des œuvres suivantes.']],
      ['Ce qui rapporte des points', fin]
    ]],
    ['la rage de l expression', [
      ['Introduction', intro('', 'le poème est-il un résultat achevé ou le récit d’une recherche jamais terminée ?')],
      ['I. Le poète montre ses essais et ses hésitations', ['« Le Carnet du bois de pins » et « Notes prises pour un oiseau » donnent à lire brouillons, reprises, ratures.', 'Ponge cherche le mot juste pour dire l’objet (le mimosa, la guêpe, l’œillet).']],
      ['II. Mais cette recherche produit de vrais poèmes', ['Des formules frappantes et des trouvailles naissent du travail.', 'Le lecteur assiste à la fabrication d’un sens.']],
      ['III. La recherche elle-même devient l’œuvre', ['Ponge refuse la poésie toute faite : l’atelier du poète est l’œuvre.', 'La « rage » de l’expression est une exigence d’exactitude.']],
      ['Ce qui rapporte des points', fin]
    ]],
    ['mes forets', [
      ['Introduction', intro('', 'la nature est-elle un simple paysage ou devient-elle un miroir de l’intime ?')],
      ['I. La forêt est d’abord un paysage observé', ['Arbres, écorces, saisons, lumière : la poète décrit précisément le monde végétal.', 'Une attention écologique à la fragilité de la nature.']],
      ['II. Elle reflète les émotions et les questions de la poète', ['La forêt accueille le deuil, la mémoire, le passage du temps.', 'Les images naturelles disent l’intime sans le nommer directement.']],
      ['III. Nature et intime se répondent jusqu’à se confondre', ['Le possessif du titre (« Mes forêts ») fait de la forêt un espace intérieur.', 'La poésie relie l’humain et le vivant : habiter le monde autrement.']],
      ['Ce qui rapporte des points', fin.concat(['Cite précisément des vers de ton édition : c’est indispensable pour ce recueil récent.'])]
    ]],
    ['discours de la servitude volontaire', [
      ['Introduction', intro('', 'le peuple obéit-il parce qu’il est forcé ou parce qu’il consent ?')],
      ['I. La servitude semble imposée par le tyran', ['La force, la peur, les armes semblent expliquer l’obéissance.', 'La Boétie décrit les ruses du pouvoir : jeux, spectacles, festins qui endorment le peuple.']],
      ['II. Mais le texte montre qu’elle repose sur le consentement', ['Le tyran n’a de puissance que celle qu’on lui donne : un seul ne peut rien contre tous.', 'La coutume habitue à servir ; une chaîne de complices profite du pouvoir et le soutient.']],
      ['III. Défendre la liberté, c’est cesser de servir', ['La formule célèbre : « Soyez résolus de ne servir plus, et vous voilà libres. »', 'Pas besoin de violence : il suffit de retirer son soutien ; la liberté doit être défendue et entretenue.']],
      ['Ce qui rapporte des points', fin]
    ]],
    ['entretiens sur la pluralite des mondes', [
      ['Introduction', intro('', 'peut-on transmettre des savoirs sérieux par la conversation et le plaisir ?')],
      ['I. Une science expliquée avec légèreté', ['Des conversations nocturnes dans un parc entre le philosophe et une marquise, sur plusieurs soirées.', 'Le ton galant, l’humour et les comparaisons (l’univers comparé à la machinerie d’un opéra).']],
      ['II. Le plaisir sert un vrai savoir', ['Fontenelle expose le système de Copernic et l’hypothèse d’autres mondes habités.', 'La marquise pose de bonnes questions : elle apprend en raisonnant.']],
      ['III. Le goût de la science naît du plaisir de comprendre', ['Vulgariser, c’est rendre la science accessible à ceux qui ne sont pas savants, notamment aux femmes.', 'Une œuvre qui annonce l’esprit des Lumières : la raison partagée.']],
      ['Ce qui rapporte des points', fin]
    ]],
    ['lettres d une peruvienne', [
      ['Introduction', intro('', 'le regard d’une étrangère permet-il de découvrir ce que les Français ne voient plus chez eux ?')],
      ['I. Un regard neuf qui découvre un monde inconnu', ['Zilia, princesse inca enlevée puis emmenée en France, écrit à Aza, son fiancé.', 'Elle découvre la langue, les objets, les mœurs : tout l’étonne.']],
      ['II. Ce regard étonné devient critique', ['Elle juge le luxe, la vanité, les apparences et la politesse sans sincérité.', 'Elle dénonce l’éducation et la condition des femmes.']],
      ['III. Il invite le lecteur à voir autrement', ['Le roman épistolaire fait partager ce décentrement au lecteur.', 'Zilia choisit l’indépendance et l’amitié plutôt que le mariage avec Déterville : une conclusion audacieuse pour 1747.']],
      ['Ce qui rapporte des points', fin.concat(['Rapprochement possible : les Lettres persanes de Montesquieu (1721) utilisent le même procédé du regard étranger.'])]
    ]],
    ['le menteur', [
      ['Introduction', intro('', 'le mensonge sert-il seulement à faire rire, ou révèle-t-il aussi quelque chose des personnages et du théâtre ?')],
      ['I. Le mensonge fait rire et fait avancer l’intrigue', ['Dorante invente des exploits guerriers et une fête somptueuse sur l’eau ; son valet Cliton commente.', 'Les quiproquos (confusion entre Clarice et Lucrèce) relancent sans cesse l’action.']],
      ['II. Il révèle les désirs et les faiblesses', ['Dorante ment pour plaire et pour échapper au mariage voulu par son père Géronte.', 'Le père, trompé, souffre : le mensonge a un prix.']],
      ['III. Il devient une réflexion sur le théâtre', ['Le menteur est un auteur et un acteur : il invente des récits qui fascinent son public.', 'La comédie célèbre l’imagination tout en montrant ses dangers.']],
      ['Ce qui rapporte des points', fin]
    ]],
    ['on ne badine pas avec l amour', [
      ['Introduction', intro('', 'les mots échangés sont-ils un simple jeu de séduction ou une arme qui blesse ?')],
      ['I. La parole est d’abord un jeu brillant', ['Perdican et Camille rivalisent d’esprit ; le chœur et les personnages grotesques (Blazius, Bridaine) font rire.', 'Le badinage amoureux est un duel verbal.']],
      ['II. Mais ce jeu blesse et fait souffrir', ['Camille, sortie du couvent, se méfie de l’amour ; Perdican, par dépit, séduit Rosette pour rendre Camille jalouse.', 'La célèbre tirade de Perdican oppose aux mensonges des hommes la valeur de l’amour.']],
      ['III. On ne joue pas impunément avec les sentiments', ['Rosette, victime innocente du jeu, meurt.', 'Le titre devient une leçon : la pièce passe de la comédie au drame.']],
      ['Ce qui rapporte des points', fin]
    ]],
    ['pour un oui ou pour un non', [
      ['Introduction', intro('', 'une simple intonation suffit-elle à briser une amitié, ou révèle-t-elle des conflits plus profonds ?')],
      ['I. La dispute naît d’un détail minuscule', ['H2 reproche à H1 une phrase : « C’est bien… ça », dite avec une certaine intonation.', 'Le prétexte paraît ridicule, ce qui crée un comique d’absurde.']],
      ['II. Ce détail révèle des blessures anciennes', ['Derrière l’intonation, un sentiment de condescendance et de supériorité.', 'Deux visions de la vie s’affrontent (réussite sociale ou retrait, poésie).']],
      ['III. Le théâtre montre la puissance cachée des mots', ['Sarraute fait entendre les « tropismes », mouvements infimes sous les paroles.', 'Les voisins appelés comme juges ne comprennent pas : le langage ordinaire cache des violences invisibles.']],
      ['Ce qui rapporte des points', fin]
    ]]
  ];

  // ═════════ PHILOSOPHIE — DISSERTATION ═════════
  const ph = (analyse, pb, I, II, III, concl) => [['Analyse du sujet', analyse], ['Problématique', [pb]], ['I.', I], ['II.', II], ['III.', III], ['Conclusion et ce qui rapporte des points', [concl, 'Définir les termes dès l’introduction ; une référence philosophique expliquée par partie ; des exemples précis ; des transitions qui montrent la progression.']]];
  const PHILO = [
    ['la science doit-elle etre utile', ph(['« Science » : connaissance rationnelle, démontrée ou vérifiée. « Utile » : qui sert à un besoin, à une technique. « Doit-elle » : est-ce sa fin, ou une obligation morale ?'],
      'La valeur de la science tient-elle à ses applications, ou à la connaissance elle-même ?',
      ['Oui, la science sert l’humanité : Bacon (« savoir, c’est pouvoir »), Descartes qui veut nous rendre « comme maîtres et possesseurs de la nature » (Discours de la méthode, VI) ; médecine, vaccins.'],
      ['Mais la science naît de l’étonnement et cherche le vrai pour lui-même : Aristote (Métaphysique, A) ; Poincaré : le savant étudie la nature parce qu’il y prend plaisir. Les découvertes « inutiles » deviennent souvent utiles plus tard.'],
      ['Elle doit surtout être responsable : la puissance des applications impose des limites (Jonas, Le Principe responsabilité) ; l’utilité ne suffit pas, il faut juger les fins.'],
      'Conclusion : la science n’a pas à être utile pour avoir de la valeur, mais ses usages doivent être utiles et responsables.')],
    ['l artiste sait-il ce qu il fait', ph(['« L’artiste » : celui qui crée une œuvre. « Savoir ce qu’il fait » : avoir un plan, une intention, une maîtrise, et pouvoir l’expliquer.'],
      'La création artistique relève-t-elle d’une maîtrise consciente ou d’une part d’inspiration qui échappe à l’artiste ?',
      ['L’artiste maîtrise une technique et un projet : métier, apprentissage, travail (les esquisses, les brouillons).'],
      ['Mais il ne sait pas tout : Platon (Ion) parle d’inspiration divine ; Kant (Critique de la faculté de juger, § 46) : le génie ne peut expliquer comment il produit ses œuvres.'],
      ['Il découvre ce qu’il fait en le faisant : Alain (Système des beaux-arts) montre que l’idée vient à l’artiste en travaillant ; l’œuvre dépasse l’intention.'],
      'Conclusion : l’artiste sait ce qu’il cherche, mais l’œuvre lui apprend ce qu’il a fait.')],
    ['peut-on etre libre sans les autres', ph(['« Libre » : ne pas être contraint, ou se déterminer soi-même. « Sans les autres » : seul, ou sans leur aide, ou sans leur contrôle.'],
      'Autrui est-il un obstacle à ma liberté ou la condition de celle-ci ?',
      ['Les autres semblent limiter ma liberté : regard, jugement, lois ; Sartre (Huis clos) : « l’enfer, c’est les autres ».'],
      ['Mais seul, je ne suis pas libre : Aristote, l’homme est un animal politique ; on apprend à parler, penser, choisir grâce aux autres ; Robinson perd peu à peu ses repères.'],
      ['La liberté se construit avec les autres : Rousseau (Du contrat social), la liberté civile obéit à la loi qu’on s’est donnée ; Hegel, la reconnaissance par autrui.'],
      'Conclusion : on n’est pas libre sans les autres, mais avec eux, dans des lois communes.')],
    ['le travail nous rend-il meilleurs', ph(['« Travail » : activité productive, souvent pénible, qui transforme la nature. « Meilleurs » : plus habiles, plus moraux, plus humains.'],
      'Le travail perfectionne-t-il l’être humain ou peut-il le diminuer ?',
      ['Oui, il forme : Hegel (dialectique du maître et de l’esclave), l’esclave se forme en travaillant ; Kant : l’homme doit travailler pour développer ses talents.'],
      ['Mais il peut aliéner : Marx (Manuscrits de 1844), le travail aliéné rend l’ouvrier étranger à lui-même ; Nietzsche (Aurore) y voit « la meilleure des polices ».'],
      ['Tout dépend du travail : Arendt distingue travail, œuvre et action ; un travail qui a du sens, choisi, reconnu, peut rendre meilleur.'],
      'Conclusion : le travail ne rend pas meilleur en lui-même ; il le fait quand il est une œuvre et non une servitude.')],
    ['la verite est-elle toujours bonne a dire', ph(['« Vérité » : ce qui est conforme au réel. « Bonne à dire » : moralement juste, utile, opportune. « Toujours » invite à chercher des exceptions.'],
      'Faut-il dire la vérité en toutes circonstances, même quand elle blesse ou met en danger ?',
      ['Oui : Kant (D’un prétendu droit de mentir par humanité, 1797) refuse tout mensonge, même pour sauver un ami ; la vérité fonde la confiance.'],
      ['Mais certaines vérités nuisent : Benjamin Constant répond à Kant que l’on ne doit la vérité qu’à ceux qui y ont droit ; Platon (République) admet le mensonge utile des gouvernants ; Molière oppose Alceste et Philinte (Le Misanthrope).'],
      ['La question est la manière : dire vrai avec tact, au bon moment ; distinguer mentir et se taire.'],
      'Conclusion : la vérité n’est pas toujours bonne à dire n’importe comment, mais le mensonge n’est jamais un droit.')],
    ['faut-il craindre la technique', ph(['« Technique » : ensemble des moyens que l’homme invente pour agir sur la nature. « Craindre » : redouter un danger, mais aussi respecter une puissance.'],
      'La technique est-elle un danger pour l’humanité ou un moyen de son émancipation ?',
      ['La technique libère : elle soulage, soigne, protège (Descartes, la médecine).'],
      ['Mais elle peut dominer l’homme : Heidegger (La question de la technique) ; armes nucléaires, atteintes à la nature, dépendance aux écrans.'],
      ['Il faut une crainte lucide : Jonas propose une « heuristique de la peur » ; Bergson réclame un « supplément d’âme » (Les Deux Sources de la morale et de la religion).'],
      'Conclusion : il ne faut pas craindre la technique en elle-même, mais l’usage sans sagesse de sa puissance.')],
    ['le bonheur est-il une affaire privee', ph(['« Bonheur » : satisfaction durable et complète. « Affaire privée » : qui regarde chacun, où l’État ne doit pas intervenir.'],
      'Le bonheur ne dépend-il que de chacun, ou la société a-t-elle un rôle à jouer ?',
      ['Oui, chacun définit son bonheur : Épicure (Lettre à Ménécée) le cherche dans la sagesse personnelle ; Kant : le bonheur est un « idéal de l’imagination », différent pour chacun.'],
      ['Mais il dépend aussi de la société : Aristote (Éthique à Nicomaque) lie le bonheur à la vie dans la cité ; la Déclaration d’indépendance américaine (1776) parle de « la recherche du bonheur ».'],
      ['L’État ne doit pas imposer un bonheur (danger du paternalisme selon Kant), mais garantir les conditions : sécurité, santé, éducation, libertés.'],
      'Conclusion : le bonheur est une affaire privée, rendue possible par une affaire publique.')],
    ['peut-on se connaitre soi-meme', ph(['« Se connaître » : savoir qui l’on est, ses désirs, son caractère. « Soi-même » : le sujet est à la fois celui qui connaît et ce qui est connu.'],
      'L’esprit peut-il se saisir lui-même avec certitude, ou une part de nous nous échappe-t-elle ?',
      ['Oui : « Connais-toi toi-même » (Socrate) ; Descartes, « je pense, donc je suis » : la conscience se saisit avec certitude.'],
      ['Mais le moi est insaisissable : Hume ne trouve en lui qu’un « faisceau de perceptions » ; Freud : « le moi n’est pas maître dans sa propre maison » ; Pascal, « Qu’est-ce que le moi ? ».'],
      ['On se connaît par ses actes et par les autres : Sartre, l’homme se définit par ce qu’il fait ; la connaissance de soi est une tâche jamais finie.'],
      'Conclusion : on peut apprendre à se connaître, mais jamais complètement : c’est un travail de toute une vie.')],
    ['l etat est-il l ennemi de la liberte', ph(['« État » : pouvoir politique organisé sur un territoire, qui fait les lois et détient la force. « Liberté » : faire ce que l’on veut, ou vivre sans domination.'],
      'L’État limite-t-il nécessairement la liberté, ou en est-il la garantie ?',
      ['L’État contraint : lois, impôts, police ; certains États oppriment (dictatures) ; les anarchistes voient en lui un ennemi.'],
      ['Mais sans État, la liberté est menacée par la violence : Hobbes (Léviathan) ; Spinoza (Traité théologico-politique, XX) : « la fin de l’État est en réalité la liberté ».'],
      ['L’État protège la liberté s’il est limité : Montesquieu (De l’esprit des lois), séparation des pouvoirs ; État de droit, droits fondamentaux, contre-pouvoirs.'],
      'Conclusion : l’État n’est pas l’ennemi de la liberté quand il est soumis au droit ; il le devient quand il échappe à tout contrôle.')],
    ['avons-nous des devoirs envers la nature', ph(['« Devoirs » : obligations morales. « Envers la nature » : la nature serait-elle un sujet à respecter, ou seulement un moyen ?'],
      'La nature mérite-t-elle d’être respectée pour elle-même, ou seulement pour l’homme ?',
      ['Une tradition fait de la nature un objet : Descartes (« maîtres et possesseurs », les animaux-machines) ; seuls les êtres raisonnables ont des droits et des devoirs.'],
      ['Mais nous avons au moins des devoirs indirects : Kant, la cruauté envers les animaux endurcit l’homme ; protéger la nature, c’est protéger les générations futures (Jonas).'],
      ['Certains défendent des devoirs directs : Aldo Leopold (Almanach d’un comté des sables) et l’« éthique de la terre » ; la souffrance animale compte.'],
      'Conclusion : quelle que soit la réponse sur le statut de la nature, nos devoirs envers les vivants et les générations futures nous engagent.')],
    ['le langage trahit-il la pensee', ph(['« Trahir » : déformer, mal rendre, mais aussi révéler malgré soi. « Pensée » : activité de l’esprit.'],
      'Les mots déforment-ils ce que nous pensons, ou sont-ils la condition même de la pensée ?',
      ['Oui, le langage déforme : Bergson (Le Rire), les mots sont des étiquettes générales qui manquent l’individuel ; l’ineffable des émotions.'],
      ['Mais sans mots, pas de pensée claire : Hegel, « c’est dans les mots que nous pensons » ; l’ineffable n’est qu’une pensée obscure.'],
      ['Le langage peut trahir au sens de révéler : lapsus (Freud) ; il faut travailler son expression pour être fidèle à sa pensée.'],
      'Conclusion : le langage ne trahit pas la pensée par nature ; il la forme, et la trahit quand on le manie mal.')],
    ['une croyance peut-elle etre raisonnable', ph(['« Croyance » : adhésion à une idée sans preuve complète. « Raisonnable » : conforme à la raison, mesuré, justifiable.'],
      'Peut-on croire sans savoir sans renoncer à la raison ?',
      ['La raison semble exclure la croyance : Descartes, douter de tout ce qui n’est pas certain ; Hume : le sage proportionne sa croyance à l’évidence.'],
      ['Mais nous croyons sans cesse raisonnablement : témoignages, sciences que nous ne vérifions pas nous-mêmes ; Pascal, « le cœur a ses raisons que la raison ne connaît point ».'],
      ['Certaines croyances dépassent le savoir sans contredire la raison : Kant a dû « abolir le savoir pour faire place à la croyance » (Critique de la raison pure) ; une croyance raisonnable reste ouverte à la critique.'],
      'Conclusion : une croyance est raisonnable si elle connaît ses limites, s’appuie sur des raisons et accepte l’examen.')]
  ];


  // ═════════ SES — DISSERTATION (v10.23) ═════════
  const ses = (pb, I, II, docs) => [['Analyse du sujet et problématique', [pb]], ['I.', I], ['II.', II], ['Ce qui rapporte des points', ['Une introduction : accroche, définition des termes, problématique, annonce du plan.', 'Des paragraphes AEI (affirmation, explication, illustration) qui exploitent les documents du dossier : ' + docs, 'Une conclusion qui répond au sujet ; 2 points sur 20 pour la maîtrise de la langue.']]];
  const SES = [
    ['montrez que le progres technique est une source de la croissance economique', ses(
      'Sujet « Montrez que » : pas de débat, on démontre. Définir progrès technique (innovations de produit, de procédé, d’organisation) et croissance (hausse durable du PIB réel). Problématique : par quels mécanismes le progrès technique augmente-t-il durablement la production ?',
      ['I. Le progrès technique augmente la productivité des facteurs.', 'A. Il explique la plus grande partie de la croissance : c’est la productivité globale des facteurs, le « résidu » de Solow.', 'B. Les innovations de procédé (automatisation, numérique) permettent de produire plus avec autant de travail et de capital.', 'C. Les gains de productivité baissent les prix ou augmentent les salaires, ce qui soutient la demande.'],
      ['II. Il entretient une croissance endogène et renouvelle l’économie.', 'A. L’investissement en recherche et en capital humain crée des externalités positives (Romer, Lucas) : le savoir profite à tous.', 'B. Les institutions (brevets, droits de propriété) incitent à innover.', 'C. La destruction créatrice (Schumpeter) fait naître de nouveaux produits et de nouveaux secteurs.'],
      'courbes de PGF, dépenses de recherche et développement en % du PIB, nombre de brevets.')],
    ['comment les pouvoirs publics peuvent-ils lutter contre le chomage', ses(
      'Définir chômage (BIT) et pouvoirs publics (État, collectivités, institutions européennes). Problématique : quelles politiques choisir selon les causes du chômage, et avec quelles limites ?',
      ['I. Contre le chômage conjoncturel : soutenir la demande.', 'A. L’insuffisance de la demande anticipée freine l’embauche (Keynes).', 'B. Relance budgétaire (dépenses publiques, baisse d’impôts) et baisse des taux de la BCE.', 'C. Limites : contrainte des règles européennes, endettement, fuite par les importations.'],
      ['II. Contre le chômage structurel : agir sur le fonctionnement du marché du travail.', 'A. Baisser le coût du travail peu qualifié (allègements de cotisations).', 'B. Former pour réduire les problèmes d’appariement.', 'C. Flexibiliser le marché du travail, avec un risque de précarisation ; exemples : contrats aidés, réforme de l’assurance chômage.'],
      'taux de chômage par diplôme, emplois vacants, coût des allègements de cotisations.')],
    ['quels sont les fondements du commerce international', ses(
      'Sujet ouvert qui attend les explications des échanges. Définir commerce international (échanges de biens et services entre résidents de pays différents). Problématique : pourquoi les pays échangent-ils, et pourquoi échangent-ils souvent des produits semblables ?',
      ['I. Les différences entre pays expliquent la spécialisation.', 'A. Avantages comparatifs (Ricardo) : exemple du vin et du drap.', 'B. Dotations factorielles (HOS) : travail, capital, ressources naturelles.', 'C. Différences technologiques.'],
      ['II. Les échanges entre pays comparables s’expliquent par d’autres facteurs.', 'A. Différenciation des produits et goût pour la variété : commerce intra-branche (voitures entre France et Allemagne).', 'B. Économies d’échelle.', 'C. Stratégies des firmes multinationales et chaînes de valeur mondiales (DIPP), compétitivité hors-prix.'],
      'part du commerce intra-branche, taux d’ouverture, exemple d’une chaîne de valeur (smartphone, avion).')],
    ['comment la mobilite sociale peut-elle s expliquer', ses(
      'Définir mobilité sociale (intergénérationnelle, observée et relative). Problématique : quels facteurs expliquent que les individus changent, ou non, de position sociale par rapport à leurs parents ?',
      ['I. Des facteurs structurels et scolaires.', 'A. L’évolution de la structure des emplois (tertiarisation, hausse des cadres) crée une mobilité structurelle.', 'B. L’élévation du niveau de formation ouvre l’accès à des positions plus élevées.', 'C. Mais le paradoxe d’Anderson limite ce rôle.'],
      ['II. Des facteurs familiaux.', 'A. Le capital économique, culturel et social des parents (Bourdieu) favorise ou freine la réussite.', 'B. Les configurations familiales (taille de la fratrie, rang, recompositions) comptent.', 'C. La mobilité reste inégale : la fluidité sociale progresse peu.'],
      'tables de destinée et de recrutement (enquête FQP de l’INSEE), part des diplômés du supérieur selon l’origine sociale.')],
    ['dans quelle mesure les instruments de l action publique permettent-ils de faire face aux problemes environnementaux', ses(
      '« Dans quelle mesure » invite à montrer l’efficacité, puis les limites. Définir instruments (réglementation, taxation, quotas, subventions) et problèmes environnementaux (externalités négatives, atteintes à des biens communs comme le climat). Problématique : ces instruments suffisent-ils à résoudre des problèmes qui dépassent les frontières ?',
      ['I. Des instruments qui corrigent les défaillances du marché.', 'A. La réglementation impose des normes (émissions des véhicules).', 'B. La taxation applique le principe pollueur-payeur (taxe carbone).', 'C. Le marché de quotas (SEQE-UE) plafonne les émissions ; les subventions encouragent la rénovation.'],
      ['II. Des limites importantes.', 'A. Chaque instrument a des défauts : rigidité, inégalités et rejet social (mouvement des Gilets jaunes en 2018), prix instable des quotas, effets d’aubaine.', 'B. Le climat est un bien commun mondial : passagers clandestins et négociations difficiles (accord de Paris).', 'C. Il faut combiner les instruments et les accompagner socialement.'],
      'évolution des émissions de gaz à effet de serre, prix du quota de CO₂, recettes de la taxe carbone.')]
  ];

  // ═════════ HGGSP — DISSERTATION (v10.24) ═════════
  const hg = (pb, I, II, III, ex) => [['Analyse du sujet et problématique', [pb]], ['I.', I], ['II.', II], ['III.', III], ['Ce qui rapporte des points', ['Une introduction complète : accroche, définitions, bornes chronologiques et spatiales, problématique, annonce du plan.', 'Des exemples précis, datés et localisés : ' + ex, 'Une conclusion qui répond ; la maîtrise de la langue compte dans la note.']]];
  const HGGSP = [
    ['faire la paix : un defi permanent depuis 1945', hg('Bornes : depuis 1945, création de l’ONU. Définir paix (absence de guerre, mais aussi ordre durable et juste) et « défi permanent ». Problématique : les outils créés depuis 1945 ont-ils permis d’établir une paix durable ?',
      ['I. Des outils inédits pour faire la paix.', 'A. L’ONU et la sécurité collective : Conseil de sécurité, Casques bleus.', 'B. La justice internationale : Nuremberg, tribunaux pénaux, CPI (2002).', 'C. La construction européenne : déclaration Schuman (1950), paix durable entre anciens ennemis.'],
      ['II. Des échecs face aux nouvelles formes de guerre.', 'A. La paralysie du Conseil de sécurité (veto) pendant la guerre froide et aujourd’hui (Syrie, Ukraine).', 'B. Les guerres irrégulières et le terrorisme (Al-Qaïda, Daech) échappent aux traités entre États.', 'C. Échecs des Casques bleus (Rwanda, 1994 ; Srebrenica, 1995).'],
      ['III. Une paix à reconstruire sans cesse.', 'A. Le Moyen-Orient : accords d’Oslo (1993) et échec du processus de paix.', 'B. Le retour de la guerre interétatique en Europe (Ukraine, 2022).', 'C. Une paix qui suppose aussi développement, justice et reconstruction.'],
      'Charte de l’ONU (1945), Oslo (1993), Ukraine (2022), CPI (2002).')],
    ['la guerre a-t-elle change de visage depuis 1945', hg('Définir guerre (Clausewitz : continuation de la politique par d’autres moyens), guerre interétatique, guerre irrégulière, guerre hybride. Problématique : la guerre interétatique a-t-elle laissé place à de nouvelles formes de conflits ?',
      ['I. La guerre interétatique recule après 1945 sans disparaître.', 'A. La dissuasion nucléaire empêche l’affrontement direct entre grandes puissances.', 'B. Des guerres interétatiques persistent : guerres israélo-arabes, guerre du Golfe (1991).', 'C. La guerre froide se déplace dans des conflits périphériques (Corée, Vietnam).'],
      ['II. Les guerres irrégulières se multiplient.', 'A. Guerres de décolonisation et guérillas.', 'B. Terrorisme : 11 septembre 2001, Daech (2014).', 'C. Les États peinent à gagner ces guerres (Afghanistan, Irak).'],
      ['III. De nouvelles formes et le retour de la haute intensité.', 'A. Guerres hybrides : cyberattaques, désinformation.', 'B. Nouveaux espaces : cyberespace, espace.', 'C. Le retour de la guerre de haute intensité en Ukraine (2022).'],
      'Clausewitz, guerre du Golfe (1991), 11 septembre 2001, Ukraine (2022).')],
    ['la connaissance, un enjeu de puissance depuis le xxe siecle', hg('Définir connaissance (savoirs scientifiques, techniques, informations organisées) et puissance. Bornes : XXe-XXIe siècles. Problématique : pourquoi et comment la maîtrise de la connaissance est-elle devenue un instrument de puissance ?',
      ['I. Produire des connaissances, un atout de puissance.', 'A. Recherche et universités : classement de Shanghai, attractivité.', 'B. Connaissance et puissance militaire : projet Manhattan.', 'C. Puissances émergentes de la connaissance : l’Inde des ingénieurs.'],
      ['II. Contrôler et capter les savoirs.', 'A. Espionnage scientifique pendant la guerre froide.', 'B. Fuite des cerveaux et compétition pour les talents.', 'C. Censure et contrôle de l’information.'],
      ['III. Le cyberespace, nouveau champ de rivalités et de coopération.', 'A. Puissance des acteurs privés (GAFAM) et souveraineté numérique (RGPD).', 'B. Cyberattaques et désinformation (Stuxnet, ingérences).', 'C. Coopérations : convention de Budapest (2001).'],
      'projet Manhattan, Shanghai (2003), Stuxnet (2010), RGPD (2018).')],
    ['le patrimoine, un enjeu de tensions et de rivalites', hg('Définir patrimoine (héritage matériel, immatériel ou naturel transmis) et patrimonialisation. Problématique : pourquoi le patrimoine, censé rassembler, est-il aussi source de tensions ?',
      ['I. Un enjeu de rivalités entre États.', 'A. Inscriptions au patrimoine mondial : prestige et soft power.', 'B. Sites disputés : Préah Vihéar.', 'C. Diplomatie culturelle : Louvre Abu Dhabi (2017).'],
      ['II. Un objet de conflits.', 'A. Destructions volontaires : Bamiyan (2001), Palmyre (2015).', 'B. Protection en temps de guerre : convention de La Haye (1954), jugement de la CPI sur Tombouctou (2016).', 'C. Pillages et restitutions.'],
      ['III. Un enjeu de débats dans les sociétés.', 'A. Restitutions : rapport Sarr-Savoy (2018), œuvres rendues au Bénin (2021).', 'B. Tourisme de masse : Venise.', 'C. Valorisation et émotion : Notre-Dame (2019-2024).'],
      'Bamiyan (2001), Palmyre (2015), Bénin (2021), Notre-Dame (2019).')],
    ['l environnement, un enjeu des relations internationales depuis 1972', hg('Bornes : 1972, conférence de Stockholm. Définir environnement et relations internationales. Problématique : comment l’environnement est-il devenu un objet de coopération mais aussi de rivalités entre États ?',
      ['I. Une prise de conscience mondiale.', 'A. Stockholm et le rapport Meadows (1972).', 'B. Le développement durable : rapport Brundtland (1987), Rio (1992).', 'C. L’expertise scientifique : le GIEC (1988).'],
      ['II. Une coopération difficile.', 'A. Kyoto (1997), limité par l’absence des États-Unis.', 'B. L’accord de Paris (2015) : universel mais aux engagements insuffisants.', 'C. Les revirements américains.'],
      ['III. De nouvelles rivalités.', 'A. Ressources et tensions : eau du Nil, minerais de la transition.', 'B. Justice climatique entre Nord et Sud (pertes et dommages).', 'C. La Chine, premier émetteur et puissance des énergies renouvelables.'],
      'Stockholm (1972), Rio (1992), Kyoto (1997), Paris (2015).')],
    ['le cyberespace, entre conflictualite et cooperation', hg('Définir cyberespace (réseaux, infrastructures et données), conflictualité et coopération. Problématique : le cyberespace est-il d’abord un espace de rivalités ou peut-il être régulé ?',
      ['I. Un espace stratégique.', 'A. Des infrastructures matérielles : câbles sous-marins, serveurs.', 'B. Des acteurs puissants : États et GAFAM.', 'C. Un enjeu de souveraineté.'],
      ['II. Un espace de conflictualité.', 'A. Cyberattaques : Stuxnet (2010).', 'B. Désinformation et ingérences électorales.', 'C. Cybercriminalité et rançongiciels.'],
      ['III. Des tentatives de coopération et de régulation.', 'A. Convention de Budapest (2001).', 'B. Règles européennes : RGPD (2018).', 'C. Agences nationales : ANSSI (2009), Viginum (2021).'],
      'Stuxnet (2010), Budapest (2001), RGPD (2018), ANSSI (2009).')]
  ];
  // ═════════ HLP — ESSAIS (v10.25) ═════════
  // Pistes de corrigé : l'essai de HLP vaut 10 points ; on attend une réflexion personnelle nourrie de références des deux disciplines.
  const hl = (pb, I, II, III, refs) => [['Analyse du sujet et problématique', [pb]], ['I.', I], ['II.', II], ['III.', III], ['Ce qui rapporte des points', ['Une question reformulée et un problème posé dès l’introduction.', 'Des références précises et expliquées, en littérature ET en philosophie : ' + refs, 'Une conclusion qui prend position ; la langue compte dans la note.']]];
  const HLP = [
    ['l education peut-elle rendre libre', hl('Définir éducation (transmission de savoirs, de valeurs, formation du jugement) et liberté (autonomie, pouvoir de penser par soi-même). Problème : ce qui vient des autres peut-il rendre autonome ?',
      ['Oui : l’éducation donne les moyens de la liberté. Kant : les Lumières, c’est oser penser par soi-même. Condorcet : un peuple instruit peut être libre.'],
      ['Mais elle peut conformer et reproduire : Bourdieu (Les Héritiers), l’éducation brutale de Vallès (L’Enfant), la condition féminine transmise selon Beauvoir.'],
      ['Elle libère si elle transmet un monde que l’élève pourra renouveler (Arendt) et si l’élève s’en saisit : Julien Sorel, Rastignac, les transfuges (Ernaux).'],
      'Kant, Condorcet, Arendt, Bourdieu ; Rousseau (Émile), Stendhal, Balzac, Vallès, Beauvoir, Ernaux.')],
    ['la litterature permet-elle d exprimer ce que l on ressent', hl('Définir exprimer (rendre extérieur, donner forme) et ressentir (émotions, sensations). Problème : les mots trahissent-ils l’intime ou lui donnent-ils forme ?',
      ['Oui : le lyrisme romantique dit les émotions (Lamartine, « Le Lac » ; Musset ; Hugo, Les Contemplations).'],
      ['Mais le langage reste général et l’intime résiste aux mots ; Pascal : « le cœur a ses raisons… » ; Baudelaire doit inventer des images pour le spleen.'],
      ['La littérature ne se contente pas d’exprimer : elle crée et partage l’émotion (correspondances, mémoire involontaire chez Proust), elle éduque la sensibilité du lecteur (Hume, Kant).'],
      'Lamartine, Musset, Hugo, Baudelaire, Verlaine, Proust ; Pascal, Hume, Kant, Spinoza.')],
    ['peut-on se connaitre soi-meme', hl('Définir se connaître (savoir ce qu’on est, ses désirs, son identité). Problème : le sujet qui connaît peut-il être son propre objet ?',
      ['Oui par l’introspection et l’écriture : « Connais-toi toi-même », Montaigne (« Je suis moi-même la matière de mon livre »), Rousseau (Les Confessions).'],
      ['Mais le moi échappe : Hume (faisceau de perceptions), Freud (l’inconscient), les doubles (Rimbaud, Stevenson, Maupassant).'],
      ['Se connaître est une tâche jamais finie, qui passe par les actes (Sartre) et par l’écriture qui transforme (Proust, autofiction).'],
      'Socrate, Locke, Hume, Freud, Sartre ; Montaigne, Rousseau, Rimbaud, Proust, Sarraute, Perec.')],
    ['creer, est-ce necessairement rompre avec le passe', hl('Définir créer (faire exister du nouveau) et rompre (refuser les modèles). Problème : la nouveauté exige-t-elle de tout rejeter ?',
      ['Les avant-gardes rompent : Rimbaud (« Il faut être absolument moderne »), futurisme, Dada, ready-made de Duchamp, Ionesco et Beckett.'],
      ['Mais toute création s’appuie sur une tradition : réécritures, Picasso reprenant Velázquez, contraintes de l’Oulipo héritées des formes anciennes.'],
      ['Créer, c’est transformer l’héritage : Klee (l’art « rend visible »), Benjamin et Malraux sur la reproduction, débat actuel sur l’IA.'],
      'Rimbaud, Apollinaire, Breton, Ionesco, Beckett, Perec ; Kant (le génie), Benjamin, Malraux, Klee.')],
    ['la violence peut-elle faire avancer l histoire', hl('Définir violence (usage de la force contre autrui) et « faire avancer » (progrès). Problème : peut-on donner un sens au mal dans l’histoire ?',
      ['Pour certains, le conflit est moteur : Kant (insociable sociabilité), Hegel (« rien de grand… sans passion »).'],
      ['Mais la violence extrême du XXe siècle ne prouve aucun progrès : guerres mondiales (Valéry, Barbusse), génocides (Levi, Antelme), « banalité du mal » (Arendt), critique du progrès (Benjamin).'],
      ['Ce qui fait avancer, c’est la limitation de la violence : droit (crime contre l’humanité), mémoire et témoignage, institutions (Freud).'],
      'Kant, Hegel, Freud, Arendt, Benjamin ; Valéry, Barbusse, Remarque, Levi, Antelme, Camus.')],
    ['la litterature peut-elle dire l experience de la violence extreme', hl('Définir violence extrême (guerres, camps, génocides) et « dire » (transmettre, représenter). Problème : peut-on dire l’indicible sans le trahir ?',
      ['Le témoignage transmet : Levi (Si c’est un homme), Delbo, Antelme, Wiesel ; devoir de mémoire contre le négationnisme.'],
      ['Mais les mots semblent impuissants : Adorno doute de la poésie après Auschwitz ; Duras et Resnais (« Tu n’as rien vu à Hiroshima »).'],
      ['La littérature invente des formes : allégorie (Camus, La Peste), langue nouvelle (Céline), poésie (Celan), fiction et mémoire (Perec).'],
      'Levi, Delbo, Antelme, Camus, Céline, Perec, Duras ; Adorno, Arendt, Benjamin.')],
    ['faut-il fixer des limites au progres technique', hl('Définir progrès technique et limite (naturelle, morale, juridique). Problème : tout ce qui est possible est-il souhaitable ?',
      ['La technique libère et fait la dignité de l’homme : Prométhée, Pic de la Mirandole, Descartes (« maîtres et possesseurs de la nature »).'],
      ['Mais elle comporte des dangers : hybris, Frankenstein, dystopies (Huxley, Orwell), « honte prométhéenne » (Anders), transhumanisme.'],
      ['Il faut des limites fondées sur la responsabilité : Jonas (générations futures), bioéthique, débats sur l’IA.'],
      'Descartes, Jonas, Anders, Canguilhem ; Mary Shelley, Huxley, Orwell, Wells.')],
    ['ecrire sur soi, est-ce se transformer', hl('Définir écrire sur soi (autobiographie, essai, journal, autofiction) et se transformer. Problème : l’écriture reflète-t-elle le moi ou le change-t-elle ?',
      ['L’écriture vise d’abord à se montrer tel qu’on est : Rousseau (sincérité des Confessions), Montaigne (se peindre), pacte autobiographique (Lejeune).'],
      ['Mais écrire, c’est choisir, oublier, inventer : mémoire trouée (Perec), voix critique (Sarraute), autofiction (Doubrovsky).'],
      ['Le moi se découvre et se construit en s’écrivant : Proust (le temps retrouvé), Ernaux (écrire pour comprendre sa trajectoire) ; Sartre : on se fait par ses actes.'],
      'Montaigne, Rousseau, Proust, Sarraute, Perec, Ernaux ; Locke, Hume, Sartre, Freud.')]
  ];
  const TABLES = { hggsp:HGGSP, hlp:HLP, ses:SES, redaction:REDACTION, developpement:DEVELOPPEMENT, commentaire:COMMENTAIRE, dissertation:DISSERTATION, philo:PHILO };
  // Retrouver le corrigé d'un écrit : on cherche la clé dans le sujet, le titre ou le titre de l'œuvre.
  function trouver(info){
    const l = info && TABLES[info.sorte]; if(!l) return null;
    const texte = bas([info.sujet, info.titre, info.titreOeuvre, info.oeuvre].join(' '));
    const x = l.find(([cle]) => texte.includes(cle));
    return x ? x[1] : null;
  }
  window.CORRIGES_ECRITS = { trouver, TABLES };
})();
