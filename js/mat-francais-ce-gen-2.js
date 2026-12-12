// Ami des mots — v13.98 : GÉNÉRATEURS DE VOCABULAIRE PROPRES AU CE1 ET AU CE2 (suite de js/mat-francais-ce-gen.js).
// Synonymes et contraires, familles de mots, préfixes du contraire (in-, im-, il-, dé-, dés-, mal-, mé-), ordre alphabétique.
// Des mots du quotidien d’un enfant de 7 à 9 ans ; consignes, vannes et explications en français, en anglais et en espagnol.
(function(){
  'use strict';
  const GC = window.AMI_GEN_CE; if(!GC) return;
  const LG = ['fr', 'en', 'es', 'de', 'it', 'pt'], ix = l => Math.max(0, LG.indexOf(l)), L3 = l => LG[ix(l)];
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const melange = (r, l) => { const a = l.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const G = s => '« ' + s + ' »', rem = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k]);
  function Qg(l, enonce, bon, faux, regle){
    const vus = new Set([bon]), f = []; for(const [en, vanne] of faux){ if(!en || vus.has(en)) continue; vus.add(en); f.push({ en, vanne }); if(f.length === 3) break; }
    return { enonce, bon, faux:f, regle, lang:l };
  }

  // ═════════ 1. Synonymes et contraires ═════════  [mot, synonyme, contraire]
  const SC = [['content', 'joyeux', 'triste'], ['grand', 'immense', 'petit'], ['beau', 'joli', 'laid'], ['commencer', 'débuter', 'finir'], ['rapide', 'pressé', 'lent'],
    ['gentil', 'aimable', 'méchant'], ['propre', 'net', 'sale'], ['crier', 'hurler', 'chuchoter'], ['monter', 'grimper', 'descendre'], ['donner', 'offrir', 'prendre'],
    ['facile', 'simple', 'difficile'], ['chaud', 'brûlant', 'froid'], ['vieux', 'âgé', 'jeune'], ['fatigué', 'épuisé', 'reposé'], ['rire', 'rigoler', 'pleurer'],
    ['fort', 'puissant', 'faible'], ['heureux', 'ravi', 'malheureux'], ['calme', 'tranquille', 'agité'], ['lourd', 'pesant', 'léger'], ['plein', 'rempli', 'vide'],
    ['gagner', 'remporter', 'perdre'], ['sombre', 'obscur', 'clair'], ['silencieux', 'muet', 'bruyant'], ['courageux', 'brave', 'peureux'], ['allumer', 'éclairer', 'éteindre']];
  const SX = {
    qs:['Quel mot est un synonyme de « {m} » (il veut dire presque la même chose) ?', 'Which word is a synonym of « {m} » (it means almost the same)?', '¿Qué palabra es un sinónimo de « {m} » (quiere decir casi lo mismo)?', 'Welches Wort ist ein Synonym von « {m} » (es bedeutet fast dasselbe)?', 'Quale parola è un sinonimo di « {m} » (vuol dire quasi la stessa cosa)?', 'Que palavra é um sinónimo de « {m} » (quer dizer quase o mesmo)?'],
    qc:['Quel mot est le contraire de « {m} » ?', 'Which word is the opposite of « {m} »?', '¿Qué palabra es lo contrario de « {m} »?', 'Welches Wort ist das Gegenteil von « {m} »?', 'Quale parola è il contrario di « {m} »?', 'Que palavra é o contrário de « {m} »?'],
    vc:['{x} veut dire l’inverse de {m} : c’est son contraire, pas son synonyme. 🙃', '{x} means the reverse of {m}: it is its opposite, not its synonym. 🙃', '{x} quiere decir lo inverso de {m}: es su contrario, no su sinónimo. 🙃', '{x} bedeutet das Umgekehrte von {m}: Es ist sein Gegenteil, nicht sein Synonym. 🙃', '{x} vuol dire l’opposto di {m}: è il suo contrario, non il suo sinonimo. 🙃', '{x} quer dizer o inverso de {m}: é o seu contrário, não o seu sinónimo. 🙃'],
    vs:['{x} veut presque dire la même chose que {m} : c’est un synonyme, pas un contraire. 🔁', '{x} means almost the same as {m}: it is a synonym, not an opposite. 🔁', '{x} quiere decir casi lo mismo que {m}: es un sinónimo, no un contrario. 🔁', '{x} bedeutet fast dasselbe wie {m}: Es ist ein Synonym, kein Gegenteil. 🔁', '{x} vuol dire quasi la stessa cosa di {m}: è un sinonimo, non un contrario. 🔁', '{x} quer dizer quase o mesmo que {m}: é um sinónimo, não um contrário. 🔁'],
    va:['{x} parle d’autre chose : il n’a rien à voir avec {m}. 🧭', '{x} is about something else: it has nothing to do with {m}. 🧭', '{x} habla de otra cosa: no tiene nada que ver con {m}. 🧭', '{x} hat mit {m} nichts zu tun. 🧭', '{x} parla d’altro: non c’entra niente con {m}. 🧭', '{x} fala de outra coisa: não tem nada a ver com {m}. 🧭'],
    rs:['{m} et {b} veulent presque dire la même chose : ce sont des synonymes. Le contraire de {m}, c’est {c}.', '{m} and {b} mean almost the same: they are synonyms. The opposite of {m} is {c}.', '{m} y {b} quieren decir casi lo mismo: son sinónimos. Lo contrario de {m} es {c}.', '{m} und {b} bedeuten fast dasselbe: Es sind Synonyme. Das Gegenteil von {m} ist {c}.', '{m} e {b} vogliono dire quasi la stessa cosa: sono sinonimi. Il contrario di {m} è {c}.', '{m} e {b} querem dizer quase o mesmo: são sinónimos. O contrário de {m} é {c}.'],
    rc:['{m} et {b} veulent dire l’inverse : ce sont des contraires. Un synonyme de {m}, c’est {s}.', '{m} and {b} mean the reverse: they are opposites. A synonym of {m} is {s}.', '{m} y {b} quieren decir lo inverso: son contrarios. Un sinónimo de {m} es {s}.', '{m} und {b} bedeuten das Umgekehrte: Es sind Gegenteile. Ein Synonym von {m} ist {s}.', '{m} e {b} vogliono dire l’opposto: sono contrari. Un sinonimo di {m} è {s}.', '{m} e {b} querem dizer o inverso: são contrários. Um sinónimo de {m} é {s}.']
  };
  function genSyn(r, niveau, lang, o){
    const l = L3(lang), k = ix(l), e = pick(r, SC), contraire = o && o.mode ? o.mode === 'c' : r() < .5, m = G(e[0]);
    const autres = melange(r, SC.filter(x => x !== e)).slice(0, 2).map(x => G(pick(r, [x[1], x[2]])));
    if(contraire){ const b = G(e[2]);
      return Qg(l, rem(SX.qc[k], { m:e[0] }), b, [[G(e[1]), rem(SX.vs[k], { x:G(e[1]), m })]].concat(autres.map(x => [x, rem(SX.va[k], { x, m })])), rem(SX.rc[k], { m, b, s:G(e[1]) })); }
    const b = G(e[1]);
    return Qg(l, rem(SX.qs[k], { m:e[0] }), b, [[G(e[2]), rem(SX.vc[k], { x:G(e[2]), m })]].concat(autres.map(x => [x, rem(SX.va[k], { x, m })])), rem(SX.rs[k], { m, b, c:G(e[2]) }));
  }

  // ═════════ 2. Familles de mots ═════════  [mot, mots de la famille, mots qui lui ressemblent sans être de la famille]
  const FAM = [['jardin', ['jardinier', 'jardiner', 'jardinage'], ['jaloux', 'jaune']], ['dent', ['dentiste', 'dentifrice'], ['danser', 'dindon']],
    ['terre', ['terrain', 'enterrer', 'terrier'], ['terrible', 'tirer']], ['lait', ['laitier', 'laitage'], ['laid', 'laisser']], ['fleur', ['fleuriste', 'fleurir', 'fleuri'], ['flèche', 'flûte']],
    ['chant', ['chanter', 'chanteur', 'chanson'], ['champ', 'chance']], ['mer', ['marin', 'marée'], ['merci', 'mère']], ['boulanger', ['boulangerie', 'boulangère'], ['boule', 'bouleau']],
    ['froid', ['froideur', 'refroidir'], ['fromage', 'front']], ['poisson', ['poissonnier', 'poissonnerie'], ['poison', 'poisseux']], ['dos', ['dossier', 'adosser'], ['dormir', 'doux']],
    ['long', ['longueur', 'allonger', 'longer'], ['loup', 'lent']], ['bois', ['boisé', 'boiserie'], ['boire', 'boîte']], ['pied', ['piéton', 'trépied'], ['pierre', 'pie']],
    ['neige', ['neiger', 'enneigé'], ['nager', 'neuf']], ['laver', ['lavage', 'lavabo'], ['lapin', 'lancer']], ['dessin', ['dessiner', 'dessinateur'], ['dessert', 'dessous']],
    ['école', ['écolier', 'écolière'], ['écorce', 'écouter']], ['nuage', ['nuageux'], ['nager', 'nuit']], ['sel', ['saler', 'salière'], ['selle', 'seau']]];
  const FX = {
    q:['Quel mot est de la même famille que « {m} » ?', 'Which word belongs to the same word family as « {m} »?', '¿Qué palabra es de la misma familia que « {m} »?', 'Welches Wort gehört zur selben Wortfamilie wie « {m} »?', 'Quale parola è della stessa famiglia di « {m} »?', 'Que palavra é da mesma família que « {m} »?'],
    vr:['{x} commence presque pareil, mais n’a pas le même sens : ce n’est pas la même famille. 👀', '{x} starts almost the same way but has a different meaning: not the same family. 👀', '{x} empieza casi igual, pero no tiene el mismo sentido: no es la misma familia. 👀', '{x} beginnt fast gleich, hat aber eine andere Bedeutung: nicht dieselbe Familie. 👀', '{x} comincia quasi uguale, ma ha un altro significato: non è la stessa famiglia. 👀', '{x} começa quase igual, mas tem outro sentido: não é a mesma família. 👀'],
    va:['{x} n’a ni le même morceau ni le même sens que {m}. 🧭', '{x} has neither the same core nor the same meaning as {m}. 🧭', '{x} no tiene ni la misma raíz ni el mismo sentido que {m}. 🧭', '{x} hat weder denselben Wortstamm noch dieselbe Bedeutung wie {m}. 🧭', '{x} non ha né la stessa radice né lo stesso significato di {m}. 🧭', '{x} não tem nem a mesma raiz nem o mesmo sentido que {m}. 🧭'],
    r:['Les mots d’une même famille partagent un morceau (le radical) et un sens : {m}, {f}.', 'Words in the same family share a core (the stem) and a meaning: {m}, {f}.', 'Las palabras de una misma familia comparten una parte (la raíz) y un sentido: {m}, {f}.', 'Wörter einer Familie teilen einen Wortstamm und eine Bedeutung: {m}, {f}.', 'Le parole della stessa famiglia hanno in comune una radice e un significato: {m}, {f}.', 'As palavras da mesma família partilham uma raiz e um sentido: {m}, {f}.']
  };
  function genFam(r, niveau, lang){
    const l = L3(lang), k = ix(l), e = pick(r, FAM), m = G(e[0]), b = G(pick(r, e[1]));
    const faux = melange(r, e[2]).map(x => [G(x), rem(FX.vr[k], { x:G(x) })]).concat([[G(pick(r, pick(r, FAM.filter(x => x !== e))[1])), null]].map(([x]) => [x, rem(FX.va[k], { x, m })]));
    return Qg(l, rem(FX.q[k], { m:e[0] }), b, faux, rem(FX.r[k], { m, f:e[1].map(G).join(', ') }));
  }

  // ═════════ 3. Les préfixes du contraire ═════════  [mot, contraire]
  const PRE = [['possible', 'impossible'], ['poli', 'impoli'], ['faire', 'défaire'], ['coller', 'décoller'], ['content', 'mécontent'], ['heureux', 'malheureux'], ['connu', 'inconnu'],
    ['visible', 'invisible'], ['juste', 'injuste'], ['habiller', 'déshabiller'], ['ranger', 'déranger'], ['plier', 'déplier'], ['couvrir', 'découvrir'], ['monter', 'démonter'],
    ['patient', 'impatient'], ['honnête', 'malhonnête'], ['propre', 'malpropre'], ['prudent', 'imprudent'], ['lisible', 'illisible'], ['adroit', 'maladroit'], ['boucher', 'déboucher'], ['charger', 'décharger'], ['ordre', 'désordre'], ['obéir', 'désobéir']];
  const VRAIS = new Set(['malpoli', 'impropre', 'dépoli', 'malcontent', 'inhabile', 'démoli']);  // des mots qui existent : jamais en piège
  const PREF = ['in', 'im', 'dé', 'mal'];   // les pièges : les préfixes qu’on confond le plus souvent
  const PX = {
    q:['Quel est le contraire de « {m} », formé avec un préfixe ?', 'What is the opposite of « {m} », made with a prefix?', '¿Cuál es lo contrario de « {m} », formado con un prefijo?', 'Was ist das Gegenteil von « {m} », mit einer Vorsilbe gebildet?', 'Qual è il contrario di « {m} », formato con un prefisso?', 'Qual é o contrário de « {m} », formado com um prefixo?'],
    v:['{x} n’existe pas : pour {m}, le bon préfixe est « {p}- ». 🧩', '{x} does not exist: for {m}, the right prefix is « {p}- ». 🧩', '{x} no existe: para {m}, el prefijo correcto es « {p}- ». 🧩', '{x} gibt es nicht: Für {m} ist « {p}- » richtig. 🧩', '{x} non esiste: per {m} il prefisso giusto è « {p}- ». 🧩', '{x} não existe: para {m}, o prefixo certo é « {p}- ». 🧩'],
    r:['Le préfixe « {p}- » placé devant {m} donne son contraire : {b}.{t}', 'The prefix « {p}- » in front of {m} gives its opposite: {b}.{t}', 'El prefijo « {p}- » delante de {m} da su contrario: {b}.{t}', 'Mit der Vorsilbe « {p}- » vor {m} entsteht das Gegenteil: {b}.{t}', 'Il prefisso « {p}- » davanti a {m} dà il suo contrario: {b}.{t}', 'O prefixo « {p}- » antes de {m} dá o seu contrário: {b}.{t}'],
    t:[' Devant m, b, p, « in- » devient « im- » ; devant l, il devient « il- ».', ' Before m, b, p, « in- » becomes « im- »; before l, it becomes « il- ».', ' Delante de m, b, p, « in- » se vuelve « im- »; delante de l, se vuelve « il- ».', ' Vor m, b, p wird « in- » zu « im- »; vor l wird es zu « il- ».', ' Davanti a m, b, p, « in- » diventa « im- »; davanti a l diventa « il- ».', ' Antes de m, b, p, « in- » passa a « im- »; antes de l passa a « il- ».']
  };
  function genPre(r, niveau, lang){
    const l = L3(lang), k = ix(l), [w, c] = pick(r, PRE), p = c.slice(0, c.length - w.length), m = G(w), b = G(c);
    const faux = melange(r, PREF.filter(x => x !== p)).concat(['mé', 'dés']).map(x => x + w).filter(x => x !== c && !VRAIS.has(x)).map(x => [G(x), rem(PX.v[k], { x:G(x), m, p })]);   // « mé- » et « dés- » en renfort
    return Qg(l, rem(PX.q[k], { m:w }), b, faux, rem(PX.r[k], { p, m, b, t:/^i[mnl]$/.test(p) ? PX.t[k] : '' }));
  }

  // ═════════ 4. L’ordre alphabétique ═════════
  const MOTS = ['abeille', 'arbre', 'avion', 'bateau', 'balle', 'biscuit', 'bougie', 'cabane', 'carotte', 'citron', 'cochon', 'dauphin', 'domino', 'dragon', 'école', 'éléphant', 'étoile',
    'fourmi', 'fusée', 'fraise', 'gâteau', 'girafe', 'gomme', 'hibou', 'igloo', 'jardin', 'journal', 'kiwi', 'lapin', 'lune', 'lion', 'maison', 'melon', 'mouton', 'nuage', 'navire',
    'orange', 'ours', 'panda', 'pirate', 'pomme', 'poule', 'quille', 'radis', 'robot', 'renard', 'sapin', 'soleil', 'souris', 'tigre', 'tomate', 'tortue', 'usine', 'vache', 'vélo', 'violon', 'wagon', 'yaourt', 'zèbre'];
  const sans = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const AX = {
    q:['Lequel de ces mots vient en premier dans l’ordre alphabétique (dans le dictionnaire) : {l} ?', 'Which of these words comes first in alphabetical order (in the dictionary): {l}?', '¿Cuál de estas palabras va primero en orden alfabético (en el diccionario): {l}?', 'Welches dieser Wörter kommt im Alphabet (im Wörterbuch) zuerst: {l}?', 'Quale di queste parole viene prima in ordine alfabetico (nel dizionario): {l}?', 'Qual destas palavras vem primeiro por ordem alfabética (no dicionário): {l}?'],
    v1:['{x} commence par « {a} », qui vient après « {b} » dans l’alphabet. 🔤', '{x} starts with « {a} », which comes after « {b} » in the alphabet. 🔤', '{x} empieza por « {a} », que va después de « {b} » en el alfabeto. 🔤', '{x} beginnt mit « {a} », das im Alphabet nach « {b} » kommt. 🔤', '{x} comincia con « {a} », che viene dopo « {b} » nell’alfabeto. 🔤', '{x} começa por « {a} », que vem depois de « {b} » no alfabeto. 🔤'],
    v2:['Même première lettre : on regarde la lettre suivante. Dans {x}, c’est « {a} », qui vient après « {b} ». 🔤', 'Same first letter: look at the next one. In {x} it is « {a} », which comes after « {b} ». 🔤', 'Misma primera letra: se mira la siguiente. En {x} es « {a} », que va después de « {b} ». 🔤', 'Gleicher erster Buchstabe: Schau auf den nächsten. In {x} ist es « {a} », das nach « {b} » kommt. 🔤', 'Stessa prima lettera: si guarda la successiva. In {x} è « {a} », che viene dopo « {b} ». 🔤', 'Mesma primeira letra: olha-se para a seguinte. Em {x} é « {a} », que vem depois de « {b} ». 🔤'],
    r:['On compare la première lettre ; si elle est la même, on compare la deuxième, puis la troisième. Ici, {b} vient en premier.', 'Compare the first letter; if it is the same, compare the second, then the third. Here, {b} comes first.', 'Se compara la primera letra; si es la misma, se compara la segunda y luego la tercera. Aquí, {b} va primero.', 'Man vergleicht den ersten Buchstaben; ist er gleich, den zweiten, dann den dritten. Hier kommt {b} zuerst.', 'Si confronta la prima lettera; se è uguale, la seconda, poi la terza. Stavolta {b} viene prima.', 'Compara-se a primeira letra; se for igual, a segunda, depois a terceira. Aqui, {b} vem primeiro.']
  };
  function genAlpha(r, niveau, lang){
    const l = L3(lang), k = ix(l);
    for(let e = 0; e < 30; e++){
      let mots;
      if(niveau === 'CE2' && r() < .6){ const groupes = {}; for(const m of MOTS){ const c = sans(m)[0]; (groupes[c] = groupes[c] || []).push(m); }
        const g = pick(r, Object.values(groupes).filter(x => x.length >= 3)); mots = melange(r, g).slice(0, 3); }
      else { const vus = new Set(); mots = melange(r, MOTS).filter(m => { const c = sans(m)[0]; if(vus.has(c)) return false; vus.add(c); return true; }).slice(0, 4); }
      if(mots.length < 3) continue;
      const tri = mots.slice().sort((a, b) => sans(a) < sans(b) ? -1 : 1), bon = tri[0], sb = sans(bon);
      const faux = mots.filter(m => m !== bon).map(m => { const sm = sans(m); let i = 0; while(sm[i] === sb[i]) i++;
        return [G(m), rem(i === 0 ? AX.v1[k] : AX.v2[k], { x:G(m), a:sm[i], b:sb[i] })]; });
      return Qg(l, rem(AX.q[k], { l:melange(r, mots).map(G).join(', ') }), G(bon), faux, rem(AX.r[k], { b:G(bon) }));
    }
    return null;
  }

  Object.assign(GC, { syn:genSyn, fam:genFam, pre:genPre, alpha:genAlpha });
})();
