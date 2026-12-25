<?php
// Ami des mots — outils communs du serveur PHP (aucune dépendance : PHP 8.1+, PDO MySQL, OpenSSL, cURL).
declare(strict_types=1);

// v10.62 bis : toute erreur imprévue répond en JSON { erreur:'serveur', detail } au lieu d'une page 500 vide, pour qu'on sache
// d'où vient le problème. Le détail ne contient que le type d'erreur, son code (ex. SQLSTATE) et la ligne : jamais de message,
// de chemin complet ni de réglage. Le message complet part seulement dans le journal d'erreurs de l'hébergeur.
set_exception_handler(function (Throwable $e): void {
  error_log('ami ' . get_class($e) . ' ' . $e->getMessage() . ' @' . basename($e->getFile()) . ':' . $e->getLine());
  if (!headers_sent()) { http_response_code(500); header('Content-Type: application/json; charset=utf-8'); }
  $code = (string) $e->getCode();
  echo json_encode(['erreur' => 'serveur', 'detail' => (new ReflectionClass($e))->getShortName() . ($code !== '' && $code !== '0' ? ' ' . $code : '') . ' @' . basename($e->getFile()) . ':' . $e->getLine()]);
});
register_shutdown_function(function (): void {
  $x = error_get_last();
  if (!$x || !in_array($x['type'], [E_ERROR, E_PARSE, E_CORE_ERROR, E_COMPILE_ERROR], true) || headers_sent()) return;
  http_response_code(500); header('Content-Type: application/json; charset=utf-8');
  $m = (string) $x['message'];
  echo json_encode(['erreur' => 'serveur', 'detail' => (str_contains($m, 'Allowed memory') ? 'memoire' : (str_contains($m, 'Maximum execution time') ? 'delai' : 'fatal')) . ' @' . basename((string) $x['file']) . ':' . $x['line']]);
});

const AMI_FORMAT_CODE = '/^AMI-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/';
// v5.94 : a_vie (paiement unique), cadeau (code cadeau), magasin (Google Play / App Store vérifié).
const AMI_ACTIFS = ['active', 'trialing', 'past_due', 'a_vie', 'cadeau', 'magasin', 'prepaye'];   // v12.0 : 'prepaye' = pass PayPal / Mollie

function ami_config(): array {
  static $c = null;
  if ($c !== null) return $c;
  // v5.97 : d'abord AU-DESSUS de www/ (www/serveur/lib.php → ../../config-ami.php), comme l'explique LISEZMOI.md.
  $chemins = [getenv('AMI_CONFIG') ?: '', dirname(__DIR__, 2) . '/config-ami.php', dirname(__DIR__) . '/config-ami.php', __DIR__ . '/config.php'];
  foreach ($chemins as $f) if ($f && is_file($f)) { $c = require $f; return $c; }
  ami_json(['erreur' => 'non_configure'], 503);
}

function ami_db(): PDO {
  static $db = null;
  if ($db) return $db;
  $c = ami_config();
  $db = new PDO($c['db_dsn'], $c['db_user'] ?? null, $c['db_pass'] ?? null, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false
  ]);
  if ($db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql') $db->exec("SET time_zone = '+00:00'");
  return $db;
}

// v10.52 : e-mail simple (texte), par la fonction mail() de l'hébergeur. Expéditeur réglé dans la config (« mail_expediteur »).
// En test, « mail_fichier » écrit le message dans un fichier au lieu de l'envoyer.
function ami_mail(string $a, string $sujet, string $texte): bool {
  if (!filter_var($a, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $a)) return false;
  $c = ami_config();
  if (!empty($c['mail_fichier'])) return file_put_contents((string) $c['mail_fichier'], json_encode(['a' => $a, 'sujet' => $sujet, 'texte' => $texte], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n", FILE_APPEND | LOCK_EX) !== false;
  $de = (string) ($c['mail_expediteur'] ?? '');
  if (!filter_var($de, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $de)) return false;
  $h = "From: Ami des mots <$de>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit";
  return mail($a, '=?UTF-8?B?' . base64_encode($sujet) . '?=', $texte, $h, '-f' . $de);
}
function ami_mail_pret(): bool { $c = ami_config(); return !empty($c['mail_fichier']) || filter_var((string) ($c['mail_expediteur'] ?? ''), FILTER_VALIDATE_EMAIL) !== false; }

// v10.52 : ACCORD PARENTAL VÉRIFIÉ. Un parent confirme par e-mail ; le serveur garde l'accord pour ce jeton d'appareil
// (seulement son empreinte). Les fonctions qui envoient le travail de l'enfant à l'IA (devoirs, copie, contrôle) le vérifient :
// l'appli ne peut plus se contenter de dire « accord_parent: true ».
const AMI_FORMAT_APPAREIL = '/^[A-Za-z0-9_-]{24,64}$/';
function ami_accord_parent_ok($appareil): bool {
  $appareil = (string) $appareil; if (!preg_match(AMI_FORMAT_APPAREIL, $appareil)) return false;
  return ami_val(ami_db(), 'SELECT statut FROM ami_accords_parent WHERE appareil = ?', [hash('sha256', $appareil)]) === 'actif';
}
// v12.30 (audit) : TOUJOURS exigé. Aucun réglage ne le coupe : l'ancien 'accord_parent_obligatoire' => false est ignoré.
// Seul compte l'accord confirmé par e-mail et gardé par le serveur (statut « actif ») ; ce que dit l'appli ne suffit pas.
// Appelé AVANT les quotas et avant tout appel à l'IA.
function ami_exiger_accord_parent(array $d): void {
  if (!ami_accord_parent_ok($d['appareil'] ?? '')) ami_json(['erreur' => 'accord_parent'], 403);
}
// v12.30 : pour les fonctions où l'enfant PEUT écrire un texte libre (question sur une leçon, question d'orientation) :
// sans texte de l'enfant, rien de lui ne part, pas besoin d'accord ; avec un texte, l'accord vérifié est exigé.
function ami_exiger_accord_si_texte(array $d, string $texte): void {
  if (trim($texte) !== '') ami_exiger_accord_parent($d);
}

function ami_maintenant(): string { return gmdate('Y-m-d H:i:s'); }
function ami_ms(): int { return (int) floor(microtime(true) * 1000); }

// CORS : seulement les origines listées (le site, l'appli Android).
// v14.44 : « https://www.exemple.fr » et « https://exemple.fr » désignent le même site.
function ami_sans_www(string $o): string { return (string) preg_replace('#^(https?://)www\.#i', '$1', strtolower($o)); }
function ami_cors(string $methodes): void {
  $origines = ami_config()['origines'] ?? [];
  $o = $_SERVER['HTTP_ORIGIN'] ?? '';
  header('Vary: Origin');
  header('Cache-Control: no-store');
  if (in_array('*', $origines, true)) header('Access-Control-Allow-Origin: *');
  elseif ($o !== '' && (in_array($o, $origines, true) || in_array(ami_sans_www($o), array_map('ami_sans_www', $origines), true))) header('Access-Control-Allow-Origin: ' . $o);   // v14.44 : avec ou sans « www », c’est le même site
  elseif ($o !== '') ami_json(['erreur' => 'origine_interdite'], 403);
  header('Access-Control-Allow-Methods: ' . $methodes . ', OPTIONS');
  header('Access-Control-Allow-Headers: content-type, x-ami-appareil');
  header('Access-Control-Max-Age: 600');
  if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }
}

function ami_json($data, int $status = 200): never {
  http_response_code($status);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  exit;
}

function ami_corps_json(int $max = 8192): array {
  $brut = file_get_contents('php://input', false, null, 0, $max + 1);
  if ($brut === false || strlen($brut) > $max) ami_json(['erreur' => 'trop_long'], 413);
  $d = json_decode($brut, true);
  if (!is_array($d)) ami_json(['erreur' => 'requete'], 400);
  return $d;
}

// Limite par adresse et par minute (l'adresse n'est jamais gardée en clair).
// v10.72 : QUOTAS PAR APPAREIL. Toute une classe sur le Wi-Fi du lycée partage la même adresse IP : compter par IP bloquait
// tout le monde à la fois. Les fonctions d'IA comptent désormais par jeton d'appareil (en-tête « X-Ami-Appareil », ou le champ
// « appareil » du corps), et l'adresse IP garde un plafond large (« quota_ip_facteur » × la limite, 10 par défaut) contre
// celui qui changerait de jeton à chaque appel. Sans jeton valable, on compte par IP comme avant.
function ami_appareil(?string $corps = null): ?string {
  foreach ([$_SERVER['HTTP_X_AMI_APPAREIL'] ?? null, $corps] as $a) if (is_string($a) && preg_match(AMI_FORMAT_APPAREIL, $a)) return $a;
  return null;
}
function ami_facteur_ip(): int { return max(1, (int) (ami_config()['quota_ip_facteur'] ?? 10)); }
function ami_limiter(string $quoi, int $max, bool $parAppareil = false): void {
  $ip = $_SERVER['REMOTE_ADDR'] ?? '?'; $sel = ami_config()['db_user'] ?? '';
  $app = $parAppareil ? ami_appareil() : null;
  $m = intdiv(time(), 60);
  $db = ami_db();
  $comptes = $app !== null
    ? [[substr(hash('sha256', $quoi . '|a|' . $app . '|' . $sel), 0, 16), $max], [substr(hash('sha256', $quoi . '|' . $ip . '|' . $sel), 0, 16), $max * ami_facteur_ip()]]
    : [[substr(hash('sha256', $quoi . '|' . $ip . '|' . $sel), 0, 16), $max]];
  foreach ($comptes as [$e, $plafond]) {
    ami_upsert_compteur($db, 'ami_limites', ['empreinte' => $e, 'minute' => $m]);
    if ((int) ami_val($db, 'SELECT n FROM ami_limites WHERE empreinte = ? AND minute = ?', [$e, $m]) > $plafond) ami_json(['erreur' => 'trop_de_requetes'], 429);
  }
  if (random_int(1, 200) === 1) $db->prepare('DELETE FROM ami_limites WHERE minute < ?')->execute([$m - 5]);
}
// Limite du jour d'une fonction d'IA : $n unités (pages, appels) par appareil, et le plafond large par IP.
// $lettre : une lettre propre à la fonction (le code fait 20 caractères au plus).
function ami_quota_jour(string $lettre, int $max, int $n = 1, string $erreur = 'quota', ?string $appareilCorps = null): void {
  try {
    $db = ami_db(); $jour = gmdate('Y-m-d'); $ip = $_SERVER['REMOTE_ADDR'] ?? '?'; $app = ami_appareil($appareilCorps);
    $comptes = $app !== null
      ? [[$lettre . 'A' . substr(hash('sha256', $lettre . '|a|' . $app), 0, 18), $max], [$lettre . 'I' . substr(hash('sha256', $lettre . '|i|' . $ip), 0, 18), $max * ami_facteur_ip()]]
      : [[$lettre . 'I' . substr(hash('sha256', $lettre . '|i|' . $ip), 0, 18), $max]];
    foreach ($comptes as [$code, $plafond]) {
      for ($k = 0; $k < max(1, $n); $k++) ami_upsert_compteur($db, 'ami_vannes_appels', ['code' => $code, 'jour' => $jour]);
      if ((int) ami_val($db, 'SELECT n FROM ami_vannes_appels WHERE code = ? AND jour = ?', [$code, $jour]) > $plafond) ami_json(['erreur' => $erreur], 429);
    }
  } catch (Throwable $e) { ami_json(['erreur' => 'indisponible'], 503); }
}

// INSERT … +1 compatible MySQL et SQLite (tests).
function ami_upsert_compteur(PDO $db, string $table, array $cle): void {
  $cols = array_keys($cle);
  $ph = implode(', ', array_fill(0, count($cols), '?'));
  if ($db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql')
    $sql = "INSERT INTO $table (" . implode(', ', $cols) . ", n) VALUES ($ph, 1) ON DUPLICATE KEY UPDATE n = n + 1";
  else
    $sql = "INSERT INTO $table (" . implode(', ', $cols) . ", n) VALUES ($ph, 1) ON CONFLICT(" . implode(', ', $cols) . ") DO UPDATE SET n = n + 1";
  $db->prepare($sql)->execute(array_values($cle));
}

function ami_val(PDO $db, string $sql, array $p = []) {
  $s = $db->prepare($sql); $s->execute($p); $v = $s->fetchColumn(); return $v === false ? null : $v;
}

// Abonnement actif ? (true / false). Une panne de base lève une exception (jamais « inactif » par erreur).
function ami_abonnement_actif(string $code): array {
  $s = ami_db()->prepare('SELECT statut, fin FROM ami_abonnements WHERE code = ?');
  $s->execute([$code]);
  $r = $s->fetch();
  $actif = $r && in_array($r['statut'], AMI_ACTIFS, true) && $r['fin'] && strtotime($r['fin'] . ' UTC') > time();
  // Abonnement d'un store échu : peut-être renouvelé chez Google / Apple.
  if ($r && !$actif && $r['statut'] === 'magasin') { ami_magasin_rafraichir($code); $s->execute([$code]); $r = $s->fetch(); $actif = $r && $r['fin'] && strtotime($r['fin'] . ' UTC') > time(); }
  return [$actif, $r ? $r['fin'] : null];
}

function ami_b64u(string $b): string { return rtrim(strtr(base64_encode($b), '+/', '-_'), '='); }

// Signature ECDSA P-256 au format attendu par le navigateur (r||s, 64 octets), comme la version Supabase.
function ami_signer_certificat(string $code, string $finIso): string {
  $pem = @file_get_contents(ami_config()['cle_privee_pem'] ?? '');
  $cle = $pem ? openssl_pkey_get_private($pem) : false;
  if (!$cle) throw new RuntimeException('clé privée absente');
  $charge = ami_b64u(json_encode(['c' => $code, 'f' => $finIso], JSON_UNESCAPED_SLASHES));
  if (!openssl_sign($charge, $der, $cle, OPENSSL_ALGO_SHA256)) throw new RuntimeException('signature impossible');
  return $charge . '.' . ami_b64u(ami_der_vers_brut($der));
}
// v5.85 : signature d'un texte quelconque (réglages de l'offre). Le jeu la vérifie avec la clé publique.
function ami_signer_texte(string $texte): string {
  $pem = @file_get_contents(ami_config()['cle_privee_pem'] ?? '');
  $cle = $pem ? openssl_pkey_get_private($pem) : false;
  if (!$cle) throw new RuntimeException('clé privée absente');
  if (!openssl_sign($texte, $der, $cle, OPENSSL_ALGO_SHA256)) throw new RuntimeException('signature impossible');
  return ami_b64u(ami_der_vers_brut($der));
}
function ami_der_vers_brut(string $der): string {
  $i = 2; if (ord($der[1]) & 0x80) $i += ord($der[1]) & 0x7f;
  $lire = function () use ($der, &$i) { $i++; $n = ord($der[$i]); $i++; $v = substr($der, $i, $n); $i += $n; return $v; };
  $r = ltrim($lire(), "\0"); $s = ltrim($lire(), "\0");
  return str_pad($r, 32, "\0", STR_PAD_LEFT) . str_pad($s, 32, "\0", STR_PAD_LEFT);
}
// Date ISO « 2026-12-01T10:00:00.000Z » (même forme que la version Supabase).
function ami_iso(?string $mysql): ?string { return $mysql ? gmdate('Y-m-d\TH:i:s.000\Z', strtotime($mysql . ' UTC')) : null; }

// Appels HTTPS sortants (Stripe, Claude). Adresses de base modifiables pour les tests uniquement.
function ami_http(string $methode, string $url, array $entetes, ?string $corps = null, int $delai = 60): array {
  $h = curl_init($url);
  curl_setopt_array($h, [CURLOPT_CUSTOMREQUEST => $methode, CURLOPT_RETURNTRANSFER => true, CURLOPT_HTTPHEADER => $entetes,
    CURLOPT_TIMEOUT => $delai, CURLOPT_CONNECTTIMEOUT => 10, CURLOPT_FOLLOWLOCATION => false]);
  if ($corps !== null) curl_setopt($h, CURLOPT_POSTFIELDS, $corps);
  $r = curl_exec($h); $code = (int) curl_getinfo($h, CURLINFO_HTTP_CODE);
  return [$code, $r === false ? '' : $r];
}
function ami_base(string $cle, string $defaut): string { return rtrim(ami_config()[$cle] ?? $defaut, '/'); }

// v10.97 : la raison d’un échec de l’IA est gardée (sans aucun secret) et renvoyée au client dans « detail » ;
// une seule nouvelle tentative pour les pannes passagères (délai, 429, 500, 529) ; « max_tokens » est signalé.
function ami_claude_detail(): string { return (string) ($GLOBALS['ami_claude_erreur'] ?? 'reponse_illisible'); }
// v12.28 : $outils (facultatif) : outils de l'API, par exemple la recherche web de l'Atelier IA.
function ami_claude(string $systeme, array $contenu, string $modele, int $max = 800, int $delai = 60, array $outils = []): ?string {
  $GLOBALS['ami_claude_erreur'] = null;
  $cle = ami_config()['anthropic_cle'] ?? '';
  if ($cle === '') { $GLOBALS['ami_claude_erreur'] = 'cle_absente'; error_log('ami claude cle_absente'); return null; }
  // v15.41 : 💶 budget mensuel (ia-budget-lib.php) — modèle moins cher près du plafond, pause au plafond.
  $choisi = ami_ia_modele_selon_budget($modele);
  if ($choisi === null) { $GLOBALS['ami_claude_erreur'] = 'budget_mensuel'; error_log('ami claude budget_mensuel'); return null; }
  $modele = $choisi;
  $req = ['model' => $modele, 'max_tokens' => $max, 'system' => $systeme, 'messages' => [['role' => 'user', 'content' => $contenu]]];
  if ($outils) $req['tools'] = $outils;
  $corps = json_encode($req);
  if ($corps === false) { $GLOBALS['ami_claude_erreur'] = 'json_requete'; return null; }
  for ($essai = 0; $essai < 2; $essai++) {
    [$st, $r] = ami_http('POST', ami_base('anthropic_api', 'https://api.anthropic.com') . '/v1/messages',
      ['x-api-key: ' . $cle, 'anthropic-version: 2023-06-01', 'content-type: application/json'], $corps, $delai);
    if ($st === 200) break;
    $e = json_decode($r, true); $type = (string) ($e['error']['type'] ?? '');
    $msg = preg_replace('/[^\p{L}\p{N} .,:;()\/_\'-]/u', '', mb_substr((string) ($e['error']['message'] ?? ''), 0, 90));
    $GLOBALS['ami_claude_erreur'] = $st === 0 ? 'delai_ou_reseau' : trim("http $st $type $msg");
    error_log('ami claude ' . $GLOBALS['ami_claude_erreur'] . ' modele=' . $modele);
    if (!in_array($st, [0, 429, 500, 502, 503, 529], true) || $essai === 1) return null;
    sleep(2);
  }
  $d = json_decode($r, true);
  if (is_array($d['usage'] ?? null)) ami_ia_noter($modele, $d['usage']);
  $t = '';
  foreach (($d['content'] ?? []) as $b) if (($b['type'] ?? '') === 'text') $t .= $b['text'];
  if (($d['stop_reason'] ?? '') === 'max_tokens') { $GLOBALS['ami_claude_erreur'] = 'reponse_trop_longue'; error_log('ami claude max_tokens modele=' . $modele); }
  elseif ($t === '') $GLOBALS['ami_claude_erreur'] = 'reponse_vide';
  else $GLOBALS['ami_claude_erreur'] = 'reponse_illisible'; // utilisé seulement si l’appelant n’arrive pas à lire la réponse
  return $t;
}

require_once __DIR__ . '/paiement-lib.php';
require_once __DIR__ . '/credits-lib.php';
require_once __DIR__ . '/ia-budget-lib.php';
