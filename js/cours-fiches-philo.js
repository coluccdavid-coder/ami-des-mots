// Ami des mots — v10.79 : fiches de cours de PHILOSOPHIE (terminale) : les 17 notions du programme et deux fiches de révision.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('philo/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const M = ['Définir les termes du sujet avant de répondre.', 'Construire une problématique à partir d’une tension.', 'Appuyer chaque argument sur un exemple et une référence.'];

  f('r-philo', 'Auteurs, notions et méthode',
    ['Descartes : « Je pense, donc je suis » (le cogito).', 'Platon : l’allégorie de la caverne (apparences et vérité).', 'Sartre : « l’existence précède l’essence ».', 'Freud : l’inconscient psychique.'],
    'Sujet : « Peut-on se connaître soi-même ? » Comment démarrer ?',
    ['Définir « se connaître » : savoir ce que l’on est vraiment, pas seulement ce que l’on pense être.', 'Tension : la conscience semble nous donner un accès direct à nous-mêmes (Descartes) ; l’inconscient montre qu’une part nous échappe (Freud).', 'Problématique : la conscience suffit-elle à nous révéler à nous-mêmes ?'],
    M, ['Réciter des auteurs sans les relier au sujet.', 'Répondre par oui ou non sans problématique.', 'Oublier les exemples.'],
    'Plumo a voulu se connaître lui-même en se regardant dans une flaque. Il a surtout vu un pigeon mouillé. 🪞');

  f('r-philo2', 'Auteurs et distinctions conceptuelles',
    ['Hobbes : sans État, « guerre de chacun contre chacun ».', 'Marx : la lutte des classes, moteur de l’histoire.', 'Distinctions utiles : en fait / en droit, nécessaire / contingent, objectif / subjectif.', 'Tautologie : proposition toujours vraie, quelle que soit la situation.'],
    'Comment utiliser la distinction « en fait / en droit » dans un sujet sur la justice ?',
    ['En fait : ce qui se passe réellement (des lois peuvent être injustes).', 'En droit : ce qui doit être, ce qui est légitime.', 'On peut alors demander si ce qui est légal est toujours juste.'],
    M, ['Confondre légal et légitime.', 'Utiliser une distinction sans l’appliquer.', 'Attribuer une citation au mauvais auteur.'],
    'Plumo a voulu distinguer le fait et le droit. En fait il avait faim, en droit c’était l’heure du cours. 🥐');

  const notion = (id, titre, essentiel, sujet, etapes, pieges, vanne) => f(id, titre, essentiel, sujet, etapes, M, pieges, vanne);

  notion('n-art', 'L’art',
    ['Platon se méfie de l’art : imitation d’apparences, loin de la vérité.', 'Kant : le beau plaît universellement sans concept.', 'Hegel : l’art, manifestation sensible de l’Idée.', 'Duchamp, « Fontaine » (1917) : qu’est-ce qui fait l’œuvre d’art ?'],
    'Sujet : « L’art imite-t-il la nature ? »',
    ['Définir l’imitation (mimèsis) et la nature.', 'Thèse : l’art reproduit le réel (Platon le lui reproche).', 'Antithèse : l’art crée, transforme et révèle (Hegel, l’art contemporain).'],
    ['Réduire l’art au « joli ».', 'Confondre goût personnel et jugement esthétique.', 'Oublier les œuvres précises en exemple.'],
    'Plumo a peint un nid parfait. Platon a dit que ce n’était qu’une copie de copie. 🎨');

  notion('n-bonheur', 'Le bonheur',
    ['Épicure : le bonheur comme absence de troubles (ataraxie), en modérant ses désirs.', 'Stoïciens : distinguer ce qui dépend de nous et ce qui n’en dépend pas.', 'Aristote : le bonheur, fin dernière, lié à l’activité vertueuse.', 'Kant : le bonheur est un idéal de l’imagination, pas de la raison.'],
    'Sujet : « Le bonheur dépend-il de nous ? »',
    ['Définir le bonheur : satisfaction durable et globale.', 'Thèse : oui, en partie, par la maîtrise de nos désirs (stoïciens, Épicure).', 'Antithèse : il dépend aussi des circonstances, de la chance et des autres.'],
    ['Confondre bonheur et plaisir passager.', 'Oublier la dimension sociale.', 'Faire une liste de recettes du bonheur.'],
    'Plumo pensait que le bonheur, c’était une montagne de graines. Épicure lui a conseillé une seule graine bien choisie. 🌻');

  notion('n-conscience', 'La conscience',
    ['Descartes : le cogito, certitude de la conscience de soi.', 'Conscience immédiate (spontanée) et réfléchie (retour sur soi).', 'Conscience morale : capacité de juger le bien et le mal.', 'Limites : l’inconscient (Freud), les illusions sur soi.'],
    'Sujet : « La conscience fait-elle la dignité de l’homme ? »',
    ['Définir la conscience et la dignité.', 'Thèse : par la conscience, l’homme pense et répond de ses actes (Pascal : « roseau pensant »).', 'Antithèse : la dignité ne dépend pas d’un niveau de conscience (personnes inconscientes, malades).'],
    ['Confondre conscience psychologique et morale.', 'Oublier les limites de la conscience.', 'Ne pas définir la dignité.'],
    'Plumo a pris conscience qu’il avait oublié ses devoirs. C’était une conscience un peu tardive. 💭');

  notion('n-devoir', 'Le devoir',
    ['Kant : agir par devoir, selon l’impératif catégorique.', 'Devoir moral et obligation légale ne se confondent pas.', 'Conflits de devoirs (Antigone : loi de la cité ou loi des dieux).', 'Le devoir suppose la liberté.'],
    'Sujet : « Faire son devoir, est-ce renoncer à sa liberté ? »',
    ['Définir le devoir et la liberté.', 'Thèse apparente : le devoir contraint et limite.', 'Dépassement : pour Kant, obéir à la loi qu’on se donne, c’est l’autonomie, donc la liberté.'],
    ['Confondre devoir et contrainte extérieure.', 'Oublier les conflits de devoirs.', 'Moraliser au lieu d’argumenter.'],
    'Plumo a fait son devoir par devoir. Kant a été content, son professeur aussi. 📚');

  notion('n-etat', 'L’État',
    ['Hobbes : l’État naît d’un contrat pour sortir de la guerre de tous contre tous.', 'Rousseau : la volonté générale et la souveraineté du peuple.', 'Weber : l’État détient le monopole de la violence physique légitime.', 'Marx : l’État comme instrument de domination de classe.'],
    'Sujet : « L’État est-il un mal nécessaire ? »',
    ['Définir l’État et nuance du « mal nécessaire ».', 'Thèse : il limite les libertés, mais garantit la sécurité (Hobbes).', 'Antithèse : il peut être la condition de la liberté (Rousseau) ou un danger quand il abuse de son pouvoir.'],
    ['Confondre État, gouvernement et nation.', 'Oublier la question de la légitimité.', 'Prendre parti sans arguments.'],
    'Plumo a voulu créer un État dans son nid. Le contrat social a eu du mal avec un seul signataire. 🏛️');

  notion('n-inconscient', 'L’inconscient',
    ['Freud : l’inconscient psychique, refoulement, rêves, lapsus.', 'Leibniz : petites perceptions dont nous n’avons pas conscience.', 'Objection : Sartre et la mauvaise foi.', 'Enjeu : la responsabilité si nous ne sommes pas « maîtres chez nous ».'],
    'Sujet : « L’hypothèse de l’inconscient supprime-t-elle la responsabilité ? »',
    ['Définir l’inconscient et la responsabilité.', 'Thèse : si une part de nos actes nous échappe, notre responsabilité diminue.', 'Antithèse : la cure vise justement à se réapproprier son histoire ; Sartre dénonce l’excuse de la mauvaise foi.'],
    ['Confondre inconscient et inattention.', 'Utiliser Freud comme une excuse universelle.', 'Oublier la notion de mauvaise foi.'],
    'Plumo a fait un lapsus en disant « graine » au lieu de « bonjour ». Freud a pris des notes. 🛋️');

  notion('n-justice', 'La justice',
    ['Justice comme vertu et comme institution.', 'Aristote : justice commutative (égalité) et distributive (proportion).', 'Légal et légitime : une loi peut être injuste.', 'Rawls : principes de justice derrière le « voile d’ignorance ».'],
    'Sujet : « Est-il juste de traiter tout le monde de la même façon ? »',
    ['Définir égalité et équité.', 'Thèse : l’égalité de traitement est une exigence de justice.', 'Antithèse : traiter également des situations inégales peut produire de l’injustice (justice distributive, équité).'],
    ['Confondre égalité et équité.', 'Confondre justice et vengeance.', 'Oublier la distinction légal / légitime.'],
    'Plumo a partagé les graines à parts égales entre un moineau et un pigeon affamé. Aristote a parlé de proportion. ⚖️');

  notion('n-langage', 'Le langage',
    ['Le langage humain : signes arbitraires, articulés, capables d’exprimer une infinité d’idées.', 'Descartes : le langage distingue l’homme de l’animal-machine.', 'Benveniste : la communication des abeilles n’est pas un langage au sens humain.', 'Pouvoir des mots : performatifs (Austin), manipulation.'],
    'Sujet : « Les mots trahissent-ils la pensée ? »',
    ['Définir mots, pensée et trahir.', 'Thèse : les mots sont généraux et ne disent pas tout de ce que nous ressentons (Bergson).', 'Antithèse : la pensée se forme dans les mots ; sans langage, elle reste confuse (Hegel).'],
    ['Confondre langage et langue.', 'Oublier la dimension sociale du langage.', 'Prendre « trahir » au sens unique de mentir.'],
    'Plumo a voulu exprimer son émotion en roucoulant. Benveniste a parlé de communication, pas de langage. 🗣️');

  notion('n-liberte', 'La liberté',
    ['Liberté comme absence de contrainte, ou comme autonomie.', 'Spinoza : nous nous croyons libres parce que nous ignorons les causes qui nous déterminent.', 'Sartre : l’homme est « condamné à être libre ».', 'Rousseau : « l’obéissance à la loi qu’on s’est prescrite est liberté ».'],
    'Sujet : « Être libre, est-ce faire ce que l’on veut ? »',
    ['Définir la liberté et le désir.', 'Thèse : la liberté semble être l’absence d’obstacles à nos désirs.', 'Antithèse : obéir à tous ses désirs, c’est en être esclave ; la liberté est autonomie, choix réfléchi.'],
    ['Confondre liberté et caprice.', 'Oublier le déterminisme.', 'Ne pas distinguer liberté politique et liberté morale.'],
    'Plumo a voulu être libre en mangeant tous les gâteaux. Spinoza lui a parlé des causes de ses désirs. 🍰');

  notion('n-nature', 'La nature',
    ['La nature comme ensemble des êtres non produits par l’homme, ou comme essence d’une chose.', 'Descartes : se rendre « comme maître et possesseur de la nature ».', 'Rousseau : l’état de nature et la perfectibilité.', 'Enjeux écologiques : Hans Jonas et le principe responsabilité.'],
    'Sujet : « L’homme est-il un être de nature ou de culture ? »',
    ['Définir nature et culture.', 'Thèse : l’homme est un vivant soumis aux lois naturelles.', 'Antithèse : ce qui le caractérise est la culture (langage, techniques, institutions) ; sa nature est d’être culturel.'],
    ['Opposer trop simplement nature et culture.', 'Oublier les enjeux écologiques.', 'Confondre « naturel » et « bon ».'],
    'Plumo a voulu revenir à l’état de nature. Il est revenu pour le goûter. 🌳');

  notion('n-raison', 'La raison',
    ['La raison : faculté de juger, de raisonner, de distinguer le vrai du faux.', 'Pascal : « Le cœur a ses raisons que la raison ne connaît point ».', 'Kant : les limites de la raison dans la connaissance.', 'Raison et croyance, raison et passion.'],
    'Sujet : « Peut-on tout démontrer ? »',
    ['Définir démontrer : prouver par un raisonnement rigoureux à partir de principes.', 'Thèse : la démonstration est l’idéal de la connaissance (mathématiques).', 'Antithèse : toute démonstration repose sur des principes indémontrables (axiomes) ; certaines vérités relèvent d’autres approches.'],
    ['Confondre raisonnable et rationnel.', 'Croire que la raison est infaillible.', 'Oublier les axiomes.'],
    'Plumo a voulu démontrer qu’il méritait un gâteau. Son axiome de départ était discutable. 🧮');

  notion('n-religion', 'La religion',
    ['Religion : croyances et pratiques reliant à un sacré, souvent dans une communauté.', 'Durkheim : fonction sociale de la religion.', 'Marx : « opium du peuple » ; Freud : illusion.', 'Laïcité : neutralité de l’État et liberté de conscience.'],
    'Sujet : « La religion relève-t-elle seulement de la sphère privée ? »',
    ['Définir religion, privé et public.', 'Thèse : la foi est une affaire de conscience personnelle (liberté de conscience).', 'Antithèse : la religion a une dimension collective (rites, communauté) ; la laïcité organise sa place dans l’espace public.'],
    ['Juger les croyances au lieu de les analyser.', 'Confondre laïcité et rejet des religions.', 'Oublier la dimension collective.'],
    'Plumo a voulu lancer une religion du tournesol. Durkheim a demandé où était la communauté. 🌻');

  notion('n-science', 'La science',
    ['Méthode expérimentale : hypothèse, expérience, vérification (Claude Bernard).', 'Popper : une théorie scientifique est réfutable.', 'Bachelard : la science progresse contre les obstacles épistémologiques.', 'Kuhn : les révolutions scientifiques et les paradigmes.'],
    'Sujet : « La science peut-elle tout expliquer ? »',
    ['Définir science et expliquer.', 'Thèse : la science étend sans cesse le champ de ce qui est expliqué.', 'Antithèse : elle explique le « comment » sans dire le sens ou la valeur ; ses théories restent révisables (Popper).'],
    ['Confondre science et technique.', 'Croire qu’une théorie est vraie pour toujours.', 'Opposer naïvement science et opinion sans nuance.'],
    'Plumo a voulu réfuter la gravité en sautant très haut. Popper a apprécié l’expérience, la gravité aussi. 🔬');

  notion('n-technique', 'La technique',
    ['Technique : ensemble de moyens pour transformer le réel.', 'Prométhée : la technique compense le dénuement de l’homme.', 'Descartes : maîtrise de la nature ; Heidegger : la technique comme mode de dévoilement du monde.', 'Jonas : responsabilité envers les générations futures.'],
    'Sujet : « La technique nous rend-elle plus libres ? »',
    ['Définir technique et liberté.', 'Thèse : elle libère de contraintes naturelles (travail, distances, maladies).', 'Antithèse : elle crée de nouvelles dépendances et des risques ; tout dépend de l’usage et de la maîtrise collective.'],
    ['Être techno-enthousiaste ou technophobe sans nuance.', 'Confondre technique et science.', 'Oublier les enjeux éthiques.'],
    'Plumo a acheté une application pour gagner du temps. Il passe maintenant deux heures par jour à la configurer. 📱');

  notion('n-temps', 'Le temps',
    ['Saint Augustin : « Qu’est-ce donc que le temps ? Si personne ne me le demande, je le sais… ».', 'Temps objectif (des horloges) et temps vécu (durée, Bergson).', 'Le temps et la mort, le temps et l’histoire.', 'Pascal : nous ne vivons jamais au présent.'],
    'Sujet : « Peut-on perdre son temps ? »',
    ['Définir le temps et « perdre » (gaspiller ce qui a de la valeur).', 'Thèse : oui, quand on n’en fait rien d’utile, le temps ne revient pas.', 'Antithèse : le temps « perdu » (repos, rêverie, loisirs) peut être le plus précieux ; tout dépend de ce qui compte.'],
    ['Confondre temps et durée vécue.', 'Réduire le temps à l’horloge.', 'Oublier la dimension de la mort et de la finitude.'],
    'Plumo pensait avoir perdu son temps. Il l’a cherché sous le canapé, sans succès. ⏳');

  notion('n-travail', 'Le travail',
    ['Étymologie souvent rattachée au tripalium (instrument de torture), discutée.', 'Hegel : par le travail, l’homme se transforme en transformant la nature.', 'Marx : le travail aliéné dans le capitalisme.', 'Arendt : distinction travail, œuvre, action.'],
    'Sujet : « Le travail est-il une contrainte ou une libération ? »',
    ['Définir le travail.', 'Thèse : il est une nécessité pénible, imposée par nos besoins.', 'Antithèse : il permet de se réaliser et de transformer le monde (Hegel), sauf quand il est aliéné (Marx).'],
    ['Confondre travail et emploi.', 'Oublier l’aliénation.', 'Généraliser à partir de son expérience.'],
    'Plumo a travaillé dur à construire son nid. Hegel a dit qu’il s’était construit lui-même au passage. 🪺');

  notion('n-verite', 'La vérité',
    ['Vérité comme accord de la pensée et de la chose (correspondance).', 'Descartes : le doute méthodique pour atteindre une certitude.', 'Nietzsche : « Il n’y a pas de faits, seulement des interprétations ».', 'Vérité et opinion ; vérité et mensonge (Kant).'],
    'Sujet : « La vérité est-elle toujours bonne à dire ? »',
    ['Définir vérité et « bonne à dire » (utile, juste, moral).', 'Thèse : mentir est toujours une faute (Kant), la vérité est due.', 'Antithèse : dire une vérité peut blesser ou nuire ; la prudence et la bienveillance comptent aussi (Benjamin Constant).'],
    ['Confondre vérité et sincérité.', 'Confondre vérité et réalité.', 'Oublier le débat Kant / Constant.'],
    'Plumo a dit toute la vérité à son ami sur son chant. L’amitié a survécu, de justesse. 🎤');
})();
