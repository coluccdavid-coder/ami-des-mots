#!/usr/bin/env node
// Ami des mots — v13.57 : vérifie que les traductions chargées à la demande (js/charge-langues.js) donnent EXACTEMENT
// le même résultat que si elles étaient chargées au démarrage, à leur place d’origine.
// Pour chaque langue (ou celles données en argument : node outils/verifier-langues-a-la-demande.js en de) :
//   1. ordre « tout au démarrage » (celui de la liste des tests, = ordre historique de index.html) ;
//   2. ordre réel : tout sauf les fichiers à la demande de la langue, puis ceux-ci dans l’ordre de charge-langues.js,
//      puis l’évènement « ami:langue-chargee » ;
//   3. comparaison des traductions (noms, questions, autres clés), des chapitres et des fiches.
// Code de sortie 1 s’il y a la moindre différence : un fichier ne doit passer « à la demande » que si ce test reste à 0.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const D = path.join(__dirname, '..');
function ctx(){ const ev={}; const noeud=()=>({style:{},dataset:{},setAttribute(){},appendChild(){},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){}});
 const w={console:{log(){},warn(){},error(){},info(){}},Math,Date,JSON,Object,Array,String,Number,RegExp,Set,Map,WeakMap,Symbol,Promise,Error,TypeError,parseInt,parseFloat,isNaN,isFinite,encodeURIComponent,decodeURIComponent,Intl,
 setTimeout(){},setInterval(){},clearTimeout(){},clearInterval(){},requestAnimationFrame(){},queueMicrotask(){},localStorage:{getItem(){return null},setItem(){},removeItem(){}},sessionStorage:{getItem(){return null},setItem(){},removeItem(){}},
 navigator:{language:'fr',languages:['fr']},location:{search:'',hash:'',href:'',pathname:'/'},
 document:{readyState:'complete',addEventListener(t,f){(ev[t]=ev[t]||[]).push(f)},dispatchEvent(e){for(const f of ev[e.type]||[])try{f(e)}catch(x){}},querySelector(){return null},querySelectorAll(){return[]},getElementById(){return null},createElement:noeud,documentElement:{lang:'fr',dataset:{},style:{setProperty(){}}},body:noeud(),head:noeud()},
 addEventListener(){},matchMedia(){return{matches:false,addEventListener(){}}},fetch(){return Promise.reject()},performance:{now(){return 0}},MutationObserver:function(){return{observe(){}}},
 CustomEvent:function(t,o){this.type=t;this.detail=o&&o.detail}};w.window=w;w.self=w;w.globalThis=w;vm.createContext(w);return w;}

const files = fs.readFileSync(path.join(D, 'tests/jeu.test.js'), 'utf8').match(/for\(const f of (\[[^\]]+\])\) w\.eval/)[1].match(/'[^']+'/g).map(x => x.slice(1, -1));
const C = fs.readFileSync(path.join(D, 'js/charge-langues.js'), 'utf8'), LISTES = {};
for(const m of C.matchAll(/^\s{4}([a-z]{2}):\[([^\]]*)\]/gm)) LISTES[m[1]] = [...m[2].matchAll(/'([^']+)'/g)].map(x => x[1]);
const can = v => v && typeof v === 'object' ? (Array.isArray(v) ? '[' + v.map(can).join(',') + ']' : '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + can(v[k])).join(',') + '}') : JSON.stringify(v);
function run(ordre, L, evt){ const w = ctx(); for(const f of ordre){ try{ vm.runInContext(fs.readFileSync(path.join(D, f), 'utf8'), w, { filename:f }); }catch(e){} }
  if(evt) w.document.dispatchEvent(new w.CustomEvent('ami:langue-chargee', { detail:{ langue:L } })); return w; }
const sig = W => W.MATIERES.LISTE.map(m => m.id + ':' + can(m.noms || {}) + ':' + m.chapitres.map(c => c.id + '/' + can(c.genLangues || []) + '/' + (c.banque ? c.banque.length : '-') + '/' + can(c.niv || [])).join(',')).join('|') + '#' + can(W.AMI_COURS && W.AMI_COURS.cles ? W.AMI_COURS.cles() : []);
const langues = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(LISTES);
let total = 0;
for(const L of langues){
  const lazy = LISTES[L] || []; if(!lazy.length){ console.log(L + ' : aucun fichier à la demande'); continue; }
  const manque = lazy.filter(f => !files.includes(f)); if(manque.length){ console.log('✘ ' + L + ' : absents de la liste des tests : ' + manque.join(', ')); total++; continue; }
  const set = new Set(lazy), A = run(files, L, false), B = run(files.filter(f => !set.has(f)).concat(lazy), L, true);
  const TA = (A.MATIERES_LANGUES || {})[L] || {}, TB = (B.MATIERES_LANGUES || {})[L] || {}; let diff = 0;
  for(const part of new Set([...Object.keys(TA), ...Object.keys(TB)])){
    const a = TA[part], b = TB[part];
    if(a && b && typeof a === 'object' && typeof b === 'object' && ['noms', 'q'].includes(part)){
      for(const k of new Set([...Object.keys(a), ...Object.keys(b)])) if(can(a[k]) !== can(b[k])){ diff++; if(diff <= 10) console.log('   ' + L + ' ' + part + '.' + k + ' diffère'); } }
    else if(can(a) !== can(b)){ diff++; console.log('   ' + L + ' ' + part + ' diffère'); }
  }
  if(sig(A) !== sig(B)){ diff++; console.log('   ' + L + ' : chapitres ou fiches différents'); }
  const o = lazy.reduce((t, f) => t + fs.statSync(path.join(D, f)).size, 0);
  console.log((diff ? '✘ ' : '✔ ') + L + ' : ' + lazy.length + ' fichiers à la demande (' + (o / 1e6).toFixed(1).replace('.', ',') + ' Mo), ' + diff + ' différence(s)');
  total += diff;
}
process.exit(total ? 1 : 0);
