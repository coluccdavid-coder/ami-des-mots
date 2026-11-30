// Ami des mots — branche le site sur son serveur PHP, sans toucher au code du jeu.
// node outils/configurer.js --serveur https://ami-des-mots.fr/serveur/ [--cle-publique '{"kty":"EC",…}'] [--contact contact@ami-des-mots.fr]
//                           [--paiement https://buy.stripe.com/…] [--gestion https://billing.stripe.com/…]
// Écrit js/config-site.js et ajoute l'adresse du serveur à la sécurité du contenu (CSP) de index.html.
// Puis : npm run verifier
'use strict';
const fs = require('fs'), path = require('path'), ICI = path.join(__dirname, '..');
const a = process.argv.slice(2), lire = n => { const i = a.indexOf(n); return i >= 0 ? a[i + 1] : undefined; };
const f = path.join(ICI, 'js/config-site.js'), actuel = {};
try{ const w = { CONFIG_JEU:undefined }; new Function('window', fs.readFileSync(f, 'utf8'))(w); Object.assign(actuel, w.CONFIG_JEU); }catch(e){}
const c = Object.assign({ SERVEUR:'', CLE_PUBLIQUE:null, LIEN_PAIEMENT:'', LIEN_GESTION:'' }, actuel);
const https = (u, nom) => { let x; try{ x = new URL(u); }catch(e){} if(!x || x.protocol !== 'https:') { console.error(nom + ' doit être une adresse https://'); process.exit(1); } return x; };
if(lire('--serveur') !== undefined){ const u = lire('--serveur'); c.SERVEUR = u ? https(u, '--serveur').href.replace(/\/?$/, '/') : ''; }
if(lire('--cle-publique') !== undefined){ const k = JSON.parse(lire('--cle-publique')); if(k.d) { console.error('Refus : c’est la clé PRIVÉE. Donnez la clé publique.'); process.exit(1); } c.CLE_PUBLIQUE = { kty:k.kty, crv:k.crv, x:k.x, y:k.y }; }
if(lire('--paiement') !== undefined) c.LIEN_PAIEMENT = lire('--paiement') ? https(lire('--paiement'), '--paiement').href : '';
if(lire('--contact') !== undefined){ const m = String(lire('--contact') || '').trim(); if(m && !/^[^@\s]{1,64}@[^@\s]{1,190}\.[a-z]{2,}$/i.test(m)){ console.error('--contact doit être une adresse e-mail'); process.exit(1); } c.CONTACT = m; }
if(lire('--gestion') !== undefined) c.LIEN_GESTION = lire('--gestion') ? https(lire('--gestion'), '--gestion').href : '';
// v10.58 : seules les lignes SERVEUR, CLE_PUBLIQUE, LIEN_PAIEMENT et LIEN_GESTION sont remplacées : les autres réglages
// (MODE_PAYANT, VILLAGE_CACHE…) et leurs commentaires restent tels quels.
const enJs = v => v === null ? 'null' : typeof v === 'string' ? "'" + v.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'" : JSON.stringify(v);
let texte = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
if(!/window\.CONFIG_JEU = Object\.assign\(\{/.test(texte)) texte = "// Ami des mots — réglages PUBLICS du site (aucun secret ici). Fabriqué par : node outils/configurer.js\n" +
  "// Vide : le jeu marche sans serveur (pas d'abonnement, pas de salon en direct, pas d'IA).\nwindow.CONFIG_JEU = Object.assign({\n}, window.CONFIG_JEU || {});\n";
for(const k of ['SERVEUR', 'CLE_PUBLIQUE', 'LIEN_PAIEMENT', 'LIEN_GESTION']){
  const re = new RegExp('^(\\s*)' + k + ':.*?(,?)\\s*$', 'm');
  if(re.test(texte)) texte = texte.replace(re, (m, esp, virg) => esp + k + ':' + enJs(c[k]) + virg);
  else texte = texte.replace(/\n\}, window\.CONFIG_JEU/, (/\{\s*$/.test(texte.split(/\n\}, window\.CONFIG_JEU/)[0]) ? '' : ',') + '\n  ' + k + ':' + enJs(c[k]) + '\n}, window.CONFIG_JEU');
}
fs.writeFileSync(f, texte);
// CSP : 'self' + Supabase (option) + l'origine du serveur si elle est ailleurs.
const ih = path.join(ICI, 'index.html'); let h = fs.readFileSync(ih, 'utf8');
const origine = c.SERVEUR ? new URL(c.SERVEUR).origin : '';
h = h.replace(/connect-src [^;]*;/, "connect-src 'self'" + (origine ? ' ' + origine : '') + ' https://*.supabase.co wss://*.supabase.co;');
fs.writeFileSync(ih, h);
console.log('✔ js/config-site.js et index.html mis à jour.' + (origine ? ' Serveur : ' + c.SERVEUR : ' (sans serveur)') + '\nPuis : npm run verifier');
