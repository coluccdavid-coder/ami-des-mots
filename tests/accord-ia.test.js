// Ami des mots — v12.30 : l'accord parental est VRAIMENT exigé par le serveur (audit v12.25).
// On lance le vrai serveur PHP (php -S) sur une base SQLite jetable, puis on appelle chaque point d'entrée qui envoie
// le travail ou un texte libre de l'enfant à l'IA :
//   1. sans accord          → refus 403 « accord_parent », avant tout appel à l'IA ;
//   2. accord « attente »   → refus 403 (seul un accord confirmé par e-mail compte) ;
//   3. accord « actif »     → plus de refus pour accord (la demande part vers l'IA, ici un faux serveur local).
// Une configuration qui dit 'accord_parent_obligatoire' => false ne doit RIEN changer.
// Sans PHP sur la machine, le test le dit et s'arrête en échec (code 1) : il ne se fait pas passer pour réussi.
'use strict';
const { spawn, spawnSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path'), http = require('http');
const RACINE = path.join(__dirname, '..'), SRV = path.join(RACINE, 'serveur-php');
let ok = 0, ko = 0;
const verifier = (c, m) => { if(c){ ok++; console.log('  ✔ ' + m); } else { ko++; console.log('  ✘ ' + m); } };

if(spawnSync('php', ['-v']).status !== 0){ console.log('✘ PHP absent : installe PHP (avec pdo_sqlite) pour lancer ce test.'); process.exit(1); }
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ami-accord-')), base = path.join(dir, 'base.sqlite');

// Faux service d'IA : répond toujours la même chose, et compte les appels reçus.
let appelsIA = 0;
const faux = http.createServer((req, res) => { let b = ''; req.on('data', x => b += x); req.on('end', () => { appelsIA++;
  res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify({ content:[{ type:'text', text:'{"note":12,"forts":["a"],"conseils":["b"],"corrige":"c","texte":"ok"}' }] })); }); });

const tables = `
CREATE TABLE ami_limites (empreinte TEXT, minute INTEGER, n INTEGER, PRIMARY KEY (empreinte, minute));
CREATE TABLE ami_vannes_appels (code TEXT, jour TEXT, n INTEGER, PRIMARY KEY (code, jour));
CREATE TABLE ami_accords_parent (appareil TEXT PRIMARY KEY, email_empreinte TEXT, statut TEXT, jeton TEXT, cree TEXT, maj TEXT);
CREATE TABLE ami_publications (cle TEXT PRIMARY KEY, contenu TEXT, maj TEXT);`;

const APPAREIL = 'testappareil_ABCDEFGHIJKLMNOP0123';   // format AMI_FORMAT_APPAREIL (24 à 64 caractères)
const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const TEXTE = 'Voici mon paragraphe pour la correction, il fait bien plus de vingt caractères.';
// Chaque point d'entrée qui reçoit le travail ou un texte libre de l'enfant, avec un corps valide.
const POINTS = [
  ['devoirs.php', { matiere:'maths', enonce:'Résous 2x + 3 = 7 et explique ta méthode.', langue:'fr' }],
  ['correction.php', { sorte:'francais', consigne:'Rédige un paragraphe.', texte:TEXTE, langue:'fr' }],
  ['copie.php', { sorte:'philo', sujet:'Le travail rend-il libre ?', texte:TEXTE.repeat(4), langue:'fr' }],
  ['controle.php', { matiere:'maths', lecons:[{ titre:'Équations', texte:TEXTE }], langue:'fr' }],
  ['lecon-photo.php', { matiere:'maths', images:[PNG], langue:'fr' }],
  ['verif-controle.php', { matiere:'maths', note:12, sur:20, fichiers:[PNG], langue:'fr' }],
  ['lecon.php', { matiere:'maths', niveau:'4e', chapitre:'Équations', points:['Une équation…'], exemples:['2x = 4 → x = 2'], question:'Pourquoi on divise par 2 ?', langue:'fr' }],
  ['orientation.php', { classe:'Tle', voie:'generale', specialites:['maths'], gouts:['sciences'], vise:'ingenieur', question:'Quelle prépa me conseilles-tu ?', langue:'fr' }]
];

function poster(port, f, corps){
  return new Promise(r => { const d = JSON.stringify(corps);
    const q = http.request({ host:'127.0.0.1', port, path:'/' + f, method:'POST', headers:{ 'Content-Type':'application/json', 'Content-Length':Buffer.byteLength(d), Origin:'http://localhost' } }, res => {
      let b = ''; res.on('data', x => b += x); res.on('end', () => { let j = null; try { j = JSON.parse(b); } catch(e){} r({ statut:res.statusCode, j, b }); }); });
    q.on('error', e => r({ statut:0, j:null, b:String(e) })); q.end(d); });
}
const attendre = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  await new Promise(r => faux.listen(0, '127.0.0.1', r)); const portIA = faux.address().port;
  const sql = spawnSync('php', ['-r', '$d = new PDO("sqlite:' + base + '"); foreach (explode(";", file_get_contents("php://stdin")) as $s) if (trim($s)) $d->exec($s);'], { input:tables });
  if(sql.status !== 0){ console.log('✘ Base SQLite impossible (pdo_sqlite manquant ?) : ' + sql.stderr); process.exit(1); }
  // Configuration de test : la clé ne sert qu'au faux service local. 'accord_parent_obligatoire' => false est volontaire :
  // depuis la v12.30, ce réglage ne doit plus pouvoir couper la protection.
  fs.writeFileSync(path.join(dir, 'config.php'), "<?php return ['db_dsn' => 'sqlite:" + base + "', 'anthropic_cle' => 'cle-de-test-locale', 'anthropic_api' => 'http://127.0.0.1:" + portIA + "', 'accord_parent_obligatoire' => false, 'origines' => ['http://localhost']];");
  const port = 18000 + Math.floor(Math.random() * 2000);
  const php = spawn('php', ['-S', '127.0.0.1:' + port, '-t', SRV], { env:Object.assign({}, process.env, { AMI_CONFIG:path.join(dir, 'config.php') }), stdio:'ignore' });
  try {
    for(let i = 0; i < 50; i++){ const r = await poster(port, 'etat.php', {}); if(r.statut) break; await attendre(100); }
    console.log('Accord parental exigé par le serveur (v12.30) :');
    const etat = await new Promise(r => http.get({ host:'127.0.0.1', port, path:'/etat.php' }, res => { let b = ''; res.on('data', x => b += x); res.on('end', () => { try { r(JSON.parse(b)); } catch(e){ r({}); } }); }).on('error', () => r({})));
    verifier(etat.accord_parent_obligatoire === true, 'etat.php annonce l’accord parental obligatoire, même avec « false » dans la configuration');
    const sqlite = (q, p) => spawnSync('php', ['-r', '$d = new PDO("sqlite:' + base + '"); $s = $d->prepare($argv[1]); $s->execute(json_decode($argv[2], true));', '--', q, JSON.stringify(p || [])]);
    const empreinte = require('crypto').createHash('sha256').update(APPAREIL).digest('hex');
    for(const [statut, accordAppli] of [[null, false], [null, true], ['attente', true]]){
      sqlite('DELETE FROM ami_accords_parent'); if(statut) sqlite("INSERT INTO ami_accords_parent (appareil, statut) VALUES (?, ?)", [empreinte, statut]);
      for(const [f, corps] of POINTS){ const avant = appelsIA; const r = await poster(port, f, Object.assign({}, corps, { appareil:APPAREIL, accord_parent:accordAppli }));
        verifier(r.statut === 403 && r.j && r.j.erreur === 'accord_parent' && appelsIA === avant,
          f + ' : refusé sans accord confirmé (accord serveur : ' + (statut || 'aucun') + ', l’appli dit ' + accordAppli + ') → ' + r.statut + ' ' + (r.j ? r.j.erreur : r.b.slice(0, 80))); } }
    // Accord confirmé : plus de refus pour accord parental.
    sqlite('DELETE FROM ami_accords_parent'); sqlite("INSERT INTO ami_accords_parent (appareil, statut) VALUES (?, ?)", [empreinte, 'actif']);
    for(const [f, corps] of POINTS){ const r = await poster(port, f, Object.assign({}, corps, { appareil:APPAREIL, accord_parent:true }));
      verifier(!(r.statut === 403 && r.j && r.j.erreur === 'accord_parent'), f + ' : accepté avec un accord confirmé (statut ' + r.statut + ')'); }
    // Les fonctions sans texte de l'enfant restent ouvertes : réexpliquer un chapitre sans question, conseil sur un profil sans question.
    sqlite('DELETE FROM ami_accords_parent');
    for(const [f, corps] of POINTS.filter(([f]) => f === 'lecon.php' || f === 'orientation.php')){ const r = await poster(port, f, Object.assign({}, corps, { question:'', appareil:APPAREIL }));
      verifier(!(r.statut === 403 && r.j && r.j.erreur === 'accord_parent'), f + ' sans question libre : pas besoin d’accord (rien de l’enfant n’est envoyé)'); }
  } finally { php.kill(); faux.close(); fs.rmSync(dir, { recursive:true, force:true }); }
  console.log(ok + ' réussi(s), ' + ko + ' échoué(s)'); process.exit(ko ? 1 : 0);
})();
