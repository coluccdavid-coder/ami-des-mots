// Ami des mots — v13.32 : section internationale, 2nde étoffée (6 → 9 chapitres) pour se rapprocher de la 1re et de la terminale.
// Trois chapitres de 20 questions, en anglais comme le reste de la section : poésie et théâtre, textes non fictionnels et rhétorique,
// géographie en anglais (DNL). Les œuvres sont citées par leur titre, jamais recopiées. Une fiche par chapitre, en anglais.
(function(){
  'use strict';
  const M = window.MATIERES, m = M && M.trouver('anglais-inter'); if(!m) return;
  const Q = l => l.map(([enonce, bon, faux, regle]) => ({ enonce, bon, faux:faux.map(([en, vanne]) => ({ en, vanne })), regle, lang:'en' }));

  const POE = Q([
    ['A sonnet has…', '14 lines', [['12 lines', 'Count again: fourteen. 🔢'], ['3 lines', 'That is closer to a haiku. 🌸'], ['no fixed length', 'A sonnet is a fixed form. 📏']], 'A sonnet is a 14-line poem, usually in iambic pentameter.'],
    ['A Shakespearean sonnet ends with…', 'a rhyming couplet', [['a single word', 'It ends with two rhyming lines. ✍️'], ['a chorus', 'Songs have choruses, sonnets do not. 🎵'], ['a stage direction', 'That belongs to drama. 🎭']], 'Three quatrains and a final couplet: ABAB CDCD EFEF GG.'],
    ['An iamb is…', 'an unstressed syllable followed by a stressed one', [['two stressed syllables', 'That is a spondee. 🥁'], ['a stressed syllable followed by an unstressed one', 'That is a trochee. 🔄'], ['a line of ten words', 'Metre counts syllables and stress, not words. 🔢']], 'da-DUM: “be-LOW”, “a-WAKE”.'],
    ['Iambic pentameter has…', 'five iambs per line', [['four iambs per line', 'That is tetrameter. 4️⃣'], ['six iambs per line', 'That is hexameter. 6️⃣'], ['five rhymes per line', 'Pentameter is about metre, not rhyme. 🔢']], 'Penta = five: ten syllables, five stresses.'],
    ['Blank verse is…', 'unrhymed iambic pentameter', [['verse with no metre and no rhyme', 'That is free verse. 🕊️'], ['a poem written on a blank page', 'Nice try, but no. 📄'], ['rhymed couplets', 'Blank verse does not rhyme. 🔕']], 'Shakespeare and Milton use blank verse a lot.'],
    ['A couplet is…', 'two consecutive lines that usually rhyme', [['a poem of four lines', 'That is a quatrain. 4️⃣'], ['a pause in a line', 'That is a caesura. ⏸️'], ['a pair of characters', 'In poetry it is a pair of lines. 👫']], 'Shakespearean sonnets end with a couplet.'],
    ['Enjambment is when…', 'a sentence runs on from one line to the next', [['a line ends with a full stop', 'That is an end-stopped line. 🛑'], ['two lines rhyme', 'That is a couplet. 🔗'], ['the poet repeats a word', 'That is repetition. 🔁']], 'Enjambment creates movement or surprise.'],
    ['A caesura is…', 'a pause in the middle of a line', [['the last word of a poem', 'Not this. 🔚'], ['a Roman emperor', 'Close in spelling, not in meaning. 🏛️'], ['a long poem', 'That would be an epic. 📜']], 'Often marked by punctuation inside the line.'],
    ['A quatrain is…', 'a stanza of four lines', [['a stanza of six lines', 'That is a sestet. 6️⃣'], ['a stanza of eight lines', 'That is an octave. 8️⃣'], ['a train for poets', 'Lovely idea, but no. 🚂']], 'A Shakespearean sonnet has three quatrains.'],
    ['A volta in a sonnet is…', 'a turn in thought or argument', [['the final rhyme', 'It is a change of direction, not a sound. 🔄'], ['the title', 'Not this. 🏷️'], ['a type of metre', 'Not this. 🔢']], 'In a Petrarchan sonnet, the volta usually comes after line 8.'],
    ['A soliloquy is…', 'a speech in which a character speaks their thoughts alone on stage', [['a conversation between two characters', 'That is a dialogue. 💬'], ['a remark heard only by the audience in a scene with others', 'That is an aside. 🤫'], ['a song for the whole cast', 'Not this. 🎶']], 'Hamlet’s “To be, or not to be” is a soliloquy.'],
    ['An aside is…', 'a short remark the audience hears but other characters do not', [['a long speech alone on stage', 'That is a soliloquy. 🎭'], ['the side of the stage', 'Close, but it is a remark. 🧭'], ['a scene change', 'Not this. 🔄']], 'Asides create complicity with the audience.'],
    ['Dramatic irony occurs when…', 'the audience knows something a character does not', [['a character is sarcastic', 'That is verbal irony. 😏'], ['the play is a comedy', 'Irony can be in any genre. 🎭'], ['the ending is happy', 'Not this. 🙂']], 'It builds tension: we see what the character cannot.'],
    ['Stage directions tell…', 'actors and directors how to move, speak or set the scene', [['the audience when to clap', 'Not quite. 👏'], ['the critic what to think', 'Not this. 📰'], ['the poet which rhyme to use', 'That is poetry, not drama. ✍️']], 'They are usually in italics or brackets.'],
    ['A tragic hero usually falls because of…', 'a fatal flaw (hamartia)', [['pure bad luck only', 'The flaw matters too. ⚖️'], ['a happy marriage', 'Not this. 💍'], ['the audience', 'Not this. 🎭']], 'Macbeth’s ambition is a classic hamartia.'],
    ['Catharsis is…', 'the release of emotion the audience feels at the end of a tragedy', [['a type of rhyme', 'Not this. 🔤'], ['the first act', 'Not this. 1️⃣'], ['a character’s costume', 'Not this. 👗']], 'Aristotle used the term for tragedy.'],
    ['A metaphor says that something…', 'is something else', [['is like something else', 'With “like” or “as” it is a simile. 🪞'], ['makes a sound', 'That is onomatopoeia. 🔊'], ['is very exaggerated', 'That is hyperbole. 📣']], '“Juliet is the sun” is a metaphor.'],
    ['Personification gives…', 'human qualities to something non-human', [['animal names to people', 'Not quite. 🐾'], ['rhyme to prose', 'Not this. 🔤'], ['numbers to lines', 'Not this. 🔢']], '“The wind whispered” is personification.'],
    ['The volta of a Petrarchan sonnet usually separates…', 'an octave from a sestet', [['three quatrains from a couplet', 'That is the Shakespearean form. 🎭'], ['two couplets', 'Not this. 🔗'], ['a prologue from an epilogue', 'That is drama. 🎬']], 'Petrarchan: 8 lines + 6 lines.'],
    ['When you analyse a poem, you should…', 'link each technique to its effect', [['list as many techniques as possible', 'A list without effects says little. 📋'], ['retell the poem in your own words only', 'Paraphrase is not analysis. 🔁'], ['give the poet’s biography first', 'Context helps, but analysis comes first. 📚']], 'Technique + quotation + effect = analysis.']
  ]);

  const NF = Q([
    ['A text that tries to make the reader agree with a point of view is…', 'persuasive', [['narrative', 'Narrative tells a story. 📖'], ['descriptive', 'Descriptive paints a picture. 🖼️'], ['instructional', 'Instructions tell you how to do something. 🛠️']], 'Speeches, editorials and adverts are often persuasive.'],
    ['An editorial is…', 'an article giving the opinion of a newspaper', [['a list of corrections', 'Not this. ✏️'], ['a news report with no opinion', 'That is a news article. 📰'], ['an advert', 'Not this. 📢']], 'Editorials are signed by the newspaper, not by a reporter.'],
    ['Bias in a text means…', 'a one-sided presentation', [['a lack of facts', 'A biased text can use facts, but selectively. 📊'], ['a spelling mistake', 'Not this. ✏️'], ['a balanced view', 'That is the opposite. ⚖️']], 'Look at what is left out as well as what is said.'],
    ['A rhetorical question is asked…', 'for effect, not to get an answer', [['to get information', 'That is a real question. ❓'], ['only in poems', 'It is common in speeches. 🎤'], ['at the end of every text', 'Not this. 🔚']], '“Who would not want a safer city?”'],
    ['The “rule of three” (tricolon) is…', 'a list of three ideas for impact', [['a law about voting', 'Not this. 🗳️'], ['three paragraphs', 'Not quite. 📄'], ['three speakers', 'Not this. 🎤']], '“Education, education, education.”'],
    ['An appeal to logos uses…', 'facts, statistics and reasoning', [['emotions', 'That is pathos. 💗'], ['the speaker’s credibility', 'That is ethos. 🎓'], ['humour only', 'Humour can help, but logos is logic. 😄']], 'Logos = logic.'],
    ['An appeal to ethos relies on…', 'the speaker’s credibility', [['statistics', 'That is logos. 📊'], ['sad stories', 'That is pathos. 😢'], ['rhyme', 'Not this. 🔤']], '“As a doctor for twenty years…”'],
    ['A counter-argument is…', 'an opposing view that the writer answers', [['a mistake in grammar', 'Not this. ✏️'], ['the conclusion', 'Not this. 🔚'], ['the title of the text', 'Not this. 🏷️']], 'Answering objections makes an argument stronger.'],
    ['A headline aims to…', 'catch attention and sum up the story', [['give every detail', 'That is the body of the article. 📰'], ['list the sources', 'Not this. 📚'], ['thank the reader', 'Not this. 🙏']], 'Headlines often use puns or short, strong words.'],
    ['“Clickbait” is a headline that…', 'exaggerates to make people click', [['reports facts calmly', 'That is good journalism. 📰'], ['has no words', 'Not this. 🔇'], ['is always true', 'It often misleads. 🎣']], 'Check the article before trusting the headline.'],
    ['A primary source is…', 'a first-hand document from the time', [['a school textbook summary', 'That is a secondary source. 📚'], ['a later historian’s opinion', 'That is secondary. 🧐'], ['a website ranking', 'Not this. 🌐']], 'A diary, a speech or a photo from the time are primary.'],
    ['Fact-checking means…', 'verifying a claim against reliable sources', [['checking the spelling', 'Not only. ✏️'], ['counting the words', 'Not this. 🔢'], ['liking a post', 'Not this. 👍']], 'Compare several independent sources.'],
    ['Emotive language is used to…', 'make the reader feel something strongly', [['give neutral information', 'That is the opposite. ⚖️'], ['explain a scientific formula', 'Not this. 🧪'], ['list ingredients', 'Not this. 🥣']], '“Innocent”, “heartbreaking”, “shocking”.'],
    ['A speech usually addresses the audience with…', 'direct address (“you”, “we”)', [['only the third person', 'Speeches tend to speak to the audience. 🎤'], ['footnotes', 'Not this. 📑'], ['stage directions', 'That is drama. 🎭']], 'Inclusive “we” builds unity.'],
    ['An anecdote in a speech is…', 'a short personal story', [['a statistic', 'That is data. 📊'], ['a joke about the audience', 'Not necessarily. 😄'], ['the conclusion', 'Not this. 🔚']], 'Anecdotes make an argument human and memorable.'],
    ['Hyperbole is…', 'deliberate exaggeration', [['an understatement', 'That is litotes or understatement. 🤏'], ['a question', 'Not this. ❓'], ['a quotation', 'Not this. 💬']], '“I’ve told you a million times.”'],
    ['In a balanced article, the writer…', 'presents several sides fairly', [['only gives their opinion', 'That would be one-sided. ⚖️'], ['never uses evidence', 'Evidence is essential. 📊'], ['writes in verse', 'Not this. ✍️']], 'Balance does not mean having no conclusion.'],
    ['A memoir is…', 'a non-fiction account of the author’s own experiences', [['a fictional fairy tale', 'Not this. 🧚'], ['a scientific report', 'Not this. 🧪'], ['a dictionary', 'Not this. 📕']], 'Memoirs focus on a part of the author’s life.'],
    ['Tone describes…', 'the writer’s attitude', [['the length of the text', 'Not this. 📏'], ['the font', 'Not this. 🔤'], ['the number of paragraphs', 'Not this. 🔢']], 'Tone can be ironic, angry, hopeful, formal…'],
    ['When you analyse a persuasive text, you should…', 'identify techniques and explain their effect on the audience', [['agree with it', 'Analysis is not agreement. 🤝'], ['summarise only', 'A summary is not an analysis. 🔁'], ['count the commas', 'Not this. 🔢']], 'Purpose, audience, techniques, effects.']
  ]);

  const GEO = Q([
    ['Urbanisation is…', 'the growth in the share of people living in towns and cities', [['the building of farms', 'Not this. 🚜'], ['people leaving cities for the countryside', 'That is counter-urbanisation. 🌾'], ['the study of maps', 'That is cartography. 🗺️']], 'More than half of the world’s population is urban.'],
    ['A megacity has…', 'more than 10 million inhabitants', [['more than 10 000 inhabitants', 'Far bigger than that. 🏙️'], ['exactly 1 million inhabitants', 'Not this. 🔢'], ['no suburbs', 'Megacities have huge suburbs. 🏘️']], 'Tokyo, Delhi and Shanghai are megacities.'],
    ['Birth rate minus death rate gives…', 'the natural increase', [['the migration rate', 'Migration is a separate measure. 🧳'], ['life expectancy', 'Not this. ⏳'], ['the population density', 'Density is people per km². 📐']], 'Natural increase does not include migration.'],
    ['Population density is measured in…', 'people per square kilometre', [['people per country', 'Not this. 🌍'], ['kilometres per person', 'Upside down. 🙃'], ['births per year', 'That is a birth rate. 👶']], 'Density = population ÷ area.'],
    ['An ageing population has…', 'a growing share of older people', [['more babies every year', 'Not this. 👶'], ['no retired people', 'Not this. 👴'], ['a falling life expectancy', 'Usually the opposite. ⏳']], 'Japan and much of Europe have ageing populations.'],
    ['“Push factors” are reasons that…', 'make people leave a place', [['attract people to a place', 'Those are pull factors. 🧲'], ['make people stay at home', 'Not this. 🏠'], ['make trains run faster', 'Not this. 🚆']], 'Conflict, poverty or disasters can be push factors.'],
    ['A natural hazard becomes a disaster when…', 'it seriously affects people and property', [['it happens in the ocean only', 'Not necessarily. 🌊'], ['it is predicted', 'Prediction can reduce the impact. 📡'], ['it is small', 'Not this. 🔍']], 'Risk = hazard × vulnerability.'],
    ['Vulnerability refers to…', 'how likely people are to be harmed by a hazard', [['the strength of an earthquake', 'That is magnitude. 📈'], ['the height of a wave', 'Not this. 🌊'], ['the number of maps', 'Not this. 🗺️']], 'Poorer areas are often more vulnerable.'],
    ['A renewable resource is one that…', 'can be replenished naturally', [['runs out for ever once used', 'That is non-renewable. ⛽'], ['is always free', 'Not this. 💸'], ['comes only from mines', 'Not this. ⛏️']], 'Wind, solar and water power are renewable.'],
    ['Fossil fuels include…', 'coal, oil and natural gas', [['wind and sunlight', 'Those are renewable. 🌬️'], ['wood pellets only', 'Not this. 🪵'], ['uranium', 'Uranium is a nuclear fuel. ⚛️']], 'They release CO₂ when burned.'],
    ['A “food desert” is…', 'an area where it is hard to buy affordable, healthy food', [['a desert where food grows', 'Not this. 🌵'], ['a dessert restaurant', 'Watch the spelling! 🍰'], ['a farm in the Sahara', 'Not this. 🐪']], 'Often found in poor urban or rural areas.'],
    ['Globalisation is…', 'the growing connection of economies and societies worldwide', [['the making of globes', 'Not this. 🌐'], ['a country closing its borders', 'That is the opposite. 🚧'], ['a type of climate', 'Not this. ☀️']], 'Trade, communication and migration drive it.'],
    ['A “hub” port or airport is…', 'a major centre that connects many routes', [['a small local airstrip', 'Not this. 🛩️'], ['a closed port', 'Not this. ⚓'], ['a kind of ship', 'Not this. 🚢']], 'Rotterdam and Dubai are hubs.'],
    ['Sustainable development meets present needs…', 'without compromising future generations', [['by using up all resources now', 'That is the opposite. ⛔'], ['only in rich countries', 'It concerns everyone. 🌍'], ['without any economic activity', 'Not this. 🏭']], 'Defined in the 1987 Brundtland Report.'],
    ['A “brownfield site” is…', 'previously developed land that can be reused', [['a field of brown cows', 'Not this. 🐄'], ['untouched countryside', 'That is a greenfield site. 🌿'], ['a desert', 'Not this. 🏜️']], 'Reusing brownfield land limits urban sprawl.'],
    ['Urban sprawl is…', 'the uncontrolled spread of a city into the countryside', [['a park in the city centre', 'Not this. 🌳'], ['a tall building', 'That is a skyscraper. 🏢'], ['a type of bridge', 'Not this. 🌉']], 'It increases car use and land consumption.'],
    ['An informal settlement (shanty town) is…', 'housing built without official planning or permission', [['a luxury gated community', 'Not this. 🏰'], ['a historic city centre', 'Not this. 🏛️'], ['a national park', 'Not this. 🌲']], 'Common on the edges of fast-growing cities.'],
    ['The Human Development Index (HDI) combines…', 'health, education and income', [['only income', 'It has three dimensions. 3️⃣'], ['population and area', 'Not this. 📐'], ['climate and relief', 'Not this. 🏔️']], 'It ranges from 0 to 1.'],
    ['A choropleth map shows data using…', 'shades or colours by area', [['arrows only', 'Flow maps use arrows. ➡️'], ['photos', 'Not this. 📷'], ['contour lines', 'Those show relief. ⛰️']], 'Darker usually means higher values.'],
    ['When you describe a map in geography, you should…', 'use compass points, scale and precise place names', [['give your opinion first', 'Describe before you interpret. 🧭'], ['copy the legend only', 'Use it, do not copy it. 📋'], ['ignore the title', 'The title gives the topic. 🏷️']], 'Describe, explain, then give examples.']
  ]);

  const C = (id, nom, dom, banque) => ({ id, nom, dom, niv:['2nde'], banque });
  const nouveaux = [
    C('si-2nde-poetry', '2nde internationale : poetry and drama — form, metre, stagecraft', 'Littérature', POE),
    C('si-2nde-nonfiction', '2nde internationale : non-fiction, media and rhetoric', 'Langue et littérature', NF),
    C('dnl-2nde-geo', 'DNL 2nde : geography in English — population, cities, risks, resources', 'Histoire-géographie en anglais (DNL)', GEO)];
  // On les range juste après les autres chapitres de 2nde.
  const apres = m.chapitres.map(c => c.niv.join() === '2nde').lastIndexOf(true);
  m.chapitres.splice(apres + 1, 0, ...nouveaux.filter(c => !m.chapitres.some(x => x.id === c.id)));

  const CH = {
    'si-2nde-poetry':['2nde international: poetry and drama — form, metre, stagecraft', '2nde internacional: poesía y teatro — forma, métrica, puesta en escena', '2nde international: Lyrik und Drama — Form, Metrum, Bühne', '2nde internazionale: poesia e teatro — forma, metrica, messa in scena', '2nde internacional: poesia e teatro — forma, métrica, encenação'],
    'si-2nde-nonfiction':['2nde international: non-fiction, media and rhetoric', '2nde internacional: textos no ficcionales, medios y retórica', '2nde international: Sachtexte, Medien und Rhetorik', '2nde internazionale: testi non narrativi, media e retorica', '2nde internacional: textos não ficcionais, media e retórica'],
    'dnl-2nde-geo':['DNL 2nde: geography in English — population, cities, risks, resources', 'DNL 2nde: geografía en inglés — población, ciudades, riesgos, recursos', 'DNL 2nde: Erdkunde auf Englisch — Bevölkerung, Städte, Risiken, Ressourcen', 'DNL 2nde: geografia in inglese — popolazione, città, rischi, risorse', 'DNL 2nde: geografia em inglês — população, cidades, riscos, recursos']
  };
  const ML = window.MATIERES_LANGUES = window.MATIERES_LANGUES || {};
  ['en', 'es', 'de', 'it', 'pt'].forEach((l, i) => { const d = ML[l] = ML[l] || { noms:{}, q:{} }; d.noms = d.noms || {};
    const x = d.noms['anglais-inter'] = d.noms['anglais-inter'] || { dom:{}, ch:{} }; x.ch = x.ch || {};
    for(const [k, v] of Object.entries(CH)) if(!x.ch[k]) x.ch[k] = v[i]; });
  window.AMI_INTER_2NDE = Object.keys(CH);

  const Co = window.AMI_COURS; if(!Co || !Co.ajouter) return;
  const f = (id, titre, essentiel, enonce, etapes, methode, pieges, vanne) => Co.ajouter('anglais-inter/' + id, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });
  f('si-2nde-poetry', '2nde international: poetry and drama',
    ['A sonnet has 14 lines: Shakespearean (3 quatrains + a couplet) or Petrarchan (octave + sestet, with a volta).', 'Iambic pentameter: five iambs (da-DUM) per line; blank verse is unrhymed iambic pentameter; free verse has no regular metre.', 'Enjambment carries a sentence over a line break; a caesura is a pause inside a line.', 'Drama: soliloquy, aside, stage directions, dramatic irony.', 'Tragedy: the hero’s fatal flaw (hamartia) leads to a fall; the audience feels catharsis.'],
    'Is “Shall I compare thee to a summer’s day?” iambic?', ['Mark the stresses: shall I com-PARE thee TO a SUM-mer’s DAY.', 'The pattern is mostly da-DUM.', 'Ten syllables, five stresses: iambic pentameter.', 'Effect: a natural, speech-like rhythm for a gentle comparison.'],
    ['Scan a line by marking stressed syllables.', 'Name the form before analysing details.', 'Always link the technique to its effect.'],
    ['Confusing soliloquy and aside.', 'Calling every unrhymed poem “blank verse”.', 'Listing techniques without effects.'],
    'Plumo wrote a sonnet with fifteen lines. The extra one was just him saying “tweet”. 🐦');
  f('si-2nde-nonfiction', '2nde international: non-fiction, media and rhetoric',
    ['Purpose and audience shape every non-fiction text: inform, persuade, advise, entertain.', 'Rhetoric: ethos (credibility), pathos (emotion), logos (logic).', 'Persuasive devices: rhetorical questions, the rule of three, emotive language, hyperbole, direct address, anecdotes.', 'Media literacy: spot bias, clickbait and missing sources; distinguish primary and secondary sources.', 'Fact-check claims against several reliable, independent sources.'],
    'Analyse: “Can we really accept that one child in five goes hungry?”', ['It is a rhetorical question.', '“one child in five” is a statistic (logos); “goes hungry” is emotive (pathos).', 'Effect: the audience feels both convinced and moved.', 'Conclusion: the question pushes the audience to act.'],
    ['Identify purpose, audience and tone first.', 'Quote briefly, name the device, explain the effect.', 'Ask what the text leaves out.'],
    ['Confusing ethos and logos.', 'Summarising instead of analysing.', 'Believing a headline without reading the article.'],
    'Plumo’s headline “Owl Eats Entire Library” turned out to be about one bookmark. Classic clickbait. 📰');
  f('dnl-2nde-geo', 'DNL 2nde: geography in English',
    ['Population: birth rate, death rate, natural increase, density (people per km²), ageing.', 'Migration: push and pull factors.', 'Cities: urbanisation, megacities (over 10 million), urban sprawl, brownfield and greenfield sites, informal settlements.', 'Risks: risk = hazard × vulnerability; a hazard becomes a disaster when it seriously affects people.', 'Resources and development: renewable and fossil energy, sustainable development, HDI (health, education, income).'],
    'Describe the distribution of megacities on a world map.', ['Locate: most are in Asia (Tokyo, Delhi, Shanghai…).', 'Use precise terms: concentrated, coastal, in emerging countries.', 'Explain: rapid urbanisation and economic growth.', 'Conclude with one named example and a figure.'],
    ['Describe before you explain.', 'Use compass points, scale and place names.', 'Give a named example for each idea.'],
    ['Confusing push and pull factors.', 'Mixing up hazard and disaster.', 'Forgetting the units of density.'],
    'Plumo calculated the population density of his tree: one owl per branch. Very sustainable. 🌳');
})();
