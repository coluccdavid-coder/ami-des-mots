// Ami des mots — v13.19 : EXERCICES À L’INFINI pour l’EMC et la technologie de CM1 et de CM2.
// EMC : les symboles de la République, qui élit qui et pour combien de temps. Technologie : l’énergie qui fait fonctionner un objet,
// les familles de matériaux, les conducteurs et les isolants électriques. En 6 langues ; chaque piège a sa vanne, chaque question son explication.
(function(){
  'use strict';
  const M = window.MATIERES; if(!M || !M.trouver) return;
  const LG = ['fr', 'en', 'es', 'de', 'it', 'pt'], LL = ['en', 'es', 'de', 'it', 'pt'];
  const ix = l => Math.max(0, LG.indexOf(l));
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const melange = (r, l) => { const a = l.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const Qg = (l, enonce, bon, faux, regle) => { const vus = new Set([bon]), f = []; for(const [en, vanne] of faux){ if(!en || vus.has(en)) continue; vus.add(en); f.push({ en, vanne }); if(f.length === 3) break; } return { enonce, bon, faux:f, regle, lang:l }; };
  const remplir = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
  const maj = s => s.charAt(0).toUpperCase() + s.slice(1);
  const langue = l => LG.includes(l) ? l : 'fr';

  // ═════════════════ EMC : symboles de la République ═════════════════
  const SYMB = [
    [['Quelle est la devise de la République française ?', 'What is the motto of the French Republic?', '¿Cuál es el lema de la República Francesa?', 'Wie lautet der Wahlspruch der Französischen Republik?', 'Qual è il motto della Repubblica francese?', 'Qual é o lema da República Francesa?'],
      Array(6).fill('« Liberté, Égalité, Fraternité »'), [Array(6).fill('« Liberté, Égalité, Solidarité »'), Array(6).fill('« Unité, Force, Courage »'), Array(6).fill('« La Marseillaise »')]],
    [['Quel est l’hymne national de la France ?', 'What is the national anthem of France?', '¿Cuál es el himno nacional de Francia?', 'Wie heißt die Nationalhymne Frankreichs?', 'Qual è l’inno nazionale della Francia?', 'Qual é o hino nacional de França?'],
      Array(6).fill('« La Marseillaise »'), [Array(6).fill('« La Carmagnole »'), Array(6).fill('« God Save the King »'), Array(6).fill('« Liberté, Égalité, Fraternité »')]],
    [['Quel jour est la fête nationale française ?', 'On which day is the French national holiday?', '¿Qué día es la fiesta nacional francesa?', 'An welchem Tag ist der französische Nationalfeiertag?', 'In quale giorno cade la festa nazionale francese?', 'Em que dia é a festa nacional francesa?'],
      ['le 14 juillet', '14 July', 'el 14 de julio', 'der 14. Juli', 'il 14 luglio', 'o 14 de julho'],
      [['le 11 novembre', '11 November', 'el 11 de noviembre', 'der 11. November', 'l’11 novembre', 'o 11 de novembro'], ['le 8 mai', '8 May', 'el 8 de mayo', 'der 8. Mai', 'l’8 maggio', 'o 8 de maio'], ['le 1er mai', '1 May', 'el 1 de mayo', 'der 1. Mai', 'il 1º maggio', 'o 1 de maio']]],
    [['Quelles sont les couleurs du drapeau français ?', 'What are the colours of the French flag?', '¿Cuáles son los colores de la bandera francesa?', 'Welche Farben hat die französische Flagge?', 'Quali sono i colori della bandiera francese?', 'Quais são as cores da bandeira francesa?'],
      ['bleu, blanc, rouge', 'blue, white, red', 'azul, blanco, rojo', 'Blau, Weiß, Rot', 'blu, bianco, rosso', 'azul, branco, vermelho'],
      [['bleu, blanc, vert', 'blue, white, green', 'azul, blanco, verde', 'Blau, Weiß, Grün', 'blu, bianco, verde', 'azul, branco, verde'], ['vert, blanc, rouge', 'green, white, red', 'verde, blanco, rojo', 'Grün, Weiß, Rot', 'verde, bianco, rosso', 'verde, branco, vermelho'],
        ['noir, rouge, jaune', 'black, red, yellow', 'negro, rojo, amarillo', 'Schwarz, Rot, Gelb', 'nero, rosso, giallo', 'preto, vermelho, amarelo']]],
    [['Quelle figure de femme représente la République française ?', 'Which female figure represents the French Republic?', '¿Qué figura femenina representa a la República Francesa?', 'Welche Frauenfigur stellt die Französische Republik dar?', 'Quale figura femminile rappresenta la Repubblica francese?', 'Que figura feminina representa a República Francesa?'],
      Array(6).fill('Marianne'), [['Jeanne d’Arc', 'Joan of Arc', 'Juana de Arco', 'Jeanne d’Arc', 'Giovanna d’Arco', 'Joana d’Arc'], ['Athéna', 'Athena', 'Atenea', 'Athene', 'Atena', 'Atena'], ['Cléopâtre', 'Cleopatra', 'Cleopatra', 'Kleopatra', 'Cleopatra', 'Cleópatra']]]];
  const EX = {
    pasSymb:['Non : le bon symbole est {b}. 🇫🇷', 'No: the right symbol is {b}. 🇫🇷', 'No: el símbolo correcto es {b}. 🇫🇷', 'Nein: Das richtige Symbol ist {b}. 🇫🇷', 'No: il simbolo giusto è {b}. 🇫🇷', 'Não: o símbolo certo é {b}. 🇫🇷'],
    regleS:['Les symboles de la République : la devise « Liberté, Égalité, Fraternité », l’hymne « La Marseillaise », le drapeau bleu, blanc, rouge, la fête nationale du 14 juillet et Marianne.',
      'The symbols of the Republic: the motto « Liberté, Égalité, Fraternité », the anthem « La Marseillaise », the blue, white and red flag, the national holiday on 14 July, and Marianne.',
      'Los símbolos de la República: el lema « Liberté, Égalité, Fraternité », el himno « La Marseillaise », la bandera azul, blanca y roja, la fiesta nacional del 14 de julio y Marianne.',
      'Die Symbole der Republik: der Wahlspruch „Liberté, Égalité, Fraternité“, die Hymne „La Marseillaise“, die blau-weiß-rote Flagge, der Nationalfeiertag am 14. Juli und Marianne.',
      'I simboli della Repubblica: il motto « Liberté, Égalité, Fraternité », l’inno « La Marseillaise », la bandiera blu, bianca e rossa, la festa nazionale del 14 luglio e Marianne.',
      'Os símbolos da República: o lema « Liberté, Égalité, Fraternité », o hino « La Marseillaise », a bandeira azul, branca e vermelha, a festa nacional de 14 de julho e Marianne.']
  };
  // ═════════════════ EMC : qui élit qui ═════════════════
  const ELEC = { cit:['les citoyens français de 18 ans et plus', 'French citizens aged 18 and over', 'los ciudadanos franceses de 18 años o más', 'die französischen Bürger ab 18 Jahren', 'i cittadini francesi dai 18 anni in su', 'os cidadãos franceses com 18 anos ou mais'],
    cons:['les conseillers municipaux', 'the town councillors', 'los concejales', 'die Gemeinderäte', 'i consiglieri comunali', 'os vereadores'],
    gde:['les grands électeurs (des élus locaux)', 'electoral college members (local elected officials)', 'los compromisarios (cargos electos locales)', 'die Wahlleute (gewählte Kommunalpolitiker)', 'i grandi elettori (eletti locali)', 'os grandes eleitores (eleitos locais)'],
    hab:['les électeurs inscrits dans la commune', 'the registered voters of the town', 'los electores inscritos en el municipio', 'die in der Gemeinde eingetragenen Wähler', 'gli elettori iscritti nel comune', 'os eleitores inscritos no município'],
    pres:['le président de la République', 'the President of the Republic', 'el presidente de la República', 'der Präsident der Republik', 'il presidente della Repubblica', 'o presidente da República'] };
  const FONCTIONS = [
    ['cit', 5, ['Qui élit le président de la République ?', 'Who elects the President of the Republic?', '¿Quién elige al presidente de la República?', 'Wer wählt den Präsidenten der Republik?', 'Chi elegge il presidente della Repubblica?', 'Quem elege o presidente da República?'],
      ['Pour combien d’années le président de la République est-il élu ?', 'For how many years is the President of the Republic elected?', '¿Por cuántos años se elige al presidente de la República?', 'Für wie viele Jahre wird der Präsident der Republik gewählt?', 'Per quanti anni viene eletto il presidente della Repubblica?', 'Por quantos anos é eleito o presidente da República?']],
    ['cons', 6, ['Qui élit le maire d’une commune ?', 'Who elects the mayor of a town?', '¿Quién elige al alcalde de un municipio?', 'Wer wählt den Bürgermeister einer Gemeinde?', 'Chi elegge il sindaco di un comune?', 'Quem elege o presidente da câmara de um município?'],
      ['Pour combien d’années le maire est-il élu ?', 'For how many years is the mayor elected?', '¿Por cuántos años se elige al alcalde?', 'Für wie viele Jahre wird der Bürgermeister gewählt?', 'Per quanti anni viene eletto il sindaco?', 'Por quantos anos é eleito o presidente da câmara?']],
    ['cit', 5, ['Qui élit les députés de l’Assemblée nationale ?', 'Who elects the members of the National Assembly?', '¿Quién elige a los diputados de la Asamblea Nacional?', 'Wer wählt die Abgeordneten der Nationalversammlung?', 'Chi elegge i deputati dell’Assemblea nazionale?', 'Quem elege os deputados da Assembleia Nacional?'],
      ['Pour combien d’années les députés sont-ils élus ?', 'For how many years are the members of the National Assembly elected?', '¿Por cuántos años se elige a los diputados?', 'Für wie viele Jahre werden die Abgeordneten gewählt?', 'Per quanti anni vengono eletti i deputati?', 'Por quantos anos são eleitos os deputados?']],
    ['gde', 6, ['Qui élit les sénateurs ?', 'Who elects the senators?', '¿Quién elige a los senadores?', 'Wer wählt die Senatoren?', 'Chi elegge i senatori?', 'Quem elege os senadores?'],
      ['Pour combien d’années les sénateurs sont-ils élus ?', 'For how many years are the senators elected?', '¿Por cuántos años se elige a los senadores?', 'Für wie viele Jahre werden die Senatoren gewählt?', 'Per quanti anni vengono eletti i senatori?', 'Por quantos anos são eleitos os senadores?']],
    ['hab', 6, ['Qui élit les conseillers municipaux ?', 'Who elects the town councillors?', '¿Quién elige a los concejales?', 'Wer wählt die Gemeinderäte?', 'Chi elegge i consiglieri comunali?', 'Quem elege os vereadores?'],
      ['Pour combien d’années les conseillers municipaux sont-ils élus ?', 'For how many years are the town councillors elected?', '¿Por cuántos años se elige a los concejales?', 'Für wie viele Jahre werden die Gemeinderäte gewählt?', 'Per quanti anni vengono eletti i consiglieri comunali?', 'Por quantos anos são eleitos os vereadores?']],
    ['pres', 0, ['Qui nomme le Premier ministre ?', 'Who appoints the Prime Minister?', '¿Quién nombra al primer ministro?', 'Wer ernennt den Premierminister?', 'Chi nomina il primo ministro?', 'Quem nomeia o primeiro-ministro?'], null]];
  const ANS = n => [n + ' ans', n + ' years', n + ' años', n + ' Jahre', n + ' anni', n + ' anos'];
  const EX2 = {
    pasQui:['Non, pas pour cette fonction : revois qui vote pour qui. 🗳️', 'Not for this office: review who votes for whom. 🗳️', 'No para este cargo: repasa quién vota a quién. 🗳️', 'Nicht für dieses Amt: Wiederhole, wer wen wählt. 🗳️', 'Non per questa carica: ripassa chi vota chi. 🗳️', 'Não para este cargo: revê quem vota em quem. 🗳️'],
    pasDuree:['Pas la bonne durée : ce mandat dure {n}. 📆', 'Wrong length: this term lasts {n}. 📆', 'Duración equivocada: este mandato dura {n}. 📆', 'Falsche Dauer: Diese Amtszeit dauert {n}. 📆', 'Durata sbagliata: questo mandato dura {n}. 📆', 'Duração errada: este mandato dura {n}. 📆'],
    regle:['En France, les citoyens de 18 ans et plus élisent le président de la République et les députés pour 5 ans ; les électeurs de chaque commune élisent les conseillers municipaux pour 6 ans, et ceux-ci élisent le maire ; les sénateurs sont élus pour 6 ans par des grands électeurs ; le président nomme le Premier ministre.',
      'In France, citizens aged 18 and over elect the President of the Republic and the members of the National Assembly for 5 years; the voters of each town elect the town councillors for 6 years, and they elect the mayor; senators are elected for 6 years by an electoral college; the President appoints the Prime Minister.',
      'En Francia, los ciudadanos de 18 años o más eligen al presidente de la República y a los diputados por 5 años; los electores de cada municipio eligen a los concejales por 6 años, y estos eligen al alcalde; los senadores son elegidos por 6 años por compromisarios; el presidente nombra al primer ministro.',
      'In Frankreich wählen die Bürger ab 18 Jahren den Präsidenten der Republik und die Abgeordneten für 5 Jahre; die Wähler jeder Gemeinde wählen die Gemeinderäte für 6 Jahre, und diese wählen den Bürgermeister; die Senatoren werden von Wahlleuten für 6 Jahre gewählt; der Präsident ernennt den Premierminister.',
      'In Francia, i cittadini dai 18 anni in su eleggono il presidente della Repubblica e i deputati per 5 anni; gli elettori di ogni comune eleggono i consiglieri comunali per 6 anni, e questi eleggono il sindaco; i senatori sono eletti per 6 anni dai grandi elettori; il presidente nomina il primo ministro.',
      'Em França, os cidadãos com 18 anos ou mais elegem o presidente da República e os deputados por 5 anos; os eleitores de cada município elegem os vereadores por 6 anos, e estes elegem o presidente da câmara; os senadores são eleitos por 6 anos pelos grandes eleitores; o presidente nomeia o primeiro-ministro.']
  };
  function genEMC(r, niveau, lang, o){
    const l = langue(lang), k = ix(l);
    if(o && o.type ? o.type === 'symb' : r() < .45){ const [q, b, f] = pick(r, SYMB), bon = maj(b[k]); return Qg(l, q[k], bon, melange(r, f.map(x => [maj(x[k]), remplir(EX.pasSymb[k], { b:bon })])), EX.regleS[k]); }
    const [qui, n, qQ, qD] = pick(r, o && o.type === 'duree' ? FONCTIONS.filter(z => z[3]) : FONCTIONS);
    if(qD && (o && o.type ? o.type === 'duree' : r() < .45)){ const bon = ANS(n)[k]; return Qg(l, qD[k], bon, [4, 5, 6, 7].filter(x => x !== n).map(x => [ANS(x)[k], remplir(EX2.pasDuree[k], { n:bon })]), EX2.regle[k]); }
    return Qg(l, qQ[k], maj(ELEC[qui][k]), melange(r, Object.keys(ELEC).filter(z => z !== qui && !(qui === 'cit' && z === 'hab') && !(qui === 'hab' && z === 'cit')).map(z => [maj(ELEC[z][k]), EX2.pasQui[k]])), EX2.regle[k]);
  }

  // ═════════════════ TECHNOLOGIE ═════════════════
  const NRJ = { elec:['l’électricité', 'electricity', 'la electricidad', 'Strom', 'l’elettricità', 'a eletricidade'], musc:['l’énergie musculaire', 'muscle power', 'la energía muscular', 'Muskelkraft', 'l’energia muscolare', 'a energia muscular'],
    vent:['l’énergie du vent', 'wind energy', 'la energía del viento', 'Windenergie', 'l’energia del vento', 'a energia do vento'], eau:['l’énergie de l’eau', 'water power', 'la energía del agua', 'Wasserkraft', 'l’energia dell’acqua', 'a energia da água'],
    carb:['un carburant (essence ou gazole)', 'fuel (petrol or diesel)', 'un carburante (gasolina o gasóleo)', 'Kraftstoff (Benzin oder Diesel)', 'un carburante (benzina o gasolio)', 'um combustível (gasolina ou gasóleo)'], sol:['l’énergie du soleil', 'solar energy', 'la energía del sol', 'Sonnenenergie', 'l’energia del sole', 'a energia do sol'] };
  const OBJ_NRJ = [[['une lampe de poche', 'a torch', 'una linterna', 'eine Taschenlampe', 'una torcia', 'uma lanterna'], 'elec'], [['un vélo', 'a bicycle', 'una bicicleta', 'ein Fahrrad', 'una bicicletta', 'uma bicicleta'], 'musc'],
    [['une trottinette sans moteur', 'a push scooter', 'un patinete sin motor', 'ein Tretroller', 'un monopattino senza motore', 'uma trotinete sem motor'], 'musc'], [['une éolienne', 'a wind turbine', 'un aerogenerador', 'eine Windkraftanlage', 'una pala eolica', 'uma turbina eólica'], 'vent'],
    [['un voilier', 'a sailing boat', 'un velero', 'ein Segelboot', 'una barca a vela', 'um veleiro'], 'vent'], [['un moulin à eau', 'a watermill', 'un molino de agua', 'eine Wassermühle', 'un mulino ad acqua', 'um moinho de água'], 'eau'],
    [['une voiture à essence', 'a petrol car', 'un coche de gasolina', 'ein Benzinauto', 'un’auto a benzina', 'um carro a gasolina'], 'carb'], [['un four solaire', 'a solar oven', 'un horno solar', 'ein Solarkocher', 'un forno solare', 'um forno solar'], 'sol'],
    [['un aspirateur', 'a vacuum cleaner', 'una aspiradora', 'ein Staubsauger', 'un aspirapolvere', 'um aspirador'], 'elec']];
  const MAT = { metal:['le métal', 'metal', 'el metal', 'Metall', 'il metallo', 'o metal'], verre:['le verre', 'glass', 'el vidrio', 'Glas', 'il vetro', 'o vidro'], papier:['le papier ou le carton', 'paper or cardboard', 'el papel o el cartón', 'Papier oder Pappe', 'la carta o il cartone', 'o papel ou o cartão'],
    plast:['le plastique', 'plastic', 'el plástico', 'Kunststoff', 'la plastica', 'o plástico'], bois:['le bois', 'wood', 'la madera', 'Holz', 'il legno', 'a madeira'] };
  const OBJ_MAT = [[['une canette de soda', 'a soft-drink can', 'una lata de refresco', 'eine Getränkedose', 'una lattina di bibita', 'uma lata de refrigerante'], 'metal'], [['un trombone', 'a paper clip', 'un clip', 'eine Büroklammer', 'una graffetta', 'um clipe'], 'metal'],
    [['un pot de confiture', 'a jam jar', 'un tarro de mermelada', 'ein Marmeladenglas', 'un barattolo di marmellata', 'um frasco de compota'], 'verre'], [['une vitre', 'a windowpane', 'un cristal de ventana', 'eine Fensterscheibe', 'un vetro di finestra', 'um vidro de janela'], 'verre'],
    [['un cahier', 'an exercise book', 'un cuaderno', 'ein Heft', 'un quaderno', 'um caderno'], 'papier'], [['un carton de déménagement', 'a moving box', 'una caja de mudanza', 'ein Umzugskarton', 'uno scatolone per il trasloco', 'uma caixa de mudanças'], 'papier'],
    [['un pot de yaourt', 'a yoghurt pot', 'un envase de yogur', 'ein Joghurtbecher', 'un vasetto di yogurt', 'um copo de iogurte'], 'plast'], [['une cagette de fruits', 'a wooden fruit crate', 'una caja de fruta de madera', 'eine Obstkiste aus Holz', 'una cassetta di frutta in legno', 'uma caixa de fruta de madeira'], 'bois']];
  const COND = [[['une clé en métal', 'a metal key', 'una llave de metal', 'ein Metallschlüssel', 'una chiave di metallo', 'uma chave de metal'], 1], [['une pièce de monnaie', 'a coin', 'una moneda', 'eine Münze', 'una moneta', 'uma moeda'], 1],
    [['du papier aluminium', 'aluminium foil', 'papel de aluminio', 'Alufolie', 'la carta stagnola', 'papel de alumínio'], 1], [['la mine d’un crayon de papier', 'the lead of a pencil', 'la mina de un lápiz', 'die Mine eines Bleistifts', 'la mina di una matita', 'o grafite de um lápis'], 1],
    [['une gomme', 'a rubber eraser', 'una goma de borrar', 'ein Radiergummi', 'una gomma per cancellare', 'uma borracha'], 0], [['une règle en plastique', 'a plastic ruler', 'una regla de plástico', 'ein Plastiklineal', 'un righello di plastica', 'uma régua de plástico'], 0],
    [['un bouchon en liège', 'a cork', 'un tapón de corcho', 'ein Korken', 'un tappo di sughero', 'uma rolha de cortiça'], 0], [['un verre', 'a drinking glass', 'un vaso de vidrio', 'ein Trinkglas', 'un bicchiere di vetro', 'um copo de vidro'], 0], [['une feuille de papier', 'a sheet of paper', 'una hoja de papel', 'ein Blatt Papier', 'un foglio di carta', 'uma folha de papel'], 0]];
  const TX = {
    nrj:['Quelle énergie fait fonctionner cet objet : {o} ?', 'Which energy makes this object work: {o}?', '¿Qué energía hace funcionar este objeto: {o}?', 'Welche Energie bringt diesen Gegenstand zum Laufen: {o}?', 'Quale energia fa funzionare questo oggetto: {o}?', 'Que energia faz funcionar este objeto: {o}?'],
    pasNrj:['Non : cet objet ne fonctionne pas avec {e}. ⚙️', 'No: this object does not run on {e}. ⚙️', 'No: este objeto no funciona con {e}. ⚙️', 'Nein: Dieser Gegenstand läuft nicht mit {e}. ⚙️', 'No: questo oggetto non funziona con {e}. ⚙️', 'Não: este objeto não funciona com {e}. ⚙️'],
    regleN:['Un objet technique a besoin d’une source d’énergie pour fonctionner : électricité (pile, prise), force des muscles, vent, eau, carburant ou soleil. Ici : {o} → {e}.', 'A technical object needs an energy source to work: electricity (battery, socket), muscle power, wind, water, fuel or the sun. Here: {o} → {e}.',
      'Un objeto técnico necesita una fuente de energía para funcionar: electricidad (pila, enchufe), fuerza muscular, viento, agua, carburante o sol. Aquí: {o} → {e}.', 'Ein technischer Gegenstand braucht eine Energiequelle: Strom (Batterie, Steckdose), Muskelkraft, Wind, Wasser, Kraftstoff oder Sonne. Hier: {o} → {e}.',
      'Un oggetto tecnico ha bisogno di una fonte di energia per funzionare: elettricità (pila, presa), forza dei muscoli, vento, acqua, carburante o sole. In questo caso: {o} → {e}.', 'Um objeto técnico precisa de uma fonte de energia para funcionar: eletricidade (pilha, tomada), força muscular, vento, água, combustível ou sol. Aqui: {o} → {e}.'],
    mat:['En quel matériau est fait, le plus souvent, cet objet : {o} ?', 'Which material is this object usually made of: {o}?', '¿De qué material suele estar hecho este objeto: {o}?', 'Aus welchem Material besteht dieser Gegenstand meistens: {o}?', 'Di quale materiale è fatto di solito questo oggetto: {o}?', 'De que material é feito, geralmente, este objeto: {o}?'],
    pasMat:['Non : observe l’objet, est-il transparent, souple, léger, magnétique ? 🔎', 'No: look at the object: is it see-through, bendy, light, magnetic? 🔎', 'No: observa el objeto: ¿es transparente, flexible, ligero, magnético? 🔎', 'Nein: Schau dir den Gegenstand an: Ist er durchsichtig, biegsam, leicht, magnetisch? 🔎', 'No: osserva l’oggetto: è trasparente, flessibile, leggero, magnetico? 🔎', 'Não: observa o objeto: é transparente, flexível, leve, magnético? 🔎'],
    regleM:['On classe les matériaux par familles : métaux, verre, papier et carton, plastiques, bois. On choisit un matériau selon ses propriétés (solide, léger, transparent, recyclable…). Ici : {o} → {m}.', 'Materials are sorted into families: metals, glass, paper and cardboard, plastics, wood. A material is chosen for its properties (strong, light, see-through, recyclable…). Here: {o} → {m}.',
      'Los materiales se clasifican en familias: metales, vidrio, papel y cartón, plásticos, madera. Se elige un material según sus propiedades (resistente, ligero, transparente, reciclable…). Aquí: {o} → {m}.', 'Materialien werden in Familien eingeteilt: Metalle, Glas, Papier und Pappe, Kunststoffe, Holz. Man wählt ein Material nach seinen Eigenschaften (fest, leicht, durchsichtig, recycelbar…). Hier: {o} → {m}.',
      'I materiali si classificano per famiglie: metalli, vetro, carta e cartone, plastiche, legno. Si sceglie un materiale secondo le sue proprietà (resistente, leggero, trasparente, riciclabile…). In questo caso: {o} → {m}.', 'Os materiais classificam-se por famílias: metais, vidro, papel e cartão, plásticos, madeira. Escolhe-se um material pelas suas propriedades (resistente, leve, transparente, reciclável…). Aqui: {o} → {m}.'],
    cond:['Lequel de ces objets laisse passer le courant électrique ?', 'Which of these objects lets electric current through?', '¿Cuál de estos objetos deja pasar la corriente eléctrica?', 'Welcher dieser Gegenstände leitet elektrischen Strom?', 'Quale di questi oggetti lascia passare la corrente elettrica?', 'Qual destes objetos deixa passar a corrente elétrica?'],
    isol:['Lequel de ces objets ne laisse pas passer le courant électrique ?', 'Which of these objects does not let electric current through?', '¿Cuál de estos objetos no deja pasar la corriente eléctrica?', 'Welcher dieser Gegenstände leitet keinen elektrischen Strom?', 'Quale di questi oggetti non lascia passare la corrente elettrica?', 'Qual destes objetos não deixa passar a corrente elétrica?'],
    vIsol:['Celui-ci est un isolant : la lampe resterait éteinte. 💡', 'This one is an insulator: the bulb would stay off. 💡', 'Este es un aislante: la bombilla seguiría apagada. 💡', 'Dieser ist ein Isolator: Die Lampe bliebe aus. 💡', 'Questo è un isolante: la lampadina resterebbe spenta. 💡', 'Este é um isolante: a lâmpada ficaria apagada. 💡'],
    vCond:['Celui-ci est un conducteur : la lampe s’allumerait. 💡', 'This one is a conductor: the bulb would light up. 💡', 'Este es un conductor: la bombilla se encendería. 💡', 'Dieser ist ein Leiter: Die Lampe würde leuchten. 💡', 'Questo è un conduttore: la lampadina si accenderebbe. 💡', 'Este é um condutor: a lâmpada acender-se-ia. 💡'],
    regleC:['Les métaux et la mine de crayon (graphite) sont des conducteurs : le courant passe. Le plastique, le verre, le bois sec, le caoutchouc, le liège et le papier sont des isolants. On le vérifie en les plaçant dans un circuit avec une pile et une lampe.',
      'Metals and pencil lead (graphite) are conductors: current flows. Plastic, glass, dry wood, rubber, cork and paper are insulators. You can check by placing them in a circuit with a battery and a bulb.',
      'Los metales y la mina del lápiz (grafito) son conductores: la corriente pasa. El plástico, el vidrio, la madera seca, el caucho, el corcho y el papel son aislantes. Se comprueba colocándolos en un circuito con una pila y una bombilla.',
      'Metalle und Bleistiftminen (Graphit) sind Leiter: Der Strom fließt. Kunststoff, Glas, trockenes Holz, Gummi, Kork und Papier sind Isolatoren. Man prüft es in einem Stromkreis mit Batterie und Lampe.',
      'I metalli e la mina della matita (grafite) sono conduttori: la corrente passa. La plastica, il vetro, il legno secco, la gomma, il sughero e la carta sono isolanti. Lo si verifica mettendoli in un circuito con una pila e una lampadina.',
      'Os metais e o grafite do lápis são condutores: a corrente passa. O plástico, o vidro, a madeira seca, a borracha, a cortiça e o papel são isolantes. Verifica-se colocando-os num circuito com uma pilha e uma lâmpada.']
  };
  const G = s => '« ' + s + ' »';
  function genTechno(r, niveau, lang, o){
    const l = langue(lang), k = ix(l), x = o && o.type ? { nrj:.1, mat:.5, cond:.9 }[o.type] : r();
    if(x < .35){ const [o, e] = pick(r, OBJ_NRJ), autres = melange(r, Object.keys(NRJ).filter(z => z !== e)).slice(0, 3);
      return Qg(l, remplir(TX.nrj[k], { o:G(o[k]) }), maj(NRJ[e][k]), autres.map(z => [maj(NRJ[z][k]), remplir(TX.pasNrj[k], { e:NRJ[z][k] })]), remplir(TX.regleN[k], { o:o[k], e:NRJ[e][k] })); }
    if(x < .65){ const [o, m] = pick(r, OBJ_MAT), autres = melange(r, Object.keys(MAT).filter(z => z !== m)).slice(0, 3);
      return Qg(l, remplir(TX.mat[k], { o:G(o[k]) }), maj(MAT[m][k]), autres.map(z => [maj(MAT[z][k]), TX.pasMat[k]]), remplir(TX.regleM[k], { o:o[k], m:MAT[m][k] })); }
    const conduit = r() < .5, bon = pick(r, COND.filter(c => c[1] === (conduit ? 1 : 0))), faux = melange(r, COND.filter(c => c[1] !== (conduit ? 1 : 0))).slice(0, 3);
    return Qg(l, conduit ? TX.cond[k] : TX.isol[k], maj(bon[0][k]), faux.map(c => [maj(c[0][k]), conduit ? TX.vIsol[k] : TX.vCond[k]]), TX.regleC[k]);
  }

  window.AMI_GEN_CM = Object.assign(window.AMI_GEN_CM || {}, { emc:genEMC, techno:genTechno });
  for(const [mid, cid, fn] of [['histoire', 'cm-emc', genEMC], ['techno', 'cm-objets', genTechno]]){
    const m = M.trouver(mid), ch = m && m.chapitres.find(c => c.id === cid); if(!ch) continue;
    const niv = ch.niv[0];
    ch.gen = (r, niveau, lang) => { for(let i = 0; i < 20; i++){ const q = fn(r, niveau && /^CM/.test(niveau) ? niveau : niv, lang); if(q && q.faux.length >= 2) return q; } return null; };
    ch.genLangues = LL.slice();
  }
})();
