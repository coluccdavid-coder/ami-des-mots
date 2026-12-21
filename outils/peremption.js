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

// Faits relus et confirmés (début du texte, année de la vérification, raison). Ils ne reviennent « à revoir » que l’année suivante.
// À la vérification suivante, il suffit de mettre l’année à jour ici après avoir relu le fait.
const VERIFIES = [
  ['Combien d’êtres humains vivent sur Terre aujourd’hui', 2026, 'toujours « un peu plus de 8 milliards » (ONU)'],
  ['« J’habite ici depuis 2020 »', 9999, 'phrase d’exemple de grammaire, pas un fait'],
  ['Comment présenter la source d’un article', 9999, 'phrase d’exemple, pas un fait'],
  ['Le temps d’échange sur le projet d’orientation existe-t-il encore', 2026, 'BO n° 36 du 28 septembre 2023 : supprimé à compter de la session 2024'],
  ['Que doit contenir une bonne phrase de lecture d’une donnée', 9999, 'phrase d’exemple de méthode'],
  ['Comment la Turquie a-t-elle évolué', 9999, 'fait historique (Sainte-Sophie, 2020)'],
  ['Qu’est-ce que l’espérance de vie à la naissance', 2026, 'chiffres 2025 de l’Insee (bilan démographique publié en janvier 2026)'],
  ['Que veut dire « parité » aux Jeux de Paris 2024', 9999, 'fait historique'],
  ['Quelle loi encadre en France les recherches sur l’embryon', 2026, 'dernière révision de la loi de bioéthique : 2021'],
  ['Combien de places l’X a-t-elle offertes aux candidats français au concours 2025', 9999, 'question datée sur le concours 2025 (431 places, livret officiel)'],
  ['Depuis quand l’Université Paris-Saclay existe-t-elle', 2026, 'Shanghai 2026 : 13e, toujours dans le top 20'],
  ['À quoi sert l’assurance emprunteur', 2026, 'loi Lemoine (2022) toujours en vigueur'],
  ['Droit de terminale : contrat, responsabilité', 2026, 'loi du 14 février 2022 sur l’entrepreneur individuel (patrimoines séparés) toujours en vigueur'],   // v13.87
  ['Comment s’appelle aujourd’hui la natation synchronisée', 2026, 'nom « natation artistique » depuis 2017 ; épreuves ouvertes aux hommes aux Jeux depuis Paris 2024'],   // v15.13
  ['Que désigne la féminisation des instances sportives', 2026, 'loi du 2 mars 2022 visant à démocratiser le sport en France toujours en vigueur'],   // v15.13
  ['Quelle spécialité de 1re et terminale porte sur l’éducation physique', 2026, 'spécialité EPPCS toujours proposée en 1re et en terminale'],   // v15.13
  ['Le present perfect', 9999, 'exemple de grammaire'], ['L’essentiel de l’anglais en 4e', 9999, 'exemple de grammaire'],
  ['Construction européenne, ONU et mondialisation', 2026, '193 États membres de l’ONU'],
  ['Géographie 5e : population, ressources', 2026, 'toujours plus de 8 milliards'],
  ['Lectures cursives : défendre la liberté', 9999, 'date de parution d’un livre'],
  ['L’École polytechnique (l’X)', 2026, 'fiche relue : 431 places pour les candidats français, inchangées depuis 2022'],
  ['Modèles démographiques et intelligence artificielle', 2026, 'fiche relue'],
  ['Identifier, protéger, valoriser le patrimoine', 9999, 'faits historiques'],
  ['Mémoire(s) : écrire l’histoire', 9999, 'faits historiques'],
  ['CM2 : la construction européenne', 2026, '27 États membres depuis 2020'],
  ['Histoire des arts de spécialité', 9999, 'faits historiques (restitution du trésor d’Abomey en 2021, prix Pritzker 2004)']
];
const verifie = texte => { const v = VERIFIES.find(x => texte.startsWith(x[0])); return v ? v[1] : 0; };

// Analyse une page déjà chargée (fenêtre du jeu) ; utilisée par la ligne de commande et par les tests.
function analyser(w, annee){
  const M = w.MATIERES, F = w.AMI_COURS, sortie = [];
  const voir = (ou, texte) => { if(typeof texte !== 'string') return; const ans = [...new Set([...texte.matchAll(ANNEE)].map(m => +m[1]))]; if(!ans.length) return;
    const volatil = VOLATIL.test(texte), max = Math.max(...ans);
    const v = verifie(texte); sortie.push({ ou, texte:texte.length > 220 ? texte.slice(0, 217) + '…' : texte, annees:ans, volatil, verifie:v || null, aRevoir:volatil && max < annee && v < annee }); };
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
module.exports = { analyser, rapport, chargerPage, VOLATIL, VERIFIES };
