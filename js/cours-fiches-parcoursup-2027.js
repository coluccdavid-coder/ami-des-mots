// Ami des mots — v12.11 : fiches de cours des 4 chapitres Parcoursup et orientation (js/mat-parcoursup-2027.js).
// Dates du calendrier officiel 2026-2027 : à revérifier chaque année sur parcoursup.gouv.fr.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('grandes-ecoles/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  f('ps-calendrier', 'Parcoursup 2027 : calendrier et vœux',
    ['Octobre 2026 → janvier 2027 : s’informer ; carte des formations ouverte le jeudi 17 décembre 2026.',
     'Du lundi 18 janvier au jeudi 11 mars 2027 : inscription et formulation des vœux (jusqu’à 10, non classés, avec des sous-vœux pour certaines formations).',
     'Jeudi 1er avril 2027 : dernier jour pour compléter le dossier et confirmer chaque vœu.',
     '10 vœux de plus possibles en apprentissage, même après le 1er avril.',
     'Mardi 1er juin 2027 : début des réponses ; 4-7 juin : classement des vœux en attente ; 10 juin : phase complémentaire ; 10 juillet : fin de la phase principale ; 9 septembre : fin de la phase complémentaire.'],
    'Organise ton année de terminale pour Parcoursup.', ['Décembre-janvier : explorer la carte des formations, les salons, les portes ouvertes.', 'Janvier-mars : s’inscrire et formuler ses vœux avant le 11 mars.', 'Mars : rédiger les projets motivés, compléter le dossier, confirmer avant le 1er avril.', 'Juin-juillet : répondre aux propositions dans les délais, classer les vœux en attente.'],
    ['Note toutes les dates dans ton agenda dès décembre.', 'Active les notifications de l’application Parcoursup.', 'Ne garde pas tout pour le dernier jour.'],
    ['Oublier de confirmer ses vœux avant le 1er avril.', 'Croire qu’il faut classer ses vœux en janvier.', 'Ne pas répondre à une proposition dans les délais.'],
    'Plumo a confirmé ses vœux le 2 avril. Le calendrier lui a répondu : « Hou hou… trop tard. » 🦉');

  f('ps-dossier', 'Le dossier Parcoursup et le projet de formation motivé',
    ['Le dossier contient les bulletins de 1re et de terminale, les notes des épreuves anticipées de français et la fiche Avenir.',
     'La fiche Avenir est renseignée par les professeurs et le chef d’établissement : appréciations et avis sur la capacité à réussir.',
     'Le projet de formation motivé (1 500 caractères dans la plupart des formations, plus en IFSI) est rédigé pour chaque vœu.',
     'La rubrique « Activités et centres d’intérêt » (facultative) valorise engagements, expériences et ouverture au monde.',
     'Les attendus et critères de chaque formation sont publiés sur sa fiche : le projet motivé s’appuie dessus.'],
    'Rédige le plan d’un projet motivé pour un BUT informatique.', ['Accroche : le projet concret qui a déclenché l’envie (un petit site créé, un stage).', 'Lien avec les attendus : logique, travail en équipe, curiosité technique, avec un exemple pour chacun.', 'Connaissance de la formation : projets, stages, alternance possible en IUT.', 'Projet après : poursuite en master ou métier visé, puis relecture et décompte des caractères.'],
    ['Un projet motivé par vœu, jamais un copier-coller.', 'Des faits précis plutôt que des phrases générales.', 'Faire relire (professeur principal, Psy-EN, famille).'],
    ['Recopier son bulletin.', 'Écrire « depuis toute petite je rêve de… ».', 'Dépasser la limite de caractères ou rendre un texte plein de fautes.'],
    'Plumo a écrit « Je suis motivé » 300 fois pour remplir ses 1 500 caractères. La commission a trouvé ça… peu motivant. 📝');

  f('ps-reponses', 'Les réponses Parcoursup et la suite',
    ['Réponses possibles : « Oui », « Oui-si » (avec un parcours d’accompagnement), « En attente » et, pour les formations sélectives, « Non ».',
     'On ne garde qu’une proposition à la fois ; on peut conserver les vœux en attente qui intéressent davantage.',
     'Il faut répondre dans les délais affichés, sinon la proposition est retirée ; renoncer est définitif.',
     'Phase complémentaire (10 juin → 9 septembre 2027) : jusqu’à 10 nouveaux vœux dans des formations qui ont des places ; la CAES aide les candidats sans proposition.',
     'Après l’acceptation définitive : inscription administrative, CVEC (sauf exonération) et, si besoin, bourse via le dossier social étudiant.'],
    'Le 1er juin, tu reçois un « Oui » en BTS et deux « En attente » en BUT. Que faire ?', ['Accepter le « Oui » en BTS dans les délais, pour sécuriser une place.', 'Garder en attente les deux BUT si tu les préfères.', 'Classer les vœux en attente entre le 4 et le 7 juin.', 'Si un BUT se libère, l’accepter : la place en BTS est alors libérée.'],
    ['Consulte ton dossier tous les jours en juin.', 'Ne garde en attente que ce que tu préfères vraiment.', 'Prépare un plan B (phase complémentaire, apprentissage).'],
    ['Laisser passer un délai de réponse.', 'Accepter définitivement trop vite.', 'Paniquer face aux « En attente » : les listes bougent.'],
    'Plumo a reçu « Oui-si » et a cru que c’était « oui, si tu chantes ». Il a chanté. Il a quand même suivi le parcours d’accompagnement. 🎤');

  f('ps-filieres', 'Les filières après le bac',
    ['Université : licence en 3 ans (180 crédits ECTS), puis master en 2 ans (candidature sur Mon Master), puis doctorat.',
     'BUT : 3 ans en IUT, grade de licence ; BTS : 2 ans, le plus souvent en lycée ; formations professionnalisantes avec stages.',
     'CPGE : 2 ans pour préparer les concours des grandes écoles ; écoles d’ingénieurs post-bac en 5 ans.',
     'Apprentissage : alternance entreprise / centre de formation, contrat de travail et salaire, du CAP au diplôme d’ingénieur.',
     'Santé et social : IFSI en 3 ans (infirmier), études de santé à l’université avec sélection ; DN MADE pour les métiers d’art et du design.'],
    'Compare deux projets : licence d’informatique ou BUT informatique.', ['Durée : 3 ans dans les deux cas.', 'Lieu : université (licence) ou IUT (BUT).', 'Pédagogie : plus théorique en licence ; projets et stages nombreux en BUT.', 'Suite : master possible dans les deux cas (le BUT a le grade de licence).'],
    ['Compare durée, lieu, pédagogie, sélection et débouchés.', 'Consulte les taux d’accès et de réussite sur Parcoursup.', 'Équilibre vœux ambitieux et vœux plus accessibles.'],
    ['Confondre BTS et BUT.', 'Croire qu’une licence ne mène à rien.', 'Oublier l’apprentissage, qui existe à tous les niveaux.'],
    'Plumo hésitait entre BTS, BUT et CPGE. Il a tout pris en note… et en a fait une fiche. C’est déjà ça. 🗂️');
  // Fiches en anglais (mêmes rubriques, même nombre d’éléments).
  const t = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.traduire && C.traduire('en', 'grandes-ecoles/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  t('ps-calendrier', 'Parcoursup 2027: timetable and choices',
    ['October 2026 → January 2027: find out about courses; the course map opens on Thursday 17 December 2026.',
     'Monday 18 January to Thursday 11 March 2027: register and make your choices (up to 10, not ranked, with sub-choices for some courses).',
     'Thursday 1 April 2027: last day to complete the file and confirm each choice.',
     '10 more choices possible for apprenticeships, even after 1 April.',
     'Tuesday 1 June 2027: answers begin; 4-7 June: rank your waiting-list choices; 10 June: extra phase; 10 July: end of the main phase; 9 September: end of the extra phase.'],
    'Plan your final year for Parcoursup.', ['December-January: explore the course map, fairs and open days.', 'January-March: register and make your choices before 11 March.', 'March: write the personal statements, complete the file, confirm before 1 April.', 'June-July: answer offers within the deadlines, rank waiting-list choices.'],
    ['Put every date in your diary in December.', 'Turn on Parcoursup app notifications.', 'Do not leave everything until the last day.'],
    ['Forgetting to confirm choices before 1 April.', 'Thinking you must rank your choices in January.', 'Not answering an offer within the deadline.'],
    'Plumo confirmed his choices on 2 April. The calendar replied: "Hoo hoo… too late." 🦉');
  t('ps-dossier', 'The Parcoursup file and the personal statement',
    ['The file holds Year 12 and Year 13 reports, the early French exam marks and the Fiche Avenir.',
     'The Fiche Avenir is filled in by teachers and the head teacher: comments and an opinion on the ability to succeed.',
     'The personal statement (1,500 characters in most courses, more for nursing schools) is written for each choice.',
     'The optional "Activities and interests" section shows commitments, experiences and openness to the world.',
     'Each course publishes its expectations and criteria on its page: the statement builds on them.'],
    'Plan a personal statement for a BUT in computing.', ['Hook: the concrete project that sparked the wish (a small website, a work placement).', 'Link to the expectations: logic, teamwork, technical curiosity, with an example for each.', 'Knowledge of the course: projects, placements, possible apprenticeship at the IUT.', 'Next step: a master or a target job, then proofread and count the characters.'],
    ['One statement per choice, never a copy-and-paste.', 'Precise facts rather than general sentences.', 'Get it proofread (form tutor, Psy-EN, family).'],
    ['Copying out your report.', 'Writing "ever since I was little I have dreamed of…".', 'Going over the character limit or handing in a text full of mistakes.'],
    'Plumo wrote "I am motivated" 300 times to fill his 1,500 characters. The panel found it… not very motivating. 📝');
  t('ps-reponses', 'Parcoursup answers and what comes next',
    ['Possible answers: "Oui", "Oui-si" (with a support programme), "En attente" (waiting list) and, for selective courses, "Non".',
     'You keep only one offer at a time; you can keep the waiting-list choices you prefer.',
     'Answer within the deadline shown, or the offer is withdrawn; giving up is final.',
     'Extra phase (10 June → 9 September 2027): up to 10 new choices in courses with places; the CAES helps candidates with no offer.',
     'After definitive acceptance: administrative enrolment, the CVEC (unless exempt) and, if needed, a grant through the student social file.'],
    'On 1 June you get a "Oui" for a BTS and two waiting-list places for a BUT. What do you do?', ['Accept the BTS "Oui" within the deadline, to secure a place.', 'Keep both BUT choices on the waiting list if you prefer them.', 'Rank the waiting-list choices between 4 and 7 June.', 'If a BUT place opens up, accept it: the BTS place is then freed.'],
    ['Check your file every day in June.', 'Only keep on the waiting list what you really prefer.', 'Prepare a plan B (extra phase, apprenticeship).'],
    ['Missing an answer deadline.', 'Accepting definitively too soon.', 'Panicking about waiting lists: they move.'],
    'Plumo got a "Oui-si" and thought it meant "yes, if you sing". So he gave a little concert, then followed the support programme anyway. 🎤');
  t('ps-filieres', 'Courses after the bac',
    ['University: a 3-year licence (180 ECTS credits), then a 2-year master (apply on Mon Master), then a doctorate.',
     'BUT: 3 years at an IUT, bachelor’s status; BTS: 2 years, usually at a lycée; career-focused courses with placements.',
     'CPGE: 2 years to prepare for grandes écoles entrance exams; post-bac engineering schools over 5 years.',
     'Apprenticeship: alternating company and training centre, with a contract and a salary, from CAP to engineering degree.',
     'Health and social care: nursing school (IFSI) over 3 years, health studies at university with selection; DN MADE for crafts and design.'],
    'Compare two plans: a computing licence or a BUT in computing.', ['Length: 3 years in both cases.', 'Place: university (licence) or IUT (BUT).', 'Teaching: more theoretical in the licence; many projects and placements in the BUT.', 'Next: a master is possible in both cases (the BUT has bachelor’s status).'],
    ['Compare length, place, teaching, selection and prospects.', 'Check admission and success rates on Parcoursup.', 'Balance ambitious choices and more accessible ones.'],
    ['Mixing up BTS and BUT.', 'Thinking a licence leads nowhere.', 'Forgetting apprenticeships, which exist at every level.'],
    'Plumo could not choose between BTS, BUT and CPGE. He took notes on all of them… and made a fact sheet. That is a start. 🗂️');
})();
