<?php
// Ami des mots — v12.28 : 🧪 Atelier IA — traite les demandes faites dans le coin admin (voir atelier-lib.php).
// Lancer : php atelier.php   (tâche planifiée, par exemple toutes les 15 minutes)
//      ou : https://…/serveur/atelier.php avec l'en-tête « X-Veille-Jeton: <veille_jeton> » (même jeton que la veille).
// Rien n'est publié : chaque chapitre rédigé attend la validation dans le coin admin.
declare(strict_types=1);
require __DIR__ . '/lib.php';
require __DIR__ . '/veille-publier.php';
require __DIR__ . '/atelier-lib.php';
set_time_limit(1800); ignore_user_abort(true);
if (PHP_SAPI !== 'cli') {
  $j = (string) ($_SERVER['HTTP_X_VEILLE_JETON'] ?? $_GET['jeton'] ?? ''); $attendu = (string) (ami_config()['veille_jeton'] ?? '');
  if ($attendu === '' || !hash_equals($attendu, $j)) ami_json(['erreur' => 'interdit'], 403);
  header('Content-Type: text/plain; charset=utf-8');
}
echo implode("\n", atelier_traiter(ami_db(), (int) (ami_config()['atelier_par_passage'] ?? 2))), "\n";
