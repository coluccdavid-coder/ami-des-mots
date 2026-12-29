<?php
// Ami des mots — coin admin du SERVEUR : valider les propositions de la veille (programmes et sujets officiels).
// Protégé par mot de passe (admin_mdp_hash dans la config). Rien n'arrive dans le jeu sans un clic ici.
// v5.85 : on y règle aussi l'offre (payant ou non, prix, lien de paiement, ce qui est réservé à Plus) ; le jeu l'applique, signée.
declare(strict_types=1);
require dirname(__DIR__) . '/lib.php';
require dirname(__DIR__) . '/veille-publier.php';   // v6.75 : publier() et les sortes de la veille
require dirname(__DIR__) . '/atelier-lib.php';      // v12.28 : 🧪 Atelier IA
// v12.0 : constantes déclarées avant le traitement des formulaires (sinon « Enregistrer et publier » plantait : constante encore inconnue).
const AMI_FORMULES = ['mensuel', 'annuel', 'famille', 'a_vie'];
const AMI_NOMS_PACKS = ['plumes_petit' => 'Petit pack', 'plumes_moyen' => 'Pack moyen', 'plumes_grand' => 'Grand pack'];
header('Content-Type: text/html; charset=utf-8');
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
header('X-Frame-Options: DENY'); header('Cache-Control: no-store'); header('X-Robots-Tag: noindex');
session_set_cookie_params(['httponly' => true, 'samesite' => 'Strict', 'secure' => !empty($_SERVER['HTTPS'])]);
session_name('ami_admin'); session_start();
$c = ami_config(); $hash = (string) ($c['admin_mdp_hash'] ?? '');
$e = fn($s) => htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8');
function page(string $corps): never { echo '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ami des mots — admin serveur</title><style>*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{font:16px system-ui;max-width:min(1680px,96vw);margin:auto;padding:16px;background:#120c38;color:#f4f1ff;overflow-wrap:break-word}@media (min-width:1280px){.colonnes{column-count:2;column-gap:18px}.colonnes>*{break-inside:avoid}.colonnes>section.large{column-span:all}}.colonnes>section:first-child{margin-top:0}.veille{display:flow-root}.veille>h1{margin-top:12px}section{background:#1f1757;border-radius:14px;padding:12px 16px;margin:12px 0;max-width:100%;overflow-x:auto}input,select,textarea{max-width:100%}td,th{overflow-wrap:break-word}td:first-child{white-space:nowrap}td input{min-width:9em}@media (max-width:640px){body{padding:8px;font-size:15px}section{padding:10px 12px}td,th{padding:3px 5px}h2{font-size:1.2em}}button,input{font:inherit;padding:8px 12px;border-radius:10px;border:0}button{background:#ffc93c;font-weight:800;cursor:pointer}.non{background:#e86a6a}td,th{text-align:left;padding:3px 8px;border-bottom:1px solid #3a3080}table{border-collapse:collapse;width:100%}a{color:#ffc93c}.petit{opacity:.8;font-size:.9em}</style>' . $corps . '</html>'; exit; }
// v12.0 : invisible tant qu'il n'est pas branché (pas d'empreinte) ou hors des adresses IP autorisées (admin_ips) : simple page 404.
$ips = array_values(array_filter((array) ($c['admin_ips'] ?? []), 'is_string'));
if ($hash === '' || ($ips && !in_array((string) ($_SERVER['REMOTE_ADDR'] ?? ''), $ips, true))) { http_response_code(404); header('Content-Type: text/plain; charset=utf-8'); echo 'Not Found'; exit; }

if (($_POST['action'] ?? '') === 'connexion') {
  ami_limiter('admin-connexion', 5);
  if (password_verify((string) ($_POST['mdp'] ?? ''), $hash)) { session_regenerate_id(true); $_SESSION['ok'] = true; $_SESSION['jeton'] = bin2hex(random_bytes(16)); }
  header('Location: ./'); exit;
}
if (empty($_SESSION['ok'])) page('<h1>🛠️ Coin admin du serveur</h1><form method="post"><input type="hidden" name="action" value="connexion"><p><label>Mot de passe <input type="password" name="mdp" autocomplete="current-password" required></label> <button>Entrer</button></p></form>');

$db = ami_db();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  if (!hash_equals($_SESSION['jeton'] ?? '', (string) ($_POST['jeton'] ?? ''))) { http_response_code(403); page('<p>Jeton invalide.</p>'); }
  $id = (int) ($_POST['id'] ?? 0); $a = $_POST['action'] ?? '';
  if ($a === 'sortir') { session_destroy(); header('Location: ./'); exit; }
  if ($a === 'offre') { enregistrer_offre($db, $_POST); header('Location: ./?ok=offre'); exit; }
  // v12.28 : 🧪 Atelier IA — une demande de chapitre, ou le traitement immédiat de la plus ancienne en attente.
  if ($a === 'atelier') { try { $msgAtelier = atelier_demander($db, $_POST, $_FILES['docs'] ?? null); } catch (Throwable $x) { $msgAtelier = '⚠️ Table ami_atelier absente : relance schema.sql.'; } }
  if ($a === 'atelier-lancer') { set_time_limit(1800); ignore_user_abort(true); try { $msgAtelier = implode(' · ', atelier_traiter($db, 1)); } catch (Throwable $x) { $msgAtelier = '⚠️ Table ami_atelier absente : relance schema.sql.'; } }
  // v6.0 : offrir l'accès Plus à quelqu'un (durée ou à vie), ou le retirer.
  if ($a === 'offrir') { $co = strtoupper(trim((string) ($_POST['code'] ?? ''))); $duree = (string) ($_POST['duree'] ?? '1'); $note = mb_substr(trim(preg_replace('/[<>]/', '', (string) ($_POST['note'] ?? ''))), 0, 40);
    if (!preg_match(AMI_FORMAT_CODE, $co)) $msgOffert = '⚠️ Code invalide (format AMI-XXXX-XXXX-XXXX : le joueur le trouve dans Réglages).';
    else { $vie = $duree === 'vie'; $mois = max(1, min(36, (int) $duree));
      $fin = $vie ? AMI_FIN_A_VIE : gmdate('Y-m-d H:i:s', strtotime('+' . $mois . ' months'));
      $r = ami_inscrire_droit($db, $co, 'offert:' . $note, 'offert:' . bin2hex(random_bytes(6)), $vie ? 'a_vie' : 'cadeau', $fin);
      $msgOffert = $r === 'ok' ? '✅ Plus offert à ' . $co . ($vie ? ' à vie' : ' pour ' . $mois . ' mois') . '. Le jeu l’ouvre à sa prochaine ouverture.' : ($r === 'deja_a_vie' ? 'ℹ️ Ce code a déjà Plus à vie.' : 'ℹ️ Ce code a déjà un abonnement payé en cours : rien n’a été changé.'); } }
  if ($a === 'retirer') { $co = strtoupper(trim((string) ($_POST['code'] ?? '')));
    if (preg_match(AMI_FORMAT_CODE, $co)) { $db->prepare("UPDATE ami_abonnements SET statut = 'retire', maj = ? WHERE code = ? AND client LIKE 'offert:%'")->execute([ami_maintenant(), $co]); $msgOffert = '🗑️ Accès offert retiré à ' . $co . '.'; } }
  if ($a === 'geste') { $cg = strtoupper(trim((string) ($_POST['code'] ?? ''))); $ng = max(1, min(5000, (int) ($_POST['plumes'] ?? 0)));
    $msgPlumes = preg_match(AMI_FORMAT_CODE, $cg) && ami_credits_ajouter($db, $cg, $ng, 'geste:' . bin2hex(random_bytes(8)), 'geste ' . mb_substr((string) ($_POST['raison'] ?? ''), 0, 40)) ? '✅ ' . $ng . ' plumes ajoutées à ' . $cg . '.' : '⚠️ Code invalide.'; }
  // v15.41 : 💶 plafond mensuel de l'IA.
  if ($a === 'ia_budget') { $msgBudget = ami_ia_regler_plafond($db, str_replace(',', '.', (string) ($_POST['plafond'] ?? ''))) ? '✅ Plafond enregistré.' : '⚠️ Montant invalide.'; }
  if ($a === 'cadeaux') { $nouveauxCadeaux = ami_cadeaux_actifs() ? creer_cadeaux($db, $_POST) : []; }
  $s = $db->prepare("SELECT * FROM ami_veille WHERE id = ? AND statut = 'a_valider'"); $s->execute([$id]); $v = $s->fetch();
  if ($v && $a === 'rejeter') $db->prepare("UPDATE ami_veille SET statut = 'rejete', decide = ? WHERE id = ?")->execute([ami_maintenant(), $id]);
  if ($v && $a === 'publier') { publier($db, json_decode($v['proposition'], true)); $db->prepare("UPDATE ami_veille SET statut = 'publie', decide = ? WHERE id = ?")->execute([ami_maintenant(), $id]); }
  if (!in_array($a, ['cadeaux', 'geste', 'offrir', 'retirer', 'ia_budget'], true)) { header('Location: ./'); exit; }
}
// ── L'offre : seules les valeurs du catalogue (catalogue.json, fabriqué depuis le jeu) sont acceptées. ──
function catalogue(): array { $c = json_decode((string) @file_get_contents(__DIR__ . '/catalogue.json'), true); return is_array($c) ? $c : ['themes' => [], 'jeux' => [], 'coins' => []]; }
function offre_actuelle(PDO $db): array { $t = ami_val($db, "SELECT contenu FROM ami_publications WHERE cle = 'offre'"); $o = $t ? json_decode($t, true) : null; return is_array($o) ? $o : []; }
function enregistrer_offre(PDO $db, array $p): void {
  $cat = catalogue(); $ids = fn($l) => array_map(fn($x) => $x[0], $l);
  $coins = []; foreach ($cat['coins'] as $g) foreach ($g[1] as $c) $coins[] = $c[0];
  $garder = fn($cle, array $connus) => array_values(array_intersect($connus, array_map('strval', (array) ($p[$cle] ?? []))));
  $lien = function ($v) { $v = trim((string) $v); return preg_match('~^https://(buy|billing)\.stripe\.com/[A-Za-z0-9_/?=&.-]{1,200}$~', $v) ? $v : ''; };
  $o = [
    'MODE_PAYANT' => !empty($p['MODE_PAYANT']),
    // v12.78 : familles (profil obligatoire, mot de passe parent, mots de passe des profils).
    'PROFIL_OBLIGATOIRE' => !empty($p['PROFIL_OBLIGATOIRE']),
    'MOTS_DE_PASSE' => !empty($p['MOTS_DE_PASSE']),
    'MOTS_DE_PASSE_PROFILS' => !empty($p['MOTS_DE_PASSE_PROFILS']),
    'PRIX' => mb_substr(trim((string) ($p['PRIX'] ?? '5,99 €')), 0, 20),
    'LIEN_PAIEMENT' => $lien($p['LIEN_PAIEMENT'] ?? ''),
    'LIEN_GESTION' => $lien($p['LIEN_GESTION'] ?? ''),
    'JOUEURS_GRATUITS' => max(1, min(6, (int) ($p['JOUEURS_GRATUITS'] ?? 6))),
    'THEMES_GRATUITS' => $garder('THEMES_GRATUITS', $ids($cat['themes'])),
    'JEUX_GRATUITS' => $garder('JEUX_GRATUITS', $ids($cat['jeux'])),
    'COINS_PLUS' => $garder('COINS_PLUS', $coins),
    // v12.0 : moyens de paiement proposés (Stripe, PayPal, Mollie). Un moyen sans ses clés dans config-ami.php reste caché.
    'MOYENS' => $garder('MOYENS', ['stripe', 'paypal', 'mollie']),
    // v5.94 : formules (site : lien Stripe ; appli des stores : achat Google / Apple). Prix et essai sont affichés tels quels.
    'FORMULES' => array_values(array_filter(array_map(function ($id) use ($p, $lien) {
      if (empty($p['F_' . $id . '_on'])) return null;
      return ['id' => $id, 'prix' => mb_substr(trim((string) ($p['F_' . $id . '_prix'] ?? '')), 0, 20), 'lien' => $lien($p['F_' . $id . '_lien'] ?? ''),
        'essai' => mb_substr(trim((string) ($p['F_' . $id . '_essai'] ?? '')), 0, 40), 'magasin' => !empty($p['F_' . $id . '_magasin'])];
    }, AMI_FORMULES))),
    // v5.99 : plumes magiques (crédits d'IA). Seuls des nombres, des prix affichés et des liens/prix Stripe vérifiés.
    'CREDITS' => [
      'actif' => !empty($p['C_actif']),
      'quota_plus' => max(0, min(100000, (int) ($p['C_quota_plus'] ?? 0))),
      'packs' => array_values(array_filter(array_map(function ($id) use ($p, $lien) {
        $n = max(0, min(1000000, (int) ($p['P_' . $id . '_plumes'] ?? 0)));
        if (empty($p['P_' . $id . '_on']) || $n <= 0) return null;
        $prixStripe = trim((string) ($p['P_' . $id . '_stripe_prix'] ?? ''));
        return ['id' => $id, 'plumes' => $n, 'prix' => mb_substr(trim((string) ($p['P_' . $id . '_prix'] ?? '')), 0, 20), 'lien' => $lien($p['P_' . $id . '_lien'] ?? ''),
          'stripe_prix' => preg_match('/^price_[A-Za-z0-9]{6,60}$/', $prixStripe) ? $prixStripe : '', 'magasin' => !empty($p['P_' . $id . '_magasin'])];
      }, AMI_PACKS))),
    ],
  ];
  $mysql = $db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql';
  $db->prepare('INSERT INTO ami_publications (cle, contenu, maj) VALUES (?, ?, ?) ' . ($mysql ? 'ON DUPLICATE KEY UPDATE contenu = VALUES(contenu), maj = VALUES(maj)' : 'ON CONFLICT(cle) DO UPDATE SET contenu = excluded.contenu, maj = excluded.maj'))
    ->execute(['offre', json_encode($o, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), ami_maintenant()]);
}
// v12.0 : moyens de paiement. Stripe = abonnements (liens ci-dessus) ; PayPal et Mollie = pass prépayés 1 mois, 12 mois ou à vie.
function formulaire_moyens(array $o, callable $case): string {
  $m = is_array($o['MOYENS'] ?? null) ? $o['MOYENS'] : ['stripe']; $c = ami_config();
  $pret = ['stripe' => ($c['stripe_secret'] ?? '') !== '', 'paypal' => ($c['paypal_client_id'] ?? '') !== '' && ($c['paypal_secret'] ?? '') !== '', 'mollie' => (bool) preg_match('/^(test|live)_/', (string) ($c['mollie_cle'] ?? ''))];
  $noms = ['stripe' => '💳 Stripe (carte, abonnements)', 'paypal' => '🅿️ PayPal (pass 1 mois, 12 mois, à vie)', 'mollie' => '🇪🇺 Mollie (carte, virement SEPA, Apple Pay, Bancontact… — pass)'];
  $h = '<h3>💶 Moyens de paiement proposés (cochés = proposés)</h3><p>';
  foreach ($noms as $id => $n) $h .= $case('MOYENS', $id, in_array($id, $m, true), $n . ($pret[$id] ? '' : ' — clés absentes de config-ami.php, reste caché'));
  return $h . '</p><p class="petit">Prix des pass PayPal et Mollie : <code>paiement_prix_centimes</code> dans config-ami.php (jamais envoyés par le téléphone).</p>';
}
function section_paiements(PDO $db, callable $e): string {
  try { $l = $db->query("SELECT * FROM ami_paiements WHERE statut IN ('a_rembourser', 'montant_faux') ORDER BY maj DESC LIMIT 50")->fetchAll(); } catch (Throwable $x) { return ''; }
  if (!$l) return '';
  $h = '<section><h2>⚠️ Paiements à regarder</h2><p class="petit">Payés mais refusés (abonnement déjà en cours) ou montant différent : à rembourser chez le prestataire.</p><table><tr><th>Date</th><th>Moyen</th><th>Code</th><th>Formule</th><th>Montant</th><th>Statut</th></tr>';
  foreach ($l as $p) $h .= '<tr><td>' . $e($p['maj']) . '</td><td>' . $e($p['moyen']) . '</td><td>' . $e($p['code']) . '</td><td>' . $e($p['formule']) . '</td><td>' . $e(number_format($p['centimes'] / 100, 2, ',', ' ')) . ' €</td><td>' . $e($p['statut']) . '</td></tr>';
  return $h . '</table></section>';
}
function formulaire_plumes(array $o, callable $e): string {
  $c = (array) ($o['CREDITS'] ?? []); $pk = []; foreach ((array) ($c['packs'] ?? []) as $x) if (is_array($x) && isset($x['id'])) $pk[$x['id']] = $x;
  $h = '<h3>🪶 Plumes magiques (crédits d’IA)</h3><p class="petit">Allumées : chaque vanne écrite par l’IA coûte 1 plume (le tri d’une vanne du Clash libre aussi). '
    . 'Les abonnés Plus ont un quota par mois inclus ; au-delà, ou sans Plus, on achète des packs. Sans plumes, le jeu garde les vannes de Plumo : rien n’est bloqué. '
    . 'Éteintes : l’IA reste gratuite pour tous, avec ses plafonds par jour.<br><strong>Stripe</strong> : créez un produit et un Payment Link par pack, et recopiez ici l’identifiant du prix (<code>price_…</code>, fiche du produit) : c’est lui qui dit au serveur quel pack a été payé. '
    . '<strong>Stores</strong> : produits « consommables » <code>plumes_petit</code>, <code>plumes_moyen</code>, <code>plumes_grand</code>.</p>'
    . '<p><label style="font-size:1.1em"><input type="checkbox" name="C_actif" value="1"' . (!empty($c['actif']) ? ' checked' : '') . '> <strong>Allumer les plumes</strong></label> '
    . '<label>Quota inclus dans Plus (plumes par mois) <input type="number" name="C_quota_plus" min="0" max="100000" value="' . (int) ($c['quota_plus'] ?? 300) . '"></label></p>'
    . '<table><tr><th>Pack</th><th>Plumes</th><th>Prix affiché</th><th>Lien Stripe</th><th>Prix Stripe (price_…)</th><th>Stores</th></tr>';
  $defaut = ['plumes_petit' => 200, 'plumes_moyen' => 600, 'plumes_grand' => 1500];
  foreach (AMI_PACKS as $id) { $x = $pk[$id] ?? []; $n = fn($k) => 'P_' . $id . '_' . $k;
    $h .= '<tr><td><label><input type="checkbox" name="' . $n('on') . '" value="1"' . ($x ? ' checked' : '') . '> ' . $e(AMI_NOMS_PACKS[$id]) . '</label></td>'
      . '<td><input type="number" name="' . $n('plumes') . '" min="1" style="width:6em" value="' . (int) ($x['plumes'] ?? $defaut[$id]) . '"></td>'
      . '<td><input name="' . $n('prix') . '" size="8" maxlength="20" value="' . $e($x['prix'] ?? '') . '"></td>'
      . '<td><input name="' . $n('lien') . '" size="28" placeholder="https://buy.stripe.com/…" value="' . $e($x['lien'] ?? '') . '"></td>'
      . '<td><input name="' . $n('stripe_prix') . '" size="22" placeholder="price_…" value="' . $e($x['stripe_prix'] ?? '') . '"></td>'
      . '<td><input type="checkbox" name="' . $n('magasin') . '" value="1"' . (!empty($x['magasin']) ? ' checked' : '') . '></td></tr>'; }
  return $h . '</table>';
}
// v6.0 : accès offerts (gratuits) + parrainage + entonnoir de Plus (30 jours, anonyme).
function section_offerts(PDO $db, string $jeton, callable $e, string $msg): string {
  try { $l = $db->query("SELECT code, client, statut, fin, maj FROM ami_abonnements WHERE client LIKE 'offert:%' ORDER BY maj DESC LIMIT 50")->fetchAll(); } catch (Throwable $x) { $l = []; }
  $h = '<section><h2>🎁 Offrir l’accès Plus</h2>' . ($msg ? '<p>' . $e($msg) . '</p>' : '') . '<p class="petit">La personne vous donne son code (Réglages du jeu → « Code d’abonnement », format AMI-XXXX-XXXX-XXXX). Rien à payer pour elle.</p>'
    . '<form method="post"><input type="hidden" name="jeton" value="' . $jeton . '"><input type="hidden" name="action" value="offrir">'
    . '<label>Code <input name="code" size="20" placeholder="AMI-XXXX-XXXX-XXXX" required></label> <label>Durée <select name="duree"><option value="1">1 mois</option><option value="3">3 mois</option><option value="6">6 mois</option><option value="12">1 an</option><option value="vie">À vie</option></select></label> '
    . '<label>Pour qui (note) <input name="note" maxlength="40" placeholder="ex. famille de Léa, testeur"></label> <button>🎁 Offrir</button></form>';
  if ($l) { $h .= '<table><tr><th>Code</th><th>Note</th><th>Jusqu’au</th><th>État</th><th></th></tr>';
    foreach ($l as $r) $h .= '<tr><td><code>' . $e($r['code']) . '</code></td><td>' . $e(substr((string) $r['client'], 7)) . '</td><td>' . ($r['statut'] === 'a_vie' ? 'à vie' : $e(substr((string) $r['fin'], 0, 10))) . '</td><td>' . $e($r['statut']) . '</td><td>'
      . ($r['statut'] !== 'retire' ? '<form method="post" style="display:inline"><input type="hidden" name="jeton" value="' . $jeton . '"><input type="hidden" name="code" value="' . $e($r['code']) . '"><button class="non" name="action" value="retirer">Retirer</button></form>' : '') . '</td></tr>';
    $h .= '</table>'; }
  return $h . '</section>';
}
function section_entonnoir(PDO $db, callable $e): string {
  try { $depuis = gmdate('Y-m-d', time() - 29 * 86400);
    $v = []; foreach ($db->query("SELECT evenement, SUM(n) n FROM ami_visites WHERE jour >= '$depuis' GROUP BY evenement")->fetchAll() as $r) $v[$r['evenement']] = (int) $r['n'];
    $ab = (int) ami_val($db, "SELECT COUNT(*) FROM ami_abonnements WHERE maj >= ? AND client NOT LIKE 'offert:%' AND client NOT LIKE 'cadeau%' AND statut IN ('active', 'trialing', 'a_vie', 'magasin')", [$depuis . ' 00:00:00']);
    $par = (int) ami_val($db, "SELECT COUNT(*) FROM ami_parrainages WHERE statut = 'recompense'"); $att = (int) ami_val($db, "SELECT COUNT(*) FROM ami_parrainages WHERE statut = 'attente'");
  } catch (Throwable $x) { return '<section><h2>🧲 Entonnoir</h2><p>Relancez <code>schema.sql</code>.</p></section>'; }
  $pct = fn($a, $b) => $b ? ' (' . round(100 * $a / $b) . ' %)' : '';
  $o = $v['ouverture'] ?? 0; $pv = $v['plus_vu'] ?? 0; $pc = $v['plus_clic'] ?? 0;
  return '<section><h2>🧲 Entonnoir de Plus (30 jours)</h2><p class="petit">Compteurs anonymes (un appareil compte une fois par jour au plus pour chaque étape).</p><table>'
    . '<tr><td>👀 Ouvertures du jeu</td><td><strong>' . $o . '</strong></td></tr><tr><td>✨ Écran Plus vu</td><td><strong>' . $pv . '</strong>' . $pct($pv, $o) . '</td></tr>'
    . '<tr><td>👆 Clic sur une formule</td><td><strong>' . $pc . '</strong>' . $pct($pc, $pv) . '</td></tr><tr><td>💳 Abonnements payés ou essais démarrés</td><td><strong>' . $ab . '</strong>' . $pct($ab, $pc) . '</td></tr>'
    . '<tr><td>🤝 Parrainages récompensés / en attente</td><td><strong>' . $par . '</strong> / ' . $att . '</td></tr></table>'
    . '<p class="petit">Essai gratuit : réglez-le dans Stripe (Payment Link → essai) et dans les stores ; écrivez le texte affiché dans la colonne « Essai » des formules.</p></section>';
}
// Suivi des plumes + geste commercial (ajouter des plumes à un code, par ex. après une réclamation).
function section_plumes(PDO $db, string $jeton, callable $e, string $msg): string {
  try {
    $mois = gmdate('Y-m') . '%';
    $vendues = (int) ami_val($db, "SELECT COALESCE(SUM(plumes), 0) FROM ami_credits_mouvements WHERE cree LIKE ? AND motif LIKE 'achat%'", [$mois]);
    $achats = (int) ami_val($db, "SELECT COUNT(*) FROM ami_credits_mouvements WHERE cree LIKE ? AND motif LIKE 'achat%'", [$mois]);
    $quota = (int) ami_val($db, 'SELECT COALESCE(SUM(quota_utilise), 0) FROM ami_credits WHERE mois = ?', [gmdate('Y-m')]);
    $reste = (int) ami_val($db, 'SELECT COALESCE(SUM(solde), 0) FROM ami_credits');
  } catch (Throwable $x) { return '<section><h2>🪶 Plumes</h2><p>Tables absentes : relancez <code>schema.sql</code>.</p></section>'; }
  return '<section><h2>🪶 Plumes ce mois-ci</h2>' . ($msg ? '<p>' . $e($msg) . '</p>' : '')
    . '<p><strong>' . $achats . '</strong> achats · <strong>' . $vendues . '</strong> plumes vendues · <strong>' . $quota . '</strong> plumes du quota Plus utilisées · <strong>' . $reste . '</strong> plumes en attente dans les soldes</p>'
    . '<p class="petit">Coût réel de l’IA : voir la console Anthropic (fixez-y une limite de dépense par mois).</p>'
    . '<form method="post"><input type="hidden" name="jeton" value="' . $jeton . '"><input type="hidden" name="action" value="geste">'
    . '🎁 Offrir des plumes : <label>Code du joueur <input name="code" size="18" placeholder="AMI-XXXX-XXXX-XXXX" required></label> <label>Plumes <input type="number" name="plumes" min="1" max="5000" value="50" style="width:6em"></label> '
    . '<label>Raison <input name="raison" maxlength="40" placeholder="geste commercial"></label> <button>Ajouter</button></form></section>';
}
const AMI_NOMS_FORMULES = ['mensuel' => 'Mensuel', 'annuel' => 'Annuel', 'famille' => 'Famille', 'a_vie' => 'À vie (paiement unique)'];
function formulaire_formules(array $o, callable $e): string {
  $f = []; foreach ((array) ($o['FORMULES'] ?? []) as $x) if (is_array($x) && isset($x['id'])) $f[$x['id']] = $x;
  $h = '<h3>💳 Formules</h3><p class="petit">Cochez les formules proposées. <strong>Lien Stripe</strong> : pour le site (créez un « Payment Link » par formule ; '
    . 'pour « À vie », un paiement unique ; activez les codes promo dans Stripe si vous en voulez). <strong>Stores</strong> : propose aussi la formule dans l’appli Google Play / App Store '
    . '(produits <code>plus_mensuel</code>, <code>plus_annuel</code>, <code>plus_famille</code>, <code>plus_a_vie</code> à créer dans les consoles). L’essai gratuit se règle dans Stripe et les stores ; écrivez ici le texte affiché (ex. « 7 jours gratuits »).</p>'
    . '<table><tr><th>Formule</th><th>Prix affiché</th><th>Lien Stripe</th><th>Essai</th><th>Stores</th></tr>';
  foreach (AMI_FORMULES as $id) { $x = $f[$id] ?? []; $n = fn($k) => 'F_' . $id . '_' . $k;
    $h .= '<tr><td><label><input type="checkbox" name="' . $n('on') . '" value="1"' . ($x ? ' checked' : '') . '> ' . $e(AMI_NOMS_FORMULES[$id]) . '</label></td>'
      . '<td><input name="' . $n('prix') . '" size="10" maxlength="20" value="' . $e($x['prix'] ?? '') . '"></td>'
      . '<td><input name="' . $n('lien') . '" size="34" placeholder="https://buy.stripe.com/…" value="' . $e($x['lien'] ?? '') . '"></td>'
      . '<td><input name="' . $n('essai') . '" size="16" maxlength="40" value="' . $e($x['essai'] ?? '') . '"></td>'
      . '<td><input type="checkbox" name="' . $n('magasin') . '" value="1"' . (!empty($x['magasin']) ? ' checked' : '') . '></td></tr>'; }
  return $h . '</table>';
}
// ── v15.73 : période au choix de 1 à 30 jours pour « Fréquentation » (?jf=) et « Sections les plus utilisées » (?js=).
// Chaque choix est indépendant et garde l’autre dans l’adresse ; toute valeur hors de 1 à 30 revient à 30. ──
function jours_choisis(string $cle): int { $n = filter_var($_GET[$cle] ?? 30, FILTER_VALIDATE_INT); return ($n === false || $n < 1 || $n > 30) ? 30 : (int) $n; }
function choix_jours(string $cle, int $n, string $ancre): string {
  $garde = ''; foreach (['jf', 'js'] as $k) if ($k !== $cle && isset($_GET[$k])) $garde .= '<input type="hidden" name="' . $k . '" value="' . jours_choisis($k) . '">';
  $o = ''; for ($i = 1; $i <= 30; $i++) $o .= '<option value="' . $i . '"' . ($i === $n ? ' selected' : '') . '>' . $i . ' jour' . ($i > 1 ? 's' : '') . '</option>';
  return '<form method="get" action="#' . $ancre . '" class="choix-jours" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0 10px">' . $garde
    . '<label for="' . $cle . '">Période :</label><select id="' . $cle . '" name="' . $cle . '">' . $o . '</select><button type="submit">Afficher</button>'
    . ' <span class="petit">Raccourcis :</span> ' . implode(' ', array_map(fn($k) => '<button type="submit" name="' . $cle . '" value="' . $k . '">' . $k . ' j</button>', [1, 7, 14, 30])) . '</form>';
}
// ── v5.95 : fréquentation anonyme des 30 derniers jours (aucune donnée personnelle). ──
function section_frequentation(PDO $db, callable $e): string {
  $nj = jours_choisis('jf'); $pj = $nj . ' jour' . ($nj > 1 ? 's' : '');
  try { $l = $db->query("SELECT jour, evenement, plateforme, n FROM ami_visites WHERE jour >= '" . gmdate('Y-m-d', time() - ($nj - 1) * 86400) . "' ORDER BY jour DESC")->fetchAll(); }
  catch (Throwable $x) { return '<section><h2>📈 Fréquentation</h2><p>Table <code>ami_visites</code> absente : relancez <code>schema.sql</code>.</p></section>'; }
  $j = []; $tot = ['ouverture' => 0, 'partie' => 0]; $pf = ['web' => 0, 'android' => 0, 'ios' => 0];
  foreach ($l as $r) { $j[$r['jour']][$r['evenement']] = ($j[$r['jour']][$r['evenement']] ?? 0) + (int) $r['n']; $tot[$r['evenement']] = ($tot[$r['evenement']] ?? 0) + (int) $r['n']; if ($r['evenement'] === 'ouverture') $pf[$r['plateforme']] = ($pf[$r['plateforme']] ?? 0) + (int) $r['n']; }
  $h = '<section id="frequentation"><h2>📈 Fréquentation (' . $pj . ')</h2>' . choix_jours('jf', $nj, 'frequentation') . '<p class="petit">Compteurs anonymes : un appareil compte une « ouverture » par jour au plus. Aucun cookie, aucun identifiant, aucune adresse IP gardée.</p>'
    . '<p><strong>' . $tot['ouverture'] . '</strong> ouvertures · <strong>' . $tot['partie'] . '</strong> parties · web ' . $pf['web'] . ' · Android ' . $pf['android'] . ' · iOS ' . $pf['ios'] . '</p>';
  if (!$j) return $h . '<p>Pas encore de visite.</p></section>';
  $max = max(1, max(array_map(fn($x) => $x['ouverture'] ?? 0, $j)));
  $h .= '<table><tr><th>Jour</th><th>Ouvertures</th><th>Parties</th><th style="width:30%"></th></tr>';
  foreach ($j as $d => $x) { $o = $x['ouverture'] ?? 0; $h .= '<tr><td>' . $e($d) . '</td><td>' . $o . '</td><td>' . ($x['partie'] ?? 0) . '</td><td><span style="display:inline-block;height:10px;background:#5b8def;width:' . round(100 * $o / $max) . '%;max-width:320px" aria-hidden="true"></span></td></tr>'; }
  return $h . '</table></section>';
}

// ── v13.61 : 👪 parents. L’appli n’a pas de comptes : les profils et le mot de passe parent restent sur l’appareil.
// Le seul « compte parent » connu du serveur est l’accord parental pour l’IA, confirmé par e-mail (adresse gardée seulement
// sous forme d’empreinte). On compte les adresses distinctes et les appareils, par statut, et les abonnements Plus en cours. ──
function section_parents(PDO $db, callable $e): string {
  $h = '<section><h2>👪 Parents</h2><p class="petit">L’appli n’a pas de comptes : profils et mot de passe parent restent sur l’appareil. Le serveur ne connaît que les accords parentaux pour l’IA (confirmés par e-mail, adresse gardée seulement sous forme d’empreinte) et les abonnements Plus.</p>';
  try {
    $r = $db->query("SELECT statut, COUNT(*) AS app, COUNT(DISTINCT email_h) AS par FROM ami_accords_parent GROUP BY statut")->fetchAll();
    $t = ['actif' => [0, 0], 'attente' => [0, 0], 'retire' => [0, 0]];
    foreach ($r as $x) $t[$x['statut']] = [(int) $x['par'], (int) $x['app']];
    $tous = (int) $db->query("SELECT COUNT(DISTINCT email_h) FROM ami_accords_parent")->fetchColumn();
    $nouv = (int) $db->query("SELECT COUNT(DISTINCT email_h) FROM ami_accords_parent WHERE statut = 'actif' AND confirme >= '" . gmdate('Y-m-d H:i:s', time() - 30 * 86400) . "'")->fetchColumn();
    $h .= '<p><strong>' . $t['actif'][0] . '</strong> parent(s) avec un accord actif (' . $t['actif'][1] . ' appareil(s)) · ' . $nouv . ' nouveau(x) sur 30 jours</p>'
      . '<table><tr><th>Accord parental</th><th>Parents (adresses distinctes)</th><th>Appareils</th></tr>'
      . '<tr><td>✅ actif</td><td>' . $t['actif'][0] . '</td><td>' . $t['actif'][1] . '</td></tr>'
      . '<tr><td>⏳ en attente de confirmation</td><td>' . $t['attente'][0] . '</td><td>' . $t['attente'][1] . '</td></tr>'
      . '<tr><td>↩️ retiré</td><td>' . $t['retire'][0] . '</td><td>' . $t['retire'][1] . '</td></tr>'
      . '<tr><td><strong>total</strong></td><td><strong>' . $tous . '</strong></td><td>' . array_sum(array_column($t, 1)) . '</td></tr></table>';
  } catch (Throwable $x) { $h .= '<p>Table <code>ami_accords_parent</code> absente : relancez <code>schema.sql</code>.</p>'; }
  try {
    $in = implode(',', array_fill(0, count(AMI_ACTIFS), '?')); $q = $db->prepare("SELECT COUNT(*) FROM ami_abonnements WHERE statut IN ($in) AND (fin IS NULL OR fin > ?)"); $q->execute(array_merge(AMI_ACTIFS, [gmdate('Y-m-d H:i:s')])); $plus = (int) $q->fetchColumn();
    $h .= '<p>⭐ Abonnements Plus en cours : <strong>' . $plus . '</strong></p>';
  } catch (Throwable $x) {}
  return $h . '</section>';
}

// ── v15.63 : 💼 métiers étudiés — quels métiers et études supérieures sont utilisés, sur 7, 30 et 90 jours, avec des noms lisibles.
// Source : les compteurs anonymes des sections (niveau « Metiers », envoyé par jeu.js quand une série est lancée dans un métier)
// et des pages 3D propres à un métier. Un appareil compte au plus une fois par jour et par métier. ──
const NOMS_METIERS = ['medecine' => '🩺 Médecine (PASS, LAS)', 'medecine-clinique' => '🏥 Médecine clinique et internat', 'infirmier' => '💉 Infirmier (IFSI)', 'psychologie' => '🧠 Psychologue',
  'sophrologue' => '🧘 Sophrologue', 'police-scientifique' => '🔬 Technicien de police scientifique', 'droit' => '⚖️ Droit', 'juriste' => '📜 Juriste', 'astro' => '🔭 Astrophysique',
  'astrophysicien' => '🌌 Astrophysicien', 'mathematicien' => '🧮 Mathématicien', 'geneticien' => '🧬 Généticien', 'geophysicien' => '🌋 Géophysicien', 'geologue' => '🪨 Géologue et climatologue',
  'scientifique' => '⚗️ Chercheur scientifique', 'nasa' => '🚀 Objectif NASA', 'ingenieur' => '⚙️ Ingénieur', 'informatique' => '💻 Informatique et cybersécurité',
  'prototypiste-aero' => '🛩️ Prototypiste en aéronautique', 'aerospatial' => '✈️ Aéronautique et spatial', 'batiment' => '🔧 Métiers du bâtiment', 'architecte' => '🏛️ Architecte',
  'enseignant' => '🍎 Enseignant', 'banque' => '🏦 Banque, finance et assurance', 'rh' => '👥 Ressources humaines', 'bachelor-commerce' => '📈 Bachelor commerce', 'grandes-ecoles' => '🎓 Grandes écoles', 'master' => '🎓 Niveau master'];
const PAGES3D_METIERS = ['scenepts' => 'police-scientifique', 'batiment' => 'batiment', 'atelier' => 'prototypiste-aero', 'atlas' => 'medecine'];
function section_metiers(PDO $db, callable $e): string {
  $t = '<section><h2>💼 Métiers étudiés</h2>';
  try { $l = $db->query("SELECT jour, niveau, matiere, SUM(n) n FROM ami_sections WHERE jour >= '" . gmdate('Y-m-d', time() - 89 * 86400) . "' AND niveau IN ('Metiers', '3D') GROUP BY jour, niveau, matiere")->fetchAll(); }
  catch (Throwable $x) { return $t . '<p>Table <code>ami_sections</code> absente : relancez <code>schema.sql</code>.</p></section>'; }
  $t .= '<p class="petit">Compteurs anonymes : un appareil compte au plus une fois par jour pour chaque métier où il lance une série (et pour la page 3D du métier). Aucun identifiant, aucun nom.</p>';
  $j7 = gmdate('Y-m-d', time() - 6 * 86400); $j30 = gmdate('Y-m-d', time() - 29 * 86400); $j14 = gmdate('Y-m-d', time() - 13 * 86400);
  $m = []; $tri = [];
  foreach ($l as $r) {
    $id = $r['niveau'] === '3D' ? (PAGES3D_METIERS[$r['matiere']] ?? null) : $r['matiere']; if ($id === null) continue;
    $c = $r['niveau'] === '3D' ? 'p3d' : 'series'; $n = (int) $r['n'];
    $m[$id] = $m[$id] ?? ['j7' => 0, 'j30' => 0, 'j90' => 0, 'prec7' => 0, 'p3d' => 0];
    $m[$id]['j90'] += $n; if ($r['jour'] >= $j30) $m[$id]['j30'] += $n; if ($r['jour'] >= $j7) $m[$id]['j7'] += $n; elseif ($r['jour'] >= $j14) $m[$id]['prec7'] += $n;
    if ($c === 'p3d' && $r['jour'] >= $j30) $m[$id]['p3d'] += $n;
  }
  if (!$m) return $t . '<p>Pas encore de données : elles apparaîtront dès qu’un élève lancera une série dans un métier.</p></section>';
  uasort($m, fn($a, $b) => [$b['j30'], $b['j90']] <=> [$a['j30'], $a['j90']]); $tot = max(1, array_sum(array_column($m, 'j30'))); $haut = max(1, max(array_column($m, 'j30')));
  $h = '<table><tr><th>Métier</th><th>7 jours</th><th>Évolution</th><th>30 jours</th><th>Part</th><th>dont 3D</th><th>90 jours</th><th style="width:22%"></th></tr>';
  foreach ($m as $id => $x) {
    $evo = $x['prec7'] ? round(100 * ($x['j7'] - $x['prec7']) / $x['prec7']) : null;
    $h .= '<tr><td>' . $e(NOMS_METIERS[$id] ?? $id) . '</td><td><strong>' . $x['j7'] . '</strong></td><td>' . ($evo === null ? ($x['j7'] ? '🆕' : '—') : ($evo >= 0 ? '▲ +' : '▼ ') . $evo . ' %') . '</td><td><strong>' . $x['j30'] . '</strong></td><td>' . round(100 * $x['j30'] / $tot) . ' %</td><td>' . ($x['p3d'] ?: '—') . '</td><td>' . $x['j90'] . '</td>'
      . '<td><span style="display:inline-block;height:10px;background:#f0a83a;width:' . round(100 * $x['j30'] / $haut) . '%"></span></td></tr>';
  }
  $jamais = array_diff(array_keys(NOMS_METIERS), array_keys($m));
  return $t . $h . '</table>' . ($jamais ? '<p class="petit">Pas encore étudiés sur 90 jours : ' . $e(implode(', ', array_map(fn($k) => NOMS_METIERS[$k], $jamais))) . '.</p>' : '') . '</section>';
}

// ── v13.46 : sections les plus utilisées sur 30 jours : par niveau (CM2, 6e…), par matière et par couple niveau + matière.
// Chaque appareil compte au plus une fois par jour et par section : le nombre approche les « élèves-jours » de chaque section. ──
function section_sections(PDO $db, callable $e): string {
  $nj = jours_choisis('js'); $pj = $nj . ' jour' . ($nj > 1 ? 's' : '');
  $t = '<section id="sections"><h2>📊 Sections les plus utilisées (' . $pj . ')</h2>' . choix_jours('js', $nj, 'sections');
  try { $l = $db->query("SELECT niveau, matiere, SUM(n) n FROM ami_sections WHERE jour >= '" . gmdate('Y-m-d', time() - ($nj - 1) * 86400) . "' GROUP BY niveau, matiere")->fetchAll(); }
  catch (Throwable $x) { return $t . '<p>Table <code>ami_sections</code> absente : relancez <code>schema.sql</code>.</p></section>'; }
  $t .= '<p class="petit">Compteurs anonymes : un appareil compte au plus une fois par jour pour chaque section (niveau + matière) où il lance une série, et pour chaque page 3D qu’il ouvre ; les métiers sont regroupés sous « Métiers ». Aucun identifiant, aucune adresse IP.</p>';
  if (!$l) return $t . '<p>Pas encore de données (compteur ajouté en v13.46).</p></section>';
  $niv = []; $mat = []; $paires = [];
  foreach ($l as $r) { $n = (int) $r['n']; $niv[$r['niveau']] = ($niv[$r['niveau']] ?? 0) + $n; $mat[$r['matiere']] = ($mat[$r['matiere']] ?? 0) + $n; $paires[$r['niveau'] . ' · ' . $r['matiere']] = $n; }
  arsort($niv); arsort($mat); arsort($paires); $tot = max(1, array_sum($niv));
  $tab = function (array $x, string $titre, int $max) use ($e, $tot): string {
    $h = '<table><tr><th>' . $titre . '</th><th>Utilisations</th><th>Part</th><th style="width:30%"></th></tr>'; $haut = max(1, (int) reset($x));
    foreach (array_slice($x, 0, $max, true) as $k => $n) $h .= '<tr><td>' . $e((string) $k) . '</td><td><strong>' . $n . '</strong></td><td>' . round(100 * $n / $tot) . ' %</td><td><span style="display:inline-block;height:10px;background:#5b8def;width:' . round(100 * $n / $haut) . '%"></span></td></tr>';
    return $h . '</table>'; };
  // v14.84 : pages 3D et métiers ont leur propre tableau (niveaux « 3D » et « Metiers ») ; noms lisibles pour l’administration.
  $noms3d = ['atlas' => 'Atlas anatomique 3D', 'atelier' => 'Atelier du prototypiste 3D', 'galerie' => 'Galerie NASA 3D', 'univers' => 'Système solaire et Univers 3D', 'monde' => 'Monde 3D', 'mots-city' => 'Mots City', 'labo' => 'Labo maths'];
  $p3d = []; $met = [];
  foreach ($l as $r) { $n = (int) $r['n']; $k3 = $noms3d[$r['matiere']] ?? $r['matiere'];
    if ($r['niveau'] === '3D') $p3d[$k3] = ($p3d[$k3] ?? 0) + $n; elseif ($r['niveau'] === 'Metiers') $met[$r['matiere']] = ($met[$r['matiere']] ?? 0) + $n; }
  arsort($p3d); arsort($met);
  if (isset($niv['Metiers'])) { $niv['Métiers'] = $niv['Metiers']; unset($niv['Metiers']); arsort($niv); }
  $extra = '<h3>Pages 3D</h3>' . ($p3d ? $tab($p3d, 'Page', 10) : '<p class="petit">Pas encore de données (compteur ajouté en v14.84).</p>')
         . '<h3>Métiers et études supérieures</h3>' . ($met ? $tab($met, 'Métier', 25) : '<p class="petit">Pas encore de données (compteur ajouté en v14.84).</p>');
  return $t . '<p><strong>' . array_sum($niv) . '</strong> utilisations au total.</p><h3>Par niveau</h3>' . $tab($niv, 'Niveau', 20) . $extra . '<h3>Par matière</h3>' . $tab($mat, 'Matière', 15) . '<h3>Top niveau + matière</h3>' . $tab($paires, 'Section', 15) . '</section>';
}

// ── v12.16 : appareils différents par semaine et par mois. Chaque appareil envoie au plus une « semaine » par semaine ISO
// et un « mois » par mois civil : la somme estime le nombre d'appareils distincts, sans aucun identifiant. ──
function section_appareils(PDO $db, callable $e): string {
  try { $l = $db->query("SELECT jour, evenement, plateforme, n FROM ami_visites WHERE evenement IN ('semaine', 'mois') AND jour >= '" . gmdate('Y-m-d', time() - 200 * 86400) . "'")->fetchAll(); }
  catch (Throwable $x) { return ''; }
  $sem = []; $mois = [];
  foreach ($l as $r) { $n = (int) $r['n']; $t = strtotime($r['jour'] . ' 12:00:00 UTC');
    if ($r['evenement'] === 'semaine') { $k = gmdate('o-\SW', $t); $sem[$k][$r['plateforme']] = ($sem[$k][$r['plateforme']] ?? 0) + $n; }
    else { $k = substr($r['jour'], 0, 7); $mois[$k][$r['plateforme']] = ($mois[$k][$r['plateforme']] ?? 0) + $n; } }
  krsort($sem); krsort($mois); $sem = array_slice($sem, 0, 8, true); $mois = array_slice($mois, 0, 6, true);
  $h = '<section><h2>👥 Appareils différents</h2><p class="petit">Estimation anonyme : chaque appareil compte une fois par semaine et une fois par mois, quel que soit le nombre d’ouvertures. Une personne avec un téléphone et un ordinateur compte deux fois ; les navigateurs « Ne pas me suivre » ne comptent pas. La semaine ou le mois en cours ne sont pas terminés.</p>';
  if (!$sem && !$mois) return $h . '<p>Pas encore de données (compteur ajouté en v12.16).</p></section>';
  $tab = function (array $x, string $titre) use ($e): string {
    $t = '<table><tr><th>' . $titre . '</th><th>Appareils</th><th>web</th><th>Android</th><th>iOS</th></tr>';
    foreach ($x as $k => $p) $t .= '<tr><td>' . $e((string) $k) . '</td><td><strong>' . array_sum($p) . '</strong></td><td>' . ($p['web'] ?? 0) . '</td><td>' . ($p['android'] ?? 0) . '</td><td>' . ($p['ios'] ?? 0) . '</td></tr>';
    return $t . '</table>'; };
  return $h . $tab($sem, 'Semaine') . $tab($mois, 'Mois') . '</section>';
}

// ── Codes cadeaux : seule l'empreinte est gardée ; les codes en clair ne s'affichent qu'une fois. ──
function creer_cadeaux(PDO $db, array $p): array {
  $n = max(1, min(200, (int) ($p['nombre'] ?? 1))); $mois = max(1, min(24, (int) ($p['mois'] ?? 1))); $lot = mb_substr(trim((string) ($p['lot'] ?? '')), 0, 60);
  $codes = []; $ins = $db->prepare('INSERT INTO ami_cadeaux (empreinte, mois, lot, cree) VALUES (?, ?, ?, ?)');
  while (count($codes) < $n) { $c = ami_nouveau_cadeau(); try { $ins->execute([ami_empreinte_cadeau($c), $mois, $lot, ami_maintenant()]); $codes[] = $c; } catch (Throwable $e) {} }
  return $codes;
}
function section_cadeaux(PDO $db, string $jeton, callable $e, array $nouveaux): string {
  $lots = $db->query('SELECT lot, mois, COUNT(*) n, SUM(CASE WHEN utilise IS NULL THEN 0 ELSE 1 END) u FROM ami_cadeaux GROUP BY lot, mois ORDER BY MAX(cree) DESC LIMIT 30')->fetchAll();
  if (!ami_cadeaux_actifs()) return '<section><h2>🎁 Codes cadeaux</h2><p>⚠️ Réglez d’abord <code>cadeau_sel</code> (une longue phrase secrète, au moins 16 caractères) dans config-ami.php.</p></section>';
  $h = '<section><h2>🎁 Codes cadeaux</h2><p class="petit">Un code cadeau ouvre Plus pour quelques mois (à offrir, pour une école, un concours…). Le joueur le saisit dans le jeu : « ✨ Plus » → « J’ai un code cadeau ».</p>';
  if ($nouveaux) $h .= '<p><strong>⚠️ Copiez ces codes maintenant : ils ne seront plus affichés.</strong></p><textarea rows="' . min(12, count($nouveaux) + 1) . '" cols="30" readonly>' . $e(implode("\n", $nouveaux)) . '</textarea>';
  $h .= '<form method="post"><input type="hidden" name="jeton" value="' . $jeton . '"><input type="hidden" name="action" value="cadeaux">'
    . '<label>Nombre <input type="number" name="nombre" min="1" max="200" value="10"></label> <label>Durée (mois) <input type="number" name="mois" min="1" max="24" value="1"></label> '
    . '<label>Nom du lot <input name="lot" maxlength="60" placeholder="ex. Classe de 4e B"></label> <button>🎁 Créer</button></form>';
  if ($lots) { $h .= '<table><tr><th>Lot</th><th>Mois</th><th>Créés</th><th>Utilisés</th></tr>'; foreach ($lots as $l) $h .= '<tr><td>' . $e($l['lot'] ?: '—') . '</td><td>' . (int) $l['mois'] . '</td><td>' . (int) $l['n'] . '</td><td>' . (int) $l['u'] . '</td></tr>'; $h .= '</table>'; }
  return $h . '</section>';
}
function formulaire_offre(PDO $db, string $jeton, callable $e): string {
  $o = offre_actuelle($db) + ['PROFIL_OBLIGATOIRE' => false, 'MOTS_DE_PASSE' => true, 'MOTS_DE_PASSE_PROFILS' => false, 'MODE_PAYANT' => false, 'PRIX' => '5,99 €', 'LIEN_PAIEMENT' => '', 'LIEN_GESTION' => '', 'JOUEURS_GRATUITS' => 6, 'THEMES_GRATUITS' => null, 'JEUX_GRATUITS' => null, 'COINS_PLUS' => []];
  $cat = catalogue();
  $case = fn($nom, $val, $coche, $txt) => '<label style="display:inline-block;min-width:260px;margin:3px 0"><input type="checkbox" name="' . $nom . '[]" value="' . $e($val) . '"' . ($coche ? ' checked' : '') . '> ' . $e($txt) . '</label>';
  $th = $o['THEMES_GRATUITS'] ?? null; $je = $o['JEUX_GRATUITS'] ?? null;
  $h = '<section><h2>💰 Offre et paiement</h2><form method="post"><input type="hidden" name="jeton" value="' . $jeton . '"><input type="hidden" name="action" value="offre">'
    . '<h3>👪 Familles : profils et mots de passe</h3><p>'
    . '<label><input type="checkbox" name="PROFIL_OBLIGATOIRE" value="1"' . (!empty($o['PROFIL_OBLIGATOIRE']) ? ' checked' : '') . '> Profil obligatoire <span class="petit">(au premier passage, l’enfant écrit son prénom avant de jouer)</span></label><br>'
    . '<label><input type="checkbox" name="MOTS_DE_PASSE" value="1"' . (!empty($o['MOTS_DE_PASSE']) ? ' checked' : '') . '> Mot de passe parent <span class="petit">(l’Espace parents est protégé par un mot de passe)</span></label><br>'
    . '<label><input type="checkbox" name="MOTS_DE_PASSE_PROFILS" value="1"' . (!empty($o['MOTS_DE_PASSE_PROFILS']) ? ' checked' : '') . '> Mots de passe des profils <span class="petit">(chaque profil d’enfant peut avoir son mot de passe)</span></label></p>'
    . '<p><label style="font-size:1.2em"><input type="checkbox" name="MODE_PAYANT" value="1"' . ($o['MODE_PAYANT'] ? ' checked' : '') . '> <strong>Activer le payant (Ami des mots Plus)</strong></label><br><span class="petit">Décoché : tout est gratuit pour tout le monde.</span></p>'
    . '<p><label>Prix affiché <input name="PRIX" maxlength="20" value="' . $e($o['PRIX']) . '"></label> <label>Joueurs gratuits <input type="number" min="1" max="6" name="JOUEURS_GRATUITS" value="' . (int) $o['JOUEURS_GRATUITS'] . '"></label></p>'
    . '<p><label>Lien de paiement Stripe <input name="LIEN_PAIEMENT" size="60" placeholder="https://buy.stripe.com/…" value="' . $e($o['LIEN_PAIEMENT']) . '"></label><br><label>Portail client Stripe <input name="LIEN_GESTION" size="60" placeholder="https://billing.stripe.com/…" value="' . $e($o['LIEN_GESTION']) . '"></label></p>'
    . formulaire_formules($o, $e)
    . formulaire_plumes($o, $e)
    . formulaire_moyens($o, $case)
    . '<h3>✨ Coins réservés à Plus (cochés = payants)</h3>';
  foreach ($cat['coins'] as $g) { $h .= '<p><strong>' . $e($g[0]) . '</strong><br>'; foreach ($g[1] as $c) $h .= $case('COINS_PLUS', $c[0], in_array($c[0], $o['COINS_PLUS'], true), $c[1] . ' ' . $c[2]); $h .= '</p>'; }
  $h .= '<h3>🆓 Thèmes de mots gratuits (cochés = gratuits)</h3><p>'; foreach ($cat['themes'] as $t) $h .= $case('THEMES_GRATUITS', $t[0], $th === null || in_array($t[0], $th, true), $t[1]); $h .= '</p>';
  $h .= '<h3>🆓 Jeux de mots gratuits (cochés = gratuits)</h3><p>'; foreach ($cat['jeux'] as $j) $h .= $case('JEUX_GRATUITS', $j[0], $je === null || in_array($j[0], $je, true), $j[1] . ' ' . $j[2]); $h .= '</p>';
  return $h . '<p><button>💾 Enregistrer et publier</button> <span class="petit">Le jeu applique ces réglages à la prochaine ouverture (réglages signés par le serveur).</span></p></form></section>';
}
// v12.28 : 🧪 Atelier IA — l'IA cherche sur le web et rédige un chapitre (leçon + questions) ; il arrive plus bas, « à valider ».
function section_atelier(PDO $db, string $j, callable $e, string $msg): string {
  $mats = ['mathematicien' => 'Niveau mathématicien', 'geneticien' => 'Niveau généticien', 'geophysicien' => 'Niveau géophysicien', 'astrophysicien' => 'Niveau astrophysicien', 'astro' => 'Astrophysique (espace, fusées)',
    'medecine' => 'Médecine (PASS, LAS)', 'medecine-clinique' => 'Médecine clinique et internat', 'infirmier' => 'Études d’infirmier', 'juriste' => 'Niveau juriste', 'geologue' => 'Géologue et climatologue', 'banque' => 'Banque, finance',
    'grandes-ecoles' => 'Grandes écoles', 'svt' => 'SVT', 'svt-spe' => 'SVT spécialité', 'physique' => 'Physique-chimie', 'physique-spe' => 'Physique-chimie spécialité', 'nsi' => 'NSI', 'si' => 'Sciences de l’ingénieur',
    'ens-sci' => 'Enseignement scientifique', 'histoire' => 'Histoire-géo', 'francais' => 'Français', 'philo' => 'Philosophie', 'ses' => 'SES', 'hggsp' => 'HGGSP', 'droit' => 'Droit', 'langlais' => 'Anglais', 'st2s' => 'ST2S'];
  $o = '<datalist id="atelier-mats">'; foreach ($mats as $k => $v) $o .= '<option value="' . $e($k) . '">' . $e($v) . '</option>'; $o .= '</datalist>';
  $cl = '<select name="classe">'; foreach (ATELIER_CLASSES as $c) $cl .= '<option value="' . $e($c) . '"' . ($c === 'expert' ? ' selected' : '') . '>' . $e($c === 'expert' ? 'expert (chercheurs, ingénieurs, médecins…)' : $c) . '</option>'; $cl .= '</select>';
  $h = '<section id="atelier"><h2>🧪 Atelier IA : enrichir une matière</h2><p class="petit">L’IA cherche sur le web (sources citées), puis rédige une leçon complète et des questions. '
    . 'Le chapitre arrive plus bas, « à valider » : rien n’est publié sans ton clic. Coût : une demande ≈ un long appel Claude (réglages atelier_* dans config-ami.php).</p>'
    . ($msg !== '' ? '<p><strong>' . $e($msg) . '</strong></p>' : '')
    . '<form method="post" enctype="multipart/form-data"><input type="hidden" name="jeton" value="' . $j . '"><input type="hidden" name="action" value="atelier">' . $o
    . '<p><label>Matière <input name="matiere" list="atelier-mats" required pattern="[a-z][a-z0-9-]{0,30}" placeholder="mathematicien"></label> <label>Niveau ' . $cl . '</label> '
    . '<label>Questions <select name="nb"><option>20</option><option selected>30</option><option>40</option></select></label> <label><input type="checkbox" name="web" value="1" checked> recherche web</label></p>'
    . '<p><label>Sujet du chapitre<br><textarea name="sujet" rows="2" cols="70" maxlength="300" placeholder="Ex. : algèbre linéaire — valeurs propres, diagonalisation, théorème spectral"></textarea></label></p>'
    . '<p><label>📄 Ou d’après les documents de la classe (cours, contrôle, sujet et corrigé : PDF ou photos, ' . ATELIER_DOC_MAX . ' au plus)<br><input type="file" name="docs[]" multiple accept="application/pdf,image/jpeg,image/png,image/webp"></label><br>'
    . '<span class="petit">L’IA fabrique un entraînement « comme en vrai » : questions jumelles aux nombres changés, leçon reprenant le cours, erreurs de corrigé signalées. Les noms d’élèves et d’établissement ne sont pas repris ; les fichiers sont effacés après le traitement. Avec des documents, le sujet peut rester vide.</span></p>'
    . '<p><button>➕ Demander ce chapitre</button></p></form>'
    . '<form method="post"><input type="hidden" name="jeton" value="' . $j . '"><button name="action" value="atelier-lancer">▶️ Lancer maintenant (1 demande)</button> <span class="petit">ou tâche planifiée : <code>php atelier.php</code></span></form>';
  try { $l = $db->query('SELECT * FROM ami_atelier ORDER BY id DESC LIMIT 15')->fetchAll(); }
  catch (Throwable $x) { return $h . '<p>Table <code>ami_atelier</code> absente : relance <code>schema.sql</code>.</p></section>'; }
  if ($l) { $et = ['en_attente' => '⏳ en attente', 'en_cours' => '⚙️ en cours', 'fait' => '✅ à valider plus bas', 'erreur' => '✘ erreur'];
    $h .= '<table><tr><th>#</th><th>Matière</th><th>Niveau</th><th>Sujet</th><th>État</th><th>Détail</th></tr>';
    foreach ($l as $d) $h .= '<tr><td>' . (int) $d['id'] . '</td><td>' . $e($d['matiere']) . '</td><td>' . $e($d['classe']) . '</td><td>' . $e($d['sujet']) . '</td><td>' . $e($et[$d['statut']] ?? $d['statut']) . '</td><td>' . $e($d['detail']) . '</td></tr>';
    $h .= '</table>'; }
  return $h . '</section>';
}
// v15.41 : 💶 budget IA — dépense estimée du mois, par fonction et par modèle, et réglage du plafond.
function section_budget_ia(PDO $db, string $j, callable $e, string $msg): string {
  $pl = ami_ia_plafond(); $dep = ami_ia_depense_mois(true); $part = $pl > 0 ? $dep / $pl : 1;
  $etat = $part >= 1 ? '⏸️ En pause jusqu’au 1er du mois prochain (plafond atteint)' : ($part >= 0.9 ? '🟠 Économie forte : tout passe sur Haiku' : ($part >= 0.8 ? '🟡 Économie : Opus passe sur Sonnet' : '🟢 Normal'));
  $usd = fn($v) => number_format((float) $v, 2, ',', ' ') . ' $';
  $h = '<section id="budget-ia"><h2>💶 Budget IA du mois</h2>' . ($msg !== '' ? '<p><strong>' . $e($msg) . '</strong></p>' : '')
    . '<p><strong>' . $usd($dep) . '</strong> dépensés sur un plafond de <strong>' . $usd($pl) . '</strong> (' . (int) round(min(9.99, $part) * 100) . ' %) — ' . $e($etat) . '</p>'
    . '<p class="petit">Estimation calculée à partir des jetons renvoyés par Claude et des tarifs publics. La facture qui fait foi est celle de la console Anthropic : réglez-y aussi une limite de dépense, c’est le garde-fou ultime. '
    . 'À 80 % du plafond, Opus passe sur Sonnet ; à 90 %, tout passe sur Haiku ; à 100 %, l’IA se met en pause jusqu’au mois suivant (les plumes sont rendues).</p>'
    . '<form method="post"><input type="hidden" name="jeton" value="' . $j . '"><input type="hidden" name="action" value="ia_budget">'
    . '<label>Plafond mensuel (dollars) <input name="plafond" inputmode="decimal" size="8" value="' . $e(rtrim(rtrim(number_format($pl, 2, '.', ''), '0'), '.')) . '"></label> <button>Enregistrer</button></form>';
  try {
    $l = $db->prepare('SELECT fonction, modele, appels, entree, sortie, recherches, cout_micro FROM ami_ia_conso WHERE mois = ? ORDER BY cout_micro DESC'); $l->execute([ami_ia_mois()]); $l = $l->fetchAll();
    $hist = $db->query('SELECT mois, SUM(appels) AS appels, SUM(cout_micro) AS cout FROM ami_ia_conso GROUP BY mois ORDER BY mois DESC LIMIT 6')->fetchAll();
  } catch (Throwable $x) { return $h . '<p>Aucune consommation enregistrée pour l’instant.</p></section>'; }
  if ($l) { $h .= '<table><tr><th>Fonction</th><th>Modèle</th><th>Appels</th><th>Jetons lus</th><th>Jetons écrits</th><th>Coût estimé</th><th>Par appel</th></tr>';
    foreach ($l as $r) $h .= '<tr><td>' . $e($r['fonction']) . '</td><td>' . $e(str_replace('claude-', '', (string) $r['modele'])) . '</td><td>' . (int) $r['appels'] . '</td><td>' . number_format((int) $r['entree'], 0, ',', ' ') . '</td><td>' . number_format((int) $r['sortie'], 0, ',', ' ')
      . '</td><td>' . $usd($r['cout_micro'] / 1e6) . '</td><td>' . number_format($r['cout_micro'] / 1e6 / max(1, (int) $r['appels']), 4, ',', ' ') . ' $</td></tr>';
    $h .= '</table>'; }
  else $h .= '<p>Aucun appel à l’IA ce mois-ci.</p>';
  if (count($hist) > 1) { $h .= '<p class="petit">Mois précédents : ' . implode(' · ', array_map(fn($m) => $e($m['mois']) . ' : ' . $usd($m['cout'] / 1e6) . ' (' . (int) $m['appels'] . ' appels)', array_slice($hist, 1))) . '</p>'; }
  return $h . '</section>';
}
// publier() : voir veille-publier.php (partagé avec la publication automatique de la veille).
$j = $e($_SESSION['jeton']);
$l = $db->query("SELECT * FROM ami_veille WHERE statut = 'a_valider' ORDER BY id")->fetchAll();
$out = (($_GET['ok'] ?? '') === 'offre' ? '<section>✅ Offre enregistrée et publiée.</section>' : '') . section_budget_ia($db, $j, $e, $msgBudget ?? '') . section_frequentation($db, $e) . section_sections($db, $e) . section_metiers($db, $e) . section_parents($db, $e) . section_appareils($db, $e) . section_entonnoir($db, $e) . section_paiements($db, $e) . section_offerts($db, $j, $e, $msgOffert ?? '') . section_plumes($db, $j, $e, $msgPlumes ?? '') . formulaire_offre($db, $j, $e) . section_cadeaux($db, $j, $e, $nouveauxCadeaux ?? []);
// v13.69 : la veille (titre, explication et propositions à valider) reste groupée dans un même bloc, suivie de l’atelier IA.
$veille = '<h1>🛠️ Veille des programmes et annales</h1><p class="petit">L’IA a lu les documents officiels. Vérifie, puis publie : le jeu l’affiche à la prochaine ouverture du coin maths.</p>';
$atelier = section_atelier($db, $j, $e, $msgAtelier ?? '');
if (!$l) $veille .= '<section><p>Rien à valider. Lance la veille : <code>php veille.php</code> (ou la tâche planifiée).</p></section>';
foreach ($l as $v) {
  $p = json_decode($v['proposition'], true); $so = $p['sorte'] ?? '';
  $titres = ['programme' => 'programme', 'annales' => 'sujets officiels', 'epreuve' => 'épreuves d’examen', 'diplome' => 'diplôme', 'questions' => 'nouvelles questions'];
  $ou = ($p['systeme'] ?? 'fr') . ' · ' . ($p['matiere'] ?? 'maths');
  $veille .= '<section><h2>' . $e($v['classe']) . ' — ' . $e($titres[$so] ?? $so) . ' <small>(' . $e($ou) . ')</small></h2><p class="petit">Source : <a href="' . $e($v['source']) . '" rel="noopener noreferrer" target="_blank">' . $e($v['source']) . '</a></p>';
  if ($so === 'programme' && isset($p['chapitres'][0]['exercice'])) { $veille .= '<p>' . $e($p['note']) . '</p><table><tr><th>Domaine</th><th>Chapitre</th><th>Exercices du jeu</th></tr>';
    foreach ($p['chapitres'] as $c) $veille .= '<tr><td>' . $e($c['domaine']) . '</td><td>' . $e($c['intitule']) . '</td><td>' . ($c['exercice'] ? $e($c['exercice']) : '🛠️ bientôt') . '</td></tr>';
    $veille .= '</table>'; }
  elseif ($so === 'programme') { $veille .= '<p>' . $e($p['note']) . '</p>' . ($p['changements'] ? '<p><strong>Ce qui change :</strong></p><ul>' . implode('', array_map(fn($x) => '<li>' . $e($x) . '</li>', $p['changements'])) . '</ul>' : '')
      . '<table><tr><th>Matière</th><th>Domaine</th><th>Chapitre</th><th>Notions</th><th>Chapitre du jeu</th></tr>';
    foreach ($p['chapitres'] as $c) $veille .= '<tr><td>' . $e($c['matiere']) . '</td><td>' . $e($c['domaine']) . '</td><td>' . $e($c['intitule']) . '</td><td>' . $e(implode(', ', $c['notions'])) . '</td><td>' . ($c['chap'] ? $e($c['chap']) : '🆕 nouveau') . '</td></tr>';
    $veille .= '</table>'; }
  elseif ($so === 'epreuve' || $so === 'diplome') { $veille .= '<p><strong>' . $e($p['examen']) . '</strong> ' . $e($p['session']) . ' — ' . $e($p['resume']) . '</p><p>' . $e($p['conditions']) . '</p><ul>';
    foreach ($p['epreuves'] as $x) $veille .= '<li>' . $e($x['nom']) . ' · ' . $e($x['duree']) . ' · ' . $e($x['notation']) . ' — ' . $e($x['format']) . '</li>';
    $veille .= '</ul>' . ($p['changements'] ? '<p><strong>Ce qui change :</strong> ' . $e(implode(' ; ', $p['changements'])) . '</p>' : ''); }
  elseif ($so === 'questions') { $veille .= '<p><strong>' . $e($p['nom']) . '</strong> — ' . count($p['questions']) . ' questions. Vérifie chaque bonne réponse avant de publier.</p>';
    if (!empty($p['comme_en_vrai'])) $veille .= '<p class="petit">📄 Fabriqué d’après les documents d’une classe (effacés depuis).</p>';
    if (!empty($p['remarques'])) $veille .= '<p><strong>⚠️ Remarques de l’IA sur les documents :</strong></p><ul>' . implode('', array_map(fn($x) => '<li>' . $e($x) . '</li>', $p['remarques'])) . '</ul>';
    if (!empty($p['fiche'])) { $fi = $p['fiche']; $veille .= '<details><summary>📚 Leçon : ' . $e($fi['titre']) . '</summary><ul>' . implode('', array_map(fn($x) => '<li>' . $e($x) . '</li>', $fi['essentiel'])) . '</ul><p><em>' . $e($fi['exemple']['enonce']) . '</em></p><ol>' . implode('', array_map(fn($x) => '<li>' . $e($x) . '</li>', $fi['exemple']['etapes'])) . '</ol><p><strong>Méthode :</strong> ' . $e(implode(' ; ', $fi['methode'])) . '</p><p><strong>Pièges :</strong> ' . $e(implode(' ; ', $fi['pieges'])) . '</p></details>'; }
    if (!empty($p['sources'])) $veille .= '<p class="petit">Sources : ' . implode(' · ', array_map(fn($s) => '<a href="' . $e($s['url']) . '" rel="noopener noreferrer" target="_blank">' . $e($s['titre']) . '</a>', $p['sources'])) . '</p>';
    $veille .= '<ol>';
    foreach ($p['questions'] as $q) $veille .= '<li>' . $e($q[0]) . '<br>✅ ' . $e($q[1]) . ' · ❌ ' . $e(implode(' / ', array_map(fn($f) => $f[0], $q[2]))) . '<br><small>💡 ' . $e($q[3]) . ' · vannes : ' . $e(implode(' | ', array_map(fn($f) => $f[1], $q[2]))) . '</small></li>';
    $veille .= '</ol>'; }
  else { $veille .= '<ul>'; foreach ($p['sujets'] as $s) $veille .= '<li>' . $e($s['session']) . ' — <a href="' . $e($s['lien']) . '" rel="noopener noreferrer" target="_blank">' . $e($s['titre']) . '</a> · ' . $e(implode(', ', $s['themes'])) . '</li>'; $veille .= '</ul>'; }
  $veille .= '<form method="post" style="display:inline"><input type="hidden" name="jeton" value="' . $j . '"><input type="hidden" name="id" value="' . (int) $v['id'] . '"><button name="action" value="publier">✅ Publier</button> <button class="non" name="action" value="rejeter">❌ Rejeter</button></form></section>';
}
$out .= '<div class="veille">' . $veille . '</div>' . $atelier;
// v13.88 : deux colonnes « de journal » : chaque bloc se range sous le précédent, sans trou sous les blocs courts.
page('<div class="colonnes">' . $out . '</div>' . '<form method="post"><input type="hidden" name="jeton" value="' . $j . '"><button name="action" value="sortir">Se déconnecter</button></form>');
