<?php
// Ami des mots — réglages du serveur. Copier ce fichier en « config-ami.php » UN DOSSIER AU-DESSUS du site
// (ex. /home/moncompte/config-ami.php si le site est dans /home/moncompte/www/), pour qu'il ne soit jamais
// téléchargeable. À défaut, « config.php » dans ce dossier (le .htaccess en interdit l'accès).
// Ne jamais mettre ce fichier rempli dans GitHub.
return [
  // Base MySQL (OVH : Web Cloud → Hébergements → Bases de données).
  'db_dsn' => 'mysql:host=xxxxx.mysql.db;dbname=xxxxx;charset=utf8mb4',
  'db_user' => 'xxxxx',
  'db_pass' => 'xxxxx',

  // v10.52 — Accord parental vérifié : adresse d'expédition des e-mails (une adresse de TON domaine, créée chez OVH,
  // ex. ne-pas-repondre@ami-des-mots.fr) et adresse publique du serveur (pour les liens de confirmation et de retrait).
  'mail_expediteur' => 'ne-pas-repondre@ami-des-mots.fr',
  'adresse_serveur' => 'https://ami-des-mots.fr/serveur',

  // Adresses autorisées à appeler le serveur (le site, et l'appli Android : https://localhost).
  'origines' => ['https://ami-des-mots.fr', 'https://localhost'],

  // Certificats Plus : clé PRIVÉE (fichier PEM produit par node outils/generer-cles.js), hors du site.
  'cle_privee_pem' => __DIR__ . '/ami-cle-privee.pem',

  // Stripe (abonnement Plus) : clé secrète et secret du webhook (Stripe → Développeurs → Webhooks).
  'stripe_secret' => 'sk_live_...',
  'stripe_webhook_secret' => 'whsec_...',
  // v12.0 : PayPal et Mollie (pass prépayés), préparés et éteints. Ils ne s'affichent que s'ils sont cochés dans l'admin ET que leurs clés sont là.
  'paypal_client_id' => '',          // PayPal Developer → Apps & Credentials (application « Live »)
  'paypal_secret' => '',
  // 'paypal_api' => 'https://api-m.sandbox.paypal.com',   // décommenter pour tester en bac à sable
  'mollie_cle' => '',                // Mollie → Développeurs → Clés API (test_… pour essayer, live_… en vrai)
  'paiement_prix_centimes' => ['mensuel' => 599, 'annuel' => 5990, 'a_vie' => 9990],   // prix des pass en centimes d'euro
  'adresse_site' => 'https://ami-des-mots.fr',   // retour au jeu après le paiement

  // v5.94 — Codes cadeaux : un mot secret pour l'empreinte des codes (une longue phrase au hasard, à ne jamais changer).
  'cadeau_sel' => 'change-moi-par-une-longue-phrase-secrete',

  // v5.94 — Achats dans l'appli Android (Google Play). Fichier JSON du compte de service (Play Console → Configuration →
  // Accès à l'API ; droits « Afficher les données financières » et « Gérer les commandes ») rangé HORS du site.
  'google_compte_service' => __DIR__ . '/google-compte-service.json',
  'android_package' => 'fr.amidesmots.app',

  // v5.94 — Achats dans l'appli iPhone (App Store). Clé « In-App Purchase » (App Store Connect → Utilisateurs et accès →
  // Intégrations → Achats intégrés) : fichier .p8 HORS du site, son identifiant (Key ID) et l'identifiant de l'émetteur (Issuer ID).
  'apple_cle_p8' => __DIR__ . '/apple-achats.p8',
  'apple_key_id' => '',
  'apple_issuer_id' => '',
  'apple_bundle_id' => 'fr.amidesmots.app',
  'apple_environnement' => 'production',   // 'sandbox' pour les tests avec des comptes de test Apple

  // Produits des stores (mêmes identifiants dans Google Play et App Store) : abonnement ou paiement unique (« a_vie »).
  'magasin_produits' => ['plus_mensuel' => 'abonnement', 'plus_annuel' => 'abonnement', 'plus_famille' => 'abonnement', 'plus_a_vie' => 'a_vie'],

  // Claude (vannes proposées par l'IA, veille des programmes). Vide : fonctions désactivées.
  'anthropic_cle' => '',
  // v15.41 : 💶 budget IA. Plafond mensuel en dollars (réglable aussi dans le coin admin, qui a le dernier mot) et adresse
  // qui reçoit un e-mail à 80 % puis à 100 %. Sans réglage : 20 $. Mettez AUSSI une limite dans la console Anthropic.
  'ia_plafond_mensuel_usd' => 20,
  'ia_alerte_email' => '',
  'anthropic_modele' => 'claude-haiku-5-5',          // vannes : rapide, peu cher
  'anthropic_modele_veille' => 'claude-sonnet-5-5',  // lecture des programmes et annales
  // v6.35 : aide aux devoirs (devoirs.php). Lit aussi les photos et les PDF de devoirs. Un modèle plus solide guide mieux.
  'anthropic_modele_devoirs' => 'claude-sonnet-5-5',
  // 'anthropic_modele_lecon' => 'claude-sonnet-5-5',  // v10.65 (facultatif) : lecture normale des leçons photographiées ; sinon le modèle des devoirs
  'anthropic_modele_lecon_fort' => 'claude-opus-5-5', // v10.66 : « lecture renforcée » choisie par l'élève (écriture difficile)
  'lecon_photo_plumes_fort' => 1,                     // v10.66 : plumes en plus par page en lecture renforcée
  'lecon_photo_fort_par_jour' => 16,                  // v10.66 : pages lues en lecture renforcée, par jour et par appareil
  // Coût en plumes de l'aide aux devoirs (seulement si les plumes sont allumées dans l'admin).
  'devoirs_plumes' => ['aide' => 3, 'fichier' => 2, 'suite' => 1, 'relire' => 3],
  // Vannes écrites en direct par l'IA à chaque question (vannes-direct.php) : true/false, et plafond par appareil et par jour.
  'vannes_direct' => true,
  'vannes_direct_par_jour' => 300,
  'controle_par_jour' => 20,                        // v7.3 : contrôles fabriqués par l'IA, par jour et par appareil
  'orientation_par_jour' => 20,                    // v10.94 : conseils d'orientation de l'espace Grandes écoles, par jour et par appareil
  'copie_par_jour' => 10,                           // v7.7 : copies entières corrigées par l'IA, par jour et par appareil
  'verif_par_jour' => 10,                           // v10.54 : contrôles corrigés vérifiés par l'IA, par jour et par appareil (v10.72)
  'quota_ip_facteur' => 10,                         // v10.72 : les limites « par jour » comptent par appareil ; une même IP (le Wi-Fi d'un lycée) a droit à 10 fois la limite
  'verif_plumes' => 4,                              // v10.54 : coût d'une vérification (+1 plume par photo au-delà de la première)
  // v12.30 (audit) : l'accord parental confirmé par e-mail est TOUJOURS exigé par le serveur pour le travail des enfants ;
  // l'ancien réglage 'accord_parent_obligatoire' n'existe plus (s'il reste dans ta config-ami.php, il est ignoré).
  'lecon_photo_pages_par_jour' => 60,               // v10.66 : pages de leçons photographiées recopiées par l'IA, par jour et par appareil (remplace lecon_photo_par_jour)
  'lecon_photo_plumes' => 2,                        // v10.60 : coût d'une lecture (+1 plume par page au-delà de la première)

  // Coin admin du serveur (veille) : mot de passe en empreinte. Pour la fabriquer :
  //   php -r "echo password_hash('mon-mot-de-passe', PASSWORD_DEFAULT), PHP_EOL;"
  'admin_mdp_hash' => '',
  // v12.0 : facultatif — seules ces adresses IP voient le coin admin (vide = toutes, le mot de passe reste obligatoire).
  'admin_ips' => [],
  // Lancement de la veille par une tâche planifiée web (OVH : « Tâches planifiées - Cron ») : jeton secret.
  'veille_jeton' => '',
  // v12.28 : 🧪 Atelier IA (coin admin) : l'IA cherche sur le web et rédige leçon + questions, toujours à valider avant publication.
  'atelier_modele' => 'claude-opus-5-5',            // le plus capable pour les niveaux experts
  'atelier_par_jour' => 10,                         // nombre maximal de demandes par jour (coût maîtrisé)
  'atelier_par_passage' => 2,                       // demandes traitées à chaque lancement de php atelier.php
  'atelier_recherches' => 8,                        // recherches web au plus par chapitre
  'atelier_outil_web' => 'web_search_20250305',     // outil de recherche web de l'API Claude
  'atelier_doc_mo' => 8,                            // v13.74 : taille maximale d'un document déposé (PDF ou photo), en Mo ; vérifier aussi upload_max_filesize, post_max_size (PHP) et max_allowed_packet (MySQL)
  // v6.75 : publication sans validation pour certaines sortes de la veille (vide = tout passe par le coin admin).
  // Possibles : 'programme', 'annales', 'epreuve', 'diplome'. Les nouvelles QUESTIONS demandent toujours la validation d'un adulte.
  // v10.94 : l'enseignement supérieur (système 'sp' : grandes écoles, accès aux études de santé) passe TOUJOURS par le coin admin.
  'veille_publication_auto' => [],
  // v6.75 : nombre de nouveaux chapitres pour lesquels l'IA rédige 20 questions à chaque passage (0 à 6).
  'veille_chapitres_max' => 2,
];
