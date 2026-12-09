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

const langue = l => { w.document.documentElement.lang = l; try{ if(w.AmiDesMots && w.AmiDesMots.base) w.AmiDesMots.base.ui = l; }catch(e){} };
// Mots français courants qui ne devraient pas apparaître dans une autre langue (hors citations « … » et parenthèses).
const FR = new Set(['les', 'des', 'une', 'est', 'avec', 'pour', 'donc', 'quel', 'quelle', 'combien', 'réponse', 'dans', 'pas', 'aussi', 'c’est', 'ça', 'qui', 'que']);
const PERMIS = { en:['les', 'des'], es:['les', 'des', 'que'], de:['des'], it:['quel', 'quelle', 'qui', 'est'], pt:['des', 'que'] };   // it : « qui » = ici, « est » = l’est
// Noms propres (« Commission des titres », « Saint-Germain-des-Prés ») et sigles (PAS) écartés : on ne garde que les mots en minuscules entre deux mots en minuscules.
const motsFR = (t, l) => { const m = t.replace(/«[^»]*»|“[^”]*”|„[^“]*“|\([^)]*\)|\S*-\S*/g, ' ').split(/[^A-Za-zÀ-ÿœŒ’]+/).filter(Boolean); return m.filter((x, i) => FR.has(x) && !(PERMIS[l] || []).includes(x) && !(i > 0 && /[A-ZÀ-Ý]/.test(m[i - 1]))); };

const P = {}; const note = (cat, txt) => { (P[cat] = P[cat] || []).push(txt); };
let nChap = 0, nQ = 0;
const textes = new Map();   // énoncé de banque → [clé]
for(const m of M.LISTE){
  if(seule && m.id !== seule) continue;
  for(const c of m.chapitres){
    if(c.theme) continue;
    const k = m.id + '/' + c.id; nChap++;
    if(Array.isArray(c.banque)) for(const q of c.banque){ const e = String(q[0]).trim(); if(e.length < 25) continue; const l = textes.get(e) || []; l.push(k); textes.set(e, l); }
    if(F && F.cles && !F.a(k)) note('fiche absente', k);
    const nivs = (c.niv && c.niv.length ? c.niv : [M.NIVEAUX[0]]);
    // Langues à contrôler : français + celles où le chapitre est traduit.
    const langs = ['fr'].concat(Object.keys(TR).filter(l => (c.genLangues || []).includes(l) || (TR[l].q && TR[l].q[k])));
    for(const l of langs){
      langue(l);
      for(const niv of l === 'fr' ? nivs : nivs.slice(0, 1)){
        let s; try{ s = M.serie(m.id, c.id, niv, 20, 13, 'taquin'); }catch(e){ note('série en erreur', k + ' ' + l + ' ' + niv + ' : ' + e.message); continue; }
        nQ += s.length;
        if(s.length < 10) note('série trop courte', `${k} ${l} ${niv} : ${s.length}`);
        const dist = new Set(s.map(q => q.enonce + '|' + q.bon)).size; if(s.length >= 10 && dist < Math.min(15, s.length)) note('peu de questions différentes', `${k} ${l} ${niv} : ${dist}/${s.length}`);
        for(const q of s){
          const faux = (q.faux || []).map(f => typeof f === 'string' ? { en:f, vanne:'' } : f);
          const t = [q.enonce, q.bon, q.regle || ''].concat(faux.map(f => (f.en || '') + ' ' + (f.vanne || ''))).join(' | ');
          if(/\bundefined\b|\bNaN\b|(^|[^\^_\w])\{[a-z]\w*\}/.test(t)){ note('texte cassé', `${k} ${l} : ${t.slice(0, 160)}`); break; }
          if(faux.some(f => f.en === q.bon)){ note('mauvaise réponse = bonne', `${k} ${l} : ${q.enonce.slice(0, 120)}`); break; }
          const v = faux.find(f => f.vanne && !J.juger(l === 'de' ? f.vanne.replace(/\bdie\b/gi, 'the') : f.vanne).ok); if(v){ note('vanne refusée', `${k} ${l} : ${v.vanne.slice(0, 140)}`); break; }
          if(l !== 'fr' && m.id !== 'francais' && !/^(l[a-z]+|anglais|espagnol|allemand|italien|portugais|llcer.*)$/.test(m.id))   /* matières de langue : citations voulues */{ const x = motsFR(t.replace(/\bdie\b/g, ' '), l); if(x.length){ note('mots français dans une autre langue', `${k} ${l} [${x[0]}] : ${t.slice(0, 140)}`); break; } }
        }
      }
    }
    langue('fr');
  }
}
// Les chapitres de révision ou d’année (r-, cours-, pgm-, bac-, cpl-, méthode) reprennent volontairement des questions : on ne signale que les autres.
const REVISION = /\/(r-|cours-|pgm-|bac-|cpl-|methode|.*-revision)/;
for(const [e, ks] of textes) if(new Set(ks).size > 1 && [...new Set(ks)].filter(k => !REVISION.test(k)).length > 1) note('question copiée dans plusieurs chapitres', `${[...new Set(ks)].join(' + ')} : ${e.slice(0, 110)}`);

const BLOQUANT = ['série en erreur', 'texte cassé', 'mauvaise réponse = bonne', 'série trop courte'];
console.log(`Audit du contenu : ${nChap} chapitres, ${nQ} questions tirées` + (echecs.length ? `, ${echecs.length} script(s) non chargé(s) hors navigateur` : '') + '.');
const cats = Object.keys(P).sort((a, b) => (BLOQUANT.includes(b) - BLOQUANT.includes(a)) || P[b].length - P[a].length);
if(!cats.length) console.log('Aucun problème trouvé.');
for(const c of cats){ console.log(`\n${BLOQUANT.includes(c) ? '✘' : '•'} ${c} : ${P[c].length}`); for(const x of (tout ? P[c] : P[c].slice(0, 15))) console.log('   ' + x); if(!tout && P[c].length > 15) console.log(`   … et ${P[c].length - 15} de plus (--tout pour tout voir)`); }
process.exit(cats.some(c => BLOQUANT.includes(c)) ? 1 : 0);
