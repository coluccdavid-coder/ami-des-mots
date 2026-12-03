const src=require('fs').readFileSync(__dirname+'/jeu.test.js','utf8');
eval(src.slice(0,src.indexOf('(async () => {')).replace("'use strict';",''));
const IDS=process.argv.slice(2);
const w=page();const M=w.MATHS;
for(const id of IDS){ const ex=M.exemples(id); console.log(id,M.nbTypes(id),ex.length,new Set(ex.map(e=>e.enonce.replace(/[\d,.−-]+/g,'#'))).size);
 for(const e of ex) if(!e.enonce||!e.bon||!e.regle||/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce+e.bon+e.regle)) console.log('MAUVAIS',e.enonce,e.bon,e.regle);
 for(let g=1;g<=300;g++){const q=M.question(id,M.hasard(g),'taquin'),o=[q.bon,...q.faux.map(f=>f.en)]; if(o.length<3||new Set(o).size!==o.length) console.log('OPT',id,q.enonce.slice(0,80),o.join('|')); for(const f of q.faux) if(!f.vanne||/undefined|\{\w+\}/.test(f.vanne)||!w.JUGE.juger(f.vanne).ok) console.log('VANNE',id,f.cle,f.vanne);}}
const FRW=/ (Quelle|Combien|Calcule|Dans|une|est|avec|pour|élèves|moyenne|notes|Sur|carte|plan) /;
for(const L of ['en','es','de','it','pt']){const Ml=page(L==='en'?'en-GB':L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)){ const s=' '+e.enonce+' '+e.bon+' '+e.regle+' '; const m=s.match(FRW); if(m) console.log('FR?',L,id,m[0],'|',e.enonce.slice(0,90)); if(L==='en'&&/\d,\d/.test(e.bon)) console.log('VIRG',e.bon);}}
for(const id of IDS) for(const e of M.exemples(id)) console.log('  ',e.enonce.slice(0,110),'→',e.bon);
process.exit(0);
