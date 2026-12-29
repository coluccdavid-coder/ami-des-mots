// Ami des mots — v15.73 : accessibilité dys sur TOUTES les pages (appli, espaces 3D, labo de maths, Mots City, professeur, légal).
// • Lecture facile (police Andika, espacements, pas d’italique, moins de mouvement, grandes cibles) et taille du texte :
//   lues dans le profil du joueur actif (amidesmots:v2), le même réglage que dans l’appli ; modifiables ici hors de l’appli.
// • Règle de lecture (masque qui suit le doigt ou la souris) et lecture à voix haute de la sélection : sur toutes les pages.
// Dans l’appli (html[data-dys-app]), la Lecture facile et la taille restent gérées par Réglages : le panneau n’y propose que
// la règle et la lecture, pour ne jamais désynchroniser le profil en mémoire. Aucune donnée ne quitte l’appareil.
(function(){
  'use strict';
  if(window.AMI_DYS) return;
  const CLE = 'amidesmots:v2', CLE_DYS = 'ami-dys', doc = document.documentElement, APP = doc.hasAttribute('data-dys-app');
  const lire = k => { try{ return JSON.parse(localStorage.getItem(k) || 'null'); }catch(e){ return null; } };
  const ecrire = (k, v) => { try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ return false; } };
  const base = () => lire(CLE) || null;
  const joueur = b => (b && Array.isArray(b.joueurs) ? (b.joueurs[b.actif] || b.joueurs[0]) : null) || null;
  const prefs = () => Object.assign({ regle:false }, lire(CLE_DYS) || {});
  const L = (() => { try{ const q = new URLSearchParams(location.search).get('lang'); if(q) return q; }catch(e){} const b = base(); return (b && typeof b.ui === 'string') ? b.ui : 'fr'; })();
  const T = {
    titre:['Outils de lecture', 'Reading tools', 'Herramientas de lectura', 'Lesehilfen', 'Strumenti di lettura', 'Ferramentas de leitura'],
    ouvrir:['Ouvrir les outils de lecture (dys)', 'Open the reading tools (dyslexia)', 'Abrir las herramientas de lectura (dislexia)', 'Lesehilfen öffnen (Legasthenie)', 'Apri gli strumenti di lettura (dislessia)', 'Abrir as ferramentas de leitura (dislexia)'],
    facile:['🔤 Lecture facile', '🔤 Easy reading', '🔤 Lectura fácil', '🔤 Leichtes Lesen', '🔤 Lettura facile', '🔤 Leitura fácil'],
    regle:['📏 Règle de lecture', '📏 Reading ruler', '📏 Regla de lectura', '📏 Leselineal', '📏 Righello di lettura', '📏 Régua de leitura'],
    voix:['🔊 Lire à voix haute', '🔊 Read aloud', '🔊 Leer en voz alta', '🔊 Vorlesen', '🔊 Leggi ad alta voce', '🔊 Ler em voz alta'],
    stop:['⏹️ Arrêter la lecture', '⏹️ Stop reading', '⏹️ Detener la lectura', '⏹️ Vorlesen beenden', '⏹️ Interrompi la lettura', '⏹️ Parar a leitura'],
    taille:['Taille du texte', 'Text size', 'Tamaño del texto', 'Textgröße', 'Dimensione del testo', 'Tamanho do texto'],
    aide:['Sélectionne un texte puis appuie sur « Lire à voix haute ». Sans sélection, le titre et le premier paragraphe sont lus.', 'Select some text, then press “Read aloud”. With no selection, the title and first paragraph are read.', 'Selecciona un texto y pulsa «Leer en voz alta». Sin selección, se leen el título y el primer párrafo.', 'Markiere einen Text und tippe auf „Vorlesen“. Ohne Auswahl werden Titel und erster Absatz gelesen.', 'Seleziona un testo e premi «Leggi ad alta voce». Senza selezione, si leggono il titolo e il primo paragrafo.', 'Seleciona um texto e carrega em «Ler em voz alta». Sem seleção, são lidos o título e o primeiro parágrafo.'],
    appli:['La Lecture facile et la taille du texte se règlent dans ⚙️ Réglages.', 'Easy reading and text size are set in ⚙️ Settings.', 'La lectura fácil y el tamaño del texto se ajustan en ⚙️ Ajustes.', 'Leichtes Lesen und Textgröße stellst du in ⚙️ Einstellungen ein.', 'La lettura facile e la dimensione del testo si regolano in ⚙️ Impostazioni.', 'A leitura fácil e o tamanho do texto definem-se em ⚙️ Definições.'],
    fermer:['Fermer', 'Close', 'Cerrar', 'Schließen', 'Chiudi', 'Fechar']
  };
  const I = { fr:0, en:1, es:2, de:3, it:4, pt:5 }, t = k => T[k][I[L] != null ? I[L] : 0];
  const VOIX = { fr:'fr-FR', en:'en-GB', es:'es-ES', de:'de-DE', it:'it-IT', pt:'pt-PT', kab:'fr-FR' };

  // ── État appliqué à la page ──
  function appliquer(){
    const p = prefs();
    if(!APP){ const b = base(), j = joueur(b);
      // Avec un joueur : son réglage ; sans profil (visiteur) : le réglage gardé sur l’appareil.
      if(j ? j.facile : p.facile) doc.dataset.facile = '1'; else delete doc.dataset.facile;
      const tx = (b && j) ? b.texte : p.texte; if(tx === 'grand' || tx === 'tres-grand') doc.dataset.texte = tx; else delete doc.dataset.texte; } if(regle) regle.hidden = !p.regle; majBoutons();
  }
  function basculerFacile(){ if(APP) return false; const b = base(), j = joueur(b);
    if(b && j){ j.facile = !j.facile; ecrire(CLE, b); } else { const p = prefs(); p.facile = !p.facile; ecrire(CLE_DYS, p); }
    appliquer(); return true; }
  function taille(v){ if(APP) return false; const b = base(), j = joueur(b), tx = ['normal', 'grand', 'tres-grand'].includes(v) ? v : 'normal';
    if(b && j){ b.texte = tx; ecrire(CLE, b); } else { const p = prefs(); p.texte = tx; ecrire(CLE_DYS, p); }
    appliquer(); return true; }
  function basculerRegle(){ const p = prefs(); p.regle = !p.regle; ecrire(CLE_DYS, p); appliquer(); return p.regle; }

  // ── Lecture à voix haute ──
  function texteALire(){
    let s = ''; try{ s = String(window.getSelection ? window.getSelection() : '').trim(); }catch(e){}
    if(s) return s.slice(0, 4000);
    const z = document.querySelector('main') || document.body, h = z.querySelector('h1:not(.lecteur-seul), h2'), p = z.querySelector('p');
    return [h && h.textContent, p && p.textContent].filter(Boolean).join('. ').replace(/\s+/g, ' ').trim().slice(0, 1200);
  }
  function parler(txt){
    if(!('speechSynthesis' in window)) return false; const s = window.speechSynthesis; s.cancel();
    const u = new SpeechSynthesisUtterance(txt || texteALire()); u.lang = VOIX[L] || 'fr-FR'; u.rate = doc.dataset.facile ? 0.85 : 0.95;
    try{ const pv = JSON.parse(localStorage.getItem('ami-voix') || '{}') || {}, nom = pv[L] || pv[u.lang]; if(nom){ const v = s.getVoices().find(x => x.name === nom); if(v) u.voice = v; } }catch(e){}
    s.speak(u); return true;
  }
  const silence = () => { try{ window.speechSynthesis && window.speechSynthesis.cancel(); }catch(e){} };

  // ── Interface ──
  let bouton, panneau, regle, bFacile, bRegle;
  function majBoutons(){ if(bFacile) bFacile.setAttribute('aria-pressed', doc.dataset.facile ? 'true' : 'false'); if(bRegle) bRegle.setAttribute('aria-pressed', prefs().regle ? 'true' : 'false');
    if(panneau) panneau.querySelectorAll('[data-taille]').forEach(x => x.setAttribute('aria-pressed', ((doc.dataset.texte || 'normal') === x.dataset.taille) ? 'true' : 'false')); }
  function bt(txt, fn, extra){ const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.addEventListener('click', fn); if(extra) Object.assign(b.dataset, extra); return b; }
  function construire(){
    if(document.querySelector('.ami-dys-btn')) return;
    bouton = document.createElement('button'); bouton.type = 'button'; bouton.className = 'ami-dys-btn'; bouton.textContent = 'Aa';
    bouton.setAttribute('aria-label', t('ouvrir')); bouton.title = t('ouvrir'); bouton.setAttribute('aria-expanded', 'false'); bouton.setAttribute('aria-controls', 'ami-dys-panneau');
    panneau = document.createElement('div'); panneau.className = 'ami-dys-panneau'; panneau.id = 'ami-dys-panneau'; panneau.hidden = true; panneau.setAttribute('role', 'dialog'); panneau.setAttribute('aria-label', t('titre'));
    const h = document.createElement('h2'); h.textContent = t('titre'); panneau.appendChild(h);
    if(!APP){ bFacile = bt(t('facile'), basculerFacile); panneau.appendChild(bFacile);
      const p = document.createElement('div'); p.className = 'ami-dys-tailles'; p.setAttribute('role', 'group'); p.setAttribute('aria-label', t('taille'));
      [['normal', 'A'], ['grand', 'A+'], ['tres-grand', 'A++']].forEach(([v, l]) => p.appendChild(bt(l, () => taille(v), { taille:v }))); panneau.appendChild(p); }
    bRegle = bt(t('regle'), basculerRegle); panneau.appendChild(bRegle);
    if('speechSynthesis' in window){ panneau.appendChild(bt(t('voix'), () => parler())); panneau.appendChild(bt(t('stop'), silence)); }
    const aide = document.createElement('p'); aide.textContent = t('aide') + (APP ? ' ' + t('appli') : ''); panneau.appendChild(aide);
    panneau.appendChild(bt('✖️ ' + t('fermer'), fermer));
    regle = document.createElement('div'); regle.className = 'ami-dys-regle'; regle.hidden = true; regle.setAttribute('aria-hidden', 'true'); regle.style.top = '40vh';
    bouton.addEventListener('click', () => panneau.hidden ? ouvrir() : fermer());
    document.body.appendChild(regle); document.body.appendChild(panneau); document.body.appendChild(bouton);
    const suivre = y => { if(!regle.hidden) regle.style.top = Math.max(0, y - regle.offsetHeight / 2) + 'px'; };
    window.addEventListener('pointermove', e => suivre(e.clientY), { passive:true });
    window.addEventListener('touchmove', e => { if(e.touches && e.touches[0]) suivre(e.touches[0].clientY); }, { passive:true });
    document.addEventListener('focusin', e => { const r = e.target && e.target.getBoundingClientRect && e.target.getBoundingClientRect(); if(r && r.height) suivre(r.top + r.height / 2); });
    document.addEventListener('keydown', e => { if(e.key === 'Escape' && !panneau.hidden){ fermer(); bouton.focus(); } });
    appliquer();
  }
  function ouvrir(){ panneau.hidden = false; bouton.setAttribute('aria-expanded', 'true'); majBoutons(); const f = panneau.querySelector('button'); if(f) f.focus(); }
  function fermer(){ panneau.hidden = true; bouton.setAttribute('aria-expanded', 'false'); }

  // La Lecture facile s’applique tout de suite (avant l’interface), pour éviter un changement de police visible.
  appliquer();
  window.addEventListener('storage', e => { if(e.key === CLE || e.key === CLE_DYS) appliquer(); });
  if(document.body) construire(); else document.addEventListener('DOMContentLoaded', construire);
  window.AMI_DYS = { appliquer, basculerFacile, taille, basculerRegle, parler, silence, texteALire, facile:() => !!doc.dataset.facile, langue:L };
})();
