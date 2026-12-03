// Ami des mots — v12.36 : fiches de cours des 2 chapitres de français de 1re, 1er trimestre (js/mat-francais-1re-t1.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('francais/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('fr1-figures-textes', 'Figures de style : reconnaître et interpréter dans les textes',
    ['Analogie : comparaison (avec un outil : comme, tel, semblable à), métaphore (sans outil), personnification, allégorie.',
     'Opposition : antithèse (termes opposés rapprochés), oxymore (dans le même groupe : « obscure clarté »), chiasme (A-B / B-A).',
     'Insistance ou atténuation : hyperbole (exagération), gradation (intensité croissante), anaphore (reprise en début de vers), litote (dire moins pour suggérer plus), euphémisme (adoucir).',
     'Substitution : métonymie (lien logique : boire un verre), synecdoque (la partie pour le tout : une voile), périphrase (la Ville Lumière).',
     'Sons : allitération (consonnes : « ces serpents qui sifflent »), assonance (voyelles : « les sanglots longs des violons »).'],
    'Analyser : « Va, cours, vole, et nous venge » (Corneille, Le Cid).',
    ['Repérer : quatre verbes à l’impératif qui s’enchaînent.', 'Nommer : une gradation (va, cours, vole), terminée par l’ordre décisif « venge ».', 'Interpréter : l’accélération traduit l’urgence et la fureur de don Diègue, humilié.', 'Rédiger : « La gradation “va, cours, vole” traduit l’urgence et la colère d’un père qui exige vengeance. »'],
    ['Chercher d’abord l’outil de comparaison (comparaison ou métaphore ?).', 'Toujours relier la figure à un effet sur le sens.', 'Apprendre un exemple célèbre par figure.'],
    ['Confondre litote (dire moins) et euphémisme (adoucir).', 'Confondre antithèse (termes éloignés) et oxymore (même groupe de mots).', 'Nommer la figure sans l’interpréter.'],
    'Une figure de style sans interprétation, c’est un tour de magie sans le lapin : on a vu le chapeau, et alors ? 🎩');

  f('fr1-mini-commentaire', 'Le mini-commentaire : repérer, citer, interpréter, rédiger',
    ['Le mini-commentaire analyse un extrait en répondant à une question précise ; il est rédigé, organisé et argumenté.',
     'Méthode de base : citation courte entre guillemets + procédé nommé + interprétation de l’effet ; jamais de paraphrase.',
     'Outils d’analyse : figures de style, champs lexicaux, registres (lyrique, pathétique, tragique, comique, épique, polémique), temps verbaux, types de phrases, focalisation, versification (mètre, rimes, enjambement).',
     'Introduction : présentation du texte (auteur, œuvre, date, situation), problématique, annonce des axes ; conclusion : bilan qui répond, ouverture courte.',
     'Paragraphe : idée directrice, deux ou trois analyses reliées par des connecteurs, phrase de bilan ; on analyse au présent.'],
    'Rédiger un paragraphe sur la mélancolie dans « Les sanglots longs / Des violons / De l’automne » (Verlaine).',
    ['Idée directrice : le poème fait entendre la tristesse du poète.', 'Analyse 1 : l’assonance en [on] (« longs », « violons ») crée une musique lente, comme une plainte.', 'Analyse 2 : le champ lexical de la tristesse (« sanglots », « automne ») associe le paysage à l’état d’âme.', 'Bilan : sons et images font de la saison le miroir de la mélancolie du poète.'],
    ['Lire la question et souligner les mots clés.', 'Relever quelques citations courtes et précises.', 'Pour chaque citation : procédé, puis effet.'],
    ['Paraphraser le texte.', 'Faire une liste de figures sans les relier à une idée.', 'Écrire au passé ou donner son avis personnel.'],
    'La paraphrase, c’est le perroquet de la classe de français : il répète tout, mais il n’explique rien ! 🦜');
})();
