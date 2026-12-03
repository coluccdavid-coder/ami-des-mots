<?php
// Ami des mots — v10.94 : 🧭 conseiller d'orientation de l'espace Grandes écoles — Plumo commente un profil (Claude, en direct).
// POST { classe, voie, specialites[], gouts[], vise, question?, langue, code? } → { texte }.
// Le profil est fait de choix dans des listes fermées (rien de personnel) ; seule la question est un texte libre, court,
// sans lien, adresse ni numéro. Coûte 1 plume par réponse si les plumes sont allumées. 20 réponses par jour au plus
// (réglable : orientation_par_jour). Les conseils renvoient toujours aux sites officiels et aux personnes (professeur principal, Psy-EN).
declare(strict_types=1);
require __DIR__ . '/lib.php';
ami_cors('POST');
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') ami_json(['erreur' => 'methode'], 405);
$cfg = ami_config();
if (($cfg['anthropic_cle'] ?? '') === '') ami_json(['erreur' => 'non_configure'], 503);
ami_limiter('orientation', 10, true);
const SYSTEME_ORIENTATION = "Tu es Plumo, le hibou prof d'« Ami des mots ». Un lycéen ou un étudiant français te décrit son profil (classe, voie, spécialités, goûts, objectif) et veut des idées d'orientation vers les grandes écoles et l'université (prépas, licences, doubles licences, Bachelors, BUT, licence portail santé à partir de la rentrée 2027).\n"
  . "Propose deux ou trois voies réalistes et adaptées à son profil, avec pour chacune : ce qu'on y fait, à qui elle convient, et comment on y candidate (Parcoursup en général).\n"
  . "Faits exacts uniquement : ne donne ni taux d'admission, ni dates, ni coefficients, ni classements que tu n'es pas sûr de connaître ; ces informations changent chaque année, renvoie vers les sites officiels des écoles, Parcoursup et l'Onisep.\n"
  . "Termine toujours en conseillant d'en parler avec son professeur principal ou un psychologue de l'Éducation nationale (Psy-EN), et d'aller aux journées portes ouvertes.\n"
  . "Ne décourage jamais : aucune voie n'est « trop dure » pour quelqu'un, mais sois honnête sur le travail demandé. Ne parle pas d'argent ni de la vie privée de l'élève.\n"
  . "Si la question n'a rien à voir avec l'orientation, ou parle de sujets personnels ou dangereux, ramène gentiment vers l'orientation et conseille d'en parler à un adulte de confiance.\n"
  . "Ton chaleureux, encourageant, un peu drôle, jamais moqueur. 14 phrases courtes au plus. Pas de markdown, pas de titres, pas de listes à puces, pas de lien. N'invente rien sur l'élève.";
// Listes fermées : tout ce qui n'y est pas est ignoré.
const ORI_CLASSES = ['2nde', '1re', 'Tle', 'Sup'];
const ORI_VOIES = ['generale' => 'voie générale', 'techno' => 'voie technologique', 'pro' => 'voie professionnelle', 'sup' => 'déjà dans le supérieur'];
const ORI_SPES = ['maths' => 'mathématiques', 'expertes' => 'maths expertes', 'pc' => 'physique-chimie', 'svt' => 'SVT', 'nsi' => 'NSI', 'si' => 'sciences de l’ingénieur',
  'ses' => 'SES', 'hggsp' => 'HGGSP', 'hlp' => 'HLP', 'llcer' => 'LLCER', 'sti2d' => 'STI2D', 'stl' => 'STL', 'st2s' => 'ST2S', 'stmg' => 'STMG'];
const ORI_GOUTS = ['maths' => 'les maths', 'physique' => 'la physique', 'info' => 'l’informatique', 'vivant' => 'le vivant et l’environnement', 'sante' => 'la santé et le soin',
  'ingenierie' => 'construire, concevoir', 'recherche' => 'la recherche', 'enseigner' => 'enseigner', 'langues' => 'les langues', 'international' => 'l’international'];
const ORI_VISES = ['x' => 'l’École polytechnique', 'ingenieur' => 'une école d’ingénieurs', 'ens' => 'une école normale supérieure', 'universite' => 'l’université (licence, master, doctorat)',
  'sante' => 'les études de santé', 'bachelor' => 'un Bachelor', 'indecis' => 'je ne sais pas encore'];
$d = ami_corps_json(4096);
$liste = fn($v, array $ok) => array_slice(array_values(array_unique(array_filter(is_array($v) ? $v : [], fn($x) => is_string($x) && isset($ok[$x])))), 0, 8);
$classe = in_array($d['classe'] ?? '', ORI_CLASSES, true) ? $d['classe'] : '';
$voie = is_string($d['voie'] ?? null) && isset(ORI_VOIES[$d['voie']]) ? $d['voie'] : '';
$vise = is_string($d['vise'] ?? null) && isset(ORI_VISES[$d['vise']]) ? $d['vise'] : 'indecis';
$spes = $liste($d['specialites'] ?? [], ORI_SPES); $gouts = $liste($d['gouts'] ?? [], ORI_GOUTS);
$question = mb_substr(trim(preg_replace('/\s+/u', ' ', str_replace(['<', '>', '{', '}'], '', (string) ($d['question'] ?? '')))), 0, 300);
$langue = in_array($d['langue'] ?? 'fr', ['fr', 'en', 'es', 'de', 'it', 'pt'], true) ? ($d['langue'] ?? 'fr') : 'fr';
if ($classe === '' || (!$spes && !$gouts)) ami_json(['erreur' => 'profil'], 400);
// Une question qui ressemble à un numéro, une adresse mail ou un lien n'est pas envoyée à l'IA.
if ($question !== '' && preg_match('~https?:|www\.|@|\d{6,}~i', $question)) ami_json(['erreur' => 'question'], 400);
ami_exiger_accord_si_texte($d, $question);   // v12.30 : la question de l'élève ne part qu'avec l'accord vérifié d'un parent
ami_quota_jour('O', (int) ($cfg['orientation_par_jour'] ?? 20), 1, 'quota', $d['appareil'] ?? null);
$garde = ami_credits_garde($d['code'] ?? '', 1);
$noms = ['fr' => 'français', 'en' => 'anglais', 'es' => 'espagnol', 'de' => 'allemand', 'it' => 'italien', 'pt' => 'portugais'];
$demande = "Classe : $classe" . ($voie !== '' ? ' (' . ORI_VOIES[$voie] . ')' : '')
  . "\nSpécialités ou série : " . ($spes ? implode(', ', array_map(fn($s) => ORI_SPES[$s], $spes)) : 'non précisé')
  . "\nCe que l'élève aime : " . ($gouts ? implode(', ', array_map(fn($g) => ORI_GOUTS[$g], $gouts)) : 'non précisé')
  . "\nCe qu'il vise : " . ORI_VISES[$vise]
  . ($question !== '' ? "\nSa question : $question" : '')
  . "\nÉcris en " . $noms[$langue] . '.';
$t = ami_claude(SYSTEME_ORIENTATION, [['type' => 'text', 'text' => $demande]], $cfg['anthropic_modele'] ?? 'claude-haiku-5-5', 800, 25);
$t = $t === null ? '' : trim(preg_replace('/[*#`]+/', '', $t));
if (mb_strlen($t) < 20 || preg_match('~https?:|www\.~i', $t)) { ami_credits_rembourser_garde($garde); ami_json(['erreur' => 'ia_indisponible', 'detail' => ami_claude_detail()], 502); }
ami_json(['texte' => mb_substr($t, 0, 1800)]);
