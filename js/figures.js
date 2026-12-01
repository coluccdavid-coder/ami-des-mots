// Ami des mots — v10.86 : petites figures des exercices (géométrie, courbes, diagrammes, droites graduées, circuits).
// Une figure est décrite par un objet simple (« spec ») attaché à la question (q.figure) ; ce fichier la dessine en SVG.
// Règles : la figure aide à se représenter l'énoncé, elle ne donne jamais la réponse (l'inconnue est notée « ? ») ;
// pas de texte traduit dans le dessin (lettres, nombres et unités seulement) ; couleurs = currentColor (thème clair ou sombre).
(function(){
  'use strict';
  const W = 260, H = 190, M = 22;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' })[c]);
  const r1 = x => Math.round(x * 10) / 10;
  const txt = (x, y, s, o) => '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + ((o && o.a) || 'middle') + '" dominant-baseline="middle"' + (o && o.cl ? ' class="' + o.cl + '"' : '') + '>' + esc(s) + '</text>';
  const ligne = (a, b, cl) => '<line x1="' + r1(a[0]) + '" y1="' + r1(a[1]) + '" x2="' + r1(b[0]) + '" y2="' + r1(b[1]) + '"' + (cl ? ' class="' + cl + '"' : '') + '/>';
  const svg = (corps, w, h, alt) => '<svg class="fig-svg" viewBox="0 0 ' + (w || W) + ' ' + (h || H) + '" role="img"' + (alt ? ' aria-label="' + esc(alt) + '"' : '') + ' focusable="false">' + corps + '</svg>';

  // Mise à l'échelle : coordonnées « mathématiques » (y vers le haut) → pixels, en gardant les proportions.
  function cadre(pts, w, h, marge){
    w = w || W; h = h || H; marge = marge == null ? M : marge;
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min((w - 2 * marge) / ((x1 - x0) || 1), (h - 2 * marge) / ((y1 - y0) || 1));
    const dx = (w - k * (x1 - x0)) / 2, dy = (h - k * (y1 - y0)) / 2;
    return p => [dx + (p[0] - x0) * k, h - dy - (p[1] - y0) * k];
  }
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], mul = (a, k) => [a[0] * k, a[1] * k];
  const norme = v => Math.hypot(v[0], v[1]) || 1, unit = v => mul(v, 1 / norme(v));

  // ── Géométrie plane ──
  // spec : { t:'geo', pts:{A:[x,y]…}, poly:[['A','B','C']], seg:[['A','B','5 cm']], droit:[['B','A','C']] (angle droit en B),
  //          angle:[['A','B','C','35°']], cercle:[['O', rayon, 'r = 3']], cache:['O'] (point sans nom), demi:[['A','B']] (droite)
  //          par:[['M','N'],['B','C']] (mêmes marques = parallèles), egal:[['A','B'],['A','C']] (codage de longueurs égales) }
  function geo(s){
    const noms = Object.keys(s.pts || {});
    const tous = noms.map(n => s.pts[n]);
    (s.cercle || []).forEach(([c, ray]) => { const p = s.pts[c]; tous.push([p[0] - ray, p[1] - ray], [p[0] + ray, p[1] + ray]); });
    const T = cadre(tous), P = {}; noms.forEach(n => P[n] = T(s.pts[n]));
    const g = tous.reduce((a, p) => add(a, p), [0, 0]), G = T(mul(g, 1 / (tous.length || 1)));
    let out = '';
    (s.poly || []).forEach(l => out += '<polygon class="fig-forme" points="' + l.map(n => r1(P[n][0]) + ',' + r1(P[n][1])).join(' ') + '"/>');
    (s.cercle || []).forEach(([c, ray, lab]) => { const k = norme(sub(T([s.pts[c][0] + ray, s.pts[c][1]]), P[c]));
      out += '<circle class="fig-forme" cx="' + r1(P[c][0]) + '" cy="' + r1(P[c][1]) + '" r="' + r1(k) + '"/>';
      if(lab){ const e = add(P[c], [k, 0]); out += ligne(P[c], e, 'fig-pointille') + txt((P[c][0] + e[0]) / 2, P[c][1] - 8, lab, { cl:'fig-mesure' }); } });
    (s.demi || []).forEach(([a, b]) => { const u = unit(sub(P[b], P[a])); out += ligne(sub(P[a], mul(u, 400)), add(P[b], mul(u, 400)), 'fig-droite'); });
    (s.seg || []).forEach(([a, b, lab, cl, cote]) => { out += ligne(P[a], P[b], cl);
      if(lab != null && lab !== ''){ const m = mul(add(P[a], P[b]), .5), v = sub(P[b], P[a]); let nrm = unit([-v[1], v[0]]);
        if((m[0] + nrm[0] - G[0]) ** 2 + (m[1] + nrm[1] - G[1]) ** 2 < (m[0] - nrm[0] - G[0]) ** 2 + (m[1] - nrm[1] - G[1]) ** 2) nrm = mul(nrm, -1);
        if(cote === 'in') nrm = mul(nrm, -1);
        const q = add(m, mul(nrm, 11)); out += txt(q[0], q[1], lab, { cl:String(lab).includes('?') ? 'fig-inconnue' : 'fig-mesure' }); } });
    (s.droit || []).forEach(([o, a, b]) => { const u = mul(unit(sub(P[a], P[o])), 9), v = mul(unit(sub(P[b], P[o])), 9);
      out += '<polyline class="fig-marque" points="' + [add(P[o], u), add(add(P[o], u), v), add(P[o], v)].map(p => r1(p[0]) + ',' + r1(p[1])).join(' ') + '"/>'; });
    (s.angle || []).forEach(([a, o, b, lab, rayon]) => { const u = unit(sub(P[a], P[o])), v = unit(sub(P[b], P[o])), R = rayon || 20;
      const p1 = add(P[o], mul(u, R)), p2 = add(P[o], mul(v, R)), sens = (u[0] * v[1] - u[1] * v[0]) > 0 ? 1 : 0;
      out += '<path class="fig-marque" d="M' + r1(p1[0]) + ' ' + r1(p1[1]) + ' A' + R + ' ' + R + ' 0 0 ' + sens + ' ' + r1(p2[0]) + ' ' + r1(p2[1]) + '"/>';
      if(lab){ const bis = unit(add(u, v)), q = add(P[o], mul(bis, R + 13)); out += txt(q[0], q[1], lab, { cl:String(lab).includes('?') ? 'fig-inconnue' : 'fig-mesure' }); } });
    (s.par || []).forEach(([a, b]) => { const m = mul(add(P[a], P[b]), .5), u = unit(sub(P[b], P[a])), n = [-u[1], u[0]];
      const fl = (c) => { const t = add(c, mul(u, 4)); return '<polyline class="fig-marque" points="' + [add(sub(t, mul(u, 6)), mul(n, 4)), t, sub(sub(t, mul(u, 6)), mul(n, 4))].map(p => r1(p[0]) + ',' + r1(p[1])).join(' ') + '"/>'; };
      out += fl(m); });
    (s.egal || []).forEach(([a, b]) => { const m = mul(add(P[a], P[b]), .5), u = unit(sub(P[b], P[a])), n = mul([-u[1], u[0]], 5);
      out += ligne(sub(m, n), add(m, n), 'fig-marque'); });
    noms.forEach(n => { if((s.cache || []).includes(n)) return; const d = unit(sub(P[n], G)), q = add(P[n], mul(d, 12));
      out += '<circle class="fig-point" cx="' + r1(P[n][0]) + '" cy="' + r1(P[n][1]) + '" r="1.8"/>' + txt(q[0], q[1], n, { cl:'fig-nom' }); });
    return svg(out, W, H, s.alt);
  }

  // ── Courbes dans un repère ──
  // spec : { t:'graphe', x:[min,max], y:[min,max], courbes:[{ p:[[x,y]…], nom:'Cf' }], points:[[x,y,'A']], droites:[{ p:[[x,y],[x,y]], pointille:true }],
  //          grille:true, aires:[{ p:[[x,y]…] }] (zone hachurée, ex. intégrale) }
  function graphe(s){
    let [x0, x1] = s.x, [y0, y1] = s.y; const w = W, h = H, m = 18;
    // Repère orthonormé : même unité sur les deux axes (un cercle reste rond, un carreau reste carré).
    if(s.ortho){ const kx = (w - 2 * m) / (x1 - x0), ky = (h - 2 * m) / (y1 - y0);
      if(kx > ky){ const e = (w - 2 * m) / ky - (x1 - x0); x0 -= e / 2; x1 += e / 2; } else { const e = (h - 2 * m) / kx - (y1 - y0); y0 -= e / 2; y1 += e / 2; } }
    const X = x => m + (x - x0) / (x1 - x0) * (w - 2 * m), Y = y => h - m - (y - y0) / (y1 - y0) * (h - 2 * m);
    const pas = (a, b) => { const e = (b - a) / 7, p = 10 ** Math.floor(Math.log10(e)); return [1, 2, 5, 10].map(k => k * p).find(k => k >= e) || 10 * p; };
    const px = s.pasX || pas(x0, x1), py = s.pasY || pas(y0, y1);
    let out = '<rect class="fig-fond" x="' + m + '" y="' + m + '" width="' + (w - 2 * m) + '" height="' + (h - 2 * m) + '"/>';
    if(s.grille !== false){ for(let x = Math.ceil(x0 / px) * px; x <= x1 + 1e-9; x += px) out += ligne([X(x), m], [X(x), h - m], 'fig-grille');
      for(let y = Math.ceil(y0 / py) * py; y <= y1 + 1e-9; y += py) out += ligne([m, Y(y)], [w - m, Y(y)], 'fig-grille'); }
    const ax = Math.min(Math.max(0, x0), x1), ay = Math.min(Math.max(0, y0), y1);
    (s.aires || []).forEach(a => { out += '<polygon class="fig-aire" points="' + a.p.map(([x, y]) => r1(X(x)) + ',' + r1(Y(y))).join(' ') + '"/>'; });
    out += ligne([m, Y(ay)], [w - m + 6, Y(ay)], 'fig-axe') + ligne([X(ax), h - m], [X(ax), m - 6], 'fig-axe');
    out += '<polygon class="fig-fleche" points="' + [[w - m + 6, Y(ay)], [w - m, Y(ay) - 3], [w - m, Y(ay) + 3]].map(p => r1(p[0]) + ',' + r1(p[1])).join(' ') + '"/>';
    out += '<polygon class="fig-fleche" points="' + [[X(ax), m - 6], [X(ax) - 3, m], [X(ax) + 3, m]].map(p => r1(p[0]) + ',' + r1(p[1])).join(' ') + '"/>';
    // Graduations : 0, puis un pas en x et en y (lecture des unités), sauf si s.graduer demande toutes.
    const nb = v => String(Math.round(v * 100) / 100).replace('.', ',').replace('-', '−');
    if(s.graduer){ for(let x = Math.ceil(x0 / px) * px; x <= x1 + 1e-9; x += px) if(Math.abs(x) > 1e-9) out += txt(X(x), Y(ay) + 9, nb(x), { cl:'fig-grad' });
      for(let y = Math.ceil(y0 / py) * py; y <= y1 + 1e-9; y += py) if(Math.abs(y) > 1e-9) out += txt(X(ax) - 4, Y(y), nb(y), { cl:'fig-grad', a:'end' }); }
    else { if(x0 <= 0 && 0 <= x1 && y0 <= 0 && 0 <= y1) out += txt(X(0) - 6, Y(0) + 8, '0', { cl:'fig-grad' });
      if(px <= x1) out += txt(X(px), Y(ay) + 9, nb(px), { cl:'fig-grad' }); if(py <= y1) out += txt(X(ax) - 5, Y(py), nb(py), { cl:'fig-grad', a:'end' }); }
    out += '<clipPath id="fig-clip"><rect x="' + m + '" y="' + m + '" width="' + (w - 2 * m) + '" height="' + (h - 2 * m) + '"/></clipPath><g clip-path="url(#fig-clip)">';
    (s.droites || []).forEach(d => { const [[a, b], [c, e]] = d.p, k = 50; const u = [c - a, e - b];
      out += ligne([X(a - u[0] * k), Y(b - u[1] * k)], [X(c + u[0] * k), Y(e + u[1] * k)], d.pointille ? 'fig-pointille' : 'fig-tangente'); });
    (s.courbes || []).forEach(c => { let d = '', lev = true;
      c.p.forEach(([x, y]) => { if(!isFinite(y) || y < y0 - 3 * (y1 - y0) || y > y1 + 3 * (y1 - y0)){ lev = true; return; } d += (lev ? 'M' : 'L') + r1(X(x)) + ' ' + r1(Y(y)) + ' '; lev = false; });
      out += '<path class="fig-courbe" d="' + d + '"/>'; });
    out += '</g>';
    (s.courbes || []).forEach(c => { if(!c.nom) return; const vis = c.p.filter(([x, y]) => isFinite(y) && y >= y0 && y <= y1); if(!vis.length) return;
      const [x, y] = vis[Math.floor(vis.length * .8)]; out += txt(X(x) + 4, Y(y) - 9, c.nom, { cl:'fig-nom', a:'start' }); });
    (s.points || []).forEach(([x, y, n]) => { out += '<circle class="fig-point" cx="' + r1(X(x)) + '" cy="' + r1(Y(y)) + '" r="2.4"/>' + (n ? txt(X(x) + 7, Y(y) - 8, n, { cl:'fig-nom', a:'start' }) : ''); });
    (s.reperes || []).forEach(([x, y]) => { out += ligne([X(x), Y(y)], [X(x), Y(ay)], 'fig-pointille') + ligne([X(x), Y(y)], [X(ax), Y(y)], 'fig-pointille'); });
    return svg(out, w, h, s.alt);
  }
  // Échantillonne une fonction (les specs restent des données simples, sans fonction dedans).
  function courbe(f, a, b, n){ n = n || 120; const p = []; for(let i = 0; i <= n; i++){ const x = a + (b - a) * i / n; let y; try{ y = f(x); }catch(e){ y = NaN; } p.push([Math.round(x * 1e4) / 1e4, Math.round(y * 1e4) / 1e4]); } return p; }

  // ── Diagramme en barres ── spec : { t:'barres', noms:['lun',…], val:[3,5,…], unite:'' }
  function barres(s){
    const n = s.val.length, max = Math.max(...s.val, 1), m = 22, bw = (W - 2 * m) / n;
    const pas = [1, 2, 5, 10, 20, 50, 100, 200, 500].find(k => max / k <= 6) || 1000, haut = Math.ceil(max / pas) * pas, Y = v => H - m - v / haut * (H - 2 * m - 6);
    let out = '';
    for(let v = 0; v <= haut; v += pas) out += ligne([m, Y(v)], [W - m / 2, Y(v)], 'fig-grille') + txt(m - 4, Y(v), String(v), { cl:'fig-grad', a:'end' });
    s.val.forEach((v, i) => { const x = m + i * bw + bw * .18; out += '<rect class="fig-barre" x="' + r1(x) + '" y="' + r1(Y(v)) + '" width="' + r1(bw * .64) + '" height="' + r1(Y(0) - Y(v)) + '"/>';
      if(s.noms) out += txt(x + bw * .32, H - m + 10, s.noms[i], { cl:'fig-grad' }); });
    out += ligne([m, Y(0)], [W - m / 2, Y(0)], 'fig-axe') + ligne([m, Y(0)], [m, m - 4], 'fig-axe');
    return svg(out, W, H, s.alt);
  }

  // ── Boîte à moustaches ── spec : { t:'boite', v:[min, Q1, médiane, Q3, max] }
  function boite(s){
    const [a, q1, me, q3, b] = s.v, h = 90, m = 20, e = Math.max(1, b - a), lo = a - e * .08, hi = b + e * .08, X = x => m + (x - lo) / (hi - lo) * (W - 2 * m), y = 34;
    const pas = [1, 2, 5, 10, 20, 50, 100].find(k => (hi - lo) / k <= 10) || 100;
    let out = ligne([X(a), y], [X(q1), y]) + ligne([X(q3), y], [X(b), y]) + ligne([X(a), y - 7], [X(a), y + 7]) + ligne([X(b), y - 7], [X(b), y + 7]);
    out += '<rect class="fig-forme" x="' + r1(X(q1)) + '" y="' + (y - 13) + '" width="' + r1(X(q3) - X(q1)) + '" height="26"/>' + ligne([X(me), y - 13], [X(me), y + 13], 'fig-tangente');
    const ya = 66; out += ligne([m - 6, ya], [W - m + 6, ya], 'fig-axe');
    for(let x = Math.ceil(lo / pas) * pas; x <= hi; x += pas) out += ligne([X(x), ya - 3], [X(x), ya + 3], 'fig-axe') + txt(X(x), ya + 12, String(x), { cl:'fig-grad' });
    return svg(out, W, h, s.alt);
  }

  // ── Droite graduée ── spec : { t:'graduee', min, max, pas, sous:1 (graduations secondaires), points:[[x,'A']], etiquettes:[x…] }
  function graduee(s){
    const h = 70, m = 18, X = x => m + (x - s.min) / (s.max - s.min) * (W - 2 * m), y = 38;
    const nb = v => String(Math.round(v * 1000) / 1000).replace('.', ',').replace('-', '−');
    let out = ligne([m - 8, y], [W - m + 10, y], 'fig-axe') + '<polygon class="fig-fleche" points="' + (W - m + 10) + ',' + y + ' ' + (W - m + 4) + ',' + (y - 3) + ' ' + (W - m + 4) + ',' + (y + 3) + '"/>';
    const fin = s.pas / (s.sous || 1);
    for(let i = 0, x = s.min; x <= s.max + 1e-9; i++, x = s.min + i * fin){ const grand = Math.abs((x - s.min) / s.pas - Math.round((x - s.min) / s.pas)) < 1e-6;
      out += ligne([X(x), y - (grand ? 6 : 3)], [X(x), y + (grand ? 6 : 3)], 'fig-axe'); }
    (s.etiquettes || []).forEach(x => out += txt(X(x), y + 16, nb(x), { cl:'fig-grad' }));
    (s.points || []).forEach(([x, n]) => out += '<circle class="fig-point" cx="' + r1(X(x)) + '" cy="' + y + '" r="2.6"/>' + txt(X(x), y - 14, n, { cl:'fig-nom' }));
    return svg(out, W, h, s.alt);
  }

  // ── Solides en perspective cavalière ── spec : { t:'solide', forme:'pave'|'cube'|'cylindre'|'cone'|'pyramide'|'sphere', cotes:['4 cm','3 cm','2 cm'] }
  function solide(s){
    const c = s.cotes || [], k = .45, d = [k * Math.cos(Math.PI / 6) * 60, -k * Math.sin(Math.PI / 6) * 60];
    let out = '';
    const f = (a, b) => ligne(a, b), pt = (a, b) => ligne(a, b, 'fig-cache');
    const lab = (p, l, o) => l ? txt(p[0], p[1], l, Object.assign({ cl:String(l).includes('?') ? 'fig-inconnue' : 'fig-mesure' }, o)) : '';
    if(s.forme === 'pave' || s.forme === 'cube'){
      const L = 120, Hh = s.forme === 'cube' ? 80 : 70, x = 50, y = 160; const A = [x, y], B = [x + (s.forme === 'cube' ? 80 : L), y], C2 = [B[0], y - Hh], D = [x, y - Hh];
      const A2 = add(A, d), B2 = add(B, d), C3 = add(C2, d), D2 = add(D, d);
      out += f(A, B) + f(B, C2) + f(C2, D) + f(D, A) + f(B, B2) + f(C2, C3) + f(D, D2) + f(B2, C3) + f(C3, D2) + pt(A, A2) + pt(A2, B2) + pt(A2, D2);
      out += lab([(A[0] + B[0]) / 2, y + 12], c[0]) + lab([A[0] - 6, (A[1] + D[1]) / 2], c[2] || c[0], { a:'end' }) + lab([(B[0] + B2[0]) / 2 + 12, (B[1] + B2[1]) / 2 + 4], c[1] || c[0], { a:'start' });
    } else if(s.forme === 'cylindre' || s.forme === 'cone'){
      const cx = 130, yb = 160, R = 60, ry = 16, Hh = 110;
      out += '<path d="M' + (cx - R) + ' ' + yb + ' A' + R + ' ' + ry + ' 0 0 0 ' + (cx + R) + ' ' + yb + '"/><path class="fig-cache" d="M' + (cx - R) + ' ' + yb + ' A' + R + ' ' + ry + ' 0 0 1 ' + (cx + R) + ' ' + yb + '"/>';
      if(s.forme === 'cylindre') out += '<ellipse cx="' + cx + '" cy="' + (yb - Hh) + '" rx="' + R + '" ry="' + ry + '"/>' + f([cx - R, yb], [cx - R, yb - Hh]) + f([cx + R, yb], [cx + R, yb - Hh]);
      else out += f([cx - R, yb], [cx, yb - Hh]) + f([cx + R, yb], [cx, yb - Hh]) + pt([cx, yb], [cx, yb - Hh]);
      out += pt([cx, yb], [cx + R, yb]) + '<circle class="fig-point" cx="' + cx + '" cy="' + yb + '" r="1.8"/>';
      out += lab([cx + R / 2, yb - 7], c[0]) + lab([s.forme === 'cone' ? cx + 6 : cx + R + 6, yb - Hh / 2], c[1], { a:'start' });
    } else if(s.forme === 'pyramide'){
      const A = [50, 160], B = [170, 160], C2 = add(B, d), D = add(A, d), O = [(A[0] + C2[0]) / 2, (A[1] + C2[1]) / 2], S = [O[0], 30];
      out += f(A, B) + f(B, C2) + pt(C2, D) + pt(D, A) + f(S, A) + f(S, B) + f(S, C2) + pt(S, D) + pt(S, O);
      out += lab([(A[0] + B[0]) / 2, 172], c[0]) + lab([S[0] + 6, (S[1] + O[1]) / 2], c[1], { a:'start' });
    } else if(s.forme === 'sphere'){
      const cx = 130, cy = 95, R = 70;
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '"/><path d="M' + (cx - R) + ' ' + cy + ' A' + R + ' 18 0 0 0 ' + (cx + R) + ' ' + cy + '"/><path class="fig-cache" d="M' + (cx - R) + ' ' + cy + ' A' + R + ' 18 0 0 1 ' + (cx + R) + ' ' + cy + '"/>';
      out += pt([cx, cy], [cx + R, cy]) + '<circle class="fig-point" cx="' + cx + '" cy="' + cy + '" r="1.8"/>' + lab([cx + R / 2, cy - 9], c[0]);
    }
    return svg('<g class="fig-solide">' + out + '</g>', W, H, s.alt);
  }

  // ── Circuits électriques ── spec : { t:'circuit', serie:['pile','R1','L'] } ou { t:'circuit', pile:'6 V', branches:[['R1'],['R2']] } (dérivation)
  // Symboles : 'pile' / 'G' générateur, 'L' lampe, 'R…' résistor, 'M' moteur, 'K' interrupteur ouvert, 'Kf' fermé, 'A' ampèremètre, 'V' voltmètre (aux bornes du 1er dipôle), 'D' DEL.
  function dipole(type, x, y, vertical, lab){
    const o = vertical ? (a, b) => [x + b, y + a] : (a, b) => [x + a, y + b], P = (a, b) => o(a, b).map(r1).join(',');
    const L = (a, b, c, e) => '<line x1="' + o(a, b)[0] + '" y1="' + o(a, b)[1] + '" x2="' + o(c, e)[0] + '" y2="' + o(c, e)[1] + '"/>';
    const t = type[0];
    let s = '';
    if(type === 'pile' || type === 'G'){ s = L(-20, 0, -4, 0) + L(4, 0, 20, 0) + L(-4, -11, -4, 11) + L(4, -6, 4, 6); }
    else if(t === 'R'){ s = L(-20, 0, -12, 0) + L(12, 0, 20, 0) + '<polygon class="fig-vide" points="' + P(-12, -5) + ' ' + P(12, -5) + ' ' + P(12, 5) + ' ' + P(-12, 5) + '"/>'; }
    else if(t === 'K'){ s = L(-20, 0, -8, 0) + L(8, 0, 20, 0) + (type === 'Kf' ? L(-8, 0, 8, 0) : L(-8, 0, 7, -8)); }
    else if(t === 'D'){ s = L(-20, 0, -6, 0) + L(6, 0, 20, 0) + '<polygon class="fig-vide" points="' + P(-6, -7) + ' ' + P(-6, 7) + ' ' + P(6, 0) + '"/>' + L(6, -7, 6, 7) + L(2, -10, 9, -16) + L(6, -10, 13, -16); }
    else { const c = o(0, 0); s = L(-20, 0, -10, 0) + L(10, 0, 20, 0) + '<circle class="fig-vide" cx="' + r1(c[0]) + '" cy="' + r1(c[1]) + '" r="10"/>' +
      (t === 'L' ? L(-7, -7, 7, 7) + L(-7, 7, 7, -7) : txt(c[0], c[1] + 0.5, t, { cl:'fig-symbole' })); }
    if(lab){ const q = vertical ? [x + 16, y] : [x, y - 17]; s += txt(q[0], q[1], lab, { cl:'fig-mesure', a:vertical ? 'start' : 'middle' }); }
    return s;
  }
  function circuit(s){
    let out = '';
    if(s.serie){ // boucle rectangulaire : générateur à gauche (vertical), dipôles répartis en haut, à droite et en bas
      const els = s.serie.filter(d => d !== 'pile' && d !== 'G'), x0 = 40, x1 = 220, y0 = 62, y1 = 162;
      out += dipole('pile', x0, (y0 + y1) / 2, true, s.pile) + '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + ((y0 + y1) / 2 - 20) + '"/><line x1="' + x0 + '" y1="' + ((y0 + y1) / 2 + 20) + '" x2="' + x0 + '" y2="' + y1 + '"/>';
      out += txt(x0 - 12, (y0 + y1) / 2 - 12, '+', { cl:'fig-nom' });
      const haut = els.slice(0, Math.ceil(els.length / 2)), bas = els.slice(Math.ceil(els.length / 2));
      const rangee = (l, y) => { const n = l.length; let s2 = '', prev = x0; l.forEach((d, i) => { const cx = x0 + (x1 - x0) * (i + 1) / (n + 1);
        s2 += '<line x1="' + prev + '" y1="' + y + '" x2="' + (cx - 20) + '" y2="' + y + '"/>' + (s.mesureU === d && y === y0 ? dipole(d, cx, y, false, '') + txt(cx, y + 17, (s.labels || {})[d] || d, { cl:'fig-mesure' }) : dipole(d, cx, y, false, (s.labels || {})[d] || (/^R\d|^L\d/.test(d) ? d : ''))); prev = cx + 20;
        // Voltmètre branché en dérivation aux bornes de ce dipôle (au-dessus de la rangée du haut).
        if(s.mesureU === d && y === y0){ const yv = y - 34; s2 += '<polyline class="fig-fil" points="' + (cx - 26) + ',' + y + ' ' + (cx - 26) + ',' + yv + ' ' + (cx - 20) + ',' + yv + '"/><polyline class="fig-fil" points="' + (cx + 20) + ',' + yv + ' ' + (cx + 26) + ',' + yv + ' ' + (cx + 26) + ',' + y + '"/>' +
          '<circle class="fig-point" cx="' + (cx - 26) + '" cy="' + y + '" r="2"/><circle class="fig-point" cx="' + (cx + 26) + '" cy="' + y + '" r="2"/>' + dipole('V', cx, yv, false, '') + txt(cx + 34, yv, s.labelU || 'U = ?', { cl:String(s.labelU || '?').includes('?') ? 'fig-inconnue' : 'fig-mesure', a:'start' }); } });
        return s2 + '<line x1="' + prev + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '"/>'; };
      out += rangee(haut, y0) + rangee(bas, y1) + '<line x1="' + x1 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y1 + '"/>';
    } else if(s.branches){ // générateur à gauche, branches en dérivation à droite
      const n = s.branches.length, x0 = 40, xa = 120, xb = 215, y0 = 30, y1 = 160, ym = (y0 + y1) / 2;
      out += dipole('pile', x0, ym, true, s.pile) + txt(x0 - 12, ym - 12, '+', { cl:'fig-nom' }) + '<polyline class="fig-fil" points="' + x0 + ',' + (ym - 20) + ' ' + x0 + ',' + y0 + ' ' + xa + ',' + y0 + '"/><polyline class="fig-fil" points="' + x0 + ',' + (ym + 20) + ' ' + x0 + ',' + y1 + ' ' + xa + ',' + y1 + '"/>';
      (s.avant || []).forEach(d => { out += dipole(d, (x0 + xa) / 2, y0, false, (s.labels || {})[d] || d); });
      const xs = Array.from({ length:n }, (_, i) => xa + (xb - xa) * i / Math.max(1, n - 1));
      out += '<line x1="' + xa + '" y1="' + y0 + '" x2="' + xs[n - 1] + '" y2="' + y0 + '"/><line x1="' + xa + '" y1="' + y1 + '" x2="' + xs[n - 1] + '" y2="' + y1 + '"/>';
      s.branches.forEach((b, i) => { const x = xs[i], k = b.length; let prev = y0;
        b.forEach((d, j) => { const cy = y0 + (y1 - y0) * (j + 1) / (k + 1); out += '<line x1="' + x + '" y1="' + prev + '" x2="' + x + '" y2="' + (cy - 20) + '"/>' + dipole(d, x, cy, true, (s.labels || {})[d] || (/^R\d|^L\d/.test(d) ? d : '')); prev = cy + 20; });
        out += '<line x1="' + x + '" y1="' + prev + '" x2="' + x + '" y2="' + y1 + '"/><circle class="fig-point" cx="' + x + '" cy="' + y0 + '" r="2"/><circle class="fig-point" cx="' + x + '" cy="' + y1 + '" r="2"/>'; });
    }
    return svg('<g class="fig-circuit">' + out + '</g>', W, H, s.alt);
  }

  // ── Vecteurs / forces ── spec : { t:'forces', objet:'carre'|'point', forces:[{ a:angle°, l:longueur relative, nom:'P' }] }
  function forces(s){
    const c = [130, 95]; let out = s.objet === 'point' ? '<circle class="fig-point" cx="130" cy="95" r="3"/>' : '<rect class="fig-forme" x="112" y="77" width="36" height="36"/>';
    if(s.sol) out += ligne([40, 113], [220, 113], 'fig-axe');
    (s.forces || []).forEach(f => { const a = f.a * Math.PI / 180, L = 70 * (f.l || 1), e = [c[0] + L * Math.cos(a), c[1] - L * Math.sin(a)], u = unit(sub(e, c)), n = [-u[1], u[0]];
      out += ligne(c, e, 'fig-vecteur') + '<polygon class="fig-fleche" points="' + [e, add(sub(e, mul(u, 8)), mul(n, 4)), sub(sub(e, mul(u, 8)), mul(n, 4))].map(p => r1(p[0]) + ',' + r1(p[1])).join(' ') + '"/>';
      const q = add(e, mul(u, 10)); out += txt(q[0], q[1], f.nom, { cl:'fig-nom' }) + '<text class="fig-nom" x="' + r1(q[0] - 4) + '" y="' + r1(q[1] - 10) + '">→</text>'; });
    return svg(out, W, H, s.alt);
  }

  // ── Raccourcis pour les générateurs d'exercices ──
  // Polygone nommé : pts {A:[x,y]…} dans l'ordre, cotes {AB:'3 cm', BC:'?'}, droit:'B' (angle droit en B), angles {A:'35°'} ou {A:''} (arc sans valeur).
  function polygone(pts, o){
    o = o || {}; const n = Object.keys(pts), k = n.length, voisins = i => [n[(i + k - 1) % k], n[(i + 1) % k]];
    const s = { t:'geo', pts, poly:[n], seg:[], droit:[], angle:[], cache:o.cache ? n.slice() : [] };
    n.forEach((a, i) => { const b = n[(i + 1) % k], lab = o.cotes && (o.cotes[a + b] != null ? o.cotes[a + b] : o.cotes[b + a]); s.seg.push([a, b, lab == null ? '' : lab]); });
    [].concat(o.droit || []).forEach(v => { const [p, q] = voisins(n.indexOf(v)); s.droit.push([v, p, q]); });
    Object.entries(o.angles || {}).forEach(([v, lab]) => { const [p, q] = voisins(n.indexOf(v)); s.angle.push([p, v, q, lab]); });
    (o.diag || []).forEach(([a, b, lab]) => s.seg.push([a, b, lab || '', 'fig-pointille']));
    if(o.egal) s.egal = o.egal; if(o.extra) Object.assign(s, o.extra);
    return s;
  }
  // Triangle rectangle « à l'échelle » : côtés de l'angle droit a (horizontal) et b (vertical), angle droit au 2e nom.
  function triRect(a, b, noms, cotes, o){ const [P, R, Q] = noms || ['A', 'B', 'C']; const pts = {}; pts[P] = [a, 0]; pts[R] = [0, 0]; pts[Q] = [0, b];
    return polygone(pts, Object.assign({ droit:R, cotes }, o || {})); }
  // Courbe de f sur [a ; b], fenêtre y calculée (ou donnée), avec options (points, droites, aires, nom).
  function grapheDe(f, a, b, o){ o = o || {}; const p = courbe(f, a, b);
    let ys = p.map(q => q[1]).filter(isFinite); if(o.y) ys = o.y; let y0 = Math.min(...ys), y1 = Math.max(...ys);
    if(!o.y){ y0 = Math.min(y0, 0); y1 = Math.max(y1, 0); const m = (y1 - y0) * .12 || 1; y0 -= m; y1 += m; }
    return Object.assign({ t:'graphe', x:[a, b], y:[y0, y1], courbes:[{ p, nom:o.nom || 'C' }] }, o.plus || {}); }
  // Repère avec des points [[x, y, 'A']…] (et éventuellement des courbes ou listes de points).
  function repere(points, o){ o = o || {}; const xs = points.map(p => p[0]).concat([0], o.xs || []), ys = points.map(p => p[1]).concat([0], o.ys || []);
    const x0 = Math.min(...xs) - 1, x1 = Math.max(...xs) + 1, y0 = Math.min(...ys) - 1, y1 = Math.max(...ys) + 1, e = Math.max(x1 - x0, y1 - y0), p = e > 40 ? 10 : e > 20 ? 5 : e > 11 ? 2 : 1;
    return Object.assign({ t:'graphe', x:[x0, x1], y:[y0, y1], points, graduer:true, pasX:p, pasY:p, ortho:true }, o.plus || {}); }
  // Cercle de centre O : rayon (légende sur un rayon) ou diamètre (légende sur un diamètre).
  function cercle(lab, diametre){ return diametre ? { t:'geo', pts:{ O:[0, 0], P:[-1, 0], Q:[1, 0] }, cercle:[['O', 1, '']], seg:[['P', 'Q', lab]], cache:['P', 'Q'] }
    : { t:'geo', pts:{ O:[0, 0] }, cercle:[['O', 1, lab]] }; }
  // Triangle ABC défini par AB = c, BC = a, AC = b (longueurs réelles), sans angle droit marqué.
  function triCotes(ab, bc, ac, cotes, o){ const x = (ab * ab + ac * ac - bc * bc) / (2 * ab), y = Math.sqrt(Math.max(0, ac * ac - x * x));
    return polygone({ A:[0, 0], B:[ab, 0], C:[x, y] }, Object.assign({ cotes }, o || {})); }
  // Deux droites parallèles coupées par une sécante d'angle a° : marque a° en I et « ? » en J (alterne-interne, correspondant).
  function paralleles(a, quoi){ const r = a * Math.PI / 180, u = [Math.cos(r), Math.sin(r)], J = [2 * u[0] / u[1], 2], gx = Math.min(0, J[0]) - 2.2, dx = Math.max(0, J[0]) + 2.2;
    const s = { t:'geo', pts:{ I:[0, 0], J, P1:[gx, 0], P2:[dx, 0], Q1:[gx, 2], Q2:[dx, 2], T:add(J, u), U:sub([0, 0], u) }, demi:[['P1', 'P2'], ['Q1', 'Q2'], ['U', 'T']], cache:['I', 'J', 'P1', 'P2', 'Q1', 'Q2', 'T', 'U'], angle:[['P2', 'I', 'J', a + '°']] };
    s.angle.push(quoi === 'alterne' ? ['Q1', 'J', 'I', '?'] : ['Q2', 'J', 'T', '?']); return s; }
  const fab = { polygone, triRect, graphe:grapheDe, repere, cercle, triCotes, paralleles };

  const TYPES = { geo, graphe, barres, graduee, solide, circuit, forces, boite };
  function dessiner(spec){ if(!spec || !TYPES[spec.t]) return ''; try{ return TYPES[spec.t](spec); }catch(e){ return ''; } }
  window.FIGURES = { dessiner, courbe, cadre, TYPES, fab };
})();
