// Ami des mots — v15.57 : 🔬 schémas de police scientifique pour les questions de lecture de documents.
// Nouveau type de figure « pts » pour js/figures.js : dessins papillaires (arc, boucle, verticille), minuties,
// plaque de chromatographie, électrophorégramme (allèles d’un marqueur, amélogénine), stries de comparaison,
// spectre infrarouge, droite d’étalonnage. Dessins originaux, schématiques, sans texte à traduire (lettres et nombres seulement).
(function(){
  'use strict';
  const F = window.FIGURES; if(!F || !F.TYPES) return;
  const W = 260, H = 190;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' })[c]);
  const r1 = x => Math.round(x * 10) / 10;
  const T = (x, y, s, cl, a) => '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || 'middle') + '" dominant-baseline="middle"' + (cl ? ' class="' + cl + '"' : '') + '>' + esc(s) + '</text>';
  const L = (x1, y1, x2, y2, cl) => '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '"' + (cl ? ' class="' + cl + '"' : '') + '/>';
  const P = (d, cl) => '<path d="' + d + '" fill="none"' + (cl ? ' class="' + cl + '"' : '') + '/>';
  const S = (corps, alt) => '<svg class="fig-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(alt || 'schéma') + '" focusable="false">' + corps + '</svg>';
  const cadreDoigt = '<ellipse cx="130" cy="98" rx="78" ry="88" class="fig-pointille"/>';

  function arc(){ let s = cadreDoigt;
    for(let i = 0; i < 11; i++){ const y = 40 + i * 12, b = 10 + Math.min(i, 10 - i) * 5; s += P('M ' + (62 + Math.abs(5 - i) * 3) + ' ' + y + ' Q 130 ' + (y - b) + ' ' + (198 - Math.abs(5 - i) * 3) + ' ' + y); }
    return S(s, 'dessin papillaire'); }
  function boucle(){ let s = cadreDoigt;
    for(let i = 0; i < 3; i++){ const y = 30 + i * 10; s += P('M 70 ' + (y + 14) + ' Q 130 ' + (y - 10) + ' 190 ' + (y + 14)); }
    for(let r = 8; r <= 48; r += 8) s += P('M ' + (110 - r) + ' 168 L ' + (110 - r) + ' 96 A ' + r + ' ' + r + ' 0 0 1 ' + (110 + r) + ' 96 L ' + (110 + r) + ' 150');
    s += P('M 172 120 Q 182 132 196 136') + P('M 172 120 Q 172 140 166 160') + P('M 172 120 Q 160 116 150 112');
    return S(s, 'dessin papillaire'); }
  function verticille(){ let s = cadreDoigt;
    for(let r = 8; r <= 44; r += 9) s += '<ellipse cx="130" cy="96" rx="' + r + '" ry="' + (r * 1.1) + '"/>';
    for(const [x, d] of [[72, -1], [188, 1]]) s += P('M ' + x + ' 150 Q ' + (x - d * 10) + ' 160 ' + (x - d * 20) + ' 172') + P('M ' + x + ' 150 Q ' + (x + d * 12) + ' 158 ' + (x + d * 20) + ' 166') + P('M ' + x + ' 150 Q ' + (x + d * 2) + ' 138 ' + (x + d * 12) + ' 126');
    return S(s, 'dessin papillaire'); }
  function minutie(sp){ let s = '';
    for(let i = 0; i < 6; i++){ const y = 40 + i * 22; if(i === 3) continue; s += P('M 30 ' + y + ' Q 130 ' + (y - 8) + ' 230 ' + y); }
    if(sp.m === 'bifurcation'){ s += P('M 30 106 Q 90 102 128 104') + P('M 128 104 Q 180 96 230 96') + P('M 128 104 Q 180 114 230 118'); }
    else { s += P('M 30 106 Q 90 102 128 104'); }
    s += '<circle cx="128" cy="104" r="16" class="fig-tangente" fill="none"/>' + T(150, 80, '?', 'fig-inconnue');
    return S(s, 'détail de crêtes papillaires'); }
  function ccm(sp){ const h0 = 160, k = 14, f = sp.front || 9; let s = '<rect x="40" y="18" width="180" height="160" class="fig-forme"/>' + L(40, h0, 220, h0, 'fig-pointille') + L(40, h0 - f * k, 220, h0 - f * k, 'fig-droite');
    const n = sp.taches.length;
    sp.taches.forEach((t, i) => { const x = 40 + (i + 1) * 180 / (n + 1); s += '<circle cx="' + r1(x) + '" cy="' + h0 + '" r="2.5" class="fig-point"/>' + T(x, h0 + 12, t.x, 'fig-nom');
      for(const h of t.h) s += '<ellipse cx="' + r1(x) + '" cy="' + r1(h0 - h * k) + '" rx="7" ry="4.5" class="fig-aire"/>' + (sp.cotes ? T(x + 16, h0 - h * k, h + ' cm', 'fig-mesure', 'start') : ''); });
    s += T(226, h0 - f * k, f + ' cm', 'fig-mesure', 'start');
    return S(s, 'plaque de chromatographie'); }
  function egram(sp){ const x0 = 30, x1 = 240, y0 = 160; let s = L(x0, y0, x1, y0, 'fig-axe') + T(x0, 14, sp.locus || '', 'fig-nom', 'start');
    const all = sp.graduations || [8, 10, 12, 14, 16, 18], lo = all[0], hi = all[all.length - 1], X = a => x0 + 10 + (a - lo) / (hi - lo) * (x1 - x0 - 20);
    for(const g of all) s += L(X(g), y0, X(g), y0 + 4) + T(X(g), y0 + 10, String(g), 'fig-grad');
    sp.pics.forEach((p, i) => { const a = typeof p === 'object' ? p.a : p, hgt = typeof p === 'object' ? p.h : 90; const x = X(a);
      s += P('M ' + r1(x - 7) + ' ' + y0 + ' Q ' + r1(x) + ' ' + r1(y0 - hgt * 2.1) + ' ' + r1(x + 7) + ' ' + y0, 'fig-courbe'); });
    return S(s, 'électrophorégramme'); }
  function amelo(sp){ const y0 = 150; let s = L(40, y0, 220, y0, 'fig-axe'); const X = { X:100, Y:160 };
    for(const k of ['X', 'Y']) s += T(X[k], y0 + 14, k, 'fig-nom');
    for(const p of sp.pics) s += P('M ' + (X[p] - 8) + ' ' + y0 + ' Q ' + X[p] + ' 20 ' + (X[p] + 8) + ' ' + y0, 'fig-courbe');
    return S(s, 'amélogénine'); }
  function stries(sp){ let s = '<rect x="30" y="30" width="96" height="130" class="fig-forme"/><rect x="134" y="30" width="96" height="130" class="fig-forme"/>' + L(130, 22, 130, 168, 'fig-pointille');
    for(const y of sp.a) s += L(30, y, 126, y + 4); for(const y of sp.b) s += L(134, y + (sp.decale || 0), 230, y + 4 + (sp.decale || 0));
    return S(s + T(78, 176, 'A', 'fig-nom') + T(182, 176, 'B', 'fig-nom'), 'stries comparées'); }
  function ir(sp){ const x0 = 30, x1 = 240, yh = 30, yb = 160, X = nu => x0 + (4000 - nu) / 3500 * (x1 - x0); let d = 'M ' + x0 + ' ' + yh;
    const bandes = sp.bandes.slice().sort((a, b) => b.nu - a.nu);
    for(const b of bandes){ const w = b.large ? 22 : 5, x = X(b.nu); d += ' L ' + r1(x - w) + ' ' + yh + ' Q ' + r1(x) + ' ' + r1(yb - 10) + ' ' + r1(x + w) + ' ' + yh; }
    d += ' L ' + x1 + ' ' + yh;
    let s = L(x0, yb, x1, yb, 'fig-axe') + P(d, 'fig-courbe');
    for(const g of [4000, 3000, 2000, 1000]) s += L(X(g), yb, X(g), yb + 4) + T(X(g), yb + 12, String(g), 'fig-grad');
    return S(s + T(x1, 14, 'cm⁻¹', 'fig-grad', 'end'), 'spectre infrarouge'); }
  function etalon(sp){ const x0 = 36, y0 = 160, cx = sp.cmax || 10, ax = sp.amax || 1, X = c => x0 + c / cx * 190, Y = a => y0 - a / ax * 130;
    let s = L(x0, y0, 236, y0, 'fig-axe') + L(x0, y0, x0, 20, 'fig-axe') + L(X(0), Y(0), X(cx), Y(sp.pente * cx), 'fig-droite');
    for(const [c, a] of sp.pts) s += '<circle cx="' + r1(X(c)) + '" cy="' + r1(Y(a)) + '" r="3" class="fig-point"/>';
    for(let c = 0; c <= cx; c += cx / 5) s += T(X(c), y0 + 10, String(Math.round(c * 10) / 10).replace('.', ','), 'fig-grad');
    for(let a = 0; a <= ax + 1e-9; a += ax / 5) s += T(x0 - 6, Y(a), String(Math.round(a * 100) / 100).replace('.', ','), 'fig-grad', 'end');
    s += L(x0, Y(sp.A), X(sp.A / sp.pente), Y(sp.A), 'fig-pointille') + L(X(sp.A / sp.pente), Y(sp.A), X(sp.A / sp.pente), y0, 'fig-pointille') + T(X(sp.A / sp.pente), y0 - 8, '?', 'fig-inconnue');
    return S(s + T(236, y0 + 22, 'mg/L', 'fig-grad', 'end') + T(x0, 12, 'A', 'fig-grad'), 'droite d’étalonnage'); }

  // v15.63 : tableau de profils génétiques (lignes : trace et profils de référence ; colonnes : marqueurs ; cases : les deux allèles).
  function profils(sp){ const loci = sp.loci || [], lignes = sp.lignes || [], x0 = 62, cw = (W - x0 - 6) / Math.max(1, loci.length), rh = Math.min(34, (H - 8) / (lignes.length + 1)); let s = '';
    loci.forEach((l, j) => { s += T(x0 + cw * j + cw / 2, 4 + rh / 2, l, 'fig-nom'); });
    lignes.forEach(([nom, g], i) => { const y = 4 + rh * (i + 1); s += '<rect x="2" y="' + r1(y) + '" width="' + (W - 4) + '" height="' + r1(rh) + '" class="' + (i === 0 ? 'fig-forme' : 'fig-cadre') + '"' + (i === 0 ? '' : ' fill="none"') + '/>';
      s += T(6, y + rh / 2, nom, 'fig-nom', 'start'); g.forEach((a, j) => { s += T(x0 + cw * j + cw / 2, y + rh / 2, a[0] + ' – ' + a[1]); }); });
    for(let j = 0; j <= loci.length; j++) s += L(x0 + cw * j, 4 + rh, x0 + cw * j, 4 + rh * (lignes.length + 1), 'fig-pointille');
    return S(s, 'tableau de profils génétiques'); }
  const K = { arc, boucle, verticille, minutie, ccm, egram, amelo, stries, ir, etalon, profils };
  F.TYPES.pts = sp => (K[sp.k] ? K[sp.k](sp) : '');
  window.FIGURES_PTS = { types:Object.keys(K) };
})();
