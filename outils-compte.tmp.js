const fs=require('fs'),{JSDOM}=require('jsdom');
const html=fs.readFileSync('index.html','utf8'); const srcs=[...html.matchAll(/<script defer src="([^"]+)"/g)].map(m=>m[1]);
const dom=new JSDOM('<body></body>',{runScripts:'outside-only',url:'https://x.example/'}); const w=dom.window; w.matchMedia=()=>({matches:true});w.CONFIG_JEU={};
for(const s of srcs){ if(/jeu\.js$|maj-auto|monde|three/.test(s)) continue; try{ w.eval(fs.readFileSync(s,'utf8')); }catch(e){} }
const M=w.MATIERES; for(const id of process.argv.slice(2)){ const m=M.trouver(id); if(!m){console.log(id,'absent');continue}
 const parNiv={}; for(const c of m.chapitres) for(const n of c.niv||[]) parNiv[n]=(parNiv[n]||0)+1;
 console.log(id, m.chapitres.length+' ch', m.chapitres.reduce((t,c)=>t+c.banque.length,0)+' q', JSON.stringify(parNiv)); }
