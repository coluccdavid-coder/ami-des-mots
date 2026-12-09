// Ami des mots — v6.79 : « Est-ce prêt à publier ? » Liste ce qui bloque encore une ouverture au public et ce qui est réellement activé.
// Usage : npm run publication            (rapport)
//         npm run publication -- --strict (code de sortie 1 s'il reste un point bloquant)
// Ne modifie rien. Ne lit aucun secret (seulement les réglages publics et legal.html).
'use strict';
const fs = require('fs'), path = require('path'), ICI = path.join(__dirname, '..');
const lire = f => fs.readFileSync(path.join(ICI, f), 'utf8');
const bloquants = [], infos = [];

// 1. Mentions légales : chaque passage encore surligné « à compléter ».
// v13.48 : la légende du début (« Les passages surlignés… », classe « a-completer legende ») n’est pas un trou ; on la compte à part pour que le total
// corresponde à un comptage manuel des balises (18 balises = 17 passages + 1 légende). Les passages identiques sont regroupés (× n).
const legal = lire('legal.html'), balises = [...legal.matchAll(/<span class="a-completer( legende)?">([\s\S]*?)<\/span>/g)];
const trous = balises.filter(m => !m[1]).map(m => m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()), legendes = balises.length - trous.length;
const groupes = [...trous.reduce((acc, t) => acc.set(t, (acc.get(t) || 0) + 1), new Map())];
if(trous.length) bloquants.push('Mentions légales et confidentialité (legal.html) : ' + trous.length + ' passage(s) à compléter (' + balises.length + ' balises surlignées dont ' + legendes + ' légende non comptée), puis relecture par un juriste :\n' + groupes.map(([t, n]) => '     · ' + t + (n > 1 ? ' (× ' + n + ')' : '')).join('\n'));

// 2. Réglages publics : ce qui est réellement allumé.
global.window = {}; eval(lire('js/config-site.js')); const C = global.window.CONFIG_JEU || {};
const serveur = !!String(C.SERVEUR || '').trim();
infos.push('Serveur : ' + (serveur ? C.SERVEUR + ' (aide aux devoirs par IA, veille des programmes, salon en direct, plumes : possibles)' : 'aucun → pas d’IA (aide aux devoirs : méthode locale seulement), pas de salon en direct, pas de veille, pas d’abonnement'));
infos.push('Paiement : ' + (C.MODE_PAYANT ? 'ACTIVÉ' : 'désactivé (tout est gratuit)'));
const caches = [['VILLAGE_CACHE', 'village (2D et 3D)'], ['MOTS_CITY_CACHE', 'Mots City'], ['VOIX_COUPEES', 'commentaires vocaux de Plumo'], ['BOUCHE_CACHE', 'animation « comment la bouche fait ce mot »']].filter(([k]) => C[k]).map(([, n]) => n);
infos.push('Fonctions masquées par la configuration (rien n’est supprimé) : ' + (caches.length ? caches.join(', ') : 'aucune'));
infos.push('Ouverture : ' + (C.OUVRIR_MATIERES ? 'sur la table des matières' : 'sur l’accueil des jeux'));
infos.push('→ Captures d’écran, fiche de boutique et textes de présentation doivent montrer exactement cela.');

// 3. Mineurs et IA (v12.30, audit) : on vérifie les RÉGLAGES EFFECTIFS et le code qui décide, pas seulement des noms.
//    a) l'appli : ACCORD_PARENT doit valoir true ; avec un serveur, seul l'état « actif » renvoyé par le serveur compte ;
//    b) le serveur : ami_exiger_accord_parent() refuse sans accord « actif », et aucun réglage ne peut la couper ;
//    c) chaque point d'entrée qui envoie le travail ou un texte libre de l'enfant à l'IA l'appelle, AVANT l'appel à l'IA ;
//    d) le test de comportement (tests/accord-ia.test.js : vrai serveur PHP, vraies requêtes) existe et fait partie de npm test.
{
  const avant = bloquants.length, lib = lire('serveur-php/lib.php'), dev = lire('js/mod-devoirs.js');
  const a = lib.indexOf('function ami_exiger_accord_parent'), fn = a < 0 ? '' : lib.slice(a, lib.indexOf('\n}', a));
  if(C.ACCORD_PARENT !== true) bloquants.push('js/config-site.js : ACCORD_PARENT doit valoir true (l’IA ne doit recevoir le travail d’un enfant qu’avec l’accord d’un parent).');
  if(!/avecAccordServeur\(\) \? statut\(\) === 'actif'/.test(dev)) bloquants.push('js/mod-devoirs.js : avec un serveur, l’accord affiché doit venir du serveur (statut « actif »), pas d’un booléen local.');
  if(!fn || /accord_parent_obligatoire|\breturn;/.test(fn) || !/ami_accord_parent_ok\(/.test(fn) || !/'accord_parent'\], 403/.test(fn))
    bloquants.push('serveur-php/lib.php : ami_exiger_accord_parent() doit refuser (403) sans accord confirmé, sans aucun réglage qui la coupe.');
  if(!/=== 'actif'/.test(lib)) bloquants.push('serveur-php/lib.php : seul un accord au statut « actif » (confirmé par e-mail) doit compter.');
  const appel = { devoirs:'ami_exiger_accord_parent($d)', correction:'ami_exiger_accord_parent($d)', copie:'ami_exiger_accord_parent($d)', controle:'ami_exiger_accord_parent($d)',
    'verif-controle':'ami_exiger_accord_parent($d)', 'lecon-photo':'ami_exiger_accord_parent($d)', lecon:'ami_exiger_accord_si_texte($d, $question)', orientation:'ami_exiger_accord_si_texte($d, $question)' };
  for(const [f, g] of Object.entries(appel)){ const s = lire('serveur-php/' + f + '.php'), i = s.indexOf(g), k = s.indexOf('ami_claude(');
    if(i < 0 || k < 0 || i > k) bloquants.push('serveur-php/' + f + '.php : ' + g + ' doit être appelé avant l’appel à l’IA.'); }
  const pkg = JSON.parse(lire('package.json'));
  if(!fs.existsSync(path.join(ICI, 'tests/accord-ia.test.js')) || !/tests\/accord-ia\.test\.js/.test(pkg.scripts.test || ''))
    bloquants.push('tests/accord-ia.test.js (refus réel sans accord, sur un vrai serveur PHP) doit exister et faire partie de npm test.');
  if(bloquants.length === avant) infos.push('Mineurs et IA : devoirs, copies, contrôles, photos, correction de texte et questions libres ne partent à l’IA qu’avec l’accord d’un parent confirmé par e-mail et vérifié par le serveur (v12.30). Preuve : npm test (tests/accord-ia.test.js).');
}
infos.push('⚠️ Ce script lit le dépôt, pas le serveur en ligne : après déploiement, ouvre https://<ton-site>/serveur/etat.php et vérifie « accord_parent_obligatoire »: true.');
if(/Durée de conservation chez Anthropic : à vérifier/.test(legal)) bloquants.push('Durée de conservation des devoirs chez le fournisseur d’IA : à vérifier dans le contrat et à écrire dans legal.html avant d’allumer l’aide par IA.');

// 4. Ce que ce script ne peut pas vérifier : à faire à la main.
const aFaire = ['Tests automatiques complets : npm install puis npm run verifier (et npm run test:serveur avec PHP + MariaDB).',
  'Essais sur de vrais appareils : petit téléphone Android, tablette, iPhone (navigateur), ordinateur ; hors connexion ; connexion lente ; reprise après fermeture ; six profils ; changement de langue ; voix.',
  'Accessibilité : clavier seul, lecteur d’écran, contraste, taille du texte.',
  'Serveur déployé : HTTPS, config.php hors du dossier public, sauvegardes de la base, journaux, limites de requêtes ; test d’intrusion par un tiers si possible.',
  'Relecture juridique (mineurs, données, IA, boutique) avant l’ouverture.'];

console.log('\n=== Ami des mots — prêt à publier ? ===\n');
console.log('Ce qui est activé :'); infos.forEach(x => console.log('  • ' + x));
console.log('\nPoints bloquants (' + bloquants.length + ') :'); bloquants.length ? bloquants.forEach(x => console.log('  ✘ ' + x)) : console.log('  ✔ aucun');
console.log('\nÀ vérifier à la main :'); aFaire.forEach(x => console.log('  ☐ ' + x));
console.log('\nVoir docs/AVANT-PUBLICATION.md.\n');
if(process.argv.includes('--strict') && bloquants.length) process.exit(1);
