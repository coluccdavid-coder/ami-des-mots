// Ami des mots — v12.65 : fiches de cours des chapitres « 1re générale comme en vrai » (js/mat-1re-generale.js).
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cle, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(cle, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('langlais/ai-env-vocab', 'L’IA, les data centers et les enjeux environnementaux',
    ['Le numérique : artificial intelligence (AI), algorithm, machine learning, to train a model, training data, chatbot, cloud computing.',
     'Les infrastructures : a data center (UK : data centre), a server, a server farm, cooling, the power grid, to power.',
     'L’environnement : carbon footprint, greenhouse gas emissions, energy consumption, renewable energy, water shortage, e-waste, rare earth metals, mining.',
     'Agir : to reduce, to cut emissions, sustainable, sustainability, to recycle, energy efficiency.',
     'Faux amis : actually = en fait ; eventually = finalement ; currently = actuellement ; possibly = éventuellement.'],
    'Traduire : « En fait, les data centers consomment beaucoup d’énergie et d’eau. »',
    ['Repérer les pièges : « en fait » et « consommer ».', '« en fait » → actually (et non currently).', '« consommer » → to consume ; « beaucoup de » → a lot of.', 'Actually, data centers consume a lot of energy and water.'],
    ['Apprendre par familles : to consume, consumption, consumer.', 'Réutiliser les mots dans deux phrases de débat : pour et contre l’IA.', 'Noter les faux amis sur une liste à part.'],
    ['« datas » n’existe pas.', '« actually » ne veut pas dire actuellement.', '« emission » n’est pas une émission de télé.'],
    'Plumo a voulu refroidir un data center avec un éventail. Le serveur a demandé un congé. 🌀');

  f('francais/lectures-liberte', 'Lectures cursives : défendre la liberté, et présenter une œuvre',
    ['« Une farouche liberté » (2020) : entretiens de Gisèle Halimi avec la journaliste Annick Cojean ; procès de Bobigny (1972), « Choisir la cause des femmes » (1971).',
     '« Noire. La vie méconnue de Claudette Colvin » (2015), de Tania de Montaigne : en mars 1955, à 15 ans, Claudette Colvin refuse de céder sa place dans un bus de Montgomery, neuf mois avant Rosa Parks.',
     '« La Désobéissance civile » (1849), d’Henry David Thoreau : refuser publiquement et sans violence une loi injuste ; il inspire Gandhi et Martin Luther King.',
     'Le lien avec La Boétie : le pouvoir injuste ne tient que par l’obéissance de ceux qui le subissent.',
     'Les formes de la littérature d’idées : essai, entretien, récit documentaire, discours.'],
    'Prépare une présentation orale de trois minutes sur « Noire ».',
    ['Présenter : Tania de Montaigne, « Noire », 2015, récit documentaire.', 'Résumer en trois phrases la vie de Claudette Colvin et son refus de 1955.', 'Lire un court extrait et dire ce qu’il montre (l’adresse au lecteur).', 'Donner un avis argumenté : deux raisons, un exemple chacune.'],
    ['Suivre un plan clair : présenter, résumer, analyser, lire, juger.', 'Parler à partir de notes, pas d’un texte rédigé.', 'Relier toujours l’œuvre au parcours sur la liberté.'],
    ['Confondre Tania de Montaigne et Michel de Montaigne.', 'Dire seulement « j’ai aimé » sans justifier.', 'Raconter tout le livre au lieu de dégager les idées.'],
    'Plumo a présenté « La Désobéissance civile » en refusant de parler. Le jury a apprécié la cohérence, moins la note. 🤐');
})();
