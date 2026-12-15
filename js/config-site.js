// Ami des mots — réglages PUBLICS du site (aucun secret ici). Fabriqué par : node outils/configurer.js
// Vide : le jeu marche sans serveur (pas d'abonnement, pas de salon en direct, pas d'IA).
window.CONFIG_JEU = Object.assign({
  // Phase de lancement : aucun contenu payant ni verrouillage.
  MODE_PAYANT:false,
  // Village (2D et 3D) caché pour l'instant : true = caché, false = visible. Rien n'est supprimé.
  VILLAGE_CACHE:true,
  // L'essentiel pour l'instant : true = débranché / caché, false = de retour.
  VOIX_COUPEES:true,       // Plumo ne commente plus à voix haute (consignes, vannes, professeur)
  JEUX_ECOUTE_CACHE:false, // exception : les jeux d'écoute et les boutons 🔊 🐢 🎤 restent
  BOUCHE_CACHE:true,       // « Comment la bouche fait ce mot » (👄)
  MOTS_CITY_CACHE:true,    // Mots City
  ACCUEIL_SIMPLE:true,     // accueil en 4 grandes portes (false = l'ancien accueil avec tous les boutons)
  OUVRIR_MATIERES:true,   // v6.38 : l'appli s'ouvre à chaque visite sur la table des matières (false = sur l'accueil des jeux)
  // v12.78 : profil obligatoire, mot de passe parent et mots de passe des profils se règlent dans le coin admin (admin.html → js/offre.js,
  // ou en direct dans le coin admin du serveur). Ne pas les remettre ici : config-site.js passerait devant le coin admin.
  ACCORD_PARENT:true,   // v12.30 (audit) : l'IA ne reçoit le travail d'un enfant qu'avec l'accord d'un parent confirmé par e-mail (vérifié par le serveur)
  // v12.69 : GeoGebra (service externe, geogebra.org) dans le Labo maths. Gratuit seulement pour un usage NON commercial :
  // dès que MODE_PAYANT passe à true, l’onglet disparaît tout seul, sauf si GEOGEBRA_LICENCE:true (licence obtenue auprès de office@geogebra.org).
  GEOGEBRA:true,
  GEOGEBRA_LICENCE:false,
  // v12.78 : « 💛 Soutenir Ami des mots » (don facultatif), prévu mais éteint. Pour l’allumer : DONS:true et DONS_LIEN:'https://liberapay.com/…'
  // (ou ko-fi.com, tipeee.com, helloasso.com, paypal.me/…). v14.05 : bouton visible de tous (accueil, matières, Plus) ; un clic avertit, demande si l’on est
  // majeur et l’année de naissance, puis seulement donne le lien. Lien direct dans l’Espace parents. Site web seulement (pas dans l’appli Android/iOS).
  DONS:false,
  DONS_LIEN:'',
  SERVEUR:'https://ami-des-mots.fr/serveur/',
  CONTACT:'support@ami-des-mots.fr',   // v14.49 : adresse de contact affichée aux parents (boîte OVH du domaine)
  CLE_PUBLIQUE:null,
  LIEN_PAIEMENT:'',
  LIEN_GESTION:''
}, window.CONFIG_JEU || {});
// v14.44 : le même site s’ouvre avec ou sans « www ». On appelle alors le serveur sur l’adresse exacte de la page :
// sinon le navigateur bloque l’appel (CORS) et rien ne marche (compteur de visites, programmes, abonnement, IA).
(function(c){ try{ if(!c.SERVEUR || !/^https?:$/.test(location.protocol)) return; const u = new URL(c.SERVEUR), sans = h => h.replace(/^www\./, '');
  if(u.host !== location.host && sans(u.hostname) === sans(location.hostname)) c.SERVEUR = location.origin + u.pathname; }catch(e){} })(window.CONFIG_JEU);
