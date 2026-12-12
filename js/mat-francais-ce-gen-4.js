// Ami des mots — v14.03 : FRANÇAIS DE CE — lecture et orthographe à l’infini (suite de js/mat-francais-ce-gen.js, -2 et -3).
// Comprendre un petit texte (qui ? où ? quand ? avec qui ? pourquoi ?), la ponctuation et les majuscules, c ou ç, g ou ge, s ou ss.
// Les textes sont inventés à la demande avec des personnages, des lieux et des moments du quotidien ; consignes, vannes et
// explications en français, en anglais et en espagnol (le texte à lire reste en français).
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

  // ═════════ 1. Comprendre un petit texte ═════════
  const PERS = [['Léa', 'f'], ['Tom', 'm'], ['Inès', 'f'], ['Hugo', 'm'], ['Jade', 'f'], ['Nathan', 'm'], ['Lina', 'f'], ['Sacha', 'm']];
  const COMP = ['son grand-père', 'sa cousine', 'son chien', 'sa maman', 'son meilleur ami', 'sa tante', 'son petit frère', 'sa voisine'];
  const QUAND = ['Mercredi matin', 'Samedi après-midi', 'Dimanche', 'Pendant les vacances', 'Ce soir', 'Le jour de son anniversaire'];
  // [lieu, activité, raison]
  const SCENES = [['au parc', 'joue au ballon', 'il fait beau'], ['à la piscine', 'apprend à nager', 'il fait très chaud'], ['à la bibliothèque', 'choisit trois livres', 'il pleut dehors'],
    ['au marché', 'achète des fraises', '{il} veut faire une tarte'], ['à la ferme', 'donne à manger aux poules', 'les animaux ont faim'], ['à la plage', 'construit un château de sable', 'la mer est calme'],
    ['dans la forêt', 'ramasse des champignons', 'c’est l’automne'], ['au musée', 'regarde des squelettes de dinosaures', '{il} adore les dinosaures'], ['à la patinoire', 'fait du patin à glace', 'c’est l’hiver']];
  const LX = {
    q:['Lis le texte : « {t} » {q}', 'Read the text: « {t} » {q}', 'Lee el texto: « {t} » {q}', 'Lies den Text: « {t} » {q}', 'Leggi il testo: « {t} » {q}', 'Lê o texto: « {t} » {q}'],
    qui:['Qui va {lieu} ?', 'Who goes « {lieu} »?', '¿Quién va « {lieu} »?', 'Wer geht « {lieu} »?', 'Chi va « {lieu} »?', 'Quem vai « {lieu} »?'],
    ou:['Où va {p} ?', 'Where does {p} go?', '¿Adónde va {p}?', 'Wohin geht {p}?', 'Dove va {p}?', 'Aonde vai {p}?'],
    quand:['Quand {p} y va-t-{il} ?', 'When does {p} go there?', '¿Cuándo va {p}?', 'Wann geht {p} dorthin?', 'Quando ci va {p}?', 'Quando vai {p}?'],
    avec:['Avec qui {p} y va-t-{il} ?', 'Who does {p} go with?', '¿Con quién va {p}?', 'Mit wem geht {p} dorthin?', 'Con chi ci va {p}?', 'Com quem vai {p}?'],
    pq:['Pourquoi est-ce que {p} {act} ?', 'Why does {p} do this: « {act} »?', '¿Por qué {p} hace esto: « {act} »?', 'Warum tut {p} das: « {act} »?', 'Perché {p} fa questo: « {act} »?', 'Porque é que {p} faz isto: « {act} »?'],
    v:['Relis bien : ce n’est pas ce que dit le texte. La réponse est écrite dans la phrase « {ph} ». 🔍', 'Read again: that is not what the text says. The answer is in the sentence « {ph} ». 🔍', 'Vuelve a leer: no es lo que dice el texto. La respuesta está en la frase « {ph} ». 🔍', 'Lies noch einmal: Das steht nicht im Text. Antwort steht im Satz « {ph} ». 🔍', 'Rileggi bene: non è ciò che dice il testo. La risposta è nella frase « {ph} ». 🔍', 'Lê outra vez: não é o que o texto diz. A resposta está na frase « {ph} ». 🔍'],
    r:['La réponse se trouve dans le texte : « {ph} ». Pour répondre, on cherche le mot qui répond à la question ({mot}).', 'The answer is in the text: « {ph} ». To answer, look for the word that answers the question ({mot}).', 'La respuesta está en el texto: « {ph} ». Para responder, se busca la palabra que responde a la pregunta ({mot}).', 'Antwort steht im Text: « {ph} ». Such das Wort, das zur Frage passt ({mot}).', 'La risposta è nel testo: « {ph} ». Per rispondere, si cerca la parola che risponde alla domanda ({mot}).', 'A resposta está no texto: « {ph} ». Para responder, procura-se a palavra que responde à pergunta ({mot}).'],
    mots:{ qui:['qui ?', 'who?', '¿quién?', 'wer?', 'chi?', 'quem?'], ou:['où ?', 'where?', '¿dónde?', 'wo?', 'dove?', 'onde?'], quand:['quand ?', 'when?', '¿cuándo?', 'wann?', 'quando?', 'quando?'], avec:['avec qui ?', 'with whom?', '¿con quién?', 'mit wem?', 'con chi?', 'com quem?'], pq:['pourquoi ? → « car », « parce que »', 'why? → « car », « parce que »', '¿por qué? → « car », « parce que »', 'warum? → « car », « parce que »', 'perché? → « car », « parce que »', 'porquê? → « car », « parce que »'] }
  };
  function genComprehension(r, niveau, lang){
    const l = L3(lang), k = ix(l), [p, g] = pick(r, PERS), il = g === 'f' ? 'elle' : 'il', Il = g === 'f' ? 'Elle' : 'Il', c = pick(r, COMP), qd = pick(r, QUAND), sc0 = pick(r, SCENES), sc = sc0.map(x => x.replace('{il}', g === 'f' ? 'elle' : 'il'));
    const ph1 = qd + ', ' + p + ' va ' + sc[0] + ' avec ' + c + '.', ph2 = Il + ' ' + sc[1] + ' car ' + sc[2] + '.', texte = ph1 + ' ' + ph2;
    const type = pick(r, niveau === 'CE1' ? ['qui', 'ou', 'quand', 'avec'] : ['qui', 'ou', 'quand', 'avec', 'pq']);
    const autre = (liste, bon) => melange(r, liste.filter(x => x !== bon)).slice(0, 3);
    let q, bon, faux, ph = ph1;
    if(type === 'qui'){ q = rem(LX.qui[k], { lieu:sc[0] }); bon = p; faux = [c.replace(/^(son|sa) /, 'le ').replace(/^le (cousine|maman|tante|voisine)/, 'la $1')].concat(autre(PERS.map(x => x[0]), p).slice(0, 2)); }
    else if(type === 'ou'){ q = rem(LX.ou[k], { p }); bon = sc[0]; faux = autre(SCENES.map(x => x[0]), sc[0]); }
    else if(type === 'quand'){ q = rem(LX.quand[k], { p, il }); bon = qd; faux = autre(QUAND, qd); }
    else if(type === 'avec'){ q = rem(LX.avec[k], { p, il }); bon = 'avec ' + c; faux = autre(COMP, c).map(x => 'avec ' + x); }
    else { q = rem(LX.pq[k], { p, act:sc[1] }); bon = 'car ' + sc[2]; faux = autre(SCENES.map(x => x[2].replace('{il}', il)), sc[2]).map(x => 'car ' + x); ph = ph2; }
    return Qg(l, rem(LX.q[k], { t:texte, q }), bon, faux.map(x => [x, rem(LX.v[k], { ph })]), rem(LX.r[k], { ph, mot:LX.mots[type][k] }));
  }

  // ═════════ 2. Ponctuation et majuscules ═════════
  const PH = [['le chat dort sur le canapé', '.'], ['est-ce que tu viens jouer', '?'], ['quelle belle journée', '!'], ['où as-tu mis ton cartable', '?'], ['nous partons à la mer demain', '.'],
    ['comme ce gâteau est bon', '!'], ['as-tu fini tes devoirs', '?'], ['la maîtresse lit une histoire', '.'], ['attention, la route est glissante', '!'], ['qui a mangé les biscuits', '?'], ['mon frère a perdu sa dent', '.'], ['quel beau dessin', '!']];
  // [nom propre sans majuscule, avec majuscule, verbe qui lui convient]
  const NOMSP = [['paul', 'Paul', 'nous avons invité '], ['léa', 'Léa', 'ma sœur a rencontré '], ['inès', 'Inès', 'je vais voir '], ['marseille', 'Marseille', 'nous avons visité '], ['paris', 'Paris', 'je vais visiter '], ['lyon', 'Lyon', 'nous partons à '], ['la seine', 'la Seine', 'nous avons longé '], ['les alpes', 'les Alpes', 'nous avons escaladé '], ['la loire', 'la Loire', 'nous avons traversé ']];
  const PX = {
    q:['Quel signe faut-il à la fin de cette phrase ? « {p} … »', 'Which mark goes at the end of this sentence? « {p} … »', '¿Qué signo va al final de esta frase? « {p} … »', 'Welches Zeichen gehört ans Ende dieses Satzes? « {p} … »', 'Quale segno va alla fine di questa frase? « {p} … »', 'Que sinal vai no fim desta frase? « {p} … »'],
    noms:{ '.':['le point', 'a full stop', 'el punto', 'der Punkt', 'il punto', 'o ponto final'], '?':['le point d’interrogation', 'a question mark', 'el signo de interrogación', 'das Fragezeichen', 'il punto interrogativo', 'o ponto de interrogação'], '!':['le point d’exclamation', 'an exclamation mark', 'el signo de exclamación', 'das Ausrufezeichen', 'il punto esclamativo', 'o ponto de exclamação'] },
    rs:{ '.':['La phrase donne une information : elle se termine par un point.', 'The sentence gives information: it ends with a full stop.', 'La frase da una información: termina con un punto.', 'Der Satz gibt eine Information: Er endet mit einem Punkt.', 'La frase dà un’informazione: finisce con un punto.', 'A frase dá uma informação: termina com um ponto final.'],
      '?':['La phrase pose une question : elle se termine par un point d’interrogation.', 'The sentence asks a question: it ends with a question mark.', 'La frase hace una pregunta: termina con un signo de interrogación.', 'Der Satz stellt eine Frage: Er endet mit einem Fragezeichen.', 'La frase fa una domanda: finisce con un punto interrogativo.', 'A frase faz uma pergunta: termina com um ponto de interrogação.'],
      '!':['La phrase exprime une émotion (surprise, joie, peur) : elle se termine par un point d’exclamation.', 'The sentence shows a feeling (surprise, joy, fear): it ends with an exclamation mark.', 'La frase expresa una emoción (sorpresa, alegría, miedo): termina con un signo de exclamación.', 'Der Satz drückt ein Gefühl aus (Überraschung, Freude, Angst): Er endet mit einem Ausrufezeichen.', 'La frase esprime un’emozione (sorpresa, gioia, paura): finisce con un punto esclamativo.', 'A frase exprime uma emoção (surpresa, alegria, medo): termina com um ponto de exclamação.'] },
    v:['Pas ce signe-là : {r} ✏️', 'Not that mark: {r} ✏️', 'Ese signo no: {r} ✏️', 'Nicht dieses Zeichen: {r} ✏️', 'Non questo segno: {r} ✏️', 'Esse sinal não: {r} ✏️'],
    qm:['Quelle phrase est bien écrite ?', 'Which sentence is written correctly?', '¿Qué frase está bien escrita?', 'Welcher Satz ist richtig geschrieben?', 'Quale frase è scritta bene?', 'Que frase está bem escrita?'],
    vm:['Il manque une majuscule : au début de la phrase et aux noms propres (prénoms, villes, fleuves, montagnes). 🔠', 'A capital letter is missing: at the start of the sentence and on proper nouns (names, towns, rivers, mountains). 🔠', 'Falta una mayúscula: al principio de la frase y en los nombres propios (nombres, ciudades, ríos, montañas). 🔠', 'Ein Großbuchstabe fehlt: am Satzanfang und bei Eigennamen (Vornamen, Städte, Flüsse, Berge). 🔠', 'Manca una maiuscola: all’inizio della frase e nei nomi propri (nomi di persona, città, fiumi, montagne). 🔠', 'Falta uma maiúscula: no início da frase e nos nomes próprios (nomes, cidades, rios, montanhas). 🔠'],
    vp:['Il manque le point à la fin de la phrase. ✏️', 'The full stop at the end of the sentence is missing. ✏️', 'Falta el punto al final de la frase. ✏️', 'Der Punkt am Satzende fehlt. ✏️', 'Manca il punto alla fine della frase. ✏️', 'Falta o ponto final no fim da frase. ✏️'],
    rm:['Une phrase commence par une majuscule et se termine par un point. Les noms propres prennent toujours une majuscule.', 'A sentence starts with a capital letter and ends with a full stop. Proper nouns always take a capital letter.', 'Una frase empieza con mayúscula y termina con un punto. Los nombres propios siempre llevan mayúscula.', 'Ein Satz beginnt mit einem Großbuchstaben und endet mit einem Punkt. Eigennamen schreibt man immer groß.', 'Una frase comincia con la maiuscola e finisce con un punto. I nomi propri hanno sempre la maiuscola.', 'Uma frase começa com maiúscula e termina com um ponto. Os nomes próprios levam sempre maiúscula.']
  };
  const maj = s => s.charAt(0).toUpperCase() + s.slice(1);
  function genPonctuation(r, niveau, lang){
    const l = L3(lang), k = ix(l);
    if(r() < .55){ const [p, s] = pick(r, PH), bon = PX.noms[s][k];
      return Qg(l, rem(PX.q[k], { p:maj(p) }), bon, ['.', '?', '!'].filter(x => x !== s).map(x => [PX.noms[x][k], rem(PX.v[k], { r:PX.rs[s][k] })]), PX.rs[s][k]); }
    const [np, NP, verbe] = pick(r, NOMSP), deb = /vais|partons/.test(verbe) ? pick(r, ['demain, ', 'cet été, ', '']) : pick(r, ['hier, ', 'l’an dernier, ', '']);
    const juste = maj(deb + verbe + NP + '.'), sansMajDebut = deb + verbe + NP + '.', sansMajNom = maj(deb + verbe + np + '.'), sansPoint = maj(deb + verbe + NP);
    return Qg(l, PX.qm[k], juste, [[sansMajDebut, PX.vm[k]], [sansMajNom, PX.vm[k]], [sansPoint, PX.vp[k]]], PX.rm[k]);
  }

  // ═════════ 3. c ou ç, g ou ge, s ou ss ═════════
  // [mot avec un trou « … », bonne lettre, mauvaise(s), famille]
  const CC = [['un gar…on', 'ç', 'c'], ['une le…on', 'ç', 'c'], ['un ma…on', 'ç', 'c'], ['un gla…on', 'ç', 'c'], ['nous avan…ons', 'ç', 'c'], ['il re…oit', 'ç', 'c'], ['un re…u', 'ç', 'c'], ['une fa…ade', 'ç', 'c'],
    ['une …erise', 'c', 'ç'], ['un …itron', 'c', 'ç'], ['une pi…ine', 'sc', 'c'], ['la gla…e', 'c', 'ç'], ['un …ercle', 'c', 'ç'], ['une …uillère', 'c', 'ç']];
  const GG = [['un pi…on', 'ge', 'g'], ['nous man…ons', 'ge', 'g'], ['une oran…ade', 'ge', 'g'], ['un plon…on', 'ge', 'g'], ['nous ran…ons', 'ge', 'g'], ['il na…ait', 'ge', 'g'],
    ['un …âteau', 'g', 'ge'], ['une …omme', 'g', 'ge'], ['un …araje', null, null], ['une …uitare', 'g', 'ge'], ['une ba…ue', 'g', 'ge']].filter(x => x[1]);
  const SS = [['une ro…e', 's', 'ss'], ['une mai…on', 's', 'ss'], ['un cou…in', 's', 'ss'], ['une cha…e (pour s’asseoir)', 'is', 'iss'], ['une ta…e', 'ss', 's'], ['un poi…on (qui nage)', 'ss', 's'], ['une tro…e', 'ss', 's'],
    ['une cai…e', 'ss', 's'], ['un ca…ique', null, null], ['la cla…e', 'ss', 's'], ['un oi…eau', 's', 'ss'], ['une vali…e', 's', 'ss'], ['un ba…in', 'ss', 's'], ['un vi…age', 's', 'ss']].filter(x => x[1] && !/cha…e/.test(x[0]));
  const OX = {
    q:['Complète le mot : {m}', 'Complete the word: {m}', 'Completa la palabra: {m}', 'Vervollständige das Wort: {m}', 'Completa la parola: {m}', 'Completa a palavra: {m}'],
    c:{ 'ç':['Devant a, o, u, pour entendre [s], on met une cédille : ç (garçon, leçon, glaçon).', 'Before a, o, u, to hear [s], add a cedilla: ç (garçon, leçon, glaçon).', 'Delante de a, o, u, para oír [s], se pone cedilla: ç (garçon, leçon, glaçon).', 'Vor a, o, u setzt man für den Laut [s] eine Cedille: ç (garçon, leçon, glaçon).', 'Davanti a a, o, u, per sentire [s], si mette la cediglia: ç (garçon, leçon, glaçon).', 'Antes de a, o, u, para ouvir [s], põe-se uma cedilha: ç (garçon, leçon, glaçon).'],
      'c':['Devant e, i, y, la lettre c fait déjà [s] : pas besoin de cédille (cerise, citron, glace). Devant a, o, u, c fait [k] (cuillère).', 'Before e, i, y, the letter c already sounds [s]: no cedilla needed (cerise, citron, glace). Before a, o, u, c sounds [k] (cuillère).', 'Delante de e, i, y, la letra c ya suena [s]: no hace falta cedilla (cerise, citron, glace). Delante de a, o, u, c suena [k] (cuillère).', 'Vor e, i, y klingt c schon wie [s]: keine Cedille nötig (cerise, citron, glace). Vor a, o, u klingt c wie [k] (cuillère).', 'Davanti a e, i, y, la c suona già [s]: niente cediglia (cerise, citron, glace). Davanti a a, o, u, la c suona [k] (cuillère).', 'Antes de e, i, y, o c já soa [s]: não precisa de cedilha (cerise, citron, glace). Antes de a, o, u, o c soa [k] (cuillère).'],
      'sc':['Certains mots s’écrivent avec « sc » : piscine, science. Il faut les apprendre.', 'Some words are spelt with « sc »: piscine, science. They have to be learnt.', 'Algunas palabras se escriben con « sc »: piscine, science. Hay que aprenderlas.', 'Manche Wörter schreibt man mit « sc »: piscine, science. Man muss sie lernen.', 'Alcune parole si scrivono con « sc »: piscine, science. Bisogna impararle.', 'Algumas palavras escrevem-se com « sc »: piscine, science. É preciso aprendê-las.'] },
    g:{ 'ge':['Devant a, o, u, pour entendre [j], on ajoute un e après le g : pigeon, nous mangeons, orangeade.', 'Before a, o, u, to hear the soft [j] sound, add an e after the g: pigeon, nous mangeons, orangeade.', 'Delante de a, o, u, para oír el sonido [j] francés, se añade una e después de la g: pigeon, nous mangeons, orangeade.', 'Vor a, o, u schreibt man für den weichen Laut [j] ein e nach g: pigeon, nous mangeons, orangeade.', 'Davanti a a, o, u, per il suono dolce [j] francese si aggiunge una e dopo la g: pigeon, nous mangeons, orangeade.', 'Antes de a, o, u, para o som [j] francês junta-se um e depois do g: pigeon, nous mangeons, orangeade.'],
      'g':['Devant a, o, u, la lettre g fait [g] comme dans gâteau, gomme ; devant ue, guitare, bague.', 'Before a, o, u, the letter g sounds hard as in gâteau, gomme; and before ue: guitare, bague.', 'Delante de a, o, u, la letra g suena fuerte como en gâteau, gomme; y delante de ue: guitare, bague.', 'Vor a, o, u klingt g hart wie in gâteau, gomme; ebenso vor ue: guitare, bague.', 'Davanti a a, o, u, la g è dura come in gâteau, gomme; e davanti a ue: guitare, bague.', 'Antes de a, o, u, o g soa forte como em gâteau, gomme; e antes de ue: guitare, bague.'] },
    s:{ 's':['Entre deux voyelles, un seul s fait le son [z] : rose, maison, cousin, oiseau.', 'Between two vowels, a single s sounds [z]: rose, maison, cousin, oiseau.', 'Entre dos vocales, una sola s suena [z]: rose, maison, cousin, oiseau.', 'Zwischen zwei Vokalen klingt ein einzelnes s wie [z]: rose, maison, cousin, oiseau.', 'Tra due vocali, una s sola suona [z]: rose, maison, cousin, oiseau.', 'Entre duas vogais, um só s soa [z]: rose, maison, cousin, oiseau.'],
      'ss':['Entre deux voyelles, pour entendre [s], on double le s : tasse, poisson, trousse, classe.', 'Between two vowels, to hear [s], double the s: tasse, poisson, trousse, classe.', 'Entre dos vocales, para oír [s], se duplica la s: tasse, poisson, trousse, classe.', 'Zwischen zwei Vokalen verdoppelt man s für den Laut [s]: tasse, poisson, trousse, classe.', 'Tra due vocali, per sentire [s], si raddoppia la s: tasse, poisson, trousse, classe.', 'Entre duas vogais, para ouvir [s], duplica-se o s: tasse, poisson, trousse, classe.'] },
    v:['Avec {x}, le mot ne se lit pas comme il faut. {r} 🔤', 'With {x}, the word does not sound right. {r} 🔤', 'Con {x}, la palabra no se lee bien. {r} 🔤', 'Mit {x} klingt das Wort nicht richtig. {r} 🔤', 'Con {x} la parola non si legge bene. {r} 🔤', 'Com {x} a palavra não se lê bem. {r} 🔤']
  };
  function genLettres(r, niveau, lang, o){
    const l = L3(lang), k = ix(l), fam = o && o.fam ? o.fam : pick(r, ['c', 'g', 's']), liste = { c:CC, g:GG, s:SS }[fam], [m, b, f] = pick(r, liste), R = OX[fam][b][k];
    const faux = [[G(f), rem(OX.v[k], { x:G(f), r:R })]];
    const f2 = fam === 'c' ? (b === 'c' ? 'ss' : 's') : fam === 'g' ? (b === 'ge' ? 'j' : 'gu') : (b === 's' ? 'z' : 'c');
    if(f2 !== b) faux.push([G(f2), rem(OX.v[k], { x:G(f2), r:R })]);
    return Qg(l, rem(OX.q[k], { m:G(m) }), G(b), faux, R);
  }

  Object.assign(GC, { comprehension:genComprehension, ponctuation:genPonctuation, lettres:genLettres });
})();
