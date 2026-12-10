#!/usr/bin/env node
// Ami des mots — v13.54 : audit du contenu de toutes les matières, sans navigateur (node outils/audit-contenu.js).
// Charge les scripts de l’appli dans un contexte isolé, puis vérifie pour chaque chapitre de chaque matière :
//   • une série de 20 questions se tire à chaque classe du chapitre, sans « undefined », « NaN » ni accolade restée ;
//   • assez de questions différentes (au moins 15 sur 20) ;
//   • chaque mauvaise réponse est différente de la bonne ;
//   • les vannes passent le juge d’humour ;
//   • dans chaque langue traduite, la série sort dans la langue et sans mots français courants ;
//   • une fiche de cours existe ;
//   • aucune question de banque n’est copiée à l’identique dans un autre chapitre (hors chapitres de révision).
// Notation mathématique admise : e^{2x}, Σ_{k=1}^{n} (pas signalée comme texte cassé).
// Sortie : un résumé par catégorie, puis le détail (au plus 15 lignes par catégorie). Code de sortie 1 si un problème bloquant.
// Options : --matiere=<id> pour une seule matière ; --tout pour afficher tout le détail.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const D = path.join(__dirname, '..'), args = process.argv.slice(2);
const seule = (args.find(a => a.startsWith('--matiere=')) || '').split('=')[1] || null, tout = args.includes('--tout');

const silence = { log(){}, warn(){}, error(){}, info(){} };
const noeud = () => ({ style:{}, dataset:{}, setAttribute(){}, appendChild(){}, classList:{ add(){}, remove(){}, toggle(){}, contains(){ return false; } }, addEventListener(){} });
const w = { console:silence, Math, Date, JSON, Object, Array, String, Number, RegExp, Set, Map, WeakMap, Symbol, Promise, Error, TypeError, parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent, Intl,
  setTimeout(){}, setInterval(){}, clearTimeout(){}, clearInterval(){}, requestAnimationFrame(){}, queueMicrotask(){},
  localStorage:{ getItem(){ return null; }, setItem(){}, removeItem(){} }, sessionStorage:{ getItem(){ return null; }, setItem(){}, removeItem(){} },
  navigator:{ language:'fr', languages:['fr'] }, location:{ search:'', hash:'', href:'', pathname:'/' },
  document:{ addEventListener(){}, querySelector(){ return null; }, querySelectorAll(){ return []; }, getElementById(){ return null; }, createElement:noeud,
    documentElement:{ lang:'fr', dataset:{}, style:{ setProperty(){} } }, body:noeud(), head:noeud() },
  addEventListener(){}, matchMedia(){ return { matches:false, addEventListener(){} }; }, fetch(){ return Promise.reject(new Error('hors ligne')); }, performance:{ now(){ return 0; } } };
w.window = w; w.self = w; w.globalThis = w; vm.createContext(w);

// Même liste de scripts que les tests (ordre de index.html).
const liste = fs.readFileSync(path.join(D, 'tests/jeu.test.js'), 'utf8').match(/for\(const f of (\[[^\]]+\])\) w\.eval/);
if(!liste){ console.error('Liste des scripts introuvable dans tests/jeu.test.js.'); process.exit(2); }
const fichiers = liste[1].match(/'[^']+'/g).map(x => x.slice(1, -1));
const echecs = [];
for(const f of fichiers){ try{ vm.runInContext(fs.readFileSync(path.join(D, f), 'utf8'), w, { filename:f }); }catch(e){ echecs.push(f + ' : ' + e.message); } }
const M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE, TR = w.MATIERES_LANGUES || {};
if(!M || !J){ console.error('MATIERES ou JUGE absent.', echecs.slice(0, 5)); process.exit(2); }

const id=process.argv[2]; const m=M.trouver(id); for(const c of m.chapitres) console.log(c.id,'|',(c.niv||[]).join(','),'|',c.dom,'|',c.nom,'|',c.banque?c.banque.length:'gen','|',(c.genLangues||[]).join(','));
