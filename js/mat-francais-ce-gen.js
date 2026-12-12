// Ami des mots — v13.97 : GÉNÉRATEURS DE FRANÇAIS PROPRES AU CE1 ET AU CE2.
// Des phrases simples, construites à la demande (sujets, verbes en -er au présent, compléments du quotidien), pour :
// trouver le sujet, trouver le verbe, les types de phrases, la nature des mots (nom, verbe, adjectif, déterminant, pronom)
// et les homophones a / à, et / est, son / sont, on / ont, ou / où, ces / ses / c’est.
// Consignes, vannes et explications en français, en anglais et en espagnol (les exemples en français restent entre « »).
// Les vannes taquinent la confusion, jamais l’élève.
(function(){
  'use strict';
  const LG = ['fr', 'en', 'es', 'de', 'it', 'pt'], ix = l => Math.max(0, LG.indexOf(l)), L3 = l => LG[ix(l)];
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const melange = (r, l) => { const a = l.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const G = s => '« ' + s + ' »';
  const maj = s => s.charAt(0).toUpperCase() + s.slice(1), min = s => s.charAt(0).toLowerCase() + s.slice(1);
  const T = (l, t) => t[ix(l)];
  function Qg(l, enonce, bon, faux, regle){
    const vus = new Set([bon]), f = []; for(const [en, vanne] of faux){ if(!en || vus.has(en)) continue; vus.add(en); f.push({ en, vanne }); if(f.length === 3) break; }
    return { enonce, bon, faux:f, regle, lang:l };
  }

  // ═════════ Les briques des phrases ═════════
  // Sujets : [texte, personne 0-5, déterminant, adjectif, nom] (déterminant, adjectif, nom vides pour un pronom ou un prénom).
  const SUJ = [['Le petit chat', 2, 'Le', 'petit', 'chat'], ['La grande girafe', 2, 'La', 'grande', 'girafe'], ['Mon vieux chien', 2, 'Mon', 'vieux', 'chien'], ['Les jeunes oiseaux', 5, 'Les', 'jeunes', 'oiseaux'],
    ['Ma petite cousine', 2, 'Ma', 'petite', 'cousine'], ['Les gentils voisins', 5, 'Les', 'gentils', 'voisins'], ['Le gros lapin', 2, 'Le', 'gros', 'lapin'], ['Ces jolies filles', 5, 'Ces', 'jolies', 'filles'],
    ['Notre nouvelle maîtresse', 2, 'Notre', 'nouvelle', 'maîtresse'], ['Mes deux frères', 5, 'Mes', 'deux', 'frères'], ['Un petit garçon', 2, 'Un', 'petit', 'garçon'], ['Les grands élèves', 5, 'Les', 'grands', 'élèves'],
    ['Léa', 2, '', '', ''], ['Tom et Inès', 5, '', '', ''], ['Papi', 2, '', '', ''], ['Je', 0, '', '', ''], ['Tu', 1, '', '', ''], ['Il', 2, '', '', ''], ['Elle', 2, '', '', ''], ['Nous', 3, '', '', ''], ['Vous', 4, '', '', ''], ['Ils', 5, '', '', ''], ['Elles', 5, '', '', '']];
  // Verbes en -er : [infinitif, complément, déterminant du complément, nom du complément, adjectif du complément ou '']
  const VERB = [['jouer', 'dans la cour', 'la', 'cour', ''], ['chanter', 'une chanson douce', 'une', 'chanson', 'douce'], ['regarder', 'les nuages blancs', 'les', 'nuages', 'blancs'], ['manger', 'une pomme rouge', 'une', 'pomme', 'rouge'],
    ['dessiner', 'un bateau', 'un', 'bateau', ''], ['ranger', 'la chambre', 'la', 'chambre', ''], ['porter', 'un sac bleu', 'un', 'sac', 'bleu'], ['sauter', 'dans les flaques', 'les', 'flaques', ''],
    ['écouter', 'une histoire drôle', 'une', 'histoire', 'drôle'], ['préparer', 'un gâteau', 'un', 'gâteau', ''], ['arroser', 'les fleurs', 'les', 'fleurs', ''], ['chercher', 'le ballon', 'le', 'ballon', ''],
    ['laver', 'la voiture', 'la', 'voiture', ''], ['colorier', 'un dessin', 'un', 'dessin', ''], ['observer', 'les fourmis', 'les', 'fourmis', ''], ['ramasser', 'des feuilles jaunes', 'des', 'feuilles', 'jaunes']];
  const DEBUTS = ['', '', '', 'Le matin, ', 'Aujourd’hui, ', 'Ce soir, ', 'Le mercredi, ', 'Dans le jardin, '];
  const TERM = ['e', 'es', 'e', 'ons', 'ez', 'ent'];
  const conj = (v, p) => { const rad = v.slice(0, -2); return rad + ((p === 3 && /[gc]$/.test(rad)) ? (rad.endsWith('g') ? 'eons' : 'ons') : TERM[p]); };
  const PROPRE = new Set(['Léa', 'Papi', 'Tom et Inès']);
  const forme = (s, d) => d && !PROPRE.has(s) ? min(s) : s;   // le sujet tel qu’il est écrit dans la phrase
  function phrase(r){
    let s, v; do { s = pick(r, SUJ); v = pick(r, VERB); } while(s[1] === 0 && /^[aeéèiouh]/i.test(v[0]));
    const d = pick(r, DEBUTS), f = conj(v[0], s[1]), sujetTxt = forme(s[0], d), det = s[2] ? forme(s[2], d) : '';
    return { s, v, f, sujetTxt, det, txt:d + sujetTxt + ' ' + f + ' ' + v[1] + '.', debut:d };
  }

  // ═════════ 1. Le sujet ═════════
  const SX = {
    q:['Dans « {p} », quel est le sujet du verbe « {v} » ?', 'In « {p} », what is the subject of the verb « {v} »?', 'En « {p} », ¿cuál es el sujeto del verbo « {v} »?', 'In « {p} »: Was ist das Subjekt des Verbs « {v} »?', 'In « {p} », qual è il soggetto del verbo « {v} »?', 'Em « {p} », qual é o sujeito do verbo « {v} »?'],
    cplt:['{x} est après le verbe : c’est un complément, pas celui qui fait l’action. 🎯', '{x} comes after the verb: it is a complement, not who does the action. 🎯', '{x} va después del verbo: es un complemento, no quien hace la acción. 🎯', '{x} steht nach dem Verb: Das ist eine Ergänzung, nicht wer handelt. 🎯', '{x} viene dopo il verbo: è un complemento, non chi fa l’azione. 🎯', '{x} vem depois do verbo: é um complemento, não quem faz a ação. 🎯'],
    verbe:['{x} est le verbe lui-même : le sujet, c’est qui fait l’action. 🔁', '{x} is the verb itself: the subject is who does the action. 🔁', '{x} es el propio verbo: el sujeto es quien hace la acción. 🔁', '{x} ist das Verb selbst: Das Subjekt ist, wer handelt. 🔁', '{x} è il verbo stesso: il soggetto è chi fa l’azione. 🔁', '{x} é o próprio verbo: o sujeito é quem faz a ação. 🔁'],
    temps:['{x} dit quand ou où : ce n’est pas qui fait l’action. ⏰', '{x} tells when or where: it is not who does the action. ⏰', '{x} dice cuándo o dónde: no es quien hace la acción. ⏰', '{x} sagt, wann oder wo: Das ist nicht, wer handelt. ⏰', '{x} dice quando o dove: non è chi fa l’azione. ⏰', '{x} diz quando ou onde: não é quem faz a ação. ⏰'],
    bout:['{x} n’est qu’un morceau du sujet : le sujet entier est {b}. ✂️', '{x} is only part of the subject: the whole subject is {b}. ✂️', '{x} es solo una parte del sujeto: el sujeto entero es {b}. ✂️', '{x} ist nur ein Teil des Subjekts: Das ganze Subjekt ist {b}. ✂️', '{x} è solo un pezzo del soggetto: il soggetto intero è {b}. ✂️', '{x} é só uma parte do sujeito: o sujeito inteiro é {b}. ✂️'],
    regle:['Pour trouver le sujet, on pose la question « Qui est-ce qui… ? » devant le verbe : qui est-ce qui {v} ? → {b}. On peut aussi l’encadrer par « c’est… qui ».', 'To find the subject, ask « Qui est-ce qui… ? » (who…?) before the verb: who {v}? → {b}. You can also frame it with « c’est… qui ».', 'Para encontrar el sujeto, se pregunta « Qui est-ce qui… ? » (¿quién…?) delante del verbo: ¿quién {v}? → {b}. También se puede encuadrar con « c’est… qui ».', 'Um das Subjekt zu finden, fragt man vor dem Verb « Qui est-ce qui… ? » (wer…?): Wer {v}? → {b}. Man kann es auch mit « c’est… qui » einrahmen.', 'Per trovare il soggetto, si chiede « Qui est-ce qui… ? » (chi…?) prima del verbo: chi {v}? → {b}. Si può anche incorniciare con « c’est… qui ».', 'Para encontrar o sujeito, pergunta-se « Qui est-ce qui… ? » (quem…?) antes do verbo: quem {v}? → {b}. Também se pode enquadrar com « c’est… qui ».']
  };
  const rem = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k]);
  function genSujet(r, niveau, lang){
    const l = L3(lang), k = ix(l), p = phrase(r), b = G(p.sujetTxt), v = G(p.f);
    const faux = [[G(p.v[1]), rem(SX.cplt[k], { x:G(p.v[1]) })], [v, rem(SX.verbe[k], { x:v })]];
    if(p.debut) faux.push([G(p.debut.replace(/, $/, '')), rem(SX.temps[k], { x:G(p.debut.replace(/, $/, '')) })]);
    if(p.s[4]) faux.push([G(p.s[4]), rem(SX.bout[k], { x:G(p.s[4]), b })]);
    faux.push([G(p.v[3]), rem(SX.cplt[k], { x:G(p.v[3]) })]);
    return Qg(l, rem(SX.q[k], { p:p.txt, v:p.f }), b, melange(r, faux), rem(SX.regle[k], { v:p.f, b }));
  }

  // ═════════ 2. Le verbe conjugué ═════════
  const VX = {
    q:['Dans « {p} », quel est le verbe conjugué ?', 'In « {p} », which word is the conjugated verb?', 'En « {p} », ¿cuál es el verbo conjugado?', 'In « {p} »: Welches Wort ist das konjugierte Verb?', 'In « {p} », qual è il verbo coniugato?', 'Em « {p} », qual é o verbo conjugado?'],
    nom:['{x} est un nom : on peut mettre « le » ou « un » devant, il ne se conjugue pas. 📦', '{x} is a noun: you can put « le » or « un » before it, it is not conjugated. 📦', '{x} es un sustantivo: se puede poner « le » o « un » delante, no se conjuga. 📦', '{x} ist ein Nomen: Man kann « le » oder « un » davorsetzen, es wird nicht konjugiert. 📦', '{x} è un nome: si può mettere « le » o « un » davanti, non si coniuga. 📦', '{x} é um nome: pode pôr-se « le » ou « un » antes, não se conjuga. 📦'],
    adj:['{x} est un adjectif : il décrit un nom, il ne se conjugue pas. 🎨', '{x} is an adjective: it describes a noun, it is not conjugated. 🎨', '{x} es un adjetivo: describe un sustantivo, no se conjuga. 🎨', '{x} ist ein Adjektiv: Es beschreibt ein Nomen und wird nicht konjugiert. 🎨', '{x} è un aggettivo: descrive un nome, non si coniuga. 🎨', '{x} é um adjetivo: descreve um nome, não se conjuga. 🎨'],
    det:['{x} est un déterminant : il annonce un nom. 🚪', '{x} is a determiner: it introduces a noun. 🚪', '{x} es un determinante: anuncia un sustantivo. 🚪', '{x} ist ein Begleiter: Er kündigt ein Nomen an. 🚪', '{x} è un determinante: annuncia un nome. 🚪', '{x} é um determinante: anuncia um nome. 🚪'],
    regle:['Le verbe conjugué change quand on change le moment : aujourd’hui {b}, demain il changera (« {fut} »). On peut aussi l’encadrer avec « ne… pas ».', 'The conjugated verb changes when the time changes: today {b}, tomorrow it changes (« {fut} »). You can also put « ne… pas » around it.', 'El verbo conjugado cambia cuando cambia el momento: hoy {b}, mañana cambia (« {fut} »). También se puede rodear con « ne… pas ».', 'Das konjugierte Verb ändert sich, wenn sich der Zeitpunkt ändert: heute {b}, morgen anders (« {fut} »). Man kann es auch mit « ne… pas » umrahmen.', 'Il verbo coniugato cambia quando cambia il momento: oggi {b}, domani cambia (« {fut} »). Si può anche circondare con « ne… pas ».', 'O verbo conjugado muda quando muda o momento: hoje {b}, amanhã muda (« {fut} »). Também se pode rodear com « ne… pas ».']
  };
  const FUT = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];
  function genVerbe(r, niveau, lang){
    const l = L3(lang), k = ix(l), p = phrase(r), b = G(p.f);
    const faux = [[G(p.v[3]), rem(VX.nom[k], { x:G(p.v[3]) })]];
    if(p.s[4]) faux.push([G(p.s[4]), rem(VX.nom[k], { x:G(p.s[4]) })]);
    if(p.s[3] && p.s[3] !== 'deux') faux.push([G(p.s[3]), rem(VX.adj[k], { x:G(p.s[3]) })]);
    if(p.v[4]) faux.push([G(p.v[4]), rem(VX.adj[k], { x:G(p.v[4]) })]);
    faux.push([G(p.v[2]), rem(VX.det[k], { x:G(p.v[2]) })]);
    return Qg(l, rem(VX.q[k], { p:p.txt }), b, melange(r, faux), rem(VX.regle[k], { b, fut:p.v[0] + FUT[p.s[1]] }));
  }

  // ═════════ 3. Les types de phrases ═════════
  const TY = { decl:['une phrase déclarative', 'a declarative sentence', 'una oración declarativa', 'ein Aussagesatz', 'una frase dichiarativa', 'uma frase declarativa'], inter:['une phrase interrogative', 'an interrogative sentence (a question)', 'una oración interrogativa', 'ein Fragesatz', 'una frase interrogativa', 'uma frase interrogativa'],
    excl:['une phrase exclamative', 'an exclamatory sentence', 'una oración exclamativa', 'ein Ausrufesatz', 'una frase esclamativa', 'uma frase exclamativa'], imper:['une phrase impérative', 'an imperative sentence (an order)', 'una oración imperativa', 'ein Aufforderungssatz', 'una frase imperativa', 'uma frase imperativa'] };
  const TD = {
    decl:['elle raconte ou donne une information et se termine par un point.', 'it tells something or gives information and ends with a full stop.', 'cuenta algo o da una información y termina con un punto.', 'er erzählt etwas oder gibt eine Information und endet mit einem Punkt.', 'racconta o dà un’informazione e finisce con un punto.', 'conta algo ou dá uma informação e termina com um ponto final.'],
    inter:['elle pose une question et se termine par un point d’interrogation.', 'it asks a question and ends with a question mark.', 'hace una pregunta y termina con un signo de interrogación.', 'er stellt eine Frage und endet mit einem Fragezeichen.', 'fa una domanda e finisce con un punto interrogativo.', 'faz uma pergunta e termina com um ponto de interrogação.'],
    excl:['elle exprime une émotion (joie, surprise, colère) et se termine par un point d’exclamation.', 'it shows a feeling (joy, surprise, anger) and ends with an exclamation mark.', 'expresa una emoción (alegría, sorpresa, enfado) y termina con un signo de exclamación.', 'er drückt ein Gefühl aus (Freude, Überraschung, Wut) und endet mit einem Ausrufezeichen.', 'esprime un’emozione (gioia, sorpresa, rabbia) e finisce con un punto esclamativo.', 'exprime uma emoção (alegria, surpresa, zanga) e termina com um ponto de exclamação.'],
    imper:['elle donne un ordre ou un conseil ; le verbe n’a pas de sujet écrit.', 'it gives an order or advice; the verb has no written subject.', 'da una orden o un consejo; el verbo no tiene sujeto escrito.', 'er gibt einen Befehl oder Rat; das Verb hat kein geschriebenes Subjekt.', 'dà un ordine o un consiglio; il verbo non ha un soggetto scritto.', 'dá uma ordem ou um conselho; o verbo não tem sujeito escrito.'] };
  const TQ = ['Quel est le type de la phrase « {p} » ?', 'What type of sentence is « {p} »?', '¿De qué tipo es la oración « {p} »?', 'Welche Satzart ist « {p} »?', 'Di che tipo è la frase « {p} »?', 'De que tipo é a frase « {p} »?'];
  const TN = ['Pas {x} : {d} 🔍', 'Not {x}: {d} 🔍', 'No es {x}: {d} 🔍', 'Nicht {x}: {d} 🔍', 'Non {x}: {d} 🔍', 'Não é {x}: {d} 🔍'], TR = ['C’est {x} : {d}', 'It is {x}: {d}', 'Es {x}: {d}', 'Es ist {x}: {d}', 'È {x}: {d}', 'É {x}: {d}'];
  function genTypes(r, niveau, lang){
    const l = L3(lang), k = ix(l);
    for(let e = 0; e < 20; e++){
      const s = pick(r, SUJ.filter(x => x[1] !== 0 && x[1] !== 1)), v = pick(r, VERB), t = pick(r, ['decl', 'inter', 'excl', 'imper']), f = conj(v[0], s[1]);
      const dec = s[0] + ' ' + f + ' ' + v[1];
      let p;
      if(t === 'decl') p = dec + '.';
      else if(t === 'inter') p = 'Est-ce que ' + forme(s[0], true) + ' ' + f + ' ' + v[1] + ' ?';
      else if(t === 'excl') p = pick(r, ['Oh ! ', 'Super ! ', 'Waouh ! ', 'Ah ! ']) + dec + ' !';
      else p = maj(conj(v[0], pick(r, [1, 3, 4])).replace(/es$/, 'e')) + ' ' + v[1].replace(/^la chambre$/, 'ta chambre') + (r() < .5 ? ', s’il te plaît.' : ' !');
      if(t === 'imper' && /s’il te plaît/.test(p) && /(ons|ez) /.test(p)) p = p.replace(', s’il te plaît.', ' !');
      const faux = ['decl', 'inter', 'excl', 'imper'].filter(x => x !== t).map(x => [T(l, TY[x]), rem(TN[k], { x:T(l, TY[x]), d:T(l, TD[x]) })]);
      return Qg(l, rem(TQ[k], { p }), T(l, TY[t]), melange(r, faux), rem(TR[k], { x:T(l, TY[t]), d:T(l, TD[t]) }));
    }
    return null;
  }

  // ═════════ 4. La nature des mots (nom, verbe, adjectif, déterminant ; pronom au CE2) ═════════
  const NAT = { N:['un nom', 'a noun', 'un sustantivo', 'ein Nomen', 'un nome', 'um nome'], V:['un verbe', 'a verb', 'un verbo', 'ein Verb', 'un verbo', 'um verbo'], A:['un adjectif', 'an adjective', 'un adjetivo', 'ein Adjektiv', 'un aggettivo', 'um adjetivo'], D:['un déterminant', 'a determiner', 'un determinante', 'ein Begleiter', 'un determinante', 'um determinante'], P:['un pronom', 'a pronoun', 'un pronombre', 'ein Pronomen', 'un pronome', 'um pronome'] };
  const ND = {
    N:['un nom désigne une personne, un animal, une chose ; on peut mettre « le » ou « un » devant.', 'a noun names a person, an animal or a thing; you can put « le » or « un » before it.', 'un sustantivo nombra una persona, un animal o una cosa; se puede poner « le » o « un » delante.', 'ein Nomen benennt eine Person, ein Tier oder eine Sache; man kann « le » oder « un » davorsetzen.', 'un nome indica una persona, un animale o una cosa; si può mettere « le » o « un » davanti.', 'um nome designa uma pessoa, um animal ou uma coisa; pode pôr-se « le » ou « un » antes.'],
    V:['un verbe se conjugue : il change avec le moment (aujourd’hui, hier, demain).', 'a verb is conjugated: it changes with the time (today, yesterday, tomorrow).', 'un verbo se conjuga: cambia con el momento (hoy, ayer, mañana).', 'ein Verb wird konjugiert: Es ändert sich mit dem Zeitpunkt (heute, gestern, morgen).', 'un verbo si coniuga: cambia con il momento (oggi, ieri, domani).', 'um verbo conjuga-se: muda com o momento (hoje, ontem, amanhã).'],
    A:['un adjectif dit comment est le nom ; il s’accorde avec lui.', 'an adjective tells what the noun is like; it agrees with it.', 'un adjetivo dice cómo es el sustantivo; concuerda con él.', 'ein Adjektiv sagt, wie das Nomen ist; es passt sich ihm an.', 'un aggettivo dice com’è il nome; si accorda con esso.', 'um adjetivo diz como é o nome; concorda com ele.'],
    D:['un déterminant est le petit mot placé devant le nom (le, la, les, un, une, des, mon, ces…).', 'a determiner is the little word in front of the noun (« le », « la », « les », « un », « mon », « ces »…).', 'un determinante es la palabrita delante del sustantivo (« le », « la », « les », « un », « mon », « ces »…).', 'ein Begleiter ist das kleine Wort vor dem Nomen (« le », « la », « les », « un », « mon », « ces »…).', 'un determinante è la parolina davanti al nome (« le », « la », « les », « un », « mon », « ces »…).', 'um determinante é a palavrinha antes do nome (« le », « la », « les », « un », « mon », « ces »…).'],
    P:['un pronom remplace un nom : je, tu, il, elle, nous, vous, ils, elles.', 'a pronoun stands for a noun: « je », « tu », « il », « elle », « nous », « vous », « ils », « elles ».', 'un pronombre sustituye a un sustantivo: « je », « tu », « il », « elle », « nous », « vous », « ils », « elles ».', 'ein Pronomen ersetzt ein Nomen: « je », « tu », « il », « elle », « nous », « vous », « ils », « elles ».', 'un pronome sostituisce un nome: « je », « tu », « il », « elle », « nous », « vous », « ils », « elles ».', 'um pronome substitui um nome: « je », « tu », « il », « elle », « nous », « vous », « ils », « elles ».'] };
  const NQ = ['Dans « {p} », quelle est la nature du mot « {w} » ?', 'In « {p} », what kind of word is « {w} »?', 'En « {p} », ¿qué clase de palabra es « {w} »?', 'In « {p} »: Welche Wortart ist « {w} »?', 'In « {p} », che tipo di parola è « {w} »?', 'Em « {p} », que classe de palavra é « {w} »?'];
  function genNature(r, niveau, lang){
    const l = L3(lang), k = ix(l), p = phrase(r), mots = [[p.f, 'V'], [p.v[3], 'N'], [p.v[2], 'D']];
    if(p.s[4]){ mots.push([p.s[4], 'N'], [p.det, 'D']); if(p.s[3] !== 'deux') mots.push([p.s[3], 'A']); }
    else if(!PROPRE.has(p.s[0])) mots.push([p.sujetTxt, 'P']);
    if(p.v[4]) mots.push([p.v[4], 'A']);
    const [ww, c] = pick(r, mots), cats = ['N', 'V', 'A', 'D'].concat(c === 'P' || niveau === 'CE2' ? ['P'] : []);
    const faux = melange(r, cats.filter(x => x !== c)).map(x => [T(l, NAT[x]), rem(TN[k], { x:T(l, NAT[x]), d:T(l, ND[x]) })]);
    return Qg(l, rem(NQ[k], { p:p.txt, w:ww }), T(l, NAT[c]), faux, rem(TR[k], { x:T(l, NAT[c]), d:T(l, ND[c]) }));
  }

  // ═════════ 5. Les homophones ═════════
  // Chaque famille : des modèles « {_} » à compléter, construits avec des listes. [phrase, bonne réponse]
  const P_SING = ['Léa', 'Mon frère', 'Le voisin', 'Ma tante', 'Papi', 'Notre maîtresse', 'Le facteur', 'Ma copine'];
  const P_PLUR = ['Les enfants', 'Mes cousins', 'Les élèves', 'Tes amis', 'Les jumeaux', 'Nos voisins', 'Mes parents', 'Les pompiers'];
  const OBJ = ['un vélo rouge', 'un chat roux', 'une jolie robe', 'un gros cartable', 'une idée géniale', 'un nouveau jeu', 'une cabane', 'un chapeau vert'];
  const LIEU = ['la piscine', 'la plage', 'la boulangerie', 'la bibliothèque', 'la ferme', 'la montagne'];
  const JEU = ['la marelle', 'cache-cache', 'la balle', 'chat perché', 'la corde à sauter'];
  const ADJ = [['content', 'contente'], ['fatigué', 'fatiguée'], ['gentil', 'gentille'], ['prêt', 'prête'], ['malade', 'malade'], ['grand', 'grande']];
  const FEM = new Set(['Léa', 'Ma tante', 'Notre maîtresse', 'Ma copine']);
  const N2 = [['Le chat', 'le chien'], ['Léa', 'Tom'], ['Papa', 'maman'], ['La vache', 'le cochon'], ['Mon oncle', 'ma tante']];
  const AFF = [['cartable'], ['vélo'], ['ballon'], ['manteau'], ['chien'], ['doudou'], ['dessin'], ['pull'], ['puzzle']];
  const PLX = [['crayons'], ['jouets'], ['livres'], ['gants'], ['dessins'], ['cahiers'], ['feutres'], ['ballons'], ['habits'], ['bonbons']];
  const BOISSON = [['du jus', 'de l’eau'], ['une pomme', 'une poire'], ['le bleu', 'le rouge'], ['du lait', 'du chocolat'], ['un chat', 'un chien'], ['la balle', 'le ballon'], ['des frites', 'des pâtes'], ['le vélo', 'la trottinette'], ['un livre', 'un jeu'], ['la plage', 'la piscine']];
  const OU_Q = ['tu as mis mon livre', 'vous habitez', 'tu vas en vacances', 'le chat se cache', 'elle range ses billes', 'il a garé son vélo', 'nous allons ce soir', 'mamie a caché les œufs', 'tu as trouvé ce coquillage', 'les oiseaux font leur nid'];
  const HF = {
    a:{ o:['a', 'à'], gen:r => { const x = r();
      if(x < .4){ const s = pick(r, P_SING); return [s + ' {_} ' + pick(r, OBJ) + '.', 'a']; }
      if(x < .7) return [pick(r, P_SING) + ' va {_} ' + pick(r, LIEU) + '.', 'à'];
      if(x < .85) return [pick(r, P_PLUR) + ' jouent {_} ' + pick(r, JEU) + '.', 'à'];
      return [pick(r, ['Il', 'Elle', 'On']) + ' {_} ' + pick(r, ['faim', 'froid', 'soif', 'sommeil']) + '.', 'a']; } },
    et:{ o:['et', 'est'], gen:r => { const x = r();
      if(x < .45){ const s = pick(r, P_SING), a = pick(r, ADJ); return [s + ' {_} ' + (FEM.has(s) ? a[1] : a[0]) + '.', 'est']; }
      if(x < .8){ const n = pick(r, N2); return [n[0] + ' {_} ' + n[1] + ' ' + pick(r, ['dorment', 'jouent', 'mangent', 'courent']) + '.', 'et']; }
      return [pick(r, P_SING) + ' {_} ' + pick(r, ['à la maison', 'dans le jardin', 'en classe', 'au marché']) + '.', 'est']; } },
    son:{ o:['son', 'sont'], gen:r => { const x = r();
      if(x < .5){ const a = pick(r, AFF); return [pick(r, P_SING) + ' ' + pick(r, ['range', 'cherche', 'prête', 'lave', 'montre']) + ' {_} ' + a[0] + '.', 'son']; }
      const s = pick(r, P_PLUR), a = pick(r, ADJ); return [s + ' {_} ' + (a[0] === 'malade' ? 'malades' : a[0] + (a[0].endsWith('s') ? '' : 's')) + '.', 'sont']; } },
    on:{ o:['on', 'ont'], gen:r => { const x = r();
      if(x < .5) return [pick(r, ['Ce soir, ', 'Demain, ', 'Après l’école, ', 'Ce matin, ', 'Dimanche, ', 'Ensuite, ']) + '{_} ' + pick(r, ['va au cinéma', 'mange des crêpes', 'joue dehors', 'fait un gâteau', 'regarde un film', 'part en promenade', 'fait de la musique']) + '.', 'on'];
      return [pick(r, P_PLUR) + ' {_} ' + pick(r, ['faim', 'un chien', 'une cabane', 'froid', 'des billes', 'soif', 'un nouveau jeu', 'une bonne idée', 'peur du noir']) + '.', 'ont']; } },
    ou:{ o:['ou', 'où'], gen:r => { const x = r();
      if(x < .5){ const b = pick(r, BOISSON); return ['Tu veux ' + b[0] + ' {_} ' + b[1] + ' ?', 'ou']; }
      if(x < .8) return [pick(r, ['Je ne sais pas ', 'Dis-moi ', 'Je me demande ']) + '{_} ' + pick(r, OU_Q) + '.', 'où'];
      return ['Voici ' + pick(r, ['la maison', 'le parc', 'l’école', 'la plage', 'la rue']) + ' {_} ' + pick(r, ['j’habite', 'je joue', 'nous allons', 'tu cours', 'il se promène']) + '.', 'où']; } },
    ces:{ o:['ces', 'ses', 'c’est'], gen:r => { const x = r();
      if(x < .35){ const p = pick(r, PLX); return ['Regarde {_} beaux ' + p[0] + ' !', 'ces']; }
      if(x < .7){ const p = pick(r, PLX); return [pick(r, P_SING) + ' ' + pick(r, ['range', 'cherche', 'prête', 'montre']) + ' {_} ' + p[0] + '.', 'ses']; }
      return ['{_} ' + pick(r, ['mon ami', 'ma voisine', 'mon livre préféré', 'le jour du marché', 'la récréation', 'mon tour', 'une belle journée', 'trop drôle', 'l’heure du goûter', 'ton anniversaire']) + '.', 'c’est']; } }
  };
  const AST = {
    fr:{ a:'on peut dire « avait » à la place.', 'à':'on ne peut pas dire « avait » à la place.', et:'on peut dire « et puis » à la place.', est:'on peut dire « était » à la place.',
      son:'on peut dire « mon » à la place.', sont:'on peut dire « étaient » à la place.', on:'on peut dire « il » à la place.', ont:'on peut dire « avaient » à la place.',
      ou:'on peut dire « ou bien » à la place.', 'où':'il indique un lieu.', ces:'il montre : au singulier, on dirait « ce » ou « cette ».', ses:'il dit à qui c’est : au singulier, on dirait « son » ou « sa ».', 'c’est':'on peut dire « cela est » à la place.' },
    en:{ a:'you can say « avait » instead.', 'à':'you cannot say « avait » instead.', et:'you can say « et puis » instead.', est:'you can say « était » instead.',
      son:'you can say « mon » instead.', sont:'you can say « étaient » instead.', on:'you can say « il » instead.', ont:'you can say « avaient » instead.',
      ou:'you can say « ou bien » instead.', 'où':'it shows a place.', ces:'it points: in the singular you would say « ce » or « cette ».', ses:'it shows whose: in the singular you would say « son » or « sa ».', 'c’est':'you can say « cela est » instead.' },
    es:{ a:'se puede decir « avait » en su lugar.', 'à':'no se puede decir « avait » en su lugar.', et:'se puede decir « et puis » en su lugar.', est:'se puede decir « était » en su lugar.',
      son:'se puede decir « mon » en su lugar.', sont:'se puede decir « étaient » en su lugar.', on:'se puede decir « il » en su lugar.', ont:'se puede decir « avaient » en su lugar.',
      ou:'se puede decir « ou bien » en su lugar.', 'où':'indica un lugar.', ces:'señala: en singular se diría « ce » o « cette ».', ses:'indica de quién es: en singular se diría « son » o « sa ».', 'c’est':'se puede decir « cela est » en su lugar.' },
    de:{ a:'man kann stattdessen « avait » sagen.', 'à':'man kann nicht « avait » sagen.', et:'man kann stattdessen « et puis » sagen.', est:'man kann stattdessen « était » sagen.',
      son:'man kann stattdessen « mon » sagen.', sont:'man kann stattdessen « étaient » sagen.', on:'man kann stattdessen « il » sagen.', ont:'man kann stattdessen « avaient » sagen.',
      ou:'man kann stattdessen « ou bien » sagen.', 'où':'es zeigt einen Ort an.', ces:'es zeigt auf etwas: im Singular würde man « ce » oder « cette » sagen.', ses:'es sagt, wem etwas gehört: im Singular « son » oder « sa ».', 'c’est':'man kann stattdessen « cela est » sagen.' },
    it:{ a:'si può dire « avait » al suo posto.', 'à':'non si può dire « avait » al suo posto.', et:'si può dire « et puis » al suo posto.', est:'si può dire « était » al suo posto.',
      son:'si può dire « mon » al suo posto.', sont:'si può dire « étaient » al suo posto.', on:'si può dire « il » al suo posto.', ont:'si può dire « avaient » al suo posto.',
      ou:'si può dire « ou bien » al suo posto.', 'où':'indica un luogo.', ces:'indica qualcosa: al singolare si direbbe « ce » o « cette ».', ses:'dice di chi è: al singolare si direbbe « son » o « sa ».', 'c’est':'si può dire « cela est » al suo posto.' },
    pt:{ a:'pode dizer-se « avait » em vez disso.', 'à':'não se pode dizer « avait » em vez disso.', et:'pode dizer-se « et puis » em vez disso.', est:'pode dizer-se « était » em vez disso.',
      son:'pode dizer-se « mon » em vez disso.', sont:'pode dizer-se « étaient » em vez disso.', on:'pode dizer-se « il » em vez disso.', ont:'pode dizer-se « avaient » em vez disso.',
      ou:'pode dizer-se « ou bien » em vez disso.', 'où':'indica um lugar.', ces:'aponta: no singular dir-se-ia « ce » ou « cette ».', ses:'diz de quem é: no singular dir-se-ia « son » ou « sa ».', 'c’est':'pode dizer-se « cela est » em vez disso.' } };
  const HQ = ['Complète avec le bon mot : « {p} »', 'Fill in the right word: « {p} »', 'Completa con la palabra correcta: « {p} »', 'Setze das richtige Wort ein: « {p} »', 'Completa con la parola giusta: « {p} »', 'Completa com a palavra certa: « {p} »'];
  const HV = ['Ici, l’astuce mène à {b} : {a} 🔁', 'Here the trick leads to {b}: {a} 🔁', 'Aquí el truco lleva a {b}: {a} 🔁', 'Hier führt der Trick zu {b}: {a} 🔁', 'Stavolta il trucco porta a {b}: {a} 🔁', 'Aqui o truque leva a {b}: {a} 🔁'];
  const HR = ['Astuce : on écrit {b} car {a}', 'Trick: write {b} because {a}', 'Truco: se escribe {b} porque {a}', 'Trick: Man schreibt {b}, denn {a}', 'Trucco: si scrive {b} perché {a}', 'Truque: escreve-se {b} porque {a}'];
  function genHomo(r, niveau, lang, o){
    const l = L3(lang), k = ix(l), fam = HF[o && o.fam ? o.fam : pick(r, Object.keys(HF))];
    let [p, rep] = fam.gen(r); const debut = p.startsWith('{_}');
    const affiche = p.replace('{_}', '…'), forme = x => debut ? maj(x) : x, bon = G(forme(rep));
    const faux = fam.o.filter(x => x !== rep).map(x => [G(forme(x)), rem(HV[k], { b:bon, a:AST[l][rep] })]);
    return Qg(l, rem(HQ[k], { p:affiche }), bon, faux, rem(HR[k], { b:bon, a:AST[l][rep] }));
  }

  window.AMI_GEN_CE = { sujet:genSujet, verbe:genVerbe, types:genTypes, nature:genNature, homo:genHomo, _phrase:phrase };
})();
