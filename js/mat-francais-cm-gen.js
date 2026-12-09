// Ami des mots — v13.17 : EXERCICES À L’INFINI pour le français de CM1 et de CM2.
// Chacun des 12 chapitres de CM reçoit un générateur : conjugaison (tous les temps du cycle 3, verbes réguliers et irréguliers),
// accords (sujet-verbe, adjectifs, pluriels), homophones, classes de mots, phrase et fonctions, propositions, vocabulaire et lexique.
// Les questions générées existent en français, en anglais et en espagnol (les exemples en français restent entre « »).
// Chaque piège a sa vanne (elle taquine la confusion, jamais l’élève) et chaque question son explication.
(function(){
  'use strict';
  const M = window.MATIERES; if(!M || !M.trouver || !M.trouver('francais')) return;
  const LL = ['en', 'es'];
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const melange = (r, l) => { const a = l.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const G = s => '« ' + s + ' »';
  const L3 = l => (l === 'en' || l === 'es') ? l : 'fr';
  // Une question générée : pièges dédoublonnés, jamais égaux à la bonne réponse, 3 au plus.
  function Qg(l, enonce, bon, faux, regle){
    const vus = new Set([bon]), f = [];
    for(const [en, vanne] of faux){ if(!en || vus.has(en)) continue; vus.add(en); f.push({ en, vanne }); if(f.length === 3) break; }
    return { enonce, bon, faux:f, regle, lang:l };
  }

  // ═════════════════ 1. CONJUGAISON ═════════════════
  const IRR = {
    'être':{ pres:'suis es est sommes êtes sont', imp:'ét', fut:'ser', pp:'été', ps:['fut', 'furent'], imper:'sois soyons soyez' },
    'avoir':{ pres:'ai as a avons avez ont', imp:'av', fut:'aur', pp:'eu', ps:['eut', 'eurent'], imper:'aie ayons ayez' },
    'aller':{ pres:'vais vas va allons allez vont', imp:'all', fut:'ir', pp:'allé', ps:['alla', 'allèrent'], imper:'va allons allez', err:{ 5:'allent' } },
    'faire':{ pres:'fais fais fait faisons faites font', imp:'fais', fut:'fer', pp:'fait', ps:['fit', 'firent'], imper:'fais faisons faites', err:{ 4:'faisez', 5:'faisent' } },
    'dire':{ pres:'dis dis dit disons dites disent', imp:'dis', fut:'dir', pp:'dit', ps:['dit', 'dirent'], imper:'dis disons dites', err:{ 4:'disez' } },
    'venir':{ pres:'viens viens vient venons venez viennent', imp:'ven', fut:'viendr', pp:'venu', ps:['vint', 'vinrent'], imper:'viens venons venez', err:{ 5:'vienent' } },
    'prendre':{ pres:'prends prends prend prenons prenez prennent', imp:'pren', fut:'prendr', pp:'pris', ps:['prit', 'prirent'], imper:'prends prenons prenez', err:{ 5:'prendent', 3:'prendons' } },
    'pouvoir':{ pres:'peux peux peut pouvons pouvez peuvent', imp:'pouv', fut:'pourr', pp:'pu', ps:['put', 'purent'], err:{ 5:'pouvent' } },
    'vouloir':{ pres:'veux veux veut voulons voulez veulent', imp:'voul', fut:'voudr', pp:'voulu', ps:['voulut', 'voulurent'], err:{ 5:'voulent' } },
    'voir':{ pres:'vois vois voit voyons voyez voient', imp:'voy', fut:'verr', pp:'vu', ps:['vit', 'virent'], imper:'vois voyons voyez', err:{ 5:'voyent' } },
    'partir':{ pres:'pars pars part partons partez partent', imp:'part', fut:'partir', pp:'parti', ps:['partit', 'partirent'], imper:'pars partons partez', err:{ 0:'partis' } }
  };
  const REG1 = ['chanter', 'jouer', 'regarder', 'marcher', 'parler', 'aimer', 'danser', 'écouter', 'habiter', 'manger', 'nager', 'commencer', 'ranger', 'arriver', 'tomber', 'crier', 'oublier', 'lancer', 'plonger', 'rêver'];
  const REG2 = ['finir', 'choisir', 'grandir', 'réussir', 'remplir', 'obéir', 'rougir', 'bâtir', 'bondir', 'ralentir'];
  const ETRE = new Set(['arriver', 'tomber', 'aller', 'venir', 'partir']);
  const VERBES = REG1.concat(REG2, Object.keys(IRR));
  const IMPF = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], FUTE = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];
  const PRON = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
  const groupe = v => IRR[v] ? 3 : REG2.includes(v) ? 2 : 1;
  // manger → mangeons, commencer → commençons (devant a et o).
  const adj1 = (st, e) => /^[ao]/.test(e) ? (st.endsWith('g') ? st + 'e' : st.endsWith('c') ? st.slice(0, -1) + 'ç' : st) : st;
  const participe = v => IRR[v] ? IRR[v].pp : groupe(v) === 2 ? v.slice(0, -2) + 'i' : v.slice(0, -2) + 'é';
  const auxDe = v => ETRE.has(v) ? 'être' : 'avoir';
  function forme(v, t, p){
    const g = groupe(v), I = IRR[v], st = v.slice(0, -2);
    if(t === 'pres'){ if(I) return I.pres.split(' ')[p]; if(g === 2) return st + ['is', 'is', 'it', 'issons', 'issez', 'issent'][p]; const e = ['e', 'es', 'e', 'ons', 'ez', 'ent'][p]; return adj1(st, e) + e; }
    if(t === 'imp'){ const e = IMPF[p]; if(I) return I.imp + e; if(g === 2) return st + 'iss' + e; return adj1(st, e) + e; }
    if(t === 'fut') return (I ? I.fut : v) + FUTE[p];
    if(t === 'cond') return (I ? I.fut : v) + IMPF[p];
    if(t === 'ps'){ if(I) return I.ps[p < 3 ? 0 : 1]; if(g === 2) return st + (p < 3 ? 'it' : 'irent'); const e = p < 3 ? 'a' : 'èrent'; return adj1(st, e) + e; }
    if(t === 'imper'){ const k = { 1:0, 3:1, 4:2 }[p]; if(k == null) return null; if(I) return I.imper ? I.imper.split(' ')[k] : null; if(g === 2) return st + ['is', 'issons', 'issez'][k]; const e = ['e', 'ons', 'ez'][k]; return adj1(st, e) + e; }
    if(t === 'pc' || t === 'pqp'){ const aux = auxDe(v); let pp = participe(v); if(aux === 'être' && p >= 3) pp += 's'; return forme(aux, t === 'pc' ? 'pres' : 'imp', p) + ' ' + pp; }
    return null;
  }
  // Une erreur classique (forme inventée) pour le piège le plus utile.
  function erreur(v, t, p){
    const g = groupe(v), I = IRR[v], st = v.slice(0, -2);
    if(t === 'pres'){ if(I) return I.err && I.err[p] || null; if(g === 2 && p >= 3) return st + ['ons', 'ez', 'ent'][p - 3]; if(g === 1 && p === 0) return adj1(st, 'es') + 'es'; return null; }
    if(t === 'imp'){ if(p <= 1) return forme(v, 'imp', 2); if(p === 2) return forme(v, 'imp', 0); return null; }
    if(t === 'pc' || t === 'pqp'){ const faux = g === 1 ? v : g === 2 ? st + 'it' : I.ps[0]; return forme(auxDe(v), t === 'pc' ? 'pres' : 'imp', p) + ' ' + faux; }
    if(t === 'ps'){ if(g === 1) return st + (p < 3 ? 'it' : 'irent'); if(g === 2) return st + (p < 3 ? 'a' : 'èrent'); return null; }
    if(t === 'imper') return g === 1 && p === 1 ? forme(v, 'pres', 1) : null;
    return null;
  }
  const avecPron = (p, f) => p === 0 && /^[aeiouyéèêâh]/i.test(f) ? 'j’' + f : PRON[p] + ' ' + f;
  const TEMPS = {
    fr:{ dans:{ pres:'au présent', fut:'au futur', imp:'à l’imparfait', pc:'au passé composé', ps:'au passé simple', pqp:'au plus-que-parfait', cond:'au conditionnel présent', imper:'à l’impératif présent' },
      nom:{ pres:'le présent', fut:'le futur', imp:'l’imparfait', pc:'le passé composé', ps:'le passé simple', pqp:'le plus-que-parfait', cond:'le conditionnel présent', imper:'l’impératif' } },
    en:{ dans:{ pres:'in the present tense (présent)', fut:'in the future tense (futur)', imp:'in the imperfect (imparfait)', pc:'in the passé composé', ps:'in the passé simple', pqp:'in the pluperfect (plus-que-parfait)', cond:'in the present conditional (conditionnel présent)', imper:'in the imperative (impératif présent)' },
      nom:{ pres:'the present tense', fut:'the future tense', imp:'the imperfect', pc:'the passé composé', ps:'the passé simple', pqp:'the pluperfect', cond:'the conditional', imper:'the imperative' } },
    es:{ dans:{ pres:'en presente (présent)', fut:'en futuro (futur)', imp:'en pretérito imperfecto (imparfait)', pc:'en passé composé', ps:'en passé simple', pqp:'en pluscuamperfecto (plus-que-parfait)', cond:'en condicional presente (conditionnel présent)', imper:'en imperativo (impératif présent)' },
      nom:{ pres:'el presente', fut:'el futuro', imp:'el imperfecto', pc:'el passé composé', ps:'el passé simple', pqp:'el pluscuamperfecto', cond:'el condicional', imper:'el imperativo' } }
  };
  const PERS_IMPER = {
    fr:{ 1:'2e personne du singulier', 3:'1re personne du pluriel', 4:'2e personne du pluriel' },
    en:{ 1:'2nd person singular', 3:'1st person plural', 4:'2nd person plural' },
    es:{ 1:'2.ª persona del singular', 3:'1.ª persona del plural', 4:'2.ª persona del plural' }
  };
  const REGLE_T = {
    fr:{ pres:'Au présent, les verbes en -er prennent -e, -es, -e, -ons, -ez, -ent ; les verbes comme finir prennent -is, -is, -it, -issons, -issez, -issent ; les verbes irréguliers (être, avoir, aller, faire…) s’apprennent par cœur.',
      fut:'Au futur, on part de l’infinitif (ou d’un radical à connaître : ser-, aur-, ir-, fer-, viendr-, pourr-…) et on ajoute -ai, -as, -a, -ons, -ez, -ont.',
      imp:'À l’imparfait, on prend le radical de « nous » au présent et on ajoute -ais, -ais, -ait, -ions, -iez, -aient.',
      pc:'Le passé composé se forme avec « avoir » ou « être » au présent, suivi du participe passé ; avec « être », le participe s’accorde avec le sujet.',
      ps:'Au passé simple, à la 3e personne : -a / -èrent pour les verbes en -er, -it / -irent pour les verbes comme finir, et des formes à connaître (fut, eut, fit, prit, vint…).',
      pqp:'Le plus-que-parfait se forme avec « avoir » ou « être » à l’imparfait, suivi du participe passé.',
      cond:'Le conditionnel présent prend le radical du futur et les terminaisons de l’imparfait : -ais, -ais, -ait, -ions, -iez, -aient.',
      imper:'L’impératif n’a que trois personnes (tu, nous, vous) et pas de sujet écrit ; les verbes en -er ne prennent pas de « s » avec « tu ».' },
    en:{ pres:'In the present tense, -er verbs take -e, -es, -e, -ons, -ez, -ent; verbs like « finir » take -is, -is, -it, -issons, -issez, -issent; irregular verbs (« être », « avoir », « aller », « faire »…) are learnt by heart.',
      fut:'In the future tense, start from the infinitive (or a stem to learn: ser-, aur-, ir-, fer-, viendr-, pourr-…) and add -ai, -as, -a, -ons, -ez, -ont.',
      imp:'In the imperfect, take the « nous » stem of the present tense and add -ais, -ais, -ait, -ions, -iez, -aient.',
      pc:'The passé composé is « avoir » or « être » in the present tense followed by the past participle; with « être », the participle agrees with the subject.',
      ps:'In the passé simple, 3rd person: -a / -èrent for -er verbs, -it / -irent for verbs like « finir », and forms to learn (fut, eut, fit, prit, vint…).',
      pqp:'The pluperfect is « avoir » or « être » in the imperfect followed by the past participle.',
      cond:'The present conditional uses the future stem with the imperfect endings: -ais, -ais, -ait, -ions, -iez, -aient.',
      imper:'The imperative has only three persons (« tu », « nous », « vous ») and no written subject; -er verbs take no « s » with « tu ».' },
    es:{ pres:'En presente, los verbos en -er llevan -e, -es, -e, -ons, -ez, -ent; los verbos como « finir » llevan -is, -is, -it, -issons, -issez, -issent; los irregulares (« être », « avoir », « aller », « faire »…) se aprenden de memoria.',
      fut:'En futuro, se parte del infinitivo (o de una raíz que hay que saber: ser-, aur-, ir-, fer-, viendr-, pourr-…) y se añade -ai, -as, -a, -ons, -ez, -ont.',
      imp:'En imperfecto, se toma la raíz de « nous » en presente y se añade -ais, -ais, -ait, -ions, -iez, -aient.',
      pc:'El passé composé se forma con « avoir » o « être » en presente seguido del participio; con « être », el participio concuerda con el sujeto.',
      ps:'En passé simple, en 3.ª persona: -a / -èrent para los verbos en -er, -it / -irent para los verbos como « finir », y formas que hay que saber (fut, eut, fit, prit, vint…).',
      pqp:'El pluscuamperfecto se forma con « avoir » o « être » en imperfecto seguido del participio.',
      cond:'El condicional presente toma la raíz del futuro y las terminaciones del imperfecto: -ais, -ais, -ait, -ions, -iez, -aient.',
      imper:'El imperativo solo tiene tres personas (« tu », « nous », « vous ») y no lleva sujeto escrito; los verbos en -er no llevan « s » con « tu ».' }
  };
  const V_ERR = {
    fr:{ pres:'Forme inventée : vérifie le groupe du verbe et sa terminaison au présent. 🔍', imp:'Terminaison de l’imparfait mal choisie : -ais avec « je » et « tu », -ait avec « il ». ✍️',
      pc:'Après « avoir » ou « être », on écrit le participe passé (-é, -i, -u…), pas l’infinitif ni une autre forme. ✍️', pqp:'Après « avoir » ou « être », on écrit le participe passé (-é, -i, -u…), pas l’infinitif ni une autre forme. ✍️',
      ps:'Au passé simple, les verbes en -er font -a et -èrent ; les verbes comme finir font -it et -irent. 📜', imper:'À l’impératif, les verbes en -er ne prennent pas de « s » avec « tu ». ❗' },
    en:{ pres:'An invented form: check the verb group and its present-tense ending. 🔍', imp:'Wrong imperfect ending: -ais with « je » and « tu », -ait with « il ». ✍️',
      pc:'After « avoir » or « être », write the past participle (-é, -i, -u…), not the infinitive or another form. ✍️', pqp:'After « avoir » or « être », write the past participle (-é, -i, -u…), not the infinitive or another form. ✍️',
      ps:'In the passé simple, -er verbs take -a and -èrent; verbs like « finir » take -it and -irent. 📜', imper:'In the imperative, -er verbs take no « s » with « tu ». ❗' },
    es:{ pres:'Forma inventada: revisa el grupo del verbo y su terminación en presente. 🔍', imp:'Terminación del imperfecto equivocada: -ais con « je » y « tu », -ait con « il ». ✍️',
      pc:'Después de « avoir » o « être », se escribe el participio (-é, -i, -u…), no el infinitivo ni otra forma. ✍️', pqp:'Después de « avoir » o « être », se escribe el participio (-é, -i, -u…), no el infinitivo ni otra forma. ✍️',
      ps:'En passé simple, los verbos en -er hacen -a y -èrent; los verbos como « finir » hacen -it e -irent. 📜', imper:'En imperativo, los verbos en -er no llevan « s » con « tu ». ❗' }
  };
  const T_CM1 = ['pres', 'pres', 'fut', 'imp', 'pc'], T_CM2 = ['pres', 'fut', 'imp', 'pc', 'ps', 'ps', 'pqp', 'cond', 'cond', 'imper', 'imper'];
  const TOUS_T = ['pres', 'fut', 'imp', 'pc', 'ps', 'pqp', 'cond'];
  function genConj(r, niveau, lang, o){
    const l = L3(lang), cm2 = niveau === 'CM2', TT = TEMPS[l];
    const LV = o && o.groupe ? VERBES.filter(v => groupe(v) === o.groupe) : VERBES;
    for(let essai = 0; essai < 40; essai++){
      const t = pick(r, o && o.temps ? o.temps : cm2 ? T_CM2 : T_CM1), v = pick(r, LV);
      const etre = (t === 'pc' || t === 'pqp') && ETRE.has(v);
      const pers = t === 'imper' ? [1, 3, 4] : (t === 'ps' || etre) ? [2, 5] : [0, 1, 2, 3, 4, 5];
      const p = pick(r, pers), f = forme(v, t, p); if(!f) continue;
      const imper = t === 'imper', aff = x => G(imper ? x : avecPron(p, x)), bon = aff(f);
      const qui = imper ? PERS_IMPER[l][p] : PRON[p];
      const faux = [];
      const e = erreur(v, t, p); if(e) faux.push([aff(e), V_ERR[l][t]]);
      // L’autre temps qui ressemble : futur ↔ conditionnel, puis un temps au hasard.
      const proches = t === 'fut' ? ['cond'] : t === 'cond' ? ['fut'] : [];
      for(const t2 of proches.concat(melange(r, TOUS_T.filter(x => x !== t)))){ if(imper) break; const f2 = forme(v, t2, p); if(f2 && f2 !== f){ faux.push([aff(f2), l === 'fr' ? 'Ça, c’est ' + TT.nom[t2] + ', pas ' + TT.nom[t] + '. ⏳' : l === 'en' ? 'That is ' + TT.nom[t2] + ', not ' + TT.nom[t] + '. ⏳' : 'Eso es ' + TT.nom[t2] + ', no ' + TT.nom[t] + '. ⏳']); break; } }
      for(const q of melange(r, pers.filter(x => x !== p))){ const f3 = forme(v, t, q); if(f3 && f3 !== f){
        faux.push([aff(f3), imper ? (l === 'fr' ? 'Cette forme correspond à une autre personne : ici, on veut la ' + qui + '. 🎯' : l === 'en' ? 'This form belongs to another person: here we want the ' + qui + '. 🎯' : 'Esta forma corresponde a otra persona: aquí se pide la ' + qui + '. 🎯') : l === 'fr' ? 'Ta réponse a pris la terminaison d’une autre personne que ' + G(qui) + '. 🎯' : l === 'en' ? 'Your answer took the ending of a person other than ' + G(qui) + '. 🎯' : 'Tu respuesta tomó la terminación de una persona distinta de ' + G(qui) + '. 🎯']); if(faux.length >= 4) break; } }
      if(imper) for(const q of [1, 3, 4]){ const fp = forme(v, 'pres', q); if(fp && fp !== f) faux.push([G(fp), l === 'fr' ? 'Ça, c’est le présent avec un sujet ; à l’impératif, la forme peut changer. ⏳' : l === 'en' ? 'That is the present tense with a subject; in the imperative the form can change. ⏳' : 'Eso es el presente con sujeto; en imperativo la forma puede cambiar. ⏳']); }
      const q = Qg(l, imper ? (l === 'fr' ? 'Conjugue ' + G(v) + ' ' + TT.dans[t] + ', à la ' + qui + '.' : l === 'en' ? 'Conjugate ' + G(v) + ' ' + TT.dans[t] + ', ' + qui + '.' : 'Conjuga ' + G(v) + ' ' + TT.dans[t] + ', ' + qui + '.')
        : (l === 'fr' ? 'Conjugue ' + G(v) + ' ' + TT.dans[t] + ' avec ' + G(PRON[p]) + '.' : l === 'en' ? 'Conjugate ' + G(v) + ' ' + TT.dans[t] + ' with ' + G(PRON[p]) + '.' : 'Conjuga ' + G(v) + ' ' + TT.dans[t] + ' con ' + G(PRON[p]) + '.'),
        bon, faux, REGLE_T[l][t] + (l === 'fr' ? ' Ici : ' : l === 'en' ? ' Here: ' : ' Aquí: ') + bon + '.');
      if(q.faux.length >= 2) return q;
    }
    return null;
  }

  // ═════════════════ 2. ACCORDS ═════════════════
  const SUJETS = [['Le chien', 0], ['Les oiseaux', 1], ['Mon frère et ma sœur', 1], ['Léa', 0], ['Ma grand-mère', 0], ['Les élèves de la classe', 1], ['Le chat des voisins', 0],
    ['Les feuilles de l’arbre', 1], ['Le boulanger du quartier', 0], ['Mes cousines', 1], ['La maîtresse', 0], ['Les nuages gris', 1], ['Le bus de l’école', 0], ['Les joueurs de l’équipe', 1]];
  const VSUJ = [['regarder', 'par la fenêtre'], ['avancer', 'lentement'], ['arriver', 'ce matin'], ['passer', 'devant l’école'], ['rester', 'près de la porte'], ['tourner', 'au coin de la rue'],
    ['grandir', 'très vite'], ['bondir', 'soudain'], ['ralentir', 'au virage'], ['sauter', 'par-dessus la flaque']];
  const NOMS = [['fleur', 'fleurs', 'f'], ['chat', 'chats', 'm'], ['maison', 'maisons', 'f'], ['livre', 'livres', 'm'], ['robe', 'robes', 'f'], ['ballon', 'ballons', 'm'], ['voiture', 'voitures', 'f'],
    ['cheval', 'chevaux', 'm'], ['jardin', 'jardins', 'm'], ['table', 'tables', 'f'], ['pomme', 'pommes', 'f'], ['chemise', 'chemises', 'f'], ['manteau', 'manteaux', 'm'], ['valise', 'valises', 'f']];
  const ADJS = [[['petit', 'petite', 'petits', 'petites'], 1], [['grand', 'grande', 'grands', 'grandes'], 1], [['gros', 'grosse', 'gros', 'grosses'], 1], [['joli', 'jolie', 'jolis', 'jolies'], 1],
    [['long', 'longue', 'longs', 'longues'], 1], [['nouveau', 'nouvelle', 'nouveaux', 'nouvelles'], 1], [['beau', 'belle', 'beaux', 'belles'], 1],
    [['noir', 'noire', 'noirs', 'noires'], 0], [['vert', 'verte', 'verts', 'vertes'], 0], [['blanc', 'blanche', 'blancs', 'blanches'], 0], [['léger', 'légère', 'légers', 'légères'], 0],
    [['gris', 'grise', 'gris', 'grises'], 0], [['bleu', 'bleue', 'bleus', 'bleues'], 0], [['neuf', 'neuve', 'neufs', 'neuves'], 0]];
  const PLUR = [['un', 'cheval', 'chevaux', ['chevals', 'chevaus'], 'al'], ['un', 'journal', 'journaux', ['journals', 'journales'], 'al'], ['un', 'animal', 'animaux', ['animals', 'animales'], 'al'],
    ['un', 'bal', 'bals', ['baux', 'bales'], 'als'], ['un', 'festival', 'festivals', ['festivaux', 'festivales'], 'als'], ['un', 'carnaval', 'carnavals', ['carnavaux', 'carnavales'], 'als'],
    ['un', 'bateau', 'bateaux', ['bateaus', 'bateauxs'], 'eau'], ['un', 'château', 'châteaux', ['châteaus', 'châteauxs'], 'eau'], ['un', 'jeu', 'jeux', ['jeus', 'jeuxs'], 'eu'],
    ['un', 'cheveu', 'cheveux', ['cheveus', 'chevaux'], 'eu'], ['un', 'pneu', 'pneus', ['pneux', 'pneuxs'], 'pneu'], ['un', 'bijou', 'bijoux', ['bijous', 'bijouxs'], 'oux'],
    ['un', 'genou', 'genoux', ['genous', 'genouxs'], 'oux'], ['un', 'caillou', 'cailloux', ['caillous', 'caillouxs'], 'oux'], ['un', 'hibou', 'hiboux', ['hibous', 'hibouxs'], 'oux'],
    ['un', 'clou', 'clous', ['cloux', 'clouxs'], 'ous'], ['un', 'trou', 'trous', ['troux', 'trouxs'], 'ous'], ['un', 'travail', 'travaux', ['travails', 'travailles'], 'ail'],
    ['un', 'vitrail', 'vitraux', ['vitrails', 'vitrailles'], 'ail'], ['un', 'éventail', 'éventails', ['éventaux', 'éventailles'], 'ails'], ['un', 'nez', 'nez', ['nezs', 'nezes'], 'sxz'],
    ['un', 'prix', 'prix', ['prixs', 'prixes'], 'sxz'], ['une', 'souris', 'souris', ['sourises', 'sourisses'], 'sxz']];
  const R_PLUR = {
    fr:{ al:'Les noms en -al font -aux au pluriel : un journal, des journaux. 📰', als:'Exception : « bal », « carnaval », « festival », « chacal » et « récital » prennent seulement un -s. 🎉',
      eau:'Les noms en -eau prennent un -x au pluriel : un bateau, des bateaux. ⛵', eu:'Les noms en -eu prennent un -x au pluriel : un jeu, des jeux. 🎲', pneu:'Exception : « pneu » et « bleu » prennent un -s : des pneus. 🛞',
      oux:'Sept noms en « -ou » prennent un -x : « bijou, caillou, chou, genou, hibou, joujou, pou ». 🦉', ous:'Les noms en « -ou » prennent un -s, sauf les sept en « -oux » (« bijou, caillou, chou, genou, hibou, joujou, pou »). 🔩',
      ail:'Quelques noms en -ail font -aux : « travail, vitrail, corail, émail ». 🛠️', ails:'La plupart des noms en -ail prennent simplement un -s : des éventails, des détails. 🪭',
      sxz:'Un nom qui finit déjà par -s, -x ou -z ne change pas au pluriel : un nez, des nez. 👃', meme:'Au pluriel, le nom change aussi (sauf s’il finit déjà par -s, -x ou -z). ➕' },
    en:{ al:'Nouns ending in -al become -aux in the plural: « un journal, des journaux ». 📰', als:'Exception: « bal », « carnaval », « festival », « chacal » and « récital » just take an -s. 🎉',
      eau:'Nouns ending in -eau take an -x in the plural: « un bateau, des bateaux ». ⛵', eu:'Nouns ending in -eu take an -x in the plural: « un jeu, des jeux ». 🎲', pneu:'Exception: « pneu » and « bleu » take an -s: « des pneus ». 🛞',
      oux:'Seven nouns ending in « -ou » take an -x: « bijou, caillou, chou, genou, hibou, joujou, pou ». 🦉', ous:'Nouns ending in « -ou » take an -s, except the seven in « -oux » (« bijou, caillou, chou, genou, hibou, joujou, pou »). 🔩',
      ail:'A few nouns ending in -ail become -aux: « travail, vitrail, corail, émail ». 🛠️', ails:'Most nouns ending in -ail simply take an -s: « des éventails, des détails ». 🪭',
      sxz:'A noun already ending in -s, -x or -z does not change in the plural: « un nez, des nez ». 👃', meme:'In the plural the noun changes too (unless it already ends in -s, -x or -z). ➕' },
    es:{ al:'Los sustantivos en -al hacen -aux en plural: « un journal, des journaux ». 📰', als:'Excepción: « bal », « carnaval », « festival », « chacal » y « récital » solo llevan una -s. 🎉',
      eau:'Los sustantivos en -eau llevan una -x en plural: « un bateau, des bateaux ». ⛵', eu:'Los sustantivos en -eu llevan una -x en plural: « un jeu, des jeux ». 🎲', pneu:'Excepción: « pneu » y « bleu » llevan una -s: « des pneus ». 🛞',
      oux:'Siete sustantivos en « -ou » llevan una -x: « bijou, caillou, chou, genou, hibou, joujou, pou ». 🦉', ous:'Los sustantivos en « -ou » llevan una -s, salvo los siete en « -oux » (« bijou, caillou, chou, genou, hibou, joujou, pou »). 🔩',
      ail:'Algunos sustantivos en -ail hacen -aux: « travail, vitrail, corail, émail ». 🛠️', ails:'La mayoría de los sustantivos en -ail solo llevan una -s: « des éventails, des détails ». 🪭',
      sxz:'Un sustantivo que ya termina en -s, -x o -z no cambia en plural: « un nez, des nez ». 👃', meme:'En plural el sustantivo también cambia (salvo si ya termina en -s, -x o -z). ➕' }
  };
  const ACC = {
    fr:{ sv:(inf, s, c) => 'Choisis la bonne forme du verbe ' + G(inf) + ' au présent : « ' + s + ' … ' + c + '. »', svR:(s, n, b) => 'Le verbe s’accorde avec son sujet : on le trouve en demandant « qui est-ce qui … ? ». Ici, le sujet ' + G(s) + ' est au ' + (n ? 'pluriel' : 'singulier') + ', donc ' + b + '.',
      vPl:'Le sujet est au pluriel : le verbe se termine par -nt. 👥', vSg:'Le sujet est au singulier : pas de -nt à la fin du verbe. 👤', vTu:'La terminaison -s va avec « tu », pas avec ce sujet. ✋', vVous:'La terminaison -ez va avec « vous », pas avec ce sujet. 🙋',
      adj:(ms, gr) => 'Accorde l’adjectif ' + G(ms) + ' : ' + G(gr), genre:g => g === 'f' ? 'féminin' : 'masculin', nombre:n => n ? 'pluriel' : 'singulier',
      vG:(nom, g) => 'Le nom ' + G(nom) + ' est ' + (g === 'f' ? 'féminin' : 'masculin') + ' : l’adjectif aussi. 🏷️', vN:n => 'Le groupe est au ' + (n ? 'pluriel' : 'singulier') + ' : l’adjectif aussi. 🔢', vGN:'Ni le genre ni le nombre ne vont avec le nom. 🔍',
      adjR:(nom, g, n, b) => 'L’adjectif s’accorde en genre et en nombre avec le nom qu’il qualifie : ' + G(nom) + ' est ' + (g === 'f' ? 'féminin' : 'masculin') + ' ' + (n ? 'pluriel' : 'singulier') + ', donc ' + b + '.',
      pl:(d, s) => 'Quel est le pluriel de « ' + d + ' ' + s + ' » ?' },
    en:{ sv:(inf, s, c) => 'Choose the right form of the verb ' + G(inf) + ' in the present tense: « ' + s + ' … ' + c + '. »', svR:(s, n, b) => 'The verb agrees with its subject: find it by asking « qui est-ce qui … ? ». Here the subject ' + G(s) + ' is ' + (n ? 'plural' : 'singular') + ', so ' + b + '.',
      vPl:'The subject is plural: the verb ends in -nt. 👥', vSg:'The subject is singular: no -nt at the end of the verb. 👤', vTu:'The -s ending goes with « tu », not with this subject. ✋', vVous:'The -ez ending goes with « vous », not with this subject. 🙋',
      adj:(ms, gr) => 'Make the adjective ' + G(ms) + ' agree: ' + G(gr), vG:(nom, g) => 'The noun ' + G(nom) + ' is ' + (g === 'f' ? 'feminine' : 'masculine') + ': so is the adjective. 🏷️', vN:n => 'The group is ' + (n ? 'plural' : 'singular') + ': so is the adjective. 🔢', vGN:'Neither the gender nor the number matches the noun. 🔍',
      adjR:(nom, g, n, b) => 'An adjective agrees in gender and number with the noun it describes: ' + G(nom) + ' is ' + (g === 'f' ? 'feminine' : 'masculine') + ' ' + (n ? 'plural' : 'singular') + ', so ' + b + '.',
      pl:(d, s) => 'What is the plural of « ' + d + ' ' + s + ' »?' },
    es:{ sv:(inf, s, c) => 'Elige la forma correcta del verbo ' + G(inf) + ' en presente: « ' + s + ' … ' + c + '. »', svR:(s, n, b) => 'El verbo concuerda con su sujeto: se encuentra preguntando « qui est-ce qui … ? ». Aquí el sujeto ' + G(s) + ' está en ' + (n ? 'plural' : 'singular') + ', así que ' + b + '.',
      vPl:'El sujeto está en plural: el verbo termina en -nt. 👥', vSg:'El sujeto está en singular: el verbo no termina en -nt. 👤', vTu:'La terminación -s va con « tu », no con este sujeto. ✋', vVous:'La terminación -ez va con « vous », no con este sujeto. 🙋',
      adj:(ms, gr) => 'Concuerda el adjetivo ' + G(ms) + ': ' + G(gr), vG:(nom, g) => 'El sustantivo ' + G(nom) + ' es ' + (g === 'f' ? 'femenino' : 'masculino') + ': el adjetivo también. 🏷️', vN:n => 'El grupo está en ' + (n ? 'plural' : 'singular') + ': el adjetivo también. 🔢', vGN:'Ni el género ni el número concuerdan con el sustantivo. 🔍',
      adjR:(nom, g, n, b) => 'El adjetivo concuerda en género y número con el sustantivo al que acompaña: ' + G(nom) + ' es ' + (g === 'f' ? 'femenino' : 'masculino') + ' ' + (n ? 'plural' : 'singular') + ', así que ' + b + '.',
      pl:(d, s) => '¿Cuál es el plural de « ' + d + ' ' + s + ' »?' }
  };
  function genAccords(r, niveau, lang, o){
    const l = L3(lang), A = ACC[l], x = (o && o.type in { sv:.1, adj:.5, pl:.9 } ? { sv:.1, adj:.5, pl:.9 }[o.type] : r());
    if(x < .4){
      const [s, n] = pick(r, SUJETS), [v, c] = pick(r, VSUJ), bon = G(forme(v, 'pres', n ? 5 : 2));
      return Qg(l, A.sv(v, s, c), bon, melange(r, [[G(forme(v, 'pres', n ? 2 : 5)), n ? A.vPl : A.vSg], [G(forme(v, 'pres', 1)), A.vTu], [G(forme(v, 'pres', 4)), A.vVous]]), A.svR(s, n, bon));
    }
    if(x < .75){
      const [nom, pl, g] = pick(r, NOMS), [fo, avant] = pick(r, ADJS), n = r() < .5 ? 1 : 0;
      const det = n ? pick(r, ['les', 'mes', 'ces']) : g === 'f' ? pick(r, ['une', 'la', 'ma']) : pick(r, ['un', 'le', 'mon']);
      const mot = n ? pl : nom, gr = det + ' ' + (avant ? '… ' + mot : mot + ' …'), k = (n ? 2 : 0) + (g === 'f' ? 1 : 0), bon = G(fo[k]);
      const faux = [0, 1, 2, 3].filter(i => i !== k).map(i => { const gOk = (i % 2) === (k % 2), nOk = (i >> 1) === (k >> 1); return [G(fo[i]), gOk ? A.vN(n) : nOk ? A.vG(mot, g) : A.vGN]; });
      return Qg(l, A.adj(fo[0], gr), bon, melange(r, faux), A.adjR(mot, g, n, bon));
    }
    const [d, s, p, mauvais, cle] = pick(r, PLUR), R = R_PLUR[l], bon = G('des ' + p);
    const faux = mauvais.map(m => [G('des ' + m), R[cle]]); if(s !== p) faux.push([G('des ' + s), R.meme]);
    return Qg(l, A.pl(d, s), bon, melange(r, faux), R[cle].replace(/ \S+$/, ''));
  }

  // ═════════════════ 3. HOMOPHONES ═════════════════
  const H = {
    a:{ o:['a', 'à', 'as'], s:[['Mon cousin … un chien noir.', 'a'], ['Léa … mangé une pomme.', 'a'], ['Il … froid ce matin.', 'a'], ['Elle … perdu son écharpe.', 'a'], ['Paul … trois sœurs.', 'a'],
      ['Nous allons … la plage.', 'à'], ['Il habite … Marseille.', 'à'], ['Je joue … la marelle.', 'à'], ['C’est une machine … laver.', 'à'], ['Elle pense … ses vacances.', 'à'], ['J’aime la tarte … la fraise.', 'à']] },
    et:{ o:['et', 'est', 'es'], s:[['Le chat … le chien dorment.', 'et'], ['J’aime les pommes … les poires.', 'et'], ['Il pleut … il fait froid.', 'et'], ['Prends ton sac … ton manteau.', 'et'], ['Léa … Tom jouent au ballon.', 'et'],
      ['Le ciel … tout bleu.', 'est'], ['Ma sœur … en CM2.', 'est'], ['Ce livre … passionnant.', 'est'], ['Mon oncle … parti tôt.', 'est'], ['La soupe … chaude.', 'est']] },
    son:{ o:['son', 'sont'], s:[['Lucas range … cartable.', 'son'], ['Elle cherche … stylo.', 'son'], ['Le chien mange dans … bol.', 'son'], ['Inès promène … chien.', 'son'],
      ['Les enfants … dans la cour.', 'sont'], ['Mes amis … très gentils.', 'sont'], ['Les pommes … mûres.', 'sont'], ['Où … mes lunettes ?', 'sont'], ['Le boulanger ouvre … magasin.', 'son'], ['Léo a oublié … manteau.', 'son'], ['Ma tante lave … vélo.', 'son'], ['Le bébé serre … doudou.', 'son'], ['Les fleurs … fanées.', 'sont'], ['Mes chaussures … trop petites.', 'sont'], ['Ils … partis en vacances.', 'sont'], ['Les rues … mouillées.', 'sont']] },
    on:{ o:['on', 'ont'], s:[['Ce soir, … va au cinéma.', 'on'], ['Demain, … partira tôt.', 'on'], ['Dans la cour, … joue à chat.', 'on'], ['Le soir, … entend les grillons.', 'on'],
      ['Mes parents … une voiture verte.', 'ont'], ['Les élèves … fini leur travail.', 'ont'], ['Ils … faim.', 'ont'], ['Les oiseaux … construit un nid.', 'ont'], ['Ici, … parle doucement.', 'on'], ['… frappe à la porte !', 'on'], ['En hiver, … met un bonnet.', 'on'], ['Quand … a faim, on mange.', 'on'], ['Mes amis … gagné le match.', 'ont'], ['Les chats … griffé le canapé.', 'ont'], ['Tes sœurs … raison.', 'ont'], ['Les voisins … repeint leur porte.', 'ont']] },
    ou:{ o:['ou', 'où'], s:[['Tu veux du jus … de l’eau ?', 'ou'], ['Il viendra lundi … mardi.', 'ou'], ['Tu préfères le rouge … le bleu ?', 'ou'],
      ['Dis-moi … tu habites.', 'où'], ['La ville … je suis né est petite.', 'où'], ['Je sais … est la clé.', 'où'], ['Le jour … il a neigé, l’école était fermée.', 'où'], ['Tu viens à pied … à vélo ?', 'ou'], ['Je lis un livre … une BD.', 'ou'], ['Mets ton pull … ton gilet.', 'ou'], ['C’est oui … c’est non ?', 'ou'], ['… vas-tu ?', 'où'], ['… as-tu rangé tes clés ?', 'où'], ['La maison … vit mamie est jolie.', 'où'], ['D’… viens-tu ?', 'où']] },
    ces:{ o:['ces', 'ses', 'c’est'], s:[['Regarde … beaux nuages !', 'ces'], ['Qui a laissé … chaussures ici ?', 'ces'], ['J’adore … montagnes enneigées.', 'ces'],
      ['Tom range … jouets.', 'ses'], ['Elle a perdu … gants.', 'ses'], ['Le roi parle à … soldats.', 'ses'], ['Pour moi, … le meilleur gâteau.', 'c’est'], ['Vite, … l’heure de partir !', 'c’est'], ['… crayons-là sont à moi.', 'ces'], ['… fleurs-ci sentent bon.', 'ces'], ['Lina prête … propres feutres à Sam.', 'ses'], ['Chaque oiseau nourrit … petits.', 'ses'], ['Le chat lèche … pattes.', 'ses'], ['… mon meilleur ami.', 'c’est'], ['Regarde, … la mer !', 'c’est'], ['… difficile, mais j’y arrive.', 'c’est']] },
    leur:{ o:['leur', 'leurs'], s:[['Je … ai donné un conseil.', 'leur'], ['Les élèves rangent … cahiers.', 'leurs'], ['Mes voisins promènent … chien.', 'leur'], ['Nous … parlons souvent.', 'leur'],
      ['Les oiseaux nourrissent … petits.', 'leurs'], ['Mes cousins ont vendu … maison.', 'leur'], ['Il … montre ses dessins.', 'leur'], ['Les joueurs saluent … supporters.', 'leurs'], ['Les enfants mettent … bottes.', 'leurs'], ['Je … ai écrit une carte.', 'leur'], ['Mes parents lavent … voiture.', 'leur'], ['Les filles prennent … vélos.', 'leurs'], ['Tu … as prêté ton ballon ?', 'leur'], ['Les fermiers soignent … vaches.', 'leurs'], ['Elle … sourit gentiment.', 'leur'], ['Les élèves ouvrent … livres.', 'leurs']] },
    ce:{ o:['ce', 'se'], s:[['Regarde … bateau !', 'ce'], ['Il … lave les mains.', 'se'], ['Je n’aime pas … film.', 'ce'], ['Les enfants … cachent derrière l’arbre.', 'se'],
      ['Tout … que tu dis est vrai.', 'ce'], ['Elle … promène au bord du lac.', 'se'], ['Où est … livre ?', 'ce'], ['Les chats … disputent souvent.', 'se'], ['… matin, il pleut.', 'ce'], ['Tu as vu … chien ?', 'ce'], ['… n’est pas grave.', 'ce'], ['J’aime … jardin.', 'ce'], ['Il … brosse les dents.', 'se'], ['Mes amis … retrouvent au parc.', 'se'], ['Elle … coiffe devant le miroir.', 'se'], ['Le soleil … lève tôt.', 'se']] },
    cest:{ o:['c’est', 's’est', 'ces'], s:[['Aujourd’hui, … une belle journée.', 'c’est'], ['Le chat … caché sous le lit.', 's’est'], ['Ma sœur … levée tôt.', 's’est'], ['Maintenant, … à toi de jouer.', 'c’est'],
      ['Il … trompé de chemin.', 's’est'], ['Allez, … le moment de partir.', 'c’est'], ['Tom … endormi sur le canapé.', 's’est'], ['Léa … coupée au doigt.', 's’est'], ['Le vase … cassé en tombant.', 's’est'], ['Mon frère … lavé les mains.', 's’est'], ['… ton tour !', 'c’est'], ['Ici, … calme.', 'c’est'], ['… la fête ce soir !', 'c’est'], ['Je crois que … fini.', 'c’est'], ['… super, merci !', 'c’est']] },
    la:{ o:['la', 'là', 'l’a'], s:[['Range … boîte sur l’étagère.', 'la'], ['Ton livre est …, sur la table.', 'là'], ['Le chat est …, sous la chaise.', 'là'], ['Cette lettre, Léa … écrite hier.', 'l’a'],
      ['Ton manteau, papa … rangé.', 'l’a'], ['J’ouvre … fenêtre.', 'la'], ['Ce gâteau, Tom … mangé en entier.', 'l’a'], ['Je suis … depuis une heure.', 'là'], ['Prends … clé du garage.', 'la'], ['Ferme … porte, s’il te plaît.', 'la'], ['Mets-le …, près du lit.', 'là'], ['Reste …, je reviens.', 'là'], ['Ce dessin, maman … affiché.', 'l’a'], ['La balle, Paul … lancée loin.', 'l’a'], ['Cette chanson, Inès … apprise par cœur.', 'l’a'], ['Ma tante … déjà vu.', 'l’a']] },
    quel:{ o:['quel', 'quelle', 'qu’elle'], s:[['… heure est-il ?', 'quelle'], ['… beau temps !', 'quel'], ['Je pense … viendra demain.', 'qu’elle'], ['… livre préfères-tu ?', 'quel'],
      ['Il faut … range sa chambre.', 'qu’elle'], ['… surprise !', 'quelle'], ['Je crois … a raison.', 'qu’elle'], ['… est ton plat préféré ?', 'quel'], ['… âge as-tu ?', 'quel'], ['… jour sommes-nous ?', 'quel'], ['… couleur préfères-tu ?', 'quelle'], ['… chance tu as !', 'quelle'], ['Dans … ville habites-tu ?', 'quelle'], ['Je sais … est malade.', 'qu’elle'], ['Il dit … chante bien.', 'qu’elle'], ['J’espère … va mieux.', 'qu’elle']] },
    peu:{ o:['peu', 'peut', 'peux'], s:[['Il … venir ce soir.', 'peut'], ['J’ai un … froid.', 'peu'], ['Tu … m’aider ?', 'peux'], ['Elle mange très … le soir.', 'peu'], ['Je … courir vite.', 'peux'],
      ['On … partir maintenant.', 'peut'], ['Il reste … de pain.', 'peu'], ['Ce chien … sauter très haut.', 'peut'], ['Tu … venir avec nous.', 'peux'], ['Je ne … pas dormir.', 'peux'], ['Mets un … de sel.', 'peu'], ['Il a … dormi cette nuit.', 'peu'], ['Ma sœur … nager sans bouée.', 'peut'], ['Qui … répondre ?', 'peut'], ['Attends un …, j’arrive.', 'peu'], ['Est-ce que je … entrer ?', 'peux']] },
    sans:{ o:['sans', 's’en', 'cent'], s:[['Il est parti … son sac.', 'sans'], ['Ce vélo coûte … euros.', 'cent'], ['Elle … va en courant.', 's’en'], ['Je bois mon thé … sucre.', 'sans'],
      ['Il y a … élèves dans l’école.', 'cent'], ['Le chat … est allé.', 's’en'], ['Il … souvient très bien.', 's’en'], ['Il sort … parapluie.', 'sans'], ['Elle écrit … faute.', 'sans'], ['On ne part pas … toi !', 'sans'], ['Ce livre a … pages.', 'cent'], ['Il a couru … mètres.', 'cent'], ['Mon grand-père a presque … ans.', 'cent'], ['Le chat … va par la fenêtre.', 's’en'], ['Elle … moque.', 's’en']] }
  };
  const H_CM1 = ['a', 'et', 'son', 'on', 'ou', 'ces'], H_CM2 = ['leur', 'ce', 'cest', 'la', 'quel', 'peu', 'sans', 'ces', 'on'];
  const AST = {
    fr:{ 'a':'c’est le verbe avoir : on peut dire « avait » à la place.', 'à':'c’est une préposition : on ne peut pas dire « avait » à la place.', 'as':'c’est le verbe avoir avec « tu ».',
      'et':'il relie deux mots ou deux idées : on peut dire « et puis ».', 'est':'c’est le verbe être : on peut dire « était » à la place.', 'es':'c’est le verbe être avec « tu ».',
      'son':'il est devant un nom : on peut dire « mon » à la place.', 'sont':'c’est le verbe être : on peut dire « étaient » à la place.',
      'on':'c’est un pronom sujet : on peut dire « il » à la place.', 'ont':'c’est le verbe avoir : on peut dire « avaient » à la place.',
      'ou':'on peut dire « ou bien » : il marque un choix.', 'où':'il indique un lieu ou un moment : on ne peut pas dire « ou bien ».',
      'ces':'il montre : au singulier, on dirait « ce » ou « cette ».', 'ses':'il marque la possession : au singulier, on dirait « son » ou « sa ».', 'c’est':'on peut dire « cela est » à la place.',
      's’est':'il est devant un verbe pronominal : au présent, on dirait « se » (il se cache).',
      'leur':'devant un verbe, « leur » ne prend jamais de -s, et devant un nom singulier non plus.', 'leurs':'devant un nom au pluriel, on écrit « leurs ».',
      'ce':'devant un nom, il montre : on peut dire « cette » ou « ces » à la place.', 'se':'devant un verbe, c’est un pronom : avec « je », on dirait « me » (je me lave).',
      'la':'c’est un déterminant devant un nom : on peut dire « une » à la place.', 'là':'il indique un lieu : on peut dire « ici » à la place.', 'l’a':'on peut dire « l’avait » à la place.',
      'quel':'devant un nom masculin singulier, on écrit « quel ».', 'quelle':'devant un nom féminin singulier, on écrit « quelle ».', 'qu’elle':'on peut dire « qu’il » à la place.',
      'peu':'on peut dire « pas beaucoup » à la place.', 'peut':'c’est le verbe pouvoir avec « il », « elle » ou « on » : on peut dire « pouvait ».', 'peux':'c’est le verbe pouvoir avec « je » ou « tu ».',
      'sans':'il veut dire le contraire de « avec ».', 's’en':'on peut dire « m’en » à la place (je m’en vais).', 'cent':'c’est le nombre 100.' },
    en:{ 'a':'it is the verb « avoir »: you can say « avait » instead.', 'à':'it is a preposition: you cannot say « avait » instead.', 'as':'it is the verb « avoir » with « tu ».',
      'et':'it links two words or two ideas: you can say « et puis ».', 'est':'it is the verb « être »: you can say « était » instead.', 'es':'it is the verb « être » with « tu ».',
      'son':'it comes before a noun: you can say « mon » instead.', 'sont':'it is the verb « être »: you can say « étaient » instead.',
      'on':'it is a subject pronoun: you can say « il » instead.', 'ont':'it is the verb « avoir »: you can say « avaient » instead.',
      'ou':'you can say « ou bien »: it shows a choice.', 'où':'it shows a place or a moment: you cannot say « ou bien ».',
      'ces':'it points things out: in the singular you would say « ce » or « cette ».', 'ses':'it shows possession: in the singular you would say « son » or « sa ».', 'c’est':'you can say « cela est » instead.',
      's’est':'it comes before a reflexive verb: in the present you would say « se » (« il se cache »).',
      'leur':'before a verb, « leur » never takes an -s, nor before a singular noun.', 'leurs':'before a plural noun, you write « leurs ».',
      'ce':'before a noun, it points: you can say « cette » or « ces » instead.', 'se':'before a verb, it is a pronoun: with « je » you would say « me » (« je me lave »).',
      'la':'it is a determiner before a noun: you can say « une » instead.', 'là':'it shows a place: you can say « ici » instead.', 'l’a':'you can say « l’avait » instead.',
      'quel':'before a masculine singular noun, you write « quel ».', 'quelle':'before a feminine singular noun, you write « quelle ».', 'qu’elle':'you can say « qu’il » instead.',
      'peu':'you can say « pas beaucoup » instead.', 'peut':'it is the verb « pouvoir » with « il », « elle » or « on »: you can say « pouvait ».', 'peux':'it is the verb « pouvoir » with « je » or « tu ».',
      'sans':'it means the opposite of « avec ».', 's’en':'you can say « m’en » instead (« je m’en vais »).', 'cent':'it is the number 100.' },
    es:{ 'a':'es el verbo « avoir »: se puede decir « avait » en su lugar.', 'à':'es una preposición: no se puede decir « avait » en su lugar.', 'as':'es el verbo « avoir » con « tu ».',
      'et':'enlaza dos palabras o dos ideas: se puede decir « et puis ».', 'est':'es el verbo « être »: se puede decir « était » en su lugar.', 'es':'es el verbo « être » con « tu ».',
      'son':'va delante de un sustantivo: se puede decir « mon » en su lugar.', 'sont':'es el verbo « être »: se puede decir « étaient » en su lugar.',
      'on':'es un pronombre sujeto: se puede decir « il » en su lugar.', 'ont':'es el verbo « avoir »: se puede decir « avaient » en su lugar.',
      'ou':'se puede decir « ou bien »: indica una elección.', 'où':'indica un lugar o un momento: no se puede decir « ou bien ».',
      'ces':'señala: en singular se diría « ce » o « cette ».', 'ses':'indica posesión: en singular se diría « son » o « sa ».', 'c’est':'se puede decir « cela est » en su lugar.',
      's’est':'va delante de un verbo pronominal: en presente se diría « se » (« il se cache »).',
      'leur':'delante de un verbo, « leur » nunca lleva -s, ni delante de un sustantivo en singular.', 'leurs':'delante de un sustantivo en plural, se escribe « leurs ».',
      'ce':'delante de un sustantivo, señala: se puede decir « cette » o « ces » en su lugar.', 'se':'delante de un verbo, es un pronombre: con « je » se diría « me » (« je me lave »).',
      'la':'es un determinante delante de un sustantivo: se puede decir « une » en su lugar.', 'là':'indica un lugar: se puede decir « ici » en su lugar.', 'l’a':'se puede decir « l’avait » en su lugar.',
      'quel':'delante de un sustantivo masculino singular, se escribe « quel ».', 'quelle':'delante de un sustantivo femenino singular, se escribe « quelle ».', 'qu’elle':'se puede decir « qu’il » en su lugar.',
      'peu':'se puede decir « pas beaucoup » en su lugar.', 'peut':'es el verbo « pouvoir » con « il », « elle » u « on »: se puede decir « pouvait ».', 'peux':'es el verbo « pouvoir » con « je » o « tu ».',
      'sans':'significa lo contrario de « avec ».', 's’en':'se puede decir « m’en » en su lugar (« je m’en vais »).', 'cent':'es el número 100.' }
  };
  function genHomo(r, niveau, lang, o){
    const l = L3(lang), fam = H[o && o.fam ? o.fam : pick(r, niveau === 'CM2' ? H_CM2 : H_CM1)], [phrase, rep] = pick(r, fam.s), bon = G(rep), A = AST[l];
    const faux = fam.o.filter(o => o !== rep).map(o => [G(o), l === 'fr' ? 'Ta réponse a choisi ' + G(o) + ', mais l’astuce mène à ' + bon + ' : ' + A[rep] + ' 🔁' : l === 'en' ? 'Your answer chose ' + G(o) + ', but the trick leads to ' + bon + ': ' + A[rep] + ' 🔁' : 'Tu respuesta eligió ' + G(o) + ', pero el truco lleva a ' + bon + ': ' + A[rep] + ' 🔁']);
    const en = l === 'fr' ? 'Complète avec le bon homophone : « ' + phrase + ' »' : l === 'en' ? 'Fill in the right homophone: « ' + phrase + ' »' : 'Completa con el homófono correcto: « ' + phrase + ' »';
    const ast = A[rep];
    return Qg(l, en, bon, melange(r, faux), (l === 'fr' ? 'Astuce : on écrit ' : l === 'en' ? 'Trick: write ' : 'Truco: se escribe ') + bon + (l === 'fr' ? ' car ' : l === 'en' ? ' because ' : ' porque ') + ast);
  }

  // ═════════════════ 4. CLASSES DE MOTS (CM1) ═════════════════
  const PHRASES_NAT = ['Le/D petit/A chat/N de/PR Léa/NP dort/V sous/PR la/D table/N .', 'Nous/P mangeons/V souvent/ADV des/D crêpes/N délicieuses/A .', 'Mon/D frère/N joue/V avec/PR ses/D amis/N dans/PR le/D parc/N .',
    'Ce/D vieux/A bateau/N traverse/V lentement/ADV la/D mer/N agitée/A .', 'Paris/NP et/C Lyon/NP sont/V deux/D grandes/A villes/N .', 'Le/D loup/N gris/A court/V très/ADV vite/ADV dans/PR la/D forêt/N .',
    'Chaque/D matin/N , Tom/NP promène/V son/D chien/N .', 'Ils/P écrivent/V une/D longue/A lettre/N à/PR leur/D grand-mère/N .', 'Les/D étoiles/N brillent/V doucement/ADV dans/PR le/D ciel/N noir/A .',
    'Je/P prends/V mon/D parapluie/N car/C il/P pleut/V .', 'Notre/D voisine/N arrose/V ses/D fleurs/N rouges/A .', 'Vous/P partez/V demain/ADV pour/PR Marseille/NP .',
    'La/D maîtresse/N explique/V patiemment/ADV une/D règle/N difficile/A .', 'Mes/D cousins/N arrivent/V ce/D soir/N en/PR train/N .', 'Elle/P aime/V le/D chocolat/N mais/C préfère/V les/D fraises/N .',
    'Le/D jeune/A pompier/N grimpe/V rapidement/ADV sur/PR l’échelle/N .', 'Tu/P dessines/V un/D dragon/N vert/A sur/PR ton/D cahier/N .', 'Hier/ADV , Inès/NP a/V visité/V le/D musée/N .'];
  const CL = {
    fr:{ nom:{ N:'un nom commun', NP:'un nom propre', V:'un verbe', A:'un adjectif', D:'un déterminant', P:'un pronom personnel', PR:'une préposition', ADV:'un adverbe', C:'une conjonction de coordination' },
      d:{ N:'un nom commun désigne une personne, un animal, une chose ou une idée ; on peut mettre « le » ou « un » devant.', NP:'un nom propre désigne une personne ou un lieu précis et prend une majuscule.',
        V:'un verbe se conjugue : il change avec le temps et la personne (je chante, nous chantions).', A:'un adjectif décrit un nom et s’accorde avec lui.', D:'un déterminant se place devant le nom et annonce son genre et son nombre.',
        P:'un pronom personnel remplace un nom ou désigne celui qui parle.', PR:'une préposition introduit un groupe de mots (à, de, dans, sous, avec, pour…) et ne change jamais.',
        ADV:'un adverbe précise le sens d’un verbe ou d’un adjectif et ne change jamais.', C:'une conjonction de coordination relie deux mots ou deux phrases : mais, ou, et, donc, or, ni, car.' },
      q:(ph, w) => 'Dans « ' + ph + ' », quelle est la classe du mot ' + G(w) + ' ?', non:(x, d) => 'Pas ' + x + ' : ' + d + ' 🔍', ici:(w, x, d) => 'Ici, ' + G(w) + ' est ' + x + ' : ' + d },
    en:{ nom:{ N:'a common noun', NP:'a proper noun', V:'a verb', A:'an adjective', D:'a determiner', P:'a personal pronoun', PR:'a preposition', ADV:'an adverb', C:'a coordinating conjunction' },
      d:{ N:'a common noun names a person, an animal, a thing or an idea; you can put « le » or « un » in front of it.', NP:'a proper noun names one particular person or place and takes a capital letter.',
        V:'a verb is conjugated: it changes with the tense and the person (« je chante », « nous chantions »).', A:'an adjective describes a noun and agrees with it.', D:'a determiner comes before the noun and shows its gender and number.',
        P:'a personal pronoun stands for a noun or for the speaker.', PR:'a preposition introduces a group of words (« à », « de », « dans », « sous », « avec »…) and never changes.',
        ADV:'an adverb adds to the meaning of a verb or an adjective and never changes.', C:'a coordinating conjunction links two words or two clauses: « mais », « ou », « et », « donc », « or », « ni », « car ».' },
      q:(ph, w) => 'In « ' + ph + ' », what word class is ' + G(w) + '?', non:(x, d) => 'Not ' + x + ': ' + d + ' 🔍', ici:(w, x, d) => 'Here, ' + G(w) + ' is ' + x + ': ' + d },
    es:{ nom:{ N:'un sustantivo común', NP:'un sustantivo propio', V:'un verbo', A:'un adjetivo', D:'un determinante', P:'un pronombre personal', PR:'una preposición', ADV:'un adverbio', C:'una conjunción coordinante' },
      d:{ N:'un sustantivo común nombra una persona, un animal, una cosa o una idea; se puede poner « le » o « un » delante.', NP:'un sustantivo propio nombra una persona o un lugar concreto y lleva mayúscula.',
        V:'un verbo se conjuga: cambia con el tiempo y la persona (« je chante », « nous chantions »).', A:'un adjetivo describe un sustantivo y concuerda con él.', D:'un determinante va delante del sustantivo e indica su género y su número.',
        P:'un pronombre personal sustituye a un sustantivo o designa a quien habla.', PR:'una preposición introduce un grupo de palabras (« à », « de », « dans », « sous », « avec »…) y nunca cambia.',
        ADV:'un adverbio precisa el sentido de un verbo o de un adjetivo y nunca cambia.', C:'una conjunción coordinante enlaza dos palabras o dos oraciones: « mais », « ou », « et », « donc », « or », « ni », « car ».' },
      q:(ph, w) => 'En « ' + ph + ' », ¿qué clase de palabra es ' + G(w) + '?', non:(x, d) => 'No es ' + x + ': ' + d + ' 🔍', ici:(w, x, d) => 'Aquí, ' + G(w) + ' es ' + x + ': ' + d }
  };
  const PLAUS = { N:['A', 'V', 'NP'], NP:['N', 'A', 'P'], V:['N', 'A', 'ADV'], A:['N', 'ADV', 'V'], D:['P', 'PR', 'A'], P:['D', 'N', 'PR'], PR:['ADV', 'C', 'D'], ADV:['A', 'PR', 'V'], C:['PR', 'ADV', 'V'] };
  const lirePhrase = s => { const toks = s.split(' ').map(t => { const i = t.lastIndexOf('/'); return i > 0 ? [t.slice(0, i), t.slice(i + 1)] : [t, null]; });
    let txt = ''; toks.forEach(([w, tag], i) => { txt += (i === 0 || !tag) ? w : ' ' + w; }); return { toks, txt }; };
  function genNature(r, niveau, lang){
    const l = L3(lang), C = CL[l];
    for(let e = 0; e < 30; e++){
      const { toks, txt } = lirePhrase(pick(r, PHRASES_NAT));
      const mots = toks.filter(t => t[1]);
      const [w, tag] = pick(r, mots);
      if(toks.filter(t => t[0].toLowerCase() === w.toLowerCase()).length !== 1) continue;
      if(txt.includes(' a visité') && (w === 'a' || w === 'visité')) continue;   // forme composée : on ne coupe pas « a visité »
      const faux = PLAUS[tag].map(x => [C.nom[x], C.non(C.nom[x], C.d[x])]);
      return Qg(l, C.q(txt, w), C.nom[tag], melange(r, faux), C.ici(w, C.nom[tag], C.d[tag]));
    }
    return null;
  }

  // ═════════════════ 5. LA PHRASE (CM1) : sujet, verbe, types ═════════════════
  const GROUPES = [[['Le chien de mes voisins', 'aboie', 'toute la nuit'], 0, 1], [['Dans la cour', 'les enfants', 'jouent', 'au ballon'], 1, 2], [['Sur la branche', 'chante', 'un merle'], 2, 1],
    [['Ma petite sœur', 'dessine', 'un dragon', 'sur son cahier'], 0, 1], [['Chaque été', 'nos grands-parents', 'louent', 'une maison', 'près de la mer'], 1, 2], [['Les feuilles des arbres', 'tombent', 'en automne'], 0, 1],
    [['Au fond du jardin', 'pousse', 'un vieux pommier'], 2, 1], [['Le facteur', 'apporte', 'une lettre', 'à ma mère'], 0, 1], [['Demain matin', 'la classe', 'visitera', 'le musée'], 1, 2],
    [['Les élèves de CM1', 'préparent', 'un spectacle', 'pour la fête'], 0, 1], [['Dans le ciel', 'volent', 'des oies sauvages'], 2, 1], [['Le gardien du zoo', 'nourrit', 'les girafes', 'chaque matin'], 0, 1]];
  const phraseDe = (g, s) => { const t = s === 1 ? g[0] + ', ' + g.slice(1).join(' ') : g.join(' '); return t.charAt(0).toUpperCase() + t.slice(1) + '.'; };
  const TYPES = [['Ferme la porte, s’il te plaît.', 'imp'], ['Quelle belle journée !', 'exc'], ['Est-ce que tu viens au parc ?', 'int'], ['Le soleil se couche derrière la colline.', 'dec'],
    ['Range ta chambre avant le dîner.', 'imp'], ['Où as-tu caché le gâteau ?', 'int'], ['Comme ce gâteau est bon !', 'exc'], ['Mon chat dort sur le canapé.', 'dec'], ['Ne cours pas dans le couloir.', 'imp'],
    ['Je n’aime pas les épinards.', 'dec'], ['Quand partons-nous en vacances ?', 'int'], ['Que la mer est belle ce matin !', 'exc']];
  const PH = {
    fr:{ suj:(ph, v) => 'Dans « ' + ph + ' », quel est le sujet du verbe ' + G(v) + ' ?', verbe:ph => 'Dans « ' + ph + ' », quel est le verbe conjugué ?',
      vSuj:'Ce groupe ne fait pas l’action : demande « qui est-ce qui » + verbe pour trouver le sujet. 🔎', vInv:'Attention, le sujet peut être placé après le verbe ! Demande « qui est-ce qui » + verbe. 🔄', vVerbe:'Ce groupe ne se conjugue pas : mets la phrase au passé ou au futur, le verbe est le mot qui change. ⏳',
      rSuj:(s, v) => 'Pour trouver le sujet, on demande « qui est-ce qui ' + v + ' ? » : c’est ' + G(s) + '. Le sujet peut être placé avant ou après le verbe.', rVerbe:v => 'Le verbe conjugué change quand on change le temps de la phrase (hier, demain) : ici, c’est ' + G(v) + '.',
      type:ph => 'Quel est le type de la phrase « ' + ph + ' » ?', t:{ dec:'une phrase déclarative', int:'une phrase interrogative', exc:'une phrase exclamative', imp:'une phrase impérative' },
      td:{ dec:'une phrase déclarative donne une information et finit par un point.', int:'une phrase interrogative pose une question et finit par « ? ».', exc:'une phrase exclamative exprime une émotion et finit par « ! ».', imp:'une phrase impérative donne un ordre ou un conseil, souvent sans sujet écrit.' } },
    en:{ suj:(ph, v) => 'In « ' + ph + ' », what is the subject of the verb ' + G(v) + '?', verbe:ph => 'In « ' + ph + ' », which word is the conjugated verb?',
      vSuj:'This group does not do the action: ask « qui est-ce qui » + verb to find the subject. 🔎', vInv:'Careful, the subject can come after the verb! Ask « qui est-ce qui » + verb. 🔄', vVerbe:'This group is not conjugated: put the sentence in the past or the future, and the verb is the word that changes. ⏳',
      rSuj:(s, v) => 'To find the subject, ask « qui est-ce qui ' + v + ' ? »: it is ' + G(s) + '. The subject can come before or after the verb.', rVerbe:v => 'The conjugated verb changes when you change the tense of the sentence (« hier », « demain »): here it is ' + G(v) + '.',
      type:ph => 'What type of sentence is « ' + ph + ' »?', t:{ dec:'a declarative sentence', int:'an interrogative sentence', exc:'an exclamative sentence', imp:'an imperative sentence' },
      td:{ dec:'a declarative sentence gives information and ends with a full stop.', int:'an interrogative sentence asks a question and ends with « ? ».', exc:'an exclamative sentence expresses a feeling and ends with « ! ».', imp:'an imperative sentence gives an order or advice, often with no written subject.' } },
    es:{ suj:(ph, v) => 'En « ' + ph + ' », ¿cuál es el sujeto del verbo ' + G(v) + '?', verbe:ph => 'En « ' + ph + ' », ¿cuál es el verbo conjugado?',
      vSuj:'Este grupo no realiza la acción: pregunta « qui est-ce qui » + verbo para encontrar el sujeto. 🔎', vInv:'¡Cuidado, el sujeto puede ir detrás del verbo! Pregunta « qui est-ce qui » + verbo. 🔄', vVerbe:'Este grupo no se conjuga: pon la oración en pasado o en futuro; el verbo es la palabra que cambia. ⏳',
      rSuj:(s, v) => 'Para encontrar el sujeto, se pregunta « qui est-ce qui ' + v + ' ? »: es ' + G(s) + '. El sujeto puede ir antes o después del verbo.', rVerbe:v => 'El verbo conjugado cambia al cambiar el tiempo de la oración (« hier », « demain »): aquí es ' + G(v) + '.',
      type:ph => '¿De qué tipo es la oración « ' + ph + ' »?', t:{ dec:'una oración enunciativa', int:'una oración interrogativa', exc:'una oración exclamativa', imp:'una oración imperativa' },
      td:{ dec:'una oración enunciativa da una información y termina en punto.', int:'una oración interrogativa hace una pregunta y termina en « ? ».', exc:'una oración exclamativa expresa una emoción y termina en « ! ».', imp:'una oración imperativa da una orden o un consejo, a menudo sin sujeto escrito.' } }
  };
  function genPhrase(r, niveau, lang, o){
    const l = L3(lang), P = PH[l], x = (o && o.type in { suj:.1, verbe:.5, type:.9 } ? { suj:.1, verbe:.5, type:.9 }[o.type] : r());
    if(x < .45){ const [g, s, v] = pick(r, GROUPES), ph = phraseDe(g, s), inv = s > v;
      const faux = g.filter((_, i) => i !== s && i !== v).map(z => [G(z), inv ? P.vInv : P.vSuj]).concat([[G(g[v]), P.vSuj]]);
      return Qg(l, P.suj(ph, g[v]), G(g[s]), melange(r, faux), P.rSuj(g[s], g[v])); }
    if(x < .65){ const [g, s, v] = pick(r, GROUPES), ph = phraseDe(g, s);
      return Qg(l, P.verbe(ph), G(g[v]), melange(r, g.filter((_, i) => i !== v).map(z => [G(z), P.vVerbe])), P.rVerbe(g[v])); }
    const [ph, t] = pick(r, TYPES);
    const non = l === 'fr' ? 'Pas ' : l === 'en' ? 'Not ' : 'No es ', sep = l === 'fr' ? ' : ' : ': ';
    return Qg(l, P.type(ph), P.t[t], melange(r, ['dec', 'int', 'exc', 'imp'].filter(k => k !== t).map(k => [P.t[k], non + P.t[k] + sep + P.td[k] + ' 🔍'])), P.td[t].charAt(0).toUpperCase() + P.td[t].slice(1));
  }

  // ═════════════════ 6. FONCTIONS (CM2) ═════════════════
  const FONCT = [[['Le jardinier', 'S'], ['arrose', 'V'], ['les rosiers', 'COD'], ['chaque soir', 'CCT']], [['Mon oncle', 'S'], ['parle', 'V'], ['à ses voisins', 'COI']],
    [['Ce matin', 'CCT'], ['les pompiers', 'S'], ['ont éteint', 'V'], ['l’incendie', 'COD'], ['rapidement', 'CCM']], [['La princesse', 'S'], ['semble', 'V'], ['fatiguée', 'ATT']],
    [['Au marché', 'CCL'], ['mes parents', 'S'], ['achètent', 'V'], ['des légumes', 'COD']], [['Les enfants', 'S'], ['obéissent', 'V'], ['à leur maîtresse', 'COI']], [['Le chat', 'S'], ['dort', 'V'], ['sur le canapé', 'CCL']],
    [['Mon grand frère', 'S'], ['deviendra', 'V'], ['pilote', 'ATT']], [['Pendant les vacances', 'CCT'], ['nous', 'S'], ['visitons', 'V'], ['des châteaux', 'COD']], [['Avec patience', 'CCM'], ['la maîtresse', 'S'], ['explique', 'V'], ['la leçon', 'COD']],
    [['Léa', 'S'], ['pense', 'V'], ['à son anniversaire', 'COI']], [['Ces pommes', 'S'], ['sont', 'V'], ['délicieuses', 'ATT']], [['Le bateau', 'S'], ['quitte', 'V'], ['le port', 'COD'], ['à l’aube', 'CCT']],
    [['Tom', 'S'], ['range', 'V'], ['ses affaires', 'COD'], ['dans son casier', 'CCL']], [['En silence', 'CCM'], ['le renard', 'S'], ['traverse', 'V'], ['la prairie', 'COD']], [['Le ciel', 'S'], ['paraît', 'V'], ['menaçant', 'ATT']]];
  const FN = {
    fr:{ n:{ S:'sujet', COD:'complément d’objet direct (COD)', COI:'complément d’objet indirect (COI)', CCL:'complément circonstanciel de lieu', CCT:'complément circonstanciel de temps', CCM:'complément circonstanciel de manière', ATT:'attribut du sujet' },
      d:{ S:'le sujet dit de qui ou de quoi on parle : il répond à « qui est-ce qui ? » et commande l’accord du verbe.', COD:'le COD répond à « qui ? » ou « quoi ? » posé juste après le verbe, sans préposition.', COI:'le COI répond à « à qui ? », « à quoi ? » ou « de quoi ? » : il est introduit par une préposition.',
        CCL:'le complément de lieu dit où ; on peut souvent le déplacer ou le supprimer.', CCT:'le complément de temps dit quand ; on peut souvent le déplacer ou le supprimer.', CCM:'le complément de manière dit comment ; on peut souvent le déplacer ou le supprimer.', ATT:'l’attribut suit un verbe d’état (être, sembler, devenir, paraître…) et donne une caractéristique du sujet.' },
      q:(ph, g) => 'Dans « ' + ph + ' », quelle est la fonction de ' + G(g) + ' ?', non:(x, d) => 'Pas ' + x + ' : ' + d + ' 🔍', ici:(g, x, d) => 'Ici, ' + G(g) + ' est ' + x + ' : ' + d },
    en:{ n:{ S:'subject', COD:'direct object (COD)', COI:'indirect object (COI)', CCL:'adverbial of place (complément de lieu)', CCT:'adverbial of time (complément de temps)', CCM:'adverbial of manner (complément de manière)', ATT:'subject complement (attribut du sujet)' },
      d:{ S:'the subject tells who or what the sentence is about: it answers « qui est-ce qui ? » and controls verb agreement.', COD:'the direct object answers « qui ? » or « quoi ? » asked straight after the verb, with no preposition.', COI:'the indirect object answers « à qui ? », « à quoi ? » or « de quoi ? »: a preposition introduces it.',
        CCL:'the adverbial of place says where; it can often be moved or removed.', CCT:'the adverbial of time says when; it can often be moved or removed.', CCM:'the adverbial of manner says how; it can often be moved or removed.', ATT:'the subject complement follows a linking verb (« être », « sembler », « devenir », « paraître »…) and describes the subject.' },
      q:(ph, g) => 'In « ' + ph + ' », what is the function of ' + G(g) + '?', non:(x, d) => 'Not the ' + x + ': ' + d + ' 🔍', ici:(g, x, d) => 'Here, ' + G(g) + ' is the ' + x + ': ' + d },
    es:{ n:{ S:'sujeto', COD:'complemento directo (COD)', COI:'complemento indirecto (COI)', CCL:'complemento circunstancial de lugar', CCT:'complemento circunstancial de tiempo', CCM:'complemento circunstancial de modo', ATT:'atributo del sujeto (attribut)' },
      d:{ S:'el sujeto indica de quién o de qué se habla: responde a « qui est-ce qui ? » y rige la concordancia del verbo.', COD:'el complemento directo responde a « qui ? » o « quoi ? » justo después del verbo, sin preposición.', COI:'el complemento indirecto responde a « à qui ? », « à quoi ? » o « de quoi ? »: lo introduce una preposición.',
        CCL:'el complemento de lugar dice dónde; a menudo se puede mover o suprimir.', CCT:'el complemento de tiempo dice cuándo; a menudo se puede mover o suprimir.', CCM:'el complemento de modo dice cómo; a menudo se puede mover o suprimir.', ATT:'el atributo sigue a un verbo de estado (« être », « sembler », « devenir », « paraître »…) y da una característica del sujeto.' },
      q:(ph, g) => 'En « ' + ph + ' », ¿qué función tiene ' + G(g) + '?', non:(x, d) => 'No es ' + x + ': ' + d + ' 🔍', ici:(g, x, d) => 'Aquí, ' + G(g) + ' es ' + x + ': ' + d }
  };
  const phraseF = gs => { let t = ''; gs.forEach(([g, f], i) => { t += (i ? ' ' : '') + g + (i === 0 && /^CC/.test(f) ? ',' : ''); }); return t.charAt(0).toUpperCase() + t.slice(1) + '.'; };
  function genFonctions(r, niveau, lang, o){
    const garde = x => x[1] !== 'V' && (!o || !o.f || o.f.includes(x[1]));
    const l = L3(lang), F = FN[l], gs = pick(r, FONCT.filter(z => z.some(garde))), ph = phraseF(gs), [g, f] = pick(r, gs.filter(garde));
    const autres = melange(r, Object.keys(F.n).filter(k => k !== f)).slice(0, 3);
    return Qg(l, F.q(ph, g), F.n[f], autres.map(k => [F.n[k], F.non(F.n[k], F.d[k])]), F.ici(g, F.n[f], F.d[f]));
  }

  // ═════════════════ 7. PHRASE COMPLEXE (CM2) ═════════════════
  const PROPS = [['Le vent souffle sur la plaine.', 1, 'simple'], ['Mon petit frère dort profondément.', 1, 'simple'], ['Chaque soir, les hiboux chassent dans la forêt.', 1, 'simple'],
    ['Le vent souffle et la pluie tombe.', 2, 'coord'], ['Nous partirons tôt car la route est longue.', 2, 'coord'], ['Mon chien aboie mais il ne mord pas.', 2, 'coord'], ['Tu viens avec nous ou tu restes ici ?', 2, 'coord'],
    ['Il pleut, nous restons à la maison.', 2, 'jux'], ['Il fait froid ; mets ton bonnet.', 2, 'jux'], ['Léa lit, Tom dessine, Paul joue du piano.', 3, 'jux'], ['Le chat s’étire, bâille, se rendort.', 3, 'jux'],
    ['Je sais que tu viendras.', 2, 'sub'], ['Quand le soleil se lève, les oiseaux chantent.', 2, 'sub'], ['Le livre que tu m’as prêté est passionnant.', 2, 'sub'], ['La maison où j’habite est ancienne.', 2, 'sub'],
    ['Si tu travailles, tu réussiras.', 2, 'sub'], ['Le chat miaule parce qu’il a faim.', 2, 'sub']];
  const PC = {
    fr:{ nb:ph => 'Combien de propositions y a-t-il dans « ' + ph + ' » ?', n:k => k + (k > 1 ? ' propositions' : ' proposition'), vNb:'Compte les verbes conjugués : chacun forme une proposition. 🔢',
      rNb:(k) => 'Une proposition s’organise autour d’un verbe conjugué : il y a ' + k + ' verbe' + (k > 1 ? 's' : '') + ' conjugué' + (k > 1 ? 's' : '') + ', donc ' + k + (k > 1 ? ' propositions.' : ' proposition (phrase simple).'),
      lien:ph => 'Comment les propositions sont-elles reliées dans « ' + ph + ' » ?', k:{ jux:'elles sont juxtaposées', coord:'elles sont coordonnées', sub:'une principale et une subordonnée', simple:'il n’y a qu’une proposition' },
      kd:{ jux:'des propositions juxtaposées sont séparées par une virgule, un point-virgule ou deux-points.', coord:'des propositions coordonnées sont reliées par mais, ou, et, donc, or, ni, car.', sub:'une subordonnée commence par un mot subordonnant (que, qui, quand, si, où, parce que…) et dépend de la principale.', simple:'une phrase simple n’a qu’un seul verbe conjugué.' } },
    en:{ nb:ph => 'How many clauses are there in « ' + ph + ' »?', n:k => k + (k > 1 ? ' clauses' : ' clause'), vNb:'Count the conjugated verbs: each one makes a clause. 🔢',
      rNb:(k) => 'A clause is built around a conjugated verb: there ' + (k > 1 ? 'are ' + k + ' conjugated verbs, so ' + k + ' clauses.' : 'is 1 conjugated verb, so 1 clause (a simple sentence).'),
      lien:ph => 'How are the clauses linked in « ' + ph + ' »?', k:{ jux:'they are juxtaposed', coord:'they are coordinated', sub:'a main clause and a subordinate clause', simple:'there is only one clause' },
      kd:{ jux:'juxtaposed clauses are separated by a comma, a semicolon or a colon.', coord:'coordinated clauses are linked by « mais », « ou », « et », « donc », « or », « ni », « car ».', sub:'a subordinate clause starts with a subordinating word (« que », « qui », « quand », « si », « où », « parce que »…) and depends on the main clause.', simple:'a simple sentence has only one conjugated verb.' } },
    es:{ nb:ph => '¿Cuántas proposiciones hay en « ' + ph + ' »?', n:k => k + (k > 1 ? ' proposiciones' : ' proposición'), vNb:'Cuenta los verbos conjugados: cada uno forma una proposición. 🔢',
      rNb:(k) => 'Una proposición se organiza en torno a un verbo conjugado: hay ' + k + (k > 1 ? ' verbos conjugados, así que ' + k + ' proposiciones.' : ' verbo conjugado, así que 1 proposición (oración simple).'),
      lien:ph => '¿Cómo se unen las proposiciones en « ' + ph + ' »?', k:{ jux:'están yuxtapuestas', coord:'están coordinadas', sub:'una principal y una subordinada', simple:'solo hay una proposición' },
      kd:{ jux:'las proposiciones yuxtapuestas se separan con una coma, un punto y coma o dos puntos.', coord:'las proposiciones coordinadas se unen con « mais », « ou », « et », « donc », « or », « ni », « car ».', sub:'una subordinada empieza por una palabra subordinante (« que », « qui », « quand », « si », « où », « parce que »…) y depende de la principal.', simple:'una oración simple solo tiene un verbo conjugado.' } }
  };
  function genComplexe(r, niveau, lang, o){
    const l = L3(lang), P = PC[l], [ph, k, t] = pick(r, o && o.type === 'lien' ? PROPS.filter(z => z[2] !== 'simple') : PROPS);
    if(!(o && o.type === 'lien') && (t === 'simple' || (o && o.type === 'nb') || r() < .45)) return Qg(l, P.nb(ph), P.n(k), melange(r, [1, 2, 3, 4].filter(x => x !== k).map(x => [P.n(x), P.vNb])), P.rNb(k));
    const non = l === 'fr' ? 'Non : ' : l === 'en' ? 'No: ' : 'No: ';
    return Qg(l, P.lien(ph), P.k[t], melange(r, ['jux', 'coord', 'sub', 'simple'].filter(x => x !== t).map(x => [P.k[x], non + P.kd[x] + ' 🔗'])), P.kd[t].charAt(0).toUpperCase() + P.kd[t].slice(1));
  }

  // ═════════════════ 8. VOCABULAIRE (CM1) et LEXIQUE (CM2) ═════════════════
  const SYN1 = [['rapide', 'vif', 'lent'], ['content', 'joyeux', 'triste'], ['grand', 'immense', 'petit'], ['chaud', 'brûlant', 'froid'], ['facile', 'simple', 'difficile'], ['propre', 'net', 'sale'],
    ['gentil', 'aimable', 'méchant'], ['fort', 'robuste', 'faible'], ['riche', 'fortuné', 'pauvre'], ['courageux', 'brave', 'peureux'], ['calme', 'paisible', 'agité'], ['large', 'vaste', 'étroit'],
    ['lourd', 'pesant', 'léger'], ['bruyant', 'sonore', 'silencieux'], ['sombre', 'obscur', 'clair'], ['plein', 'rempli', 'vide'], ['poli', 'courtois', 'impoli'], ['humide', 'mouillé', 'sec'], ['ancien', 'vieux', 'moderne']];
  const SYN2 = [['généreux', 'charitable', 'avare'], ['modeste', 'humble', 'orgueilleux'], ['paresseux', 'fainéant', 'travailleur'], ['fragile', 'délicat', 'solide'], ['ennuyeux', 'lassant', 'passionnant'],
    ['abondant', 'copieux', 'rare'], ['immense', 'gigantesque', 'minuscule'], ['téméraire', 'audacieux', 'craintif'], ['obscur', 'ténébreux', 'lumineux'], ['augmenter', 'accroître', 'diminuer'],
    ['construire', 'bâtir', 'démolir'], ['accepter', 'consentir', 'refuser'], ['commencer', 'débuter', 'terminer'], ['cacher', 'dissimuler', 'montrer'], ['ralentir', 'freiner', 'accélérer'], ['joyeux', 'enjoué', 'mélancolique']];
  const FAM = [['mer', 'amerrir', ['maire', 'mère', 'merci']], ['lait', 'laitier', ['laid', 'laine', 'laisser']], ['chant', 'chanteur', ['champ', 'chance', 'chat']], ['froid', 'refroidir', ['fraise', 'frais', 'fruit']],
    ['jour', 'journal', ['joue', 'jouer', 'joyeux']], ['fleur', 'fleuriste', ['flûte', 'fleuve', 'flou']], ['long', 'allonger', ['loup', 'lent', 'lune']], ['vent', 'ventilateur', ['vente', 'venir', 'ventre']],
    ['peur', 'peureux', ['pierre', 'pur', 'poule']], ['sel', 'saler', ['selle', 'céleri', 'sale']], ['main', 'manuel', ['matin', 'marin', 'maison']], ['blanc', 'blanchir', ['blé', 'blond', 'bloc']], ['dos', 'adosser', ['dose', 'doux', 'domino']]];
  const PREF = [['possible', 'im'], ['patient', 'im'], ['lisible', 'il'], ['légal', 'il'], ['régulier', 'ir'], ['réel', 'ir'], ['visible', 'in'], ['utile', 'in'], ['heureux', 'mal'], ['honnête', 'mal'], ['content', 'mé'], ['coller', 'dé'], ['faire', 'dé'], ['plaire', 'dé']];
  const REG = [['bagnole', 'voiture', 'automobile'], ['bouquin', 'livre', 'ouvrage'], ['godasse', 'chaussure', 'soulier'], ['bouffer', 'manger', 'se restaurer'], ['boulot', 'travail', 'labeur'], ['baraque', 'maison', 'demeure'], ['froussard', 'peureux', 'craintif']];
  const SENS = [['Il a un cœur d’or.', 'or', 1], ['Ce bracelet est en or.', 'or', 0], ['Il est tombé dans l’escalier.', 'tombé', 0], ['Il est tombé dans le piège de la question.', 'tombé', 1],
    ['Attention, la soupe est brûlante !', 'brûlante', 0], ['C’est une question brûlante.', 'brûlante', 1], ['Ce livre est une mine d’informations.', 'mine', 1], ['Les mineurs travaillaient au fond de la mine.', 'mine', 0],
    ['Elle porte un sac très lourd.', 'lourd', 0], ['Ce secret est lourd à porter.', 'lourd', 1], ['Mon frère dévore ce roman.', 'dévore', 1], ['Le lion dévore sa proie.', 'dévore', 0],
    ['Léa a la tête dans les nuages.', 'nuages', 1], ['Les nuages cachent le soleil.', 'nuages', 0]];
  const VO = {
    fr:{ syn:w => 'Quel mot est un synonyme de ' + G(w) + ' ?', ant:w => 'Quel est le contraire de ' + G(w) + ' ?', vSyn:'C’est un synonyme : il veut dire presque la même chose. 🔁', vAnt:'C’est le contraire ! Ta réponse a fait demi-tour. 🔄', vRien:'Ce mot n’a pas de lien de sens avec celui de la question. 🔍',
      rSyn:(w, s, a) => 'Un synonyme a un sens proche et la même classe grammaticale ; un antonyme (contraire) a un sens opposé : ' + G(w) + ' → synonyme ' + G(s) + ', contraire ' + G(a) + '.',
      fam:w => 'Quel mot est de la même famille que ' + G(w) + ' ?', vFam:'Il lui ressemble à l’oreille, mais son sens n’a rien à voir. 👂', rFam:(w, f) => 'Les mots d’une même famille partagent un radical et une idée : ' + G(w) + ' et ' + G(f) + '. Un mot qui sonne pareil n’est pas forcément de la famille.',
      pre:w => 'Quel préfixe donne le contraire de ' + G(w) + ' ?', vPre:'Avec ce préfixe, on obtient un mot qui n’existe pas ou qui ne veut pas dire le contraire. 🔍', rPre:(w, p) => 'Les préfixes in-, im-, il-, ir-, dé-, mé- et mal- donnent souvent le contraire : ' + G(w) + ' → ' + G(p + w) + '. Devant b, m, p on écrit im- ; devant l, il- ; devant r, ir-.',
      reg:w => 'À quel niveau de langue appartient le mot ' + G(w) + ' ?', r:['familier', 'courant', 'soutenu'], vReg:'Pas ce niveau-là : compare avec un mot plus simple ou plus recherché qui veut dire la même chose. 🎚️',
      rReg:(t) => 'Trois niveaux de langue pour une même idée : ' + G(t[0]) + ' (familier), ' + G(t[1]) + ' (courant), ' + G(t[2]) + ' (soutenu). On choisit selon la situation.',
      sens:(ph, w) => 'Dans « ' + ph + ' », le mot ' + G(w) + ' est-il employé au sens propre ou au sens figuré ?', s:['au sens propre', 'au sens figuré'], vSens:['Non : ici, rien n’est à prendre au pied de la lettre. 🎭', 'Non : ici, le mot garde son sens concret, celui du dictionnaire. 📖'],
      rSens:'Le sens propre est le sens concret, premier, du mot ; le sens figuré est un sens imagé, qui fait une comparaison implicite (un cœur d’or = un cœur très bon).' },
    en:{ syn:w => 'Which word is a synonym of ' + G(w) + '?', ant:w => 'What is the opposite of ' + G(w) + '?', vSyn:'That is a synonym: it means almost the same thing. 🔁', vAnt:'That is the opposite! Your answer did a U-turn. 🔄', vRien:'This word has no link in meaning with the word in the question. 🔍',
      rSyn:(w, s, a) => 'A synonym has a close meaning and the same word class; an antonym (opposite) has the opposite meaning: ' + G(w) + ' → synonym ' + G(s) + ', opposite ' + G(a) + '.',
      fam:w => 'Which word is in the same family as ' + G(w) + '?', vFam:'It sounds alike, but its meaning is unrelated. 👂', rFam:(w, f) => 'Words in the same family share a root and an idea: ' + G(w) + ' and ' + G(f) + '. A word that sounds the same is not necessarily in the family.',
      pre:w => 'Which prefix gives the opposite of ' + G(w) + '?', vPre:'With this prefix, you get a word that does not exist or does not mean the opposite. 🔍', rPre:(w, p) => 'The prefixes in-, im-, il-, ir-, dé-, mé- and mal- often give the opposite: ' + G(w) + ' → ' + G(p + w) + '. Before b, m, p write im-; before l, il-; before r, ir-.',
      reg:w => 'Which register does the word ' + G(w) + ' belong to?', r:['familiar', 'standard', 'formal'], vReg:'Not that register: compare it with a simpler or a more refined word with the same meaning. 🎚️',
      rReg:(t) => 'Three registers for the same idea: ' + G(t[0]) + ' (familiar), ' + G(t[1]) + ' (standard), ' + G(t[2]) + ' (formal). You choose according to the situation.',
      sens:(ph, w) => 'In « ' + ph + ' », is the word ' + G(w) + ' used in its literal or its figurative meaning?', s:['literal meaning', 'figurative meaning'], vSens:['No: here nothing is to be taken word for word. 🎭', 'No: here the word keeps its concrete, dictionary meaning. 📖'],
      rSens:'The literal meaning is the concrete, first meaning of a word; the figurative meaning is an image that makes a hidden comparison (« un cœur d’or » = a very kind heart).' },
    es:{ syn:w => '¿Qué palabra es sinónimo de ' + G(w) + '?', ant:w => '¿Cuál es el contrario de ' + G(w) + '?', vSyn:'Es un sinónimo: quiere decir casi lo mismo. 🔁', vAnt:'¡Es el contrario! Tu respuesta dio media vuelta. 🔄', vRien:'Esta palabra no tiene relación de sentido con la de la pregunta. 🔍',
      rSyn:(w, s, a) => 'Un sinónimo tiene un sentido cercano y la misma clase gramatical; un antónimo (contrario) tiene un sentido opuesto: ' + G(w) + ' → sinónimo ' + G(s) + ', contrario ' + G(a) + '.',
      fam:w => '¿Qué palabra es de la misma familia que ' + G(w) + '?', vFam:'Suena parecido, pero su sentido no tiene nada que ver. 👂', rFam:(w, f) => 'Las palabras de una misma familia comparten una raíz y una idea: ' + G(w) + ' y ' + G(f) + '. Una palabra que suena igual no es necesariamente de la familia.',
      pre:w => '¿Qué prefijo da el contrario de ' + G(w) + '?', vPre:'Con este prefijo se obtiene una palabra que no existe o que no significa lo contrario. 🔍', rPre:(w, p) => 'Los prefijos in-, im-, il-, ir-, dé-, mé- y mal- suelen dar el contrario: ' + G(w) + ' → ' + G(p + w) + '. Delante de b, m, p se escribe im-; delante de l, il-; delante de r, ir-.',
      reg:w => '¿A qué registro pertenece la palabra ' + G(w) + '?', r:['familiar', 'estándar', 'culto'], vReg:'No es ese registro: compárala con una palabra más sencilla o más rebuscada que signifique lo mismo. 🎚️',
      rReg:(t) => 'Tres registros para una misma idea: ' + G(t[0]) + ' (familiar), ' + G(t[1]) + ' (estándar), ' + G(t[2]) + ' (culto). Se elige según la situación.',
      sens:(ph, w) => 'En « ' + ph + ' », ¿la palabra ' + G(w) + ' se usa en sentido literal o en sentido figurado?', s:['en sentido literal', 'en sentido figurado'], vSens:['No: aquí nada debe tomarse al pie de la letra. 🎭', 'No: aquí la palabra conserva su sentido concreto, el del diccionario. 📖'],
      rSens:'El sentido literal es el sentido concreto y primero de la palabra; el sentido figurado es una imagen que hace una comparación implícita (« un cœur d’or » = un corazón muy bueno).' }
  };
  function synAnt(r, l, liste){
    const V = VO[l], [w, s, a] = pick(r, liste), autres = melange(r, liste.filter(x => x[0] !== w)).slice(0, 2);
    if(r() < .5) return Qg(l, V.syn(w), G(s), melange(r, [[G(a), V.vAnt]].concat(autres.map(x => [G(x[1]), V.vRien]))), V.rSyn(w, s, a));
    return Qg(l, V.ant(w), G(a), melange(r, [[G(s), V.vSyn]].concat(autres.map(x => [G(x[2]), V.vRien]))), V.rSyn(w, s, a));
  }
  function genVocab(r, niveau, lang, o){
    const l = L3(lang), V = VO[l], x = (o && o.type in { syn:.1, fam:.6, pre:.9 } ? { syn:.1, fam:.6, pre:.9 }[o.type] : r());
    if(x < .5) return synAnt(r, l, SYN1);
    if(x < .78){ const [w, f, intrus] = pick(r, FAM); return Qg(l, V.fam(w), G(f), melange(r, intrus.map(i => [G(i), V.vFam])), V.rFam(w, f)); }
    const [w, p] = pick(r, PREF), autres = melange(r, ['im', 'in', 'il', 'ir', 'mal', 'dé', 'mé', 're'].filter(y => y !== p)).slice(0, 3);
    return Qg(l, V.pre(w), G(p + '-'), autres.map(y => [G(y + '-'), V.vPre]), V.rPre(w, p));
  }
  function genLexique(r, niveau, lang, o){
    const l = L3(lang), V = VO[l], x = (o && o.type in { syn:.1, reg:.5, sens:.9 } ? { syn:.1, reg:.5, sens:.9 }[o.type] : r());
    if(x < .45) return synAnt(r, l, SYN2);
    if(x < .7){ const t = pick(r, REG), k = Math.floor(r() * 3); return Qg(l, V.reg(t[k]), V.r[k], [0, 1, 2].filter(i => i !== k).map(i => [V.r[i], V.vReg]), V.rReg(t)); }
    const [ph, w, fig] = pick(r, SENS); return Qg(l, V.sens(ph, w), V.s[fig], [[V.s[1 - fig], V.vSens[fig]]], V.rSens);
  }

  // ═════════════════ 9. PARTICIPE PASSÉ (CM2) ═════════════════
  const SUJ_E = [['Les filles', 'f', 1], ['Mes cousins', 'm', 1], ['Ma tante', 'f', 0], ['Le bateau', 'm', 0], ['Léa et Inès', 'f', 1], ['Les feuilles', 'f', 1], ['Mon père', 'm', 0], ['La neige', 'f', 0], ['Les joueurs', 'm', 1]];
  const PP_E = [['partir', 'parti'], ['arriver', 'arrivé'], ['tomber', 'tombé'], ['venir', 'venu'], ['sortir', 'sorti'], ['rentrer', 'rentré'], ['rester', 'resté'], ['descendre', 'descendu']];
  const PP_A = [['manger', 'mangé', 'une tarte'], ['finir', 'fini', 'leurs devoirs'], ['écrire', 'écrit', 'une lettre'], ['prendre', 'pris', 'le bus'], ['choisir', 'choisi', 'un livre'], ['chanter', 'chanté', 'une chanson'],
    ['faire', 'fait', 'un gâteau'], ['voir', 'vu', 'un film'], ['lire', 'lu', 'un roman'], ['cueillir', 'cueilli', 'des fleurs']];
  const COD_AV = [['Les fleurs que tu as … sont belles.', 'cueillir', 'cueilli', 'f', 1], ['La lettre que Léa a … est longue.', 'écrire', 'écrit', 'f', 0], ['Les gâteaux que j’ai … étaient délicieux.', 'préparer', 'préparé', 'm', 1],
    ['La chanson que nous avons … plaît à tous.', 'chanter', 'chanté', 'f', 0], ['Les livres que vous avez … sont rangés.', 'lire', 'lu', 'm', 1], ['La photo que Tom a … est floue.', 'prendre', 'pris', 'f', 0], ['Les histoires qu’elle a … nous ont fait rire.', 'raconter', 'raconté', 'f', 1]];
  const ER = [['Nous allons … ce soir.', 'danser', 1], ['Nous avons … toute la soirée.', 'danser', 0], ['Il faut … la porte.', 'fermer', 1], ['Tom a … la porte.', 'fermer', 0], ['Tu vas … ton goûter.', 'manger', 1],
    ['Le chat a … sa pâtée.', 'manger', 0], ['Je dois … mes affaires.', 'ranger', 1], ['Léa a … ses affaires.', 'ranger', 0], ['Ils veulent … au parc.', 'jouer', 1], ['Ils ont … au parc.', 'jouer', 0]];
  const formesPP = ms => [ms, ms + 'e', /s$/.test(ms) ? ms : ms + 's', ms + 'es'];
  const PA = {
    fr:{ etre:(s, aux, v) => 'Complète avec le participe passé de ' + G(v) + ' : « ' + s + ' ' + aux + ' … hier soir. »', avoir:(s, v, c) => 'Complète avec le participe passé de ' + G(v) + ' : « ' + s + ' ont … ' + c + '. »',
      cod:(ph, v) => 'Complète avec le participe passé de ' + G(v) + ' : « ' + ph + ' »', er:(ph, v) => 'Complète avec la bonne forme de ' + G(v) + ' : « ' + ph + ' »',
      rE:(s, g, n, b) => 'Avec l’auxiliaire « être », le participe passé s’accorde avec le sujet : ' + G(s) + ' est ' + (g === 'f' ? 'féminin' : 'masculin') + ' ' + (n ? 'pluriel' : 'singulier') + ', donc ' + b + '.',
      rA:b => 'Avec l’auxiliaire « avoir », le participe passé ne s’accorde jamais avec le sujet : ' + b + '.', rC:(b) => 'Avec « avoir », le participe s’accorde avec le COD seulement s’il est placé avant le verbe (ici, le pronom « que » le reprend) : ' + b + '.',
      rER:(b) => 'Pour choisir entre -er et -é, remplace par « vendre » ou « vendu » : si « vendre » convient, c’est l’infinitif en -er ; si « vendu » convient, c’est le participe passé en -é. Ici : ' + b + '.',
      vE:'Avec « être », regarde le sujet : son genre et son nombre décident. 👀', vA:'Avec « avoir », le participe ne s’accorde pas avec le sujet. 🙅', vInf:'C’est l’infinitif : après « avoir » ou « être », on met le participe passé. ✍️', vC:'Le COD « que » est placé avant : cherche le nom qu’il remplace. 🔙',
      vER0:'Remplace par « vendu » : ça marche ? Alors c’est le participe en -é. 🔁', vER1:'Remplace par « vendre » : ça marche ? Alors c’est l’infinitif en -er. 🔁', vEz:'La terminaison -ez va avec « vous ». 🙋' },
    en:{ etre:(s, aux, v) => 'Fill in the past participle of ' + G(v) + ': « ' + s + ' ' + aux + ' … hier soir. »', avoir:(s, v, c) => 'Fill in the past participle of ' + G(v) + ': « ' + s + ' ont … ' + c + '. »',
      cod:(ph, v) => 'Fill in the past participle of ' + G(v) + ': « ' + ph + ' »', er:(ph, v) => 'Fill in the right form of ' + G(v) + ': « ' + ph + ' »',
      rE:(s, g, n, b) => 'With the auxiliary « être », the past participle agrees with the subject: ' + G(s) + ' is ' + (g === 'f' ? 'feminine' : 'masculine') + ' ' + (n ? 'plural' : 'singular') + ', so ' + b + '.',
      rA:b => 'With the auxiliary « avoir », the past participle never agrees with the subject: ' + b + '.', rC:(b) => 'With « avoir », the participle agrees with the direct object only when it comes before the verb (here the pronoun « que » stands for it): ' + b + '.',
      rER:(b) => 'To choose between -er and -é, swap in a verb like « vendre »: if you would say « vendre », it is the -er infinitive; if you would say « vendu », it is the -é participle. Here: ' + b + '.',
      vE:'With « être », look at the subject: its gender and number decide. 👀', vA:'With « avoir », the participle does not agree with the subject. 🙅', vInf:'That is the infinitive: after « avoir » or « être », write the past participle. ✍️', vC:'The object « que » comes first: find the noun it stands for. 🔙',
      vER0:'Swap in « vendu »: does it work? Then it is the -é participle. 🔁', vER1:'Swap in « vendre »: does it work? Then it is the -er infinitive. 🔁', vEz:'The -ez ending goes with « vous ». 🙋' },
    es:{ etre:(s, aux, v) => 'Completa con el participio de ' + G(v) + ': « ' + s + ' ' + aux + ' … hier soir. »', avoir:(s, v, c) => 'Completa con el participio de ' + G(v) + ': « ' + s + ' ont … ' + c + '. »',
      cod:(ph, v) => 'Completa con el participio de ' + G(v) + ': « ' + ph + ' »', er:(ph, v) => 'Completa con la forma correcta de ' + G(v) + ': « ' + ph + ' »',
      rE:(s, g, n, b) => 'Con el auxiliar « être », el participio concuerda con el sujeto: ' + G(s) + ' es ' + (g === 'f' ? 'femenino' : 'masculino') + ' ' + (n ? 'plural' : 'singular') + ', así que ' + b + '.',
      rA:b => 'Con el auxiliar « avoir », el participio nunca concuerda con el sujeto: ' + b + '.', rC:(b) => 'Con « avoir », el participio concuerda con el complemento directo solo si va delante del verbo (aquí lo retoma el pronombre « que »): ' + b + '.',
      rER:(b) => 'Para elegir entre -er y -é, sustituye por « vendre » o « vendu »: si encaja « vendre », es el infinitivo en -er; si encaja « vendu », es el participio en -é. Aquí: ' + b + '.',
      vE:'Con « être », mira el sujeto: su género y su número deciden. 👀', vA:'Con « avoir », el participio no concuerda con el sujeto. 🙅', vInf:'Es el infinitivo: después de « avoir » o « être », va el participio. ✍️', vC:'El complemento « que » va delante: busca el sustantivo al que sustituye. 🔙',
      vER0:'Sustituye por « vendu »: ¿funciona? Entonces es el participio en -é. 🔁', vER1:'Sustituye por « vendre »: ¿funciona? Entonces es el infinitivo en -er. 🔁', vEz:'La terminación -ez va con « vous ». 🙋' }
  };
  function genParticipe(r, niveau, lang, o){
    const l = L3(lang), P = PA[l], x = (o && o.type in { etre:.1, avoir:.4, cod:.6, er:.9 } ? { etre:.1, avoir:.4, cod:.6, er:.9 }[o.type] : r());
    if(x < .3){ const [s, g, n] = pick(r, SUJ_E), [v, ms] = pick(r, PP_E), fo = formesPP(ms), k = (n ? 2 : 0) + (g === 'f' ? 1 : 0), bon = G(fo[k]);
      return Qg(l, P.etre(s, n ? 'sont' : 'est', v), bon, melange(r, fo.filter((_, i) => i !== k).map(f => [G(f), P.vE]).concat([[G(v), P.vInf]])), P.rE(s, g, n, bon)); }
    if(x < .5){ const [s, , n] = pick(r, SUJ_E.filter(y => y[2])), [v, ms, c] = pick(r, PP_A), fo = formesPP(ms), bon = G(ms);
      return Qg(l, P.avoir(s, v, c), bon, melange(r, fo.slice(1).map(f => [G(f), P.vA]).concat([[G(v), P.vInf]])), P.rA(bon)); }
    if(x < .72){ const [ph, v, ms, g, n] = pick(r, COD_AV), fo = formesPP(ms), k = (n ? 2 : 0) + (g === 'f' ? 1 : 0), bon = G(fo[k]);
      return Qg(l, P.cod(ph, v), bon, melange(r, fo.filter((_, i) => i !== k).map(f => [G(f), P.vC])), P.rC(bon)); }
    const [ph, v, inf] = pick(r, ER), st = v.slice(0, -2), bon = G(inf ? v : st + 'é');
    return Qg(l, P.er(ph, v), bon, melange(r, [[G(inf ? st + 'é' : v), inf ? P.vER1 : P.vER0], [G(st + 'ez'), P.vEz], [G(adj1(st, 'ait') + 'ait'), inf ? P.vER1 : P.vER0]]), P.rER(bon));
  }

  // ═════════════════ Branchement sur les 12 chapitres ═════════════════
  const GENS = { 'cm1-classes-mots':genNature, 'cm1-phrase':genPhrase, 'cm1-conjugaison':genConj, 'cm1-accords':genAccords, 'cm1-homophones':genHomo, 'cm1-vocabulaire':genVocab,
    'cm2-phrase-complexe':genComplexe, 'cm2-conjugaison':genConj, 'cm2-participe':genParticipe, 'cm2-fonctions':genFonctions, 'cm2-homophones':genHomo, 'cm2-lexique':genLexique };
  const m = M.trouver('francais');
  for(const [cid, fn] of Object.entries(GENS)){
    const ch = m.chapitres.find(c => c.id === cid); if(!ch) continue;
    const niv = ch.niv[0];
    // Toujours une question : on réessaie quelques graines si une combinaison n’a pas assez de pièges.
    ch.gen = (r, niveau, lang) => { for(let i = 0; i < 20; i++){ const q = fn(r, niveau && /^CM/.test(niveau) ? niveau : niv, lang); if(q && q.faux.length >= 1) return q; } return null; };
    ch.genLangues = LL.slice();
  }
  // Pour les tests et les fiches : le conjugueur est réutilisable.
  window.AMI_CONJ_CM = { forme, VERBES, participe };
  // v13.19 : les générateurs, réglables, servent aussi aux chapitres ciblés (js/mat-cm-chapitres.js).
  window.AMI_GEN_CM = Object.assign(window.AMI_GEN_CM || {}, { conj:genConj, accords:genAccords, homo:genHomo, nature:genNature, phrase:genPhrase, fonctions:genFonctions, complexe:genComplexe, vocab:genVocab, lexique:genLexique, participe:genParticipe });
})();
