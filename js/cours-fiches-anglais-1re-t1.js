// Ami des mots — v12.33 : fiches de cours des 3 chapitres d’anglais de 1re, 1er trimestre (js/mat-anglais-1re-t1.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('langlais/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('news-vocab', 'Le vocabulaire de l’information et des médias',
    ['Les supports : newspaper, front page, headline, article, the news (singulier : the news is…), broadcast, podcast, social media.',
     'Les personnes : reporter, journalist, news anchor, editor, eyewitness, source, viewer, listener, reader.',
     'Les verbes : to report, to cover (coverage), to broadcast, to update, to fact-check, to share, to go viral.',
     'Les nuances : according to (selon), allegedly (prétendument), breaking news (dernière minute), live (en direct), a scoop (une exclusivité).',
     'Faux amis : actually = en fait ; to diffuse ≠ diffuser ; a deadline = une date limite.'],
    'Traduire : « Selon un témoin, l’information a fait la une. »',
    ['Repérer les mots clés : selon, témoin, faire la une.', '« selon » → according to ; « un témoin » → an eyewitness.', '« faire la une » → to make the front page (ou to hit the headlines).', 'According to an eyewitness, the news made the front page.'],
    ['Apprendre les mots par familles (to report, a reporter, a report).', 'Réviser avec des phrases d’exemple, pas des mots isolés.', 'Noter les faux amis à part.'],
    ['« The news are » : news est singulier.', '« Social medias » : media est déjà pluriel.', 'Confondre live (en direct) et alive (vivant).'],
    'Plumo a voulu « diffuse » le journal de 20 heures : il a juste désamorcé la télécommande ! 📺');

  f('news-report', 'Écrire un news report et une breaking news',
    ['Structure : titre (headline), sous-titre, signature (byline), lead, corps de l’article en pyramide inversée, dernier paragraphe sur la suite.',
     'Le lead répond à Who? What? When? Where? Why? How? en une ou deux phrases.',
     'Les titres : présent simple pour un fait récent (Fire destroys school), to + verbe pour le futur (PM to visit Paris), articles et be supprimés.',
     'Les temps : present perfect pour la nouvelle du jour (A storm has hit…), prétérit pour les détails datés, passif pour l’action sans auteur (was arrested).',
     'Ton neutre, troisième personne, sources citées (according to, said), citations exactes entre guillemets ; police est pluriel (the police are).'],
    'Rédiger le début d’une breaking news : incendie dans un entrepôt de Londres ce matin, aucun blessé.',
    ['Titre : « Fire destroys London warehouse ».', 'Lead : « A fire broke out in a London warehouse early this morning, according to firefighters. »', 'Détail : « No one was injured, but the building was destroyed. »', 'Suite : « An investigation is under way to find out the cause. »'],
    ['Faire la liste des 5W avant d’écrire.', 'Vérifier chaque fait et citer sa source.', 'Relire les temps : present perfect, prétérit, passif.'],
    ['Donner son avis personnel dans un article d’information.', '« The police has » au lieu de « the police have ».', 'Double négation : « Nobody was not injured ».'],
    'Un bon lead, c’est un tweet qui a fait ses devoirs : tout l’essentiel, et pas un mot de trop ! 📰');

  f('compte-rendu-co', 'Compréhension de l’oral : écouter et rédiger un compte rendu',
    ['Avant l’écoute : lire le titre et la consigne, anticiper le thème et le vocabulaire.',
     'Écoutes successives : d’abord le global (type de document, locuteurs, thème), puis les informations principales, puis les détails.',
     'Prendre des notes rapides : mots-clés, chiffres, dates, noms propres, flèches et abréviations.',
     'Repérer l’attitude : ton de la voix, adjectifs (worrying, amazing), modaux (should, must), connecteurs (but, however).',
     'Rédiger (souvent en français) : présentation du document, idée générale, informations principales, détails exacts ; ne jamais inventer.'],
    'Rendre compte d’un extrait de NPR sur le vélo à Paris.',
    ['Présenter : « Il s’agit d’un reportage d’une radio publique américaine (NPR). »', 'Idée générale : « La journaliste explique que le vélo se développe fortement à Paris. »', 'Informations principales et chiffres : « Le nombre de cyclistes a doublé en cinq ans, grâce aux nouvelles pistes. »', 'Attitude : « Les habitants interrogés semblent enthousiastes, mais certains commerçants sont inquiets. »'],
    ['Organiser le compte rendu avec des connecteurs.', 'Valoriser chaque information sûre, même si tout n’est pas compris.', 'Relire pour vérifier les chiffres et la cohérence.'],
    ['Traduire mot à mot au lieu de rendre compte du sens.', 'Inventer ce qu’on n’a pas compris.', 'Confondre « actually » (en fait) et « actuellement ».'],
    'Écouter, c’est comme pêcher : on ne ramène pas tout l’océan, mais chaque poisson compte ! 🎣');
})();
