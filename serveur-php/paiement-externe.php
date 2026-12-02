<?php
// Ami des mots — v12.0 : payer Plus avec PayPal ou Mollie (carte, virement SEPA, Apple Pay, Bancontact…), en plus de Stripe.
// Préparé mais éteint : un moyen ne marche que s'il est coché dans l'admin (offre « MOYENS ») ET que ses clés sont dans config-ami.php.
// Ce sont des PASS prépayés (1 mois, 12 mois ou à vie), sans renouvellement automatique.
//
// POST { code:"AMI-…", moyen:"paypal"|"mollie", formule:"mensuel"|"annuel"|"a_vie" } → { url } (page de paiement du prestataire).
// Le PRIX vient uniquement du serveur (paiement_prix_centimes dans config-ami.php), jamais du téléphone.
// Retour PayPal : GET ?retour=paypal&token=<commande> → le serveur CAPTURE la commande chez PayPal, vérifie montant et devise, puis ouvre Plus.
// Webhook Mollie : POST id=tr_… → le serveur RELIT le paiement chez Mollie (seule source de vérité), vérifie montant, devise et code.
// Chaque paiement n'est compté qu'une fois (table ami_paiements). Plus reste un certificat signé, comme avec Stripe.
declare(strict_types=1);
require __DIR__ . '/lib.php';

const AMI_PASS = ['mensuel' => 1, 'annuel' => 12, 'a_vie' => 0];

function ami_pe_prix(string $formule): int { $p = (array) (ami_config()['paiement_prix_centimes'] ?? []); $c = (int) ($p[$formule] ?? 0); return $c >= 50 && $c <= 100000 ? $c : 0; }
function ami_pe_montant(int $centimes): string { return number_format($centimes / 100, 2, '.', ''); }
function ami_pe_site(): string { $c = ami_config(); $s = (string) ($c['adresse_site'] ?? (($c['origines'] ?? [''])[0] ?? '')); return rtrim($s, '/'); }
function ami_pe_serveur(): string { return rtrim((string) (ami_config()['adresse_serveur'] ?? ''), '/'); }
// Moyens cochés dans l'admin (offre publiée) : sans offre ou sans liste, seul Stripe est proposé.
function ami_pe_coches(PDO $db): array { $t = ami_val($db, "SELECT contenu FROM ami_publications WHERE cle = 'offre'"); $o = $t ? json_decode((string) $t, true) : null; return is_array($o) && is_array($o['MOYENS'] ?? null) ? $o['MOYENS'] : ['stripe']; }
// Page de paiement : seulement le domaine du prestataire (ou l'adresse de test réglée dans config, jamais par défaut).
function ami_pe_url_sure(string $url, string $motif, string $cleApi): bool { $b = (string) (ami_config()[$cleApi] ?? ''); return (bool) preg_match($motif, $url) || ($b !== '' && str_starts_with($url, rtrim($b, '/') . '/')); }
function ami_pe_configure(string $moyen): bool {
  $c = ami_config();
  if ($moyen === 'paypal') return ($c['paypal_client_id'] ?? '') !== '' && ($c['paypal_secret'] ?? '') !== '';
  if ($moyen === 'mollie') return (bool) preg_match('/^(test|live)_[A-Za-z0-9]{20,}$/', (string) ($c['mollie_cle'] ?? ''));
  return false;
}
function ami_pe_paypal_jeton(): ?string {
  $c = ami_config();
  [$st, $r] = ami_http('POST', ami_base('paypal_api', 'https://api-m.paypal.com') . '/v1/oauth2/token',
    ['Authorization: Basic ' . base64_encode($c['paypal_client_id'] . ':' . $c['paypal_secret']), 'Content-Type: application/x-www-form-urlencoded'], 'grant_type=client_credentials', 20);
  $j = json_decode($r, true); return $st === 200 && is_string($j['access_token'] ?? null) ? $j['access_token'] : null;
}
function ami_pe_mollie(string $methode, string $chemin, ?array $corps = null): array {
  [$st, $r] = ami_http($methode, ami_base('mollie_api', 'https://api.mollie.com') . $chemin,
    ['Authorization: Bearer ' . ami_config()['mollie_cle'], 'Content-Type: application/json'], $corps === null ? null : json_encode($corps), 20);
  return [$st, json_decode($r, true)];
}
// Inscrit le pass une seule fois. Renvoie 'ok', 'deja' (déjà compté) ou la raison du refus (à rembourser à la main).
function ami_pe_valider(PDO $db, string $reference, int $centimesRecus, string $devise): string {
  $s = $db->prepare('SELECT * FROM ami_paiements WHERE reference = ?'); $s->execute([$reference]); $p = $s->fetch();
  if (!$p) return 'inconnu';
  if ($p['statut'] === 'paye') return 'deja';
  if ($centimesRecus !== (int) $p['centimes'] || $devise !== 'EUR') { $db->prepare("UPDATE ami_paiements SET statut = 'montant_faux', maj = ? WHERE reference = ?")->execute([ami_maintenant(), $reference]); return 'montant_faux'; }
  $u = $db->prepare("UPDATE ami_paiements SET statut = 'paye', maj = ? WHERE reference = ? AND statut <> 'paye'"); $u->execute([ami_maintenant(), $reference]);
  if ($u->rowCount() !== 1) return 'deja';
  $mois = AMI_PASS[$p['formule']] ?? null; if ($mois === null) return 'formule';
  if ($mois === 0) { $statut = 'a_vie'; $fin = AMI_FIN_A_VIE; }
  else { [$actif, $finA] = ami_abonnement_actif($p['code']); $depart = $actif && $finA ? strtotime($finA . ' UTC') : time(); $statut = 'prepaye'; $fin = gmdate('Y-m-d H:i:s', strtotime('+' . $mois . ' months', $depart)); }
  $r = ami_inscrire_droit($db, $p['code'], $p['moyen'], $p['moyen'] . ':' . $reference, $statut, $fin);
  if ($r !== 'ok') { $db->prepare("UPDATE ami_paiements SET statut = 'a_rembourser', maj = ? WHERE reference = ?")->execute([ami_maintenant(), $reference]); error_log('ami paiement ' . $reference . ' a rembourser : ' . $r); return $r; }
  ami_parrainage_recompense($db, $p['code']);
  return 'ok';
}

try {
  // ── Retour PayPal (navigateur du client) : capture côté serveur, puis retour au jeu. ──
  if (($_GET['retour'] ?? '') === 'paypal') {
    $id = (string) ($_GET['token'] ?? ''); $issue = 'annule';
    if (preg_match('/^[A-Z0-9]{8,40}$/', $id) && ami_pe_configure('paypal') && ($jeton = ami_pe_paypal_jeton())) {
      $db = ami_db();
      if (ami_val($db, 'SELECT statut FROM ami_paiements WHERE reference = ? AND moyen = ?', [$id, 'paypal']) !== null) {
        [$st, $r] = ami_http('POST', ami_base('paypal_api', 'https://api-m.paypal.com') . '/v2/checkout/orders/' . rawurlencode($id) . '/capture',
          ['Authorization: Bearer ' . $jeton, 'Content-Type: application/json', 'PayPal-Request-Id: ami-' . $id], '{}', 30);
        $j = json_decode($r, true); $cap = $j['purchase_units'][0]['payments']['captures'][0] ?? null;
        if (in_array($st, [200, 201], true) && ($j['status'] ?? '') === 'COMPLETED' && is_array($cap) && ($cap['status'] ?? '') === 'COMPLETED') {
          $v = ami_pe_valider($db, $id, (int) round(((float) ($cap['amount']['value'] ?? 0)) * 100), (string) ($cap['amount']['currency_code'] ?? ''));
          $issue = in_array($v, ['ok', 'deja'], true) ? 'ok' : 'erreur';
        } elseif ($st === 422 && ami_val($db, 'SELECT statut FROM ami_paiements WHERE reference = ?', [$id]) === 'paye') $issue = 'ok';
        else $issue = 'erreur';
      }
    }
    header('Location: ' . ami_pe_site() . ($issue === 'ok' ? '/?abonne=1&paiement=ok' : '/?paiement=' . $issue), true, 303); exit;
  }
  // ── Retour Mollie (navigateur du client) : le webhook fait foi ; on renvoie simplement au jeu. ──
  if (($_GET['retour'] ?? '') === 'mollie') { header('Location: ' . ami_pe_site() . '/?abonne=1&paiement=verifier', true, 303); exit; }
  // ── Webhook Mollie : on relit le paiement chez Mollie, jamais ce que dit la requête. ──
  if (($_GET['webhook'] ?? '') === 'mollie') {
    $id = (string) ($_POST['id'] ?? '');
    if (!preg_match('/^tr_[A-Za-z0-9]{6,40}$/', $id) || !ami_pe_configure('mollie')) { http_response_code(200); exit; }   // Mollie ne doit pas réessayer sans fin
    [$st, $p] = ami_pe_mollie('GET', '/v2/payments/' . rawurlencode($id));
    if ($st === 200 && ($p['status'] ?? '') === 'paid' && (float) ($p['amountRefunded']['value'] ?? 0) == 0.0) {
      $db = ami_db(); $code = (string) ($p['metadata']['code'] ?? '');
      if ($code === (string) ami_val($db, 'SELECT code FROM ami_paiements WHERE reference = ? AND moyen = ?', [$id, 'mollie']))
        ami_pe_valider($db, $id, (int) round(((float) ($p['amount']['value'] ?? 0)) * 100), (string) ($p['amount']['currency'] ?? ''));
    }
    http_response_code(200); exit;
  }

  // ── Création d'un paiement (depuis le jeu). ──
  ami_cors('POST');
  if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') ami_json(['erreur' => 'methode'], 405);
  ami_limiter('paiement-externe', 10);
  $d = ami_corps_json(512);
  $code = (string) ($d['code'] ?? ''); $moyen = (string) ($d['moyen'] ?? ''); $formule = (string) ($d['formule'] ?? '');
  if (!preg_match(AMI_FORMAT_CODE, $code) || !in_array($moyen, ['paypal', 'mollie'], true) || !array_key_exists($formule, AMI_PASS)) ami_json(['erreur' => 'format'], 400);
  $db = ami_db();
  if (!in_array($moyen, ami_pe_coches($db), true) || !ami_pe_configure($moyen) || ami_pe_serveur() === '' || ami_pe_site() === '') ami_json(['erreur' => 'non_propose'], 403);
  $centimes = ami_pe_prix($formule); if (!$centimes) ami_json(['erreur' => 'non_propose'], 403);
  // Pas de double paiement : un abonnement Stripe ou un accès à vie en cours suffit.
  $s = $db->prepare('SELECT statut, fin FROM ami_abonnements WHERE code = ?'); $s->execute([$code]); $a = $s->fetch();
  if ($a && $a['fin'] && strtotime($a['fin'] . ' UTC') > time() && in_array($a['statut'], ['active', 'trialing', 'past_due', 'a_vie'], true)) ami_json(['erreur' => 'deja_abonne'], 409);
  $titre = 'Ami des mots Plus — ' . ['mensuel' => '1 mois', 'annuel' => '12 mois', 'a_vie' => 'à vie'][$formule];
  if ($moyen === 'mollie') {
    [$st, $p] = ami_pe_mollie('POST', '/v2/payments', ['amount' => ['currency' => 'EUR', 'value' => ami_pe_montant($centimes)], 'description' => $titre,
      'redirectUrl' => ami_pe_serveur() . '/paiement-externe.php?retour=mollie', 'webhookUrl' => ami_pe_serveur() . '/paiement-externe.php?webhook=mollie', 'metadata' => ['code' => $code, 'formule' => $formule]]);
    $ref = (string) ($p['id'] ?? ''); $url = (string) ($p['_links']['checkout']['href'] ?? '');
    if ($st !== 201 || !preg_match('/^tr_[A-Za-z0-9]{6,40}$/', $ref) || !ami_pe_url_sure($url, '~^https://([a-z0-9-]+\.)*mollie\.com/~', 'mollie_api')) ami_json(['erreur' => 'prestataire'], 502);
  } else {
    $jeton = ami_pe_paypal_jeton(); if (!$jeton) ami_json(['erreur' => 'prestataire'], 502);
    [$st, $r] = ami_http('POST', ami_base('paypal_api', 'https://api-m.paypal.com') . '/v2/checkout/orders', ['Authorization: Bearer ' . $jeton, 'Content-Type: application/json'],
      json_encode(['intent' => 'CAPTURE', 'purchase_units' => [['custom_id' => $code . '|' . $formule, 'description' => $titre, 'amount' => ['currency_code' => 'EUR', 'value' => ami_pe_montant($centimes)]]],
        'application_context' => ['return_url' => ami_pe_serveur() . '/paiement-externe.php?retour=paypal', 'cancel_url' => ami_pe_site() . '/?paiement=annule', 'user_action' => 'PAY_NOW', 'shipping_preference' => 'NO_SHIPPING']]), 20);
    $j = json_decode($r, true); $ref = (string) ($j['id'] ?? ''); $url = '';
    foreach ((array) ($j['links'] ?? []) as $l) if (in_array($l['rel'] ?? '', ['approve', 'payer-action'], true)) $url = (string) $l['href'];
    if (!in_array($st, [200, 201], true) || !preg_match('/^[A-Z0-9]{8,40}$/', $ref) || !ami_pe_url_sure($url, '~^https://(www\.)?(sandbox\.)?paypal\.com/~', 'paypal_api')) ami_json(['erreur' => 'prestataire'], 502);
  }
  $db->prepare('INSERT INTO ami_paiements (reference, moyen, code, formule, centimes, statut, cree, maj) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')->execute([$ref, $moyen, $code, $formule, $centimes, 'cree', ami_maintenant(), ami_maintenant()]);
  ami_json(['url' => $url]);
} catch (Throwable $e) { error_log('ami paiement-externe ' . $e->getMessage()); ami_json(['erreur' => 'indisponible'], 503); }
