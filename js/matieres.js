// Ami des mots — v5.76 : moteur commun des matières scolaires (français, histoire-géo-EMC, SVT, physique-chimie).
// Chaque matière s'enregistre avec MATIERES.ajouter({ id, nom, ic, examens, chapitres }).
// Un chapitre : { id, nom, dom (domaine), niv:['6e', …], banque:[…] et/ou gen:(r) => question }.
// Une question de banque : [énoncé, bonne, [[mauvaise, vanne], …], explication, consigne?]
// Une question générée : { enonce, bon, faux:[{ en, vanne }], regle, consigne? }
// Les vannes visent la réponse, jamais l'élève (elles passent le juge de Plumo). L'explication est toujours affichée.
(function(){
  'use strict';
  const NIVEAUX = ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle'];
  const LISTE = [];
  // Hasard reproductible (même graine = mêmes questions : battles, revanches).
  function hasard(graine){ let s = (graine >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return (s % 1e9) / 1e9; }; }
  const melanger = (l, r) => { const a = l.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Petites phrases ajoutées selon le ton de Prof (doux / taquin / cash).
  const DOUX = ['Presque !', 'Pas grave, ça arrive.', 'Bonne tentative !'];
  const CASH = ['🔥 Sérieux ?', '🔥 Même pas en rêve.', '🔥 Raté dans les grandes largeurs.', '🔥 Plumo a failli tomber de sa branche.', '🔥 Respire. On recommence.', '🔥 Audacieux. Faux, mais audacieux.'];
  // v6.7 : traductions des matières (js/mat-trad-xx.js). MATIERES_LANGUES[l] = { doux, cash, noms:{ matière:{ nom, ch:{ id:nom }, dom:{ domaine:nom } } },
  // q:{ 'matière/chapitre':[ [énoncé, bonne, [[mauvaise, vanne], …], explication], … ] } } — même ordre que la banque française.
  const LANGUE = () => { let l = 'fr'; try{ l = window.AmiDesMots.base.ui; }catch(e){ try{ l = document.documentElement.lang; }catch(e2){} } return l !== 'fr' && window.MATIERES_LANGUES && window.MATIERES_LANGUES[l] ? l : 'fr'; };
  const D = () => { const l = LANGUE(); return l === 'fr' ? null : window.MATIERES_LANGUES[l]; };
  // v10.70 : un chapitre déplacé dans une autre matière (SVT de spécialité, par exemple) garde ses traductions sous la clé
  // de sa matière d'origine (ch.src) : 'svt/svt-p-mitose' reste valable dans la matière « svt-spe ».
  const cleQ = (m, ch) => (ch.src || m.id) + '/' + ch.id;
  const trad = (m, ch, i) => { const d = D(); const t = d && d.q && d.q[cleQ(m, ch)]; return t && i != null && t[i] ? t[i] : null; };
  // v14.23 : un chapitre enrichi en français seulement garde ses traductions : ch.nTrad = nombre de premières questions traduites.
  // Dans une autre langue, on tire alors seulement parmi ces questions-là (jamais de mélange avec les ajouts français).
  const banqueTraduite = (m, ch) => { const d = D(); const t = d && d.q && d.q[cleQ(m, ch)]; return !!(t && ch.banque && (t.length === ch.banque.length || (ch.nTrad > 0 && t.length === ch.nTrad))); };
  const limiteLangue = (tr, ch, pool) => tr && ch.nTrad > 0 && ch.banque && ch.nTrad < ch.banque.length ? (pool || ch.banque.map((_, i) => i)).filter(i => i < ch.nTrad) : pool;
  // v6.12 : un générateur peut savoir parler d'autres langues (ch.genLangues = ['en', 'es', …]).
  const genTraduit = ch => !!(ch.gen && ch.genLangues && ch.genLangues.includes(LANGUE()));
  // v13.1 : un chapitre dont le générateur parle la langue est « traduit » même si sa banque écrite ne l'est pas encore :
  // il propose alors seulement ses questions générées dans cette langue (la banque française n'est pas mélangée).
  // Un chapitre sans générateur traduit garde la règle d'avant : banque traduite en entier, sinon tout en français.
  const traduit = (m, ch) => LANGUE() !== 'fr' && (banqueTraduite(m, ch) || genTraduit(ch));
  const langueDe = (m, ch) => (ch ? traduit(m, ch) : m && m.chapitres.some(c => traduit(m, c))) ? LANGUE() : 'fr';
  // v10.70 : m.noms = { en, es, de, it, pt } donne le nom traduit d'une matière sans fichier de traduction propre ;
  // m.alias = matière d'origine dont on reprend les noms traduits de chapitres et de domaines.
  const nom = m => { const d = D(), x = d && d.noms && d.noms[m.id]; return (x && x.nom) || (m.noms && m.noms[LANGUE()]) || m.nom; };
  const nomsDe = (d, m, k) => [m.id, m.alias].map(id => id && d && d.noms && d.noms[id] && d.noms[id][k]).filter(Boolean);
  // v13.26 : au CM1 ou au CM2, un chapitre commun « CM : … » s’affiche avec la classe choisie (« CM1 : … »), et le domaine « (CM) » aussi.
  const auNiveau = (s, niv, dom) => !/^CM[12]$/.test(niv || '') || typeof s !== 'string' ? s : s.replace(/^CM(\s?):\s/, (x, sp) => niv + sp + ': ')
    .replace(/^Primary:\s/, (niv === 'CM1' ? 'Year 5' : 'Year 6') + ': ').replace(/^(Primaria|Grundschule|Primária):\s/, niv + ': ').replace(/\(CM\)/, '(' + niv + ')')
    // Un chapitre du cycle 3 ouvert au CM sans préfixe (arts, EPS) : on affiche aussi la classe, sans la mention « 6e-5e ».
    .replace(/^(?!CM[12]\b|Year [56]\b)(.*)$/, (x, t) => { if(dom) return t; t = t.replace(/\s6e-5e(\s?:)/, '$1').replace(/^EPS\s?:\s/, '').replace(/\s?:\s/, ' — ');
      return (LANGUE() === 'en' ? (niv === 'CM1' ? 'Year 5' : 'Year 6') + ': ' : niv + (LANGUE() === 'fr' ? ' : ' : ': ')) + t.charAt(0).toLocaleLowerCase() + t.slice(1); });
  // v13.30 : au collège (v13.35 : et au lycée), un chapitre ou un domaine commun à plusieurs classes (« 6e-5e », « cycle 4 », « Years 6–7 ») s’affiche avec la classe choisie.
  const COLL = ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle'], RANG = { '6e':6, '5e':7, '4e':8, '3e':9, '2nde':10, '2de':10, '1re':11, 'Tle':12 };   // v13.35 : le lycée aussi
  const auCollege = (s, niv, fr) => { const g = RANG[niv]; if(!COLL.includes(niv) || typeof s !== 'string') return s;
    const dans = (a, b) => RANG[a] <= g && g <= RANG[b];
    // Décalage de la classe dans l’intervalle du nom français (« 4e-3e » en 3e : 1), pour les noms traduits « Years 9–10 », « Klassen 8–9 ».
    const m = /(?:^|[\s(])(6e|5e|4e|3e|2nde|1re)\s?[-–]\s?(5e|4e|3e|2nde|1re|Tle)(?=[\s)·:,]|$)/.exec(fr || s), k = m && dans(m[1], m[2]) ? g - RANG[m[1]] : -1;
    return s.replace(/(^|[\s(])(6e|5e|4e|3e|2nde|1re)\s?[-–]\s?(5e|4e|3e|2nde|1re|Tle)(?=[\s)·:,]|$)/g, (x, av, a, b) => dans(a, b) ? av + niv : x)
      .replace(/\b(cycle|Cycle|ciclo|Ciclo|Zyklus) 4\b/g, (x, c) => c === 'Cycle' ? niv : c === 'cycle' ? niv : x === 'Zyklus 4' ? 'Klasse ' + g : niv)
      // v13.35 : au lycée, « Lycée · », « Latin lycée · » ou « Upper school · » deviennent la classe choisie (« 1re · », « Year 12 · »).
      .replace(/(^|\s)[Ll]ycée(?= · )/, (x, av) => ['2nde', '1re', 'Tle'].includes(niv) ? av + niv : x)
      .replace(/(^|\s)[Uu]pper school(?= · )/, (x, av) => ['2nde', '1re', 'Tle'].includes(niv) ? av + 'Year ' + (g + 1) : x)
      .replace(/\b(Years|Klassen) (\d+)\s?[-–]\s?(\d+)/g, (x, w, a, b) => k >= 0 && +a + k <= +b ? (w === 'Years' ? 'Year ' : 'Klasse ') + (+a + k) : x); };
  const nomChap = (m, c, niv) => { const d = D(); for(const x of nomsDe(d, m, 'ch')) if(x[c.id]) return auCollege(auNiveau(x[c.id], niv), niv, c.nom); return auCollege(auNiveau(c.nom, niv), niv); };
  const nomDom = (m, dom, niv) => { const d = D(); for(const x of nomsDe(d, m, 'dom')) if(x[dom]) return auCollege(auNiveau(x[dom], niv, true), niv, dom); return auCollege(auNiveau(dom, niv, true), niv); };
  // v15.71 : équilibrage des réponses — quand la bonne réponse est bien plus longue que les trois mauvaises, elle se devinait à sa longueur
  // (un QCM sur trois environ). On affiche une version courte, obtenue seulement en retirant une précision finale (parenthèse, « comme… »,
  // « : … », une seule incise), sans jamais la rendre identique ou préfixe d’une mauvaise réponse ; la réponse complète reste dans la correction.
  const COUPES = [/\s*\([^)]*\)\s*$/, /\s*\([^)]*\)/, /,\s*(comme|par exemple|notamment|soit|c’est-à-dire|donc|dont|avec|sans|qui|que|où|ce qui|afin|pour|en|puisque|lorsque|quand|selon|grâce|sous|avant|après|surtout|souvent|parfois|même|car|tandis)\b.*$/i, /\s*[:;—–]\s.*$/, /^([^,]+),\s(?:[^\s,]+\s){3,}[^\s,]+$/];
  function equilibrer(bon, faux){
    if(typeof bon !== 'string' || !Array.isArray(faux) || faux.length < 2 || /[{}\d]/.test(bon)) return bon;
    const fx = faux.map(f => String(f && f.en || '')), mx = Math.max(...fx.map(f => f.length)), trop = t => t.length > mx * 1.8 && t.length - mx > 25;
    let t = bon;
    for(let k = 0; k < 4 && trop(t); k++){ let ok = false;
      for(const re of COUPES){ const u = (re.source.startsWith('^(') ? t.replace(re, '$1') : t.replace(re, '')).trim();
        const net = u.split('(').length === u.split(')').length && u.split('«').length === u.split('»').length && !/[,;:(]$/.test(u);
        if(net && u !== t && u.length >= Math.max(12, mx * 0.7) && u.split(' ').length >= 2){ t = u; ok = true; break; } }
      if(!ok) break; }
    return t !== bon && !fx.some(f => f === t || f.startsWith(t) || t.startsWith(f)) ? t : bon;
  }
  function enQuestion(m, ch, x, ton, r, idx){
    // v10.86 : figure de l'exercice — portée par la question (x.figure) ou par le registre js/figures-questions.js (énoncé français d'origine).
    const x0 = x, figure = (x0 && !Array.isArray(x0) && x0.figure) || (window.FIGURES_QUESTIONS && window.FIGURES_QUESTIONS[Array.isArray(x0) ? x0[0] : x0 && x0.enonce]) || null;
    const t = trad(m, ch, idx); if(t) x = t;
    const lx = t ? LANGUE() : (x && x.lang) || 'fr';
    const base = Array.isArray(x) ? { enonce:x[0], bon:x[1], faux:x[2].map(f => ({ en:f[0], vanne:f[1] })), regle:x[3], consigne:x[4] } : x;
    const faux = base.faux.filter(f => f && f.en !== base.bon).slice(0, 3).map(f => {
      let v = String(f.vanne || 'Raté !').replace(/\{f\}/g, f.en).replace(/\{j\}/g, base.bon);
      const dd = lx !== 'fr' ? D() : null, DX = dd && dd.doux || DOUX, CX = dd && dd.cash || CASH;
      if(ton === 'doux') v = DX[Math.floor(r() * DX.length)] + ' ' + (base.regle || '');
      else if(ton === 'sanspitie') v = CX[Math.floor(r() * CX.length)] + ' ' + v;
      return { en:f.en, vanne:v };
    });
    const court = lx === 'fr' && !figure ? equilibrer(base.bon, faux) : base.bon, plein = court !== base.bon;
    return { id:m.id + ':' + ch.id + ':' + (idx != null ? '#' + idx : base.enonce.slice(0, 40)), chap:ch.id, matiere:m.id, lang:lx,
      consigne:(m.ic + ' ' + (base.consigne || (lx !== 'fr' ? nomChap(m, ch) : ch.nom))), enonce:base.enonce, bon:court, faux,
      regle:plein ? 'Réponse complète : ' + base.bon + (base.regle ? '. ' + base.regle : '') : base.regle, ...(plein ? { bonComplet:base.bon } : {}), ...(figure ? { figure } : {}) };
  }
  function trouver(id){ return LISTE.find(m => m.id === id) || null; }
  // v10.70 : retrouve un chapitre par sa clé de traduction ou de fiche « matière/chapitre », même s'il a changé de matière
  // (ch.src garde la matière d'origine). Renvoie { m, ch } ou null.
  function parCle(mid, cid){ const m = trouver(mid), ch = m && m.chapitres.find(c => c.id === cid); if(ch) return { m, ch };
    for(const x of LISTE){ const c = x.chapitres.find(y => y.id === cid && y.src === mid); if(c) return { m:x, ch:c }; } return null; }
  // Chapitres d'un niveau (on garde ceux des niveaux d'avant quand le chapitre continue).
  // v6.34 : un chapitre « Par thème » n'apparaît dans une classe que s'il y a au moins 4 questions de cette classe
  // (sinon « Cellule, ADN et génétique » s'affichait en 6e pour 2 questions). Les questions restent dans leurs chapitres d'origine.
  const MIN_THEME = 10;   // v10.95 : 10 (au lieu de 4) — un chapitre « Par thème » de 4 ou 5 questions faisait doublon pour rien
  // v14.29 : matières « ouvertes » (niveaux experts, métiers) : tous leurs chapitres sont proposés de la 3e au supérieur
  const OUVERT = ['3e', '2nde', '1re', 'Tle', 'Sup'], vis = (m, c, n) => c.niv.includes(n) || (m.ouvert === true && OUVERT.includes(n));
  function chapitres(id, niveau){ const m = trouver(id); return m ? m.chapitres.filter(c => vis(m, c, niveau) && !(c.theme && c.nivQ && indicesNiveau(c, niveau).length < MIN_THEME)) : []; }
  function niveauxDe(id){ const m = trouver(id); return m ? NIVEAUX.filter(n => m.chapitres.some(c => vis(m, c, n))) : []; }
  // Une série : un chapitre précis, ou un mélange de tout le niveau (« melange »), ou l'examen blanc (« examen »).
  // v6.29 : dans un chapitre dont les questions ont une classe précise (nivQ), seulement celles de la classe choisie.
  function indicesNiveau(ch, niveau){
    if(!ch.nivQ || !niveau) return null;
    const ok = []; ch.nivQ.forEach((nv, i) => { if(nv.includes(niveau)) ok.push(i); });
    return ok;
  }
  function serie(id, cible, niveau, n, graine, ton){
    const m = trouver(id); if(!m) return [];
    const r = hasard(graine || Math.floor(Math.random() * 1e9));
    // v6.19 : les chapitres « Par thème » regroupent des questions déjà présentes ailleurs : on ne les compte pas deux fois dans le mélange.
    const dsc = /^melange:(H|G|EMC|d:.{1,120})$/.test(cible) ? cible.slice(8) : null;   // v15.03 : mélange d’une seule discipline (histoire, géographie ou EMC)
    const chs = cible === 'melange' || cible === 'examen' ? chapitres(id, niveau).filter(c => !c.theme) : dsc ? chapitres(id, niveau).filter(c => !c.theme && discipline(m, c) === dsc) : m.chapitres.filter(c => c.id === cible);
    if(!chs.length) return [];
    const out = [], vus = new Set(); let essais = 0;
    // On fait tourner les chapitres pour couvrir tout le programme du niveau.
    const ordre = melanger(chs, r);
    while(out.length < n && essais++ < n * 12){
      const ch = ordre[out.length % ordre.length];
      let x = null, idx = null;
      // Langue traduite : on ne mélange pas des questions générées en français avec la banque traduite.
      // Dans une autre langue : seulement ce qui est traduit (générateur et/ou banque), sinon tout en français.
      const tr = traduit(m, ch), genOk = ch.gen && (!tr || genTraduit(ch)), bqOk = ch.banque && ch.banque.length && (!tr || banqueTraduite(m, ch));
      if(genOk && (!bqOk || r() < .6)) x = ch.gen(r, niveau, tr ? LANGUE() : 'fr');
      else if(bqOk){ const pool = limiteLangue(tr, ch, indicesNiveau(ch, niveau)); if(pool && !pool.length) continue; idx = pool ? pool[Math.floor(r() * pool.length)] : Math.floor(r() * ch.banque.length); x = ch.banque[idx]; }
      if(!x) continue;
      const q = enQuestion(m, ch, x, ton, r, idx); if(vus.has(q.enonce + '|' + q.bon) || !q.faux.length) continue;
      vus.add(q.enonce + '|' + q.bon); out.push(q);
    }
    // v13.54 : un chapitre ciblé au petit vivier (les 5 symboles de la République, les jours de la semaine…) ne donnait que 5 à 9 questions.
    // On complète jusqu’à 10 avec son chapitre d’origine (même notion élargie), sans doublon ; le reste de la série reste ciblé.
    const seul = chs.length === 1 ? chs[0] : null, mini = Math.min(n, 10);
    if(seul && seul.cible && seul.cible !== seul.id && out.length < mini)
      for(const q of serie(id, seul.cible, niveau, n, (graine || 1) + 7, ton)){ if(out.length >= mini) break; if(!vus.has(q.enonce + '|' + q.bon)){ vus.add(q.enonce + '|' + q.bon); out.push(q); } }
    return out;
  }
  // v6.66 : contrôles par trimestre. Un « morceau » = un chapitre, entier ou une tranche de ses questions (idx).
  // Répartition indicative dans l'ordre du programme : les chapitres du niveau sont coupés en trois tiers ;
  // les cours de l'année (cours-…) et les révisions (r-…), qui couvrent toute l'année, sont coupés en trois tranches de questions.
  function trimestres(id, niveau){
    const chs = chapitres(id, niveau).filter(c => !c.theme && ((c.banque && c.banque.length) || c.gen));
    const annee = chs.filter(c => /^(cours-|r-)/.test(c.id) && c.banque && c.banque.length), autres = chs.filter(c => !annee.includes(c));
    const T = [[], [], []], tiers = (l, k) => l.slice(Math.round(k * l.length / 3), Math.round((k + 1) * l.length / 3));
    const couper = c => { const pool = indicesNiveau(c, niveau) || c.banque.map((_, i) => i); [0, 1, 2].forEach(k => { const idx = tiers(pool, k); if(idx.length) T[k].push({ ch:c.id, idx }); }); };
    // v15.12 : les chapitres communs à plusieurs années (français seulement, palier 30) ne poussent pas le programme vers les premiers trimestres : le programme se découpe seul, ces chapitres se répartissent ensuite sur les trois trimestres.
    const plus = autres.filter(c => c.frSeul && (c.niv || []).length > 1), prog = autres.filter(c => !plus.includes(c));
    if(prog.length >= 3){ [0, 1, 2].forEach(k => tiers(prog, k).forEach(c => T[k].push({ ch:c.id, idx:null }))); plus.forEach((c, i) => T[i % 3].push({ ch:c.id, idx:null })); }
    else if(autres.length >= 3) [0, 1, 2].forEach(k => tiers(autres, k).forEach(c => T[k].push({ ch:c.id, idx:null })));
    else autres.forEach(c => c.banque && c.banque.length ? couper(c) : T[autres.indexOf(c) % 3].push({ ch:c.id, idx:null }));   // v6.69 : un chapitre à banque est coupé même s'il a aussi un générateur
    annee.forEach(couper);
    return T.every(t => t.length) ? T : null;
  }
  // Série tirée d'une liste de morceaux (chapitre + indices éventuels), mêmes règles de langue que serie().
  function serieParts(id, parts, niveau, n, graine, ton){
    const m = trouver(id); if(!m || !Array.isArray(parts)) return [];
    const r = hasard(graine || Math.floor(Math.random() * 1e9)), out = [], vus = new Set();
    const ps = melanger(parts.map(p => ({ ch:m.chapitres.find(c => c.id === p.ch), idx:p.idx })).filter(p => p.ch), r); if(!ps.length) return [];
    for(let essais = 0; out.length < n && essais < n * 15; essais++){
      const p = ps[(out.length + essais) % ps.length], ch = p.ch; let x = null, idx = null;
      // v13.1 : une tranche de banque non traduite est remplacée par le générateur traduit du chapitre.
      const tr = traduit(m, ch), bqOk = ch.banque && ch.banque.length && (!tr || banqueTraduite(m, ch)), genOk = (!p.idx || (tr && !bqOk)) && ch.gen && (!tr || genTraduit(ch));
      if(genOk && (!bqOk || r() < .6)) x = ch.gen(r, niveau, tr ? LANGUE() : 'fr');
      else if(bqOk){ const nv = indicesNiveau(ch, niveau), pool = limiteLangue(tr, ch, (p.idx || ch.banque.map((_, i) => i)).filter(i => !nv || nv.includes(i))); if(!pool.length) continue; idx = pool[Math.floor(r() * pool.length)]; x = ch.banque[idx]; }
      if(!x) continue;
      const q = enQuestion(m, ch, x, ton, r, idx); if(vus.has(q.enonce + '|' + q.bon) || !q.faux.length) continue;
      vus.add(q.enonce + '|' + q.bon); out.push(q);
    }
    return out;
  }
  // v6.71+ : « pièges sérieux » pour les contrôles. Une réponse juste longue et précise face à des leurres courts et farfelus
  // (« une plage privée », « un petit village ») se devine sans rien savoir. En contrôle, ces leurres trop courts sont remplacés
  // par la bonne réponse d'une AUTRE question du même chapitre (même langue, longueur voisine) : il faut alors vraiment distinguer
  // les notions proches. Garde-fous pour ne jamais créer deux bonnes réponses : pas de question à trou, négative ou « un exemple » ;
  // la réponse empruntée ne doit ni ressembler à la bonne réponse, ni venir d'une question sur le même sujet, ni figurer dans la règle.
  const VIDES = new Set('les des une pour dans avec sans sont qui que quoi quel quelle quels quelles est elle ils leur leurs plus mais donc cette ces son ses aux par sur entre comme what which with from that this their there they have does were when where whom whose about into los las una con para por del que qué cuál cuales como sus der die das den dem des ein eine einer und mit von für ist sind wie was welche welcher'.split(' '));
  const motsCles = s => new Set(String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/).filter(w => w.length >= 4 && !VIDES.has(w)));
  const recouvre = (a, b) => { if(!a.size || !b.size) return 0; let n = 0; a.forEach(w => { if(b.has(w)) n++; }); return n / Math.min(a.size, b.size); };
  const SANS_PIEGE = /_{2,}|…|\.\.\.|\b(complète|complete|completa|ergänze|vervollständige|exemple|example|ejemplo|beispiel|lequel n|laquelle n|which is not|isn’t|isn't|not\b|ne\b.{0,40}\bpas\b|n’est pas|n'est pas|no es|nicht|kein|sauf|except|excepto|außer|vrai ou faux|true or false|verdadero o falso|richtig oder falsch)/i;
  const COURT = .45;
  // Même type de question (où, quand, qui, pourquoi, comment, définition…) et même tournure de réponse (article, préposition, pronom…).
  const sans = x => String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ');
  const TYPES = [['ou', /^(ou |d ou |where |donde |de donde |wo |woher |wohin )/], ['quand', /^(quand |en quelle annee |a quelle epoque |when |in what year |cuando |en que ano |wann |in welchem jahr )/], ['qui', /^(qui |who |quien |quienes |wer )/],
    ['pourquoi', /^(pourquoi |why |por que |porque |warum |wieso |weshalb )/], ['comment', /^(comment |how |como |wie )/], ['combien', /^(combien |how many |how much |cuant|wie viel)/],
    ['def', /^(qu est ce qu|que (signifie|designe|veut dire|desigan?)|what (is|are|does)|que es|que son|was (ist|sind|bedeutet))/], ['que', /^(que |qu |what |que |was )/], ['quel', /^(quel|quelle|quels|quelles|which|cual|welche)/]];
  const typeQ = e => { const x = sans(e).replace(/^[^a-z]+/, '').replace(/^(dans|selon|pour|chez|en|a|au|in|for|according to|segun|para|nach|laut|bei) [^,?]{0,60}, /, ''); const t = TYPES.find(([, r]) => r.test(x)); if(!t) return '';
    if(t[0] !== 'quel' && t[0] !== 'que') return t[0];
    // « Quel génocide… » ne se mélange pas avec « Quel trajet… » : on garde le nom (ou le verbe après « que »).
    const m = x.split(/[^a-z0-9]+/).filter(Boolean).slice(1).filter(w => !/^(est|sont|etait|is|are|was|were|es|son|era|ist|sind|war|le|la|les|l|de|du|des|d|the|of|el|los|las|del|der|die|das|des|von|il|elle|on|ce|cet|cette)$/.test(w));
    return t[0] + ':' + (m[0] || ''); };
  const MOT1 = [['det', /^(un|une|le|la|les|l|des|du|the|a|an|el|los|las|una|der|die|das|den|dem|ein|eine|einen)$/], ['prep', /^(a|au|aux|dans|en|pour|par|avec|sur|sous|to|in|for|by|with|at|on|para|por|con|auf|fur|mit|zu|im|am)$/],
    ['pron', /^(il|ils|elle|elles|on|they|he|she|it|ellos|ellas|ella|el|er|sie|es)$/], ['car', /^(parce|car|because|porque|weil|da)$/], ['quand', /^(quand|lorsque|when|cuando|wenn|als)$/]];
  const typeR = b => { const w = sans(b).split(/[^a-z0-9]+/).filter(Boolean)[0] || ''; const t = MOT1.find(([, r]) => r.test(w)); return t ? t[0] : /^\d/.test(w) ? 'nb' : 'autre'; };
  function piegesSerieux(liste, pool){
    if(!Array.isArray(liste) || !Array.isArray(pool)) return liste;
    return liste.map(q => {
      const bon = String(q.bon || ''); if(bon.length < 25 || SANS_PIEGE.test(String(q.enonce || '')) || !Array.isArray(q.faux)) return q;
      const courts = q.faux.map((f, i) => [f, i]).filter(([f]) => String(f.en).length < COURT * bon.length).sort((a, b) => String(a[0].en).length - String(b[0].en).length);
      if(!courts.length) return q;
      const tq = typeQ(q.enonce), tr = typeR(bon); if(!tq) return q;
      const kb = motsCles(bon), ke = motsCles(q.enonce), regle = String(q.regle || '').toLowerCase(), deja = new Set([bon].concat(q.faux.map(f => String(f.en))).map(x => x.toLowerCase()));
      const cand = pool.filter(p => p !== q && p.chap === q.chap && (p.lang || 'fr') === (q.lang || 'fr') && p.enonce !== q.enonce && typeof p.bon === 'string').filter(p => {
        const b = p.bon, l = b.length / bon.length; if(l < .6 || l > 1.6 || typeQ(p.enonce) !== tq || typeR(b) !== tr || deja.has(b.toLowerCase()) || (regle && regle.includes(b.toLowerCase()))) return false;
        return recouvre(motsCles(b), kb) < .34 && recouvre(motsCles(p.enonce), ke) < .5;
      });
      if(!cand.length) return q;
      const faux = q.faux.map(f => Object.assign({}, f)), pris = new Set();
      for(const [, i] of courts){
        const c = cand.find(p => !pris.has(p.bon.toLowerCase())); if(!c) break; pris.add(c.bon.toLowerCase());
        faux[i] = { en:c.bon, vanne:AUTRE[(q.lang || 'fr')] || AUTRE.fr, emprunt:true };
      }
      return Object.assign({}, q, { faux, piegesSerieux:true });
    });
  }
  const AUTRE = { fr:'Ça, c’est la réponse à une autre question du même chapitre : relis bien ce qu’on te demande. 🔍', en:'That is the answer to another question in the same chapter: read carefully what you are asked. 🔍', es:'Esa es la respuesta a otra pregunta del mismo capítulo: lee bien lo que se pregunta. 🔍', de:'Das ist die Antwort auf eine andere Frage aus demselben Kapitel: Lies genau, was gefragt wird. 🔍' };

  // v15.03 : histoire-géographie — on distingue l’histoire, la géographie et l’EMC (choix « 📜 Histoire · 🌍 Géographie · ⚖️ EMC »).
  // discipline(m, c) : 'H', 'G', 'EMC' ou 'M' (chapitre mêlant plusieurs disciplines) ; null pour les autres matières.
  const DISC_CE2 = { frise:'H', generations:'H', 'ecole-autrefois':'H', 'vie-autrefois':'H', transports:'H', communication:'H', patrimoine:'H', metiers:'H',
    plans:'G', 'carte-france':'G', continents:'G', paysages:'G', 'ville-campagne':'G', 'enfants-monde':'G', 'climats-habitats':'G', commune:'EMC', symboles:'EMC' };
  // v15.03 (suite) : dans les autres matières, la « discipline » est le domaine du chapitre (« d:Physique », « d:Chimie »,
  // « d:Grammaire »…), sauf les domaines qui regroupent tout le programme (par thème, repères, cours de l’année, compléments…).
  const DOM_TOUT = /^(Par thème|Repères|Cours de l’année|Compléments du programme|Révisions?|Toute l’année|Examens?)$/i;
  function discipline(m, c){
    if(!m || !c) return null;
    if(m.id !== 'histoire' && m.alias !== 'histoire') return c.dom && !DOM_TOUT.test(c.dom) ? 'd:' + c.dom : 'M';
    if(c.dom === 'Histoire') return 'H'; if(c.dom === 'Géographie') return 'G'; if(c.dom === 'EMC') return 'EMC';
    const id = c.id;
    if(id === 'th-geo') return 'G'; if(id === 'th-emc') return 'EMC'; if(/^th-/.test(id)) return 'H';
    if(/^(r-h|cours-h\d|cpl-h)/.test(id)) return 'H'; if(/^cours-g\d/.test(id)) return 'G'; if(/^cours-emc/.test(id)) return 'EMC';
    let k = id.match(/^ce2h-(.+)$/); if(k && DISC_CE2[k[1]]) return DISC_CE2[k[1]];
    if(id === 'qlm-calendrier') return 'H'; if(id === 'qlm-espace') return 'G';
    if(/emc|x-symboles|x-elections|x-mandats/.test(id)) return 'EMC';
    if(/-h-|histoire|x-dates|x-frise|x-siecles|y-rois|y-dates/.test(id)) return 'H';
    if(/-g-|geo|x-fleuves|villes-fleuves|x-montagnes|x-capitales|y-continents|y-distance|y-tri/.test(id)) return 'G';
    return 'M';
  }
  // Disciplines présentes à un niveau (au moins 2 pour proposer le choix).
  function disciplines(id, niveau){ const m = trouver(id); if(!m) return []; const n = {}, ordre = []; chapitres(id, niveau).forEach(c => { const d = discipline(m, c); if(d && d !== 'M'){ if(!n[d]) ordre.push(d); n[d] = (n[d] || 0) + 1; } });
    if(m.id === 'histoire' || m.alias === 'histoire') return ['H', 'G', 'EMC'].filter(d => n[d]).map(d => ({ d, n:n[d] }));
    return ordre.length >= 2 && ordre.length <= 12 ? ordre.map(d => ({ d, n:n[d] })) : []; }
  // v15.03 : réviser une notion précise (« pyramides », « volcans ») : chapitres et questions qui en parlent.
  // Mots sans accents ni majuscules, pluriels simples ; tous les mots doivent être présents. Priorité à la classe choisie,
  // puis aux autres classes si la notion y est trop peu présente.
  const plat = x => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ');
  const racine = w => w.length > 4 ? w.replace(/(aux|eaux|s|x)$/, '') : w;
  function chercher(id, texte, niveau, disc){
    const m = trouver(id); if(!m) return null;
    const mots = plat(texte).split(/[^a-z0-9]+/).filter(w => w.length >= 3 && !VIDES.has(w)).map(racine); if(!mots.length) return null;
    const ok = t => { const p = ' ' + plat(t).split(/[^a-z0-9]+/).map(racine).join(' ') + ' '; return mots.every(w => p.includes(' ' + w) ); };
    const res = (chs, nivF) => { const parts = [], liste = []; let nq = 0;
      for(const c of chs){ if(c.theme || (disc && discipline(m, c) !== disc && discipline(m, c) !== 'M')) continue;
        const nv = nivF ? indicesNiveau(c, nivF) : null, idx = [];
        (c.banque || []).forEach((q, i) => { if(nv && !nv.includes(i)) return; const t = Array.isArray(q) ? q[0] + ' ' + q[1] + ' ' + (q[3] || '') : (q.enonce + ' ' + q.bon + ' ' + (q.regle || '')); if(ok(t)) idx.push(i); });
        const nomOk = ok(c.nom);
        // Un chapitre dont le titre porte la notion est pris en entier (toutes ses questions), sinon seulement les questions qui en parlent.
        if(nomOk && c.banque && c.banque.length){ const all = nv || c.banque.map((_, i) => i); parts.push({ ch:c.id, idx:all }); nq += all.length; liste.unshift({ c, n:all.length }); }
        else if(idx.length){ parts.push({ ch:c.id, idx }); nq += idx.length; liste.push({ c, n:idx.length }); }
        else if(nomOk && c.gen && nivF){ parts.push({ ch:c.id, idx:null }); nq += 10; liste.unshift({ c, n:0 }); } }
      return { parts, liste, nq }; };
    const ici = res(chapitres(id, niveau), niveau);
    if(ici.nq >= 6) return Object.assign(ici, { niveau, partout:false });
    const tout = res(m.chapitres, null);
    return Object.assign(tout.nq > ici.nq ? tout : ici, { niveau, partout:tout.nq > ici.nq });
  }
  function ajouter(m){ if(!trouver(m.id)) LISTE.push(m); }
  window.MATIERES = { equilibrer, NIVEAUX, LISTE, ajouter, trouver, parCle, chapitres, indicesNiveau, niveauxDe, serie, trimestres, serieParts, piegesSerieux, discipline, disciplines, chercher, hasard, melanger, langue:LANGUE, langueDe, traduit, nom, nomChap, nomDom, auNiveau };
})();
