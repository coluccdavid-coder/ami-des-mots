// v6.79 : le paquet de production (outils/preparer-www.js) — un seul script pour la page principale.
// On vérifie qu'il charge EXACTEMENT le même jeu que les ~190 scripts séparés : mêmes matières, mêmes chapitres, mêmes actions.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), assert = require('assert'), { execFileSync } = require('child_process');
let JSDOM, VirtualConsole; try{ ({ JSDOM, VirtualConsole } = require('jsdom')); }catch(e){ console.error('✘ Dépendances absentes (jsdom) : lance « npm install » avant « npm test ».'); process.exit(1); }
const ICI = path.join(__dirname, '..'), DEST = fs.mkdtempSync(path.join(os.tmpdir(), 'ami-www-'));
let ok = 0, ko = 0; const test = (n, f) => { try{ f(); console.log('  ✔', n); ok++; }catch(e){ console.log('  ✘', n, '—', e.message); ko++; } };
execFileSync(process.execPath, [path.join(ICI, 'outils/preparer-www.js'), DEST], { stdio:'ignore' });

function charger(racine, scripts){
  const html = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');
  const w = new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g, ''), { url:'https://jeu.example/', runScripts:'outside-only', pretendToBeVisual:true, virtualConsole:new VirtualConsole() }).window;
  w.HTMLCanvasElement.prototype.getContext = () => null;
  Object.defineProperty(w.navigator, 'language', { value:'fr-FR' });
  w.HTMLMediaElement.prototype.pause = () => {}; w.HTMLMediaElement.prototype.play = () => Promise.reject(new Error('hors ligne'));
  w.matchMedia = () => ({ matches:true }); w.scrollTo = () => {}; w.CONFIG_JEU = { PRESENTER_NOUVEAUX:false, MODE_PAYANT:false };
  Object.defineProperty(w, 'crypto', { value:require('crypto').webcrypto, configurable:true }); w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder;
  w.fetch = async () => ({ ok:true, json:async () => ({ actif:false }) });
  for(const f of scripts) w.eval(fs.readFileSync(path.join(racine, f), 'utf8'));
  w.document.dispatchEvent(new w.Event('DOMContentLoaded'));
  return w;
}
// v8.5 : le dossier de destination peut être DANS le projet (GitHub Pages : _site, OVH : _ovh) sans se recopier en boucle.
test('un dossier de destination placé dans le projet (_site) ne se recopie pas dans lui-même', () => {
  const site = path.join(ICI, '_site');
  try{
    execFileSync(process.execPath, [path.join(ICI, 'outils/preparer-www.js'), '_site'], { cwd:ICI, stdio:'ignore', timeout:120000 });
    assert.ok(fs.existsSync(path.join(site, 'index.html')), 'index.html copié');
    assert.ok(!fs.existsSync(path.join(site, '_site')), 'pas de _site dans _site');
  } finally { fs.rmSync(site, { recursive:true, force:true }); }
});
const srcs = h => [...h.matchAll(/<script defer src="(js\/[^"]+)"><\/script>/g)].map(m => m[1]);
const pageDev = fs.readFileSync(path.join(ICI, 'index.html'), 'utf8'), pageProd = fs.readFileSync(path.join(DEST, 'index.html'), 'utf8');

// v8.7 : les traductions it/pt chargées à la demande ne sont pas dans le paquet, mais bien copiées et gardées hors connexion.
test('les traductions italiennes et portugaises restent des fichiers à part, copiés et gardés hors connexion', () => {
  const C = fs.readFileSync(path.join(ICI, 'js/charge-langues.js'), 'utf8'), lazy = [...C.matchAll(/'(js\/mat-trad-(?:it|pt)-[a-z0-9-]+\.js)'/g)].map(m => m[1]);
  const paquet = srcs(pageProd)[0], corps = fs.readFileSync(path.join(DEST, paquet), 'utf8'), sw = fs.readFileSync(path.join(DEST, 'sw.js'), 'utf8');
  assert.strictEqual(lazy.length, 148); // v13.94 : + français et « Questionner le monde » de CE1 et de CE2 en italien et en portugais ; v13.93 : + enseignant et informatique du supérieur en italien et en portugais ; v13.92 : + Europe 1814-1848 et valeurs des temps en italien et en portugais ; v13.91 : + EPPCS en italien et en portugais ; v13.90 : + STL en italien et en portugais ; v13.89 : + STI2D en italien et en portugais ; v13.87 : + STMG de terminale en italien et en portugais ; v13.86 : + STMG de 1re en italien et en portugais ; v13.85 : + géographie de 6e en italien et en portugais ; v13.84 : + technologie de 6e en italien et en portugais ; v13.83 : + français de 6e en italien et en portugais ; v13.82 : + français de seconde en italien et en portugais ; v13.81 : + histoire-géographie de seconde en italien et en portugais ; v13.80 : + SNT en italien et en portugais ; v13.79 : + SES de seconde en italien et en portugais ; v13.78 : + latin et grec du lycée étoffés en italien et en portugais ; v13.77 : + LLCER allemand de 1re étoffée en italien et en portugais ; v13.76 : + LLCER espagnol de 1re étoffée en italien et en portugais ; v13.72 : + arts de spécialité en italien et en portugais ; v13.70 : + SES de terminale (crises, École, justice sociale) en italien et en portugais ; v13.67 : + NSI de 1re étoffée en italien et en portugais ; v12.47 : + 4 chapitres du grand scientifique en italien et en portugais ; v12.42 : + méiose (SVT 3e) en italien et en portugais ; v12.39 : + grand scientifique en italien et en portugais ; v12.38 : + médecine expert en italien et en portugais ; v12.37 : + ingénierie spatiale (astrophysicien) en italien et en portugais ; v12.36 : + généticien master en italien et en portugais ; v12.35 : + généticien licence en italien et en portugais ; v12.34 : + géographie 1re (1er trimestre) en italien et en portugais ; v12.32 : + SES 1re (1er trimestre) en italien et en portugais ; v12.31 : + SVT spé 1re (1er trimestre) en italien et en portugais ; v12.29 : + mathématicien licence en italien et en portugais ; v12.15 : + 8 chapitres géologue et banque en italien et en portugais ; v12.14 : + 8 chapitres juriste et astrophysicien en italien et en portugais ; v12.13 : + 8 chapitres généticien et géophysicien en italien et en portugais ; v12.12 : + 5 chapitres du niveau mathématicien en italien et en portugais ; v12.11 : + 4 chapitres Parcoursup en italien et en portugais ; v12.10 : + 6 chapitres de SVT du collège en italien et en portugais ; v12.9 : + 6 chapitres d’anglais C2 en italien et en portugais ; v12.7 : + 6 chapitres de LV2 du collège en italien et en portugais ; v12.6 : + 6 chapitres d’EPS du collège en italien et en portugais ; v12.5 : + 6 chapitres d’arts du collège en italien et en portugais ; v12.4 : + 7 chapitres de technologie (programme 2024) en italien et en portugais ; v12.1 : + 6 chapitres de médecine clinique en italien et en portugais ; v11.8 : + LLCER allemand en italien et en portugais ; v11.7 : + LLCER espagnol en italien et en portugais ; v11.6 : + SI et LLCER anglais étoffés en italien et en portugais ; v11.5 : + latin et grec étoffés en italien et en portugais ; v11.4 : + HGGSP approfondie en italien et en portugais ; v11.3 : + SES de première en italien et en portugais ; v11.2 : + SVT de seconde et HLP de première en italien et en portugais ; v10.98 : + arts et EPS du collège en italien et en portugais ; v10.96 : + grandes écoles en italien et en portugais ; v10.95 : + niveau mathématicien et ST2S en italien et en portugais ; v10.93 : + SI et LLCER anglais en italien et en portugais ; v10.88 : + SVT de spécialité en italien et en portugais (terminale), SVT de première en portugais ; v10.87 : + niveaux 2026 en portugais ; v10.85 : + niveaux 2026 en italien ; v10.69 : + SVT de première en italien ; v10.35 : + arts-eps-lca ; v10.38 : + nasa ; v10.39 : + experts ; v10.41 : + medecine (italien et portugais) ; v10.44 : + droit
  for(const f of lazy){ assert.ok(fs.existsSync(path.join(DEST, f)), f); assert.ok(!corps.includes('// ── ' + f), f + ' hors du paquet'); assert.ok(sw.includes('"' + f + '"'), f + ' hors connexion'); }
  assert.ok(corps.includes('// ── js/charge-langues.js'), 'le chargeur est dans le paquet');
});
test('la page de production ne charge qu’un seul script, le paquet', () => {
  const p = srcs(pageProd); assert.strictEqual(p.length, 1); assert.match(p[0], /^js\/paquet-[0-9a-f]{10}\.js$/);
  assert.ok(srcs(pageDev).length > 150, 'la page de développement garde ses scripts séparés');
});
test('le paquet contient tous les scripts, dans le même ordre', () => {
  const corps = fs.readFileSync(path.join(DEST, srcs(pageProd)[0]), 'utf8'), ordre = [...corps.matchAll(/^\/\/ ── (js\/\S+)$/gm)].map(m => m[1]);
  assert.deepStrictEqual(ordre, srcs(pageDev));
});
test('le service worker garde le paquet hors connexion, à la place des scripts qu’il remplace', () => {
  const sw = fs.readFileSync(path.join(DEST, 'sw.js'), 'utf8'), liste = JSON.parse(sw.match(/const FICHIERS = (\[[\s\S]*?\]);/)[1]);
  assert.ok(liste.includes(srcs(pageProd)[0])); assert.ok(!liste.includes('js/jeu.js')); assert.ok(liste.includes('index.html') && liste.includes('css/jeu.css'));
  assert.notStrictEqual(sw.match(/const CACHE = '([^']+)'/)[1], fs.readFileSync(path.join(ICI, 'sw.js'), 'utf8').match(/const CACHE = '([^']+)'/)[1], 'nouveau cache');
});
// v10.16 : paquet compacté (esbuild) et déjà compressé (Brotli, gzip) ; .htaccess envoie ces copies sans recompresser.
test('paquet compacté, copies Brotli et gzip identiques au paquet, règles Apache présentes', () => {
  const zlib = require('zlib'), nom = srcs(pageProd)[0], brut = fs.readFileSync(path.join(DEST, nom));
  assert.ok(brut.length < srcs(pageDev).reduce((t, f) => t + fs.statSync(path.join(ICI, f)).size, 0) * 0.95, 'plus petit que les scripts réunis');
  assert.ok(zlib.brotliDecompressSync(fs.readFileSync(path.join(DEST, nom + '.br'))).equals(brut), '.br');
  assert.ok(zlib.gunzipSync(fs.readFileSync(path.join(DEST, nom + '.gz'))).equals(brut), '.gz');
  const h = fs.readFileSync(path.join(ICI, '.htaccess'), 'utf8');
  assert.match(h, /RewriteRule \^\(js\/paquet-\[0-9a-f\]\{10\}\\\.js\)\$ \$1\.br \[L\]/); assert.match(h, /SetEnv no-gzip 1/); assert.match(h, /immutable/);
});
test('le jeu chargé par le paquet est le même que celui des scripts séparés', () => {
  const a = charger(ICI, srcs(pageDev)), b = charger(DEST, srcs(pageProd));
  const resume = w => JSON.stringify({ matieres:w.MATIERES.LISTE.map(m => m.id + ':' + m.chapitres.length + ':' + m.chapitres.reduce((t, c) => t + (c.banque ? c.banque.length : 0), 0)),
    actions:Object.keys(w.AMI_MODULES.actions).sort(), maths:w.MATHS ? Object.keys(w.MATHS).length : 0, docs:w.AMI_DOCUMENTS.DOCS.length });
  assert.strictEqual(resume(b), resume(a));
  b.AmiDesMots.accueil(); assert.ok(b.document.querySelector('main, .accueil'), 'l’accueil s’affiche');
  const x = b.document.createElement('button'); x.dataset.a = 'matieres'; b.document.body.appendChild(x); x.click();
  assert.ok(b.document.querySelector('[data-a="matiere"][data-v="anglais-inter"]'), 'écran des matières');
  a.close(); b.close();
});
fs.rmSync(DEST, { recursive:true, force:true });
console.log(`\n${ok} réussi(s), ${ko} échoué(s)`); process.exit(ko ? 1 : 0);
