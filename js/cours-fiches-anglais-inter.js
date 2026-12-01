// Ami des mots — v10.80 : fiches de cours de l'ANGLAIS SECTION INTERNATIONALE et du BFI (49 chapitres), rédigées en anglais
// comme les questions. La vanne de Plumo taquine la confusion, jamais l'élève. À faire relire par des professeurs de section.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter('anglais-inter/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  const LIT = ['Quote briefly and analyse each quotation.', 'Link every technique to its effect on the reader.', 'Use the present tense to discuss a text.'];
  const GR = ['Spot the time markers before choosing a tense.', 'Learn one clear example sentence for each rule.', 'Reread your writing aloud to check agreement.'];
  const HG = ['Date and locate every event or place.', 'Use precise vocabulary (cause, consequence, turning point).', 'Support each idea with a document or an example.'];

  // ── Cycles et niveaux ──
  f('si-6e', '6e international: reading and grammar', ['Read for gist first, then for detail.', 'Present simple for habits, present continuous for actions now.', 'Questions use do/does in the present simple.', 'Build vocabulary with themed lists.'],
    'Correct: “She don’t like reading.”', ['The subject is “she” (third person singular).', 'In the negative, use “doesn’t”.', 'Correct sentence: “She doesn’t like reading.”'], GR,
    ['Forgetting the -s in the third person singular.', 'Using “don’t” with he, she or it.', 'Translating word for word from French.'],
    'Plumo said “he don’t fly”. His grammar teacher flew into action. 🐦');
  f('si-5e', '5e international: narrative and poetry', ['A narrative has a setting, characters, a conflict and a resolution.', 'Past simple tells the main events; past continuous sets the background.', 'Poetry uses rhythm, rhyme and imagery.', 'A narrator can be first person or third person.'],
    'Identify the tenses: “I was walking home when it started to rain.”', ['“was walking” is past continuous: the background action.', '“started” is past simple: the event that interrupts.', 'This structure creates suspense in a story.'], LIT,
    ['Mixing present and past without a reason.', 'Confusing narrator and author.', 'Listing techniques without explaining effects.'],
    'Plumo wrote a poem that rhymed “nest” with “nest” twelve times. Rhyme needs a little variety. 📝');
  f('si-4e', '4e international: Shakespeare, rhetoric and grammar', ['Shakespeare wrote comedies, tragedies and histories.', 'Rhetoric: ethos (credibility), pathos (emotion), logos (logic).', 'Present perfect links the past to the present.', 'Iambic pentameter: ten syllables, unstressed-stressed.'],
    'Which appeal is used in “Think of the children who will suffer”?', ['The sentence aims to make the audience feel pity.', 'Emotion is pathos.', 'It is an appeal to pathos.'], LIT,
    ['Confusing ethos and logos.', 'Using the present perfect with a finished time (“yesterday”).', 'Paraphrasing a speech without analysing it.'],
    'Plumo tried to persuade his teacher with pathos alone. The teacher asked for some logos too. 🎭');
  f('si-3e', '3e international: towards the brevet international option', ['The written exam tests literature and language.', 'The oral tests discussion of a studied text.', 'Structure: introduction, developed paragraphs, conclusion.', 'B2 level: nuance, connectors, varied tenses.'],
    'How do you build a strong analytical paragraph?', ['Point: state your idea.', 'Evidence: a short quotation.', 'Explanation: analyse how the language creates meaning.'], LIT,
    ['Retelling the story instead of analysing.', 'Quoting long passages.', 'Forgetting to answer the question.'],
    'Plumo answered the essay question with the whole plot. The examiner wanted analysis, not a replay. 📚');
  f('si-2nde', '2nde international: literature', ['Study themes, narrative voice and context.', 'Identify genres: novel, short story, drama, poetry.', 'Context matters: historical and social background.', 'Compare texts to build arguments.'],
    'How do you introduce a text in a commentary?', ['Name the author, the work and its date.', 'Give the context briefly.', 'State the main theme and your line of argument.'], LIT,
    ['Starting with a biography of the author.', 'Forgetting a clear argument.', 'Ignoring the narrative point of view.'],
    'Plumo started his commentary with the author’s favourite breakfast. Context, yes; menu, no. 🍳');
  f('bfi-1re', 'BFI 1re: cultural and linguistic depth', ['The BFI (baccalauréat français international) includes advanced English literature and history-geography.', 'C1: precise vocabulary, complex sentences, clear argument.', 'Works are studied in context with critical reading.', 'Oral and written exams test analysis and debate.'],
    'How do you move from description to analysis?', ['Describe: what does the text say?', 'Analyse: how does it say it (style, structure)?', 'Interpret: why does it matter (theme, effect)?'], LIT,
    ['Staying at the level of description.', 'Using vague words like “interesting”.', 'Forgetting to link to the context.'],
    'Plumo described a poem as “nice”. The BFI jury asked for something a bit more precise. 🧐');
  f('bfi-tle', 'BFI Tle: literature, rhetoric and knowledge of the world', ['Final year: literature exam, oral, and “Connaissance du monde”.', 'Rhetoric: structure, tone, register, persuasion.', 'World issues connect literature and current affairs.', 'C1 to C2: precision and fluency.'],
    'How do you prepare the “Connaissance du monde” oral?', ['Choose a global issue and research reliable sources.', 'Build a clear argument with examples from several countries.', 'Practise speaking for the required time and answering questions.'], LIT,
    ['Reciting notes without interaction.', 'Using only one point of view.', 'Ignoring recent events.'],
    'Plumo prepared his oral on global issues by reading only the weather forecast. The topic was a little wider. 🌍');

  // ── DNL histoire-géographie ──
  f('dnl-6e', 'DNL 6e: first civilisations and the ancient world', ['Writing appears in Mesopotamia around 3300 BC.', 'Ancient Egypt: pharaohs, the Nile, pyramids.', 'Greece: city-states, Athenian democracy.', 'Rome: from Republic to Empire.'],
    'Why did early civilisations develop near rivers?', ['Rivers provided water and fertile soil.', 'Farming produced surpluses that fed cities.', 'Rivers also helped trade and transport.'], HG,
    ['Mixing up BC and AD dates.', 'Confusing Greek democracy with modern democracy.', 'Forgetting maps and locations.'],
    'Plumo dated the pyramids to last Tuesday. His timeline needed a few more centuries. 🏛️');
  f('dnl-5e', 'DNL 5e: Middle Ages to absolute monarchy', ['Feudal system: lords, vassals, peasants.', 'The Church shaped medieval life.', 'Renaissance and great discoveries (1492).', 'Absolute monarchy: Louis XIV.'],
    'How did the feudal system work?', ['A lord gave land (a fief) to a vassal.', 'The vassal promised loyalty and military service.', 'Peasants worked the land and paid dues.'], HG,
    ['Confusing vassal and serf.', 'Dating the Renaissance too early.', 'Forgetting the role of the Church.'],
    'Plumo tried to become a feudal lord of the school playground. Nobody swore loyalty. 🏰');
  f('dnl-4e', 'DNL 4e: Enlightenment, revolutions, industry, empire', ['Enlightenment thinkers promoted reason and rights.', 'American Revolution (1776) and French Revolution (1789).', 'Industrial Revolution: steam, factories, cities.', 'Colonial empires expanded in the 19th century.'],
    'What were the causes of the French Revolution?', ['Financial crisis of the monarchy.', 'Inequalities between the three estates.', 'Enlightenment ideas challenging absolute power.'], HG,
    ['Confusing causes and consequences.', 'Forgetting the American example.', 'Presenting industrialisation without its social effects.'],
    'Plumo started his own revolution against homework. It lasted until dinner. ⚙️');
  f('dnl-3e', 'DNL 3e: the 20th century, France and Europe', ['World War I (1914–1918) and World War II (1939–1945).', 'Totalitarian regimes in the interwar years.', 'Cold War (1947–1991).', 'European construction and the Fifth Republic (1958).'],
    'Why is the Cold War called “cold”?', ['The USA and the USSR never fought directly.', 'They competed through arms, space and alliances.', 'Conflicts happened indirectly, in other countries.'], HG,
    ['Mixing up the dates of the two world wars.', 'Forgetting the role of decolonisation.', 'Confusing the EU and the UN.'],
    'Plumo thought the Cold War was about air conditioning. History had another story. ❄️');
  f('dnl-2nde', 'DNL 2nde: from the Mediterranean to revolutions; population and environment', ['The Mediterranean as a crossroads of civilisations.', 'Renaissance, Reformation and the Enlightenment.', 'Population growth and demographic transition.', 'Sustainable development: environment, economy, society.'],
    'What is the demographic transition?', ['A move from high birth and death rates to low ones.', 'Death rates fall first, so the population grows fast.', 'Then birth rates fall and growth slows.'], HG,
    ['Confusing birth rate and fertility rate.', 'Forgetting regional differences.', 'Ignoring the environmental dimension.'],
    'Plumo calculated the world population by counting pigeons. Demographers use other data. 📊');
  f('dnl-1re', 'DNL BFI 1re: 1789–1914 and metropolisation', ['Revolutions and nation-states in the 19th century.', 'Industrialisation and social change.', 'Colonial expansion before 1914.', 'Metropolisation: growth and influence of big cities.'],
    'What is metropolisation?', ['The concentration of people, wealth and power in big cities.', 'These cities are connected to global networks.', 'It creates opportunities but also inequalities.'], HG,
    ['Confusing urbanisation and metropolisation.', 'Forgetting examples of global cities.', 'Ignoring inequalities inside cities.'],
    'Plumo tried to turn his nest into a global metropolis. The network was limited to one branch. 🏙️');
  f('dnl-tle', 'DNL BFI Tle: from 1929 to today; seas and globalisation', ['The 1929 crisis and its global effects.', 'World War II, decolonisation and the Cold War.', 'Globalisation and the role of seas and oceans.', 'Maritime routes, ports and chokepoints.'],
    'Why are seas central to globalisation?', ['Most world trade travels by sea.', 'Ports and straits are strategic nodes.', 'Control of maritime routes is a power issue.'], HG,
    ['Forgetting the exact dates of key events.', 'Confusing a strait and a canal.', 'Ignoring environmental issues of the oceans.'],
    'Plumo tried to cross the Atlantic on a cork. Container ships are slightly more efficient. 🚢');

  // ── Méthode ──
  f('methode-3e', '3e: speaking and writing skills', ['Plan before writing: ideas, structure, examples.', 'Use connectors: however, moreover, therefore.', 'Speaking: eye contact, clear voice, short notes.', 'Check spelling and tenses at the end.'],
    'How do you structure a 2-minute oral presentation?', ['Introduce the topic and your plan.', 'Develop two or three points with examples.', 'Conclude with a personal opinion or a question.'], GR,
    ['Reading your notes word for word.', 'Forgetting connectors.', 'Running out of time.'],
    'Plumo spoke so fast that his 2-minute talk lasted 20 seconds. Pace matters. ⏱️');
  f('methode-1re', 'BFI 1re: essay and commentary method', ['Commentary: analyse a given text in depth.', 'Essay: answer a question with an argument across several texts.', 'Introduction: context, question, line of argument.', 'Each paragraph: point, evidence, analysis, link.'],
    'What is the difference between an essay and a commentary?', ['A commentary focuses on one extract and its techniques.', 'An essay answers a general question using several works.', 'Both need a clear argument and precise evidence.'], LIT,
    ['Writing a plot summary.', 'Forgetting a thesis.', 'Using quotations without analysis.'],
    'Plumo wrote an essay that was really a summary. The teacher wanted an argument. ✍️');
  f('methode-tle', 'BFI Tle: Connaissance du monde oral and DNL method', ['Use documents critically: source, date, point of view.', 'Organise your answer: problem, argument, conclusion.', 'Combine history, geography and current affairs.', 'Speak clearly and engage with the examiners’ questions.'],
    'How do you analyse a historical document?', ['Identify its nature, author, date and context.', 'Explain its main ideas with references to the text.', 'Assess its interest and its limits.'], HG,
    ['Paraphrasing without explaining.', 'Ignoring the author’s point of view.', 'Forgetting to conclude.'],
    'Plumo analysed a document without reading its date. It was from another century entirely. 📜');

  // ── Ateliers 6e → Tle ──
  f('si-6e-grammar', '6e grammar workshop', ['Present simple vs present continuous.', 'Questions: auxiliary + subject + verb.', 'Comparatives: taller, more interesting; superlatives: the tallest.', 'Past simple: regular (-ed) and irregular verbs.'],
    'Make the comparative and superlative of “good”.', ['“Good” is irregular.', 'Comparative: better.', 'Superlative: the best.'], GR,
    ['Saying “more good” or “gooder”.', 'Forgetting “do” in questions.', 'Adding -ed to irregular verbs.'],
    'Plumo said “I am the most good flyer”. His grammar needed a quick flight lesson. ✈️');
  f('si-6e-vocab', '6e vocabulary and spelling', ['Group words by theme (school, family, food).', 'Learn spelling patterns (silent letters: knife, write).', 'Use words in sentences to remember them.', 'Plural spelling: box → boxes, baby → babies.'],
    'Spell the plural of “city” and “key”.', ['“City” ends in consonant + y: change y to ies.', 'Plural: cities.', '“Key” ends in vowel + y: just add s: keys.'], GR,
    ['Writing “citys”.', 'Forgetting silent letters.', 'Learning lists without context.'],
    'Plumo wrote “babys” on his poster. The y needed a little transformation. 🍼');
  f('si-6e-reading', '6e myths, legends, fables and tales', ['Myths explain the world through gods and heroes.', 'Legends mix history and imagination.', 'Fables teach a moral with animal characters.', 'Fairy tales follow a pattern: situation, problem, adventure, ending.'],
    'What is the moral of “The Tortoise and the Hare”?', ['The hare is fast but overconfident.', 'The tortoise is slow but steady.', 'Moral: slow and steady wins the race.'], LIT,
    ['Confusing myth and legend.', 'Forgetting to state the moral.', 'Retelling instead of explaining.'],
    'Plumo identified with the hare and stopped revising. The tortoise won the test. 🐢');
  f('si-6e-writing', '6e writing and speaking', ['A sentence needs a subject and a verb.', 'A paragraph has one main idea.', 'Descriptions use adjectives and the five senses.', 'Speak in short, clear sentences.'],
    'Improve: “The house was nice.”', ['Replace “nice” with precise adjectives.', 'Add a sense: sight, sound or smell.', 'Example: “The old stone house smelled of fresh bread.”'], GR,
    ['Using “nice” and “good” everywhere.', 'Writing very long sentences without punctuation.', 'Forgetting capital letters.'],
    'Plumo described his nest as “nice” five times. Adjectives can do more. 🪺');
  f('dnl-6e-geo', 'DNL 6e geography: cities, coasts and deserts', ['More than half of the world’s population lives in cities.', 'Coasts attract people, tourism and trade.', 'Deserts have low rainfall and few inhabitants.', 'Living spaces are shaped by constraints and resources.'],
    'Why do so many people live on coasts?', ['Coasts offer trade, fishing and transport.', 'The climate is often milder.', 'Tourism creates jobs.'], HG,
    ['Thinking deserts are always hot.', 'Forgetting to use a map.', 'Confusing city and metropolis.'],
    'Plumo planned a holiday in the desert with a raincoat. He probably won’t need it. 🏜️');
  f('si-5e-grammar', '5e grammar workshop', ['Past simple vs present perfect.', 'Modals: can, must, should, might.', 'Passive voice: be + past participle.', 'Irregular verbs: go-went-gone, see-saw-seen.'],
    'Turn into the passive: “The cat ate the fish.”', ['The object “the fish” becomes the subject.', 'Use “was” + past participle “eaten”.', '“The fish was eaten by the cat.”'], GR,
    ['Using the present perfect with “yesterday”.', 'Forgetting “be” in the passive.', 'Mixing up past simple and past participle.'],
    'Plumo said “the seeds were ate”. The passive needs the past participle: eaten. 🌻');
  f('si-5e-vocab', '5e vocabulary, idioms and phrasal verbs', ['Idioms have a figurative meaning: “break the ice”.', 'Phrasal verbs: verb + particle (give up, look after).', 'Learn them in context.', 'Use a dictionary to check meanings and examples.'],
    'What does “give up” mean?', ['It is a phrasal verb.', 'Its meaning is not literal.', 'It means to stop trying or to quit.'], GR,
    ['Translating idioms literally.', 'Forgetting the particle.', 'Learning without example sentences.'],
    'Plumo took “it’s raining cats and dogs” literally and opened an umbrella for the pets. 🌧️');
  f('si-5e-reading', '5e adventure novels and poetry', ['Adventure novels: journey, danger, courage, transformation.', 'The hero often faces trials.', 'Poetry: stanza, rhyme scheme, imagery.', 'Imagery creates pictures in the reader’s mind.'],
    'How does a writer create suspense?', ['Short sentences and cliffhangers.', 'Hidden information and dramatic irony.', 'Descriptions of danger and the character’s fear.'], LIT,
    ['Confusing a stanza and a verse line.', 'Retelling the plot.', 'Forgetting the effect on the reader.'],
    'Plumo created suspense by forgetting the end of his story. That was not quite the technique. 🗺️');
  f('si-5e-writing', '5e narrative writing and speaking', ['A good story: setting, character, problem, climax, resolution.', 'Use dialogue with correct punctuation.', 'Vary sentence length for rhythm.', 'Show, don’t tell.'],
    'Rewrite “She was scared” using “show, don’t tell”.', ['Describe physical signs of fear.', 'Use action and senses.', '“Her hands trembled as the door creaked open.”'], GR,
    ['Telling emotions instead of showing them.', 'Forgetting quotation marks in dialogue.', 'Ending the story suddenly.'],
    'Plumo told us he was brave. Showing us would have been more convincing. 🦸');
  f('dnl-5e-geo', 'DNL 5e geography: population, resources, sustainable development', ['World population: more than 8 billion people.', 'Resources are unequally distributed (water, energy, food).', 'Sustainable development balances economy, society and environment.', 'Access to water is a major global issue.'],
    'What are the three pillars of sustainable development?', ['Economic: create wealth.', 'Social: meet everyone’s needs fairly.', 'Environmental: protect resources for future generations.'], HG,
    ['Forgetting the social pillar.', 'Confusing renewable and non-renewable resources.', 'Giving no examples.'],
    'Plumo saved water by drinking only juice. Sustainable development is a bit wider. 💧');
  f('si-4e-grammar', '4e grammar workshop', ['Present perfect and past perfect.', 'Conditionals: zero, first, second.', 'Passive in different tenses.', 'Gerund or infinitive after certain verbs (enjoy doing, want to do).'],
    'Complete: “If I ___ (have) wings, I would fly.”', ['This is an imaginary situation: second conditional.', 'Structure: if + past simple, would + verb.', '“If I had wings, I would fly.”'], GR,
    ['Using “would” in the if-clause.', 'Confusing gerund and infinitive.', 'Mixing up past perfect and past simple.'],
    'Plumo said “if I would have wings”. He already has some, and the grammar needed fixing. 🪽');
  f('si-4e-vocab', '4e vocabulary, idioms and word formation', ['Prefixes change meaning: un-, dis-, re-.', 'Suffixes change word class: -ness, -ment, -ful, -less.', 'Word families: happy, happiness, unhappy, happily.', 'Idioms enrich expression.'],
    'Form a noun and an adverb from “careful”.', ['Noun: care (or carefulness).', 'Adverb: add -ly.', 'Carefully.'], GR,
    ['Adding the wrong prefix (“inhappy”).', 'Confusing adjective and adverb.', 'Overusing idioms.'],
    'Plumo was “unflyable” after lunch. The word does not exist, but we understood. 😄');
  f('si-4e-reading', '4e Shakespeare, Gothic fiction and short stories', ['Shakespeare: Romeo and Juliet, Macbeth, A Midsummer Night’s Dream.', 'Gothic fiction: mystery, the supernatural, dark settings (Mary Shelley, Bram Stoker).', 'Short stories focus on one event and a twist.', 'Dramatic irony: the audience knows more than the characters.'],
    'What makes a story Gothic?', ['A dark or isolated setting (castle, storm).', 'Mystery or supernatural elements.', 'An atmosphere of fear and suspense.'], LIT,
    ['Confusing Gothic with horror films only.', 'Forgetting the setting’s role.', 'Retelling the plot.'],
    'Plumo read Dracula and slept with a torch. Gothic fiction is very effective. 🦇');
  f('si-4e-writing', '4e argumentative writing and debate', ['State a clear opinion (thesis).', 'Support it with arguments and examples.', 'Address a counter-argument and refute it.', 'Conclude by restating your view.'],
    'How do you refute a counter-argument?', ['Present the opposing view fairly.', 'Show its limits with evidence.', 'Return to your own argument.'], LIT,
    ['Ignoring the other side.', 'Using emotion only.', 'Forgetting a conclusion.'],
    'Plumo won the debate by talking loudest. The judges preferred arguments. 🗣️');
  f('dnl-4e-geo', 'DNL 4e geography: globalisation, mobility, tourism', ['Globalisation: growing links between places through trade, people and information.', 'Migration has economic, political and environmental causes.', 'Tourism is a major global industry.', 'Global cities concentrate power and networks.'],
    'What are push and pull factors in migration?', ['Push factors make people leave (war, poverty).', 'Pull factors attract them (jobs, safety).', 'Migration often combines both.'], HG,
    ['Confusing migrant and tourist.', 'Forgetting regional examples.', 'Presenting globalisation as only positive or only negative.'],
    'Plumo migrated from the kitchen to the garden. Push factor: the cat. 🐈');
  f('si-3e-grammar', '3e advanced grammar', ['Mixed conditionals: past condition, present result.', 'Modals of deduction: must, might, can’t + have + past participle.', 'Inversion for emphasis: “Never have I seen…”.', 'Reported speech: tense backshift.'],
    'Complete: “He ___ (be) at home; his car is outside.”', ['We are making a logical deduction about the present.', 'We are almost sure it is true.', '“He must be at home.”'], GR,
    ['Using “must” for impossibility (use “can’t”).', 'Forgetting inversion after negative adverbs.', 'Not shifting tenses in reported speech.'],
    'Plumo said “he can’t be at home” while the car was outside. Deduction is all about the clues. 🔍');
  f('si-3e-vocab', '3e formal, academic and historical vocabulary', ['Formal register avoids contractions and slang.', 'Academic verbs: analyse, argue, illustrate, suggest.', 'Historical vocabulary: treaty, regime, alliance, propaganda.', 'Precise words make arguments stronger.'],
    'Make this formal: “Lots of people think it’s bad.”', ['Replace “lots of” with “many”.', 'Replace “think it’s bad” with a precise verb.', '“Many people consider it harmful.”'], GR,
    ['Using contractions in an essay.', 'Repeating “thing” and “stuff”.', 'Misusing technical terms.'],
    'Plumo wrote “stuff” five times in his history essay. The examiner wanted vocabulary. 📖');
  f('si-3e-reading', '3e 20th-century literature', ['George Orwell: Animal Farm, Nineteen Eighty-Four (power, propaganda).', 'John Steinbeck: Of Mice and Men (dreams, loneliness).', 'Harper Lee: To Kill a Mockingbird (justice, racism).', 'War poetry: Wilfred Owen, Siegfried Sassoon.'],
    'What does Animal Farm criticise?', ['It is an allegory using farm animals.', 'It reflects the Russian Revolution and Stalin’s rule.', 'It shows how power can corrupt ideals.'], LIT,
    ['Reading an allegory literally.', 'Forgetting historical context.', 'Summarising instead of analysing.'],
    'Plumo read Animal Farm and asked to join the farm. He missed the point slightly. 🐷');
  f('si-3e-writing', '3e brevet international option: essay, analysis and oral', ['Written: literary analysis and essay.', 'Oral: present and discuss a studied work.', 'Use quotations, techniques and effects.', 'Manage time: plan, write, check.'],
    'How do you start the oral exam?', ['Present the work, its author and context.', 'Announce the theme or extract you will discuss.', 'Give your plan clearly.'], LIT,
    ['Learning a text by heart.', 'Forgetting to engage with questions.', 'Speaking without structure.'],
    'Plumo recited his oral like a robot. The examiners wanted a conversation. 🤖');
  f('dnl-3e-geo', 'DNL 3e geography: France’s territory and the European Union', ['France: metropolitan territory and overseas regions.', 'Urban areas, rural spaces and their dynamics.', 'The EU: 27 member states, single market, euro for many members.', 'Regional inequalities and cohesion policies.'],
    'Why does the EU fund poorer regions?', ['To reduce inequalities between regions.', 'To strengthen cohesion and the single market.', 'Through structural funds for infrastructure and jobs.'], HG,
    ['Confusing the EU and the eurozone.', 'Forgetting overseas France.', 'Giving no examples.'],
    'Plumo tried to join the EU as a 28th member state. Applications for birds are not accepted. 🇪🇺');
  f('si-2nde-grammar', '2nde grammar (B2)', ['Narrative tenses: past simple, past continuous, past perfect.', 'Passive with modals: must be done.', 'Inversion after negative adverbials.', 'Relative clauses: defining and non-defining.'],
    'Combine: “My brother lives in London. He is a doctor.”', ['Use a non-defining relative clause.', 'Add commas around the extra information.', '“My brother, who lives in London, is a doctor.”'], GR,
    ['Using “which” for people.', 'Forgetting commas in non-defining clauses.', 'Overusing the passive.'],
    'Plumo said “the bird which I am”. People use “who”, birds too in grammar. 🐦');
  f('si-2nde-vocab', '2nde vocabulary: society, media, environment', ['Society: inequality, diversity, citizenship.', 'Media: bias, misinformation, fact-checking.', 'Environment: climate change, biodiversity, renewable energy.', 'Collocations: take action, raise awareness.'],
    'What is “fact-checking”?', ['Verifying claims against reliable sources.', 'Used by journalists and citizens.', 'It helps fight misinformation.'], GR,
    ['Confusing “misinformation” and “disinformation”.', 'Using vocabulary without collocations.', 'Forgetting precise examples.'],
    'Plumo shared a story about flying cows without fact-checking. The cows stayed on the ground. 🐄');
  f('si-2nde-fiction', '2nde contemporary fiction and short stories', ['Contemporary fiction explores identity, society and change.', 'Narrative voice shapes our view of events.', 'Short stories use compression and endings.', 'Themes often reflect current issues.'],
    'How does an unreliable narrator affect the reader?', ['The narrator’s version may be biased or false.', 'The reader must read between the lines.', 'It creates doubt and active reading.'], LIT,
    ['Trusting every narrator.', 'Ignoring the ending of a short story.', 'Forgetting the theme.'],
    'Plumo narrated his day and forgot to mention breaking the vase. An unreliable narrator indeed. 🏺');
  f('si-2nde-skills', '2nde commentary, essay, picture description and oral skills', ['Picture description: foreground, background, details, interpretation.', 'Commentary: introduction, analysis, conclusion.', 'Essay: thesis, arguments, examples.', 'Oral: fluency, interaction, structure.'],
    'How do you describe a picture?', ['Say what type of document it is and its general topic.', 'Describe from foreground to background.', 'Interpret: message, purpose, effect.'], LIT,
    ['Describing without interpreting.', 'Using “there is” in every sentence.', 'Forgetting the source.'],
    'Plumo described a painting by saying “there is” twenty times. Variety helps. 🖼️');
  f('bfi-1re-grammar', 'BFI 1re advanced grammar (C1)', ['Subjunctive: “It is essential that he be present.”', 'Inversion: “Not only did she…”.', 'Cleft sentences: “What I need is time.”', 'Advanced connectors: nevertheless, whereas, insofar as.'],
    'Rewrite for emphasis: “I need more time.”', ['Use a cleft sentence.', 'Put the focus with “What…is”.', '“What I need is more time.”'], GR,
    ['Forgetting the auxiliary in inversion.', 'Overusing advanced structures.', 'Confusing whereas and whereby.'],
    'Plumo used inversion in every sentence. Rarely has a text been so dizzy. 🌀');
  f('bfi-1re-poetry', 'BFI 1re poetry and drama', ['Romantic poets: Keats, Blake (nature, imagination).', 'American poetry: Whitman (free verse), Dickinson (dashes, compression).', 'Drama: Arthur Miller, Tennessee Williams, Samuel Beckett.', 'Analyse form, imagery, tone and stage directions.'],
    'What is free verse?', ['Poetry without regular rhyme or metre.', 'Rhythm comes from natural speech and repetition.', 'Whitman is a famous example.'], LIT,
    ['Ignoring stage directions in drama.', 'Confusing tone and theme.', 'Quoting without analysing.'],
    'Plumo wrote free verse that was mostly free of verse. A little structure helps. 🎶');
  f('bfi-1re-america', 'BFI 1re American literature', ['Mark Twain: Huckleberry Finn (freedom, race).', 'Herman Melville: Moby-Dick (obsession).', 'Ernest Hemingway: minimalist style.', 'Steinbeck, Baldwin, Toni Morrison: society, identity, memory.'],
    'What is Hemingway’s “iceberg theory”?', ['He writes few words on the surface.', 'Most of the meaning lies beneath.', 'The reader must infer emotions and themes.'], LIT,
    ['Confusing author and narrator.', 'Ignoring historical context (slavery, Depression, civil rights).', 'Summarising instead of analysing.'],
    'Plumo tried Hemingway’s style and wrote one word. A little more was needed. 🧊');
  f('dnl-1re-civ', 'DNL BFI 1re: British and American history and institutions', ['UK: constitutional monarchy, Parliament (Commons and Lords), Prime Minister.', 'USA: federal republic, Constitution (1787), separation of powers.', 'Checks and balances: President, Congress, Supreme Court.', 'Key moments: Magna Carta (1215), Declaration of Independence (1776).'],
    'What are checks and balances?', ['Power is divided between three branches.', 'Each branch can limit the others (veto, judicial review).', 'This prevents abuse of power.'], HG,
    ['Confusing the UK Parliament and the US Congress.', 'Forgetting the role of the Supreme Court.', 'Mixing up dates.'],
    'Plumo vetoed his own homework. In the USA, only the President can veto bills. 🏛️');
  f('bfi-tle-grammar', 'BFI Tle grammar and style (C1 → C2)', ['Register: formal, neutral, informal.', 'Nominalisation: “decide” → “decision”.', 'Hedging: it could be argued, arguably, to some extent.', 'Concision and precision.'],
    'Hedge this claim: “Social media destroys democracy.”', ['Avoid an absolute statement.', 'Add cautious language.', '“It could be argued that social media may weaken democratic debate.”'], GR,
    ['Writing absolute claims.', 'Overusing nominalisation.', 'Mixing registers.'],
    'Plumo said “absolutely everyone always agrees”. Hedging would help, arguably. 🤏');
  f('bfi-tle-world', 'BFI Tle world literature in English', ['Postcolonial voices: Salman Rushdie, Arundhati Roy, J. M. Coetzee.', 'Derek Walcott: Caribbean poetry and history.', 'Chimamanda Ngozi Adichie, Andrea Levy: identity and migration.', 'Themes: memory, language, power, belonging.'],
    'What does “postcolonial” literature explore?', ['The legacy of colonialism.', 'Identity, language and power after independence.', 'Voices that challenge colonial narratives.'], LIT,
    ['Treating all postcolonial authors as the same.', 'Ignoring historical context.', 'Forgetting the role of language.'],
    'Plumo read Rushdie and tried to speak with magical realism. His friends needed subtitles. 📚');
  f('bfi-tle-cdm', 'BFI Tle Connaissance du monde: global issues', ['Global issues: climate, migration, inequality, technology, health.', 'Use reliable sources and data.', 'Compare perspectives from different countries.', 'Build a nuanced argument.'],
    'How do you build a nuanced answer on climate policy?', ['Present the scientific consensus.', 'Compare national positions and constraints.', 'Evaluate solutions and their limits.'], HG,
    ['Presenting one view only.', 'Using outdated data.', 'Forgetting concrete examples.'],
    'Plumo solved climate change in one sentence. The jury asked for nuance. 🌍');
  f('dnl-tle-civ', 'DNL BFI Tle: the contemporary UK and USA', ['USA: civil rights movement (1950s–1960s), Martin Luther King.', 'UK: devolution (Scotland, Wales, Northern Ireland).', 'Brexit: referendum in 2016, UK left the EU in 2020.', 'Institutions and debates today.'],
    'What is devolution in the UK?', ['Transfer of powers from Westminster to regional governments.', 'Scotland, Wales and Northern Ireland have their own institutions.', 'Westminster keeps powers like defence and foreign affairs.'], HG,
    ['Confusing devolution and independence.', 'Mixing up the referendum date (2016) and departure (2020).', 'Forgetting the civil rights context.'],
    'Plumo devolved his homework to his little brother. That is not how devolution works. 🏴');
})();
