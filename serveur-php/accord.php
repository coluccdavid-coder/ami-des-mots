<?php
// Ami des mots — v10.52 : ACCORD PARENTAL VÉRIFIÉ pour les fonctions qui envoient le travail de l'enfant à l'IA
// (aide aux devoirs, correction de copie, contrôle fabriqué à partir des leçons).
//
// Depuis l'appli (JSON) :
//   POST { action:"demander", appareil, email } → envoie au parent un e-mail avec un lien de confirmation et un lien de retrait.
//   POST { action:"etat", appareil }            → { statut: "aucun" | "attente" | "actif" | "retire" }
//   POST { action:"retirer", appareil }         → retire l'accord depuis l'appareil (toujours possible, sans condition).
// Depuis l'e-mail du parent :
//   GET  ?a=confirmer|retirer&c=…  → page avec un bouton (un simple affichage ne change rien : les logiciels qui
//                                   ouvrent les liens des e-mails pour les vérifier ne peuvent pas confirmer à la place du parent).
//   POST a=…&c=… (formulaire)      → confirme ou retire, puis l'affiche.
// Rien n'est gardé en clair : ni l'adresse e-mail, ni le jeton d'appareil, ni les liens (seulement leurs empreintes).
declare(strict_types=1);
require __DIR__ . '/lib.php';

const AMI_ACCORD_VALIDITE_JOURS = 7;   // un lien de confirmation sert pendant 7 jours
const AMI_ACCORD_PAR_JOUR = 5;          // au plus 5 demandes par jour pour une même adresse

function accord_page(string $titre, string $texte, string $formulaire = '', int $statut = 200): never {
  http_response_code($statut);
  header('Content-Type: text/html; charset=utf-8');
  header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'");
  header('Referrer-Policy: no-referrer');
  $e = fn(string $s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
  echo '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">'
    . '<title>' . $e($titre) . ' — Ami des mots</title><style>body{font-family:system-ui,sans-serif;max-width:36rem;margin:3rem auto;padding:0 1rem;line-height:1.5;color:#1d1b3a}'
    . 'button{font-size:1.1rem;padding:.7rem 1.4rem;border-radius:.6rem;border:0;background:#2b5ce6;color:#fff;cursor:pointer}.petit{color:#555;font-size:.9rem}</style></head><body>'
    . '<h1>' . $e($titre) . '</h1><p>' . $e($texte) . '</p>' . $formulaire . '<p class="petit">Ami des mots</p></body></html>';
  exit;
}
function accord_lien(string $a, string $c): string {
  $cfg = ami_config();
  $base = rtrim((string) ($cfg['adresse_serveur'] ?? ((($cfg['origines'] ?? [])[0] ?? '') . '/serveur')), '/');
  return $base . '/accord.php?a=' . $a . '&c=' . rawurlencode($c);
}

$methode = $_SERVER['REQUEST_METHOD'] ?? '';
$typeForm = stripos((string) ($_SERVER['CONTENT_TYPE'] ?? ''), 'application/x-www-form-urlencoded') === 0;

// ── Liens de l'e-mail du parent ──
if ($methode === 'GET' || ($methode === 'POST' && $typeForm)) {
  $src = $methode === 'GET' ? $_GET : $_POST;
  $a = in_array($src['a'] ?? '', ['confirmer', 'retirer'], true) ? $src['a'] : '';
  $c = (string) ($src['c'] ?? '');
  if ($a === '' || !preg_match('/^[A-Za-z0-9_-]{20,64}$/', $c)) accord_page('Lien incomplet', 'Ce lien n’est pas complet. Copiez-le en entier depuis l’e-mail reçu.', '', 400);
  ami_limiter('accord-lien', 20);
  $db = ami_db(); $h = hash('sha256', $c);
  $col = $a === 'confirmer' ? 'conf_h' : 'retrait_h';
  $s = $db->prepare("SELECT appareil, statut, demande FROM ami_accords_parent WHERE $col = ?"); $s->execute([$h]); $l = $s->fetch();
  if (!$l) accord_page('Lien inconnu', 'Ce lien n’est plus valable. Une nouvelle demande a peut-être été faite depuis l’appli : utilisez le dernier e-mail reçu.', '', 404);
  if ($methode === 'GET') {
    $form = '<form method="post" action="accord.php"><input type="hidden" name="a" value="' . $a . '"><input type="hidden" name="c" value="' . htmlspecialchars($c, ENT_QUOTES, 'UTF-8') . '">'
      . '<button type="submit">' . ($a === 'confirmer' ? 'Je suis le parent et j’autorise' : 'Retirer mon accord') . '</button></form>';
    accord_page($a === 'confirmer' ? 'Autoriser l’aide par l’IA' : 'Retirer l’accord',
      $a === 'confirmer'
        ? 'En autorisant, les devoirs, copies et leçons que votre enfant choisit d’envoyer depuis cet appareil partiront au serveur d’Ami des mots puis à l’IA (Anthropic) pour l’aider. Ils ne sont pas conservés. L’IA guide, elle ne fait pas le travail. Vous pourrez retirer cet accord à tout moment.'
        : 'Votre enfant ne pourra plus envoyer de devoirs, de copies ni de leçons à l’IA depuis cet appareil. La méthode pas à pas, sans rien envoyer, reste disponible.', $form);
  }
  if ($a === 'confirmer') {
    if ($l['statut'] === 'actif') accord_page('Accord déjà donné', 'C’est déjà fait : l’aide par l’IA est autorisée sur cet appareil.');
    if ($l['statut'] !== 'attente' || strtotime($l['demande'] . ' UTC') < time() - AMI_ACCORD_VALIDITE_JOURS * 86400)
      accord_page('Lien expiré', 'Ce lien a expiré. Refaites la demande depuis l’Espace parents de l’appli.', '', 410);
    $db->prepare("UPDATE ami_accords_parent SET statut = 'actif', confirme = ?, maj = ? WHERE appareil = ? AND statut = 'attente'")->execute([ami_maintenant(), ami_maintenant(), $l['appareil']]);
    accord_page('Merci, c’est autorisé', 'L’aide par l’IA est maintenant autorisée sur l’appareil de votre enfant. Gardez l’e-mail reçu : son second lien permet de retirer cet accord à tout moment.');
  }
  $db->prepare("UPDATE ami_accords_parent SET statut = 'retire', maj = ? WHERE appareil = ?")->execute([ami_maintenant(), $l['appareil']]);
  accord_page('Accord retiré', 'C’est fait : plus rien ne sera envoyé à l’IA depuis cet appareil sans un nouvel accord.');
}

// ── Depuis l'appli ──
ami_cors('POST');
if ($methode !== 'POST') ami_json(['erreur' => 'methode'], 405);
$d = ami_corps_json(2048);
$action = in_array($d['action'] ?? '', ['demander', 'etat', 'retirer'], true) ? $d['action'] : '';
$appareil = (string) ($d['appareil'] ?? '');
if ($action === '' || !preg_match(AMI_FORMAT_APPAREIL, $appareil)) ami_json(['erreur' => 'requete'], 400);
$db = ami_db(); $ap = hash('sha256', $appareil);
$statut = fn() => (string) (ami_val($db, 'SELECT statut FROM ami_accords_parent WHERE appareil = ?', [$ap]) ?: 'aucun');

if ($action === 'etat') { ami_limiter('accord-etat', 30); ami_json(['statut' => $statut()]); }
if ($action === 'retirer') {
  ami_limiter('accord-etat', 30);
  $db->prepare("UPDATE ami_accords_parent SET statut = 'retire', maj = ? WHERE appareil = ?")->execute([ami_maintenant(), $ap]);
  ami_json(['statut' => $statut()]);
}

// demander
ami_limiter('accord-demande', 3);
if (!ami_mail_pret()) ami_json(['erreur' => 'mail_non_configure'], 503);
$email = mb_strtolower(trim((string) ($d['email'] ?? '')));
if (mb_strlen($email) > 190 || !filter_var($email, FILTER_VALIDATE_EMAIL)) ami_json(['erreur' => 'email'], 400);
if ($statut() === 'actif') ami_json(['statut' => 'actif']);
$eh = hash('sha256', $email);
$depuis = gmdate('Y-m-d H:i:s', time() - 86400);
if ((int) ami_val($db, 'SELECT COUNT(*) FROM ami_accords_parent WHERE email_h = ? AND demande > ?', [$eh, $depuis]) >= AMI_ACCORD_PAR_JOUR) ami_json(['erreur' => 'trop_de_requetes'], 429);
$dern = ami_val($db, 'SELECT demande FROM ami_accords_parent WHERE appareil = ?', [$ap]);
if ($dern && strtotime($dern . ' UTC') > time() - 120) ami_json(['erreur' => 'patienter'], 429);   // un e-mail toutes les 2 minutes au plus

$conf = ami_b64u(random_bytes(24)); $retrait = ami_b64u(random_bytes(24)); $n = ami_maintenant();
$db->prepare('DELETE FROM ami_accords_parent WHERE appareil = ?')->execute([$ap]);
$db->prepare("INSERT INTO ami_accords_parent (appareil, statut, email_h, conf_h, retrait_h, demande, confirme, maj) VALUES (?, 'attente', ?, ?, ?, ?, NULL, ?)")
  ->execute([$ap, $eh, hash('sha256', $conf), hash('sha256', $retrait), $n, $n]);
$texte = "Bonjour,\n\n"
  . "Depuis l'appli « Ami des mots », votre enfant (ou vous-même) demande l'autorisation d'utiliser l'aide par l'IA :\n"
  . "aide aux devoirs, correction de copies et contrôles fabriqués à partir de ses leçons.\n\n"
  . "Si vous l'autorisez, ce que votre enfant choisit d'envoyer (énoncé, photo ou PDF d'un devoir, copie, leçon) part au serveur\n"
  . "d'Ami des mots puis à l'IA (Anthropic) pour l'aider. Rien n'est conservé. L'IA guide : elle ne fait pas le travail à sa place.\n\n"
  . "Pour autoriser (lien valable " . AMI_ACCORD_VALIDITE_JOURS . " jours) :\n" . accord_lien('confirmer', $conf) . "\n\n"
  . "Pour retirer l'accord, à tout moment (gardez cet e-mail) :\n" . accord_lien('retirer', $retrait) . "\n\n"
  . "Vous n'êtes pas à l'origine de cette demande ? Ignorez simplement cet e-mail : rien ne sera autorisé.\n"
  . "Votre adresse n'est pas conservée.\n\n— Ami des mots\n";
if (!ami_mail($email, 'Ami des mots : autoriser l’aide par l’IA pour votre enfant', $texte)) {
  $db->prepare('DELETE FROM ami_accords_parent WHERE appareil = ?')->execute([$ap]);
  ami_json(['erreur' => 'mail'], 502);
}
ami_json(['statut' => 'attente', 'envoye' => true]);
