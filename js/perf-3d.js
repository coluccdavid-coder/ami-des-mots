// Ami des mots — v14.46 : qualité adaptative des vues 3D (atlas, univers, atelier, galerie NASA).
// Le module mesure le temps réel entre deux images. Si l’appareil n’arrive plus à suivre (moins d’environ 33 images par seconde
// pendant 2 secondes), il baisse la définition de rendu d’un cran (0,25), jusqu’au minimum ; au minimum, il coupe les effets
// coûteux (occlusion ambiante, ombres recalculées à chaque image). Si tout est fluide pendant 4 secondes, il remonte d’un cran,
// sans jamais dépasser le dernier niveau qui a été trop lent : la qualité se stabilise au lieu d’osciller.
// « ?perf=0 » dans l’adresse désactive l’adaptation (captures, comparaisons).
export function qualiteAuto(o){
  const off = new URLSearchParams(location.search).get('perf') === '0', PAS = 0.25;
  let max = o.max, r = o.lire(), ema = 16, t0 = performance.now(), dernier = t0, lent = 0, rapide = 0, bas = false;
  const min = Math.min(o.min ?? 1, max);
  const regler = v => { r = Math.round(v * 100) / 100; o.ecrire(r); };
  return {
    tic(){ const t = performance.now(), dt = t - dernier; dernier = t;
      if(off || dt > 250 || (o.actif && !o.actif())) return;   // onglet en arrière-plan, chargement, capture : on ne mesure pas
      if(globalThis.MODE_LEGER_3D && !bas && t - t0 > 1000){ bas = true; o.surBas && o.surBas(); }   // v15.49 : mode léger, effets coûteux coupés d’emblée
      ema += (dt - ema) * 0.08; if(t - t0 < 1000) return; t0 = t; r = o.lire();
      if(ema > 30){ rapide = 0; if(++lent >= 2){ lent = 0;
          if(r > min + 0.01){ max = Math.max(min, r - PAS); regler(max); }
          else if(!bas){ bas = true; o.surBas && o.surBas(); } } }
      else if(ema < 18){ lent = 0; if(++rapide >= 4){ rapide = 0; if(r < max - 0.01) regler(Math.min(max, r + PAS)); } }
      else lent = rapide = 0; },
    get ratio(){ return r; }, get bas(){ return bas; }, get ips(){ return Math.round(1000 / ema); } };
}

// L’occlusion ambiante (GTAO) est calculée à mi-définition : quatre fois moins de pixels, rendu presque identique après débruitage.
export function aoDemiDefinition(ao){ const s = ao.setSize.bind(ao); ao.setSize = (w, h) => s(Math.max(1, Math.ceil(w / 2)), Math.max(1, Math.ceil(h / 2))); ao.setSize(ao.width, ao.height); return ao; }
