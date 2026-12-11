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

// v13.74 : 📄 chapitre « comme en vrai » d'après les documents d'une classe (cours, contrôle, sujet et corrigé), déposés dans le
// coin admin. Les fichiers restent dans la base le temps du traitement, puis sont effacés : rien n'est gardé, rien n'est publié.
const SYSTEME_ATELIER_DOC = "Tu es un professeur qui écrit pour « Ami des mots », une application éducative francophone.\n"
  . "On te donne de vrais documents d'une classe : cours, exercices, contrôle, sujet d'examen blanc, parfois avec leur corrigé. "
  . "Tu fabriques un ENTRAÎNEMENT « comme en vrai » : des questions JUMELLES de celles des documents (mêmes notions, mêmes types de questions, "
  . "même niveau, mêmes méthodes et même rédaction que la classe), avec d'AUTRES nombres, d'autres exemples et d'autres formulations. "
  . "Ne recopie pas les exercices tels quels, sauf les définitions et théorèmes du cours. Un texte littéraire étudié peut être cité par courts extraits.\n"
  . "Refais toi-même chaque calcul. Si un corrigé fourni contient une erreur ou un oubli (par exemple une solution manquante), ne la reprends pas : "
  . "signale-la dans « remarques ».\n"
  . "Ne reprends AUCUN nom de personne (élève, professeur), de classe ni d'établissement figurant sur les documents.\n"
  . "Tu rédiges en français : 1) une LEÇON qui reprend le cours et la méthode de la classe (l'essentiel, un exemple corrigé pas à pas, la méthode, "
  . "les pièges, une petite vanne bienveillante) ; 2) des QUESTIONS à choix multiple : une seule bonne réponse, exacte et vérifiable ; trois mauvaises "
  . "réponses qui sont des erreurs typiques, plausibles ; pour chaque mauvaise réponse, une « vanne » : une phrase courte, drôle et bienveillante qui "
  . "taquine la confusion (jamais la personne) et met sur la voie ; une « règle » d'une phrase qui rappelle la notion.\n"
  . "Aucune insulte, aucune violence, rien sur le physique, la famille, l'origine ou la religion.\n"
  . "Réponds à la fin par UN SEUL objet JSON valide, sans texte après, de la forme :\n"
  . '{"nom":"titre court du chapitre","fiche":{"titre":"…","essentiel":["…"],"exemple":{"enonce":"…","etapes":["…"]},"methode":["…"],"pieges":["…"],"vanne":"…"},'
  . '"questions":[{"q":"énoncé","bon":"bonne réponse","faux":[["leurre","vanne"],["leurre","vanne"],["leurre","vanne"]],"regle":"…"}],'
  . '"remarques":["erreur ou oubli repéré dans un corrigé, s\'il y en a"],"sources":[]}';
const ATELIER_DOC_MAX = 5;   // fichiers par demande

// Fichiers déposés (champ « docs[] ») : PDF ou photo (JPEG, PNG, WebP), reconnus par leur contenu et non par leur nom.
// Renvoie [liste de ['mime', 'nom', 'donnees']] ou un message d'erreur.
function atelier_docs_recus($f) {
  if (!is_array($f) || !isset($f['name'])) return [];
  $noms = (array) $f['name']; $tmp = (array) ($f['tmp_name'] ?? []); $err = (array) ($f['error'] ?? []); $tailles = (array) ($f['size'] ?? []);
  $max = max(1, (int) atelier_cfg('atelier_doc_mo', 8)) * 1024 * 1024; $r = [];
  foreach ($noms as $i => $nom) {
    $e = (int) ($err[$i] ?? UPLOAD_ERR_NO_FILE);
    if ($e === UPLOAD_ERR_NO_FILE) continue;
    if ($e === UPLOAD_ERR_INI_SIZE || $e === UPLOAD_ERR_FORM_SIZE || (int) ($tailles[$i] ?? 0) > $max) return '⚠️ « ' . mb_substr((string) $nom, 0, 60) . ' » est trop lourd (' . (int) atelier_cfg('atelier_doc_mo', 8) . ' Mo au plus ; réglages atelier_doc_mo et upload_max_filesize).';
    if ($e !== UPLOAD_ERR_OK || !is_uploaded_file((string) ($tmp[$i] ?? ''))) return '⚠️ Le fichier « ' . mb_substr((string) $nom, 0, 60) . ' » n’a pas été reçu.';
    $d = (string) file_get_contents((string) $tmp[$i]);
    $mime = atelier_doc_type($d);
    if ($mime === '') return '⚠️ « ' . mb_substr((string) $nom, 0, 60) . ' » : seuls les PDF et les photos (JPEG, PNG, WebP) sont acceptés.';
    if (count($r) >= ATELIER_DOC_MAX) return '⚠️ ' . ATELIER_DOC_MAX . ' fichiers au plus par demande.';
    $r[] = ['mime' => $mime, 'nom' => mb_substr(preg_replace('/[^\p{L}\p{N} ._()-]/u', '', (string) $nom), 0, 120), 'donnees' => $d];
  }
  return $r;
}
// Type d'après les premiers octets du fichier.
function atelier_doc_type(string $d): string {
  if (strncmp($d, '%PDF-', 5) === 0) return 'application/pdf';
  if (strncmp($d, "\xFF\xD8\xFF", 3) === 0) return 'image/jpeg';
  if (strncmp($d, "\x89PNG\r\n\x1A\n", 8) === 0) return 'image/png';
  if (strncmp($d, 'RIFF', 4) === 0 && substr($d, 8, 4) === 'WEBP') return 'image/webp';
  return '';
}
// Blocs de contenu de l'API Claude pour les documents d'une demande.
function atelier_blocs_docs(array $docs): array {
  $b = [];
  foreach ($docs as $x) {
    $src = ['type' => 'base64', 'media_type' => (string) $x['mime'], 'data' => base64_encode((string) $x['donnees'])];
    $b[] = $x['mime'] === 'application/pdf' ? ['type' => 'document', 'source' => $src, 'title' => (string) $x['nom']] : ['type' => 'image', 'source' => $src];
  }
  return $b;
}

function atelier_cfg(string $k, $defaut) { return ami_config()[$k] ?? $defaut; }

// ── Demande depuis le coin admin ──
function atelier_demander(PDO $db, array $d, $fichiers = null): string {
  $docs = atelier_docs_recus($fichiers);
  if (is_string($docs)) return $docs;
  $mat = strtolower(trim((string) ($d['matiere'] ?? '')));
  $classe = (string) ($d['classe'] ?? '');
  $sujet = mb_substr(trim(preg_replace('/\s+/u', ' ', strip_tags((string) ($d['sujet'] ?? '')))), 0, 300);
  $nb = max(10, min(40, (int) ($d['nb'] ?? 20)));
  $web = !empty($d['web']) ? 1 : 0;
  if (!preg_match('/^[a-z][a-z0-9-]{0,30}$/', $mat)) return '⚠️ Matière invalide (identifiant du jeu, par exemple « mathematicien », « geneticien », « svt », « medecine »).';
  if (!in_array($classe, ATELIER_CLASSES, true)) return '⚠️ Niveau invalide.';
  if ($docs && mb_strlen($sujet) < 4) $sujet = 'D’après les documents de la classe';
  if (mb_strlen($sujet) < 4) return '⚠️ Décris le sujet en quelques mots.';
  $max = max(1, (int) atelier_cfg('atelier_par_jour', 10));
  $n = (int) ami_val($db, 'SELECT COUNT(*) FROM ami_atelier WHERE cree >= ?', [gmdate('Y-m-d 00:00:00')]);
  if ($n >= $max) return '⚠️ Limite atteinte : ' . $max . ' demandes par jour (réglage atelier_par_jour).';
  $db->prepare("INSERT INTO ami_atelier (matiere, classe, sujet, nb, web, statut, detail, veille_id, cree, fait) VALUES (?, ?, ?, ?, ?, 'en_attente', '', NULL, ?, NULL)")
    ->execute([$mat, $classe, $sujet, $nb, $docs ? 0 : $web, ami_maintenant()]);
  if ($docs) { $aid = (int) $db->lastInsertId();
    try { $ins = $db->prepare('INSERT INTO ami_atelier_doc (atelier_id, mime, nom, donnees, cree) VALUES (?, ?, ?, ?, ?)');
      foreach ($docs as $x) { $ins->bindValue(1, $aid, PDO::PARAM_INT); $ins->bindValue(2, $x['mime']); $ins->bindValue(3, $x['nom']); $ins->bindValue(4, $x['donnees'], PDO::PARAM_LOB); $ins->bindValue(5, ami_maintenant()); $ins->execute(); } }
    catch (Throwable $x) { $db->prepare('DELETE FROM ami_atelier WHERE id = ?')->execute([$aid]); return '⚠️ Documents non enregistrés : relance schema.sql (table ami_atelier_doc) ou augmente max_allowed_packet de MySQL.'; }
    return '✅ Demande enregistrée avec ' . count($docs) . ' document(s). Lance-la avec « Lancer maintenant ». Les documents seront effacés après le traitement.'; }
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
    // v13.74 : documents déposés (effacés juste après l'appel, quel que soit le résultat).
    $docs = []; try { $q = $db->prepare('SELECT mime, nom, donnees FROM ami_atelier_doc WHERE atelier_id = ? ORDER BY id'); $q->execute([$id]); $docs = $q->fetchAll(); } catch (Throwable $x) { $docs = []; }
    if ($docs) $consigne = "Matière (identifiant du jeu) : {$d['matiere']}\nNiveau : " . (ATELIER_NIVEAUX[$d['classe']] ?? $d['classe'])
      . "\nPrécisions de l'administrateur : {$d['sujet']}\nNombre de questions : {$d['nb']}\n"
      . 'Documents de la classe joints : ' . implode(', ', array_map(fn($x) => $x['nom'], $docs)) . '. Fabrique l’entraînement « comme en vrai » à partir d’eux.';
    $outils = (int) $d['web'] ? [['type' => (string) atelier_cfg('atelier_outil_web', 'web_search_20250305'), 'name' => 'web_search', 'max_uses' => max(1, min(20, (int) atelier_cfg('atelier_recherches', 8)))]] : [];
    $rep = ami_claude($docs ? SYSTEME_ATELIER_DOC : SYSTEME_ATELIER, array_merge(atelier_blocs_docs($docs), [['type' => 'text', 'text' => $consigne]]), (string) atelier_cfg('atelier_modele', 'claude-opus-5-5'), 20000, 600, $docs ? [] : $outils);
    $avecDocs = (bool) $docs; $docs = [];   // les documents ne servent plus : on libère la mémoire et on les efface
    if ($avecDocs) $db->prepare('DELETE FROM ami_atelier_doc WHERE atelier_id = ?')->execute([$id]);
    $p = $rep === null ? null : atelier_extraire_json($rep);
    $src = ['systeme' => 'fr', 'matiere' => $d['matiere'], 'classe' => $d['classe'], 'url' => ''];
    $sources = atelier_nettoyer_sources($p['sources'] ?? []);
    $src['url'] = $sources[0]['url'] ?? 'atelier';
    $prop = $p ? veille_nettoyer_questions($src, $p, (string) ($p['nom'] ?? $d['sujet']), 40) : null;
    if (!$prop) {
      $why = $rep === null ? ami_claude_detail() : 'réponse inutilisable (moins de 10 questions valides)';
      if ($avecDocs) $why .= ' — documents effacés : redépose-les pour réessayer';
      $db->prepare("UPDATE ami_atelier SET statut = 'erreur', detail = ?, fait = ? WHERE id = ?")->execute([mb_substr($why, 0, 200), ami_maintenant(), $id]);
      $journal[] = "✘ demande $id : $why"; continue;
    }
    $prop['fiche'] = atelier_nettoyer_fiche($p['fiche'] ?? null);
    $prop['sources'] = $sources; $prop['atelier'] = $id; $prop['sujet'] = $d['sujet'];
    $prop['remarques'] = veille_liste($p['remarques'] ?? [], 6, 300); if ($avecDocs) $prop['comme_en_vrai'] = true;
    $db->prepare('INSERT INTO ami_veille (sorte, classe, source, empreinte_source, proposition, statut, cree, decide) VALUES (?, ?, ?, ?, ?, ?, ?, NULL)')
      ->execute(['questions', $d['classe'], $src['url'], hash('sha256', 'atelier|' . $id . '|' . microtime(true)), json_encode($prop, JSON_UNESCAPED_UNICODE), 'a_valider', ami_maintenant()]);
    $vid = (int) $db->lastInsertId();
    $db->prepare("UPDATE ami_atelier SET statut = 'fait', detail = ?, veille_id = ?, fait = ? WHERE id = ?")
      ->execute([count($prop['questions']) . ' questions' . ($prop['fiche'] ? ' + leçon' : '') . ', ' . count($sources) . ' sources', $vid, ami_maintenant(), $id]);
    $journal[] = "✔ demande $id : « {$prop['nom']} », " . count($prop['questions']) . ' questions à valider';
  }
  return $journal;
}
