<?php
// Ami des mots — v10.62 bis : ÉTAT DU SERVEUR, pour vérifier une installation depuis un navigateur :
//   https://ami-des-mots.fr/serveur/etat.php
// Ne montre que des oui/non et des noms de tables : aucun mot de passe, aucune clé, aucun chemin, aucune donnée d'élève.
declare(strict_types=1);
require __DIR__ . '/lib.php';
header('Cache-Control: no-store');
$cfg = ami_config();   // répond { erreur:'non_configure' } si config-ami.php est introuvable
$r = [
  'php' => PHP_VERSION,
  'config' => true,
  'cle_ia' => ($cfg['anthropic_cle'] ?? '') !== '',
  'modele_devoirs' => (string) ($cfg['anthropic_modele_devoirs'] ?? ($cfg['anthropic_modele'] ?? '')),
  'modele_lecon' => (string) ($cfg['anthropic_modele_lecon'] ?? ($cfg['anthropic_modele_devoirs'] ?? ($cfg['anthropic_modele'] ?? ''))),
  'modele_lecon_fort' => (string) ($cfg['anthropic_modele_lecon_fort'] ?? 'claude-opus-5-5'),
  'curl' => function_exists('curl_init'),
  'mbstring' => function_exists('mb_substr'),
  'openssl' => function_exists('openssl_sign'),
  'origines' => count((array) ($cfg['origines'] ?? [])),
  'accord_parent_obligatoire' => true,   // v12.30 : toujours exigé (lib.php), quel que soit le réglage
  'limite_envoi' => ini_get('post_max_size'),
  'memoire' => ini_get('memory_limit'),
];
try {
  $db = ami_db(); $r['base'] = true;
  ami_ia_table($db); ami_ia_cache_table($db);   // v15.41 : créées toutes seules si besoin
  $r['ia_en_pause'] = ami_ia_part() >= 1;   // v15.41 : vrai seulement si le budget du mois est épuisé (les montants restent dans l’admin)
  $attendues = [];
  if (is_file(__DIR__ . '/schema.sql') && preg_match_all('/CREATE TABLE IF NOT EXISTS (\w+)/', (string) file_get_contents(__DIR__ . '/schema.sql'), $m)) $attendues = array_values(array_unique($m[1]));
  $presentes = array_map('strval', $db->query('SHOW TABLES')->fetchAll(PDO::FETCH_COLUMN));
  $r['tables_manquantes'] = array_values(array_diff($attendues, $presentes));
} catch (Throwable $e) {
  $r['base'] = false; $r['erreur_base'] = (new ReflectionClass($e))->getShortName() . ' ' . $e->getCode();
}
$r['pret'] = $r['cle_ia'] && $r['curl'] && $r['base'] && empty($r['tables_manquantes']);
ami_json($r);
