// Ami des mots — v13.48 : vérifie, avant « npm run verifier », que tout ce qu'il faut pour lancer TOUS les tests est là,
// et dit exactement quoi installer sinon. Ne modifie rien. Usage : npm run prerequis
'use strict';
const { spawnSync } = require('child_process'), fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), ok = [], manque = [];
const v = process.versions.node.split('.').map(Number);
(v[0] >= 18 ? ok : manque).push('Node.js ' + process.versions.node + (v[0] >= 18 ? '' : ' — il faut Node 18 ou plus'));
try { require.resolve('jsdom', { paths:[R] }); ok.push('jsdom (node_modules)'); }
catch (e) { manque.push('jsdom absent : lance « npm ci » (ou « npm install ») à la racine du projet — node_modules n’est jamais livré dans le zip'); }
const php = spawnSync('php', ['-r', 'echo PHP_VERSION, "|", extension_loaded("pdo_sqlite") ? "1" : "0", "|", extension_loaded("pdo_mysql") ? "1" : "0";'], { encoding:'utf8' });
if (php.status !== 0) manque.push('PHP absent : installe PHP 8 en ligne de commande (ex. « sudo apt install php-cli php-sqlite3 »)');
else {
  const [ver, sq, my] = php.stdout.split('|'); ok.push('PHP ' + ver);
  (sq === '1' ? ok : manque).push(sq === '1' ? 'pdo_sqlite (test d’accord parental)' : 'pdo_sqlite manquant : « sudo apt install php-sqlite3 » (test d’accord parental, tests/accord-ia.test.js)');
  if (my !== '1') manque.push('pdo_mysql manquant (seulement pour « npm run test:serveur ») : « sudo apt install php-mysql »');
}
const maria = spawnSync('sh', ['-c', 'command -v mariadbd || command -v mysqld'], { encoding:'utf8' });
if (!maria.stdout.trim()) manque.push('MariaDB absent (seulement pour « npm run test:serveur ») : « sudo apt install mariadb-server »');
else ok.push('MariaDB (' + maria.stdout.trim() + ')');
console.log('\n=== Ami des mots — prérequis des tests ===\n');
ok.forEach(x => console.log('  ✔ ' + x)); manque.forEach(x => console.log('  ✘ ' + x));
console.log('\n' + (manque.length ? 'Installe ce qui manque, puis : npm run verifier' : 'Tout est prêt : npm run verifier (puis npm run test:serveur)') + '\n');
process.exitCode = manque.some(x => /jsdom|Node\.js|PHP absent|pdo_sqlite/.test(x)) ? 1 : 0;
