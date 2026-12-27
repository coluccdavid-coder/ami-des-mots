// Ami des mots — v15.49 : la 3D sur téléphone, sans page blanche.
// Script classique, chargé dans <head> par les cinq espaces 3D (univers, bâtiment, galerie, atelier, atlas), juste après langue-3d.js.
// 1. Appareil sans 3D (WebGL absent ou bloqué) : écran de secours tout de suite, avec la « version simple » (les mêmes fiches, en texte).
// 2. Démarrage raté (fichier manquant, erreur au lancement) : écran de secours, avec « Réessayer en mode léger ».
// 3. Chargement trop long (réseau lent, petit téléphone) : bandeau « Continuer à attendre / Mode léger / Version simple ».
// 4. 3D coupée en cours de route (le téléphone a manqué de mémoire : « contexte WebGL perdu ») : écran pour relancer en mode léger.
// Mode léger : définition 1×, rendu « Ultra » coupé, effets coûteux (occlusion, ombres recalculées) coupés dès le départ ;
// un message de 8 secondes en haut de l’écran permet de revenir à la qualité normale.
// Il s’allume seul sur les appareils annoncés à 2 Go de mémoire ou moins, ou à la demande (gardé sur l’appareil).
// « ?leger=1 » ou « ?leger=0 » dans l’adresse force le choix ; « ?secours=webgl|erreur|lent|perdu » montre un écran (tests).
// Rien n’est envoyé, rien n’est compté : tout se passe sur l’appareil.
(function(){
  'use strict';
  const script = document.currentScript, PAGE = (script && script.dataset && script.dataset.page) || '';
  const q = new URLSearchParams(location.search), CLE = 'ami3d-leger';
  const T = s => (window.T3D ? window.T3D(s) : s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));

  // ---------- Mode léger ----------
  let voulu = null; try{ voulu = localStorage.getItem(CLE); }catch(e){}
  const memoire = navigator.deviceMemory;
  const leger = q.get('leger') === '1' || (q.get('leger') !== '0' && (voulu === '1' || (voulu !== '0' && typeof memoire === 'number' && memoire <= 2)));
  window.MODE_LEGER_3D = leger;
  if(leger){ try{ Object.defineProperty(window, 'devicePixelRatio', { get:() => 1, configurable:true }); }catch(e){} }
  const relancer = mode => { try{ localStorage.setItem(CLE, mode ? '1' : '0'); }catch(e){}
    const u = new URL(location.href); u.searchParams.set('leger', mode ? '1' : '0'); u.searchParams.delete('secours'); location.replace(u.href); };

  // ---------- Écran tactile : boutons assez grands pour le doigt (au moins 40 px de haut) ----------
  try{ const st = document.createElement('style'); st.textContent = '@media (pointer:coarse){button.btn{min-height:40px}}'; document.head.appendChild(st); }catch(e){}

  // ---------- WebGL disponible ? ----------
  let webgl = false;
  try{ const c = document.createElement('canvas'); webgl = !!(c.getContext('webgl2') || c.getContext('webgl')); }catch(e){}
  window.WEBGL_3D_OK = webgl;

  // ---------- Écran de secours ----------
  const MESSAGES = {
    webgl:['La 3D n’est pas disponible sur cet appareil', 'Ce navigateur ou ce téléphone ne sait pas afficher la 3D (WebGL). La version simple contient les mêmes fiches, en texte.'],
    erreur:['La 3D n’a pas pu démarrer', 'Un problème est survenu pendant le chargement. Réessaie en mode léger, ou lis la version simple.'],
    perdu:['La 3D s’est arrêtée', 'Le téléphone a probablement manqué de mémoire. Le mode léger réduit la définition et les effets pour que ça tienne.']
  };
  let style = false;
  function css(){ if(style) return; style = true; const st = document.createElement('style');
    st.textContent = '#secours-3d{position:fixed;inset:0;z-index:9999;overflow:auto;background:#0b1020;color:#e8ecf8;font:16px/1.5 system-ui,sans-serif;padding:24px 16px}'
      + '#secours-3d .boite{max-width:720px;margin:0 auto}#secours-3d h1{font-size:1.35rem;margin:.2em 0 .4em}#secours-3d p{color:#c3cbe3}'
      + '#secours-3d .actions{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 18px}'
      + '#secours-3d button,#secours-3d a.bt,#bandeau-3d button{font:inherit;cursor:pointer;border:0;border-radius:10px;padding:10px 14px;background:#2b3a66;color:#fff;text-decoration:none;min-height:44px}'
      + '#secours-3d button.princ,#bandeau-3d button.princ{background:#4f8cff}'
      + '#secours-3d details{background:#151c33;border-radius:10px;margin:8px 0;padding:10px 12px}#secours-3d summary{cursor:pointer;font-weight:600}'
      + '#secours-3d h2{font-size:1.1rem;margin:20px 0 6px;color:#9fb8ff}#secours-3d ul{margin:.4em 0;padding-left:1.2em}#secours-3d td{padding:2px 10px 2px 0;vertical-align:top;color:#c3cbe3}'
      + '#bandeau-3d{position:fixed;left:8px;right:8px;bottom:8px;z-index:9998;background:#151c33;color:#e8ecf8;border-radius:12px;padding:12px;font:15px/1.4 system-ui,sans-serif;box-shadow:0 4px 20px #0008}'
      + '#bandeau-3d .actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}'
      + '#leger-3d{position:fixed;left:50%;transform:translateX(-50%);top:8px;z-index:9997;font:14px system-ui,sans-serif;background:#151c33f2;color:#e8ecf8;border:1px solid #4f8cff;border-radius:10px;padding:8px 12px;cursor:pointer;max-width:92vw;transition:opacity .6s}';
    document.head.appendChild(st); }

  let affiche = '';
  function secours(raison){
    if(affiche === 'webgl' || affiche === raison) return; affiche = raison; css();
    const b = document.getElementById('bandeau-3d'); if(b) b.remove();
    let el = document.getElementById('secours-3d'); if(!el){ el = document.createElement('div'); el.id = 'secours-3d'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); document.body.appendChild(el); }
    const [titre, texte] = MESSAGES[raison] || MESSAGES.erreur;
    el.innerHTML = '<div class="boite"><h1>' + esc(T(titre)) + '</h1><p>' + esc(T(texte)) + '</p><div class="actions">'
      + (raison !== 'webgl' ? '<button class="princ" data-act="leger">' + esc(T('🔁 Réessayer en mode léger')) + '</button>' : '')
      + '<button' + (raison === 'webgl' ? ' class="princ"' : '') + ' data-act="simple">' + esc(T('📖 Version simple')) + '</button>'
      + '<a class="bt" href="index.html">' + esc(T('← Retour à Ami des mots')) + '</a></div><div id="simple-3d"></div></div>';
    el.querySelector('[data-act="leger"]') && el.querySelector('[data-act="leger"]').addEventListener('click', () => relancer(true));
    el.querySelector('[data-act="simple"]').addEventListener('click', e => { e.target.remove(); versionSimple(); });
    if(raison === 'webgl'){ el.querySelector('[data-act="simple"]').remove(); versionSimple(); }
    const ch = document.getElementById('chargement'); if(ch) ch.style.display = 'none';
  }

  function bandeauLent(){
    if(affiche || document.getElementById('bandeau-3d')) return; css();
    const b = document.createElement('div'); b.id = 'bandeau-3d'; b.setAttribute('role', 'status');
    b.innerHTML = esc(T('Le chargement prend plus de temps que prévu…')) + '<div class="actions"><button class="princ" data-act="attendre">' + esc(T('Continuer à attendre'))
      + '</button>' + (leger ? '' : '<button data-act="leger">' + esc(T('🪶 Mode léger')) + '</button>') + '<button data-act="simple">' + esc(T('📖 Version simple')) + '</button></div>';
    document.body.appendChild(b);
    b.querySelector('[data-act="attendre"]').addEventListener('click', () => { b.remove(); attendre(DELAI); });
    b.querySelector('[data-act="leger"]') && b.querySelector('[data-act="leger"]').addEventListener('click', () => relancer(true));
    b.querySelector('[data-act="simple"]').addEventListener('click', () => { secours('erreur'); const x = document.querySelector('#secours-3d [data-act="simple"]'); x && x.click(); });
  }

  // ---------- Version simple : les fiches des données, déjà traduites par langue-3d.js ----------
  function tab(rows){ return rows && rows.length ? '<table>' + rows.map(r => '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>').join('') + '</table>' : ''; }
  function liste(a){ a = (a || []).filter(Boolean); return a.length ? '<ul>' + a.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : ''; }
  function fiche(titre, sous, corps){ return '<details><summary>' + esc(titre) + (sous ? ' <small>· ' + esc(sous) + '</small>' : '') + '</summary>' + corps + '</details>'; }
  function titre(t){ return '<h2>' + esc(t) + '</h2>'; }
  function contenuSimple(){
    let h = '';
    if(PAGE === 'univers' && window.UNIVERS3D){ const U = window.UNIVERS3D;
      const astre = a => fiche(a.nom, a.type, tab(a.tab) + liste(a.faits || (a.fait ? [a.fait] : [])));
      h += titre(T('Système solaire')) + astre(U.soleil) + (U.planetes || []).map(astre).join('') + (U.comete ? astre(U.comete) : '');
      if(U.lunes && U.lunes.length) h += titre(T('Lunes')) + U.lunes.map(astre).join('');
      if(U.groupe && U.groupe.length) h += titre(T('Galaxies voisines')) + U.groupe.map(astre).join('');
      if(U.galaxie && U.galaxie.length) h += titre(T('Voie lactée')) + U.galaxie.map(astre).join('');
    } else if(PAGE === 'galerie' && window.GALERIE_NASA){ const G = window.GALERIE_NASA, M = Object.values(G.modeles || {});
      for(const [id, nom] of G.familles || []){ const m = M.filter(x => x.famille === id); if(!m.length) continue;
        h += titre(nom) + m.map(x => fiche(x.nom, x.annee, '<p>' + esc(x.intro) + '</p>' + liste(x.faits) + (x.metier ? '<p>' + esc(x.metier) + '</p>' : ''))).join(''); }
    } else if(PAGE === 'atelier' && window.ATELIER3D){ const A = window.ATELIER3D;
      for(const m of Object.values(A.modeles || {})){
        const pieces = Object.values(m.pieces || {}).map(p => '<li><b>' + esc(p.nom) + '</b> — ' + esc(p.role) + (A.materiaux && A.materiaux[p.mat] ? ' <small>(' + esc(A.materiaux[p.mat].nom) + ')</small>' : '') + '</li>').join('');
        h += fiche((m.icone ? m.icone + ' ' : '') + m.nom, '', '<p>' + esc(m.intro) + '</p>' + liste(m.faits) + (pieces ? '<ul>' + pieces + '</ul>' : '')); }
    } else if(PAGE === 'scenepts' && window.SCENE_PTS){ const S = window.SCENE_PTS;   // v15.62 : scène d’infraction (police scientifique)
      h += titre(T(S.titre)) + '<p>' + esc(T(S.intro)) + '</p>' + liste(S.regles.map(T));
      h += S.traces.map(t => fiche(T(t.nom), '', '<p>' + esc(T(t.latent ? t.vueLatente : t.vue)) + '</p><p><b>✅ ' + esc(T(t.bon)) + '</b></p><p>' + esc(T(t.expl)) + '</p>')).join('');
    } else if(PAGE === 'atlas' && window.ANATOMIE){ const N = window.ANATOMIE;
      h += titre(T('Organes')) + (N.organes || []).map(o => { const f = o[2] || {};
        return fiche(o[1], '', (f.r ? '<p><b>' + esc(T('Rôle')) + '</b></p>' + liste(f.r) : '') + (f.e ? '<p><b>' + esc(T('Examens')) + '</b></p>' + liste(f.e) : '') + (f.p ? '<p><b>' + esc(T('Maladies fréquentes')) + '</b></p>' + liste(f.p) : '')); }).join('');
      if(N.maladies && N.maladies.length) h += titre(T('Maladies')) + N.maladies.map(m => fiche(m.nom, '', '<p>' + esc(m.txt) + '</p>' + (m.signes ? '<p><b>' + esc(T('Signes d’alerte')) + '</b></p>' + liste(m.signes) : '') + (m.soins ? '<p><b>' + esc(T('Prise en charge et surveillance')) + '</b></p>' + liste(m.soins) : ''))).join('');
      if(N.gestes) h += titre(T('Gestes')) + Object.values(N.gestes).map(g => fiche(g.nom, '', liste(g.pts) + (g.note ? '<p><small>' + esc(g.note) + '</small></p>' : ''))).join('');
      h += '<p><small>' + esc(T('Contenus pédagogiques : ils ne remplacent ni la formation ni un avis médical.')) + '</small></p>';
    }
    return h || '<p>' + esc(T('La version simple de cet espace n’existe pas encore. Les autres espaces 3D et le reste d’Ami des mots restent disponibles.')) + '</p>';
  }
  function versionSimple(){ const z = document.getElementById('simple-3d'); if(!z || z.dataset.fait) return; z.dataset.fait = '1';
    try{ z.innerHTML = contenuSimple(); }catch(e){ z.innerHTML = '<p>' + esc(T('La version simple de cet espace n’existe pas encore. Les autres espaces 3D et le reste d’Ami des mots restent disponibles.')) + '</p>'; } }

  // ---------- Surveillance ----------
  const enCours = () => !!document.getElementById('chargement');
  const DELAI = PAGE === 'atlas' ? 45000 : 25000;
  let minuteur = 0;
  function attendre(ms){ clearTimeout(minuteur); minuteur = setTimeout(() => { if(enCours()) bandeauLent(); }, ms); }
  let soupcon = 0;
  function erreurAuDemarrage(){ if(!enCours() || soupcon) return; soupcon = setTimeout(() => { soupcon = 0; if(enCours()) secours('erreur'); }, 3000); }
  window.addEventListener('error', e => { const t = e.target;
    if(t && t !== window && t.tagName === 'SCRIPT'){ erreurAuDemarrage(); return; }   // un fichier de script n’a pas pu être chargé
    erreurAuDemarrage(); }, true);
  window.addEventListener('unhandledrejection', erreurAuDemarrage);
  let perte = 0;
  window.addEventListener('webglcontextlost', () => { clearTimeout(perte); perte = setTimeout(() => secours('perdu'), 1500); }, true);
  window.addEventListener('webglcontextrestored', () => clearTimeout(perte), true);

  function auChargement(){
    const force = q.get('secours');
    if(force && /^(webgl|erreur|perdu)$/.test(force)) secours(force);
    else if(force === 'lent') bandeauLent();
    else if(!webgl) secours('webgl');
    else attendre(DELAI);
    if(leger && !affiche){ css(); const b = document.createElement('button'); b.id = 'leger-3d'; b.type = 'button';
      b.textContent = T('🪶 Mode léger') + ' · ' + T('Revenir à la qualité normale'); b.title = T('Revenir à la qualité normale');
      b.addEventListener('click', () => relancer(false)); document.body.appendChild(b);
      setTimeout(() => { b.style.opacity = '0'; setTimeout(() => b.remove(), 700); }, 8000); }   // message de quelques secondes : il ne cache pas les boutons de l’espace
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auChargement); else auChargement();
  window.SECOURS_3D = { afficher:secours, lent:bandeauLent, leger, webgl, page:PAGE };
})();
