// Ami des mots — v12.79 : « 💛 Soutenir Ami des mots » (don facultatif), PRÉVU MAIS ÉTEINT.
// Pour l’allumer : dans js/config-site.js, DONS:true et DONS_LIEN:'https://liberapay.com/…' (ou ko-fi.com, tipeee.com, helloasso.com).
// Garde-fous :
// • le lien n’apparaît que dans l’Espace parents (protégé par le mot de passe parent), jamais dans les écrans des enfants ;
//   v13.61 : l’accueil affiche seulement une phrase sans lien, qui renvoie vers l’Espace parents ;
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
    'Faire un don ↗':['Donate ↗', 'Hacer un donativo ↗', 'Spenden ↗', 'Fai una donazione ↗', 'Fazer um donativo ↗']
  });
  const PLATEFORMES = /^https:\/\/(?:[a-z0-9-]+\.)?(?:liberapay\.com|ko-fi\.com|tipeee\.com|helloasso\.com)\/[^\s"'<>]*$/i;
  const natif = () => !!(window.Capacitor && typeof Capacitor.isNativePlatform === 'function' && Capacitor.isNativePlatform());
  const lien = () => { const C = window.CONFIG_JEU || {}, l = String(C.DONS_LIEN || '').trim(); return C.DONS === true && PLATEFORMES.test(l) && !natif() ? l : ''; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
  M.cartes.parents.push(() => {
    const l = lien(); if(!l) return '';
    return '<section class="dons"><h3>' + esc(M.tx('💛 Soutenir Ami des mots')) + '</h3><p>' + esc(M.tx('Ami des mots est fait par une seule personne, sans publicité. Si l’appli aide votre enfant, un petit don aide à la faire durer.')) + '</p>' +
      '<p class="petit">' + esc(M.tx('Facultatif : un don ne débloque rien, le jeu reste le même pour tous. Le paiement se fait sur le site de la plateforme, pas dans Ami des mots.')) + '</p>' +
      '<p><a class="moyen bouton-lien" href="' + esc(l) + '" target="_blank" rel="noopener noreferrer">' + esc(M.tx('Faire un don ↗')) + '</a></p></section>';
  });
  // v13.61 : sur la page d’accueil, une simple phrase quand les dons sont allumés — sans lien vers la plateforme (les enfants voient
  // l’accueil) : elle renvoie vers l’Espace parents, protégé, où se trouve le bouton de don. Éteinte avec les dons, cachée dans l’appli.
  (M.cartes.accueil = M.cartes.accueil || []).push(() => lien() ? '<p class="ligue-rappel dons-accueil"><button class="lien" data-a="parents">' + esc(M.tx('💛 Ami des mots est gratuit, sans publicité, et fait par une seule personne. Parents : vous pouvez le soutenir depuis l’Espace parents.')) + '</button></p>' : '');
  window.AMI_DONS = { lien, PLATEFORMES };
})();
