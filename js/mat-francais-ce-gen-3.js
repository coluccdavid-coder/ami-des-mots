// Ami des mots — v13.99 : CONJUGAISON ET ACCORDS PROPRES AU CE1 ET AU CE2 (suite de js/mat-francais-ce-gen.js et -2.js).
// Conjugaison : présent, futur, imparfait, passé composé des verbes en -er, des verbes comme « finir » et des verbes les plus fréquents
// (être, avoir, aller, faire, dire, venir, pouvoir, vouloir, voir, prendre), avec des phrases du quotidien.
// Accords : sujet-verbe, adjectif (genre et nombre), pluriel des noms (-s, -x, -aux, invariables), féminin des noms.
// Chaque piège est une erreur fréquente (mauvaise terminaison, autre temps, infinitif) avec sa vanne ; en français, en anglais et en espagnol.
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

  // ═════════ 1. LES CONJUGAISONS ═════════
  const PRON = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
  // Verbes irréguliers : présent, radical du futur, radical de l’imparfait, participe passé, auxiliaire, erreurs fréquentes (personne → forme fautive)
  const IRR = {
    'être':{ pres:'suis es est sommes êtes sont', fut:'ser', imp:'ét', pp:'été', aux:'avoir', err:{ 3:'êtons', 5:'sontent' }, futErr:'êtrerai' },
    'avoir':{ pres:'ai as a avons avez ont', fut:'aur', imp:'av', pp:'eu', aux:'avoir', err:{ 5:'avent' }, futErr:'avoirai' },
    'aller':{ pres:'vais vas va allons allez vont', fut:'ir', imp:'all', pp:'allé', aux:'être', err:{ 5:'allent', 2:'alle' }, futErr:'allerai' },
    'faire':{ pres:'fais fais fait faisons faites font', fut:'fer', imp:'fais', pp:'fait', aux:'avoir', err:{ 4:'faisez', 5:'faisent' }, futErr:'fairai' },
    'dire':{ pres:'dis dis dit disons dites disent', fut:'dir', imp:'dis', pp:'dit', aux:'avoir', err:{ 4:'disez' }, futErr:'dirrai' },
    'venir':{ pres:'viens viens vient venons venez viennent', fut:'viendr', imp:'ven', pp:'venu', aux:'être', err:{ 5:'vienent', 3:'viennons' }, futErr:'venirai' },
    'pouvoir':{ pres:'peux peux peut pouvons pouvez peuvent', fut:'pourr', imp:'pouv', pp:'pu', aux:'avoir', err:{ 5:'pouvent', 0:'peut' }, futErr:'pouvoirai' },
    'vouloir':{ pres:'veux veux veut voulons voulez veulent', fut:'voudr', imp:'voul', pp:'voulu', aux:'avoir', err:{ 5:'voulent', 0:'veut' }, futErr:'vouloirai' },
    'voir':{ pres:'vois vois voit voyons voyez voient', fut:'verr', imp:'voy', pp:'vu', aux:'avoir', err:{ 3:'voions', 5:'voyent' }, futErr:'voirai' },
    'prendre':{ pres:'prends prends prend prenons prenez prennent', fut:'prendr', imp:'pren', pp:'pris', aux:'avoir', err:{ 5:'prendent', 3:'prendons' }, futErr:'prenderai' }
  };
  const FIN_FUT = ['ai', 'as', 'a', 'ons', 'ez', 'ont'], FIN_IMP = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], AV = 'ai as a avons avez ont'.split(' '), ET = 'suis es est sommes êtes sont'.split(' ');
  function formes(v, t){
    const I = IRR[v], g2 = /ir$/.test(v) && !I, rad = v.slice(0, -2);
    if(t === 'pres'){ if(I) return I.pres.split(' '); if(g2) return ['is', 'is', 'it', 'issons', 'issez', 'issent'].map(e => rad + e);
      return ['e', 'es', 'e', 'ons', 'ez', 'ent'].map((e, p) => rad + (p === 3 && /g$/.test(rad) ? 'e' : '') + e); }
    if(t === 'fut'){ const b = I ? I.fut : (v.endsWith('re') ? v.slice(0, -1) : v); return FIN_FUT.map(e => b + e); }
    if(t === 'imp'){ const b = I ? I.imp : g2 ? rad + 'iss' : rad; return FIN_IMP.map((e, p) => b + ((/g$/.test(b) && /^a/.test(e)) ? 'e' : '') + e); }
    // passé composé : auxiliaire au présent + participe passé (accord avec « être » : il / ils, au masculin)
    const pp = I ? I.pp : g2 ? rad + 'i' : rad + 'é', aux = I && I.aux === 'être';
    return (aux ? ET : AV).map((a, p) => a + ' ' + pp + (aux && p >= 3 ? 's' : ''));
  }
  // Verbes du quotidien et leurs compléments
  const VER1 = [['jouer', 'au ballon'], ['chanter', 'une chanson'], ['regarder', 'un dessin animé'], ['manger', 'une tartine'], ['ranger', 'les jouets'], ['danser', 'dans le salon'],
    ['parler', 'à la maîtresse'], ['aimer', 'les crêpes'], ['porter', 'un sac'], ['sauter', 'très haut'], ['écouter', 'une histoire'], ['dessiner', 'un dragon'], ['nager', 'dans la piscine'],
    ['travailler', 'en classe'], ['cuisiner', 'une soupe'], ['arroser', 'le jardin'], ['préparer', 'le goûter'], ['ramasser', 'les feuilles']];
  const VER2 = [['finir', 'le puzzle'], ['grandir', 'vite'], ['choisir', 'un livre'], ['remplir', 'la bouteille'], ['obéir', 'au maître'], ['réussir', 'le gâteau'], ['bâtir', 'une cabane'], ['applaudir', 'les artistes']];
  const VIRR = [['être', 'content'], ['avoir', 'faim'], ['aller', 'à l’école'], ['faire', 'un gâteau'], ['dire', 'bonjour'], ['venir', 'à la fête'], ['pouvoir', 'jouer dehors'], ['vouloir', 'un vélo'], ['voir', 'la mer'], ['prendre', 'le bus']];
  const SUJ_N = [['Le chat', 2], ['Ma tante', 2], ['Papi', 2], ['Les enfants', 5], ['Mes amis', 5], ['Léa', 2], ['Tom et Inès', 5], ['La maîtresse', 2], ['Les oiseaux', 5]];
  const SUJ_F = new Set(['Ma tante', 'Léa', 'La maîtresse']);   // pour l’accord du participe avec « être »
  const TN = { pres:['au présent', 'in the present tense', 'en presente', 'im Präsens', 'al presente', 'no presente'], fut:['au futur', 'in the future tense', 'en futuro', 'im Futur', 'al futuro', 'no futuro'], imp:['à l’imparfait', 'in the imparfait (past)', 'en imperfecto (imparfait)', 'im Imparfait (Vergangenheit)', 'all’imparfait (passato)', 'no imparfait (passado)'], pc:['au passé composé', 'in the passé composé (past)', 'en passé composé', 'im Passé composé (Vergangenheit)', 'al passé composé (passato)', 'no passé composé (passado)'] };
  const CX = {
    q:['Conjugue « {v} » {t} : « {s} … {c} »', 'Conjugate « {v} » {t}: « {s} … {c} »', 'Conjuga « {v} » {t}: « {s} … {c} »', 'Konjugiere « {v} » {t}: « {s} … {c} »', 'Coniuga « {v} » {t}: « {s} … {c} »', 'Conjuga « {v} » {t}: « {s} … {c} »'],
    pers:['{x} va avec {o}, pas avec {p}. 👥', '{x} goes with {o}, not with {p}. 👥', '{x} va con {o}, no con {p}. 👥', '{x} passt zu {o}, nicht zu {p}. 👥', '{x} va con {o}, non con {p}. 👥', '{x} vai com {o}, não com {p}. 👥'],
    temps:['{x} est conjugué {t2}, pas {t}. ⏰', '{x} is conjugated {t2}, not {t}. ⏰', '{x} está conjugado {t2}, no {t}. ⏰', '{x} ist {t2} konjugiert, nicht {t}. ⏰', '{x} è coniugato {t2}, non {t}. ⏰', '{x} está conjugado {t2}, não {t}. ⏰'],
    inf:['{x} est l’infinitif : il faut conjuguer le verbe. 🔧', '{x} is the infinitive: the verb has to be conjugated. 🔧', '{x} es el infinitivo: hay que conjugar el verbo. 🔧', '{x} ist der Infinitiv: Das Verb muss konjugiert werden. 🔧', '{x} è l’infinito: bisogna coniugare il verbo. 🔧', '{x} é o infinitivo: é preciso conjugar o verbo. 🔧'],
    faux:['{x} n’existe pas : {v} est un verbe irrégulier, sa forme est {b}. 🧩', '{x} does not exist: {v} is irregular, its form is {b}. 🧩', '{x} no existe: {v} es irregular, su forma es {b}. 🧩', '{x} gibt es nicht: {v} ist unregelmäßig, seine Form ist {b}. 🧩', '{x} non esiste: {v} è irregolare, la sua forma è {b}. 🧩', '{x} não existe: {v} é irregular, a sua forma é {b}. 🧩'],
    aux:['{x} n’a pas le bon auxiliaire : {v} se conjugue avec « {a} » au passé composé. 🔁', '{x} has the wrong helper verb: {v} takes « {a} » in the passé composé. 🔁', '{x} no tiene el auxiliar correcto: {v} se conjuga con « {a} » en passé composé. 🔁', '{x} hat das falsche Hilfsverb: {v} bildet das Passé composé mit « {a} ». 🔁', '{x} non ha l’ausiliare giusto: {v} si coniuga con « {a} » al passé composé. 🔁', '{x} não tem o auxiliar certo: {v} conjuga-se com « {a} » no passé composé. 🔁'],
    acc:['{x} : avec « être », le participe s’accorde avec le sujet ({s}). ✏️', '{x}: with « être », the past participle agrees with the subject ({s}). ✏️', '{x}: con « être », el participio concuerda con el sujeto ({s}). ✏️', '{x}: Mit « être » passt sich das Partizip dem Subjekt an ({s}). ✏️', '{x}: con « être », il participio si accorda con il soggetto ({s}). ✏️', '{x}: com « être », o particípio concorda com o sujeito ({s}). ✏️'],
    r:{ pres:['Au présent, {v} donne : {tab}.', 'In the present, {v} goes: {tab}.', 'En presente, {v} da: {tab}.', 'Im Präsens lautet {v}: {tab}.', 'Al presente, {v} fa: {tab}.', 'No presente, {v} fica: {tab}.'],
      fut:['Au futur, on ajoute -ai, -as, -a, -ons, -ez, -ont {base} : {tab}.', 'In the future, add -ai, -as, -a, -ons, -ez, -ont {base}: {tab}.', 'En futuro, se añade -ai, -as, -a, -ons, -ez, -ont {base}: {tab}.', 'Im Futur hängt man -ai, -as, -a, -ons, -ez, -ont {base} an: {tab}.', 'Al futuro si aggiunge -ai, -as, -a, -ons, -ez, -ont {base}: {tab}.', 'No futuro junta-se -ai, -as, -a, -ons, -ez, -ont {base}: {tab}.'],
      imp:['À l’imparfait, les terminaisons sont -ais, -ais, -ait, -ions, -iez, -aient : {tab}.', 'In the imparfait, the endings are -ais, -ais, -ait, -ions, -iez, -aient: {tab}.', 'En imparfait, las terminaciones son -ais, -ais, -ait, -ions, -iez, -aient: {tab}.', 'Im Imparfait lauten Endungen -ais, -ais, -ait, -ions, -iez, -aient: {tab}.', 'All’imparfait le desinenze sono -ais, -ais, -ait, -ions, -iez, -aient: {tab}.', 'No imparfait as terminações são -ais, -ais, -ait, -ions, -iez, -aient: {tab}.'],
      pc:['Au passé composé : l’auxiliaire « {a} » au présent + le participe passé {pp}.', 'In the passé composé: the helper « {a} » in the present + the past participle {pp}.', 'En passé composé: el auxiliar « {a} » en presente + el participio {pp}.', 'Im Passé composé: Hilfsverb « {a} » im Präsens + Partizip {pp}.', 'Al passé composé: l’ausiliare « {a} » al presente + il participio passato {pp}.', 'No passé composé: o auxiliar « {a} » no presente + o particípio passado {pp}.'] },
    base:[['à l’infinitif', 'au radical'], ['to the infinitive', 'to the stem'], ['al infinitivo', 'a la raíz'], ['an den Infinitiv', 'an den Stamm'], ['all’infinito', 'alla radice'], ['ao infinitivo', 'à raiz']]
  };
  const prn = p => p === 2 ? G('il') + ' / ' + G('elle') : p === 5 ? G('ils') + ' / ' + G('elles') : G(PRON[p]);
  const deQui = (f, F, k) => F.map((x, i) => x === f ? i : -1).filter(i => i >= 0).map(i => prn(i, k)).join(', ');
  function genConj(r, niveau, lang, o){
    const l = L3(lang), k = ix(l), t = pick(r, (o && o.temps) || ['pres']), grp = o && o.groupe;
    let liste = grp === 1 ? VER1 : grp === 2 ? VER2 : grp === 3 ? VIRR : VER1.concat(VIRR.slice(0, 3));
    if(grp === 3 && niveau === 'CE1') liste = VIRR.slice(0, 6);   // CE1 : être, avoir, aller, faire, dire, venir
    if(!grp && niveau === 'CE2') liste = VER1.concat(VER2.slice(0, 3), VIRR);
    const [v, c] = pick(r, liste), F = formes(v, t), aux = IRR[v] && IRR[v].aux === 'être' && t === 'pc';
    // Sujet : un pronom ou un nom ; au passé composé avec « être », un sujet au masculin (ou au féminin, avec l’accord).
    let p, s, fem = false;
    if(r() < .45){ const n = pick(r, SUJ_N); s = n[0]; p = n[1]; fem = SUJ_F.has(s); }
    else { p = Math.floor(r() * 6); if(aux && [0, 1, 3, 4].includes(p)) p = pick(r, [2, 5]); s = PRON[p].charAt(0).toUpperCase() + PRON[p].slice(1); }
    let bon = F[p]; if(aux && fem) bon = bon.replace(/(é|u)(s?)$/, '$1e$2');
    let sujet = s; if(p === 0 && /^[aeéèiouh]/i.test(bon)) sujet = 'J’';
    const faux = [];
    // 1. une autre personne du même temps
    const autres = melange(r, [0, 1, 2, 3, 4, 5].filter(i => F[i] !== F[p]));
    for(const i of autres.slice(0, 2)) faux.push([G(F[i]), rem(CX.pers[k], { x:G(F[i]), o:deQui(F[i], F, k), p:prn(p, k).split(' / ')[0] })]);
    // 2. une forme fautive fréquente ou le mauvais auxiliaire / l’absence d’accord
    if(t === 'pres' && IRR[v] && IRR[v].err[p]) faux.unshift([G(IRR[v].err[p]), rem(CX.faux[k], { x:G(IRR[v].err[p]), v:G(v), b:G(bon) })]);
    if(t === 'fut' && IRR[v] && p === 0) faux.unshift([G(IRR[v].futErr), rem(CX.faux[k], { x:G(IRR[v].futErr), v:G(v), b:G(bon) })]);
    if(t === 'pc'){ const mauvais = (aux ? AV : ET)[p] + ' ' + bon.split(' ').slice(1).join(' ').replace(/e?s?$/, m => aux ? '' : m);
      faux.unshift([G(mauvais), rem(CX.aux[k], { x:G(mauvais), v:G(v), a:aux ? 'être' : 'avoir' })]);
      if(aux && (fem || p === 5)){ const sansAcc = F[p].replace(/s$/, ''); if(sansAcc !== bon) faux.unshift([G(sansAcc), rem(CX.acc[k], { x:G(sansAcc), s:G(s) })]); } }
    // 3. un autre temps, à la même personne
    const t2 = pick(r, ['pres', 'fut', 'imp', 'pc'].filter(x => x !== t)), f2 = formes(v, t2)[p];
    faux.push([G(f2), rem(CX.temps[k], { x:G(f2), t2:TN[t2][k], t:TN[t][k] })]);
    faux.push([G(v), rem(CX.inf[k], { x:G(v) })]);
    const tab = F.map((f, i) => (i === 0 && /^[aeéèiouh]/i.test(f) ? 'j’' : PRON[i] + ' ') + f).join(', ');
    const regle = t === 'pc' ? rem(CX.r.pc[k], { a:aux ? 'être' : 'avoir', pp:G(bon.split(' ').slice(1).join(' ')) }) + ' ' + rem(CX.r.pres[k], { v:G(v), tab }).replace(/^[^:]+:/, '→')
      : rem(CX.r[t][k], { v:G(v), tab, base:CX.base[k][IRR[v] ? 1 : 0] });
    const enonce = rem(CX.q[k], { v, t:TN[t][k], s:sujet, c }).replace('« J’ … ', '« J’… ');
    return Qg(l, enonce, G(bon), faux, regle);
  }

  // ═════════ 2. L’accord sujet-verbe ═════════
  const SV_S = [['Le chien', 'Les chiens'], ['La fleur', 'Les fleurs'], ['Mon cousin', 'Mes cousins'], ['La voiture', 'Les voitures'], ['Le bébé', 'Les bébés'], ['Ta copine', 'Tes copines'], ['Le lapin', 'Les lapins'], ['Cet élève', 'Ces élèves']];
  const SV_V = [['aboyer', 'aboie', 'aboient'], ['pousser', 'pousse', 'poussent'], ['arriver', 'arrive', 'arrivent'], ['rouler', 'roule', 'roulent'], ['pleurer', 'pleure', 'pleurent'], ['rigoler', 'rigole', 'rigolent'], ['grignoter', 'grignote', 'grignotent'], ['dessiner', 'dessine', 'dessinent']];
  const SVX = {
    q:['Choisis la bonne forme du verbe : « {s} … » (verbe « {v} », au présent)', 'Choose the right form of the verb: « {s} … » (verb « {v} », present tense)', 'Elige la forma correcta del verbo: « {s} … » (verbo « {v} », en presente)', 'Wähle eine richtige Verbform: « {s} … » (Verb « {v} », Präsens)', 'Scegli la forma giusta del verbo: « {s} … » (verbo « {v} », presente)', 'Escolhe a forma certa do verbo: « {s} … » (verbo « {v} », presente)'],
    pl:['{x} irait avec un sujet au pluriel ; ici, {s} est au singulier. 1️⃣', '{x} would go with a plural subject; here, {s} is singular. 1️⃣', '{x} iría con un sujeto en plural; aquí, {s} está en singular. 1️⃣', '{x} würde zu einem Subjekt im Plural passen; hier steht {s} im Singular. 1️⃣', '{x} andrebbe con un soggetto plurale; stavolta {s} è singolare. 1️⃣', '{x} iria com um sujeito no plural; aqui, {s} está no singular. 1️⃣'],
    sg:['{x} irait avec un sujet au singulier ; ici, {s} est au pluriel : le verbe prend -nt. 👥', '{x} would go with a singular subject; here, {s} is plural: the verb takes -nt. 👥', '{x} iría con un sujeto en singular; aquí, {s} está en plural: el verbo lleva -nt. 👥', '{x} würde zu einem Subjekt im Singular passen; hier steht {s} im Plural: Das Verb bekommt -nt. 👥', '{x} andrebbe con un soggetto singolare; stavolta {s} è plurale: il verbo prende -nt. 👥', '{x} iria com um sujeito no singular; aqui, {s} está no plural: o verbo leva -nt. 👥'],
    ps:['{x} va avec « tu » : le -s du verbe, c’est pour « tu », pas pour un nom au pluriel. 🙃', '{x} goes with « tu »: the verb’s -s is for « tu », not for a plural noun. 🙃', '{x} va con « tu »: la -s del verbo es para « tu », no para un sustantivo en plural. 🙃', '{x} passt zu « tu »: Das -s am Verb gehört zu « tu », nicht zu einem Nomen im Plural. 🙃', '{x} va con « tu »: la -s del verbo è per « tu », non per un nome plurale. 🙃', '{x} vai com « tu »: o -s do verbo é para « tu », não para um nome no plural. 🙃'],
    r:['Le verbe s’accorde avec son sujet : {s} → {b}. Avec « ils » ou un nom au pluriel, le verbe en -er se termine par -ent.', 'The verb agrees with its subject: {s} → {b}. With « ils » or a plural noun, an -er verb ends in -ent.', 'El verbo concuerda con su sujeto: {s} → {b}. Con « ils » o un sustantivo en plural, el verbo en -er termina en -ent.', 'Das Verb passt sich seinem Subjekt an: {s} → {b}. Mit « ils » oder einem Nomen im Plural endet ein Verb auf -er mit -ent.', 'Il verbo si accorda con il soggetto: {s} → {b}. Con « ils » o un nome plurale, un verbo in -er finisce in -ent.', 'O verbo concorda com o sujeito: {s} → {b}. Com « ils » ou um nome no plural, um verbo em -er termina em -ent.']
  };
  function genSV(r, niveau, lang){
    const l = L3(lang), k = ix(l), sj = pick(r, SV_S), vb = pick(r, SV_V), pl = r() < .55, s = sj[pl ? 1 : 0], bon = pl ? vb[2] : vb[1];
    const faux = pl ? [[G(vb[1]), rem(SVX.sg[k], { x:G(vb[1]), s:G(s) })], [G(vb[1] + 's'), rem(SVX.ps[k], { x:G(vb[1] + 's') })]]
                    : [[G(vb[2]), rem(SVX.pl[k], { x:G(vb[2]), s:G(s) })], [G(vb[1] + 's'), rem(SVX.ps[k], { x:G(vb[1] + 's') })]];
    return Qg(l, rem(SVX.q[k], { s, v:vb[0] }), G(bon), melange(r, faux), rem(SVX.r[k], { s:G(s), b:G(bon) }));
  }

  // ═════════ 3. L’accord de l’adjectif ═════════
  const NOMS = [['chat', 'chats', 'm'], ['ballon', 'ballons', 'm'], ['cahier', 'cahiers', 'm'], ['chien', 'chiens', 'm'], ['crayon', 'crayons', 'm'], ['gâteau', 'gâteaux', 'm'], ['château', 'châteaux', 'm'],
    ['fleur', 'fleurs', 'f'], ['maison', 'maisons', 'f'], ['robe', 'robes', 'f'], ['pomme', 'pommes', 'f'], ['voiture', 'voitures', 'f'], ['table', 'tables', 'f'], ['chemise', 'chemises', 'f']];
  const ADJ = [['petit', 'avant'], ['grand', 'avant'], ['joli', 'avant'], ['vert', 'après'], ['noir', 'après'], ['bleu', 'après'], ['gris', 'après'], ['haut', 'avant'], ['rond', 'après'], ['lourd', 'après']];
  const accorde = (a, g, n) => { let f = a + (g === 'f' ? 'e' : ''); if(n === 'p' && !/s$/.test(f)) f += 's'; return f; };
  const DET = { ms:['un', 'le', 'mon'], fs:['une', 'la', 'ma'], mp:['des', 'les', 'mes'], fp:['des', 'les', 'mes'] };
  const AX = {
    q:['Quel est le bon accord de l’adjectif « {a} » ? « {gn} »', 'What is the right form of the adjective « {a} »? « {gn} »', '¿Cuál es la concordancia correcta del adjetivo « {a} »? « {gn} »', 'Welche Form des Adjektivs « {a} » ist richtig? « {gn} »', 'Qual è l’accordo giusto dell’aggettivo « {a} »? « {gn} »', 'Qual é a concordância certa do adjetivo « {a} »? « {gn} »'],
    g:['{x} est au {g2} : {n} est un nom {g}. 🚻', '{x} is {g2}: {n} is a {g} noun. 🚻', '{x} está en {g2}: {n} es un sustantivo {g}. 🚻', '{x} ist {g2}: {n} ist ein Nomen, {g}. 🚻', '{x} è {g2}: {n} è un nome {g}. 🚻', '{x} está no {g2}: {n} é um nome {g}. 🚻'],
    n:['{x} est au {n2} : {n} est au {nb}. 🔢', '{x} is {n2}: {n} is {nb}. 🔢', '{x} está en {n2}: {n} está en {nb}. 🔢', '{x} steht im {n2}: {n} steht im {nb}. 🔢', '{x} è al {n2}: {n} è al {nb}. 🔢', '{x} está no {n2}: {n} está no {nb}. 🔢'],
    r:['L’adjectif s’accorde avec le nom qu’il décrit : {n} est {g} {nb}, donc on écrit {b}. Au féminin on ajoute -e, au pluriel -s.', 'The adjective agrees with the noun it describes: {n} is {g}, {nb}, so you write {b}. Feminine adds -e, plural adds -s.', 'El adjetivo concuerda con el sustantivo que describe: {n} es {g}, {nb}, así que se escribe {b}. En femenino se añade -e, en plural -s.', 'Das Adjektiv passt sich seinem Nomen an: {n} ist {g}, {nb}, also schreibt man {b}. Weiblich: + -e, Plural: + -s.', 'L’aggettivo si accorda con il nome che descrive: {n} è {g}, {nb}, quindi si scrive {b}. Femminile + -e, plurale + -s.', 'O adjetivo concorda com o nome que descreve: {n} é {g}, {nb}, por isso escreve-se {b}. Feminino + -e, plural + -s.'],
    m:['masculin', 'masculine', 'masculino', 'männlich', 'maschile', 'masculino'], f:['féminin', 'feminine', 'femenino', 'weiblich', 'femminile', 'feminino'], s:['singulier', 'singular', 'singular', 'Singular', 'singolare', 'singular'], p:['pluriel', 'plural', 'plural', 'Plural', 'plurale', 'plural']
  };
  function genAdj(r, niveau, lang){
    const l = L3(lang), k = ix(l), [ns, np, g] = pick(r, NOMS), [a, pos] = pick(r, ADJ), n = niveau === 'CE1' && r() < .4 ? 's' : pick(r, ['s', 'p']);
    const nom = n === 's' ? ns : np, det = pick(r, DET[g + n]), gn = pos === 'avant' ? det + ' … ' + nom : det + ' ' + nom + ' …', bon = accorde(a, g, n);
    const faux = [];
    for(const [g2, n2] of [['m', 's'], ['f', 's'], ['m', 'p'], ['f', 'p']]){ const f = accorde(a, g2, n2); if(f === bon) continue;
      faux.push([G(f), g2 !== g ? rem(AX.g[k], { x:G(f), g2:AX[g2][k], n:G(nom), g:AX[g][k] }) : rem(AX.n[k], { x:G(f), n2:AX[n2][k], n:G(nom), nb:AX[n][k] })]); }
    return Qg(l, rem(AX.q[k], { a, gn }), G(bon), melange(r, faux), rem(AX.r[k], { n:G(nom), g:AX[g][k], nb:AX[n][k], b:G(bon) }));
  }

  // ═════════ 4. Le pluriel des noms ═════════  [singulier, pluriel, règle]
  const PL = [['chat', 'chats', 's'], ['fleur', 'fleurs', 's'], ['ami', 'amis', 's'], ['vélo', 'vélos', 's'], ['bateau', 'bateaux', 'eau'], ['oiseau', 'oiseaux', 'eau'], ['gâteau', 'gâteaux', 'eau'],
    ['jeu', 'jeux', 'eu'], ['cheveu', 'cheveux', 'eu'], ['feu', 'feux', 'eu'], ['cheval', 'chevaux', 'al'], ['journal', 'journaux', 'al'], ['animal', 'animaux', 'al'],
    ['bijou', 'bijoux', 'ou'], ['caillou', 'cailloux', 'ou'], ['genou', 'genoux', 'ou'], ['hibou', 'hiboux', 'ou'], ['clou', 'clous', 's'], ['trou', 'trous', 's'], ['kangourou', 'kangourous', 's'],
    ['souris', 'souris', 'inv'], ['nez', 'nez', 'inv'], ['prix', 'prix', 'inv'], ['bras', 'bras', 'inv'], ['festival', 'festivals', 's']];
  const PLR = {
    s:['La plupart des noms prennent un -s au pluriel.', 'Most nouns add -s in the plural.', 'La mayoría de los sustantivos llevan -s en plural.', 'Meistens bekommt ein Nomen im Plural ein -s.', 'La maggior parte dei nomi prende una -s al plurale.', 'A maioria dos nomes leva um -s no plural.'],
    eau:['Les noms en -eau prennent un -x au pluriel.', 'Nouns ending in -eau add -x in the plural.', 'Los sustantivos en -eau llevan -x en plural.', 'Nomen auf -eau bekommen im Plural ein -x.', 'I nomi in -eau prendono una -x al plurale.', 'Os nomes em -eau levam um -x no plural.'],
    eu:['Les noms en -eu prennent un -x au pluriel (sauf « pneu » et « bleu »).', 'Nouns ending in -eu add -x in the plural (except « pneu » and « bleu »).', 'Los sustantivos en -eu llevan -x en plural (salvo « pneu » y « bleu »).', 'Nomen auf -eu bekommen im Plural ein -x (außer « pneu » und « bleu »).', 'I nomi in -eu prendono una -x al plurale (tranne « pneu » e « bleu »).', 'Os nomes em -eu levam um -x no plural (exceto « pneu » e « bleu »).'],
    al:['Les noms en -al font leur pluriel en -aux (sauf « bal », « carnaval », « festival »…).', 'Nouns ending in -al become -aux in the plural (except « bal », « carnaval », « festival »…).', 'Los sustantivos en -al forman el plural en -aux (salvo « bal », « carnaval », « festival »…).', 'Nomen auf -al bilden den Plural auf -aux (außer « bal », « carnaval », « festival »…).', 'I nomi in -al fanno il plurale in -aux (tranne « bal », « carnaval », « festival »…).', 'Os nomes em -al fazem o plural em -aux (exceto « bal », « carnaval », « festival »…).'],
    ou:['Sept noms en -ou prennent un -x : bijou, caillou, chou, genou, hibou, joujou, pou.', 'Seven nouns ending in -ou add -x: bijou, caillou, chou, genou, hibou, joujou, pou.', 'Siete sustantivos en -ou llevan -x: bijou, caillou, chou, genou, hibou, joujou, pou.', 'Sieben Nomen auf -ou bekommen ein -x: bijou, caillou, chou, genou, hibou, joujou, pou.', 'Sette nomi in -ou prendono una -x: bijou, caillou, chou, genou, hibou, joujou, pou.', 'Sete nomes em -ou levam um -x: bijou, caillou, chou, genou, hibou, joujou, pou.'],
    inv:['Un nom qui se termine déjà par -s, -x ou -z ne change pas au pluriel.', 'A noun already ending in -s, -x or -z does not change in the plural.', 'Un sustantivo que ya termina en -s, -x o -z no cambia en plural.', 'Ein Nomen, das schon auf -s, -x oder -z endet, ändert sich im Plural nicht.', 'Un nome che finisce già in -s, -x o -z non cambia al plurale.', 'Um nome que já termina em -s, -x ou -z não muda no plural.']
  };
  const PQ = ['Quel est le pluriel de « un {s} » ?', 'What is the plural of « un {s} »?', '¿Cuál es el plural de « un {s} »?', 'Wie lautet der Plural von « un {s} »?', 'Qual è il plurale di « un {s} »?', 'Qual é o plural de « un {s} »?'], PV = ['{x} : pas tout à fait. {r} 🔁', '{x}: not quite. {r} 🔁', '{x}: no del todo. {r} 🔁', '{x}: nicht ganz. {r} 🔁', '{x}: non proprio. {r} 🔁', '{x}: não exatamente. {r} 🔁'];
  function genPl(r, niveau, lang){
    const l = L3(lang), k = ix(l), [s, p, rg] = pick(r, PL), cand = new Set([s + 's', s + 'x', s.replace(/al$/, 'aux'), s.replace(/s$|x$|z$/, '') + 'es', s]);
    const faux = [...cand].filter(x => x !== p && x !== s + 'e').map(x => 'des ' + x).map(x => [G(x), rem(PV[k], { x:G(x), r:PLR[rg][k] })]);
    return Qg(l, rem(PQ[k], { s }), G('des ' + p), melange(r, faux), PLR[rg][k]);
  }

  // ═════════ 5. Le féminin des noms ═════════  [masculin, féminin, règle]
  const FE = [['ami', 'amie', 'e', ['amiesse', 'amite']], ['voisin', 'voisine', 'e', ['voisinne', 'voisinette']], ['cousin', 'cousine', 'e', ['cousinne', 'cousinesse']], ['marchand', 'marchande', 'e', ['marchandesse', 'marchandeuse']], ['chat', 'chatte', 'double', ['chate', 'chatesse']], ['lion', 'lionne', 'double', ['lione', 'lionesse']], ['chien', 'chienne', 'double', ['chiene', 'chienesse']],
    ['boulanger', 'boulangère', 'er', ['boulangere', 'boulangeuse']], ['fermier', 'fermière', 'er', ['fermiere', 'fermieuse']], ['écolier', 'écolière', 'er', ['écoliere', 'écolieuse']], ['chanteur', 'chanteuse', 'eur', ['chantrice', 'chanteurette']], ['danseur', 'danseuse', 'eur', ['danstrice', 'danseurette']], ['coiffeur', 'coiffeuse', 'eur', ['coiffrice', 'coiffeurette']],
    ['acteur', 'actrice', 'teur', ['acteuse', 'actrisse']], ['directeur', 'directrice', 'teur', ['directeuse', 'directrisse']], ['prince', 'princesse', 'esse', ['princette', 'princeuse']], ['maître', 'maîtresse', 'esse', ['maîtrette', 'maîtreuse']], ['loup', 'louve', 'autre', ['louvesse', 'loupette']], ['roi', 'reine', 'autre', ['roine', 'roiesse']],
    ['oncle', 'tante', 'autre', ['oncelle', 'onclesse']], ['coq', 'poule', 'autre', ['coqesse', 'coqueuse']], ['frère', 'sœur', 'autre', ['frèresse', 'frérette']], ['élève', 'élève', 'pareil', ['élèvesse', 'élévette']], ['enfant', 'enfant', 'pareil', ['enfante', 'enfantesse']]];
  const FR = {
    e:['Souvent, on ajoute un -e au masculin : {m} → {f}.', 'Often, add -e to the masculine: {m} → {f}.', 'A menudo, se añade una -e al masculino: {m} → {f}.', 'Oft hängt man an männliche Form ein -e an: {m} → {f}.', 'Spesso si aggiunge una -e al maschile: {m} → {f}.', 'Muitas vezes junta-se um -e ao masculino: {m} → {f}.'],
    double:['Certains noms doublent leur consonne finale et ajoutent -e : {m} → {f}.', 'Some nouns double their last consonant and add -e: {m} → {f}.', 'Algunos sustantivos duplican la consonante final y añaden -e: {m} → {f}.', 'Manche Nomen verdoppeln den Endkonsonanten und bekommen ein -e: {m} → {f}.', 'Alcuni nomi raddoppiano la consonante finale e aggiungono -e: {m} → {f}.', 'Alguns nomes duplicam a consoante final e juntam -e: {m} → {f}.'],
    er:['Les noms en -er font leur féminin en -ère : {m} → {f}.', 'Nouns ending in -er become -ère: {m} → {f}.', 'Los sustantivos en -er forman el femenino en -ère: {m} → {f}.', 'Nomen auf -er bilden weibliche Form auf -ère: {m} → {f}.', 'I nomi in -er fanno il femminile in -ère: {m} → {f}.', 'Os nomes em -er fazem o feminino em -ère: {m} → {f}.'],
    eur:['Beaucoup de noms en -eur font leur féminin en -euse : {m} → {f}.', 'Many nouns ending in -eur become -euse: {m} → {f}.', 'Muchos sustantivos en -eur forman el femenino en -euse: {m} → {f}.', 'Viele Nomen auf -eur bilden weibliche Form auf -euse: {m} → {f}.', 'Molti nomi in -eur fanno il femminile in -euse: {m} → {f}.', 'Muitos nomes em -eur fazem o feminino em -euse: {m} → {f}.'],
    teur:['Certains noms en -teur font leur féminin en -trice : {m} → {f}.', 'Some nouns ending in -teur become -trice: {m} → {f}.', 'Algunos sustantivos en -teur forman el femenino en -trice: {m} → {f}.', 'Manche Nomen auf -teur bilden weibliche Form auf -trice: {m} → {f}.', 'Alcuni nomi in -teur fanno il femminile in -trice: {m} → {f}.', 'Alguns nomes em -teur fazem o feminino em -trice: {m} → {f}.'],
    esse:['Quelques noms font leur féminin en -esse : {m} → {f}.', 'A few nouns become -esse: {m} → {f}.', 'Algunos sustantivos forman el femenino en -esse: {m} → {f}.', 'Einige Nomen bilden weibliche Form auf -esse: {m} → {f}.', 'Alcuni nomi fanno il femminile in -esse: {m} → {f}.', 'Alguns nomes fazem o feminino em -esse: {m} → {f}.'],
    autre:['Parfois, le féminin est un mot différent : {m} → {f}.', 'Sometimes the feminine is a different word: {m} → {f}.', 'A veces, el femenino es otra palabra: {m} → {f}.', 'Manchmal ist weibliche Form ein anderes Wort: {m} → {f}.', 'A volte il femminile è un’altra parola: {m} → {f}.', 'Às vezes o feminino é outra palavra: {m} → {f}.'],
    pareil:['Certains noms ne changent pas : on dit {m} et {f}, seul le déterminant change (un / une).', 'Some nouns do not change: only the determiner changes (« un » / « une »), {m} and {f}.', 'Algunos sustantivos no cambian: solo cambia el determinante (« un » / « une »), {m} y {f}.', 'Manche Nomen ändern sich nicht: Nur der Begleiter ändert sich (« un » / « une »), {m} und {f}.', 'Alcuni nomi non cambiano: cambia solo il determinante (« un » / « une »), {m} e {f}.', 'Alguns nomes não mudam: só muda o determinante (« un » / « une »), {m} e {f}.']
  };
  const FQ = ['Quel est le féminin de « un {m} » ?', 'What is the feminine of « un {m} »?', '¿Cuál es el femenino de « un {m} »?', 'Wie lautet weibliche Form von « un {m} »?', 'Qual è il femminile di « un {m} »?', 'Qual é o feminino de « un {m} »?'], FV = ['{x} : ce n’est pas le bon féminin. {r} 🔁', '{x}: not the right feminine. {r} 🔁', '{x}: no es el femenino correcto. {r} 🔁', '{x}: nicht richtig weiblich. {r} 🔁', '{x}: non è il femminile giusto. {r} 🔁', '{x}: não é o feminino certo. {r} 🔁'];
  function genFem(r, niveau, lang){
    const l = L3(lang), k = ix(l), [m, f, rg, pieges] = pick(r, FE), regle = rem(FR[rg][k], { m:G(m), f:G(f) });
    // Les pièges imitent les règles qu’on applique à tort (-e, -esse, -euse, -trice…) ; ce ne sont jamais de vrais mots.
    const faux = melange(r, pieges).map(x => [G('une ' + x), rem(FV[k], { x:G('une ' + x), r:regle })]);
    return Qg(l, rem(FQ[k], { m }), G('une ' + f), faux, regle);
  }

  Object.assign(GC, { conj:genConj, sv:genSV, adj:genAdj, pl:genPl, fem:genFem });
})();
