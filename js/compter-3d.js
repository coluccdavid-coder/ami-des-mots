// Ami des mots — v14.84 : compteur anonyme des pages 3D, pour la rubrique « Sections les plus utilisées » de l’administration.
// Même règle que les sections du jeu (js/jeu.js, compterSection) : au plus une fois par jour et par appareil, aucun identifiant ni cookie,
// rien n’est envoyé si le navigateur demande de ne pas être suivi. Niveau « 3D », matière = nom de la page (attribut data-page du script).
(function(){
  'use strict';
  try{
    const C = window.CONFIG_JEU || {}, api = C.API_VISITE || (C.SERVEUR ? String(C.SERVEUR).replace(/\/?$/, '/') + 'visite.php' : '');
    if(!api || !/^https?:$/.test(location.protocol) || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
    if(new URL(api, location.href).origin !== location.origin) return;   // la politique de sécurité des pages n’autorise que leur propre adresse
    const s = document.currentScript, page = s && s.dataset ? String(s.dataset.page || '') : '';
    if(!/^[a-z0-9][a-z0-9-]{0,39}$/.test(page)) return;
    const cle = 'amidesmots:section:3D|' + page, jour = new Date().toISOString().slice(0, 10);
    if(localStorage.getItem(cle) === jour) return; localStorage.setItem(cle, jour);
    const p = window.Capacitor && Capacitor.getPlatform ? Capacitor.getPlatform() : 'web';
    fetch(api, { method:'POST', cache:'no-store', credentials:'omit', keepalive:true, headers:{ 'Content-Type':'application/json' },
      body:JSON.stringify({ e:'section', p:['android', 'ios'].includes(p) ? p : 'web', n:'3D', m:page }) }).catch(() => {});
  }catch(e){}
})();
