// Ami des mots — v14.03 : fiches de cours des chapitres de lecture, de ponctuation et de lettres du CE (js/mat-francais-ce-gen-4.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('francais/' + cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const COMP = [['Pour comprendre un texte, on cherche : qui ? où ? quand ? avec qui ? pourquoi ?', 'La réponse est écrite dans le texte : on la retrouve en relisant.', 'Les mots « car » et « parce que » annoncent une raison (pourquoi).', 'Les mots comme « mercredi », « ce soir », « pendant les vacances » disent quand.', 'Les mots comme « au parc », « à la plage », « dans la forêt » disent où.'],
    '« Samedi, Hugo va au marché avec sa tante. Il achète des fraises car il veut faire une tarte. » Pourquoi Hugo achète-t-il des fraises ?',
    ['On cherche le mot « car » dans le texte.', 'Après « car », on lit : « il veut faire une tarte ».', 'Réponse : car il veut faire une tarte.'],
    ['Lis la question avant de relire le texte.', 'Souligne la phrase qui contient la réponse.', 'Réponds avec les mots du texte.'],
    ['Répondre avec une idée qui n’est pas dans le texte.', 'Confondre « où » et « quand ».', 'Donner le nom de la mauvaise personne (celle qui accompagne).']];
  const PON = [['Une phrase commence par une majuscule et se termine par un point.', 'Le point (.) termine une phrase qui raconte ou informe.', 'Le point d’interrogation (?) termine une question.', 'Le point d’exclamation (!) termine une phrase qui exprime une émotion.', 'Les noms propres (prénoms, villes, fleuves, montagnes) prennent toujours une majuscule : Léa, Paris, la Seine, les Alpes.'],
    'Corrige : « hier, nous avons visité marseille »',
    ['La phrase doit commencer par une majuscule : Hier.', 'Marseille est un nom de ville : Marseille.', 'Elle se termine par un point.', '« Hier, nous avons visité Marseille. »'],
    ['Vérifie la première lettre de chaque phrase.', 'Repère les noms propres.', 'Choisis le signe de fin selon le sens de la phrase.'],
    ['Oublier la majuscule d’un nom de ville ou de pays.', 'Mettre un point à la fin d’une question.', 'Oublier le point à la fin.']];
  const LET = [['Devant a, o, u, pour entendre [s], on met une cédille : ç (garçon, leçon, glaçon).', 'Devant e, i, y, la lettre c fait déjà [s] : cerise, citron, glace.', 'Devant a, o, u, pour entendre [j], on écrit ge : pigeon, nous mangeons.', 'Entre deux voyelles, un seul s fait [z] : rose, maison ; deux s font [s] : tasse, poisson.', 'Certains mots s’apprennent par cœur : piscine (sc), bague (gu).'],
    'Complète : un gar…on (c ou ç ?)',
    ['Après la lettre manquante vient « o ».', 'Devant o, c ferait [k] : « garcon » se lirait [garkon].', 'Pour entendre [s], on met une cédille.', 'On écrit « garçon ».'],
    ['Lis le mot à voix haute avec chaque lettre.', 'Regarde la voyelle qui suit.', 'Pense à un mot de la même famille (glace → glaçon).'],
    ['Mettre une cédille devant e ou i (« çerise »).', 'Écrire « pijon » au lieu de « pigeon ».', 'Mettre un seul s dans « poisson » (ça donne « poison », le poison !).']];
  for(const n of ['CE1', 'CE2']){
    const v = n === 'CE1';
    f(n.toLowerCase() + '-x-comprehension', n + ' : comprendre un petit texte', ...COMP, v ? 'Plumo a lu « Tom va au parc avec son chien » et a répondu que le chien conduisait. Relis bien : c’est Tom qui y va ! 🐶' : 'Plumo a cherché la réponse dans le dessin au lieu du texte. Le dessin était joli, mais la réponse était écrite juste au-dessus. 🔍');
    f(n.toLowerCase() + '-x-ponctuation', n + ' : la ponctuation et les majuscules', ...PON, v ? 'Plumo a mis un point d’exclamation à toutes ses phrases ! Même pour dire qu’il mange une pomme ! Tout le monde a cru que la pomme était très surprenante ! 🍎' : 'Plumo a écrit « paris » sans majuscule. La tour Eiffel s’est sentie un peu vexée. 🗼');
    f(n.toLowerCase() + '-x-lettres', n + ' : c ou ç, g ou ge, s ou ss', ...LET, v ? 'Plumo a écrit « un garcon ». Le garçon a répondu : « Je m’appelle [garkon] ? Non merci, je garde ma cédille ! » 🧒' : 'Plumo a écrit « un poison rouge » dans son aquarium. Le poisson a demandé qu’on ajoute vite un deuxième s. 🐟');
  }
})();
