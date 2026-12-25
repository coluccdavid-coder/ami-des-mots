<?php
// Ami des mots — v15.41 : 💶 budget mensuel de l'IA.
// Chaque réponse de Claude renvoie le nombre exact de jetons utilisés (bloc « usage ») : on le note par mois, par modèle
// et par fonction (devoirs, leçon, explication…), et on en tire le coût estimé avec les tarifs publics d'Anthropic.
//   • à partir de 80 % du plafond : les appels Opus passent sur Sonnet (deux fois moins cher) ;
//   • à partir de 90 % : tous les appels passent sur Haiku (vingt fois moins cher que Sonnet) ;
//   • à 100 % : plus aucun appel jusqu'au 1er du mois suivant (l'appli affiche « pas disponible pour l'instant »,
//     et les plumes éventuelles sont rendues par les points d'entrée).
// Le plafond se règle dans le coin admin (section 💶 Budget IA) ; à défaut « ia_plafond_mensuel_usd » dans config-ami.php ;
// à défaut 20 $. C'est une ESTIMATION : la facture qui fait foi est celle de la console Anthropic (où l'on peut aussi
// régler une limite de dépense : c'est le garde-fou ultime, à mettre en plus).
declare(strict_types=1);

// Tarifs publics en dollars par million de jetons : [entrée, sortie, écriture de cache 5 min, lecture de cache].
// Vérifiés en décembre 2026 sur la page des tarifs d'Anthropic. Modifiables par « ia_tarifs » dans config-ami.php.
const AMI_IA_TARIFS = [
  'claude-opus-5-5'   => [4.0, 20.0, 5.0, 0.20],
  'claude-sonnet-5-5' => [2.0, 10.0, 2.5, 0.10],
  'claude-haiku-5-5'  => [0.10, 0.50, 0.125, 0.01],
];
const AMI_IA_RECHERCHE_WEB_USD = 0.01;   // 10 $ les 1 000 recherches web (Atelier IA)
const AMI_IA_PLAFOND_DEFAUT = 20.0;

function ami_ia_table(PDO $db): bool {
  static $ok = null;
  if ($ok !== null) return $ok;
  try {
    $db->exec('CREATE TABLE IF NOT EXISTS ami_ia_conso (mois CHAR(7) NOT NULL, modele VARCHAR(60) NOT NULL, fonction VARCHAR(40) NOT NULL, '
      . 'appels INT NOT NULL DEFAULT 0, entree BIGINT NOT NULL DEFAULT 0, sortie BIGINT NOT NULL DEFAULT 0, cache_ecr BIGINT NOT NULL DEFAULT 0, '
      . 'cache_lec BIGINT NOT NULL DEFAULT 0, recherches INT NOT NULL DEFAULT 0, cout_micro BIGINT NOT NULL DEFAULT 0, PRIMARY KEY (mois, modele, fonction))');
    $ok = true;
  } catch (Throwable $e) { error_log('ami ia_conso indisponible : ' . $e->getMessage()); $ok = false; }
  return $ok;
}
function ami_ia_mois(): string { return gmdate('Y-m'); }
function ami_ia_tarif(string $modele): array {
  $t = array_merge(AMI_IA_TARIFS, (array) (ami_config()['ia_tarifs'] ?? []));
  foreach ($t as $prefixe => $p) if (str_starts_with($modele, (string) $prefixe) && is_array($p) && count($p) === 4) return array_map('floatval', $p);
  return AMI_IA_TARIFS['claude-opus-5-5'];   // modèle inconnu : on compte au prix le plus haut, par prudence
}
// Coût en micro-dollars d'une réponse, à partir de son bloc « usage ».
function ami_ia_cout(string $modele, array $u): int {
  [$pe, $ps, $pce, $pcl] = ami_ia_tarif($modele);
  $e = (int) ($u['input_tokens'] ?? 0); $s = (int) ($u['output_tokens'] ?? 0);
  $ce = (int) ($u['cache_creation_input_tokens'] ?? 0); $cl = (int) ($u['cache_read_input_tokens'] ?? 0);
  // Haiku 5.5 : au-delà de 100 000 jetons d'entrée, tous ses tarifs sont multipliés par 5.
  $f = (str_starts_with($modele, 'claude-haiku-5-5') && $e + $ce + $cl > 100000) ? 5 : 1;
  $web = (int) ($u['server_tool_use']['web_search_requests'] ?? 0);
  return (int) ceil($f * ($e * $pe + $s * $ps + $ce * $pce + $cl * $pcl) + $web * AMI_IA_RECHERCHE_WEB_USD * 1e6);
}
function ami_ia_plafond(): float {
  try {
    $t = ami_val(ami_db(), "SELECT contenu FROM ami_publications WHERE cle = 'ia_budget'");
    $d = $t ? json_decode((string) $t, true) : null;
    if (is_array($d) && is_numeric($d['plafond'] ?? null)) return max(0.0, (float) $d['plafond']);
  } catch (Throwable $e) {}
  $c = ami_config()['ia_plafond_mensuel_usd'] ?? null;
  return is_numeric($c) ? max(0.0, (float) $c) : AMI_IA_PLAFOND_DEFAUT;
}
function ami_ia_depense_mois(bool $relire = false): float {
  static $v = null;
  if ($v !== null && !$relire) return $v;
  try { $db = ami_db(); if (!ami_ia_table($db)) return $v = 0.0;
    $v = ((int) ami_val($db, 'SELECT COALESCE(SUM(cout_micro), 0) FROM ami_ia_conso WHERE mois = ?', [ami_ia_mois()])) / 1e6;
  } catch (Throwable $e) { $v = 0.0; }
  return $v;
}
// Part du plafond déjà dépensée ce mois-ci (1 = plafond atteint).
function ami_ia_part(): float { $p = ami_ia_plafond(); return $p <= 0 ? 1.0 : ami_ia_depense_mois() / $p; }
// Le modèle réellement utilisé selon la dépense du mois ; null = budget épuisé.
function ami_ia_modele_selon_budget(string $modele): ?string {
  $r = ami_ia_part();
  if ($r >= 1) return null;
  if ($r >= 0.9 && !str_starts_with($modele, 'claude-haiku')) return 'claude-haiku-5-5';
  if ($r >= 0.8 && str_starts_with($modele, 'claude-opus')) return 'claude-sonnet-5-5';
  return $modele;
}
function ami_ia_fonction(): string { return substr((string) preg_replace('/[^a-z0-9-]/', '', basename((string) ($_SERVER['SCRIPT_NAME'] ?? 'cli'), '.php')), 0, 40) ?: 'cli'; }
function ami_ia_noter(string $modele, array $u): void {
  try {
    $db = ami_db(); if (!ami_ia_table($db)) return;
    $cout = ami_ia_cout($modele, $u);
    $vals = [ami_ia_mois(), substr($modele, 0, 60), ami_ia_fonction(), (int) ($u['input_tokens'] ?? 0), (int) ($u['output_tokens'] ?? 0),
      (int) ($u['cache_creation_input_tokens'] ?? 0), (int) ($u['cache_read_input_tokens'] ?? 0), (int) ($u['server_tool_use']['web_search_requests'] ?? 0), $cout];
    $cols = 'mois, modele, fonction, appels, entree, sortie, cache_ecr, cache_lec, recherches, cout_micro';
    $maj = ['appels' => 'appels + 1'];
    foreach (['entree', 'sortie', 'cache_ecr', 'cache_lec', 'recherches', 'cout_micro'] as $k) $maj[$k] = $k;
    if ($db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql')
      $set = implode(', ', array_map(fn($k, $x) => $k === 'appels' ? "appels = $x" : "$k = $k + VALUES($k)", array_keys($maj), $maj));
    else
      $set = implode(', ', array_map(fn($k, $x) => $k === 'appels' ? "appels = $x" : "$k = $k + excluded.$k", array_keys($maj), $maj));
    $sql = "INSERT INTO ami_ia_conso ($cols) VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?, ?) "
      . ($db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql' ? "ON DUPLICATE KEY UPDATE $set" : "ON CONFLICT(mois, modele, fonction) DO UPDATE SET $set");
    $avant = ami_ia_part();
    $db->prepare($sql)->execute($vals);
    ami_ia_depense_mois(true);
    ami_ia_alerter($avant, ami_ia_part());
  } catch (Throwable $e) { error_log('ami ia_noter : ' . $e->getMessage()); }
}
// Un e-mail au passage de 80 % puis de 100 %, si « ia_alerte_email » est réglé dans config-ami.php.
function ami_ia_alerter(float $avant, float $apres): void {
  $a = (string) (ami_config()['ia_alerte_email'] ?? '');
  if (!filter_var($a, FILTER_VALIDATE_EMAIL)) return;
  foreach ([1.0 => 'atteint : l’IA est en pause jusqu’au 1er du mois prochain', 0.8 => 'à 80 % : les réponses passent sur des modèles moins chers'] as $seuil => $quoi)
    if ($avant < $seuil && $apres >= $seuil) {
      ami_mail($a, 'Ami des mots : budget IA ' . ($seuil >= 1 ? 'atteint' : 'à 80 %'),
        'Le budget IA du mois (' . number_format(ami_ia_plafond(), 2, ',', ' ') . ' $) est ' . $quoi . '. Dépense estimée : '
        . number_format(ami_ia_depense_mois(), 2, ',', ' ') . " $.\nLe plafond se règle dans le coin admin du serveur, section « Budget IA ».");
      return;
    }
}
function ami_ia_regler_plafond(PDO $db, $valeur): bool {
  if (!is_numeric($valeur)) return false;
  $p = round(max(0.0, min(10000.0, (float) $valeur)), 2);
  $mysql = $db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql';
  $db->prepare('INSERT INTO ami_publications (cle, contenu, maj) VALUES (?, ?, ?) ' . ($mysql ? 'ON DUPLICATE KEY UPDATE contenu = VALUES(contenu), maj = VALUES(maj)' : 'ON CONFLICT(cle) DO UPDATE SET contenu = excluded.contenu, maj = excluded.maj'))
    ->execute(['ia_budget', json_encode(['plafond' => $p]), ami_maintenant()]);
  return true;
}

// ── Réponses déjà faites, gardées 30 jours : seulement pour les demandes sans rien de personnel (ex. « réexplique cette notion »). ──
function ami_ia_cache_table(PDO $db): bool {
  static $ok = null;
  if ($ok !== null) return $ok;
  try { $db->exec('CREATE TABLE IF NOT EXISTS ami_ia_cache (cle CHAR(64) NOT NULL PRIMARY KEY, texte TEXT NOT NULL, cree DATETIME NOT NULL)'); $ok = true; }
  catch (Throwable $e) { $ok = false; }
  return $ok;
}
function ami_ia_cache_lire(string $cle): ?string {
  try { $db = ami_db(); if (!ami_ia_cache_table($db)) return null;
    $t = ami_val($db, 'SELECT texte FROM ami_ia_cache WHERE cle = ? AND cree >= ?', [$cle, gmdate('Y-m-d H:i:s', time() - 30 * 86400)]);
    return is_string($t) && $t !== '' ? $t : null;
  } catch (Throwable $e) { return null; }
}
function ami_ia_cache_ecrire(string $cle, string $texte): void {
  try { $db = ami_db(); if (!ami_ia_cache_table($db)) return;
    $mysql = $db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql';
    $db->prepare('INSERT INTO ami_ia_cache (cle, texte, cree) VALUES (?, ?, ?) ' . ($mysql ? 'ON DUPLICATE KEY UPDATE texte = VALUES(texte), cree = VALUES(cree)' : 'ON CONFLICT(cle) DO UPDATE SET texte = excluded.texte, cree = excluded.cree'))
      ->execute([$cle, $texte, ami_maintenant()]);
    if (random_int(1, 100) === 1) $db->prepare('DELETE FROM ami_ia_cache WHERE cree < ?')->execute([gmdate('Y-m-d H:i:s', time() - 30 * 86400)]);
  } catch (Throwable $e) {}
}
