# Ce que fait l'IA une fois la clé Claude branchée

Réglage unique : `anthropic_cle` dans `config-ami.php` (sur le serveur OVH, jamais dans le jeu).
Sans clé, le jeu marche entièrement avec ses propres vannes ; chaque fonction ci-dessous s'allume toute seule.
Aucune donnée personnelle n'est envoyée à l'IA : ni prénom, ni code Plus, ni voix.

| Fonction | Ce qu'elle fait | Pour qui | Garde-fous |
| --- | --- | --- | --- |
| Leçon réexpliquée (`lecon.php`, v6.54) | Bouton 📖 « Je n’ai pas compris la leçon » à côté de chaque chapitre (et en fin de série sous 70 %) : Plumo réexplique tout le chapitre, puis répond à 3 questions de l’élève au plus | Tous (1 plume par réponse si les plumes sont allumées) | Seuls le chapitre, ses règles et la question partent ; questions avec lien, adresse ou numéro refusées ; 30 réponses/jour/IP (`lecon_par_jour`) ; sans IA, la fiche de la leçon reste affichée |
| Conseiller d’orientation (`orientation.php`, v10.94) | Espace 🏛️ Grandes écoles : après les pistes calculées sur l’appareil, « 🤖 Demander à Plumo » commente le profil (prépas, licences, Bachelors, licence portail santé) | Tous (1 plume par réponse si les plumes sont allumées) | Seuls des choix de listes fermées et une question courte partent ; questions avec lien, adresse ou numéro refusées ; aucun chiffre (dates, places, coefficients) inventé : renvoi aux sites officiels, au professeur principal et au Psy-EN ; 20 réponses/jour/appareil (`orientation_par_jour`) |
| Vannes en direct (`vannes-direct.php`) | Pour la question à l'écran, une vanne **neuve** par mauvaise réponse, au ton choisi (Tout doux → Trash talk), sans répéter les dernières | Tous (réglage « Vannes inventées en direct ») | Repassée au juge de Plumo ; si l'IA tarde, Plumo garde ses vannes ; 40 demandes/min par appareil |
| Juge du paquet de vannes (`vanne-juge.php`) | Clash libre : trie les vannes ajoutées par les joueurs (refuse ce qui vise le physique, la famille, l'origine ; vérifie l'anglais) | Tous | Le juge local passe avant ; sans IA, seul le juge local décide |
| Vannes proposées (`vannes.php`) | Génère des lots de vannes par thème et par ton, à valider par un adulte avant d'entrer dans le jeu | Plus (5 demandes/jour) | Validation humaine obligatoire |
| Vérifier la note d'un contrôle (`verif-controle.php`, v10.54) | Carnet de notes : photos ou PDF du contrôle corrigé → l'IA revérifie chaque réponse, estime la note (recalculée par le serveur) et explique les erreurs ; écart avec la note du professeur | Élèves, avec l'accord vérifié d'un parent | Le professeur reste celui qui note ; ton neutre, sans vanne ; 4 photos au plus, rien n'est gardé ; `verif_plumes` (4 + 1 par photo en plus), `verif_par_jour` (10) |
| Photos d'une leçon (`lecon-photo.php`, v10.60) ; contrôle sur photos (`controle.php`) | Cahier de leçons : l'élève photographie ses pages (8 au plus) → l'IA recopie fidèlement le texte et propose des fiches ; « Questions variées par l'IA » peut partir des photos | Élèves, avec l'accord vérifié d'un parent | Rien d'inventé, [illisible] si besoin, aucune donnée personnelle recopiée ; photos gardées seulement sur l'appareil ; `lecon_photo_plumes` (2 + 1 par page en plus), `lecon_photo_pages_par_jour` (15) |
| Veille des programmes (`veille.php`) | Lit les textes officiels (programmes, sujets de brevet et de bac) et **propose** la carte des chapitres et la liste des annales | Toi (coin admin) | Rien n'est publié sans ton clic dans l'admin ; liens vers les sujets, jamais recopiés |

Modèles par défaut : un modèle rapide pour les vannes, un plus fort pour la veille (`anthropic_modele`, `anthropic_modele_veille`).
Coût : surveiller la console Anthropic les premières semaines ; y fixer une limite de dépense mensuelle.

## Plumes magiques (v5.99)
Allumées dans l'admin, chaque vanne écrite par l'IA coûte une plume (le tri du Clash libre aussi). Quota mensuel inclus dans Plus, packs en vente (Stripe, Google Play, App Store). Sans plumes, Plumo reprend ses vannes. Mise en route : procédure privée de l’administrateur.

**v12.30 (audit) : accord parental de nouveau obligatoire, et vérifié par le serveur.** Le travail ou un texte libre de l'enfant (devoirs, copies, contrôles, photos de leçon, vérification de note, correction de texte, question sur une leçon, question d'orientation) ne part à l'IA qu'avec l'accord d'un parent confirmé par e-mail (statut « actif » gardé par le serveur). Aucun réglage du serveur ne coupe cette vérification (l'ancien `'accord_parent_obligatoire'` est ignoré). Le serveur doit pouvoir envoyer des e-mails (`mail_expediteur` dans config-ami.php). Preuve : `tests/accord-ia.test.js` (vrai serveur PHP, refus 403 sans accord, avant tout appel à l'IA). Ce qui ne contient rien de l'enfant (réexpliquer un chapitre, vannes, conseil sur un profil choisi dans des listes) reste ouvert.

## Quand l’IA ne répond pas (v10.97)

Les écrans affichent « code 502 · ia_indisponible · <détail> ». Le détail dit où chercher :
- `delai_ou_reseau` : l’API n’a pas répondu à temps, ou le serveur ne la joint pas (pare-feu, DNS). Moins de pages à la fois ; vérifier que l’hébergement autorise les connexions sortantes vers api.anthropic.com.
- `http 401 authentication_error …` : clé `anthropic_cle` refusée (à refaire dans la console Anthropic, puis à recopier dans config-ami.php sur le serveur, jamais dans le dépôt).
- `http 404 not_found_error …` ou `http 400 invalid_request_error model…` : le modèle de `anthropic_modele` ou `anthropic_modele_devoirs` n’existe pas ou plus.
- `http 400 invalid_request_error …` (autre message) : image ou PDF refusé par l’API (trop grand, format).
- `http 429 …` / `http 529 overloaded_error …` : limite de débit ou IA surchargée ; une nouvelle tentative est déjà faite.
- `reponse_trop_longue` : la réponse a dépassé la longueur permise, même après la demande courte.
- `reponse_illisible` / `reponse_vide` : l’IA a répondu sans le format attendu.
Le même détail est écrit dans le journal d’erreurs PHP (« ami claude … modele=… »).
