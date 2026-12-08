#!/usr/bin/env node
// Ami des mots — v13.39 : repérer les questions et les fiches dont les faits sont datés (classements, places, calendriers…),
// pour les revérifier quand l’année est passée. Complète la veille par l’IA (docs/VEILLE-PROGRAMMES.md).
//
//   node outils/peremption.js              → résumé + docs/PEREMPTION.md (tout ce qui est daté, par année)
//   node outils/peremption.js --annee 2028 → simule une autre année
//   node outils/peremption.js --strict     → code de sortie 1 s’il reste des faits « volatils » d’une année passée
//
// Rien n’est modifié dans le jeu : l’outil ne fait que lister. Un fait historique (« prix Nobel 2025 ») reste vrai ;
// seuls les faits « volatils » (classement, places, rentrée, session, calendrier, dates d’épreuves…) sont signalés comme à revoir.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const VOLATIL = /(classement|Shanghai|\bplaces?\b|capacit|rentrée|session|calendrier|\bdates?\b|épreuves? (?:écrites|orales)|Parcoursup|campagne|actuellement|aujourd’hui|cette année)/i;
const ANNEE = /\b(20[2-3]\d)\b/g;

// Analyse une page déjà chargée (fenêtre du jeu) ; utilisée par la ligne de commande et par les tests.
function analyser(w, annee){
  const M = w.MATIERES, F = w.AMI_COURS, sortie = [];
  const voir = (ou, texte) => { if(typeof texte !== 'string') return; const ans = [...new Set([...texte.matchAll(ANNEE)].map(m => +m[1]))]; if(!ans.length) return;
    const volatil = VOLATIL.test(texte), max = Math.max(...ans);
    sortie.push({ ou, texte:texte.length > 220 ? texte.slice(0, 217) + '…' : texte, annees:ans, volatil, aRevoir:volatil && max < annee }); };
  if(M) for(const m of M.LISTE) for(const c of m.chapitres) (c.banque || []).forEach((q, i) => voir(m.id + '/' + c.id + ' #' + (i + 1), [q[0], q[1], q[3]].filter(Boolean).join(' — ')));
  if(F && F.cles) for(const k of F.cles()){ const f = F.get(k); if(!f) continue; voir('fiche ' + k, [f.titre].concat(f.essentiel || []).join(' ')); }
  return sortie;
}

function chargerPage(racine){
  const st = {};
  const w = { console:{ log(){}, warn(){}, error(){} }, Math, Date, JSON, Object, Array, String, Number, RegExp, Set, Map, Symbol, Promise, Error, TypeError, parseInt, parseFloat, isNaN, encodeURIComponent, decodeURIComponent,
    setTimeout(){}, setInterval(){}, clearTimeout(){}, requestAnimationFrame(){}, localStorage:{ getItem:k => st[k] || null, setItem(k, v){ st[k] = v; }, removeItem(k){ delete st[k]; } }, sessionStorage:{ getItem(){ return null; }, setItem(){} },
    navigator:{ language:'fr', languages:['fr'] }, location:{ search:'', hash:'', href:'', pathname:'/' }, addEventListener(){}, matchMedia(){ return { matches:false, addEventListener(){} }; }, fetch(){ return Promise.reject(); }, performance:{ now(){ return 0; } },
    document:{ addEventListener(){}, querySelector(){ return null; }, querySelectorAll(){ return []; }, getElementById(){ return null; }, createElement(){ return { style:{}, setAttribute(){}, appendChild(){}, classList:{ add(){} }, addEventListener(){} }; },
      documentElement:{ lang:'fr', dataset:{}, style:{ setProperty(){} } }, body:{ classList:{ add(){}, remove(){}, toggle(){} }, appendChild(){}, dataset:{} }, head:{ appendChild(){} } } };
  w.window = w; w.self = w; w.globalThis = w; vm.createContext(w);
  const html = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');
  for(const m of html.matchAll(/<script defer src="(js\/[^"]+\.js)"><\/script>/g)){ try{ vm.runInContext(fs.readFileSync(path.join(racine, m[1]), 'utf8'), w, { filename:m[1] }); }catch(e){} }
  return w;
}

function rapport(liste, annee){
  const parAn = {}; for(const x of liste) for(const a of x.annees) (parAn[a] = parAn[a] || []).push(x);
  const aRevoir = liste.filter(x => x.aRevoir);
  let md = '# Faits datés à revérifier\n\nGénéré par `node outils/peremption.js` pour l’année ' + annee + '. Ne pas modifier à la main.\n\n';
  md += '- Éléments datés : **' + liste.length + '** ; faits « volatils » (classement, places, rentrée, session, calendrier…) : **' + liste.filter(x => x.volatil).length + '**.\n';
  md += '- **À revoir maintenant** (fait volatil d’une année passée) : **' + aRevoir.length + '**.\n\n';
  if(aRevoir.length){ md += '## À revoir maintenant\n\n'; for(const x of aRevoir) md += '- `' + x.ou + '` (' + x.annees.join(', ') + ') : ' + x.texte.replace(/\|/g, '/') + '\n'; md += '\n'; }
  for(const a of Object.keys(parAn).sort()){ const l = parAn[a].filter(x => x.volatil); if(!l.length) continue;
    md += '## ' + a + ' — faits volatils (' + l.length + ')\n\n' + l.map(x => '- `' + x.ou + '` : ' + x.texte.replace(/\|/g, '/')).join('\n') + '\n\n'; }
  return md;
}

if(require.main === module){
  const args = process.argv.slice(2), i = args.indexOf('--annee'), annee = i >= 0 ? +args[i + 1] : new Date().getFullYear();
  const racine = path.join(__dirname, '..'), w = chargerPage(racine), liste = analyser(w, annee);
  const md = rapport(liste, annee); fs.writeFileSync(path.join(racine, 'docs', 'PEREMPTION.md'), md);
  const aRevoir = liste.filter(x => x.aRevoir).length;
  console.log('Faits datés : ' + liste.length + ' ; volatils : ' + liste.filter(x => x.volatil).length + ' ; à revoir pour ' + annee + ' : ' + aRevoir + ' (détail : docs/PEREMPTION.md)');
  if(args.includes('--strict') && aRevoir) process.exit(1);
}
module.exports = { analyser, rapport, chargerPage, VOLATIL };
