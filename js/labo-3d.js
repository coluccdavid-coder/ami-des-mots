// Ami des mots — v12.80 : 🧊 l’onglet 3D du Labo maths (comme la calculatrice 3D de GeoGebra, sans rien d’extérieur).
// • Solides : cube, pavé, pyramide, prisme, cylindre, cône, boule — dimensions aux curseurs, volume et aire calculés avec la formule.
// • Sections : un plan parallèle à la base coupe le solide ; la section et son aire suivent le curseur (programme de 3e).
// • Surfaces : z = f(x, y) tapée comme sur la copie (x² + y², sin x cos y…), lue sans eval par js/labo-expr.js (y devient une lettre permise).
// • Points dans l’espace : A et B par leurs coordonnées, segment [AB], milieu, longueur, vecteur AB (lycée).
// JSXGraph (licence MIT, servi par le site) dessine en 3D ; on fait tourner la figure au doigt ou avec les curseurs.
(function(){
  'use strict';
  const T6 = (...x) => x;
  const TX = {
    nom:T6('🧊 3D', '🧊 3D', '🧊 3D', '🧊 3D', '🧊 3D', '🧊 3D'),
    intro:T6('Fais tourner la figure au doigt (ou avec les curseurs). Les mesures suivent les dimensions.', 'Turn the figure with your finger (or the sliders). The measurements follow the dimensions.', 'Gira la figura con el dedo (o con los deslizadores). Las medidas siguen las dimensiones.', 'Dreh die Figur mit dem Finger (oder mit den Schiebereglern). Die Maße folgen den Abmessungen.', 'Fai ruotare la figura con il dito (o con i cursori). Le misure seguono le dimensioni.', 'Roda a figura com o dedo (ou com os cursores). As medidas acompanham as dimensões.'),
    m_solides:T6('Solides', 'Solids', 'Sólidos', 'Körper', 'Solidi', 'Sólidos'), m_sections:T6('Sections', 'Cross-sections', 'Secciones', 'Schnitte', 'Sezioni', 'Secções'),
    m_surface:T6('Surface z = f(x, y)', 'Surface z = f(x, y)', 'Superficie z = f(x, y)', 'Fläche z = f(x, y)', 'Superficie z = f(x, y)', 'Superfície z = f(x, y)'),
    m_points:T6('Points dans l’espace', 'Points in space', 'Puntos en el espacio', 'Punkte im Raum', 'Punti nello spazio', 'Pontos no espaço'),
    cube:T6('Cube', 'Cube', 'Cubo', 'Würfel', 'Cubo', 'Cubo'), pave:T6('Pavé droit', 'Cuboid', 'Ortoedro', 'Quader', 'Parallelepipedo', 'Paralelepípedo'),
    pyramide:T6('Pyramide (base carrée)', 'Pyramid (square base)', 'Pirámide (base cuadrada)', 'Pyramide (quadratische Grundfläche)', 'Piramide (base quadrata)', 'Pirâmide (base quadrada)'),
    prisme:T6('Prisme (base triangle rectangle)', 'Prism (right-triangle base)', 'Prisma (base triángulo rectángulo)', 'Prisma (rechtwinklige Dreiecksgrundfläche)', 'Prisma (base triangolo rettangolo)', 'Prisma (base triângulo retângulo)'),
    cylindre:T6('Cylindre', 'Cylinder', 'Cilindro', 'Zylinder', 'Cilindro', 'Cilindro'), cone:T6('Cône', 'Cone', 'Cono', 'Kegel', 'Cono', 'Cone'), boule:T6('Boule', 'Sphere', 'Esfera', 'Kugel', 'Sfera', 'Esfera'),
    cote:T6('côté a', 'side a', 'lado a', 'Seite a', 'lato a', 'lado a'), longueur:T6('longueur L', 'length L', 'largo L', 'Länge L', 'lunghezza L', 'comprimento L'), largeur:T6('largeur ℓ', 'width ℓ', 'ancho ℓ', 'Breite ℓ', 'larghezza ℓ', 'largura ℓ'),
    hauteur:T6('hauteur h', 'height h', 'altura h', 'Höhe h', 'altezza h', 'altura h'), rayon:T6('rayon r', 'radius r', 'radio r', 'Radius r', 'raggio r', 'raio r'),
    cotes:T6('côtés de l’angle droit a et b', 'sides of the right angle a and b', 'catetos a y b', 'Katheten a und b', 'cateti a e b', 'catetos a e b'),
    volume:T6('Volume', 'Volume', 'Volumen', 'Volumen', 'Volume', 'Volume'), aire:T6('Aire totale', 'Total surface area', 'Área total', 'Oberfläche', 'Area totale', 'Área total'),
    plan:T6('hauteur du plan de coupe', 'height of the cutting plane', 'altura del plano de corte', 'Höhe der Schnittebene', 'altezza del piano di taglio', 'altura do plano de corte'),
    section:T6('Section', 'Cross-section', 'Sección', 'Schnittfläche', 'Sezione', 'Secção'),
    s_rect:T6('un rectangle de mêmes dimensions que la base', 'a rectangle the same size as the base', 'un rectángulo de las mismas dimensiones que la base', 'ein Rechteck so groß wie die Grundfläche', 'un rettangolo delle stesse dimensioni della base', 'um retângulo com as mesmas dimensões da base'),
    s_carre:T6('un carré, réduction de la base (coefficient k = {k})', 'a square, a reduction of the base (scale factor k = {k})', 'un cuadrado, reducción de la base (coeficiente k = {k})', 'ein Quadrat, Verkleinerung der Grundfläche (Faktor k = {k})', 'un quadrato, riduzione della base (coefficiente k = {k})', 'um quadrado, redução da base (coeficiente k = {k})'),
    s_disque:T6('un disque de rayon {r}', 'a disc of radius {r}', 'un círculo de radio {r}', 'eine Kreisscheibe mit Radius {r}', 'un disco di raggio {r}', 'um círculo de raio {r}'),
    s_tri:T6('un triangle rectangle de mêmes dimensions que la base', 'a right triangle the same size as the base', 'un triángulo rectángulo de las mismas dimensiones que la base', 'ein rechtwinkliges Dreieck so groß wie die Grundfläche', 'un triangolo rettangolo delle stesse dimensioni della base', 'um triângulo retângulo com as mesmas dimensões da base'),
    s_rien:T6('le plan ne coupe pas le solide', 'the plane does not cut the solid', 'el plano no corta el sólido', 'die Ebene schneidet den Körper nicht', 'il piano non taglia il solido', 'o plano não corta o sólido'),
    tourner:T6('tourner', 'turn', 'girar', 'drehen', 'ruota', 'rodar'), incliner:T6('incliner', 'tilt', 'inclinar', 'neigen', 'inclina', 'inclinar'),
    exemples:T6('Exemples :', 'Examples:', 'Ejemplos:', 'Beispiele:', 'Esempi:', 'Exemplos:'), tracer:T6('Tracer', 'Plot', 'Trazar', 'Zeichnen', 'Traccia', 'Traçar'),
    e_inconnu:T6('Un mot inconnu s’est glissé dedans : ici, les lettres permises sont x et y. 🕵️', 'An unknown word slipped in: here the letters allowed are x and y. 🕵️', 'Se coló una palabra desconocida: aquí las letras permitidas son x e y. 🕵️', 'Ein unbekanntes Wort hat sich eingeschlichen: Hier sind x und y erlaubt. 🕵️', 'Si è infilata una parola sconosciuta: qui le lettere permesse sono x e y. 🕵️', 'Infiltrou-se uma palavra desconhecida: aqui as letras permitidas são x e y. 🕵️'),
    milieu:T6('milieu de [AB]', 'midpoint of [AB]', 'punto medio de [AB]', 'Mittelpunkt von [AB]', 'punto medio di [AB]', 'ponto médio de [AB]'),
    longAB:T6('longueur AB', 'length AB', 'longitud AB', 'Länge AB', 'lunghezza AB', 'comprimento AB'), vecteur:T6('vecteur', 'vector', 'vector', 'Vektor', 'vettore', 'vetor')
  };
  const SOLIDES = ['cube', 'pave', 'pyramide', 'prisme', 'cylindre', 'cone', 'boule'];
  // Dimensions par solide : [clé, texte, valeur de départ].
  const DIMS = { cube:[['a', 'cote', 3]], pave:[['L', 'longueur', 4], ['l', 'largeur', 2], ['h', 'hauteur', 3]], pyramide:[['a', 'cote', 4], ['h', 'hauteur', 4]],
    prisme:[['a', 'cotes', 3], ['b', 'cotes', 2], ['h', 'hauteur', 3]], cylindre:[['r', 'rayon', 2], ['h', 'hauteur', 4]], cone:[['r', 'rayon', 2], ['h', 'hauteur', 4]], boule:[['r', 'rayon', 2.5]] };
  // Volume et aire totale (formules du collège), avec la formule écrite.
  function mesures(s, d){
    const P = Math.PI, a = d.a, h = d.h, r = d.r;
    switch(s){
      case 'cube': return { V:a ** 3, A:6 * a * a, fV:'a³', fA:'6a²' };
      case 'pave': return { V:d.L * d.l * h, A:2 * (d.L * d.l + d.L * h + d.l * h), fV:'L × ℓ × h', fA:'2(Lℓ + Lh + ℓh)' };
      case 'pyramide': { const ap = Math.hypot(h, a / 2); return { V:a * a * h / 3, A:a * a + 2 * a * ap, fV:'a² × h ÷ 3', fA:'a² + 4 × (a × apothème ÷ 2)' }; }
      case 'prisme': { const c = Math.hypot(a, d.b); return { V:a * d.b / 2 * h, A:a * d.b + (a + d.b + c) * h, fV:'(a × b ÷ 2) × h', fA:'2 × (ab ÷ 2) + (a + b + c) × h' }; }
      case 'cylindre': return { V:P * r * r * h, A:2 * P * r * r + 2 * P * r * h, fV:'π r² h', fA:'2πr² + 2πrh' };
      case 'cone': return { V:P * r * r * h / 3, A:P * r * r + P * r * Math.hypot(r, h), fV:'π r² h ÷ 3', fA:'πr² + πr × génératrice' };
      case 'boule': return { V:4 / 3 * P * r ** 3, A:4 * P * r * r, fV:'4/3 π r³', fA:'4πr²' };
    }
    return { V:NaN, A:NaN, fV:'', fA:'' };
  }
  // Section par le plan z = zp (parallèle à la base) : { type, aire, k?, r? } ou null si le plan ne coupe pas.
  function section(s, d, zp){
    const h = s === 'boule' ? 2 * d.r : s === 'cube' ? d.a : d.h;
    if(!(zp >= 0 && zp <= h)) return null;
    switch(s){
      case 'cube': return { type:'rect', aire:d.a * d.a };
      case 'pave': return { type:'rect', aire:d.L * d.l };
      case 'prisme': return { type:'tri', aire:d.a * d.b / 2 };
      case 'pyramide': { const k = 1 - zp / d.h; return { type:'carre', k, aire:(k * d.a) ** 2 }; }
      case 'cylindre': return { type:'disque', r:d.r, aire:Math.PI * d.r * d.r };
      case 'cone': { const r = d.r * (1 - zp / d.h); return { type:'disque', r, aire:Math.PI * r * r }; }
      case 'boule': { const r = Math.sqrt(Math.max(0, d.r * d.r - (zp - d.r) ** 2)); return { type:'disque', r, aire:Math.PI * r * r }; }
    }
    return null;
  }

  let ctx = null, mode = 'solides', solide = 'pave', dims = {}, zp = 1, surf = 'x² + y²', pts = { A:[1, -2, 0], B:[-2, 3, 4] }, board = null, view = null;
  const t = k => (TX[k] || [k])[ctx.LI] || TX[k][0];
  const tl = k => ctx.t(k);
  function dimsDe(s){ const o = {}; for(const [k, , v] of DIMS[s]) o[k] = dims[s + k] != null ? dims[s + k] : v; return o; }

  function ouvrir(c){
    ctx = c; const esc = c.esc, $ = c.$;
    const MODES = ['solides', 'sections', 'surface', 'points'];
    $('labo').innerHTML = '<section class="labo-panneau"><p class="labo-intro">' + esc(t('intro')) + '</p>' +
      '<div class="labo-sous" role="tablist">' + MODES.map(m => '<button class="labo-puce' + (m === mode ? ' actif' : '') + '" data-mode3d="' + m + '">' + esc(t('m_' + m)) + '</button>').join('') + '</div>' +
      '<div id="reglages-3d"></div><div class="labo-3d-grille"><div id="tableau-3d" class="labo-tableau jxgbox" aria-label="3D"></div>' +
      '<div><p class="labo-bornes">' + esc(t('tourner')) + ' <input type="range" id="az3d" min="0" max="6.28" step="0.02" value="1"> ' + esc(t('incliner')) + ' <input type="range" id="el3d" min="0" max="1.5" step="0.02" value="0.3"></p>' +
      '<ul id="mesures-3d" class="labo-rq"></ul></div></div></section>';
    document.querySelectorAll('[data-mode3d]').forEach(b => b.onclick = () => { mode = b.dataset.mode3d; ouvrir(ctx); });
    reglages(); dessiner();
    $('az3d').oninput = $('el3d').oninput = () => { if(!view) return; try{ view.az_slide.setValue(+$('az3d').value); view.el_slide.setValue(+$('el3d').value); board.update(); }catch(e){} };
  }
  function reglages(){
    const esc = ctx.esc, z = ctx.$('reglages-3d'), curseur = (id, lab, v, min, max, pas) => '<label class="labo-curseur"><b>' + esc(lab) + ' = <output id="v-' + id + '">' + esc(ctx.nb(v)) + '</output></b> <input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + pas + '" value="' + v + '"></label>';
    if(mode === 'solides' || mode === 'sections'){
      const d = dimsDe(solide), h = solide === 'boule' ? 2 * d.r : solide === 'cube' ? d.a : d.h; zp = Math.min(zp, h);
      z.innerHTML = '<div class="labo-outils">' + SOLIDES.map(s => '<button class="labo-outil' + (s === solide ? ' actif' : '') + '" data-solide="' + s + '">' + esc(t(s)) + '</button>').join('') + '</div>' +
        '<div class="labo-curseurs">' + DIMS[solide].map(([k, lab]) => curseur('d-' + k, k === 'b' ? 'b' : k === 'a' && solide === 'prisme' ? 'a' : t(lab), d[k], 0.5, 6, 0.5)).join('') +
        (mode === 'sections' ? curseur('zp', t('plan'), zp, 0, h, 0.1) : '') + '</div>';
      z.querySelectorAll('[data-solide]').forEach(b => b.onclick = () => { solide = b.dataset.solide; zp = 1; reglages(); dessiner(); });
      for(const [k] of DIMS[solide]) ctx.$('d-' + k).oninput = e => { dims[solide + k] = +e.target.value; ctx.$('v-d-' + k).textContent = ctx.nb(+e.target.value);
        if(mode === 'sections'){ const dd = dimsDe(solide), hh = solide === 'boule' ? 2 * dd.r : solide === 'cube' ? dd.a : dd.h, s = ctx.$('zp'); s.max = hh; if(zp > hh){ zp = hh; s.value = hh; ctx.$('v-zp').textContent = ctx.nb(hh); } }
        maj(); };
      if(mode === 'sections') ctx.$('zp').oninput = e => { zp = +e.target.value; ctx.$('v-zp').textContent = ctx.nb(zp); maj(); };
    } else if(mode === 'surface'){
      const EX = ['x² + y²', '(x² − y²) ÷ 4', 'sin x cos y', 'xy ÷ 3', '√(16 − x² − y²)', '3 − |x| − |y|'];
      z.innerHTML = '<p class="labo-champ"><label for="surf" style="color:#1B1446">z =</label> <input id="surf" class="labo-saisie" autocomplete="off" spellcheck="false" value="' + esc(surf) + '"> <button class="labo-bouton plein" id="tracer-3d">' + esc(t('tracer')) + '</button><span class="labo-erreur" id="err-3d" role="alert"></span></p>' +
        '<p class="labo-exemples">' + esc(t('exemples')) + ' ' + EX.map(e => '<button class="labo-puce" data-ex3d="' + esc(e) + '">' + esc(e) + '</button>').join('') + '</p>';
      ctx.$('tracer-3d').onclick = () => { surf = ctx.$('surf').value; dessiner(); }; ctx.$('surf').onkeydown = e => { if(e.key === 'Enter'){ surf = e.target.value; dessiner(); } };
      z.querySelectorAll('[data-ex3d]').forEach(b => b.onclick = () => { surf = b.dataset.ex3d; ctx.$('surf').value = surf; dessiner(); });
    } else {
      const champ = (p, i) => '<input type="number" step="0.5" min="-4" max="4" id="p' + p + i + '" value="' + pts[p][i] + '" aria-label="' + p + ' ' + 'xyz'[i] + '">';
      z.innerHTML = ['A', 'B'].map(p => '<p class="labo-bornes"><b>' + p + '</b> ( ' + [0, 1, 2].map(i => champ(p, i)).join(' ; ') + ' )</p>').join('');
      for(const p of ['A', 'B']) for(const i of [0, 1, 2]) ctx.$('p' + p + i).oninput = e => { const v = parseFloat(e.target.value); if(Number.isFinite(v)){ pts[p][i] = Math.max(-4, Math.min(4, v)); maj(); } };
    }
  }
  function nouveauTableau(){
    if(board) try{ JXG.JSXGraph.freeBoard(board); }catch(e){}
    board = JXG.JSXGraph.initBoard('tableau-3d', { boundingbox:[-8, 8, 8, -8], axis:false, showCopyright:false, showNavigation:false, keepAspectRatio:true, pan:{ enabled:false }, zoom:{ wheel:false } });
    if(ctx.retenirTableau) ctx.retenirTableau(board);
    const B = mode === 'surface' ? 4 : 5;
    view = board.create('view3d', [[-6, -4.5], [11, 11], [[-B, B], [-B, B], [-B, B]]], { xPlaneRear:{ visible:false }, yPlaneRear:{ visible:false }, zPlaneRear:{ visible:false }, az:{ slider:{ visible:false } }, el:{ slider:{ visible:false } }, bank:{ slider:{ visible:false } } });
    try{ view.az_slide.setValue(+ctx.$('az3d').value); view.el_slide.setValue(+ctx.$('el3d').value); }catch(e){}
  }
  const P3 = (x, y, z, o) => view.create('point3d', [x, y, z], Object.assign({ size:2, withLabel:false, fixed:true, fillColor:'#5B47C9', strokeColor:'#1B1446' }, o || {}));
  const L3 = (p, q, o) => view.create('line3d', [p, q], Object.assign({ strokeColor:'#1B1446', strokeWidth:2 }, o || {}));
  const F3 = (l, o) => view.create('polygon3d', l, Object.assign({ fillColor:'#FFC93C', fillOpacity:0.25, borders:{ strokeColor:'#1B1446', strokeWidth:2 } }, o || {}));
  const CERCLE = (r, z, c, x0, y0) => view.create('curve3d', [u => (x0 ? x0() : 0) + r() * Math.cos(u), u => (y0 ? y0() : 0) + r() * Math.sin(u), () => z(), [0, 2 * Math.PI]], { strokeColor:c || '#0B8E6E', strokeWidth:2 });

  function dessiner(){
    nouveauTableau();
    if(mode === 'solides' || mode === 'sections') dessinerSolide();
    else if(mode === 'surface') dessinerSurface();
    else dessinerPoints();
    maj();
  }
  function dessinerSolide(){
    const d = () => dimsDe(solide), s = solide;
    if(s === 'cube' || s === 'pave'){
      const L = () => s === 'cube' ? d().a : d().L, l = () => s === 'cube' ? d().a : d().l, h = () => s === 'cube' ? d().a : d().h;
      const c = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]].map(([i, j]) => [() => i * L() - L() / 2, () => j * l() - l() / 2]);
      const bas = c.map(([x, y]) => P3(x, y, 0)), haut = c.map(([x, y]) => P3(x, y, h));
      F3(bas); F3(haut); for(let i = 0; i < 4; i++) L3(bas[i], haut[i]);
    } else if(s === 'pyramide'){
      const a = () => d().a, c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => P3(() => i * a() / 2, () => j * a() / 2, 0)), S = P3(0, 0, () => d().h, { fillColor:'#FF5D7A' });
      F3(c); for(const p of c) L3(p, S);
    } else if(s === 'prisme'){
      const tri = z => [P3(() => -d().a / 2, () => -d().b / 2, z), P3(() => d().a / 2, () => -d().b / 2, z), P3(() => -d().a / 2, () => d().b / 2, z)];
      const bas = tri(0), haut = tri(() => d().h); F3(bas); F3(haut); for(let i = 0; i < 3; i++) L3(bas[i], haut[i]);
    } else if(s === 'cylindre' || s === 'cone'){
      const r = () => d().r, h = () => d().h; CERCLE(r, () => 0); if(s === 'cylindre') CERCLE(r, h);
      for(let k = 0; k < 4; k++){ const u = k * Math.PI / 2 + Math.PI / 4, p = P3(() => r() * Math.cos(u), () => r() * Math.sin(u), 0, { visible:false }), q = s === 'cylindre' ? P3(() => r() * Math.cos(u), () => r() * Math.sin(u), h, { visible:false }) : P3(0, 0, h, { fillColor:'#FF5D7A' }); L3(p, q, { strokeColor:'#0B8E6E' }); }
    } else if(s === 'boule'){
      const r = () => d().r; view.create('sphere3d', [P3(0, 0, r, { size:2 }), r], { strokeColor:'#0B8E6E', fillColor:'#22D8A8', fillOpacity:0.2 });
    }
    if(mode === 'sections'){
      // Le plan de coupe et la section, recalculés quand le curseur bouge.
      const S = () => section(s, d(), zp), h = () => zp, ok = () => !!S();
      if(s === 'cylindre' || s === 'cone' || s === 'boule') CERCLE(() => ok() ? S().r : 0, () => h() + (s === 'boule' ? 0 : 0), '#FF5D7A');
      else {
        const coin = s === 'pyramide' ? ([i, j]) => [() => i * (ok() ? S().k : 0) * d().a / 2, () => j * (ok() ? S().k : 0) * d().a / 2]
          : s === 'prisme' ? ([i, j]) => [() => i * d().a / 2, () => j * d().b / 2]
          : ([i, j]) => [() => i * (s === 'cube' ? d().a : d().L) / 2, () => j * (s === 'cube' ? d().a : d().l) / 2];
        const l = s === 'prisme' ? [[-1, -1], [1, -1], [-1, 1]] : [[-1, -1], [1, -1], [1, 1], [-1, 1]];
        F3(l.map(c => { const [x, y] = coin(c); return P3(x, y, h, { visible:false }); }), { fillColor:'#FF5D7A', fillOpacity:0.55, borders:{ strokeColor:'#C2185B', strokeWidth:2.5 } });
      }
    }
  }
  function dessinerSurface(){
    const err = ctx.$('err-3d'); if(err) err.textContent = '';
    let Y = 0; const r = window.LABO_EXPR.compiler(surf, { y:() => Y });
    if(!r.ok){ if(err) err.textContent = r.code === 'inconnu' ? t('e_inconnu') : tl('e_' + r.code); return; }
    const f = (x, y) => { Y = y; const z = r.f(x); return Number.isFinite(z) && Math.abs(z) <= 4.5 ? z : NaN; };   // hors de la boîte : pas dessiné
    view.create('functiongraph3d', [f, [-4, 4], [-4, 4]], { stepsU:30, stepsV:30, strokeWidth:0.6, strokeColor:'#5B47C9' });
    surfF = f;
  }
  let surfF = null, A = null, B = null;
  function dessinerPoints(){
    A = P3(() => pts.A[0], () => pts.A[1], () => pts.A[2], { size:4, name:'A', withLabel:true, fillColor:'#5B47C9' });
    B = P3(() => pts.B[0], () => pts.B[1], () => pts.B[2], { size:4, name:'B', withLabel:true, fillColor:'#FF5D7A' });
    L3(A, B, { strokeColor:'#0B8E6E', strokeWidth:3 });
    P3(() => (pts.A[0] + pts.B[0]) / 2, () => (pts.A[1] + pts.B[1]) / 2, () => (pts.A[2] + pts.B[2]) / 2, { size:3, name:'I', withLabel:true, fillColor:'#FFC93C' });
  }
  function maj(){
    if(board) board.update();
    const esc = ctx.esc, nb = ctx.nb, ul = ctx.$('mesures-3d'); if(!ul) return; const l = [];
    if(mode === 'solides' || mode === 'sections'){
      const d = dimsDe(solide), m = mesures(solide, d);
      l.push('<b>' + esc(t(solide)) + '</b>', esc(t('volume')) + ' = ' + esc(m.fV) + ' ≈ ' + esc(nb(m.V)), esc(t('aire')) + ' = ' + esc(m.fA) + ' ≈ ' + esc(nb(m.A)));
      if(mode === 'sections'){ const S = section(solide, d, zp);
        l.push('<b>' + esc(t('section')) + '</b> : ' + esc(!S ? t('s_rien') : S.type === 'carre' ? t('s_carre').replace('{k}', nb(S.k)) : S.type === 'disque' ? t('s_disque').replace('{r}', nb(S.r)) : S.type === 'tri' ? t('s_tri') : t('s_rect')) + (S ? ' ; ' + esc(t('aire').split(' ')[0].toLowerCase()) + ' ≈ ' + esc(nb(S.aire)) : '')); }
    } else if(mode === 'points'){
      const [a, b] = [pts.A, pts.B], I = a.map((x, i) => (x + b[i]) / 2), v = a.map((x, i) => b[i] - x), L = Math.hypot(...v);
      l.push('A (' + a.map(nb).join(' ; ') + ')', 'B (' + b.map(nb).join(' ; ') + ')', esc(t('vecteur')) + ' AB→ (' + v.map(nb).join(' ; ') + ')', esc(t('longAB')) + ' = √(' + v.map(x => nb(x * x)).join(' + ') + ') ≈ ' + esc(nb(L)), esc(t('milieu')) + ' : I (' + I.map(nb).join(' ; ') + ')');
    } else l.push('z = ' + esc(surf));
    ul.innerHTML = l.map(x => '<li>' + x + '</li>').join('');
  }
  window.LABO_3D = { nom:l => TX.nom[Math.max(0, ['fr', 'en', 'es', 'de', 'it', 'pt'].indexOf(l))], ouvrir, mesures, section, TX, SOLIDES, liberer:() => { if(board) try{ JXG.JSXGraph.freeBoard(board); }catch(e){} board = view = null; } };
})();
