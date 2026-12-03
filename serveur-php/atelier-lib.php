<?php
// Ami des mots — v12.28 : 🧪 ATELIER IA du coin admin.
// L'administrateur demande un chapitre (matière, niveau jusqu'à « expert », sujet). Claude cherche sur le web (outil de recherche
// de l'API, sources citées), puis rédige une LEÇON complète et 20 à 40 QUESTIONS à choix multiple avec leurs vannes.
// Le résultat devient une proposition de la veille (sorte « questions ») : RIEN n'arrive dans le jeu sans un clic « Publier »
// dans le coin admin, après relecture. Le jeu revérifie encore tout (format, longueurs, vannes passées au juge de Plumo).
// Les demandes attendent dans la table ami_atelier ; elles sont traitées par « php atelier.php » (tâche planifiée)
// ou par le bouton « Lancer maintenant » du coin admin.
declare(strict_types=1);

const ATELIER_CLASSES = ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle', 'Sup', 'expert'];
const ATELIER_NIVEAUX = [
  '6e' => 'élève de 6e (11 ans)', '5e' => 'élève de 5e', '4e' => 'élève de 4e', '3e' => 'élève de 3e (brevet)',
  '2nde' => 'élève de seconde', '1re' => 'élève de première', 'Tle' => 'élève de terminale (bac)',
  'Sup' => 'étudiant du supérieur (licence, classes préparatoires, écoles)',
  'expert' => 'niveau expert : celui des chercheurs, ingénieurs, médecins et grands professionnels du domaine (master, doctorat, pratique du métier)'
];
const SYSTEME_ATELIER = "Tu es un professeur-chercheur qui écrit pour « Ami des mots », une application éducative francophone.\n"
  . "On te demande un chapitre complet sur un sujet précis, à un niveau donné. Utilise la recherche web pour vérifier les faits, les définitions, "
  . "les formules, les dates et l'état actuel des connaissances, en privilégiant les sources sérieuses (institutions, universités, revues, manuels, "
  . "organismes officiels, encyclopédies reconnues). N'invente jamais un fait, une formule, une date ou une source.\n"
  . "Tu rédiges en français : 1) une LEÇON (l'essentiel, un exemple corrigé pas à pas, la méthode, les pièges, une petite vanne bienveillante) ; "
  . "2) des QUESTIONS à choix multiple : une seule bonne réponse, exacte et vérifiable ; trois mauvaises réponses qui sont des erreurs typiques, plausibles, "
  . "jamais farfelues ; pour chaque mauvaise réponse, une « vanne » : une phrase courte, drôle et bienveillante qui taquine la confusion (jamais la personne) "
  . "et met sur la voie ; une « règle » d'une phrase qui rappelle la notion. Varie les types de questions (définition, calcul, raisonnement, application, "
  . "cas concret, histoire des idées, erreur à repérer). Au niveau expert, va au niveau des spécialistes : théorèmes, modèles, méthodes, ordres de grandeur, "
  . "travaux et découvertes de référence.\n"
  . "Aucune insulte, aucune violence, rien sur le physique, la famille, l'origine ou la religion. Pas de conseil médical personnel.\n"
  . "Réponds à la fin par UN SEUL objet JSON valide, sans texte après, de la forme :\n"
  . '{"nom":"titre court du chapitre","fiche":{"titre":"…","essentiel":["…"],"exemple":{"enonce":"…","etapes":["…"]},"methode":["…"],"pieges":["…"],"vanne":"…"},'
  . '"questions":[{"q":"énoncé","bon":"bonne réponse","faux":[["leurre","vanne"],["leurre","vanne"],["leurre","vanne"]],"regle":"…"}],'
  . '"sources":[{"titre":"…","url":"https://…"}]}';

function atelier_cfg(string $k, $defaut) { return ami_config()[$k] ?? $defaut; }

// ── Demande depuis le coin admin ──
function atelier_demander(PDO $db, array $d): string {
  $mat = strtolower(trim((string) ($d['matiere'] ?? '')));
  $classe = (string) ($d['classe'] ?? '');
  $sujet = mb_substr(trim(preg_replace('/\s+/u', ' ', strip_tags((string) ($d['sujet'] ?? '')))), 0, 300);
  $nb = max(10, min(40, (int) ($d['nb'] ?? 20)));
  $web = !empty($d['web']) ? 1 : 0;
  if (!preg_match('/^[a-z][a-z0-9-]{0,30}$/', $mat)) return '⚠️ Matière invalide (identifiant du jeu, par exemple « mathematicien », « geneticien », « svt », « medecine »).';
  if (!in_array($classe, ATELIER_CLASSES, true)) return '⚠️ Niveau invalide.';
  if (mb_strlen($sujet) < 4) return '⚠️ Décris le sujet en quelques mots.';
  $max = max(1, (int) atelier_cfg('atelier_par_jour', 10));
  $n = (int) ami_val($db, 'SELECT COUNT(*) FROM ami_atelier WHERE cree >= ?', [gmdate('Y-m-d 00:00:00')]);
  if ($n >= $max) return '⚠️ Limite atteinte : ' . $max . ' demandes par jour (réglage atelier_par_jour).';
  $db->prepare("INSERT INTO ami_atelier (matiere, classe, sujet, nb, web, statut, detail, veille_id, cree, fait) VALUES (?, ?, ?, ?, ?, 'en_attente', '', NULL, ?, NULL)")
    ->execute([$mat, $classe, $sujet, $nb, $web, ami_maintenant()]);
  return '✅ Demande enregistrée. Lance-la avec « Lancer maintenant », ou attends la tâche planifiée (php atelier.php).';
}

// Dernier objet JSON de la réponse (l'IA peut écrire avant, pendant ses recherches).
function atelier_extraire_json(string $t): ?array {
  $b = strrpos($t, '}'); if ($b === false) return null;
  for ($a = strpos($t, '{'); $a !== false && $a < $b; $a = strpos($t, '{', $a + 1)) {
    $d = json_decode(substr($t, $a, $b - $a + 1), true);
    if (is_array($d) && isset($d['questions'])) return $d;
  }
  return null;
}

// Leçon : seulement des champs courts et attendus.
function atelier_nettoyer_fiche($f): ?array {
  if (!is_array($f)) return null;
  $t = 'veille_txt'; $l = fn($x, $n, $m) => veille_liste($x, $n, $m);
  $fiche = ['titre' => $t($f['titre'] ?? '', 100), 'essentiel' => $l($f['essentiel'] ?? [], 10, 400),
    'exemple' => ['enonce' => $t($f['exemple']['enonce'] ?? '', 400), 'etapes' => $l($f['exemple']['etapes'] ?? [], 10, 300)],
    'methode' => $l($f['methode'] ?? [], 8, 300), 'pieges' => $l($f['pieges'] ?? [], 8, 300), 'vanne' => $t($f['vanne'] ?? '', 200)];
  return $fiche['titre'] !== '' && count($fiche['essentiel']) >= 2 ? $fiche : null;
}
function atelier_nettoyer_sources($s): array {
  $r = [];
  foreach (array_slice(is_array($s) ? $s : [], 0, 15) as $x) {
    $u = is_array($x) ? (string) ($x['url'] ?? '') : '';
    if (!preg_match('#^https://[a-z0-9.-]+\.[a-z]{2,}(/[^\s"<>]*)?$#i', $u)) continue;
    $r[] = ['titre' => veille_txt($x['titre'] ?? $u, 120) ?: $u, 'url' => mb_substr($u, 0, 400)];
  }
  return $r;
}

// ── Traitement : une ou plusieurs demandes en attente ──
function atelier_traiter(PDO $db, int $max = 1): array {
  $journal = [];
  if ((ami_config()['anthropic_cle'] ?? '') === '') return ['✘ Clé Claude absente (anthropic_cle) : l’atelier ne peut rien rédiger.'];
  $l = $db->query("SELECT * FROM ami_atelier WHERE statut = 'en_attente' ORDER BY id LIMIT " . max(1, min(5, $max)))->fetchAll();
  if (!$l) return ['= Aucune demande en attente.'];
  foreach ($l as $d) {
    $id = (int) $d['id'];
    $db->prepare("UPDATE ami_atelier SET statut = 'en_cours' WHERE id = ? AND statut = 'en_attente'")->execute([$id]);
    $consigne = "Matière (identifiant du jeu) : {$d['matiere']}\nNiveau : " . (ATELIER_NIVEAUX[$d['classe']] ?? $d['classe'])
      . "\nSujet du chapitre : {$d['sujet']}\nNombre de questions : {$d['nb']}\n"
      . ((int) $d['web'] ? "Fais d'abord tes recherches sur le web, puis rédige. Cite tes sources dans « sources »." : "Rédige à partir de tes connaissances, sans inventer ; « sources » peut citer des ouvrages ou sites de référence.");
    $outils = (int) $d['web'] ? [['type' => (string) atelier_cfg('atelier_outil_web', 'web_search_20250305'), 'name' => 'web_search', 'max_uses' => max(1, min(20, (int) atelier_cfg('atelier_recherches', 8)))]] : [];
    $rep = ami_claude(SYSTEME_ATELIER, [['type' => 'text', 'text' => $consigne]], (string) atelier_cfg('atelier_modele', 'claude-opus-5-5'), 20000, 600, $outils);
    $p = $rep === null ? null : atelier_extraire_json($rep);
    $src = ['systeme' => 'fr', 'matiere' => $d['matiere'], 'classe' => $d['classe'], 'url' => ''];
    $sources = atelier_nettoyer_sources($p['sources'] ?? []);
    $src['url'] = $sources[0]['url'] ?? 'atelier';
    $prop = $p ? veille_nettoyer_questions($src, $p, (string) ($p['nom'] ?? $d['sujet']), 40) : null;
    if (!$prop) {
      $why = $rep === null ? ami_claude_detail() : 'réponse inutilisable (moins de 10 questions valides)';
      $db->prepare("UPDATE ami_atelier SET statut = 'erreur', detail = ?, fait = ? WHERE id = ?")->execute([mb_substr($why, 0, 200), ami_maintenant(), $id]);
      $journal[] = "✘ demande $id : $why"; continue;
    }
    $prop['fiche'] = atelier_nettoyer_fiche($p['fiche'] ?? null);
    $prop['sources'] = $sources; $prop['atelier'] = $id; $prop['sujet'] = $d['sujet'];
    $db->prepare('INSERT INTO ami_veille (sorte, classe, source, empreinte_source, proposition, statut, cree, decide) VALUES (?, ?, ?, ?, ?, ?, ?, NULL)')
      ->execute(['questions', $d['classe'], $src['url'], hash('sha256', 'atelier|' . $id . '|' . microtime(true)), json_encode($prop, JSON_UNESCAPED_UNICODE), 'a_valider', ami_maintenant()]);
    $vid = (int) $db->lastInsertId();
    $db->prepare("UPDATE ami_atelier SET statut = 'fait', detail = ?, veille_id = ?, fait = ? WHERE id = ?")
      ->execute([count($prop['questions']) . ' questions' . ($prop['fiche'] ? ' + leçon' : '') . ', ' . count($sources) . ' sources', $vid, ami_maintenant(), $id]);
    $journal[] = "✔ demande $id : « {$prop['nom']} », " . count($prop['questions']) . ' questions à valider';
  }
  return $journal;
}
