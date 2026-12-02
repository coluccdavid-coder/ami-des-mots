// Ami des mots — v12.2 : fiches de cours des 7 nouveaux chapitres du BFI (Connaissance du monde et ACL), en anglais
// comme les questions. La vanne de Plumo taquine la confusion, jamais l'élève. À faire relire par des professeurs de section.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('anglais-inter/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const CDM = ['Start from a precise, open question.', 'Back every idea with a source, a figure or a case study.', 'Compare at least two countries or scales (local, national, global).'];

  f('cdm-societe', 'Knowledge of the world 1: thinking about society',
    ['The portal has three entries: how societies are structured and change; how the State and institutions work; how to express and argue an opinion.', 'Key ideas: separation of powers (Montesquieu), rule of law, federal and unitary states, the UK’s uncodified constitution, the US Bill of Rights.', 'Social change: social mobility, ageing populations, urbanisation, the gender pay gap.', 'Opinion and media: the press as the “fourth estate”, echo chambers, populism, checking sources.', 'Hedge your opinions: “It could be argued that…”, “To some extent…”.'],
    'Is the UK more or less democratic than the US because it has no written constitution?',
    ['Define the terms: codified (US, 1787) versus uncodified constitution (UK).', 'Show how each system protects rights: Bill of Rights and Supreme Court; statutes, conventions and parliamentary sovereignty.', 'Weigh strengths and limits of each, with examples.', 'Conclude with a nuanced answer: democracy depends on practice, not only on a text.'],
    CDM,
    ['Giving an opinion with no evidence.', 'Confusing the UK Parliament with the US Congress.', 'Using sweeping words such as “always” and “everybody”.'],
    'Plumo tried to separate the powers in his nest: one twig for each. The nest fell apart, the theory survived. 🪺');

  f('cdm-habiter', 'Knowledge of the world 2: inhabiting the world',
    ['Three entries: sharing spaces (living, working, leisure); moving around (daily, holidays, abroad, emigrating); welcoming cultural and linguistic diversity.', 'Urban vocabulary: megacity (over 10 million), urban sprawl, gentrification, gated community, commuting, green belt.', 'Mobility: refugees (1951 Geneva Convention), diaspora, remittances, brain drain, the Schengen Area.', 'Diversity: about 7,000 languages, lingua franca, integration versus assimilation, “melting pot” and “salad bowl”.', 'Case studies: the Windrush generation, Ellis Island, overtourism in Venice or Barcelona.'],
    'How can a city welcome tourists without pushing out its residents?',
    ['Describe the problem with figures: visitors per resident, housing prices, short-term rentals.', 'Identify the actors: residents, tourists, local authorities, businesses.', 'Compare measures: entry fees, limits on short-term rentals, spreading visitors in time and space.', 'Evaluate and conclude: which balance protects both the economy and residents’ quality of life?'],
    CDM,
    ['Confusing a migrant with a refugee.', 'Describing a place without people in it.', 'Forgetting to compare scales (neighbourhood, city, country).'],
    'Plumo complained about overtourism in his tree. It was three sparrows and a pigeon. 🐦');

  f('cdm-avenir', 'Knowledge of the world 3: building a common future',
    ['Three entries: protect, conserve, improve; seek the paths of sustainable development; innovate, create, evolve.', 'Sustainable development: Brundtland Report (1987), 17 Sustainable Development Goals (2015), Paris Agreement (well below 2 °C, aim for 1.5 °C).', 'Tools and ideas: carbon footprint, net zero, circular economy, fair trade, precautionary principle.', 'Heritage and nature: UNESCO World Heritage Convention (1972), biodiversity loss driven mainly by land-use change.', 'Innovation and its rules: open source, patents (about 20 years), GDPR (2018), the EU AI Act (2024).'],
    'Can technological innovation alone solve climate change?',
    ['Define the terms: innovation, mitigation, adaptation.', 'Give evidence for: renewable energy costs falling, electric vehicles, carbon capture.', 'Give evidence against: rebound effects, slow deployment, the need for behaviour change and regulation.', 'Conclude: innovation is necessary but must be combined with policies and changes in lifestyles.'],
    CDM,
    ['Believing every “green” label (greenwashing).', 'Confusing weather and climate.', 'Forgetting the social side of sustainability.'],
    'Plumo invented a solar-powered worm detector. It only works at night. Back to the drawing board. 🌙');

  f('cdm-projet', 'Knowledge of the world: the partner project and the oral',
    ['The project is built during premiere and terminale with an international partner: an institution, a foundation, an NGO, a local authority or a representative person.', 'It is linked to one or more of the three thematic portals.', 'The oral lasts 20 minutes with no preparation: up to 10 minutes of presentation, then up to 10 minutes of interaction, in the section language.', 'The jury has two examiners (a language teacher and a non-linguistic subject teacher) who never assess their own students; bring a paper or digital support.', 'Expected level: C1/C2, plus transversal skills (approach, documentation, analysis).'],
    'Plan a 10-minute presentation of a project on plastic waste with a marine conservation NGO.',
    ['Minute 0–1: context and research question (“How can a coastal school reduce plastic waste reaching the sea?”).', 'Minutes 1–4: the partner, your approach and your sources.', 'Minutes 4–8: findings, actions carried out, results with figures.', 'Minutes 8–10: reflection (difficulties, what you learned) and opening.'],
    ['Rehearse with a timer and cut what does not serve the question.', 'Prepare likely jury questions and short, honest answers.', 'Keep a logbook of every step with your partner.'],
    ['Reading a script instead of speaking to the jury.', 'Describing the partner without showing your own analysis.', 'Forgetting to cite sources on the support.'],
    'Plumo’s partner was a pigeon from Lisbon. The interview went well, but the minutes were mostly “coo”. 🕊️');

  f('acl-shakespeare', 'ACL: Shakespeare in depth',
    ['Genres: tragedies (Hamlet, Macbeth, Othello, King Lear), comedies (A Midsummer Night’s Dream, Twelfth Night), histories (Henry V), romances (The Tempest).', 'Verse: iambic pentameter; blank verse = unrhymed iambic pentameter; prose often marks comic or lower-status characters.', 'The Shakespearean sonnet: three quatrains and a couplet, ABAB CDCD EFEF GG.', 'Dramatic tools: soliloquy, dramatic irony, comic relief, disguise.', 'Tragic theory: hamartia (tragic flaw) and catharsis (Aristotle).'],
    'Analyse how Shakespeare uses dramatic irony in Othello.',
    ['Define dramatic irony: the audience knows more than the characters.', 'Locate it: Iago reveals his plans to the audience in soliloquies while Othello trusts “honest Iago”.', 'Analyse the effect: tension, pity, and horror as the audience watches the trap close.', 'Link to the genre: dramatic irony makes the tragedy feel inevitable.'],
    ['Quote briefly and analyse each quotation.', 'Always link a device to its effect on the audience.', 'Situate the scene in the structure of the play (act, turning point).'],
    ['Confusing a soliloquy with an aside or a dialogue.', 'Retelling the plot instead of analysing.', 'Forgetting that plays are written to be performed.'],
    'Plumo tried a soliloquy in the garden. The cat answered. It is now a dialogue. 🐈');

  f('acl-novel', 'ACL: the British novel from Austen to Ishiguro',
    ['19th century: Austen (Pride and Prejudice, free indirect discourse), the Brontës (Jane Eyre, Wuthering Heights), Dickens (serial novels), Hardy (Wessex), Mary Shelley (Frankenstein).', 'Modernism: stream of consciousness — Woolf (Mrs Dalloway) and Joyce (Ulysses, Bloomsday, 16 June 1904).', 'Dystopia: Huxley (Brave New World, 1932), Orwell (Nineteen Eighty-Four, 1949), Golding (Lord of the Flies, 1954), Atwood (The Handmaid’s Tale, 1985).', 'Contemporary: Ishiguro (The Remains of the Day, Never Let Me Go; Nobel 2017), Zadie Smith (White Teeth).', 'Narrative tools: omniscient narrator, first-person and unreliable narrator, epistolary form, Bildungsroman, Gothic.'],
    'Why is Stevens, in The Remains of the Day, called an unreliable narrator?',
    ['Define the unreliable narrator: a narrator whose account cannot be fully trusted.', 'Find the clues: what Stevens omits, his formal language, the gaps between his words and the events.', 'Analyse the effect: the reader reconstructs what he hides, especially his feelings for Miss Kenton.', 'Conclude on the theme: dignity and self-deception.'],
    ['Identify the narrator and the point of view first.', 'Connect form (narration, structure) with themes.', 'Use the context of the period without turning it into a history lesson.'],
    ['Confusing the author with the narrator.', 'Treating all 19th-century novels as the same.', 'Summarising the plot instead of analysing techniques.'],
    'Plumo started writing an epistolary novel. After three letters to himself, he admitted it was a diary. ✉️');

  f('acl-exam', 'ACL: the written exam and the oral',
    ['Written exam: 4 hours, choice of subjects; task types — summary or report, synthesis/commentary/analysis, essay or dissertation; electronic dictionaries banned.', 'Oral: usually 20 minutes after 20 minutes of preparation (up to 10 of presentation, up to 10 of interview); 15 minutes for the British BFI.', 'Expected level: C1/C2 in the section language; the examiner never assesses their own students.', 'Essay toolkit: hook, context, defined terms, thesis statement, plan; PEEL paragraphs; conclusion that answers and opens.', 'Style: literary present, formal register (no contractions), precise connectors (nevertheless, whereas, consequently).'],
    'Prepare the introduction of an essay on “To what extent is ambition the cause of Macbeth’s downfall?”',
    ['Hook: a short, relevant idea about ambition in tragedy.', 'Context: the play (about 1606) and the main events.', 'Define terms: ambition, downfall, “to what extent”.', 'Thesis and plan: ambition drives him, but the witches and Lady Macbeth also play a role — the answer is nuanced.'],
    ['Spend time planning before writing.', 'Embed short quotations and analyse them.', 'Keep 15 minutes at the end to reread.'],
    ['Writing a long plot summary.', 'Giving an opinion without arguments.', 'Running out of time because there was no plan.'],
    'Plumo planned his essay so carefully that the bell rang before he wrote it. Balance is everything. 🔔');
})();
