// Ami des mots — v13.18 : ANGLAIS DE CM1 et de CM2 (langues vivantes, cycle 3, niveau A1).
// Quatre chapitres d’exercices à l’infini : les mots du quotidien, les nombres et le calendrier, les phrases utiles, la grammaire de base
// (be, have got, can, pluriels, possessifs, présent simple). Consignes, vannes et explications en français, espagnol, allemand, italien et portugais ;
// l’anglais à apprendre reste entre « ». Les vannes taquinent la confusion, jamais l’élève.
(function(){
  'use strict';
  const M = window.MATIERES; if(!M || !M.cours || !M.trouver('langlais')) return;
  const LG = ['fr', 'es', 'de', 'it', 'pt'], LL = ['es', 'de', 'it', 'pt'];
  const ix = l => Math.max(0, LG.indexOf(l));
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const melange = (r, l) => { const a = l.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const G = s => '« ' + s + ' »';
  const Qg = (l, enonce, bon, faux, regle) => { const vus = new Set([bon]), f = []; for(const [en, vanne] of faux){ if(!en || vus.has(en)) continue; vus.add(en); f.push({ en, vanne }); if(f.length === 3) break; } return { enonce, bon, faux:f, regle, lang:l }; };
  // Texte en 5 langues : [fr, es, de, it, pt].
  const T = (l, t) => t[ix(l)];

  // ═════════ 1. LES MOTS DU QUOTIDIEN ═════════ [fr, es, de, it, pt, anglais]
  const MOTS = {
    couleurs:[['rouge', 'rojo', 'rot', 'rosso', 'vermelho', 'red'], ['bleu', 'azul', 'blau', 'blu', 'azul', 'blue'], ['vert', 'verde', 'grün', 'verde', 'verde', 'green'], ['jaune', 'amarillo', 'gelb', 'giallo', 'amarelo', 'yellow'],
      ['noir', 'negro', 'schwarz', 'nero', 'preto', 'black'], ['blanc', 'blanco', 'weiß', 'bianco', 'branco', 'white'], ['rose', 'rosa', 'rosa', 'rosa', 'cor-de-rosa', 'pink'], ['violet', 'morado', 'lila', 'viola', 'roxo', 'purple'],
      ['marron', 'marrón', 'braun', 'marrone', 'castanho', 'brown'], ['gris', 'gris', 'grau', 'grigio', 'cinzento', 'grey']],
    animaux:[['chien', 'perro', 'Hund', 'cane', 'cão', 'dog'], ['chat', 'gato', 'Katze', 'gatto', 'gato', 'cat'], ['cheval', 'caballo', 'Pferd', 'cavallo', 'cavalo', 'horse'], ['oiseau', 'pájaro', 'Vogel', 'uccello', 'pássaro', 'bird'],
      ['poisson', 'pez', 'Fisch', 'pesce', 'peixe', 'fish'], ['lapin', 'conejo', 'Kaninchen', 'coniglio', 'coelho', 'rabbit'], ['vache', 'vaca', 'Kuh', 'mucca', 'vaca', 'cow'], ['cochon', 'cerdo', 'Schwein', 'maiale', 'porco', 'pig'],
      ['mouton', 'oveja', 'Schaf', 'pecora', 'ovelha', 'sheep'], ['lion', 'león', 'Löwe', 'leone', 'leão', 'lion'], ['éléphant', 'elefante', 'Elefant', 'elefante', 'elefante', 'elephant'], ['singe', 'mono', 'Affe', 'scimmia', 'macaco', 'monkey'],
      ['ours', 'oso', 'Bär', 'orso', 'urso', 'bear'], ['serpent', 'serpiente', 'Schlange', 'serpente', 'cobra', 'snake'], ['canard', 'pato', 'Ente', 'anatra', 'pato', 'duck'], ['grenouille', 'rana', 'Frosch', 'rana', 'rã', 'frog']],
    famille:[['mère', 'madre', 'Mutter', 'madre', 'mãe', 'mother'], ['père', 'padre', 'Vater', 'padre', 'pai', 'father'], ['frère', 'hermano', 'Bruder', 'fratello', 'irmão', 'brother'], ['sœur', 'hermana', 'Schwester', 'sorella', 'irmã', 'sister'],
      ['grand-mère', 'abuela', 'Großmutter', 'nonna', 'avó', 'grandmother'], ['grand-père', 'abuelo', 'Großvater', 'nonno', 'avô', 'grandfather'], ['oncle', 'tío', 'Onkel', 'zio', 'tio', 'uncle'], ['tante', 'tía', 'Tante', 'zia', 'tia', 'aunt']],
    corps:[['tête', 'cabeza', 'Kopf', 'testa', 'cabeça', 'head'], ['main', 'mano', 'Hand', 'mano', 'mão', 'hand'], ['pied', 'pie', 'Fuß', 'piede', 'pé', 'foot'], ['œil', 'ojo', 'Auge', 'occhio', 'olho', 'eye'],
      ['oreille', 'oreja', 'Ohr', 'orecchio', 'orelha', 'ear'], ['nez', 'nariz', 'Nase', 'naso', 'nariz', 'nose'], ['bouche', 'boca', 'Mund', 'bocca', 'boca', 'mouth'], ['bras', 'brazo', 'Arm', 'braccio', 'braço', 'arm'],
      ['jambe', 'pierna', 'Bein', 'gamba', 'perna', 'leg'], ['dent', 'diente', 'Zahn', 'dente', 'dente', 'tooth']],
    ecole:[['livre', 'libro', 'Buch', 'libro', 'livro', 'book'], ['stylo', 'bolígrafo', 'Kugelschreiber', 'penna', 'caneta', 'pen'], ['crayon', 'lápiz', 'Bleistift', 'matita', 'lápis', 'pencil'], ['règle', 'regla', 'Lineal', 'righello', 'régua', 'ruler'],
      ['cartable', 'mochila', 'Schultasche', 'cartella', 'mochila', 'schoolbag'], ['ciseaux', 'tijeras', 'Schere', 'forbici', 'tesoura', 'scissors'], ['professeur', 'profesor', 'Lehrer', 'insegnante', 'professor', 'teacher'],
      ['école', 'escuela', 'Schule', 'scuola', 'escola', 'school'], ['chaise', 'silla', 'Stuhl', 'sedia', 'cadeira', 'chair'], ['table', 'mesa', 'Tisch', 'tavolo', 'mesa', 'table']],
    nourriture:[['pain', 'pan', 'Brot', 'pane', 'pão', 'bread'], ['lait', 'leche', 'Milch', 'latte', 'leite', 'milk'], ['eau', 'agua', 'Wasser', 'acqua', 'água', 'water'], ['pomme', 'manzana', 'Apfel', 'mela', 'maçã', 'apple'],
      ['banane', 'plátano', 'Banane', 'banana', 'banana', 'banana'], ['fromage', 'queso', 'Käse', 'formaggio', 'queijo', 'cheese'], ['œuf', 'huevo', 'Ei', 'uovo', 'ovo', 'egg'], ['gâteau', 'pastel', 'Kuchen', 'torta', 'bolo', 'cake'],
      ['carotte', 'zanahoria', 'Karotte', 'carota', 'cenoura', 'carrot'], ['fraise', 'fresa', 'Erdbeere', 'fragola', 'morango', 'strawberry']],
    verbes:[['courir', 'correr', 'laufen', 'correre', 'correr', 'run'], ['nager', 'nadar', 'schwimmen', 'nuotare', 'nadar', 'swim'], ['sauter', 'saltar', 'springen', 'saltare', 'saltar', 'jump'], ['chanter', 'cantar', 'singen', 'cantare', 'cantar', 'sing'],
      ['danser', 'bailar', 'tanzen', 'ballare', 'dançar', 'dance'], ['lire', 'leer', 'lesen', 'leggere', 'ler', 'read'], ['écrire', 'escribir', 'schreiben', 'scrivere', 'escrever', 'write'], ['manger', 'comer', 'essen', 'mangiare', 'comer', 'eat'],
      ['boire', 'beber', 'trinken', 'bere', 'beber', 'drink'], ['dormir', 'dormir', 'schlafen', 'dormire', 'dormir', 'sleep']],
    // CM2 : on ajoute les vêtements, la météo, la maison et quelques adjectifs.
    vetements:[['chaussures', 'zapatos', 'Schuhe', 'scarpe', 'sapatos', 'shoes'], ['robe', 'vestido', 'Kleid', 'vestito', 'vestido', 'dress'], ['manteau', 'abrigo', 'Mantel', 'cappotto', 'casaco', 'coat'],
      ['chapeau', 'sombrero', 'Hut', 'cappello', 'chapéu', 'hat'], ['jupe', 'falda', 'Rock', 'gonna', 'saia', 'skirt'], ['chaussettes', 'calcetines', 'Socken', 'calzini', 'meias', 'socks']],
    meteo:[['soleil', 'sol', 'Sonne', 'sole', 'sol', 'sun'], ['pluie', 'lluvia', 'Regen', 'pioggia', 'chuva', 'rain'], ['neige', 'nieve', 'Schnee', 'neve', 'neve', 'snow'], ['vent', 'viento', 'Wind', 'vento', 'vento', 'wind'], ['nuage', 'nube', 'Wolke', 'nuvola', 'nuvem', 'cloud']],
    maison:[['maison', 'casa', 'Haus', 'casa', 'casa', 'house'], ['chambre', 'dormitorio', 'Schlafzimmer', 'camera da letto', 'quarto', 'bedroom'], ['cuisine', 'cocina', 'Küche', 'cucina', 'cozinha', 'kitchen'],
      ['salle de bain', 'cuarto de baño', 'Badezimmer', 'bagno', 'casa de banho', 'bathroom'], ['jardin', 'jardín', 'Garten', 'giardino', 'jardim', 'garden'], ['porte', 'puerta', 'Tür', 'porta', 'porta', 'door'], ['fenêtre', 'ventana', 'Fenster', 'finestra', 'janela', 'window']],
    adjectifs:[['grand', 'grande', 'groß', 'grande', 'grande', 'big'], ['petit', 'pequeño', 'klein', 'piccolo', 'pequeno', 'small'], ['content', 'contento', 'froh', 'contento', 'contente', 'happy'], ['triste', 'triste', 'traurig', 'triste', 'triste', 'sad'],
      ['fatigué', 'cansado', 'müde', 'stanco', 'cansado', 'tired'], ['rapide', 'rápido', 'schnell', 'veloce', 'rápido', 'fast'], ['lent', 'lento', 'langsam', 'lento', 'lento', 'slow'], ['vieux', 'viejo', 'alt', 'vecchio', 'velho', 'old']]
  };
  const THEMES_CM1 = ['couleurs', 'animaux', 'famille', 'corps', 'ecole', 'nourriture', 'verbes'], THEMES_CM2 = THEMES_CM1.concat(['vetements', 'meteo', 'maison', 'adjectifs']);
  const NOM_THEME = { couleurs:['les couleurs', 'los colores', 'die Farben', 'i colori', 'as cores'], animaux:['les animaux', 'los animales', 'die Tiere', 'gli animali', 'os animais'],
    famille:['la famille', 'la familia', 'die Familie', 'la famiglia', 'a família'], corps:['le corps', 'el cuerpo', 'der Körper', 'il corpo', 'o corpo'], ecole:['l’école', 'la escuela', 'die Schule', 'la scuola', 'a escola'],
    nourriture:['la nourriture', 'la comida', 'das Essen', 'il cibo', 'a comida'], verbes:['les actions', 'las acciones', 'die Tätigkeiten', 'le azioni', 'as ações'], vetements:['les vêtements', 'la ropa', 'die Kleidung', 'i vestiti', 'a roupa'],
    meteo:['la météo', 'el tiempo', 'das Wetter', 'il tempo', 'o tempo'], maison:['la maison', 'la casa', 'das Haus', 'la casa', 'a casa'], adjectifs:['décrire', 'describir', 'beschreiben', 'descrivere', 'descrever'] };
  const VX = {
    versEn:['Comment dit-on {w} en anglais ?', '¿Cómo se dice {w} en inglés?', 'Wie heißt {w} auf Englisch?', 'Come si dice {w} in inglese?', 'Como se diz {w} em inglês?'],
    depuisEn:['Que veut dire le mot anglais {w} ?', '¿Qué significa la palabra inglesa {w}?', 'Was bedeutet das englische Wort {w}?', 'Che cosa significa la parola inglese {w}?', 'O que significa a palavra inglesa {w}?'],
    veut:['{a} veut dire {b}. 🔎', '{a} significa {b}. 🔎', '{a} bedeutet {b}. 🔎', '{a} significa {b}. 🔎', '{a} significa {b}. 🔎'],
    seDit:['{a} se dit {b} en anglais. 🔎', '{a} se dice {b} en inglés. 🔎', '{a} heißt auf Englisch {b}. 🔎', '{a} in inglese si dice {b}. 🔎', '{a} diz-se {b} em inglês. 🔎'],
    regle:['Thème : {t}. {a} se dit {b} en anglais. Pour retenir un mot, dis-le à voix haute et fais une phrase avec : « I like… », « I have got… ».', 'Tema: {t}. {a} se dice {b} en inglés. Para recordar una palabra, dila en voz alta y haz una frase con ella: « I like… », « I have got… ».',
      'Thema: {t}. {a} heißt auf Englisch {b}. Um ein Wort zu behalten, sprich es laut aus und bilde einen Satz damit: „I like…“, „I have got…“.', 'Tema: {t}. {a} in inglese si dice {b}. Per ricordare una parola, dilla ad alta voce e fai una frase: « I like… », « I have got… ».',
      'Tema: {t}. {a} diz-se {b} em inglês. Para memorizar uma palavra, diz-a em voz alta e faz uma frase com ela: « I like… », « I have got… ».']
  };
  const remplir = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);
  function genMots(r, niveau, lang, o){
    const l = LG.includes(lang) ? lang : 'fr', k = ix(l), theme = o && o.theme ? o.theme : pick(r, niveau === 'CM2' ? THEMES_CM2 : THEMES_CM1), liste = MOTS[theme], mot = pick(r, liste), autres = melange(r, liste.filter(x => x !== mot)).slice(0, 3);
    const G2 = s => l === 'de' ? '„' + s + '“' : G(s);
    const reg = remplir(VX.regle[k], { t:NOM_THEME[theme][k], a:G2(mot[k]), b:G2(mot[5]) });
    if(r() < .55) return Qg(l, remplir(VX.versEn[k], { w:G2(mot[k]) }), G(mot[5]), autres.map(x => [G(x[5]), remplir(VX.veut[k], { a:G2(x[5]), b:G2(x[k]) })]), reg);
    return Qg(l, remplir(VX.depuisEn[k], { w:G2(mot[5]) }), G(mot[k]), autres.map(x => [G(x[k]), remplir(VX.seDit[k], { a:G2(x[k]), b:G2(x[5]) })]), reg);
  }

  // ═════════ 2. NOMBRES ET CALENDRIER ═════════
  const UNITES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const DIZ = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const nombre = n => n < 20 ? UNITES[n] : n === 100 ? 'one hundred' : DIZ[Math.floor(n / 10)] + (n % 10 ? '-' + UNITES[n % 10] : '');
  const JOURS = [['lundi', 'lunes', 'Montag', 'lunedì', 'segunda-feira', 'Monday'], ['mardi', 'martes', 'Dienstag', 'martedì', 'terça-feira', 'Tuesday'], ['mercredi', 'miércoles', 'Mittwoch', 'mercoledì', 'quarta-feira', 'Wednesday'],
    ['jeudi', 'jueves', 'Donnerstag', 'giovedì', 'quinta-feira', 'Thursday'], ['vendredi', 'viernes', 'Freitag', 'venerdì', 'sexta-feira', 'Friday'], ['samedi', 'sábado', 'Samstag', 'sabato', 'sábado', 'Saturday'], ['dimanche', 'domingo', 'Sonntag', 'domenica', 'domingo', 'Sunday']];
  const MOIS = [['janvier', 'enero', 'Januar', 'gennaio', 'janeiro', 'January'], ['février', 'febrero', 'Februar', 'febbraio', 'fevereiro', 'February'], ['mars', 'marzo', 'März', 'marzo', 'março', 'March'], ['avril', 'abril', 'April', 'aprile', 'abril', 'April'],
    ['mai', 'mayo', 'Mai', 'maggio', 'maio', 'May'], ['juin', 'junio', 'Juni', 'giugno', 'junho', 'June'], ['juillet', 'julio', 'Juli', 'luglio', 'julho', 'July'], ['août', 'agosto', 'August', 'agosto', 'agosto', 'August'],
    ['septembre', 'septiembre', 'September', 'settembre', 'setembro', 'September'], ['octobre', 'octubre', 'Oktober', 'ottobre', 'outubro', 'October'], ['novembre', 'noviembre', 'November', 'novembre', 'novembro', 'November'], ['décembre', 'diciembre', 'Dezember', 'dicembre', 'dezembro', 'December']];
  const NX = {
    ecrire:['Comment écrit-on le nombre {n} en anglais ?', '¿Cómo se escribe el número {n} en inglés?', 'Wie schreibt man die Zahl {n} auf Englisch?', 'Come si scrive il numero {n} in inglese?', 'Como se escreve o número {n} em inglês?'],
    lire:['Quel nombre est écrit {w} ?', '¿Qué número está escrito {w}?', 'Welche Zahl ist {w}?', 'Quale numero è scritto {w}?', 'Que número está escrito {w}?'],
    vaut:['{w}, c’est {n}. 🔢', '{w} es {n}. 🔢', '{w} ist {n}. 🔢', '{w} è {n}. 🔢', '{w} é {n}. 🔢'],
    regleN:['De 13 à 19, les nombres finissent par -teen (fourteen = 14) ; les dizaines finissent par -ty (forty = 40). Pour 21 à 99 : la dizaine, un tiret, puis l’unité (forty-seven = 47).',
      'Del 13 al 19, los números terminan en -teen (fourteen = 14); las decenas terminan en -ty (forty = 40). Del 21 al 99: la decena, un guion y la unidad (forty-seven = 47).',
      'Von 13 bis 19 enden die Zahlen auf -teen (fourteen = 14); die Zehner enden auf -ty (forty = 40). Von 21 bis 99: zuerst der Zehner, ein Bindestrich, dann der Einer (forty-seven = 47).',
      'Da 13 a 19 i numeri finiscono in -teen (fourteen = 14); le decine finiscono in -ty (forty = 40). Da 21 a 99: la decina, un trattino e poi l’unità (forty-seven = 47).',
      'De 13 a 19, os números terminam em -teen (fourteen = 14); as dezenas terminam em -ty (forty = 40). De 21 a 99: a dezena, um hífen e depois a unidade (forty-seven = 47).'],
    apres:['Quel jour vient après {w} ?', '¿Qué día va después de {w}?', 'Welcher Tag kommt nach {w}?', 'Quale giorno viene dopo {w}?', 'Que dia vem depois de {w}?'],
    moisApres:['Quel mois vient après {w} ?', '¿Qué mes va después de {w}?', 'Welcher Monat kommt nach {w}?', 'Quale mese viene dopo {w}?', 'Que mês vem depois de {w}?'],
    jourDe:['{w} veut dire {b} : ce n’est pas le jour suivant. 📅', '{w} significa {b}: no es el día siguiente. 📅', '{w} bedeutet {b}: Das ist nicht der nächste Tag. 📅', '{w} significa {b}: non è il giorno dopo. 📅', '{w} significa {b}: não é o dia seguinte. 📅'],
    moisDe:['{w} veut dire {b} : ce n’est pas le mois suivant. 📅', '{w} significa {b}: no es el mes siguiente. 📅', '{w} bedeutet {b}: Das ist nicht der nächste Monat. 📅', '{w} significa {b}: non è il mese dopo. 📅', '{w} significa {b}: não é o mês seguinte. 📅'],
    regleJ:['Les jours de la semaine en anglais : Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Ils prennent toujours une majuscule.', 'Los días de la semana en inglés: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Siempre llevan mayúscula.',
      'Die Wochentage auf Englisch: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Sie werden immer großgeschrieben.', 'I giorni della settimana in inglese: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Hanno sempre la maiuscola.',
      'Os dias da semana em inglês: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Escrevem-se sempre com maiúscula.'],
    regleM:['Les mois en anglais prennent toujours une majuscule : January, February, March, April, May, June, July, August, September, October, November, December.', 'Los meses en inglés siempre llevan mayúscula: January, February, March, April, May, June, July, August, September, October, November, December.',
      'Die Monate auf Englisch werden immer großgeschrieben: January, February, March, April, May, June, July, August, September, October, November, December.', 'I mesi in inglese hanno sempre la maiuscola: January, February, March, April, May, June, July, August, September, October, November, December.',
      'Os meses em inglês escrevem-se sempre com maiúscula: January, February, March, April, May, June, July, August, September, October, November, December.']
  };
  function genNombres(r, niveau, lang, o){
    const l = LG.includes(lang) ? lang : 'fr', k = ix(l), cm2 = niveau === 'CM2', x = o && o.type ? { nb:.1, jours:.6, mois:.9 }[o.type] : r(), G2 = s => l === 'de' ? '„' + s + '“' : G(s);
    if(x < .55){
      const max = cm2 ? 100 : 31, n = 1 + Math.floor(r() * max);
      const voisins = new Set();
      if(n >= 13 && n <= 19) voisins.add((n - 10) * 10); if(n % 10 === 0 && n >= 30 && n <= 90) voisins.add(n / 10 + 10);
      if(n > 20 && n % 10 && n < 100){ const inv = (n % 10) * 10 + Math.floor(n / 10); if(inv !== n && inv <= 100 && inv > 0) voisins.add(inv); }
      voisins.add(n + 1); if(n > 1) voisins.add(n - 1); voisins.add(n + 10 <= 100 ? n + 10 : n - 10);
      const faux = melange(r, [...voisins].filter(v => v !== n && v > 0 && v <= 100)).slice(0, 3);
      if(r() < .6) return Qg(l, remplir(NX.ecrire[k], { n:String(n) }), G(nombre(n)), faux.map(v => [G(nombre(v)), remplir(NX.vaut[k], { w:G2(nombre(v)), n:String(v) })]), NX.regleN[k]);
      return Qg(l, remplir(NX.lire[k], { w:G2(nombre(n)) }), String(n), faux.map(v => [String(v), remplir(NX.vaut[k], { w:G2(nombre(v)), n:String(v) })]), NX.regleN[k]);
    }
    const liste = o && o.type ? (o.type === 'mois' ? MOIS : JOURS) : x < .8 || !cm2 ? JOURS : MOIS, i = Math.floor(r() * liste.length), suiv = liste[(i + 1) % liste.length];
    const faux = melange(r, liste.filter((_, j) => j !== (i + 1) % liste.length && j !== i)).slice(0, 3);
    const jours = liste === JOURS;
    return Qg(l, remplir(jours ? NX.apres[k] : NX.moisApres[k], { w:G2(liste[i][5]) }), G(suiv[5]), faux.map(f => [G(f[5]), remplir(jours ? NX.jourDe[k] : NX.moisDe[k], { w:G2(f[5]), b:G2(f[k]) })]), jours ? NX.regleJ[k] : NX.regleM[k]);
  }

  // ═════════ 3. LES PHRASES UTILES ═════════ [fr, es, de, it, pt, anglais]
  const PHR = [
    ['Bonjour (le matin)', 'Buenos días', 'Guten Morgen', 'Buongiorno', 'Bom dia', 'Good morning!'],
    ['Comment t’appelles-tu ?', '¿Cómo te llamas?', 'Wie heißt du?', 'Come ti chiami?', 'Como te chamas?', 'What’s your name?'],
    ['Quel âge as-tu ?', '¿Cuántos años tienes?', 'Wie alt bist du?', 'Quanti anni hai?', 'Quantos anos tens?', 'How old are you?'],
    ['Où habites-tu ?', '¿Dónde vives?', 'Wo wohnst du?', 'Dove abiti?', 'Onde moras?', 'Where do you live?'],
    ['J’ai dix ans.', 'Tengo diez años.', 'Ich bin zehn Jahre alt.', 'Ho dieci anni.', 'Tenho dez anos.', 'I’m ten years old.'],
    ['Comment vas-tu ?', '¿Cómo estás?', 'Wie geht es dir?', 'Come stai?', 'Como estás?', 'How are you?'],
    ['Je vais bien, merci.', 'Estoy bien, gracias.', 'Mir geht es gut, danke.', 'Sto bene, grazie.', 'Estou bem, obrigado.', 'I’m fine, thank you.'],
    ['Merci beaucoup.', 'Muchas gracias.', 'Vielen Dank.', 'Grazie mille.', 'Muito obrigado.', 'Thank you very much.'],
    ['Je ne comprends pas.', 'No entiendo.', 'Ich verstehe nicht.', 'Non capisco.', 'Não percebo.', 'I don’t understand.'],
    ['Peux-tu répéter, s’il te plaît ?', '¿Puedes repetir, por favor?', 'Kannst du das bitte wiederholen?', 'Puoi ripetere, per favore?', 'Podes repetir, por favor?', 'Can you repeat, please?'],
    ['Quel temps fait-il ?', '¿Qué tiempo hace?', 'Wie ist das Wetter?', 'Che tempo fa?', 'Como está o tempo?', 'What’s the weather like?'],
    ['Il pleut.', 'Está lloviendo.', 'Es regnet.', 'Piove.', 'Está a chover.', 'It’s raining.'],
    ['Quelle heure est-il ?', '¿Qué hora es?', 'Wie spät ist es?', 'Che ore sono?', 'Que horas são?', 'What time is it?'],
    ['J’aime le chocolat.', 'Me gusta el chocolate.', 'Ich mag Schokolade.', 'Mi piace il cioccolato.', 'Gosto de chocolate.', 'I like chocolate.'],
    ['Je n’aime pas les araignées.', 'No me gustan las arañas.', 'Ich mag keine Spinnen.', 'Non mi piacciono i ragni.', 'Não gosto de aranhas.', 'I don’t like spiders.'],
    ['Joyeux anniversaire !', '¡Feliz cumpleaños!', 'Alles Gute zum Geburtstag!', 'Buon compleanno!', 'Feliz aniversário!', 'Happy birthday!'],
    ['Au revoir, à demain !', '¡Adiós, hasta mañana!', 'Tschüss, bis morgen!', 'Ciao, a domani!', 'Adeus, até amanhã!', 'Goodbye, see you tomorrow!'],
    ['Assieds-toi.', 'Siéntate.', 'Setz dich.', 'Siediti.', 'Senta-te.', 'Sit down.'],
    ['Ouvre ton livre.', 'Abre tu libro.', 'Öffne dein Buch.', 'Apri il tuo libro.', 'Abre o teu livro.', 'Open your book.'],
    ['Qu’est-ce que c’est ?', '¿Qué es?', 'Was ist das?', 'Che cos’è?', 'O que é?', 'What is it?'],
    ['C’est un chien.', 'Es un perro.', 'Das ist ein Hund.', 'È un cane.', 'É um cão.', 'It’s a dog.'],
    ['J’ai un frère.', 'Tengo un hermano.', 'Ich habe einen Bruder.', 'Ho un fratello.', 'Tenho um irmão.', 'I’ve got a brother.'],
    ['Je sais nager.', 'Sé nadar.', 'Ich kann schwimmen.', 'So nuotare.', 'Sei nadar.', 'I can swim.'],
    ['Quel est ton animal préféré ?', '¿Cuál es tu animal favorito?', 'Was ist dein Lieblingstier?', 'Qual è il tuo animale preferito?', 'Qual é o teu animal preferido?', 'What’s your favourite animal?'],
    ['S’il te plaît.', 'Por favor.', 'Bitte.', 'Per favore.', 'Por favor.', 'Please.'],
    ['Lève la main.', 'Levanta la mano.', 'Heb die Hand.', 'Alza la mano.', 'Levanta a mão.', 'Put your hand up.']
  ];
  const PX = {
    dire:['Comment dit-on en anglais : {w}', '¿Cómo se dice en inglés: {w}', 'Wie sagt man auf Englisch: {w}', 'Come si dice in inglese: {w}', 'Como se diz em inglês: {w}'],
    sens:['Que veut dire {w} ?', '¿Qué significa {w}?', 'Was bedeutet {w}?', 'Che cosa significa {w}?', 'O que significa {w}?'],
    veut:['{a} veut dire {b}. 💬', '{a} significa {b}. 💬', '{a} bedeutet {b}. 💬', '{a} significa {b}. 💬', '{a} significa {b}. 💬'],
    regle:['{a} se dit {b}. En anglais, on garde le point d’interrogation collé au dernier mot, sans espace.', '{a} se dice {b}. En inglés, la pregunta solo lleva el signo de interrogación al final.', '{a} heißt auf Englisch {b}. Englische Fragen beginnen oft mit einem Fragewort: what, where, how…',
      '{a} in inglese si dice {b}. Le domande in inglese cominciano spesso con una parola interrogativa: what, where, how…', '{a} diz-se {b} em inglês. As perguntas em inglês começam muitas vezes por uma palavra interrogativa: what, where, how…']
  };
  function genPhrases(r, niveau, lang){
    const l = LG.includes(lang) ? lang : 'fr', k = ix(l), G2 = s => l === 'de' ? '„' + s + '“' : G(s), p = pick(r, PHR), autres = melange(r, PHR.filter(x => x !== p)).slice(0, 3);
    const reg = remplir(PX.regle[k], { a:G2(p[k]), b:G2(p[5]) });
    if(r() < .55) return Qg(l, remplir(PX.dire[k], { w:G2(p[k]) }), G(p[5]), autres.map(x => [G(x[5]), remplir(PX.veut[k], { a:G2(x[5]), b:G2(x[k]) })]), reg);
    return Qg(l, remplir(PX.sens[k], { w:G2(p[5]) }), G(p[k]), autres.map(x => [G(x[k]), remplir(PX.veut[k], { a:G2(x[5]), b:G2(x[k]) })]), reg);
  }

  // ═════════ 4. GRAMMAIRE DE BASE ═════════
  const COMPLETE = ['Complète : {w}', 'Completa: {w}', 'Ergänze: {w}', 'Completa: {w}', 'Completa: {w}'];
  const BE = { sujets:[['I', 'am'], ['You', 'are'], ['He', 'is'], ['She', 'is'], ['It', 'is'], ['We', 'are'], ['They', 'are'], ['My dog', 'is'], ['Tom', 'is'], ['My parents', 'are'], ['Emma and Lucas', 'are']],
    fins:['ten years old.', 'happy today.', 'in the garden.', 'at school.', 'very tired.', 'from London.'],
    v:{ am:['« am » ne va qu’avec « I ». 🙋', '« am » solo va con « I ». 🙋', '„am“ passt nur zu „I“. 🙋', '« am » va solo con « I ». 🙋', '« am » só vai com « I ». 🙋'],
      is:['« is » va avec he, she, it : une seule personne ou une seule chose. ☝️', '« is » va con he, she, it: una sola persona o una sola cosa. ☝️', '„is“ passt zu he, she, it: eine einzige Person oder Sache. ☝️', '« is » va con he, she, it: una sola persona o una sola cosa. ☝️', '« is » vai com he, she, it: uma só pessoa ou uma só coisa. ☝️'],
      are:['« are » va avec you, we, they et les sujets au pluriel. 👥', '« are » va con you, we, they y los sujetos en plural. 👥', '„are“ passt zu you, we, they und zu Subjekten im Plural. 👥', '« are » va con you, we, they e i soggetti plurali. 👥', '« are » vai com you, we, they e os sujeitos no plural. 👥'],
      be:['« be » est l’infinitif : dans la phrase, il faut le conjuguer. 🔧', '« be » es el infinitivo: en la frase hay que conjugarlo. 🔧', '„be“ ist der Infinitiv: Im Satz muss man ihn konjugieren. 🔧', '« be » è l’infinito: nella frase va coniugato. 🔧', '« be » é o infinitivo: na frase é preciso conjugá-lo. 🔧'] },
    regle:['Le verbe « be » (être) : I am, you are, he / she / it is, we / you / they are.', 'El verbo « be » (ser, estar): I am, you are, he / she / it is, we / you / they are.', 'Das Verb „be“ (sein): I am, you are, he / she / it is, we / you / they are.', 'Il verbo « be » (essere): I am, you are, he / she / it is, we / you / they are.', 'O verbo « be » (ser, estar): I am, you are, he / she / it is, we / you / they are.'] };
  const HAVE = { sujets:[['I', 'have'], ['You', 'have'], ['He', 'has'], ['She', 'has'], ['We', 'have'], ['They', 'have'], ['My cousin', 'has'], ['Lily', 'has'], ['My friends', 'have']],
    fins:['got a bike.', 'got two cats.', 'got blue eyes.', 'got a big house.', 'got a new ball.'],
    v:{ have:['« have got » va avec I, you, we, they. 👥', '« have got » va con I, you, we, they. 👥', '„have got“ passt zu I, you, we, they. 👥', '« have got » va con I, you, we, they. 👥', '« have got » vai com I, you, we, they. 👥'],
      has:['« has got » est réservé à he, she, it (une seule personne). ☝️', '« has got » es solo para he, she, it (una sola persona). ☝️', '„has got“ gibt es nur bei he, she, it (eine Person). ☝️', '« has got » è solo per he, she, it (una sola persona). ☝️', '« has got » é só para he, she, it (uma só pessoa). ☝️'],
      is:['« is got » n’existe pas : pour dire « avoir », on emploie have got ou has got. 🙅', '« is got » no existe: para decir « tener » se usa have got o has got. 🙅', '„is got“ gibt es nicht: „haben“ heißt have got oder has got. 🙅', '« is got » non esiste: per dire « avere » si usa have got o has got. 🙅', '« is got » não existe: para dizer « ter » usa-se have got ou has got. 🙅'],
      are:['« are got » n’existe pas : pour dire « avoir », on emploie have got ou has got. 🙅', '« are got » no existe: para decir « tener » se usa have got o has got. 🙅', '„are got“ gibt es nicht: „haben“ heißt have got oder has got. 🙅', '« are got » non esiste: per dire « avere » si usa have got o has got. 🙅', '« are got » não existe: para dizer « ter » usa-se have got ou has got. 🙅'] },
    regle:['Pour dire ce qu’on possède : I / you / we / they have got, he / she / it has got.', 'Para decir lo que se tiene: I / you / we / they have got, he / she / it has got.', 'Um zu sagen, was man hat: I / you / we / they have got, he / she / it has got.', 'Per dire ciò che si possiede: I / you / we / they have got, he / she / it has got.', 'Para dizer o que se tem: I / you / we / they have got, he / she / it has got.'] };
  const CAN = { phr:[['Fish ___ swim.', 'can'], ['Birds ___ fly.', 'can'], ['Penguins ___ fly.', 'can’t'], ['Elephants ___ jump.', 'can’t'], ['Cats ___ climb trees.', 'can'], ['Dogs ___ talk.', 'can’t'], ['Kangaroos ___ jump.', 'can'], ['Snakes ___ run.', 'can’t'], ['Babies ___ drive a car.', 'can’t'], ['Monkeys ___ climb.', 'can']],
    v:{ reel:['Dans la vraie vie, ce n’est pas le cas ! Pense à l’animal. 🐧', '¡En la vida real no es así! Piensa en el animal. 🐧', 'Im echten Leben stimmt das nicht! Denk an das Tier. 🐧', 'Nella vita reale non è così! Pensa all’animale. 🐧', 'Na vida real não é assim! Pensa no animal. 🐧'],
      cans:['« can » ne prend jamais de -s, même avec he ou she. 🚫', '« can » nunca lleva -s, ni siquiera con he o she. 🚫', '„can“ bekommt nie ein -s, auch nicht bei he oder she. 🚫', '« can » non prende mai la -s, nemmeno con he o she. 🚫', '« can » nunca leva -s, nem com he ou she. 🚫'],
      iscan:['On ne met pas « is » devant « can » : can suffit. ✂️', 'No se pone « is » delante de « can »: can basta. ✂️', 'Vor „can“ steht kein „is“: can genügt. ✂️', 'Non si mette « is » davanti a « can »: basta can. ✂️', 'Não se põe « is » antes de « can »: basta can. ✂️'] },
    regle:['« can » exprime ce qu’on sait ou peut faire, « can’t » ce qu’on ne peut pas faire. Il est suivi du verbe sans « to » et ne prend jamais de -s.', '« can » expresa lo que se sabe o se puede hacer, « can’t » lo que no se puede. Va seguido del verbo sin « to » y nunca lleva -s.',
      '„can“ drückt aus, was man kann, „can’t“, was man nicht kann. Danach kommt das Verb ohne „to“, und es bekommt nie ein -s.', '« can » esprime ciò che si sa o si può fare, « can’t » ciò che non si può. È seguito dal verbo senza « to » e non prende mai la -s.',
      '« can » exprime o que se sabe ou pode fazer, « can’t » o que não se pode. É seguido do verbo sem « to » e nunca leva -s.'] };
  const PLURIELS = [['child', 'children', 'childs', 'irr'], ['mouse', 'mice', 'mouses', 'irr'], ['man', 'men', 'mans', 'irr'], ['woman', 'women', 'womans', 'irr'], ['foot', 'feet', 'foots', 'irr'], ['tooth', 'teeth', 'tooths', 'irr'],
    ['box', 'boxes', 'boxs', 'es'], ['bus', 'buses', 'bus', 'es'], ['watch', 'watches', 'watchs', 'es'], ['baby', 'babies', 'babys', 'ies'], ['cherry', 'cherries', 'cherrys', 'ies'], ['wolf', 'wolves', 'wolfs', 'ves'],
    ['leaf', 'leaves', 'leafs', 'ves'], ['sheep', 'sheep', 'sheeps', 'meme'], ['fish', 'fish', 'fishes', 'meme'], ['dog', 'dogs', 'doges', 'reg'], ['apple', 'apples', 'appleses', 'reg'], ['potato', 'potatoes', 'potatos', 'es']];
  const PLX = { sing:['C’est encore le singulier : au pluriel, le mot change. 🔁', 'Sigue siendo el singular: en plural la palabra cambia. 🔁', 'Das ist noch der Singular: Im Plural ändert sich das Wort. 🔁', 'È ancora il singolare: al plurale la parola cambia. 🔁', 'Ainda é o singular: no plural a palavra muda. 🔁'], q:['Quel est le pluriel de {w} ?', '¿Cuál es el plural de {w}?', 'Wie lautet der Plural von {w}?', 'Qual è il plurale di {w}?', 'Qual é o plural de {w}?'],
    r:{ irr:['Ce nom est irrégulier : son pluriel s’apprend par cœur (child → children, mouse → mice, foot → feet).', 'Este sustantivo es irregular: su plural se aprende de memoria (child → children, mouse → mice, foot → feet).', 'Dieses Nomen ist unregelmäßig: Den Plural lernt man auswendig (child → children, mouse → mice, foot → feet).', 'Questo nome è irregolare: il plurale si impara a memoria (child → children, mouse → mice, foot → feet).', 'Este nome é irregular: o plural aprende-se de cor (child → children, mouse → mice, foot → feet).'],
      es:['Après s, x, ch, sh et souvent o, on ajoute -es : boxes, buses, watches, potatoes.', 'Después de s, x, ch, sh y a menudo o, se añade -es: boxes, buses, watches, potatoes.', 'Nach s, x, ch, sh und oft nach o hängt man -es an: boxes, buses, watches, potatoes.', 'Dopo s, x, ch, sh e spesso o, si aggiunge -es: boxes, buses, watches, potatoes.', 'Depois de s, x, ch, sh e muitas vezes o, junta-se -es: boxes, buses, watches, potatoes.'],
      ies:['Consonne + y devient -ies : baby → babies, cherry → cherries.', 'Consonante + y se convierte en -ies: baby → babies, cherry → cherries.', 'Konsonant + y wird zu -ies: baby → babies, cherry → cherries.', 'Consonante + y diventa -ies: baby → babies, cherry → cherries.', 'Consoante + y passa a -ies: baby → babies, cherry → cherries.'],
      ves:['Beaucoup de noms en -f ou -fe font -ves : wolf → wolves, leaf → leaves.', 'Muchos sustantivos en -f o -fe hacen -ves: wolf → wolves, leaf → leaves.', 'Viele Nomen auf -f oder -fe bilden -ves: wolf → wolves, leaf → leaves.', 'Molti nomi in -f o -fe fanno -ves: wolf → wolves, leaf → leaves.', 'Muitos nomes em -f ou -fe fazem -ves: wolf → wolves, leaf → leaves.'],
      meme:['Quelques noms ne changent pas au pluriel : one sheep, two sheep ; one fish, two fish.', 'Algunos sustantivos no cambian en plural: one sheep, two sheep; one fish, two fish.', 'Einige Nomen ändern sich im Plural nicht: one sheep, two sheep; one fish, two fish.', 'Alcuni nomi non cambiano al plurale: one sheep, two sheep; one fish, two fish.', 'Alguns nomes não mudam no plural: one sheep, two sheep; one fish, two fish.'],
      reg:['Pluriel régulier : on ajoute simplement -s (dog → dogs, apple → apples).', 'Plural regular: se añade simplemente -s (dog → dogs, apple → apples).', 'Regelmäßiger Plural: Man hängt einfach -s an (dog → dogs, apple → apples).', 'Plurale regolare: si aggiunge semplicemente -s (dog → dogs, apple → apples).', 'Plural regular: junta-se simplesmente -s (dog → dogs, apple → apples).'] } };
  const POSS = { phr:[['Tom has got a cat. It’s ___ cat.', 'his'], ['Lily has got a bike. It’s ___ bike.', 'her'], ['I have got a dog. It’s ___ dog.', 'my'], ['We have got a house. It’s ___ house.', 'our'],
      ['They have got a car. It’s ___ car.', 'their'], ['You have got a pen. It’s ___ pen.', 'your'], ['My mum has got a hat. It’s ___ hat.', 'her'], ['My brother has got a ball. It’s ___ ball.', 'his']],
    sens:{ my:['« my » = à moi', '« my » = mío', '„my“ = mein', '« my » = mio', '« my » = meu'], your:['« your » = à toi (ou à vous)', '« your » = tuyo (o vuestro)', '„your“ = dein (oder euer)', '« your » = tuo (o vostro)', '« your » = teu (ou vosso)'],
      his:['« his » = à lui (un garçon, un homme)', '« his » = de él (un chico, un hombre)', '„his“ = sein (ein Junge, ein Mann)', '« his » = di lui (un ragazzo, un uomo)', '« his » = dele (um rapaz, um homem)'],
      her:['« her » = à elle (une fille, une femme)', '« her » = de ella (una chica, una mujer)', '„her“ = ihr (ein Mädchen, eine Frau)', '« her » = di lei (una ragazza, una donna)', '« her » = dela (uma rapariga, uma mulher)'],
      our:['« our » = à nous', '« our » = nuestro', '„our“ = unser', '« our » = nostro', '« our » = nosso'], their:['« their » = à eux, à elles', '« their » = de ellos, de ellas', '„their“ = ihr (von mehreren)', '« their » = loro', '« their » = deles, delas'] },
    regle:['Les possessifs anglais dépendent du possesseur : my, your, his (garçon), her (fille), its, our, their. Ils ne changent jamais selon l’objet possédé.', 'Los posesivos ingleses dependen del poseedor: my, your, his (chico), her (chica), its, our, their. Nunca cambian según el objeto poseído.',
      'Die englischen Possessivbegleiter richten sich nach dem Besitzer: my, your, his (Junge), her (Mädchen), its, our, their. Sie ändern sich nie mit dem Gegenstand.', 'I possessivi inglesi dipendono dal possessore: my, your, his (ragazzo), her (ragazza), its, our, their. Non cambiano mai secondo l’oggetto posseduto.',
      'Os possessivos ingleses dependem do possuidor: my, your, his (rapaz), her (rapariga), its, our, their. Nunca mudam conforme o objeto possuído.'] };
  const PRES = { sujets:[['My sister', 1], ['Tom', 1], ['He', 1], ['She', 1], ['I', 0], ['We', 0], ['They', 0], ['My friends', 0]],
    verbes:[['play', 'plays', 'football on Saturdays.'], ['like', 'likes', 'pizza.'], ['read', 'reads', 'comics every evening.'], ['watch', 'watches', 'cartoons on TV.'], ['go', 'goes', 'to school by bus.'], ['eat', 'eats', 'cereal for breakfast.']],
    v:{ s:['Avec he, she, it (une seule personne), le verbe prend un -s au présent. 🐍', 'Con he, she, it (una sola persona), el verbo lleva -s en presente. 🐍', 'Bei he, she, it (eine Person) bekommt das Verb im Präsens ein -s. 🐍', 'Con he, she, it (una sola persona), il verbo prende la -s al presente. 🐍', 'Com he, she, it (uma só pessoa), o verbo leva -s no presente. 🐍'],
      sansS:['Pas de -s ici : il est réservé à he, she, it. ✂️', 'Aquí no va -s: es solo para he, she, it. ✂️', 'Hier kein -s: Das gibt es nur bei he, she, it. ✂️', 'In questo caso niente -s: è solo per he, she, it. ✂️', 'Aqui não há -s: é só para he, she, it. ✂️'],
      ing:['La forme en -ing a besoin de « be » devant (I am playing) ; pour une habitude, on emploie le présent simple. ⏰', 'La forma en -ing necesita « be » delante (I am playing); para una costumbre se usa el presente simple. ⏰', 'Die -ing-Form braucht „be“ davor (I am playing); für Gewohnheiten nimmt man das simple present. ⏰', 'La forma in -ing ha bisogno di « be » davanti (I am playing); per un’abitudine si usa il present simple. ⏰', 'A forma em -ing precisa de « be » antes (I am playing); para um hábito usa-se o present simple. ⏰'],
      to:['Après le sujet, le verbe conjugué ne prend pas « to ». 🚫', 'Después del sujeto, el verbo conjugado no lleva « to ». 🚫', 'Nach dem Subjekt steht beim konjugierten Verb kein „to“. 🚫', 'Dopo il soggetto, il verbo coniugato non prende « to ». 🚫', 'Depois do sujeito, o verbo conjugado não leva « to ». 🚫'] },
    regle:['Présent simple (habitudes) : I / you / we / they play, he / she / it plays. Après -s, -sh, -ch, -o, on ajoute -es : watches, goes.', 'Presente simple (costumbres): I / you / we / they play, he / she / it plays. Después de -s, -sh, -ch, -o se añade -es: watches, goes.',
      'Simple present (Gewohnheiten): I / you / we / they play, he / she / it plays. Nach -s, -sh, -ch, -o hängt man -es an: watches, goes.', 'Present simple (abitudini): I / you / we / they play, he / she / it plays. Dopo -s, -sh, -ch, -o si aggiunge -es: watches, goes.',
      'Present simple (hábitos): I / you / we / they play, he / she / it plays. Depois de -s, -sh, -ch, -o junta-se -es: watches, goes.'] };
  function genGrammaire(r, niveau, lang, o){
    const l = LG.includes(lang) ? lang : 'fr', k = ix(l), cm2 = niveau === 'CM2', x = r(), C = w => remplir(COMPLETE[k], { w:G(w) });
    const types = cm2 ? ['be', 'have', 'can', 'pl', 'poss', 'pres', 'pres'] : ['be', 'be', 'have', 'can', 'pl', 'poss'], t = o && o.type ? o.type : types[Math.floor(x * types.length)];
    if(t === 'be'){ const [s, b] = pick(r, BE.sujets), fin = pick(r, BE.fins); return Qg(l, C(s + ' ___ ' + fin), b, melange(r, ['am', 'is', 'are', 'be'].filter(y => y !== b).map(y => [y, BE.v[y][k]])), BE.regle[k]); }
    if(t === 'have'){ const [s, b] = pick(r, HAVE.sujets), fin = pick(r, HAVE.fins); return Qg(l, C(s + ' ___ ' + fin), b, melange(r, ['have', 'has', 'is', 'are'].filter(y => y !== b).map(y => [y, HAVE.v[y][k]])), HAVE.regle[k]); }
    if(t === 'can'){ const [ph, b] = pick(r, CAN.phr); return Qg(l, C(ph), b, melange(r, [[b === 'can' ? 'can’t' : 'can', CAN.v.reel[k]], ['cans', CAN.v.cans[k]], ['is can', CAN.v.iscan[k]]]), CAN.regle[k]); }
    if(t === 'pl'){ const [s, p, faux, c] = pick(r, PLURIELS), autre = c === 'irr' ? s + 'es' : c === 'meme' ? s + 'es' : c === 'reg' ? s + 'ies' : s + 's';
      return Qg(l, remplir(PLX.q[k], { w:G(s) }), p, melange(r, [[faux, PLX.r[c][k]], [autre, PLX.r[c][k]], s === p ? [s + 's', PLX.r.meme[k]] : [s, PLX.sing[k]]]), PLX.r[c][k]); }
    if(t === 'poss'){ const [ph, b] = pick(r, POSS.phr), autres = melange(r, ['my', 'your', 'his', 'her', 'our', 'their'].filter(y => y !== b)).slice(0, 3);
      return Qg(l, C(ph), b, autres.map(y => [y, POSS.sens[y][k] + '. 🔑']), POSS.regle[k]); }
    const [s, n] = pick(r, PRES.sujets), [v, vs, fin] = pick(r, PRES.verbes), b = n ? vs : v;
    return Qg(l, C(s + ' ___ ' + fin), b, melange(r, [[n ? v : vs, n ? PRES.v.s[k] : PRES.v.sansS[k]], [v + 'ing', PRES.v.ing[k]], ['to ' + v, PRES.v.to[k]]]), PRES.regle[k]);
  }

  window.AMI_GEN_CM = Object.assign(window.AMI_GEN_CM || {}, { enMots:genMots, enNombres:genNombres, enPhrases:genPhrases, enGrammaire:genGrammaire });
  // ═════════ Rangement : 4 chapitres pour CM1 et CM2 ═════════
  const VOC = 'Vocabulaire et culture', GRAM = 'Grammaire';
  const ch = (id, nom, dom, gen, noms) => { M.cours('langlais', { id, nom, dom, niv:['CM1', 'CM2'], gen:(r, niveau, lang) => { for(let i = 0; i < 20; i++){ const q = gen(r, niveau === 'CM2' ? 'CM2' : 'CM1', lang); if(q && q.faux.length >= 2) return q; } return null; }, genLangues:LL.slice() },
    { es:[noms[0], null, null], de:[noms[1], null, null], it:[noms[2], null, null], pt:[noms[3], null, null] }); };
  ch('cm-en-mots', 'CM : les mots du quotidien (couleurs, animaux, famille, corps, école, nourriture, actions…)', VOC, genMots,
    ['CM: las palabras de cada día (colores, animales, familia, cuerpo, escuela, comida, acciones…)', 'CM: Wörter aus dem Alltag (Farben, Tiere, Familie, Körper, Schule, Essen, Tätigkeiten…)', 'CM: le parole di tutti i giorni (colori, animali, famiglia, corpo, scuola, cibo, azioni…)', 'CM: as palavras do dia a dia (cores, animais, família, corpo, escola, comida, ações…)']);
  ch('cm-en-nombres', 'CM : les nombres, les jours et les mois', VOC, genNombres,
    ['CM: los números, los días y los meses', 'CM: Zahlen, Wochentage und Monate', 'CM: i numeri, i giorni e i mesi', 'CM: os números, os dias e os meses']);
  ch('cm-en-phrases', 'CM : se présenter, saluer, parler en classe', VOC, genPhrases,
    ['CM: presentarse, saludar, hablar en clase', 'CM: sich vorstellen, grüßen, im Unterricht sprechen', 'CM: presentarsi, salutare, parlare in classe', 'CM: apresentar-se, cumprimentar, falar na aula']);
  ch('cm-en-grammaire', 'CM : be, have got, can, pluriels, possessifs, présent simple', GRAM, genGrammaire,
    ['CM: be, have got, can, plurales, posesivos, presente simple', 'CM: be, have got, can, Plural, Possessivbegleiter, simple present', 'CM: be, have got, can, plurali, possessivi, present simple', 'CM: be, have got, can, plurais, possessivos, present simple']);
})();
