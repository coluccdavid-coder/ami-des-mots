// Ami des mots — v15.41 : 💶 budget mensuel de l'IA, vérifié sur le vrai serveur PHP (php -S) et une base SQLite jetable.
// Un faux service d'IA renvoie un bloc « usage » (jetons) et note le modèle demandé. On vérifie :
//   1. chaque appel est compté (jetons, coût estimé) par mois, modèle et fonction ;
//   2. à 80 % du plafond, Opus passe sur Sonnet ; à 90 %, tout passe sur Haiku ;
//   3. au plafond, plus AUCUN appel ne part (erreur « budget_mensuel ») ;
//   4. une explication déjà faite est resservie sans appel ; le coin admin affiche le budget et règle le plafond.
// Sans PHP sur la machine, le test le dit et s'arrête en échec (code 1).
'use strict';
const { spawn, spawnSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path'), http = require('http');
const RACINE = path.join(__dirname, '..'), SRV = path.join(RACINE, 'serveur-php');
let ok = 0, ko = 0;
const verifier = (c, m) => { if(c){ ok++; console.log('  ✔ ' + m); } else { ko++; console.log('  ✘ ' + m); } };
if(spawnSync('php', ['-v']).status !== 0){ console.log('✘ PHP absent : installe PHP (avec pdo_sqlite) pour lancer ce test.'); process.exit(1); }
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ami-budget-')), base = path.join(dir, 'base.sqlite');
const modeles = [];
const faux = http.createServer((req, res) => { let b = ''; req.on('data', x => b += x); req.on('end', () => { let m = ''; try { m = JSON.parse(b).model; } catch(e){}
  modeles.push(m); res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ content:[{ type:'text', text:'Imagine une boîte à chaussures : on range chaque chose à sa place. Exemple très simple. Astuce : pense à la boîte !' }],
    usage:{ input_tokens:1000000, output_tokens:100000 } })); }); });
// Toutes les tables de schema.sql, traduites pour SQLite (le coin admin les lit toutes).
const tables = fs.readFileSync(path.join(SRV, 'schema.sql'), 'utf8').replace(/--[^\n]*/g, '').split(';').filter(st => /CREATE TABLE/i.test(st)).map(st =>
  st.split('\n').filter(l => !/^\s*(UNIQUE\s+)?(KEY|INDEX)\s/i.test(l)).join('\n').replace(/\)\s*ENGINE=[^\n]*/i, ')')
    .replace(/\bINT(EGER)?\s+(UNSIGNED\s+)?NOT NULL AUTO_INCREMENT PRIMARY KEY/ig, 'INTEGER PRIMARY KEY AUTOINCREMENT').replace(/AUTO_INCREMENT|ON UPDATE CURRENT_TIMESTAMP|\bUNSIGNED\b/ig, '')
    .replace(/ENUM\([^)]*\)/ig, 'TEXT').replace(/,\s*\)\s*$/, '\n)').trim()).join(';\n') + ';';
const APPAREIL = 'testappareil_ABCDEFGHIJKLMNOP0123';
function poster(port, f, corps, entetes){
  return new Promise(r => { const d = typeof corps === 'string' ? corps : JSON.stringify(corps);
    const q = http.request({ host:'127.0.0.1', port, path:'/' + f, method:'POST', headers:Object.assign({ 'Content-Type':'application/json', 'Content-Length':Buffer.byteLength(d), Origin:'http://localhost' }, entetes || {}) }, res => {
      let b = ''; res.on('data', x => b += x); res.on('end', () => { let j = null; try { j = JSON.parse(b); } catch(e){} r({ statut:res.statusCode, j, b, h:res.headers }); }); });
    q.on('error', e => r({ statut:0, j:null, b:String(e) })); q.end(d); });
}
const attendre = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  await new Promise(r => faux.listen(0, '127.0.0.1', r)); const portIA = faux.address().port;
  const sql = spawnSync('php', ['-r', '$d = new PDO("sqlite:' + base + '"); foreach (explode(";", file_get_contents("php://stdin")) as $s) if (trim($s)) $d->exec($s);'], { input:tables });
  if(sql.status !== 0){ console.log('✘ Base SQLite impossible : ' + sql.stderr); process.exit(1); }
  const hash = spawnSync('php', ['-r', 'echo password_hash("mdp-de-test", PASSWORD_DEFAULT);']).stdout.toString();
  // Plafond 10 $ ; un appel Sonnet du faux service = 1 M jetons lus (2 $) + 100 000 écrits (1 $) = 3 $.
  fs.writeFileSync(path.join(dir, 'config.php'), "<?php return ['db_dsn' => 'sqlite:" + base + "', 'anthropic_cle' => 'cle-de-test-locale', 'anthropic_api' => 'http://127.0.0.1:" + portIA
    + "', 'anthropic_modele' => 'claude-opus-5-5', 'ia_plafond_mensuel_usd' => 10, 'explique_par_jour' => 100, 'origines' => ['http://localhost'], 'admin_mdp_hash' => '" + hash + "'];");
  const port = 20000 + Math.floor(Math.random() * 2000);
  const php = spawn('php', ['-S', '127.0.0.1:' + port, '-t', SRV], { env:Object.assign({}, process.env, { AMI_CONFIG:path.join(dir, 'config.php') }), stdio:'ignore' });
  const sqlite = q => spawnSync('php', ['-r', '$d = new PDO("sqlite:' + base + '"); echo json_encode($d->query($argv[1])->fetchAll(PDO::FETCH_ASSOC));', '--', q]).stdout.toString();
  try {
    for(let i = 0; i < 50; i++){ const r = await poster(port, 'etat.php', {}); if(r.statut) break; await attendre(100); }
    console.log('Budget mensuel de l’IA (v15.41) :');
    let n = 0; const expliquer = () => poster(port, 'explique.php', { sujet:'maths', question:'Combien font 7 × 8 ? (' + (n++) + ')', bonne:'56', regle:'Table de 7', langue:'fr', appareil:APPAREIL });
    // Opus : 1 M × 4 $ + 0,1 M × 20 $ = 6 $ → 60 % du plafond.
    let r = await expliquer();
    verifier(r.statut === 200 && modeles[0] === 'claude-opus-5-5', '1er appel sur Opus (modèle réglé), statut ' + r.statut);
    const c = JSON.parse(sqlite("SELECT * FROM ami_ia_conso"));
    verifier(c.length === 1 && c[0].fonction === 'explique' && +c[0].entree === 1000000 && +c[0].sortie === 100000 && +c[0].cout_micro === 6000000, 'jetons et coût notés par fonction et modèle : ' + JSON.stringify(c[0] || {}));
    // 60 % < 80 % → toujours Opus : +6 $ → 12 $ ≥ plafond ? Non : on teste les paliers avec des dépenses posées à la main.
    spawnSync('php', ['-r', '$d = new PDO("sqlite:' + base + '"); $d->exec("UPDATE ami_ia_conso SET cout_micro = 8200000");']);
    r = await expliquer(); verifier(r.statut === 200 && modeles[1] === 'claude-sonnet-5-5', 'à 82 % du plafond : Opus passe sur Sonnet (' + modeles[1] + ')');
    spawnSync('php', ['-r', '$d = new PDO("sqlite:' + base + '"); $d->exec("UPDATE ami_ia_conso SET cout_micro = 0"); $d->exec("UPDATE ami_ia_conso SET cout_micro = 9300000 WHERE modele = \'claude-opus-5-5\'");']);
    r = await expliquer(); verifier(r.statut === 200 && modeles[2] === 'claude-haiku-5-5', 'à 93 % : tout passe sur Haiku (' + modeles[2] + ')');
    const tot = JSON.parse(sqlite("SELECT SUM(cout_micro) AS t FROM ami_ia_conso"))[0].t;
    verifier(+tot === 9300000 + 750000, 'le coût Haiku est compté au bon tarif (plus de 100 000 jetons lus : tarif ×5, 0,50 $ + 0,25 $) : ' + tot);
    spawnSync('php', ['-r', '$d = new PDO("sqlite:' + base + '"); $d->exec("UPDATE ami_ia_conso SET cout_micro = 10000000 WHERE modele = \'claude-opus-5-5\'");']);
    const avant = modeles.length; r = await expliquer();
    verifier(r.statut === 502 && r.j && r.j.detail === 'budget_mensuel' && modeles.length === avant, 'au plafond : aucun appel ne part, détail « budget_mensuel » (' + r.statut + ' ' + (r.j && r.j.detail) + ')');
    const etat = await new Promise(rr => http.get({ host:'127.0.0.1', port, path:'/etat.php' }, res => { let b = ''; res.on('data', x => b += x); res.on('end', () => { try { rr(JSON.parse(b)); } catch(e){ rr({}); } }); }));
    verifier(etat.ia_en_pause === true && !('depense_usd' in etat) && !JSON.stringify(etat).includes('plafond'), 'etat.php dit seulement « ia_en_pause », sans montant');
    // Réponse déjà faite : même notion → resservie, sans appel, même au plafond.
    n = 0; const avant2 = modeles.length; r = await expliquer();
    verifier(r.statut === 200 && r.j && r.j.deja === true && modeles.length === avant2, 'une explication déjà faite est resservie sans appel à l’IA');
    // Coin admin : connexion, affichage, réglage du plafond.
    let rep = await poster(port, 'admin/', 'action=connexion&mdp=mdp-de-test', { 'Content-Type':'application/x-www-form-urlencoded' });
    const cookie = String((rep.h['set-cookie'] || [''])[0]).split(';')[0];
        const page = await new Promise(rr => http.get({ host:'127.0.0.1', port, path:'/admin/', headers:{ Cookie:cookie } }, res => { let b = ''; res.on('data', x => b += x); res.on('end', () => rr(b)); }));
    verifier(page.includes('💶 Budget IA du mois') && page.includes('En pause') && page.includes('explique'), 'le coin admin montre le budget, l’état « en pause » et la fonction « explique »');
    const jeton = (page.match(/name="jeton" value="([0-9a-f]+)"/) || [])[1];
    rep = await poster(port, 'admin/', 'jeton=' + jeton + '&action=ia_budget&plafond=50', { 'Content-Type':'application/x-www-form-urlencoded', Cookie:cookie });
    verifier(rep.b.includes('Plafond enregistré') && rep.b.includes('50'), 'le plafond se règle dans l’admin');
    n = 100; const avant3 = modeles.length; r = await expliquer();
    verifier(r.statut === 200 && modeles.length === avant3 + 1 && modeles[avant3] === 'claude-opus-5-5', 'plafond relevé à 50 $ (20 % dépensés) : l’IA repart sur le modèle réglé');
  } finally { php.kill(); faux.close(); fs.rmSync(dir, { recursive:true, force:true }); }
  console.log(ok + ' réussi(s), ' + ko + ' échoué(s)'); process.exit(ko ? 1 : 0);
})();
