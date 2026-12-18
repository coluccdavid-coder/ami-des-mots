<?php
// Ami des mots — v5.95 : compteur de fréquentation anonyme.
// POST { e:"ouverture"|"partie", p:"web"|"android"|"ios" } → ajoute 1 au compteur du jour.
// Aucun cookie, aucun identifiant, aucune adresse IP enregistrée : seule la limite anti-abus utilise
// une empreinte hachée de l'IP, effacée au bout de quelques minutes (comme les autres points d'accès).
// Le jeu n'envoie « ouverture » qu'une fois par jour et par appareil : le total approche le nombre d'appareils actifs.
declare(strict_types=1);
require __DIR__ . '/lib.php';
ami_cors('POST');
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') ami_json(['erreur' => 'methode'], 405);
ami_limiter('visite', 20);
const AMI_EVENEMENTS = ['ouverture', 'semaine', 'mois', 'partie', 'plus_vu', 'plus_clic'];   // v6.0 : entonnoir de Plus ; v12.16 : « semaine » et « mois » (une fois par appareil et par période)
const AMI_PLATEFORMES = ['web', 'android', 'ios'];
$c = ami_corps_json(256);
$e = (string) ($c['e'] ?? ''); $p = (string) ($c['p'] ?? 'web');
// v13.46 : « section » = niveau + matière ouverts (au plus une fois par jour et par appareil, décidé côté jeu).
// Rien d'identifiant : seulement des compteurs par jour, pour voir dans l'administration les sections les plus utilisées.
// v14.84 : « Metiers » (métiers et études supérieures) et « 3D » (pages 3D : atlas, atelier, galerie, univers…) ont leur propre ligne.
const AMI_NIVEAUX_SECTION = ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6e', '5e', '4e', '3e', '2nde', '1re', 'Tle', 'Sup', 'Metiers', '3D'];
if ($e === 'section') {
  $n = (string) ($c['n'] ?? ''); $m = (string) ($c['m'] ?? '');
  if (!in_array($n, AMI_NIVEAUX_SECTION, true) || !preg_match('/^[a-z0-9][a-z0-9-]{0,39}$/', $m) || !in_array($p, AMI_PLATEFORMES, true)) ami_json(['erreur' => 'invalide'], 400);
  try {
    ami_upsert_compteur(ami_db(), 'ami_sections', ['jour' => gmdate('Y-m-d'), 'niveau' => $n, 'matiere' => $m]);
    http_response_code(204); exit;
  } catch (Throwable $x) { error_log('ami section ' . $x->getMessage()); ami_json(['erreur' => 'indisponible'], 503); }
}
if (!in_array($e, AMI_EVENEMENTS, true) || !in_array($p, AMI_PLATEFORMES, true)) ami_json(['erreur' => 'invalide'], 400);
try {
  ami_upsert_compteur(ami_db(), 'ami_visites', ['jour' => gmdate('Y-m-d'), 'evenement' => $e, 'plateforme' => $p]);
  http_response_code(204); exit;
} catch (Throwable $x) { error_log('ami visite ' . $x->getMessage()); ami_json(['erreur' => 'indisponible'], 503); }
