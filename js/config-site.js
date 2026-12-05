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
  PROFIL_OBLIGATOIRE:true, // v12.60 : au premier passage, on crée son profil (prénom) avant la table des matières
  OUVRIR_MATIERES:true,   // v6.38 : l'appli s'ouvre à chaque visite sur la table des matières (false = sur l'accueil des jeux)
  ACCORD_PARENT:true,   // v12.30 (audit) : l'IA ne reçoit le travail d'un enfant qu'avec l'accord d'un parent confirmé par e-mail (vérifié par le serveur)
  MOTS_DE_PASSE:true,      // v12.44 : mots de passe allumés — Espace parents protégé par un mot de passe parent (plus de multiplication), mot de passe facultatif par profil ; seules des empreintes PBKDF2 sont gardées sur l’appareil
  // v12.69 : GeoGebra (service externe, geogebra.org) dans le Labo maths. Gratuit seulement pour un usage NON commercial :
  // dès que MODE_PAYANT passe à true, l’onglet disparaît tout seul, sauf si GEOGEBRA_LICENCE:true (licence obtenue auprès de office@geogebra.org).
  GEOGEBRA:true,
  GEOGEBRA_LICENCE:false,
  SERVEUR:'https://ami-des-mots.fr/serveur/',
  CLE_PUBLIQUE:null,
  LIEN_PAIEMENT:'',
  LIEN_GESTION:''
}, window.CONFIG_JEU || {});
