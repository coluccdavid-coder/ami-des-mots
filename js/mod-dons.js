// Ami des mots — v12.79 : « 💛 Soutenir Ami des mots » (don facultatif), PRÉVU MAIS ÉTEINT.
// Pour l’allumer : dans js/config-site.js, DONS:true et DONS_LIEN:'https://liberapay.com/…' (ou ko-fi.com, tipeee.com, helloasso.com, paypal.me).
// Garde-fous :
// • v14.05 (demande du créateur : « bien visible de tous ») : un bouton « 💛 Soutenir Ami des mots » sur l’accueil (grand bandeau),
//   la table des matières et l’écran « Plus ». Ces boutons ne contiennent AUCUN lien : un clic ouvre un avertissement
//   (« tu vas quitter Ami des mots pour un site de paiement, seul un adulte peut faire un don »), demande si la personne est majeure,
//   puis son année de naissance (18 ans ou plus, rien n’est enregistré). Le lien vers la plateforme n’apparaît qu’après ces deux réponses.
//   L’Espace parents (protégé par le mot de passe parent) garde sa carte avec le lien direct ;
// • seulement sur le site web : caché dans l’appli Android/iOS (les règles de paiement des magasins d’applis) ;
// • seulement un lien https vers une plateforme de dons connue, ouvert dans un nouvel onglet, sans référent :
//   aucun paiement, aucune donnée de l’enfant ne passe par Ami des mots ;
// • un don ne débloque rien : le jeu reste le même pour tout le monde.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.textes) return;
  M.textes({
    '💛 Soutenir Ami des mots':['💛 Support Ami des mots', '💛 Apoyar Ami des mots', '💛 Ami des mots unterstützen', '💛 Sostieni Ami des mots', '💛 Apoiar Ami des mots'],
    'Ami des mots est fait par une seule personne, sans publicité. Si l’appli aide votre enfant, un petit don aide à la faire durer.':[
      'Ami des mots is made by one person, with no ads. If the app helps your child, a small donation helps keep it going.',
      'Ami des mots lo hace una sola persona, sin publicidad. Si la aplicación ayuda a su hijo, un pequeño donativo ayuda a que siga adelante.',
      'Ami des mots wird von einer einzigen Person gemacht, ohne Werbung. Wenn die App Ihrem Kind hilft, hilft eine kleine Spende, sie am Leben zu halten.',
      'Ami des mots è fatta da una sola persona, senza pubblicità. Se l’app aiuta vostro figlio, una piccola donazione aiuta a farla durare.',
      'O Ami des mots é feito por uma só pessoa, sem publicidade. Se a aplicação ajuda o seu filho, um pequeno donativo ajuda a mantê-la viva.'],
    'Facultatif : un don ne débloque rien, le jeu reste le même pour tous. Le paiement se fait sur le site de la plateforme, pas dans Ami des mots.':[
      'Optional: a donation unlocks nothing, the game stays the same for everyone. Payment happens on the platform’s website, not in Ami des mots.',
      'Opcional: un donativo no desbloquea nada, el juego es igual para todos. El pago se hace en el sitio de la plataforma, no en Ami des mots.',
      'Freiwillig: Eine Spende schaltet nichts frei, das Spiel bleibt für alle gleich. Bezahlt wird auf der Website der Plattform, nicht in Ami des mots.',
      'Facoltativo: una donazione non sblocca nulla, il gioco resta uguale per tutti. Il pagamento avviene sul sito della piattaforma, non in Ami des mots.',
      'Facultativo: um donativo não desbloqueia nada, o jogo é igual para todos. O pagamento faz-se no site da plataforma, não no Ami des mots.'],
    '💛 Ami des mots est gratuit, sans publicité, et fait par une seule personne. Parents : vous pouvez le soutenir depuis l’Espace parents.':[
      '💛 Ami des mots is free, ad-free and made by one person. Parents: you can support it from the Parents’ area.',
      '💛 Ami des mots es gratuito, sin publicidad y lo hace una sola persona. Padres: pueden apoyarlo desde el Espacio para padres.',
      '💛 Ami des mots ist kostenlos, werbefrei und wird von einer einzigen Person gemacht. Eltern: Sie können es im Elternbereich unterstützen.',
      '💛 Ami des mots è gratuita, senza pubblicità e fatta da una sola persona. Genitori: potete sostenerla dallo Spazio genitori.',
      '💛 O Ami des mots é gratuito, sem publicidade e feito por uma só pessoa. Pais: podem apoiá-lo a partir do Espaço dos pais.'],
    '💛 Soutenir Ami des mots (don)':['💛 Support Ami des mots (donation)', '💛 Apoyar Ami des mots (donativo)', '💛 Ami des mots unterstützen (Spende)', '💛 Sostieni Ami des mots (donazione)', '💛 Apoiar Ami des mots (donativo)'],
    'Gratuit, sans publicité, fait par une seule personne.':['Free, ad-free, made by one person.', 'Gratis, sin publicidad, hecho por una sola persona.', 'Kostenlos, werbefrei, von einer einzigen Person gemacht.', 'Gratis, senza pubblicità, fatto da una sola persona.', 'Grátis, sem publicidade, feito por uma só pessoa.'],
    '⚠️ Attention : ce bouton mène vers un site de paiement, en dehors d’Ami des mots. Seul un adulte peut faire un don.':[
      '⚠️ Warning: this button leads to a payment website, outside Ami des mots. Only an adult can make a donation.',
      '⚠️ Atención: este botón lleva a un sitio de pago, fuera de Ami des mots. Solo un adulto puede hacer un donativo.',
      '⚠️ Achtung: Dieser Knopf führt zu einer Bezahlseite außerhalb von Ami des mots. Nur ein Erwachsener kann spenden.',
      '⚠️ Attenzione: questo pulsante porta a un sito di pagamento, fuori da Ami des mots. Solo un adulto può fare una donazione.',
      '⚠️ Atenção: este botão leva a um site de pagamento, fora do Ami des mots. Só um adulto pode fazer um donativo.'],
    'Êtes-vous majeur (18 ans ou plus) ?':['Are you an adult (18 or over)?', '¿Es usted mayor de edad (18 años o más)?', 'Sind Sie volljährig (18 Jahre oder älter)?', 'Lei è maggiorenne (18 anni o più)?', 'É maior de idade (18 anos ou mais)?'],
    'Oui, je suis majeur':['Yes, I am an adult', 'Sí, soy mayor de edad', 'Ja, ich bin volljährig', 'Sì, sono maggiorenne', 'Sim, sou maior de idade'],
    'Non':['No', 'No', 'Nein', 'No', 'Não'],
    'Annuler':['Cancel', 'Cancelar', 'Abbrechen', 'Annulla', 'Cancelar'],
    'Pas de souci ! Demande à un adulte de venir, c’est lui qui décidera.':['No problem! Ask an adult to come: they will decide.', '¡No pasa nada! Pide a un adulto que venga: él decidirá.', 'Kein Problem! Bitte einen Erwachsenen zu kommen: Er entscheidet.', 'Nessun problema! Chiedi a un adulto di venire: deciderà lui.', 'Não faz mal! Pede a um adulto para vir: é ele quem decide.'],
    'Pour vérifier, écrivez votre année de naissance (elle n’est pas enregistrée) :':['To check, type your year of birth (it is not saved):', 'Para comprobarlo, escriba su año de nacimiento (no se guarda):', 'Zur Kontrolle: Geben Sie Ihr Geburtsjahr ein (es wird nicht gespeichert):', 'Per verificare, scriva il suo anno di nascita (non viene salvato):', 'Para verificar, escreva o seu ano de nascimento (não é guardado):'],
    'Vérifier':['Check', 'Comprobar', 'Prüfen', 'Verifica', 'Verificar'],
    'Désolé, il faut être majeur pour faire un don.':['Sorry, you must be an adult to make a donation.', 'Lo sentimos, hay que ser mayor de edad para hacer un donativo.', 'Leider muss man volljährig sein, um zu spenden.', 'Spiacenti, bisogna essere maggiorenni per fare una donazione.', 'Lamentamos, é preciso ser maior de idade para fazer um donativo.'],
    'Merci ! Le don se fait sur le site de la plateforme, dans un nouvel onglet. Il ne débloque rien : le jeu reste le même pour tous.':[
      'Thank you! The donation is made on the platform’s website, in a new tab. It unlocks nothing: the game stays the same for everyone.',
      '¡Gracias! El donativo se hace en el sitio de la plataforma, en una pestaña nueva. No desbloquea nada: el juego es igual para todos.',
      'Danke! Gespendet wird auf der Website der Plattform, in einem neuen Tab. Es wird nichts freigeschaltet: Das Spiel bleibt für alle gleich.',
      'Grazie! La donazione si fa sul sito della piattaforma, in una nuova scheda. Non sblocca nulla: il gioco resta uguale per tutti.',
      'Obrigado! O donativo faz-se no site da plataforma, num novo separador. Não desbloqueia nada: o jogo é igual para todos.'],
    'Continuer vers le site de dons ↗':['Continue to the donation website ↗', 'Continuar al sitio de donativos ↗', 'Weiter zur Spendenseite ↗', 'Continua verso il sito delle donazioni ↗', 'Continuar para o site de donativos ↗'],
    'Faire un don ↗':['Donate ↗', 'Hacer un donativo ↗', 'Spenden ↗', 'Fai una donazione ↗', 'Fazer um donativo ↗']
  });
  // v14.07 : PayPal accepté aussi (paypal.me/… pour un particulier, ou paypal.com/donate/…).
  const PLATEFORMES = /^https:\/\/(?:[a-z0-9-]+\.)?(?:liberapay\.com|ko-fi\.com|tipeee\.com|helloasso\.com|paypal\.me|paypal\.com)\/[^\s"'<>]*$/i;
  const natif = () => !!(window.Capacitor && typeof Capacitor.isNativePlatform === 'function' && Capacitor.isNativePlatform());
  const lien = () => { const C = window.CONFIG_JEU || {}, l = String(C.DONS_LIEN || '').trim(); return C.DONS === true && PLATEFORMES.test(l) && !natif() ? l : ''; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
  M.cartes.parents.push(() => {
    const l = lien(); if(!l) return '';
    return '<section class="dons"><h3>' + esc(M.tx('💛 Soutenir Ami des mots')) + '</h3><p>' + esc(M.tx('Ami des mots est fait par une seule personne, sans publicité. Si l’appli aide votre enfant, un petit don aide à la faire durer.')) + '</p>' +
      '<p class="petit">' + esc(M.tx('Facultatif : un don ne débloque rien, le jeu reste le même pour tous. Le paiement se fait sur le site de la plateforme, pas dans Ami des mots.')) + '</p>' +
      '<p><a class="moyen bouton-lien" href="' + esc(l) + '" target="_blank" rel="noopener noreferrer">' + esc(M.tx('Faire un don ↗')) + '</a></p></section>';
  });
  // v14.05 : un bouton visible de tous (accueil, matières, « Plus »), SANS lien : il ouvre la porte des adultes ci-dessous.
  const bouton = grand => () => lien() ? '<div class="dons-bouton' + (grand ? ' dons-bandeau' : '') + '"><button class="moyen" data-don="1">' + esc(M.tx('💛 Soutenir Ami des mots (don)')) + '</button>' +
    (grand ? '<span class="petit">' + esc(M.tx('Gratuit, sans publicité, fait par une seule personne.')) + '</span>' : '') + '</div>' : '';
  (M.cartes.accueil = M.cartes.accueil || []).unshift(bouton(true));
  (M.cartes.matiere = M.cartes.matiere || []).push(bouton(false));
  (M.cartes.plus = M.cartes.plus || []).push(bouton(false));
  // La porte des adultes : avertissement → « Êtes-vous majeur ? » → année de naissance (18 ans ou plus, rien n’est enregistré) → lien.
  function porte(){
    const l = lien(); if(!l || typeof document === 'undefined') return null;
    const vieux = document.querySelector('.dons-porte'); if(vieux) vieux.remove();
    const fond = document.createElement('div'); fond.className = 'dons-porte'; fond.setAttribute('role', 'dialog'); fond.setAttribute('aria-modal', 'true');
    fond.style.cssText = 'position:fixed;inset:0;background:rgba(10,8,30,.78);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px';
    const boite = document.createElement('div'); boite.className = 'carte dons-boite';
    boite.style.cssText = 'max-width:460px;width:100%;background:#2a2150;color:#fff;border-radius:18px;padding:20px;box-shadow:0 10px 40px rgba(0,0,0,.5);text-align:center';
    fond.appendChild(boite); document.body.appendChild(fond);
    const fermer = () => fond.remove();
    const etape = html => { boite.innerHTML = '<h3>' + esc(M.tx('💛 Soutenir Ami des mots')) + '</h3><p class="dons-alerte">' + esc(M.tx('⚠️ Attention : ce bouton mène vers un site de paiement, en dehors d’Ami des mots. Seul un adulte peut faire un don.')) + '</p>' + html; };
    const age = () => {
      etape('<p>' + esc(M.tx('Êtes-vous majeur (18 ans ou plus) ?')) + '</p><p><button class="moyen" data-dons="oui">' + esc(M.tx('Oui, je suis majeur')) + '</button> <button class="moyen" data-dons="non">' + esc(M.tx('Non')) + '</button></p>');
      boite.querySelector('[data-dons="oui"]').onclick = annee; boite.querySelector('[data-dons="non"]').onclick = () => {
        etape('<p class="dons-non">' + esc(M.tx('Pas de souci ! Demande à un adulte de venir, c’est lui qui décidera.')) + '</p><p><button class="moyen" data-dons="fermer">' + esc(M.tx('Annuler')) + '</button></p>');
        boite.querySelector('[data-dons="fermer"]').onclick = fermer; };
    };
    const annee = () => {
      etape('<p>' + esc(M.tx('Pour vérifier, écrivez votre année de naissance (elle n’est pas enregistrée) :')) + '</p><p><input class="dons-annee" type="number" inputmode="numeric" min="1900" max="2100" autocomplete="off" style="width:8em;font-size:1.2em;text-align:center"></p>' +
        '<p><button class="moyen" data-dons="verifier">' + esc(M.tx('Vérifier')) + '</button> <button class="moyen" data-dons="fermer">' + esc(M.tx('Annuler')) + '</button></p><p class="dons-msg"></p>');
      boite.querySelector('[data-dons="fermer"]').onclick = fermer;
      boite.querySelector('[data-dons="verifier"]').onclick = () => {
        const y = parseInt(boite.querySelector('.dons-annee').value, 10), an = new Date().getFullYear();
        if(!(y >= 1900 && an - y >= 18 && y <= an)){ boite.querySelector('.dons-msg').textContent = M.tx('Désolé, il faut être majeur pour faire un don.'); return; }
        etape('<p>' + esc(M.tx('Merci ! Le don se fait sur le site de la plateforme, dans un nouvel onglet. Il ne débloque rien : le jeu reste le même pour tous.')) + '</p>' +
          '<p><a class="moyen bouton-lien dons-lien" href="' + esc(l) + '" target="_blank" rel="noopener noreferrer">' + esc(M.tx('Continuer vers le site de dons ↗')) + '</a></p><p><button class="moyen" data-dons="fermer">' + esc(M.tx('Annuler')) + '</button></p>');
        boite.querySelector('[data-dons="fermer"]').onclick = fermer; boite.querySelector('.dons-lien').addEventListener('click', () => setTimeout(fermer, 0));
      };
    };
    fond.addEventListener('click', e => { if(e.target === fond) fermer(); });
    age(); return fond;
  }
  if(typeof document !== 'undefined') document.addEventListener('click', e => { const b = e.target && e.target.closest && e.target.closest('[data-don]'); if(b){ e.preventDefault(); porte(); } });
  window.AMI_DONS = { lien, PLATEFORMES, porte };
})();
