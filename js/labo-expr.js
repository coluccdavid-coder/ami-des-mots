// Ami des mots — v12.69 : lecture des expressions tapées par l’élève dans le grapheur du Labo maths.
// Aucune évaluation de code (pas d’eval, pas de new Function) : l’expression est découpée puis transformée en petites fonctions.
// Écritures acceptées : 2x+3, 2,5x, x², x^3, 3(x−1), sin x, √x, racine(x), exp(x), e^x, ln(x), log(x), |x|, abs(x), π, pi.
// v12.78 : avec l’option params, les lettres a, b et c deviennent des curseurs (a·x² + b·x + c, a·sin(b·x)…).
(function(){
  'use strict';
  const FONCTIONS = { sin:Math.sin, cos:Math.cos, tan:Math.tan, sqrt:Math.sqrt, racine:Math.sqrt, rac:Math.sqrt, '√':Math.sqrt, exp:Math.exp, ln:Math.log, log:Math.log10, abs:Math.abs,
    arctan:Math.atan, atan:Math.atan, arcsin:Math.asin, asin:Math.asin, arccos:Math.acos, acos:Math.acos, floor:Math.floor, ent:Math.floor, sh:Math.sinh, ch:Math.cosh, th:Math.tanh };
  const LONGUEUR_MAX = 200;
  class ErreurExpr extends Error { constructor(code, pos){ super(code); this.code = code; this.pos = pos; } }

  // Découpage en jetons : nombres, x, constantes, fonctions, opérateurs, parenthèses, barres de valeur absolue.
  function jetons(s, params){
    s = String(s).replace(/²/g, '^2').replace(/³/g, '^3').normalize('NFKC').replace(/\s+/g, ' ').trim()
      .replace(/[−–—]/g, '-').replace(/[×·∙]/g, '*').replace(/÷/g, '/').replace(/[\[{]/g, '(').replace(/[\]}]/g, ')')
      ;
    if(!s) throw new ErreurExpr('vide', 0);
    if(s.length > LONGUEUR_MAX) throw new ErreurExpr('long', LONGUEUR_MAX);
    s = s.replace(/^(?:[fgh]\s*\(\s*x\s*\)|y)\s*=\s*/i, '');   // « f(x) = … » ou « y = … »
    const t = []; let i = 0;
    while(i < s.length){
      const ch = s[i];
      if(ch === ' '){ i++; continue; }
      const nb = /^(\d+(?:[.,]\d+)?|[.,]\d+)/.exec(s.slice(i));
      if(nb){ t.push({ k:'n', v:parseFloat(nb[1].replace(',', '.')), p:i }); i += nb[1].length; continue; }
      if('+-*/^()|'.includes(ch)){ t.push({ k:ch, p:i }); i++; continue; }
      if(ch === '√' || ch === 'π'){ t.push(ch === 'π' ? { k:'n', v:Math.PI, p:i } : { k:'f', v:'√', p:i }); i++; continue; }
      const mot = /^[a-zA-Zéè]+/.exec(s.slice(i));
      if(mot){ let w = mot[0].toLowerCase(), j = 0;
        // Un mot peut coller plusieurs choses : « 2xsin(x) », « pix » ; on prend le plus long morceau connu à chaque fois.
        while(j < w.length){
          const reste = w.slice(j), f = Object.keys(FONCTIONS).filter(k => k !== '√' && reste.startsWith(k)).sort((a, b) => b.length - a.length)[0];
          if(f){ t.push({ k:'f', v:f, p:i + j }); j += f.length; continue; }
          if(reste.startsWith('pi')){ t.push({ k:'n', v:Math.PI, p:i + j }); j += 2; continue; }
          if(reste[0] === 'x'){ t.push({ k:'x', p:i + j }); j++; continue; }
          if(params && Object.prototype.hasOwnProperty.call(params, reste[0])){ t.push({ k:'p', v:reste[0], p:i + j }); j++; continue; }
          if(reste[0] === 'e'){ t.push({ k:'n', v:Math.E, p:i + j }); j++; continue; }
          throw new ErreurExpr('inconnu', i + j);
        }
        i += w.length; continue; }
      throw new ErreurExpr('caractere', i);
    }
    return t;
  }

  // Analyse : expr = terme (± terme)* ; terme = facteur ((* | / | rien) facteur)* ; facteur = signe facteur | puissance ;
  // puissance = base (^ facteur)? ; base = nombre | x | fonction base | ( expr ) | | expr |
  function analyser(t, params){
    let i = 0, barres = 0;
    const voir = () => t[i], prendre = k => { const j = t[i]; if(!j || (k && j.k !== k)) throw new ErreurExpr(j ? 'attendu' : 'fin', j ? j.p : -1); i++; return j; };
    const debutBase = j => j && (j.k === 'n' || j.k === 'x' || j.k === 'p' || j.k === 'f' || j.k === '(' || (j.k === '|' && barres === 0));
    function expr(){ let a = terme(); for(;;){ const j = voir(); if(j && (j.k === '+' || j.k === '-')){ i++; const b = terme(), g = a; a = j.k === '+' ? x => g(x) + b(x) : x => g(x) - b(x); } else return a; } }
    function terme(){ let a = facteur(); for(;;){ const j = voir();
      if(j && (j.k === '*' || j.k === '/')){ i++; const b = facteur(), g = a; a = j.k === '*' ? x => g(x) * b(x) : x => g(x) / b(x); }
      else if(debutBase(j)){ const b = puissance(), g = a; a = x => g(x) * b(x); }   // multiplication sous-entendue : 2x, 3(x+1), x sin x
      else return a; } }
    function facteur(){ const j = voir(); if(j && (j.k === '-' || j.k === '+')){ i++; const b = facteur(); return j.k === '-' ? x => -b(x) : b; } return puissance(); }
    function puissance(){ const a = base(); const j = voir(); if(j && j.k === '^'){ i++; const b = facteur(); return x => Math.pow(a(x), b(x)); } return a; }
    function facteurSimple(){ const j = voir(); if(j && j.k === '-'){ i++; const b = facteurSimple(); return x => -b(x); } return puissance(); }
    function base(){
      const j = voir(); if(!j) throw new ErreurExpr('fin', -1);
      if(j.k === 'n'){ i++; const v = j.v; return () => v; }
      if(j.k === 'x'){ i++; return x => x; }
      if(j.k === 'p'){ i++; const g = params[j.v]; return () => +g(); }
      if(j.k === '('){ i++; const a = expr(); prendre(')'); return a; }
      if(j.k === '|'){ i++; barres++; const a = expr(); prendre('|'); barres--; return x => Math.abs(a(x)); }
      if(j.k === 'f'){ i++; const f = FONCTIONS[j.v], s = voir(); if(!s || !(s.k === 'n' || s.k === 'x' || s.k === 'p' || s.k === 'f' || s.k === '(' || s.k === '|' || s.k === '-')) throw new ErreurExpr('argument', j.p);
        // sin(x)² = (sin x)² ; sans parenthèse : sin x² = sin(x²), sin 2x = sin(2x), sin x cos x = sin(x) × cos(x), comme sur la copie.
        let a; if(s.k === '('){ i++; a = expr(); prendre(')'); }
        else { a = facteurSimple(); for(let n = voir(); n && (n.k === 'n' || n.k === 'x' || n.k === 'p'); n = voir()){ const b = facteurSimple(), g = a; a = x => g(x) * b(x); } }
        return x => f(a(x)); }
      throw new ErreurExpr('attendu', j.p);
    }
    const f = expr(); if(i < t.length) throw new ErreurExpr(t[i].k === ')' ? 'parenthese' : 'attendu', t[i].p);
    return f;
  }

  // Résultat : { ok, f, params } ou { ok:false, code, pos }. f(x) renvoie NaN hors du domaine (ln de négatif, division par 0 → ±Infinity).
  // params (facultatif) : { a:() => valeur, … } ; le résultat dit quelles lettres sont utilisées (pour n’afficher que leurs curseurs).
  function compiler(s, params){
    try{ const tj = jetons(s, params), f = analyser(tj, params); f(1.2345); return { ok:true, params:[...new Set(tj.filter(j => j.k === 'p').map(j => j.v))].sort(), f:x => { const y = f(x); return Number.isFinite(y) ? y : NaN; } }; }
    catch(e){ if(e instanceof ErreurExpr) return { ok:false, code:e.message, pos:e.pos }; return { ok:false, code:'attendu', pos:-1 }; }
  }
  window.LABO_EXPR = { compiler, FONCTIONS:Object.keys(FONCTIONS) };
})();
