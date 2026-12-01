const src=require('fs').readFileSync('tests/jeu.test.js','utf8'); eval(src.slice(0, src.indexOf('(async () => {')) + `
const w=page('fr'), m=w.MATIERES.trouver('svt'); const ids=process.argv[2].split(',');
for(const id of ids){ const c=m.chapitres.find(x=>x.id===id); console.log('## '+id); c.banque.forEach((q,i)=>console.log(i+'|'+q[0]+'|'+q[1]+'|'+q[2].map(f=>f[0]+' ⟂ '+f[1]).join(' ‖ ')+'|'+q[3])); }
process.exit(0);`);
